import { Hono } from "hono";
import { tokenize, rehydrate } from "../tokenizer/engine";
import { StreamTokenBuffer } from "../tokenizer/stream";
import { getUserProfile } from "../auth/profile";
import {
  resolveCustomKeywords,
  resolveCategories,
  resolveMode,
  resolveClientUserId,
  enforceGatewayLimits,
} from "./request_helpers";
import type { Env } from "./tokenization";

const geminiApp = new Hono<{ Bindings: Env }>();

function sanitizeGeminiParts(
  parts: any[],
  options: { customKeywords: string[]; mode: "structural" | "fpe"; categories: string[] },
  combinedTokenMap: Record<string, string>
): number {
  let count = 0;
  for (const part of parts) {
    if (part && typeof part.text === "string") {
      const result = tokenize(part.text, options);
      part.text = result.sanitizedText;
      Object.assign(combinedTokenMap, result.tokenMap);
      count += result.count;
    }
  }
  return count;
}

// =========================================================================
// Native Google AI Studio Endpoint: POST /v1beta/models/:action
// Supports Google GenAI SDK (google.generativeai, @google/genai)
// =========================================================================
geminiApp.post("/v1beta/models/:action{.+}", async (c) => {
  const startTime = performance.now();
  const actionParam = c.req.param("action");

  let body: any;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: { message: "Invalid JSON body", code: 400 } }, 400);
  }

  const apiKeyRecord = (c as any).get("apiKeyRecord");
  const authHeader = c.req.header("Authorization") || "";
  const clientUserId = await resolveClientUserId(c, apiKeyRecord);
  const profile = clientUserId ? await getUserProfile(c.env, clientUserId) : null;

  const customKeywords = resolveCustomKeywords(c);
  const categories = resolveCategories(c, undefined, ["all"]);
  const mode = resolveMode(c);
  const combinedTokenMap: Record<string, string> = {};
  let totalEntities = 0;

  if (body && Array.isArray(body.contents)) {
    for (const item of body.contents) {
      if (item && Array.isArray(item.parts)) {
        totalEntities += sanitizeGeminiParts(item.parts, { customKeywords, mode, categories }, combinedTokenMap);
      }
    }
  }

  if (body?.systemInstruction && Array.isArray(body.systemInstruction.parts)) {
    totalEntities += sanitizeGeminiParts(
      body.systemInstruction.parts,
      { customKeywords, mode, categories },
      combinedTokenMap
    );
  }

  const engineLatencyUs = Math.round((performance.now() - startTime) * 1000);
  const sessionId = `sess_gemini_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;

  const urlObj = new URL(c.req.raw.url);
  const upstreamUrl = `https://generativelanguage.googleapis.com/v1beta/models/${actionParam}${urlObj.search || ""}`;

  const googKey = c.req.header("x-goog-api-key");
  const queryKey = urlObj.searchParams.get("key");
  const byokGoogleKey = apiKeyRecord?.byok_google_key;
  const hasDirectBearer = Boolean(authHeader && !authHeader.toLowerCase().startsWith("bearer spg_"));
  const isUserKey = Boolean(hasDirectBearer || googKey || queryKey || byokGoogleKey);

  if (!isUserKey) {
    return c.json(
      {
        error: {
          message:
            "Upstream Google Gemini API key required. Supply your own key via x-goog-api-key / Authorization header or configure Google BYOK.",
          type: "authentication_error",
          code: "upstream_api_key_missing",
        },
      },
      401
    );
  }

  const limitBlocked = await enforceGatewayLimits(c, {
    apiKeyRecord,
    clientUserId,
    profile,
    isByok: true,
  });
  if (limitBlocked) return limitBlocked;

  const forwardHeaders: Record<string, string> = { "Content-Type": "application/json" };
  if (hasDirectBearer) forwardHeaders["Authorization"] = authHeader;
  if (googKey) {
    forwardHeaders["x-goog-api-key"] = googKey;
  } else if (byokGoogleKey) {
    forwardHeaders["x-goog-api-key"] = byokGoogleKey;
  }

  let upstreamRes: Response;
  try {
    upstreamRes = await fetch(upstreamUrl, {
      method: "POST",
      headers: forwardHeaders,
      body: JSON.stringify(body),
    });
  } catch (fetchErr: any) {
    return c.json(
      { error: { message: `Failed to connect to Google AI Studio: ${fetchErr?.message}`, code: 502 } },
      502
    );
  }

  if (!upstreamRes.ok) {
    const errorText = await upstreamRes.text();
    return c.text(errorText, upstreamRes.status as any, {
      "Content-Type": upstreamRes.headers.get("content-type") || "application/json",
    });
  }

  const isStreaming =
    actionParam.includes("streamGenerateContent") ||
    upstreamRes.headers.get("content-type")?.includes("text/event-stream");

  const privacyHeaders: Record<string, string> = {
    "x-privacy-gateway": "ai-privacy-core",
    "x-privacy-session-id": sessionId,
    "x-privacy-entities-intercepted": String(totalEntities),
    "x-privacy-latency-us": String(engineLatencyUs),
  };

  if (isStreaming) {
    if (!upstreamRes.body) return c.json({ error: "Empty stream body" }, 500);

    if (Object.keys(combinedTokenMap).length === 0) {
      return new Response(upstreamRes.body, {
        status: 200,
        headers: { ...privacyHeaders, "Content-Type": "text/event-stream" },
      });
    }

    const reader = upstreamRes.body.getReader();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    const tokenBuffer = new StreamTokenBuffer(combinedTokenMap);
    let sseBuffer = "";

    const transformedStream = new ReadableStream({
      async start(controller) {
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) {
              const leftover = tokenBuffer.flush();
              if (leftover) {
                const chunkObj = { candidates: [{ content: { parts: [{ text: leftover }] } }] };
                controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunkObj)}\n\n`));
              }
              controller.close();
              break;
            }
            sseBuffer += decoder.decode(value, { stream: true });
            const lines = sseBuffer.split(/\r?\n/);
            sseBuffer = lines.pop() || "";

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                try {
                  const chunkJson = JSON.parse(line.slice(6));
                  if (Array.isArray(chunkJson.candidates)) {
                    for (const cand of chunkJson.candidates) {
                      if (Array.isArray(cand.content?.parts)) {
                        for (const part of cand.content.parts) {
                          if (typeof part.text === "string") {
                            part.text = tokenBuffer.processChunk(part.text);
                          }
                        }
                      }
                    }
                  }
                  controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunkJson)}\n\n`));
                } catch {
                  controller.enqueue(encoder.encode(`${line}\n`));
                }
              } else {
                controller.enqueue(encoder.encode(`${line}\n`));
              }
            }
          }
        } catch (err) {
          controller.error(err);
        }
      },
      cancel() {
        reader.cancel();
      },
    });

    return new Response(transformedStream, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream",
        ...privacyHeaders,
      },
    });
  }

  const geminiData: any = await upstreamRes.json();
  if (Array.isArray(geminiData.candidates)) {
    for (const cand of geminiData.candidates) {
      if (Array.isArray(cand.content?.parts)) {
        for (const part of cand.content.parts) {
          if (typeof part.text === "string") {
            part.text = rehydrate(part.text, combinedTokenMap);
          }
        }
      }
    }
  }

  return c.json(geminiData, 200, privacyHeaders);
});

export default geminiApp;
