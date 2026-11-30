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
    .toolbar {
      display: flex;
      gap: 2px;
      opacity: 0;
      transition: opacity 0.18s;
      margin-bottom: 4px;
      background: #1a1336;
      padding: 2px 6px;
      border-radius: 999px;
      border: 1.5px solid #a78bfa;
    }
    #stage:hover .toolbar { opacity: 1; }
    .tbtn {
      background: transparent;
      border: none;
      color: #e9d5ff;
      font-size: 11px;
      padding: 2px 5px;
      cursor: pointer;
      border-radius: 6px;
    }
    .tbtn:hover { background: #6d28d9; color: #fff; }
    .bubble {
      max-width: 240px;
      background: rgba(20, 22, 34, 0.86);
      backdrop-filter: blur(16px) saturate(140%);
      -webkit-backdrop-filter: blur(16px) saturate(140%);
      color: #F3F5FB;
      border: 1px solid rgba(255, 255, 255, 0.11);
      border-radius: 12px;
      padding: 7px 12px;
      margin-bottom: 10px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 8px 20px -6px rgba(0, 0, 0, 0.48);
      cursor: move;
    }
    .bubble.approval-warn {
      border-color: rgba(251, 191, 36, 0.45);
      background: rgba(36, 22, 28, 0.90);
      cursor: pointer;
    }
    .bhead { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 4px; }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      font-weight: 500;
      color: rgba(226, 232, 248, 0.65);
    }
    .pill-dot {
      width: 5px;
      height: 5px;
      border-radius: 999px;
      background: #8FA2FF;
      flex-shrink: 0;
    }
    .subcount { font-size: 10.5px; color: rgba(226, 232, 248, 0.46); }
    .btext { font-size: 12.5px; font-weight: 450; line-height: 1.45; letter-spacing: 0.2px; color: #F3F5FB; cursor: pointer; }
    .bpraise { font-size: 11px; color: rgba(226, 232, 248, 0.72); margin-top: 4px; line-height: 1.4; }
    .chat-panel {
      display: flex;
      flex-direction: column;
      background: rgba(20, 15, 44, 0.96);
      color: #f5f3ff;
      background: rgba(22, 24, 36, 0.92);
      backdrop-filter: blur(18px) saturate(140%);
      -webkit-backdrop-filter: blur(18px) saturate(140%);
      border: 1px solid rgba(255, 255, 255, 0.10);
      border-radius: 16px;
      padding: 12px 14px;
      margin-bottom: 6px;
      box-sizing: border-box;
      position: relative;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 12px 28px -8px rgba(0, 0, 0, 0.55);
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
      color: rgba(226, 232, 248, 0.52);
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
      border-radius: 8px;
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
      background: rgba(143, 162, 255, 0.22);
      border: 1px solid rgba(143, 162, 255, 0.35);
      color: #F2F4FB;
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
      border-color: rgba(143, 162, 255, 0.45);
      box-shadow: 0 0 0 2px rgba(143, 162, 255, 0.16);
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
      background: #8FA2FF;
      color: #0f172a;
      border: none;
      border-radius: 8px;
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
      color: #94a3b8;
      cursor: nesw-resize;
      padding: 2px;
      line-height: 1;
    }
    .approval-stack {
      display: flex;
      flex-direction: column-reverse;
      gap: 5px;
      width: 304px;
      margin-bottom: 5px;
    }
    .conf-card {
      background: rgba(24, 18, 48, 0.96);
      color: #f8fafc;
      border: 1px solid rgba(148, 163, 184, 0.35);
      border-left-width: 4px;
      border-radius: 10px;
      padding: 6px 8px;
      box-shadow: 0 6px 16px rgba(15, 23, 42, 0.45);
      cursor: pointer;
    }
    .conf-card:hover { border-color: #7dd3fc; }
    .conf-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 10.5px;
      margin-bottom: 2px;
    }
    .conf-proj {
      font-weight: 700;
      color: #e2e8f0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .conf-right { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
    .conf-kind {
      font-size: 9.5px;
      font-weight: 700;
      padding: 1px 5px;
      border-radius: 999px;
      background: rgba(251, 191, 36, 0.2);
      color: #fde68a;
    }
    .conf-kind.plan { background: rgba(56, 189, 248, 0.2); color: #bae6fd; }
    .conf-kind.done { background: rgba(52, 211, 153, 0.2); color: #a7f3d0; }
    .conf-time { font-size: 9.5px; color: #94a3b8; }
    .conf-dismiss {
      background: transparent;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      font-size: 12px;
      padding: 0 3px;
      line-height: 1;
    }
    .conf-dismiss:hover { color: #fb7185; }
    .conf-sum {
      font-size: 11px;
      color: #cbd5e1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .conf-actions { display: flex; gap: 5px; margin-top: 4px; }
    .conf-act {
      border: none;
      border-radius: 6px;
      font-size: 10px;
      font-weight: 600;
      padding: 2px 8px;
      cursor: pointer;
    }
    .conf-act.allow { background: #16a34a; color: #fff; }
    .conf-act.reject { background: #dc2626; color: #fff; }
    .conf-overflow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10px;
      color: #fde68a;
      background: rgba(59, 23, 36, 0.92);
      border: 1px solid #fbbf24;
      border-radius: 999px;
      padding: 2px 8px;
    }
    .desk-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-top: 6px;
    }
    .desk-chip {
      border: 1px solid rgba(167, 139, 250, 0.6);
      background: rgba(124, 58, 237, 0.28);
      color: #f5f3ff;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 600;
      padding: 2px 9px;
      cursor: pointer;
      transition: background 0.14s ease, transform 0.12s ease;
    }
    .desk-chip:hover {
      background: rgba(139, 92, 246, 0.55);
      transform: translateY(-1px);
    }
    .pets-row { display: flex; align-items: flex-end; justify-content: center; gap: 4px; }
    .main-wrap { width: 175px; height: 202px; cursor: move; }
    .chibis { display: flex; align-items: flex-end; gap: 4px; max-width: 240px; flex-wrap: wrap; }
    .chibi { display: flex; flex-direction: column; align-items: center; width: 82px; }
    .chibi-bubble {
      font-size: 9.5px;
      line-height: 1.25;
      background: #151e34;
      color: #bae6fd;
      border: 1px solid #38bdf8;
      border-radius: 7px;
      padding: 2px 5px;
      text-align: center;
      max-width: 86px;
      word-break: break-word;
      margin-bottom: 2px;
    }
    .chibi-svg { width: 66px; height: 76px; }
    .chibi-tag {
      font-size: 9.5px;
      color: #f5f3ff;
      background: #1a1336;
      padding: 1px 5px;
      border-radius: 6px;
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

// 3. Bundle Antigravity composer injector (ui/composer-bundle.js)
await esbuild.build({
  entryPoints: [path.join(__dirname, 'composer', 'index.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  outfile: path.join(UI_DIR, 'composer-bundle.js'),
});

console.log('Built ui/app.html (' + Buffer.byteLength(appHtml, 'utf8') + ' bytes), ui/desktop.html, and ui/composer-bundle.js');
