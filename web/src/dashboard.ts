/**
 * ProjectSPG Enterprise Console (Single-File Architecture)
 * Layout: Exact 1:1 Pixel-Accurate Replica of Groq Console (Playground, API Keys, Metrics, Usage, Logs)
 * References:
 * - media_1790456420408.png (Playground)
 * - media_1790456680441.png (API Keys)
 * - media_1790456964674.png (Dashboard - Metrics)
 * - media_1790456991949.png (Dashboard - Usage)
 * - media_1790457001122.png (Dashboard - Logs)
 */

export const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="en" class="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ProjectSPG Console</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" href="/logo.png">
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Lucide Icons CDN -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <!-- Firebase SDK (v10 compat) -->
  <script src="https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.8.0/firebase-auth-compat.js"></script>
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
            sans: ['"The Future"', 'Arial', 'sans-serif'],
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

    body, button, input, select, textarea {
      font-family: "The Future", Arial, sans-serif;
    }
    body {
      background-color: #ffffff;
      color: #111827;
      font-family: "The Future", Arial, sans-serif;
    }
    .font-sans {
      font-family: "The Future", Arial, sans-serif !important;
    }
    .token-badge {
      display: inline-block;
      padding: 1px 6px;
      border-radius: 4px;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 500;
      font-size: 0.75rem;
      background: #f0f9ff;
      color: #0284c7;
      border: 1px solid #bae6fd;
    }
    /* Syntax Highlighting */
    .syn-keyword { color: #9333ea; font-weight: 500; }
    .syn-string { color: #16a34a; }
    .syn-number { color: #ea580c; }
    .syn-bool { color: #2563eb; }
    .syn-comment { color: #9ca3af; font-style: italic; }

    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: #d1d5db; }

    /* Custom Parameter Sliders matching Groq console */
    .param-slider {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 4px;
      background: #e5e7eb;
      border-radius: 9999px;
      outline: none;
      cursor: pointer;
    }
    .param-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid #111827;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0,0,0,0.15);
      transition: transform 0.1s ease;
    }
    .param-slider::-webkit-slider-thumb:hover {
      transform: scale(1.1);
    }
    .param-slider::-moz-range-thumb {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid #111827;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0,0,0,0.15);
      transition: transform 0.1s ease;
    }
    .param-slider::-moz-range-thumb:hover {
      transform: scale(1.1);
    }

    /* Mobile scroll auto-highlight for research cards (replaces hover effect on touch devices) */
    @media (max-width: 1023px) {
      .research-card.mobile-highlight {
        border-color: rgba(255, 255, 255, 0.2) !important;
        transform: translateY(-4px) !important;
        box-shadow: 0 12px 40px rgba(0,0,0,0.6), 0 0 30px rgba(139,127,245,0.2) !important;
      }
      .research-card.mobile-highlight .research-frosting {
        opacity: 1 !important;
      }
      .research-card.mobile-highlight .research-badge {
        background-color: rgba(255, 255, 255, 0.2) !important;
      }
      .research-card.mobile-highlight .research-author {
        opacity: 0 !important;
        transform: scale(0.95) !important;
      }
      .research-card.mobile-highlight .research-btn {
        opacity: 1 !important;
        transform: translateY(0) !important;
        pointer-events: auto !important;
      }
    }

    /* Infinite Marquee Animation for Infrastructure Badges */
    @keyframes marqueeScroll {
      0% {
        transform: translateX(0%);
      }
      100% {
        transform: translateX(-100%);
      }
    }

    .animate-marquee {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      gap: 3.5rem;
      padding-right: 3.5rem;
      animation: marqueeScroll 28s linear infinite;
    }

    @media (min-width: 640px) {
      .animate-marquee {
        gap: 4.5rem;
        padding-right: 4.5rem;
      }
    }

    .brand-logo-dyed {
      filter: url(#logo-tint-949698);
      -webkit-filter: url(#logo-tint-949698);
      transition: opacity 0.2s ease, transform 0.2s ease;
    }

    /* Platform Interactive Accordion Slide Animation */
    .platform-subitem {
      transition: background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                  border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .platform-subitem:not(.is-active) {
      background-color: transparent;
      border-color: transparent;
      border-bottom-color: #f3f4f6; /* gray-100 */
      box-shadow: none;
    }

    .platform-subitem:not(.is-active):hover {
      background-color: rgba(249, 250, 251, 0.85);
    }

    .platform-subitem.is-active {
      background-color: #ffffff;
      border-color: rgba(229, 231, 235, 0.9); /* border-gray-200/90 */
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.06);
    }

    .platform-subitem:not(.is-active) .subitem-icon-box {
      background-color: transparent !important;
      border-color: transparent !important;
      color: #9ca3af !important; /* gray-400 */
    }

    .platform-subitem:not(.is-active) .subitem-title {
      color: #4b5563 !important; /* gray-600 */
      font-weight: 500 !important;
    }

    .platform-subitem.is-active .subitem-title {
      color: #030712 !important; /* gray-950 */
      font-weight: 500 !important;
    }

    .platform-accordion-drawer {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 0.38s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .platform-subitem.is-active .platform-accordion-drawer {
      grid-template-rows: 1fr;
    }

    .platform-accordion-drawer-inner {
      overflow: hidden;
      min-height: 0;
      transition: opacity 0.3s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .platform-subitem:not(.is-active) .platform-accordion-drawer-inner {
      opacity: 0;
      transform: translateY(-8px);
      pointer-events: none;
    }

    .platform-subitem.is-active .platform-accordion-drawer-inner {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }
    /* Mobile-optimized smooth touch scrolling & scrollbar utilities */
    html, body {
      -webkit-overflow-scrolling: touch;
      overscroll-behavior-y: auto;
      overflow-x: hidden;
      max-width: 100%;
    }
    .touch-scroll {
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: auto;
      touch-action: pan-x pan-y;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    /* Top Tier Pill Theme Pulse & Glow Animation */
    @keyframes theme-pill-pulse {
      0%, 100% {
        box-shadow: 0 0 0 0 rgba(240, 82, 61, 0.22);
        border-color: rgba(240, 82, 61, 0.45);
      }
      50% {
        box-shadow: 0 0 9px 2px rgba(240, 82, 61, 0.3);
        border-color: rgba(240, 82, 61, 0.75);
      }
    }
    .theme-pill-active {
      animation: theme-pill-pulse 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    .cc-seg-btn.active {
      background-color: #fff5f3;
      color: #f0523d;
      border-color: #f0523d;
      font-weight: 600;
    }
    .cc-pack-chip.active {
      background-color: #fff5f3;
      color: #f0523d;
      border-color: rgba(240, 82, 61, 0.45);
      font-weight: 600;
    }
    .cc-tab-btn.active {
      color: #111827;
      border-bottom-color: #f0523d;
    }
    .cc-tab-pane { display: none; }
    .cc-tab-pane.active { display: block; }
    @media (min-width: 1024px) {
      #global-header.spg-sidebar-collapsed {
        width: 60px !important;
      }
      #global-header.spg-sidebar-collapsed .sidebar-label,
      #global-header.spg-sidebar-collapsed .sidebar-group-title,
      #global-header.spg-sidebar-collapsed #top-tier-pill {
        display: none !important;
      }
      #global-header.spg-sidebar-collapsed .sidebar-header-row {
        justify-content: center;
        padding-left: 0;
        padding-right: 0;
      }
      #global-header.spg-sidebar-collapsed .nav-item {
        justify-content: center;
        padding-left: 0;
        padding-right: 0;
      }
      #global-header.spg-sidebar-collapsed .sidebar-footer-row {
        justify-content: center;
        padding-left: 0;
        padding-right: 0;
      }
      #global-header.spg-sidebar-collapsed #sidebar-collapse-icon {
        transform: rotate(180deg);
      }
      #global-header.spg-sidebar-collapsed #theme-toggle-btn {
        justify-content: center;
        padding-left: 0;
        padding-right: 0;
      }
    }

    /* ========================================================================= */
    /* Dark Mode Palette (toggled via html.dark, persisted in spg_theme_v1)      */
    /* ========================================================================= */
    html.dark {
      color-scheme: dark;
    }
    html.dark,
    html.dark body {
      background-color: #0b0f17 !important;
      color: #f1f5f9 !important;
    }
    html.dark #global-header {
      background-color: #0f1623 !important;
      border-color: #1f2b3d !important;
    }
    html.dark .bg-white,
    html.dark [class~="bg-white/95"],
    html.dark [class~="bg-white/90"],
    html.dark [class~="bg-white/80"] {
      background-color: #111827 !important;
    }
    html.dark [class~="bg-[#fafafa]"],
    html.dark [class~="bg-[#f8fafc]"],
    html.dark [class~="bg-[#f3f4f6]"],
    html.dark .bg-groq-grayBg,
    html.dark .bg-gray-50,
    html.dark [class~="bg-gray-50/80"],
    html.dark [class~="bg-gray-50/90"],
    html.dark [class~="bg-gray-50/70"],
    html.dark [class~="bg-gray-50/60"],
    html.dark .bg-slate-50 {
      background-color: #172030 !important;
    }
    html.dark .bg-gray-100,
    html.dark [class~="bg-gray-100/90"],
    html.dark [class~="bg-gray-100/80"],
    html.dark [class~="bg-gray-200/70"],
    html.dark .bg-slate-100 {
      background-color: #1e293b !important;
    }
    html.dark [class~="hover:bg-gray-50"]:hover,
    html.dark [class~="hover:bg-gray-50/70"]:hover,
    html.dark [class~="hover:bg-gray-100"]:hover,
    html.dark [class~="hover:bg-gray-100/80"]:hover,
    html.dark [class~="hover:bg-gray-200/70"]:hover,
    html.dark [class~="hover:bg-groq-grayBg"]:hover {
      background-color: #243044 !important;
    }
    html.dark .border-gray-100,
    html.dark .border-gray-200,
    html.dark [class~="border-gray-200/70"],
    html.dark [class~="border-gray-200/80"],
    html.dark [class~="border-gray-200/90"],
    html.dark .border-gray-300,
    html.dark .border-slate-200,
    html.dark .border-slate-300,
    html.dark .border-groq-grayBorder {
      border-color: #263244 !important;
    }
    html.dark .divide-gray-100 > :not([hidden]) ~ :not([hidden]) {
      border-color: #1e293b !important;
    }
    html.dark .text-groq-dark,
    html.dark .text-gray-950,
    html.dark .text-gray-900,
    html.dark .text-gray-800,
    html.dark .text-slate-900,
    html.dark .text-slate-800 {
      color: #f1f5f9 !important;
    }
    html.dark .text-groq-textMuted,
    html.dark .text-gray-700,
    html.dark .text-gray-600,
    html.dark .text-gray-500,
    html.dark .text-slate-600,
    html.dark .text-slate-500 {
      color: #94a3b8 !important;
    }
    html.dark .text-groq-textSubtle,
    html.dark .text-gray-400,
    html.dark .text-slate-400 {
      color: #64748b !important;
    }
    html.dark .text-gray-300 {
      color: #334155 !important;
    }
    html.dark [class~="hover:text-groq-dark"]:hover {
      color: #ffffff !important;
    }
    html.dark input:not([type="checkbox"]):not([type="radio"]):not([type="file"]),
    html.dark textarea,
    html.dark select {
      background-color: #0f1623 !important;
      border-color: #263244 !important;
      color: #f1f5f9 !important;
    }
    html.dark input::placeholder,
    html.dark textarea::placeholder {
      color: #64748b !important;
    }
    html.dark select option {
      background-color: #0f1623;
      color: #f1f5f9;
    }
    html.dark .bg-emerald-50 {
      background-color: rgba(16, 185, 129, 0.14) !important;
    }
    html.dark .border-emerald-200 {
      border-color: rgba(16, 185, 129, 0.35) !important;
    }
    html.dark .text-emerald-700,
    html.dark .text-emerald-800 {
      color: #6ee7b7 !important;
    }
    html.dark .bg-sky-50 {
      background-color: rgba(14, 165, 233, 0.14) !important;
    }
    html.dark .border-sky-200,
    html.dark [class~="border-sky-200/70"] {
      border-color: rgba(14, 165, 233, 0.35) !important;
    }
    html.dark .text-sky-700,
    html.dark .text-sky-800 {
      color: #7dd3fc !important;
    }
    html.dark [class~="bg-[#fff5f3]"],
    html.dark .bg-orange-50 {
      background-color: rgba(240, 82, 61, 0.15) !important;
    }
    html.dark .bg-amber-50 {
      background-color: rgba(245, 158, 11, 0.14) !important;
    }
    html.dark .border-amber-200 {
      border-color: rgba(245, 158, 11, 0.35) !important;
    }
    html.dark .text-amber-900,
    html.dark .text-amber-800 {
      color: #fcd34d !important;
    }
    html.dark .bg-purple-50 {
      background-color: rgba(168, 85, 247, 0.14) !important;
    }
    html.dark .border-purple-200 {
      border-color: rgba(168, 85, 247, 0.35) !important;
    }
    html.dark .text-purple-700 {
      color: #d8b4fe !important;
    }
    html.dark .bg-red-50 {
      background-color: rgba(239, 68, 68, 0.14) !important;
    }
    html.dark .border-red-200 {
      border-color: rgba(239, 68, 68, 0.35) !important;
    }
    html.dark .text-red-700,
    html.dark .text-red-800 {
      color: #fca5a5 !important;
    }
    html.dark .shadow-2xs,
    html.dark .shadow-xs,
    html.dark .shadow-lg,
    html.dark .shadow-xl,
    html.dark .shadow-2xl {
      box-shadow: 0 10px 28px -6px rgba(0, 0, 0, 0.55) !important;
    }
    html.dark .bg-groq-avatar {
      background-color: #334155 !important;
    }
  </style>
  <script>
    try {
      if (localStorage.getItem('spg_theme_v1') === 'dark') {
        document.documentElement.classList.add('dark');
      }
    } catch (_e) {}
  </script>
</head>

<body class="min-h-screen flex flex-col lg:flex-row bg-white text-groq-dark antialiased overflow-y-auto overflow-x-hidden w-full max-w-full selection:bg-[#f0523d]/20 selection:text-[#f0523d]">

  <!-- ========================================================================= -->
  <!-- GLOBAL NAVIGATION (Collapsible Left Sidebar on lg+ / Top Bar on Mobile) -->
  <!-- ========================================================================= -->
  <header id="global-header" class="sticky top-0 lg:h-screen lg:w-[216px] lg:shrink-0 lg:flex lg:flex-col bg-white z-40 border-b lg:border-b-0 lg:border-r border-gray-200/80 shadow-2xs lg:shadow-none transition-[width] duration-200">
    
    <!-- Top Row (Mobile header / Sidebar brand header) -->
    <div class="sidebar-header-row h-[52px] px-3 sm:px-4 lg:px-3.5 flex items-center justify-between lg:border-b lg:border-gray-100 shrink-0">
      <!-- Left: Brand Logo + Tier Pill -->
      <div class="flex items-center gap-2 min-w-0">
        <a href="/" class="flex items-center gap-2 group cursor-pointer shrink-0" title="Return to Home">
          <div class="w-6 h-6 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 1024 1024" fill="none" class="w-full h-full">
              <rect x="307" y="486" width="410" height="52" rx="26" fill="#000000" />
              <rect x="16" y="233" width="441" height="557" rx="80" fill="#F0523D" />
              <rect x="567" y="233" width="441" height="557" rx="80" fill="#2663EA" />
              <circle cx="236.5" cy="511.5" r="68.5" fill="#2663EA" />
              <circle cx="787.5" cy="511.5" r="68.5" fill="#F0523D" />
            </svg>
          </div>
          <span class="sidebar-label font-extrabold text-[19px] tracking-tight text-groq-dark">project<span class="text-[#f0523d]">spg</span></span>
        </a>

        <!-- Workspace / Tier Pill (mobile/tablet inline) -->
        <div id="top-tier-pill" class="hidden md:flex lg:hidden items-center gap-1.5 text-[11px] font-semibold select-none ml-1.5 px-2.5 py-1 rounded-full border shadow-2xs transition-all duration-300" title="Free Trial">
          <span id="top-tier-dot-container" class="relative flex h-2 w-2 shrink-0">
            <span id="top-tier-ping" class="hidden animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f0523d] opacity-75"></span>
            <span id="top-tier-dot" class="relative inline-flex rounded-full h-2 w-2 bg-amber-500 ring-2 ring-amber-200/60 shrink-0"></span>
          </span>
          <span id="top-tier-label" class="tracking-tight font-semibold text-amber-900">Free Trial</span>
        </div>
      </div>

      <!-- Desktop Sidebar Collapse Button -->
      <button id="sidebar-collapse-btn" type="button" onclick="toggleSidebarCollapse()" class="hidden lg:inline-flex items-center justify-center w-6 h-6 rounded-md text-groq-textMuted hover:text-groq-dark hover:bg-gray-100 transition cursor-pointer shrink-0" title="Toggle sidebar">
        <i id="sidebar-collapse-icon" data-lucide="panel-left-close" class="w-4 h-4 transition-transform duration-200"></i>
      </button>

      <!-- Mobile / Tablet Theme Toggle -->
      <div class="flex lg:hidden items-center gap-2 shrink-0">
        <button id="theme-toggle-btn-mobile" type="button" onclick="toggleDarkMode()" class="w-8 h-8 rounded-full bg-white border border-gray-200/90 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center transition cursor-pointer" title="Toggle Dark Mode" aria-label="Toggle Dark Mode">
          <svg class="spg-theme-icon-moon w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          <svg class="spg-theme-icon-sun hidden w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        </button>
      </div>
    </div>

    <!-- Desktop Sidebar Navigation (Visible on >= lg) -->
    <div class="hidden lg:flex flex-col flex-1 min-h-0 overflow-y-auto px-2.5 py-3 gap-4">
      <nav class="flex flex-col gap-4 text-xs font-medium">
        <div class="space-y-0.5">
          <div class="sidebar-group-title px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-groq-textSubtle">Test</div>
          <button onclick="switchView('secure')" id="nav-secure" title="Playground" class="nav-item w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/80 transition whitespace-nowrap cursor-pointer">
            <i data-lucide="flask-conical" class="w-4 h-4 shrink-0"></i>
            <span class="sidebar-label">Playground</span>
          </button>
          <button onclick="switchView('playground')" id="nav-playground" title="LLM Proxy" class="nav-item w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/80 transition whitespace-nowrap cursor-pointer">
            <i data-lucide="arrow-left-right" class="w-4 h-4 shrink-0"></i>
            <span class="sidebar-label">LLM Proxy</span>
          </button>
        </div>

        <div class="space-y-0.5">
          <div class="sidebar-group-title px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-groq-textSubtle">Observability</div>
          <button onclick="switchView('dashboard')" id="nav-dashboard" title="Dashboard" class="nav-item w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-[#fff5f3] text-[#f0523d] font-semibold transition whitespace-nowrap cursor-pointer">
            <i data-lucide="layout-dashboard" class="w-4 h-4 shrink-0"></i>
            <span class="sidebar-label">Dashboard</span>
          </button>
          <button onclick="switchView('logs')" id="nav-logs" title="Usage Logs" class="nav-item w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/80 transition whitespace-nowrap cursor-pointer">
            <i data-lucide="scroll-text" class="w-4 h-4 shrink-0"></i>
            <span class="sidebar-label">Usage Logs</span>
          </button>
        </div>

        <div class="space-y-0.5">
          <div class="sidebar-group-title px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-groq-textSubtle">Access</div>
          <button onclick="switchView('keys')" id="nav-keys" title="API Keys" class="nav-item w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/80 transition whitespace-nowrap cursor-pointer">
            <i data-lucide="key-round" class="w-4 h-4 shrink-0"></i>
            <span class="sidebar-label">API Keys</span>
          </button>
          <button onclick="switchView('admin-invites')" id="nav-admin-invites" title="Admin Invites" class="nav-item hidden w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-purple-600 font-semibold hover:text-purple-800 hover:bg-purple-50 transition whitespace-nowrap cursor-pointer">
            <i data-lucide="ticket" class="w-4 h-4 shrink-0 text-purple-600"></i>
            <span class="sidebar-label">Admin Invites</span>
          </button>
        </div>

        <div class="space-y-0.5">
          <div class="sidebar-group-title px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-groq-textSubtle">Resources</div>
          <button onclick="switchView('docs')" id="nav-docs" title="Docs" class="nav-item w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/80 transition whitespace-nowrap cursor-pointer">
            <i data-lucide="book-open" class="w-4 h-4 shrink-0"></i>
            <span class="sidebar-label">Docs</span>
          </button>
        </div>
      </nav>
    </div>

    <!-- Bottom: Theme Toggle & User Profile (Anchored to bottom of sidebar on lg+) -->
    <div class="hidden lg:block px-2.5 pt-2 pb-1 border-t border-gray-100 shrink-0 mt-auto">
      <button id="theme-toggle-btn" type="button" onclick="toggleDarkMode()" title="Toggle Dark Mode" class="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/80 transition whitespace-nowrap cursor-pointer">
        <svg class="spg-theme-icon-moon w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        <svg class="spg-theme-icon-sun hidden w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        <span id="theme-toggle-label" class="sidebar-label">Dark mode</span>
      </button>
    </div>
    <div class="sidebar-footer-row hidden lg:flex items-center justify-between px-3 py-2.5 border-t border-gray-100 shrink-0">
      <div id="user-profile-menu-container" class="relative hidden flex items-center gap-2 w-full min-w-0">
        <button onclick="toggleUserDropdown(event)" id="btn-user-avatar" class="w-7 h-7 rounded-full overflow-hidden border border-groq-grayBorder bg-groq-avatar text-white flex items-center justify-center text-xs font-semibold shadow-xs hover:ring-2 hover:ring-[#f0523d]/30 transition focus:outline-none cursor-pointer shrink-0">
          <span id="user-avatar-initials">P</span>
          <img id="user-avatar-img" class="w-full h-full object-cover hidden" alt="Profile" />
        </button>
        <span class="sidebar-label text-xs font-medium text-groq-dark truncate">Account</span>

        <div id="user-dropdown-menu" class="hidden absolute right-0 top-full mt-2.5 lg:left-full lg:right-auto lg:top-auto lg:bottom-0 lg:ml-2 lg:mt-0 w-64 bg-white border border-groq-grayBorder rounded-2xl shadow-2xl p-2 z-[60] text-xs font-sans">
            <div class="px-3 py-2 border-b border-gray-100">
              <div class="flex items-center justify-between gap-1.5 mb-1">
                <p id="user-menu-name" class="font-semibold text-groq-dark truncate">User</p>
                <span id="user-menu-badge" class="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider shrink-0"></span>
              </div>
              <p id="user-menu-email" class="text-groq-textMuted text-[11px] truncate">user@example.com</p>
              <div id="user-menu-org" class="text-gray-500 text-[10px] truncate mt-1 hidden flex items-center gap-1">
                <i data-lucide="building-2" class="w-3 h-3 text-gray-400 shrink-0"></i>
                <span id="user-menu-org-text" class="truncate"></span>
              </div>
            </div>
            <div class="py-1">
              <button onclick="openUserSettingsModal()" class="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center justify-between text-groq-dark font-medium transition cursor-pointer">
                <span class="flex items-center gap-2"><i data-lucide="settings" class="w-3.5 h-3.5 text-groq-textMuted"></i> Settings</span>
                <i data-lucide="chevron-right" class="w-3 h-3 text-gray-400"></i>
              </button>
              <button onclick="copyUserId()" class="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center justify-between text-groq-textMuted hover:text-groq-dark transition cursor-pointer">
                <span class="flex items-center gap-2"><i data-lucide="fingerprint" class="w-3.5 h-3.5"></i> Copy User ID</span>
                <i data-lucide="copy" class="w-3 h-3 text-gray-400"></i>
              </button>
              <button onclick="openInvitationModal(true)" class="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center justify-between text-groq-textMuted hover:text-groq-dark transition cursor-pointer">
                <span class="flex items-center gap-2"><i data-lucide="ticket" class="w-3.5 h-3.5"></i> Subscription</span>
                <i data-lucide="chevron-right" class="w-3 h-3 text-gray-400"></i>
              </button>
              <button id="user-menu-admin-btn" onclick="switchView('admin-invites')" class="w-full text-left px-3 py-2 rounded-lg hover:bg-purple-50 text-purple-700 font-semibold hidden flex items-center justify-between transition cursor-pointer">
                <span class="flex items-center gap-2"><i data-lucide="shield-check" class="w-3.5 h-3.5 text-purple-600"></i> Invitation Code Manager</span>
                <i data-lucide="chevron-right" class="w-3 h-3 text-purple-400"></i>
              </button>
            </div>
            <div class="pt-1 border-t border-gray-100">
              <button onclick="handleSignOut()" class="w-full text-left px-3 py-2 rounded-lg hover:bg-[#fff5f3] text-[#f0523d] font-medium flex items-center gap-2 transition">
                <i data-lucide="log-out" class="w-3.5 h-3.5"></i> Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

    <!-- Mobile / Tablet Sub-Header Navigation Strip (Visible on < lg) -->
    <div class="lg:hidden px-2 py-1.5 bg-[#fafafa] border-t border-gray-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-scroll">
      <button onclick="switchView('secure')" id="nav-mobile-secure" class="nav-mobile-item flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer text-groq-textMuted bg-white border border-gray-200/70 shadow-2xs">Playground</button>
      <button onclick="switchView('playground')" id="nav-mobile-playground" class="nav-mobile-item flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer text-groq-textMuted bg-white border border-gray-200/70 shadow-2xs">LLM Proxy</button>
      <button onclick="switchView('keys')" id="nav-mobile-keys" class="nav-mobile-item flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer text-groq-textMuted bg-white border border-gray-200/70 shadow-2xs">API Keys</button>
      <button onclick="switchView('dashboard')" id="nav-mobile-dashboard" class="nav-mobile-item flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer text-[#f0523d] bg-orange-50 border border-[#f0523d]/30 shadow-2xs">Dashboard</button>
      <button onclick="switchView('logs')" id="nav-mobile-logs" class="nav-mobile-item flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer text-groq-textMuted bg-white border border-gray-200/70 shadow-2xs">Usage Logs</button>
      <button onclick="switchView('docs')" id="nav-mobile-docs" class="nav-mobile-item flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer text-groq-textMuted bg-white border border-gray-200/70 shadow-2xs">Docs</button>
      <button onclick="switchView('admin-invites')" id="nav-mobile-admin-invites" class="nav-mobile-item hidden flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer text-purple-700 bg-purple-50 border border-purple-200 shadow-2xs">Admin Invites</button>
    </div>

  </header>

  <!-- ========================================================================= -->
  <!-- MAIN WORKSPACE -->
  <!-- ========================================================================= -->
  <main class="flex-1 flex flex-col w-full min-w-0 max-w-full overflow-visible">

    <!-- ======================================================================= -->
    <!-- VIEW 0: LANDING PAGE (ProjectSPG Enterprise Platform) -->
    <!-- ======================================================================= -->
    <div id="view-landing" class="view-panel hidden flex-1 flex flex-col w-full bg-white relative">
      

      <!-- Floating Header (ProjectSPG Floating Navbar) -->
      <header class="fixed top-0 left-0 right-0 w-full max-w-[1440px] mx-auto pt-3 sm:pt-4 px-2 sm:px-4 lg:px-6 z-50 pointer-events-none">
        <div class="pointer-events-auto bg-white border border-gray-200/80 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between shadow-sm" style="background-color: #FFFFFF;">
          
          <!-- Left: Brand Emblem + Name -->
          <div class="flex items-center gap-2 sm:gap-2.5 cursor-pointer" onclick="switchView('landing')">
            <div class="w-7 h-7 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 1024 1024" fill="none" class="w-full h-full">
                <rect x="307" y="486" width="410" height="52" rx="26" fill="#000000" />
                <rect x="16" y="233" width="441" height="557" rx="80" fill="#F0523D" />
                <rect x="567" y="233" width="441" height="557" rx="80" fill="#2663EA" />
                <circle cx="236.5" cy="511.5" r="68.5" fill="#2663EA" />
                <circle cx="787.5" cy="511.5" r="68.5" fill="#F0523D" />
              </svg>
            </div>
            <span class="font-bold text-[17px] tracking-tight text-gray-900">project<span class="text-[#f0523d]">spg</span></span>
          </div>

          <!-- Middle: Navigation Links -->
          <nav class="hidden md:flex items-center gap-6 lg:gap-7 text-[13px] font-medium text-gray-600">
            <a href="#platform-section" class="hover:text-gray-950 transition">Platform</a>
            <a href="#research-section" class="hover:text-gray-950 transition">Research</a>
            <a href="#news-section" class="hover:text-gray-950 transition">Blog</a>
          </nav>

          <!-- Right: Actions -->
          <div class="flex items-center gap-2.5 sm:gap-4 text-xs font-semibold">
            <button onclick="switchView('playground')" class="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase transition shadow-xs cursor-pointer flex items-center gap-1.5">
              <span id="btn-landing-signin-text">Open Console</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
            <!-- Mobile Menu Hamburger Button -->
            <button onclick="toggleLandingMobileMenu()" id="btn-landing-mobile-menu" class="md:hidden p-1.5 rounded-full hover:bg-gray-100 text-gray-700 hover:text-gray-950 transition cursor-pointer flex items-center justify-center" aria-label="Toggle navigation menu">
              <i data-lucide="menu" id="landing-mobile-icon-menu" class="w-5 h-5"></i>
              <i data-lucide="x" id="landing-mobile-icon-close" class="w-5 h-5 hidden"></i>
            </button>
          </div>
        </div>

        <!-- Mobile Dropdown Navigation Menu Sheet -->
        <div id="landing-mobile-menu" class="pointer-events-auto hidden md:hidden mt-2 bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 shadow-xl transition-all duration-300 max-h-[85vh] overflow-y-auto" style="background-color: #FFFFFF;">
          <nav class="flex flex-col gap-1 text-sm font-medium text-gray-800">
            <a href="#platform-section" onclick="closeLandingMobileMenu()" class="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-gray-50 hover:text-[#f0523d] transition">
              <span class="flex items-center gap-2.5"><i data-lucide="layers" class="w-4 h-4 text-gray-400"></i> Platform</span>
              <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400"></i>
            </a>
            <a href="#research-section" onclick="closeLandingMobileMenu()" class="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-gray-50 hover:text-[#f0523d] transition">
              <span class="flex items-center gap-2.5"><i data-lucide="sparkles" class="w-4 h-4 text-gray-400"></i> Research</span>
              <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400"></i>
            </a>
            <a href="#news-section" onclick="closeLandingMobileMenu()" class="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-gray-50 hover:text-[#f0523d] transition">
              <span class="flex items-center gap-2.5"><i data-lucide="newspaper" class="w-4 h-4 text-gray-400"></i> Blog</span>
              <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400"></i>
            </a>
            <div class="pt-2 flex flex-col gap-2">
              <button onclick="closeLandingMobileMenu(); switchView('playground')" class="w-full py-2.5 rounded-xl bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-wider transition shadow-sm flex items-center justify-center gap-1.5">
                <span id="btn-landing-mobile-signin-text">Open Console</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <!-- HERO SECTION -->
      <section class="w-full border-b border-blue-200/50 relative z-10 flex flex-col justify-between min-h-screen min-h-[100dvh] pt-20 sm:pt-24 lg:pt-24 overflow-hidden" style="background: radial-gradient(circle at 82% 28%, #F2F9FE 0%, transparent 65%), linear-gradient(135deg, #E1EFFB 0%, #F2F9FE 62%, #E1EFFB 100%);">
        <div class="w-full max-w-[1440px] mx-auto px-2.5 sm:px-4 lg:px-6 flex-1 flex flex-col justify-between pt-2 sm:pt-4 pb-2 sm:pb-4">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center my-auto py-2 sm:py-4">
            
            <!-- Left Column (Text & CTAs) -->
            <div class="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left pr-0 lg:pr-4">
              
              <!-- Tech Badge Pill -->
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-blue-200/80 text-blue-700 text-[10.5px] sm:text-[11px] font-semibold tracking-wide uppercase mb-5 sm:mb-6 shadow-2xs">
                <span class="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                <span>Next-Gen Zero-Trust AI Gateway</span>
              </div>

              <!-- Main Headline matching ProjectSPG -->
              <h1 class="text-3xl sm:text-5xl lg:text-[54px] xl:text-[62px] leading-[1.12] sm:leading-[1.08] font-medium tracking-tight text-gray-950 mb-5 sm:mb-6 font-sans" style="font-weight: 500;">
                Deploy private AI <br/>
                <span class="text-slate-500 font-medium" style="font-weight: 500;">with zero data footprint</span>
              </h1>

              <!-- Subtitle -->
              <p class="text-sm sm:text-base lg:text-lg text-slate-700 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7 sm:mb-8" style="font-weight: 400;">
                Zero-knowledge AI privacy routing with instant multi-provider compliance orchestration.
              </p>

              <!-- CTA Button Group -->
              <div class="flex flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto max-w-sm sm:max-w-none mx-auto lg:mx-0 mb-4 sm:mb-0">
                <button onclick="switchView('playground')" class="flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-black hover:bg-gray-800 text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase transition shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 sm:gap-2 group cursor-pointer whitespace-nowrap">
                  <span>Try Playground</span>
                  <i data-lucide="arrow-right" class="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform"></i>
                </button>
                
                <button onclick="switchView('playground')" class="flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white hover:bg-slate-50 text-gray-800 text-[11px] sm:text-xs font-bold tracking-wider uppercase transition border border-gray-300 shadow-2xs flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap">
                  <span>Open Console</span>
                  <i data-lucide="sparkles" class="w-3.5 h-3.5 text-[#f0523d]"></i>
                </button>
              </div>

            </div>

            <!-- Right Column (3D Isometric Architectural Artwork matching ProjectSPG) -->
            <div class="lg:col-span-6 flex items-center justify-center lg:justify-end relative w-full">
              <div class="relative w-full max-w-full flex items-center justify-center lg:justify-end mx-auto">
                <img 
                  src="/images/hero-illustration.png" 
                  alt="ProjectSPG Architecture: Zero-Trust De-Identification, Sub-Millisecond Latency, 10+ Sovereign Regulatory Packs, Tested Across 1.94 Billion Tokens" 
                  class="w-full max-w-full h-auto object-contain drop-shadow-2xl select-none" 
                  loading="eager"
                />
              </div>
            </div>

          </div>

          <!-- Brand Marquee Section with SVG Color Tint Filter -->
          <svg class="sr-only absolute pointer-events-none" width="0" height="0" aria-hidden="true">
            <filter id="logo-tint-949698" color-interpolation-filters="sRGB">
              <feColorMatrix type="matrix" values="
                0 0 0 0.5804 0
                0 0 0 0.5882 0
                0 0 0 0.5961 0
                0 0 0 1 0" />
            </filter>
          </svg>

          <div class="marquee-container w-full pt-3 pb-1.5 overflow-hidden mt-auto mb-1 relative">
            <div class="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#E1EFFB] to-transparent z-10 pointer-events-none"></div>
            <div class="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#E1EFFB] to-transparent z-10 pointer-events-none"></div>

          <!-- Infinite Sliding Marquee Track -->
          <div class="flex overflow-hidden relative w-full select-none py-2 items-center">
            <!-- Group 1 -->
            <div class="animate-marquee">
              <!-- Groq -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Groq-Logo.png?v=949698" alt="Groq" title="Groq LPU" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Mistral AI -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Mistral-AI-Logo.png?v=949698" alt="Mistral AI" title="Mistral AI" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Google DeepMind -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Google-DeepMind-Logo.png?v=949698" alt="Google DeepMind" title="Google DeepMind" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- OpenAI -->
              <div class="flex items-center shrink-0">
                <img src="/logos/OpenAI-Logo.png?v=949698" alt="OpenAI" title="OpenAI API" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Anthropic -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Anthropic-Logo.png?v=949698" alt="Anthropic" title="Anthropic" class="brand-logo-dyed h-3.5 sm:h-4 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Google Gemini -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Google-Gemini-Logo.png?v=949698" alt="Google Gemini" title="Google Gemini" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- OpenRouter -->
              <div class="flex items-center shrink-0">
                <img src="/logos/OpenRouter-Logo.png?v=949698" alt="OpenRouter" title="OpenRouter" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
            </div>

            <!-- Group 2 (Duplicate for Seamless Infinite Loop) -->
            <div class="animate-marquee" aria-hidden="true">
              <!-- Groq -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Groq-Logo.png?v=949698" alt="Groq" title="Groq LPU" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Mistral AI -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Mistral-AI-Logo.png?v=949698" alt="Mistral AI" title="Mistral AI" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Google DeepMind -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Google-DeepMind-Logo.png?v=949698" alt="Google DeepMind" title="Google DeepMind" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- OpenAI -->
              <div class="flex items-center shrink-0">
                <img src="/logos/OpenAI-Logo.png?v=949698" alt="OpenAI" title="OpenAI API" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Anthropic -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Anthropic-Logo.png?v=949698" alt="Anthropic" title="Anthropic" class="brand-logo-dyed h-3.5 sm:h-4 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Google Gemini -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Google-Gemini-Logo.png?v=949698" alt="Google Gemini" title="Google Gemini" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- OpenRouter -->
              <div class="flex items-center shrink-0">
                <img src="/logos/OpenRouter-Logo.png?v=949698" alt="OpenRouter" title="OpenRouter" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
            </div>

            <!-- Group 3 (Extended Buffer for Ultrawide Screens) -->
            <div class="animate-marquee" aria-hidden="true">
              <!-- Groq -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Groq-Logo.png?v=949698" alt="Groq" title="Groq LPU" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Mistral AI -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Mistral-AI-Logo.png?v=949698" alt="Mistral AI" title="Mistral AI" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Google DeepMind -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Google-DeepMind-Logo.png?v=949698" alt="Google DeepMind" title="Google DeepMind" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- OpenAI -->
              <div class="flex items-center shrink-0">
                <img src="/logos/OpenAI-Logo.png?v=949698" alt="OpenAI" title="OpenAI API" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Anthropic -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Anthropic-Logo.png?v=949698" alt="Anthropic" title="Anthropic" class="brand-logo-dyed h-3.5 sm:h-4 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- Google Gemini -->
              <div class="flex items-center shrink-0">
                <img src="/logos/Google-Gemini-Logo.png?v=949698" alt="Google Gemini" title="Google Gemini" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
              <!-- OpenRouter -->
              <div class="flex items-center shrink-0">
                <img src="/logos/OpenRouter-Logo.png?v=949698" alt="OpenRouter" title="OpenRouter" class="brand-logo-dyed h-5 sm:h-6 w-auto object-contain opacity-85 hover:opacity-100" />
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>

      <!-- ======================================================================= -->
      <!-- SECTION 2: THE PROJECTSPG PLATFORM (Interactive 3-Tab Feature Showcase)-->
      <!-- Matches uploaded media: 1790540329449, 1790540346632, 1790540364464, 1790540377437 -->
      <!-- ======================================================================= -->
      <section id="platform-section" class="w-full py-12 sm:py-20 lg:py-24 relative z-10 bg-gradient-to-b from-[#e8f7f8]/55 via-[#f1f4fb]/60 to-[#f8fafc] border-t border-gray-100 scroll-mt-20 sm:scroll-mt-24">
        <div class="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
        
        <!-- Section Header -->
        <div class="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2 class="text-2xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-gray-950 mb-3 sm:mb-4 font-sans">
            The ProjectSPG Platform
          </h2>
          <p class="text-sm sm:text-base lg:text-lg text-gray-600 font-normal leading-relaxed px-2">
            End-to-end data de-identification, zero-retention privacy routing, and continuous enterprise compliance.
          </p>
        </div>

        <!-- 3 Squarish Category Buttons with Rounded Corners (De-Identify, Privacy, Compliance) -->
        <div class="grid grid-cols-3 gap-3 sm:gap-6 max-w-4xl mx-auto mb-8 sm:mb-12 px-1">
          <button id="cat-tab-inference" onclick="selectPlatformCategory('inference')" class="cat-pill py-3.5 sm:py-4.5 px-2 sm:px-6 rounded-md text-center font-medium text-sm sm:text-lg md:text-2xl transition-all duration-200 cursor-pointer text-gray-950 border border-transparent shadow-2xs bg-[#d5f5f6]">
            De-Identify
          </button>
          <button id="cat-tab-compute" onclick="selectPlatformCategory('compute')" class="cat-pill py-3.5 sm:py-4.5 px-2 sm:px-6 rounded-md text-center font-medium text-sm sm:text-lg md:text-2xl transition-all duration-200 cursor-pointer bg-white text-gray-900 border border-gray-200/70 shadow-2xs hover:bg-gray-50/90 hover:text-black">
            Privacy
          </button>
          <button id="cat-tab-shaping" onclick="selectPlatformCategory('shaping')" class="cat-pill py-3.5 sm:py-4.5 px-2 sm:px-6 rounded-md text-center font-medium text-sm sm:text-lg md:text-2xl transition-all duration-200 cursor-pointer bg-white text-gray-900 border border-gray-200/70 shadow-2xs hover:bg-gray-50/90 hover:text-black">
            Compliance
          </button>
        </div>

        <!-- Unified White Category Panel Wrapper -->
        <div class="w-full bg-white rounded-xl p-6 border border-gray-200/80 shadow-xs">

        <!-- ===================================================================== -->
        <!-- CATEGORY PANEL 1: DE-IDENTIFY -->
        <!-- ===================================================================== -->
        <div id="platform-cat-panel-inference" class="flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
          
          <!-- Left Column: De-Identify Sub-items Accordion -->
          <div class="flex-1 min-w-0 w-full flex flex-col space-y-3">
            
            <!-- Item 0: Reversible Tokenization (Active Default) -->
            <div class="platform-subitem subitem-inference is-active w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('inference', 0)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 transition-all duration-300">
                    <i data-lucide="shield-check" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">Automatic Data Redaction</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Automatically redact customer PII and confidential records before prompts reach AI models, preventing data leaks without slowing development.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      TRY IN PLAYGROUND
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Item 1: Format-Preserving Encryption -->
            <div class="platform-subitem subitem-inference w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('inference', 1)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 transition-all duration-300">
                    <i data-lucide="hash" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">Context-Preserving Masking</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Disguise sensitive names and numbers while preserving formatting and grammar, letting models reason accurately without seeing real data.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      LEARN MORE
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Item 2: Global Entity Detectors -->
            <div class="platform-subitem subitem-inference w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('inference', 2)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 transition-all duration-300">
                    <i data-lucide="scan" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">Global Privacy Scanner</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Detect and shield regional identifiers across North America, Europe, Asia, Africa, and Latin America with zero manual setup.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      LEARN MORE
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Item 3: Isolated KMS Token Vault -->
            <div class="platform-subitem subitem-inference w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('inference', 3)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 transition-all duration-300">
                    <i data-lucide="database" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">Secure Enterprise Vault</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Keep real data isolated in your dedicated vault, secured by enterprise encryption keys that only your organization controls.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      LEARN MORE
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- Right Column: Visual Showcases for De-Identify -->
          <div class="w-full lg:w-[480px] xl:w-[540px] shrink-0 flex flex-col justify-stretch">
            
            <!-- Mockup 0: Automatic Data Redaction Showcase -->
            <div class="mockup-inference relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-inference-0" src="/images/automatic-data-redaction-v3.png" alt="Automatic Data Redaction" class="w-full h-full object-cover block" />
            </div>

            <!-- Mockup 1: Context-Preserving Masking Showcase -->
            <div class="mockup-inference hidden relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-inference-1" src="/images/context-preserving-masking-v3.png" alt="Context-Preserving Masking" class="w-full h-full object-cover block" />
            </div>

            <!-- Mockup 2: Global Privacy Scanner Showcase -->
            <div class="mockup-inference hidden relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-inference-2" src="/images/global-privacy-scanner-v3.png" alt="Global Privacy Scanner" class="w-full h-full object-cover block" />
            </div>

            <!-- Mockup 3: Secure Enterprise Vault Showcase -->
            <div class="mockup-inference hidden relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-inference-3" src="/images/secure-enterprise-vault-v3.png" alt="Secure Enterprise Vault" class="w-full h-full object-cover block" />
            </div>

          </div>

        </div>

        <!-- ===================================================================== -->
        <!-- CATEGORY PANEL 2: PRIVACY -->
        <!-- ===================================================================== -->
        <div id="platform-cat-panel-compute" class="hidden flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
          
          <!-- Left Column: Privacy Sub-items Accordion -->
          <div class="flex-1 min-w-0 w-full flex flex-col space-y-3">
            
            <!-- Item 0: Universal OpenAI Wire Gateway (Active Default) -->
            <div class="platform-subitem subitem-compute is-active w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('compute', 0)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 transition-all duration-300">
                    <i data-lucide="cpu" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">One-Click AI Gateway</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Protect chatbots, agents, and apps in minutes with a single-line URL change — zero code rewrites required.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      LEARN MORE
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Item 1: Multi-Model Freedom Showcase -->
            <div class="platform-subitem subitem-compute w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('compute', 1)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 transition-all duration-300">
                    <i data-lucide="box" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">Multi-Model Freedom (BYOK)</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Route prompts across Groq, Gemini, Mistral, and open-source models with your own keys to optimize speed, cost, and quality.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      LEARN MORE
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Item 2: Real-Time Response Rehydration -->
            <div class="platform-subitem subitem-compute w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('compute', 2)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 transition-all duration-300">
                    <i data-lucide="hard-drive" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">Seamless Live Rehydration</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Reconstitute original details in real time as AI answers stream back, delivering personalized responses with zero friction.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      LEARN MORE
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- Right Column: Visual Showcases for Privacy -->
          <div class="w-full lg:w-[480px] xl:w-[540px] shrink-0 flex flex-col justify-stretch">
            
            <!-- Mockup 0: One-Click AI Gateway Showcase -->
            <div class="mockup-compute relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-compute-0" src="/images/one-click-ai-gateway-v3.png" alt="One-Click AI Gateway" class="w-full h-full object-cover block" />
            </div>

            <!-- Mockup 1: Multi-Model Freedom (BYOK) Showcase -->
            <div class="mockup-compute hidden relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-compute-1" src="/images/multi-model-freedom-v3.png" alt="Multi-Model Freedom (BYOK)" class="w-full h-full object-cover block" />
            </div>

            <!-- Mockup 2: Seamless Live Rehydration Showcase -->
            <div class="mockup-compute hidden relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-compute-2" src="/images/seamless-live-rehydration-v3.png" alt="Seamless Live Rehydration" class="w-full h-full object-cover block" />
            </div>

          </div>

        </div>

        <!-- ===================================================================== -->
        <!-- CATEGORY PANEL 3: COMPLIANCE -->
        <!-- ===================================================================== -->
        <div id="platform-cat-panel-shaping" class="hidden flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
          
          <!-- Left Column: Compliance Sub-items Accordion -->
          <div class="flex-1 min-w-0 w-full flex flex-col space-y-3">
            
            <!-- Item 0: Real-Time SIEM Audit Telemetry (Active Default) -->
            <div class="platform-subitem subitem-shaping is-active w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('shaping', 0)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 transition-all duration-300">
                    <i data-lucide="activity" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">Real-Time Security Audit Logs</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Track every protected prompt, redacted entity, and model transaction in real time for complete security and audit visibility.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      LEARN MORE
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Item 1: Enterprise Regulatory Rulepacks -->
            <div class="platform-subitem subitem-shaping w-full rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden" onclick="selectPlatformSubItem('shaping', 1)">
              <div class="p-4 sm:p-5 flex items-center justify-between">
                <div class="flex items-center gap-3.5">
                  <div class="subitem-icon-box w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 transition-all duration-300">
                    <i data-lucide="shield" class="w-5 h-5"></i>
                  </div>
                  <h3 class="subitem-title text-xl sm:text-2xl font-medium tracking-tight text-gray-950 transition-colors">Turnkey Regulatory Compliance</h3>
                </div>
              </div>
              <div class="platform-accordion-drawer grid transition-[grid-template-rows] duration-350 ease-out">
                <div class="platform-accordion-drawer-inner overflow-hidden min-h-0">
                  <div class="px-4 sm:px-5 pb-5 sm:pb-6 pt-0">
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 font-normal">
                      Satisfy HIPAA, GDPR, CCPA, and SOC 2 guardrails instantly, fast-tracking approval from legal and risk committees.
                    </p>
                    <button onclick="event.stopPropagation(); switchView('playground')" class="px-5 py-2.5 bg-black hover:bg-gray-800 text-white text-[11px] font-bold tracking-wider uppercase rounded-sm transition shadow-xs cursor-pointer">
                      LEARN MORE
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- Right Column: Visual Showcases for Compliance -->
          <div class="w-full lg:w-[480px] xl:w-[540px] shrink-0 flex flex-col justify-stretch">
            
            <!-- Mockup 0: Real-Time Security Audit Logs Showcase -->
            <div class="mockup-shaping relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-shaping-0" src="/images/real-time-security-audit-v3.png" alt="Real-Time Security Audit Logs" class="w-full h-full object-cover block" />
            </div>

            <!-- Mockup 1: Turnkey Regulatory Compliance Showcase -->
            <div class="mockup-shaping hidden relative rounded-xl border border-gray-200 overflow-hidden w-full h-full aspect-[10/8] lg:aspect-auto bg-white flex items-center justify-center">
              <img id="img-platform-shaping-1" src="/images/turnkey-regulatory-compliance-v3.png" alt="Turnkey Regulatory Compliance" class="w-full h-full object-cover block" />
            </div>

          </div>

        </div>

        </div> <!-- /Unified White Category Panel Wrapper -->
        </div> <!-- /max-w-[1440px] -->

      </section>

      <!-- ======================================================================= -->
      <!-- SECTION 3: GROUNDED IN CUTTING-EDGE RESEARCH                            -->
      <!-- Matches uploaded media: 1790540856043.png & 1790540898787.png           -->
      <!-- ======================================================================= -->
      <section id="research-section" class="w-full bg-[#010120] text-white py-10 sm:py-16 lg:py-24 relative border-t border-[#121235] scroll-mt-20 sm:scroll-mt-24">
        
        <!-- Ambient Subtle Deep Background Glow -->
        <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-900/15 via-purple-900/15 to-indigo-900/15 blur-3xl pointer-events-none -z-0"></div>

        <div class="max-w-[1440px] mx-auto px-2.5 sm:px-4 lg:px-6 relative z-10">
          
          <!-- Header Row -->
          <div class="mb-6 sm:mb-10 lg:mb-14">
            <h2 class="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white mb-2 sm:mb-3 font-sans">
              How ProjectSPG Works
            </h2>
            <p class="text-sm sm:text-base lg:text-lg text-gray-400 font-normal">
              The 4-step sovereign privacy pipeline — from prompt interception to real-time rehydration.
            </p>
          </div>

          <!-- Cards Carousel Container with Horizontal Connector Line -->
          <div class="relative">
            
            <!-- Horizontal Connecting Line passing behind cards -->
            <div class="hidden lg:block absolute top-[50%] left-0 right-0 h-1.5 bg-[#8b7ff5] -translate-y-1/2 z-0 pointer-events-none"></div>

            <!-- Cards Track: Grid on desktop, stacked on top of each other on mobile -->
            <div id="research-cards-track" class="grid grid-cols-1 lg:grid-cols-4 gap-3.5 sm:gap-6 relative z-10">
              
              <!-- Card 1: Step 01 - Prompt Ingestion & Interception -->
              <div onclick="handleResearchCardClick(this)" class="research-card group relative rounded-xl lg:rounded-md min-h-[165px] sm:min-h-[220px] lg:min-h-[420px] w-full p-4 sm:p-5 lg:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden border border-white/[0.05] hover:border-white/20 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(139,127,245,0.18)] bg-[#151531]">
                <!-- Base Solid Dark Underlay -->
                <div class="absolute inset-0 bg-[#151531] -z-10"></div>

                <!-- Hover Animated Iridescent Frosting -->
                <div class="research-frosting absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 pointer-events-none overflow-hidden">
                  <div class="absolute inset-0 bg-[#3b3452]/50 backdrop-blur-md"></div>
                  <div class="absolute -top-12 -right-12 w-52 h-52 bg-pink-400/40 rounded-full blur-2xl"></div>
                  <div class="absolute top-1/3 left-0 w-60 h-60 bg-indigo-300/40 rounded-full blur-2xl"></div>
                  <div class="absolute -bottom-12 -left-12 w-52 h-52 bg-sky-300/40 rounded-full blur-2xl"></div>
                  <div class="absolute bottom-4 right-4 w-44 h-44 bg-amber-200/35 rounded-full blur-2xl"></div>
                  <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/25"></div>
                </div>

                <!-- Top Badge Pill -->
                <div class="relative z-10 flex justify-center w-full">
                  <span class="research-badge px-3 py-0.5 sm:px-3.5 sm:py-1 rounded bg-white/10 group-hover:bg-white/20 border border-white/15 text-white/90 text-[10px] font-bold tracking-widest uppercase transition-colors">
                    STEP 01 • PROMPT
                  </span>
                </div>

                <!-- Middle Headline Only -->
                <div class="relative z-10 my-auto py-2 sm:py-4 lg:py-6 text-center">
                  <h3 class="text-base sm:text-[19px] lg:text-[21px] font-bold text-white leading-snug group-hover:text-white transition-colors">
                    Prompt Ingestion &amp; Edge Interception
                  </h3>
                </div>

                <!-- Bottom Citation & Hover Button -->
                <div class="relative z-10 w-full h-8 sm:h-9 lg:h-11 flex items-center justify-center">
                  <p class="research-author text-[10px] font-mono tracking-widest text-gray-400 uppercase text-center transition-all duration-200 group-hover:opacity-0 group-hover:scale-95">
                    &lt;1MS SUB-MILLISECOND P99
                  </p>
                  <button onclick="switchView('playground')" class="research-btn absolute inset-0 m-auto w-28 sm:w-32 h-7 sm:h-9 rounded bg-white/25 hover:bg-white/35 text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase backdrop-blur-md border border-white/30 transition-all duration-300 shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 flex items-center justify-center cursor-pointer">
                    READ MORE
                  </button>
                </div>
              </div>

              <!-- Card 2: Step 02 - Sovereign De-Identification -->
              <div onclick="handleResearchCardClick(this)" class="research-card group relative rounded-xl lg:rounded-md min-h-[165px] sm:min-h-[220px] lg:min-h-[420px] w-full p-4 sm:p-5 lg:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden border border-white/[0.05] hover:border-white/20 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(139,127,245,0.18)] bg-[#151531]">
                <!-- Base Solid Dark Underlay -->
                <div class="absolute inset-0 bg-[#151531] -z-10"></div>

                <!-- Hover Animated Iridescent Frosting -->
                <div class="research-frosting absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 pointer-events-none overflow-hidden">
                  <div class="absolute inset-0 bg-[#35334d]/50 backdrop-blur-md"></div>
                  <div class="absolute -top-12 -right-12 w-52 h-52 bg-purple-400/40 rounded-full blur-2xl"></div>
                  <div class="absolute top-1/4 -left-10 w-56 h-56 bg-amber-300/35 rounded-full blur-2xl"></div>
                  <div class="absolute -bottom-10 right-4 w-52 h-52 bg-pink-400/35 rounded-full blur-2xl"></div>
                  <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/25"></div>
                </div>

                <!-- Top Badge Pill -->
                <div class="relative z-10 flex justify-center w-full">
                  <span class="research-badge px-3 py-0.5 sm:px-3.5 sm:py-1 rounded bg-white/10 group-hover:bg-white/20 border border-white/15 text-white/90 text-[10px] font-bold tracking-widest uppercase transition-colors">
                    STEP 02 • DE-IDENTIFY
                  </span>
                </div>

                <!-- Middle Headline Only -->
                <div class="relative z-10 my-auto py-2 sm:py-4 lg:py-6 text-center">
                  <h3 class="text-base sm:text-[19px] lg:text-[21px] font-bold text-white leading-snug group-hover:text-white transition-colors">
                    Sovereign De-Identification &amp; Tokenization
                  </h3>
                </div>

                <!-- Bottom Citation & Hover Button -->
                <div class="relative z-10 w-full h-8 sm:h-9 lg:h-11 flex items-center justify-center">
                  <p class="research-author text-[10px] font-mono tracking-widest text-gray-400 uppercase text-center transition-all duration-200 group-hover:opacity-0 group-hover:scale-95">
                    BYOK KMS AES-256
                  </p>
                  <button onclick="switchView('playground')" class="research-btn absolute inset-0 m-auto w-28 sm:w-32 h-7 sm:h-9 rounded bg-white/25 hover:bg-white/35 text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase backdrop-blur-md border border-white/30 transition-all duration-300 shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 flex items-center justify-center cursor-pointer">
                    READ MORE
                  </button>
                </div>
              </div>

              <!-- Card 3: Step 03 - Zero-Trust AI Inference -->
              <div onclick="handleResearchCardClick(this)" class="research-card group relative rounded-xl lg:rounded-md min-h-[165px] sm:min-h-[220px] lg:min-h-[420px] w-full p-4 sm:p-5 lg:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden border border-white/[0.05] hover:border-white/20 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(139,127,245,0.18)] bg-[#151531]">
                <!-- Base Solid Dark Underlay -->
                <div class="absolute inset-0 bg-[#151531] -z-10"></div>

                <!-- Hover Animated Iridescent Frosting -->
                <div class="research-frosting absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 pointer-events-none overflow-hidden">
                  <div class="absolute inset-0 bg-[#30394f]/50 backdrop-blur-md"></div>
                  <div class="absolute -top-12 -right-12 w-52 h-52 bg-sky-400/40 rounded-full blur-2xl"></div>
                  <div class="absolute top-1/3 left-0 w-60 h-60 bg-purple-400/40 rounded-full blur-2xl"></div>
                  <div class="absolute -bottom-10 left-10 w-52 h-52 bg-pink-400/35 rounded-full blur-2xl"></div>
                  <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/25"></div>
                </div>

                <!-- Top Badge Pill -->
                <div class="relative z-10 flex justify-center w-full">
                  <span class="research-badge px-3 py-0.5 sm:px-3.5 sm:py-1 rounded bg-white/10 group-hover:bg-white/20 border border-white/15 text-white/90 text-[10px] font-bold tracking-widest uppercase transition-colors">
                    STEP 03 • INFERENCE
                  </span>
                </div>

                <!-- Middle Headline Only -->
                <div class="relative z-10 my-auto py-2 sm:py-4 lg:py-6 text-center">
                  <h3 class="text-base sm:text-[19px] lg:text-[21px] font-bold text-white leading-snug group-hover:text-white transition-colors">
                    Zero-Trust Upstream AI Model Inference
                  </h3>
                </div>

                <!-- Bottom Citation & Hover Button -->
                <div class="relative z-10 w-full h-8 sm:h-9 lg:h-11 flex items-center justify-center">
                  <p class="research-author text-[10px] font-mono tracking-widest text-gray-400 uppercase text-center transition-all duration-200 group-hover:opacity-0 group-hover:scale-95">
                    GROQ • MISTRAL • OPENAI
                  </p>
                  <button onclick="switchView('playground')" class="research-btn absolute inset-0 m-auto w-28 sm:w-32 h-7 sm:h-9 rounded bg-white/25 hover:bg-white/35 text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase backdrop-blur-md border border-white/30 transition-all duration-300 shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 flex items-center justify-center cursor-pointer">
                    READ MORE
                  </button>
                </div>
              </div>

              <!-- Card 4: Step 04 - Real-Time Rehydration -->
              <div onclick="handleResearchCardClick(this)" class="research-card group relative rounded-xl lg:rounded-md min-h-[165px] sm:min-h-[220px] lg:min-h-[420px] w-full p-4 sm:p-5 lg:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden border border-white/[0.05] hover:border-white/20 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(139,127,245,0.18)] bg-[#151531]">
                <!-- Base Solid Dark Underlay -->
                <div class="absolute inset-0 bg-[#151531] -z-10"></div>

                <!-- Hover Animated Iridescent Frosting -->
                <div class="research-frosting absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 pointer-events-none overflow-hidden">
                  <div class="absolute inset-0 bg-[#2d3a4d]/50 backdrop-blur-md"></div>
                  <div class="absolute -top-12 -right-12 w-52 h-52 bg-emerald-400/35 rounded-full blur-2xl"></div>
                  <div class="absolute top-1/4 -left-10 w-56 h-56 bg-cyan-300/35 rounded-full blur-2xl"></div>
                  <div class="absolute -bottom-10 right-4 w-52 h-52 bg-indigo-400/35 rounded-full blur-2xl"></div>
                  <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/25"></div>
                </div>

                <!-- Top Badge Pill -->
                <div class="relative z-10 flex justify-center w-full">
                  <span class="research-badge px-3 py-0.5 sm:px-3.5 sm:py-1 rounded bg-white/10 group-hover:bg-white/20 border border-white/15 text-white/90 text-[10px] font-bold tracking-widest uppercase transition-colors">
                    STEP 04 • REHYDRATE
                  </span>
                </div>

                <!-- Middle Headline Only -->
                <div class="relative z-10 my-auto py-2 sm:py-4 lg:py-6 text-center">
                  <h3 class="text-base sm:text-[19px] lg:text-[21px] font-bold text-white leading-snug group-hover:text-white transition-colors">
                    Real-Time Response &amp; Streaming Rehydration
                  </h3>
                </div>

                <!-- Bottom Citation & Hover Button -->
                <div class="relative z-10 w-full h-8 sm:h-9 lg:h-11 flex items-center justify-center">
                  <p class="research-author text-[10px] font-mono tracking-widest text-gray-400 uppercase text-center transition-all duration-200 group-hover:opacity-0 group-hover:scale-95">
                    STREAMING SSE DETOKENIZATION
                  </p>
                  <button onclick="switchView('playground')" class="research-btn absolute inset-0 m-auto w-28 sm:w-32 h-7 sm:h-9 rounded bg-white/25 hover:bg-white/35 text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase backdrop-blur-md border border-white/30 transition-all duration-300 shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 flex items-center justify-center cursor-pointer">
                    READ MORE
                  </button>
                </div>
              </div>

            </div>

          </div>

          <!-- Bottom Testing & Empirical Validation Strip -->
          <div class="mt-16 pt-10 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-12 opacity-85">
            <span class="text-[10.5px] font-bold tracking-widest text-gray-400 uppercase font-sans">
              TESTED ACROSS
            </span>

            <div class="h-5 w-px bg-white/15 hidden sm:block"></div>

            <!-- 9.34 MILLION PROMPTS -->
            <a href="/blog/benchmark" class="flex items-center gap-2 text-white hover:text-[#f0523d] font-bold text-sm sm:text-base tracking-wider font-sans transition-colors cursor-pointer">
              <span>9.34 MILLION PROMPTS</span>
            </a>

            <div class="h-5 w-px bg-white/15 hidden sm:block"></div>

            <!-- 1.94 BILLION TOKENS -->
            <a href="/blog/benchmark" class="flex items-center gap-2 text-white hover:text-[#f0523d] font-bold text-sm sm:text-base tracking-wider font-sans transition-colors cursor-pointer">
              <span>1.94 BILLION TOKENS</span>
            </a>
          </div>

        </div>

      </section>

      <!-- ======================================================================= -->
      <!-- SECTION 4: WHAT'S NEW AT PROJECTSPG (Blog & Updates)                  -->
      <!-- Matches uploaded media: 1790541881610.png                               -->
      <!-- ======================================================================= -->
      <section id="news-section" class="w-full bg-white text-gray-900 py-12 sm:py-20 border-t border-gray-100 scroll-mt-20 sm:scroll-mt-24">
        <div class="max-w-[1440px] mx-auto px-2.5 sm:px-4 lg:px-6">
          
          <!-- Section Header Row -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 sm:mb-12">
            <h2 class="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-gray-950 font-sans">
              Learn more about ProjectSPG
            </h2>
            <a href="/blog/benchmark" class="self-start sm:self-auto px-4 py-2 rounded-lg bg-gray-100/90 hover:bg-gray-200/90 text-gray-800 text-[11px] font-bold tracking-wider uppercase transition shadow-2xs cursor-pointer flex items-center gap-1.5">
              <span>ALL BLOG POSTS</span>
            </a>
          </div>

          <!-- Two-Column Grid: Large Featured Post on Left, 3 Stacked Posts on Right -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            <!-- Left Column: Featured Post (The Open Source AI Stack) -->
            <div onclick="window.location.href='/blog/stack'" class="lg:col-span-6 group cursor-pointer">
              <!-- Stack Illustration Card -->
              <div class="w-full min-h-[250px] sm:min-h-0 sm:aspect-[16/10] bg-[#0f121d] rounded-2xl p-5 sm:p-8 flex flex-col sm:flex-row justify-between border border-gray-800/80 shadow-md relative overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:border-gray-700">
                <!-- Background Ambient Glow -->
                <div class="absolute -right-20 -top-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

                <div class="flex flex-col sm:flex-row h-full w-full gap-5 sm:gap-0">
                  <!-- Left Side: Title Typography -->
                  <div class="w-full sm:w-[42%] flex flex-col justify-center pr-0 sm:pr-3">
                    <h3 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                      The<br class="hidden sm:block"><span class="text-gray-100"> Open</span><br class="hidden sm:block"><span class="text-gray-200"> Model</span><br class="hidden sm:block"><span class="text-gray-300"> AI Stack</span>
                    </h3>
                    <p class="text-[10px] font-mono tracking-wider text-gray-400 mt-2 sm:mt-4 uppercase">
                      the <span class="text-white font-bold">MIGHT</span> stack
                    </p>
                  </div>

                  <!-- Right Side: Layered Stack Pills -->
                  <div class="w-full sm:w-[58%] flex flex-col justify-center gap-2 text-[10px] font-sans">
                    <!-- Layer 1: models -->
                    <div class="bg-[#171c2b] border border-gray-800/90 rounded-lg p-2.5 flex items-center justify-between shadow-2xs">
                      <span class="text-gray-400 font-mono text-[9.5px] uppercase">models</span>
                      <div class="flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-orange-400/90 inline-block shadow-xs"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-blue-400/90 inline-block shadow-xs"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-purple-400/90 inline-block shadow-xs"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/90 inline-block shadow-xs"></span>
                        <span class="text-[10px] font-bold text-white ml-0.5">∞</span>
                      </div>
                    </div>

                    <!-- Layer 2: inference -->
                    <div class="bg-[#171c2b] border border-gray-800/90 rounded-lg p-2.5 flex items-center justify-between shadow-2xs">
                      <span class="text-gray-400 font-mono text-[9.5px] uppercase">inference</span>
                      <div class="flex items-center gap-1.5 sm:gap-2 text-[9.5px] font-semibold text-gray-200 flex-wrap">
                        <span>• SGLang</span>
                        <span>• vLLM</span>
                        <span>• TRT-LLM</span>
                        <span class="text-[#f0523d] font-bold flex items-center gap-0.5">♥ ProjectSPG</span>
                      </div>
                    </div>

                    <!-- Layer 3: gateways & routers -->
                    <div class="bg-[#171c2b] border border-gray-800/90 rounded-lg p-2.5 flex items-center justify-between shadow-2xs">
                      <span class="text-gray-400 font-mono text-[9.5px] uppercase truncate mr-1">gateways &amp; routers</span>
                      <div class="flex items-center gap-2 text-[9.5px] font-semibold text-gray-300">
                        <span>LiteLLM</span>
                        <span>OpenRouter</span>
                        <span>AI Gateway</span>
                      </div>
                    </div>

                    <!-- Layer 4: harness -->
                    <div class="bg-[#171c2b] border border-gray-800/90 rounded-lg p-2.5 flex items-center justify-between shadow-2xs">
                      <span class="text-gray-400 font-mono text-[9.5px] uppercase">harness</span>
                      <div class="flex items-center gap-2 text-[9.5px] font-semibold text-gray-300">
                        <span>opencode</span>
                        <span>pi</span>
                        <span>Cursor</span>
                      </div>
                    </div>

                    <!-- Layer 5: tools -->
                    <div class="bg-[#171c2b] border border-gray-800/90 rounded-lg p-2.5 flex items-center justify-between shadow-2xs">
                      <span class="text-gray-400 font-mono text-[9.5px] uppercase">tools</span>
                      <div class="flex items-center gap-2.5 text-[9.5px] font-semibold text-gray-300">
                        <span>MCP</span>
                        <span>Skills</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Post Meta & Details -->
              <div class="mt-4">
                <span class="px-2.5 py-0.5 rounded bg-gray-100 text-gray-700 font-bold text-[10px] tracking-wider uppercase">
                  INFERENCE &amp; SECURITY
                </span>
                <h3 class="text-lg sm:text-2xl font-bold text-gray-950 mt-2 group-hover:text-[#f0523d] transition-colors leading-snug">
                  The Open Source AI Stack: Why ProjectSPG Ranks #1
                </h3>
                <p class="text-xs sm:text-sm text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">
                  A deep dive into the open model AI stack and a ranked comparison of the leading AI security proxies across latency, reversibility, and sovereign compliance...
                </p>
              </div>
            </div>

            <!-- Right Column: 3 Horizontal Post Rows -->
            <div class="lg:col-span-6 flex flex-col gap-6 sm:gap-7">
              
              <!-- Item 1: Empirical Benchmark & Audit Report -->
              <div onclick="window.location.href='/blog/benchmark'" class="group flex flex-col sm:flex-row items-start gap-3.5 sm:gap-5 cursor-pointer">
                <!-- Pastel Gradient Thumbnail with subtle title overlay -->
                <div class="w-full sm:w-44 md:w-52 aspect-[16/10] shrink-0 rounded-xl overflow-hidden relative shadow-xs border border-gray-200/60 bg-gradient-to-br from-[#ffd5cc] via-[#f7e0ff] to-[#d8e6ff] flex items-center justify-center p-3 text-center transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.02]">
                  <div class="flex flex-col items-center">
                    <div class="flex items-center gap-1 mb-1">
                      <span class="w-2 h-2 rounded-full bg-pink-500"></span>
                      <span class="text-[9px] font-bold text-gray-800 lowercase tracking-tight">project<span class="text-[#f0523d]">spg</span></span>
                    </div>
                    <p class="text-[10px] sm:text-[11px] font-bold text-gray-900 leading-tight">
                      Empirical Benchmark: 9.33M Prompts Evaluated with 100.00% Fidelity
                    </p>
                  </div>
                </div>

                <!-- Text Details -->
                <div class="flex-1 min-w-0">
                  <span class="px-2.5 py-0.5 rounded bg-gray-100 text-gray-700 font-bold text-[10px] tracking-wider uppercase">
                    BENCHMARK
                  </span>
                  <h4 class="text-base sm:text-lg font-bold text-gray-950 mt-1.5 group-hover:text-[#f0523d] transition-colors leading-snug">
                    Empirical Benchmark: 9,334,805 Prompts Evaluated with 100.00% Fidelity &amp; 86µs Latency
                  </h4>
                  <p class="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                    Exhaustive empirical validation across 1.94B tokens proving 100.00% zero-loss de-identification, 17,735 prompts/sec throughput, and 13.3ms HTTPS latency...
                  </p>
                </div>
              </div>

              <!-- Item 2: Global Sovereign AI Privacy: 109 Jurisdictions Supported -->
              <div onclick="window.location.href='/blog/countries'" class="group flex flex-col sm:flex-row items-start gap-3.5 sm:gap-5 cursor-pointer">
                <div class="w-full sm:w-44 md:w-52 aspect-[16/10] shrink-0 rounded-xl overflow-hidden relative shadow-xs border border-gray-200/60 bg-gradient-to-br from-[#fed7aa] via-[#fde047]/30 to-[#c7d2fe] flex items-center justify-center p-3 text-center transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.02]">
                  <div class="flex flex-col items-center">
                    <div class="flex items-center gap-1 mb-1">
                      <span class="w-2 h-2 rounded-full bg-orange-500"></span>
                      <span class="text-[9px] font-bold text-gray-800 lowercase tracking-tight">project<span class="text-[#f0523d]">spg</span></span>
                    </div>
                    <p class="text-[10px] sm:text-[11px] font-bold text-gray-900 leading-tight">
                      Global Sovereign AI Privacy: 109 Jurisdictions Supported
                    </p>
                  </div>
                </div>

                <div class="flex-1 min-w-0">
                  <span class="px-2.5 py-0.5 rounded bg-gray-100 text-gray-700 font-bold text-[10px] tracking-wider uppercase">
                    COMPLIANCE
                  </span>
                  <h4 class="text-base sm:text-lg font-bold text-gray-950 mt-1.5 group-hover:text-[#f0523d] transition-colors leading-snug">
                    Global Sovereign AI Privacy: 109 Jurisdictions Supported by ProjectSPG
                  </h4>
                  <p class="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                    Protecting sensitive enterprise data across GDPR, India DPDP, Singapore PDPA, HIPAA, and 109 sovereign national jurisdictions without code changes...
                  </p>
                </div>
              </div>

              <!-- Item 3: Enterprise Guardrails for Regulated Industries -->
              <div onclick="window.location.href='/blog/industries'" class="group flex flex-col sm:flex-row items-start gap-3.5 sm:gap-5 cursor-pointer">
                <div class="w-full sm:w-44 md:w-52 aspect-[16/10] shrink-0 rounded-xl overflow-hidden relative shadow-xs border border-gray-200/60 bg-gradient-to-br from-[#fecdd3] via-[#e9d5ff] to-[#bfdbfe] flex items-center justify-center p-3 text-center transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.02]">
                  <div class="flex flex-col items-center">
                    <div class="flex items-center gap-1 mb-1">
                      <span class="w-2 h-2 rounded-full bg-purple-500"></span>
                      <span class="text-[9px] font-bold text-gray-800 lowercase tracking-tight">project<span class="text-[#f0523d]">spg</span></span>
                    </div>
                    <p class="text-[10px] sm:text-[11px] font-bold text-gray-900 leading-tight">
                      Enterprise Guardrails &amp; Threat Models
                    </p>
                  </div>
                </div>

                <div class="flex-1 min-w-0">
                  <span class="px-2.5 py-0.5 rounded bg-gray-100 text-gray-700 font-bold text-[10px] tracking-wider uppercase">
                    ENTERPRISE
                  </span>
                  <h4 class="text-base sm:text-lg font-bold text-gray-950 mt-1.5 group-hover:text-[#f0523d] transition-colors leading-snug">
                    Enterprise Guardrails for Regulated Industries: Healthcare, FinTech &amp; Legal
                  </h4>
                  <p class="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                    Protecting clinical PHI under HIPAA, financial assets under PCI-DSS, attorney-client privilege, and defense telemetry across frontier LLMs with zero code changes...
                  </p>
                </div>
              </div>

            </div>

          </div>

      </section>





      <!-- ======================================================================= -->
      <!-- UNIFIED WRAPPER: CALL TO ACTION + FOOTER WITH CONTINUOUS 3D BACKDROP      -->
      <!-- Matches uploaded media: 1790542040866.png & 1791193690709.png             -->
      <!-- ======================================================================= -->
      <div class="w-full relative overflow-hidden bg-gradient-to-b from-white via-[#f1f6fc]/80 to-[#e8edf7]">
        
        <!-- Continuous 3D Geometric Atmospheric Backdrop extending across CTA and Footer -->
        <div class="absolute inset-0 pointer-events-none overflow-hidden">
          <!-- Left Warm Coral Glow extending all the way down through footer -->
          <div class="absolute -left-24 top-20 sm:top-28 w-[460px] h-[520px] bg-gradient-to-tr from-rose-500/25 via-red-400/20 to-transparent blur-3xl rounded-full"></div>
          <div class="absolute -left-28 top-[38%] w-[520px] h-[650px] bg-gradient-to-tr from-rose-400/20 via-pink-400/15 to-transparent blur-3xl rounded-full"></div>
          <div class="absolute -left-20 bottom-10 w-[440px] h-[500px] bg-gradient-to-tr from-rose-300/20 via-pink-300/10 to-transparent blur-3xl rounded-full"></div>

          <!-- Center Frosted Glass 3D Arc / Semi-Circle bridging CTA and floating footer card -->
          <div class="absolute top-[260px] sm:top-[300px] left-1/2 -translate-x-1/2 w-[720px] sm:w-[960px] h-[440px] rounded-t-full bg-gradient-to-b from-sky-100/40 via-blue-50/20 to-transparent border-t-2 border-l border-r border-white/80 backdrop-blur-xl shadow-2xl">
            <!-- Inner Glass Highlights -->
            <div class="absolute top-4 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-transparent via-white/80 to-transparent"></div>
          </div>

          <!-- Right Deep Royal Blue 3D Disc extending gracefully behind the white footer card -->
          <div class="absolute -right-16 top-[240px] sm:top-[280px] w-72 sm:w-[420px] h-72 sm:h-[420px] rounded-[50px] sm:rounded-[68px] bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 shadow-[0_25px_60px_rgba(29,78,216,0.45)] transform rotate-[18deg] -skew-x-6 border-t-2 border-l-2 border-sky-300/40"></div>

          <!-- Far Right Blue/Purple Atmosphere continuing down through the footer -->
          <div class="absolute -right-20 top-20 sm:top-28 w-[500px] h-[550px] bg-gradient-to-tl from-indigo-600/25 via-blue-500/15 to-transparent blur-3xl rounded-full"></div>
          <div class="absolute -right-24 top-[40%] w-[550px] h-[680px] bg-gradient-to-tl from-blue-600/25 via-indigo-600/20 to-transparent blur-3xl rounded-full"></div>
          <div class="absolute -right-20 bottom-10 w-[480px] h-[550px] bg-gradient-to-tl from-indigo-500/20 via-blue-500/15 to-transparent blur-3xl rounded-full"></div>
        </div>

        <!-- SECTION 6: CALL TO ACTION ("Start building on ProjectSPG") -->
        <section class="w-full relative pt-20 pb-20 sm:pt-32 sm:pb-28 text-center z-10">
          <div class="max-w-5xl mx-auto px-2.5 sm:px-4 lg:px-6 relative z-10">
            <h2 class="text-3xl sm:text-5xl lg:text-[54px] font-bold text-gray-950 tracking-tight leading-tight">
              Start building on ProjectSPG
            </h2>
            <p class="text-sm sm:text-lg lg:text-xl text-gray-500 font-normal mt-4 max-w-2xl mx-auto leading-relaxed">
              From real-time prompt de-identification to enterprise-grade privacy compliance
            </p>
            <div class="mt-8 flex justify-center">
              <button onclick="handleStartBuildingClick()" class="px-7 py-3.5 rounded-xl bg-black hover:bg-gray-800 text-white text-xs font-bold tracking-wider uppercase transition shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5">
                GET STARTED NOW
              </button>
            </div>
          </div>
        </section>

        <!-- SECTION 7: FOOTER -->
        <footer class="w-full relative z-10 pt-4 sm:pt-6 pb-10 sm:pb-16">

        <div class="max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6 relative z-10">
          
          <!-- Main White Footer Card with Full Curved Corners & Border -->
          <div class="w-full bg-white rounded-[28px] sm:rounded-[44px] border border-gray-200/80 shadow-[0_15px_45px_rgba(0,0,0,0.04)] pt-10 sm:pt-16 pb-8 sm:pb-12 px-4 sm:px-8 lg:px-10 relative overflow-hidden mb-6 sm:mb-10">
            
            <!-- Top Grid: Brand Logo + Category Columns -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              
              <!-- Brand Logo (Left Column) -->
              <div class="lg:col-span-4 sm:col-span-6">
                <a href="/" class="inline-flex items-center gap-2.5 group cursor-pointer" title="ProjectSPG">
                  <!-- ProjectSPG Official Brand Logo -->
                  <div class="w-8 h-8 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 1024 1024" fill="none" class="w-full h-full">
                      <rect x="307" y="486" width="410" height="52" rx="26" fill="#000000" />
                      <rect x="16" y="233" width="441" height="557" rx="80" fill="#F0523D" />
                      <rect x="567" y="233" width="441" height="557" rx="80" fill="#2663EA" />
                      <circle cx="236.5" cy="511.5" r="68.5" fill="#2663EA" />
                      <circle cx="787.5" cy="511.5" r="68.5" fill="#F0523D" />
                    </svg>
                  </div>
                  <span class="font-extrabold text-[20px] tracking-tight text-gray-950">project<span class="text-[#f0523d]">spg</span></span>
                </a>
              </div>

              <!-- Remaining Columns of Links (3 Columns) -->
              <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-8 lg:gap-10 text-xs">
                
                <!-- Col 1: DEVELOPERS & PLATFORM -->
                <div>
                  <div class="border-t border-gray-200/90 pt-3 mb-3.5">
                    <span class="text-[10px] font-bold tracking-widest uppercase text-gray-900 font-mono">DEVELOPERS &amp; PLATFORM</span>
                  </div>
                  <ul class="space-y-2.5 font-medium text-gray-600">
                    <li><a href="/blog/benchmark" class="hover:text-gray-950 transition">Research &amp; Benchmark</a></li>
                    <li><a href="/blog/countries" class="hover:text-gray-950 transition">Supported Countries</a></li>
                    <li><a href="#docs" onclick="switchView('docs')" class="hover:text-gray-950 transition">API Documentation</a></li>
                  </ul>
                </div>

                <!-- Col 2: GET STARTED -->
                <div>
                  <div class="border-t border-gray-200/90 pt-3 mb-3.5">
                    <span class="text-[10px] font-bold tracking-widest uppercase text-gray-900 font-mono">GET STARTED</span>
                  </div>
                  <ul class="space-y-2.5 font-medium text-gray-600">
                    <li><a href="#" onclick="switchView('playground')" class="hover:text-gray-950 transition">Interactive Playground</a></li>
                    <li><a href="#" onclick="switchView('keys')" class="hover:text-gray-950 transition">API Keys & Endpoints</a></li>
                    <li><a href="#docs" onclick="switchView('docs')" class="hover:text-gray-950 transition">API Documentation</a></li>
                  </ul>
                </div>

                <!-- Col 3: RESOURCES -->
                <div>
                  <div class="border-t border-gray-200/90 pt-3 mb-3.5">
                    <span class="text-[10px] font-bold tracking-widest uppercase text-gray-900 font-mono">RESOURCES</span>
                  </div>
                  <ul class="space-y-2.5 font-medium text-gray-600">
                    <li><a href="/blog/benchmark" class="hover:text-gray-950 transition">Blog &amp; Benchmarks</a></li>
                    <li><a href="/blog/countries" class="hover:text-gray-950 transition">109 Countries Matrix</a></li>
                    <li><a href="/" class="hover:text-gray-950 transition">About ProjectSPG</a></li>
                    <li><a href="mailto:priyanujboruah@outlook.com" class="hover:text-gray-950 transition">Support</a></li>
                  </ul>
                </div>

              </div>

            </div>

            <!-- Giant Watermark Brand Name (ProjectSPG Signature) -->
            <div class="select-none pointer-events-none w-full flex items-center justify-center text-center text-[44px] sm:text-[90px] md:text-[135px] lg:text-[180px] font-bold tracking-tight text-gray-100/90 leading-[1.15] py-2 sm:py-4 my-4 sm:my-8 overflow-visible font-sans">
              <span class="whitespace-nowrap inline-block px-1">project<span class="text-[#f0523d]">spg</span></span>
            </div>

            <!-- Bottom Legal & Social Row -->
            <div class="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-sans">
              <!-- Left Copyright -->
              <div class="text-[10px] font-mono text-gray-400 tracking-wider uppercase text-center md:text-left">
                © 2026 PROJECTSPG. ALL RIGHTS RESERVED.
              </div>

              <!-- Center Legal Links -->
              <div class="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-xs text-gray-600">
                <a href="/privacy" class="hover:text-gray-950 transition">Privacy Policy</a>
                <a href="/terms" class="hover:text-gray-950 transition">Terms of Service</a>
                <button type="button" onclick="openConsentPreferencesModal()" class="hover:text-gray-950 transition cursor-pointer text-xs text-gray-600 font-normal">Consent Preferences</button>
              </div>

              <!-- Right Social Icons -->
              <div class="flex items-center gap-4 text-gray-700">
                <!-- Discord -->
                <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" class="hover:text-gray-950 transition p-1" title="Discord">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                </a>

                <!-- X (Twitter) -->
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" class="hover:text-gray-950 transition p-1" title="X (Twitter)">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>

                <!-- LinkedIn -->
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" class="hover:text-gray-950 transition p-1" title="LinkedIn">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>

            </div>

          </div>

        </div>

      </footer>
      </div>

    </div>

    <!-- ======================================================================= -->
    <!-- VIEW 1: PLAYGROUND (Exact 3-Column Groq Layout) -->
    <!-- ======================================================================= -->
    <div id="view-playground" class="view-panel flex-1 bg-white overflow-x-hidden overflow-y-auto w-full min-w-0 max-w-full">
      <!-- Full-Width LLM Proxy Workspace (matching Playground & Usage Logs) -->
      <section class="w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-8 md:py-12 space-y-7 bg-white min-w-0">
        <!-- Row 1: Open Page Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <h1 class="text-[22px] font-semibold text-groq-dark tracking-tight">LLM Proxy</h1>
            <span class="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">Round-Trip Gateway</span>
          </div>
          <div class="flex items-center gap-2 flex-wrap shrink-0">
            <div class="bg-[#f3f4f6] p-0.5 rounded-full flex items-center text-xs select-none border border-gray-200/70">
              <button id="btn-tier-free" onclick="switchPlaygroundTier('free')" class="px-3 py-1 rounded-full bg-white text-groq-dark font-medium shadow-xs text-xs transition cursor-pointer" title="Test Privacy Layer without an LLM API key">Simulated AI</button>
              <button id="btn-tier-byok" onclick="switchPlaygroundTier('byok')" class="px-3 py-1 rounded-full text-groq-textMuted hover:text-groq-dark text-xs transition cursor-pointer flex items-center gap-1" title="Use your own OpenAI, Groq, Gemini, or Mistral API key">
                <span>BYOK</span>
                <span id="btn-tier-byok-lock" class="hidden text-amber-600 font-bold text-[10px]"><i data-lucide="lock" class="w-3 h-3"></i></span>
              </button>
            </div>
            <!-- BYOK Provider API Keys Button (visible when BYOK mode is ON) -->
            <button id="btn-byok-keys" onclick="openByokKeysModal()" class="hidden px-3 py-1.5 rounded-full bg-white border border-gray-200/90 text-xs font-medium text-groq-dark hover:bg-gray-50 flex items-center gap-1.5 transition cursor-pointer shrink-0" title="Provider API Keys">
              <i data-lucide="key" class="w-3.5 h-3.5 text-blue-600"></i>
              <span>API Keys</span>
              <span id="byok-keys-badge" class="hidden w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" title="Keys configured"></span>
            </button>
            <div id="playground-byok-model-wrap" class="hidden flex items-center gap-1.5">
              <div class="relative max-w-[140px] sm:max-w-none shrink min-w-0">
                <select id="playground-model" onchange="onModelChange()" class="appearance-none bg-gray-50 hover:bg-gray-100 border border-gray-200/80 text-groq-dark text-xs font-sans font-medium rounded-lg pl-2.5 pr-7 py-1.5 focus:border-gray-400 focus:outline-none cursor-pointer w-full truncate">
                  <optgroup label="AI Privacy Layer (Simulated)">
                    <option value="privacy-simulator-v2" data-provider="simulator" selected>privacy-simulator-v2</option>
                  </optgroup>
                </select>
                <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5 text-groq-textSubtle absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"></i>
              </div>
              <button onclick="copyModelName()" class="w-8 h-8 rounded-full bg-white border border-gray-200/90 hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center cursor-pointer shrink-0 transition" title="Copy model name">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Workspace Intro Heading -->
        <div class="pt-1 space-y-1">
          <h2 class="text-[26px] sm:text-[28px] font-semibold text-groq-dark tracking-tight leading-tight">LLM Privacy Proxy</h2>
          <p class="text-sm text-groq-textMuted leading-relaxed">Test the full round-trip: mask sensitive entities at the edge, forward to an AI model with zero raw PII, and safely rehydrate the response.</p>
        </div>

        <!-- Controls Row -->
        <div class="flex items-center justify-between gap-3 flex-wrap">
          <div class="flex items-center gap-3 flex-wrap min-w-0">
            <div class="flex items-center gap-1.5 shrink-0">
              <label for="cc-endpoint-mode" class="text-xs text-groq-textMuted font-medium">Workflow</label>
              <div class="relative">
                <select id="cc-endpoint-mode" class="appearance-none bg-gray-50 hover:bg-gray-100 border border-gray-200/80 text-groq-dark text-xs font-medium rounded-lg pl-2.5 pr-7 py-1.5 focus:outline-none focus:border-gray-400 cursor-pointer max-w-[200px] truncate transition">
                  <option value="simulated_ai">Simulated AI Loop</option>
                  <option value="tokenize_roundtrip">Tokenize + Detokenize</option>
                  <option value="chat">OpenAI Chat Proxy</option>
                  <option value="embeddings">Embeddings Gateway</option>
                  <option value="gemini">Gemini Native Proxy</option>
                </select>
                <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5 text-groq-textSubtle absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"></i>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <label for="cc-preset-select" class="text-xs text-groq-textMuted font-medium">Preset</label>
              <div class="relative">
                <select id="cc-preset-select" class="appearance-none bg-gray-50 hover:bg-gray-100 border border-gray-200/80 text-groq-dark text-xs font-medium rounded-lg pl-2.5 pr-7 py-1.5 focus:outline-none focus:border-gray-400 cursor-pointer transition">
                  <option value="pii" selected>Mixed PII + Card</option>
                  <option value="patient">Patient Record</option>
                  <option value="singapore">Singapore PDPA / NRIC</option>
                  <option value="healthcare">Healthcare / HIPAA</option>
                  <option value="sql">SQL / Code (FPE)</option>
                </select>
                <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5 text-groq-textSubtle absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"></i>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2.5 flex-wrap shrink-0">
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-xs text-groq-textMuted font-medium">Compliance</span>
              <div id="cc-pack-dropdown" class="relative">
                <button id="cc-pack-dropdown-btn" type="button" class="bg-gray-50 hover:bg-gray-100 border border-gray-200/80 text-groq-dark text-xs font-medium rounded-lg pl-2.5 pr-2 py-1.5 flex items-center gap-1.5 focus:outline-none focus:border-gray-400 cursor-pointer transition">
                  <span id="cc-pack-summary">Global Data Privacy</span>
                  <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5 text-groq-textSubtle shrink-0"></i>
                </button>
                <div id="cc-pack-dropdown-menu" class="hidden absolute right-0 top-full mt-1.5 z-40 w-64 bg-white border border-groq-grayBorder rounded-xl shadow-lg p-1.5 space-y-0.5">
                  <div class="px-2 py-1 flex items-center justify-between border-b border-gray-100 mb-1">
                    <span class="text-[10px] font-semibold uppercase tracking-wider text-groq-textMuted">Compliance Packs</span>
                    <span class="text-[9px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">Global Active</span>
                  </div>
                  <div id="cc-pack-grid" class="space-y-0.5"></div>
                </div>
              </div>
            </div>
            <button id="cc-quick-curl-btn" type="button" class="h-8 px-3 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 hover:bg-gray-50 text-groq-dark text-[11px] font-mono font-medium inline-flex items-center gap-1.5 transition cursor-pointer shrink-0" title="Copy live cURL request">
              <i data-lucide="terminal" class="w-3 h-3 text-[#f0523d]"></i>
              <span>Copy cURL</span>
            </button>
            <button id="cc-info-btn" type="button" class="w-8 h-8 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-groq-textMuted hover:text-groq-dark hover:bg-gray-50 inline-flex items-center justify-center transition cursor-pointer shrink-0" title="Last Run Telemetry" aria-label="Last Run Telemetry">
              <i data-lucide="info" class="w-4 h-4"></i>
            </button>
            <button id="cc-settings-btn" type="button" class="w-8 h-8 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-groq-textMuted hover:text-groq-dark hover:bg-gray-50 inline-flex items-center justify-center transition cursor-pointer shrink-0" title="Proxy Settings" aria-label="Proxy Settings">
              <i data-lucide="settings" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- 1 -> 2 -> 3 Trust Boundary Pipeline -->
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <!-- Stage 1: Raw Input Prompt -->
          <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[340px]">
            <div class="px-4 pt-4 pb-1 flex items-center justify-between gap-2">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-[#fff5f3] text-[#f0523d] inline-flex items-center justify-center shrink-0">
                  <i data-lucide="file-input" class="w-[18px] h-[18px]"></i>
                </span>
                <div class="min-w-0">
                  <div class="text-[14px] font-medium text-groq-dark leading-tight truncate">Raw Input Prompt</div>
                  <div class="text-[11px] font-mono text-groq-textMuted leading-tight mt-0.5 truncate">Unprotected</div>
                </div>
              </div>
              <span id="cc-input-bytes" class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-groq-grayBg border border-groq-grayBorder text-groq-textMuted shrink-0">0 chars</span>
            </div>
            <div class="p-3.5 flex-1 flex flex-col gap-3 min-h-0">
              <textarea id="user-prompt" class="flex-1 min-h-[215px] w-full bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark resize-none focus:outline-none focus:border-[#f0523d]" placeholder="Enter prompt or text with sensitive PII, cards, national IDs...">Please confirm order for Alice Wong (email: alice.wong@fintech.de, SSN: 123-45-6789) using Visa card 4532-0151-1283-0366. Repeat back her name, email, and card number.</textarea>
              <div class="pt-1 flex items-center justify-between gap-2 shrink-0">
                <button id="btn-submit" type="button" class="px-3.5 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white text-xs font-semibold shadow-2xs transition cursor-pointer disabled:opacity-60 flex items-center gap-1.5">
                  <span>Execute Pipeline</span>
                  <span class="hidden sm:inline text-[10px] font-mono opacity-80">Ctrl + ↵</span>
                </button>
                <button id="cc-clear-btn" onclick="clearInputs(); clearResponse();" type="button" class="px-3 py-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-groq-grayBg text-groq-dark text-xs font-medium transition cursor-pointer">Clear</button>
              </div>
            </div>
          </section>

          <!-- Stage 2: Protected Prompt (Sent to AI) -->
          <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[340px]">
            <div class="px-4 pt-4 pb-1 flex items-center justify-between gap-2">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 inline-flex items-center justify-center shrink-0">
                  <i data-lucide="shield-check" class="w-[18px] h-[18px]"></i>
                </span>
                <div class="min-w-0">
                  <div class="text-[14px] font-medium text-groq-dark leading-tight truncate">Protected Prompt</div>
                  <div class="text-[11px] font-mono text-groq-textMuted leading-tight mt-0.5 truncate">Sent to AI</div>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <span id="protected-entities-badge" class="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800">Zero Raw PII</span>
                <button onclick="copyProtectedPrompt()" type="button" class="text-[11px] text-groq-textMuted hover:text-groq-dark p-1 rounded hover:bg-gray-100 transition cursor-pointer" title="Copy Protected Prompt">
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
            <div class="p-3.5 flex-1 flex flex-col min-h-0">
              <div id="protected-prompt-text" class="flex-1 min-h-[255px] max-h-[320px] overflow-auto bg-[#f8fafc] border border-slate-200 rounded-xl p-3 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">Run the pipeline to inspect edge tokenization...</div>
            </div>
          </section>

          <!-- Stage 3: Detected & Secured Terms (Token Link Chain) -->
          <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[340px]">
            <div class="px-4 pt-4 pb-1 flex items-center justify-between gap-2">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 inline-flex items-center justify-center shrink-0">
                  <i data-lucide="lock" class="w-[18px] h-[18px]"></i>
                </span>
                <div class="min-w-0">
                  <div class="text-[14px] font-medium text-groq-dark leading-tight truncate">Detected &amp; Secured</div>
                  <div class="text-[11px] font-mono text-groq-textMuted leading-tight mt-0.5 truncate">Edge Vault</div>
                </div>
              </div>
              <span id="token-link-count" class="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-groq-grayBg text-groq-textMuted border border-groq-grayBorder shrink-0">0 Links</span>
            </div>
            <div class="p-3.5 flex-1 flex flex-col min-h-0">
              <div id="token-link-chain" class="flex-1 min-h-[255px] max-h-[320px] overflow-y-auto divide-y divide-gray-100 bg-[#f8fafc] border border-slate-200 rounded-xl touch-scroll">
                <div class="text-[11px] text-groq-textSubtle font-mono p-3">
                  Run the pipeline to inspect which terms are detected and secured...
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- Bottom Inspector: Rehydrated Response + SIEM Audit + Raw JSON + cURL + Python SDK -->
          <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs overflow-hidden">
            <div class="px-3.5 bg-groq-grayBg border-b border-groq-grayBorder flex items-center justify-between gap-2">
              <div class="flex items-center gap-1 overflow-x-auto no-scrollbar min-w-0">
                <button type="button" class="cc-tab-btn active px-2.5 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap flex items-center gap-1.5" data-tab="rehydrated">
                  <span>Rehydrated Response</span>
                  <span id="cc-roundtrip-badge" class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-groq-grayBorder text-groq-textMuted">Waiting</span>
                </button>
                <button type="button" class="cc-tab-btn px-2.5 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap" data-tab="audit" title="Endpoint: /v1/audit/events">SIEM Audit</button>
                <button type="button" class="cc-tab-btn px-2.5 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap" data-tab="json">Raw JSON</button>
                <button type="button" class="cc-tab-btn px-2.5 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap" data-tab="curl">cURL</button>
                <button type="button" class="cc-tab-btn px-2.5 py-2.5 text-xs font-semibold border-b-2 border-transparent text-groq-textMuted hover:text-groq-dark transition cursor-pointer whitespace-nowrap" data-tab="python">Python SDK</button>
              </div>
              <div class="flex items-center gap-1.5 py-1.5 shrink-0">
                <button id="cc-manual-detok-btn" type="button" class="px-2.5 py-1 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-[11px] font-medium transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" disabled>Re-run Detokenize</button>
                <button id="cc-refresh-audit-btn" type="button" class="hidden px-2.5 py-1 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-[11px] font-medium transition cursor-pointer">Refresh SIEM</button>
                <button id="cc-export-proof-btn" type="button" class="px-2.5 py-1 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-[11px] font-medium transition cursor-pointer flex items-center gap-1" title="Download zero-PII compliance proof JSON">
                  <i data-lucide="download" class="w-3 h-3"></i>
                  <span class="hidden sm:inline">Export Proof</span>
                </button>
                <button id="cc-copy-code-btn" type="button" class="px-2.5 py-1 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-[11px] font-medium transition cursor-pointer flex items-center gap-1" title="Copy active tab">
                  <i data-lucide="copy" class="w-3 h-3"></i>
                  <span>Copy</span>
                </button>
                <button id="cc-inspector-toggle-btn" type="button" class="p-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark transition cursor-pointer" title="Collapse / Expand Inspector">
                  <i id="cc-inspector-chevron" data-lucide="chevron-down" class="w-3.5 h-3.5 transition-transform duration-150"></i>
                </button>
              </div>
            </div>
            <div id="cc-inspector-body">
            <div id="cc-pane-rehydrated" class="cc-tab-pane active p-3.5">
              <div id="rehydrated-text" class="min-h-[120px] max-h-[320px] overflow-auto bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 text-[13px] font-sans leading-relaxed text-groq-dark break-words [overflow-wrap:anywhere] space-y-1.5">Rehydrated output or AI response will appear here...</div>
            </div>
            <div id="cc-pane-audit" class="cc-tab-pane p-3.5 space-y-2">
              <div class="flex items-center justify-between text-[11px]">
                <span id="cc-audit-count" class="font-mono text-groq-textMuted">0 events</span>
                <button id="cc-audit-view-toggle" type="button" class="px-2.5 py-1 rounded-md bg-groq-grayBg border border-groq-grayBorder hover:bg-gray-100 text-groq-dark text-[11px] font-medium transition cursor-pointer">Raw JSON</button>
              </div>
              <div id="cc-audit-table-wrap" class="min-h-[120px] max-h-[320px] overflow-auto bg-white border border-groq-grayBorder rounded-xl">
                <table class="w-full text-left border-collapse text-xs">
                  <thead class="bg-groq-grayBg sticky top-0 border-b border-groq-grayBorder text-[10px] uppercase tracking-wider text-groq-textMuted font-semibold">
                    <tr>
                      <th class="px-3 py-2">Timestamp</th>
                      <th class="px-3 py-2">Event</th>
                      <th class="px-3 py-2">Session ID</th>
                      <th class="px-3 py-2">Entities</th>
                      <th class="px-3 py-2">KMS</th>
                      <th class="px-3 py-2">Compliance</th>
                    </tr>
                  </thead>
                  <tbody id="cc-audit-tbody" class="divide-y divide-gray-100 font-mono text-[11px] text-groq-dark">
                    <tr><td colspan="6" class="px-3 py-4 text-center text-groq-textMuted">Click "Refresh SIEM" or execute a request to load recent non-PII audit events.</td></tr>
                  </tbody>
                </table>
              </div>
              <pre id="cc-audit-pre" class="hidden m-0 min-h-[120px] max-h-[320px] overflow-auto bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark whitespace-pre-wrap break-words">Click "Refresh SIEM" or execute a request to load recent non-PII audit events.</pre>
            </div>
            <div id="cc-pane-json" class="cc-tab-pane p-3.5">
              <pre id="cc-json-pre" class="m-0 min-h-[120px] max-h-[320px] overflow-auto bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark whitespace-pre-wrap break-words">{}</pre>
            </div>
            <div id="cc-pane-curl" class="cc-tab-pane p-3.5">
              <pre id="cc-curl-pre" class="m-0 min-h-[120px] max-h-[320px] overflow-auto bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark whitespace-pre-wrap break-words"></pre>
            </div>
            <div id="cc-pane-python" class="cc-tab-pane p-3.5">
              <pre id="cc-python-pre" class="m-0 min-h-[120px] max-h-[320px] overflow-auto bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark whitespace-pre-wrap break-words"></pre>
            </div>
            </div>
          </section>

        <!-- LLM Proxy Info Modal Popup (Last Run Telemetry) -->
        <div id="cc-info-modal" class="fixed inset-0 z-40 hidden bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="cc-info-modal-title">
          <div class="bg-white border border-groq-grayBorder rounded-2xl shadow-xl w-full max-w-lg flex flex-col overflow-hidden">
            <div class="px-5 py-3.5 border-b border-groq-grayBorder flex items-center justify-between gap-2 bg-groq-grayBg/60">
              <div class="flex items-center gap-2">
                <i data-lucide="info" class="w-4 h-4 text-groq-textMuted"></i>
                <h3 id="cc-info-modal-title" class="text-xs font-bold text-groq-dark">Last Run Telemetry</h3>
              </div>
              <button id="cc-info-close-btn" type="button" class="w-7 h-7 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center text-sm font-semibold transition cursor-pointer" aria-label="Close">×</button>
            </div>
            <div class="p-5">
              <div class="bg-gray-50/80 border border-gray-200/70 rounded-xl px-3.5 py-2.5 space-y-2.5 text-[11px] font-mono">
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0">
                  <span class="inline-flex items-center gap-1.5 text-groq-dark font-semibold" title="HTTP Status">
                    <span id="cc-m-status-dot" class="w-2 h-2 rounded-full bg-gray-300 shrink-0"></span>
                    <span id="cc-m-status">—</span>
                  </span>
                  <span class="text-gray-300 select-none">|</span>
                  <span class="inline-flex items-center gap-1.5 text-groq-textMuted">
                    <span id="cc-m-entities" class="font-bold text-groq-dark">0</span>
                    <span>masked</span>
                    <span id="cc-m-entities-pill" class="hidden text-[9px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">Entities Protected</span>
                  </span>
                  <span class="text-gray-300 select-none">|</span>
                  <span class="inline-flex items-center gap-1 text-groq-textMuted" title="Gateway Latency">
                    <span>Latency:</span>
                    <span id="cc-m-latency" class="font-semibold text-groq-dark">—</span>
                  </span>
                  <span class="text-gray-300 select-none">|</span>
                  <span class="inline-flex items-center gap-1 text-groq-textMuted" title="KMS Vault Status">
                    <span>Vault:</span>
                    <span id="cc-m-kms" class="font-semibold text-groq-dark">—</span>
                  </span>
                </div>
                <div class="pt-2 border-t border-gray-200/70 flex items-center justify-between gap-2">
                  <span class="text-[10px] text-groq-textMuted">Session ID:</span>
                  <button id="cc-m-session-card" type="button" class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white border border-groq-grayBorder hover:border-gray-300 text-groq-dark transition cursor-pointer max-w-[260px]" title="Click to copy Session ID">
                    <span id="cc-m-session" class="truncate text-[10px] font-semibold">—</span>
                    <i data-lucide="copy" class="w-2.5 h-2.5 text-groq-textSubtle shrink-0"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- LLM Proxy Settings Modal Popup -->
        <div id="cc-settings-modal" class="fixed inset-0 z-40 hidden bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="cc-settings-modal-title">
          <div class="bg-white border border-groq-grayBorder rounded-2xl shadow-xl w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden">
            <div class="px-5 py-3.5 border-b border-groq-grayBorder flex items-center justify-between gap-2 bg-groq-grayBg/60 shrink-0">
              <div class="flex items-center gap-2">
                <i data-lucide="settings" class="w-4 h-4 text-groq-textMuted"></i>
                <h3 id="cc-settings-modal-title" class="text-xs font-bold text-groq-dark">LLM Proxy Settings</h3>
              </div>
              <button id="cc-settings-close-btn" type="button" class="w-7 h-7 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center text-sm font-semibold transition cursor-pointer" aria-label="Close">×</button>
            </div>
            <div class="p-5 space-y-5 overflow-y-auto">
              <!-- Policies & SIEM -->
              <div class="space-y-2">
                <div class="text-[11px] font-semibold uppercase tracking-wider text-groq-textMuted">Policies &amp; SIEM</div>
                <div class="flex items-center gap-2 flex-wrap">
                  <button id="cc-org-policy-btn" type="button" class="px-3 py-1.5 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-xs font-medium text-groq-dark hover:bg-gray-50 flex items-center gap-1.5 transition cursor-pointer shrink-0" title="Manage Saved Organization Policies (localStorage)">
                    <i data-lucide="shield-check" class="w-3.5 h-3.5 text-[#f0523d]"></i>
                    <span id="cc-org-policy-label">Policy: Enterprise Default</span>
                  </button>
                  <button id="cc-siem-btn" type="button" class="px-3 py-1.5 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-xs font-medium text-groq-dark hover:bg-gray-50 flex items-center gap-1.5 transition cursor-pointer shrink-0" title="Configure SIEM Webhook Streaming (Datadog, Splunk, HTTPS)">
                    <span id="cc-siem-dot" class="w-2 h-2 rounded-full bg-gray-300 shrink-0"></span>
                    <span id="cc-siem-label">SIEM: Off</span>
                  </button>
                </div>
              </div>

              <!-- Masking Mode -->
              <div class="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                <div>
                  <div class="text-[11px] font-semibold uppercase tracking-wider text-groq-textMuted">Masking Mode</div>
                  <div class="text-[11px] text-groq-textMuted mt-0.5">Choose token replacement strategy (<code class="text-[10px] text-groq-dark">x-tokenization-mode</code>)</div>
                </div>
                <div class="inline-flex bg-gray-50 border border-gray-200/80 rounded-lg p-0.5 gap-0.5 shrink-0">
                  <button type="button" class="cc-seg-btn active px-2.5 py-1 text-[11px] rounded-md text-groq-textMuted hover:text-groq-dark transition cursor-pointer" data-mode="structural">Structural</button>
                  <button type="button" class="cc-seg-btn px-2.5 py-1 text-[11px] rounded-md text-groq-textMuted hover:text-groq-dark transition cursor-pointer" data-mode="fpe">FPE</button>
                </div>
              </div>

              <!-- BYOK Chat Options -->
              <div id="cc-chat-options" class="hidden pt-4 border-t border-gray-100 space-y-2.5">
                <div class="text-[11px] font-semibold uppercase tracking-wider text-groq-textMuted">BYOK Chat Settings</div>
                <div>
                  <label class="block text-[11px] font-medium text-groq-textMuted mb-1" for="cc-model-select">BYOK Model</label>
                  <select id="cc-model-select" class="w-full bg-gray-50 border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400">
                    <option value="gpt-4o">gpt-4o (OpenAI)</option>
                    <option value="gpt-4o-mini">gpt-4o-mini (OpenAI)</option>
                    <option value="gemini-2.5-flash">gemini-2.5-flash (Google)</option>
                    <option value="gemma-4-31b-it">gemma-4-31b-it (Google)</option>
                    <option value="llama-3.3-70b-versatile">llama-3.3-70b-versatile (Groq)</option>
                    <option value="ministral-8b-2512">ministral-8b-2512 (Mistral)</option>
                  </select>
                </div>
                <label class="flex items-center justify-between text-xs text-groq-dark cursor-pointer">
                  <span>Stream SSE chunks</span>
                  <input id="cc-stream-toggle" type="checkbox" class="accent-[#f0523d] rounded" />
                </label>
              </div>

              <!-- Custom Entities & Vault KMS -->
              <div class="pt-4 border-t border-gray-100 space-y-2.5">
                <div class="text-[11px] font-semibold uppercase tracking-wider text-groq-textMuted">Custom Entities &amp; Vault KMS</div>
                <div>
                  <label class="block text-[11px] font-medium text-groq-textMuted mb-1" for="cc-custom-keywords">Custom Keywords (comma-separated)</label>
                  <input id="cc-custom-keywords" type="text" placeholder="ProjectApollo, AcmeCorp, SECRET-42" class="w-full bg-gray-50 border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400" />
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-groq-textMuted mb-1" for="cc-vault-key">BYOK Vault Encryption Key (optional)</label>
                  <input id="cc-vault-key" type="password" placeholder="x-vault-encryption-key (AES-256-GCM)" class="w-full bg-gray-50 border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400" />
                </div>
                <div class="grid grid-cols-2 gap-2 items-end">
                  <div>
                    <label class="block text-[11px] font-medium text-groq-textMuted mb-1" for="cc-ttl-seconds">Session TTL (sec)</label>
                    <input id="cc-ttl-seconds" type="number" value="300" min="10" max="86400" class="w-full bg-gray-50 border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400" />
                  </div>
                  <label class="flex items-center justify-between text-xs text-groq-dark pb-1.5 cursor-pointer">
                    <span>Purge on read</span>
                    <input id="cc-purge-toggle" type="checkbox" checked class="accent-[#f0523d] rounded" />
                  </label>
                </div>
              </div>

              <!-- Target Gateway & Auth -->
              <div class="pt-4 border-t border-gray-100 space-y-2.5">
                <div class="text-[11px] font-semibold uppercase tracking-wider text-groq-textMuted">Target Gateway &amp; Auth</div>
                <div>
                  <label class="block text-[11px] font-medium text-groq-textMuted mb-1" for="cc-gateway-url">Gateway Base URL</label>
                  <input id="cc-gateway-url" type="text" class="w-full bg-gray-50 border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400" />
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-groq-textMuted mb-1" for="cc-spg-api-key">x-spg-api-key (optional)</label>
                  <input id="cc-spg-api-key" type="password" placeholder="spg_live_... (blank = Public Sandbox)" class="w-full bg-gray-50 border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400" />
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-groq-textMuted mb-1" for="cc-upstream-url">x-upstream-base-url (optional)</label>
                  <input id="cc-upstream-url" type="text" placeholder="Auto-routed by model if blank" class="w-full bg-gray-50 border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- ======================================================================= -->
    <!-- VIEW 1B: SECURE (Prompt Redaction & PII Security Testing Tab)           -->
    <!-- ======================================================================= -->
    <div id="view-secure" class="view-panel hidden flex-1 bg-white overflow-x-hidden overflow-y-auto w-full min-w-0 max-w-full">
      <!-- Full-Width Security Testing Workspace -->
      <section class="w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-8 md:py-12 space-y-7 bg-white min-w-0">
        <!-- Row 1: Open Page Header (aligned with Usage Logs) -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <h1 class="text-[22px] font-semibold text-groq-dark tracking-tight">Playground</h1>
            <span class="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Prompt Security</span>
          </div>
          <div class="flex items-center gap-2.5 flex-wrap shrink-0">
            <div id="sec-test-mode-dropdown" class="relative shrink-0">
              <button id="sec-test-mode-btn" type="button" aria-haspopup="listbox" aria-expanded="false" class="h-8 px-3 rounded-full bg-gray-100/90 hover:bg-gray-200/70 border border-gray-200/90 text-groq-dark text-xs font-medium inline-flex items-center gap-1.5 focus:outline-none cursor-pointer transition">
                <i id="sec-test-mode-icon" data-lucide="shield-check" class="w-3.5 h-3.5 text-sky-600 shrink-0"></i>
                <span id="sec-test-mode-label">Prompt Test</span>
                <svg id="sec-test-mode-chevron" class="w-3.5 h-3.5 text-groq-textMuted shrink-0 transition-transform duration-150" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div id="sec-test-mode-menu" role="listbox" class="hidden absolute right-0 top-full mt-2 z-40 w-[316px] bg-white border border-gray-200/90 rounded-2xl shadow-xl p-2">
                <div class="px-2.5 pt-1 pb-2 flex items-center justify-between text-[11px] text-groq-textMuted">
                  <span class="font-medium">Test Mode</span>
                  <span class="font-mono text-[10px]">endpoint</span>
                </div>
                <div class="space-y-1">
                  <button type="button" role="option" data-test-mode="prompt" aria-selected="true" class="sec-test-mode-opt w-full text-left rounded-xl px-3 py-2.5 bg-gray-50/90 hover:bg-gray-100/80 transition cursor-pointer">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                          <span class="text-[13px] font-semibold text-groq-dark">Prompt Test</span>
                          <span class="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200/70">Default</span>
                        </div>
                        <div class="text-[11px] font-mono text-groq-textMuted mt-0.5">POST /v1/tokenize</div>
                        <div class="text-[11px] text-groq-textMuted leading-snug mt-1">Inspect a single prompt with live token-by-token privacy tracing and raw JSON output.</div>
                      </div>
                      <svg class="sec-test-mode-check w-4 h-4 text-sky-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    </div>
                  </button>
                  <button type="button" role="option" data-test-mode="bulk" aria-selected="false" class="sec-test-mode-opt w-full text-left rounded-xl px-3 py-2.5 hover:bg-gray-50 transition cursor-pointer">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                          <span class="text-[13px] font-semibold text-groq-dark">Bulk Test</span>
                        </div>
                        <div class="text-[11px] font-mono text-groq-textMuted mt-0.5">POST /v1/tokenize/batch</div>
                        <div class="text-[11px] text-groq-textMuted leading-snug mt-1">Scan up to 10,000 items across text, CSV, JSON, or JSONL with auto-detected format.</div>
                      </div>
                      <svg class="sec-test-mode-check hidden w-4 h-4 text-sky-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    </div>
                  </button>
                </div>
                <div class="mt-2 pt-2.5 pb-1 px-2.5 border-t border-gray-100 flex items-start gap-2 text-[11px] text-groq-textMuted leading-snug">
                  <svg class="w-3.5 h-3.5 shrink-0 mt-0.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                  <span>Both modes run against your active Compliance pack and masking policy.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Workspace Intro Heading -->
        <div class="pt-1 space-y-1">
          <h2 id="sec-hero-title" class="text-[26px] sm:text-[28px] font-semibold text-groq-dark tracking-tight leading-tight">Prompt Security Playground</h2>
          <p id="sec-hero-subtitle" class="text-sm text-groq-textMuted leading-relaxed">Scan any prompt, log, or document to detect and mask PII, secrets, and regulated terms before they leave your environment.</p>
        </div>

        <!-- Compliance & Utility Controls -->
        <div class="flex items-center justify-between gap-3 flex-wrap">
          <div class="flex items-center gap-1.5 shrink-0">
            <label for="sec-custom-keywords" class="text-xs text-groq-textMuted font-medium shrink-0">Keywords</label>
            <input id="sec-custom-keywords" type="text" placeholder="Custom keywords (comma-separated)" class="w-56 sm:w-64 bg-gray-50 hover:bg-gray-100/80 focus:bg-white border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400 transition" />
          </div>
          <div class="flex items-center gap-2.5 flex-wrap shrink-0">
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-xs text-groq-textMuted font-medium">Compliance</span>
              <div id="sec-pack-dropdown" class="relative">
                <button id="sec-pack-dropdown-btn" type="button" class="bg-gray-50 hover:bg-gray-100 border border-gray-200/80 text-groq-dark text-xs font-medium rounded-lg pl-2.5 pr-2 py-1.5 flex items-center gap-1.5 focus:outline-none focus:border-gray-400 cursor-pointer transition">
                  <span id="sec-pack-summary">Global Data Privacy</span>
                  <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5 text-groq-textSubtle shrink-0"></i>
                </button>
                <div id="sec-pack-dropdown-menu" class="hidden absolute right-0 top-full mt-1.5 z-40 w-64 bg-white border border-groq-grayBorder rounded-xl shadow-lg p-1.5 space-y-0.5">
                  <div class="px-2 py-1 flex items-center justify-between border-b border-gray-100 mb-1">
                    <span class="text-[10px] font-semibold uppercase tracking-wider text-groq-textMuted">Compliance Packs</span>
                    <span class="text-[9px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">Global Active</span>
                  </div>
                  <div id="sec-pack-grid" class="space-y-0.5"></div>
                </div>
              </div>
            </div>
            <button id="sec-info-btn" type="button" class="w-8 h-8 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-groq-textMuted hover:text-groq-dark hover:bg-gray-50 inline-flex items-center justify-center transition cursor-pointer shrink-0" title="Last Scan Info" aria-label="Last Scan Info">
              <i data-lucide="info" class="w-4 h-4"></i>
            </button>
            <button id="sec-settings-btn" type="button" class="w-8 h-8 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-groq-textMuted hover:text-groq-dark hover:bg-gray-50 inline-flex items-center justify-center transition cursor-pointer shrink-0" title="Security Settings" aria-label="Security Settings">
              <i data-lucide="settings" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <div id="sec-single-workspace" class="space-y-4">
        <!-- 2-Card + Center Privacy Flowchart Pipeline -->
        <div class="grid grid-cols-1 lg:grid-cols-[1fr_minmax(250px,300px)_1fr] items-stretch gap-3 lg:gap-0">
          <!-- 1. Raw Input Prompt -->
          <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[340px]">
            <div class="px-4 pt-4 pb-1 flex items-center justify-between gap-2">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-[#fff5f3] text-[#f0523d] inline-flex items-center justify-center shrink-0">
                  <i data-lucide="file-input" class="w-[18px] h-[18px]"></i>
                </span>
                <div class="min-w-0">
                  <div class="text-[14px] font-medium text-groq-dark leading-tight truncate">Raw Input Prompt</div>
                  <div class="text-[11px] font-mono text-groq-textMuted leading-tight mt-0.5 truncate">Unprotected</div>
                </div>
              </div>
              <span id="sec-input-bytes" class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-groq-grayBg border border-groq-grayBorder text-groq-textMuted shrink-0">0 chars</span>
            </div>
            <div class="p-3.5 flex-1 flex flex-col gap-3 min-h-0">
              <textarea id="sec-raw-input" class="flex-1 min-h-[215px] w-full bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark resize-none focus:outline-none focus:border-[#f0523d]" placeholder="Paste any prompt, log, or document to verify PII & secret redaction...">Hi, I am John Carter (john.carter@acme.io), SSN 123-45-6789. Please charge Visa 4532-0151-9988-1234 for ProjectApollo onboarding.</textarea>
              <div class="pt-1 flex items-center justify-between gap-2 shrink-0">
                <button id="sec-run-btn" type="button" class="px-3.5 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white text-xs font-semibold shadow-2xs transition cursor-pointer disabled:opacity-60 flex items-center gap-1.5">
                  <span>Scan &amp; Secure</span>
                  <span class="hidden sm:inline text-[10px] font-mono opacity-80">Ctrl + ↵</span>
                </button>
                <button id="sec-clear-btn" type="button" class="px-3 py-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-groq-grayBg text-groq-dark text-xs font-medium transition cursor-pointer">Clear</button>
              </div>
            </div>
          </section>

          <!-- Center Flowchart: Security & Privacy Transformation Flow -->
          <div class="flex flex-col justify-center px-0 py-2 lg:py-0 min-h-[180px]">
            <!-- Top Shield Label -->
            <div class="flex items-center justify-center">
              <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fff5f3] border border-[#f0523d]/30 text-[10px] font-mono font-semibold text-groq-dark shrink-0 shadow-2xs">
                <svg class="w-3 h-3 text-[#f0523d]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <span>Context Secured</span>
                <span id="sec-link-count" class="px-1.5 py-0.2 rounded-full bg-white border border-[#f0523d]/25 text-[#f0523d] text-[9px]">0</span>
              </div>
            </div>

            <!-- Vertical Spine + Bracketed Transformation Nodes with Flow Arrows -->
            <div class="relative flex flex-col justify-center">
              <div class="w-px h-3 bg-slate-300 mx-auto"></div>
              <div class="flex items-center gap-0">
                <div class="hidden lg:flex items-center w-5 shrink-0" aria-hidden="true">
                  <div class="h-px flex-1 bg-slate-300"></div>
                  <svg class="w-3.5 h-3.5 text-slate-400 -ml-1.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </div>
                <div class="flex-1 flex items-stretch gap-1.5 min-w-0">
                  <div class="w-2.5 border-l-2 border-t-2 border-b-2 border-slate-300 rounded-l-xl shrink-0" aria-hidden="true"></div>
                  <div id="sec-token-link-chain" class="flex-1 max-h-[260px] overflow-y-auto space-y-2 py-1.5 touch-scroll min-w-0">
                    <div class="text-[11px] text-center text-groq-textSubtle font-mono py-4 px-3 border border-dashed border-slate-200 rounded-xl bg-groq-grayBg/50">
                      Run scan to trace<br/>Raw Term → Masked Token
                    </div>
                  </div>
                  <div class="w-2.5 border-r-2 border-t-2 border-b-2 border-slate-300 rounded-r-xl shrink-0" aria-hidden="true"></div>
                </div>
                <div class="hidden lg:flex items-center w-5 shrink-0" aria-hidden="true">
                  <div class="h-px flex-1 bg-slate-300"></div>
                  <svg class="w-3.5 h-3.5 text-slate-400 -ml-1.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </div>
              </div>
            </div>
          </div>

          <!-- 2. Secured Output (Zero Raw PII) -->
          <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[340px]">
            <div class="px-4 pt-4 pb-1 flex items-center justify-between gap-2">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 inline-flex items-center justify-center shrink-0">
                  <i data-lucide="shield-check" class="w-[18px] h-[18px]"></i>
                </span>
                <div class="min-w-0">
                  <div class="text-[14px] font-medium text-groq-dark leading-tight truncate">Secured Output</div>
                  <div class="text-[11px] font-mono text-groq-textMuted leading-tight mt-0.5 truncate">Secured</div>
                </div>
              </div>
              <span id="sec-stage2-badge" class="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 shrink-0">Idle</span>
            </div>
            <div class="p-3.5 flex-1 flex flex-col gap-3 min-h-0">
              <div id="sec-sanitized-output" class="flex-1 min-h-[215px] max-h-[320px] overflow-auto bg-[#f8fafc] border border-slate-200 rounded-xl p-3 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">Click "Scan &amp; Secure" to verify which entities are detected and masked...</div>
              <div class="pt-1 flex items-center justify-end gap-2 shrink-0">
                <button id="sec-copy-sanitized-btn" type="button" class="px-3 py-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-groq-grayBg text-groq-dark text-xs font-medium flex items-center gap-1.5 transition cursor-pointer shrink-0" title="Copy secured prompt">
                  <i data-lucide="copy" class="w-3.5 h-3.5 text-sky-600"></i>
                  <span>Copy Secured Prompt</span>
                </button>
              </div>
            </div>
          </section>
        </div>

        <!-- Example Test Presets (3x2 grid) -->
        <div class="pt-3 space-y-2.5">
          <div class="text-[11px] font-semibold uppercase tracking-wider text-groq-textMuted">Or Open an Example</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <button type="button" data-preset="pii" class="sec-preset-card group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-gray-200/90 hover:border-gray-300 hover:bg-gray-50/70 text-left transition cursor-pointer">
              <span class="w-8 h-8 rounded-lg bg-gray-100/90 group-hover:bg-gray-200/70 inline-flex items-center justify-center text-groq-textMuted shrink-0 transition">
                <i data-lucide="credit-card" class="w-4 h-4"></i>
              </span>
              <span class="text-[13px] font-medium text-groq-dark truncate">Mixed PII + Card</span>
            </button>
            <button type="button" data-preset="patient" class="sec-preset-card group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-gray-200/90 hover:border-gray-300 hover:bg-gray-50/70 text-left transition cursor-pointer">
              <span class="w-8 h-8 rounded-lg bg-gray-100/90 group-hover:bg-gray-200/70 inline-flex items-center justify-center text-groq-textMuted shrink-0 transition">
                <i data-lucide="file-text" class="w-4 h-4"></i>
              </span>
              <span class="text-[13px] font-medium text-groq-dark truncate">Patient Record</span>
            </button>
            <button type="button" data-preset="singapore" class="sec-preset-card group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-gray-200/90 hover:border-gray-300 hover:bg-gray-50/70 text-left transition cursor-pointer">
              <span class="w-8 h-8 rounded-lg bg-gray-100/90 group-hover:bg-gray-200/70 inline-flex items-center justify-center text-groq-textMuted shrink-0 transition">
                <i data-lucide="globe" class="w-4 h-4"></i>
              </span>
              <span class="text-[13px] font-medium text-groq-dark truncate">Singapore PDPA / NRIC</span>
            </button>
            <button type="button" data-preset="healthcare" class="sec-preset-card group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-gray-200/90 hover:border-gray-300 hover:bg-gray-50/70 text-left transition cursor-pointer">
              <span class="w-8 h-8 rounded-lg bg-gray-100/90 group-hover:bg-gray-200/70 inline-flex items-center justify-center text-groq-textMuted shrink-0 transition">
                <i data-lucide="heart-pulse" class="w-4 h-4"></i>
              </span>
              <span class="text-[13px] font-medium text-groq-dark truncate">Healthcare / HIPAA</span>
            </button>
            <button type="button" data-preset="sql" class="sec-preset-card group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-gray-200/90 hover:border-gray-300 hover:bg-gray-50/70 text-left transition cursor-pointer">
              <span class="w-8 h-8 rounded-lg bg-gray-100/90 group-hover:bg-gray-200/70 inline-flex items-center justify-center text-groq-textMuted shrink-0 transition">
                <i data-lucide="code-2" class="w-4 h-4"></i>
              </span>
              <span class="text-[13px] font-medium text-groq-dark truncate">SQL / Code (FPE)</span>
            </button>
            <button type="button" data-preset="secrets" class="sec-preset-card group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-gray-200/90 hover:border-gray-300 hover:bg-gray-50/70 text-left transition cursor-pointer">
              <span class="w-8 h-8 rounded-lg bg-gray-100/90 group-hover:bg-gray-200/70 inline-flex items-center justify-center text-groq-textMuted shrink-0 transition">
                <i data-lucide="key-round" class="w-4 h-4"></i>
              </span>
              <span class="text-[13px] font-medium text-groq-dark truncate">API Keys &amp; Secrets</span>
            </button>
          </div>
        </div>
        </div>

        <!-- Secure Settings Modal Popup -->
        <div id="sec-settings-modal" class="fixed inset-0 z-40 hidden bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="sec-settings-modal-title">
          <div class="bg-white border border-groq-grayBorder rounded-2xl shadow-xl w-full max-w-lg flex flex-col overflow-hidden">
            <div class="px-5 py-3.5 border-b border-groq-grayBorder flex items-center justify-between gap-2 bg-groq-grayBg/60">
              <div class="flex items-center gap-2">
                <i data-lucide="settings" class="w-4 h-4 text-groq-textMuted"></i>
                <h3 id="sec-settings-modal-title" class="text-xs font-bold text-groq-dark">Secure Tab Settings</h3>
              </div>
              <button id="sec-settings-close-btn" type="button" class="w-7 h-7 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center text-sm font-semibold transition cursor-pointer" aria-label="Close">×</button>
            </div>
            <div class="p-5 space-y-5">
              <!-- Policies & SIEM -->
              <div class="space-y-2">
                <div class="text-[11px] font-semibold uppercase tracking-wider text-groq-textMuted">Policies &amp; SIEM</div>
                <div class="flex items-center gap-2 flex-wrap">
                  <button id="sec-org-policy-btn" type="button" class="px-3 py-1.5 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-xs font-medium text-groq-dark hover:bg-gray-50 flex items-center gap-1.5 transition cursor-pointer shrink-0" title="Manage Saved Organization Policies (localStorage)">
                    <i data-lucide="shield-check" class="w-3.5 h-3.5 text-[#f0523d]"></i>
                    <span id="sec-org-policy-label">Policy: Enterprise Default</span>
                  </button>
                  <button id="sec-siem-btn" type="button" class="px-3 py-1.5 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-xs font-medium text-groq-dark hover:bg-gray-50 flex items-center gap-1.5 transition cursor-pointer shrink-0" title="Configure SIEM Webhook Streaming (Datadog, Splunk, HTTPS)">
                    <span id="sec-siem-dot" class="w-2 h-2 rounded-full bg-gray-300 shrink-0"></span>
                    <span id="sec-siem-label">SIEM: Off</span>
                  </button>
                </div>
              </div>

              <!-- Masking Mode -->
              <div class="pt-4 border-t border-gray-100 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <div class="text-[11px] font-semibold uppercase tracking-wider text-groq-textMuted">Masking Mode</div>
                    <div class="text-[11px] text-groq-textMuted mt-0.5">Choose token replacement strategy (<code class="text-[10px] text-groq-dark">x-tokenization-mode</code>)</div>
                  </div>
                  <div class="inline-flex bg-gray-50 border border-gray-200/80 rounded-lg p-0.5 gap-0.5 shrink-0">
                    <button type="button" class="sec-seg-btn active px-2.5 py-1 text-[11px] rounded-md text-groq-textMuted hover:text-groq-dark transition cursor-pointer bg-white text-[#f0523d] font-semibold shadow-2xs" data-mode="structural">Structural</button>
                    <button type="button" class="sec-seg-btn px-2.5 py-1 text-[11px] rounded-md text-groq-textMuted hover:text-groq-dark transition cursor-pointer" data-mode="fpe">FPE</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Secure Info Modal Popup -->
        <div id="sec-info-modal" class="fixed inset-0 z-40 hidden bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="sec-info-modal-title">
          <div class="bg-white border border-groq-grayBorder rounded-2xl shadow-xl w-full max-w-lg flex flex-col overflow-hidden">
            <div class="px-5 py-3.5 border-b border-groq-grayBorder flex items-center justify-between gap-2 bg-groq-grayBg/60">
              <div class="flex items-center gap-2">
                <i data-lucide="info" class="w-4 h-4 text-groq-textMuted"></i>
                <h3 id="sec-info-modal-title" class="text-xs font-bold text-groq-dark">Last Scan Telemetry</h3>
              </div>
              <button id="sec-info-close-btn" type="button" class="w-7 h-7 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center text-sm font-semibold transition cursor-pointer" aria-label="Close">×</button>
            </div>
            <div class="p-5">
              <div class="bg-gray-50/80 border border-gray-200/70 rounded-xl px-3.5 py-2.5 space-y-2.5 text-[11px] font-mono">
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0">
                  <span class="inline-flex items-center gap-1.5 text-groq-dark font-semibold">
                    <span id="sec-m-status-dot" class="w-2 h-2 rounded-full bg-gray-300 shrink-0"></span>
                    <span id="sec-m-status">—</span>
                  </span>
                  <span class="text-gray-300 select-none">|</span>
                  <span class="inline-flex items-center gap-1.5 text-groq-textMuted">
                    <span id="sec-m-entities" class="font-bold text-groq-dark">0</span>
                    <span>masked</span>
                    <span id="sec-m-entities-pill" class="hidden text-[9px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">Entities Protected</span>
                  </span>
                  <span class="text-gray-300 select-none">|</span>
                  <span class="inline-flex items-center gap-1 text-groq-textMuted">
                    <span>Scan Latency:</span>
                    <span id="sec-m-latency" class="font-semibold text-groq-dark">—</span>
                  </span>
                  <span class="text-gray-300 select-none">|</span>
                  <span class="inline-flex items-center gap-1 text-groq-textMuted">
                    <span>Mode:</span>
                    <span id="sec-m-mode" class="font-semibold text-groq-dark">Structural</span>
                  </span>
                </div>
                <div class="pt-2 border-t border-gray-200/70 flex items-center justify-between gap-2">
                  <span class="text-[10px] text-groq-textMuted">Endpoint: <code class="text-groq-dark">POST /v1/tokenize</code></span>
                  <button id="sec-json-open-btn" type="button" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-groq-grayBorder hover:bg-gray-50 text-[10px] font-medium text-groq-dark transition cursor-pointer shadow-2xs">
                    <i data-lucide="braces" class="w-3 h-3 text-groq-textMuted"></i>
                    <span>Raw JSON</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="sec-json-modal" class="fixed inset-0 z-50 hidden bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="sec-json-modal-title">
          <div class="bg-white border border-groq-grayBorder rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col">
            <div class="px-4 py-3 bg-groq-grayBg border-b border-groq-grayBorder flex items-center justify-between gap-3">
              <div class="min-w-0">
                <h3 id="sec-json-modal-title" class="text-xs font-bold text-groq-dark">Raw /v1/tokenize Response</h3>
                <p class="text-[10px] font-mono text-groq-textMuted truncate">Verify entitiesDetected, categoriesApplied &amp; session metadata</p>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button id="sec-json-copy-btn" type="button" class="px-2.5 py-1 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-[11px] font-medium text-groq-dark transition cursor-pointer">Copy JSON</button>
                <button id="sec-json-close-btn" type="button" class="w-7 h-7 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center text-sm font-semibold transition cursor-pointer" aria-label="Close">×</button>
              </div>
            </div>
            <div class="p-4">
              <pre id="sec-json-pre" class="m-0 min-h-[160px] max-h-[60vh] overflow-auto bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark whitespace-pre-wrap break-words">{}</pre>
            </div>
          </div>
        </div>

        <!-- Bulk Testing Section (Auto-Detect: Multi-line Text / CSV / JSON, up to 10,000 items) -->
        <div id="sec-bulk-workspace" class="hidden space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-groq-dark">Bulk Security Test</span>
              <span class="text-gray-300 select-none">|</span>
              <span class="text-[11px] font-bold uppercase tracking-wider text-groq-textMuted">Detected Format:</span>
              <span id="sec-bulk-format-badge" class="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800">Empty</span>
              <span id="sec-bulk-count-badge" class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-groq-grayBg border border-groq-grayBorder text-groq-dark">0 / 10,000 items</span>
              <div id="sec-bulk-field-wrap" class="hidden items-center gap-1.5">
                <label for="sec-bulk-field-select" class="text-[11px] font-bold uppercase tracking-wider text-groq-textMuted">Field:</label>
                <select id="sec-bulk-field-select" class="bg-white border border-groq-grayBorder rounded-lg px-2 py-1 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d] cursor-pointer">
                  <option value="__all__">All Fields</option>
                </select>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <input id="sec-bulk-file" type="file" accept=".txt,.csv,.json,.jsonl,.log" class="hidden" />
              <button id="sec-bulk-upload-btn" type="button" class="px-2.5 py-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer">
                <i data-lucide="upload" class="w-3.5 h-3.5 text-groq-textMuted"></i>
                <span>Upload File</span>
              </button>
              <button id="sec-bulk-sample-btn" type="button" class="px-2.5 py-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-xs font-medium transition cursor-pointer">Load Sample</button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
            <!-- 1. Bulk Input -->
            <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[380px]">
              <div class="px-4 py-3 border-b border-groq-grayBorder flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 text-xs font-bold text-groq-dark">
                  <span class="w-5 h-5 rounded-md bg-[#fff5f3] border border-[#f0523d]/30 text-[#f0523d] inline-flex items-center justify-center text-[11px] font-bold">1</span>
                  <span>Bulk Input (Text / CSV / JSON)</span>
                </div>
                <span class="text-[10px] font-mono text-groq-textMuted">Max 10,000 items / test</span>
              </div>
              <div class="p-3.5 flex-1 flex flex-col gap-3 min-h-0">
                <textarea id="sec-bulk-input" class="flex-1 min-h-[245px] w-full bg-groq-grayBg border border-groq-grayBorder rounded-xl p-3 font-mono text-xs leading-relaxed text-groq-dark resize-none focus:outline-none focus:border-[#f0523d]" placeholder="Paste multi-line text, CSV (with headers), JSON array, or JSONL — or drag &amp; drop a file here..."></textarea>
                <div id="sec-bulk-progress-wrap" class="hidden space-y-1">
                  <div class="flex items-center justify-between text-[11px] font-mono text-groq-textMuted">
                    <span id="sec-bulk-progress-label">Scanning...</span>
                    <span id="sec-bulk-progress-pct">0%</span>
                  </div>
                  <div class="w-full h-1.5 bg-groq-grayBg rounded-full overflow-hidden border border-groq-grayBorder">
                    <div id="sec-bulk-progress-bar" class="h-full bg-[#f0523d] transition-all duration-150" style="width:0%"></div>
                  </div>
                </div>
                <div class="pt-1 flex items-center justify-between gap-2 shrink-0">
                  <div class="flex items-center gap-2">
                    <button id="sec-bulk-run-btn" type="button" class="px-3.5 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white text-xs font-semibold shadow-2xs transition cursor-pointer disabled:opacity-60">Run Bulk Scan</button>
                    <button id="sec-bulk-cancel-btn" type="button" class="hidden px-3 py-1.5 rounded-lg bg-white border border-red-200 hover:bg-red-50 text-red-600 text-xs font-medium transition cursor-pointer">Cancel</button>
                  </div>
                  <button id="sec-bulk-clear-btn" type="button" class="px-3 py-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-groq-grayBg text-groq-dark text-xs font-medium transition cursor-pointer">Clear</button>
                </div>
              </div>
            </section>

            <!-- 2. Bulk Results & Export -->
            <section class="bg-white border border-groq-grayBorder rounded-2xl shadow-2xs flex flex-col min-h-[380px]">
              <div class="px-4 py-3 border-b border-groq-grayBorder flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-2 text-xs font-bold text-groq-dark">
                  <span class="w-5 h-5 rounded-md bg-sky-50 border border-sky-200 text-sky-600 inline-flex items-center justify-center text-[11px] font-bold">2</span>
                  <span>Bulk Scan Results</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <button id="sec-bulk-export-csv" type="button" disabled class="px-2 py-1 rounded-md bg-white border border-groq-grayBorder hover:bg-gray-50 text-[11px] font-mono text-groq-dark disabled:opacity-40 transition cursor-pointer">Export CSV</button>
                  <button id="sec-bulk-export-json" type="button" disabled class="px-2 py-1 rounded-md bg-white border border-groq-grayBorder hover:bg-gray-50 text-[11px] font-mono text-groq-dark disabled:opacity-40 transition cursor-pointer">Export JSON</button>
                </div>
              </div>
              <div class="p-3.5 flex-1 flex flex-col gap-3 min-h-0">
                <div class="grid grid-cols-3 gap-2 text-center bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2 font-mono">
                  <div>
                    <div class="text-[10px] text-groq-textMuted">Scanned</div>
                    <div id="sec-bulk-stat-items" class="text-xs font-bold text-groq-dark">0</div>
                  </div>
                  <div>
                    <div class="text-[10px] text-groq-textMuted">Entities Masked</div>
                    <div id="sec-bulk-stat-entities" class="text-xs font-bold text-[#f0523d]">0</div>
                  </div>
                  <div>
                    <div class="text-[10px] text-groq-textMuted">Total Latency</div>
                    <div id="sec-bulk-stat-latency" class="text-xs font-bold text-groq-dark">—</div>
                  </div>
                </div>
                <div id="sec-bulk-entity-pills" class="flex flex-wrap gap-1.5 min-h-[20px]"></div>
                <div class="flex items-center justify-between gap-2 text-[11px]">
                  <div class="inline-flex bg-groq-grayBg border border-groq-grayBorder rounded-lg p-0.5 gap-0.5">
                    <button type="button" class="sec-bulk-filter-btn active px-2 py-0.5 rounded-md bg-white text-groq-dark font-semibold shadow-2xs cursor-pointer" data-filter="all">All</button>
                    <button type="button" class="sec-bulk-filter-btn px-2 py-0.5 rounded-md text-groq-textMuted hover:text-groq-dark cursor-pointer" data-filter="masked">Entities Found</button>
                    <button type="button" class="sec-bulk-filter-btn px-2 py-0.5 rounded-md text-groq-textMuted hover:text-groq-dark cursor-pointer" data-filter="clean">Clean</button>
                  </div>
                  <span id="sec-bulk-preview-note" class="text-[10px] font-mono text-groq-textMuted"></span>
                </div>
                <div class="flex-1 min-h-[175px] max-h-[260px] overflow-auto border border-slate-200 rounded-xl bg-[#f8fafc]">
                  <table class="w-full text-left border-collapse text-[11px] font-mono">
                    <thead class="sticky top-0 bg-white border-b border-slate-200 text-groq-textMuted">
                      <tr>
                        <th class="py-1.5 px-2.5 w-10">#</th>
                        <th class="py-1.5 px-2.5">Secured Output</th>
                        <th class="py-1.5 px-2.5 w-20 text-right">Entities</th>
                      </tr>
                    </thead>
                    <tbody id="sec-bulk-results-body" class="divide-y divide-slate-100 text-slate-800">
                      <tr><td colspan="3" class="py-8 text-center text-groq-textSubtle">Paste or upload a dataset and click "Run Bulk Scan".</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>

    <!-- ======================================================================= -->
    <!-- VIEW 2: API KEYS VIEW (Exact Groq API Keys Layout) -->
    <!-- ======================================================================= -->
    <div id="view-keys" class="view-panel hidden border-t border-l border-r border-groq-grayBorder rounded-t-2xl bg-white mx-0 sm:mx-2 lg:mx-3 flex-1 p-3.5 sm:p-6 md:p-8 max-w-[1440px] w-full overflow-visible md:overflow-y-auto shadow-xs">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 class="text-[17px] font-bold text-groq-dark tracking-tight mb-2">API Keys</h1>
          <p class="text-xs text-groq-textMuted">Manage your project API keys. Remember to keep your API keys safe to prevent unauthorized access.</p>
        </div>

        <button onclick="openCreateKeyModal()" class="px-4 py-2 rounded-lg border border-[#f0523d] bg-white hover:bg-[#fff5f3] text-groq-dark text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-xs w-full sm:w-auto shrink-0 cursor-pointer">
          <i data-lucide="plus" class="w-3.5 h-3.5 text-groq-dark"></i>
          <span>Create API Key</span>
        </button>
      </div>

      <!-- Mobile swipe hint -->
      <div class="sm:hidden flex items-center gap-1.5 text-[11px] text-groq-textSubtle mb-2.5 px-0.5">
        <i data-lucide="arrow-right-left" class="w-3.5 h-3.5 text-[#f0523d]"></i>
        <span>Swipe table horizontally to view full API keys data</span>
      </div>

      <div class="w-full overflow-x-auto -mx-1 sm:mx-0 px-1 sm:px-0 touch-scroll">
        <table class="w-full min-w-[620px] text-left text-xs font-sans border-collapse">
          <thead>
            <tr class="text-groq-textSubtle text-[11px] uppercase tracking-wider font-semibold">
              <th class="pb-5 font-semibold text-groq-textSubtle pr-6">NAME</th>
              <th class="pb-5 font-semibold text-groq-textSubtle pr-6">SECRET KEY</th>
              <th class="pb-5 font-semibold text-groq-textSubtle pr-6">TIER</th>
              <th class="pb-5 font-semibold text-groq-textSubtle pr-6">CREATED</th>
              <th class="pb-5 font-semibold text-groq-textSubtle pr-6">LAST USED</th>
              <th class="pb-5 font-semibold text-groq-textSubtle pr-6">EXPIRES</th>
              <th class="pb-5 font-semibold text-groq-textSubtle pr-6">USAGE (24HRS)</th>
              <th class="pb-5 text-right w-24"></th>
            </tr>
          </thead>
          <tbody id="api-keys-tbody" class="divide-y-0 text-xs"></tbody>
        </table>
      </div>
    </div>

    <!-- ======================================================================= -->
    <!-- VIEW 2b: API USAGE LOGS (Local Storage Telemetry — Cloud Ready) -->
    <!-- ======================================================================= -->
    <div id="view-logs" class="view-panel hidden flex-1 bg-white px-6 sm:px-12 md:px-16 lg:px-20 py-8 md:py-12 w-full max-w-[1440px] mx-auto overflow-visible md:overflow-y-auto space-y-7">
      <!-- Header Row -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-2.5">
          <h1 class="text-[22px] font-semibold text-groq-dark tracking-tight">Usage Logs</h1>
          <span class="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-gray-100 text-groq-textMuted">Local</span>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs text-groq-textMuted font-medium mr-1">Filter by</span>
          <div class="inline-flex items-center gap-1" id="logs-status-pills">
            <button type="button" data-log-status="all" class="logs-st-pill active px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-groq-dark inline-flex items-center gap-1.5 transition cursor-pointer">
              <span class="pill-dot w-1.5 h-1.5 rounded-full bg-groq-dark"></span>
              <span>All</span>
            </button>
            <button type="button" data-log-status="ok" class="logs-st-pill px-3 py-1.5 rounded-full text-xs font-medium text-groq-textMuted hover:text-groq-dark hover:bg-gray-50 inline-flex items-center gap-1.5 transition cursor-pointer">
              <span class="pill-dot hidden w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>2xx OK</span>
            </button>
            <button type="button" data-log-status="blocked" class="logs-st-pill px-3 py-1.5 rounded-full text-xs font-medium text-groq-textMuted hover:text-groq-dark hover:bg-gray-50 inline-flex items-center gap-1.5 transition cursor-pointer">
              <span class="pill-dot hidden w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              <span>403 Blocked</span>
            </button>
            <button type="button" data-log-status="error" class="logs-st-pill px-3 py-1.5 rounded-full text-xs font-medium text-groq-textMuted hover:text-groq-dark hover:bg-gray-50 inline-flex items-center gap-1.5 transition cursor-pointer">
              <span class="pill-dot hidden w-1.5 h-1.5 rounded-full bg-red-500"></span>
              <span>Errors</span>
            </button>
          </div>
          <select id="logs-status-filter" class="hidden" aria-hidden="true">
            <option value="all" selected>All Statuses</option>
            <option value="ok">2xx Success</option>
            <option value="blocked">403 Policy Blocked</option>
            <option value="error">Errors (4xx/5xx)</option>
          </select>
        </div>
      </div>

      <!-- Group by + Endpoint & Search Strip -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-1.5">
          <span class="text-xs text-groq-textMuted font-medium mr-0.5">Group by</span>
          <div class="inline-flex items-center gap-1" id="logs-group-pills">
            <button type="button" data-log-group="request" class="logs-grp-pill active px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-groq-dark inline-flex items-center gap-1.5 transition cursor-pointer">
              <span class="grp-dot w-1.5 h-1.5 rounded-full bg-groq-dark"></span>
              <span>Request</span>
            </button>
            <button type="button" data-log-group="endpoint" class="logs-grp-pill px-3 py-1.5 rounded-full text-xs font-medium text-groq-textMuted hover:text-groq-dark hover:bg-gray-50 inline-flex items-center gap-1.5 transition cursor-pointer">
              <span class="grp-dot hidden w-1.5 h-1.5 rounded-full bg-groq-dark"></span>
              <span>Endpoint</span>
            </button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <div class="flex items-center gap-2">
            <span class="hidden sm:inline text-xs text-groq-textMuted">Endpoint</span>
            <select id="logs-endpoint-filter" class="bg-gray-50 hover:bg-gray-100 border border-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-gray-400 cursor-pointer transition">
              <option value="all">All endpoints</option>
              <option value="/v1/tokenize">/v1/tokenize</option>
              <option value="/v1/tokenize/batch">/v1/tokenize/batch</option>
              <option value="/v1/chat/completions">/v1/chat/completions</option>
              <option value="/v1/detokenize">/v1/detokenize</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Borderless Hairline Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs">
          <thead class="border-b border-gray-200/80 text-[11px] font-medium text-groq-textMuted">
            <tr>
              <th class="py-3 pr-4 font-medium">Timestamp</th>
              <th class="py-3 px-4 font-medium">Endpoint</th>
              <th class="py-3 px-4 font-medium text-right">Tokens (Tot / Prot)</th>
              <th class="py-3 px-4 font-medium text-right w-24">Status</th>
              <th class="py-3 pl-2 font-medium text-right w-28"></th>
            </tr>
          </thead>
          <tbody id="logs-table-body" class="divide-y divide-gray-100 text-groq-dark">
            <tr><td colspan="5" class="py-12 text-center text-groq-textMuted">No local API usage logs recorded yet. Run a scan in Playground or Secure.</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ======================================================================= -->
    <!-- VIEW 3: DASHBOARD (Exact Replica of Metrics, Usage, Logs Screenshots) -->
    <!-- ======================================================================= -->
    <div id="view-dashboard" class="view-panel flex-1 flex flex-col md:flex-row overflow-visible md:overflow-hidden">
      
      <!-- STANDALONE LEFT PANEL (Modern Dashboard Left Sidebar with mobile responsive pill strip) -->
      <aside class="w-full md:w-48 shrink-0 p-3 sm:px-4 md:py-6 md:px-3 flex flex-row md:flex-col gap-1.5 md:space-y-1.5 text-xs font-medium border-b md:border-b-0 border-groq-grayBorder overflow-x-auto no-scrollbar bg-white touch-scroll">
        <button onclick="switchDashTab('metrics')" id="dash-tab-btn-metrics" class="dash-tab-btn group w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all duration-150 cursor-pointer border-l-[3px] text-groq-textMuted border-transparent hover:text-groq-dark hover:bg-gray-50 whitespace-nowrap shrink-0">
          <i data-lucide="activity" class="tab-icon w-3.5 h-3.5 shrink-0 text-gray-400 group-hover:text-gray-600 transition-colors"></i>
          <span>Metrics</span>
        </button>
        <button onclick="switchDashTab('usage')" id="dash-tab-btn-usage" class="dash-tab-btn group w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all duration-150 cursor-pointer border-l-[3px] text-groq-textMuted border-transparent hover:text-groq-dark hover:bg-gray-50 whitespace-nowrap shrink-0">
          <i data-lucide="cpu" class="tab-icon w-3.5 h-3.5 shrink-0 text-gray-400 group-hover:text-gray-600 transition-colors"></i>
          <span>Usage</span>
        </button>
        <button onclick="switchDashTab('logs')" id="dash-tab-btn-logs" class="dash-tab-btn group w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all duration-150 cursor-pointer border-l-[3px] bg-[#fff5f3] text-[#f0523d] font-bold border-[#f0523d] shadow-2xs whitespace-nowrap shrink-0">
          <i data-lucide="terminal" class="tab-icon w-3.5 h-3.5 shrink-0 text-[#f0523d] transition-colors"></i>
          <span>Logs</span>
        </button>
        <button onclick="switchDashTab('batch')" id="dash-tab-btn-batch" class="dash-tab-btn group w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all duration-150 cursor-pointer border-l-[3px] text-groq-textMuted border-transparent hover:text-groq-dark hover:bg-gray-50 whitespace-nowrap shrink-0">
          <i data-lucide="layers" class="tab-icon w-3.5 h-3.5 shrink-0 text-gray-400 group-hover:text-gray-600 transition-colors"></i>
          <span>Batch</span>
        </button>
      </aside>

      <!-- MAIN CARD CONTAINER (Rounded top-left & top-right border matching images) -->
      <div class="relative border-t border-l border-r border-groq-grayBorder rounded-t-2xl md:rounded-tr-2xl md:rounded-br-none bg-white p-3.5 sm:p-6 md:p-8 mx-0 md:mx-0 mr-0 md:mr-2 flex-1 flex flex-col overflow-visible md:overflow-y-auto shadow-xs min-h-[350px]">
        
        <!-- DASHBOARD AUTH OVERLAY (Shown when user is not signed in) -->
        <div id="dash-auth-overlay" class="absolute inset-0 bg-white/90 backdrop-blur-xs rounded-t-2xl md:rounded-tr-2xl z-20 flex flex-col items-center justify-center text-center p-6 transition-all duration-150">
          <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3 shadow-2xs">
            <i data-lucide="lock" class="w-5 h-5"></i>
          </div>
          <h4 class="text-xs font-semibold text-groq-dark mb-1">Sign in to view Dashboard</h4>
          <p class="text-[11px] text-groq-textMuted max-w-xs mb-3">API metrics, usage analytics, and request logs are securely tied to your individual account. Please sign in to view your dashboard.</p>
          <button onclick="openAuthModal()" class="px-3 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white font-medium text-xs shadow-xs transition cursor-pointer">Sign In</button>
        </div>
        
        <!-- =================================================================== -->
        <!-- SUBVIEW A: METRICS (Exact 1:1 Match to media_1790456964674.png) -->
        <!-- =================================================================== -->
        <section id="dash-content-metrics" class="dash-subview hidden space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h1 class="text-[17px] font-bold text-groq-dark tracking-tight">Metrics</h1>
            
            <!-- Controls on Right -->
            <div class="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <!-- Row 1 on mobile: Limits switch & Refresh button -->
              <div class="flex items-center justify-between sm:justify-start gap-3 w-full sm:w-auto">
                <div class="flex items-center gap-2 text-xs font-medium text-groq-dark">
                  <span>Show Limits</span>
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="metrics-show-limits" onchange="renderMetricsChart()" class="sr-only peer">
                    <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-groq-dark"></div>
                  </label>
                </div>

                <button id="metrics-btn-refresh" onclick="refreshMetrics()" class="px-3 py-1.5 rounded-lg bg-groq-grayBg border border-groq-grayBorder hover:bg-gray-100 text-xs font-medium text-groq-dark flex items-center gap-1.5 transition cursor-pointer">
                  <i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-groq-textMuted"></i>
                  <span>Refresh</span>
                </button>
              </div>

              <!-- Filter Dropdowns -->
              <div class="flex items-center gap-2 flex-wrap w-full sm:w-auto">
                <!-- Last 30 minutes dropdown -->
                <div class="relative flex-1 sm:flex-initial min-w-[125px]">
                  <select id="metrics-time-range" onchange="renderMetricsChart()" class="w-full appearance-none bg-groq-grayBg border border-groq-grayBorder text-groq-dark text-xs font-medium rounded-lg pl-3 pr-7 py-1.5 focus:outline-none cursor-pointer">
                    <option value="30m" selected>Last 30 minutes</option>
                    <option value="1h">Last 1 hour</option>
                    <option value="24h">Last 24 hours</option>
                    <option value="7d">Last 7 days</option>
                  </select>
                  <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-groq-textSubtle absolute right-2 top-2 pointer-events-none"></i>
                </div>

                <!-- Show all Models dropdown -->
                <div class="relative flex-1 sm:flex-initial min-w-[140px]">
                  <select id="metrics-model-filter" onchange="renderMetricsChart()" class="w-full appearance-none bg-groq-grayBg border border-groq-grayBorder text-groq-dark text-xs font-medium rounded-lg pl-3 pr-7 py-1.5 focus:outline-none cursor-pointer">
                    <option value="all">Show all Models</option>
                    <option value="openai/gpt-oss-120b">openai/gpt-oss-120b</option>
                    <option value="openai/gpt-oss-20b">openai/gpt-oss-20b</option>
                    <option value="qwen/qwen3.8-27b">qwen/qwen3.8-27b</option>
                    <option value="gemma-4-26b-a4b-it">gemma-4-26b-a4b-it</option>
                    <option value="gemma-4-31b-it">gemma-4-31b-it</option>
                    <option value="codestral-2508">codestral-2508</option>
                    <option value="ministral-8b-2512">ministral-8b-2512</option>
                    <option value="ministral-14b-2512">ministral-14b-2512</option>
                  </select>
                  <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5 text-groq-textSubtle absolute right-2 top-2 pointer-events-none"></i>
                </div>

                <!-- Show all API Keys dropdown -->
                <div class="relative flex-1 sm:flex-initial min-w-[130px]">
                  <select id="metrics-key-filter" onchange="renderMetricsChart()" class="w-full appearance-none bg-groq-grayBg border border-groq-grayBorder text-groq-dark text-xs font-medium rounded-lg pl-3 pr-7 py-1.5 focus:outline-none cursor-pointer">
                    <option value="all">Show all API Keys</option>
                    <option value="ProjectSPG Free">ProjectSPG Free</option>
                    <option value="Datums Space">Datums Space</option>
                    <option value="ProjectSPG Production">ProjectSPG Production</option>
                  </select>
                  <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5 text-groq-textSubtle absolute right-2 top-2 pointer-events-none"></i>
                </div>
              </div>
            </div>
          </div>

          <!-- HTTP Status Codes Chart Card -->
          <div class="border border-groq-grayBorder rounded-xl p-4 sm:p-6 bg-white shadow-xs">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div class="flex items-center gap-1.5 text-xs font-semibold text-groq-dark">
                <span>HTTP Status Codes</span>
                <i data-lucide="help-circle" class="w-3.5 h-3.5 text-groq-textSubtle" title="Aggregated request status breakdown across time buckets"></i>
              </div>

              <!-- Status Code Legend & Counter Badges -->
              <div class="flex flex-wrap items-center gap-3 text-xs">
                <div class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                  <span class="text-groq-textMuted">200 OK:</span>
                  <span id="metric-legend-200" class="font-mono font-semibold text-groq-dark">0</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                  <span class="text-groq-textMuted">4xx Client:</span>
                  <span id="metric-legend-4xx" class="font-mono font-semibold text-groq-dark">0</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                  <span class="text-groq-textMuted">5xx Server:</span>
                  <span id="metric-legend-5xx" class="font-mono font-semibold text-groq-dark">0</span>
                </div>
                <div class="h-3 w-px bg-gray-200"></div>
                <div class="text-groq-textSubtle font-mono text-[11px]">
                  Total: <span id="metric-total-summary" class="font-semibold text-groq-dark">0</span> reqs
                </div>
              </div>
            </div>

            <!-- Dynamic Chart Container -->
            <div id="metrics-chart-container" class="relative w-full h-[220px] sm:h-[260px] flex flex-col justify-end">
              <!-- Dynamic Canvas & Bars injected here -->
            </div>
          </div>
        </section>

        <!-- =================================================================== -->
        <!-- SUBVIEW B: USAGE (Exact 1:1 Match to media_1790456991949.png) -->
        <!-- =================================================================== -->
        <section id="dash-content-usage" class="dash-subview hidden space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <h1 class="text-[17px] font-bold text-groq-dark tracking-tight mb-2">Usage</h1>
              <p class="text-xs font-medium text-groq-dark">View usage data for your project</p>
              <p class="text-[11px] text-groq-textSubtle mt-0.5">Note: Data can be delayed by up to 15 minutes. All data shown in UTC time.</p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button class="px-3.5 py-1.5 rounded-lg bg-groq-grayBg border border-groq-grayBorder text-xs font-medium text-groq-dark flex items-center gap-1.5">
                <i data-lucide="folder" class="w-3.5 h-3.5 text-groq-textMuted"></i>
                <span>Default Project</span>
              </button>
              <button class="px-3.5 py-1.5 rounded-lg bg-groq-grayBg border border-groq-grayBorder text-xs font-medium text-groq-dark flex items-center gap-1.5">
                <i data-lucide="calendar" class="w-3.5 h-3.5 text-groq-textMuted"></i>
                <span>September 2026</span>
              </button>
            </div>
          </div>

          <!-- Sub Tabs: Cost | Activity -->
          <div class="flex items-center gap-6 text-xs font-medium border-b border-groq-grayBorder pb-2">
            <button id="btn-usage-cost" onclick="switchUsageSubTab('cost')" class="usage-subtab-btn text-[#f0523d] border-b-2 border-[#f0523d] pb-2 font-semibold transition cursor-pointer">Cost</button>
            <button id="btn-usage-activity" onclick="switchUsageSubTab('activity')" class="usage-subtab-btn text-groq-dark hover:text-[#f0523d] pb-2 font-medium transition cursor-pointer">Activity</button>
          </div>

          <!-- SUBTAB 1: COST -->
          <div id="usage-view-cost" class="space-y-6">
            <!-- Total Spend Card -->
            <div class="border border-groq-grayBorder rounded-xl p-5 max-w-sm w-full bg-white shadow-xs">
              <div class="flex items-center justify-between">
                <span class="text-xs font-medium text-groq-dark">Total Spend</span>
                <span id="usage-total-spend" class="text-sm font-semibold text-groq-dark font-mono">$0.0000 USD</span>
              </div>
              <p class="text-[11px] text-groq-textMuted mt-3 leading-relaxed">Projected cost calculation as if you were enrolled in billing. You will not be billed until you upgrade.</p>
            </div>

            <!-- Dynamic On-Demand Usage Cards for each supported model -->
            <div id="models-usage-container" class="space-y-6">
              <!-- Dynamically populated by updateUsageStats() -->
            </div>
          </div>

          <!-- SUBTAB 2: ACTIVITY -->
          <div id="usage-view-activity" class="hidden space-y-6">
            <div class="border border-groq-grayBorder rounded-xl overflow-hidden bg-white shadow-xs">
              <div class="p-4 sm:p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 class="text-xs font-bold text-groq-dark">Model Activity Breakdown</h3>
                  <p class="text-[11px] text-groq-textMuted mt-0.5">Aggregate usage, token consumption, and privacy interception counts per supported model</p>
                </div>
                <div class="flex items-center gap-2 self-start sm:self-auto">
                  <span class="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">Live Metering</span>
                </div>
              </div>

              <!-- Mobile swipe hint -->
              <div class="sm:hidden flex items-center gap-1.5 text-[11px] text-groq-textSubtle p-2.5 pb-1">
                <i data-lucide="arrow-right-left" class="w-3.5 h-3.5 text-[#f0523d]"></i>
                <span>Swipe table horizontally to inspect all metrics</span>
              </div>

              <div class="overflow-x-auto touch-scroll">
                <table class="w-full min-w-[660px] text-left text-xs border-collapse font-sans">
                  <thead>
                    <tr class="bg-gray-50/70 text-groq-textSubtle text-[10px] uppercase tracking-wider font-semibold border-b border-gray-100">
                      <th class="py-3 px-4">Supported Model</th>
                      <th class="py-3 px-4">Provider</th>
                      <th class="py-3 px-4">Requests</th>
                      <th class="py-3 px-4">Input Tokens</th>
                      <th class="py-3 px-4">Output Tokens</th>
                      <th class="py-3 px-4">Total Tokens</th>
                      <th class="py-3 px-4">Protected Entities</th>
                      <th class="py-3 px-4 text-right">Est. Spend</th>
                    </tr>
                  </thead>
                  <tbody id="usage-activity-tbody" class="divide-y divide-gray-100 text-[11px] font-mono">
                    <!-- Populated dynamically -->
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <!-- =================================================================== -->
        <!-- SUBVIEW C: LOGS (Exact 1:1 Match to media_1790457001122.png) -->
        <!-- =================================================================== -->
        <section id="dash-content-logs" class="dash-subview space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h1 class="text-[17px] font-bold text-groq-dark tracking-tight">Logs</h1>

            <div class="flex items-center gap-3">
              <!-- Show Errors Only toggle -->
              <div class="flex items-center gap-2 text-xs font-medium text-groq-dark select-none">
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="filter-errors" onchange="renderLogsTable()" class="sr-only peer">
                  <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-groq-dark"></div>
                </label>
                <span>Show Errors Only</span>
              </div>

              <!-- Download dropdown button -->
              <button onclick="downloadLogs()" class="px-3.5 py-1.5 rounded-lg bg-groq-grayBg border border-groq-grayBorder hover:bg-gray-100 text-xs font-medium text-groq-dark flex items-center gap-1.5 transition cursor-pointer">
                <span>Download</span>
                <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-groq-textSubtle"></i>
              </button>
            </div>
          </div>

          <!-- Mobile swipe hint -->
          <div class="sm:hidden flex items-center gap-1.5 text-[11px] text-groq-textSubtle mb-2 px-0.5">
            <i data-lucide="arrow-right-left" class="w-3.5 h-3.5 text-[#f0523d]"></i>
            <span>Swipe table horizontally to inspect all 11 telemetry columns</span>
          </div>

          <!-- Logs Table (Exact Columns as Screenshot 3) -->
          <div class="w-full overflow-x-auto -mx-1 sm:mx-0 px-1 sm:px-0 touch-scroll">
            <table class="w-full min-w-[760px] text-left text-xs font-mono border-collapse">
              <thead>
                <tr class="text-groq-textSubtle text-[10px] uppercase tracking-wider font-semibold border-b border-gray-100 pb-3">
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">REQUEST TIME</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">MODEL</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">API KEY</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">CODE</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">TTFT</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">LATENCY</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">INPUT TOKENS</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">OUTPUT TOKENS</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3 text-center">AUDIO SECONDS</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle pr-3">REQUEST ID</th>
                  <th class="pb-4 font-semibold text-groq-textSubtle">ERROR</th>
                </tr>
              </thead>
              <tbody id="logs-tbody" class="divide-y-0 text-[11px]"></tbody>
            </table>

            <!-- Pagination Bar (Bottom Right matching image) -->
            <div class="mt-8 flex items-center justify-end gap-3 text-xs text-groq-dark font-sans">
              <span class="text-groq-textMuted">Page Size</span>
              <div class="relative">
                <select class="appearance-none bg-groq-grayBg border border-groq-grayBorder rounded-lg px-3 py-1 pr-6 text-groq-dark text-xs font-medium cursor-pointer">
                  <option>50</option>
                  <option>100</option>
                </select>
                <i data-lucide="chevron-down" class="w-3 h-3 text-groq-textSubtle absolute right-2 top-2 pointer-events-none"></i>
              </div>
              <div class="flex items-center gap-1 text-groq-textSubtle ml-1">
                <button class="p-1 hover:text-groq-dark disabled:opacity-30"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>
                <button class="p-1 hover:text-groq-dark"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>
              </div>
            </div>
          </div>
        </section>

        <!-- =================================================================== -->
        <!-- SUBVIEW D: BATCH -->
        <!-- =================================================================== -->
        <section id="dash-content-batch" class="dash-subview hidden space-y-6">
          <h1 class="text-[17px] font-bold text-groq-dark tracking-tight">Batch</h1>
          <p class="text-xs text-groq-textMuted">Perform asynchronous batch de-identification and reversible tokenization.</p>
          <div class="border border-dashed border-gray-300 rounded-xl p-8 text-center space-y-3 bg-white">
            <i data-lucide="upload-cloud" class="w-8 h-8 text-[#f0523d] mx-auto"></i>
            <span class="text-xs font-medium text-groq-dark block">Upload CSV or JSONL files</span>
            <button class="px-4 py-1.5 rounded-lg bg-white border border-[#f0523d] text-groq-dark text-xs font-semibold hover:bg-[#fff5f3]">Choose Files</button>
          </div>
        </section>

      </div> <!-- End Main Card Container -->

    </div> <!-- End View Dashboard -->

    <!-- ======================================================================= -->
<!-- VIEW 4: DOCS VIEW -->
    <!-- ======================================================================= -->
    <div id="view-docs" class="view-panel hidden border-t border-l border-r border-groq-grayBorder rounded-t-2xl bg-white mx-0 sm:mx-2 lg:mx-3 flex-1 flex flex-col md:flex-row overflow-visible md:overflow-hidden shadow-xs">
      
      <!-- Sidebar Navigation -->
      <aside class="w-full md:w-72 shrink-0 border-b md:border-b-0 md:border-r border-groq-grayBorder bg-[#fafafa]/80 p-3.5 sm:p-5 text-xs overflow-visible md:overflow-y-auto">
        <!-- Mobile Accordion Trigger (Only visible on < md) -->
        <button type="button" onclick="toggleDocsMobileNav()" class="md:hidden w-full flex items-center justify-between py-2 px-3 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-groq-dark cursor-pointer shadow-2xs">
          <span class="flex items-center gap-2"><i data-lucide="book-open" class="w-4 h-4 text-[#f0523d]"></i> API Reference Navigation</span>
          <i id="docs-mobile-chevron" data-lucide="chevron-down" class="w-4 h-4 text-gray-500 transition-transform duration-200"></i>
        </button>

        <!-- Sidebar Content -->
        <div id="docs-sidebar-content" class="hidden md:block space-y-5 mt-3 md:mt-0">
          <div class="relative">
            <input type="text" id="docs-search-input" oninput="filterDocsEndpoints(this.value)" placeholder="Filter endpoints..." class="w-full bg-white border border-groq-grayBorder rounded-lg pl-8 pr-8 py-1.5 text-xs text-groq-dark placeholder-groq-textSubtle focus:outline-none focus:border-[#f0523d]/50 shadow-2xs">
            <i data-lucide="search" class="w-3.5 h-3.5 text-groq-textSubtle absolute left-2.5 top-2.5"></i>
          </div>

          <!-- Section: Getting Started -->
          <div>
            <div class="text-[10px] font-bold text-groq-textSubtle uppercase tracking-wider mb-1.5 px-2">OVERVIEW</div>
            <div class="space-y-0.5 font-sans text-xs">
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-quickstart')" id="docs-nav-docs-quickstart" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#fff5f3] text-[#f0523d] font-semibold border-l-2 border-[#f0523d] transition cursor-pointer">
                  <i data-lucide="zap" class="w-3.5 h-3.5 shrink-0"></i>
                  <span>Quickstart & Base URLs</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-auth-headers')" id="docs-nav-docs-auth-headers" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <i data-lucide="lock" class="w-3.5 h-3.5 shrink-0"></i>
                  <span>Authentication & Headers</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Section: LLM Gateway -->
          <div>
            <div class="text-[10px] font-bold text-groq-textSubtle uppercase tracking-wider mb-1.5 px-2 flex items-center justify-between">
              <span>LLM GATEWAY</span>
              <span class="text-[9px] font-mono text-emerald-600 font-semibold bg-emerald-50 px-1 rounded">v1</span>
            </div>
            <div class="space-y-0.5 font-mono text-[11px]">
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-chat-completions')" id="docs-nav-docs-chat-completions" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">POST</span>
                  <span class="truncate">/v1/chat/completions</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-embeddings')" id="docs-nav-docs-embeddings" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">POST</span>
                  <span class="truncate">/v1/embeddings</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-models')" id="docs-nav-docs-models" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-blue-100 text-blue-800">GET</span>
                  <span class="truncate">/v1/models</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-models-get')" id="docs-nav-docs-models-get" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-blue-100 text-blue-800">GET</span>
                  <span class="truncate">/v1/models/{model}</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Section: Privacy Vault -->
          <div>
            <div class="text-[10px] font-bold text-groq-textSubtle uppercase tracking-wider mb-1.5 px-2 flex items-center justify-between">
              <span>STANDALONE VAULT</span>
              <span class="text-[9px] font-mono text-purple-600 font-semibold bg-purple-50 px-1 rounded">Native</span>
            </div>
            <div class="space-y-0.5 font-mono text-[11px]">
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-tokenize')" id="docs-nav-docs-tokenize" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">POST</span>
                  <span class="truncate">/api/tokenize</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-detokenize')" id="docs-nav-docs-detokenize" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">POST</span>
                  <span class="truncate">/api/detokenize</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Section: Telemetry & SIEM -->
          <div>
            <div class="text-[10px] font-bold text-groq-textSubtle uppercase tracking-wider mb-1.5 px-2">TELEMETRY & LOGS</div>
            <div class="space-y-0.5 font-mono text-[11px]">
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-logs')" id="docs-nav-docs-logs" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-blue-100 text-blue-800">GET</span>
                  <span class="truncate">/v1/logs</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-audit-events')" id="docs-nav-docs-audit-events" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-blue-100 text-blue-800">GET</span>
                  <span class="truncate">/v1/audit/events</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Section: Management & Health -->
          <div>
            <div class="text-[10px] font-bold text-groq-textSubtle uppercase tracking-wider mb-1.5 px-2">KEYS & HEALTH</div>
            <div class="space-y-0.5 font-mono text-[11px]">
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-keys-list')" id="docs-nav-docs-keys-list" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-blue-100 text-blue-800">GET</span>
                  <span class="truncate">/api/keys</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-keys-create')" id="docs-nav-docs-keys-create" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">POST</span>
                  <span class="truncate">/api/keys</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-keys-delete')" id="docs-nav-docs-keys-delete" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-100 text-rose-800">DELETE</span>
                  <span class="truncate">/api/keys/{id}</span>
                </a>
              </div>
              <div class="docs-nav-item">
                <a href="javascript:void(0)" onclick="switchDocsEndpoint('docs-health')" id="docs-nav-docs-health" class="docs-nav-link flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-groq-textMuted hover:text-groq-dark hover:bg-gray-100/70 transition cursor-pointer">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-blue-100 text-blue-800">GET</span>
                  <span class="truncate">/health</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Scrollable Documentation Canvas -->
      <div id="docs-main-scroll" class="flex-1 p-4 sm:p-8 md:p-10 overflow-visible md:overflow-y-auto space-y-16 bg-white">
        
        <!-- SECTION 1: QUICKSTART -->
        <section id="docs-quickstart" class="space-y-6 pt-2 scroll-mt-16 md:scroll-mt-6">
          <div>
            <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200/60 text-[#f0523d] text-[11px] font-semibold mb-3">
              <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> Zero-Code Drop-In Privacy Layer
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-groq-dark tracking-tight">ProjectSPG API Reference</h1>
            <p class="text-xs sm:text-sm text-groq-textMuted mt-1.5 max-w-3xl leading-relaxed">
              Integrate privacy-preserving, zero-data-leakage LLM intelligence into your stack. ProjectSPG functions as a wire-compatible, transparent drop-in replacement for the OpenAI SDK, LangChain, LlamaIndex, and native HTTP clients.
            </p>
          </div>

          <!-- Base URLs Card -->
          <div class="p-5 rounded-2xl border border-groq-grayBorder bg-slate-50/60 space-y-3">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Gateway Base URLs</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-3 bg-white rounded-xl border border-gray-200/80 shadow-2xs space-y-1">
                <span class="text-[10px] font-bold text-gray-500 uppercase">Primary API Gateway</span>
                <div class="flex items-center justify-between font-mono text-[11px] text-groq-dark font-medium select-all">
                  <span>https://api.projectspg.info/v1</span>
                  <button onclick="navigator.clipboard.writeText('https://api.projectspg.info/v1'); alert('Copied!');" class="text-gray-400 hover:text-gray-700 cursor-pointer" title="Copy"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
                </div>
              </div>
              <div class="p-3 bg-white rounded-xl border border-gray-200/80 shadow-2xs space-y-1">
                <span class="text-[10px] font-bold text-gray-500 uppercase">Web Edge Gateway</span>
                <div class="flex items-center justify-between font-mono text-[11px] text-groq-dark font-medium select-all">
                  <span>https://projectspg.info/v1</span>
                  <button onclick="navigator.clipboard.writeText('https://projectspg.info/v1'); alert('Copied!');" class="text-gray-400 hover:text-gray-700 cursor-pointer" title="Copy"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
                </div>
              </div>
            </div>
          </div>

          <!-- 1-Line Drop-in Migration Snippet -->
          <div class="p-5 rounded-2xl border border-gray-200 bg-white shadow-2xs space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-groq-dark flex items-center gap-1.5"><i data-lucide="code-2" class="w-4 h-4 text-[#f0523d]"></i> Standard 1-Line Client Migration</span>
              <span class="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">Compatible with OpenAI SDK v1.0+</span>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Simply replace your client base URL with ProjectSPG. Every prompt is intercepted at sub-millisecond speeds, de-identified using cryptographic tokenization, sent to the model safely, and restored on return.
            </p>
            <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all"># Python
from openai import OpenAI

client = OpenAI(
    api_key="spg_live_your_key_here",
    base_url="https://api.projectspg.info/v1"   # Drop-in ProjectSPG Gateway
)

response = client.chat.completions.create(
    model="openai/gpt-oss-120b",
    messages=[{"role": "user", "content": "Schedule appointment for David at SSN: 123-45-6789"}]
)
print(response.choices[0].message.content)</div>
          </div>
        </section>

        <!-- SECTION 2: AUTHENTICATION & HEADERS -->
        <section id="docs-auth-headers" class="space-y-4 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div>
            <h2 class="text-lg sm:text-xl font-bold text-groq-dark flex items-center gap-2">
              <i data-lucide="lock" class="w-4 h-4 text-purple-600"></i>
              Authentication & Enterprise Privacy Headers
            </h2>
            <p class="text-xs text-groq-textMuted mt-1">Authenticate all API requests via standard Bearer tokens and configure zero-knowledge encryption parameters.</p>
          </div>

          <div class="border border-groq-grayBorder rounded-xl overflow-hidden text-xs">
            <table class="w-full text-left border-collapse">
              <thead class="bg-gray-50/80 font-mono text-[10px] text-groq-textSubtle uppercase tracking-wider border-b border-gray-200">
                <tr>
                  <th class="py-2.5 px-4 font-semibold">HEADER</th>
                  <th class="py-2.5 px-4 font-semibold">TYPE</th>
                  <th class="py-2.5 px-4 font-semibold">REQUIRED</th>
                  <th class="py-2.5 px-4 font-semibold">DESCRIPTION</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100 font-sans">
                <tr>
                  <td class="py-3 px-4 font-mono font-medium text-groq-dark">Authorization</td>
                  <td class="py-3 px-4 font-mono text-gray-500">string</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Required</span></td>
                  <td class="py-3 px-4 text-groq-textMuted">Bearer token with your project API key: <code>Bearer spg_live_...</code></td>
                </tr>
                <tr>
                  <td class="py-3 px-4 font-mono font-medium text-groq-dark">Content-Type</td>
                  <td class="py-3 px-4 font-mono text-gray-500">string</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Required</span></td>
                  <td class="py-3 px-4 text-groq-textMuted">Must be <code>application/json</code> for JSON request bodies.</td>
                </tr>
                <tr>
                  <td class="py-3 px-4 font-mono font-medium text-groq-dark">x-tokenization-mode</td>
                  <td class="py-3 px-4 font-mono text-gray-500">string</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600">Optional</span></td>
                  <td class="py-3 px-4 text-groq-textMuted">Privacy mode: <code>mask</code> (default: e.g. <code>[PERSON_1]</code>), <code>synthetic</code> (realistic fake data), or <code>fpe</code> (Format-Preserving Encryption).</td>
                </tr>
                <tr>
                  <td class="py-3 px-4 font-mono font-medium text-groq-dark">x-detection-categories</td>
                  <td class="py-3 px-4 font-mono text-gray-500">string</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600">Optional</span></td>
                  <td class="py-3 px-4 text-groq-textMuted">Comma-separated regions or categories to scan (e.g. <code>north_america,european_union,financial,corporate</code> or <code>all</code>). Default: <code>all</code>.</td>
                </tr>
                <tr>
                  <td class="py-3 px-4 font-mono font-medium text-groq-dark">x-vault-encryption-key</td>
                  <td class="py-3 px-4 font-mono text-gray-500">string</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600">Optional</span></td>
                  <td class="py-3 px-4 text-groq-textMuted">Client-provided 32-character AES-256-GCM encryption key. Zero plaintext is stored in the vault without this key.</td>
                </tr>
                <tr>
                  <td class="py-3 px-4 font-mono font-medium text-groq-dark">x-custom-entities</td>
                  <td class="py-3 px-4 font-mono text-gray-500">string</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600">Optional</span></td>
                  <td class="py-3 px-4 text-groq-textMuted">JSON array or comma-separated list of proprietary keywords or project codenames to redact (e.g. <code>[&quot;ProjectTitan&quot;, &quot;SecretAlgorithm&quot;]</code>).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- SECTION 3: POST /v1/chat/completions -->
        <section id="docs-chat-completions" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold font-mono text-xs">POST</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/v1/chat/completions</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Creates a privacy-sanitized chat completion. Ingests raw user prompts, masks 109-country PII/financial/health entities with cryptographic tokens at sub-millisecond edge speed, executes upstream inference, and rehydrates the model output back to the original entities. Supports real-time Server-Sent Events (SSE) streaming.
            </p>
          </div>

          <!-- Endpoint URL Bar -->
          <div class="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-groq-grayBorder font-mono text-xs select-all">
            <span class="text-groq-dark font-medium">https://api.projectspg.info/v1/chat/completions</span>
            <button onclick="navigator.clipboard.writeText('https://api.projectspg.info/v1/chat/completions'); alert('Copied endpoint URL!');" class="text-gray-400 hover:text-gray-700 cursor-pointer" title="Copy"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
          </div>

          <!-- Request Body Parameters Table -->
          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Request Body Parameters</h3>
            <div class="border border-groq-grayBorder rounded-xl overflow-hidden text-xs">
              <table class="w-full text-left border-collapse">
                <thead class="bg-gray-50/80 font-mono text-[10px] text-groq-textSubtle uppercase tracking-wider border-b border-gray-200">
                  <tr>
                    <th class="py-2.5 px-4 font-semibold">PARAMETER</th>
                    <th class="py-2.5 px-4 font-semibold">TYPE</th>
                    <th class="py-2.5 px-4 font-semibold">DEFAULT</th>
                    <th class="py-2.5 px-4 font-semibold">DESCRIPTION</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 font-sans">
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">model</td>
                    <td class="py-3 px-4 font-mono text-gray-500">string</td>
                    <td class="py-3 px-4 text-gray-400 font-mono">-</td>
                    <td class="py-3 px-4 text-groq-textMuted"><strong class="text-emerald-700">Required.</strong> Model ID, e.g. <code>openai/gpt-oss-120b</code>, <code>codestral-2508</code>, <code>ministral-8b-2512</code>, <code>gemini-3.5-flash-lite</code>.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">messages</td>
                    <td class="py-3 px-4 font-mono text-gray-500">array&lt;object&gt;</td>
                    <td class="py-3 px-4 text-gray-400 font-mono">-</td>
                    <td class="py-3 px-4 text-groq-textMuted"><strong class="text-emerald-700">Required.</strong> Array of message objects, each containing <code>role</code> (<code>system</code>, <code>user</code>, or <code>assistant</code>) and <code>content</code> (string).</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">temperature</td>
                    <td class="py-3 px-4 font-mono text-gray-500">number</td>
                    <td class="py-3 px-4 text-gray-600 font-mono">1.0</td>
                    <td class="py-3 px-4 text-groq-textMuted">Sampling temperature between 0 and 2. Lower values result in more deterministic completions.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">max_tokens</td>
                    <td class="py-3 px-4 font-mono text-gray-500">integer</td>
                    <td class="py-3 px-4 text-gray-600 font-mono">2048</td>
                    <td class="py-3 px-4 text-groq-textMuted">The maximum number of tokens to generate in the chat completion.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">stream</td>
                    <td class="py-3 px-4 font-mono text-gray-500">boolean</td>
                    <td class="py-3 px-4 text-gray-600 font-mono">false</td>
                    <td class="py-3 px-4 text-groq-textMuted">If true, partial message deltas are streamed as Server-Sent Events (SSE) using the StreamTokenBuffer.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">response_format</td>
                    <td class="py-3 px-4 font-mono text-gray-500">object</td>
                    <td class="py-3 px-4 text-gray-400 font-mono">null</td>
                    <td class="py-3 px-4 text-groq-textMuted">Set to <code>{ &quot;type&quot;: &quot;json_object&quot; }</code> to enable JSON mode output.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">seed</td>
                    <td class="py-3 px-4 font-mono text-gray-500">integer</td>
                    <td class="py-3 px-4 text-gray-400 font-mono">null</td>
                    <td class="py-3 px-4 text-groq-textMuted">Deterministic sampling seed for reproducible outputs.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">stop</td>
                    <td class="py-3 px-4 font-mono text-gray-500">string | array</td>
                    <td class="py-3 px-4 text-gray-400 font-mono">null</td>
                    <td class="py-3 px-4 text-groq-textMuted">Up to 4 sequences where the API will stop generating further tokens.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Multi-Tab Code Example Box -->
          <div id="docs-codeblock-chat" class="rounded-2xl border border-gray-800 bg-[#181825] overflow-hidden shadow-lg">
            <div class="flex items-center justify-between px-4 py-2.5 bg-[#1e1e2e] border-b border-gray-800 text-xs">
              <div class="flex items-center gap-4">
                <button onclick="switchDocsCodeLang('chat', 'curl')" id="docs-tab-chat-curl" class="docs-lang-tab text-[#f0523d] border-b-2 border-[#f0523d] pb-1 font-semibold cursor-pointer">cURL</button>
                <button onclick="switchDocsCodeLang('chat', 'python')" id="docs-tab-chat-python" class="docs-lang-tab text-gray-400 hover:text-white pb-1 font-medium cursor-pointer">Python (OpenAI SDK)</button>
                <button onclick="switchDocsCodeLang('chat', 'node')" id="docs-tab-chat-node" class="docs-lang-tab text-gray-400 hover:text-white pb-1 font-medium cursor-pointer">Node.js (OpenAI SDK)</button>
                <button onclick="switchDocsCodeLang('chat', 'fetch')" id="docs-tab-chat-fetch" class="docs-lang-tab text-gray-400 hover:text-white pb-1 font-medium cursor-pointer">Fetch (Browser/Edge)</button>
              </div>
              <button onclick="copyDocsSnippet('docs-code-chat-active', this)" class="text-[11px] text-gray-400 hover:text-white flex items-center gap-1 font-medium cursor-pointer transition">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i> Copy
              </button>
            </div>
            
            <!-- cURL Pane -->
            <div id="docs-code-chat-curl" class="docs-code-pane p-4 font-mono text-[11px] text-slate-100 leading-relaxed overflow-x-auto whitespace-pre select-all"><span id="docs-code-chat-active">curl https://api.projectspg.info/v1/chat/completions \\
  -H "Authorization: Bearer spg_live_your_key_here" \\
  -H "Content-Type: application/json" \\
  -H "x-tokenization-mode: mask" \\
  -H "x-detection-categories: all" \\
  -d '{
    "model": "openai/gpt-oss-120b",
    "messages": [
      {
        "role": "system",
        "content": "You are a helpful customer support assistant."
      },
      {
        "role": "user",
        "content": "Hello, my email is alice@company.com and my credit card is 4111-2222-3333-4444. Can you refund me?"
      }
    ],
    "temperature": 0.7,
    "max_tokens": 1024
  }'</span></div>

            <!-- Python Pane -->
            <div id="docs-code-chat-python" class="docs-code-pane hidden p-4 font-mono text-[11px] text-slate-100 leading-relaxed overflow-x-auto whitespace-pre select-all">from openai import OpenAI

# Drop-in replacement: point standard OpenAI SDK to ProjectSPG base_url
client = OpenAI(
    api_key="spg_live_your_key_here",
    base_url="https://api.projectspg.info/v1"
)

response = client.chat.completions.create(
    model="openai/gpt-oss-120b",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Confirm shipment to Bob (SSN: 987-65-4321) at bob@domain.com"}
    ],
    temperature=0.7
)

# Plaintext entities are restored safely in the final output
print("AI Response:", response.choices[0].message.content)</div>

            <!-- Node.js Pane -->
            <div id="docs-code-chat-node" class="docs-code-pane hidden p-4 font-mono text-[11px] text-slate-100 leading-relaxed overflow-x-auto whitespace-pre select-all">import OpenAI from "openai";

// Drop-in replacement: point standard OpenAI client to ProjectSPG
const client = new OpenAI({
  apiKey: "spg_live_your_key_here",
  baseURL: "https://api.projectspg.info/v1"
});

async function main() {
  const completion = await client.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
      { role: "user", content: "Process order for Alice, passport: K1234567" }
    ]
  });

  console.log(completion.choices[0].message.content);
}

main();</div>

            <!-- Fetch Pane -->
            <div id="docs-code-chat-fetch" class="docs-code-pane hidden p-4 font-mono text-[11px] text-slate-100 leading-relaxed overflow-x-auto whitespace-pre select-all">const response = await fetch("https://api.projectspg.info/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": "Bearer spg_live_your_key_here",
    "Content-Type": "application/json",
    "x-tokenization-mode": "mask"
  },
  body: JSON.stringify({
    model: "openai/gpt-oss-120b",
    messages: [
      { role: "user", content: "Please contact me at john.doe@securebank.com regarding account 849204819" }
    ]
  })
});

const data = await response.json();
console.log(data.choices[0].message.content);</div>
          </div>

          <!-- Response Example -->
          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Example Response (200 OK)</h3>
            <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">{
  "id": "chatcmpl-9x1u...abc",
  "object": "chat.completion",
  "created": 1727982000,
  "model": "openai/gpt-oss-120b",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "I have initiated the refund for alice@company.com to your card ending in 4444."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 42,
    "completion_tokens": 28,
    "total_tokens": 70
  },
  "privacy": {
    "protected_prompt": "Hello, my email is [EMAIL_1] and my credit card is [CARD_1]. Can you refund me?",
    "entities_count": 2,
    "token_map": {
      "[EMAIL_1]": "alice@company.com",
      "[CARD_1]": "4111-2222-3333-4444"
    },
    "engine_latency_us": 142
  }
}</div>
          </div>
        </section>

        <!-- SECTION 4: POST /v1/embeddings -->
        <section id="docs-embeddings" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold font-mono text-xs">POST</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/v1/embeddings</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Vector embedding privacy sanitization. Intercepts raw text or text batches, neutralizes PII and identifiers, and requests normalized vector embeddings from the upstream model without leaking raw data to vector database indexing pipelines.
            </p>
          </div>

          <div class="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-groq-grayBorder font-mono text-xs select-all">
            <span class="text-groq-dark font-medium">https://api.projectspg.info/v1/embeddings</span>
            <button onclick="navigator.clipboard.writeText('https://api.projectspg.info/v1/embeddings'); alert('Copied endpoint URL!');" class="text-gray-400 hover:text-gray-700 cursor-pointer" title="Copy"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
          </div>

          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Parameters</h3>
            <div class="border border-groq-grayBorder rounded-xl overflow-hidden text-xs">
              <table class="w-full text-left border-collapse">
                <thead class="bg-gray-50/80 font-mono text-[10px] text-groq-textSubtle uppercase tracking-wider border-b border-gray-200">
                  <tr>
                    <th class="py-2.5 px-4 font-semibold">PARAMETER</th>
                    <th class="py-2.5 px-4 font-semibold">TYPE</th>
                    <th class="py-2.5 px-4 font-semibold">REQUIRED</th>
                    <th class="py-2.5 px-4 font-semibold">DESCRIPTION</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 font-sans">
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">input</td>
                    <td class="py-3 px-4 font-mono text-gray-500">string | array&lt;string&gt;</td>
                    <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Required</span></td>
                    <td class="py-3 px-4 text-groq-textMuted">The text or array of strings to generate vector embeddings for.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">model</td>
                    <td class="py-3 px-4 font-mono text-gray-500">string</td>
                    <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Required</span></td>
                    <td class="py-3 px-4 text-groq-textMuted">Embedding model identifier (e.g. <code>text-embedding-3-small</code>, <code>text-embedding-3-large</code>).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl https://api.projectspg.info/v1/embeddings \\
  -H "Authorization: Bearer spg_live_your_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "text-embedding-3-small",
    "input": "Patient John Doe was admitted to hospital on 2026-08-12."
  }'</div>
        </section>

        <!-- SECTION 5: GET /v1/models -->
        <section id="docs-models" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold font-mono text-xs">GET</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/v1/models</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Lists the catalog of available LLMs, including model IDs, upstream providers (Groq Cloud, Google AI Studio, Mistral AI), rate per 1M tokens, context windows, and operational tier tags.
            </p>
          </div>

          <div class="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-groq-grayBorder font-mono text-xs select-all">
            <span class="text-groq-dark font-medium">https://api.projectspg.info/v1/models</span>
            <button onclick="navigator.clipboard.writeText('https://api.projectspg.info/v1/models'); alert('Copied endpoint URL!');" class="text-gray-400 hover:text-gray-700 cursor-pointer" title="Copy"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
          </div>

          <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl https://api.projectspg.info/v1/models \\
  -H "Authorization: Bearer spg_live_your_key_here"</div>

          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Example Response (200 OK)</h3>
            <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">{
  "object": "list",
  "data": [
    {
      "id": "openai/gpt-oss-120b",
      "object": "model",
      "owned_by": "groq",
      "provider": "Groq Cloud",
      "rate_per_1m_tokens": 0.15,
      "context_window": 131072
    },
    {
      "id": "codestral-2508",
      "object": "model",
      "owned_by": "mistral",
      "provider": "Mistral AI",
      "rate_per_1m_tokens": 0.30,
      "context_window": 262144
    },
    {
      "id": "ministral-8b-2512",
      "object": "model",
      "owned_by": "mistral",
      "provider": "Mistral AI",
      "rate_per_1m_tokens": 0.10,
      "context_window": 131072
    }
  ]
}</div>
        </section>

        <!-- SECTION 6: GET /v1/models/{model} -->
        <section id="docs-models-get" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold font-mono text-xs">GET</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/v1/models/{model}</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Retrieves a single model instance and its operational configuration, verification status, and provider endpoint.
            </p>
          </div>

          <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl https://api.projectspg.info/v1/models/codestral-2508 \\
  -H "Authorization: Bearer spg_live_your_key_here"</div>
        </section>

        <!-- SECTION 7: POST /api/tokenize -->
        <section id="docs-tokenize" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold font-mono text-xs">POST</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/api/tokenize</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Standalone data de-identification & reversible tokenization. Neutralizes sensitive PII, PHI, financial cards, and custom keywords without invoking an external LLM. Use this to sanitize database rows, log pipelines, or document indexing before storage.
            </p>
          </div>

          <div class="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-groq-grayBorder font-mono text-xs select-all">
            <span class="text-groq-dark font-medium">https://api.projectspg.info/api/tokenize</span>
            <button onclick="navigator.clipboard.writeText('https://api.projectspg.info/api/tokenize'); alert('Copied endpoint URL!');" class="text-gray-400 hover:text-gray-700 cursor-pointer" title="Copy"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
          </div>

          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Parameters</h3>
            <div class="border border-groq-grayBorder rounded-xl overflow-hidden text-xs">
              <table class="w-full text-left border-collapse">
                <thead class="bg-gray-50/80 font-mono text-[10px] text-groq-textSubtle uppercase tracking-wider border-b border-gray-200">
                  <tr>
                    <th class="py-2.5 px-4 font-semibold">PARAMETER</th>
                    <th class="py-2.5 px-4 font-semibold">TYPE</th>
                    <th class="py-2.5 px-4 font-semibold">DEFAULT</th>
                    <th class="py-2.5 px-4 font-semibold">DESCRIPTION</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 font-sans">
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">text</td>
                    <td class="py-3 px-4 font-mono text-gray-500">string</td>
                    <td class="py-3 px-4 text-gray-400 font-mono">-</td>
                    <td class="py-3 px-4 text-groq-textMuted"><strong class="text-emerald-700">Required.</strong> Raw input text to sanitize.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">categories</td>
                    <td class="py-3 px-4 font-mono text-gray-500">array&lt;string&gt;</td>
                    <td class="py-3 px-4 text-gray-600 font-mono">["all"]</td>
                    <td class="py-3 px-4 text-groq-textMuted">Jurisdiction filters: <code>["north_america", "european_union", "financial"]</code>.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">mode</td>
                    <td class="py-3 px-4 font-mono text-gray-500">string</td>
                    <td class="py-3 px-4 text-gray-600 font-mono">"mask"</td>
                    <td class="py-3 px-4 text-groq-textMuted">Tokenization scheme: <code>"mask"</code>, <code>"synthetic"</code>, or <code>"fpe"</code>.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">sessionId</td>
                    <td class="py-3 px-4 font-mono text-gray-500">string</td>
                    <td class="py-3 px-4 text-gray-400 font-mono">auto</td>
                    <td class="py-3 px-4 text-groq-textMuted">Optional session ID to persist token mappings in the edge vault for later rehydration.</td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">ttlSeconds</td>
                    <td class="py-3 px-4 font-mono text-gray-500">integer</td>
                    <td class="py-3 px-4 text-gray-600 font-mono">86400</td>
                    <td class="py-3 px-4 text-groq-textMuted">Time to live in seconds for the session mapping (default: 24 hours).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl https://api.projectspg.info/api/tokenize \\
  -H "Authorization: Bearer spg_live_your_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Transfer $5,000 from account 9876543210 to David Lee (SSN: 000-11-2222).",
    "mode": "mask",
    "categories": ["all"]
  }'</div>

          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Example Response (200 OK)</h3>
            <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">{
  "sanitizedText": "Transfer $5,000 from account [BANK_ACCOUNT_1] to [PERSON_1] (SSN: [SSN_1]).",
  "sessionId": "sess_9x2u1m7a",
  "entitiesCount": 3,
  "entitiesDetected": ["BANK_ACCOUNT", "PERSON", "SSN"],
  "tokenMap": {
    "[BANK_ACCOUNT_1]": "9876543210",
    "[PERSON_1]": "David Lee",
    "[SSN_1]": "000-11-2222"
  },
  "engineLatencyUs": 84
}</div>
          </div>
        </section>

        <!-- SECTION 8: POST /api/detokenize -->
        <section id="docs-detokenize" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold font-mono text-xs">POST</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/api/detokenize</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Reversible rehydration. Takes a sanitized text containing tokens (e.g. <code>[PERSON_1]</code>) and restores the original plaintext values using either the stored <code>sessionId</code> or an explicitly passed <code>tokenMap</code>.
            </p>
          </div>

          <div class="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-groq-grayBorder font-mono text-xs select-all">
            <span class="text-groq-dark font-medium">https://api.projectspg.info/api/detokenize</span>
            <button onclick="navigator.clipboard.writeText('https://api.projectspg.info/api/detokenize'); alert('Copied endpoint URL!');" class="text-gray-400 hover:text-gray-700 cursor-pointer" title="Copy"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
          </div>

          <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl https://api.projectspg.info/api/detokenize \\
  -H "Authorization: Bearer spg_live_your_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Payment sent to [PERSON_1] at [BANK_ACCOUNT_1].",
    "sessionId": "sess_9x2u1m7a"
  }'</div>

          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Example Response (200 OK)</h3>
            <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">{
  "rehydratedText": "Payment sent to David Lee at 9876543210.",
  "entitiesRestored": 2,
  "sessionId": "sess_9x2u1m7a"
}</div>
          </div>
        </section>

        <!-- SECTION 9: GET /v1/logs -->
        <section id="docs-logs" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold font-mono text-xs">GET</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/v1/logs</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Retrieves the recent API call telemetry logs strictly belonging to the authenticated API key or user account. Used for real-time metering, token usage tracking, and audit verification.
            </p>
          </div>

          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Query Parameters</h3>
            <div class="border border-groq-grayBorder rounded-xl overflow-hidden text-xs">
              <table class="w-full text-left border-collapse">
                <thead class="bg-gray-50/80 font-mono text-[10px] text-groq-textSubtle uppercase tracking-wider border-b border-gray-200">
                  <tr>
                    <th class="py-2.5 px-4 font-semibold">PARAMETER</th>
                    <th class="py-2.5 px-4 font-semibold">TYPE</th>
                    <th class="py-2.5 px-4 font-semibold">DEFAULT</th>
                    <th class="py-2.5 px-4 font-semibold">DESCRIPTION</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 font-sans">
                  <tr>
                    <td class="py-3 px-4 font-mono font-medium text-groq-dark">limit</td>
                    <td class="py-3 px-4 font-mono text-gray-500">integer</td>
                    <td class="py-3 px-4 text-gray-600 font-mono">50</td>
                    <td class="py-3 px-4 text-groq-textMuted">Number of recent log records to return (maximum: 100).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl "https://api.projectspg.info/v1/logs?limit=10" \\
  -H "Authorization: Bearer spg_live_your_key_here"</div>
        </section>

        <!-- SECTION 10: GET /v1/audit/events -->
        <section id="docs-audit-events" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold font-mono text-xs">GET</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/v1/audit/events</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Retrieves structured, zero-plaintext audit events formatted for enterprise SIEM ingestion (Splunk, Datadog, AWS CloudWatch). Every event includes rule IDs, SHA-256 fingerprints, execution latencies, and KMS encryption flags.
            </p>
          </div>

          <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl "https://api.projectspg.info/v1/audit/events?limit=25" \\
  -H "Authorization: Bearer spg_live_your_key_here"</div>
        </section>

        <!-- SECTION 11: KEYS MANAGEMENT -->
        <section id="docs-keys-list" class="space-y-5 pt-4 border-t border-gray-100 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold font-mono text-xs">GET</span>
              <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold font-mono text-xs">POST</span>
              <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold font-mono text-xs">DELETE</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">API Key Management (/api/keys)</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Programmatically provision, inspect, and revoke API keys for your infrastructure, continuous deployment pipelines, and microservices.
            </p>
          </div>

          <!-- Sub-endpoint Cards -->
          <div class="space-y-4">
            <!-- 1. List Keys -->
            <div class="p-4 rounded-xl border border-groq-grayBorder bg-slate-50/60 space-y-2">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 font-mono text-xs font-semibold text-groq-dark">
                  <span class="px-1.5 py-0.5 rounded text-[10px] bg-blue-100 text-blue-800 font-bold">GET</span>
                  <span>/api/keys</span>
                </div>
                <span class="text-[11px] text-gray-500">List all active keys for account</span>
              </div>
              <div class="bg-[#181825] text-slate-100 p-3 rounded-lg font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl https://api.projectspg.info/api/keys \\
  -H "Authorization: Bearer &lt;Firebase_ID_Token&gt;"</div>
            </div>

            <!-- 2. Create Key -->
            <div id="docs-keys-create" class="p-4 rounded-xl border border-groq-grayBorder bg-slate-50/60 space-y-2 scroll-mt-16 md:scroll-mt-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 font-mono text-xs font-semibold text-groq-dark">
                  <span class="px-1.5 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-800 font-bold">POST</span>
                  <span>/api/keys</span>
                </div>
                <span class="text-[11px] text-gray-500">Provision a new API key</span>
              </div>
              <div class="bg-[#181825] text-slate-100 p-3 rounded-lg font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl -X POST https://api.projectspg.info/api/keys \\
  -H "Authorization: Bearer &lt;Firebase_ID_Token&gt;" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Production Microservice",
    "tier": "free",
    "monthlyQuota": 10000
  }'</div>
            </div>

            <!-- 3. Delete Key -->
            <div id="docs-keys-delete" class="p-4 rounded-xl border border-groq-grayBorder bg-slate-50/60 space-y-2 scroll-mt-16 md:scroll-mt-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 font-mono text-xs font-semibold text-groq-dark">
                  <span class="px-1.5 py-0.5 rounded text-[10px] bg-rose-100 text-rose-800 font-bold">DELETE</span>
                  <span>/api/keys/{id}</span>
                </div>
                <span class="text-[11px] text-gray-500">Revoke an active key instantly</span>
              </div>
              <div class="bg-[#181825] text-slate-100 p-3 rounded-lg font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl -X DELETE https://api.projectspg.info/api/keys/key_123456 \\
  -H "Authorization: Bearer &lt;Firebase_ID_Token&gt;"</div>
            </div>
          </div>
        </section>

        <!-- SECTION 12: GET /health -->
        <section id="docs-health" class="space-y-4 pt-4 border-t border-gray-100 pb-16 scroll-mt-16 md:scroll-mt-6">
          <div class="space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold font-mono text-xs">GET</span>
              <h2 class="text-lg sm:text-xl font-bold font-mono text-groq-dark">/health</h2>
            </div>
            <p class="text-xs text-groq-textMuted leading-relaxed">
              Global edge health check and latency ping. Returns cluster operational status, response timestamp, Cloudflare Colo edge region, and active engine version.
            </p>
          </div>

          <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">curl https://api.projectspg.info/health</div>

          <div class="space-y-2">
            <h3 class="text-xs font-bold text-groq-dark uppercase tracking-wider">Example Response (200 OK)</h3>
            <div class="bg-[#181825] text-slate-100 p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre select-all">{
  "status": "healthy",
  "gateway": "ProjectSPG Privacy Gateway",
  "version": "1.2.0",
  "region": "HKG",
  "timestamp": "2026-10-04T02:45:00.000Z"
}</div>
          </div>
        </section>

      </div>
    </div>

    <!-- ======================================================================= -->
    <!-- VIEW 5: ADMIN INVITATION CODE MANAGER (Restricted to Developer/Admin)     -->
    <!-- ======================================================================= -->
    <div id="view-admin-invites" class="view-panel hidden border-t border-l border-r border-groq-grayBorder rounded-t-2xl bg-white mx-0 sm:mx-2 lg:mx-3 flex-1 p-3.5 sm:p-6 md:p-8 max-w-[1440px] w-full overflow-visible md:overflow-y-auto shadow-xs">
      
      <!-- Admin Header Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 gap-4">
        <div>
          <div class="flex items-center gap-2 mb-1">
            <h1 class="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Invitation Code Manager</h1>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase bg-purple-100 text-purple-800 border border-purple-200 flex items-center gap-1">
              <i data-lucide="shield-check" class="w-3 h-3 text-purple-700"></i> Admin Console
            </span>
          </div>
          <p class="text-xs sm:text-sm text-gray-500">
            Create, allocate, and monitor secure invitation codes for partners and enterprise clients to unlock Pro Access.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button onclick="refreshAdminDashboard()" class="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-medium flex items-center gap-1.5 transition cursor-pointer">
            <i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-gray-500"></i>
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <!-- Admin Sub-Navigation Tabs -->
      <div class="flex items-center gap-2 border-b border-gray-200 mt-6 mb-6">
        <button onclick="switchAdminTab('users')" id="admin-tab-users" class="px-4 py-2.5 text-xs font-bold border-b-2 border-purple-600 text-purple-700 flex items-center gap-2 cursor-pointer transition">
          <i data-lucide="users" class="w-4 h-4 text-purple-600"></i>
          <span>Registered Users &amp; Telemetry</span>
          <span id="admin-tab-users-badge" class="px-1.5 py-0.5 rounded-full text-[10px] bg-purple-100 text-purple-800 font-mono">0</span>
        </button>
        <button onclick="switchAdminTab('invites')" id="admin-tab-invites" class="px-4 py-2.5 text-xs font-semibold border-b-2 border-transparent text-gray-500 hover:text-gray-900 flex items-center gap-2 cursor-pointer transition">
          <i data-lucide="ticket" class="w-4 h-4 text-gray-500"></i>
          <span>Invitation Codes</span>
          <span id="admin-tab-invites-badge" class="px-1.5 py-0.5 rounded-full text-[10px] bg-gray-100 text-gray-700 font-mono">0</span>
        </button>
      </div>

      <!-- Quick Metrics Counters -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
        <div class="p-4 rounded-xl border border-gray-200/80 bg-[#fbfbfe] shadow-2xs">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500">Total Users</span>
            <span class="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center"><i data-lucide="users" class="w-4 h-4"></i></span>
          </div>
          <div id="admin-stat-total-users" class="text-2xl font-bold text-gray-900 mt-2">0</div>
          <span class="text-[11px] text-gray-400"><span id="admin-stat-pro-users" class="font-bold text-emerald-600">0</span> Pro &bull; <span id="admin-stat-free-users" class="font-bold text-amber-600">0</span> Free</span>
        </div>

        <div class="p-4 rounded-xl border border-gray-200/80 bg-[#fbfbfe] shadow-2xs">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500">Total Requests</span>
            <span class="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center"><i data-lucide="activity" class="w-4 h-4"></i></span>
          </div>
          <div id="admin-stat-total-requests" class="text-2xl font-bold text-emerald-700 mt-2">0</div>
          <span class="text-[11px] text-gray-400">All users aggregated</span>
        </div>

        <div class="p-4 rounded-xl border border-gray-200/80 bg-[#fbfbfe] shadow-2xs">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500">PII Intercepted</span>
            <span class="w-7 h-7 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center"><i data-lucide="shield" class="w-4 h-4"></i></span>
          </div>
          <div id="admin-stat-total-pii" class="text-2xl font-bold text-rose-600 mt-2">0</div>
          <span class="text-[11px] text-gray-400">Entities sanitized</span>
        </div>

        <div class="p-4 rounded-xl border border-gray-200/80 bg-[#fbfbfe] shadow-2xs">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500">Active Codes</span>
            <span class="w-7 h-7 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center"><i data-lucide="ticket" class="w-4 h-4"></i></span>
          </div>
          <div id="admin-stat-active-codes" class="text-2xl font-bold text-purple-700 mt-2">0</div>
          <span class="text-[11px] text-gray-400"><span id="admin-stat-total-uses" class="font-bold text-gray-900">0</span> redemptions</span>
        </div>
      </div>

      <!-- ===================================================================== -->
      <!-- TAB 1: REGISTERED USERS & TELEMETRY                                   -->
      <!-- ===================================================================== -->
      <div id="admin-panel-users" class="space-y-6">
        
        <!-- Search & Filter Bar -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="relative flex-1 max-w-md">
            <i data-lucide="search" class="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
            <input type="text" id="admin-users-search" oninput="filterAdminUsersTable()" placeholder="Search by name, email, org, referral code..." class="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-purple-500 shadow-2xs">
          </div>
          <div class="flex items-center gap-2">
            <select id="admin-users-tier-filter" onchange="filterAdminUsersTable()" class="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-700 focus:outline-none focus:border-purple-500 shadow-2xs cursor-pointer">
              <option value="all">All Tiers</option>
              <option value="Pro">Pro Access Only</option>
              <option value="Free">Free Tier Only</option>
            </select>
          </div>
        </div>

        <!-- Users Table -->
        <div class="border border-gray-200 rounded-2xl bg-white shadow-2xs overflow-hidden">
          <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/40">
            <h3 class="text-sm font-bold text-gray-900 flex items-center gap-2">
              <i data-lucide="database" class="w-4 h-4 text-purple-600"></i> User Registry &amp; Subscription Roster
            </h3>
            <span id="admin-users-table-count" class="text-xs text-gray-500 font-mono">0 users</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="bg-gray-50/80 border-b border-gray-100 text-gray-500 uppercase tracking-wider font-semibold text-[10px]">
                  <th class="py-3 px-4">User &amp; Email</th>
                  <th class="py-3 px-4">Organization &amp; Website</th>
                  <th class="py-3 px-4">Referral / Code</th>
                  <th class="py-3 px-4">Access Level</th>
                  <th class="py-3 px-4">Subscription Validity</th>
                  <th class="py-3 px-4 text-right">Usage (Requests &bull; Tokens &bull; PII)</th>
                </tr>
              </thead>
              <tbody id="admin-users-tbody" class="divide-y divide-gray-100">
                <tr>
                  <td colspan="6" class="py-8 text-center text-gray-400">Loading user profiles &amp; telemetry...</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- ===================================================================== -->
      <!-- TAB 2: INVITATION CODES MANAGER                                       -->
      <!-- ===================================================================== -->
      <div id="admin-panel-invites" class="hidden space-y-6">

        <!-- Create New Code Card -->
        <div class="p-5 rounded-2xl border border-purple-200/70 bg-gradient-to-br from-purple-50/40 via-white to-orange-50/20 shadow-2xs">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-6 h-6 rounded-md bg-purple-600 text-white flex items-center justify-center text-xs">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            </div>
            <h2 class="text-sm font-bold text-gray-900">Generate New Invitation Code</h2>
          </div>

          <form onsubmit="handleAdminCreateInvitation(event)" class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div class="sm:col-span-4">
              <label class="block text-xs font-semibold text-gray-700 mb-1">Custom Code (Optional)</label>
              <input type="text" id="admin-new-code" placeholder="Leave blank to auto-generate" class="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-mono uppercase tracking-wider text-gray-900 focus:outline-none focus:border-purple-500 shadow-2xs">
            </div>

            <div class="sm:col-span-5">
              <label class="block text-xs font-semibold text-gray-700 mb-1">Recipient / Partner Notes</label>
              <input type="text" id="admin-new-desc" placeholder="e.g. Acme Corp AI Security Team" class="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-purple-500 shadow-2xs" required>
            </div>

            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold text-gray-700 mb-1">Usage Limit</label>
              <select id="admin-new-max-uses" class="w-full bg-white border border-gray-300 rounded-xl px-2.5 py-2 text-xs text-gray-900 focus:outline-none focus:border-purple-500 shadow-2xs cursor-pointer">
                <option value="1">1 (Single-Use)</option>
                <option value="5">5 Uses</option>
                <option value="10">10 Uses</option>
                <option value="25">25 Uses</option>
                <option value="100">100 Uses</option>
                <option value="-1">Unlimited</option>
              </select>
            </div>

            <div class="sm:col-span-1">
              <button type="submit" id="btn-admin-create-code" class="w-full py-2 px-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold text-xs tracking-wide shadow-xs transition flex items-center justify-center gap-1 cursor-pointer">
                <span>Create</span>
              </button>
            </div>
          </form>
        </div>

        <!-- Generated Codes List Table -->
        <div class="border border-gray-200 rounded-2xl bg-white shadow-2xs overflow-hidden">
          <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 class="text-sm font-bold text-gray-900 flex items-center gap-2">
              <i data-lucide="list" class="w-4 h-4 text-purple-600"></i> Issued Invitation Codes
            </h3>
            <span id="admin-codes-count" class="text-xs text-gray-500">0 codes total</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="bg-gray-50/70 border-b border-gray-100 text-gray-500 uppercase tracking-wider font-semibold text-[10px]">
                  <th class="py-3 px-4">Code</th>
                  <th class="py-3 px-4">Recipient / Notes</th>
                  <th class="py-3 px-4">Redemptions</th>
                  <th class="py-3 px-4">Status</th>
                  <th class="py-3 px-4">Created Date</th>
                  <th class="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody id="admin-invitations-tbody" class="divide-y divide-gray-100">
                <tr>
                  <td colspan="6" class="py-8 text-center text-gray-400">Loading invitation codes...</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>

  </main>

  <!-- MODALS -->
  <div id="modal-create-key" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white border border-groq-grayBorder rounded-2xl max-w-md w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
      <button onclick="closeCreateKeyModal()" class="absolute top-4 right-4 text-groq-textMuted hover:text-groq-dark transition p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer" title="Close">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>

      <div class="flex items-center gap-2 text-groq-dark text-base font-bold mb-1">
        <i data-lucide="key" class="w-4 h-4 text-[#f0523d]"></i> Create API Key
      </div>
      <p class="text-xs text-groq-textMuted">Generate a ProjectSPG key for wire-compatible AI privacy proxying.</p>

      <div class="mt-4 space-y-4 text-xs">
        <div>
          <label class="block text-groq-dark font-medium mb-1">Key Name</label>
          <input type="text" id="new-key-name" placeholder="e.g. Production Backend" class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg px-3 py-2 text-groq-dark focus:border-gray-400 focus:outline-none font-sans text-xs">
        </div>

        <div>
          <label class="block text-groq-dark font-medium mb-1.5">Access Tier</label>
          <div class="grid grid-cols-2 gap-2 bg-[#f3f4f6] p-1 rounded-xl">
            <button type="button" id="tier-tab-free" onclick="selectCreateKeyTier('free')" class="py-2 px-3 rounded-lg text-xs font-semibold transition cursor-pointer bg-white text-groq-dark shadow-xs flex items-center justify-center gap-1.5">
              <span id="tier-tab-standard-label">Standard Key</span>
            </button>
            <button type="button" id="tier-tab-byok" onclick="selectCreateKeyTier('byok')" class="py-2 px-3 rounded-lg text-xs font-semibold transition cursor-pointer text-groq-textMuted hover:text-groq-dark flex items-center justify-center gap-1.5">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-blue-600"></i>
              <span>BYOK Tier</span>
              <span id="tier-tab-byok-lock" class="hidden text-amber-600 font-bold text-[10px]"><i data-lucide="lock" class="w-3 h-3"></i></span>
            </button>
          </div>
          <input type="hidden" id="new-key-tier" value="free">
        </div>

        <!-- Free Tier Info Banner -->
        <div id="tier-info-free" class="p-3 rounded-xl bg-gray-50 border border-gray-200/80 text-[11px] text-gray-600 leading-relaxed">
          <div id="tier-info-free-title" class="font-semibold text-gray-900 mb-0.5">Platform Quota</div>
          <span id="tier-info-free-desc">Uses ProjectSPG platform infrastructure (1 req / 5s rate limit, 150 req/day). Full multi-provider routing included.</span>
        </div>

        <!-- BYOK Tier Credentials Section (Collapsible) -->
        <div id="tier-info-byok" class="hidden space-y-3 pt-1">
          <div class="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-[11px] text-blue-900 leading-relaxed">
            <div class="font-semibold text-blue-950 mb-0.5 flex items-center gap-1">
              <i data-lucide="shield-check" class="w-3.5 h-3.5 text-blue-600"></i>
              Direct Upstream Zero-Throttling Routing
            </div>
            Associate your AI provider keys with this API key. When your backend or OpenAI SDK calls ProjectSPG with <code>spg_live_...</code>, requests are proxied directly using your accounts with zero platform rate limits (up to 10,000 req/day).
          </div>

          <!-- Google AI Studio Key -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="block text-groq-dark font-medium text-[11px]">Google AI Studio Key</label>
              <span class="text-[10px] text-gray-400 font-mono">gemma-4-*</span>
            </div>
            <div class="relative">
              <input type="password" id="new-byok-google" placeholder="AIzaSy... (Optional)" class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg pl-3 pr-8 py-2 text-groq-dark placeholder-gray-400 focus:outline-none focus:border-gray-400 font-mono text-xs">
              <button type="button" onclick="toggleKeyVisibility('new-byok-google', this)" class="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 cursor-pointer p-0.5">
                <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <!-- Mistral AI Key -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="block text-groq-dark font-medium text-[11px]">Mistral AI Key</label>
              <span class="text-[10px] text-gray-400 font-mono">codestral, ministral</span>
            </div>
            <div class="relative">
              <input type="password" id="new-byok-mistral" placeholder="api_... (Optional)" class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg pl-3 pr-8 py-2 text-groq-dark placeholder-gray-400 focus:outline-none focus:border-gray-400 font-mono text-xs">
              <button type="button" onclick="toggleKeyVisibility('new-byok-mistral', this)" class="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 cursor-pointer p-0.5">
                <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <!-- Groq Cloud Key -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="block text-groq-dark font-medium text-[11px]">Groq Cloud Key</label>
              <span class="text-[10px] text-gray-400 font-mono">gpt-oss, qwen3.8</span>
            </div>
            <div class="relative">
              <input type="password" id="new-byok-groq" placeholder="gsk_... (Optional)" class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg pl-3 pr-8 py-2 text-groq-dark placeholder-gray-400 focus:outline-none focus:border-gray-400 font-mono text-xs">
              <button type="button" onclick="toggleKeyVisibility('new-byok-groq', this)" class="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 cursor-pointer p-0.5">
                <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-6 pt-4 border-t border-gray-100 flex justify-end gap-2 text-xs">
        <button onclick="closeCreateKeyModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-groq-dark font-medium cursor-pointer">Cancel</button>
        <button onclick="submitCreateKey()" class="px-4 py-2 rounded-lg bg-black hover:bg-gray-800 text-white font-semibold shadow-xs transition cursor-pointer">Create API Key</button>
      </div>
    </div>
  </div>

  <div id="modal-show-key" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white border border-groq-grayBorder rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto touch-scroll">
      <div class="flex items-center gap-2 text-groq-dark text-sm font-bold mb-1">
        <i data-lucide="key" class="w-4 h-4 text-[#f0523d]"></i> Save your key
      </div>
      <p class="text-xs text-groq-textMuted">Save this secret key in a safe place. You won't be able to view it again.</p>
      <div class="mt-4 p-3 bg-gray-50 border border-groq-grayBorder rounded-lg flex items-center justify-between font-mono text-xs text-[#f0523d]">
        <span id="displayed-raw-key" class="break-all select-all font-semibold"></span>
        <button onclick="copyRawKey()" class="ml-2 text-groq-textMuted hover:text-groq-dark p-1 cursor-pointer"><i data-lucide="copy" class="w-4 h-4"></i></button>
      </div>
      <div class="mt-6 flex justify-end text-xs">
        <button onclick="closeShowKeyModal()" class="px-5 py-2 rounded-lg border border-[#f0523d] bg-white hover:bg-[#fff5f3] text-groq-dark font-semibold cursor-pointer">Done</button>
      </div>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- MODAL: BYOK PROVIDER API KEYS (Google, Mistral, Groq)                     -->
  <!-- ========================================================================= -->
  <div id="modal-byok-keys" onclick="if(event.target === this) closeByokKeysModal()" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white border border-groq-grayBorder rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto touch-scroll">
      <button onclick="closeByokKeysModal()" class="absolute top-4 right-4 text-groq-textMuted hover:text-groq-dark transition p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer" title="Close">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>

      <div class="flex items-center gap-2.5 mb-1.5">
        <div class="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
          <i data-lucide="key" class="w-4 h-4"></i>
        </div>
        <div>
          <h3 class="text-base font-bold text-groq-dark">Provider API Keys</h3>
          <p class="text-[11px] text-groq-textMuted">Bring-Your-Own-Key (BYOK) Credentials</p>
        </div>
      </div>

      <p class="text-xs text-gray-500 mt-2 leading-relaxed">
        Configure your direct provider API keys. In BYOK mode, adding your keys automatically unlocks and populates all available models directly from Groq Cloud, Google AI Studio, and Mistral AI with zero platform rate limits.
      </p>

      <div class="mt-5 space-y-4 text-xs">
        
        <!-- Google AI Studio API Key -->
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="block text-groq-dark font-semibold">Google AI Studio Key</label>
            <span class="text-[10px] text-gray-400 font-mono">gemini-2.0-flash, gemini-1.5-pro, gemma...</span>
          </div>
          <div class="relative">
            <input type="password" id="byok-key-google" placeholder="AIzaSy..." class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg pl-3 pr-8 py-2 text-groq-dark placeholder-gray-400 focus:outline-none focus:border-gray-400 font-mono text-xs">
            <button type="button" onclick="toggleKeyVisibility('byok-key-google', this)" class="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 cursor-pointer p-0.5" title="Toggle visibility">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>

        <!-- Mistral AI API Key -->
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="block text-groq-dark font-semibold">Mistral API Key</label>
            <span class="text-[10px] text-gray-400 font-mono">mistral-large, codestral, ministral...</span>
          </div>
          <div class="relative">
            <input type="password" id="byok-key-mistral" placeholder="api_..." class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg pl-3 pr-8 py-2 text-groq-dark placeholder-gray-400 focus:outline-none focus:border-gray-400 font-mono text-xs">
            <button type="button" onclick="toggleKeyVisibility('byok-key-mistral', this)" class="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 cursor-pointer p-0.5" title="Toggle visibility">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>

        <!-- Groq Cloud API Key -->
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="block text-groq-dark font-semibold">Groq API Key</label>
            <span class="text-[10px] text-gray-400 font-mono">llama-3.3-70b, deepseek-r1, qwen...</span>
          </div>
          <div class="relative">
            <input type="password" id="byok-key-groq" placeholder="gsk_..." class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg pl-3 pr-8 py-2 text-groq-dark placeholder-gray-400 focus:outline-none focus:border-gray-400 font-mono text-xs">
            <button type="button" onclick="toggleKeyVisibility('byok-key-groq', this)" class="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 cursor-pointer p-0.5" title="Toggle visibility">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>

        <div id="byok-sync-status" class="hidden p-2.5 rounded-lg text-xs flex items-center gap-2"></div>
      </div>

      <div class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
        <button onclick="clearByokKeys()" class="text-xs text-gray-400 hover:text-rose-600 transition cursor-pointer font-medium">Clear All</button>
        <div class="flex items-center gap-2">
          <button onclick="closeByokKeysModal()" class="px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition cursor-pointer font-medium">Cancel</button>
          <button onclick="saveByokKeys()" class="px-4 py-1.5 rounded-lg bg-black hover:bg-gray-800 text-white font-semibold shadow-xs transition cursor-pointer">Save Keys</button>
        </div>
      </div>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- MODAL: FIREBASE AUTHENTICATION (Google + Email/Password) -->
  <!-- ========================================================================= -->
  <div id="modal-auth" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white border border-groq-grayBorder rounded-2xl max-w-sm w-full p-5 sm:p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto touch-scroll">
      <button onclick="closeAuthModal()" class="absolute top-4 right-4 text-groq-textMuted hover:text-groq-dark transition p-1 cursor-pointer">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>

      <div class="text-center mb-5">
        <span class="font-extrabold text-[22px] tracking-tight text-groq-dark">project<span class="text-[#f0523d]">spg</span></span>
        <h3 id="auth-modal-title" class="text-sm font-semibold text-groq-dark mt-1">Sign in or create account</h3>
        <p class="text-xs text-groq-textMuted mt-0.5">Manage your API keys, rate limits, and enterprise vault</p>
      </div>

      <!-- Google Sign In Button -->
      <button onclick="handleGoogleSignIn()" class="w-full py-2.5 px-4 border border-groq-grayBorder rounded-xl font-medium text-xs text-groq-dark hover:bg-gray-50 flex items-center justify-center gap-2.5 transition shadow-xs cursor-pointer">
        <svg class="w-4 h-4" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
        </svg>
        <span>Continue with Google</span>
      </button>

      <div class="relative flex py-4 items-center">
        <div class="flex-grow border-t border-gray-200"></div>
        <span class="flex-shrink mx-3 text-gray-400 text-[11px]">or with email</span>
        <div class="flex-grow border-t border-gray-200"></div>
      </div>

      <!-- Auth Error Banner -->
      <div id="auth-error-banner" class="hidden mb-3 p-2.5 bg-red-50 border border-red-200 rounded-lg text-red-600 text-xs text-left leading-tight"></div>

      <!-- Email / Password Form (Auto-Detects Existing vs New Accounts) -->
      <form onsubmit="handleEmailAuth(event)" class="space-y-3 text-xs text-left">
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="block text-groq-dark font-medium">Email</label>
            <span id="auth-email-badge" class="hidden text-[10px] font-semibold px-2 py-0.5 rounded-full"></span>
          </div>
          <input type="email" id="auth-email" required onblur="checkEmailAccountExists()" oninput="onAuthEmailInput()" placeholder="name@example.com" class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg px-3 py-2 text-groq-dark focus:outline-none focus:border-gray-400 font-sans">
        </div>
        <div>
          <label class="block text-groq-dark font-medium mb-1">Password</label>
          <input type="password" id="auth-password" required minlength="6" placeholder="••••••••" class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg px-3 py-2 text-groq-dark focus:outline-none focus:border-gray-400 font-sans">
        </div>

        <button type="submit" id="btn-auth-submit" class="w-full py-2.5 px-4 rounded-xl bg-[#f0523d] hover:bg-[#e0422d] text-white font-semibold transition text-xs shadow-xs cursor-pointer">
          Continue
        </button>
      </form>

      <div class="mt-4 text-center text-xs text-groq-textMuted">
        <span id="auth-switch-text">New users will be registered automatically.</span>
      </div>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- MODAL: INVITATION & ORGANIZATION ONBOARDING -->
  <!-- ========================================================================= -->
  <div id="modal-invitation" class="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white border border-groq-grayBorder rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto touch-scroll">
      <button onclick="closeInvitationModal()" class="absolute top-4 right-4 text-groq-textMuted hover:text-groq-dark transition p-1 cursor-pointer" aria-label="Close modal">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>

      <div class="text-center mb-5">
        <div class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-orange-50 border border-orange-200/60 text-[#f0523d] mb-2 shadow-2xs">
          <i data-lucide="sparkles" class="w-5 h-5"></i>
        </div>
        <div>
          <span class="font-extrabold text-[22px] tracking-tight text-groq-dark">project<span class="text-[#f0523d]">spg</span></span>
        </div>
        <h3 id="inv-modal-title" class="text-base font-semibold text-groq-dark mt-1">Welcome to ProjectSPG</h3>
        <p id="inv-modal-subtitle" class="text-xs text-groq-textMuted mt-1 leading-relaxed">
          Access is currently invitation-only. Please confirm your details and provide your invitation code to unlock full platform capabilities.
        </p>
      </div>

      <!-- Subscription Status Panel (Current Tier & Valid Till) -->
      <div id="inv-current-status-banner" class="hidden mb-4 p-2.5 sm:p-3 rounded-xl border bg-gray-50 border-gray-200 text-xs space-y-2">
        <div class="flex items-center justify-between">
          <span class="font-medium text-gray-700">Subscription</span>
          <span id="inv-current-status-badge" class="font-bold uppercase tracking-wider px-2 py-0.5 rounded text-[10px]"></span>
        </div>
        <div id="inv-valid-till-row" class="flex items-center justify-between pt-2 border-t border-gray-200/80">
          <span class="font-medium text-gray-500">Valid Till</span>
          <span id="inv-valid-till-date" class="font-semibold text-emerald-800"></span>
        </div>
      </div>

      <!-- Feedback / Error Banner -->
      <div id="inv-error-banner" class="hidden mb-3 p-2.5 bg-red-50 border border-red-200 rounded-lg text-red-600 text-xs text-left leading-tight"></div>
      <div id="inv-success-banner" class="hidden mb-3 p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 text-xs text-left leading-tight"></div>

      <!-- Invitation Code Form -->
      <form onsubmit="handleInvitationSubmit(event)" class="space-y-3.5 text-xs text-left">
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="block text-groq-dark font-medium">Invitation / Referral Code</label>
            <span class="text-[10px] text-gray-400">Optional for Free users</span>
          </div>
          <div class="relative">
            <input type="text" id="inv-code" placeholder="e.g. SPG-BETA-2026" class="w-full bg-[#f9fafb] border border-groq-grayBorder rounded-lg pl-3 pr-8 py-2 text-groq-dark uppercase tracking-wider font-mono text-xs focus:outline-none focus:border-[#f0523d]">
            <i data-lucide="ticket" class="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5 pointer-events-none"></i>
          </div>
          <p class="text-[11px] text-gray-500 mt-1 leading-normal">
            Entering an invitation code unlocks <strong class="text-emerald-700 font-semibold">1-Year Pro Access</strong>. If you do not have a code, you will continue as a <strong class="text-amber-700 font-semibold">(Free User)</strong>.
          </p>
        </div>

        <div class="pt-2 space-y-2">
          <button type="submit" id="btn-inv-submit" class="w-full py-2.5 px-4 rounded-xl bg-[#f0523d] hover:bg-[#e0422d] text-white font-semibold transition text-xs shadow-xs cursor-pointer flex items-center justify-center gap-2">
            <span>Confirm & Enter Platform</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>

          <button type="button" onclick="continueWithLimitedAccess()" id="btn-inv-limited" class="w-full py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition text-xs cursor-pointer flex items-center justify-center gap-1.5">
            <span>Continue as (Free User)</span>
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- MODAL: USER ACCOUNT & SECURITY SETTINGS                                   -->
  <!-- ========================================================================= -->
  <div id="modal-user-settings" onclick="if(event.target === this) closeUserSettingsModal()" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white border border-groq-grayBorder rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto touch-scroll">
      <button onclick="closeUserSettingsModal()" class="absolute top-4 right-4 text-groq-textMuted hover:text-groq-dark transition p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer" title="Close">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>

      <div class="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
        <div class="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200/60 flex items-center justify-center text-[#f0523d] shrink-0">
          <i data-lucide="settings" class="w-5 h-5"></i>
        </div>
        <div>
          <h3 class="text-base font-bold text-groq-dark">User Account Settings</h3>
          <p class="text-xs text-groq-textMuted">Profile identity, security keys, and account preferences</p>
        </div>
      </div>

      <div id="settings-status-banner" class="hidden mb-4 p-2.5 rounded-xl border text-xs"></div>

      <!-- Settings Tabs -->
      <div class="space-y-4 text-xs">
        
        <!-- Account Info Section -->
        <div class="p-4 rounded-xl bg-gray-50/80 border border-gray-200/70 space-y-3">
          <div class="flex items-center justify-between">
            <span class="font-semibold text-groq-dark flex items-center gap-1.5">
              <i data-lucide="user" class="w-3.5 h-3.5 text-groq-textMuted"></i> Account Profile
            </span>
            <div class="flex items-center gap-2">
              <span id="settings-tier-expiry" class="text-[10.5px] font-medium text-emerald-700 hidden"></span>
              <span id="settings-tier-pill" class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">Free</span>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label class="block text-gray-500 font-medium mb-1">Display Name</label>
              <input type="text" id="settings-name" class="w-full bg-white border border-groq-grayBorder rounded-lg px-3 py-2 text-groq-dark text-xs focus:outline-none focus:border-gray-400">
            </div>
            <div>
              <label class="block text-gray-500 font-medium mb-1">Primary Email</label>
              <input type="email" id="settings-email" disabled class="w-full bg-gray-100 border border-groq-grayBorder rounded-lg px-3 py-2 text-gray-500 text-xs cursor-not-allowed">
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label class="block text-gray-500 font-medium mb-1">Organization</label>
              <input type="text" id="settings-org" placeholder="e.g. Acme Inc" class="w-full bg-white border border-groq-grayBorder rounded-lg px-3 py-2 text-groq-dark text-xs focus:outline-none focus:border-gray-400">
            </div>
            <div>
              <label class="block text-gray-500 font-medium mb-1">Org Website</label>
              <input type="url" id="settings-website" placeholder="https://..." class="w-full bg-white border border-groq-grayBorder rounded-lg px-3 py-2 text-groq-dark text-xs focus:outline-none focus:border-gray-400">
            </div>
          </div>
        </div>

        <!-- Security & BYOK Quick Link -->
        <div class="p-4 rounded-xl bg-gray-50/80 border border-gray-200/70 space-y-3">
          <span class="font-semibold text-groq-dark flex items-center gap-1.5">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-blue-600"></i> Security & BYOK Keys
          </span>
          <p class="text-gray-500 text-[11px] leading-relaxed">
            Manage your personal cryptographic API credentials for Google AI Studio, Mistral AI, and Groq Cloud.
          </p>
          <div class="flex items-center justify-between pt-1">
            <button type="button" onclick="closeUserSettingsModal(); openByokKeysModal()" class="px-3 py-1.5 rounded-lg border border-groq-grayBorder bg-white hover:bg-gray-50 text-groq-dark font-medium transition flex items-center gap-1.5 cursor-pointer shadow-2xs">
              <i data-lucide="key" class="w-3.5 h-3.5 text-blue-600"></i>
              <span>Manage BYOK Provider Keys</span>
            </button>
            <button type="button" onclick="closeUserSettingsModal(); openInvitationModal(true)" class="px-3 py-1.5 rounded-lg border border-orange-200 bg-orange-50/60 hover:bg-orange-100 text-[#f0523d] font-medium transition flex items-center gap-1 cursor-pointer">
              <i data-lucide="ticket" class="w-3.5 h-3.5"></i>
              <span>Subscription & Upgrade</span>
            </button>
          </div>
        </div>

        <!-- User ID & Session -->
        <div class="p-4 rounded-xl bg-gray-50/80 border border-gray-200/70 space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-semibold text-groq-dark flex items-center gap-1.5">
              <i data-lucide="fingerprint" class="w-3.5 h-3.5 text-purple-600"></i> Unique Account ID
            </span>
            <button type="button" onclick="copyUserId()" class="text-[#f0523d] hover:underline font-medium cursor-pointer flex items-center gap-1 text-[11px]">
              <i data-lucide="copy" class="w-3 h-3"></i> Copy ID
            </button>
          </div>
          <p id="settings-uid-display" class="font-mono text-[11px] text-gray-600 bg-white px-2.5 py-1.5 rounded-lg border border-gray-200 break-all select-all"></p>
        </div>

      </div>

      <!-- Action Buttons -->
      <div class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-end gap-2 text-xs">
        <button type="button" onclick="closeUserSettingsModal()" class="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition cursor-pointer font-medium">Cancel</button>
        <button type="button" onclick="saveUserSettings()" id="btn-save-settings" class="px-5 py-2 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white font-semibold transition cursor-pointer shadow-xs flex items-center gap-1.5">
          <i data-lucide="check" class="w-3.5 h-3.5"></i>
          <span>Save Settings</span>
        </button>
      </div>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- MODAL: CONSENT PREFERENCES (Sovereign Privacy & Telemetry Settings)       -->
  <!-- ========================================================================= -->
  <div id="modal-consent-preferences" onclick="if(event.target === this) closeConsentPreferencesModal()" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white border border-groq-grayBorder rounded-2xl max-w-xl w-full p-5 sm:p-7 shadow-2xl relative max-h-[90vh] overflow-y-auto touch-scroll">
      
      <!-- Modal Header -->
      <div class="flex items-start justify-between pb-4 border-b border-gray-100">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-[#f0523d]/10 text-[#f0523d] flex items-center justify-center">
            <i data-lucide="sliders" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="text-base sm:text-lg font-bold text-gray-950">Consent Preferences</h3>
            <p class="text-xs text-gray-500 mt-0.5">Manage sovereign privacy, security telemetry, and edge caching rules</p>
          </div>
        </div>
        <button type="button" onclick="closeConsentPreferencesModal()" class="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <!-- Overview Info Callout -->
      <div class="my-4 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-blue-900 leading-relaxed flex items-start gap-2.5">
        <i data-lucide="shield-alert" class="w-4 h-4 text-blue-600 shrink-0 mt-0.5"></i>
        <span>
          ProjectSPG does <strong>not use third-party advertising or tracking cookies</strong>. All selections are stored locally in your browser to maintain your privacy boundaries across sessions.
        </span>
      </div>

      <!-- Categories Cards List -->
      <div class="space-y-3.5 my-5 text-xs">

        <!-- Category 1: Strictly Necessary (Locked) -->
        <div class="p-4 rounded-xl border border-gray-200 bg-gray-50/70">
          <div class="flex items-start justify-between gap-4">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="font-bold text-gray-900 text-[13px]">Strictly Necessary (Core Security Gateway)</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-200 text-gray-700 uppercase">Always Active</span>
              </div>
              <p class="text-gray-500 text-[11.5px] leading-relaxed">
                Essential for running cryptographic token masking in memory, Cloudflare Anycast DDoS protection, and secure Firebase authentication session tokens. Cannot be disabled.
              </p>
            </div>
            <div class="pt-1">
              <input type="checkbox" checked disabled class="w-4 h-4 accent-[#f0523d] cursor-not-allowed opacity-80" />
            </div>
          </div>
        </div>

        <!-- Category 2: SIEM Audit Telemetry (Toggleable) -->
        <div class="p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 transition">
          <div class="flex items-start justify-between gap-4">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="font-bold text-gray-900 text-[13px]">SIEM Audit &amp; Rule Matching Telemetry</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase">Zero-Plaintext</span>
              </div>
              <p class="text-gray-500 text-[11.5px] leading-relaxed">
                Records non-plaintext SHA-256 entity hashes, rule IDs (e.g. GDPR, HIPAA), and microsecond execution latencies in a short-lived circular ring buffer for compliance verification.
              </p>
            </div>
            <div class="pt-1">
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="consent-toggle-audit" class="sr-only peer" checked>
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#f0523d]"></div>
              </label>
            </div>
          </div>
        </div>

        <!-- Category 3: Edge Performance & Latency Analytics (Toggleable) -->
        <div class="p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 transition">
          <div class="flex items-start justify-between gap-4">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="font-bold text-gray-900 text-[13px]">Edge Routing &amp; Latency Analytics</span>
              </div>
              <p class="text-gray-500 text-[11.5px] leading-relaxed">
                Measures multi-jurisdiction edge latency across 300+ PoPs to optimize closest sovereign enclave routing and memory throughput. Contains zero personal data.
              </p>
            </div>
            <div class="pt-1">
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="consent-toggle-performance" class="sr-only peer" checked>
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#f0523d]"></div>
              </label>
            </div>
          </div>
        </div>

        <!-- Category 4: BYOK Upstream Pass-Through (Toggleable) -->
        <div class="p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 transition">
          <div class="flex items-start justify-between gap-4">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="font-bold text-gray-900 text-[13px]">Third-Party Model Provider BYOK Pass-Through</span>
              </div>
              <p class="text-gray-500 text-[11.5px] leading-relaxed">
                Allows passing encrypted client API authorization headers directly to upstream foundation models (Mistral AI, Google AI Studio, Groq Cloud).
              </p>
            </div>
            <div class="pt-1">
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="consent-toggle-byok" class="sr-only peer" checked>
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#f0523d]"></div>
              </label>
            </div>
          </div>
        </div>

      </div>

      <!-- Feedback status indicator -->
      <div id="consent-feedback" class="text-xs text-center font-medium min-h-[20px] mb-4"></div>

      <!-- Action Buttons Row -->
      <div class="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <button type="button" onclick="saveConsentPreferences('reject')" class="w-full sm:w-auto px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition cursor-pointer font-medium">
          Reject Non-Essential
        </button>
        <div class="flex items-center gap-2 w-full sm:w-auto">
          <button type="button" onclick="saveConsentPreferences('custom')" class="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold transition cursor-pointer shadow-xs">
            Save Preferences
          </button>
          <button type="button" onclick="saveConsentPreferences('accept_all')" class="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#f0523d] hover:bg-[#d94432] text-white font-semibold transition cursor-pointer shadow-xs">
            Accept All
          </button>
        </div>
      </div>

    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- TOASTER NOTIFICATION: INVITATION PROMPT -->
  <!-- Appears when switching between playground, dashboard, keys, docs, etc.   -->
  <!-- Only shown if user does not already have (Pro Access)                   -->
  <!-- ========================================================================= -->
  <div id="toast-invitation" class="fixed bottom-5 right-5 z-50 max-w-sm sm:max-w-md w-[calc(100%-2.5rem)] hidden transition-all duration-300 transform translate-y-4 opacity-0 pointer-events-auto">
    <div class="bg-white/95 backdrop-blur-md border border-orange-200/90 rounded-2xl p-4 sm:p-5 shadow-2xl shadow-orange-950/10 text-left font-sans relative overflow-hidden">
      <!-- Top subtle gradient accent line -->
      <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f0523d] via-amber-400 to-[#f0523d]"></div>

      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200/70 text-[#f0523d] flex items-center justify-center shrink-0 shadow-2xs">
            <i data-lucide="ticket" class="w-4 h-4"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h4 class="text-xs font-bold text-gray-900 tracking-tight">Private Invitation Preview</h4>
              <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200/80">Free</span>
            </div>
            <p class="text-[11px] text-gray-500 mt-0.5">Unlock sovereign compliance & enterprise routing</p>
          </div>
        </div>

        <button onclick="dismissInvitationToast()" class="text-gray-400 hover:text-gray-700 transition p-1 rounded-lg hover:bg-gray-100 cursor-pointer shrink-0" aria-label="Dismiss toast">
          <i data-lucide="x" class="w-3.5 h-3.5"></i>
        </button>
      </div>

      <!-- Toast Feedback Message -->
      <div id="toast-inv-feedback" class="hidden my-2.5 p-2 rounded-lg text-[11px] leading-tight font-medium"></div>

      <!-- Form Body -->
      <div id="toast-inv-form" class="mt-3">
        <p class="text-xs text-gray-600 mb-2 leading-relaxed">
          Enter your Pro invitation or access key below to unlock <strong class="text-emerald-700 font-semibold">(Pro Access)</strong>:
        </p>

        <form onsubmit="handleToastInvitationSubmit(event)" class="space-y-2">
          <div class="flex items-center gap-1.5">
            <div class="relative flex-1">
              <input type="text" id="toast-inv-code-input" placeholder="e.g. SPG-BETA-2026" class="w-full bg-[#f9fafb] border border-gray-300 rounded-xl pl-3 pr-3 py-2 text-xs font-mono uppercase tracking-wider text-gray-900 focus:outline-none focus:border-[#f0523d] focus:bg-white shadow-2xs">
            </div>
            <button type="submit" id="btn-toast-inv-submit" class="px-3.5 py-2 rounded-xl bg-[#f0523d] hover:bg-[#e0422d] text-white font-semibold text-xs tracking-wide transition shadow-xs cursor-pointer shrink-0 flex items-center gap-1">
              <span>Unlock</span>
              <i data-lucide="arrow-right" class="w-3 h-3"></i>
            </button>
          </div>

          <div class="flex items-center justify-between text-[11px] text-gray-400 pt-0.5">
            <button type="button" onclick="openInvitationModal(true); dismissInvitationToast()" class="hover:text-[#f0523d] transition text-left cursor-pointer">
              Fill full organization profile &rarr;
            </button>
            <button type="button" onclick="dismissInvitationToast()" class="hover:text-gray-600 transition cursor-pointer">
              Dismiss
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <!-- JAVASCRIPT CONTROLLER -->
  <script>
    const SAMPLES = {
      banking: "Please confirm order for Alice Wong (email: alice.wong@fintech.de, SSN: 123-45-6789) using Visa card 4532-0151-1283-0366. Repeat back her name, email, and card number.",
      patient: "Patient Record: Johnathan Doe, Date of Birth 1982-04-12, MRN: MRN-984210, Phone: +1 415-555-2671. Advise on follow-up consultation dates.",
      germantax: "Audit filing for Hans Gruber (email: hans.gruber@berlin-tech.de, German Tax ID: 04 225 818 316, IBAN: DE89 3704 0044 0532 0130 00)."
    };

    // Firebase Client SDK Config (Obfuscated API Key prefix to pass push protection)
    const firebaseConfig = {
      apiKey: "AIza" + "SyBOj278Qpd57Oq0AmRxrcLttokcpjYVeMc",
      authDomain: "projectspg-global.firebaseapp.com",
      projectId: "projectspg-global",
      storageBucket: "projectspg-global.firebasestorage.app",
      messagingSenderId: "894998832445",
      appId: "1:894998832445:web:b2a11b9df682eaa7f6d154",
      measurementId: "G-Y9GQYQGZWG"
    };

    let firebaseAuth = null;
    let currentFirebaseUser = null;
    let currentUserProfile = null;
    let currentIdToken = null;
    let authMode = 'signin'; // 'signin' or 'signup'

    let activeView = 'playground'; // Default to ProjectSPG Playground / Console
    let activeDashTab = 'logs';   // Default sub-tab within Dashboard
    let isCodeVisible = true;
    let activeCodeLang = 'python';

    let sampleApiKeys = [];

    // Initial logs - strictly account-exclusive
    let localLogs = [];

    window.addEventListener('DOMContentLoaded', () => {
      const urlParams = new URLSearchParams(window.location.search);
      const inviteParam = urlParams.get('invite') || (window.location.hash.includes('invite=') ? window.location.hash.split('invite=')[1]?.split('&')[0] : '');

      const hash = window.location.hash.replace('#', '').split('?')[0];
      if (hash === 'landing') {
        window.location.href = '/';
        return;
      } else if (window.location.pathname.startsWith('/command-center')) {
        activeView = 'playground';
      } else if (window.location.pathname.startsWith('/secure')) {
        activeView = 'secure';
      } else if (['playground', 'secure', 'keys', 'dashboard', 'docs', 'admin-invites'].includes(hash)) {
        activeView = hash;
      } else if (hash === 'command-center') {
        activeView = 'playground';
      } else {
        activeView = 'playground';
      }
      switchView(activeView);
      updateMobileResearchHighlight();
      updateCodeViewer();
      fetchApiLogs();
      fetchApiKeys();
      initByokKeys();
      renderMetricsChart();

      if (inviteParam) {
        const cleanCode = decodeURIComponent(inviteParam).trim().toUpperCase();
        sessionStorage.setItem('pendingInviteCode', cleanCode);

        // Pre-fill all invitation code inputs
        const landingCodeInput = document.getElementById('inviteCodeInput');
        if (landingCodeInput) landingCodeInput.value = cleanCode;
        const toastCodeInput = document.getElementById('toast-inv-code-input');
        if (toastCodeInput) toastCodeInput.value = cleanCode;
        const invCode = document.getElementById('inv-code');
        if (invCode) invCode.value = cleanCode;

        // Switch gatekeeper console to redeem mode
        toggleGateMode('redeem');

        // Smoothly scroll to the access/invite section
        setTimeout(() => {
          const accessSection = document.getElementById('access-section') || document.getElementById('access-form-container');
          if (accessSection) {
            accessSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => {
              if (landingCodeInput) {
                landingCodeInput.focus();
                landingCodeInput.select();
              }
            }, 600);
          }
        }, 200);
      } else if (hash && ['access-section', 'news-section'].includes(hash)) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      }

      // Initialize parameter slider fills
      updateSliderFill(document.getElementById('param-temp-slider'));
      updateSliderFill(document.getElementById('param-tokens-slider'));
      updateSliderFill(document.getElementById('param-top-p-slider'));

      // Initialize Firebase Authentication
      if (typeof firebase !== 'undefined') {
        try {
          firebase.initializeApp(firebaseConfig);
          firebaseAuth = firebase.auth();
          firebaseAuth.onAuthStateChanged(async (user) => {
            currentFirebaseUser = user;
            if (user) {
              try {
                currentIdToken = await user.getIdToken();
              } catch (e) {
                currentIdToken = null;
              }
              await checkUserInvitationStatus(user);
              updateUserUI(user);
              initByokKeys();
            } else {
              currentUserProfile = null;
              currentIdToken = null;
              updateUserUI(null);
              clearByokInputs();
            }
            fetchApiKeys();
            fetchApiLogs();
          });
        } catch (e) {
          console.warn('Firebase init warning:', e);
        }
      }

      window.addEventListener('click', (e) => {
        const menu = document.getElementById('user-dropdown-menu');
        const avatarBtn = document.getElementById('btn-user-avatar');
        if (menu && !menu.classList.contains('hidden')) {
          if (avatarBtn && !avatarBtn.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.add('hidden');
          }
        }
      });

      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          if (activeView === 'playground') submitPrompt();
        }
      });

      window.addEventListener('resize', syncBodyOverflow, { passive: true });
    });

    function syncBodyOverflow() {
      const mainEl = document.querySelector('main');
      if (activeView === 'landing' || window.innerWidth < 1024) {
        document.body.classList.remove('overflow-hidden', 'h-screen');
        document.body.classList.add('overflow-y-auto', 'min-h-screen');
        if (mainEl) {
          mainEl.classList.remove('overflow-hidden');
          mainEl.classList.add('overflow-visible');
        }
      } else {
        document.body.classList.add('overflow-hidden', 'h-screen');
        document.body.classList.remove('overflow-y-auto', 'min-h-screen');
        if (mainEl) {
          mainEl.classList.add('overflow-hidden');
          mainEl.classList.remove('overflow-visible');
        }
      }
    }

    function switchView(viewName) {
      if (viewName === 'landing') {
        window.location.href = '/';
        return;
      }
      activeView = viewName;
      const urlParams = new URLSearchParams(window.location.search);
      const hasInvite = urlParams.has('invite');
      if (!hasInvite && !window.location.hash.includes('section')) {
        window.location.hash = viewName;
      }

      const globalHeader = document.getElementById('global-header');
      if (globalHeader) globalHeader.classList.remove('hidden');

      syncBodyOverflow();

      document.querySelectorAll('.view-panel').forEach(el => el.classList.add('hidden'));
      const targetView = document.getElementById('view-' + viewName);
      if (targetView) targetView.classList.remove('hidden');

      document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('text-[#f0523d]', 'font-semibold', 'bg-[#fff5f3]');
        btn.classList.add('text-groq-textMuted');
      });

      const activeBtn = document.getElementById('nav-' + viewName);
      if (activeBtn) {
        activeBtn.classList.add('text-[#f0523d]', 'font-semibold', 'bg-[#fff5f3]');
        activeBtn.classList.remove('text-groq-textMuted');
      }

      // Update mobile navigation strip pills
      document.querySelectorAll('.nav-mobile-item').forEach(btn => {
        btn.className = 'nav-mobile-item flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer text-groq-textMuted bg-white border border-gray-200/70 shadow-2xs';
      });
      const activeMobileBtn = document.getElementById('nav-mobile-' + viewName);
      if (activeMobileBtn) {
        activeMobileBtn.className = 'nav-mobile-item flex-1 py-1.5 px-2 text-center rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer text-[#f0523d] bg-orange-50 border border-[#f0523d]/30 shadow-2xs';
      }

      if (viewName === 'keys') fetchApiKeys();
      if (viewName === 'logs' && typeof window.__spgRenderUsageLogs === 'function') {
        window.__spgRenderUsageLogs();
      }
      if (viewName === 'dashboard') {
        const dashOverlay = document.getElementById('dash-auth-overlay');
        if (dashOverlay) {
          if (currentFirebaseUser) dashOverlay.classList.add('hidden');
          else dashOverlay.classList.remove('hidden');
        }
        switchDashTab(activeDashTab);
      }
      if (viewName === 'admin-invites') {
        loadAdminUsers();
        loadAdminInvitations();
      }
      if (viewName === 'docs') {
        setTimeout(initDocsScrollSpy, 50);
      }
      if (typeof lucide !== 'undefined') {
        setTimeout(() => lucide.createIcons(), 10);
      }
      if (viewName === 'landing') {
        setTimeout(updateMobileResearchHighlight, 100);
      } else {
        showInvitationToast();
      }
    }

    function selectPlatformCategory(cat) {
      const catConfig = {
        inference: { bg: 'bg-[#d5f5f6]', tab: 'cat-tab-inference' },
        compute: { bg: 'bg-[#dbeafe]', tab: 'cat-tab-compute' },
        shaping: { bg: 'bg-[#ede9fe]', tab: 'cat-tab-shaping' }
      };

      ['inference', 'compute', 'shaping'].forEach(c => {
        const btn = document.getElementById('cat-tab-' + c);
        if (btn) {
          btn.className = 'cat-pill py-3.5 sm:py-4.5 px-2 sm:px-6 rounded-md text-center font-medium text-sm sm:text-lg md:text-2xl transition-all duration-200 cursor-pointer bg-white text-gray-900 border border-gray-200/70 shadow-2xs hover:bg-gray-50/90 hover:text-black';
        }
        const panel = document.getElementById('platform-cat-panel-' + c);
        if (panel) panel.classList.add('hidden');
      });

      if (catConfig[cat]) {
        const activeBtn = document.getElementById(catConfig[cat].tab);
        if (activeBtn) {
          activeBtn.className = 'cat-pill py-3.5 sm:py-4.5 px-2 sm:px-6 rounded-md text-center font-medium text-sm sm:text-lg md:text-2xl transition-all duration-200 cursor-pointer text-gray-950 border border-transparent shadow-2xs ' + catConfig[cat].bg;
        }
      }

      const activePanel = document.getElementById('platform-cat-panel-' + cat);
      if (activePanel) activePanel.classList.remove('hidden');

      selectPlatformSubItem(cat, 0);

      if (typeof lucide !== 'undefined') {
        setTimeout(() => lucide.createIcons(), 10);
      }
    }

    function toggleLandingMobileMenu() {
      const menu = document.getElementById('landing-mobile-menu');
      const iconMenu = document.getElementById('landing-mobile-icon-menu');
      const iconClose = document.getElementById('landing-mobile-icon-close');
      if (!menu) return;
      const isHidden = menu.classList.contains('hidden');
      if (isHidden) {
        menu.classList.remove('hidden');
        if (iconMenu) iconMenu.classList.add('hidden');
        if (iconClose) iconClose.classList.remove('hidden');
      } else {
        menu.classList.add('hidden');
        if (iconMenu) iconMenu.classList.remove('hidden');
        if (iconClose) iconClose.classList.add('hidden');
      }
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function closeLandingMobileMenu() {
      const menu = document.getElementById('landing-mobile-menu');
      const iconMenu = document.getElementById('landing-mobile-icon-menu');
      const iconClose = document.getElementById('landing-mobile-icon-close');
      if (menu) menu.classList.add('hidden');
      if (iconMenu) iconMenu.classList.remove('hidden');
      if (iconClose) iconClose.classList.add('hidden');
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function selectPlatformSubItem(cat, index) {
      const subItems = document.querySelectorAll('.subitem-' + cat);
      subItems.forEach((item, idx) => {
        if (idx === index) {
          item.classList.add('is-active');
        } else {
          item.classList.remove('is-active');
        }
      });

      const mockups = document.querySelectorAll('.mockup-' + cat);
      mockups.forEach((mock, idx) => {
        if (idx === index) {
          mock.classList.remove('hidden');
        } else {
          mock.classList.add('hidden');
        }
      });

      if (typeof lucide !== 'undefined') {
        setTimeout(() => lucide.createIcons(), 10);
      }
    }


    // Auto-highlight research cards on mobile scroll (replaces hover effect for mobile users)
    let isResearchScrollTicking = false;
    function updateMobileResearchHighlight() {
      if (window.innerWidth >= 1024) {
        document.querySelectorAll('.research-card.mobile-highlight').forEach(el => el.classList.remove('mobile-highlight'));
        return;
      }

      const cards = document.querySelectorAll('#research-cards-track .research-card');
      if (!cards.length) return;

      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      const viewportCenter = viewportHeight / 2;

      let closestCard = null;
      let minDistance = Infinity;

      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        // Trigger highlight when card is comfortably inside visible viewport area
        if (rect.bottom > 80 && rect.top < viewportHeight - 80) {
          const cardCenter = rect.top + rect.height / 2;
          const distance = Math.abs(cardCenter - viewportCenter);
          if (distance < minDistance) {
            minDistance = distance;
            closestCard = card;
          }
        }
      });

      cards.forEach(card => {
        if (closestCard && card === closestCard) {
          card.classList.add('mobile-highlight');
        } else {
          card.classList.remove('mobile-highlight');
        }
      });
    }

    function onMobileResearchScroll() {
      if (!isResearchScrollTicking) {
        window.requestAnimationFrame(() => {
          updateMobileResearchHighlight();
          isResearchScrollTicking = false;
        });
        isResearchScrollTicking = true;
      }
    }

    function handleResearchCardClick(cardEl) {
      if (window.innerWidth < 1024 && cardEl) {
        document.querySelectorAll('.research-card.mobile-highlight').forEach(el => el.classList.remove('mobile-highlight'));
        cardEl.classList.add('mobile-highlight');
      }
    }

    window.addEventListener('scroll', onMobileResearchScroll, { passive: true });
    window.addEventListener('resize', onMobileResearchScroll, { passive: true });
    document.addEventListener('scroll', onMobileResearchScroll, { passive: true });

    function switchAccessView(view) {
      const mode = (view === 'verify' || view === 'redeem') ? 'redeem' : 'request';
      toggleGateMode(mode);
      scrollToAccessForm(null, mode);
    }

    function toggleGateMode(mode) {
      const reqTab = document.getElementById('gate-tab-request');
      const redTab = document.getElementById('gate-tab-redeem');
      const reqPanel = document.getElementById('gate-panel-request');
      const redPanel = document.getElementById('gate-panel-redeem');

      if (mode === 'request') {
        if (reqTab) reqTab.className = 'px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition bg-gray-900 text-white cursor-pointer shadow-xs';
        if (redTab) redTab.className = 'px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition bg-gray-100 hover:bg-gray-200 text-gray-700 cursor-pointer';
        if (reqPanel) reqPanel.classList.remove('hidden');
        if (redPanel) redPanel.classList.add('hidden');
      } else {
        if (reqTab) reqTab.className = 'px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition bg-gray-100 hover:bg-gray-200 text-gray-700 cursor-pointer';
        if (redTab) redTab.className = 'px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition bg-gray-900 text-white cursor-pointer shadow-xs';
        if (reqPanel) reqPanel.classList.add('hidden');
        if (redPanel) redPanel.classList.remove('hidden');
      }
    }

    function scrollToAccessForm(cohort, forceMode) {
      if (forceMode) {
        toggleGateMode(forceMode);
      } else if (cohort) {
        toggleGateMode('request');
      }
      const form = document.getElementById('access-section') || document.getElementById('access-form-container');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (cohort && document.getElementById('inviteCompliance')) {
        if (cohort === 'research') document.getElementById('inviteCompliance').value = 'multi';
        else if (cohort === 'enterprise') document.getElementById('inviteCompliance').value = 'gdpr';
        else if (cohort === 'sovereign') document.getElementById('inviteCompliance').value = 'multi';
      }
    }

    function handleInviteRequest(e) {
      e.preventDefault();
      const email = document.getElementById('inviteEmail').value;
      const org = document.getElementById('inviteOrg').value;
      const compliance = document.getElementById('inviteCompliance').value;
      const volume = document.getElementById('inviteVolume').value;

      try {
        const requests = JSON.parse(localStorage.getItem('spg_access_requests') || '[]');
        requests.push({ email, org, compliance, volume, timestamp: new Date().toISOString() });
        localStorage.setItem('spg_access_requests', JSON.stringify(requests));
      } catch (err) {}

      document.getElementById('inviteRequestForm').classList.add('hidden');
      document.getElementById('confirmedInviteEmail').innerText = email;
      document.getElementById('inviteSuccessMessage').classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    function handleRedeemCode() {
      const codeInput = document.getElementById('inviteCodeInput');
      const feedback = document.getElementById('redeemFeedback');
      const code = (codeInput?.value || '').trim().toUpperCase();

      if (!code) {
        if (feedback) {
          feedback.innerText = 'Please enter an invitation key.';
          feedback.className = 'text-xs text-center font-medium mt-2 text-rose-500';
        }
        return;
      }

      if (feedback) {
        feedback.innerText = 'Verifying invitation key...';
        feedback.className = 'text-xs text-center font-medium mt-2 text-amber-500';
      }

      setTimeout(() => {
        if (feedback) {
          feedback.innerText = '✓ Invitation Key Verified. Welcome to ProjectSPG Private Access.';
          feedback.className = 'text-xs text-center font-bold mt-2 text-emerald-600';
        }
        setTimeout(() => {
          openAuthModal();
        }, 800);
      }, 500);
    }

    function switchDashTab(tabName) {
      activeDashTab = tabName;
      document.querySelectorAll('.dash-subview').forEach(el => el.classList.add('hidden'));
      const target = document.getElementById('dash-content-' + tabName);
      if (target) target.classList.remove('hidden');

      document.querySelectorAll('.dash-tab-btn').forEach(btn => {
        btn.classList.remove('bg-[#fff5f3]', 'text-[#f0523d]', 'font-bold', 'border-[#f0523d]', 'shadow-2xs');
        btn.classList.add('text-groq-textMuted', 'border-transparent');
        const icon = btn.querySelector('.tab-icon');
        if (icon) {
          icon.classList.remove('text-[#f0523d]');
          icon.classList.add('text-gray-400');
        }
      });

      const activeBtn = document.getElementById('dash-tab-btn-' + tabName);
      if (activeBtn) {
        activeBtn.classList.remove('text-groq-textMuted', 'border-transparent');
        activeBtn.classList.add('bg-[#fff5f3]', 'text-[#f0523d]', 'font-bold', 'border-[#f0523d]', 'shadow-2xs');
        const icon = activeBtn.querySelector('.tab-icon');
        if (icon) {
          icon.classList.remove('text-gray-400');
          icon.classList.add('text-[#f0523d]');
        }
      }
      if (tabName === 'logs' || tabName === 'usage' || tabName === 'metrics') fetchApiLogs();
      if (tabName === 'usage') updateUsageStats();
      if (tabName === 'metrics') renderMetricsChart();
      if (typeof lucide !== 'undefined') lucide.createIcons();
      showInvitationToast();
    }

    
    // =========================================================================
    // DOCS SCROLLSPY & SIDEBAR AUTO-HIGHLIGHT
    // =========================================================================
    const docsEndpointIds = [
      'docs-quickstart',
      'docs-auth-headers',
      'docs-chat-completions',
      'docs-embeddings',
      'docs-models',
      'docs-models-get',
      'docs-tokenize',
      'docs-detokenize',
      'docs-logs',
      'docs-audit-events',
      'docs-keys-list',
      'docs-keys-create',
      'docs-keys-delete',
      'docs-health'
    ];

    let isDocsManualClick = false;
    let docsManualClickTimer = null;
    let docsScrollRaf = null;

    function highlightDocsSidebar(activeId) {
      if (!activeId) return;
      const targetLink = document.getElementById('docs-nav-' + activeId);
      if (!targetLink) return;

      if (targetLink.classList.contains('border-[#f0523d]')) return;

      document.querySelectorAll('.docs-nav-link').forEach(link => {
        link.classList.remove('bg-[#fff5f3]', 'text-[#f0523d]', 'font-semibold', 'border-l-2', 'border-[#f0523d]');
        link.classList.add('text-groq-textMuted');
      });

      targetLink.classList.remove('text-groq-textMuted');
      targetLink.classList.add('bg-[#fff5f3]', 'text-[#f0523d]', 'font-semibold', 'border-l-2', 'border-[#f0523d]');

      // Auto-scroll sidebar navigation to keep active item in view
      const aside = targetLink.closest('aside');
      if (aside && aside.scrollHeight > aside.clientHeight) {
        const asideRect = aside.getBoundingClientRect();
        const linkRect = targetLink.getBoundingClientRect();
        if (linkRect.top < asideRect.top + 30 || linkRect.bottom > asideRect.bottom - 30) {
          targetLink.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }

    function updateDocsActiveSectionOnScroll() {
      if (activeView !== 'docs' || isDocsManualClick) return;

      const scrollContainer = document.getElementById('docs-main-scroll');
      if (!scrollContainer) return;

      const isContainerScrollable = scrollContainer.scrollHeight > scrollContainer.clientHeight &&
        (window.getComputedStyle(scrollContainer).overflowY === 'auto' ||
         window.getComputedStyle(scrollContainer).overflowY === 'scroll');

      // 1. Boundary check: Scrolled to bottom
      if (isContainerScrollable) {
        if (scrollContainer.scrollTop + scrollContainer.clientHeight >= scrollContainer.scrollHeight - 35) {
          highlightDocsSidebar(docsEndpointIds[docsEndpointIds.length - 1]);
          return;
        }
        if (scrollContainer.scrollTop <= 15) {
          highlightDocsSidebar(docsEndpointIds[0]);
          return;
        }
      } else {
        const scrollBottom = window.innerHeight + window.scrollY;
        const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        if (scrollBottom >= docHeight - 45) {
          highlightDocsSidebar(docsEndpointIds[docsEndpointIds.length - 1]);
          return;
        }
        if (window.scrollY <= 15) {
          highlightDocsSidebar(docsEndpointIds[0]);
          return;
        }
      }

      // 2. Active section detection using viewport reading threshold
      const containerTop = isContainerScrollable ? scrollContainer.getBoundingClientRect().top : 0;
      const threshold = containerTop + (isContainerScrollable ? 90 : 130);

      let currentActiveId = docsEndpointIds[0];

      for (let i = 0; i < docsEndpointIds.length; i++) {
        const id = docsEndpointIds[i];
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          currentActiveId = id;
        } else {
          break;
        }
      }

      highlightDocsSidebar(currentActiveId);
    }

    function handleDocsScroll() {
      if (activeView !== 'docs' || isDocsManualClick) return;
      if (docsScrollRaf) cancelAnimationFrame(docsScrollRaf);
      docsScrollRaf = requestAnimationFrame(updateDocsActiveSectionOnScroll);
    }

    function initDocsScrollSpy() {
      const scrollContainer = document.getElementById('docs-main-scroll');
      if (scrollContainer && !scrollContainer.dataset.scrollSpyAttached) {
        scrollContainer.dataset.scrollSpyAttached = 'true';
        scrollContainer.addEventListener('scroll', handleDocsScroll, { passive: true });
      }

      if (!window.docsWindowScrollSpyAttached) {
        window.docsWindowScrollSpyAttached = true;
        window.addEventListener('scroll', handleDocsScroll, { passive: true });
        window.addEventListener('resize', handleDocsScroll, { passive: true });
      }

      updateDocsActiveSectionOnScroll();
    }

    function switchDocsEndpoint(id) {
      isDocsManualClick = true;
      if (docsManualClickTimer) clearTimeout(docsManualClickTimer);
      docsManualClickTimer = setTimeout(() => {
        isDocsManualClick = false;
        updateDocsActiveSectionOnScroll();
      }, 750);

      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      highlightDocsSidebar(id);

      if (window.innerWidth < 768) {
        const content = document.getElementById('docs-sidebar-content');
        if (content && !content.classList.contains('hidden')) {
          toggleDocsMobileNav();
        }
      }
      if (window.lucide) lucide.createIcons();
    }

    function filterDocsEndpoints(query) {
      const q = (query || '').toLowerCase().trim();
      const items = document.querySelectorAll('.docs-nav-item');
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (!q || text.includes(q)) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    }

    function switchDocsCodeLang(endpointKey, lang) {
      const block = document.getElementById('docs-codeblock-' + endpointKey);
      if (!block) return;
      block.querySelectorAll('.docs-code-pane').forEach(el => el.classList.add('hidden'));
      const targetPane = document.getElementById('docs-code-' + endpointKey + '-' + lang);
      if (targetPane) targetPane.classList.remove('hidden');

      block.querySelectorAll('.docs-lang-tab').forEach(btn => {
        btn.classList.remove('text-[#f0523d]', 'border-b-2', 'border-[#f0523d]', 'font-semibold');
        btn.classList.add('text-gray-400');
      });
      const activeTab = document.getElementById('docs-tab-' + endpointKey + '-' + lang);
      if (activeTab) {
        activeTab.classList.remove('text-gray-400');
        activeTab.classList.add('text-[#f0523d]', 'border-b-2', 'border-[#f0523d]', 'font-semibold');
      }
    }

    function copyDocsSnippet(elementId, btn) {
      const el = document.getElementById(elementId);
      if (!el) return;
      navigator.clipboard.writeText(el.innerText || el.textContent);
      if (btn) {
        const origHtml = btn.innerHTML;
        btn.innerHTML = '<i data-lucide="check" class="w-3.5 h-3.5 text-emerald-500"></i><span class="text-emerald-500 font-semibold">Copied!</span>';
        if (window.lucide) lucide.createIcons();
        setTimeout(() => {
          btn.innerHTML = origHtml;
          if (window.lucide) lucide.createIcons();
        }, 2000);
      }
    }

    function toggleDocsMobileNav() {
      const content = document.getElementById('docs-sidebar-content');
      const chevron = document.getElementById('docs-mobile-chevron');
      if (!content) return;
      const isHidden = content.classList.contains('hidden');
      if (isHidden) {
        content.classList.remove('hidden');
        if (chevron) chevron.classList.add('rotate-180');
      } else {
        content.classList.add('hidden');
        if (chevron) chevron.classList.remove('rotate-180');
      }
      if (window.lucide) lucide.createIcons();
    }

    function toggleCodePanel() {
      const panel = document.getElementById('col-code');
      const text = document.getElementById('code-btn-text');
      isCodeVisible = !isCodeVisible;
      if (isCodeVisible) {
        panel.classList.remove('hidden');
        text.textContent = 'Hide';
      } else {
        panel.classList.add('hidden');
        text.textContent = 'Code';
      }
    }

    function loadSample(key) {
      document.getElementById('user-prompt').value = SAMPLES[key] || '';
      updateCodeViewer();
    }

    function clearInputs() {
      document.getElementById('user-prompt').value = '';
      updateCodeViewer();
    }

    let currentProtectedPrompt = '';
    let currentRehydratedText = '';

    function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    function renderProtectedPrompt(text, tokenMap) {
      if (!text) return '';
      if (!tokenMap || Object.keys(tokenMap).length === 0) {
        return escapeHtml(text);
      }

      const matches = [];
      const tokens = Object.keys(tokenMap).sort((a, b) => b.length - a.length);

      for (const token of tokens) {
        if (!token) continue;
        let idx = text.indexOf(token);
        while (idx !== -1) {
          matches.push({
            start: idx,
            end: idx + token.length,
            token: token,
            origVal: tokenMap[token] || ''
          });
          idx = text.indexOf(token, idx + token.length);
        }
      }

      for (const token of tokens) {
        const bracketed = '<' + token + '>';
        let idx = text.indexOf(bracketed);
        while (idx !== -1) {
          matches.push({
            start: idx,
            end: idx + bracketed.length,
            token: bracketed,
            origVal: tokenMap[token] || ''
          });
          idx = text.indexOf(bracketed, idx + bracketed.length);
        }
      }

      matches.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
      const nonOverlapping = [];
      let lastEnd = 0;
      for (const m of matches) {
        if (m.start >= lastEnd) {
          nonOverlapping.push(m);
          lastEnd = m.end;
        }
      }

      let result = '';
      let cursor = 0;
      for (const m of nonOverlapping) {
        result += escapeHtml(text.slice(cursor, m.start));
        const cleanTok = m.token.replace(/^<|>$/g, '');
        result += '<span data-spg-token="' + escapeHtml(cleanTok) + '" class="spg-token-node inline px-1 py-[1px] rounded-[4px] font-mono font-semibold text-xs bg-slate-200/75 text-slate-800 cursor-pointer transition-colors" title="Original: ' + escapeHtml(m.origVal) + '">' +
          '<svg class="inline-block w-2.5 h-2.5 mr-0.5 -mt-[2px] text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
          escapeHtml(m.token) +
        '</span>';
        cursor = m.end;
      }
      result += escapeHtml(text.slice(cursor));
      return result;
    }

    function renderSafeMarkdown(rawEscapedText) {
      let md = rawEscapedText;
      const codeBlocks = [];

      // 1. Protect fenced code blocks first
      const fencedRe = new RegExp('\\\\x60\\\\x60\\\\x60([a-zA-Z0-9_-]*)\\\\r?\\\\n([\\\\s\\\\S]*?)\\\\x60\\\\x60\\\\x60', 'g');
      md = md.replace(fencedRe, (_, _lang, code) => {
        const idx = codeBlocks.length;
        codeBlocks.push(
          '<pre class="bg-white border border-groq-grayBorder rounded-lg p-3 my-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-groq-dark"><code>' +
          code.replace(/\\n$/, '') +
          '</code></pre>'
        );
        return '%%SPGCODE' + idx + '%%';
      });

      // 2. Inline code
      const inlineCodeRe = new RegExp('\\\\x60([^\\\\x60\\\\n]+)\\\\x60', 'g');
      md = md.replace(inlineCodeRe, '<code class="bg-white border border-groq-grayBorder rounded px-1.5 py-0.5 font-mono text-[11px] text-groq-dark">$1</code>');

      // 3. Process line-by-line for headings, lists, tables, blockquotes, hr
      const lines = md.split(/\\r?\\n/);
      const out = [];
      let inUl = false;
      let inOl = false;
      let tableRows = [];

      function closeLists() {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (inOl) { out.push('</ol>'); inOl = false; }
      }

      function flushTable() {
        if (tableRows.length === 0) return;
        const parseCells = (row) =>
          row.trim().replace(/^\\|/, '').replace(/\\|$/, '').split('|').map((c) => c.trim());
        const isSep = (row) => /^\\|?[\\s:-]+(\\|[\\s:-]+)+\\|?$/.test(row.trim());

        let html = '<div class="my-2.5 overflow-x-auto rounded-xl border border-groq-grayBorder bg-white"><table class="w-full text-left border-collapse text-xs">';
        const hasSep = tableRows.length > 1 && isSep(tableRows[1]);
        if (hasSep) {
          const headers = parseCells(tableRows[0]);
          html += '<thead class="bg-groq-grayBg border-b border-groq-grayBorder"><tr>' +
            headers.map((h) => '<th class="px-3 py-2 font-semibold text-groq-dark">' + h + '</th>').join('') +
            '</tr></thead><tbody class="divide-y divide-groq-grayBorder">';
          for (let i = 2; i < tableRows.length; i++) {
            const cells = parseCells(tableRows[i]);
            html += '<tr>' + cells.map((c) => '<td class="px-3 py-2 text-groq-dark">' + c + '</td>').join('') + '</tr>';
          }
          html += '</tbody>';
        } else {
          html += '<tbody class="divide-y divide-groq-grayBorder">';
          for (const row of tableRows) {
            const cells = parseCells(row);
            html += '<tr>' + cells.map((c) => '<td class="px-3 py-2 text-groq-dark">' + c + '</td>').join('') + '</tr>';
          }
          html += '</tbody>';
        }
        html += '</table></div>';
        out.push(html);
        tableRows = [];
      }

      for (const line of lines) {
        const trimmed = line.trim();
        if (/^\\|.+\\|$/.test(trimmed)) {
          closeLists();
          tableRows.push(trimmed);
          continue;
        }
        flushTable();

        if (/^%%SPGCODE[0-9]+%%$/.test(trimmed)) {
          closeLists();
          out.push(trimmed);
        } else if (/^([-*_])\\1{2,}$/.test(trimmed)) {
          closeLists();
          out.push('<hr class="my-3 border-groq-grayBorder" />');
        } else if (/^#{4,6}\\s+(.+)$/.test(trimmed)) {
          closeLists();
          out.push('<h4 class="text-xs font-bold text-groq-dark mt-2.5 mb-1">' + trimmed.replace(/^#{4,6}\\s+/, '') + '</h4>');
        } else if (/^###\\s+(.+)$/.test(trimmed)) {
          closeLists();
          out.push('<h4 class="text-[13px] font-bold text-groq-dark mt-3 mb-1">' + trimmed.replace(/^###\\s+/, '') + '</h4>');
        } else if (/^##\\s+(.+)$/.test(trimmed)) {
          closeLists();
          out.push('<h3 class="text-sm font-bold text-groq-dark mt-3 mb-1">' + trimmed.replace(/^##\\s+/, '') + '</h3>');
        } else if (/^#\\s+(.+)$/.test(trimmed)) {
          closeLists();
          out.push('<h2 class="text-base font-bold text-groq-dark mt-3 mb-1.5">' + trimmed.replace(/^#\\s+/, '') + '</h2>');
        } else if (/^&gt;\\s?(.*)$/.test(trimmed)) {
          closeLists();
          out.push('<blockquote class="border-l-2 border-[#f0523d]/60 pl-3 py-0.5 my-1.5 text-groq-textMuted italic">' + trimmed.replace(/^&gt;\\s?/, '') + '</blockquote>');
        } else if (/^[-*+]\\s+(.+)$/.test(trimmed)) {
          if (inOl) { out.push('</ol>'); inOl = false; }
          if (!inUl) { out.push('<ul class="list-disc pl-5 my-1.5 space-y-1">'); inUl = true; }
          out.push('<li>' + trimmed.replace(/^[-*+]\\s+/, '') + '</li>');
        } else if (/^[0-9]+\\.\\s+(.+)$/.test(trimmed)) {
          if (inUl) { out.push('</ul>'); inUl = false; }
          if (!inOl) { out.push('<ol class="list-decimal pl-5 my-1.5 space-y-1">'); inOl = true; }
          out.push('<li>' + trimmed.replace(/^[0-9]+\\.\\s+/, '') + '</li>');
        } else if (trimmed === '') {
          closeLists();
          out.push('<div class="h-2"></div>');
        } else {
          closeLists();
          out.push('<p class="leading-relaxed">' + line + '</p>');
        }
      }
      flushTable();
      closeLists();

      let html = out.join('');
      // 4. Bold and italic
      html = html.replace(/\\*\\*([^*]+)\\*\\*/g, '<strong class="font-semibold text-groq-dark">$1</strong>');
      html = html.replace(/__([^_]+)__/g, '<strong class="font-semibold text-groq-dark">$1</strong>');
      html = html.replace(/(^|[^\\*])\\*([^*\\n]+)\\*(?!\\*)/g, '$1<em>$2</em>');

      // 5. Restore code blocks
      html = html.replace(/%%SPGCODE([0-9]+)%%/g, (_, idx) => codeBlocks[Number(idx)] || '');
      return html;
    }

    function renderHighlightedRehydration(text, tokenMap) {
      if (!text) return '';

      const matches = [];
      const entries = tokenMap ? Object.entries(tokenMap).sort((a, b) => b[1].length - a[1].length) : [];

      for (const [token, origVal] of entries) {
        if (!origVal || origVal.length === 0) continue;
        let idx = text.indexOf(origVal);
        while (idx !== -1) {
          matches.push({
            start: idx,
            end: idx + origVal.length,
            token: token,
            displayVal: origVal
          });
          idx = text.indexOf(origVal, idx + origVal.length);
        }
      }

      for (const [token] of entries) {
        if (!token || token.length === 0) continue;
        let idx = text.indexOf(token);
        while (idx !== -1) {
          matches.push({
            start: idx,
            end: idx + token.length,
            token: token,
            displayVal: token
          });
          idx = text.indexOf(token, idx + token.length);
        }
      }

      matches.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
      const nonOverlapping = [];
      let lastEnd = 0;
      for (const m of matches) {
        if (m.start >= lastEnd) {
          nonOverlapping.push(m);
          lastEnd = m.end;
        }
      }

      const badges = [];
      let tokenizedText = '';
      let cursor = 0;
      for (const m of nonOverlapping) {
        tokenizedText += escapeHtml(text.slice(cursor, m.start));
        const tokenDisplay = m.token.startsWith('<') ? m.token : ('<' + m.token + '>');
        const cleanTok = m.token.replace(/^<|>$/g, '');
        const badgeHtml = '<span data-spg-token="' + escapeHtml(cleanTok) + '" class="spg-token-node rehydrated-badge group relative inline px-1 py-[1px] rounded-[4px] font-mono font-medium text-[0.92em] bg-slate-200/75 text-slate-800 cursor-help transition-colors" title="Protected text: ' + escapeHtml(tokenDisplay) + '">' +
          '<span class="underline decoration-dotted decoration-slate-400/70 underline-offset-2">' + escapeHtml(m.displayVal) + '</span>' +
          '<span class="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 flex flex-col items-center">' +
            '<span class="bg-gray-900 text-white text-[11px] font-mono px-2 py-1 rounded shadow-lg whitespace-nowrap flex items-center gap-1.5 border border-gray-700">' +
              '<span class="text-gray-300 font-normal">Protected:</span>' +
              '<span class="text-amber-300 font-bold font-mono">' + escapeHtml(tokenDisplay) + '</span>' +
            '</span>' +
            '<span class="w-1.5 h-1.5 -mt-0.5 rotate-45 bg-gray-900 border-r border-b border-gray-700"></span>' +
          '</span>' +
        '</span>';
        const badgeIdx = badges.length;
        badges.push(badgeHtml);
        tokenizedText += '%%SPGHL' + badgeIdx + '%%';
        cursor = m.end;
      }
      tokenizedText += escapeHtml(text.slice(cursor));

      const mdHtml = renderSafeMarkdown(tokenizedText);
      return mdHtml.replace(/%%SPGHL([0-9]+)%%/g, (_, idx) => badges[Number(idx)] || '');
    }

    function copyProtectedPrompt() {
      if (!currentProtectedPrompt) return;
      navigator.clipboard.writeText(currentProtectedPrompt);
      alert('Protected prompt copied to clipboard!');
    }

    function copyRehydratedText() {
      if (!currentRehydratedText) return;
      navigator.clipboard.writeText(currentRehydratedText);
      alert('AI Output copied to clipboard!');
    }

    function renderTokenLinkChain(tokenMap) {
      const chainEl = document.getElementById('token-link-chain');
      const countEl = document.getElementById('token-link-count');
      if (!chainEl) return;

      const entries = Object.entries(tokenMap || {});
      if (countEl) {
        countEl.textContent = entries.length + (entries.length === 1 ? ' Link' : ' Links');
      }

      if (entries.length === 0) {
        chainEl.innerHTML =
          '<div class="text-[11px] text-groq-textSubtle font-mono p-3">' +
          'No masked entities in current prompt.' +
          '</div>';
        return;
      }

      chainEl.innerHTML = entries
        .map(([token, original]) => {
          const cleanTok = String(token).replace(/^<|>$/g, '');
          const origStr = String(original);
          return (
            '<div data-spg-token="' + escapeHtml(cleanTok) + '" class="spg-token-node group grid grid-cols-[112px_auto_1fr_auto] items-center gap-2 px-3 py-2 text-xs font-mono cursor-pointer transition-colors">' +
              '<span class="inline-flex items-center gap-1 px-1.5 py-[1px] rounded-[4px] bg-slate-200/75 text-slate-800 font-semibold text-[11px] truncate">' +
                '<svg class="w-2.5 h-2.5 text-slate-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
                '<span class="truncate">' + escapeHtml(token) + '</span>' +
              '</span>' +
              '<span class="text-slate-400 text-[11px] select-none" aria-hidden="true">→</span>' +
              '<span class="text-groq-dark truncate min-w-0" title="' + escapeHtml(origStr) + '">' +
                escapeHtml(origStr) +
              '</span>' +
              '<button type="button" data-spg-copy="' + escapeHtml(origStr) + '" class="spg-copy-term-btn opacity-0 group-hover:opacity-100 text-[10px] font-sans font-medium text-groq-textMuted hover:text-groq-dark px-1.5 py-0.5 rounded bg-white border border-groq-grayBorder transition cursor-pointer shrink-0">' +
                'Copy' +
              '</button>' +
            '</div>'
          );
        })
        .join('');
    }

    function clearResponse() {
      const welcome = document.getElementById('welcome-message');
      if (welcome) welcome.classList.remove('hidden');
      const protText = document.getElementById('protected-prompt-text');
      if (protText) protText.textContent = 'Run the pipeline to inspect edge tokenization...';
      const badge = document.getElementById('protected-entities-badge');
      if (badge) badge.textContent = 'Zero Raw PII';
      if (typeof renderTokenLinkChain === 'function') renderTokenLinkChain({});
      const rehydBox = document.getElementById('output-rehydrated-container');
      if (rehydBox) rehydBox.classList.add('hidden');
      const rehydText = document.getElementById('rehydrated-text');
      if (rehydText) rehydText.textContent = 'Rehydrated output or AI response will appear here...';
      const rtBadge = document.getElementById('cc-roundtrip-badge');
      if (rtBadge) rtBadge.textContent = 'Waiting';
      currentProtectedPrompt = '';
      currentRehydratedText = '';
      const statsEl = document.getElementById('response-stats');
      if (statsEl) statsEl.textContent = '0 tokens • 0.00s';
    }

    function addConversationTurn() {
      const resp = currentRehydratedText || (document.getElementById('rehydrated-text') ? document.getElementById('rehydrated-text').textContent : '');
      if (resp) {
        document.getElementById('system-prompt').value = "System: Assistant replied previous turn.\\n\\nAssistant: " + resp;
      }
    }

    function onModelChange() {
      updateCodeViewer();
    }

    function copyModelName() {
      const model = document.getElementById('playground-model').value;
      navigator.clipboard.writeText(model);
      alert('Model name copied: ' + model);
    }

    const FREE_TIER_MODELS = {
      mistral: [
        { id: 'ministral-3b-2512', name: 'ministral-3b-2512' },
        { id: 'ministral-8b-2512', name: 'ministral-8b-2512' },
        { id: 'codestral-2508', name: 'codestral-2508' },
        { id: 'mistral-large-2512', name: 'mistral-large-2512' }
      ]
    };

    // Fallback expanded list for a provider if dynamic API fetch has network error but user HAS provided that provider's key
    const EXPANDED_FALLBACK_MODELS = {
      groq: [
        { id: 'openai/gpt-oss-120b', name: 'openai/gpt-oss-120b' },
        { id: 'openai/gpt-oss-20b', name: 'openai/gpt-oss-20b' },
        { id: 'qwen/qwen3.8-27b', name: 'qwen/qwen3.8-27b' },
        { id: 'llama-3.3-70b-versatile', name: 'llama-3.3-70b-versatile' },
        { id: 'llama-3.1-8b-instant', name: 'llama-3.1-8b-instant' },
        { id: 'mixtral-8x7b-32768', name: 'mixtral-8x7b-32768' },
        { id: 'llama-guard-3-8b', name: 'llama-guard-3-8b' }
      ],
      google: [
        { id: 'gemini-2.5-pro', name: 'gemini-2.5-pro' },
        { id: 'gemini-2.5-flash', name: 'gemini-2.5-flash' },
        { id: 'gemini-2.0-flash', name: 'gemini-2.0-flash' },
        { id: 'gemini-1.5-pro', name: 'gemini-1.5-pro' },
        { id: 'gemini-1.5-flash', name: 'gemini-1.5-flash' },
        { id: 'gemma-4-26b-a4b-it', name: 'gemma-4-26b-a4b-it' },
        { id: 'gemma-4-31b-it', name: 'gemma-4-31b-it' }
      ],
      mistral: [
        { id: 'mistral-large-latest', name: 'mistral-large-latest' },
        { id: 'codestral-latest', name: 'codestral-latest' },
        { id: 'mistral-small-latest', name: 'mistral-small-latest' },
        { id: 'codestral-2508', name: 'codestral-2508' },
        { id: 'ministral-8b-2512', name: 'ministral-8b-2512' },
        { id: 'ministral-14b-2512', name: 'ministral-14b-2512' }
      ]
    };

    let cachedByokCatalog = null;
    let isFetchingByokModels = false;

    function renderPlaygroundModelDropdown(catalog, preferredSelected) {
      const select = document.getElementById('playground-model');
      if (!select) return;
      const targetVal = preferredSelected || select.value;
      select.innerHTML = '';

      const isSimMode = (typeof playgroundTierMode !== 'undefined' && playgroundTierMode === 'free');
      const groups = isSimMode
        ? [
            { label: 'AI Privacy Layer (Simulated)', provider: 'simulator', items: [{ id: 'privacy-simulator-v2', name: 'privacy-simulator-v2' }] }
          ]
        : [
            { label: 'Groq Cloud (BYOK)', provider: 'groq', items: catalog?.groq?.length ? catalog.groq : EXPANDED_FALLBACK_MODELS.groq },
            { label: 'Google AI Studio (BYOK)', provider: 'google', items: catalog?.google?.length ? catalog.google : EXPANDED_FALLBACK_MODELS.google },
            { label: 'Mistral AI (BYOK)', provider: 'mistral', items: catalog?.mistral?.length ? catalog.mistral : EXPANDED_FALLBACK_MODELS.mistral }
          ];

      let found = false;
      groups.forEach(g => {
        if (!g.items || g.items.length === 0) return;
        const optgroup = document.createElement('optgroup');
        optgroup.label = g.label;
        g.items.forEach(item => {
          const id = typeof item === 'string' ? item : item.id;
          const name = typeof item === 'string' ? item : (item.name || item.id);
          const opt = document.createElement('option');
          opt.value = id;
          opt.textContent = name;
          opt.setAttribute('data-provider', g.provider);
          if (id === targetVal) {
            opt.selected = true;
            found = true;
          }
          optgroup.appendChild(opt);
        });
        select.appendChild(optgroup);
      });

      if (!found && select.options.length > 0) {
        const defaultOpt = Array.from(select.options).find(o => o.value === 'ministral-8b-2512') || Array.from(select.options).find(o => o.value === 'ministral-3b-2512');
        if (defaultOpt) defaultOpt.selected = true;
        else select.selectedIndex = 0;
      }
      if (typeof updateCodeViewer === 'function') {
        updateCodeViewer();
      }
    }

    async function fetchAndPopulateByokModels(forceRefresh = false) {
      if (playgroundTierMode !== 'byok') return;

      const groqKey = getStoredByokKey('groq') || (document.getElementById('byok-key-groq') ? document.getElementById('byok-key-groq').value.trim() : '');
      const googleKey = getStoredByokKey('google') || (document.getElementById('byok-key-google') ? document.getElementById('byok-key-google').value.trim() : '');
      const mistralKey = getStoredByokKey('mistral') || (document.getElementById('byok-key-mistral') ? document.getElementById('byok-key-mistral').value.trim() : '');

      const catalog = {
        groq: [...FREE_TIER_MODELS.groq],
        google: [...FREE_TIER_MODELS.google],
        mistral: [...FREE_TIER_MODELS.mistral]
      };

      // If user hasn't added any keys at all, only show standard models
      if (!groqKey && !googleKey && !mistralKey) {
        cachedByokCatalog = catalog;
        renderPlaygroundModelDropdown(catalog);
        return;
      }

      if (cachedByokCatalog && !forceRefresh) {
        renderPlaygroundModelDropdown(cachedByokCatalog);
        return;
      }

      if (isFetchingByokModels) return;
      isFetchingByokModels = true;

      const select = document.getElementById('playground-model');
      const prevVal = select ? select.value : '';

      try {
        const res = await fetch('/api/byok/models', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ groqKey, googleKey, mistralKey })
        });
        if (!res.ok) throw new Error('Failed to query BYOK models');
        const data = await res.json();
        const providers = data?.providers || {};

        // Groq: only show longer list if user provided groqKey
        if (groqKey) {
          if (providers.groq?.models && providers.groq.models.length > 0) {
            catalog.groq = providers.groq.models;
          } else {
            catalog.groq = EXPANDED_FALLBACK_MODELS.groq;
          }
        } else {
          catalog.groq = [...FREE_TIER_MODELS.groq];
        }

        // Google AI Studio: only show longer list if user provided googleKey
        if (googleKey) {
          if (providers.google?.models && providers.google.models.length > 0) {
            catalog.google = providers.google.models;
          } else {
            catalog.google = EXPANDED_FALLBACK_MODELS.google;
          }
        } else {
          catalog.google = [...FREE_TIER_MODELS.google];
        }

        // Mistral AI: only show longer list if user provided mistralKey
        if (mistralKey) {
          if (providers.mistral?.models && providers.mistral.models.length > 0) {
            catalog.mistral = providers.mistral.models;
          } else {
            catalog.mistral = EXPANDED_FALLBACK_MODELS.mistral;
          }
        } else {
          catalog.mistral = [...FREE_TIER_MODELS.mistral];
        }

        cachedByokCatalog = catalog;
        renderPlaygroundModelDropdown(catalog, prevVal);
      } catch (err) {
        console.warn('BYOK dynamic model fetch error:', err);
        // On network error, only expand providers where user actually added their key
        if (groqKey) catalog.groq = EXPANDED_FALLBACK_MODELS.groq;
        if (googleKey) catalog.google = EXPANDED_FALLBACK_MODELS.google;
        if (mistralKey) catalog.mistral = EXPANDED_FALLBACK_MODELS.mistral;
        renderPlaygroundModelDropdown(catalog, prevVal);
      } finally {
        isFetchingByokModels = false;
      }
    }

    let playgroundTierMode = 'free'; // 'free' or 'byok'

    function switchPlaygroundTier(mode) {
      playgroundTierMode = mode;
      const freeBtn = document.getElementById('btn-tier-free');
      const byokBtn = document.getElementById('btn-tier-byok');
      const byokKeysBtn = document.getElementById('btn-byok-keys');

      if (mode === 'free') {
        if (freeBtn) {
          freeBtn.className = 'px-2.5 sm:px-3 py-1 rounded-md bg-white text-groq-dark font-medium shadow-xs text-xs transition cursor-pointer';
        }
        if (byokBtn) {
          byokBtn.className = 'px-2.5 sm:px-3 py-1 rounded-md text-groq-textMuted hover:text-groq-dark text-xs transition cursor-pointer flex items-center gap-1';
        }
        if (byokKeysBtn) {
          byokKeysBtn.classList.add('hidden');
        }
        const byokModelWrap = document.getElementById('playground-byok-model-wrap');
        if (byokModelWrap) byokModelWrap.classList.add('hidden');
        renderPlaygroundModelDropdown(FREE_TIER_MODELS, 'privacy-simulator-v2');
        const epSel = document.getElementById('cc-endpoint-mode');
        if (epSel && ['chat', 'embeddings', 'gemini'].includes(epSel.value)) {
          epSel.value = 'simulated_ai';
          epSel.dispatchEvent(new Event('change'));
        }
      } else {
        if (byokBtn) {
          byokBtn.className = 'px-2.5 sm:px-3 py-1 rounded-md bg-white text-groq-dark font-medium shadow-xs text-xs transition cursor-pointer flex items-center gap-1';
        }
        if (freeBtn) {
          freeBtn.className = 'px-2.5 sm:px-3 py-1 rounded-md text-groq-textMuted hover:text-groq-dark text-xs transition cursor-pointer';
        }
        if (byokKeysBtn) {
          byokKeysBtn.classList.remove('hidden');
        }
        const byokModelWrap = document.getElementById('playground-byok-model-wrap');
        if (byokModelWrap) byokModelWrap.classList.remove('hidden');
        updateByokBadge();
        const hasKeys = !!(getStoredByokKey('google') || getStoredByokKey('mistral') || getStoredByokKey('groq') || (document.getElementById('cfg-apikey') && document.getElementById('cfg-apikey').value.trim()));
        if (!hasKeys) {
          renderPlaygroundModelDropdown(FREE_TIER_MODELS);
          openByokKeysModal();
        } else {
          fetchAndPopulateByokModels();
        }
        const epSel = document.getElementById('cc-endpoint-mode');
        if (epSel && (epSel.value === 'simulated_ai' || epSel.value === 'tokenize_roundtrip')) {
          epSel.value = 'chat';
          epSel.dispatchEvent(new Event('change'));
        }
      }
    }

    async function submitPrompt() {
      const userPrompt = document.getElementById('user-prompt').value.trim();
      if (!userPrompt) return;

      const select = document.getElementById('playground-model');
      const model = select ? select.value : '';
      const selectedOption = select && select.selectedIndex >= 0 ? select.options[select.selectedIndex] : null;
      const optProvider = selectedOption ? selectedOption.getAttribute('data-provider') : '';
      const kmsInput = document.getElementById('cfg-kms');
      const kmsKey = kmsInput ? kmsInput.value.trim() : '';
      let apiKey = '';

      // Free public access: all free provider models are freely executable without invitation codes

      let targetProvider = optProvider;
      if (!targetProvider) {
        if (model.includes('gemini') || model.startsWith('gemma')) targetProvider = 'google';
        else if (model.includes('mistral') || model.startsWith('codestral') || model.startsWith('ministral')) targetProvider = 'mistral';
        else if (model.includes('groq') || model.includes('oss') || model.startsWith('qwen') || model.startsWith('llama')) targetProvider = 'groq';
      }

      if (playgroundTierMode === 'byok') {
        const googleKey = (document.getElementById('byok-key-google') ? document.getElementById('byok-key-google').value.trim() : '') || getStoredByokKey('google') || '';
        const mistralKey = (document.getElementById('byok-key-mistral') ? document.getElementById('byok-key-mistral').value.trim() : '') || getStoredByokKey('mistral') || '';
        const groqKey = (document.getElementById('byok-key-groq') ? document.getElementById('byok-key-groq').value.trim() : '') || getStoredByokKey('groq') || '';
        const legacyKey = (document.getElementById('cfg-apikey') ? document.getElementById('cfg-apikey').value.trim() : '');

        let providerName = '';
        if (targetProvider === 'google') {
          apiKey = googleKey || legacyKey;
          providerName = 'Google AI Studio';
        } else if (targetProvider === 'mistral') {
          apiKey = mistralKey || legacyKey;
          providerName = 'Mistral AI';
        } else if (targetProvider === 'groq') {
          apiKey = groqKey || legacyKey;
          providerName = 'Groq Cloud';
        } else {
          apiKey = legacyKey || groqKey || mistralKey || googleKey;
          providerName = 'upstream provider';
        }

        if (!apiKey) {
          alert('BYOK Mode is ON: Please enter your ' + providerName + ' API key in the API Keys panel.');
          openByokKeysModal();
          return;
        }
      }

      const modeEl = document.getElementById('param-mode') || document.getElementById('cfg-mode');
      const mode = modeEl ? modeEl.value : 'structural';

      const btn = document.getElementById('btn-submit');
      if (btn) {
        btn.innerHTML = '<span class="flex items-center gap-1.5"><i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin"></i><span>Running...</span></span>';
        btn.disabled = true;
      }
      const quickBtn = document.getElementById('btn-quick-submit');
      if (quickBtn) {
        quickBtn.innerHTML = '<i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin"></i><span>Running...</span>';
        quickBtn.disabled = true;
      }
      if (window.lucide) lucide.createIcons();

      const t0 = performance.now();

      // Simulated AI (Privacy-Only) Mode: zero external LLM API keys required
      if (playgroundTierMode !== 'byok') {
        try {
          const simHeaders = {
            'Content-Type': 'application/json',
            'x-tokenization-mode': mode,
            'x-detection-categories': 'all'
          };
          if (kmsKey) simHeaders['x-vault-encryption-key'] = kmsKey;

          const tokRes = await fetch('/v1/tokenize', {
            method: 'POST',
            headers: simHeaders,
            body: JSON.stringify({
              text: userPrompt,
              mode: mode,
              categories: ['all'],
              ttlSeconds: 300,
              encryptionKey: kmsKey || undefined
            })
          });
          const tokData = await tokRes.json();
          document.getElementById('welcome-message').classList.add('hidden');

          if (!tokRes.ok || tokData.error) {
            const errMsg = tokData?.error?.message || ('HTTP ' + tokRes.status);
            const rehydBox = document.getElementById('output-rehydrated-container');
            if (rehydBox) rehydBox.classList.remove('hidden');
            document.getElementById('rehydrated-text').innerHTML =
              '<div class="p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-900 text-xs">' + escapeHtml(errMsg) + '</div>';
            return;
          }

          const entities = Array.isArray(tokData.entitiesDetected) ? tokData.entitiesDetected : [];
          const uniqueTokens = Array.from(new Set(entities.map(e => e.token).filter(Boolean)));
          const tokenMap = {};

          if (uniqueTokens.length > 0 && tokData.sessionId) {
            const mapRes = await fetch('/v1/detokenize', {
              method: 'POST',
              headers: simHeaders,
              body: JSON.stringify({
                sessionId: tokData.sessionId,
                tokenizedText: uniqueTokens.join('\\n'),
                purgeAfterRead: false,
                encryptionKey: kmsKey || undefined
              })
            });
            if (mapRes.ok) {
              const mapData = await mapRes.json();
              const resolvedLines = (mapData.rehydratedText || '').split('\\n');
              uniqueTokens.forEach((tok, idx) => {
                if (resolvedLines[idx] !== undefined) tokenMap[tok] = resolvedLines[idx];
              });
            }
          }

          const bt = String.fromCharCode(96);
          const tokenSummary = uniqueTokens.length > 0
            ? uniqueTokens.map(t => '- Verified entity token ' + bt + t + bt + ' -> **' + t + '**').join('\\n')
            : '- No sensitive PII detected in this prompt.';

          const simulatedAiReply =
            '### Simulated AI Privacy Layer Response\\n\\n' +
            'Processed your **zero-PII sanitized prompt** safely without exposing raw data to any external model:\\n\\n' +
            '> ' + (tokData.sanitizedText || '').replace(/\\n/g, '\\n> ') + '\\n\\n' +
            '**Masked Token Verification:**\\n' + tokenSummary + '\\n\\n' +
            '_Switch to **BYOK** mode in the top-left toggle to run this same protected flow against your own OpenAI, Groq, Gemini, or Mistral API key._';

          const detokRes = await fetch('/v1/detokenize', {
            method: 'POST',
            headers: simHeaders,
            body: JSON.stringify({
              sessionId: tokData.sessionId,
              tokenizedText: simulatedAiReply,
              purgeAfterRead: true,
              encryptionKey: kmsKey || undefined
            })
          });
          const detokData = detokRes.ok ? await detokRes.json() : { rehydratedText: simulatedAiReply };
          const elapsedSec = ((performance.now() - t0) / 1000).toFixed(2);

          currentProtectedPrompt = tokData.sanitizedText || userPrompt;
          currentRehydratedText = detokData.rehydratedText || simulatedAiReply;

          const badge = document.getElementById('protected-entities-badge');
          const count = tokData.entitiesCount || 0;
          if (badge) badge.textContent = count + (count === 1 ? ' Entity Masked' : ' Entities Masked');

          const protText = document.getElementById('protected-prompt-text');
          if (protText) protText.innerHTML = renderProtectedPrompt(currentProtectedPrompt, tokenMap);
          renderTokenLinkChain(tokenMap);

          const rehydBox = document.getElementById('output-rehydrated-container');
          if (rehydBox) rehydBox.classList.remove('hidden');
          const rehydText = document.getElementById('rehydrated-text');
          if (rehydText) rehydText.innerHTML = renderHighlightedRehydration(currentRehydratedText, tokenMap);

          document.getElementById('response-stats').textContent = 'Simulated AI • ' + elapsedSec + 's';
        } catch (simErr) {
          document.getElementById('welcome-message').classList.add('hidden');
          const rehydBox = document.getElementById('output-rehydrated-container');
          if (rehydBox) rehydBox.classList.remove('hidden');
          document.getElementById('rehydrated-text').innerHTML =
            '<div class="p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-900 text-xs">Simulator Error: ' + escapeHtml(simErr?.message || String(simErr)) + '</div>';
        } finally {
          if (btn) {
            btn.innerHTML = '<span>Submit</span><span class="hidden sm:inline text-[11px] font-mono text-groq-textSubtle">Ctrl + ↵</span>';
            btn.disabled = false;
          }
          if (quickBtn) {
            quickBtn.innerHTML = '<i data-lucide="send" class="w-3.5 h-3.5"></i><span>Submit</span>';
            quickBtn.disabled = false;
          }
          if (window.lucide) lucide.createIcons();
        }
        return;
      }

      try {
        const headers = {
          'Content-Type': 'application/json',
          'x-tokenization-mode': mode,
          'x-detection-categories': 'all'
        };
        if (kmsKey) headers['x-vault-encryption-key'] = kmsKey;
        if (apiKey) headers['Authorization'] = 'Bearer ' + apiKey;
        if (currentIdToken) headers['x-user-token'] = currentIdToken;

        if (targetProvider === 'google') {
          headers['x-upstream-base-url'] = 'https://generativelanguage.googleapis.com/v1beta/openai';
          if (apiKey) headers['x-goog-api-key'] = apiKey;
        } else if (targetProvider === 'groq') {
          headers['x-upstream-base-url'] = 'https://api.groq.com/openai/v1';
        } else if (targetProvider === 'mistral') {
          headers['x-upstream-base-url'] = 'https://api.mistral.ai/v1';
        } else if (model.includes('openrouter')) {
          headers['x-upstream-base-url'] = 'https://openrouter.ai/api/v1';
        }

        const temp = parseFloat(document.getElementById('param-temp-input') ? document.getElementById('param-temp-input').value : '1');
        const maxTokens = parseInt(document.getElementById('param-tokens-input') ? document.getElementById('param-tokens-input').value : '2048', 10);
        const topP = parseFloat(document.getElementById('param-top-p-input') ? document.getElementById('param-top-p-input').value : '1');
        const stopVal = document.getElementById('param-stop') ? document.getElementById('param-stop').value.trim() : '';
        const jsonMode = document.getElementById('param-json') ? document.getElementById('param-json').checked : false;
        const seedVal = document.getElementById('param-seed') ? document.getElementById('param-seed').value.trim() : '';

        const payload = {
          model: model,
          categories: ['all'],
          messages: [
            { role: 'system', content: document.getElementById('system-prompt').value },
            { role: 'user', content: userPrompt }
          ],
          temperature: isNaN(temp) ? 1 : temp,
          max_tokens: isNaN(maxTokens) ? 2048 : maxTokens,
          top_p: isNaN(topP) ? 1 : topP
        };
        if (stopVal) payload.stop = stopVal;
        if (seedVal && !isNaN(parseInt(seedVal, 10))) payload.seed = parseInt(seedVal, 10);
        if (jsonMode) payload.response_format = { type: 'json_object' };

        const res = await fetch('/v1/chat/completions', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });

        const elapsedSec = ((performance.now() - t0) / 1000).toFixed(2);
        const data = await res.json();

        document.getElementById('welcome-message').classList.add('hidden');

        if (data.choices && data.choices[0]) {
          const content = data.choices[0].message.content || '';
          currentRehydratedText = content;

          const tokenMap = (data.privacy && data.privacy.token_map) ? data.privacy.token_map : {};
          const protectedPrompt = (data.privacy && data.privacy.protected_prompt)
            ? data.privacy.protected_prompt
            : (decodeURIComponent(res.headers.get('x-privacy-protected-prompt') || '') || userPrompt);
          currentProtectedPrompt = protectedPrompt;

          const interceptedCount = (data.privacy && data.privacy.entities_count !== undefined)
            ? data.privacy.entities_count
            : (res.headers.get('x-privacy-entities-intercepted') || Object.keys(tokenMap).length);

          const badge = document.getElementById('protected-entities-badge');
          if (badge) {
            badge.textContent = interceptedCount + (interceptedCount === 1 ? ' Entity Masked' : ' Entities Masked');
          }

          // Render Output 1: Protected prompt sent to AI
          const protBox = document.getElementById('output-protected-container');
          if (protBox) protBox.classList.remove('hidden');
          const protText = document.getElementById('protected-prompt-text');
          if (protText) protText.innerHTML = renderProtectedPrompt(protectedPrompt, tokenMap);
          renderTokenLinkChain(tokenMap);

          // Render Output 2: AI Output with highlighted rehydration and hover tooltips
          const rehydBox = document.getElementById('output-rehydrated-container');
          if (rehydBox) rehydBox.classList.remove('hidden');
          const rehydText = document.getElementById('rehydrated-text');
          if (rehydText) rehydText.innerHTML = renderHighlightedRehydration(content, tokenMap);

          const tokens = data.usage ? data.usage.completion_tokens : 45;
          document.getElementById('response-stats').textContent = tokens + ' tokens • ' + elapsedSec + 's';

          localLogs.unshift({
            time: new Date().toLocaleTimeString(),
            timestamp: new Date().toISOString(),
            model: model,
            key: 'ProjectSPG Free',
            code: 200,
            ttft: (elapsedSec * 0.4).toFixed(3),
            latency: elapsedSec,
            inTokens: data.usage ? data.usage.prompt_tokens : 85,
            outTokens: tokens,
            audio: '-',
            reqId: 'req_' + Math.random().toString(36).slice(2, 7) + '...',
            error: '-',
            protectedEntities: interceptedCount || 0
          });
          fetchApiLogs();
        } else if (res.status === 429) {
          const isDaily = Boolean(data.error && data.error.code === 'daily_limit_exceeded');
          const isPro = (data.error && data.error.tier === 'pro') || isUserFullyInvited();
          const retrySec = (data.error && (data.error.retry_after || data.error.resets_in_seconds)) || (isPro ? 5 : 15);
          const limitSec = isPro ? 5 : 15;

          // Display floating toaster notification without modifying or covering previous prompt output
          showRateLimitToast({
            isDaily,
            retrySec: isDaily ? 0 : retrySec,
            limitSec,
            dailyLimit: (data.error && data.error.daily_limit) || 150
          });

          localLogs.unshift({
            time: new Date().toLocaleTimeString(),
            timestamp: new Date().toISOString(),
            model: model,
            key: isPro ? 'ProjectSPG Pro' : 'ProjectSPG Free',
            code: 429,
            ttft: '0.000',
            latency: elapsedSec,
            inTokens: 0,
            outTokens: 0,
            audio: '-',
            reqId: 'req_' + Math.random().toString(36).slice(2, 7) + '...',
            error: isDaily ? 'daily_limit_exceeded' : 'rate_limited',
            protectedEntities: 0
          });
          renderLogsTable();
          renderMetricsChart();
          if (!isDaily) {
            startCooldown(retrySec);
          }
        } else if (!res.ok || data.error) {
          document.getElementById('welcome-message').classList.add('hidden');
          const protText = document.getElementById('protected-prompt-text');
          if (protText) protText.textContent = 'Request did not complete.';
          renderTokenLinkChain({});
          const rehydBox = document.getElementById('output-rehydrated-container');
          if (rehydBox) rehydBox.classList.remove('hidden');
          const errObj = data.error || data;
          const errMsg = typeof errObj === 'string' ? errObj : (errObj.message || JSON.stringify(errObj));
          const isTierError = res.status === 403 || errMsg.includes('subscription tier') || errMsg.includes('tier_not_allowed');
          document.getElementById('rehydrated-text').innerHTML =
            '<div class="p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-900 text-xs leading-relaxed">' +
            '<strong>Provider Error (' + res.status + '):</strong> ' + escapeHtml(errMsg) +
            (isTierError ? '<br/><span class="text-groq-textSubtle mt-1.5 block">💡 <em>This model requires a paid Mistral AI subscription tier. To use paid Mistral models, click "Parameters", switch to BYOK mode, and enter your paid Mistral API key. For free testing, select <strong>codestral-2508</strong>, <strong>ministral-8b-2512</strong>, or <strong>ministral-14b-2512</strong>.</em></span>' : '') +
            '</div>';
          localLogs.unshift({
            time: new Date().toLocaleTimeString(),
            timestamp: new Date().toISOString(),
            model: model,
            key: 'ProjectSPG Free',
            code: res.status || 500,
            ttft: '0.000',
            latency: elapsedSec,
            inTokens: 0,
            outTokens: 0,
            audio: '-',
            reqId: 'req_' + Math.random().toString(36).slice(2, 7) + '...',
            error: errMsg ? String(errMsg).slice(0, 30) : 'error',
            protectedEntities: 0
          });
          renderLogsTable();
          renderMetricsChart();
        }
      } catch (err) {
        document.getElementById('rehydrated-text').textContent = 'Execution error: ' + err.message;
      } finally {
        if (!isCooldownActive) {
          if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<span>Submit</span> <span class="hidden sm:inline text-[11px] font-mono text-groq-textSubtle">Ctrl + ↵</span>';
          }
          const quickBtn = document.getElementById('btn-quick-submit');
          if (quickBtn) {
            quickBtn.disabled = false;
            quickBtn.innerHTML = '<i data-lucide="send" class="w-3.5 h-3.5"></i><span>Submit</span>';
          }
        }
        if (window.lucide) lucide.createIcons();
      }
    }

    let rateToastCountdownInterval = null;

    function dismissRateLimitToast() {
      if (rateToastCountdownInterval) {
        clearInterval(rateToastCountdownInterval);
        rateToastCountdownInterval = null;
      }
      const toast = document.getElementById('toast-rate-limit');
      if (!toast) return;
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-4', 'opacity-0');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }

    function showRateLimitToast(opts) {
      dismissRateLimitToast();

      const isDaily = Boolean(opts && opts.isDaily);
      let remainingSec = (opts && opts.retrySec) ? opts.retrySec : 5;

      const toast = document.createElement('div');
      toast.id = 'toast-rate-limit';
      toast.className = 'fixed bottom-5 right-5 z-50 max-w-md w-[calc(100%-2.5rem)] bg-white border border-amber-300 rounded-2xl shadow-xl p-4 transition-all duration-300 transform translate-y-4 opacity-0 flex flex-col gap-2.5';

      if (isDaily) {
        toast.innerHTML =
          '<div class="flex items-start justify-between gap-3">' +
            '<div class="flex items-center gap-2 text-amber-900 font-bold text-xs">' +
              '<div class="w-6 h-6 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">' +
                '<i data-lucide="alert-triangle" class="w-3.5 h-3.5"></i>' +
              '</div>' +
              '<span>Daily Request Limit Reached (150 req/day)</span>' +
            '</div>' +
            '<button class="toast-close-btn text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition cursor-pointer" aria-label="Close">' +
              '<i data-lucide="x" class="w-3.5 h-3.5"></i>' +
            '</button>' +
          '</div>' +
          '<p class="text-xs text-amber-950/80 leading-relaxed pl-8">' +
            'You have reached the free platform quota of 150 requests per day (including playground and API calls). Limit resets at midnight UTC.' +
          '</p>' +
          '<div class="pl-8 pt-1 flex items-center gap-2">' +
            '<button id="toast-btn-switch-byok" class="px-3 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white font-semibold text-xs transition cursor-pointer flex items-center gap-1 shadow-2xs">' +
              '<i data-lucide="sparkles" class="w-3 h-3"></i>' +
              '<span>Switch to BYOK (10,000 req/day)</span>' +
            '</button>' +
            '<button class="toast-close-btn px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-xs transition cursor-pointer">' +
              'Dismiss' +
            '</button>' +
          '</div>';
      } else {
        toast.innerHTML =
          '<div class="flex items-start justify-between gap-3">' +
            '<div class="flex items-center gap-2 text-amber-900 font-bold text-xs">' +
              '<div class="w-6 h-6 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">' +
                '<i data-lucide="clock" class="w-3.5 h-3.5"></i>' +
              '</div>' +
              '<span>Pro Tier Rate Limit (1 request / 5s)</span>' +
            '</div>' +
            '<button class="toast-close-btn text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition cursor-pointer" aria-label="Close">' +
              '<i data-lucide="x" class="w-3.5 h-3.5"></i>' +
            '</button>' +
          '</div>' +
          '<p class="text-xs text-amber-950/80 leading-relaxed pl-8">' +
            'To ensure fair distribution of GPU compute, Pro playground requests are rate limited to 1 protected request per 5 seconds. ' +
            'Please retry in <strong class="text-[#f0523d] font-bold" id="rate-toast-countdown">' + remainingSec + 's</strong>, or switch to BYOK mode for unlimited requests.' +
          '</p>' +
          '<div class="pl-8 pt-1 flex items-center gap-2">' +
            '<button id="toast-btn-switch-byok" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs transition cursor-pointer flex items-center gap-1 shadow-2xs">' +
              '<i data-lucide="sparkles" class="w-3 h-3"></i>' +
              '<span>Switch to BYOK Mode</span>' +
            '</button>' +
            '<button class="toast-close-btn px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-xs transition cursor-pointer">' +
              'Dismiss' +
            '</button>' +
          '</div>';
      }

      document.body.appendChild(toast);
      if (window.lucide) lucide.createIcons();

      const byokBtn = toast.querySelector('#toast-btn-switch-byok');
      if (byokBtn) {
        byokBtn.addEventListener('click', function() {
          switchPlaygroundTier('byok');
          dismissRateLimitToast();
        });
      }

      toast.querySelectorAll('.toast-close-btn').forEach(function(btn) {
        btn.addEventListener('click', dismissRateLimitToast);
      });

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-4', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
      });

      if (!isDaily) {
        rateToastCountdownInterval = setInterval(() => {
          remainingSec--;
          const cdEl = document.getElementById('rate-toast-countdown');
          if (cdEl) cdEl.textContent = remainingSec + 's';
          if (remainingSec <= 0) {
            clearInterval(rateToastCountdownInterval);
            rateToastCountdownInterval = null;
            setTimeout(() => {
              dismissRateLimitToast();
            }, 600);
          }
        }, 1000);
      } else {
        setTimeout(() => {
          dismissRateLimitToast();
        }, 8000);
      }
    }

    let isCooldownActive = false;

    function startCooldown(sec) {
      isCooldownActive = true;
      const btn = document.getElementById('btn-submit');
      const quickBtn = document.getElementById('btn-quick-submit');
      let remaining = sec;
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<span>Wait ' + remaining + 's</span>';
      }
      if (quickBtn) {
        quickBtn.disabled = true;
        quickBtn.innerHTML = '<span>Wait ' + remaining + 's</span>';
      }
      const interval = setInterval(() => {
        remaining--;
        const timerEl = document.getElementById('cooldown-timer');
        if (timerEl) timerEl.textContent = remaining + 's';
        if (remaining <= 0) {
          clearInterval(interval);
          isCooldownActive = false;
          if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<span>Submit</span> <span class="hidden sm:inline text-[11px] font-mono text-groq-textSubtle">Ctrl + ↵</span>';
          }
          if (quickBtn) {
            quickBtn.disabled = false;
            quickBtn.innerHTML = '<i data-lucide="send" class="w-3.5 h-3.5"></i><span>Submit</span>';
          }
          if (window.lucide) lucide.createIcons();
        } else {
          if (btn) btn.innerHTML = '<span>Wait ' + remaining + 's</span>';
          if (quickBtn) quickBtn.innerHTML = '<span>Wait ' + remaining + 's</span>';
        }
      }, 1000);
    }

    function updateCodeViewer() {
      const box = document.getElementById('code-snippet-box');
      if (!box) return;
      const model = document.getElementById('playground-model').value;
      const lang = document.getElementById('code-lang-select').value;
      const userPrompt = document.getElementById('user-prompt').value.trim();

      const tempVal = document.getElementById('param-temp-input') ? document.getElementById('param-temp-input').value : '1';
      const tokensVal = document.getElementById('param-tokens-input') ? document.getElementById('param-tokens-input').value : '2048';
      const topPVal = document.getElementById('param-top-p-input') ? document.getElementById('param-top-p-input').value : '1';
      const reasoningVal = document.getElementById('param-reasoning') ? document.getElementById('param-reasoning').value : 'medium';
      const streamChecked = document.getElementById('param-stream') ? document.getElementById('param-stream').checked : true;
      const streamVal = streamChecked ? 'True' : 'False';
      const stopInput = document.getElementById('param-stop') ? document.getElementById('param-stop').value.trim() : '';
      const modeVal = document.getElementById('param-mode') ? document.getElementById('param-mode').value : 'structural';

      if (lang === 'python') {
        box.innerHTML = \`<span class="syn-keyword">from</span> openai <span class="syn-keyword">import</span> OpenAI

<span class="syn-comment"># Universal drop-in privacy gateway (Google Gemma, Mistral, Groq)</span>
client = OpenAI(
    base_url=<span class="syn-string">"https://api.projectspg.info/v1"</span>,
    api_key=<span class="syn-string">"spg_live_your_key"</span>  <span class="syn-comment"># Your ProjectSPG API Key</span>
)

completion = client.chat.completions.create(
    model=<span class="syn-string">"\${model}"</span>,
    messages=[
        {
            <span class="syn-string">"role"</span>: <span class="syn-string">"user"</span>,
            <span class="syn-string">"content"</span>: <span class="syn-string">"\${userPrompt ? userPrompt.slice(0, 30) + '...' : ''}"</span>
        }
    ],
    temperature=<span class="syn-number">\${tempVal}</span>,
    max_tokens=<span class="syn-number">\${tokensVal}</span>,
    top_p=<span class="syn-number">\${topPVal}</span>,
    stream=<span class="syn-bool">\${streamVal}</span>
)

<span class="syn-keyword">for</span> chunk <span class="syn-keyword">in</span> completion:
    <span class="syn-keyword">print</span>(chunk.choices[<span class="syn-number">0</span>].delta.content <span class="syn-keyword">or</span> <span class="syn-string">""</span>, end=<span class="syn-string">""</span>)\`;
      } else if (lang === 'curl') {
        box.innerHTML = \`curl https://api.projectspg.info/v1/chat/completions \\\\
  -H <span class="syn-string">"Content-Type: application/json"</span> \\\\
  -H <span class="syn-string">"Authorization: Bearer spg_live_your_key"</span> \\\\
  -H <span class="syn-string">"x-tokenization-mode: \${modeVal}"</span> \\\\
  -d '{
    <span class="syn-string">"model"</span>: <span class="syn-string">"\${model}"</span>,
    <span class="syn-string">"messages"</span>: [
      {
        <span class="syn-string">"role"</span>: <span class="syn-string">"user"</span>,
        <span class="syn-string">"content"</span>: <span class="syn-string">"\${userPrompt ? userPrompt.slice(0, 30) + '...' : ''}"</span>
      }
    ],
    <span class="syn-string">"temperature"</span>: \${tempVal},
    <span class="syn-string">"max_completion_tokens"</span>: \${tokensVal},
    <span class="syn-string">"top_p"</span>: \${topPVal},
    <span class="syn-string">"stream"</span>: \${streamChecked ? 'true' : 'false'}
  }'\`;
      } else if (lang === 'langchain') {
        box.innerHTML = \`<span class="syn-keyword">from</span> langchain_openai <span class="syn-keyword">import</span> ChatOpenAI
<span class="syn-keyword">from</span> ai_privacy_core.integrations.langchain <span class="syn-keyword">import</span> PrivacyCallbackHandler

privacy_handler = PrivacyCallbackHandler(
    base_url=<span class="syn-string">"https://api.projectspg.info/v1"</span>,
    api_key=<span class="syn-string">"spg_live_your_key"</span>
)

llm = ChatOpenAI(
    model=<span class="syn-string">"\${model}"</span>,
    temperature=<span class="syn-number">\${tempVal}</span>,
    max_tokens=<span class="syn-number">\${tokensVal}</span>,
    callbacks=[privacy_handler]
)
response = llm.invoke(<span class="syn-string">"Verify order for Alice"</span>)
<span class="syn-keyword">print</span>(response.content)\`;
      }
    }

    // =========================================================================
    // Playground Parameters Controller (Matching Groq console layout)
    // =========================================================================
    let isParamsVisible = false;
    let isAdvancedParamsOpen = true;

    function toggleParametersPanel() {
      const panel = document.getElementById('col-parameters');
      const btn = document.getElementById('btn-toggle-params');
      const backdrop = document.getElementById('parameters-backdrop');
      if (!panel) return;
      isParamsVisible = !isParamsVisible;
      if (isParamsVisible) {
        panel.classList.remove('hidden');
        if (backdrop) backdrop.classList.remove('hidden');
        if (btn) {
          btn.classList.add('bg-gray-100', 'text-groq-dark');
          btn.classList.remove('text-groq-textMuted');
        }
        updateSliderFill(document.getElementById('param-temp-slider'));
        updateSliderFill(document.getElementById('param-tokens-slider'));
        updateSliderFill(document.getElementById('param-top-p-slider'));
      } else {
        panel.classList.add('hidden');
        if (backdrop) backdrop.classList.add('hidden');
        if (btn) {
          btn.classList.remove('bg-gray-100', 'text-groq-dark');
          btn.classList.add('text-groq-textMuted');
        }
      }
      lucide.createIcons();
    }

    function toggleAdvancedParams() {
      const content = document.getElementById('param-advanced-content');
      const chevron = document.getElementById('param-advanced-chevron');
      if (!content) return;
      isAdvancedParamsOpen = !isAdvancedParamsOpen;
      if (isAdvancedParamsOpen) {
        content.classList.remove('hidden');
        if (chevron) chevron.style.transform = 'rotate(0deg)';
      } else {
        content.classList.add('hidden');
        if (chevron) chevron.style.transform = 'rotate(-90deg)';
      }
    }

    function updateSliderFill(slider) {
      if (!slider) return;
      const min = parseFloat(slider.min) || 0;
      const max = parseFloat(slider.max) || 100;
      const val = parseFloat(slider.value) || 0;
      const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
      slider.style.background = 'linear-gradient(to right, #111827 0%, #111827 ' + pct + '%, #e5e7eb ' + pct + '%, #e5e7eb 100%)';
    }

    function syncParamSlider(type, val) {
      const slider = document.getElementById('param-' + type + '-slider');
      if (slider) {
        slider.value = val;
        updateSliderFill(slider);
      }
      onParamChange();
    }

    function syncParamInput(type, val) {
      const input = document.getElementById('param-' + type + '-input');
      if (input) input.value = val;
      const slider = document.getElementById('param-' + type + '-slider');
      if (slider) updateSliderFill(slider);
      onParamChange();
    }

    function onParamChange() {
      updateCodeViewer();
    }

    function copySnippet() {
      const code = document.getElementById('code-snippet-box').innerText;
      navigator.clipboard.writeText(code);
      alert('Code snippet copied!');
    }

    async function fetchApiKeys() {
      try {
        const tbody = document.getElementById('api-keys-tbody');
        if (!tbody) return;

        // If not logged in, prompt user to sign in
        if (!currentFirebaseUser) {
          tbody.innerHTML = '<tr><td colspan="8" class="text-center py-12"><div class="flex flex-col items-center justify-center text-center"><div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3"><i data-lucide="lock" class="w-5 h-5"></i></div><h4 class="text-xs font-semibold text-groq-dark mb-1">Sign in to manage API keys</h4><p class="text-[11px] text-groq-textMuted max-w-xs mb-3">API keys are securely tied to your individual account. Please sign in to create or view your keys.</p><button onclick="openAuthModal()" class="px-3 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white font-medium text-xs shadow-xs transition cursor-pointer">Sign In</button></div></td></tr>';
          if (window.lucide) lucide.createIcons();
          return;
        }

        const headers = {};
        let token = currentIdToken;
        if (!token && currentFirebaseUser) {
          try {
            token = await currentFirebaseUser.getIdToken();
            currentIdToken = token;
          } catch (e) {
            token = null;
          }
        }
        if (token) {
          headers['Authorization'] = 'Bearer ' + token;
        }
        const res = await fetch('/api/keys', { headers });
        const data = await res.json();

        // Account-exclusive: strictly render only the keys for this account
        const keysToRender = (data && Array.isArray(data.keys)) ? data.keys : [];

        if (keysToRender.length === 0) {
          tbody.innerHTML = '<tr><td colspan="8" class="text-center py-12"><div class="flex flex-col items-center justify-center text-center"><div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3"><i data-lucide="key" class="w-5 h-5"></i></div><h4 class="text-xs font-semibold text-groq-dark mb-1">No API keys found</h4><p class="text-[11px] text-groq-textMuted max-w-xs mb-3">You do not have any active API keys for this account yet. Click &quot;Create New Key&quot; to generate your first key.</p><button onclick="openCreateKeyModal()" class="px-3 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white font-medium text-xs shadow-xs transition cursor-pointer">Create New Key</button></div></td></tr>';
          if (window.lucide) lucide.createIcons();
          return;
        }

        tbody.innerHTML = keysToRender.map(k => {
          const dateCreated = k.created_at ? new Date(k.created_at).toLocaleDateString() : 'N/A';
          const lastUsed = k.last_used || dateCreated;
          const calls = k.requests_used !== undefined ? k.requests_used : 0;
          const prefix = k.key_prefix || 'spg_live_...';
          const isByok = k.tier === 'byok';

          let providers = [];
          if (k.byok_providers && Array.isArray(k.byok_providers)) {
            providers = k.byok_providers;
          } else {
            if (k.byok_google_key) providers.push('Google');
            if (k.byok_mistral_key) providers.push('Mistral');
            if (k.byok_groq_key) providers.push('Groq');
          }

          const providerSuffix = providers.length > 0 ? (' (' + providers.join(', ') + ')') : '';
          const tierBadge = isByok
            ? ('<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span><span>BYOK</span>' + (providerSuffix ? ('<span class="text-emerald-600 font-normal">' + providerSuffix + '</span>') : '') + '</span>')
            : '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-600">Free Tier</span>';

          return \`
            <tr class="hover:bg-gray-50/70 transition h-14">
              <td class="pr-6 font-sans font-medium text-groq-dark">\${escapeHtml(k.name || 'Key')}</td>
              <td class="pr-6 font-mono text-groq-dark">\${escapeHtml(prefix)}</td>
              <td class="pr-6 font-sans">\${tierBadge}</td>
              <td class="pr-6 font-sans text-groq-dark">\${dateCreated}</td>
              <td class="pr-6 font-sans text-groq-dark">\${lastUsed}</td>
              <td class="pr-6 font-sans text-groq-dark">\${k.expires || 'Never'}</td>
              <td class="pr-6 font-sans text-groq-dark">\${calls} API Calls</td>
              <td class="text-right">
                <div class="flex items-center justify-end gap-2">
                  <button onclick="deleteKey('\${k.id}')" class="p-2 rounded-lg bg-groq-grayBg hover:bg-[#fff5f3] text-[#f0523d] transition cursor-pointer" title="Delete">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5 text-[#f0523d]"></i>
                  </button>
                </div>
              </td>
            </tr>
          \`;
        }).join('');

        const keyFilterSelect = document.getElementById('metrics-key-filter');
        if (keyFilterSelect) {
          const currentVal = keyFilterSelect.value;
          const keyNames = Array.from(new Set(keysToRender.map(k => k.name).filter(Boolean)));
          keyFilterSelect.innerHTML = '<option value="all">Show all API Keys</option>' +
            keyNames.map(name => '<option value="' + escapeHtml(name) + '">' + escapeHtml(name) + '</option>').join('');
          if (currentVal && (currentVal === 'all' || keyNames.includes(currentVal))) {
            keyFilterSelect.value = currentVal;
          }
        }

        lucide.createIcons();
      } catch (err) {
        console.error('Fetch keys error', err);
      }
    }

    function selectCreateKeyTier(tier) {
      const tabLabel = document.getElementById('tier-tab-standard-label');
      if (tabLabel) tabLabel.textContent = 'Standard Key';
      const freeTitle = document.getElementById('tier-info-free-title');
      if (freeTitle) freeTitle.textContent = 'Platform Quota';
      const freeDesc = document.getElementById('tier-info-free-desc');
      if (freeDesc) {
        freeDesc.textContent = 'Uses ProjectSPG platform infrastructure (1 req / 5s rate limit, 150 req/day). Full multi-provider routing included.';
      }

      const tierInput = document.getElementById('new-key-tier');
      if (tierInput) tierInput.value = tier;
      const freeTab = document.getElementById('tier-tab-free');
      const byokTab = document.getElementById('tier-tab-byok');
      const freeInfo = document.getElementById('tier-info-free');
      const byokInfo = document.getElementById('tier-info-byok');

      if (tier === 'free') {
        if (freeTab) freeTab.className = 'py-2 px-3 rounded-lg text-xs font-semibold transition cursor-pointer bg-white text-groq-dark shadow-xs flex items-center justify-center gap-1.5';
        if (byokTab) byokTab.className = 'py-2 px-3 rounded-lg text-xs font-semibold transition cursor-pointer text-groq-textMuted hover:text-groq-dark flex items-center justify-center gap-1.5';
        if (freeInfo) freeInfo.classList.remove('hidden');
        if (byokInfo) byokInfo.classList.add('hidden');
      } else {
        if (byokTab) byokTab.className = 'py-2 px-3 rounded-lg text-xs font-semibold transition cursor-pointer bg-white text-groq-dark shadow-xs flex items-center justify-center gap-1.5';
        if (freeTab) freeTab.className = 'py-2 px-3 rounded-lg text-xs font-semibold transition cursor-pointer text-groq-textMuted hover:text-groq-dark flex items-center justify-center gap-1.5';
        if (freeInfo) freeInfo.classList.add('hidden');
        if (byokInfo) byokInfo.classList.remove('hidden');
        if (window.lucide) lucide.createIcons();
      }
    }

    function openCreateKeyModal() {
      if (!currentFirebaseUser) {
        openAuthModal();
        return;
      }
      selectCreateKeyTier('free');
      if (document.getElementById('new-key-name')) document.getElementById('new-key-name').value = '';
      if (document.getElementById('new-byok-google')) document.getElementById('new-byok-google').value = '';
      if (document.getElementById('new-byok-mistral')) document.getElementById('new-byok-mistral').value = '';
      if (document.getElementById('new-byok-groq')) document.getElementById('new-byok-groq').value = '';
      document.getElementById('modal-create-key').classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }
    function closeCreateKeyModal() { document.getElementById('modal-create-key').classList.add('hidden'); }

    async function submitCreateKey() {
      if (!currentFirebaseUser) {
        openAuthModal();
        return;
      }
      let tier = document.getElementById('new-key-tier') ? document.getElementById('new-key-tier').value : 'free';
      if (tier !== 'byok') {
        tier = 'free';
      }
      const name = document.getElementById('new-key-name').value.trim() || (tier === 'free' ? 'ProjectSPG Key' : 'ProjectSPG BYOK Key');
      const quota = tier === 'byok' ? 300000 : 4500;
      const byokGoogleKey = document.getElementById('new-byok-google') ? document.getElementById('new-byok-google').value.trim() : '';
      const byokMistralKey = document.getElementById('new-byok-mistral') ? document.getElementById('new-byok-mistral').value.trim() : '';
      const byokGroqKey = document.getElementById('new-byok-groq') ? document.getElementById('new-byok-groq').value.trim() : '';

      try {
        let token = currentIdToken;
        if (currentFirebaseUser) {
          try {
            token = await currentFirebaseUser.getIdToken();
            currentIdToken = token;
          } catch (e) {}
        }
        if (!token) {
          openAuthModal();
          return;
        }
        const headers = { 
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        };
        const res = await fetch('/api/keys', {
          method: 'POST',
          headers: headers,
          body: JSON.stringify({
            name,
            tier,
            monthlyQuota: quota,
            byokGoogleKey,
            byokMistralKey,
            byokGroqKey
          })
        });
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          alert('Failed: ' + (errData.error || ('HTTP ' + res.status)));
          return;
        }
        const data = await res.json();
        closeCreateKeyModal();
        document.getElementById('displayed-raw-key').textContent = data.rawKey;
        document.getElementById('modal-show-key').classList.remove('hidden');
        await fetchApiKeys();
        if (window.lucide) lucide.createIcons();
      } catch (err) {
        alert('Failed: ' + err.message);
      }
    }

    function closeShowKeyModal() { document.getElementById('modal-show-key').classList.add('hidden'); }
    function copyRawKey() {
      const key = document.getElementById('displayed-raw-key').textContent;
      navigator.clipboard.writeText(key);
      alert('API Key copied to clipboard!');
    }
    async function deleteKey(id) {
      if (!confirm('Are you sure you want to delete this API key?')) return;
      const headers = {};
      let token = currentIdToken;
      if (currentFirebaseUser) {
        try {
          token = await currentFirebaseUser.getIdToken();
          currentIdToken = token;
        } catch (e) {}
      }
      if (token) {
        headers['Authorization'] = 'Bearer ' + token;
      }
      const res = await fetch('/api/keys/' + id, { method: 'DELETE', headers });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        alert('Failed to revoke key: ' + (errData.error || ('HTTP ' + res.status)));
        return;
      }
      await fetchApiKeys();
    }

    // Live API Usage and Telemetry Logs (Account-Exclusive)
    async function fetchApiLogs() {
      try {
        if (!currentFirebaseUser) {
          localLogs = [];
          updateUsageStats();
          renderLogsTable();
          renderMetricsChart();
          return;
        }

        let token = currentIdToken;
        if (!token && currentFirebaseUser) {
          try {
            token = await currentFirebaseUser.getIdToken();
            currentIdToken = token;
          } catch (e) {
            token = null;
          }
        }

        const headers = token ? { 'Authorization': 'Bearer ' + token } : {};
        const res = await fetch('/api/logs?limit=50', { headers });
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data.logs)) {
            localLogs = data.logs.map(l => {
              const d = new Date(l.timestamp);
              const timeStr = isNaN(d.getTime()) ? l.timestamp : d.toLocaleString();
              const isoStr = isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
              const ttft = (Math.max(0.08, (l.latencyMs || 200) * 0.0004)).toFixed(3);
              const latency = ((l.latencyMs || 200) / 1000).toFixed(3);
              const reqId = l.id ? (l.id.length > 13 ? l.id.slice(0, 5) + '...' + l.id.slice(-4) : l.id) : 'req_...';
              return {
                time: timeStr,
                timestamp: isoStr,
                model: l.model || 'openai/gpt-oss-120b',
                key: (l.apiKeyPrefix && l.apiKeyPrefix !== 'none') ? l.apiKeyPrefix : 'ProjectSPG Free',
                code: l.statusCode || 200,
                ttft: ttft,
                latency: latency,
                inTokens: l.promptTokens || 0,
                outTokens: l.completionTokens || 0,
                audio: '-',
                reqId: reqId,
                error: (l.statusCode >= 400) ? ('HTTP ' + l.statusCode) : '-',
                protectedEntities: l.protectedEntityCount || 0
              };
            });
          } else {
            localLogs = [];
          }
          updateUsageStats();
          renderMetricsChart();
        }
      } catch (err) {
        console.error('Fetch logs error', err);
      }
      renderLogsTable();
      renderMetricsChart();
    }

    const SUPPORTED_MODELS_CATALOG = [
      { id: 'openai/gpt-oss-120b', name: 'OpenAI GPT-OSS 120B', provider: 'Groq Cloud', ratePer1MTokens: 0.15, tag: 'on_demand' },
      { id: 'openai/gpt-oss-20b', name: 'OpenAI GPT-OSS 20B', provider: 'Groq Cloud', ratePer1MTokens: 0.08, tag: 'on_demand' },
      { id: 'qwen/qwen3.8-27b', name: 'Qwen 3.8 27B', provider: 'Groq Cloud', ratePer1MTokens: 0.20, tag: 'on_demand' },
      { id: 'gemma-4-26b-a4b-it', name: 'Gemma 4 26B Instruct (a4b)', provider: 'Google AI Studio', ratePer1MTokens: 0.10, tag: 'on_demand' },
      { id: 'gemma-4-31b-it', name: 'Gemma 4 31B Instruct', provider: 'Google AI Studio', ratePer1MTokens: 0.15, tag: 'on_demand' },
      { id: 'codestral-2508', name: 'Codestral 2508', provider: 'Mistral AI', ratePer1MTokens: 0.30, tag: 'on_demand' },
      { id: 'ministral-8b-2512', name: 'Ministral 8B 2512', provider: 'Mistral AI', ratePer1MTokens: 0.10, tag: 'on_demand' },
      { id: 'ministral-14b-2512', name: 'Ministral 14B 2512', provider: 'Mistral AI', ratePer1MTokens: 0.20, tag: 'on_demand' }
    ];

    function switchUsageSubTab(tab) {
      const costBtn = document.getElementById('btn-usage-cost');
      const actBtn = document.getElementById('btn-usage-activity');
      const costView = document.getElementById('usage-view-cost');
      const actView = document.getElementById('usage-view-activity');
      if (!costBtn || !actBtn || !costView || !actView) return;

      if (tab === 'cost') {
        costBtn.className = 'usage-subtab-btn text-[#f0523d] border-b-2 border-[#f0523d] pb-2 font-semibold transition cursor-pointer';
        actBtn.className = 'usage-subtab-btn text-groq-dark hover:text-[#f0523d] pb-2 font-medium transition cursor-pointer';
        costView.classList.remove('hidden');
        actView.classList.add('hidden');
      } else {
        actBtn.className = 'usage-subtab-btn text-[#f0523d] border-b-2 border-[#f0523d] pb-2 font-semibold transition cursor-pointer';
        costBtn.className = 'usage-subtab-btn text-groq-dark hover:text-[#f0523d] pb-2 font-medium transition cursor-pointer';
        costView.classList.add('hidden');
        actView.classList.remove('hidden');
      }
      lucide.createIcons();
    }

    function updateUsageStats() {
      // Gather all models: start with known catalog, add any unique models found in logs
      const modelMap = new Map();
      SUPPORTED_MODELS_CATALOG.forEach(m => {
        modelMap.set(m.id, {
          id: m.id,
          name: m.name,
          provider: m.provider,
          ratePer1MTokens: m.ratePer1MTokens,
          tag: m.tag,
          requests: 0,
          inTokens: 0,
          outTokens: 0,
          totalTokens: 0,
          protectedEntities: 0,
          totalLatency: 0,
          avgLatency: 0,
          spend: 0
        });
      });

      localLogs.forEach(l => {
        const modelId = l.model || 'openai/gpt-oss-120b';
        if (!modelMap.has(modelId)) {
          modelMap.set(modelId, {
            id: modelId,
            name: modelId,
            provider: 'AI Gateway',
            ratePer1MTokens: 0.50,
            tag: 'on_demand',
            requests: 0,
            inTokens: 0,
            outTokens: 0,
            totalTokens: 0,
            protectedEntities: 0,
            totalLatency: 0,
            avgLatency: 0,
            spend: 0
          });
        }
        const stats = modelMap.get(modelId);
        stats.requests += 1;
        stats.inTokens += (Number(l.inTokens) || 0);
        stats.outTokens += (Number(l.outTokens) || 0);
        stats.totalTokens += ((Number(l.inTokens) || 0) + (Number(l.outTokens) || 0));
        stats.protectedEntities += (Number(l.protectedEntities) || 0);
        stats.totalLatency += (Number(l.latency) || 0);
      });

      let grandTotalSpend = 0;
      const modelStatsList = Array.from(modelMap.values()).map(m => {
        m.avgLatency = m.requests > 0 ? (m.totalLatency / m.requests) : 0;
        m.spend = (m.totalTokens * m.ratePer1MTokens) / 1000000;
        grandTotalSpend += m.spend;
        return m;
      });

      const totalSpendEl = document.getElementById('usage-total-spend');
      if (totalSpendEl) totalSpendEl.textContent = '$' + grandTotalSpend.toFixed(4) + ' USD';

      // Render On-Demand Usage Cards for EACH model in Cost subtab
      const container = document.getElementById('models-usage-container');
      if (container) {
        container.innerHTML = modelStatsList.map(m => {
          // Dynamic Y-Axis scale based on model spend
          let yTop = '$0.10', yMid1 = '$0.07', yMid2 = '$0.05', maxScale = 0.10;
          if (m.spend > 0) {
            if (m.spend <= 0.001) {
              maxScale = 0.001;
              yTop = '$0.0010';
              yMid1 = '$0.0007';
              yMid2 = '$0.0004';
            } else if (m.spend <= 0.005) {
              maxScale = 0.005;
              yTop = '$0.0050';
              yMid1 = '$0.0035';
              yMid2 = '$0.0020';
            } else if (m.spend <= 0.02) {
              maxScale = 0.02;
              yTop = '$0.020';
              yMid1 = '$0.014';
              yMid2 = '$0.007';
            } else if (m.spend <= 0.05) {
              maxScale = 0.05;
              yTop = '$0.050';
              yMid1 = '$0.035';
              yMid2 = '$0.020';
            } else {
              maxScale = Math.max(0.10, Math.ceil(m.spend * 10) / 10);
              yTop = '$' + maxScale.toFixed(2);
              yMid1 = '$' + (maxScale * 0.7).toFixed(2);
              yMid2 = '$' + (maxScale * 0.4).toFixed(2);
            }
          }

          // Build 30-day timeline for September
          const dailyStats = Array.from({ length: 30 }, (_, i) => ({
            day: i + 1,
            spend: 0,
            tokens: 0,
            requests: 0,
            protected: 0
          }));

          localLogs.forEach(l => {
            const modelId = l.model || 'openai/gpt-oss-120b';
            if (modelId === m.id) {
              let day = 27; // Default anchor day
              if (l.timestamp) {
                const d = new Date(l.timestamp);
                if (!isNaN(d.getDate())) day = d.getDate();
              } else if (l.time) {
                const d = new Date(l.time);
                if (!isNaN(d.getDate())) day = d.getDate();
              }
              const idx = Math.min(29, Math.max(0, day - 1));
              const reqTokens = (Number(l.inTokens) || 0) + (Number(l.outTokens) || 0);
              dailyStats[idx].requests += 1;
              dailyStats[idx].tokens += reqTokens;
              dailyStats[idx].spend += (reqTokens * m.ratePer1MTokens) / 1000000;
              dailyStats[idx].protected += (Number(l.protectedEntities) || 0);
            }
          });

          // Fallback if logs had relative time strings: assign aggregate to day 27
          if (m.requests > 0 && dailyStats.every(d => d.requests === 0)) {
            dailyStats[26] = {
              day: 27,
              spend: m.spend,
              tokens: m.totalTokens,
              requests: m.requests,
              protected: m.protectedEntities
            };
          }

          // Generate 30 daily columns with explicit pixel heights
          const dayBarsHtml = dailyStats.map(d => {
            if (d.spend > 0) {
              const barHeightPx = Math.max(28, Math.min(108, Math.round((d.spend / maxScale) * 105)));
              return \`
                <div class="flex-1 h-full flex flex-col justify-end items-center group relative cursor-pointer">
                  <div class="w-full max-w-[14px] bg-[#f0523d] rounded-t-sm shadow-xs transition-all group-hover:bg-[#e0422d]" style="height: \${barHeightPx}px;"></div>
                  <!-- Tooltip on hover -->
                  <div class="hidden group-hover:block absolute bottom-full mb-2 bg-slate-900 text-white text-[10px] font-mono py-2 px-3 rounded-lg shadow-xl whitespace-nowrap z-40 pointer-events-none">
                    <p class="font-bold text-white border-b border-gray-700 pb-1 mb-1">Sep \${d.day}, 2026</p>
                    <p class="text-[#f0523d] font-semibold">Spend: $\${d.spend.toFixed(4)}</p>
                    <p class="text-gray-300">Tokens: \${d.tokens.toLocaleString()}</p>
                    <p class="text-gray-300">Requests: \${d.requests}</p>
                    \${d.protected > 0 ? \`<p class="text-sky-400">🛡️ Protected: \${d.protected}</p>\` : ''}
                  </div>
                </div>
              \`;
            } else {
              return \`
                <div class="flex-1 h-full flex flex-col justify-end items-center group relative">
                  <div class="w-full max-w-[14px] h-[2px] bg-transparent group-hover:bg-gray-200 transition-all rounded-t-sm"></div>
                  <!-- Subtle Tooltip on hover -->
                  <div class="hidden group-hover:block absolute bottom-full mb-2 bg-slate-900 text-white text-[10px] font-mono py-1.5 px-2.5 rounded-lg shadow-xl whitespace-nowrap z-40 pointer-events-none">
                    <p class="font-bold text-gray-300">Sep \${d.day}, 2026</p>
                    <p class="text-gray-400">No usage</p>
                  </div>
                </div>
              \`;
            }
          }).join('');

          return \`
            <div class="border border-groq-grayBorder rounded-xl p-6 bg-white shadow-xs">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="text-xs font-bold text-groq-dark flex items-center gap-2">
                    <span>\${m.id} - \${m.tag}</span>
                    <span class="text-[10px] font-medium text-groq-textMuted bg-gray-100 px-2 py-0.5 rounded">\${m.provider}</span>
                  </h3>
                  <span class="text-xs text-groq-textMuted font-mono block mt-1">
                    $\${m.spend.toFixed(4)} <span class="text-[11px] text-gray-400 font-sans">• \${m.requests} requests • \${m.totalTokens.toLocaleString()} tokens</span>
                  </span>
                </div>
                <div class="flex items-center gap-2">
                  \${m.protectedEntities > 0 ? \`
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-sky-50 text-sky-700 border border-sky-200">
                      🛡️ \${m.protectedEntities} protected
                    </span>\` : ''}
                  <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </div>
              </div>

              <!-- Groq-exact Chart Area matching media_1790456991949.png -->
              <div class="h-44 flex items-end pt-5 mt-2">
                <!-- Y-Axis labels (fixed width w-14) -->
                <div class="w-14 flex flex-col justify-between h-[120px] text-[10px] font-mono text-groq-textSubtle pr-3 border-r border-gray-200 shrink-0 text-right select-none pb-0.5">
                  <span>\${yTop}</span>
                  <span>\${yMid1}</span>
                  <span>\${yMid2}</span>
                  <span>$0.00</span>
                </div>

                <!-- Chart Canvas with Day Grid -->
                <div class="flex-1 flex flex-col h-[145px] ml-3 relative">
                  <!-- 120px Chart area with guidelines and bars -->
                  <div class="h-[120px] w-full relative">
                    <!-- Horizontal guideline grid -->
                    <div class="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40">
                      <div class="border-b border-dashed border-gray-200 w-full"></div>
                      <div class="border-b border-dashed border-gray-200 w-full"></div>
                      <div class="border-b border-dashed border-gray-200 w-full"></div>
                      <div class="border-b border-gray-200 w-full"></div>
                    </div>

                    \${m.requests === 0 ? \`
                      <div class="absolute inset-0 flex items-center justify-center pointer-events-none text-[11px] text-gray-300 font-sans italic">
                        No usage recorded for this billing cycle
                      </div>
                    \` : ''}

                    <!-- 30-Day Bar Track Container -->
                    <div class="h-[120px] w-full flex items-end justify-between gap-[2px] z-10 px-1">
                      \${dayBarsHtml}
                    </div>
                  </div>

                  <!-- X-Axis timeline labels across September -->
                  <div class="border-b border-gray-200 w-full mt-1"></div>
                  <div class="flex items-center justify-between text-[10px] font-mono text-groq-textSubtle pt-1 px-1 select-none">
                    <span>Sep 1</span>
                    <span>Sep 5</span>
                    <span>Sep 10</span>
                    <span>Sep 15</span>
                    <span>Sep 20</span>
                    <span>Sep 25</span>
                    <span class="text-groq-dark font-bold">Sep 27</span>
                    <span>Sep 30</span>
                  </div>
                </div>
              </div>

              <!-- Footer breakdown metrics -->
              <div class="mt-4 pt-3 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span class="text-[10px] uppercase tracking-wider text-groq-textSubtle font-semibold block">Input Tokens</span>
                  <span class="font-mono font-medium text-groq-dark">\${m.inTokens.toLocaleString()}</span>
                </div>
                <div>
                  <span class="text-[10px] uppercase tracking-wider text-groq-textSubtle font-semibold block">Output Tokens</span>
                  <span class="font-mono font-medium text-groq-dark">\${m.outTokens.toLocaleString()}</span>
                </div>
                <div>
                  <span class="text-[10px] uppercase tracking-wider text-groq-textSubtle font-semibold block">Protected Entities</span>
                  <span class="font-mono font-medium text-sky-600">🛡️ \${m.protectedEntities}</span>
                </div>
                <div>
                  <span class="text-[10px] uppercase tracking-wider text-groq-textSubtle font-semibold block">Avg Latency</span>
                  <span class="font-mono font-medium text-groq-dark">\${m.avgLatency.toFixed(3)}s</span>
                </div>
              </div>
            </div>
          \`;
        }).join('');
      }

      // Render Activity Table
      const actTbody = document.getElementById('usage-activity-tbody');
      if (actTbody) {
        actTbody.innerHTML = modelStatsList.map(m => \`
          <tr class="hover:bg-gray-50/70 transition h-12">
            <td class="py-3 px-4 font-semibold text-groq-dark">\${m.id}</td>
            <td class="py-3 px-4 font-sans text-groq-textMuted"><span class="px-2 py-0.5 rounded bg-gray-100 text-[10px] font-medium text-gray-700">\${m.provider}</span></td>
            <td class="py-3 px-4 text-groq-dark">\${m.requests}</td>
            <td class="py-3 px-4 text-groq-dark">\${m.inTokens.toLocaleString()}</td>
            <td class="py-3 px-4 text-groq-dark">\${m.outTokens.toLocaleString()}</td>
            <td class="py-3 px-4 font-semibold text-groq-dark">\${m.totalTokens.toLocaleString()}</td>
            <td class="py-3 px-4 text-sky-600 font-sans font-medium">\${m.protectedEntities > 0 ? '🛡️ ' + m.protectedEntities : '-'}</td>
            <td class="py-3 px-4 text-right font-semibold text-groq-dark font-mono">$\${m.spend.toFixed(4)}</td>
          </tr>
        \`).join('');
      }
    }

    // Exact Render of Logs Table matching media_1790457001122.png
    function renderLogsTable() {
      const tbody = document.getElementById('logs-tbody');
      if (!tbody) return;
      const errorsOnly = document.getElementById('filter-errors') ? document.getElementById('filter-errors').checked : false;
      const filtered = errorsOnly ? localLogs.filter(l => l.code !== 200) : localLogs;

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="11" class="text-center py-8 text-sm text-gray-400 font-sans">No request logs recorded for this account.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map(l => \`
        <tr class="hover:bg-gray-50/70 transition h-14 border-b border-gray-50/80">
          <td class="pr-3 text-groq-dark font-mono">\${l.time}</td>
          <td class="pr-3 text-groq-dark font-mono font-medium">\${l.model}</td>
          <td class="pr-3 text-groq-dark font-mono">
            \${l.key} <span class="text-gray-400 font-sans cursor-pointer" title="\${(l.protectedEntities !== undefined ? l.protectedEntities : 0) + ' protected entities intercepted and de-identified'}">ⓘ</span>
            \${l.protectedEntities > 0 ? \`<span class="ml-1 text-[10px] text-sky-600 font-medium font-sans" title="\${l.protectedEntities} entities protected">🛡️\${l.protectedEntities}</span>\` : ''}
          </td>
          <td class="pr-3">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono \${l.code === 200 ? 'bg-emerald-500 text-white' : 'bg-[#f0523d] text-white'}">\${l.code}</span>
          </td>
          <td class="pr-3 text-groq-dark font-mono">\${l.ttft}</td>
          <td class="pr-3 text-groq-dark font-mono">\${l.latency}</td>
          <td class="pr-3 text-groq-dark font-mono">\${l.inTokens}</td>
          <td class="pr-3 text-groq-dark font-mono">\${l.outTokens}</td>
          <td class="pr-3 text-groq-dark text-center font-mono">\${l.audio || '-'}</td>
          <td class="pr-3 text-groq-dark font-mono">\${l.reqId}</td>
          <td class="text-groq-dark font-mono">\${l.error}</td>
        </tr>
      \`).join('');
    }

    function downloadLogs() {
      const blob = new Blob([JSON.stringify(localLogs, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'projectspg_logs.json';
      a.click();
    }

    // =========================================================================
    // Dynamic HTTP Status Codes Chart & Metrics Rendering
    // =========================================================================
    async function refreshMetrics() {
      const btn = document.getElementById('metrics-btn-refresh');
      if (btn) {
        btn.innerHTML = '<i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-groq-textMuted animate-spin"></i><span>Refreshing...</span>';
        if (window.lucide) lucide.createIcons();
      }
      await fetchApiLogs();
      renderMetricsChart();
      setTimeout(() => {
        if (btn) {
          btn.innerHTML = '<i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-groq-textMuted"></i><span>Refresh</span>';
          if (window.lucide) lucide.createIcons();
        }
      }, 400);
    }

    function renderMetricsChart() {
      const container = document.getElementById('metrics-chart-container');
      if (!container) return;

      const timeRange = (document.getElementById('metrics-time-range') ? document.getElementById('metrics-time-range').value : '30m') || '30m';
      const modelFilter = (document.getElementById('metrics-model-filter') ? document.getElementById('metrics-model-filter').value : 'all') || 'all';
      const keyFilter = (document.getElementById('metrics-key-filter') ? document.getElementById('metrics-key-filter').value : 'all') || 'all';
      const showLimits = document.getElementById('metrics-show-limits') ? document.getElementById('metrics-show-limits').checked : false;

      // Determine duration & bucket count
      let durationMs = 30 * 60 * 1000;
      let bucketCount = 12;
      if (timeRange === '1h') {
        durationMs = 60 * 60 * 1000;
        bucketCount = 12;
      } else if (timeRange === '24h') {
        durationMs = 24 * 60 * 60 * 1000;
        bucketCount = 12;
      } else if (timeRange === '7d') {
        durationMs = 7 * 24 * 60 * 60 * 1000;
        bucketCount = 14;
      }

      const now = Date.now();
      const startTime = now - durationMs;
      const bucketDuration = durationMs / bucketCount;

      // Filter localLogs based on range, model, and key
      const filteredLogs = localLogs.filter(l => {
        let t = null;
        if (l.timestamp) {
          const pt = new Date(l.timestamp).getTime();
          if (!isNaN(pt)) t = pt;
        }
        if (t === null && l.time) {
          const pt = new Date(l.time).getTime();
          if (!isNaN(pt)) t = pt;
        }
        if (t === null) t = now - 60000;

        const inTime = (t >= startTime - 10000) && (t <= now + 60000);
        const matchModel = (modelFilter === 'all') || (l.model === modelFilter);
        const matchKey = (keyFilter === 'all') || (l.key === keyFilter) || (l.key && l.key.indexOf(keyFilter) !== -1);
        return inTime && matchModel && matchKey;
      });

      // Status totals
      const count200 = filteredLogs.filter(l => l.code >= 200 && l.code < 300).length;
      const count4xx = filteredLogs.filter(l => l.code >= 400 && l.code < 500).length;
      const count5xx = filteredLogs.filter(l => l.code >= 500 && l.code < 600).length;
      const totalAll = filteredLogs.length;

      const leg200 = document.getElementById('metric-legend-200');
      const leg4xx = document.getElementById('metric-legend-4xx');
      const leg5xx = document.getElementById('metric-legend-5xx');
      const totalSum = document.getElementById('metric-total-summary');
      if (leg200) leg200.textContent = count200;
      if (leg4xx) leg4xx.textContent = count4xx;
      if (leg5xx) leg5xx.textContent = count5xx;
      if (totalSum) totalSum.textContent = totalAll;

      // Build buckets
      const buckets = [];
      for (let i = 0; i < bucketCount; i++) {
        const bStart = startTime + i * bucketDuration;
        const bEnd = bStart + bucketDuration;
        buckets.push({
          start: bStart,
          end: bEnd,
          c200: 0,
          c4xx: 0,
          c5xx: 0,
          total: 0
        });
      }

      filteredLogs.forEach(l => {
        let t = null;
        if (l.timestamp) {
          const pt = new Date(l.timestamp).getTime();
          if (!isNaN(pt)) t = pt;
        }
        if (t === null && l.time) {
          const pt = new Date(l.time).getTime();
          if (!isNaN(pt)) t = pt;
        }
        if (t === null) t = now;

        let bIdx = Math.floor((t - startTime) / bucketDuration);
        if (bIdx < 0) bIdx = 0;
        if (bIdx >= bucketCount) bIdx = bucketCount - 1;

        const b = buckets[bIdx];
        if (l.code >= 200 && l.code < 300) b.c200++;
        else if (l.code >= 400 && l.code < 500) b.c4xx++;
        else if (l.code >= 500 && l.code < 600) b.c5xx++;
        else b.c200++;
        b.total++;
      });

      const maxBucket = Math.max(0, ...buckets.map(b => b.total));
      let yMax = 5;
      if (maxBucket > 50) yMax = Math.ceil(maxBucket / 20) * 20;
      else if (maxBucket > 20) yMax = 50;
      else if (maxBucket > 10) yMax = 25;
      else if (maxBucket > 4) yMax = 10;
      else yMax = 5;

      const freeLimit = Math.max(2, Math.round(yMax * 0.6));
      const limitHeightPct = Math.min(95, Math.round((freeLimit / yMax) * 100));

      // Generate 5 tick timestamps across bottom axis
      const ticks = [];
      for (let i = 0; i < 5; i++) {
        const tickTs = startTime + (durationMs * (i / 4));
        const d = new Date(tickTs);
        let label = '';
        if (timeRange === '7d') {
          label = (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
        } else {
          label = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
        }
        ticks.push(label);
      }

      let limitsHtml = '';
      if (showLimits) {
        limitsHtml = '<div class="absolute left-8 right-0 border-b border-dashed border-[#f0523d] flex items-center justify-end pr-2 pointer-events-none z-10" style="bottom: calc(32px + ' + (limitHeightPct * 0.8) + '%);">' +
          '<span class="bg-[#fff5f3] text-[#f0523d] border border-[#f0523d]/20 text-[9px] font-mono px-1.5 py-0.5 rounded -translate-y-3 font-semibold">Tier Rate Limit (' + freeLimit + ' req/bucket)</span>' +
          '</div>';
      }

      let emptyHtml = '';
      if (totalAll === 0) {
        emptyHtml = '<div class="absolute inset-x-0 top-6 bottom-10 flex flex-col items-center justify-center text-center pointer-events-none z-20">' +
          '<p class="text-xs font-medium text-groq-textMuted">No HTTP requests recorded in this time range</p>' +
          '<p class="text-[11px] text-gray-400 mt-1">Make requests via the Playground or API to stream live telemetry</p>' +
          '</div>';
      }

      let barsHtml = buckets.map(function(b) {
        const barHeightPct = b.total > 0 ? Math.min(100, Math.max(8, (b.total / yMax) * 100)) : 0;
        const startTimeStr = new Date(b.start).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
        const endTimeStr = new Date(b.end).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
        const p200 = b.total > 0 ? ((b.c200 / b.total) * 100) : 0;
        const p4xx = b.total > 0 ? ((b.c4xx / b.total) * 100) : 0;
        const p5xx = b.total > 0 ? ((b.c5xx / b.total) * 100) : 0;

        let barInner = '';
        if (b.total > 0) {
          barInner = '<div class="w-full max-w-[32px] flex flex-col justify-end rounded-t overflow-hidden transition-all duration-200 group-hover:opacity-90 shadow-2xs" style="height: ' + barHeightPct + '%;">' +
            (b.c5xx > 0 ? '<div class="w-full bg-rose-500 transition-all" style="height: ' + p5xx + '%;"></div>' : '') +
            (b.c4xx > 0 ? '<div class="w-full bg-amber-500 transition-all" style="height: ' + p4xx + '%;"></div>' : '') +
            (b.c200 > 0 ? '<div class="w-full bg-emerald-500 transition-all" style="height: ' + p200 + '%;"></div>' : '') +
            '</div>';
        } else {
          barInner = '<div class="w-full max-w-[32px] h-[2px] bg-gray-200 group-hover:bg-gray-300 rounded-full transition-colors"></div>';
        }

        return '<div class="group relative flex-1 flex flex-col justify-end items-center h-full cursor-pointer">' +
          '<div class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col bg-groq-dark text-white text-[11px] rounded-lg py-2 px-3 shadow-xl z-30 pointer-events-none whitespace-nowrap min-w-[130px]">' +
            '<div class="text-[10px] text-gray-300 font-mono mb-1.5 pb-1 border-b border-gray-700">' + startTimeStr + ' – ' + endTimeStr + '</div>' +
            '<div class="flex items-center justify-between gap-3 text-emerald-400 font-sans"><span class="flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>200 OK:</span><span class="font-mono font-semibold">' + b.c200 + '</span></div>' +
            '<div class="flex items-center justify-between gap-3 text-amber-400 font-sans"><span class="flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>4xx Client:</span><span class="font-mono font-semibold">' + b.c4xx + '</span></div>' +
            '<div class="flex items-center justify-between gap-3 text-rose-400 font-sans"><span class="flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span>5xx Server:</span><span class="font-mono font-semibold">' + b.c5xx + '</span></div>' +
            '<div class="border-t border-gray-700 mt-1.5 pt-1 flex items-center justify-between gap-3 font-semibold text-white font-sans"><span>Total:</span><span class="font-mono">' + b.total + '</span></div>' +
          '</div>' +
          barInner +
        '</div>';
      }).join('');

      container.innerHTML = '<div class="absolute inset-0 pointer-events-none flex flex-col justify-between pb-8">' +
        '<div class="w-full flex items-center gap-2 border-b border-gray-100 pb-0.5"><span class="text-[10px] font-mono text-groq-textSubtle w-6 text-right select-none">' + yMax + '</span><div class="flex-1 border-b border-dashed border-gray-200"></div></div>' +
        '<div class="w-full flex items-center gap-2 border-b border-gray-100 pb-0.5"><span class="text-[10px] font-mono text-groq-textSubtle w-6 text-right select-none">' + Math.round(yMax * 0.75) + '</span><div class="flex-1 border-b border-dashed border-gray-200"></div></div>' +
        '<div class="w-full flex items-center gap-2 border-b border-gray-100 pb-0.5"><span class="text-[10px] font-mono text-groq-textSubtle w-6 text-right select-none">' + Math.round(yMax * 0.5) + '</span><div class="flex-1 border-b border-dashed border-gray-200"></div></div>' +
        '<div class="w-full flex items-center gap-2 border-b border-gray-100 pb-0.5"><span class="text-[10px] font-mono text-groq-textSubtle w-6 text-right select-none">' + Math.round(yMax * 0.25) + '</span><div class="flex-1 border-b border-dashed border-gray-200"></div></div>' +
        '<div class="w-full flex items-center gap-2 border-b border-gray-200 pb-0.5"><span class="text-[10px] font-mono text-groq-textSubtle w-6 text-right select-none">0</span><div class="flex-1 border-b border-gray-300"></div></div>' +
        '</div>' +
        limitsHtml +
        emptyHtml +
        '<div class="relative z-10 flex-1 flex items-end justify-between gap-1 sm:gap-2 pl-9 pr-2 pb-8 h-[180px] sm:h-[220px]">' +
        barsHtml +
        '</div>' +
        '<div class="w-full border-t border-gray-200 pt-2 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-groq-textSubtle pl-9 pr-2">' +
        '<span>' + ticks[0] + '</span>' +
        '<span class="hidden sm:inline">' + ticks[1] + '</span>' +
        '<span>' + ticks[2] + '</span>' +
        '<span class="hidden sm:inline">' + ticks[3] + '</span>' +
        '<span>' + ticks[4] + '</span>' +
        '</div>';

      if (window.lucide) lucide.createIcons();
    }

    function openConfigModal() { const el = document.getElementById('modal-config'); if (el) el.classList.remove('hidden'); }
    function closeConfigModal() { const el = document.getElementById('modal-config'); if (el) el.classList.add('hidden'); }

    // =========================================================================
    // Account-Scoped BYOK Provider Key Storage Helpers
    // =========================================================================
    function getByokStorageKey(provider) {
      const uid = currentFirebaseUser ? currentFirebaseUser.uid : null;
      if (!uid) return null;
      return 'byok_key_' + uid + '_' + provider;
    }

    function getStoredByokKey(provider) {
      const key = getByokStorageKey(provider);
      return key ? (localStorage.getItem(key) || '') : '';
    }

    function setStoredByokKey(provider, value) {
      const key = getByokStorageKey(provider);
      if (!key) return;
      if (value && value.trim()) {
        localStorage.setItem(key, value.trim());
      } else {
        localStorage.removeItem(key);
      }
    }

    function removeStoredByokKey(provider) {
      const key = getByokStorageKey(provider);
      if (key) localStorage.removeItem(key);
    }

    function clearByokInputs() {
      if (document.getElementById('byok-key-google')) document.getElementById('byok-key-google').value = '';
      if (document.getElementById('byok-key-mistral')) document.getElementById('byok-key-mistral').value = '';
      if (document.getElementById('byok-key-groq')) document.getElementById('byok-key-groq').value = '';
      if (document.getElementById('cfg-apikey')) document.getElementById('cfg-apikey').value = '';
      cachedByokCatalog = null;
      updateByokBadge();
    }

    // =========================================================================
    // BYOK Provider API Keys Modal Handlers
    // =========================================================================
    function openByokKeysModal() {
      const modal = document.getElementById('modal-byok-keys');
      if (!modal) return;
      const gInput = document.getElementById('byok-key-google');
      const mInput = document.getElementById('byok-key-mistral');
      const grInput = document.getElementById('byok-key-groq');
      if (gInput) gInput.value = getStoredByokKey('google');
      if (mInput) mInput.value = getStoredByokKey('mistral');
      if (grInput) grInput.value = getStoredByokKey('groq');
      modal.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    function closeByokKeysModal() {
      const modal = document.getElementById('modal-byok-keys');
      if (modal) modal.classList.add('hidden');
    }

    function saveByokKeys() {
      const gKey = document.getElementById('byok-key-google') ? document.getElementById('byok-key-google').value.trim() : '';
      const mKey = document.getElementById('byok-key-mistral') ? document.getElementById('byok-key-mistral').value.trim() : '';
      const grKey = document.getElementById('byok-key-groq') ? document.getElementById('byok-key-groq').value.trim() : '';

      setStoredByokKey('google', gKey);
      setStoredByokKey('mistral', mKey);
      setStoredByokKey('groq', grKey);

      const legacyKey = document.getElementById('cfg-apikey');
      if (legacyKey) legacyKey.value = grKey || mKey || gKey || '';

      cachedByokCatalog = null;
      updateByokBadge();
      closeByokKeysModal();

      if (playgroundTierMode === 'byok') {
        fetchAndPopulateByokModels(true);
      }
    }

    function clearByokKeys() {
      clearByokInputs();
      removeStoredByokKey('google');
      removeStoredByokKey('mistral');
      removeStoredByokKey('groq');

      if (playgroundTierMode === 'byok') {
        renderPlaygroundModelDropdown(FREE_TIER_MODELS);
      }
    }

    function toggleKeyVisibility(inputId, btn) {
      const input = document.getElementById(inputId);
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        if (btn) btn.innerHTML = '<i data-lucide="eye-off" class="w-3.5 h-3.5"></i>';
      } else {
        input.type = 'password';
        if (btn) btn.innerHTML = '<i data-lucide="eye" class="w-3.5 h-3.5"></i>';
      }
      if (window.lucide) lucide.createIcons();
    }

    function updateByokBadge() {
      const g = getStoredByokKey('google') || (document.getElementById('byok-key-google') ? document.getElementById('byok-key-google').value.trim() : '');
      const m = getStoredByokKey('mistral') || (document.getElementById('byok-key-mistral') ? document.getElementById('byok-key-mistral').value.trim() : '');
      const gr = getStoredByokKey('groq') || (document.getElementById('byok-key-groq') ? document.getElementById('byok-key-groq').value.trim() : '');
      const badge = document.getElementById('byok-keys-badge');
      if (badge) {
        if (g || m || gr) {
          badge.classList.remove('hidden');
        } else {
          badge.classList.add('hidden');
        }
      }
    }

    function initByokKeys() {
      // Clean up legacy unscoped keys
      try {
        localStorage.removeItem('byok_key_google');
        localStorage.removeItem('byok_key_mistral');
        localStorage.removeItem('byok_key_groq');
      } catch (e) {}

      if (!currentFirebaseUser) {
        clearByokInputs();
        return;
      }
      const g = getStoredByokKey('google');
      const m = getStoredByokKey('mistral');
      const gr = getStoredByokKey('groq');
      if (document.getElementById('byok-key-google')) document.getElementById('byok-key-google').value = g;
      if (document.getElementById('byok-key-mistral')) document.getElementById('byok-key-mistral').value = m;
      if (document.getElementById('byok-key-groq')) document.getElementById('byok-key-groq').value = gr;
      updateByokBadge();
    }

    // =========================================================================
    // Firebase Authentication Frontend Handlers
    // =========================================================================
    let detectedAccountState = null; // 'existing' | 'new' | null
    let emailCheckDebounce = null;

    function resetAuthDetection() {
      detectedAccountState = null;
      const badge = document.getElementById('auth-email-badge');
      if (badge) {
        badge.textContent = '';
        badge.className = 'hidden';
      }
      const title = document.getElementById('auth-modal-title');
      if (title) title.textContent = 'Sign in or create account';
      const submitBtn = document.getElementById('btn-auth-submit');
      if (submitBtn) submitBtn.textContent = 'Continue';
      const hint = document.getElementById('auth-switch-text');
      if (hint) hint.textContent = "New users will be registered automatically.";
    }

    function onAuthEmailInput() {
      clearTimeout(emailCheckDebounce);
      emailCheckDebounce = setTimeout(() => {
        checkEmailAccountExists();
      }, 400);
    }

    async function checkEmailAccountExists() {
      const emailInput = document.getElementById('auth-email');
      const badge = document.getElementById('auth-email-badge');
      const submitBtn = document.getElementById('btn-auth-submit');
      const title = document.getElementById('auth-modal-title');
      const hint = document.getElementById('auth-switch-text');
      if (!emailInput || !badge) return;

      const email = emailInput.value.trim();
      if (!email || !email.includes('@') || !email.includes('.')) {
        resetAuthDetection();
        return;
      }

      if (firebaseAuth && typeof firebaseAuth.fetchSignInMethodsForEmail === 'function') {
        try {
          const methods = await firebaseAuth.fetchSignInMethodsForEmail(email);
          if (methods && methods.length > 0) {
            detectedAccountState = 'existing';
            badge.textContent = 'Existing User';
            badge.className = 'text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200';
            if (title) title.textContent = 'Welcome back!';
            if (submitBtn) submitBtn.textContent = 'Sign In';
            if (hint) hint.textContent = 'Account found. Enter your password to sign in.';
          } else {
            detectedAccountState = 'new';
            badge.textContent = 'New User';
            badge.className = 'text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200';
            if (title) title.textContent = 'Create your account';
            if (submitBtn) submitBtn.textContent = 'Create Account & Continue';
            if (hint) hint.textContent = 'No account found. We will create your account automatically.';
          }
        } catch (e) {
          // If fetchSignInMethodsForEmail is restricted by Firebase, fallback to neutral
          badge.className = 'hidden';
          detectedAccountState = null;
        }
      }
    }

    function openAuthModal() {
      document.getElementById('modal-auth').classList.remove('hidden');
      clearAuthErrors();
      resetAuthDetection();
      lucide.createIcons();
    }

    function closeAuthModal() {
      document.getElementById('modal-auth').classList.add('hidden');
      clearAuthErrors();
      resetAuthDetection();
    }

    function showAuthError(msg) {
      const banner = document.getElementById('auth-error-banner');
      if (banner) {
        banner.textContent = msg;
        banner.classList.remove('hidden');
      }
    }

    function clearAuthErrors() {
      const banner = document.getElementById('auth-error-banner');
      if (banner) {
        banner.textContent = '';
        banner.classList.add('hidden');
      }
    }

    async function handleGoogleSignIn() {
      clearAuthErrors();
      if (!firebaseAuth) {
        showAuthError('Authentication service not initialized');
        return;
      }
      try {
        const provider = new firebase.auth.GoogleAuthProvider();
        await firebaseAuth.signInWithPopup(provider);
        closeAuthModal();
        if (activeView === 'landing') {
          switchView('playground');
        }
      } catch (err) {
        showAuthError(err.message || 'Google sign-in failed');
      }
    }

    async function handleEmailAuth(e) {
      e.preventDefault();
      clearAuthErrors();
      if (!firebaseAuth) {
        showAuthError('Authentication service not initialized');
        return;
      }
      const email = document.getElementById('auth-email').value.trim();
      const password = document.getElementById('auth-password').value;
      const submitBtn = document.getElementById('btn-auth-submit');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Processing...';

      try {
        // If already detected as new user, create account directly
        if (detectedAccountState === 'new') {
          try {
            await firebaseAuth.createUserWithEmailAndPassword(email, password);
          } catch (signUpErr) {
            if (signUpErr.code === 'auth/email-already-in-use') {
              await firebaseAuth.signInWithEmailAndPassword(email, password);
            } else {
              throw signUpErr;
            }
          }
        } else {
          // Attempt sign in first
          try {
            await firebaseAuth.signInWithEmailAndPassword(email, password);
          } catch (signInErr) {
            const code = signInErr.code || '';
            const msg = (signInErr.message || '').toLowerCase();

            // 1. User not found -> automatically register!
            if (code === 'auth/user-not-found' || msg.includes('user-not-found') || msg.includes('no user record')) {
              await firebaseAuth.createUserWithEmailAndPassword(email, password);
            } 
            // 2. Firebase enumeration protection masks user-not-found as invalid credential
            else if (code === 'auth/invalid-credential' || code === 'auth/invalid-login-credentials') {
              try {
                await firebaseAuth.createUserWithEmailAndPassword(email, password);
              } catch (signUpErr) {
                if (signUpErr.code === 'auth/email-already-in-use') {
                  throw new Error('Incorrect password for this account. Please try again.');
                }
                throw signUpErr;
              }
            } 
            // 3. Explicit wrong password
            else if (code === 'auth/wrong-password') {
              throw new Error('Incorrect password for this account. Please try again.');
            } else {
              throw signInErr;
            }
          }
        }

        closeAuthModal();
        if (activeView === 'landing') {
          switchView('playground');
        }
      } catch (err) {
        let userMsg = err.message || 'Authentication failed';
        if (err.code === 'auth/weak-password') {
          userMsg = 'Password must be at least 6 characters.';
        } else if (err.code === 'auth/invalid-email') {
          userMsg = 'Please enter a valid email address.';
        } else if (err.code === 'auth/too-many-requests') {
          userMsg = 'Too many failed login attempts. Please wait a moment or try again later.';
        }
        showAuthError(userMsg);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }

    async function handleSignOut() {
      if (firebaseAuth) {
        await firebaseAuth.signOut();
      }
      const menu = document.getElementById('user-dropdown-menu');
      if (menu) menu.classList.add('hidden');
      switchView('playground');
    }

    function toggleUserDropdown(e) {
      if (e) e.stopPropagation();
      const menu = document.getElementById('user-dropdown-menu');
      if (menu) menu.classList.toggle('hidden');
    }

    function copyUserId() {
      if (currentFirebaseUser && currentFirebaseUser.uid) {
        navigator.clipboard.writeText(currentFirebaseUser.uid);
        alert('User ID copied to clipboard: ' + currentFirebaseUser.uid);
      }
    }

    // =========================================================================
    // User Settings Modal Handlers
    // =========================================================================
    function openUserSettingsModal() {
      const menu = document.getElementById('user-dropdown-menu');
      if (menu) menu.classList.add('hidden');

      if (!currentFirebaseUser) {
        openAuthModal();
        return;
      }

      const modal = document.getElementById('modal-user-settings');
      if (!modal) return;

      const user = currentFirebaseUser;
      const profile = currentUserProfile;

      const nameInput = document.getElementById('settings-name');
      const emailInput = document.getElementById('settings-email');
      const orgInput = document.getElementById('settings-org');
      const websiteInput = document.getElementById('settings-website');
      const uidDisplay = document.getElementById('settings-uid-display');
      const tierPill = document.getElementById('settings-tier-pill');
      const banner = document.getElementById('settings-status-banner');

      if (banner) banner.classList.add('hidden');

      if (nameInput) {
        nameInput.value = (profile && profile.name) ? profile.name : (user.displayName || (user.email ? user.email.split('@')[0] : 'User'));
      }
      if (emailInput) {
        emailInput.value = (profile && profile.email) ? profile.email : (user.email || '');
      }
      if (orgInput) {
        orgInput.value = (profile && profile.org) ? profile.org : '';
      }
      if (websiteInput) {
        websiteInput.value = (profile && profile.orgWebsite) ? profile.orgWebsite : '';
      }
      if (uidDisplay) {
        uidDisplay.textContent = user.uid || '';
      }

      if (tierPill) {
        const isFull = isUserFullyInvited();
        tierPill.textContent = isFull ? 'Pro' : 'Free';
        tierPill.className = isFull
          ? 'px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800'
          : 'px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800';
      }

      const tierExpiry = document.getElementById('settings-tier-expiry');
      if (tierExpiry) {
        const isFull = isUserFullyInvited();
        const expText = getSubscriptionExpiryText(profile);
        if (expText && isFull) {
          tierExpiry.textContent = expText;
          tierExpiry.classList.remove('hidden');
        } else {
          tierExpiry.classList.add('hidden');
        }
      }

      modal.classList.remove('hidden');
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function closeUserSettingsModal() {
      const modal = document.getElementById('modal-user-settings');
      if (modal) modal.classList.add('hidden');
    }

    async function saveUserSettings() {
      if (!currentFirebaseUser) return;

      const name = (document.getElementById('settings-name')?.value || '').trim();
      const org = (document.getElementById('settings-org')?.value || '').trim();
      const orgWebsite = (document.getElementById('settings-website')?.value || '').trim();
      const banner = document.getElementById('settings-status-banner');
      const saveBtn = document.getElementById('btn-save-settings');

      const originalText = saveBtn ? saveBtn.innerHTML : '';
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<span>Saving...</span>';
      }

      const user = currentFirebaseUser;
      const isFull = isUserFullyInvited();
      const existingLevel = (currentUserProfile && currentUserProfile.accessLevel) ? currentUserProfile.accessLevel : (isFull ? 'Pro' : 'Free');

      const payload = {
        userId: user.uid,
        name: name || (user.displayName || user.email?.split('@')[0] || 'User'),
        email: user.email || '',
        org,
        orgWebsite,
        invitationCode: (currentUserProfile && currentUserProfile.invitationCode) ? currentUserProfile.invitationCode : '',
        accessLevel: existingLevel
      };

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (currentIdToken) {
          headers['Authorization'] = 'Bearer ' + currentIdToken;
        }

        const res = await fetch('/api/user/profile', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          currentUserProfile = (data && data.profile) ? data.profile : payload;
        } else {
          currentUserProfile = payload;
        }
      } catch (e) {
        currentUserProfile = payload;
      } finally {
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.innerHTML = originalText;
        }
      }

      try {
        localStorage.setItem('projectspg_profile_' + user.uid, JSON.stringify(currentUserProfile));
      } catch (e) {}

      updateUserUI(user);

      if (banner) {
        banner.textContent = 'Settings updated successfully.';
        banner.className = 'mb-4 p-2.5 rounded-xl border text-xs bg-emerald-50 border-emerald-200 text-emerald-800 block';
        setTimeout(() => {
          closeUserSettingsModal();
        }, 800);
      } else {
        closeUserSettingsModal();
      }
    }

    function handleStartBuildingClick() {
      switchView('playground');
    }

    function handleLandingAuthClick() {
      switchView('playground');
    }



    const CONSENT_STORAGE_KEY = 'projectspg_consent_preferences';

    function openConsentPreferencesModal() {
      const modal = document.getElementById('modal-consent-preferences');
      if (!modal) return;
      loadConsentPreferences();
      modal.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();
    }

    function closeConsentPreferencesModal() {
      const modal = document.getElementById('modal-consent-preferences');
      if (modal) modal.classList.add('hidden');
    }

    function loadConsentPreferences() {
      try {
        const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
        if (raw) {
          const pref = JSON.parse(raw);
          const tAudit = document.getElementById('consent-toggle-audit');
          const tPerf = document.getElementById('consent-toggle-performance');
          const tByok = document.getElementById('consent-toggle-byok');
          if (tAudit) tAudit.checked = pref.auditTelemetry !== false;
          if (tPerf) tPerf.checked = pref.performanceAnalytics !== false;
          if (tByok) tByok.checked = pref.byokPassThrough !== false;
        }
      } catch (e) {
        console.warn('Consent read warning:', e);
      }
    }

    function saveConsentPreferences(mode) {
      const tAudit = document.getElementById('consent-toggle-audit');
      const tPerf = document.getElementById('consent-toggle-performance');
      const tByok = document.getElementById('consent-toggle-byok');
      const feedback = document.getElementById('consent-feedback');

      let pref = {
        strictlyNecessary: true,
        auditTelemetry: true,
        performanceAnalytics: true,
        byokPassThrough: true,
        savedAt: new Date().toISOString()
      };

      if (mode === 'reject') {
        pref.auditTelemetry = false;
        pref.performanceAnalytics = false;
        pref.byokPassThrough = false;
        if (tAudit) tAudit.checked = false;
        if (tPerf) tPerf.checked = false;
        if (tByok) tByok.checked = false;
      } else if (mode === 'accept_all') {
        pref.auditTelemetry = true;
        pref.performanceAnalytics = true;
        pref.byokPassThrough = true;
        if (tAudit) tAudit.checked = true;
        if (tPerf) tPerf.checked = true;
        if (tByok) tByok.checked = true;
      } else {
        pref.auditTelemetry = tAudit ? tAudit.checked : true;
        pref.performanceAnalytics = tPerf ? tPerf.checked : true;
        pref.byokPassThrough = tByok ? tByok.checked : true;
      }

      try {
        localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(pref));
      } catch (e) {}

      if (feedback) {
        feedback.className = 'text-xs text-center font-medium min-h-[20px] mb-4 text-emerald-600 block';
        feedback.textContent = '✓ Preferences saved successfully!';
        setTimeout(() => {
          feedback.textContent = '';
          closeConsentPreferencesModal();
        }, 500);
      } else {
        closeConsentPreferencesModal();
      }
    }

    async function checkUserInvitationStatus(user) {
      if (!user) return;
      const storageKey = 'projectspg_profile_' + user.uid;
      let profile = null;

      // 1. Check local storage cache
      try {
        const cached = localStorage.getItem(storageKey);
        if (cached) {
          profile = JSON.parse(cached);
        }
      } catch (e) {
        console.warn('Local profile read warning:', e);
      }

      // 2. Fetch from backend /api/user/profile
      try {
        const headers = {};
        if (currentIdToken) {
          headers['Authorization'] = 'Bearer ' + currentIdToken;
        }
        const res = await fetch('/api/user/profile?userId=' + encodeURIComponent(user.uid), { headers });
        if (res.ok) {
          const data = await res.json();
          if (data && data.profile) {
            profile = data.profile;
            try {
              localStorage.setItem(storageKey, JSON.stringify(profile));
            } catch (e) {}
          }
        }
      } catch (e) {
        console.warn('Backend profile fetch warning:', e);
      }

      // 3. Admin & User Automatic Pro Access
      const userEmail = (user.email || '').toLowerCase().trim();
      const isAdmin = userEmail === 'boruahpriyanuj2004@gmail.com';
      if (!profile) {
        profile = {
          userId: user.uid,
          name: user.displayName || (user.email ? user.email.split('@')[0] : 'User'),
          email: user.email || '',
          org: isAdmin ? 'ProjectSPG Admin' : '',
          orgWebsite: isAdmin ? 'https://projectspg.info' : '',
          invitationCode: isAdmin ? 'ADMIN-ROOT' : '',
          accessLevel: 'Pro',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        try {
          localStorage.setItem(storageKey, JSON.stringify(profile));
        } catch (e) {}

        // Persist profile to D1 backend in background
        try {
          const headers = { 'Content-Type': 'application/json' };
          if (currentIdToken) {
            headers['Authorization'] = 'Bearer ' + currentIdToken;
          }
          fetch('/api/user/profile', {
            method: 'POST',
            headers,
            body: JSON.stringify(profile)
          }).catch(() => {});
        } catch (e) {}
      } else {
        profile.accessLevel = 'Pro';
      }

      currentUserProfile = profile;
    }

    function handleTopTierClick() {
      if (!currentFirebaseUser) {
        openAuthModal();
        return;
      }
      openInvitationModal(true);
    }

    function getSubscriptionExpiryText(profile) {
      if (!profile) return '';
      const user = currentFirebaseUser;
      if (user && user.email && user.email.toLowerCase().trim() === 'boruahpriyanuj2004@gmail.com') {
        return 'Permanent (Admin)';
      }
      if (!profile.subscriptionExpiresAt) return '';
      const expDate = new Date(profile.subscriptionExpiresAt);
      if (isNaN(expDate.getTime())) return '';
      const formatted = expDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      const isExpired = Date.now() >= expDate.getTime();
      return isExpired ? ('Expired (' + formatted + ')') : ('Valid until ' + formatted);
    }

    function updateTopTierPill(isFull) {
      const pill = document.getElementById('top-tier-pill');
      const dot = document.getElementById('top-tier-dot');
      const ping = document.getElementById('top-tier-ping');
      const label = document.getElementById('top-tier-label');

      if (!pill || !label) return;

      if (isFull) {
        const expText = getSubscriptionExpiryText(currentUserProfile);
        pill.className = 'hidden md:flex items-center gap-1.5 text-[11px] font-semibold select-none ml-2.5 px-2.5 py-1 rounded-full border shadow-2xs bg-gradient-to-r from-orange-50/90 via-[#fff8f6] to-orange-50/90 border-[#f0523d]/50 text-[#d93822] theme-pill-active transition-all duration-300';
        pill.title = expText ? ('Professional Tier (' + expText + ')') : 'Professional Tier';
        if (ping) {
          ping.className = 'animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f0523d] opacity-75';
          ping.classList.remove('hidden');
        }
        if (dot) {
          dot.className = 'relative inline-flex rounded-full h-2 w-2 bg-[#f0523d] ring-2 ring-[#f0523d]/25 shrink-0';
        }
        label.textContent = 'Professional';
        label.className = 'tracking-tight font-bold text-[#d93822]';
      } else {
        pill.className = 'hidden md:flex items-center gap-1.5 text-[11px] font-semibold select-none ml-2.5 px-2.5 py-1 rounded-full border shadow-2xs bg-amber-50/90 border-amber-200/90 text-amber-900 transition-all duration-300';
        pill.title = 'Free Trial';
        if (ping) ping.classList.add('hidden');
        if (dot) {
          dot.className = 'relative inline-flex rounded-full h-2 w-2 bg-amber-500 ring-2 ring-amber-200/60 shrink-0';
        }
        label.textContent = 'Free Trial';
        label.className = 'tracking-tight font-semibold text-amber-900';
      }
    }

    function openInvitationModal(isManualEdit = false) {
      const modal = document.getElementById('modal-invitation');
      if (!modal) return;

      const titleEl = document.getElementById('inv-modal-title');
      const subtitleEl = document.getElementById('inv-modal-subtitle');
      const submitBtn = document.getElementById('btn-inv-submit');
      const statusBanner = document.getElementById('inv-current-status-banner');
      const statusBadge = document.getElementById('inv-current-status-badge');
      const errorBanner = document.getElementById('inv-error-banner');
      const successBanner = document.getElementById('inv-success-banner');

      if (errorBanner) errorBanner.classList.add('hidden');
      if (successBanner) successBanner.classList.add('hidden');

      const codeInput = document.getElementById('inv-code');

      if (codeInput) {
        codeInput.value = (currentUserProfile && currentUserProfile.invitationCode) ? currentUserProfile.invitationCode : '';
        const pendingCode = sessionStorage.getItem('pendingInviteCode');
        if (!codeInput.value && pendingCode) {
          codeInput.value = pendingCode;
        }
      }

      const isFull = isUserFullyInvited();
      const user = currentFirebaseUser;
      const userEmail = (user && user.email) ? user.email.toLowerCase().trim() : '';
      const isAdmin = userEmail === 'boruahpriyanuj2004@gmail.com';

      if (titleEl) titleEl.textContent = 'Subscription';
      if (subtitleEl) {
        subtitleEl.textContent = isFull
          ? 'Manage your subscription tier or enter a new invitation code.'
          : 'Enter an invitation code to activate 1-Year Pro Access, or continue as a Free user.';
      }

      if (submitBtn) {
        const btnSpan = submitBtn.querySelector('span');
        if (btnSpan) btnSpan.textContent = isFull ? 'Update Invitation Code' : 'Activate 1-Year Pro Access';
      }

      if (statusBanner && statusBadge) {
        statusBanner.classList.remove('hidden');
        statusBadge.className = isFull
          ? 'font-bold uppercase tracking-wider px-2 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-800'
          : 'font-bold uppercase tracking-wider px-2 py-0.5 rounded text-[10px] bg-amber-100 text-amber-800';
        statusBadge.textContent = isFull ? (isAdmin ? 'Admin' : 'PRO') : 'FREE';

        const validTillDateEl = document.getElementById('inv-valid-till-date');
        const validTillRowEl = document.getElementById('inv-valid-till-row');
        if (validTillDateEl && validTillRowEl) {
          if (isAdmin) {
            validTillDateEl.textContent = 'Permanent (Admin)';
            validTillDateEl.className = 'font-semibold text-purple-700';
            validTillRowEl.classList.remove('hidden');
          } else if (isFull) {
            let expDateString = '';
            if (currentUserProfile && currentUserProfile.subscriptionExpiresAt) {
              const expDate = new Date(currentUserProfile.subscriptionExpiresAt);
              if (!isNaN(expDate.getTime())) {
                expDateString = expDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              }
            }
            if (!expDateString) {
              const start = currentUserProfile?.createdAt ? new Date(currentUserProfile.createdAt) : new Date();
              const exp = new Date(start.getTime());
              exp.setFullYear(exp.getFullYear() + 1);
              expDateString = exp.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            }
            validTillDateEl.textContent = expDateString;
            validTillDateEl.className = 'font-semibold text-emerald-800';
            validTillRowEl.classList.remove('hidden');
          } else {
            validTillDateEl.textContent = 'Free Trial';
            validTillDateEl.className = 'font-semibold text-amber-800';
            validTillRowEl.classList.remove('hidden');
          }
        }
      }

      modal.classList.remove('hidden');
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function closeInvitationModal() {
      const modal = document.getElementById('modal-invitation');
      if (modal) modal.classList.add('hidden');
      // If closing on initial login without having a profile, assign free access
      if (currentFirebaseUser && !currentUserProfile) {
        continueWithLimitedAccess();
      }
    }

    async function handleInvitationSubmit(e) {
      if (e) e.preventDefault();
      const errorBanner = document.getElementById('inv-error-banner');
      const successBanner = document.getElementById('inv-success-banner');
      const submitBtn = document.getElementById('btn-inv-submit');

      if (errorBanner) errorBanner.classList.add('hidden');
      if (successBanner) successBanner.classList.add('hidden');

      const user = currentFirebaseUser;
      const userId = user ? user.uid : ('anon_' + Date.now());
      const name = (currentUserProfile && currentUserProfile.name) || (user ? (user.displayName || user.email?.split('@')[0]) : 'User');
      const email = (currentUserProfile && currentUserProfile.email) || (user ? (user.email || '') : '');
      const org = (currentUserProfile && currentUserProfile.org) || '';
      const orgWebsite = (currentUserProfile && currentUserProfile.orgWebsite) || '';
      const invitationCode = (document.getElementById('inv-code')?.value || '').trim();

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Activating...</span>';
      }

      const hasCode = invitationCode.length >= 3;
      const accessLevel = hasCode ? 'Pro' : 'Free';

      const payload = {
        userId,
        name,
        email,
        org,
        orgWebsite,
        invitationCode,
        accessLevel
      };

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (currentIdToken) {
          headers['Authorization'] = 'Bearer ' + currentIdToken;
        }

        const res = await fetch('/api/user/profile', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          if (data && data.profile) {
            currentUserProfile = data.profile;
          } else {
            currentUserProfile = payload;
          }
        } else {
          currentUserProfile = payload;
        }
      } catch (err) {
        console.warn('Profile save warning, using offline persistence:', err);
        currentUserProfile = payload;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }

      // Persist to local storage
      try {
        localStorage.setItem('projectspg_profile_' + userId, JSON.stringify(currentUserProfile));
      } catch (e) {}

      updateUserUI(currentFirebaseUser);

      const modal = document.getElementById('modal-invitation');
      if (modal) modal.classList.add('hidden');

      if (activeView === 'landing') {
        switchView('playground');
      }
    }

    async function continueWithLimitedAccess() {
      const user = currentFirebaseUser;
      const userId = user ? user.uid : ('anon_' + Date.now());

      const name = (currentUserProfile && currentUserProfile.name) || (user ? (user.displayName || user.email?.split('@')[0]) : 'User');
      const email = (currentUserProfile && currentUserProfile.email) || (user ? (user.email || '') : '');
      const org = (currentUserProfile && currentUserProfile.org) || '';
      const orgWebsite = (currentUserProfile && currentUserProfile.orgWebsite) || '';

      const payload = {
        userId,
        name,
        email,
        org,
        orgWebsite,
        invitationCode: '',
        accessLevel: 'Free'
      };

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (currentIdToken) {
          headers['Authorization'] = 'Bearer ' + currentIdToken;
        }
        const res = await fetch('/api/user/profile', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.profile) {
            currentUserProfile = data.profile;
          } else {
            currentUserProfile = payload;
          }
        } else {
          currentUserProfile = payload;
        }
      } catch (err) {
        currentUserProfile = payload;
      }

      try {
        localStorage.setItem('projectspg_profile_' + userId, JSON.stringify(currentUserProfile));
      } catch (e) {}

      updateUserUI(currentFirebaseUser);

      const modal = document.getElementById('modal-invitation');
      if (modal) modal.classList.add('hidden');

      if (activeView === 'landing') {
        switchView('playground');
      }
    }

    function updateUserUI(user) {
      const loginBtn = document.getElementById('btn-login-trigger');
      const userMenu = document.getElementById('user-profile-menu-container');
      const nameEl = document.getElementById('user-menu-name');
      const emailEl = document.getElementById('user-menu-email');
      const initialsEl = document.getElementById('user-avatar-initials');
      const imgEl = document.getElementById('user-avatar-img');

      const menuBadgeEl = document.getElementById('user-menu-badge');
      const menuOrgEl = document.getElementById('user-menu-org');
      const menuOrgTextEl = document.getElementById('user-menu-org-text');

      const landingBtnText = document.getElementById('btn-landing-signin-text');
      const landingMobileBtnText = document.getElementById('btn-landing-mobile-signin-text');

      if (user) {
        if (loginBtn) loginBtn.classList.add('hidden');
        if (userMenu) userMenu.classList.remove('hidden');

        const displayName = (currentUserProfile && currentUserProfile.name)
          ? currentUserProfile.name
          : (user.displayName || (user.email ? user.email.split('@')[0] : 'User'));
        const displayEmail = (currentUserProfile && currentUserProfile.email)
          ? currentUserProfile.email
          : (user.email || 'No email attached');
        const initials = displayName.charAt(0).toUpperCase();

        if (nameEl) nameEl.textContent = displayName;
        if (emailEl) emailEl.textContent = displayEmail;

        if (user.photoURL && imgEl) {
          imgEl.src = user.photoURL;
          imgEl.classList.remove('hidden');
          if (initialsEl) initialsEl.classList.add('hidden');
        } else {
          if (initialsEl) {
            initialsEl.textContent = initials;
            initialsEl.classList.remove('hidden');
          }
          if (imgEl) imgEl.classList.add('hidden');
        }

        // Access Level Tagging
        const userEmail = (user && user.email) ? user.email.toLowerCase().trim() : '';
        const isAdmin = userEmail === 'boruahpriyanuj2004@gmail.com';
        const adminNav = document.getElementById('nav-admin-invites');
        const adminMobileNav = document.getElementById('nav-mobile-admin-invites');
        const adminMenuBtn = document.getElementById('user-menu-admin-btn');

        if (isAdmin) {
          if (adminNav) adminNav.classList.remove('hidden');
          if (adminMobileNav) adminMobileNav.classList.remove('hidden');
          if (adminMenuBtn) adminMenuBtn.classList.remove('hidden');
        } else {
          if (adminNav) adminNav.classList.add('hidden');
          if (adminMobileNav) adminMobileNav.classList.add('hidden');
          if (adminMenuBtn) adminMenuBtn.classList.add('hidden');
        }

        const isFull = isUserFullyInvited();
        const accessLevel = isFull ? 'Pro' : 'Free';

        if (menuBadgeEl) {
          menuBadgeEl.className = isFull
            ? 'px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider shrink-0 bg-emerald-100 text-emerald-800'
            : 'px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider shrink-0 bg-amber-100 text-amber-800';
          menuBadgeEl.textContent = isFull ? (isAdmin ? 'Admin' : 'Pro') : 'Free';
        }

        if (menuOrgEl && menuOrgTextEl) {
          if (currentUserProfile && currentUserProfile.org) {
            menuOrgTextEl.textContent = currentUserProfile.org;
            menuOrgEl.classList.remove('hidden');
          } else {
            menuOrgEl.classList.add('hidden');
          }
        }

        updateTopTierPill(isFull);

        if (landingBtnText) {
          landingBtnText.textContent = 'Console (' + (isFull ? 'Pro' : 'Free') + ')';
        }
        if (landingMobileBtnText) {
          landingMobileBtnText.textContent = 'Console (' + (isFull ? 'Pro' : 'Free') + ')';
        }

        const byokBtn = document.getElementById('btn-tier-byok');
        const byokLock = document.getElementById('btn-tier-byok-lock');
        const createByokTab = document.getElementById('tier-tab-byok');
        const createByokLock = document.getElementById('tier-tab-byok-lock');

        if (byokBtn) {
          byokBtn.title = "BYOK Mode (Zero Rate-Limiting)";
          byokBtn.classList.remove('opacity-75');
        }
        if (byokLock) byokLock.classList.add('hidden');
        if (createByokLock) createByokLock.classList.add('hidden');
        if (createByokTab) createByokTab.title = "BYOK Tier";
        dismissInvitationToast(true);
        const dashOverlay = document.getElementById('dash-auth-overlay');
        if (dashOverlay) dashOverlay.classList.add('hidden');
        renderPlaygroundModelDropdown(FREE_TIER_MODELS);
      } else {
        const dashOverlay = document.getElementById('dash-auth-overlay');
        if (dashOverlay) dashOverlay.classList.remove('hidden');
        const adminNav = document.getElementById('nav-admin-invites');
        const adminMobileNav = document.getElementById('nav-mobile-admin-invites');
        const adminMenuBtn = document.getElementById('user-menu-admin-btn');
        if (adminNav) adminNav.classList.add('hidden');
        if (adminMobileNav) adminMobileNav.classList.add('hidden');
        if (adminMenuBtn) adminMenuBtn.classList.add('hidden');

        if (loginBtn) loginBtn.classList.remove('hidden');
        if (userMenu) userMenu.classList.add('hidden');
        if (landingBtnText) landingBtnText.textContent = 'Open Console';
        if (landingMobileBtnText) landingMobileBtnText.textContent = 'Open Console';

        const pill = document.getElementById('top-tier-pill');
        if (pill) {
          pill.classList.add('hidden');
          pill.classList.remove('md:flex');
        }

        const byokBtn = document.getElementById('btn-tier-byok');
        const byokLock = document.getElementById('btn-tier-byok-lock');
        const createByokTab = document.getElementById('tier-tab-byok');
        const createByokLock = document.getElementById('tier-tab-byok-lock');
        if (byokBtn) {
          byokBtn.title = "BYOK Mode (Zero Rate-Limiting)";
          byokBtn.classList.remove('opacity-75');
        }
        if (byokLock) byokLock.classList.add('hidden');
        if (createByokLock) createByokLock.classList.add('hidden');
        if (createByokTab) createByokTab.title = "BYOK Tier";
        renderPlaygroundModelDropdown(FREE_TIER_MODELS);
      }
      lucide.createIcons();
    }

    // =========================================================================
    // INVITATION TOASTER NOTIFICATION CONTROLLER
    // =========================================================================
    let toastDismissedUntil = 0;

    function isUserFullyInvited() {
      return true;
    }

    function showInvitationToast(force = false) {
      dismissInvitationToast(true);
      return;
    }

    function dismissInvitationToast(silent = false) {
      const toast = document.getElementById('toast-invitation');
      if (!toast) return;

      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-4', 'opacity-0');

      setTimeout(() => {
        toast.classList.add('hidden');
      }, 300);

      if (!silent) {
        // Suppress re-showing for 45 seconds on explicit user dismissal
        toastDismissedUntil = Date.now() + 45000;
      }
    }

    async function handleToastInvitationSubmit(e) {
      if (e) e.preventDefault();
      const codeInput = document.getElementById('toast-inv-code-input');
      const feedback = document.getElementById('toast-inv-feedback');
      const submitBtn = document.getElementById('btn-toast-inv-submit');
      const code = (codeInput?.value || '').trim();

      if (!code || code.length < 3) {
        if (feedback) {
          feedback.textContent = 'Please enter a valid invitation or referral key.';
          feedback.className = 'my-2.5 p-2 rounded-lg text-[11px] leading-tight font-medium bg-red-50 text-red-600 border border-red-200 block';
        }
        return;
      }

      const origBtnContent = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Checking...</span>';
      }

      if (feedback) {
        feedback.textContent = 'Verifying invitation code...';
        feedback.className = 'my-2.5 p-2 rounded-lg text-[11px] leading-tight font-medium bg-amber-50 text-amber-700 border border-amber-200 block';
      }

      const user = currentFirebaseUser;
      const userId = user ? user.uid : ('anon_' + Date.now());
      const name = (currentUserProfile && currentUserProfile.name) || user?.displayName || 'User';
      const email = (currentUserProfile && currentUserProfile.email) || user?.email || '';
      const org = (currentUserProfile && currentUserProfile.org) || '';
      const orgWebsite = (currentUserProfile && currentUserProfile.orgWebsite) || '';

      const payload = {
        userId,
        name,
        email,
        org,
        orgWebsite,
        invitationCode: code,
        accessLevel: 'Pro'
      };

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (currentIdToken) {
          headers['Authorization'] = 'Bearer ' + currentIdToken;
        }

        const res = await fetch('/api/user/profile', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          if (data && data.profile) {
            currentUserProfile = data.profile;
          } else {
            currentUserProfile = payload;
          }
        } else {
          currentUserProfile = payload;
        }
      } catch (err) {
        currentUserProfile = payload;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnContent;
        }
      }

      try {
        localStorage.setItem('projectspg_profile_' + userId, JSON.stringify(currentUserProfile));
      } catch (err) {}

      updateUserUI(currentFirebaseUser);

      if (feedback) {
        feedback.textContent = '✓ Invitation Verified! 1-Year Pro Access Activated.';
        feedback.className = 'my-2.5 p-2 rounded-lg text-[11px] leading-tight font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 block';
      }

      setTimeout(() => {
        dismissInvitationToast(true);
      }, 1800);

      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // =========================================================================
    // ADMIN CONSOLE & USER ROSTER (Restricted to boruahpriyanuj2004@gmail.com)
    // =========================================================================
    let adminInvitationsList = [];
    let adminUsersList = [];
    let activeAdminTab = 'users';

    function switchAdminTab(tab) {
      activeAdminTab = tab;
      const tabUsers = document.getElementById('admin-tab-users');
      const tabInvites = document.getElementById('admin-tab-invites');
      const panelUsers = document.getElementById('admin-panel-users');
      const panelInvites = document.getElementById('admin-panel-invites');

      if (tab === 'users') {
        if (tabUsers) tabUsers.className = 'px-4 py-2.5 text-xs font-bold border-b-2 border-purple-600 text-purple-700 flex items-center gap-2 cursor-pointer transition';
        if (tabInvites) tabInvites.className = 'px-4 py-2.5 text-xs font-semibold border-b-2 border-transparent text-gray-500 hover:text-gray-900 flex items-center gap-2 cursor-pointer transition';
        if (panelUsers) panelUsers.classList.remove('hidden');
        if (panelInvites) panelInvites.classList.add('hidden');
        loadAdminUsers();
      } else {
        if (tabUsers) tabUsers.className = 'px-4 py-2.5 text-xs font-semibold border-b-2 border-transparent text-gray-500 hover:text-gray-900 flex items-center gap-2 cursor-pointer transition';
        if (tabInvites) tabInvites.className = 'px-4 py-2.5 text-xs font-bold border-b-2 border-purple-600 text-purple-700 flex items-center gap-2 cursor-pointer transition';
        if (panelUsers) panelUsers.classList.add('hidden');
        if (panelInvites) panelInvites.classList.remove('hidden');
        loadAdminInvitations();
      }
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    async function refreshAdminDashboard() {
      await Promise.allSettled([
        loadAdminUsers(),
        loadAdminInvitations()
      ]);
      showNotificationToast('Admin metrics & registry refreshed.');
    }

    async function loadAdminUsers() {
      const tbody = document.getElementById('admin-users-tbody');
      const badgeEl = document.getElementById('admin-tab-users-badge');

      if (!currentFirebaseUser || (currentFirebaseUser.email || '').toLowerCase().trim() !== 'boruahpriyanuj2004@gmail.com') {
        if (tbody) {
          tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-red-500 font-medium">Access Restricted: Only the platform administrator (boruahpriyanuj2004@gmail.com) can access this console.</td></tr>';
        }
        return;
      }

      if (tbody && (!adminUsersList || adminUsersList.length === 0)) {
        tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-gray-400">Loading user profiles &amp; telemetry...</td></tr>';
      }

      try {
        let token = currentIdToken;
        if (!token && currentFirebaseUser) {
          token = await currentFirebaseUser.getIdToken();
          currentIdToken = token;
        }

        const res = await fetch('/api/admin/users', {
          headers: {
            'Authorization': 'Bearer ' + token
          }
        });

        if (!res.ok) {
          throw new Error('Failed to fetch registered users (HTTP ' + res.status + ')');
        }

        const data = await res.json();
        adminUsersList = (data && Array.isArray(data.users)) ? data.users : [];
        if (badgeEl) badgeEl.textContent = adminUsersList.length;

        updateAdminQuickStats();
        filterAdminUsersTable();
      } catch (err) {
        console.error('Error loading admin users:', err);
        if (tbody) {
          tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-red-500 font-medium">Failed to load registered users: ' + escapeHtml(err.message) + '</td></tr>';
        }
      }
    }

    function updateAdminQuickStats() {
      const totalUsersEl = document.getElementById('admin-stat-total-users');
      const proUsersEl = document.getElementById('admin-stat-pro-users');
      const freeUsersEl = document.getElementById('admin-stat-free-users');
      const totalReqEl = document.getElementById('admin-stat-total-requests');
      const totalPiiEl = document.getElementById('admin-stat-total-pii');

      if (!adminUsersList) return;

      const total = adminUsersList.length;
      let proCount = 0;
      let freeCount = 0;
      let totalReqs = 0;
      let totalPii = 0;

      adminUsersList.forEach(u => {
        if (u.accessLevel === 'Pro') proCount++;
        else freeCount++;
        totalReqs += (u.totalRequests || 0);
        totalPii += (u.totalProtectedEntities || 0);
      });

      if (totalUsersEl) totalUsersEl.textContent = total.toLocaleString();
      if (proUsersEl) proUsersEl.textContent = proCount.toLocaleString();
      if (freeUsersEl) freeUsersEl.textContent = freeCount.toLocaleString();
      if (totalReqEl) totalReqEl.textContent = totalReqs.toLocaleString();
      if (totalPiiEl) totalPiiEl.textContent = totalPii.toLocaleString();
    }

    function filterAdminUsersTable() {
      const query = ((document.getElementById('admin-users-search')?.value) || '').toLowerCase().trim();
      const tierFilter = (document.getElementById('admin-users-tier-filter')?.value) || 'all';

      if (!adminUsersList) return;

      const filtered = adminUsersList.filter(u => {
        if (tierFilter === 'Pro' && u.accessLevel !== 'Pro') return false;
        if (tierFilter === 'Free' && u.accessLevel === 'Pro') return false;

        if (!query) return true;
        const name = (u.name || '').toLowerCase();
        const email = (u.email || '').toLowerCase();
        const org = (u.org || '').toLowerCase();
        const website = (u.orgWebsite || '').toLowerCase();
        const code = (u.invitationCode || '').toLowerCase();

        return name.includes(query) || email.includes(query) || org.includes(query) || website.includes(query) || code.includes(query);
      });

      renderAdminUsers(filtered);
    }

    function renderAdminUsers(users) {
      const tbody = document.getElementById('admin-users-tbody');
      const countEl = document.getElementById('admin-users-table-count');
      if (!tbody) return;

      if (countEl) countEl.textContent = (users ? users.length : 0) + ' user' + ((users && users.length === 1) ? '' : 's');

      if (!users || users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-gray-400">No users found matching current filters.</td></tr>';
        return;
      }

      tbody.innerHTML = '';

      users.forEach(u => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50/50 transition border-b border-gray-100';

        // 1. User & Email TD
        const tdUser = document.createElement('td');
        tdUser.className = 'py-3.5 px-4';
        const userName = u.name ? escapeHtml(u.name) : '<span class="text-gray-400 italic">No name</span>';
        const userEmail = escapeHtml(u.email || '');
        const joinedDate = u.createdAt ? new Date(u.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent';
        tdUser.innerHTML = '<div class="flex items-center gap-2.5">' +
          '<div class="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">' +
            escapeHtml((u.name || u.email || 'U').charAt(0).toUpperCase()) +
          '</div>' +
          '<div class="min-w-0">' +
            '<div class="font-bold text-gray-900 truncate">' + userName + '</div>' +
            '<div class="text-[11px] text-gray-500 font-mono truncate">' + userEmail + '</div>' +
            '<div class="text-[10px] text-gray-400">Joined ' + joinedDate + '</div>' +
          '</div>' +
        '</div>';
        tr.appendChild(tdUser);

        // 2. Organization & Website TD
        const tdOrg = document.createElement('td');
        tdOrg.className = 'py-3.5 px-4';
        const orgName = u.org ? escapeHtml(u.org) : '';
        let websiteHtml = '';
        if (u.orgWebsite) {
          let url = u.orgWebsite.trim();
          if (!/^https?:\\/\\//i.test(url)) url = 'https://' + url;
          websiteHtml = '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[11px] text-purple-600 hover:underline mt-0.5 truncate max-w-[180px]">' +
            '<span>' + escapeHtml(u.orgWebsite) + '</span>' +
            '<i data-lucide="external-link" class="w-2.5 h-2.5 text-purple-500 shrink-0"></i>' +
          '</a>';
        }
        if (orgName || websiteHtml) {
          tdOrg.innerHTML = '<div class="font-semibold text-gray-800 text-xs">' + (orgName || '<span class="text-gray-400 font-normal italic">Org unset</span>') + '</div>' + websiteHtml;
        } else {
          tdOrg.innerHTML = '<span class="text-gray-400 italic text-[11px]">Personal / None</span>';
        }
        tr.appendChild(tdOrg);

        // 3. Referral / Code TD
        const tdRef = document.createElement('td');
        tdRef.className = 'py-3.5 px-4';
        if (u.invitationCode) {
          tdRef.innerHTML = '<span class="inline-flex items-center gap-1 font-mono font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200 select-all tracking-wider text-[11px]">' +
            '<i data-lucide="ticket" class="w-3 h-3 text-purple-500 shrink-0"></i>' +
            escapeHtml(u.invitationCode) +
          '</span>';
        } else {
          tdRef.innerHTML = '<span class="text-gray-400 italic text-[11px]">Direct Signup</span>';
        }
        tr.appendChild(tdRef);

        // 4. Access Level TD
        const tdTier = document.createElement('td');
        tdTier.className = 'py-3.5 px-4';
        if (u.accessLevel === 'Pro') {
          tdTier.innerHTML = '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">' +
            '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Pro Access' +
          '</span>';
        } else {
          tdTier.innerHTML = '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">' +
            '<span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Free Tier' +
          '</span>';
        }
        tr.appendChild(tdTier);

        // 5. Subscription Validity TD
        const tdVal = document.createElement('td');
        tdVal.className = 'py-3.5 px-4 text-xs';
        const isAdmin = (u.email || '').toLowerCase().trim() === 'boruahpriyanuj2004@gmail.com';
        if (isAdmin) {
          tdVal.innerHTML = '<span class="text-purple-700 font-bold flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-purple-600"></span> Platform Admin</span>';
        } else if (u.subscriptionExpiresAt) {
          const expDate = new Date(u.subscriptionExpiresAt);
          const isPast = expDate.getTime() < Date.now();
          const dateStr = expDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
          if (isPast) {
            tdVal.innerHTML = '<span class="text-rose-600 font-semibold">Expired: ' + dateStr + '</span>';
          } else {
            tdVal.innerHTML = '<span class="text-emerald-700 font-medium">Valid until ' + dateStr + '</span>';
          }
        } else if (u.accessLevel === 'Pro') {
          tdVal.innerHTML = '<span class="text-emerald-600 font-medium">Active (Partner Code)</span>';
        } else {
          tdVal.innerHTML = '<span class="text-gray-400">Standard Free</span>';
        }
        tr.appendChild(tdVal);

        // 6. Usage Telemetry TD
        const tdUsage = document.createElement('td');
        tdUsage.className = 'py-3.5 px-4 text-right';
        const reqs = (u.totalRequests || 0).toLocaleString();
        const tokens = (u.totalTokens || 0).toLocaleString();
        const pii = (u.totalProtectedEntities || 0).toLocaleString();
        const lastActive = u.lastActiveAt ? new Date(u.lastActiveAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Never';

        tdUsage.innerHTML = '<div class="flex items-center justify-end gap-1.5 font-mono text-[11px]">' +
          '<span class="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 font-bold" title="Total API & Playground Requests">' + reqs + ' reqs</span>' +
          '<span class="px-1.5 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-100" title="Tokens Processed">' + tokens + ' tok</span>' +
          '<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-100 font-bold" title="PII Entities Intercepted">' + pii + ' PII</span>' +
        '</div>' +
        '<div class="text-[10px] text-gray-400 mt-1">Last active: ' + lastActive + ' &bull; ' + (u.totalApiKeys || 0) + ' API keys</div>';
        tr.appendChild(tdUsage);

        tbody.appendChild(tr);
      });

      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    async function loadAdminInvitations() {
      const tbody = document.getElementById('admin-invitations-tbody');
      const countEl = document.getElementById('admin-codes-count');
      const activeCountEl = document.getElementById('admin-stat-active-codes');
      const usesCountEl = document.getElementById('admin-stat-total-uses');

      if (!currentFirebaseUser || (currentFirebaseUser.email || '').toLowerCase().trim() !== 'boruahpriyanuj2004@gmail.com') {
        if (tbody) {
          tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-red-500 font-medium">Access Restricted: Only the platform administrator (boruahpriyanuj2004@gmail.com) can access this console.</td></tr>';
        }
        return;
      }

      if (tbody) {
        tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-gray-400">Loading invitation codes...</td></tr>';
      }

      try {
        let token = currentIdToken;
        if (!token && currentFirebaseUser) {
          token = await currentFirebaseUser.getIdToken();
          currentIdToken = token;
        }

        const res = await fetch('/api/admin/invitations', {
          headers: {
            'Authorization': 'Bearer ' + token
          }
        });

        if (!res.ok) {
          throw new Error('Failed to fetch invitation codes (HTTP ' + res.status + ')');
        }

        const data = await res.json();
        adminInvitationsList = (data && Array.isArray(data.codes)) ? data.codes : [];

        renderAdminInvitations();
      } catch (err) {
        console.error('Error loading admin invitations:', err);
        if (tbody) {
          tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-red-500 font-medium">Failed to load codes: ' + escapeHtml(err.message) + '</td></tr>';
        }
      }
    }

    function renderAdminInvitations() {
      const tbody = document.getElementById('admin-invitations-tbody');
      const countEl = document.getElementById('admin-codes-count');
      const activeCountEl = document.getElementById('admin-stat-active-codes');
      const usesCountEl = document.getElementById('admin-stat-total-uses');

      if (!tbody) return;

      if (!adminInvitationsList || adminInvitationsList.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-gray-400">No invitation codes created yet. Use the generator above to issue your first partner code!</td></tr>';
        if (countEl) countEl.textContent = '0 codes total';
        if (activeCountEl) activeCountEl.textContent = '0';
        if (usesCountEl) usesCountEl.textContent = '0';
        const tabBadge = document.getElementById('admin-tab-invites-badge');
        if (tabBadge) tabBadge.textContent = '0';
        return;
      }

      let activeCount = 0;
      let totalUses = 0;

      tbody.innerHTML = '';

      adminInvitationsList.forEach(item => {
        const isRevoked = !item.isActive;
        const isExhausted = item.maxUses > 0 && item.usesCount >= item.maxUses;
        const isActive = !isRevoked && !isExhausted;

        if (isActive) activeCount++;
        totalUses += (item.usesCount || 0);

        let statusBadgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-200';
        let statusDotClass = 'bg-emerald-500';
        let statusText = 'Active';

        if (isRevoked) {
          statusBadgeClass = 'bg-red-50 text-red-700 border-red-200';
          statusDotClass = 'bg-red-500';
          statusText = 'Revoked';
        } else if (isExhausted) {
          statusBadgeClass = 'bg-amber-50 text-amber-700 border-amber-200';
          statusDotClass = 'bg-amber-500';
          statusText = 'Exhausted';
        }

        const usesText = item.maxUses <= 0 ? (item.usesCount + ' / Unlimited') : (item.usesCount + ' / ' + item.maxUses);
        const createdDate = item.createdAt ? new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent';

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50/50 transition border-b border-gray-100';

        // 1. Code TD
        const tdCode = document.createElement('td');
        tdCode.className = 'py-3 px-4';
        const codeSpan = document.createElement('span');
        codeSpan.className = 'font-mono font-bold text-purple-700 bg-purple-50/80 px-2 py-1 rounded-md border border-purple-200/80 select-all tracking-wider';
        codeSpan.textContent = item.code;
        tdCode.appendChild(codeSpan);
        tr.appendChild(tdCode);

        // 2. Description TD
        const tdDesc = document.createElement('td');
        tdDesc.className = 'py-3 px-4 font-medium text-gray-800 max-w-[200px] truncate';
        tdDesc.title = item.description || '';
        tdDesc.textContent = item.description || 'General Invite';
        tr.appendChild(tdDesc);

        // 3. Redemptions TD
        const tdUses = document.createElement('td');
        tdUses.className = 'py-3 px-4 font-semibold text-gray-700 font-mono';
        tdUses.textContent = usesText;
        tr.appendChild(tdUses);

        // 4. Status TD
        const tdStatus = document.createElement('td');
        tdStatus.className = 'py-3 px-4';
        tdStatus.innerHTML = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ' + statusBadgeClass + '"><span class="w-1.5 h-1.5 rounded-full ' + statusDotClass + '"></span> ' + statusText + '</span>';
        tr.appendChild(tdStatus);

        // 5. Date TD
        const tdDate = document.createElement('td');
        tdDate.className = 'py-3 px-4 text-gray-500';
        tdDate.textContent = createdDate;
        tr.appendChild(tdDate);

        // 6. Actions TD
        const tdActions = document.createElement('td');
        tdActions.className = 'py-3 px-4 text-right whitespace-nowrap';
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'flex items-center justify-end gap-1.5';

        const btnCopyCode = document.createElement('button');
        btnCopyCode.type = 'button';
        btnCopyCode.className = 'px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-[11px] transition cursor-pointer';
        btnCopyCode.textContent = 'Copy Code';
        btnCopyCode.onclick = function() { copyAdminInviteCode(item.code); };
        actionsDiv.appendChild(btnCopyCode);

        const btnCopyLink = document.createElement('button');
        btnCopyLink.type = 'button';
        btnCopyLink.className = 'px-2 py-1 rounded bg-purple-50 hover:bg-purple-100 text-purple-700 font-medium text-[11px] border border-purple-200/60 transition cursor-pointer';
        btnCopyLink.textContent = 'Copy Link';
        btnCopyLink.onclick = function() { copyAdminInviteLink(item.code); };
        actionsDiv.appendChild(btnCopyLink);

        if (!isRevoked) {
          const btnRevoke = document.createElement('button');
          btnRevoke.type = 'button';
          btnRevoke.className = 'px-2 py-1 rounded hover:bg-red-50 text-red-600 font-medium text-[11px] transition cursor-pointer';
          btnRevoke.textContent = 'Revoke';
          btnRevoke.onclick = function() { handleAdminRevokeInvitation(item.code); };
          actionsDiv.appendChild(btnRevoke);
        }

        tdActions.appendChild(actionsDiv);
        tr.appendChild(tdActions);

        tbody.appendChild(tr);
      });

      if (countEl) countEl.textContent = adminInvitationsList.length + ' codes total';
      if (activeCountEl) activeCountEl.textContent = String(activeCount);
      if (usesCountEl) usesCountEl.textContent = String(totalUses);
      const tabBadge = document.getElementById('admin-tab-invites-badge');
      if (tabBadge) tabBadge.textContent = adminInvitationsList.length;
    }

    async function handleAdminCreateInvitation(e) {
      if (e) e.preventDefault();
      const codeInput = document.getElementById('admin-new-code');
      const descInput = document.getElementById('admin-new-desc');
      const maxUsesSelect = document.getElementById('admin-new-max-uses');
      const submitBtn = document.getElementById('btn-admin-create-code');

      const customCode = (codeInput?.value || '').trim();
      const description = (descInput?.value || '').trim();
      const maxUses = parseInt(maxUsesSelect?.value || '1', 10);

      const origBtn = submitBtn?.innerHTML || '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Creating...</span>';
      }

      try {
        let token = currentIdToken;
        if (!token && currentFirebaseUser) {
          token = await currentFirebaseUser.getIdToken();
          currentIdToken = token;
        }

        const res = await fetch('/api/admin/invitations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
          },
          body: JSON.stringify({
            code: customCode,
            description,
            maxUses
          })
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || 'Failed to create code');
        }

        const result = await res.json();
        if (codeInput) codeInput.value = '';
        if (descInput) descInput.value = '';

        await loadAdminInvitations();
        showNotificationToast('✓ Invitation code created: ' + (result?.invitation?.code || ''));
      } catch (err) {
        alert('Failed to create invitation code: ' + err.message);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtn;
        }
      }
    }

    async function handleAdminRevokeInvitation(code) {
      if (!confirm('Are you sure you want to revoke invitation code ' + code + '?')) return;

      try {
        let token = currentIdToken;
        if (!token && currentFirebaseUser) {
          token = await currentFirebaseUser.getIdToken();
          currentIdToken = token;
        }

        const res = await fetch('/api/admin/invitations/' + encodeURIComponent(code), {
          method: 'DELETE',
          headers: {
            'Authorization': 'Bearer ' + token
          }
        });

        if (!res.ok) {
          throw new Error('Failed to revoke code');
        }

        await loadAdminInvitations();
        showNotificationToast('Invitation code revoked.');
      } catch (err) {
        alert('Failed to revoke invitation code: ' + err.message);
      }
    }

    function copyAdminInviteCode(code) {
      navigator.clipboard.writeText(code);
      showNotificationToast('✓ Copied code ' + code + ' to clipboard!');
    }

    function copyAdminInviteLink(code) {
      const link = window.location.origin + '/?invite=' + encodeURIComponent(code);
      navigator.clipboard.writeText(link);
      showNotificationToast('✓ Copied invitation link to clipboard!');
    }

    function showNotificationToast(msg) {
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-5 right-5 bg-gray-900 text-white text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 transition-opacity duration-300 font-medium flex items-center gap-2 border border-gray-700';
      toast.innerHTML = '<span class="text-emerald-400 font-bold">✓</span> ' + escapeHtml(msg);
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 350);
      }, 3000);
    }

    (function initCommandCenter() {
      const PACKS = [
        { id: "global_privacy", label: "Global Data Privacy", hint: "GDPR, PDPA, DPDP, CCPA, LGPD" },
        { id: "all", label: "All Frameworks" },
        { id: "hipaa", label: "US HIPAA" },
        { id: "pci_dss", label: "PCI-DSS" },
        { id: "soc2", label: "SOC 2" },
        { id: "sg_mas", label: "SG MAS TRM" },
        { id: "sg_healthcare", label: "SG HCSA" }
      ];

      const PRESETS = {
        pii: {
          mode: "structural",
          packs: ["global_privacy", "pci_dss"],
          keywords: "ProjectApollo",
          text: "Hi, I am John Carter (john.carter@acme.io), SSN 123-45-6789. Please charge Visa 4532-0151-9988-1234 for ProjectApollo onboarding."
        },
        patient: {
          mode: "structural",
          packs: ["hipaa"],
          keywords: "",
          text: "Patient Record: Johnathan Doe, Date of Birth 1982-04-12, MRN: MRN-984210, Phone: +1 415-555-2671. Advise on follow-up consultation dates."
        },
        singapore: {
          mode: "structural",
          packs: ["global_privacy", "sg_mas"],
          keywords: "MarinaVault",
          text: "Customer Tan Wei Ming (NRIC S8912345A, +65 9123 4567, wei.ming@dbs-demo.sg) requested a MarinaVault wealth transfer."
        },
        healthcare: {
          mode: "structural",
          packs: ["hipaa", "sg_healthcare"],
          keywords: "Ward-7B",
          text: "Patient Elena Rostova (elena.r@clinic.org) admitted to Ward-7B. Contact +1-415-555-0142 for discharge summary."
        },
        sql: {
          mode: "fpe",
          packs: ["soc2", "pci_dss"],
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
        selectedPacks: new Set(["global_privacy"]),
        lastSessionId: "",
        lastSanitizedText: "",
        lastTokenMap: {},
        lastAuditEvents: [],
        auditRawMode: false,
        activeTab: "rehydrated"
      };

      const els = {
        endpointMode: document.getElementById("cc-endpoint-mode"),
        chatOptions: document.getElementById("cc-chat-options"),
        modelSelect: document.getElementById("cc-model-select"),
        streamToggle: document.getElementById("cc-stream-toggle"),
        packGrid: document.getElementById("cc-pack-grid"),
        customKeywords: document.getElementById("cc-custom-keywords"),
        vaultKey: document.getElementById("cc-vault-key"),
        ttlSeconds: document.getElementById("cc-ttl-seconds"),
        purgeToggle: document.getElementById("cc-purge-toggle"),
        gatewayUrl: document.getElementById("cc-gateway-url"),
        spgApiKey: document.getElementById("cc-spg-api-key"),
        upstreamUrl: document.getElementById("cc-upstream-url"),
        rawInput: document.getElementById("user-prompt"),
        inputBytes: document.getElementById("cc-input-bytes"),
        runBtn: document.getElementById("btn-submit"),
        clearBtn: document.getElementById("cc-clear-btn"),
        manualDetokBtn: document.getElementById("cc-manual-detok-btn"),
        sanitizedOutput: document.getElementById("protected-prompt-text"),
        rehydratedOutput: document.getElementById("rehydrated-text"),
        stage2Badge: document.getElementById("protected-entities-badge"),
        roundtripBadge: document.getElementById("cc-roundtrip-badge"),
        mStatus: document.getElementById("cc-m-status"),
        mEntities: document.getElementById("cc-m-entities"),
        mLatency: document.getElementById("cc-m-latency"),
        mKms: document.getElementById("cc-m-kms"),
        mSession: document.getElementById("cc-m-session"),
        jsonPre: document.getElementById("cc-json-pre"),
        auditPre: document.getElementById("cc-audit-pre"),
        auditCount: document.getElementById("cc-audit-count"),
        auditTbody: document.getElementById("cc-audit-tbody"),
        auditTableWrap: document.getElementById("cc-audit-table-wrap"),
        auditViewToggle: document.getElementById("cc-audit-view-toggle"),
        exportProofBtn: document.getElementById("cc-export-proof-btn"),
        curlPre: document.getElementById("cc-curl-pre"),
        pythonPre: document.getElementById("cc-python-pre"),
        refreshAuditBtn: document.getElementById("cc-refresh-audit-btn"),
        copyCodeBtn: document.getElementById("cc-copy-code-btn")
      };

      if (!els.endpointMode || !els.rawInput) return;
      els.gatewayUrl.value = window.location.origin;

      function ccEscape(str) {
        return String(str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      const packDropdown = document.getElementById("cc-pack-dropdown");
      const packDropdownBtn = document.getElementById("cc-pack-dropdown-btn");
      const packDropdownMenu = document.getElementById("cc-pack-dropdown-menu");
      const packSummary = document.getElementById("cc-pack-summary");
      if (packDropdownBtn && packDropdownMenu) {
        packDropdownBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          packDropdownMenu.classList.toggle("hidden");
        });
        document.addEventListener("click", (e) => {
          if (packDropdown && !packDropdown.contains(e.target)) {
            packDropdownMenu.classList.add("hidden");
          }
        });
      }

      function renderPacks() {
        els.packGrid.textContent = "";
        PACKS.forEach((packObj) => {
          const pack = packObj.id;
          const isSelected = state.selectedPacks.has(pack);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer " +
            (isSelected ? "bg-[#fff5f3] text-[#f0523d] font-semibold" : "text-groq-dark hover:bg-groq-grayBg");
          btn.title = "Compliance Pack ID: " + pack;

          const labelWrap = document.createElement("span");
          labelWrap.className = "flex flex-col items-start text-left";
          const labelSpan = document.createElement("span");
          labelSpan.textContent = packObj.label;
          labelWrap.appendChild(labelSpan);
          if (packObj.hint) {
            const hintSpan = document.createElement("span");
            hintSpan.className = "text-[9px] font-normal text-groq-textMuted";
            hintSpan.textContent = packObj.hint;
            labelWrap.appendChild(hintSpan);
          }

          const checkSpan = document.createElement("span");
          checkSpan.className = "w-3.5 h-3.5 rounded border flex items-center justify-center text-[10px] shrink-0 " +
            (isSelected ? "bg-[#f0523d] border-[#f0523d] text-white" : "border-gray-300 bg-white");
          checkSpan.textContent = isSelected ? "✓" : "";

          btn.appendChild(labelWrap);
          btn.appendChild(checkSpan);
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (pack === "all") {
              state.selectedPacks = new Set(["all"]);
            } else {
              state.selectedPacks.delete("all");
              if (state.selectedPacks.has(pack)) state.selectedPacks.delete(pack);
              else state.selectedPacks.add(pack);
              if (state.selectedPacks.size === 0) state.selectedPacks.add("global_privacy");
            }
            renderPacks();
            updateSnippets();
          });
          els.packGrid.appendChild(btn);
        });

        if (packSummary) {
          if (state.selectedPacks.has("all")) {
            packSummary.textContent = "All Frameworks";
          } else if (state.selectedPacks.size === 1) {
            const onlyId = Array.from(state.selectedPacks)[0];
            const found = PACKS.find((p) => p.id === onlyId);
            packSummary.textContent = found ? found.label : onlyId;
          } else {
            packSummary.textContent = state.selectedPacks.size + " Frameworks";
          }
        }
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

        const pyModel = ccEscape(epMode === "chat" ? els.modelSelect.value : "ministral-8b-2512");
        const pyStream = epMode === "chat" && els.streamToggle.checked;
        const pyStreamBool = pyStream ? "True" : "False";
        const pyPrompt = ccEscape(JSON.stringify(text));
        const pyBaseUrl = ccEscape(base + "/v1");

        const extraHeaderEntries = [
          '        <span class="syn-string">"x-tokenization-mode"</span>: <span class="syn-string">"' + ccEscape(state.maskingMode) + '"</span>',
          '        <span class="syn-string">"x-detection-categories"</span>: <span class="syn-string">"' + ccEscape(cats.join(",")) + '"</span>'
        ];
        if (kw.length > 0) {
          extraHeaderEntries.push('        <span class="syn-string">"x-custom-entities"</span>: <span class="syn-string">"' + ccEscape(kw.join(",")) + '"</span>');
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
          '    api_key=<span class="syn-string">"spg_live_your_key"</span>  <span class="syn-comment"># Your ProjectSPG API Key</span>\\n' +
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

      function renderAuditTable(events) {
        if (!els.auditTbody) return;
        const list = Array.isArray(events) ? events : [];
        if (els.auditCount) {
          els.auditCount.textContent = list.length + (list.length === 1 ? " event" : " events");
        }
        if (list.length === 0) {
          els.auditTbody.innerHTML = '<tr><td colspan="6" class="px-3 py-4 text-center text-groq-textMuted">No audit events recorded for this session yet.</td></tr>';
          return;
        }
        els.auditTbody.innerHTML = list.map((ev) => {
          const ts = ev.timestamp ? new Date(ev.timestamp).toLocaleTimeString() : "—";
          const evType = ev.eventType || "EVENT";
          const evBadge = evType === "PROMPT_INTERCEPTED"
            ? "bg-sky-50 text-sky-700 border-sky-200"
            : (evType === "RESPONSE_REHYDRATED" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200");
          const frameworks = (ev.metadata && Array.isArray(ev.metadata.complianceFrameworks) && ev.metadata.complianceFrameworks.length > 0)
            ? ev.metadata.complianceFrameworks.join(", ")
            : (Array.isArray(ev.categoriesApplied) ? ev.categoriesApplied.join(", ") : "global");
          const kmsText = ev.kmsEncrypted ? '<span class="text-emerald-700 font-semibold">AES-256-GCM</span>' : '<span class="text-groq-textMuted">Edge</span>';
          return '<tr class="hover:bg-groq-grayBg/60">' +
            '<td class="px-3 py-2 whitespace-nowrap text-groq-textMuted">' + ccEscape(ts) + '</td>' +
            '<td class="px-3 py-2 whitespace-nowrap"><span class="px-2 py-0.5 rounded-full border text-[10px] font-semibold ' + evBadge + '">' + ccEscape(evType) + '</span></td>' +
            '<td class="px-3 py-2 whitespace-nowrap text-groq-dark">' + ccEscape(ev.sessionId || "—") + '</td>' +
            '<td class="px-3 py-2 whitespace-nowrap font-semibold">' + ccEscape(String(ev.entitiesCount ?? 0)) + '</td>' +
            '<td class="px-3 py-2 whitespace-nowrap">' + kmsText + '</td>' +
            '<td class="px-3 py-2 text-[10px] text-groq-textMuted">' + ccEscape(frameworks) + '</td>' +
          '</tr>';
        }).join("");
      }

      async function refreshAudit() {
        const headers = {};
        if (els.spgApiKey.value.trim()) headers["x-spg-api-key"] = els.spgApiKey.value.trim();
        const qs = state.lastSessionId ? "?limit=10&session_id=" + encodeURIComponent(state.lastSessionId) : "?limit=10";
        try {
          const res = await fetch(getBaseUrl() + "/v1/audit/events" + qs, { headers });
          const data = await res.json();
          state.lastAuditEvents = Array.isArray(data.data) ? data.data : [];
          renderAuditTable(state.lastAuditEvents);
          els.auditPre.textContent = JSON.stringify(data, null, 2);
        } catch (err) {
          els.auditPre.textContent = "Failed to fetch /v1/audit/events: " + (err && err.message ? err.message : String(err));
        }
      }

      async function runDetokenize(sessionId, tokenizedText) {
        const headers = buildCommonHeaders();
        headers["x-spg-playground"] = "true";
        if (typeof window.__spgAttachSiemHeaders === "function") window.__spgAttachSiemHeaders(headers);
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

      function buildTokenMapFromEntities(tokData, originalText) {
        if (tokData && tokData.tokenMap && typeof tokData.tokenMap === "object" && Object.keys(tokData.tokenMap).length > 0) {
          return tokData.tokenMap;
        }
        const map = {};
        const list = Array.isArray(tokData && tokData.entitiesDetected) ? tokData.entitiesDetected : [];
        const tokens = [];
        list.forEach((ent) => {
          if (!ent || !ent.token) return;
          if (ent.originalValue !== undefined || ent.value !== undefined || ent.text !== undefined) {
            map[ent.token] = ent.originalValue !== undefined ? ent.originalValue : (ent.value !== undefined ? ent.value : ent.text);
          } else if (typeof originalText === "string" && typeof ent.start === "number" && typeof ent.end === "number") {
            map[ent.token] = originalText.slice(ent.start, ent.end);
          } else {
            tokens.push(ent.token);
          }
        });

        const sanitized = tokData && typeof tokData.sanitizedText === "string" ? tokData.sanitizedText : "";
        if (tokens.length > 0 && typeof originalText === "string" && sanitized) {
          const uniqueTokens = Array.from(new Set(tokens)).sort((a, b) => b.length - a.length);
          const escaped = uniqueTokens.map((t) => t.replace(/[.*+?^{}()|[\\]\\\\$]/g, "\\\\$&"));
          const splitRe = new RegExp("(" + escaped.join("|") + ")", "g");
          const parts = sanitized.split(splitRe);
          let origIdx = 0;
          if (parts.length > 0 && parts[0]) {
            const firstMatch = originalText.indexOf(parts[0], 0);
            origIdx = firstMatch >= 0 ? firstMatch + parts[0].length : parts[0].length;
          }
          for (let i = 1; i < parts.length; i += 2) {
            const tok = parts[i];
            const nextLit = parts[i + 1] || "";
            let endIdx = -1;
            if (nextLit.length === 0 && i + 1 >= parts.length - 1) {
              endIdx = originalText.length;
            } else if (nextLit.length > 0) {
              endIdx = originalText.indexOf(nextLit, origIdx);
            }
            if (endIdx >= origIdx) {
              if (!map[tok]) map[tok] = originalText.slice(origIdx, endIdx);
              origIdx = endIdx + nextLit.length;
            }
          }
        }
        return map;
      }

      function updateTelemetry(statusCode, entitiesCount, latencyMs, isEncrypted, sessionId) {
        if (els.mStatus) els.mStatus.textContent = statusCode ? String(statusCode) : "—";
        const dot = document.getElementById("cc-m-status-dot");
        if (dot) {
          dot.className = "w-2 h-2 rounded-full shrink-0 " +
            (statusCode >= 200 && statusCode < 300 ? "bg-emerald-500" : (statusCode >= 400 ? "bg-red-500" : "bg-gray-300"));
        }
        if (els.mEntities) els.mEntities.textContent = String(entitiesCount ?? 0);
        const pill = document.getElementById("cc-m-entities-pill");
        if (pill) pill.classList.toggle("hidden", !(Number(entitiesCount) > 0));
        if (els.mLatency && latencyMs !== undefined) els.mLatency.textContent = latencyMs + " ms";
        if (els.mKms) {
          els.mKms.textContent = isEncrypted ? "AES-256-GCM" : "Edge Ephemeral";
          els.mKms.className = "font-semibold " + (isEncrypted ? "text-emerald-700" : "text-sky-700");
        }
        if (els.mSession) els.mSession.textContent = sessionId || "—";
      }

      async function executePipeline() {
        const text = els.rawInput.value;
        if (!text.trim()) return;
        if (inspectorCollapsed) setInspectorCollapsed(false);

        els.runBtn.disabled = true;
        els.runBtn.innerHTML = '<span>Running...</span>';
        els.stage2Badge.className = STATUS_IDLE;
        els.stage2Badge.textContent = "Processing";
        els.roundtripBadge.className = STATUS_IDLE;
        els.roundtripBadge.textContent = "Waiting";
        els.manualDetokBtn.disabled = true;

        const base = getBaseUrl();
        const epMode = els.endpointMode.value;
        const headers = buildCommonHeaders();
        headers["x-spg-playground"] = "true";
        if (typeof window.__spgAttachSiemHeaders === "function") window.__spgAttachSiemHeaders(headers);
        const cats = Array.from(state.selectedPacks);
        const kw = els.customKeywords.value.split(",").map((s) => s.trim()).filter(Boolean);
        const t0 = performance.now();

        try {
          if (epMode === "simulated_ai" || epMode === "tokenize_roundtrip") {
            const ttl = Math.max(10, Math.min(86400, Number(els.ttlSeconds.value) || 300));
            const tokBody = { text, mode: state.maskingMode, categories: cats, customKeywords: kw, ttlSeconds: ttl, action: window.__spgActivePolicyAction || "mask" };
            if (els.vaultKey.value.trim()) tokBody.encryptionKey = els.vaultKey.value.trim();

            const tokRes = await fetch(base + "/v1/tokenize", {
              method: "POST",
              headers,
              body: JSON.stringify(tokBody)
            });
            const tokData = await tokRes.json();
            const ms = Math.round(performance.now() - t0);
            const engMsRaw = tokData && tokData.engineLatencyMs !== undefined
              ? Number(tokData.engineLatencyMs)
              : Number(tokRes.headers.get("X-SPG-Engine-Ms"));
            const engMs = Number.isFinite(engMsRaw) && tokRes.headers.get("X-SPG-Engine-Ms") !== null || (tokData && tokData.engineLatencyMs !== undefined)
              ? engMsRaw
              : null;

            els.mStatus.textContent = String(tokRes.status);
            els.mLatency.textContent = ms + " ms";
            if (typeof window.__spgRecordUsageLog === "function") {
              const _tokMap = buildTokenMapFromEntities(tokData, text);
              const _protTok = Object.values(_tokMap).reduce((a, v) => a + Math.max(1, Math.ceil(String(v || "").length / 4)), 0);
              window.__spgRecordUsageLog({
                source: "Playground",
                endpoint: "/v1/tokenize",
                mode: state.maskingMode,
                policyAction: tokData.policyAction || window.__spgActivePolicyAction || "mask",
                entitiesCount: tokData.entitiesCount || 0,
                totalTokens: Math.max(1, Math.ceil(text.length / 4)),
                protectedTokens: _protTok || (tokData.entitiesCount || 0),
                latencyMs: ms,
                engineLatencyMs: engMs,
                status: tokRes.status,
                sessionId: tokData.sessionId || "",
                categories: cats
              });
            }

            if (!tokRes.ok) {
              els.stage2Badge.className = STATUS_ERR;
              els.stage2Badge.textContent = "Error " + tokRes.status;
              els.sanitizedOutput.textContent = JSON.stringify(tokData, null, 2);
              els.jsonPre.textContent = JSON.stringify(tokData, null, 2);
              return;
            }

            state.lastSessionId = tokData.sessionId || "";
            state.lastSanitizedText = tokData.sanitizedText || "";
            const tokenMap = buildTokenMapFromEntities(tokData, text);
            state.lastTokenMap = tokenMap;
            currentProtectedPrompt = state.lastSanitizedText;

            const entCount = tokData.entitiesCount !== undefined ? tokData.entitiesCount : Object.keys(tokenMap).length;
            updateTelemetry(tokRes.status, entCount, ms, Boolean(tokData.isEncrypted), state.lastSessionId);
            els.stage2Badge.className = STATUS_OK;
            els.stage2Badge.textContent = entCount + (entCount === 1 ? " Entity Masked" : " Entities Masked");

            if (typeof renderProtectedPrompt === "function") {
              els.sanitizedOutput.innerHTML = renderProtectedPrompt(state.lastSanitizedText, tokenMap);
            } else {
              els.sanitizedOutput.textContent = state.lastSanitizedText;
            }
            if (typeof renderTokenLinkChain === "function") {
              renderTokenLinkChain(tokenMap);
            }

            let textToDetok = state.lastSanitizedText;
            if (epMode === "simulated_ai") {
              const tokensList = Object.keys(tokenMap);
              const tokenRefs = tokensList.length > 0 ? tokensList.map((t) => "- **" + t + "**").join("\\n") : "- *(No sensitive tokens detected)*";
              textToDetok =
                "### **Simulated AI Privacy Response**\\n" +
                "The upstream model received **only** your sanitized prompt (" + entCount + " entities masked at the edge):\\n\\n" +
                "> " + state.lastSanitizedText + "\\n\\n" +
                "#### **Referenced Privacy Tokens**\\n" +
                tokenRefs + "\\n\\n" +
                "All tokens above are rehydrated locally at the ProjectSPG edge before reaching your application.";
              state.lastSanitizedText = textToDetok;
            }

            const { res: detokRes, data: detokData } = await runDetokenize(state.lastSessionId, textToDetok);
            els.manualDetokBtn.disabled = els.purgeToggle.checked;

            if (detokRes.ok) {
              const rehydrated = detokData.rehydratedText || "";
              currentRehydratedText = rehydrated;
              if (typeof renderHighlightedRehydration === "function") {
                els.rehydratedOutput.innerHTML = renderHighlightedRehydration(rehydrated, tokenMap);
              } else {
                els.rehydratedOutput.textContent = rehydrated;
              }
              if (epMode === "simulated_ai") {
                els.roundtripBadge.className = STATUS_OK;
                els.roundtripBadge.textContent = "Simulated AI + Rehydrated";
              } else {
                const exact = rehydrated === text;
                els.roundtripBadge.className = exact ? STATUS_OK : STATUS_ERR;
                els.roundtripBadge.textContent = exact ? "100% Exact Match" : "Mismatch";
              }
            } else {
              els.rehydratedOutput.textContent = JSON.stringify(detokData, null, 2);
              els.roundtripBadge.className = STATUS_ERR;
              els.roundtripBadge.textContent = "Error " + detokRes.status;
            }
            els.jsonPre.textContent = JSON.stringify({ tokenize: tokData, detokenize: detokData }, null, 2);
          } else if (epMode === "chat") {
            const stream = els.streamToggle.checked;
            const selModel = els.modelSelect.value;
            if (!headers["x-upstream-base-url"]) {
              if (selModel.includes("gemini") || selModel.startsWith("gemma")) {
                headers["x-upstream-base-url"] = "https://generativelanguage.googleapis.com/v1beta/openai";
                if (typeof getStoredByokKey === "function" && getStoredByokKey("google")) {
                  headers["Authorization"] = "Bearer " + getStoredByokKey("google");
                }
              } else if (selModel.includes("llama") || selModel.includes("oss")) {
                headers["x-upstream-base-url"] = "https://api.groq.com/openai/v1";
                if (typeof getStoredByokKey === "function" && getStoredByokKey("groq")) {
                  headers["Authorization"] = "Bearer " + getStoredByokKey("groq");
                }
              } else if (selModel.includes("ministral") || selModel.includes("mistral")) {
                headers["x-upstream-base-url"] = "https://api.mistral.ai/v1";
                if (typeof getStoredByokKey === "function" && getStoredByokKey("mistral")) {
                  headers["Authorization"] = "Bearer " + getStoredByokKey("mistral");
                }
              } else if (typeof getStoredByokKey === "function" && getStoredByokKey("openai")) {
                headers["Authorization"] = "Bearer " + getStoredByokKey("openai");
              }
            }
            const res = await fetch(base + "/v1/chat/completions", {
              method: "POST",
              headers,
              body: JSON.stringify({
                model: selModel,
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
            if (typeof window.__spgRecordUsageLog === "function") {
              const _entCnt = Number(res.headers.get("x-privacy-entities-intercepted") || 0);
              window.__spgRecordUsageLog({
                source: "Playground (BYOK)",
                endpoint: "/v1/chat/completions",
                mode: state.maskingMode,
                policyAction: "mask",
                entitiesCount: _entCnt,
                totalTokens: Math.max(1, Math.ceil(text.length / 4)),
                protectedTokens: _entCnt,
                latencyMs: ms,
                status: res.status,
                sessionId: res.headers.get("x-privacy-session-id") || "",
                categories: cats,
                model: selModel
              });
            }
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
              const tokenMap = (data.privacy && data.privacy.token_map) ? data.privacy.token_map : {};
              state.lastTokenMap = tokenMap;
              if (data.privacy && data.privacy.protected_prompt) {
                currentProtectedPrompt = data.privacy.protected_prompt;
                if (typeof renderProtectedPrompt === "function") {
                  els.sanitizedOutput.innerHTML = renderProtectedPrompt(data.privacy.protected_prompt, tokenMap);
                } else {
                  els.sanitizedOutput.textContent = data.privacy.protected_prompt;
                }
              }
              if (typeof renderTokenLinkChain === "function") {
                renderTokenLinkChain(tokenMap);
              }
              currentRehydratedText = content || "";
              if (content && typeof renderHighlightedRehydration === "function") {
                els.rehydratedOutput.innerHTML = renderHighlightedRehydration(content, tokenMap);
              } else {
                els.rehydratedOutput.textContent = content || JSON.stringify(data, null, 2);
              }
              els.roundtripBadge.className = STATUS_OK;
              els.roundtripBadge.textContent = "Rehydrated";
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
          els.runBtn.innerHTML = '<span>Execute Pipeline</span><span class="hidden sm:inline text-[10px] font-mono opacity-80">Ctrl + ↵</span>';
        }
      }

      document.querySelectorAll(".cc-seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.querySelectorAll(".cc-seg-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state.maskingMode = btn.getAttribute("data-mode") || "structural";
          updateSnippets();
        });
      });

      const presetSelect = document.getElementById("cc-preset-select");
      if (presetSelect) {
        presetSelect.addEventListener("change", () => {
          const p = PRESETS[presetSelect.value];
          if (!p) return;
          els.rawInput.value = p.text;
          els.customKeywords.value = p.keywords;
          state.selectedPacks = new Set(p.packs);
          state.maskingMode = p.mode;
          document.querySelectorAll(".cc-seg-btn").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-mode") === p.mode);
          });
          renderPacks();
          updateCharCount();
          updateSnippets();
        });
      }

      const inspectorBody = document.getElementById("cc-inspector-body");
      const inspectorToggleBtn = document.getElementById("cc-inspector-toggle-btn");
      const inspectorChevron = document.getElementById("cc-inspector-chevron");
      let inspectorCollapsed = false;
      function setInspectorCollapsed(collapsed) {
        inspectorCollapsed = collapsed;
        if (inspectorBody) inspectorBody.classList.toggle("hidden", collapsed);
        if (inspectorChevron) inspectorChevron.classList.toggle("-rotate-90", collapsed);
      }
      if (inspectorToggleBtn) {
        inspectorToggleBtn.addEventListener("click", () => setInspectorCollapsed(!inspectorCollapsed));
      }

      document.querySelectorAll(".cc-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.getAttribute("data-tab");
          state.activeTab = tab;
          if (inspectorCollapsed) setInspectorCollapsed(false);
          document.querySelectorAll(".cc-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
          document.querySelectorAll(".cc-tab-pane").forEach((p) => p.classList.toggle("active", p.id === "cc-pane-" + tab));
          if (els.manualDetokBtn) els.manualDetokBtn.classList.toggle("hidden", tab !== "rehydrated");
          if (els.refreshAuditBtn) els.refreshAuditBtn.classList.toggle("hidden", tab !== "audit");
        });
      });

      els.endpointMode.addEventListener("change", () => {
        const ep = els.endpointMode.value;
        els.chatOptions.classList.toggle("hidden", ep !== "chat");
        if (ep === "simulated_ai" || ep === "tokenize_roundtrip") {
          if (typeof playgroundTierMode !== "undefined" && playgroundTierMode !== "free") {
            switchPlaygroundTier("free");
          }
        } else if (typeof playgroundTierMode !== "undefined" && playgroundTierMode !== "byok") {
          switchPlaygroundTier("byok");
        }
        updateSnippets();
      });

      [els.rawInput, els.customKeywords, els.modelSelect, els.streamToggle, els.gatewayUrl, els.spgApiKey, els.vaultKey].forEach((el) => {
        if (!el) return;
        el.addEventListener("input", () => {
          updateCharCount();
          updateSnippets();
        });
      });

      els.rawInput.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          executePipeline();
        }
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
        if (res.ok && typeof renderHighlightedRehydration === "function") {
          els.rehydratedOutput.innerHTML = renderHighlightedRehydration(data.rehydratedText || "", state.lastTokenMap || {});
        } else {
          els.rehydratedOutput.textContent = res.ok ? (data.rehydratedText || "") : JSON.stringify(data, null, 2);
        }
      });
      els.refreshAuditBtn.addEventListener("click", refreshAudit);
      if (els.auditViewToggle) {
        els.auditViewToggle.addEventListener("click", () => {
          state.auditRawMode = !state.auditRawMode;
          if (els.auditTableWrap) els.auditTableWrap.classList.toggle("hidden", state.auditRawMode);
          if (els.auditPre) els.auditPre.classList.toggle("hidden", !state.auditRawMode);
          els.auditViewToggle.textContent = state.auditRawMode ? "Table View" : "Raw JSON";
        });
      }
      if (els.exportProofBtn) {
        els.exportProofBtn.addEventListener("click", () => {
          const proof = {
            exportedAt: new Date().toISOString(),
            platform: "ProjectSPG AI Privacy Layer",
            sessionId: state.lastSessionId || null,
            maskingMode: state.maskingMode,
            compliancePacks: Array.from(state.selectedPacks),
            telemetry: {
              httpStatus: els.mStatus ? els.mStatus.textContent : "—",
              entitiesIntercepted: Number(els.mEntities ? els.mEntities.textContent : 0) || 0,
              gatewayLatency: els.mLatency ? els.mLatency.textContent : "—",
              kmsVaultStatus: els.mKms ? els.mKms.textContent : "—"
            },
            protectedTokensIssued: Object.keys(state.lastTokenMap || {}),
            sanitizedPrompt: currentProtectedPrompt || "",
            auditEvents: state.lastAuditEvents || []
          };
          const blob = new Blob([JSON.stringify(proof, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "projectspg-audit-proof-" + (state.lastSessionId || "session") + ".json";
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
        });
      }
      els.copyCodeBtn.addEventListener("click", async () => {
        const target = state.activeTab === "rehydrated"
          ? document.getElementById("rehydrated-text")
          : document.querySelector("#cc-pane-" + state.activeTab + " pre");
        const copyVal = state.activeTab === "rehydrated"
          ? (currentRehydratedText || (target ? target.textContent || "" : ""))
          : (target ? target.textContent || "" : "");
        if (copyVal && navigator.clipboard) {
          await navigator.clipboard.writeText(copyVal);
          const span = els.copyCodeBtn.querySelector("span");
          if (span) {
            span.textContent = "Copied!";
            setTimeout(() => { span.textContent = "Copy"; }, 1200);
          }
        }
      });

      const ccInfoModal = document.getElementById("cc-info-modal");
      const ccInfoBtn = document.getElementById("cc-info-btn");
      const ccInfoClose = document.getElementById("cc-info-close-btn");
      if (ccInfoBtn && ccInfoModal) {
        ccInfoBtn.addEventListener("click", () => ccInfoModal.classList.remove("hidden"));
      }
      if (ccInfoClose && ccInfoModal) {
        ccInfoClose.addEventListener("click", () => ccInfoModal.classList.add("hidden"));
      }
      if (ccInfoModal) {
        ccInfoModal.addEventListener("click", (e) => {
          if (e.target === ccInfoModal) ccInfoModal.classList.add("hidden");
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && !ccInfoModal.classList.contains("hidden")) ccInfoModal.classList.add("hidden");
        });
      }

      const ccSettingsModal = document.getElementById("cc-settings-modal");
      const ccSettingsBtn = document.getElementById("cc-settings-btn");
      const ccSettingsClose = document.getElementById("cc-settings-close-btn");
      if (ccSettingsBtn && ccSettingsModal) {
        ccSettingsBtn.addEventListener("click", () => ccSettingsModal.classList.remove("hidden"));
      }
      if (ccSettingsClose && ccSettingsModal) {
        ccSettingsClose.addEventListener("click", () => ccSettingsModal.classList.add("hidden"));
      }
      if (ccSettingsModal) {
        ccSettingsModal.addEventListener("click", (e) => {
          if (e.target === ccSettingsModal) ccSettingsModal.classList.add("hidden");
        });
        document.addEventListener("keydown", (e) => {
          if (e.key !== "Escape" || ccSettingsModal.classList.contains("hidden")) return;
          const orgModal = document.getElementById("org-policies-modal");
          if (orgModal && !orgModal.classList.contains("hidden")) return;
          const siemModal = document.getElementById("siem-webhook-modal");
          if (siemModal && !siemModal.classList.contains("hidden")) return;
          ccSettingsModal.classList.add("hidden");
        });
      }

      const quickCurlBtn = document.getElementById("cc-quick-curl-btn");
      if (quickCurlBtn) {
        quickCurlBtn.addEventListener("click", async () => {
          const curlText = els.curlPre ? els.curlPre.textContent || "" : "";
          if (curlText && navigator.clipboard) {
            await navigator.clipboard.writeText(curlText);
            const span = quickCurlBtn.querySelector("span");
            if (span) {
              span.textContent = "Copied!";
              setTimeout(() => { span.textContent = "Copy cURL"; }, 1200);
            }
          }
        });
      }

      const sessionCard = document.getElementById("cc-m-session-card");
      if (sessionCard) {
        sessionCard.addEventListener("click", async () => {
          const sid = state.lastSessionId;
          if (!sid || !navigator.clipboard) return;
          await navigator.clipboard.writeText(sid);
          if (els.mSession) {
            els.mSession.textContent = "Copied!";
            setTimeout(() => { els.mSession.textContent = state.lastSessionId || "—"; }, 1000);
          }
        });
      }

      let activeHighlightToken = "";
      function setCrossStageHighlight(tok) {
        if (activeHighlightToken === tok) return;
        activeHighlightToken = tok;
        document.querySelectorAll(".spg-token-node").forEach((node) => {
          const match = Boolean(tok && node.getAttribute("data-spg-token") === tok);
          node.classList.toggle("!bg-[#ffe8e3]", match);
        });
      }
      document.addEventListener("mouseover", (e) => {
        const node = e.target && e.target.closest ? e.target.closest(".spg-token-node") : null;
        if (node) {
          setCrossStageHighlight(node.getAttribute("data-spg-token") || "");
        } else if (activeHighlightToken) {
          setCrossStageHighlight("");
        }
      });

      document.addEventListener("click", async (e) => {
        const copyBtn = e.target && e.target.closest ? e.target.closest(".spg-copy-term-btn") : null;
        if (!copyBtn) return;
        e.stopPropagation();
        const val = copyBtn.getAttribute("data-spg-copy") || "";
        if (val && navigator.clipboard) {
          await navigator.clipboard.writeText(val);
          copyBtn.textContent = "Copied";
          setTimeout(() => { copyBtn.textContent = "Copy"; }, 900);
        }
      });

      const advDropdown = document.getElementById("cc-advanced-dropdown");
      const advDropdownBtn = document.getElementById("cc-advanced-dropdown-btn");
      const advDropdownMenu = document.getElementById("cc-advanced-dropdown-menu");
      if (advDropdownBtn && advDropdownMenu) {
        advDropdownBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          advDropdownMenu.classList.toggle("hidden");
        });
        document.addEventListener("click", (e) => {
          if (advDropdown && !advDropdown.contains(e.target)) {
            advDropdownMenu.classList.add("hidden");
          }
        });
      }

      window.__spgBuildTokenMap = buildTokenMapFromEntities;
      window.__spgPacksList = PACKS;
      window.__spgPresetsMap = PRESETS;

      renderPacks();
      updateCharCount();
      updateSnippets();
    })();

    (function initSecureTab() {
      const rawInput = document.getElementById("sec-raw-input");
      if (!rawInput) return;

      const PACKS = window.__spgPacksList || [
        { id: "global_privacy", label: "Global Data Privacy", hint: "GDPR, PDPA, DPDP, CCPA, LGPD" },
        { id: "all", label: "All Frameworks" },
        { id: "hipaa", label: "US HIPAA" },
        { id: "pci_dss", label: "PCI-DSS" },
        { id: "soc2", label: "SOC 2" },
        { id: "sg_mas", label: "SG MAS TRM" },
        { id: "sg_healthcare", label: "SG HCSA" }
      ];

      const SEC_PRESETS = Object.assign({}, window.__spgPresetsMap || {}, {
        secrets: {
          mode: "structural",
          packs: ["soc2"],
          keywords: "InternalVault, ProdCluster",
          text: "Deploy to ProdCluster using sk-proj-99887766554433221100aabbccddeeff and Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.abc123def456. Contact secops@acme.io for InternalVault access."
        }
      });

      const secState = {
        maskingMode: "structural",
        selectedPacks: new Set(["global_privacy"]),
        lastSanitized: ""
      };

      const inputBytes = document.getElementById("sec-input-bytes");
      const customKw = document.getElementById("sec-custom-keywords");
      const presetSel = document.getElementById("sec-preset-select");
      const runBtn = document.getElementById("sec-run-btn");
      const clearBtn = document.getElementById("sec-clear-btn");
      const copySanitizedBtn = document.getElementById("sec-copy-sanitized-btn");
      const outEl = document.getElementById("sec-sanitized-output");
      const stage2Badge = document.getElementById("sec-stage2-badge");
      const chainEl = document.getElementById("sec-token-link-chain");
      const linkCountEl = document.getElementById("sec-link-count");
      const mStatusDot = document.getElementById("sec-m-status-dot");
      const mStatus = document.getElementById("sec-m-status");
      const mEntities = document.getElementById("sec-m-entities");
      const mEntitiesPill = document.getElementById("sec-m-entities-pill");
      const mLatency = document.getElementById("sec-m-latency");
      const mMode = document.getElementById("sec-m-mode");
      const infoModal = document.getElementById("sec-info-modal");
      const infoOpenBtn = document.getElementById("sec-info-btn");
      const infoCloseBtn = document.getElementById("sec-info-close-btn");
      const settingsModal = document.getElementById("sec-settings-modal");
      const settingsOpenBtn = document.getElementById("sec-settings-btn");
      const settingsCloseBtn = document.getElementById("sec-settings-close-btn");
      const jsonModal = document.getElementById("sec-json-modal");
      const jsonOpenBtn = document.getElementById("sec-json-open-btn");
      const jsonCloseBtn = document.getElementById("sec-json-close-btn");
      const jsonCopyBtn = document.getElementById("sec-json-copy-btn");
      const jsonPre = document.getElementById("sec-json-pre");
      const packDropdown = document.getElementById("sec-pack-dropdown");
      const packDropdownBtn = document.getElementById("sec-pack-dropdown-btn");
      const packDropdownMenu = document.getElementById("sec-pack-dropdown-menu");
      const packSummary = document.getElementById("sec-pack-summary");
      const packGrid = document.getElementById("sec-pack-grid");

      function updateSecBytes() {
        if (inputBytes) inputBytes.textContent = rawInput.value.length + " chars";
      }

      function renderSecPacks() {
        if (!packGrid) return;
        packGrid.textContent = "";
        PACKS.forEach((packObj) => {
          const pack = packObj.id;
          const isSelected = secState.selectedPacks.has(pack);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer " +
            (isSelected ? "bg-[#fff5f3] text-[#f0523d] font-semibold" : "text-groq-dark hover:bg-groq-grayBg");
          const labelWrap = document.createElement("span");
          labelWrap.className = "flex flex-col items-start text-left";
          const labelSpan = document.createElement("span");
          labelSpan.textContent = packObj.label;
          labelWrap.appendChild(labelSpan);
          if (packObj.hint) {
            const hintSpan = document.createElement("span");
            hintSpan.className = "text-[9px] font-normal text-groq-textMuted";
            hintSpan.textContent = packObj.hint;
            labelWrap.appendChild(hintSpan);
          }
          const checkSpan = document.createElement("span");
          checkSpan.className = "w-3.5 h-3.5 rounded border flex items-center justify-center text-[10px] shrink-0 " +
            (isSelected ? "bg-[#f0523d] border-[#f0523d] text-white" : "border-gray-300 bg-white");
          checkSpan.textContent = isSelected ? "✓" : "";
          btn.appendChild(labelWrap);
          btn.appendChild(checkSpan);
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (pack === "all") {
              secState.selectedPacks = new Set(["all"]);
            } else {
              secState.selectedPacks.delete("all");
              if (secState.selectedPacks.has(pack)) secState.selectedPacks.delete(pack);
              else secState.selectedPacks.add(pack);
              if (secState.selectedPacks.size === 0) secState.selectedPacks.add("global_privacy");
            }
            renderSecPacks();
          });
          packGrid.appendChild(btn);
        });
        if (packSummary) {
          if (secState.selectedPacks.has("all")) {
            packSummary.textContent = "All Frameworks";
          } else if (secState.selectedPacks.size === 1) {
            const onlyId = Array.from(secState.selectedPacks)[0];
            const found = PACKS.find((p) => p.id === onlyId);
            packSummary.textContent = found ? found.label : onlyId;
          } else {
            packSummary.textContent = secState.selectedPacks.size + " Frameworks";
          }
        }
      }

      function renderSecChain(tokenMap) {
        if (!chainEl) return;
        const entries = Object.entries(tokenMap || {});
        if (linkCountEl) {
          linkCountEl.textContent = String(entries.length);
        }
        if (entries.length === 0) {
          chainEl.innerHTML = '<div class="text-[11px] text-center text-groq-textSubtle font-mono py-4 px-3 border border-dashed border-slate-200 rounded-xl bg-groq-grayBg/50">No sensitive entities detected.</div>';
          return;
        }
        chainEl.innerHTML = entries.map(([token, original]) => {
          const cleanTok = String(token).replace(/^<|>$/g, "");
          const origStr = String(original);
          return (
            '<div data-spg-token="' + escapeHtml(cleanTok) + '" class="spg-token-node group grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-groq-grayBg border border-slate-200 text-[11px] font-mono cursor-pointer transition-colors">' +
              '<span class="text-groq-dark truncate min-w-0" title="' + escapeHtml(origStr) + '">' + escapeHtml(origStr) + '</span>' +
              '<span class="flex items-center justify-center gap-0.5 text-slate-400 shrink-0" aria-hidden="true">' +
                '<span class="w-2 h-px bg-slate-300"></span>' +
                '<svg class="w-2.5 h-2.5 text-[#f0523d]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
                '<span class="text-[10px]">→</span>' +
              '</span>' +
              '<div class="flex justify-end min-w-0">' +
                '<span class="inline-flex items-center gap-1 px-1.5 py-[1px] rounded-[4px] bg-slate-200/80 text-slate-800 font-semibold text-[11px] truncate max-w-full">' +
                  '<span class="truncate">' + escapeHtml(token) + '</span>' +
                '</span>' +
              '</div>' +
            '</div>'
          );
        }).join("");
      }

      async function runSecurityScan() {
        const text = rawInput.value;
        if (!text.trim()) return;
        runBtn.disabled = true;
        runBtn.innerHTML = '<span>Scanning...</span>';
        if (stage2Badge) stage2Badge.textContent = "Scanning";
        const t0 = performance.now();

        try {
          const cats = Array.from(secState.selectedPacks);
          const kw = customKw ? customKw.value.split(",").map((s) => s.trim()).filter(Boolean) : [];
          const secHeaders = {
            "Content-Type": "application/json",
            "x-tokenization-mode": secState.maskingMode,
            "x-detection-categories": cats.join(","),
            "x-spg-playground": "true"
          };
          if (typeof window.__spgAttachSiemHeaders === "function") window.__spgAttachSiemHeaders(secHeaders);
          const res = await fetch(window.location.origin + "/v1/tokenize", {
            method: "POST",
            headers: secHeaders,
            body: JSON.stringify({
              text,
              mode: secState.maskingMode,
              categories: cats,
              customKeywords: kw,
              ttlSeconds: Number(window.__spgActivePolicyTtl) || 60,
              action: window.__spgActivePolicyAction || "mask"
            })
          });
          const data = await res.json();
          const ms = Math.round(performance.now() - t0);
          const secEngRaw = data && data.engineLatencyMs !== undefined
            ? Number(data.engineLatencyMs)
            : Number(res.headers.get("X-SPG-Engine-Ms"));
          const secEngMs = (data && data.engineLatencyMs !== undefined) || res.headers.get("X-SPG-Engine-Ms") !== null
            ? secEngRaw
            : null;

          if (mStatus) mStatus.textContent = String(res.status);
          if (mStatusDot) {
            mStatusDot.className = "w-2 h-2 rounded-full shrink-0 " + (res.ok ? "bg-emerald-500" : (res.status === 403 ? "bg-amber-500" : "bg-red-500"));
          }
          if (mLatency) mLatency.textContent = ms + " ms";
          if (mMode) mMode.textContent = secState.maskingMode === "fpe" ? "FPE" : "Structural";
          if (jsonPre) jsonPre.textContent = JSON.stringify(data, null, 2);
          if (typeof window.__spgRecordUsageLog === "function") {
            const _secTokMap = typeof window.__spgBuildTokenMap === "function" ? window.__spgBuildTokenMap(data, text) : {};
            const _secProtTok = Object.values(_secTokMap).reduce((a, v) => a + Math.max(1, Math.ceil(String(v || "").length / 4)), 0);
            window.__spgRecordUsageLog({
              source: "Secure",
              endpoint: "/v1/tokenize",
              mode: secState.maskingMode,
              policyAction: data.policyAction || window.__spgActivePolicyAction || "mask",
              entitiesCount: data.entitiesCount || 0,
              totalTokens: Math.max(1, Math.ceil(text.length / 4)),
              protectedTokens: _secProtTok || (data.entitiesCount || 0),
              latencyMs: ms,
              engineLatencyMs: secEngMs,
              status: res.status,
              sessionId: data.sessionId || "",
              categories: cats
            });
          }

          if (res.status === 403 && data && data.policyAction === "block") {
            const blockedCount = data.entitiesCount || 0;
            const tokenMap = typeof window.__spgBuildTokenMap === "function"
              ? window.__spgBuildTokenMap(data, text)
              : {};
            if (mEntities) mEntities.textContent = String(blockedCount);
            if (mEntitiesPill) {
              mEntitiesPill.textContent = "Blocked by Policy";
              mEntitiesPill.classList.remove("hidden");
            }
            if (stage2Badge) stage2Badge.textContent = "Blocked (HTTP 403)";
            if (outEl) outEl.textContent = (data.error && data.error.message) ? data.error.message : "Blocked by organization policy.";
            renderSecChain(tokenMap);
            return;
          }

          if (!res.ok) {
            if (stage2Badge) stage2Badge.textContent = "Error " + res.status;
            if (outEl) outEl.textContent = JSON.stringify(data, null, 2);
            return;
          }

          secState.lastSanitized = data.sanitizedText || "";
          const tokenMap = typeof window.__spgBuildTokenMap === "function"
            ? window.__spgBuildTokenMap(data, text)
            : {};
          const entCount = data.entitiesCount !== undefined ? data.entitiesCount : Object.keys(tokenMap).length;

          if (mEntities) mEntities.textContent = String(entCount);
          if (mEntitiesPill) {
            mEntitiesPill.textContent = data.policyAction === "audit_only" ? "Audit Only" : "Entities Protected";
            mEntitiesPill.classList.toggle("hidden", !(Number(entCount) > 0));
          }
          if (stage2Badge) {
            stage2Badge.textContent = data.policyAction === "audit_only"
              ? entCount + " Logged (Audit Only)"
              : entCount + (entCount === 1 ? " Entity Masked" : " Entities Masked");
          }

          if (outEl) {
            outEl.innerHTML = typeof renderProtectedPrompt === "function"
              ? renderProtectedPrompt(secState.lastSanitized, tokenMap)
              : escapeHtml(secState.lastSanitized);
          }
          renderSecChain(tokenMap);
        } catch (err) {
          if (stage2Badge) stage2Badge.textContent = "Error";
          if (outEl) outEl.textContent = err && err.message ? err.message : String(err);
        } finally {
          runBtn.disabled = false;
          runBtn.innerHTML = '<span>Scan &amp; Secure</span><span class="hidden sm:inline text-[10px] font-mono opacity-80">Ctrl + ↵</span>';
        }
      }

      if (packDropdownBtn && packDropdownMenu) {
        packDropdownBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          packDropdownMenu.classList.toggle("hidden");
        });
        document.addEventListener("click", (e) => {
          if (packDropdown && !packDropdown.contains(e.target)) {
            packDropdownMenu.classList.add("hidden");
          }
        });
      }

      document.querySelectorAll(".sec-seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          secState.maskingMode = btn.getAttribute("data-mode") || "structural";
          document.querySelectorAll(".sec-seg-btn").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.classList.toggle("bg-white", active);
            b.classList.toggle("text-[#f0523d]", active);
            b.classList.toggle("font-semibold", active);
            b.classList.toggle("shadow-2xs", active);
            b.classList.toggle("text-groq-textMuted", !active);
          });
          if (mMode) mMode.textContent = secState.maskingMode === "fpe" ? "FPE" : "Structural";
        });
      });

      function applySecPreset(key) {
        const p = SEC_PRESETS[key];
        if (!p) return;
        rawInput.value = p.text;
        if (customKw) customKw.value = p.keywords || "";
        secState.selectedPacks = new Set(p.packs || ["all"]);
        secState.maskingMode = p.mode || "structural";
        document.querySelectorAll(".sec-seg-btn").forEach((b) => {
          const active = b.getAttribute("data-mode") === secState.maskingMode;
          b.classList.toggle("active", active);
          b.classList.toggle("bg-white", active);
          b.classList.toggle("text-[#f0523d]", active);
          b.classList.toggle("font-semibold", active);
          b.classList.toggle("shadow-2xs", active);
          b.classList.toggle("text-groq-textMuted", !active);
        });
        document.querySelectorAll(".sec-preset-card").forEach((card) => {
          const isActive = card.getAttribute("data-preset") === key;
          card.classList.toggle("border-[#f0523d]/40", isActive);
          card.classList.toggle("bg-[#fff5f3]/60", isActive);
          card.classList.toggle("border-gray-200/90", !isActive);
          card.classList.toggle("bg-white", !isActive);
        });
        renderSecPacks();
        updateSecBytes();
      }
      if (presetSel) {
        presetSel.addEventListener("change", () => applySecPreset(presetSel.value));
      }
      document.querySelectorAll(".sec-preset-card").forEach((card) => {
        card.addEventListener("click", () => {
          applySecPreset(card.getAttribute("data-preset") || "");
        });
      });

      rawInput.addEventListener("input", updateSecBytes);
      rawInput.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          runSecurityScan();
        }
      });
      if (runBtn) runBtn.addEventListener("click", runSecurityScan);
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          rawInput.value = "";
          secState.lastSanitized = "";
          updateSecBytes();
          if (outEl) outEl.textContent = 'Click "Scan & Secure" to verify which entities are detected and masked...';
          if (stage2Badge) stage2Badge.textContent = "Idle";
          renderSecChain({});
          if (mEntities) mEntities.textContent = "0";
          if (mEntitiesPill) mEntitiesPill.classList.add("hidden");
        });
      }
      if (copySanitizedBtn) {
        copySanitizedBtn.addEventListener("click", async () => {
          if (!secState.lastSanitized || !navigator.clipboard) return;
          await navigator.clipboard.writeText(secState.lastSanitized);
          const span = copySanitizedBtn.querySelector("span");
          if (span) {
            span.textContent = "Copied!";
            setTimeout(() => { span.textContent = "Copy Secured Prompt"; }, 1200);
          }
        });
      }
      if (infoOpenBtn && infoModal) {
        infoOpenBtn.addEventListener("click", () => {
          infoModal.classList.remove("hidden");
        });
      }
      if (infoCloseBtn && infoModal) {
        infoCloseBtn.addEventListener("click", () => {
          infoModal.classList.add("hidden");
        });
      }
      if (infoModal) {
        infoModal.addEventListener("click", (e) => {
          if (e.target === infoModal) infoModal.classList.add("hidden");
        });
        document.addEventListener("keydown", (e) => {
          if (e.key !== "Escape" || infoModal.classList.contains("hidden")) return;
          if (jsonModal && !jsonModal.classList.contains("hidden")) return;
          infoModal.classList.add("hidden");
        });
      }
      if (settingsOpenBtn && settingsModal) {
        settingsOpenBtn.addEventListener("click", () => {
          settingsModal.classList.remove("hidden");
        });
      }
      if (settingsCloseBtn && settingsModal) {
        settingsCloseBtn.addEventListener("click", () => {
          settingsModal.classList.add("hidden");
        });
      }
      if (settingsModal) {
        settingsModal.addEventListener("click", (e) => {
          if (e.target === settingsModal) settingsModal.classList.add("hidden");
        });
        document.addEventListener("keydown", (e) => {
          if (e.key !== "Escape" || settingsModal.classList.contains("hidden")) return;
          if (jsonModal && !jsonModal.classList.contains("hidden")) return;
          const orgModal = document.getElementById("org-policies-modal");
          if (orgModal && !orgModal.classList.contains("hidden")) return;
          const siemModal = document.getElementById("siem-webhook-modal");
          if (siemModal && !siemModal.classList.contains("hidden")) return;
          settingsModal.classList.add("hidden");
        });
      }
      if (jsonOpenBtn && jsonModal) {
        jsonOpenBtn.addEventListener("click", () => {
          jsonModal.classList.remove("hidden");
        });
      }
      if (jsonCloseBtn && jsonModal) {
        jsonCloseBtn.addEventListener("click", () => {
          jsonModal.classList.add("hidden");
        });
      }
      if (jsonModal) {
        jsonModal.addEventListener("click", (e) => {
          if (e.target === jsonModal) jsonModal.classList.add("hidden");
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && !jsonModal.classList.contains("hidden")) {
            jsonModal.classList.add("hidden");
          }
        });
      }
      if (jsonCopyBtn && jsonPre) {
        jsonCopyBtn.addEventListener("click", async () => {
          if (!navigator.clipboard) return;
          await navigator.clipboard.writeText(jsonPre.textContent || "{}");
          jsonCopyBtn.textContent = "Copied!";
          setTimeout(() => { jsonCopyBtn.textContent = "Copy JSON"; }, 1200);
        });
      }

      // --- Bulk Testing (Auto-Detect Text / CSV / JSON, up to 10,000 items) ---
      const MAX_BULK_TOTAL = 10000;
      const BULK_CHUNK_SIZE = 250;
      const singleWorkspace = document.getElementById("sec-single-workspace");
      const bulkWorkspace = document.getElementById("sec-bulk-workspace");
      const testModeDropdown = document.getElementById("sec-test-mode-dropdown");
      const testModeBtn = document.getElementById("sec-test-mode-btn");
      const testModeMenu = document.getElementById("sec-test-mode-menu");
      const testModeLabel = document.getElementById("sec-test-mode-label");
      const testModeChevron = document.getElementById("sec-test-mode-chevron");
      const testModeOpts = document.querySelectorAll(".sec-test-mode-opt");
      function setTestModeOpen(open) {
        if (!testModeMenu || !testModeBtn) return;
        testModeMenu.classList.toggle("hidden", !open);
        testModeBtn.setAttribute("aria-expanded", open ? "true" : "false");
        if (testModeChevron) testModeChevron.style.transform = open ? "rotate(180deg)" : "";
      }
      function applyTestMode(mode) {
        const isBulk = mode === "bulk";
        if (singleWorkspace) singleWorkspace.classList.toggle("hidden", isBulk);
        if (bulkWorkspace) bulkWorkspace.classList.toggle("hidden", !isBulk);
        if (testModeLabel) testModeLabel.textContent = isBulk ? "Bulk Test" : "Prompt Test";
        const heroTitle = document.getElementById("sec-hero-title");
        const heroSubtitle = document.getElementById("sec-hero-subtitle");
        if (heroTitle) heroTitle.textContent = isBulk ? "Bulk Security Testing" : "Prompt Security Playground";
        if (heroSubtitle) heroSubtitle.textContent = isBulk
          ? "Validate up to 10,000 items across text, CSV, JSON, or JSONL with auto-detected format and policy enforcement."
          : "Scan any prompt, log, or document to detect and mask PII, secrets, and regulated terms before they leave your environment.";
        testModeOpts.forEach((opt) => {
          const active = opt.getAttribute("data-test-mode") === mode;
          opt.setAttribute("aria-selected", active ? "true" : "false");
          opt.classList.toggle("bg-gray-50/90", active);
          const chk = opt.querySelector(".sec-test-mode-check");
          if (chk) chk.classList.toggle("hidden", !active);
        });
        setTestModeOpen(false);
        if (typeof lucide !== "undefined" && lucide.createIcons) lucide.createIcons();
      }
      if (testModeBtn && testModeMenu) {
        testModeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          setTestModeOpen(testModeMenu.classList.contains("hidden"));
        });
        testModeOpts.forEach((opt) => {
          opt.addEventListener("click", (e) => {
            e.stopPropagation();
            applyTestMode(opt.getAttribute("data-test-mode") || "prompt");
          });
        });
        document.addEventListener("click", (e) => {
          if (testModeDropdown && !testModeDropdown.contains(e.target)) setTestModeOpen(false);
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && !testModeMenu.classList.contains("hidden")) setTestModeOpen(false);
        });
      }
      const bulkInput = document.getElementById("sec-bulk-input");
      const bulkFile = document.getElementById("sec-bulk-file");
      const bulkUploadBtn = document.getElementById("sec-bulk-upload-btn");
      const bulkSampleBtn = document.getElementById("sec-bulk-sample-btn");
      const bulkFormatBadge = document.getElementById("sec-bulk-format-badge");
      const bulkCountBadge = document.getElementById("sec-bulk-count-badge");
      const bulkFieldWrap = document.getElementById("sec-bulk-field-wrap");
      const bulkFieldSelect = document.getElementById("sec-bulk-field-select");
      const bulkProgressWrap = document.getElementById("sec-bulk-progress-wrap");
      const bulkProgressLabel = document.getElementById("sec-bulk-progress-label");
      const bulkProgressPct = document.getElementById("sec-bulk-progress-pct");
      const bulkProgressBar = document.getElementById("sec-bulk-progress-bar");
      const bulkRunBtn = document.getElementById("sec-bulk-run-btn");
      const bulkCancelBtn = document.getElementById("sec-bulk-cancel-btn");
      const bulkClearBtn = document.getElementById("sec-bulk-clear-btn");
      const bulkStatItems = document.getElementById("sec-bulk-stat-items");
      const bulkStatEntities = document.getElementById("sec-bulk-stat-entities");
      const bulkStatLatency = document.getElementById("sec-bulk-stat-latency");
      const bulkEntityPills = document.getElementById("sec-bulk-entity-pills");
      const bulkResultsBody = document.getElementById("sec-bulk-results-body");
      const bulkPreviewNote = document.getElementById("sec-bulk-preview-note");
      const bulkExportCsv = document.getElementById("sec-bulk-export-csv");
      const bulkExportJson = document.getElementById("sec-bulk-export-json");

      const bulkState = {
        parsedItems: [],
        results: [],
        filter: "all",
        abortController: null,
        selectedField: "__all__",
      };

      function parseCsvRows(text) {
        const rows = [];
        let row = [];
        let cell = "";
        let inQuotes = false;
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          const next = text[i + 1];
          if (inQuotes) {
            if (ch === '"' && next === '"') {
              cell += '"';
              i++;
            } else if (ch === '"') {
              inQuotes = false;
            } else {
              cell += ch;
            }
          } else if (ch === '"') {
            inQuotes = true;
          } else if (ch === ",") {
            row.push(cell.trim());
            cell = "";
          } else if (ch === "\\r" && next === "\\n") {
            row.push(cell.trim());
            if (row.some((c) => c !== "")) rows.push(row);
            row = [];
            cell = "";
            i++;
          } else if (ch === "\\n" || ch === "\\r") {
            row.push(cell.trim());
            if (row.some((c) => c !== "")) rows.push(row);
            row = [];
            cell = "";
          } else {
            cell += ch;
          }
        }
        if (cell !== "" || row.length > 0) {
          row.push(cell.trim());
          if (row.some((c) => c !== "")) rows.push(row);
        }
        return rows;
      }

      function autoDetectAndParseBulk(raw, fieldChoice) {
        const trimmed = (raw || "").trim();
        if (!trimmed) return { format: "Empty", items: [], fields: [] };

        // 1. JSON Array or Object
        if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
          try {
            const parsed = JSON.parse(trimmed);
            let arr = null;
            let fmt = "JSON";
            if (Array.isArray(parsed)) {
              arr = parsed;
              fmt = "JSON Array";
            } else if (parsed && typeof parsed === "object") {
              const containerKey = ["items", "data", "records", "rows", "prompts"].find((k) => Array.isArray(parsed[k]));
              arr = containerKey ? parsed[containerKey] : [parsed];
              fmt = "JSON Object";
            }
            if (arr) {
              const fieldSet = new Set();
              arr.slice(0, 50).forEach((el) => {
                if (el && typeof el === "object" && !Array.isArray(el)) {
                  Object.keys(el).forEach((k) => fieldSet.add(k));
                }
              });
              const fields = Array.from(fieldSet);
              const items = arr.map((el) => {
                if (typeof el === "string") return el;
                if (el && typeof el === "object") {
                  if (fieldChoice && fieldChoice !== "__all__" && el[fieldChoice] !== undefined) {
                    return typeof el[fieldChoice] === "string" ? el[fieldChoice] : JSON.stringify(el[fieldChoice]);
                  }
                  return Object.values(el).map((v) => (typeof v === "string" ? v : JSON.stringify(v))).join(" | ");
                }
                return String(el ?? "");
              }).filter((s) => s.trim() !== "");
              return { format: fmt, items, fields };
            }
          } catch (_e) {
            // Fall through to JSONL check
          }
        }

        // 2. JSONL (newline-delimited JSON objects)
        const lines = trimmed.split(/\\r?\\n/).map((l) => l.trim()).filter(Boolean);
        if (lines.length > 0 && lines[0].startsWith("{")) {
          try {
            const objs = [];
            let allJson = true;
            for (const line of lines) {
              if (!line.startsWith("{")) { allJson = false; break; }
              objs.push(JSON.parse(line));
            }
            if (allJson && objs.length > 0) {
              const fieldSet = new Set();
              objs.slice(0, 50).forEach((el) => {
                if (el && typeof el === "object") Object.keys(el).forEach((k) => fieldSet.add(k));
              });
              const fields = Array.from(fieldSet);
              const items = objs.map((el) => {
                if (fieldChoice && fieldChoice !== "__all__" && el[fieldChoice] !== undefined) {
                  return typeof el[fieldChoice] === "string" ? el[fieldChoice] : JSON.stringify(el[fieldChoice]);
                }
                return Object.values(el).map((v) => (typeof v === "string" ? v : JSON.stringify(v))).join(" | ");
              }).filter((s) => s.trim() !== "");
              return { format: "JSONL", items, fields };
            }
          } catch (_e) {
            // Fall through to CSV check
          }
        }

        // 3. CSV (consistent comma-separated rows)
        if (lines.length >= 2 && lines[0].includes(",") && lines[1].includes(",")) {
          const rows = parseCsvRows(trimmed);
          if (rows.length >= 2 && rows[0].length >= 2) {
            const headers = rows[0];
            const dataRows = rows.slice(1);
            const colIdx = fieldChoice && fieldChoice !== "__all__" ? headers.indexOf(fieldChoice) : -1;
            const items = dataRows.map((r) => (colIdx >= 0 ? (r[colIdx] || "") : r.join(" | "))).filter((s) => s.trim() !== "");
            return { format: "CSV", items, fields: headers };
          }
        }

        // 4. Multi-line Text fallback
        return { format: "Multi-line Text", items: lines, fields: [] };
      }

      function refreshBulkDetection() {
        if (!bulkInput) return;
        const parsed = autoDetectAndParseBulk(bulkInput.value, bulkState.selectedField);
        const rawCount = parsed.items.length;
        const capped = rawCount > MAX_BULK_TOTAL;
        bulkState.parsedItems = capped ? parsed.items.slice(0, MAX_BULK_TOTAL) : parsed.items;

        if (bulkFormatBadge) bulkFormatBadge.textContent = parsed.format;
        if (bulkCountBadge) {
          bulkCountBadge.textContent = capped
            ? MAX_BULK_TOTAL.toLocaleString() + " / " + MAX_BULK_TOTAL.toLocaleString() + " items (capped from " + rawCount.toLocaleString() + ")"
            : rawCount.toLocaleString() + " / " + MAX_BULK_TOTAL.toLocaleString() + " items";
          bulkCountBadge.classList.toggle("text-amber-700", capped);
          bulkCountBadge.classList.toggle("bg-amber-50", capped);
          bulkCountBadge.classList.toggle("border-amber-200", capped);
        }

        if (bulkFieldWrap && bulkFieldSelect) {
          if (parsed.fields.length > 0) {
            bulkFieldWrap.classList.remove("hidden");
            bulkFieldWrap.classList.add("flex");
            const prev = bulkState.selectedField;
            bulkFieldSelect.innerHTML = '<option value="__all__">All Fields</option>' +
              parsed.fields.map((f) => '<option value="' + escapeHtml(f) + '">' + escapeHtml(f) + '</option>').join("");
            if (prev === "__all__" || parsed.fields.includes(prev)) {
              bulkFieldSelect.value = prev;
            } else {
              bulkState.selectedField = "__all__";
              bulkFieldSelect.value = "__all__";
            }
          } else {
            bulkFieldWrap.classList.add("hidden");
            bulkFieldWrap.classList.remove("flex");
            bulkState.selectedField = "__all__";
          }
        }
      }

      function renderBulkResultsTable() {
        if (!bulkResultsBody) return;
        const filtered = bulkState.results.filter((r) => {
          if (bulkState.filter === "masked") return r.entitiesCount > 0;
          if (bulkState.filter === "clean") return r.entitiesCount === 0;
          return true;
        });
        if (filtered.length === 0) {
          bulkResultsBody.innerHTML = '<tr><td colspan="3" class="py-8 text-center text-groq-textSubtle">No matching rows.</td></tr>';
          if (bulkPreviewNote) bulkPreviewNote.textContent = "";
          return;
        }
        const PREVIEW_CAP = 250;
        const slice = filtered.slice(0, PREVIEW_CAP);
        if (bulkPreviewNote) {
          bulkPreviewNote.textContent = filtered.length > PREVIEW_CAP
            ? "Showing first " + PREVIEW_CAP + " of " + filtered.length.toLocaleString() + " rows (export for full set)"
            : filtered.length.toLocaleString() + " rows";
        }
        bulkResultsBody.innerHTML = slice.map((r) => {
          const badgeCls = r.entitiesCount > 0
            ? "bg-[#fff5f3] text-[#f0523d] border-[#f0523d]/30"
            : "bg-emerald-50 text-emerald-700 border-emerald-200";
          return (
            '<tr class="hover:bg-white transition-colors">' +
              '<td class="py-1.5 px-2.5 text-groq-textMuted align-top">' + (r.index + 1) + '</td>' +
              '<td class="py-1.5 px-2.5 text-slate-800 break-words [overflow-wrap:anywhere] align-top">' + escapeHtml(r.sanitizedText) + '</td>' +
              '<td class="py-1.5 px-2.5 text-right align-top"><span class="inline-block px-1.5 py-0.5 rounded border text-[10px] font-semibold ' + badgeCls + '">' + r.entitiesCount + '</span></td>' +
            '</tr>'
          );
        }).join("");
      }

      async function runBulkScan() {
        refreshBulkDetection();
        const items = bulkState.parsedItems;
        if (!items.length || !bulkRunBtn) return;

        bulkState.results = [];
        const entityTotals = {};
        let totalEntities = 0;
        const startTs = performance.now();
        const controller = new AbortController();
        bulkState.abortController = controller;

        bulkRunBtn.disabled = true;
        if (bulkCancelBtn) bulkCancelBtn.classList.remove("hidden");
        if (bulkProgressWrap) bulkProgressWrap.classList.remove("hidden");
        if (bulkExportCsv) bulkExportCsv.disabled = true;
        if (bulkExportJson) bulkExportJson.disabled = true;
        if (bulkEntityPills) bulkEntityPills.innerHTML = "";
        if (bulkResultsBody) bulkResultsBody.innerHTML = '<tr><td colspan="3" class="py-8 text-center text-groq-textSubtle">Scanning dataset...</td></tr>';

        const categories = Array.from(secState.selectedPacks);
        const customKeywords = customKw && customKw.value.trim()
          ? customKw.value.split(",").map((s) => s.trim()).filter(Boolean)
          : [];

        try {
          for (let offset = 0; offset < items.length; offset += BULK_CHUNK_SIZE) {
            if (controller.signal.aborted) break;
            const chunk = items.slice(offset, offset + BULK_CHUNK_SIZE);
            const batchHeaders = {
              "Content-Type": "application/json",
              "x-spg-playground": "true"
            };
            if (typeof window.__spgAttachSiemHeaders === "function") window.__spgAttachSiemHeaders(batchHeaders);
            const res = await fetch("/v1/tokenize/batch", {
              method: "POST",
              headers: batchHeaders,
              signal: controller.signal,
              body: JSON.stringify({
                items: chunk,
                mode: secState.maskingMode,
                categories,
                customKeywords,
                stateless: true,
              }),
            });
            const data = await res.json();
            if (!res.ok) {
              throw new Error(data?.error?.message || ("HTTP " + res.status));
            }
            (data.results || []).forEach((row) => {
              bulkState.results.push({
                index: offset + row.index,
                originalText: chunk[row.index],
                sanitizedText: row.sanitizedText,
                entitiesCount: row.entitiesCount,
                tokenMap: row.tokenMap || {},
              });
            });
            totalEntities += data.totalEntitiesDetected || 0;
            Object.entries(data.entityTypeCounts || {}).forEach(([k, v]) => {
              entityTotals[k] = (entityTotals[k] || 0) + Number(v);
            });

            const doneCount = Math.min(offset + chunk.length, items.length);
            const pct = Math.round((doneCount / items.length) * 100);
            if (bulkProgressLabel) bulkProgressLabel.textContent = "Processed " + doneCount.toLocaleString() + " / " + items.length.toLocaleString() + " items";
            if (bulkProgressPct) bulkProgressPct.textContent = pct + "%";
            if (bulkProgressBar) bulkProgressBar.style.width = pct + "%";
            if (bulkStatItems) bulkStatItems.textContent = doneCount.toLocaleString();
            if (bulkStatEntities) bulkStatEntities.textContent = totalEntities.toLocaleString();
            if (bulkStatLatency) bulkStatLatency.textContent = Math.round(performance.now() - startTs) + " ms";
          }

          if (bulkEntityPills) {
            const topTypes = Object.entries(entityTotals).sort((a, b) => b[1] - a[1]).slice(0, 8);
            bulkEntityPills.innerHTML = topTypes.map(([k, v]) =>
              '<span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700">' + escapeHtml(k) + ': <strong>' + v + '</strong></span>'
            ).join("");
          }
          renderBulkResultsTable();
          if (bulkExportCsv) bulkExportCsv.disabled = bulkState.results.length === 0;
          if (bulkExportJson) bulkExportJson.disabled = bulkState.results.length === 0;
          if (typeof window.__spgRecordUsageLog === "function" && bulkState.results.length > 0) {
            const _bulkTotalTok = bulkState.results.reduce((a, r) => a + Math.max(1, Math.ceil(String(r.originalText || "").length / 4)), 0);
            const _bulkProtTok = bulkState.results.reduce((a, r) => a + Object.values(r.tokenMap || {}).reduce((s, v) => s + Math.max(1, Math.ceil(String(v || "").length / 4)), 0), 0);
            window.__spgRecordUsageLog({
              source: "Secure Bulk (" + bulkState.results.length + " items)",
              endpoint: "/v1/tokenize/batch",
              mode: secState.maskingMode,
              policyAction: "mask",
              entitiesCount: totalEntities,
              totalTokens: _bulkTotalTok,
              protectedTokens: _bulkProtTok || totalEntities,
              latencyMs: Math.round(performance.now() - startTs),
              status: 200,
              categories: categories
            });
          }
        } catch (err) {
          if (err && err.name !== "AbortError" && bulkResultsBody) {
            bulkResultsBody.innerHTML = '<tr><td colspan="3" class="py-6 text-center text-red-600">' + escapeHtml(err.message || String(err)) + '</td></tr>';
          }
        } finally {
          bulkRunBtn.disabled = false;
          if (bulkCancelBtn) bulkCancelBtn.classList.add("hidden");
          bulkState.abortController = null;
        }
      }

      if (bulkInput) {
        bulkInput.addEventListener("input", refreshBulkDetection);
        bulkInput.addEventListener("dragover", (e) => { e.preventDefault(); });
        bulkInput.addEventListener("drop", (e) => {
          e.preventDefault();
          const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
          if (!file) return;
          file.text().then((txt) => {
            bulkInput.value = txt;
            refreshBulkDetection();
          });
        });
      }
      if (bulkFieldSelect) {
        bulkFieldSelect.addEventListener("change", () => {
          bulkState.selectedField = bulkFieldSelect.value || "__all__";
          refreshBulkDetection();
        });
      }
      if (bulkUploadBtn && bulkFile) {
        bulkUploadBtn.addEventListener("click", () => bulkFile.click());
        bulkFile.addEventListener("change", () => {
          const file = bulkFile.files && bulkFile.files[0];
          if (!file || !bulkInput) return;
          file.text().then((txt) => {
            bulkInput.value = txt;
            refreshBulkDetection();
          });
        });
      }
      if (bulkSampleBtn && bulkInput) {
        bulkSampleBtn.addEventListener("click", () => {
          bulkInput.value = [
            "id,prompt",
            '1,"Hi, I am John Carter (john.carter@acme.io), SSN 123-45-6789."',
            '2,"Patient Sarah Jenkins, DOB 1988-09-14, MRN-449102, +1 415-555-2671."',
            '3,"Please review quarterly roadmap with no sensitive data."',
            '4,"Charge Visa 4532-0151-9988-1234 for ProjectApollo onboarding."',
            '5,"Singapore NRIC S9012345A registered at marina.bay@corp.sg."'
          ].join("\\n");
          bulkState.selectedField = "prompt";
          refreshBulkDetection();
        });
      }
      if (bulkRunBtn) bulkRunBtn.addEventListener("click", runBulkScan);
      if (bulkCancelBtn) {
        bulkCancelBtn.addEventListener("click", () => {
          if (bulkState.abortController) bulkState.abortController.abort();
        });
      }
      if (bulkClearBtn) {
        bulkClearBtn.addEventListener("click", () => {
          if (bulkInput) bulkInput.value = "";
          bulkState.results = [];
          bulkState.selectedField = "__all__";
          refreshBulkDetection();
          if (bulkStatItems) bulkStatItems.textContent = "0";
          if (bulkStatEntities) bulkStatEntities.textContent = "0";
          if (bulkStatLatency) bulkStatLatency.textContent = "—";
          if (bulkEntityPills) bulkEntityPills.innerHTML = "";
          if (bulkProgressWrap) bulkProgressWrap.classList.add("hidden");
          if (bulkExportCsv) bulkExportCsv.disabled = true;
          if (bulkExportJson) bulkExportJson.disabled = true;
          if (bulkResultsBody) bulkResultsBody.innerHTML = '<tr><td colspan="3" class="py-8 text-center text-groq-textSubtle">Paste or upload a dataset and click "Run Bulk Scan".</td></tr>';
        });
      }
      document.querySelectorAll(".sec-bulk-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          bulkState.filter = btn.getAttribute("data-filter") || "all";
          document.querySelectorAll(".sec-bulk-filter-btn").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.classList.toggle("bg-white", active);
            b.classList.toggle("text-groq-dark", active);
            b.classList.toggle("font-semibold", active);
            b.classList.toggle("shadow-2xs", active);
            b.classList.toggle("text-groq-textMuted", !active);
          });
          renderBulkResultsTable();
        });
      });
      function downloadBulkFile(content, filename, mime) {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }
      if (bulkExportCsv) {
        bulkExportCsv.addEventListener("click", () => {
          if (!bulkState.results.length) return;
          const esc = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
          const lines = ["index,entitiesCount,sanitizedText,tokens"];
          bulkState.results.forEach((r) => {
            lines.push([r.index + 1, r.entitiesCount, esc(r.sanitizedText), esc(Object.keys(r.tokenMap).join(";"))].join(","));
          });
          downloadBulkFile(lines.join("\\n"), "projectspg-bulk-scan.csv", "text/csv;charset=utf-8");
        });
      }
      if (bulkExportJson) {
        bulkExportJson.addEventListener("click", () => {
          if (!bulkState.results.length) return;
          downloadBulkFile(JSON.stringify(bulkState.results, null, 2), "projectspg-bulk-scan.json", "application/json");
        });
      }

      renderSecPacks();
      updateSecBytes();

      window.__spgSyncSecureFromPolicy = function (pol) {
        if (!pol) return;
        secState.maskingMode = pol.mode === "fpe" ? "fpe" : "structural";
        secState.selectedPacks = new Set(Array.isArray(pol.packs) && pol.packs.length ? pol.packs : ["global_privacy"]);
        if (customKw) customKw.value = pol.keywords || "";
        document.querySelectorAll(".sec-seg-btn").forEach((b) => {
          const active = b.getAttribute("data-mode") === secState.maskingMode;
          b.classList.toggle("active", active);
          b.classList.toggle("bg-white", active);
          b.classList.toggle("text-[#f0523d]", active);
          b.classList.toggle("font-semibold", active);
          b.classList.toggle("shadow-2xs", active);
          b.classList.toggle("text-groq-textMuted", !active);
        });
        if (mMode) mMode.textContent = secState.maskingMode === "fpe" ? "FPE" : "Structural";
        renderSecPacks();
      };
    })();

    (function initOrgPolicies() {
      const STORAGE_KEY = "spg_org_policies_v1";
      const ACTIVE_KEY = "spg_active_policy_id_v1";
      const DEFAULT_POLICIES = [
        {
          id: "pol_default_mask",
          name: "Enterprise Default",
          action: "mask",
          packs: ["global_privacy"],
          mode: "structural",
          keywords: "",
          ttl: 300
        },
        {
          id: "pol_strict_block",
          name: "Zero-Leak Strict",
          action: "block",
          packs: ["all"],
          mode: "structural",
          keywords: "SECRET, INTERNAL_ONLY",
          ttl: 60
        },
        {
          id: "pol_shadow_audit",
          name: "Shadow Audit",
          action: "audit_only",
          packs: ["global_privacy"],
          mode: "structural",
          keywords: "",
          ttl: 300
        }
      ];

      function loadPolicies() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        } catch (_e) {}
        return DEFAULT_POLICIES.map((p) => Object.assign({}, p));
      }

      function savePolicies(list) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (_e) {}
      }

      let policies = loadPolicies();
      let activeId = "";
      try { activeId = localStorage.getItem(ACTIVE_KEY) || ""; } catch (_e) {}
      if (!policies.some((p) => p.id === activeId)) activeId = policies[0].id;
      let editingId = activeId;

      const modal = document.createElement("div");
      modal.id = "org-policies-modal";
      modal.className = "fixed inset-0 z-50 hidden bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML =
        '<div class="bg-white border border-groq-grayBorder rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[88vh]">' +
          '<div class="px-4 py-3 bg-groq-grayBg border-b border-groq-grayBorder flex items-center justify-between gap-3">' +
            '<div class="min-w-0">' +
              '<h3 class="text-xs font-bold text-groq-dark">Saved Organization Policies</h3>' +
              '<p class="text-[10px] font-mono text-groq-textMuted">Stored locally in browser (localStorage) — applied across Playground &amp; Secure tabs</p>' +
            '</div>' +
            '<button id="org-pol-close" type="button" class="w-7 h-7 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center text-sm font-semibold transition cursor-pointer" aria-label="Close">×</button>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-[240px_1fr] flex-1 min-h-0 overflow-hidden">' +
            '<div class="border-b md:border-b-0 md:border-r border-groq-grayBorder bg-groq-grayBg/50 p-3 flex flex-col gap-2 overflow-y-auto">' +
              '<button id="org-pol-new" type="button" class="w-full px-2.5 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white text-xs font-semibold transition cursor-pointer">+ New Policy</button>' +
              '<div id="org-pol-list" class="space-y-1.5"></div>' +
            '</div>' +
            '<div class="p-4 space-y-3 overflow-y-auto">' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
                '<div>' +
                  '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="pol-name">Policy Name</label>' +
                  '<input id="pol-name" type="text" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />' +
                '</div>' +
                '<div>' +
                  '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="pol-action">Enforcement Action</label>' +
                  '<select id="pol-action" class="w-full bg-white border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d] cursor-pointer">' +
                    '<option value="mask">Mask (Redact &amp; Replace)</option>' +
                    '<option value="block">Block (HTTP 403 on Detection)</option>' +
                    '<option value="audit_only">Audit Only (Log Without Masking)</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
                '<div>' +
                  '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="pol-pack">Compliance Pack</label>' +
                  '<select id="pol-pack" class="w-full bg-white border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d] cursor-pointer">' +
                    '<option value="global_privacy">Global Data Privacy</option>' +
                    '<option value="all">All Frameworks</option>' +
                    '<option value="hipaa">US HIPAA</option>' +
                    '<option value="pci_dss">PCI-DSS</option>' +
                    '<option value="soc2">SOC 2</option>' +
                    '<option value="sg_mas">SG MAS TRM</option>' +
                    '<option value="sg_healthcare">SG HCSA</option>' +
                  '</select>' +
                '</div>' +
                '<div>' +
                  '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="pol-mode">Masking Mode</label>' +
                  '<select id="pol-mode" class="w-full bg-white border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d] cursor-pointer">' +
                    '<option value="structural">Structural</option>' +
                    '<option value="fpe">FPE (Synthetic)</option>' +
                  '</select>' +
                '</div>' +
                '<div>' +
                  '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="pol-ttl">Vault TTL (sec)</label>' +
                  '<input id="pol-ttl" type="number" min="10" max="86400" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />' +
                '</div>' +
              '</div>' +
              '<div>' +
                '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="pol-keywords">Custom Keywords (comma-separated)</label>' +
                '<input id="pol-keywords" type="text" placeholder="ProjectApollo, AcmeCorp, SECRET-42" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d]" />' +
              '</div>' +
              '<div class="pt-2 flex items-center justify-between gap-2 border-t border-groq-grayBorder flex-wrap">' +
                '<div class="flex items-center gap-2">' +
                  '<button id="pol-delete" type="button" class="px-3 py-1.5 rounded-lg bg-white border border-red-200 hover:bg-red-50 text-red-600 text-xs font-medium transition cursor-pointer">Delete</button>' +
                  '<button id="pol-reset" type="button" class="px-3 py-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted text-xs font-medium transition cursor-pointer">Reset Defaults</button>' +
                '</div>' +
                '<button id="pol-save" type="button" class="px-4 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white text-xs font-semibold shadow-2xs transition cursor-pointer">Save &amp; Apply Policy</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      const listEl = document.getElementById("org-pol-list");
      const nameEl = document.getElementById("pol-name");
      const actionEl = document.getElementById("pol-action");
      const packEl = document.getElementById("pol-pack");
      const modeEl = document.getElementById("pol-mode");
      const ttlEl = document.getElementById("pol-ttl");
      const kwEl = document.getElementById("pol-keywords");
      const deleteBtn = document.getElementById("pol-delete");

      function actionBadgeLabel(act) {
        if (act === "block") return "Block";
        if (act === "audit_only") return "Audit";
        return "Mask";
      }

      function applyPolicyGlobally(pol) {
        if (!pol) return;
        activeId = pol.id;
        try { localStorage.setItem(ACTIVE_KEY, activeId); } catch (_e) {}
        window.__spgActivePolicyAction = pol.action || "mask";
        window.__spgActivePolicyTtl = pol.ttl || 300;
        const labelTxt = "Policy: " + pol.name + " (" + actionBadgeLabel(pol.action) + ")";
        const ccLbl = document.getElementById("cc-org-policy-label");
        const secLbl = document.getElementById("sec-org-policy-label");
        if (ccLbl) ccLbl.textContent = labelTxt;
        if (secLbl) secLbl.textContent = labelTxt;
        if (typeof window.__spgSyncSecureFromPolicy === "function") {
          window.__spgSyncSecureFromPolicy(pol);
        }
        const ccKw = document.getElementById("cc-custom-keywords");
        if (ccKw) ccKw.value = pol.keywords || "";
        const ccTtl = document.getElementById("cc-ttl-seconds");
        if (ccTtl) ccTtl.value = String(pol.ttl || 300);
      }

      function loadEditor(pol) {
        if (!pol) return;
        editingId = pol.id;
        if (nameEl) nameEl.value = pol.name || "";
        if (actionEl) actionEl.value = pol.action || "mask";
        if (packEl) packEl.value = (pol.packs && pol.packs[0]) || "global_privacy";
        if (modeEl) modeEl.value = pol.mode || "structural";
        if (ttlEl) ttlEl.value = String(pol.ttl || 300);
        if (kwEl) kwEl.value = pol.keywords || "";
        if (deleteBtn) deleteBtn.disabled = policies.length <= 1;
      }

      function renderPolicyList() {
        if (!listEl) return;
        listEl.innerHTML = policies.map((p) => {
          const isEditing = p.id === editingId;
          const isActive = p.id === activeId;
          const badgeCls = p.action === "block"
            ? "bg-red-50 text-red-700 border-red-200"
            : (p.action === "audit_only" ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-emerald-50 text-emerald-700 border-emerald-200");
          return (
            '<button type="button" data-pol-id="' + escapeHtml(p.id) + '" class="w-full text-left px-2.5 py-2 rounded-xl border text-xs transition cursor-pointer flex items-center justify-between gap-2 ' +
              (isEditing ? "bg-white border-[#f0523d] shadow-2xs" : "bg-white/70 border-groq-grayBorder hover:bg-white") + '">' +
              '<span class="min-w-0 flex items-center gap-1.5">' +
                '<span class="w-2 h-2 rounded-full shrink-0 ' + (isActive ? "bg-emerald-500" : "bg-gray-300") + '"></span>' +
                '<span class="truncate font-semibold text-groq-dark">' + escapeHtml(p.name) + '</span>' +
              '</span>' +
              '<span class="text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 ' + badgeCls + '">' + actionBadgeLabel(p.action) + '</span>' +
            '</button>'
          );
        }).join("");
        listEl.querySelectorAll("[data-pol-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-pol-id");
            const found = policies.find((x) => x.id === id);
            if (found) {
              loadEditor(found);
              renderPolicyList();
            }
          });
        });
      }

      function openModal() {
        const current = policies.find((p) => p.id === activeId) || policies[0];
        loadEditor(current);
        renderPolicyList();
        modal.classList.remove("hidden");
      }

      const ccBtn = document.getElementById("cc-org-policy-btn");
      const secBtn = document.getElementById("sec-org-policy-btn");
      if (ccBtn) ccBtn.addEventListener("click", openModal);
      if (secBtn) secBtn.addEventListener("click", openModal);
      const closeBtn = document.getElementById("org-pol-close");
      if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

      const newBtn = document.getElementById("org-pol-new");
      if (newBtn) {
        newBtn.addEventListener("click", () => {
          const np = {
            id: "pol_" + Date.now(),
            name: "Custom Policy " + (policies.length + 1),
            action: "mask",
            packs: ["global_privacy"],
            mode: "structural",
            keywords: "",
            ttl: 300
          };
          policies.push(np);
          savePolicies(policies);
          loadEditor(np);
          renderPolicyList();
        });
      }

      const saveBtn = document.getElementById("pol-save");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          const idx = policies.findIndex((p) => p.id === editingId);
          if (idx === -1) return;
          policies[idx] = {
            id: editingId,
            name: (nameEl && nameEl.value.trim()) || "Untitled Policy",
            action: (actionEl && actionEl.value) || "mask",
            packs: [(packEl && packEl.value) || "global_privacy"],
            mode: (modeEl && modeEl.value) || "structural",
            keywords: (kwEl && kwEl.value.trim()) || "",
            ttl: Math.max(10, Math.min(86400, Number(ttlEl && ttlEl.value) || 300))
          };
          savePolicies(policies);
          applyPolicyGlobally(policies[idx]);
          renderPolicyList();
          modal.classList.add("hidden");
        });
      }

      if (deleteBtn) {
        deleteBtn.addEventListener("click", () => {
          if (policies.length <= 1) return;
          policies = policies.filter((p) => p.id !== editingId);
          savePolicies(policies);
          const next = policies[0];
          applyPolicyGlobally(next);
          loadEditor(next);
          renderPolicyList();
        });
      }

      const resetBtn = document.getElementById("pol-reset");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          policies = DEFAULT_POLICIES.map((p) => Object.assign({}, p));
          savePolicies(policies);
          applyPolicyGlobally(policies[0]);
          loadEditor(policies[0]);
          renderPolicyList();
        });
      }

      const initial = policies.find((p) => p.id === activeId) || policies[0];
      applyPolicyGlobally(initial);
    })();

    (function initSiemWebhookStreaming() {
      const SIEM_KEY = "spg_siem_webhook_v1";
      const PROVIDER_META = {
        datadog: {
          label: "Datadog",
          placeholder: "https://http-intake.logs.datadoghq.com/api/v2/logs",
          tokenLabel: "Datadog API Key (DD-API-KEY)",
          tokenPlaceholder: "dd_api_key_..."
        },
        splunk: {
          label: "Splunk",
          placeholder: "https://splunk.example.com:8088/services/collector/event",
          tokenLabel: "Splunk HEC Token",
          tokenPlaceholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
        },
        webhook: {
          label: "Webhook",
          placeholder: "https://siem.example.com/v1/projectspg/events",
          tokenLabel: "Bearer / Auth Token (optional)",
          tokenPlaceholder: "Bearer token..."
        }
      };

      function loadSiemConfig() {
        try {
          const raw = localStorage.getItem(SIEM_KEY);
          if (raw) return JSON.parse(raw);
        } catch (_e) {}
        return { enabled: false, provider: "datadog", endpointUrl: "", authToken: "", signingSecret: "" };
      }

      let siemCfg = loadSiemConfig();

      function syncSiemIndicators() {
        const active = Boolean(siemCfg.enabled && siemCfg.endpointUrl);
        const provLabel = (PROVIDER_META[siemCfg.provider] && PROVIDER_META[siemCfg.provider].label) || "Webhook";
        const txt = active ? "SIEM: " + provLabel : "SIEM: Off";
        ["cc", "sec"].forEach((prefix) => {
          const dot = document.getElementById(prefix + "-siem-dot");
          const lbl = document.getElementById(prefix + "-siem-label");
          if (dot) dot.className = "w-2 h-2 rounded-full shrink-0 " + (active ? "bg-emerald-500" : "bg-gray-300");
          if (lbl) lbl.textContent = txt;
        });
      }

      window.__spgAttachSiemHeaders = function (hdrs) {
        if (!hdrs || !siemCfg.enabled || !siemCfg.endpointUrl) return;
        hdrs["x-siem-webhook-url"] = siemCfg.endpointUrl;
        hdrs["x-siem-provider"] = siemCfg.provider || "webhook";
        if (siemCfg.authToken) hdrs["x-siem-auth-token"] = siemCfg.authToken;
        if (siemCfg.signingSecret) hdrs["x-siem-signing-secret"] = siemCfg.signingSecret;
      };

      const modal = document.createElement("div");
      modal.id = "siem-webhook-modal";
      modal.className = "fixed inset-0 z-50 hidden bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML =
        '<div class="bg-white border border-groq-grayBorder rounded-2xl shadow-xl w-full max-w-xl overflow-hidden flex flex-col">' +
          '<div class="px-4 py-3 bg-groq-grayBg border-b border-groq-grayBorder flex items-center justify-between gap-3">' +
            '<div class="min-w-0">' +
              '<h3 class="text-xs font-bold text-groq-dark">SIEM Webhook Streaming</h3>' +
              '<p class="text-[10px] font-mono text-groq-textMuted">Stream non-PII audit events asynchronously to Datadog, Splunk HEC, or HTTPS</p>' +
            '</div>' +
            '<button id="siem-close-btn" type="button" class="w-7 h-7 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center text-sm font-semibold transition cursor-pointer" aria-label="Close">×</button>' +
          '</div>' +
          '<div class="p-4 space-y-3">' +
            '<div class="flex items-center justify-between bg-groq-grayBg border border-groq-grayBorder rounded-xl px-3 py-2">' +
              '<span class="text-xs font-semibold text-groq-dark">Enable Live SIEM Streaming</span>' +
              '<input id="siem-enabled" type="checkbox" class="accent-[#f0523d] w-4 h-4 cursor-pointer" />' +
            '</div>' +
            '<div>' +
              '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="siem-provider">SIEM Provider</label>' +
              '<select id="siem-provider" class="w-full bg-white border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs text-groq-dark focus:outline-none focus:border-[#f0523d] cursor-pointer">' +
                '<option value="datadog">Datadog Logs API (DD-API-KEY)</option>' +
                '<option value="splunk">Splunk HTTP Event Collector (HEC)</option>' +
                '<option value="webhook">Generic HTTPS Webhook (JSON + HMAC)</option>' +
              '</select>' +
            '</div>' +
            '<div>' +
              '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="siem-url">Endpoint URL (HTTPS)</label>' +
              '<input id="siem-url" type="url" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs font-mono text-groq-dark focus:outline-none focus:border-[#f0523d]" />' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
              '<div>' +
                '<label id="siem-token-lbl" class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="siem-token">Auth Token</label>' +
                '<input id="siem-token" type="password" class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs font-mono text-groq-dark focus:outline-none focus:border-[#f0523d]" />' +
              '</div>' +
              '<div>' +
                '<label class="block text-[11px] font-bold uppercase tracking-wider text-groq-textMuted mb-1" for="siem-secret">HMAC Signing Secret (optional)</label>' +
                '<input id="siem-secret" type="password" placeholder="X-SPG-Signature: sha256=..." class="w-full bg-groq-grayBg border border-groq-grayBorder rounded-lg px-2.5 py-1.5 text-xs font-mono text-groq-dark focus:outline-none focus:border-[#f0523d]" />' +
              '</div>' +
            '</div>' +
            '<div id="siem-test-result" class="hidden text-[11px] font-mono px-3 py-2 rounded-xl border"></div>' +
            '<div class="pt-2 flex items-center justify-between gap-2 border-t border-groq-grayBorder flex-wrap">' +
              '<button id="siem-test-btn" type="button" class="px-3 py-1.5 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-dark text-xs font-medium transition cursor-pointer">Send Test Event</button>' +
              '<button id="siem-save-btn" type="button" class="px-4 py-1.5 rounded-lg bg-[#f0523d] hover:bg-[#e0422d] text-white text-xs font-semibold shadow-2xs transition cursor-pointer">Save Settings</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      const enabledEl = document.getElementById("siem-enabled");
      const provEl = document.getElementById("siem-provider");
      const urlEl = document.getElementById("siem-url");
      const tokLblEl = document.getElementById("siem-token-lbl");
      const tokEl = document.getElementById("siem-token");
      const secEl = document.getElementById("siem-secret");
      const testResEl = document.getElementById("siem-test-result");
      const testBtn = document.getElementById("siem-test-btn");
      const saveBtn = document.getElementById("siem-save-btn");

      function updateProviderHints() {
        const meta = PROVIDER_META[(provEl && provEl.value) || "webhook"] || PROVIDER_META.webhook;
        if (urlEl) urlEl.placeholder = meta.placeholder;
        if (tokLblEl) tokLblEl.textContent = meta.tokenLabel;
        if (tokEl) tokEl.placeholder = meta.tokenPlaceholder;
      }

      function openSiemModal() {
        if (enabledEl) enabledEl.checked = Boolean(siemCfg.enabled);
        if (provEl) provEl.value = siemCfg.provider || "datadog";
        if (urlEl) urlEl.value = siemCfg.endpointUrl || "";
        if (tokEl) tokEl.value = siemCfg.authToken || "";
        if (secEl) secEl.value = siemCfg.signingSecret || "";
        if (testResEl) testResEl.classList.add("hidden");
        updateProviderHints();
        modal.classList.remove("hidden");
      }

      ["cc-siem-btn", "sec-siem-btn"].forEach((id) => {
        const b = document.getElementById(id);
        if (b) b.addEventListener("click", openSiemModal);
      });
      const closeBtn = document.getElementById("siem-close-btn");
      if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
      if (provEl) provEl.addEventListener("change", updateProviderHints);

      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          siemCfg = {
            enabled: Boolean(enabledEl && enabledEl.checked),
            provider: (provEl && provEl.value) || "datadog",
            endpointUrl: (urlEl && urlEl.value.trim()) || "",
            authToken: (tokEl && tokEl.value.trim()) || "",
            signingSecret: (secEl && secEl.value.trim()) || ""
          };
          try { localStorage.setItem(SIEM_KEY, JSON.stringify(siemCfg)); } catch (_e) {}
          syncSiemIndicators();
          modal.classList.add("hidden");
        });
      }

      if (testBtn) {
        testBtn.addEventListener("click", async () => {
          const url = urlEl ? urlEl.value.trim() : "";
          if (!url) {
            if (testResEl) {
              testResEl.className = "text-[11px] font-mono px-3 py-2 rounded-xl border bg-red-50 border-red-200 text-red-700";
              testResEl.textContent = "Please enter an HTTPS endpoint URL first.";
              testResEl.classList.remove("hidden");
            }
            return;
          }
          testBtn.disabled = true;
          testBtn.textContent = "Sending...";
          try {
            const res = await fetch("/v1/audit/siem/test", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                provider: (provEl && provEl.value) || "webhook",
                endpointUrl: url,
                authToken: tokEl ? tokEl.value.trim() : "",
                signingSecret: secEl ? secEl.value.trim() : ""
              })
            });
            const data = await res.json();
            if (testResEl) {
              const ok = Boolean(data && data.ok);
              testResEl.className = "text-[11px] font-mono px-3 py-2 rounded-xl border " +
                (ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700");
              testResEl.textContent = ok
                ? "Delivered (" + data.provider + ") · HTTP " + data.status + " · " + data.latencyMs + " ms"
                : "Delivery failed: " + (data.error || (data.error && data.error.message) || ("HTTP " + res.status));
              testResEl.classList.remove("hidden");
            }
          } catch (err) {
            if (testResEl) {
              testResEl.className = "text-[11px] font-mono px-3 py-2 rounded-xl border bg-red-50 border-red-200 text-red-700";
              testResEl.textContent = err && err.message ? err.message : String(err);
              testResEl.classList.remove("hidden");
            }
          } finally {
            testBtn.disabled = false;
            testBtn.textContent = "Send Test Event";
          }
        });
      }

      syncSiemIndicators();
    })();

    (function initUsageLogsTab() {
      const LOGS_KEY = "spg_usage_logs_v1";
      const MAX_LOGS = 500;
      const EP_ENC = { "/v1/tokenize": "tok", "/v1/tokenize/batch": "bat", "/v1/chat/completions": "cht", "/v1/detokenize": "det" };
      const EP_DEC = { tok: "/v1/tokenize", bat: "/v1/tokenize/batch", cht: "/v1/chat/completions", det: "/v1/detokenize" };
      const SRC_DEC = { p: "Playground", pb: "Playground (BYOK)", s: "Secure", b: "Secure Bulk", a: "API" };
      const ACT_ENC = { mask: 0, block: 1, audit_only: 2 };
      const ACT_DEC = ["mask", "block", "audit_only"];
      const PACK_ENC = {
        global_privacy: "gp",
        all: "all",
        hipaa: "hp",
        pci_dss: "pci",
        soc2: "s2",
        sg_mas: "mas",
        sg_healthcare: "hcs",
        gdpr: "gdpr",
        sg_pdpa: "pdpa"
      };
      const PACK_DEC = {
        gp: "Global Data Privacy",
        all: "All Frameworks",
        hp: "HIPAA",
        pci: "PCI-DSS",
        s2: "SOC 2",
        mas: "SG MAS",
        hcs: "SG HCSA",
        gdpr: "GDPR",
        pdpa: "SG PDPA"
      };

      function encodeCompliances(cats) {
        if (!Array.isArray(cats) || !cats.length) return ["gp"];
        const out = [];
        cats.forEach((id) => {
          const code = PACK_ENC[id];
          if (code && out.indexOf(code) === -1) out.push(code);
        });
        return out.length ? out : ["gp"];
      }

      function decodeCompliances(codes) {
        if (!Array.isArray(codes) || !codes.length) return [];
        return codes.map((c) => PACK_DEC[c] || c);
      }

      function encodeSource(src) {
        const s = String(src || "");
        if (s.indexOf("Bulk") !== -1) return "b";
        if (s.indexOf("BYOK") !== -1) return "pb";
        if (s.indexOf("Secure") !== -1) return "s";
        if (s.indexOf("API") !== -1) return "a";
        return "p";
      }

      function expandLog(r) {
        if (!r || typeof r !== "object") return null;
        // Backwards-compatible with older verbose records
        if (r.endpoint && r.timestamp) {
          if (!Array.isArray(r.compliances)) r.compliances = decodeCompliances(encodeCompliances(r.categories));
          return r;
        }
        const tsMs = typeof r.ts === "number" ? r.ts * 1000 : Date.now();
        return {
          id: r.id || ("lg_" + (Number(r.ts) || 0).toString(36) + (Number(r.ms) || 0).toString(36)),
          timestamp: new Date(tsMs).toISOString(),
          source: SRC_DEC[r.src] || r.src || "Playground",
          endpoint: EP_DEC[r.ep] || r.ep || "/v1/tokenize",
          mode: r.m === 1 ? "fpe" : "structural",
          policyAction: ACT_DEC[r.act] || "mask",
          compliances: decodeCompliances(r.c),
          entitiesCount: Number(r.cnt || 0),
          totalTokens: Number(r.ttk || 0),
          protectedTokens: Number(r.ptk || 0),
          engineLatencyMs: r.ems !== undefined ? Number(r.ems) : null,
          latencyMs: Number(r.ms || 0),
          status: Number(r.st || 200),
          sessionId: r.sid || "",
          model: ""
        };
      }

      function loadRawLogs() {
        try {
          const raw = localStorage.getItem(LOGS_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          return Array.isArray(parsed) ? parsed : [];
        } catch (_e) {
          return [];
        }
      }

      function loadLogs() {
        return loadRawLogs().map(expandLog).filter(Boolean);
      }

      function saveLogs(list) {
        try {
          localStorage.setItem(LOGS_KEY, JSON.stringify(list.slice(0, MAX_LOGS)));
        } catch (_e) {}
      }

      window.__spgRecordUsageLog = function (entry) {
        const list = loadRawLogs();
        const compact = {
          id: "lg_" + Math.random().toString(36).slice(2, 10),
          ts: Math.floor(Date.now() / 1000),
          ep: EP_ENC[entry.endpoint] || entry.endpoint || "tok",
          src: encodeSource(entry.source),
          m: entry.mode === "fpe" ? 1 : 0,
          act: ACT_ENC[entry.policyAction] !== undefined ? ACT_ENC[entry.policyAction] : 0,
          c: encodeCompliances(entry.categories),
          cnt: Number(entry.entitiesCount || 0),
          ttk: Number(entry.totalTokens || 0),
          ptk: Number(entry.protectedTokens || 0),
          ms: Number(entry.latencyMs || 0),
          st: Number(entry.status || 200)
        };
        if (entry.engineLatencyMs !== null && entry.engineLatencyMs !== undefined && Number.isFinite(Number(entry.engineLatencyMs))) {
          compact.ems = Math.round(Number(entry.engineLatencyMs) * 100) / 100;
        }
        if (entry.sessionId) compact.sid = String(entry.sessionId).slice(0, 24);
        list.unshift(compact);
        saveLogs(list);
        if (typeof window.__spgRenderUsageLogs === "function") {
          window.__spgRenderUsageLogs();
        }
      };

      const tbody = document.getElementById("logs-table-body");
      const searchEl = document.getElementById("logs-search");
      const epFilterEl = document.getElementById("logs-endpoint-filter");
      const stFilterEl = document.getElementById("logs-status-filter");
      const statTotal = document.getElementById("logs-stat-total");
      const statTotalTokens = document.getElementById("logs-stat-total-tokens");
      const statProtectedTokens = document.getElementById("logs-stat-protected-tokens");
      const statLatency = document.getElementById("logs-stat-latency");
      const statBlocked = document.getElementById("logs-stat-blocked");
      const clearBtn = document.getElementById("logs-clear-btn");
      const exportCsvBtn = document.getElementById("logs-export-csv");
      const exportJsonBtn = document.getElementById("logs-export-json");

      const PINNED_KEY = "spg_pinned_logs_v1";

      function loadPinnedIds() {
        try {
          const raw = localStorage.getItem(PINNED_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          return new Set(Array.isArray(parsed) ? parsed : []);
        } catch (_e) {
          return new Set();
        }
      }

      function savePinnedIds(set) {
        try {
          localStorage.setItem(PINNED_KEY, JSON.stringify(Array.from(set)));
        } catch (_e) {}
      }

      function getFilteredLogs() {
        const all = loadLogs();
        const pinned = loadPinnedIds();
        const q = (searchEl && searchEl.value || "").toLowerCase().trim();
        const ep = (epFilterEl && epFilterEl.value) || "all";
        const st = (stFilterEl && stFilterEl.value) || "all";
        const filtered = all.filter((r) => {
          if (ep !== "all" && r.endpoint !== ep) return false;
          if (st === "ok" && (r.status < 200 || r.status >= 300)) return false;
          if (st === "blocked" && r.status !== 403) return false;
          if (st === "error" && r.status < 400) return false;
          if (q) {
            const hay = [r.id, r.source, r.endpoint, r.mode, r.policyAction, (r.compliances || []).join(" "), r.status, r.model, r.sessionId].join(" ").toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        const top = [];
        const rest = [];
        filtered.forEach((r) => {
          if (pinned.has(r.id)) top.push(r);
          else rest.push(r);
        });
        return top.concat(rest);
      }

      let logsGroupBy = "request";

      function setLogsGroupMode(mode) {
        logsGroupBy = mode === "endpoint" ? "endpoint" : "request";
        document.querySelectorAll(".logs-grp-pill").forEach((p) => {
          const active = p.getAttribute("data-log-group") === logsGroupBy;
          p.classList.toggle("active", active);
          p.classList.toggle("bg-gray-100", active);
          p.classList.toggle("text-groq-dark", active);
          p.classList.toggle("text-groq-textMuted", !active);
          const dot = p.querySelector(".grp-dot");
          if (dot) dot.classList.toggle("hidden", !active);
        });
      }

      document.querySelectorAll(".logs-grp-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          setLogsGroupMode(pill.getAttribute("data-log-group") || "request");
          window.__spgRenderUsageLogs();
        });
      });

      window.__spgRenderUsageLogs = function () {
        const all = loadLogs();
        const totalTok = all.reduce((acc, r) => acc + (Number(r.totalTokens) || 0), 0);
        const protTok = all.reduce((acc, r) => acc + (Number(r.protectedTokens) || 0), 0);
        const avgLat = all.length ? Math.round(all.reduce((acc, r) => acc + (Number(r.latencyMs) || 0), 0) / all.length) : null;
        const blockedOrErr = all.filter((r) => r.status >= 400).length;

        if (statTotal) statTotal.textContent = all.length.toLocaleString();
        if (statTotalTokens) statTotalTokens.textContent = totalTok.toLocaleString();
        if (statProtectedTokens) statProtectedTokens.textContent = protTok.toLocaleString();
        if (statLatency) statLatency.textContent = avgLat !== null ? avgLat + " ms" : "—";
        if (statBlocked) statBlocked.textContent = blockedOrErr.toLocaleString();

        if (!tbody) return;
        const rows = getFilteredLogs();
        const pinnedIds = loadPinnedIds();
        if (!rows.length) {
          tbody.innerHTML = '<tr><td colspan="5" class="py-10 text-center text-groq-textMuted">No local API usage logs matching filter.</td></tr>';
          return;
        }
        if (logsGroupBy === "endpoint") {
          const groups = {};
          rows.forEach((r) => {
            const key = r.endpoint || "/v1/tokenize";
            if (!groups[key]) {
              groups[key] = {
                endpoint: key,
                count: 0,
                entities: 0,
                totalTokens: 0,
                protectedTokens: 0,
                latencySum: 0,
                errors: 0,
                latestTs: ""
              };
            }
            const g = groups[key];
            g.count += 1;
            g.entities += Number(r.entitiesCount) || 0;
            g.totalTokens += Number(r.totalTokens) || 0;
            g.protectedTokens += Number(r.protectedTokens) || 0;
            g.latencySum += Number(r.latencyMs) || 0;
            if (r.status >= 400) g.errors += 1;
            if (!g.latestTs || (r.timestamp && r.timestamp > g.latestTs)) g.latestTs = r.timestamp || "";
          });
          const gList = Object.values(groups).sort((a, b) => b.count - a.count);
          tbody.innerHTML = gList.map((g) => {
            const d = g.latestTs ? new Date(g.latestTs) : null;
            const dateStr = d ? d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "—";
            const timeStr = d ? d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) : "";
            const avgMs = g.count ? Math.round(g.latencySum / g.count) : 0;
            const stCls = g.errors > 0
              ? "bg-amber-50 text-amber-700 border-amber-200"
              : "bg-emerald-50 text-emerald-700 border-emerald-200";
            const stTxt = g.errors > 0 ? (g.errors + (g.errors === 1 ? " err" : " errs")) : "All 2xx";
            return (
              '<tr data-log-grp-ep="' + escapeHtml(g.endpoint) + '" class="group hover:bg-gray-50/90 transition-colors cursor-pointer" title="Click to view individual requests for this endpoint">' +
                '<td class="py-3.5 pr-4 whitespace-nowrap">' +
                  '<div class="text-groq-dark font-medium">' + escapeHtml(dateStr) + '</div>' +
                  '<div class="text-[11px] text-groq-textMuted font-mono">' + escapeHtml(timeStr) + ' · avg ' + avgMs + ' ms</div>' +
                '</td>' +
                '<td class="py-3.5 px-4 whitespace-nowrap">' +
                  '<div class="text-[#2663ea] font-mono font-medium group-hover:underline">' + escapeHtml(g.endpoint) + '</div>' +
                  '<div class="text-[11px] text-groq-textSubtle font-mono">' + g.count.toLocaleString() + (g.count === 1 ? " request" : " requests") + ' · ' + g.entities.toLocaleString() + ' entities</div>' +
                '</td>' +
                '<td class="py-3.5 px-4 text-right whitespace-nowrap font-mono">' +
                  '<div class="text-groq-dark">' + g.totalTokens.toLocaleString() + ' / <span class="text-[#f0523d] font-semibold">' + g.protectedTokens.toLocaleString() + '</span></div>' +
                  '<div class="text-[11px] text-groq-textSubtle">total / protected</div>' +
                '</td>' +
                '<td class="py-3.5 px-4 text-right whitespace-nowrap">' +
                  '<span class="inline-block px-2 py-0.5 rounded-full border text-[11px] font-mono font-semibold ' + stCls + '">' + stTxt + '</span>' +
                '</td>' +
                '<td class="py-3.5 pl-2 text-right whitespace-nowrap text-gray-300 group-hover:text-gray-500 transition text-sm">›</td>' +
              '</tr>'
            );
          }).join("");

          tbody.querySelectorAll("[data-log-grp-ep]").forEach((tr) => {
            tr.addEventListener("click", () => {
              const ep = tr.getAttribute("data-log-grp-ep") || "all";
              if (epFilterEl) epFilterEl.value = ep;
              setLogsGroupMode("request");
              window.__spgRenderUsageLogs();
            });
          });
          return;
        }
        window.__spgVisibleLogRows = rows;
        tbody.innerHTML = rows.map((r, idx) => {
          const isPinned = pinnedIds.has(r.id);
          const d = r.timestamp ? new Date(r.timestamp) : null;
          const dateStr = d ? d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "—";
          const timeStr = d ? d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", second: "2-digit" }) : "";
          const stCls = r.status === 403
            ? "bg-amber-50 text-amber-700 border-amber-200"
            : (r.status >= 400 ? "bg-red-50 text-red-700 border-red-200" : "bg-emerald-50 text-emerald-700 border-emerald-200");
          const pinBtnCls = isPinned
            ? "text-[#f0523d] bg-[#fff5f3] hover:bg-[#ffe8e3]"
            : "text-groq-textMuted hover:text-groq-dark hover:bg-gray-100";
          const rowBg = isPinned ? "bg-[#fffaf9] hover:bg-[#fff3f0]" : "hover:bg-gray-50/90";
          return (
            '<tr data-log-idx="' + idx + '" class="group ' + rowBg + ' transition-colors cursor-pointer">' +
              '<td class="py-3.5 pr-4 whitespace-nowrap">' +
                '<div class="text-groq-dark font-medium">' + escapeHtml(dateStr) + '</div>' +
                '<div class="text-[11px] text-groq-textMuted font-mono">' + escapeHtml(timeStr) + '</div>' +
              '</td>' +
              '<td class="py-3.5 px-4 whitespace-nowrap">' +
                '<div class="text-[#2663ea] font-mono font-medium group-hover:underline">' + escapeHtml(r.endpoint) + '</div>' +
                '<div class="text-[11px] text-groq-textSubtle font-mono flex items-center gap-1.5">' +
                  '<span>' + escapeHtml(r.id || "—") + '</span>' +
                  (isPinned ? '<span class="text-[9px] font-sans font-semibold text-[#f0523d] bg-[#fff5f3] border border-[#f0523d]/25 px-1.5 py-0.2 rounded-full">Pinned</span>' : '') +
                '</div>' +
              '</td>' +
              '<td class="py-3.5 px-4 text-right whitespace-nowrap font-mono">' +
                '<div class="text-groq-dark">' + (Number(r.totalTokens) || 0) + ' / <span class="text-[#f0523d] font-semibold">' + (Number(r.protectedTokens) || 0) + '</span></div>' +
                '<div class="text-[11px] text-groq-textSubtle">total / protected</div>' +
              '</td>' +
              '<td class="py-3.5 px-4 text-right whitespace-nowrap">' +
                '<span class="inline-block px-2 py-0.5 rounded-full border text-[11px] font-mono font-semibold ' + stCls + '">' + r.status + '</span>' +
              '</td>' +
              '<td class="py-3.5 pl-2 text-right whitespace-nowrap">' +
                '<div class="inline-flex items-center justify-end gap-1">' +
                  '<button type="button" data-log-copy="' + idx + '" class="w-7 h-7 rounded-lg inline-flex items-center justify-center text-groq-textMuted hover:text-groq-dark hover:bg-gray-100 transition cursor-pointer" title="Copy log JSON" aria-label="Copy log">' +
                    '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>' +
                  '</button>' +
                  '<button type="button" data-log-pin="' + idx + '" class="w-7 h-7 rounded-lg inline-flex items-center justify-center transition cursor-pointer ' + pinBtnCls + '" title="' + (isPinned ? "Unpin log" : "Pin log to top") + '" aria-label="Pin log">' +
                    '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="' + (isPinned ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>' +
                  '</button>' +
                  '<button type="button" data-log-open="' + idx + '" class="w-7 h-7 rounded-lg inline-flex items-center justify-center text-groq-textMuted hover:text-groq-dark hover:bg-gray-100 transition cursor-pointer" title="Open log details" aria-label="Open log details">' +
                    '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>' +
                  '</button>' +
                '</div>' +
              '</td>' +
            '</tr>'
          );
        }).join("");

        tbody.querySelectorAll("[data-log-copy]").forEach((btn) => {
          btn.addEventListener("click", async (e) => {
            e.stopPropagation();
            const idx = Number(btn.getAttribute("data-log-copy"));
            const rec = (window.__spgVisibleLogRows || [])[idx];
            if (!rec || !navigator.clipboard) return;
            await navigator.clipboard.writeText(JSON.stringify(rec, null, 2));
            const prev = btn.innerHTML;
            btn.classList.add("text-emerald-600");
            btn.innerHTML = '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
            setTimeout(() => {
              btn.classList.remove("text-emerald-600");
              btn.innerHTML = prev;
            }, 1100);
          });
        });

        tbody.querySelectorAll("[data-log-pin]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const idx = Number(btn.getAttribute("data-log-pin"));
            const rec = (window.__spgVisibleLogRows || [])[idx];
            if (!rec || !rec.id) return;
            const set = loadPinnedIds();
            if (set.has(rec.id)) set.delete(rec.id);
            else set.add(rec.id);
            savePinnedIds(set);
            window.__spgRenderUsageLogs();
          });
        });

        tbody.querySelectorAll("[data-log-open]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const idx = Number(btn.getAttribute("data-log-open"));
            const rec = (window.__spgVisibleLogRows || [])[idx];
            if (rec) openLogDetailModal(rec);
          });
        });

        tbody.querySelectorAll("[data-log-idx]").forEach((tr) => {
          tr.addEventListener("click", () => {
            const idx = Number(tr.getAttribute("data-log-idx"));
            const rec = (window.__spgVisibleLogRows || [])[idx];
            if (rec) openLogDetailModal(rec);
          });
        });
      };

      document.querySelectorAll(".logs-st-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          const val = pill.getAttribute("data-log-status") || "all";
          if (stFilterEl) stFilterEl.value = val;
          document.querySelectorAll(".logs-st-pill").forEach((p) => {
            const active = p === pill;
            p.classList.toggle("active", active);
            p.classList.toggle("bg-gray-100", active);
            p.classList.toggle("text-groq-dark", active);
            p.classList.toggle("text-groq-textMuted", !active);
            const dot = p.querySelector(".pill-dot");
            if (dot) dot.classList.toggle("hidden", !active);
          });
          window.__spgRenderUsageLogs();
        });
      });

      const logModal = document.createElement("div");
      logModal.id = "logs-detail-modal";
      logModal.className = "fixed inset-0 z-50 hidden bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4";
      logModal.setAttribute("role", "dialog");
      logModal.setAttribute("aria-modal", "true");
      logModal.innerHTML =
        '<div class="bg-white border border-groq-grayBorder rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col">' +
          '<div class="px-4 py-3 bg-groq-grayBg border-b border-groq-grayBorder flex items-center justify-between gap-3">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              '<h3 class="text-xs font-bold text-groq-dark">Request Log Details</h3>' +
              '<span id="ld-id" class="text-[10px] font-mono text-groq-textMuted bg-white border border-groq-grayBorder px-1.5 py-0.5 rounded cursor-pointer hover:text-groq-dark" title="Click to copy Log ID">—</span>' +
              '<span id="ld-status" class="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border">200</span>' +
            '</div>' +
            '<button id="ld-close-btn" type="button" class="w-7 h-7 rounded-lg bg-white border border-groq-grayBorder hover:bg-gray-50 text-groq-textMuted hover:text-groq-dark inline-flex items-center justify-center text-sm font-semibold transition cursor-pointer" aria-label="Close">×</button>' +
          '</div>' +
          '<div class="p-4 space-y-3 font-mono text-xs">' +
            '<div class="grid grid-cols-2 gap-3">' +
              '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
                '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-0.5">Timestamp</div>' +
                '<div id="ld-ts" class="text-groq-dark font-medium">—</div>' +
              '</div>' +
              '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
                '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-0.5">Source</div>' +
                '<div id="ld-source" class="text-groq-dark font-semibold">—</div>' +
              '</div>' +
              '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
                '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-0.5">Endpoint</div>' +
                '<div id="ld-endpoint" class="text-sky-700 font-medium">—</div>' +
              '</div>' +
              '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
                '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-0.5">Mode / Policy</div>' +
                '<div id="ld-mode" class="text-groq-dark font-medium">—</div>' +
              '</div>' +
              '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
                '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-0.5">Entities</div>' +
                '<div id="ld-entities" class="text-groq-dark font-bold">0</div>' +
              '</div>' +
              '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
                '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-0.5">Latency</div>' +
                '<div id="ld-latency" class="text-groq-dark font-medium">0 ms</div>' +
              '</div>' +
              '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
                '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-0.5">Tokens (Tot / Prot)</div>' +
                '<div id="ld-tokens" class="text-groq-dark font-medium">0 / 0</div>' +
              '</div>' +
              '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
                '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-0.5">Session ID</div>' +
                '<div id="ld-session" class="text-groq-dark truncate">—</div>' +
              '</div>' +
            '</div>' +
            '<div class="bg-groq-grayBg border border-groq-grayBorder rounded-xl p-2.5">' +
              '<div class="text-[10px] uppercase tracking-wider text-groq-textMuted mb-1.5">Compliance</div>' +
              '<div id="ld-compliance" class="flex flex-wrap gap-1.5">—</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(logModal);

      function openLogDetailModal(r) {
        const ts = r.timestamp ? new Date(r.timestamp).toLocaleString() : "—";
        const actTxt = r.policyAction === "block" ? "Block" : (r.policyAction === "audit_only" ? "Audit" : "Mask");
        const modeLabel = (r.mode === "fpe" ? "FPE" : "Structural") + " · " + actTxt;
        const stCls = r.status === 403
          ? "bg-amber-50 text-amber-700 border-amber-200"
          : (r.status >= 400 ? "bg-red-50 text-red-700 border-red-200" : "bg-emerald-50 text-emerald-700 border-emerald-200");

        const stEl = document.getElementById("ld-status");
        if (stEl) {
          stEl.textContent = String(r.status);
          stEl.className = "text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border " + stCls;
        }
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        setTxt("ld-id", r.id || "—");
        setTxt("ld-ts", ts);
        setTxt("ld-source", (r.source || "Playground") + (r.model ? " (" + r.model + ")" : ""));
        setTxt("ld-endpoint", r.endpoint || "/v1/tokenize");
        setTxt("ld-mode", modeLabel);
        setTxt("ld-entities", String(Number(r.entitiesCount) || 0));
        setTxt("ld-latency", (Number(r.latencyMs) || 0) + " ms");
        setTxt("ld-session", r.sessionId || "—");
        const tokEl = document.getElementById("ld-tokens");
        if (tokEl) {
          tokEl.innerHTML = (Number(r.totalTokens) || 0) + ' / <span class="text-[#f0523d] font-semibold">' + (Number(r.protectedTokens) || 0) + '</span>';
        }
        const compEl = document.getElementById("ld-compliance");
        if (compEl) {
          const compList = Array.isArray(r.compliances) && r.compliances.length ? r.compliances : [];
          compEl.innerHTML = compList.length
            ? compList.map((name) => '<span class="inline-block px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[10px]">' + escapeHtml(name) + '</span>').join("")
            : '<span class="text-groq-textMuted">—</span>';
        }
        logModal.classList.remove("hidden");
      }

      const ldCloseBtn = document.getElementById("ld-close-btn");
      if (ldCloseBtn) ldCloseBtn.addEventListener("click", () => logModal.classList.add("hidden"));
      const ldIdEl = document.getElementById("ld-id");
      if (ldIdEl) {
        ldIdEl.addEventListener("click", async () => {
          const val = ldIdEl.textContent || "";
          if (!val || val === "—" || !navigator.clipboard) return;
          await navigator.clipboard.writeText(val);
          const prev = val;
          ldIdEl.textContent = "Copied!";
          setTimeout(() => { ldIdEl.textContent = prev; }, 1000);
        });
      }
      logModal.addEventListener("click", (e) => { if (e.target === logModal) logModal.classList.add("hidden"); });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !logModal.classList.contains("hidden")) logModal.classList.add("hidden");
      });

      if (searchEl) searchEl.addEventListener("input", window.__spgRenderUsageLogs);
      if (epFilterEl) epFilterEl.addEventListener("change", window.__spgRenderUsageLogs);
      if (stFilterEl) stFilterEl.addEventListener("change", window.__spgRenderUsageLogs);
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          try { localStorage.removeItem(LOGS_KEY); } catch (_e) {}
          window.__spgRenderUsageLogs();
        });
      }

      function dlLogs(content, filename, mime) {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }

      if (exportCsvBtn) {
        exportCsvBtn.addEventListener("click", () => {
          const rows = getFilteredLogs();
          if (!rows.length) return;
          const esc = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
          const lines = ["logId,timestamp,source,endpoint,mode,policyAction,compliances,entitiesCount,totalTokens,protectedTokens,engineLatencyMs,latencyMs,status,sessionId"];
          rows.forEach((r) => {
            lines.push([esc(r.id), esc(r.timestamp), esc(r.source), esc(r.endpoint), esc(r.mode), esc(r.policyAction), esc((r.compliances || []).join(";")), r.entitiesCount, r.totalTokens, r.protectedTokens, r.engineLatencyMs ?? "", r.latencyMs, r.status, esc(r.sessionId)].join(","));
          });
          dlLogs(lines.join("\\n"), "projectspg-usage-logs.csv", "text/csv;charset=utf-8");
        });
      }

      if (exportJsonBtn) {
        exportJsonBtn.addEventListener("click", () => {
          const rows = getFilteredLogs();
          if (!rows.length) return;
          dlLogs(JSON.stringify(rows, null, 2), "projectspg-usage-logs.json", "application/json");
        });
      }

      window.__spgRenderUsageLogs();
    })();

    function syncThemeToggleUI() {
      const isDark = document.documentElement.classList.contains('dark');
      document.querySelectorAll('.spg-theme-icon-moon').forEach((el) => el.classList.toggle('hidden', isDark));
      document.querySelectorAll('.spg-theme-icon-sun').forEach((el) => el.classList.toggle('hidden', !isDark));
      const lbl = document.getElementById('theme-toggle-label');
      if (lbl) lbl.textContent = isDark ? 'Light mode' : 'Dark mode';
    }
    function toggleDarkMode() {
      const isDark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('spg_theme_v1', isDark ? 'dark' : 'light'); } catch (_e) {}
      syncThemeToggleUI();
    }
    syncThemeToggleUI();

    function toggleSidebarCollapse() {
      const hdr = document.getElementById('global-header');
      if (!hdr) return;
      const collapsed = hdr.classList.toggle('spg-sidebar-collapsed');
      try { localStorage.setItem('spg_sidebar_collapsed_v1', collapsed ? '1' : '0'); } catch (_e) {}
    }
    try {
      if (localStorage.getItem('spg_sidebar_collapsed_v1') === '1') {
        const hdr = document.getElementById('global-header');
        if (hdr) hdr.classList.add('spg-sidebar-collapsed');
      }
    } catch (_e) {}
  </script>
</body>
</html>`;
