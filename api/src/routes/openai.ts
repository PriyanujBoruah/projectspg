import { Hono } from "hono";
import { tokenize } from "../tokenizer/engine";
import { saveTokenSession } from "../vault/session";
import { recordAuditEvent, recordApiCallLog, getRecentAuditEvents } from "../audit/logger";
import {
  deliverSiemWebhook,
  formatSiemPayload,
  resolveSiemConfigFromHeaders,
  SiemProvider,
} from "../audit/siem_webhook";
import { getUserProfile } from "../auth/profile";
import { Env } from "./tokenization";
import {
  resolveCustomKeywords,
  resolveCategories,
  resolveMode,
  getExecutionCtx,
  resolveClientUserId,
  enforceGatewayLimits,
  buildAuditEntitySummaries,
} from "./request_helpers";
import {
  LIMITED_ALLOWED_MISTRAL_MODELS,
  createOpenAIError,
  resolveUpstreamBaseUrl,
  resolveUpstreamAuth,
} from "../providers/upstream";
import {
  sanitizeMessages,
  createRehydratingSSEStream,
  normalizeUpstreamModel,
  normalizeUpstreamError,
  rehydrateCompletionResponse,
} from "../providers/openai_helpers";
import geminiApp from "./gemini";

export {
  LIMITED_ALLOWED_MISTRAL_MODELS,
  resolveUpstreamBaseUrl,
  resolveUpstreamAuth,
  sanitizeMessages,
  createRehydratingSSEStream,
};

const openaiApp = new Hono<{ Bindings: Env }>();

// =========================================================================
// POST /chat/completions (OpenAI Drop-In Wire-Compatible Route)
// =========================================================================
openaiApp.post("/chat/completions", async (c) => {
  const startTime = performance.now();

  let body: any;
  try {
    body = await c.req.json();
  } catch {
    return c.json(createOpenAIError("Invalid JSON in request body.", "invalid_request_error", null, null, 400), 400);
  }

  if (!body || !Array.isArray(body.messages)) {
    return c.json(
      createOpenAIError(
        "Missing or invalid 'messages' field: must be an array of chat messages.",
        "invalid_request_error",
        "messages",
        null,
        400
      ),
      400
    );
  }

  const customKeywords = resolveCustomKeywords(c);
  const categories = resolveCategories(c, body.categories, ["all"]);
  const mode = resolveMode(c, body.mode);
  const isStreaming = body.stream === true;
  const requestedModel = body.model || "gpt-4o";

  const apiKeyRecord = (c as any).get("apiKeyRecord");
  const authHeader = c.req.header("Authorization") || "";
  const clientUserId = await resolveClientUserId(c, apiKeyRecord);
  const profile = clientUserId ? await getUserProfile(c.env, clientUserId) : null;

  // Step 1: Intercept & Sanitize All Prompt Messages
  const {
    sanitizedMessages,
    combinedTokenMap,
    entitiesDetected,
    categoriesApplied,
    totalEntities,
  } = sanitizeMessages(body.messages, { customKeywords, mode, categories });

  const engineLatencyUs = Math.round((performance.now() - startTime) * 1000);
  const sessionId = `sess_proxy_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;

  const lastUserMsg = [...sanitizedMessages].reverse().find((m: any) => m?.role === "user");
  const protectedUserPrompt =
    typeof lastUserMsg?.content === "string"
      ? lastUserMsg.content
      : typeof sanitizedMessages[0]?.content === "string"
      ? sanitizedMessages[0].content
      : "";

  const encryptionKey = c.req.header("x-vault-encryption-key");
  const ttlSeconds = body.ttlSeconds || 600;
  const executionCtx = getExecutionCtx(c);

  let isKmsEncrypted = false;
  if (Object.keys(combinedTokenMap).length > 0) {
    const saveRes = await saveTokenSession(
      c.env?.DB,
      sessionId,
      combinedTokenMap,
      ttlSeconds,
      executionCtx,
      encryptionKey
    );
    isKmsEncrypted = saveRes.isEncrypted;
  }

  const auditEntities = await buildAuditEntitySummaries(combinedTokenMap, entitiesDetected);

  // Step 2: Resolve Upstream Destination & Verify User/BYOK Key
  const upstreamBaseUrl = resolveUpstreamBaseUrl(c, requestedModel);
  const upstreamUrl = `${upstreamBaseUrl}/chat/completions`;
  const upstreamAuth = resolveUpstreamAuth(c, requestedModel, upstreamBaseUrl);
  const isLocalUpstream =
    upstreamBaseUrl.includes("localhost") ||
    upstreamBaseUrl.includes("127.0.0.1") ||
    upstreamBaseUrl.includes("host.docker.internal");

  if (!upstreamAuth && !isLocalUpstream) {
    return c.json(
      createOpenAIError(
        "Upstream provider API key required. Supply your own key via Authorization / x-goog-api-key header, or configure BYOK on your ProjectSPG API key.",
        "authentication_error",
        null,
        "upstream_api_key_missing",
        401
      ),
      401
    );
  }

  const upstreamPayload: any = { ...body, messages: sanitizedMessages };
  delete upstreamPayload.categories;
  delete upstreamPayload.mode;
  delete upstreamPayload.ttlSeconds;
  upstreamPayload.model = normalizeUpstreamModel(upstreamPayload.model, upstreamBaseUrl);

  const isCustomUpstream = Boolean(upstreamAuth?.isUserKey);
  const limitBlocked = await enforceGatewayLimits(c, {
    apiKeyRecord,
    clientUserId,
    profile,
    isByok: isCustomUpstream,
    model: upstreamPayload.model || requestedModel,
  });
  if (limitBlocked) return limitBlocked;

  recordAuditEvent(
    {
      eventType: "PROMPT_INTERCEPTED",
      sessionId,
      model: requestedModel,
      categoriesApplied,
      entitiesCount: totalEntities,
      entities: auditEntities,
      engineLatencyUs,
      kmsEncrypted: isKmsEncrypted,
      upstreamUrl: upstreamBaseUrl,
    },
    executionCtx,
    resolveSiemConfigFromHeaders((n) => c.req.header(n))
  );

  const upstreamHeaders: Record<string, string> = { "Content-Type": "application/json" };
  if (upstreamAuth) {
    upstreamHeaders[upstreamAuth.headerName] = upstreamAuth.headerValue;
  }
  if (upstreamUrl.includes("generativelanguage.googleapis.com")) {
    const googKey = c.req.header("x-goog-api-key") || apiKeyRecord?.byok_google_key;
    if (googKey) upstreamHeaders["x-goog-api-key"] = googKey;
  }
  const orgHeader = c.req.header("OpenAI-Organization");
  if (orgHeader) upstreamHeaders["OpenAI-Organization"] = orgHeader;
  const projHeader = c.req.header("OpenAI-Project");
  if (projHeader) upstreamHeaders["OpenAI-Project"] = projHeader;

  let upstreamRes: Response;
  let attempts = 0;
  const maxAttempts = 2;

  while (true) {
    attempts++;
    try {
      upstreamRes = await fetch(upstreamUrl, {
        method: "POST",
        headers: upstreamHeaders,
        body: JSON.stringify(upstreamPayload),
      });
    } catch (fetchErr: any) {
      if (attempts < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 1000 + Math.floor(Math.random() * 200)));
        continue;
      }
      return c.json(
        createOpenAIError(
          `Failed to connect to upstream LLM gateway (${upstreamBaseUrl}): ${fetchErr?.message}`,
          "api_connection_error",
          null,
          null,
          502
        ),
        502
      );
    }

    if (upstreamRes.status === 429 && attempts < maxAttempts) {
      const retryAfterHeader = upstreamRes.headers.get("Retry-After");
      const retryDelayMs = retryAfterHeader
        ? Math.max(1000, parseInt(retryAfterHeader, 10) * 1000)
        : 1000 + Math.floor(Math.random() * 250);
      await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
      continue;
    }
    break;
  }

  if (!upstreamRes.ok) {
    const errorBody = await upstreamRes.text();
    return c.json(normalizeUpstreamError(errorBody, upstreamRes.status), upstreamRes.status as any);
  }

  const privacyHeaders: Record<string, string> = {
    "x-privacy-gateway": "ai-privacy-core",
    "x-privacy-session-id": sessionId,
    "x-privacy-entities-intercepted": String(totalEntities),
    "x-privacy-latency-us": String(engineLatencyUs),
    "x-privacy-mode": mode,
    "X-Kms-Status": isKmsEncrypted ? "encrypted" : "active",
    "x-privacy-protected-prompt": encodeURIComponent(protectedUserPrompt.slice(0, 1000)),
  };

  const apiKeyId = apiKeyRecord?.id || "anonymous";
  const apiKeyPrefix = apiKeyRecord?.key_prefix || "none";

  // Step 3A: Streaming Response Handling (SSE)
  if (isStreaming || upstreamRes.headers.get("content-type")?.includes("text/event-stream")) {
    if (!upstreamRes.body) {
      return c.json(createOpenAIError("Upstream stream response body is null.", "api_error", null, null, 500), 500);
    }

    const promptTokens = Math.max(1, Math.ceil(JSON.stringify(sanitizedMessages).length / 4));
    recordApiCallLog(
      {
        userId: clientUserId || undefined,
        apiKeyId,
        apiKeyPrefix,
        model: requestedModel,
        promptTokens,
        completionTokens: 0,
        totalTokens: promptTokens,
        protectedEntityCount: totalEntities,
        statusCode: 200,
        latencyMs: Math.round(performance.now() - startTime),
      },
      c.env,
      executionCtx
    );

    const streamBody =
      Object.keys(combinedTokenMap).length === 0
        ? upstreamRes.body
        : createRehydratingSSEStream(upstreamRes.body, combinedTokenMap, requestedModel);

    return new Response(streamBody, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        ...privacyHeaders,
      },
    });
  }

  // Step 3B: Non-Streaming Response Handling
  const responseData: any = await upstreamRes.json();
  rehydrateCompletionResponse(responseData, combinedTokenMap);

  const promptTokens =
    responseData?.usage?.prompt_tokens ?? Math.max(1, Math.ceil(JSON.stringify(sanitizedMessages).length / 4));
  let completionTokens = responseData?.usage?.completion_tokens ?? 0;
  if (!completionTokens && responseData?.choices?.[0]?.message?.content) {
    completionTokens = Math.max(1, Math.ceil(responseData.choices[0].message.content.length / 4));
  }
  const totalTokens = responseData?.usage?.total_tokens ?? promptTokens + completionTokens;

  recordApiCallLog(
    {
      userId: clientUserId || undefined,
      apiKeyId,
      apiKeyPrefix,
      model: requestedModel,
      promptTokens,
      completionTokens,
      totalTokens,
      protectedEntityCount: totalEntities,
      statusCode: upstreamRes.status || 200,
      latencyMs: Math.round(performance.now() - startTime),
    },
    c.env,
    executionCtx
  );

  if (responseData && typeof responseData === "object") {
    responseData.privacy = {
      protected_prompt: protectedUserPrompt,
      sanitized_messages: sanitizedMessages,
      token_map: combinedTokenMap,
      entities_count: totalEntities,
      mode,
    };
  }

  return c.json(responseData, 200, privacyHeaders);
});

// =========================================================================
// POST /embeddings (Vector Embedding De-identification Gateway)
// =========================================================================
openaiApp.post("/embeddings", async (c) => {
  const startTime = performance.now();
  const executionCtx = getExecutionCtx(c);

  let body: any;
  try {
    body = await c.req.json();
  } catch {
    return c.json(createOpenAIError("Invalid JSON in request body.", "invalid_request_error", null, null, 400), 400);
  }

  if (!body.input) {
    return c.json(
      createOpenAIError("Field 'input' is required for embeddings.", "invalid_request_error", "input", null, 400),
      400
    );
  }

  const customKeywords = resolveCustomKeywords(c);
  const categories = resolveCategories(c, body.categories, ["all"]);
  const mode = resolveMode(c, body.mode);

  let sanitizedInput: string | string[];
  let totalIntercepted = 0;

  if (typeof body.input === "string") {
    const result = tokenize(body.input, { customKeywords, mode, categories });
    sanitizedInput = result.sanitizedText;
    totalIntercepted += result.count;
  } else if (Array.isArray(body.input)) {
    sanitizedInput = body.input.map((item: string) => {
      if (typeof item === "string") {
        const result = tokenize(item, { customKeywords, mode, categories });
        totalIntercepted += result.count;
        return result.sanitizedText;
      }
      return item;
    });
  } else {
    sanitizedInput = body.input;
  }

  const upstreamBaseUrl = resolveUpstreamBaseUrl(c, body.model);
  const upstreamUrl = `${upstreamBaseUrl}/embeddings`;
  const upstreamAuth = resolveUpstreamAuth(c, body.model, upstreamBaseUrl);
  const isLocalUpstream =
    upstreamBaseUrl.includes("localhost") ||
    upstreamBaseUrl.includes("127.0.0.1") ||
    upstreamBaseUrl.includes("host.docker.internal");

  if (!upstreamAuth && !isLocalUpstream) {
    return c.json(
      createOpenAIError(
        "Upstream provider API key required for /v1/embeddings. Supply your own provider key via Authorization header or BYOK.",
        "authentication_error",
        null,
        "upstream_api_key_missing",
        401
      ),
      401
    );
  }

  const apiKeyRecord = (c as any).get("apiKeyRecord");
  const clientUserId = await resolveClientUserId(c, apiKeyRecord);
  const profile = clientUserId ? await getUserProfile(c.env, clientUserId) : null;

  const limitBlocked = await enforceGatewayLimits(c, {
    apiKeyRecord,
    clientUserId,
    profile,
    isByok: Boolean(upstreamAuth?.isUserKey),
  });
  if (limitBlocked) return limitBlocked;

  const upstreamHeaders: Record<string, string> = { "Content-Type": "application/json" };
  if (upstreamAuth) {
    upstreamHeaders[upstreamAuth.headerName] = upstreamAuth.headerValue;
  }

  const upstreamPayload: any = { ...body, input: sanitizedInput };
  delete upstreamPayload.categories;
  delete upstreamPayload.mode;

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      method: "POST",
      headers: upstreamHeaders,
      body: JSON.stringify(upstreamPayload),
    });

    const resJson = await upstreamRes.json();
    const promptTokens = Math.max(1, Math.ceil(JSON.stringify(sanitizedInput).length / 4));

    recordApiCallLog(
      {
        userId: clientUserId || undefined,
        apiKeyId: apiKeyRecord?.id || "anonymous",
        apiKeyPrefix: apiKeyRecord?.key_prefix || "none",
        model: body.model || "text-embedding-3-small",
        promptTokens,
        completionTokens: 0,
        totalTokens: promptTokens,
        protectedEntityCount: totalIntercepted,
        statusCode: upstreamRes.status || 200,
        latencyMs: Math.round(performance.now() - startTime),
      },
      c.env,
      executionCtx
    );

    return c.json(resJson, upstreamRes.status as any, {
      "x-privacy-gateway": "ai-privacy-core",
      "x-privacy-entities-intercepted": String(totalIntercepted),
    });
  } catch (err: any) {
    return c.json(
      createOpenAIError(`Failed to proxy embeddings to upstream: ${err?.message}`, "api_error", null, null, 502),
      502
    );
  }
});

// =========================================================================
// GET /models & GET /models/:model (Compatibility Model Catalog)
// =========================================================================
openaiApp.get("/models", async (c) => {
  const upstreamBaseUrl = resolveUpstreamBaseUrl(c);
  const upstreamAuth = resolveUpstreamAuth(c);

  if (upstreamAuth && upstreamAuth.isUserKey) {
    try {
      const upstreamRes = await fetch(`${upstreamBaseUrl}/models`, {
        method: "GET",
        headers: { [upstreamAuth.headerName]: upstreamAuth.headerValue },
      });
      if (upstreamRes.ok) {
        return c.json(await upstreamRes.json());
      }
    } catch {
      // Fallback to static catalog if upstream unreachable
    }
  }

  return c.json({
    object: "list",
    data: [
      { id: "spg-pro", object: "model", created: 1721235600, owned_by: "projectspg" },
      { id: "spg-mini", object: "model", created: 1721235600, owned_by: "projectspg" },
      { id: "spg-code", object: "model", created: 1721235600, owned_by: "projectspg" },
      { id: "spg-max", object: "model", created: 1721235600, owned_by: "projectspg" },
      { id: "ministral-8b-2512", object: "model", created: 1721235600, owned_by: "mistral" },
      { id: "ministral-3b-2512", object: "model", created: 1721235600, owned_by: "mistral" },
      { id: "codestral-2508", object: "model", created: 1721235600, owned_by: "mistral" },
      { id: "mistral-large-2512", object: "model", created: 1721235600, owned_by: "mistral" },
    ],
  });
});

openaiApp.get("/models/:model", (c) => {
  return c.json({
    id: c.req.param("model"),
    object: "model",
    created: 1715368132,
    owned_by: "system",
  });
});

// =========================================================================
// GET /audit/events (Compliance SIEM Telemetry Query Endpoint)
// =========================================================================
openaiApp.get("/audit/events", (c) => {
  const limitParam = c.req.query("limit");
  const sessionId = c.req.query("sessionId") || c.req.query("session_id");
  const eventType = c.req.query("eventType") || c.req.query("event_type");

  const limit = limitParam ? parseInt(limitParam, 10) : 50;
  const events = getRecentAuditEvents({ limit, sessionId, eventType });

  return c.json({
    object: "list",
    total: events.length,
    data: events,
  });
});

// =========================================================================
// POST /audit/siem/test (Verify Datadog / Splunk / Generic HTTPS SIEM Webhook)
// =========================================================================
openaiApp.post("/audit/siem/test", async (c) => {
  try {
    const body = await c.req.json<{
      provider?: SiemProvider;
      endpointUrl: string;
      authToken?: string;
      signingSecret?: string;
    }>();

    if (!body.endpointUrl || typeof body.endpointUrl !== "string") {
      return c.json(
        { error: { type: "invalid_request_error", message: "Field 'endpointUrl' is required." } },
        400
      );
    }

    const provider: SiemProvider =
      body.provider === "datadog" || body.provider === "splunk" ? body.provider : "webhook";

    const testEvent = recordAuditEvent({
      eventType: "PROMPT_INTERCEPTED",
      sessionId: `sess_siem_test_${crypto.randomUUID().replace(/-/g, "").slice(0, 8)}`,
      categoriesApplied: ["global_privacy"],
      entitiesCount: 2,
      entities: [
        { ruleId: "RULE_EMAIL", token: "EMAIL_1", fingerprint: "e3b0c44298fc1c14" },
        { ruleId: "RULE_DEV_KEYS", token: "API_KEY_1", fingerprint: "a591a6d40bf42040" },
      ],
      engineLatencyUs: 420,
      kmsEncrypted: false,
      statusCode: 200,
      metadata: { testEvent: true, source: "projectspg-siem-tester" },
    });

    const result = await deliverSiemWebhook(testEvent, {
      enabled: true,
      provider,
      endpointUrl: body.endpointUrl.trim(),
      authToken: body.authToken,
      signingSecret: body.signingSecret,
    });

    return c.json({
      ...result,
      payloadPreview: formatSiemPayload(testEvent, provider),
    }, result.ok ? 200 : 502);
  } catch (err: any) {
    return c.json(
      { error: { type: "invalid_request_error", message: err?.message || "Failed to test SIEM webhook." } },
      400
    );
  }
});

// Mount Native Google AI Studio Proxy (/v1beta/models/:action)
openaiApp.route("/", geminiApp);

export default openaiApp;
