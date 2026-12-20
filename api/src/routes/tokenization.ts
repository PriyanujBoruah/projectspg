import { Hono } from "hono";
import { tokenize, rehydrate } from "../tokenizer/engine";
import { saveTokenSession, getTokenSession, purgeTokenSession } from "../vault/session";
import { recordAuditEvent, recordApiCallLog } from "../audit/logger";
import { resolveSiemConfigFromHeaders } from "../audit/siem_webhook";
import {
  resolveClientIdentifier,
  checkFreeTierRateLimit,
  createRateLimitErrorPayload,
  getRateLimitHeaders,
} from "../auth/rate_limiter";
import {
  resolveCustomKeywords,
  resolveCategories,
  resolveEncryptionKey,
  getExecutionCtx,
  buildAuditEntitySummaries,
  isPlaygroundOriginRequest,
} from "./request_helpers";

export interface Env {
  DB?: D1Database;
}

const MAX_PAYLOAD_BYTES = 1_048_576; // 1 MB payload limit safeguard for Edge isolates
const MAX_BATCH_ITEMS = 250; // Max items per batch chunk (UI chunks up to 10,000 total)

/**
 * Data De-identification & Reversible Tokenization Engine Router
 */
const tokenizationApp = new Hono<{ Bindings: Env }>();

// =========================================================================
// 1. Data De-identification API: POST /tokenize (Anonymize Payload)
// =========================================================================
tokenizationApp.post("/tokenize", async (c) => {
  const startTime = performance.now();
  try {
    const body = await c.req.json<{
      text: string;
      mode?: "structural" | "fpe";
      categories?: string[];
      customKeywords?: string[];
      ttlSeconds?: number;
      encryptionKey?: string;
      action?: "mask" | "block" | "audit_only";
    }>();

    if (!body.text || typeof body.text !== "string") {
      return c.json(
        { error: { type: "invalid_request_error", message: "Field 'text' is required." } },
        400
      );
    }

    // Top-level payload limit check to prevent edge isolate CPU/memory exhaustion
    if (body.text.length > MAX_PAYLOAD_BYTES) {
      return c.json(
        { error: { type: "payload_too_large", message: "Payload text exceeds maximum size limit of 1MB." } },
        413
      );
    }

    // Enforce Free Tier Rate Limit: 1 protected request per 15 seconds (exempt for first-party Playground UI)
    const apiKeyRecord = (c as any).get("apiKeyRecord");
    const isFreeTier = !apiKeyRecord || apiKeyRecord.tier === "free";

    if (isFreeTier && !isPlaygroundOriginRequest(c)) {
      const clientId = resolveClientIdentifier(c, apiKeyRecord);
      const rateLimit = await checkFreeTierRateLimit(clientId, c.env, {
        bypassTest: c.req.header("x-test-bypass-rate-limit") === "true",
      });
      if (!rateLimit.allowed) {
        return c.json(
          createRateLimitErrorPayload(rateLimit.retryAfterSec),
          429,
          getRateLimitHeaders(rateLimit.retryAfterSec)
        );
      }
    }

    const categories = resolveCategories(c, body.categories);
    const ttlSeconds = body.ttlSeconds && body.ttlSeconds > 0 ? Math.min(body.ttlSeconds, 86400) : 300;
    const headerKeywords = resolveCustomKeywords(c);
    const combinedKeywords = Array.from(
      new Set([
        ...(body.customKeywords || []),
        ...headerKeywords,
      ])
    );
    const encryptionKey = resolveEncryptionKey(c, body.encryptionKey);
    const rawAction = (body.action || c.req.header("x-policy-action") || "mask").toLowerCase();
    const policyAction: "mask" | "block" | "audit_only" =
      rawAction === "block" || rawAction === "audit_only" ? rawAction : "mask";

    const tokStart = performance.now();
    const tokenResult = tokenize(body.text, {
      customKeywords: combinedKeywords,
      mode: body.mode || "structural",
      categories,
    });
    const engineLatencyMs = Math.round((performance.now() - tokStart) * 100) / 100;
    const sessionId = `sess_tok_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
    const executionCtx = getExecutionCtx(c);
    const siemConfig = resolveSiemConfigFromHeaders((n) => c.req.header(n));

    if (policyAction === "block" && tokenResult.count > 0) {
      const entitySummaries = await buildAuditEntitySummaries(
        tokenResult.tokenMap,
        tokenResult.entitiesDetected
      );
      recordAuditEvent(
        {
          eventType: "PROMPT_INTERCEPTED",
          sessionId,
          categoriesApplied: tokenResult.categoriesApplied || ["global"],
          entitiesCount: tokenResult.count,
          entities: entitySummaries,
          engineLatencyUs: Math.round((performance.now() - startTime) * 1000),
          kmsEncrypted: false,
          statusCode: 403,
          metadata: { policyAction: "block", blocked: true },
        },
        executionCtx,
        siemConfig
      );
      return c.json(
        {
          error: {
            type: "policy_violation",
            code: "sensitive_data_blocked",
            message: `Request blocked by organization policy: ${tokenResult.count} sensitive ${tokenResult.count === 1 ? "entity" : "entities"} detected.`,
          },
          policyAction: "block",
          sessionId,
          entitiesCount: tokenResult.count,
          entitiesDetected: tokenResult.entitiesDetected,
          categoriesApplied: tokenResult.categoriesApplied,
          engineLatencyMs,
        },
        403,
        {
          "X-SPG-Engine-Ms": String(engineLatencyMs),
        }
      );
    }

    const { expiresAt, isEncrypted } =
      policyAction === "audit_only"
        ? { expiresAt: new Date(Date.now() + ttlSeconds * 1000).toISOString(), isEncrypted: false }
        : await saveTokenSession(
            c.env?.DB,
            sessionId,
            tokenResult.tokenMap,
            ttlSeconds,
            executionCtx,
            encryptionKey
          );

    const engineLatencyUs = Math.round((performance.now() - startTime) * 1000);

    // Compute non-PII SHA-256 fingerprints for SIEM telemetry
    const entitySummaries = await buildAuditEntitySummaries(
      tokenResult.tokenMap,
      tokenResult.entitiesDetected
    );

    // Emit compliance SIEM audit event
    recordAuditEvent(
      {
        eventType: "PROMPT_INTERCEPTED",
        sessionId,
        categoriesApplied: tokenResult.categoriesApplied || ["global"],
        entitiesCount: tokenResult.count,
        entities: entitySummaries,
        engineLatencyUs,
        kmsEncrypted: isEncrypted,
      },
      executionCtx,
      siemConfig
    );

    // Record API Call Usage Log (model, token count, protected entity count, timestamp, API key)
    const apiKeyId = apiKeyRecord?.id || "anonymous";
    const apiKeyPrefix = apiKeyRecord?.key_prefix || "none";
    const userId = apiKeyRecord?.user_id || undefined;
    const promptTokens = Math.max(1, Math.ceil(body.text.length / 4));

    recordApiCallLog(
      {
        userId,
        apiKeyId,
        apiKeyPrefix,
        model: body.mode === "fpe" ? "tokenizer-fpe" : "tokenizer-structural",
        promptTokens,
        completionTokens: 0,
        totalTokens: promptTokens,
        protectedEntityCount: tokenResult.count,
        statusCode: 200,
        latencyMs: Math.round(performance.now() - startTime),
      },
      c.env,
      executionCtx
    );

    return c.json(
      {
        mode: tokenResult.mode,
        policyAction,
        sessionId,
        sanitizedText: policyAction === "audit_only" ? body.text : tokenResult.sanitizedText,
        entitiesCount: tokenResult.count,
        entitiesDetected: tokenResult.entitiesDetected,
        categoriesApplied: tokenResult.categoriesApplied,
        expiresAt,
        isEncrypted,
        engineLatencyMs,
      },
      200,
      {
        "X-Kms-Status": isEncrypted ? "encrypted" : "active",
        "X-SPG-Engine-Ms": String(engineLatencyMs),
      }
    );
  } catch (err: any) {
    return c.json(
      { error: { type: "invalid_request_error", message: err?.message || "Failed to process tokenization request." } },
      400
    );
  }
});

// =========================================================================
// 2. Reversible Tokenization API: POST /detokenize (Rehydrate Payload)
// =========================================================================
tokenizationApp.post("/detokenize", async (c) => {
  const startTime = performance.now();
  try {
    const body = await c.req.json<{
      sessionId: string;
      tokenizedText: string;
      purgeAfterRead?: boolean;
      encryptionKey?: string;
    }>();

    if (!body.sessionId || !body.tokenizedText) {
      return c.json(
        { error: { type: "invalid_request_error", message: "Fields 'sessionId' and 'tokenizedText' are required." } },
        400
      );
    }

    if (body.tokenizedText.length > MAX_PAYLOAD_BYTES) {
      return c.json(
        { error: { type: "payload_too_large", message: "Payload tokenizedText exceeds maximum size limit of 1MB." } },
        413
      );
    }

    const encryptionKey = resolveEncryptionKey(c, body.encryptionKey);

    let tokenMap: Record<string, string> | null;
    try {
      tokenMap = await getTokenSession(c.env?.DB, body.sessionId, encryptionKey);
    } catch (kmsErr: any) {
      return c.json(
        { error: { type: "kms_decryption_error", message: kmsErr.message } },
        401
      );
    }

    if (!tokenMap) {
      return c.json(
        { error: { type: "session_expired_error", message: `Session '${body.sessionId}' not found or expired.` } },
        404
      );
    }

    const rehydratedText = rehydrate(body.tokenizedText, tokenMap);

    let tokensResolved = 0;
    for (const token of Object.keys(tokenMap)) {
      if (body.tokenizedText.includes(token)) {
        tokensResolved++;
      }
    }

    let sessionStatus = "active";
    const executionCtx = getExecutionCtx(c);

    if (body.purgeAfterRead === true) {
      await purgeTokenSession(c.env?.DB, body.sessionId, executionCtx);
      sessionStatus = "purged";

      recordAuditEvent(
        {
          eventType: "SESSION_PURGED",
          sessionId: body.sessionId,
          categoriesApplied: ["global"],
          entitiesCount: tokensResolved,
          entities: [],
          engineLatencyUs: Math.round((performance.now() - startTime) * 1000),
          kmsEncrypted: Boolean(encryptionKey),
        },
        executionCtx
      );
    } else {
      recordAuditEvent(
        {
          eventType: "RESPONSE_REHYDRATED",
          sessionId: body.sessionId,
          categoriesApplied: ["global"],
          entitiesCount: tokensResolved,
          entities: [],
          engineLatencyUs: Math.round((performance.now() - startTime) * 1000),
          kmsEncrypted: Boolean(encryptionKey),
        },
        executionCtx
      );
    }

    return c.json({
      rehydratedText,
      tokensResolved,
      sessionStatus,
    });
  } catch (err: any) {
    return c.json(
      { error: { type: "detokenize_error", message: err?.message || "Failed to process detokenization request." } },
      500
    );
  }
});

// =========================================================================
// 1b. Bulk Security Scan API: POST /tokenize/batch (Chunked Batch Scan)
// =========================================================================
tokenizationApp.post("/tokenize/batch", async (c) => {
  const startTime = performance.now();
  try {
    const body = await c.req.json<{
      items: string[];
      mode?: "structural" | "fpe";
      categories?: string[];
      customKeywords?: string[];
      stateless?: boolean;
    }>();

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return c.json(
        { error: { type: "invalid_request_error", message: "Field 'items' must be a non-empty array of strings." } },
        400
      );
    }

    if (body.items.length > MAX_BATCH_ITEMS) {
      return c.json(
        { error: { type: "batch_limit_exceeded", message: `Batch chunk exceeds maximum of ${MAX_BATCH_ITEMS} items per request.` } },
        400
      );
    }

    let totalChars = 0;
    for (let i = 0; i < body.items.length; i++) {
      if (typeof body.items[i] !== "string") {
        return c.json(
          { error: { type: "invalid_request_error", message: `Item at index ${i} must be a string.` } },
          400
        );
      }
      totalChars += body.items[i].length;
    }

    if (totalChars > MAX_PAYLOAD_BYTES) {
      return c.json(
        { error: { type: "payload_too_large", message: "Combined batch payload exceeds maximum size limit of 1MB." } },
        413
      );
    }

    const categories = resolveCategories(c, body.categories);
    const headerKeywords = resolveCustomKeywords(c);
    const combinedKeywords = Array.from(
      new Set([
        ...(body.customKeywords || []),
        ...headerKeywords,
      ])
    );
    const mode = body.mode || "structural";
    const stateless = body.stateless !== false;

    const entityTypeCounts: Record<string, number> = {};
    let totalEntitiesDetected = 0;
    let appliedCategories: string[] = ["global"];

    const results = body.items.map((item, index) => {
      if (!item) {
        return {
          index,
          sanitizedText: "",
          entitiesCount: 0,
          tokenMap: {} as Record<string, string>,
        };
      }
      const tokenResult = tokenize(item, {
        customKeywords: combinedKeywords,
        mode,
        categories,
      });
      if (index === 0 && tokenResult.categoriesApplied?.length) {
        appliedCategories = tokenResult.categoriesApplied;
      }
      totalEntitiesDetected += tokenResult.count;
      for (const tok of Object.keys(tokenResult.tokenMap || {})) {
        const typeKey = tok.replace(/^<|>$/g, "").replace(/_\d+$/, "");
        entityTypeCounts[typeKey] = (entityTypeCounts[typeKey] || 0) + 1;
      }
      return {
        index,
        sanitizedText: tokenResult.sanitizedText,
        entitiesCount: tokenResult.count,
        tokenMap: tokenResult.tokenMap,
      };
    });

    const processingTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
    const executionCtx = getExecutionCtx(c);
    const sessionId = `sess_batch_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;

    recordAuditEvent(
      {
        eventType: "PROMPT_INTERCEPTED",
        sessionId,
        categoriesApplied: appliedCategories,
        entitiesCount: totalEntitiesDetected,
        entities: [],
        engineLatencyUs: Math.round(processingTimeMs * 1000),
        kmsEncrypted: false,
      },
      executionCtx,
      resolveSiemConfigFromHeaders((n) => c.req.header(n))
    );

    const apiKeyRecord = (c as any).get("apiKeyRecord");
    recordApiCallLog(
      {
        userId: apiKeyRecord?.user_id || undefined,
        apiKeyId: apiKeyRecord?.id || "anonymous",
        apiKeyPrefix: apiKeyRecord?.key_prefix || "none",
        model: mode === "fpe" ? "tokenizer-fpe-batch" : "tokenizer-structural-batch",
        promptTokens: Math.max(1, Math.ceil(totalChars / 4)),
        completionTokens: 0,
        totalTokens: Math.max(1, Math.ceil(totalChars / 4)),
        protectedEntityCount: totalEntitiesDetected,
        statusCode: 200,
        latencyMs: Math.round(processingTimeMs),
      },
      c.env,
      executionCtx
    );

    return c.json(
      {
        object: "tokenization_batch",
        totalItems: body.items.length,
        totalEntitiesDetected,
        entityTypeCounts,
        categoriesApplied: appliedCategories,
        mode,
        stateless,
        processingTimeMs,
        engineLatencyMs: processingTimeMs,
        results,
      },
      200,
      {
        "X-SPG-Engine-Ms": String(processingTimeMs),
      }
    );
  } catch (err: any) {
    return c.json(
      { error: { type: "invalid_request_error", message: err?.message || "Failed to process batch tokenization request." } },
      400
    );
  }
});

export default tokenizationApp;
