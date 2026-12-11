export const COMMAND_CENTER_HTML = `<!DOCTYPE html>
<html lang="en" class="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ProjectSPG — API Command Center</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" href="/logo.png" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://cdn.prod.website-files.com" crossorigin>
  <link rel="preload" href="https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad1160936ed8972bccfa_the-future-regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad11f5c01ca7fba516ba_the-future-medium.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad117b7b7b625bfcb663_the-future-bold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            groq: {
              coral: '#f0523d',
              coralHover: '#e0422d',
              coralLight: '#fff5f3',
              dark: '#111827',
              grayBg: '#f8f9fa',
              grayBorder: '#ebecef',
              textMuted: '#6b7280',
              textSubtle: '#9ca3af',
              avatar: '#65233c'
            }
          },
          fontFamily: {
            sans: ['"The Future"', 'Inter', 'Arial', 'sans-serif'],
            mono: ['"The Future Mono"', 'JetBrains Mono', 'monospace']
          }
        }
      }
    }
  </script>

  <style>
    @font-face {
      font-family: 'The Future';
      src: url('https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad116649a2ce7e9e9c09_the-future-light.woff2') format('woff2');
      font-weight: 300;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'The Future';
      src: url('https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad1160936ed8972bccfa_the-future-regular.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'The Future';
      src: url('https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad11f5c01ca7fba516ba_the-future-medium.woff2') format('woff2');
      font-weight: 500;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'The Future';
      src: url('https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad117b7b7b625bfcb663_the-future-bold.woff2') format('woff2');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'The Future Mono';
      src: url('https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad11353cd03c54aee177_the-future-mono-regular.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'The Future Mono';
      src: url('https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad11906310338409a1c3_the-future-mono-medium.woff2') format('woff2');
      font-weight: 500;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: 'The Future Mono';
      src: url('https://cdn.prod.website-files.com/69654e88dce9154b5f1206dd/698cad1196b1cde8333da03a_the-future-mono-bold.woff2') format('woff2');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    .syn-keyword { color: #9333ea; font-weight: 500; }
    .syn-string { color: #16a34a; }
    .syn-number { color: #ea580c; }
    .syn-bool { color: #2563eb; }
    .syn-comment { color: #9ca3af; font-style: italic; }
    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: #d1d5db; }
    .seg-btn.active {
      background-color: #fff5f3;
      color: #f0523d;
      border-color: #f0523d;
      font-weight: 600;
    }
    .pack-chip.active {
      background-color: #fff5f3;
      color: #f0523d;
      border-color: rgba(240, 82, 61, 0.45);
      font-weight: 600;
    }
    .tab-btn.active {
      color: #111827;
      border-bottom-color: #f0523d;
    }
    .tab-pane { display: none; }
    .tab-pane.active { display: block; }
  </style>
</head>
<body class="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col bg-white text-groq-dark font-sans antialiased overflow-y-auto overflow-x-hidden w-full max-w-full selection:bg-[#f0523d]/20 selection:text-[#f0523d]">

  <!-- ========================================================================= -->
  <!-- TOP GLOBAL NAVBAR (Exact 52px height matching Playground / Console)       -->
  <!-- ========================================================================= -->
  <header class="sticky top-0 bg-white z-40 border-b border-gray-100 shadow-2xs">
    <div class="h-[52px] px-3 sm:px-4 lg:px-6 flex items-center justify-between">
      <!-- Left: Brand Logo + Sandbox Pill -->
      <div class="flex items-center gap-2 sm:gap-3.5">
        <a href="/" class="flex items-center gap-2 group cursor-pointer" title="Return to Home">
          <div class="w-6 h-6 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 1024 1024" fill="none" class="w-full h-full">
              <rect x="307" y="486" width="410" height="52" rx="26" fill="#000000" />
              <rect x="16" y="233" width="441" height="557" rx="80" fill="#F0523D" />
              <rect x="567" y="233" width="441" height="557" rx="80" fill="#2663EA" />
              <circle cx="236.5" cy="511.5" r="68.5" fill="#2663EA" />
              <circle cx="787.5" cy="511.5" r="68.5" fill="#F0523D" />
            </svg>
          </div>
          <span class="font-extrabold text-[20px] sm:text-[22px] tracking-tight text-groq-dark">project<span class="text-[#f0523d]">spg</span></span>
        </a>
      </div>

      <!-- Center: Desktop Navigation Tabs -->
      <div class="hidden sm:flex items-center gap-6 text-xs">
        <nav class="flex items-center gap-6 font-medium text-xs">
          <a href="/playground" class="nav-item text-groq-textMuted hover:text-groq-dark transition whitespace-nowrap">Playground</a>
          <a href="/dashboard" class="nav-item text-groq-textMuted hover:text-groq-dark transition whitespace-nowrap">API Keys</a>
          <a href="/dashboard" class="nav-item text-groq-textMuted hover:text-groq-dark transition whitespace-nowrap">Dashboard</a>
          <a href="/dashboard" class="nav-item text-groq-textMuted hover:text-groq-dark transition whitespace-nowrap">Docs</a>
          <a href="/command-center" class="nav-item text-[#f0523d] font-semibold transition whitespace-nowrap">Command Center</a>
        </nav>
      </div>

      <!-- Right Spacer -->
      <div class="flex items-center gap-2 sm:gap-3.5"></div>
    </div>

    <!-- Mobile Sub-Header Navigation Strip -->
    <div class="sm:hidden px-2 py-1.5 bg-[#fafafa] border-t border-gray-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
      <a href="/playground" class="flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-medium whitespace-nowrap text-groq-textMuted bg-white border border-gray-200/70 shadow-2xs">Playground</a>
      <a href="/dashboard" class="flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-medium whitespace-nowrap text-groq-textMuted bg-white border border-gray-200/70 shadow-2xs">Dashboard</a>
      <a href="/command-center" class="flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-semibold whitespace-nowrap text-[#f0523d] bg-orange-50 border border-[#f0523d]/30 shadow-2xs">Command Center</a>
    </div>
  </header>

  <!-- ========================================================================= -->
  <!-- MAIN WORKSPACE (Playground-matched split layout)                          -->
  <!-- ========================================================================= -->
  <div class="flex-1 grid grid-cols-1 lg:grid-cols-[330px_1fr] min-h-0">

    <!-- Left Sidebar: Mode & Policy Controls -->
    <aside class="bg-groq-grayBg border-b lg:border-b-0 lg:border-r border-groq-grayBorder p-4 space-y-4 overflow-y-auto">
      <div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-2">1. API Mode &amp; Endpoint</div>
        <div class="bg-white border border-groq-grayBorder rounded-xl p-3 space-y-3 shadow-2xs">
          <div>
            <label class="block text-[11px] font-semibold text-groq-textMuted mb-1" for="endpoint-mode">Target Workflow</label>
            <select id="endpoint-mode" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-2 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]">
              <option value="tokenize_roundtrip">Tokenize + Detokenize (/v1/tokenize -&gt; /v1/detokenize)</option>
              <option value="chat">OpenAI Chat Proxy (/v1/chat/completions)</option>
              <option value="embeddings">Embeddings Gateway (/v1/embeddings)</option>
              <option value="gemini">Gemini Native Proxy (/v1beta/models/:action)</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-groq-textMuted mb-1">Masking Mode (x-tokenization-mode)</label>
            <div class="grid grid-cols-2 gap-1.5">
              <button type="button" class="seg-btn active px-2.5 py-1.5 text-xs rounded-lg border border-groq-grayBorder bg-groq-grayBg text-groq-textMuted hover:text-groq-dark transition cursor-pointer" data-mode="structural">Structural</button>
              <button type="button" class="seg-btn px-2.5 py-1.5 text-xs rounded-lg border border-groq-grayBorder bg-groq-grayBg text-groq-textMuted hover:text-groq-dark transition cursor-pointer" data-mode="fpe">FPE (Synthetic)</button>
            </div>
          </div>
          <div id="chat-options" class="hidden space-y-2.5 pt-1 border-t border-gray-100">
            <div>
              <label class="block text-[11px] font-semibold text-groq-textMuted mb-1" for="model-select">Model</label>
              <select id="model-select" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-2 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]">
                <option value="spg-pro">spg-pro (ministral-8b-2512)</option>
                <option value="spg-mini">spg-mini (ministral-3b-2512)</option>
                <option value="spg-code">spg-code (codestral-2508)</option>
                <option value="spg-max">spg-max (mistral-large-2512)</option>
                <option value="openai/gpt-oss-120b">openai/gpt-oss-120b (Groq)</option>
                <option value="gemma-4-31b-it">gemma-4-31b-it (Google)</option>
                <option value="gemini-2.5-flash">gemini-2.5-flash (Google)</option>
                <option value="gpt-4o">gpt-4o (OpenAI)</option>
              </select>
            </div>
            <label class="flex items-center justify-between text-xs text-groq-dark cursor-pointer">
              <span>Stream SSE chunks</span>
              <input id="stream-toggle" type="checkbox" class="accent-[#f0523d] rounded" />
            </label>
          </div>
        </div>
      </div>

      <div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-2">2. Jurisdiction &amp; Compliance Packs</div>
        <div class="bg-white border border-groq-grayBorder rounded-xl p-3 shadow-2xs">
          <div id="pack-grid" class="flex flex-wrap gap-1.5"></div>
        </div>
      </div>

      <div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-2">3. Custom Entities &amp; Vault KMS</div>
        <div class="bg-white border border-groq-grayBorder rounded-xl p-3 space-y-2.5 shadow-2xs">
          <div>
            <label class="block text-[11px] font-semibold text-groq-textMuted mb-1" for="custom-keywords">Custom Keywords (comma-separated)</label>
            <input id="custom-keywords" type="text" placeholder="ProjectApollo, AcmeCorp, SECRET-42" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-groq-textMuted mb-1" for="vault-key">BYOK Vault Encryption Key (optional)</label>
            <input id="vault-key" type="password" placeholder="x-vault-encryption-key (AES-256-GCM)" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />
          </div>
          <div class="grid grid-cols-2 gap-2 items-end">
            <div>
              <label class="block text-[11px] font-semibold text-groq-textMuted mb-1" for="ttl-seconds">Session TTL (sec)</label>
              <input id="ttl-seconds" type="number" value="300" min="10" max="86400" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />
            </div>
            <label class="flex items-center justify-between text-xs text-groq-dark pb-1.5 cursor-pointer">
              <span>Purge on read</span>
              <input id="purge-toggle" type="checkbox" checked class="accent-[#f0523d] rounded" />
            </label>
          </div>
        </div>
      </div>

      <div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-2">4. Target Gateway &amp; Auth</div>
        <div class="bg-white border border-groq-grayBorder rounded-xl p-3 space-y-2.5 shadow-2xs">
          <div>
            <label class="block text-[11px] font-semibold text-groq-textMuted mb-1" for="gateway-url">Gateway Base URL</label>
            <input id="gateway-url" type="text" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-groq-textMuted mb-1" for="spg-api-key">x-spg-api-key (optional)</label>
            <input id="spg-api-key" type="password" placeholder="spg_live_... (blank = Public Free Tier)" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-groq-textMuted mb-1" for="upstream-url">x-upstream-base-url (optional)</label>
            <input id="upstream-url" type="text" placeholder="Auto-routed by model if blank" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Sandbox Workspace -->
    <main class="p-4 sm:p-6 space-y-4 overflow-y-auto bg-white">
      <!-- Presets Row -->
      <div class="flex items-center gap-2 flex-wrap">
        <span class="text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mr-1">Presets:</span>
        <button type="button" class="preset-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-groq-grayBg border border-groq-grayBorder text-groq-dark hover:border-[#f0523d] hover:text-[#f0523d] transition cursor-pointer" data-preset="pii">Mixed PII + Card</button>
        <button type="button" class="preset-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-groq-grayBg border border-groq-grayBorder text-groq-dark hover:border-[#f0523d] hover:text-[#f0523d] transition cursor-pointer" data-preset="singapore">Singapore PDPA / NRIC</button>
        <button type="button" class="preset-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-groq-grayBg border border-groq-grayBorder text-groq-dark hover:border-[#f0523d] hover:text-[#f0523d] transition cursor-pointer" data-preset="healthcare">Healthcare / HIPAA</button>
        <button type="button" class="preset-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-groq-grayBg border border-groq-grayBorder text-groq-dark hover:border-[#f0523d] hover:text-[#f0523d] transition cursor-pointer" data-preset="sql">SQL / Code (FPE)</button>
      </div>

      <!-- Telemetry Metrics Strip -->
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl px-3.5 py-2.5">
          <div class="text-[10px] font-semibold uppercase tracking-wider text-groq-textMuted">HTTP Status</div>
          <div id="m-status" class="text-sm font-bold font-mono text-groq-dark mt-1">—</div>
        </div>
        <div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl px-3.5 py-2.5">
          <div class="text-[10px] font-semibold uppercase tracking-wider text-groq-textMuted">Entities Intercepted</div>
          <div id="m-entities" class="text-sm font-bold font-mono text-groq-dark mt-1">0</div>
        </div>
        <div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl px-3.5 py-2.5">
          <div class="text-[10px] font-semibold uppercase tracking-wider text-groq-textMuted">Gateway Latency</div>
          <div id="m-latency" class="text-sm font-bold font-mono text-groq-dark mt-1">—</div>
        </div>
        <div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl px-3.5 py-2.5">
          <div class="text-[10px] font-semibold uppercase tracking-wider text-groq-textMuted">KMS Vault Status</div>
          <div id="m-kms" class="text-sm font-bold font-mono text-groq-dark mt-1">—</div>
        </div>
        <div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl px-3.5 py-2.5 col-span-2 sm:col-span-1">
          <div class="text-[10px] font-semibold uppercase tracking-wider text-groq-textMuted">Session ID</div>
          <div id="m-session" class="text-xs font-bold font-mono text-groq-dark mt-1 truncate">—</div>
        </div>
      </div>

      <!-- 3-Stage Sandbox Pipeline -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <!-- Stage 1 -->
        <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[290px]">
          <div class="px-4 py-3 border-b border-groq-grayBorder flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 text-xs font-bold text-groq-dark">
              <span class="w-5 h-5 rounded-md bg-[#fff5f3] border border-[#f0523d]/30 text-[#f0523d] inline-flex items-center justify-center text-[11px] font-bold">1</span>
              <span>Raw Input Payload</span>
            </div>
            <span id="input-bytes" class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-groq-grayBg border border-groq-grayBorder text-groq-textMuted">0 chars</span>
          </div>
          <div class="p-3.5 flex-1 flex flex-col gap-3">
            <textarea id="raw-input" class="flex-1 min-h-[170px] w-full bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark resize-y focus:outline-none focus:border-[#f0523d]" placeholder="Enter prompt or text with sensitive PII, cards, national IDs..."></textarea>
            <div class="flex items-center gap-2">
              <button id="run-btn" type="button" class="px-4 py-2 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white text-xs font-semibold shadow-2xs transition cursor-pointer disabled:opacity-60">Execute Pipeline</button>
              <button id="clear-btn" type="button" class="px-3 py-2 rounded-lg bg-white border border-groq-grayBorder hover:bg-groq-grayBg text-groq-dark text-xs font-medium transition cursor-pointer">Clear</button>
            </div>
          </div>
        </section>

        <!-- Stage 2 -->
        <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[290px]">
          <div class="px-4 py-3 border-b border-groq-grayBorder flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 text-xs font-bold text-groq-dark">
              <span class="w-5 h-5 rounded-md bg-[#fff5f3] border border-[#f0523d]/30 text-[#f0523d] inline-flex items-center justify-center text-[11px] font-bold">2</span>
              <span>Edge-Sanitized Output</span>
            </div>
            <span id="stage2-badge" class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-groq-grayBg border border-groq-grayBorder text-groq-textMuted">Idle</span>
          </div>
          <div class="p-3.5 flex-1 flex flex-col gap-3">
            <div id="sanitized-output" class="flex-1 min-h-[150px] max-h-[280px] overflow-auto bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark whitespace-pre-wrap break-words">Run the pipeline to inspect edge tokenization...</div>
            <div id="entity-chips" class="flex flex-wrap gap-1.5"></div>
          </div>
        </section>

        <!-- Stage 3 -->
        <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[290px]">
          <div class="px-4 py-3 border-b border-groq-grayBorder flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 text-xs font-bold text-groq-dark">
              <span class="w-5 h-5 rounded-md bg-[#fff5f3] border border-[#f0523d]/30 text-[#f0523d] inline-flex items-center justify-center text-[11px] font-bold">3</span>
              <span>Rehydrated Response</span>
            </div>
            <span id="roundtrip-badge" class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-groq-grayBg border border-groq-grayBorder text-groq-textMuted">Waiting</span>
          </div>
          <div class="p-3.5 flex-1 flex flex-col gap-3">
            <div id="rehydrated-output" class="flex-1 min-h-[150px] max-h-[280px] overflow-auto bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark whitespace-pre-wrap break-words">Rehydrated output or LLM response will appear here...</div>
            <div class="flex items-center gap-2">
              <button id="manual-detok-btn" type="button" class="px-3 py-2 rounded-lg bg-white border border-groq-grayBorder hover:bg-groq-grayBg text-groq-dark text-xs font-medium transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" disabled>Re-run Detokenize on Session</button>
            </div>
          </div>
        </section>
      </div>

      <!-- Bottom Telemetry & Code Export -->
      <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs overflow-hidden">
        <div class="px-4 bg-groq-grayBg border-b border-groq-grayBorder flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-1 overflow-x-auto no-scrollbar">
            <button type="button" class="tab-btn active px-3 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap" data-tab="json">Raw JSON Response</button>
            <button type="button" class="tab-btn px-3 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap" data-tab="audit">Live SIEM Audit (/v1/audit/events)</button>
            <button type="button" class="tab-btn px-3 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap" data-tab="curl">cURL Snippet</button>
            <button type="button" class="tab-btn px-3 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap" data-tab="python">Python</button>
          </div>
          <div class="flex items-center gap-2 py-1.5">
            <button id="refresh-audit-btn" type="button" class="px-2.5 py-1 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-xs font-medium transition cursor-pointer">Refresh SIEM</button>
            <button id="copy-code-btn" type="button" class="px-2.5 py-1 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-xs font-medium transition cursor-pointer">Copy Active Tab</button>
          </div>
        </div>
        <div id="pane-json" class="tab-pane active p-3.5">
          <pre id="json-pre" class="m-0 bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark overflow-x-auto whitespace-pre-wrap break-words">{}</pre>
        </div>
        <div id="pane-audit" class="tab-pane p-3.5">
          <pre id="audit-pre" class="m-0 bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark overflow-x-auto whitespace-pre-wrap break-words">Click "Refresh SIEM" or execute a request to load recent non-PII audit events.</pre>
        </div>
        <div id="pane-curl" class="tab-pane p-3.5">
          <pre id="curl-pre" class="m-0 bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark overflow-x-auto whitespace-pre-wrap break-words"></pre>
        </div>
        <div id="pane-python" class="tab-pane p-3.5">
          <pre id="python-pre" class="m-0 bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark overflow-x-auto whitespace-pre-wrap break-words"></pre>
        </div>
      </section>
    </main>
  </div>

  <script>
    (function () {
      const PACKS = [
        "all", "global", "north_america", "european_union", "europe_non_eu",
        "south_east_asia", "asia_non_sea", "south_america", "oceania", "africa",
        "corporate", "sg_pdpa", "sg_mas", "sg_healthcare"
      ];

      const PRESETS = {
        pii: {
          mode: "structural",
          packs: ["global", "north_america"],
          keywords: "ProjectApollo",
          text: "Hi, I am John Carter (john.carter@acme.io), SSN 123-45-6789. Please charge Visa 4532-0151-9988-1234 for ProjectApollo onboarding."
        },
        singapore: {
          mode: "structural",
          packs: ["south_east_asia", "sg_pdpa", "sg_mas"],
          keywords: "MarinaVault",
          text: "Customer Tan Wei Ming (NRIC S8912345A, +65 9123 4567, wei.ming@dbs-demo.sg) requested a MarinaVault wealth transfer."
        },
        healthcare: {
          mode: "structural",
          packs: ["global", "north_america", "sg_healthcare"],
          keywords: "Ward-7B",
          text: "Patient Elena Rostova (elena.r@clinic.org) admitted to Ward-7B. Contact +1-415-555-0142 for discharge summary."
        },
        sql: {
          mode: "fpe",
          packs: ["all"],
          keywords: "InternalDB",
          text: "SELECT * FROM users WHERE email = 'alice.wong@corp.io' AND ssn = '987-65-4321' AND card = '4532-0151-9988-5678'; -- InternalDB"
        }
      };

      const STATUS_BASE = "text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ";
      const STATUS_IDLE = STATUS_BASE + "bg-groq-grayBg border-groq-grayBorder text-groq-textMuted";
      const STATUS_OK = STATUS_BASE + "bg-emerald-50 border-emerald-200 text-emerald-700";
      const STATUS_ERR = STATUS_BASE + "bg-red-50 border-red-200 text-red-700";

      const state = {
        maskingMode: "structural",
        selectedPacks: new Set(["all"]),
        lastSessionId: "",
        lastSanitizedText: "",
        activeTab: "json"
      };

      const els = {
        endpointMode: document.getElementById("endpoint-mode"),
        chatOptions: document.getElementById("chat-options"),
        modelSelect: document.getElementById("model-select"),
        streamToggle: document.getElementById("stream-toggle"),
        packGrid: document.getElementById("pack-grid"),
        customKeywords: document.getElementById("custom-keywords"),
        vaultKey: document.getElementById("vault-key"),
        ttlSeconds: document.getElementById("ttl-seconds"),
        purgeToggle: document.getElementById("purge-toggle"),
        gatewayUrl: document.getElementById("gateway-url"),
        spgApiKey: document.getElementById("spg-api-key"),
        upstreamUrl: document.getElementById("upstream-url"),
        rawInput: document.getElementById("raw-input"),
        inputBytes: document.getElementById("input-bytes"),
        runBtn: document.getElementById("run-btn"),
        clearBtn: document.getElementById("clear-btn"),
        manualDetokBtn: document.getElementById("manual-detok-btn"),
        sanitizedOutput: document.getElementById("sanitized-output"),
        rehydratedOutput: document.getElementById("rehydrated-output"),
        entityChips: document.getElementById("entity-chips"),
        stage2Badge: document.getElementById("stage2-badge"),
        roundtripBadge: document.getElementById("roundtrip-badge"),
        mStatus: document.getElementById("m-status"),
        mEntities: document.getElementById("m-entities"),
        mLatency: document.getElementById("m-latency"),
        mKms: document.getElementById("m-kms"),
        mSession: document.getElementById("m-session"),
        jsonPre: document.getElementById("json-pre"),
        auditPre: document.getElementById("audit-pre"),
        curlPre: document.getElementById("curl-pre"),
        pythonPre: document.getElementById("python-pre"),
        refreshAuditBtn: document.getElementById("refresh-audit-btn"),
        copyCodeBtn: document.getElementById("copy-code-btn")
      };

      els.gatewayUrl.value = window.location.origin;
      els.rawInput.value = PRESETS.pii.text;
      els.customKeywords.value = PRESETS.pii.keywords;

      function renderPacks() {
        els.packGrid.textContent = "";
        PACKS.forEach((pack) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pack-chip text-[11px] px-2 py-1 rounded-md bg-groq-grayBg border border-groq-grayBorder text-groq-textMuted hover:text-groq-dark transition cursor-pointer" + (state.selectedPacks.has(pack) ? " active" : "");
          btn.textContent = pack;
          btn.addEventListener("click", () => {
            if (pack === "all") {
              state.selectedPacks = new Set(["all"]);
            } else {
              state.selectedPacks.delete("all");
              if (state.selectedPacks.has(pack)) {
                state.selectedPacks.delete(pack);
              } else {
                state.selectedPacks.add(pack);
              }
              if (state.selectedPacks.size === 0) {
                state.selectedPacks.add("all");
              }
            }
            renderPacks();
            updateSnippets();
          });
          els.packGrid.appendChild(btn);
        });
      }

      function getBaseUrl() {
        return (els.gatewayUrl.value || window.location.origin).trim().replace(/\\/+$/, "");
      }

      function buildCommonHeaders() {
        const headers = { "Content-Type": "application/json" };
        const apiKey = els.spgApiKey.value.trim();
        const keywords = els.customKeywords.value.trim();
        const vaultKey = els.vaultKey.value.trim();
        const upstream = els.upstreamUrl.value.trim();
        if (apiKey) headers["x-spg-api-key"] = apiKey;
        if (keywords) headers["x-custom-entities"] = keywords;
        if (vaultKey) headers["x-vault-encryption-key"] = vaultKey;
        if (upstream) headers["x-upstream-base-url"] = upstream;
        headers["x-tokenization-mode"] = state.maskingMode;
        headers["x-detection-categories"] = Array.from(state.selectedPacks).join(",");
        return headers;
      }

      function updateCharCount() {
        els.inputBytes.textContent = els.rawInput.value.length + " chars";
      }

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function updateSnippets() {
        const base = getBaseUrl();
        const epMode = els.endpointMode.value;
        const cats = Array.from(state.selectedPacks);
        const text = els.rawInput.value || "";
        const kw = els.customKeywords.value.split(",").map((s) => s.trim()).filter(Boolean);

        let path = "/v1/tokenize";
        let payload = { text, mode: state.maskingMode, categories: cats, customKeywords: kw };
        if (epMode === "chat") {
          path = "/v1/chat/completions";
          payload = {
            model: els.modelSelect.value,
            messages: [{ role: "user", content: text }],
            stream: els.streamToggle.checked,
            mode: state.maskingMode,
            categories: cats
          };
        } else if (epMode === "embeddings") {
          path = "/v1/embeddings";
          payload = { model: "text-embedding-3-small", input: text, mode: state.maskingMode, categories: cats };
        } else if (epMode === "gemini") {
          path = "/v1beta/models/gemini-2.5-flash:generateContent";
          payload = { contents: [{ parts: [{ text }] }] };
        }

        const apiKeyLine = els.spgApiKey.value.trim() ? '  -H "x-spg-api-key: <YOUR_SPG_KEY>" \\\\\\n' : "";
        const kmsLine = els.vaultKey.value.trim() ? '  -H "x-vault-encryption-key: <YOUR_SECRET>" \\\\\\n' : "";
        els.curlPre.textContent =
          'curl -X POST "' + base + path + '" \\\\\\n' +
          '  -H "Content-Type: application/json" \\\\\\n' +
          apiKeyLine +
          kmsLine +
          '  -H "x-tokenization-mode: ' + state.maskingMode + '" \\\\\\n' +
          '  -H "x-detection-categories: ' + cats.join(",") + '" \\\\\\n' +
          "  -d '" + JSON.stringify(payload, null, 2).replace(/'/g, "'\\\\''") + "'";

        const pyModel = escapeHtml(epMode === "chat" ? els.modelSelect.value : "ministral-8b-2512");
        const pyStream = epMode === "chat" && els.streamToggle.checked;
        const pyStreamBool = pyStream ? "True" : "False";
        const pyPrompt = escapeHtml(JSON.stringify(text));
        const pyApiKey = els.spgApiKey.value.trim() ? "spg_live_your_key" : "spg_live_your_key";
        const pyBaseUrl = escapeHtml(base + "/v1");

        const extraHeaderEntries = [
          '        <span class="syn-string">"x-tokenization-mode"</span>: <span class="syn-string">"' + escapeHtml(state.maskingMode) + '"</span>',
          '        <span class="syn-string">"x-detection-categories"</span>: <span class="syn-string">"' + escapeHtml(cats.join(",")) + '"</span>'
        ];
        if (kw.length > 0) {
          extraHeaderEntries.push('        <span class="syn-string">"x-custom-entities"</span>: <span class="syn-string">"' + escapeHtml(kw.join(",")) + '"</span>');
        }
        if (els.vaultKey.value.trim()) {
          extraHeaderEntries.push('        <span class="syn-string">"x-vault-encryption-key"</span>: <span class="syn-string">"&lt;YOUR_SECRET&gt;"</span>');
        }

        const pyFooter = pyStream
          ? '<span class="syn-keyword">for</span> chunk <span class="syn-keyword">in</span> completion:\\n    <span class="syn-keyword">print</span>(chunk.choices[<span class="syn-number">0</span>].delta.content <span class="syn-keyword">or</span> <span class="syn-string">""</span>, end=<span class="syn-string">""</span>)'
          : '<span class="syn-keyword">print</span>(completion.choices[<span class="syn-number">0</span>].message.content)';

        els.pythonPre.innerHTML =
          '<span class="syn-keyword">from</span> openai <span class="syn-keyword">import</span> OpenAI\\n\\n' +
          '<span class="syn-comment"># Universal drop-in privacy gateway (Google Gemma, Mistral, Groq)</span>\\n' +
          'client = OpenAI(\\n' +
          '    base_url=<span class="syn-string">"' + pyBaseUrl + '"</span>,\\n' +
          '    api_key=<span class="syn-string">"' + pyApiKey + '"</span>  <span class="syn-comment"># Your ProjectSPG API Key</span>\\n' +
          ')\\n\\n' +
          'completion = client.chat.completions.create(\\n' +
          '    model=<span class="syn-string">"' + pyModel + '"</span>,\\n' +
          '    messages=[\\n' +
          '        {\\n' +
          '            <span class="syn-string">"role"</span>: <span class="syn-string">"user"</span>,\\n' +
          '            <span class="syn-string">"content"</span>: <span class="syn-string">' + pyPrompt + '</span>\\n' +
          '        }\\n' +
          '    ],\\n' +
          '    temperature=<span class="syn-number">1</span>,\\n' +
          '    max_tokens=<span class="syn-number">2048</span>,\\n' +
          '    top_p=<span class="syn-number">1</span>,\\n' +
          '    stream=<span class="syn-bool">' + pyStreamBool + '</span>,\\n' +
          '    extra_headers={\\n' +
          extraHeaderEntries.join(',\\n') + '\\n' +
          '    }\\n' +
          ')\\n\\n' +
          pyFooter;
      }

      async function refreshAudit() {
        const headers = {};
        if (els.spgApiKey.value.trim()) headers["x-spg-api-key"] = els.spgApiKey.value.trim();
        const qs = state.lastSessionId ? "?limit=10&session_id=" + encodeURIComponent(state.lastSessionId) : "?limit=10";
        try {
          const res = await fetch(getBaseUrl() + "/v1/audit/events" + qs, { headers });
          const data = await res.json();
          els.auditPre.textContent = JSON.stringify(data, null, 2);
        } catch (err) {
          els.auditPre.textContent = "Failed to fetch /v1/audit/events: " + (err && err.message ? err.message : String(err));
        }
      }

      function renderEntities(entities) {
        els.entityChips.textContent = "";
        if (!Array.isArray(entities) || entities.length === 0) return;
        entities.forEach((ent) => {
          const chip = document.createElement("span");
          chip.className = "text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#fff5f3] border border-[#f0523d]/30 text-[#f0523d]";
          chip.textContent = (ent.type || "ENTITY") + " -> " + (ent.token || "");
          els.entityChips.appendChild(chip);
        });
      }

      async function runDetokenize(sessionId, tokenizedText) {
        const headers = buildCommonHeaders();
        const body = {
          sessionId,
          tokenizedText,
          purgeAfterRead: els.purgeToggle.checked
        };
        if (els.vaultKey.value.trim()) {
          body.encryptionKey = els.vaultKey.value.trim();
        }
        const res = await fetch(getBaseUrl() + "/v1/detokenize", {
          method: "POST",
          headers,
          body: JSON.stringify(body)
        });
        const data = await res.json();
        return { res, data };
      }

      async function executePipeline() {
        const text = els.rawInput.value;
        if (!text.trim()) return;

        els.runBtn.disabled = true;
        els.runBtn.textContent = "Running...";
        els.stage2Badge.className = STATUS_IDLE;
        els.stage2Badge.textContent = "Processing";
        els.roundtripBadge.className = STATUS_IDLE;
        els.roundtripBadge.textContent = "Waiting";
        els.entityChips.textContent = "";
        els.manualDetokBtn.disabled = true;

        const base = getBaseUrl();
        const epMode = els.endpointMode.value;
        const headers = buildCommonHeaders();
        const cats = Array.from(state.selectedPacks);
        const kw = els.customKeywords.value.split(",").map((s) => s.trim()).filter(Boolean);
        const t0 = performance.now();

        try {
          if (epMode === "tokenize_roundtrip") {
            const ttl = Math.max(10, Math.min(86400, Number(els.ttlSeconds.value) || 300));
            const tokBody = { text, mode: state.maskingMode, categories: cats, customKeywords: kw, ttlSeconds: ttl };
            if (els.vaultKey.value.trim()) tokBody.encryptionKey = els.vaultKey.value.trim();

            const tokRes = await fetch(base + "/v1/tokenize", {
              method: "POST",
              headers,
              body: JSON.stringify(tokBody)
            });
            const tokData = await tokRes.json();
            const ms = Math.round(performance.now() - t0);

            els.mStatus.textContent = String(tokRes.status);
            els.mLatency.textContent = ms + " ms";

            if (!tokRes.ok) {
              els.stage2Badge.className = STATUS_ERR;
              els.stage2Badge.textContent = "Error " + tokRes.status;
              els.sanitizedOutput.textContent = JSON.stringify(tokData, null, 2);
              els.jsonPre.textContent = JSON.stringify(tokData, null, 2);
              return;
            }

            state.lastSessionId = tokData.sessionId || "";
            state.lastSanitizedText = tokData.sanitizedText || "";
            els.mEntities.textContent = String(tokData.entitiesCount ?? 0);
            els.mKms.textContent = tokData.isEncrypted ? "encrypted" : "active";
            els.mSession.textContent = state.lastSessionId || "—";
            els.stage2Badge.className = STATUS_OK;
            els.stage2Badge.textContent = "Sanitized";
            els.sanitizedOutput.textContent = tokData.sanitizedText || "";
            renderEntities(tokData.entitiesDetected);

            const { res: detokRes, data: detokData } = await runDetokenize(state.lastSessionId, state.lastSanitizedText);
            els.manualDetokBtn.disabled = els.purgeToggle.checked;

            if (detokRes.ok) {
              const exact = detokData.rehydratedText === text;
              els.rehydratedOutput.textContent = detokData.rehydratedText || "";
              els.roundtripBadge.className = exact ? STATUS_OK : STATUS_ERR;
              els.roundtripBadge.textContent = exact ? "100% Exact Match" : "Mismatch";
            } else {
              els.rehydratedOutput.textContent = JSON.stringify(detokData, null, 2);
              els.roundtripBadge.className = STATUS_ERR;
              els.roundtripBadge.textContent = "Error " + detokRes.status;
            }
            els.jsonPre.textContent = JSON.stringify({ tokenize: tokData, detokenize: detokData }, null, 2);
          } else if (epMode === "chat") {
            const stream = els.streamToggle.checked;
            const res = await fetch(base + "/v1/chat/completions", {
              method: "POST",
              headers,
              body: JSON.stringify({
                model: els.modelSelect.value,
                messages: [{ role: "user", content: text }],
                stream,
                mode: state.maskingMode,
                categories: cats,
                ttlSeconds: Number(els.ttlSeconds.value) || 600
              })
            });
            const ms = Math.round(performance.now() - t0);
            els.mStatus.textContent = String(res.status);
            els.mLatency.textContent = ms + " ms";
            els.mEntities.textContent = res.headers.get("x-privacy-entities-intercepted") || "0";
            els.mKms.textContent = res.headers.get("X-Kms-Status") || "active";
            state.lastSessionId = res.headers.get("x-privacy-session-id") || "";
            els.mSession.textContent = state.lastSessionId || "—";

            const protectedPrompt = res.headers.get("x-privacy-protected-prompt");
            els.sanitizedOutput.textContent = protectedPrompt ? decodeURIComponent(protectedPrompt) : "(No protected prompt header)";

            if (!res.ok) {
              const errJson = await res.json().catch(() => ({ error: "HTTP " + res.status }));
              els.stage2Badge.className = STATUS_ERR;
              els.stage2Badge.textContent = "Error " + res.status;
              els.rehydratedOutput.textContent = JSON.stringify(errJson, null, 2);
              els.jsonPre.textContent = JSON.stringify(errJson, null, 2);
              return;
            }

            els.stage2Badge.className = STATUS_OK;
            els.stage2Badge.textContent = "Proxied";

            if (stream && res.body) {
              els.rehydratedOutput.textContent = "";
              els.roundtripBadge.className = STATUS_OK;
              els.roundtripBadge.textContent = "Streaming SSE";
              const reader = res.body.getReader();
              const decoder = new TextDecoder();
              let fullText = "";
              let buf = "";
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buf += decoder.decode(value, { stream: true });
                const lines = buf.split(/\\r?\\n/);
                buf = lines.pop() || "";
                for (const line of lines) {
                  if (line.startsWith("data: ") && line.trim() !== "data: [DONE]") {
                    try {
                      const chunk = JSON.parse(line.slice(6));
                      const delta = chunk.choices && chunk.choices[0] && chunk.choices[0].delta && chunk.choices[0].delta.content;
                      if (delta) {
                        fullText += delta;
                        els.rehydratedOutput.textContent = fullText;
                      }
                    } catch {}
                  }
                }
              }
              els.jsonPre.textContent = JSON.stringify({ streamedContent: fullText, sessionId: state.lastSessionId }, null, 2);
            } else {
              const data = await res.json();
              const content = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
              els.rehydratedOutput.textContent = content || JSON.stringify(data, null, 2);
              els.roundtripBadge.className = STATUS_OK;
              els.roundtripBadge.textContent = "Rehydrated";
              if (data.privacy && data.privacy.protected_prompt) {
                els.sanitizedOutput.textContent = data.privacy.protected_prompt;
              }
              els.jsonPre.textContent = JSON.stringify(data, null, 2);
            }
          } else if (epMode === "embeddings") {
            const res = await fetch(base + "/v1/embeddings", {
              method: "POST",
              headers,
              body: JSON.stringify({ model: "text-embedding-3-small", input: text, mode: state.maskingMode, categories: cats })
            });
            const data = await res.json();
            els.mStatus.textContent = String(res.status);
            els.mLatency.textContent = Math.round(performance.now() - t0) + " ms";
            els.mEntities.textContent = res.headers.get("x-privacy-entities-intercepted") || "0";
            els.mKms.textContent = "—";
            els.mSession.textContent = "stateless";
            els.stage2Badge.className = res.ok ? STATUS_OK : STATUS_ERR;
            els.stage2Badge.textContent = res.ok ? "Sanitized" : "Error";
            els.sanitizedOutput.textContent = "Input sanitized before upstream embedding call.";
            els.rehydratedOutput.textContent = JSON.stringify(data, null, 2);
            els.roundtripBadge.className = res.ok ? STATUS_OK : STATUS_ERR;
            els.roundtripBadge.textContent = res.ok ? "Embedded" : "Error";
            els.jsonPre.textContent = JSON.stringify(data, null, 2);
          } else if (epMode === "gemini") {
            const res = await fetch(base + "/v1beta/models/gemini-2.5-flash:generateContent", {
              method: "POST",
              headers,
              body: JSON.stringify({ contents: [{ parts: [{ text }] }] })
            });
            const data = await res.json();
            els.mStatus.textContent = String(res.status);
            els.mLatency.textContent = Math.round(performance.now() - t0) + " ms";
            els.mEntities.textContent = res.headers.get("x-privacy-entities-intercepted") || "0";
            state.lastSessionId = res.headers.get("x-privacy-session-id") || "";
            els.mSession.textContent = state.lastSessionId || "—";
            els.stage2Badge.className = res.ok ? STATUS_OK : STATUS_ERR;
            els.stage2Badge.textContent = res.ok ? "Proxied" : "Error";
            els.sanitizedOutput.textContent = "Sanitized Gemini contents[] payload forwarded.";
            const outText =
              data.candidates &&
              data.candidates[0] &&
              data.candidates[0].content &&
              data.candidates[0].content.parts &&
              data.candidates[0].content.parts[0] &&
              data.candidates[0].content.parts[0].text;
            els.rehydratedOutput.textContent = outText || JSON.stringify(data, null, 2);
            els.roundtripBadge.className = res.ok ? STATUS_OK : STATUS_ERR;
            els.roundtripBadge.textContent = res.ok ? "Rehydrated" : "Error";
            els.jsonPre.textContent = JSON.stringify(data, null, 2);
          }

          await refreshAudit();
        } catch (err) {
          els.stage2Badge.className = STATUS_ERR;
          els.stage2Badge.textContent = "Network Error";
          els.rehydratedOutput.textContent = err && err.message ? err.message : String(err);
        } finally {
          els.runBtn.disabled = false;
          els.runBtn.textContent = "Execute Pipeline";
        }
      }

      document.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state.maskingMode = btn.getAttribute("data-mode") || "structural";
          updateSnippets();
        });
      });

      document.querySelectorAll(".preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = PRESETS[btn.getAttribute("data-preset")];
          if (!p) return;
          els.rawInput.value = p.text;
          els.customKeywords.value = p.keywords;
          state.selectedPacks = new Set(p.packs);
          state.maskingMode = p.mode;
          document.querySelectorAll(".seg-btn").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-mode") === p.mode);
          });
          renderPacks();
          updateCharCount();
          updateSnippets();
        });
      });

      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.getAttribute("data-tab");
          state.activeTab = tab;
          document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
          document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === "pane-" + tab));
        });
      });

      els.endpointMode.addEventListener("change", () => {
        els.chatOptions.classList.toggle("hidden", els.endpointMode.value !== "chat");
        updateSnippets();
      });

      [els.rawInput, els.customKeywords, els.modelSelect, els.streamToggle, els.gatewayUrl, els.spgApiKey, els.vaultKey].forEach((el) => {
        el.addEventListener("input", () => {
          updateCharCount();
          updateSnippets();
        });
      });

      els.runBtn.addEventListener("click", executePipeline);
      els.clearBtn.addEventListener("click", () => {
        els.rawInput.value = "";
        updateCharCount();
        updateSnippets();
      });
      els.manualDetokBtn.addEventListener("click", async () => {
        if (!state.lastSessionId || !state.lastSanitizedText) return;
        const { res, data } = await runDetokenize(state.lastSessionId, state.lastSanitizedText);
        els.rehydratedOutput.textContent = res.ok ? (data.rehydratedText || "") : JSON.stringify(data, null, 2);
      });
      els.refreshAuditBtn.addEventListener("click", refreshAudit);
      els.copyCodeBtn.addEventListener("click", async () => {
        const pre = document.querySelector("#pane-" + state.activeTab + " pre");
        if (pre && navigator.clipboard) {
          await navigator.clipboard.writeText(pre.textContent || "");
          els.copyCodeBtn.textContent = "Copied!";
          setTimeout(() => { els.copyCodeBtn.textContent = "Copy Active Tab"; }, 1200);
        }
      });

      renderPacks();
      updateCharCount();
      updateSnippets();
    })();
  </script>
</body>
</html>`;
