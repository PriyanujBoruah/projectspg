import { serve } from "@hono/node-server";
import { createApiApp } from "./app";

const procEnv = (globalThis as any).process?.env;
const port = Number(procEnv?.PORT) || 8787;
const onPremMode = procEnv?.ON_PREM_MODE === "true" || procEnv?.ON_PREM_MODE === "1";

const app = createApiApp({
  includeSaasRoutes: !onPremMode,
  includeRootStatus: true,
});

console.log(
  `🛡️  ProjectSPG API Gateway running on port ${port} (mode: ${onPremMode ? "on-prem" : "standard"})`
);

serve({
  fetch: app.fetch,
  port,
});
