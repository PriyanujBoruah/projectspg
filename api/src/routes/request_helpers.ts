import { Context } from "hono";
import type { ExecutionContextLike } from "../vault/session";
import type { DetectedEntity } from "../tokenizer/engine";
import { computeSha256Fingerprint } from "../vault/crypto";
import type { AuditEntitySummary } from "../audit/logger";
import { extractFirebaseUserFromHeader, verifyFirebaseIdToken } from "../auth/firebase";
import {
  resolveClientIdentifier,
  checkRateLimit,
  checkDailyLimit,
  createRateLimitErrorPayload,
  createDailyLimitErrorPayload,
  getRateLimitHeaders,
  getDailyLimitHeaders,
} from "../auth/rate_limiter";

/**
 * Parses a comma-separated or JSON-array header string into a trimmed string array.
 */
function parseListHeader(headerVal?: string): string[] {
  if (!headerVal) return [];
  try {
    const trimmed = headerVal.trim();
    if (trimmed.startsWith("[")) {
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
    }
    return trimmed.split(",").map((s) => s.trim()).filter(Boolean);
  } catch {
    return [];
  }
}

/**
 * Extracts custom enterprise entities/keywords from request headers.
 */
export function resolveCustomKeywords(c: Context): string[] {
  const headerVal = c.req.header("x-custom-entities") || c.req.header("x-custom-keywords");
  return parseListHeader(headerVal);
}

/**
 * Extracts detection categories from request body or headers, falling back to `defaultCategories`.
 */
export function resolveCategories(
  c: Context,
  bodyCategories?: string[],
  defaultCategories: string[] = []
): string[] {
  if (Array.isArray(bodyCategories) && bodyCategories.length > 0) {
    return bodyCategories;
  }
  const headerVal = c.req.header("x-detection-categories") || c.req.header("x-categories");
  const parsed = parseListHeader(headerVal);
  return parsed.length > 0 ? parsed : defaultCategories;
}

/**
 * Resolves tokenization mode (`structural` vs. `fpe`) from headers or request body.
 */
export function resolveMode(c: Context, bodyMode?: string): "structural" | "fpe" {
  const headerMode = c.req.header("x-tokenization-mode") || bodyMode;
  return headerMode === "fpe" ? "fpe" : "structural";
}

/**
 * Extracts customer BYOK encryption key from header or request body.
 */
export function resolveEncryptionKey(c: Context, bodyKey?: string): string | undefined {
  const headerKey = c.req.header("x-vault-encryption-key");
  if (headerKey && headerKey.trim().length > 0) {
    return headerKey.trim();
  }
  if (bodyKey && bodyKey.trim().length > 0) {
    return bodyKey.trim();
  }
  return undefined;
}

/**
 * Safely retrieves Cloudflare Workers `executionCtx` (returns undefined in Node/Vitest).
 */
export function getExecutionCtx(c: Context): ExecutionContextLike | undefined {
  try {
    return c.executionCtx;
  } catch {
    return undefined;
  }
}

/**
 * Resolves the authenticated user ID from an API key record, Firebase Bearer token,
 * or `x-user-token` header.
 */
export async function resolveClientUserId(c: Context, apiKeyRecord?: any): Promise<string | undefined> {
  if (apiKeyRecord?.user_id) {
    return apiKeyRecord.user_id;
  }

  const fbUser = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  if (fbUser?.uid) {
    return fbUser.uid;
  }

  const userTokenHeader = c.req.header("x-user-token") || "";
  if (userTokenHeader) {
    const tokenUser = await verifyFirebaseIdToken(userTokenHeader.replace(/^Bearer /i, "").trim());
    if (tokenUser?.uid) {
      return tokenUser.uid;
    }
  }

  return undefined;
}

/**
 * Returns true when a request originates from the first-party Playground / Dashboard UI.
 * Requires both the UI header and a trusted same-origin browser Origin/Referer/Sec-Fetch-Site.
 */
export function isPlaygroundOriginRequest(c: Context): boolean {
  if (c.req.header("x-spg-playground") !== "true") return false;
  const secFetchSite = c.req.header("sec-fetch-site") || "";
  if (secFetchSite === "same-origin") return true;
  const origin = c.req.header("origin") || "";
  const referer = c.req.header("referer") || "";
  const allowed = /^(https:\/\/(www\.)?projectspg\.info|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)/i;
  return allowed.test(origin) || allowed.test(referer);
}

/**
 * Enforces per-tier burst rate limits and daily quotas, returning a 429 Response if blocked.
 */
export async function enforceGatewayLimits(
  c: Context,
  params: {
    apiKeyRecord?: any;
    clientUserId?: string;
    profile?: any;
    isByok: boolean;
    model?: string;
  }
): Promise<Response | null> {
  const { apiKeyRecord, clientUserId, profile, isByok, model } = params;
  const clientId = resolveClientIdentifier(c, apiKeyRecord, clientUserId);
  const bypassTest = c.req.header("x-test-bypass-rate-limit") === "true";
  const isPlayground = isPlaygroundOriginRequest(c);

  if (!isByok && !isPlayground) {
    const isPro = apiKeyRecord?.tier === "pro" || profile?.accessLevel === "Pro";
    const tier = isPro ? "pro" : "free";
    const rateLimit = await checkRateLimit(clientId, c.env, { tier, model, bypassTest });
    if (!rateLimit.allowed) {
      return c.json(
        createRateLimitErrorPayload(rateLimit.retryAfterSec, tier, model),
        429,
        getRateLimitHeaders(rateLimit.retryAfterSec, tier)
      );
    }
  }

  const dailyLimit = await checkDailyLimit(clientId, c.env, { isByok, bypassTest });
  if (!dailyLimit.allowed) {
    return c.json(
      createDailyLimitErrorPayload(dailyLimit.limit, dailyLimit.used, dailyLimit.resetsInSeconds, isByok),
      429,
      getDailyLimitHeaders(dailyLimit.limit, dailyLimit.remaining, dailyLimit.resetsInSeconds)
    );
  }

  return null;
}

/**
 * Computes non-PII SHA-256 entity fingerprints for SIEM audit telemetry.
 */
export async function buildAuditEntitySummaries(
  tokenMap: Record<string, string>,
  entitiesDetected: DetectedEntity[]
): Promise<AuditEntitySummary[]> {
  const entityMap = new Map<string, string>();
  for (const entity of entitiesDetected) {
    if (!entityMap.has(entity.token)) {
      entityMap.set(entity.token, entity.type);
    }
  }

  const summaries: AuditEntitySummary[] = [];
  for (const [token, originalVal] of Object.entries(tokenMap)) {
    const fingerprint = await computeSha256Fingerprint(originalVal);
    summaries.push({
      ruleId: entityMap.get(token) || "RULE_GENERIC",
      token,
      fingerprint,
    });
  }
  return summaries;
}
