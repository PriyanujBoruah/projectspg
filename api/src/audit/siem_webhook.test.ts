import { describe, it, expect, vi, afterEach } from "vitest";
import {
  validateSiemEndpointUrl,
  formatSiemPayload,
  deliverSiemWebhook,
  resolveSiemConfigFromHeaders,
} from "./siem_webhook";
import type { AuditEvent } from "./logger";

const sampleEvent: AuditEvent = {
  eventId: "evt_test_1234",
  timestamp: "2026-12-20T00:00:00.000Z",
  eventType: "PROMPT_INTERCEPTED",
  sessionId: "sess_test_1",
  categoriesApplied: ["global_privacy"],
  entitiesCount: 1,
  entities: [{ ruleId: "RULE_EMAIL", token: "EMAIL_1", fingerprint: "abc123" }],
  engineLatencyUs: 250,
  kmsEncrypted: false,
  statusCode: 200,
};

describe("SIEM Webhook Streaming (Datadog, Splunk, Generic HTTPS)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("validates HTTPS endpoints and blocks SSRF private/metadata IPs", () => {
    expect(validateSiemEndpointUrl("https://http-intake.logs.datadoghq.com/api/v2/logs").valid).toBe(true);
    expect(validateSiemEndpointUrl("http://localhost:8088/services/collector").valid).toBe(true);
    expect(validateSiemEndpointUrl("http://example.com/webhook").valid).toBe(false);
    expect(validateSiemEndpointUrl("https://169.254.169.254/latest/meta-data").valid).toBe(false);
    expect(validateSiemEndpointUrl("https://10.0.0.5/hook").valid).toBe(false);
    expect(validateSiemEndpointUrl("https://192.168.1.10/hook").valid).toBe(false);
  });

  it("formats payloads cleanly for Datadog, Splunk HEC, and Generic Webhook", () => {
    const dd = formatSiemPayload(sampleEvent, "datadog");
    expect(dd.ddsource).toBe("projectspg");
    expect(dd.service).toBe("ai-privacy-gateway");
    expect(dd.message).toEqual(sampleEvent);

    const splunk = formatSiemPayload(sampleEvent, "splunk");
    expect(splunk.sourcetype).toBe("projectspg:siem");
    expect(splunk.event).toEqual(sampleEvent);
    expect(typeof splunk.time).toBe("number");

    const generic = formatSiemPayload(sampleEvent, "webhook");
    expect(generic).toEqual(sampleEvent);
  });

  it("delivers signed webhook payloads with provider-specific auth headers", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("ok", { status: 202 }));
    vi.stubGlobal("fetch", fetchMock);

    const res = await deliverSiemWebhook(sampleEvent, {
      enabled: true,
      provider: "splunk",
      endpointUrl: "https://splunk.example.com:8088/services/collector/event",
      authToken: "hec-secret-token",
      signingSecret: "my-hmac-secret",
    });

    expect(res.ok).toBe(true);
    expect(res.status).toBe(202);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0];
    const headers = init.headers as Record<string, string>;
    expect(headers["Authorization"]).toBe("Splunk hec-secret-token");
    expect(headers["X-SPG-Signature"]).toMatch(/^sha256=[a-f0-9]{64}$/);
  });

  it("resolves SIEM config from request headers", () => {
    const map: Record<string, string> = {
      "x-siem-webhook-url": "https://http-intake.logs.datadoghq.com/api/v2/logs",
      "x-siem-provider": "datadog",
      "x-siem-auth-token": "dd_key_123",
    };
    const cfg = resolveSiemConfigFromHeaders((k) => map[k.toLowerCase()]);
    expect(cfg?.enabled).toBe(true);
    expect(cfg?.provider).toBe("datadog");
    expect(cfg?.authToken).toBe("dd_key_123");
  });
});
