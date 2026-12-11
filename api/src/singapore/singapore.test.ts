import { describe, it, expect, beforeAll } from "vitest";
import { resolveActiveRules } from "../tokenizer/patterns";
import { createApiApp } from "../app";
import { createApiKey } from "../auth/keys";
import { getRecentAuditEvents } from "../audit/logger";

describe("Singapore Compliance Packs (PDPA, MAS, Healthcare)", () => {
  const app = createApiApp({ includeSaasRoutes: false, includeRootStatus: true });
  let authHeader = "";

  beforeAll(async () => {
    const { rawKey } = await createApiKey("SG Enterprise Test", "enterprise", 100_000);
    authHeader = `Bearer ${rawKey}`;
  });

  it("should resolve sg_pdpa, sg_mas, sg_healthcare individually and via 'singapore' shorthand", () => {
    const pdpa = resolveActiveRules(["sg_pdpa"]);
    expect(pdpa.error).toBeUndefined();
    expect(pdpa.resolvedPacks).toContain("sg_pdpa");

    const mas = resolveActiveRules(["sg_mas"]);
    expect(mas.error).toBeUndefined();
    expect(mas.resolvedPacks).toContain("sg_mas");

    const hc = resolveActiveRules(["sg_healthcare"]);
    expect(hc.error).toBeUndefined();
    expect(hc.resolvedPacks).toContain("sg_healthcare");

    const sgAll = resolveActiveRules(["singapore"]);
    expect(sgAll.error).toBeUndefined();
    expect(sgAll.resolvedPacks).toEqual(
      expect.arrayContaining(["global", "sg_pdpa", "sg_mas", "sg_healthcare"])
    );
  });

  it("should tokenize and rehydrate Singapore PDPA entities (NRIC, +65 phone, SG postal, passport)", async () => {
    const prompt =
      "Applicant ID S1234567H, SG Passport E1234567A, Mobile: +65 9123 4567, Address: Singapore 048619.";

    const tokRes = await app.request("/v1/tokenize", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({ text: prompt, categories: ["sg_pdpa"] }),
    });
    expect(tokRes.status).toBe(200);
    const tokData: any = await tokRes.json();

    expect(tokData.sanitizedText).not.toContain("S1234567H");
    expect(tokData.sanitizedText).not.toContain("E1234567A");
    expect(tokData.sanitizedText).not.toContain("9123 4567");
    expect(tokData.sanitizedText).not.toContain("048619");
    expect(tokData.entitiesCount).toBeGreaterThanOrEqual(4);

    const detokRes = await app.request("/v1/detokenize", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({
        sessionId: tokData.sessionId,
        tokenizedText: tokData.sanitizedText,
      }),
    });
    expect(detokRes.status).toBe(200);
    const detokData: any = await detokRes.json();
    expect(detokData.rehydratedText).toBe(prompt);
  });

  it("should tokenize and rehydrate Singapore MAS financial entities (UEN, SWIFT, Bank Acct, PayNow, CMS License)", async () => {
    const prompt =
      "Transfer via DBSSSGSG from DBS 001-234567-8 for UEN 201912345K, PayNow UEN T08LL1234A, License CMS100123.";

    const tokRes = await app.request("/v1/tokenize", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({ text: prompt, categories: ["sg_mas"] }),
    });
    expect(tokRes.status).toBe(200);
    const tokData: any = await tokRes.json();

    expect(tokData.sanitizedText).not.toContain("DBSSSGSG");
    expect(tokData.sanitizedText).not.toContain("001-234567-8");
    expect(tokData.sanitizedText).not.toContain("201912345K");
    expect(tokData.sanitizedText).not.toContain("T08LL1234A");
    expect(tokData.sanitizedText).not.toContain("CMS100123");
    expect(tokData.entitiesCount).toBeGreaterThanOrEqual(5);

    const detokRes = await app.request("/v1/detokenize", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({
        sessionId: tokData.sessionId,
        tokenizedText: tokData.sanitizedText,
      }),
    });
    expect(detokRes.status).toBe(200);
    const detokData: any = await detokRes.json();
    expect(detokData.rehydratedText).toBe(prompt);
  });

  it("should tokenize and rehydrate Singapore Healthcare entities (NRIC, MRN, MCR, SNB, CHAS, Ward)", async () => {
    const prompt =
      "Patient S1234567H (MRN: SH9876543A, CHAS ID: CHAS998877) admitted to Ward 45, Bed 12 under Dr. M12345A and Nurse SNB654321B.";

    const tokRes = await app.request("/v1/tokenize", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({ text: prompt, categories: ["sg_healthcare"] }),
    });
    expect(tokRes.status).toBe(200);
    const tokData: any = await tokRes.json();

    expect(tokData.sanitizedText).not.toContain("S1234567H");
    expect(tokData.sanitizedText).not.toContain("SH9876543A");
    expect(tokData.sanitizedText).not.toContain("CHAS998877");
    expect(tokData.sanitizedText).not.toContain("Ward 45, Bed 12");
    expect(tokData.sanitizedText).not.toContain("M12345A");
    expect(tokData.sanitizedText).not.toContain("SNB654321B");
    expect(tokData.entitiesCount).toBeGreaterThanOrEqual(6);

    const detokRes = await app.request("/v1/detokenize", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({
        sessionId: tokData.sessionId,
        tokenizedText: tokData.sanitizedText,
      }),
    });
    expect(detokRes.status).toBe(200);
    const detokData: any = await detokRes.json();
    expect(detokData.rehydratedText).toBe(prompt);
  });

  it("should tokenize and rehydrate extended PDPA identifiers (HDB address, DOB, vehicle plate, Work Pass, CPF, standalone phone) and emit DPO audit metadata", async () => {
    const prompt =
      "Resident at Blk 123 Tampines Street 11 #04-567, DOB: 14/05/1990, EP No: G1234567A, CPF Acct: 12345678, Vehicle SBA1234A, reach at 9876 5432.";

    const tokRes = await app.request("/v1/tokenize", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({ text: prompt, categories: ["sg_pdpa"] }),
    });
    expect(tokRes.status).toBe(200);
    const tokData: any = await tokRes.json();

    expect(tokData.sanitizedText).not.toContain("Blk 123 Tampines Street 11 #04-567");
    expect(tokData.sanitizedText).not.toContain("14/05/1990");
    expect(tokData.sanitizedText).not.toContain("G1234567A");
    expect(tokData.sanitizedText).not.toContain("12345678");
    expect(tokData.sanitizedText).not.toContain("SBA1234A");
    expect(tokData.sanitizedText).not.toContain("9876 5432");
    expect(tokData.entitiesCount).toBeGreaterThanOrEqual(6);

    const events = getRecentAuditEvents({ sessionId: tokData.sessionId });
    expect(events.length).toBeGreaterThanOrEqual(1);
    expect(events[0].metadata).toMatchObject({
      complianceFrameworks: ["SG-PDPA-2012"],
      crossBorderPiiBlocked: true,
      retentionPolicy: "ephemeral-ram-ttl",
    });

    const detokRes = await app.request("/v1/detokenize", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({
        sessionId: tokData.sessionId,
        tokenizedText: tokData.sanitizedText,
      }),
    });
    expect(detokRes.status).toBe(200);
    const detokData: any = await detokRes.json();
    expect(detokData.rehydratedText).toBe(prompt);
  });
});
