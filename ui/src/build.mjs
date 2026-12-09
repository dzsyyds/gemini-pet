import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AVATAR_CSS,
  STATUS_LABELS,
  MAIN_SPRITE_MAP,
  CHIBI_SPRITE_MAP,
  renderMainGeminiImg,
  renderChibiImg,
} from './avatar.js';
import { buildMotionLabHtml } from './motion-lab-gen.js';
import { buildAssetAuditHtml } from './asset-audit-gen.js';
import { SENTINEL_BADGE_CSS } from './shared/sentinel-badges.js';
import { syncComposerVersionFile } from '../../scripts/composer-version.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UI_DIR = path.resolve(__dirname, '..');
const PLUGIN_ROOT = path.resolve(UI_DIR, '..');
const SPRITE_DIR = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'gemini');
const COMPACT_SPRITE_DIR = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'gemini_compact');

// Collect all referenced sprites and inline compact WebP data URIs for MCP App CSP
const neededFiles = new Set([
  ...Object.values(MAIN_SPRITE_MAP),
  ...Object.values(CHIBI_SPRITE_MAP),
  'pat.webp',
  'proud.webp',
  'edge_right_peek.webp',
]);

const spriteDataMap = {};
for (const rel of neededFiles) {
  const compact = path.join(COMPACT_SPRITE_DIR, rel);
  const full = fs.existsSync(compact) ? compact : path.join(SPRITE_DIR, rel);
  if (fs.existsSync(full)) {
    spriteDataMap[rel] = 'data:image/webp;base64,' + fs.readFileSync(full).toString('base64');
  }
}

// 1. Build single-file MCP App HTML (ui/app.html)
const bundled = await esbuild.build({
  entryPoints: [path.join(__dirname, 'panel.js')],
  bundle: true,
  minify: true,
  format: 'esm',
  write: false,
});

const jsCode = bundled.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');
const spritesJson = JSON.stringify(spriteDataMap).replace(/<\/script>/gi, '<\\/script>');

const appHtml = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Gemini 娘桌宠</title>
</head>
<body>
  <div id="app"></div>
  <script>window.__GEMINI_SPRITES__=${spritesJson};</script>
  <script type="module">${jsCode}</script>
</body>
</html>
`;
fs.writeFileSync(path.join(UI_DIR, 'app.html'), appHtml, 'utf8');

// 2. Build transparent floating desktop pet HTML (ui/desktop.html)
const desktopBundled = await esbuild.build({
  entryPoints: [path.join(__dirname, 'desktop.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  write: false,
});
const desktopRuntime = desktopBundled.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');

const desktopHtml = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <title>Gemini 娘桌宠</title>
  <style>
    ${AVATAR_CSS}
    ${SENTINEL_BADGE_CSS}
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: transparent !important;
      font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;
      user-select: none;
    }
    #stage {
      --pet-accent: #8FA2FF;
      --pet-accent-soft: rgba(143, 162, 255, 0.18);
      --pet-accent-ring: rgba(143, 162, 255, 0.45);
      --pet-accent-fg: #0f172a;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding: 6px;
      box-sizing: border-box;
      position: relative;
      transform-origin: bottom center;
      transition: transform 0.12s ease-out;
    }
    #stage.power-save .bubble,
    #stage.power-save .chat-panel,
    #stage.power-save .conf-card,
    #stage.idle-flat:not(:hover) .bubble,
    #stage.idle-flat:not(:hover) .conf-card {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      background: rgba(24, 24, 27, 0.96);
    }
    .bubble {
      max-width: 240px;
      background: rgba(24, 24, 27, 0.92);
      backdrop-filter: blur(16px) saturate(140%);
      -webkit-backdrop-filter: blur(16px) saturate(140%);
      color: #f4f4f5;
      border: 1px solid rgba(255, 255, 255, 0.10);
      border-radius: 12px;
      padding: 7px 12px;
      margin-bottom: 10px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 8px 20px -6px rgba(0, 0, 0, 0.55);
      cursor: pointer;
    }
    #stage.is-dragging .bubble { cursor: grabbing; }
    .bubble.approval-warn {
      border-color: rgba(245, 158, 11, 0.36);
      background: rgba(24, 24, 27, 0.95);
      cursor: pointer;
    }
    .bhead { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 4px; }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      font-weight: 500;
      color: #a1a1aa;
    }
    .pill-dot {
      width: 5px;
      height: 5px;
      border-radius: 999px;
      background: var(--pet-accent);
      flex-shrink: 0;
    }
    .bhead-right {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .subcount { font-size: 10.5px; color: #71717a; }
    .bclose {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      padding: 0;
      border: none;
      border-radius: 999px;
      background: transparent;
      color: #a1a1aa;
      font-size: 12px;
      line-height: 1;
      cursor: pointer;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.14s ease, color 0.14s ease, background-color 0.14s ease;
    }
    .bubble:hover .bclose {
      opacity: 0.78;
      pointer-events: auto;
    }
    .bubble .bclose:hover {
      opacity: 1;
      color: #ffffff;
      background: rgba(255, 255, 255, 0.12);
    }
    .btext {
      font-size: 12.5px;
      font-weight: 450;
      line-height: 1.45;
      letter-spacing: 0.2px;
      color: #f4f4f5;
      cursor: pointer;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
      word-break: break-word;
      overflow-wrap: anywhere;
    }
    .bubble:hover .btext {
      -webkit-line-clamp: unset;
      overflow: visible;
    }
    .bpraise { font-size: 11px; color: #a1a1aa; margin-top: 4px; line-height: 1.4; }
    .chat-panel {
      display: flex;
      flex-direction: column;
      background: rgba(24, 24, 27, 0.94);
      color: #f4f4f5;
      backdrop-filter: blur(18px) saturate(140%);
      -webkit-backdrop-filter: blur(18px) saturate(140%);
      border: 1px solid rgba(255, 255, 255, 0.10);
      border-radius: 16px;
      padding: 12px 14px;
      margin-bottom: 6px;
      box-sizing: border-box;
      position: relative;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 12px 28px -8px rgba(0, 0, 0, 0.55);
    }
    .chat-head {
      display: flex;
      align-items: center;
      gap: 6px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      font-size: 11px;
    }
    .chat-badge {
      color: #F2F4FB;
      font-size: 12px;
      font-weight: 600;
      flex-shrink: 0;
    }
    .chat-aff {
      color: #a1a1aa;
      font-size: 11px;
      font-weight: 400;
      flex-shrink: 0;
    }
    .chat-sess {
      flex: 1;
      min-width: 0;
      background: rgba(255, 255, 255, 0.05);
      color: #EEF0F8;
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 10px;
      font-size: 11px;
      padding: 2px 6px;
      outline: none;
    }
    .cbtn {
      width: 22px;
      height: 22px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: #EEF0F8;
      opacity: 0.5;
      border-radius: 999px;
      font-size: 13px;
      padding: 0;
      cursor: pointer;
      transition: opacity 0.15s ease, background 0.15s ease;
    }
    .cbtn:hover { opacity: 0.95; background: rgba(255, 255, 255, 0.08); }
    .chat-log {
      flex: 1;
      overflow-y: auto;
      padding: 10px 2px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 12.5px;
      line-height: 1.55;
      color: #EEF0F8;
      user-select: text;
    }
    .chat-empty {
      color: rgba(226, 232, 248, 0.52);
      font-size: 12px;
      text-align: center;
      margin: auto 8px;
    }
    .chat-msg {
      padding: 6px 10px;
      border-radius: 12px;
      max-width: 88%;
      word-break: break-word;
    }
    .chat-msg.me {
      align-self: flex-end;
      background: var(--pet-accent-soft);
      border: 1px solid var(--pet-accent-ring);
      color: #F3F5FB;
    }
    .chat-msg.pet {
      align-self: flex-start;
      background: rgba(255, 255, 255, 0.05);
      color: #EEF0F8;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .chat-foot {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 36px;
      padding: 0 5px 0 11px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.09);
      box-sizing: border-box;
      transition: border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .chat-foot:focus-within {
      border-color: var(--pet-accent-ring);
      box-shadow: 0 0 0 2px var(--pet-accent-soft);
    }
    .chat-input {
      flex: 1;
      min-width: 0;
      height: 100%;
      background: transparent;
      color: #EEF0F8;
      border: none;
      padding: 0;
      font-size: 12.5px;
      outline: none;
    }
    .chat-input::placeholder { color: rgba(226, 232, 248, 0.38); }
    .chat-send {
      width: 26px;
      height: 26px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--pet-accent);
      color: var(--pet-accent-fg);
      border: none;
      border-radius: 7px;
      padding: 0;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .chat-send:disabled { opacity: 0.45; cursor: default; }
    .chat-resize {
      position: absolute;
      right: 2px;
      top: 2px;
      font-size: 10px;
      color: #a1a1aa;
      cursor: nesw-resize;
      padding: 2px;
      line-height: 1;
    }
    .approval-stack {
      display: flex;
      flex-direction: column-reverse;
      gap: 6px;
      width: 304px;
      margin-bottom: 6px;
    }
    .conf-card {
      background: rgba(24, 24, 27, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #f4f4f5;
      border: 1px solid rgba(255, 255, 255, 0.10);
      border-radius: 12px;
      padding: 8px 10px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 8px 20px -6px rgba(0, 0, 0, 0.55);
      cursor: pointer;
      transition: border-color 140ms ease, background-color 140ms ease;
    }
    .conf-card:hover {
      border-color: rgba(255, 255, 255, 0.22);
      background: rgba(28, 28, 32, 0.96);
    }
    .conf-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 10.5px;
      margin-bottom: 3px;
    }
    .conf-proj {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      font-weight: 600;
      color: #f4f4f5;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .conf-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      flex-shrink: 0;
    }
    .conf-right {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
      font-variant-numeric: tabular-nums;
    }
    .conf-kind {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 9.5px;
      font-weight: 600;
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(245, 158, 11, 0.14);
      color: #fbbf24;
      border: 1px solid rgba(245, 158, 11, 0.24);
    }
    .conf-kind svg {
      width: 10px;
      height: 10px;
      flex-shrink: 0;
    }
    .conf-kind.plan {
      background: rgba(161, 161, 170, 0.14);
      color: #f4f4f5;
      border-color: rgba(255, 255, 255, 0.14);
    }
    .conf-kind.done {
      background: rgba(34, 197, 94, 0.14);
      color: #86efac;
      border-color: rgba(34, 197, 94, 0.24);
    }
    .conf-kind.risk {
      background: rgba(248, 113, 113, 0.16);
      color: #FCA5A5;
      border-color: rgba(248, 113, 113, 0.34);
    }
    .conf-card.conf-risk-high {
      border-color: rgba(248, 113, 113, 0.36);
    }
    .conf-time { font-size: 9.5px; color: #71717a; }
    .conf-dismiss {
      background: transparent;
      border: none;
      color: #71717a;
      cursor: pointer;
      font-size: 12px;
      padding: 0 3px;
      line-height: 1;
      transition: color 140ms ease;
    }
    .conf-dismiss:hover { color: #f4f4f5; }
    .conf-sum {
      font-size: 11px;
      line-height: 1.4;
      color: #a1a1aa;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .conf-actions { display: flex; gap: 6px; margin-top: 6px; }
    .conf-act {
      border-radius: 7px;
      font-size: 10.5px;
      font-weight: 600;
      padding: 3px 10px;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.08);
      color: #e4e4e7;
      border: 1px solid rgba(255, 255, 255, 0.16);
      transition: background-color 140ms ease, border-color 140ms ease, opacity 140ms ease;
    }
    .conf-act:hover:not(:disabled) { background: rgba(255, 255, 255, 0.14); }
    .conf-act:disabled { opacity: 0.5; cursor: default; }
    .conf-act.allow {
      background: rgba(34, 197, 94, 0.18);
      color: #86efac;
      border: 1px solid rgba(34, 197, 94, 0.34);
    }
    .conf-act.allow:hover:not(:disabled) { background: rgba(34, 197, 94, 0.28); }
    .conf-act.allow.is-cooling { opacity: 0.55; cursor: wait; }
    .conf-act.allow.is-armed {
      background: rgba(245, 158, 11, 0.22);
      color: #fbbf24;
      border-color: rgba(245, 158, 11, 0.45);
    }
    .conf-act.reject {
      background: rgba(239, 68, 68, 0.16);
      color: #fca5a5;
      border: 1px solid rgba(239, 68, 68, 0.32);
    }
    .conf-act.reject:hover:not(:disabled) { background: rgba(239, 68, 68, 0.26); }
    .conf-overflow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10px;
      color: #d4d4d8;
      background: rgba(24, 24, 27, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      padding: 3px 10px;
    }
    .desk-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 7px;
      padding-top: 5px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .desk-chip {
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.06);
      color: #f4f4f5;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 500;
      padding: 3px 9px;
      cursor: pointer;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
      transition: background-color 0.14s ease, border-color 0.14s ease, transform 0.12s ease;
    }
    .desk-chip:hover {
      background: rgba(255, 255, 255, 0.14);
      border-color: rgba(255, 255, 255, 0.28);
      color: #ffffff;
      transform: translateY(-1px);
    }
    .pets-row { display: flex; align-items: flex-end; justify-content: center; gap: 4px; }
    .main-wrap { position: relative; width: 175px; height: 202px; cursor: grab; }
    .pet-anim-stage {
      position: relative;
      width: 100%;
      height: 100%;
      z-index: 1;
      transform-origin: center bottom;
    }
    #stage.is-dragging,
    #stage.is-dragging .main-wrap,
    .main-wrap.is-dragging { cursor: grabbing !important; }
    .pet-contact-shadow {
      position: absolute;
      left: 50%;
      bottom: 8px;
      width: 88px;
      height: 15px;
      margin-left: -44px;
      border-radius: 999px;
      background: radial-gradient(ellipse at center, rgba(10, 12, 22, 0.36) 0%, rgba(10, 12, 22, 0.15) 48%, transparent 74%);
      filter: blur(1.8px);
      pointer-events: none;
      z-index: 0;
      opacity: 0.9;
      transform: translate3d(0, 0, 0) scale(1);
      transform-origin: center center;
      transition: opacity 0.18s ease, transform 0.18s ease;
    }
    .main-wrap.is-dragging .pet-contact-shadow {
      opacity: 0.12;
      transform: translate3d(0, 14px, 0) scale(0.42);
    }
    .main-wrap.is-landing .pet-contact-shadow {
      animation: petShadowLand 0.38s cubic-bezier(0.22, 1, 0.36, 1) 1;
    }
    @keyframes petShadowLand {
      0% { opacity: 0.16; transform: translate3d(0, 10px, 0) scale(0.48); }
      28% { opacity: 0.96; transform: translate3d(0, 0, 0) scale(1.12, 0.96); }
      62% { opacity: 0.78; transform: translate3d(0, 0, 0) scale(0.92, 1.02); }
      100% { opacity: 0.9; transform: translate3d(0, 0, 0) scale(1); }
    }
    .gp-mavatar-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0;
      z-index: 1;
      transition: opacity 120ms ease;
    }
    .gp-mavatar-canvas.is-active { opacity: 1; }
    .gp-mavatar-canvas[data-variant="grab_nape"] {
      transform-origin: 50% 8%;
      transform: scale(1.0625);
      transition: none !important;
    }
    .pet-bongo-sheet {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0;
      z-index: 2;
      transform-origin: 50% 100%;
      transition: opacity 120ms ease;
    }
    .pet-bongo-sheet.is-active {
      opacity: 1;
      animation: gpSheetIdleBreath 3.0s ease-in-out infinite;
    }
    .pet-bongo-sheet.is-static { animation: none !important; }
    @keyframes gpSheetIdleBreath {
      0%, 100% { transform: scaleY(1); }
      50% { transform: scaleY(1.012); }
    }
    .pet-anim-stage > :not(.gp-mavatar-canvas):not(.pet-bongo-sheet) {
      position: relative;
      z-index: 1;
      transition: opacity 120ms ease;
    }
    .main-wrap.has-mavatar .pet-anim-stage > :not(.gp-mavatar-canvas):not(.pet-bongo-sheet) { opacity: 0 !important; }
    .main-wrap.has-mavatar.is-dragging .pet-anim-stage > :not(.gp-mavatar-canvas):not(.pet-bongo-sheet) { transition: none !important; opacity: 0 !important; }
    .main-wrap.has-bongo-sheet .pet-anim-stage > :not(.pet-bongo-sheet) { opacity: 0 !important; }
    .main-wrap.is-dragging .pet-bongo-sheet { transition: none !important; opacity: 0 !important; }
    .chibis { display: flex; align-items: flex-end; gap: 4px; max-width: 240px; flex-wrap: wrap; }
    .chibi { display: flex; flex-direction: column; align-items: center; width: 82px; }
    .chibi-bubble {
      font-size: 9.5px;
      line-height: 1.25;
      background: rgba(24, 24, 27, 0.92);
      color: #e4e4e7;
      border: 1px solid rgba(255, 255, 255, 0.10);
      border-radius: 8px;
      padding: 2px 6px;
      text-align: center;
      max-width: 92px;
      word-break: break-word;
      margin-bottom: 3px;
    }
    .chibi-svg { width: 66px; height: 76px; }
    .chibi-tag {
      font-size: 9.5px;
      color: #d4d4d8;
      background: rgba(24, 24, 27, 0.88);
      border: 1px solid rgba(255, 255, 255, 0.10);
      padding: 1px 6px;
      border-radius: 999px;
      max-width: 78px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <div id="stage"></div>
  <script>${desktopRuntime}</script>
</body>
</html>
`;

fs.writeFileSync(path.join(UI_DIR, 'desktop.html'), desktopHtml, 'utf8');

// 3. Sync single-source COMPOSER_VERSION & bundle Antigravity composer injector (ui/composer-bundle.js)
const composerVersion = syncComposerVersionFile(PLUGIN_ROOT);
await esbuild.build({
  entryPoints: [path.join(__dirname, 'composer', 'index.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  outfile: path.join(UI_DIR, 'composer-bundle.js'),
});

// 4. Build offline motion debug page (ui/motion-lab.html)
const motionLabHtml = buildMotionLabHtml();
fs.writeFileSync(path.join(UI_DIR, 'motion-lab.html'), motionLabHtml, 'utf8');

// 5. Build offline asset & action audit page (ui/asset-audit.html)
const assetAuditHtml = buildAssetAuditHtml();
fs.writeFileSync(path.join(UI_DIR, 'asset-audit.html'), assetAuditHtml, 'utf8');

console.log('Built ui/app.html (' + Buffer.byteLength(appHtml, 'utf8') + ' bytes), ui/desktop.html, ui/motion-lab.html, ui/asset-audit.html, and ui/composer-bundle.js (COMPOSER_VERSION=' + composerVersion + ')');
