# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users**: Open-source anime desktop pet enthusiasts, creator/modding community members, and developers using Antigravity on Windows who want an expressive AI coding companion.
- **Job to be done**: Stay aware of active AI agents, subagents, and background confirmation prompts across multiple IDE sessions without losing flow, while enjoying an expressive, customizable, interactive character companion on both the IDE composer edge and the Windows desktop.

## Product Purpose

`gemini-pet` (`Gemini 娘桌宠`) is an open-source Antigravity plugin and Windows desktop companion that combines real-time coding-agent state awareness with zero-input ambient AI companionship and extensible character customization. Success means the companion feels alive and genuinely expressive (character personality, skins/mods, voice and physical interaction) while delivering reliable, zero-clutter developer utility (multi-window approval resolution, status narration, and low resource overhead).

## Positioning

Unlike standalone desktop pets that lack developer workflow awareness, or utilitarian coding-agent monitors that rely on static status indicators, `gemini-pet` unifies **dual-surface rendering** (Antigravity composer-edge widget + Windows transparent top-most WebView2 pet), **cross-window confirmation & plan-review action passthrough**, **zero-input ambient AI reactions with one-tap follow-up chips**, and a **hot-swappable community skin/mod structure**—while keeping CPU/memory overhead minimal and privacy local-first.

## Operating Context

- **Product scope**: Covers the entire `gemini-pet` product surface—Antigravity composer-edge widget, Windows desktop floating companion window, embedded controls inside Antigravity Settings (`Appearance` / `General`), future MCP interactive panels, and project showcase/documentation surfaces.
- **Runtime architecture**:
  - Local state hub (`hub/state-hub.mjs` on `127.0.0.1:47921`) unifying hooks (`hooks/hook-bridge.mjs`), read-only incremental `transcript.jsonl` parsing (`hub/transcript-parser.mjs`), multi-window CDP bridge (`hub/cdp-composer.mjs` on port `9000`), and local SSE streaming (`/events`).
  - Frontend surfaces built with `esbuild` (`npm run build` via `ui/src/build.mjs`) into `ui/desktop.html`, `ui/app.html`, and `ui/composer-bundle.js`.
  - Windows floating host (`win32/Program.cs`, .NET 8 + WebView2, `PerMonitorV2` multi-monitor DPI support) plus local authenticated mobile bridge (`docs/MOBILE_BRIDGE.md`) for companion handoff (`antigravity_phone_chat`).
- **Distribution & installation**: Open-source GitHub repository (`dzsyyds/gemini-pet`) with Windows one-line Release installer (`scripts/install.ps1` with SHA-256 verification) and source build workflow.

## Capabilities and Constraints

- **Confirmed core capabilities**:
  - Dual display modes (`in_app`, `desktop`, `both`) controlled from Antigravity Settings (`Appearance` / `General` bottom section) and headless MCP tool `configure_gemini_pet`—**no standalone IDE sidebar panel**.
  - Zero-input ambient AI companion (`hub/ambient-brain.mjs`) with cooldowns, daily cap, generation-ID preemption, semantic deduplication, `say: null` silence option, and 1–2 optional follow-up chips; plus streaming chat (`hub/chat-brain.mjs`, Gemini & OpenAI-compatible/Ollama via `hub/proxy-fetch.mjs` Windows system proxy passthrough) and local LRU memory (up to 30 facts).
  - Cross-session / multi-window confirmation stack (`hub/confirmation-store.mjs`) supporting `approval`, `plan_review`, and `turn_done`, with foreground suppression, direct Allow/Reject or Proceed passthrough via CDP, and Antimetro auto-compact awareness.
  - Physical drag/dangle interaction (5-layer rig), Q-version subagent synchronization across skins, hot-swappable `skin.json` skins (`assets/sprites/skins/`), Web Audio synthesized sound effects (`ui/src/sound.js`), and on-demand screen inspection (`/vision`).
- **Binding technical, privacy, and legal constraints**:
  - **Lightweight & zero-intrusion**: Maintain low idle CPU/memory usage; never install global keyboard hooks (`SetWindowsHookEx`) to avoid antivirus/anti-cheat conflicts; automatically hide and sleep when blacklisted fullscreen games run; rely on `GetLastInputInfo` + `GetTickCount64` for AFK detection.
  - **Local-first security & privacy**: Local HTTP/SSE hub binds only to `127.0.0.1`, requires `hub.token` (`X-Gemini-Pet-Token` / `?token=`), enforces strict `Host`/`Origin` checks with no wildcard CORS, redacts API keys in snapshots, and never uploads user source code or browser URLs/titles.
  - **Dual licensing boundary**: Code is `MIT`; existing character sprites (`assets/sprites/**`, derived from `lokicorvus/crosspet`) are `CC BY-NC-SA 4.0` (**strictly non-commercial**).
- **Explicitly undecided product decisions**:
  - Expansion beyond Antigravity to aggregate external coding agents (e.g., Claude Code, Codex CLI, Cursor) is undecided and open for future roadmap selection.
  - Voice/TTS, Lip-Sync, Live2D/VRM optional renderers, and packaged `.petpack` community mod format are candidate expansion areas, not yet committed specifications.

## Brand Commitments

- **Name**: `Gemini 娘桌宠` (`gemini-pet`).
- **Character & creator ecosystem**: Expressive anime cat-ear companion identity (`assets/logo.svg`, `assets/sprites/`) with open community extensibility via hot-swappable skins (`skin.json`).
- **Voice & language**: Primary language is Simplified Chinese (`zh-CN`), with English labels/terminology compatible for technical controls and open-source contributors.

## Evidence on Hand

- **Live demos & media assets**:
  - `assets/demo/rig-skins.gif` (5-layer drag rig and hot-swappable skins)
  - `assets/demo/ambient-ai.gif` (zero-input ambient AI bubble and follow-up chips)
  - `assets/demo/approval-stack.gif` (cross-session stacked approval cards)
  - `assets/demo/skins-gallery.png` (built-in skin catalog overview)
- **Product & protocol documentation**:
  - `README.md` (installation, feature overview, `skin.json` spec, license boundary)
  - `docs/MOBILE_BRIDGE.md` (local HTTP + SSE mobile bridge contract)
  - `skills/gemini-pet/SKILL.md` (architecture and operational guardrails)
- **Automated verification**:
  - `test/*.test.mjs` (`npm test` automated unit & security integration suite)
- **Recorded absences (do not fabricate)**:
  - No third-party user testimonials, customer logos, or published performance/adoption benchmarks exist yet.
  - No commercial artwork license exists for the bundled `CC BY-NC-SA 4.0` sprites.

## Product Principles

1. **Equal craft in personality and utility**: Character expressiveness (animation, customization, voice/interaction) and real coding-agent assistance carry equal weight—never sacrifice one into a shallow gimmick for the other.
2. **Zero-intrusion by default**: Respect the user's focus, system resources, games, and privacy; stay quiet during active foreground work and avoid heavy hooks or unsolicited noise.
3. **Zero-input first, chat on demand**: Surface timely, natural moments and one-tap actions without forcing users to open a chat box or type to feel companionship.
4. **Open creator extensibility**: Keep skins, behaviors, and future mod formats transparent, file-based, and easy for the community to build and share without touching core code.
5. **Single-source reliability across surfaces**: Keep IDE-embedded, desktop, settings, and mobile-bridge experiences consistent in state and behavior while strictly respecting local security boundaries.

## Accessibility & Inclusion

- Primary UI copy and prompts target Simplified Chinese (`zh-CN`) with English technical labels tolerated/compatible; full bilingual i18n is not currently mandated.
- Windows multi-monitor heterogeneous DPI scaling (`PerMonitorV2`) and negative secondary-monitor coordinates must remain supported so the companion stays reachable and legible across display setups.
