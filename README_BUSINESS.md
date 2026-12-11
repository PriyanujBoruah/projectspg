# ProjectSPG — Executive & Business Context README

> **Purpose of this document:** This file provides complete business, product, market, competitive, and link-directory context for **ProjectSPG** so that AI agents (including Google Antigravity 2.0) and team members working on **business prospecting, outbound outreach, partnerships, and market discovery** have accurate, verified facts at all times.

---

## 1. What Is ProjectSPG?

**ProjectSPG** (*"The Zero-Trust Privacy Gateway for Enterprise AI"*) is an edge-native, OpenAI-wire-compatible **AI privacy and data de-identification proxy** built on **Cloudflare Workers** and **Cloudflare D1**.

It sits between a company's applications (or internal employees/agents) and third-party Large Language Model (LLM) providers (OpenAI, Anthropic, Mistral AI, Google Gemini/Gemma, Groq, OpenRouter). Before any prompt leaves for an external AI provider, ProjectSPG intercepts, detects, and reversibly tokenizes sensitive data—such as Personally Identifiable Information (PII), Protected Health Information (PHI), financial/PCI data, and developer secrets—and then **rehydrates** the original values in real time as the LLM streams its response back.

- **One-line pitch:** *Drop-in privacy gateway that strips PII/secrets from LLM prompts in 86 microseconds at the edge and restores them seamlessly in the AI response—with zero code rewrites.*
- **Founder / Author:** Priyanuj Boruah
- **Deployment Architecture:** Serverless Global Edge (Cloudflare Workers across 300+ global PoPs + Cloudflare D1 SQLite)

---

## 2. The Core Business Problem Solved

Enterprise engineering and security teams face a universal deadlock when adopting generative AI:

1. **The Adoption Imperative:** Teams want frontier LLM intelligence (GPT, Gemini, Mistral, Llama/Groq) for customer support, coding, document analysis, and internal copilots.
2. **The Compliance Blocker:** Strict data regulations—**GDPR** (EU), **HIPAA** (US Healthcare), **PCI-DSS / GLBA** (Banking), **India DPDP Act**, **Singapore PDPA**, **SOC 2**, and **ITAR**—prohibit sending raw customer PII, health records, payment numbers, or secrets to third-party LLM APIs.
3. **Why Existing Solutions Fail:**
   - **Heavy Python/NLP Containers (e.g., Microsoft Presidio, spaCy):** Add **50ms–300ms+** of latency per request and require managing expensive GPU/container infrastructure.
   - **Irreversible Redaction (`[REDACTED]`):** Destroys prompt context so the LLM loses track of who/what is being discussed, breaking downstream workflows and customer-facing responses.
   - **Self-Hosting Open Models Only:** Forces high GPU capex and sacrifices frontier model quality.

**ProjectSPG solves all three** by running deterministic, reversible, sub-millisecond tokenization at the network edge with **1-line OpenAI SDK compatibility**.

---

## 3. How ProjectSPG Works (4-Step Pipeline)

1. **Prompt Interception:** Application sends a standard OpenAI-format request to `https://api.projectspg.info/v1/chat/completions`.
2. **Sub-Millisecond Edge Tokenization (86 µs median):** Scans the prompt using compiled regex, mathematical checksums (e.g., Luhn for credit cards, IBAN validation), and Shannon entropy across **109 sovereign jurisdictions** and **10 global regions**.
   - **Structural Mode:** Swaps sensitive entities with typed placeholders (e.g., `alice@acme.com` → `EMAIL_1`, card number → `CARD_1`), preserving semantic context for the LLM.
   - **FPE Mode (Format-Preserving Encryption):** Preserves format structure where needed.
   - **Custom Entity Dictionaries:** Enterprises can pass custom keywords/entities via `x-custom-entities` / `x-custom-keywords` headers.
   - **Optional Vault Encryption:** Supports client-supplied KMS/encryption keys (`x-vault-encryption-key`).
3. **Zero-Trust Upstream Inference:** Forwards only the sanitized prompt to the upstream LLM provider (OpenAI, Mistral, Groq, Google AI Studio, OpenRouter, or custom endpoints).
4. **Real-Time Streaming Rehydration:** As the LLM streams tokens back via Server-Sent Events (SSE), ProjectSPG reverses the mapping on the fly so the client application receives the complete, contextual answer containing the original entities.

---

## 4. Verified Empirical Benchmarks & Proof Points

Use these verified metrics in sales decks, cold outreach, and technical credibility conversations (audited in `/blog/benchmark`):

| Metric | Verified Result | Business Significance |
| :--- | :--- | :--- |
| **Corpus Evaluated** | **9,334,805 prompts** (~1.94B tokens) | Tested at production scale across LMSYS, OpenOrca, WildChat, Enron, Twitter Support, and Sovereign ID synthesis. |
| **Protected Entities Tested** | **10,281,399 entities** | Real-world punctuation, code blocks, Unicode, and multi-jurisdiction IDs. |
| **Exact Roundtrip Fidelity** | **100.00%** (`rehydrated === original`) | Zero character drift, zero dropped entities, zero context corruption. |
| **Median Engine Latency** | **86 µs** (0.086 ms) | Virtually invisible compared to 50ms–300ms Python NLP pipelines. |
| **p95 / p99 Engine Latency** | **142 µs** (p95) / **218 µs** (p99) | Predictable enterprise SLA stability. |
| **Single-Node Throughput** | **17,735 prompts/sec** | High-concurrency readiness. |
| **Full HTTPS Edge Latency** | **13.3 ms** | Global Cloudflare edge roundtrip overhead. |
| **Jurisdictional Coverage** | **109 countries / 10 regions** | Global compliance out of the box (North/South America, EU, Europe non-EU, SEA, Asia non-SEA, Africa, Oceania, Corporate, Global). |

---

## 5. Target Market & Ideal Customer Profiles (ICPs)

### Primary Target Verticals
1. **FinTech, Banking & Insurance**
   - *Pain:* PCI-DSS, GLBA, IBANs, PANs, SSNs, account numbers leaking into AI copilots or support bots.
   - *Relevant Backlink:* `https://projectspg.info/blog/industries`
2. **Healthcare & HealthTech**
   - *Pain:* HIPAA compliance and clinical PHI protection when summarizing patient notes or running triage bots.
   - *Relevant Backlink:* `https://projectspg.info/blog/industries`
3. **LegalTech & Professional Services**
   - *Pain:* Preserving attorney-client privilege, M&A confidentiality, and client names during AI document review.
4. **Global / Cross-Border SaaS Enterprises**
   - *Pain:* Operating across US, EU (GDPR), India (DPDP Act), and Singapore (PDPA) with region-specific national IDs (SSN, Aadhaar, NRIC, Codice Fiscale, etc.).
   - *Relevant Backlink:* `https://projectspg.info/blog/countries`
5. **DevSecOps & AI Engineering Teams**
   - *Pain:* Engineers accidentally pasting API keys, tokens, internal IPs, or customer emails into LLM coding/chat tools, or needing fast drop-in DLP without maintaining Presidio servers.
   - *Relevant Backlink:* `https://projectspg.info/blog/stack`

### Key Buyer & Champion Personas
- **CTO / VP of Engineering / Staff AI Engineer:** Cares about **86 µs latency**, **1-line OpenAI drop-in integration**, SSE streaming support, and zero GPU infrastructure overhead.
- **CISO / Head of Security / DPO (Data Protection Officer):** Cares about **zero-trust edge interception**, **109-country compliance**, **SIEM audit logs**, and **reversible encryption**.
- **AI Product Manager / Startup Founder:** Cares about **unblocking enterprise deals** that are stalled by security/procurement reviews.

---

## 6. Competitive Positioning

| Capability | ProjectSPG | Microsoft Presidio / spaCy | Irreversible Redactors |
| :--- | :--- | :--- | :--- |
| **Execution Latency** | **86 µs** (Edge V8) | 50 ms – 300 ms+ (Python) | Varies |
| **Reversible Rehydration** | **Yes (100% fidelity, streaming)** | Requires custom glue code | No (`[REDACTED]` breaks UX) |
| **Infrastructure Needed** | **Zero (Serverless Edge / Drop-in URL)** | Self-hosted Docker / GPU / K8s | Often self-hosted |
| **OpenAI Drop-In Wire Compatible** | **Yes (`baseURL` swap)** | No (library/REST wrapper) | Rarely |
| **Jurisdictions Supported** | **109 countries + Global secrets** | Primarily US/EU/custom | Limited |

*(Detailed market comparison published at `https://projectspg.info/blog/stack`.)*

---

## 7. Current Product Model, Access & Limits

ProjectSPG is currently optimized for **frictionless early user acquisition and developer adoption**:
- **100% Free to Test & Sign Up:** No pricing paywalls, no waitlist, and no invitation codes required. Every registered account automatically receives Pro-level access.
- **No-Signup Playground:** Visitors can immediately test prompt tokenization, inspection, and rehydration directly on the website without creating an account.
- **Platform-Managed Inference Limits:** Up to **1 request per 5 seconds** and **150 requests per day** (shared across playground and API calls using platform keys).
- **BYOK (Bring Your Own Key) Mode:** Users can supply their own Google AI Studio, Mistral, Groq, or OpenAI keys for direct upstream routing with **10,000 requests/day** and **no per-minute throttling**.

---

## 8. Official URLs, Backlinks & API Endpoints

Use these exact verified links when generating outreach emails, landing page references, social posts, partner briefs, or market research queries:

### Core Web Properties
- **Main Website / Landing Page:** https://projectspg.info (also https://www.projectspg.info and https://projectspg.info/home)
- **Interactive Playground & Developer Console:** https://projectspg.info/dashboard (aliases: https://projectspg.info/console , https://projectspg.info/playground)
- **GitHub Repository:** https://github.com/PriyanujBoruah/projectspg

### Content, Benchmarks & SEO Backlinks (Use by Persona)
- **Empirical Benchmark Report (Best for CTOs & Engineers):**
  - Primary: https://projectspg.info/blog/benchmark
  - Aliases: https://projectspg.info/blog , https://projectspg.info/test-results
- **109 Jurisdictions & Sovereign Compliance (Best for EU/APAC/Global DPOs):**
  - Primary: https://projectspg.info/blog/countries
  - Aliases: https://projectspg.info/countries , https://projectspg.info/supported-countries
- **Regulated Industries Guide — Healthcare, FinTech, Legal, Defense (Best for CISOs & Vertical Buyers):**
  - Primary: https://projectspg.info/blog/industries
  - Aliases: https://projectspg.info/industries , https://projectspg.info/supported-industries
- **Competitive Stack Comparison & Market Ranking (Best for Buyers Evaluating Alternatives):**
  - Primary: https://projectspg.info/blog/stack
  - Aliases: https://projectspg.info/blog/comparison , https://projectspg.info/blog/best-ai-privacy , https://projectspg.info/stack , https://projectspg.info/comparison
- **Dev.to Technical Article (External Publication Backlink):**
  - https://dev.to/priyanujboruah/how-we-built-an-86us-privacy-proxy-for-llms-93m-prompts-194b-tokens-benchmarked-4g7e

### Legal & Trust Pages
- **Privacy Policy:** https://projectspg.info/privacy (alias: https://projectspg.info/privacy-policy)
- **Terms of Service:** https://projectspg.info/terms (alias: https://projectspg.info/terms-of-service)

### Live API Gateway Endpoints
- **OpenAI Drop-In Base URL:** `https://api.projectspg.info/v1`
- **Chat Completions (Tokenize → Infer → Stream Rehydrate):** `POST https://api.projectspg.info/v1/chat/completions`
- **Embeddings (Sanitized):** `POST https://api.projectspg.info/v1/embeddings`
- **Model Catalog:** `GET https://api.projectspg.info/v1/models`
- **Standalone Tokenization API:** `POST https://api.projectspg.info/v1/tokenize`
- **Standalone Detokenization API:** `POST https://api.projectspg.info/v1/detokenize`
- **Audit Telemetry:** `GET https://api.projectspg.info/v1/audit/events`
- **Health Check:** `GET https://projectspg.info/health`

---

## 9. Guidelines for Business & Prospecting AI Agents

When using this README in a business-prospecting or market-discovery workspace:
1. **Lead with concrete engineering metrics, not vague hype:** Emphasize **86 µs latency**, **100.00% roundtrip fidelity across 9.33M prompts**, **109 jurisdictions**, and **1-line OpenAI `baseURL` compatibility**.
2. **Match the backlink to the prospect:**
   - Technical founders / AI engineers → link `https://projectspg.info/blog/benchmark` and `https://projectspg.info/dashboard`
   - Regulated industry leads (FinTech, HealthTech, Legal) → link `https://projectspg.info/blog/industries`
   - International / GDPR / DPDP / PDPA teams → link `https://projectspg.info/blog/countries`
   - Teams comparing Presidio / Lakera / Bedrock → link `https://projectspg.info/blog/stack`
3. **Low-friction CTA:** Prospects do **not** need to book a sales call or enter a credit card to evaluate ProjectSPG—they can test it live in 10 seconds at `https://projectspg.info/dashboard` or point a staging OpenAI client to `https://api.projectspg.info/v1` (with BYOK support).
4. **Accuracy guardrails:** Do not invent customer logos, SOC 2 Type II certifications, or revenue figures not explicitly provided by the founder. Present all benchmark numbers strictly as audited empirical evaluations of the ProjectSPG engine.
