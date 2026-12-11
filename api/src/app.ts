import { Hono } from "hono";
import { cors } from "hono/cors";
import tokenizationApp from "./routes/tokenization";
import openaiApp from "./routes/openai";
import saasApp from "./routes/saas";
import { createAuthMiddleware } from "./auth/keys";
import { getApiCallLogs } from "./audit/logger";

export interface ApiAppOptions {
  /** Mount SaaS Firebase/D1 account & lead endpoints (disable for air-gapped on-prem) */
  includeSaasRoutes?: boolean;
  /** Mount standalone root "/" text response when not wrapped by web/ */
  includeRootStatus?: boolean;
}

export function applyApiCors(app: Hono) {
  app.use(
    "*",
    cors({
      origin: (origin) => origin || "*",
      allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowHeaders: [
        "Content-Type",
        "Authorization",
        "api-key",
        "x-api-key",
        "x-spg-api-key",
        "x-detection-categories",
        "x-categories",
        "x-custom-entities",
        "x-custom-keywords",
        "x-tokenization-mode",
        "x-upstream-base-url",
        "x-upstream-url",
        "x-preserve-session",
        "x-vault-encryption-key",
        "OpenAI-Organization",
        "OpenAI-Project",
      ],
      exposeHeaders: [
        "Content-Length",
        "X-Kms-Status",
        "x-privacy-gateway",
        "x-privacy-session-id",
        "x-privacy-entities-intercepted",
        "x-privacy-latency-us",
        "x-privacy-mode",
      ],
      maxAge: 86400,
    })
  );

  app.options("*", (c) => c.body(null, 204));
}

export function createApiApp(options: ApiAppOptions = {}): Hono {
  const { includeSaasRoutes = true, includeRootStatus = false } = options;
  const app = new Hono();

  applyApiCors(app);

  // Enterprise security headers
  app.use("*", async (c, next) => {
    await next();
    c.header("X-Content-Type-Options", "nosniff");
    c.header("X-Frame-Options", "DENY");
    c.header("Referrer-Policy", "strict-origin-when-cross-origin");
    c.header("X-Permitted-Cross-Domain-Policies", "none");
  });

  // Mount API Key Authentication Middleware on /v1 routes
  app.use("/v1/*", createAuthMiddleware());

  // Mount Data De-identification & Reversible Tokenization Engine on /v1
  app.route("/v1", tokenizationApp);

  // Mount Drop-In OpenAI Wire-Compatible Gateway on /v1 and / (for root baseURL configs)
  app.route("/v1", openaiApp);
  app.route("/", openaiApp);

  app.get("/v1/logs", async (c) => {
    const apiKeyRecord = (c as any).get("apiKeyRecord");
    const limit = Number(c.req.query("limit")) || 50;
    if (!apiKeyRecord?.id) {
      return c.json({ object: "list", data: [] });
    }
    const logs = await getApiCallLogs(
      { apiKeyId: apiKeyRecord.id, userId: apiKeyRecord.user_id, limit },
      c.env
    );
    return c.json({ object: "list", data: logs });
  });

  if (includeSaasRoutes) {
    app.route("/", saasApp);
  }

  // Health check endpoint
  app.get("/health", (c) => {
    return c.json({
      status: "ok",
      version: "2.0.0",
      mode: includeSaasRoutes ? "full" : "on-prem",
      features: [
        "de-identification",
        "detokenization",
        "openai-proxy",
        "streaming-sse",
        "embeddings",
        "byok-kms",
        "siem-audit",
        "api-keys",
      ],
    });
  });

  if (includeRootStatus) {
    app.get("/", (c) => {
      return c.json({
        service: "ProjectSPG Sovereign Privacy Gateway",
        status: "active",
        version: "2.0.0",
        endpoints: ["/v1/chat/completions", "/v1/embeddings", "/v1/tokenize", "/v1/detokenize", "/health"],
      });
    });
  }

  return app;
}

export const apiApp = createApiApp({ includeSaasRoutes: true, includeRootStatus: false });
export default apiApp;
