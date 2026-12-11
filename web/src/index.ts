import { Hono } from "hono";
import { createApiApp, applyApiCors } from "../../api/src/app";
import { DASHBOARD_HTML } from "./dashboard";
import { COMMAND_CENTER_HTML } from "./command_center";
import { HOME_HTML } from "./home";
import { BENCHMARK_BLOG_HTML } from "./blog_benchmark";
import { COUNTRIES_BLOG_HTML } from "./blog_countries";
import { INDUSTRIES_BLOG_HTML } from "./blog_industries";
import { STACK_BLOG_HTML } from "./blog_stack";
import { PRIVACY_POLICY_HTML } from "./legal_privacy";
import { TERMS_OF_SERVICE_HTML } from "./legal_terms";
import { LOGO_DATA_URIS, LOGO_FILES } from "./assets/logos";
import { BLOG_IMAGE_DATA_URIS, BLOG_IMAGE_FILES } from "./assets/images";
import { PROJECTSPG_LOGO_SVG } from "./assets/brand";

const app = new Hono();

applyApiCors(app);

// Serve Modern Developer-First Home Landing Page (Primary Homepage)
app.get("/", (c) => c.html(HOME_HTML));
app.get("/home", (c) => c.html(HOME_HTML));

// Serve Single-File Enterprise Console & Interactive Playground
app.get("/dashboard", (c) => c.html(DASHBOARD_HTML));
app.get("/console", (c) => c.html(DASHBOARD_HTML));
app.get("/playground", (c) => c.html(DASHBOARD_HTML));

// Serve Dedicated API Command Center & Sandbox
app.get("/command-center", (c) => c.html(COMMAND_CENTER_HTML));
app.get("/command-center/", (c) => c.html(COMMAND_CENTER_HTML));

// Serve Technical Benchmark & Empirical Reliability Blog
app.get("/blog", (c) => c.redirect("/blog/benchmark"));
app.get("/blog/benchmark", (c) => c.html(BENCHMARK_BLOG_HTML));
app.get("/test-results", (c) => c.html(BENCHMARK_BLOG_HTML));
app.get("/test-results.html", (c) => c.html(BENCHMARK_BLOG_HTML));

// Serve Global Sovereign AI Privacy & Supported Countries Blog
app.get("/blog/countries", (c) => c.html(COUNTRIES_BLOG_HTML));
app.get("/countries", (c) => c.html(COUNTRIES_BLOG_HTML));
app.get("/supported-countries", (c) => c.html(COUNTRIES_BLOG_HTML));

// Serve Enterprise Guardrails for Regulated Industries Blog
app.get("/blog/industries", (c) => c.html(INDUSTRIES_BLOG_HTML));
app.get("/industries", (c) => c.html(INDUSTRIES_BLOG_HTML));
app.get("/supported-industries", (c) => c.html(INDUSTRIES_BLOG_HTML));

// Serve Open Model AI Stack & Ranked Market Leader Blog
app.get("/blog/stack", (c) => c.html(STACK_BLOG_HTML));
app.get("/blog/comparison", (c) => c.html(STACK_BLOG_HTML));
app.get("/blog/best-ai-privacy", (c) => c.html(STACK_BLOG_HTML));
app.get("/stack", (c) => c.html(STACK_BLOG_HTML));
app.get("/comparison", (c) => c.html(STACK_BLOG_HTML));

// Serve Legal & Compliance Pages (Privacy Policy, Terms of Service)
app.get("/privacy", (c) => c.html(PRIVACY_POLICY_HTML));
app.get("/privacy-policy", (c) => c.html(PRIVACY_POLICY_HTML));
app.get("/terms", (c) => c.html(TERMS_OF_SERVICE_HTML));
app.get("/terms-of-service", (c) => c.html(TERMS_OF_SERVICE_HTML));

// Official Brand Logo & Favicon Endpoints
app.get("/favicon.ico", (c) => {
  return new Response(PROJECTSPG_LOGO_SVG, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
});
app.get("/favicon.svg", (c) => {
  return new Response(PROJECTSPG_LOGO_SVG, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
});
app.get("/logo.svg", (c) => {
  return new Response(PROJECTSPG_LOGO_SVG, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
});

// Serve static logo images for easy referencing across the app
app.get("/logos/:filename", (c) => {
  const filename = c.req.param("filename");
  const entry = Object.entries(LOGO_FILES).find(
    ([_, file]) => file.toLowerCase() === filename.toLowerCase()
  );
  if (entry) {
    const dataUri = LOGO_DATA_URIS[entry[0] as keyof typeof LOGO_DATA_URIS];
    const base64Data = dataUri.split(",")[1];
    const binary = Uint8Array.from(atob(base64Data), (char) => char.charCodeAt(0));
    return new Response(binary, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    });
  }
  return c.text("Logo not found", 404);
});

// Serve static blog illustration images
app.get("/images/:filename", (c) => {
  const filename = c.req.param("filename");
  const normalized = filename.replace(/-v\d+/i, "").toLowerCase();
  const entry = Object.entries(BLOG_IMAGE_FILES).find(([_, file]) => {
    const fLower = file.toLowerCase();
    return fLower === filename.toLowerCase() || fLower === normalized;
  });
  if (entry) {
    const dataUri = BLOG_IMAGE_DATA_URIS[entry[0] as keyof typeof BLOG_IMAGE_DATA_URIS];
    const mimeMatch = dataUri.match(/^data:([^;]+);base64,/);
    const contentType = mimeMatch ? mimeMatch[1] : "image/png";
    const base64Data = dataUri.split(",")[1];
    const binary = Uint8Array.from(atob(base64Data), (char) => char.charCodeAt(0));
    return new Response(binary, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    });
  }
  return c.text("Image not found", 404);
});

// Mount all ProjectSPG API routes (/v1/*, /api/*, /health, root OpenAI proxy fallback)
const apiApp = createApiApp({ includeSaasRoutes: true, includeRootStatus: false });
app.route("/", apiApp);

export default app;
