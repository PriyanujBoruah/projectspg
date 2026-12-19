import type { AuditEvent } from "./logger";

export type SiemProvider = "webhook" | "datadog" | "splunk";

export interface SiemWebhookConfig {
  enabled: boolean;
  provider: SiemProvider;
  endpointUrl: string;
  authToken?: string;
  signingSecret?: string;
}

export interface SiemDeliveryResult {
  ok: boolean;
  status: number;
  latencyMs: number;
  provider: SiemProvider;
  error?: string;
}

/**
 * Validates that a SIEM webhook URL uses HTTPS (or localhost HTTP for dev)
 * and rejects private/link-local/metadata IPv4 literals to mitigate SSRF.
 */
export function validateSiemEndpointUrl(rawUrl: string): { valid: boolean; reason?: string } {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { valid: false, reason: "Invalid URL format." };
  }

  const host = parsed.hostname.toLowerCase();
  const isLocalhost = host === "localhost" || host === "127.0.0.1";
  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && isLocalhost)) {
    return { valid: false, reason: "SIEM endpoint must use HTTPS." };
  }

  if (
    !isLocalhost &&
    (/^(10\.|192\.168\.|169\.254\.|127\.|0\.)/.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host === "::1" ||
      host === "[::1]")
  ) {
    return { valid: false, reason: "Private or link-local IP addresses are not permitted." };
  }

  return { valid: true };
}

/**
 * Formats an AuditEvent for Datadog Logs API, Splunk HEC, or Generic HTTPS Webhook.
 */
export function formatSiemPayload(event: AuditEvent, provider: SiemProvider): Record<string, any> {
  if (provider === "datadog") {
    return {
      ddsource: "projectspg",
      service: "ai-privacy-gateway",
      ddtags: `env:edge,event_type:${event.eventType}`,
      message: event,
    };
  }
  if (provider === "splunk") {
    const parsedTime = Date.parse(event.timestamp);
    return {
      time: Number.isFinite(parsedTime) ? Math.floor(parsedTime / 1000) : Math.floor(Date.now() / 1000),
      sourcetype: "projectspg:siem",
      source: "projectspg-edge",
      event,
    };
  }
  return event;
}

async function computeHmacSha256Hex(secret: string, payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Delivers a structured non-PII AuditEvent to a configured SIEM endpoint.
 */
export async function deliverSiemWebhook(
  event: AuditEvent,
  config: SiemWebhookConfig
): Promise<SiemDeliveryResult> {
  const start = performance.now();
  const provider: SiemProvider =
    config.provider === "datadog" || config.provider === "splunk" ? config.provider : "webhook";

  const check = validateSiemEndpointUrl(config.endpointUrl);
  if (!check.valid) {
    return {
      ok: false,
      status: 400,
      latencyMs: Math.round(performance.now() - start),
      provider,
      error: check.reason,
    };
  }

  const body = JSON.stringify(formatSiemPayload(event, provider));
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": "ProjectSPG-SIEM-Streamer/1.0",
  };

  if (config.authToken && config.authToken.trim()) {
    const tok = config.authToken.trim();
    if (provider === "datadog") {
      headers["DD-API-KEY"] = tok;
    } else if (provider === "splunk") {
      headers["Authorization"] = /^(Splunk|Bearer)\s+/i.test(tok) ? tok : `Splunk ${tok}`;
    } else {
      headers["Authorization"] = /^Bearer\s+/i.test(tok) ? tok : `Bearer ${tok}`;
    }
  }

  if (config.signingSecret && config.signingSecret.trim()) {
    const sigHex = await computeHmacSha256Hex(config.signingSecret.trim(), body);
    headers["X-SPG-Signature"] = `sha256=${sigHex}`;
  }

  try {
    const res = await fetch(config.endpointUrl, {
      method: "POST",
      headers,
      body,
      signal: AbortSignal.timeout(5000),
    });
    return {
      ok: res.ok,
      status: res.status,
      latencyMs: Math.round(performance.now() - start),
      provider,
      error: res.ok ? undefined : `Upstream returned HTTP ${res.status}`,
    };
  } catch (err: any) {
    return {
      ok: false,
      status: 0,
      latencyMs: Math.round(performance.now() - start),
      provider,
      error: err?.message || "Network error delivering SIEM webhook",
    };
  }
}

/**
 * Extracts optional per-request SIEM webhook configuration from request headers.
 */
export function resolveSiemConfigFromHeaders(
  getHeader: (name: string) => string | undefined
): SiemWebhookConfig | undefined {
  const endpointUrl = getHeader("x-siem-webhook-url")?.trim();
  if (!endpointUrl) return undefined;
  const rawProvider = (getHeader("x-siem-provider") || "webhook").toLowerCase().trim();
  const provider: SiemProvider =
    rawProvider === "datadog" || rawProvider === "splunk" ? rawProvider : "webhook";
  return {
    enabled: true,
    provider,
    endpointUrl,
    authToken: getHeader("x-siem-auth-token"),
    signingSecret: getHeader("x-siem-signing-secret"),
  };
}
