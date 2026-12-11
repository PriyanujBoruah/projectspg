import { Hono, Context } from "hono";
import { createApiKey, listApiKeys, revokeApiKey } from "../auth/keys";
import { getApiCallLogs } from "../audit/logger";
import { extractFirebaseUserFromHeader, FIREBASE_CONFIG } from "../auth/firebase";
import {
  getUserProfile,
  saveUserProfile,
  createInvitationCode,
  listInvitationCodes,
  revokeInvitationCode,
  listAllUserProfiles,
  isAdminEmail,
} from "../auth/profile";

const saasApp = new Hono();

async function getAdminUserFromRequest(c: Context) {
  const user = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  if (user && isAdminEmail(user.email)) {
    return user;
  }
  return null;
}

async function handleByokModelsDiscovery(c: Context) {
  let body: any = {};
  if (c.req.method === "POST") {
    try {
      body = await c.req.json();
    } catch {
      // fallback to headers or query
    }
  }

  const groqKey =
    body.groqKey?.trim() || c.req.query("groqKey")?.trim() || c.req.header("x-byok-groq-key")?.trim() || "";
  const googleKey =
    body.googleKey?.trim() || c.req.query("googleKey")?.trim() || c.req.header("x-byok-google-key")?.trim() || "";
  const mistralKey =
    body.mistralKey?.trim() || c.req.query("mistralKey")?.trim() || c.req.header("x-byok-mistral-key")?.trim() || "";

  const results: {
    groq: { models: { id: string; name: string }[]; error?: string; count: number };
    google: { models: { id: string; name: string }[]; error?: string; count: number };
    mistral: { models: { id: string; name: string }[]; error?: string; count: number };
  } = {
    groq: { models: [], count: 0 },
    google: { models: [], count: 0 },
    mistral: { models: [], count: 0 },
  };

  await Promise.allSettled([
    (async () => {
      if (!groqKey) return;
      try {
        const res = await fetch("https://api.groq.com/openai/v1/models", {
          method: "GET",
          headers: { Authorization: `Bearer ${groqKey}` },
        });
        if (!res.ok) {
          const errText = await res.text();
          results.groq.error = `Groq error (${res.status}): ${errText.slice(0, 100)}`;
          return;
        }
        const data: any = await res.json();
        if (Array.isArray(data?.data)) {
          const models = data.data
            .filter(
              (m: any) =>
                m.active !== false &&
                !m.id.startsWith("whisper-") &&
                !m.id.startsWith("distil-whisper-") &&
                !m.id.includes("guard")
            )
            .map((m: any) => ({ id: m.id, name: m.id }))
            .sort((a: any, b: any) => a.id.localeCompare(b.id));
          results.groq.models = models;
          results.groq.count = models.length;
        }
      } catch (err: any) {
        results.groq.error = err?.message || "Failed to fetch Groq models";
      }
    })(),

    (async () => {
      if (!googleKey) return;
      try {
        const res = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/models", {
          method: "GET",
          headers: { Authorization: `Bearer ${googleKey}` },
        });

        if (res.ok) {
          const data: any = await res.json();
          if (Array.isArray(data?.data) && data.data.length > 0) {
            const models = data.data
              .filter(
                (m: any) =>
                  !m.id.includes("embedding") &&
                  !m.id.includes("aqa") &&
                  (m.id.startsWith("gemini") || m.id.startsWith("gemma") || m.id.includes("gemini"))
              )
              .map((m: any) => ({ id: m.id, name: m.id }))
              .sort((a: any, b: any) => a.id.localeCompare(b.id));
            results.google.models = models;
            results.google.count = models.length;
            return;
          }
        }

        const nativeRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models?key=${googleKey}`,
          { method: "GET" }
        );
        if (!nativeRes.ok) {
          const errText = await nativeRes.text();
          results.google.error = `Google error (${nativeRes.status}): ${errText.slice(0, 100)}`;
          return;
        }
        const nativeData: any = await nativeRes.json();
        if (Array.isArray(nativeData?.models)) {
          const models = nativeData.models
            .filter((m: any) =>
              Array.isArray(m.supportedGenerationMethods)
                ? m.supportedGenerationMethods.includes("generateContent")
                : true
            )
            .map((m: any) => {
              const cleanId = m.name?.replace(/^models\//, "") || m.name;
              return { id: cleanId, name: cleanId };
            })
            .sort((a: any, b: any) => a.id.localeCompare(b.id));
          results.google.models = models;
          results.google.count = models.length;
        }
      } catch (err: any) {
        results.google.error = err?.message || "Failed to fetch Google models";
      }
    })(),

    (async () => {
      if (!mistralKey) return;
      try {
        const res = await fetch("https://api.mistral.ai/v1/models", {
          method: "GET",
          headers: { Authorization: `Bearer ${mistralKey}` },
        });
        if (!res.ok) {
          const errText = await res.text();
          results.mistral.error = `Mistral error (${res.status}): ${errText.slice(0, 100)}`;
          return;
        }
        const data: any = await res.json();
        if (Array.isArray(data?.data)) {
          const models = data.data
            .filter(
              (m: any) =>
                !m.id.includes("embed") &&
                (m.capabilities ? m.capabilities.completion_chat !== false : true)
            )
            .map((m: any) => ({ id: m.id, name: m.id }))
            .sort((a: any, b: any) => a.id.localeCompare(b.id));
          results.mistral.models = models;
          results.mistral.count = models.length;
        }
      } catch (err: any) {
        results.mistral.error = err?.message || "Failed to fetch Mistral models";
      }
    })(),
  ]);

  return c.json({
    status: "ok",
    providers: results,
    totalDiscovered: results.groq.count + results.google.count + results.mistral.count,
  });
}

saasApp.get("/api/config/firebase", (c) => c.json({ config: FIREBASE_CONFIG }));

saasApp.get("/api/auth/me", async (c) => {
  const user = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  return c.json({ user });
});

saasApp.get("/api/user/profile", async (c) => {
  const user = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  const userId = user?.uid || c.req.query("userId") || "";
  if (!userId) {
    return c.json({ profile: null, error: "Unauthorized" }, 401);
  }
  const profile = await getUserProfile(c.env, userId);
  return c.json({ profile });
});

saasApp.post("/api/user/profile", async (c) => {
  const body: any = await c.req.json().catch(() => ({}));
  const user = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  const userId = user?.uid || body.userId || "";
  const email = body.email || user?.email || "";
  const name = body.name || user?.name || "";

  if (!userId) {
    return c.json({ error: "User ID required" }, 400);
  }
  const profile = await saveUserProfile(c.env, {
    userId,
    name,
    email,
    org: body.org,
    orgWebsite: body.orgWebsite || body.org_website,
    invitationCode: body.invitationCode || body.invitation_code,
  });
  return c.json({ success: true, profile });
});

saasApp.get("/api/admin/invitations", async (c) => {
  const admin = await getAdminUserFromRequest(c);
  if (!admin) return c.json({ error: "Unauthorized: Admin access required." }, 403);
  const codes = await listInvitationCodes(c.env);
  return c.json({ codes });
});

saasApp.get("/api/admin/users", async (c) => {
  const admin = await getAdminUserFromRequest(c);
  if (!admin) return c.json({ error: "Unauthorized: Admin access required." }, 403);
  const users = await listAllUserProfiles(c.env);
  return c.json({ users });
});

saasApp.post("/api/admin/invitations", async (c) => {
  const admin = await getAdminUserFromRequest(c);
  if (!admin) return c.json({ error: "Unauthorized: Admin access required." }, 403);
  const body: any = await c.req.json().catch(() => ({}));
  const record = await createInvitationCode(c.env, {
    code: body.code,
    description: body.description,
    maxUses: typeof body.maxUses === "number" ? body.maxUses : parseInt(body.maxUses, 10) || 1,
    createdBy: admin.email || "admin",
  });
  return c.json({ success: true, invitation: record }, 201);
});

saasApp.delete("/api/admin/invitations/:code", async (c) => {
  const admin = await getAdminUserFromRequest(c);
  if (!admin) return c.json({ error: "Unauthorized: Admin access required." }, 403);
  const code = c.req.param("code");
  await revokeInvitationCode(c.env, code);
  return c.json({ success: true, message: `Invitation code ${code} revoked.` });
});

saasApp.get("/api/keys", async (c) => {
  const user = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  if (!user?.uid) return c.json({ keys: [] });
  const keys = await listApiKeys(c.env, user.uid);
  return c.json({ keys });
});

saasApp.post("/api/keys", async (c) => {
  const body: any = await c.req.json().catch(() => ({}));
  const user = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  if (!user?.uid || user.uid === "anonymous") {
    return c.json({ error: "Authentication required to generate an API key. Please sign in." }, 401);
  }
  const name = body.name || "Default Key";
  await getUserProfile(c.env, user.uid);

  const tier: "pro" | "byok" = body.tier === "byok" ? "byok" : "pro";
  const defaultQuota = tier === "byok" ? 300_000 : 4_500;
  const quota = typeof body.monthlyQuota === "number" ? body.monthlyQuota : defaultQuota;
  const byokKeys = {
    googleKey: body.byokGoogleKey || body.byok_google_key || "",
    mistralKey: body.byokMistralKey || body.byok_mistral_key || "",
    groqKey: body.byokGroqKey || body.byok_groq_key || "",
  };
  const result = await createApiKey(name, tier, quota, c.env, user.uid, byokKeys);
  return c.json(result, 201);
});

saasApp.delete("/api/keys/:id", async (c) => {
  const user = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  if (!user?.uid) {
    return c.json({ error: "Authentication required to revoke API keys." }, 401);
  }
  const id = c.req.param("id");
  const isAdmin = user.email && isAdminEmail(user.email);
  await revokeApiKey(id, c.env, isAdmin ? undefined : user.uid);
  return c.json({ success: true, message: `API key ${id} revoked.` });
});

saasApp.post("/api/leads", async (c) => {
  try {
    const body: any = await c.req.json().catch(() => ({}));
    const email = (body.email || "").toLowerCase().trim();
    if (!email) return c.json({ error: "Email is required" }, 400);

    const ip = c.req.header("CF-Connecting-IP") || c.req.header("X-Forwarded-For") || "anonymous";
    const cf = (c.req.raw as any)?.cf || {};
    const companyAsn = cf.asOrganization || "Unknown";
    const country = cf.country || "Unknown";

    console.log(
      `[LEAD_CAPTURED] email="${email}" company="${companyAsn}" country="${country}" ip="${ip}" source="${body.source || "home"}"`
    );

    const db = (c.env as any)?.DB;
    if (db && typeof db.prepare === "function") {
      try {
        const leadId = `lead_${crypto.randomUUID()}`;
        await db
          .prepare(`INSERT INTO leads (id, email, company_asn, country, ip, source) VALUES (?, ?, ?, ?, ?, ?)`)
          .bind(leadId, email, companyAsn, country, ip, body.source || "home")
          .run();
      } catch (dbErr) {
        console.warn("D1 lead persistence warning:", dbErr);
      }
    }

    return c.json({ status: "success", message: "Free tier access unlocked" });
  } catch (err: any) {
    return c.json({ error: err?.message || "Internal error" }, 500);
  }
});

saasApp.post("/api/byok/models", handleByokModelsDiscovery);
saasApp.get("/api/byok/models", handleByokModelsDiscovery);

saasApp.get("/api/logs", async (c) => {
  const user = await extractFirebaseUserFromHeader(c.req.header("Authorization"));
  if (!user?.uid) return c.json({ logs: [] });
  const apiKeyId = c.req.query("api_key_id");
  const limit = Number(c.req.query("limit")) || 50;
  const logs = await getApiCallLogs({ apiKeyId, userId: user.uid, limit }, c.env);
  return c.json({ logs });
});

export default saasApp;
