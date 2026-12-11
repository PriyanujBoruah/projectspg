import { Context } from "hono";
import { resolvePlatformKey } from "../auth/rate_limiter";

export const LIMITED_ALLOWED_MISTRAL_MODELS = new Set([
  "ministral-3b-2512",
  "ministral-8b-2512",
  "codestral-2508",
  "mistral-large-2512",
  "spg-mini",
  "spg-pro",
  "spg-code",
  "spg-max",
]);

/**
 * Standard OpenAI error payload builder.
 */
export function createOpenAIError(
  message: string,
  type: string = "invalid_request_error",
  param: string | null = null,
  code: string | null = null,
  status: number = 400
) {
  return {
    error: {
      message,
      type,
      param,
      code,
    },
    status,
  };
}

function isGoogleModel(modelLower: string): boolean {
  return (
    modelLower.startsWith("gemini") ||
    modelLower.startsWith("gemma") ||
    modelLower.includes("gemini") ||
    modelLower.startsWith("learnlm")
  );
}

function isMistralModel(modelLower: string): boolean {
  return (
    modelLower.startsWith("mistral") ||
    modelLower.startsWith("codestral") ||
    modelLower.startsWith("ministral") ||
    modelLower.startsWith("open-mistral") ||
    modelLower.startsWith("pixtral") ||
    modelLower.includes("mistral") ||
    modelLower.startsWith("spg-") ||
    modelLower.startsWith("spg ")
  );
}

function isGroqModel(modelLower: string): boolean {
  return (
    modelLower.startsWith("openai/gpt-oss") ||
    modelLower.startsWith("qwen") ||
    modelLower.startsWith("llama") ||
    modelLower.startsWith("mixtral") ||
    modelLower.startsWith("whisper") ||
    modelLower.includes("deepseek") ||
    modelLower.includes("groq") ||
    modelLower.includes("llama")
  );
}

/**
 * Resolve upstream base URL (e.g. OpenAI, Google AI Studio, Mistral, Groq, OpenRouter, Ollama, Azure).
 */
export function resolveUpstreamBaseUrl(c: Context, model?: string): string {
  const headerUrl = c.req.header("x-upstream-base-url") || c.req.header("x-upstream-url");
  if (headerUrl) {
    return headerUrl.trim().replace(/\/+$/, "");
  }

  const queryUrl = c.req.query("upstream_url");
  if (queryUrl) {
    return queryUrl.trim().replace(/\/+$/, "");
  }

  const envUrl = (c.env as any)?.UPSTREAM_BASE_URL || (c.env as any)?.OPENAI_BASE_URL;
  if (envUrl) {
    return envUrl.trim().replace(/\/+$/, "");
  }

  const procEnv = (globalThis as any).process?.env;
  if (procEnv?.OPENAI_BASE_URL) {
    return procEnv.OPENAI_BASE_URL.trim().replace(/\/+$/, "");
  }

  // Automatic Smart Provider Detection
  const authHeader = c.req.header("Authorization") || "";
  const googHeader = c.req.header("x-goog-api-key") || "";
  const modelLower = (model || "").toLowerCase();

  if (isGoogleModel(modelLower) || authHeader.includes("AIza") || googHeader.startsWith("AIza")) {
    return "https://generativelanguage.googleapis.com/v1beta/openai";
  }

  if (isMistralModel(modelLower)) {
    return "https://api.mistral.ai/v1";
  }

  if (isGroqModel(modelLower)) {
    return "https://api.groq.com/openai/v1";
  }

  if (modelLower.includes("/") || modelLower.includes("oss")) {
    return "https://openrouter.ai/api/v1";
  }

  return "https://api.openai.com/v1";
}

/**
 * Resolve Authorization / API Key for upstream LLM provider.
 * Falls back to platform free-tier key if user hasn't provided their own key.
 */
export function resolveUpstreamAuth(
  c: Context,
  model?: string,
  targetUrl?: string
): { headerName: string; headerValue: string; isUserKey: boolean } | null {
  const authHeader = c.req.header("Authorization") || "";
  const isSpgKey = authHeader.toLowerCase().startsWith("bearer spg_");
  const isPlaceholderKey =
    authHeader.includes("YOUR_SPG_KEY") ||
    authHeader.toLowerCase().includes("bearer demo") ||
    authHeader.toLowerCase().includes("bearer test") ||
    authHeader.toLowerCase().includes("bearer free");

  const url = targetUrl || resolveUpstreamBaseUrl(c, model);

  // 1. Direct upstream provider key supplied in request headers
  if (authHeader && !isSpgKey && !isPlaceholderKey) {
    if (!url.includes("api.openai.com") || authHeader.startsWith("Bearer sk-")) {
      return { headerName: "Authorization", headerValue: authHeader, isUserKey: true };
    }
  }

  const googKey = c.req.header("x-goog-api-key");
  if (googKey) {
    return { headerName: "Authorization", headerValue: `Bearer ${googKey}`, isUserKey: true };
  }

  const azureKey = c.req.header("api-key");
  if (azureKey) {
    return { headerName: "api-key", headerValue: azureKey, isUserKey: true };
  }

  // 2. BYOK provider keys attached to the authenticated API key record
  const apiKeyRecord: any = (c as any).get("apiKeyRecord");
  const modelLower = (model || "").toLowerCase();

  if (
    apiKeyRecord &&
    (apiKeyRecord.tier === "byok" ||
      apiKeyRecord.byok_google_key ||
      apiKeyRecord.byok_mistral_key ||
      apiKeyRecord.byok_groq_key)
  ) {
    if ((url.includes("generativelanguage.googleapis.com") || isGoogleModel(modelLower)) && apiKeyRecord.byok_google_key) {
      return { headerName: "Authorization", headerValue: `Bearer ${apiKeyRecord.byok_google_key}`, isUserKey: true };
    }
    if ((url.includes("mistral.ai") || isMistralModel(modelLower)) && apiKeyRecord.byok_mistral_key) {
      return { headerName: "Authorization", headerValue: `Bearer ${apiKeyRecord.byok_mistral_key}`, isUserKey: true };
    }
    if ((url.includes("groq.com") || isGroqModel(modelLower)) && apiKeyRecord.byok_groq_key) {
      return { headerName: "Authorization", headerValue: `Bearer ${apiKeyRecord.byok_groq_key}`, isUserKey: true };
    }
  }

  // 3. Platform free-tier fallback keys (resolved from Worker env or process.env)
  if (url.includes("generativelanguage.googleapis.com") || isGoogleModel(modelLower)) {
    const key = resolvePlatformKey("gemini", c.env);
    if (key) return { headerName: "Authorization", headerValue: `Bearer ${key}`, isUserKey: false };
  }

  if (url.includes("mistral.ai") || isMistralModel(modelLower)) {
    const key = resolvePlatformKey("mistral", c.env);
    if (key) return { headerName: "Authorization", headerValue: `Bearer ${key}`, isUserKey: false };
  }

  if (url.includes("groq.com") || isGroqModel(modelLower)) {
    const key = resolvePlatformKey("groq", c.env);
    if (key) return { headerName: "Authorization", headerValue: `Bearer ${key}`, isUserKey: false };
  }

  if (url.includes("openrouter.ai") || modelLower.includes("/") || modelLower.includes("oss")) {
    const key = resolvePlatformKey("openrouter", c.env);
    if (key) return { headerName: "Authorization", headerValue: `Bearer ${key}`, isUserKey: false };
  }

  if (url.includes("api.openai.com")) {
    const envOpenAiKey = resolvePlatformKey("openai", c.env);
    if (envOpenAiKey) {
      return { headerName: "Authorization", headerValue: `Bearer ${envOpenAiKey}`, isUserKey: false };
    }
  }

  const defaultKey = resolvePlatformKey("groq", c.env);
  if (defaultKey) {
    return { headerName: "Authorization", headerValue: `Bearer ${defaultKey}`, isUserKey: false };
  }
  return null;
}
