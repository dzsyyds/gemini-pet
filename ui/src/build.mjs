import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AVATAR_CSS } from './avatar.js';
import { COMPOSER_CSS } from './composer/styles.js';
import { buildMotionLabHtml } from './motion-lab-gen.js';
import { buildAssetAuditHtml } from './asset-audit-gen.js';
import { SENTINEL_BADGE_CSS } from './shared/sentinel-badges.js';
import { syncComposerVersionFile } from '../../scripts/composer-version.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UI_DIR = path.resolve(__dirname, '..');
const PLUGIN_ROOT = path.resolve(UI_DIR, '..');
const BUILD_DEV_TOOLS = process.argv.includes('--dev-tools');

// 1. Build transparent floating desktop pet HTML (ui/desktop.html)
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
      background: rgba(27, 28, 31, 0.96);
    }
    .bubble {
      max-width: 244px;
      background: rgba(27, 28, 31, 0.96);
      backdrop-filter: blur(16px) saturate(135%);
      -webkit-backdrop-filter: blur(16px) saturate(135%);
      color: #e3e3e3;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 8px 13px;
      margin-bottom: 10px;
      box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.24);
      cursor: pointer;
    }
    #stage.is-dragging .bubble { cursor: grabbing; }
    .bubble.approval-warn {
      border-color: rgba(253, 214, 99, 0.36);
      background: rgba(27, 28, 31, 0.98);
      cursor: pointer;
    }
    .bhead { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 4px; }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      font-weight: 500;
      color: #9aa0a6;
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
    .subcount { font-size: 10.5px; color: #9aa0a6; }
    .bclose {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      padding: 0;
      border: none;
      border-radius: 999px;
      background: transparent;
      color: #9aa0a6;
      font-size: 13px;
      line-height: 1;
      cursor: pointer;
      opacity: 0;
      pointer-events: none;
      transition: opacity 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1);
    }
    .bubble:hover .bclose {
      opacity: 0.82;
      pointer-events: auto;
    }
    .bubble .bclose:hover {
      opacity: 1;
      color: #e3e3e3;
      background: rgba(255, 255, 255, 0.12);
    }
    .btext {
      font-size: 12.5px;
      font-weight: 450;
      line-height: 1.45;
      letter-spacing: 0.1px;
      color: #e3e3e3;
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
    .bpraise { font-size: 11px; color: #9aa0a6; margin-top: 4px; line-height: 1.4; }
    .chat-panel {
      display: flex;
      flex-direction: column;
      background: rgba(27, 28, 31, 0.96);
      color: #e3e3e3;
      backdrop-filter: blur(18px) saturate(135%);
      -webkit-backdrop-filter: blur(18px) saturate(135%);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 20px;
      padding: 13px 14px;
      margin-bottom: 6px;
      box-sizing: border-box;
      position: relative;
      box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.24);
    }
    .chat-head {
      display: flex;
      align-items: center;
      gap: 6px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      font-size: 11px;
    }
    .chat-badge {
      color: #e3e3e3;
      font-size: 12px;
      font-weight: 600;
      flex-shrink: 0;
    }
    .chat-aff {
      color: #9aa0a6;
      font-size: 11px;
      font-weight: 400;
      flex-shrink: 0;
    }
    .chat-sess {
      flex: 1;
      min-width: 0;
      background: #24262b;
      color: #e3e3e3;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 999px;
      font-size: 11px;
      padding: 2px 8px;
      outline: none;
    }
    .cbtn {
      width: 24px;
      height: 24px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: #9aa0a6;
      border-radius: 999px;
      font-size: 13px;
      padding: 0;
      cursor: pointer;
      transition: color 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1);
    }
    .cbtn:hover { color: #e3e3e3; background: rgba(255, 255, 255, 0.08); }
    .chat-log {
      flex: 1;
      overflow-y: auto;
      padding: 10px 2px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 12.5px;
      line-height: 1.55;
      color: #e3e3e3;
      user-select: text;
    }
    .chat-empty {
      color: #9aa0a6;
      font-size: 12px;
      text-align: center;
      margin: auto 8px;
    }
    .chat-msg {
      padding: 7px 11px;
      border-radius: 14px;
      max-width: 88%;
      word-break: break-word;
    }
    .chat-msg.me {
      align-self: flex-end;
      background: var(--pet-accent-soft);
      border: 1px solid transparent;
      color: #e3e3e3;
      border-bottom-right-radius: 4px;
    }
    .chat-msg.pet {
      align-self: flex-start;
      background: #24262b;
      color: #e3e3e3;
      border: none;
      border-bottom-left-radius: 4px;
    }
    .chat-foot {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 38px;
      padding: 0 5px 0 14px;
      border-radius: 999px;
      background: #131314;
      border: 1px solid rgba(255, 255, 255, 0.10);
      box-sizing: border-box;
      transition: border-color 150ms cubic-bezier(0.2, 0, 0, 1);
    }
    .chat-foot:focus-within {
      border-color: var(--pet-accent-ring);
      box-shadow: none;
    }
    .chat-input {
      flex: 1;
      min-width: 0;
      height: 100%;
      background: transparent;
      color: #e3e3e3;
      border: none;
      padding: 0;
      font-size: 12.5px;
      outline: none;
      box-shadow: none;
    }
    .chat-input:focus {
      outline: none;
      box-shadow: none;
    }
    .chat-input::placeholder { color: #9aa0a6; }
    .chat-send {
      width: 28px;
      height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--pet-accent);
      color: var(--pet-accent-fg);
      border: none;
      border-radius: 999px;
      padding: 0;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      transition: filter 140ms cubic-bezier(0.2, 0, 0, 1), opacity 140ms cubic-bezier(0.2, 0, 0, 1);
    }
    .chat-send:disabled { opacity: 0.45; cursor: default; }
    .chat-resize {
      position: absolute;
      right: 4px;
      top: 4px;
      font-size: 10px;
      color: #9aa0a6;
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
      background: rgba(27, 28, 31, 0.96);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #e3e3e3;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 10px 12px;
      box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.24);
      cursor: pointer;
      transition: border-color 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1);
    }
    .conf-card:hover {
      border-color: rgba(255, 255, 255, 0.16);
      background: rgba(32, 33, 37, 0.98);
    }
    .conf-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 10.5px;
      margin-bottom: 4px;
    }
    .conf-proj {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      font-weight: 600;
      color: #e3e3e3;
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
      font-size: 10px;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(253, 214, 99, 0.14);
      color: #fdd663;
      border: 1px solid transparent;
    }
    .conf-kind svg {
      width: 10px;
      height: 10px;
      flex-shrink: 0;
    }
    .conf-kind.plan {
      background: rgba(143, 162, 255, 0.16);
      color: #e3e3e3;
      border-color: transparent;
    }
    .conf-kind.done {
      background: rgba(129, 201, 149, 0.16);
      color: #81c995;
      border-color: transparent;
    }
    .conf-kind.risk {
      background: rgba(242, 139, 130, 0.16);
      color: #f28b82;
      border-color: transparent;
    }
    .conf-card.conf-risk-high {
      border-color: rgba(242, 139, 130, 0.36);
    }
    .conf-time { font-size: 10px; color: #9aa0a6; }
    .conf-dismiss {
      background: transparent;
      border: none;
      color: #9aa0a6;
      cursor: pointer;
      font-size: 13px;
      padding: 0 3px;
      line-height: 1;
      transition: color 140ms cubic-bezier(0.2, 0, 0, 1);
    }
    .conf-dismiss:hover { color: #e3e3e3; }
    .conf-sum {
      font-size: 11.5px;
      line-height: 1.42;
      color: #c4c7c5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      white-space: normal;
      word-break: break-word;
    }
    .conf-actions { display: flex; gap: 6px; margin-top: 8px; }
    .conf-act {
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      padding: 4px 12px;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.07);
      color: #e3e3e3;
      border: 1px solid transparent;
      transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1), opacity 140ms cubic-bezier(0.2, 0, 0, 1);
    }
    .conf-act:hover:not(:disabled) { background: rgba(255, 255, 255, 0.13); }
    .conf-act:disabled { opacity: 0.5; cursor: default; }
    .conf-act.allow {
      background: rgba(129, 201, 149, 0.16);
      color: #81c995;
      border-color: transparent;
    }
    .conf-act.allow:hover:not(:disabled) { background: rgba(129, 201, 149, 0.25); }
    .conf-act.allow.is-cooling { opacity: 0.55; cursor: wait; }
    .conf-act.allow.is-armed {
      background: rgba(253, 214, 99, 0.18);
      color: #fdd663;
      border-color: rgba(253, 214, 99, 0.36);
    }
    .conf-act.reject {
      background: rgba(242, 139, 130, 0.16);
      color: #f28b82;
      border-color: transparent;
    }
    .conf-act.reject:hover:not(:disabled) { background: rgba(242, 139, 130, 0.25); }
    .conf-overflow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10.5px;
      color: #c4c7c5;
      background: rgba(27, 28, 31, 0.96);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 999px;
      padding: 4px 12px;
    }
    .desk-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 7px;
      padding-top: 6px;
      border-top: 1px solid rgba(255, 255, 255, 0.07);
    }
    .desk-chip {
      border: 1px solid transparent;
      background: #24262b;
      color: #e3e3e3;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 500;
      padding: 4px 10px;
      cursor: pointer;
      transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1);
    }
    .desk-chip:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.14);
      color: #ffffff;
      transform: translateY(-1px);
    }
    .conf-act:focus-visible,
    .conf-dismiss:focus-visible,
    .desk-chip:focus-visible,
    .cbtn:focus-visible,
    .chat-send:focus-visible,
    .bclose:focus-visible {
      outline: 2px solid var(--pet-accent);
      outline-offset: 2px;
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
      background: rgba(27, 28, 31, 0.96);
      color: #e3e3e3;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 2px 7px;
      text-align: center;
      max-width: 92px;
      word-break: break-word;
      margin-bottom: 3px;
    }
    .chibi-svg { width: 66px; height: 76px; }
    .chibi-tag {
      font-size: 9.5px;
      color: #c4c7c5;
      background: rgba(27, 28, 31, 0.94);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 1px 7px;
      border-radius: 999px;
      max-width: 78px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    @media (prefers-reduced-motion: reduce) {
      #stage, #stage * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
    @media (forced-colors: active) {
      .bubble, .chat-panel, .conf-card, .conf-overflow {
        border: 1px solid CanvasText;
      }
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

// 2. Sync single-source COMPOSER_VERSION & bundle Antigravity composer injector (ui/composer-bundle.js)
const composerVersion = syncComposerVersionFile(PLUGIN_ROOT);
await esbuild.build({
  entryPoints: [path.join(__dirname, 'composer', 'index.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  outfile: path.join(UI_DIR, 'composer-bundle.js'),
});

// 3. Build standalone local Settings & Runtime Diagnostics page (ui/settings.html)
const settingsBundled = await esbuild.build({
  entryPoints: [path.join(__dirname, 'settings-page.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  write: false,
});
const settingsRuntime = settingsBundled.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');
const settingsHtml = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Gemini 娘桌宠 · 设置与运行态诊断</title>
  <style>
    ${COMPOSER_CSS}
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background: #141518;
      color: #e3e3e3;
      font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;
    }
    #gp-local-app {
      max-width: 680px;
      margin: 0 auto;
      padding: 16px 16px 28px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .gp-diag-card, .gp-auth-card {
      background: rgba(27, 28, 31, 0.96);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      padding: 14px 16px;
      box-shadow: 0 8px 24px -10px rgba(0, 0, 0, 0.5);
    }
    .gp-diag-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
    }
    .gp-diag-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .gp-diag-title {
      font-size: 14px;
      font-weight: 600;
      color: #f1f3f4;
    }
    .gp-ver {
      font-size: 11px;
      color: #9aa0a6;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 999px;
      padding: 1px 7px;
    }
    .gp-diag-actions {
      display: flex;
      gap: 6px;
    }
    .gp-btn {
      appearance: none;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.06);
      color: #e3e3e3;
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 12px;
      cursor: pointer;
    }
    .gp-btn:hover { background: rgba(255, 255, 255, 0.11); }
    .gp-btn.primary {
      background: #8fa2ff;
      color: #0f172a;
      border-color: transparent;
      font-weight: 600;
    }
    .gp-diag-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .gp-stat {
      background: rgba(255, 255, 255, 0.035);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 10px;
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .gp-stat-label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: #9aa0a6;
    }
    .gp-stat-val {
      font-size: 12.5px;
      font-weight: 500;
      color: #e8eaed;
      word-break: break-word;
    }
    .gp-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      display: inline-block;
      flex-shrink: 0;
    }
    .gp-dot.ok { background: #6ee7b7; }
    .gp-dot.warn { background: #fcd34d; }
    .gp-dot.err { background: #fca5a5; }
    .gp-dot.muted { background: #6b7280; }
    .gp-diag-banner {
      margin-top: 10px;
      padding: 8px 10px;
      border-radius: 9px;
      background: rgba(252, 211, 77, 0.09);
      border: 1px solid rgba(252, 211, 77, 0.28);
      color: #fde68a;
      font-size: 11.5px;
      line-height: 1.5;
    }
    .gp-diag-banner code {
      background: rgba(0, 0, 0, 0.28);
      padding: 1px 5px;
      border-radius: 4px;
      font-family: Consolas, monospace;
    }
    .gp-diag-err {
      margin-top: 8px;
      font-size: 11.5px;
      color: #fca5a5;
    }
    .gp-auth-card h3 { margin: 0 0 6px; font-size: 13.5px; color: #f1f3f4; }
    .gp-auth-card p { margin: 0 0 10px; font-size: 12px; color: #9aa0a6; line-height: 1.5; }
    .gp-auth-row { display: flex; gap: 8px; }
    .gp-auth-row input {
      flex: 1;
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 8px;
      padding: 6px 10px;
      color: #e8eaed;
      font-size: 12px;
      font-family: Consolas, monospace;
    }
    .gp-auth-err { margin-top: 6px; font-size: 11.5px; color: #fca5a5; min-height: 16px; }
    #gp-settings-mount > * {
      margin: 0 !important;
      width: 100% !important;
      max-width: none !important;
      border-radius: 14px;
    }
    .gp-toast {
      position: fixed;
      right: 16px;
      bottom: 16px;
      background: rgba(30, 32, 36, 0.96);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #e8eaed;
      border-radius: 10px;
      padding: 8px 12px;
      font-size: 12px;
      opacity: 0;
      transform: translateY(8px);
      pointer-events: none;
      transition: opacity 0.16s ease, transform 0.16s ease;
    }
    .gp-toast.show { opacity: 1; transform: translateY(0); }
    .gp-toast.is-err { border-color: rgba(252, 165, 165, 0.45); color: #fecaca; }
    @media (max-width: 520px) {
      .gp-diag-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div id="gp-local-app">
    <section id="gp-diag-card" class="gp-diag-card"></section>
    <section id="gp-auth-gate" class="gp-auth-card" style="display:none;">
      <h3>需要本地令牌鉴权</h3>
      <p>从桌宠右键菜单「打开设置 / 运行态诊断」打开可自动鉴权。若在外部浏览器中访问，请粘贴本机 <code>hub.token</code> 内容：</p>
      <div class="gp-auth-row">
        <input id="gp-auth-input" type="password" placeholder="粘贴 hub.token..." autocomplete="off" />
        <button id="gp-auth-submit" type="button" class="gp-btn primary">解锁</button>
      </div>
      <div id="gp-auth-err" class="gp-auth-err"></div>
    </section>
    <section id="gp-settings-mount"></section>
  </div>
  <div id="gp-toast" class="gp-toast"></div>
  <script>${settingsRuntime}</script>
</body>
</html>
`;
fs.writeFileSync(path.join(UI_DIR, 'settings.html'), settingsHtml, 'utf8');

// 4. Bundle zero-dependency MCP Server (mcp/server.bundle.mjs)
await esbuild.build({
  entryPoints: [path.join(PLUGIN_ROOT, 'mcp', 'server.mjs')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  outfile: path.join(PLUGIN_ROOT, 'mcp', 'server.bundle.mjs'),
  banner: {
    js: "import { createRequire as __gpCreateRequire } from 'node:module'; const require = __gpCreateRequire(import.meta.url);",
  },
});

// 5. Optional dev-tools pages (npm run build:dev-tools)
if (BUILD_DEV_TOOLS) {
  const motionLabHtml = buildMotionLabHtml();
  fs.writeFileSync(path.join(UI_DIR, 'motion-lab.html'), motionLabHtml, 'utf8');

  const assetAuditHtml = buildAssetAuditHtml();
  fs.writeFileSync(path.join(UI_DIR, 'asset-audit.html'), assetAuditHtml, 'utf8');
  console.log('Built ui/desktop.html, ui/settings.html, ui/composer-bundle.js, mcp/server.bundle.mjs, ui/motion-lab.html, and ui/asset-audit.html (COMPOSER_VERSION=' + composerVersion + ')');
} else {
  console.log('Built ui/desktop.html, ui/settings.html, ui/composer-bundle.js, and mcp/server.bundle.mjs (COMPOSER_VERSION=' + composerVersion + ')');
}
