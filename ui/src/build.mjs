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
const desktopRuntime = `
const STATUS_LABELS = ${JSON.stringify(STATUS_LABELS)};
const MAIN_SPRITE_MAP = ${JSON.stringify(MAIN_SPRITE_MAP)};
const CHIBI_SPRITE_MAP = ${JSON.stringify(CHIBI_SPRITE_MAP)};
const renderMainGeminiImg = ${renderMainGeminiImg.toString()};
const renderChibiImg = ${renderChibiImg.toString()};
const resolveSrc = (file) => {
  const sk = lastState?.settings?.skin;
  if (sk && sk !== 'default') return '/sprites/skins/' + sk + '/' + file;
  return '/sprites/' + file;
};

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const stageEl = document.getElementById('stage');
let lastState = null;
let lastKey = '';
let headpatUntil = 0;
let collapsedBubble = false;
let isPeeking = false;
let currentScale = 1.0;
let desktopPose = '';
let desktopTempSprite = '';
let desktopTempText = '';
let desktopTempUntil = 0;
let isDraggingHost = false;
let rigSquint = false;
let typingPulseUntil = 0;
let lastVisionTs = 0;
let lastBreakToastTs = 0;

function postHost(msg) {
  try {
    if (window.chrome && window.chrome.webview) {
      window.chrome.webview.postMessage(JSON.stringify(msg));
    }
  } catch {}
}

function sendSettings(patch) {
  fetch('/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  }).then(r => r.json()).then(s => render(s, true)).catch(() => {});
}

function pushHitRects() {
  const rects = [];
  for (const sel of ['#dragHandle', '#petBody', '.toolbar', '.chibis']) {
    const el = document.querySelector(sel);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      rects.push({ x: Math.round(r.left - 4), y: Math.round(r.top - 4), w: Math.round(r.width + 8), h: Math.round(r.height + 8) });
    }
  }
  postHost({ type: 'hitRects', rects });
}

if (window.chrome && window.chrome.webview) {
  window.chrome.webview.addEventListener('message', (ev) => {
    try {
      const msg = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
      if (msg && msg.type === 'cursor') {
        const img = document.querySelector('#petBody .pet-sprite');
        if (img) {
          const tx = Number(msg.dx || 0) * 1.4;
          const ty = Number(msg.dy || 0) * 1.2;
          const rot = Number(msg.dx || 0) * 0.9;
          img.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
        }
      } else if (msg && msg.type === 'peekState') {
        isPeeking = Boolean(msg.peeking);
        render(lastState, true);
      } else if (msg && msg.type === 'powerSave') {
        stageEl.classList.toggle('power-save', Boolean(msg.active));
      } else if (msg && msg.type === 'dragState') {
        const nextDrag = Boolean(msg.dragging);
        const sq = nextDrag && ((Date.now() % 1050) > 560);
        if (nextDrag !== isDraggingHost || sq !== rigSquint) {
          isDraggingHost = nextDrag;
          rigSquint = sq;
          render(lastState, true);
        }
      } else if (msg && msg.type === 'inputPulse') {
        if (lastState?.settings?.typingSync !== false) {
          const now = Date.now();
          const wasActive = now < typingPulseUntil;
          typingPulseUntil = now + 1500;
          if (!wasActive) {
            render(lastState, true);
            setTimeout(() => { if (Date.now() >= typingPulseUntil - 20) render(lastState, true); }, 1550);
          }
        }
      }
    } catch {}
  });
}

window.addEventListener('wheel', (e) => {
  if (!e.ctrlKey) return;
  e.preventDefault();
  const step = e.deltaY < 0 ? 0.08 : -0.08;
  currentScale = Math.max(0.6, Math.min(1.6, Math.round((currentScale + step) * 100) / 100));
  stageEl.style.transform = 'scale(' + currentScale + ')';
  sendSettings({ scale: currentScale });
}, { passive: false });

function render(state, force = false) {
  if (!state) return;
  lastState = state;
  const cfg = state.settings || {};
  if (typeof cfg.scale === 'number') {
    currentScale = cfg.scale;
    stageEl.style.transform = 'scale(' + currentScale + ')';
  }
  const headpat = Date.now() < headpatUntil;
  const nowTs = Date.now();
  const main = state.main || {};

  if (state.visionResult && state.visionResult.ts && state.visionResult.ts !== lastVisionTs) {
    lastVisionTs = state.visionResult.ts;
    desktopTempSprite = 'vision-peek.webp';
    desktopTempText = state.visionResult.text;
    desktopTempUntil = nowTs + 9000;
  } else if (state.energy?.breakDue && nowTs - lastBreakToastTs > 600000) {
    lastBreakToastTs = nowTs;
    desktopTempSprite = 'pomodoro-tea.webp';
    desktopTempText = '主人已经连续专注 ' + state.energy.workMinutes + ' 分钟啦，起身喝口水伸个懒腰喵💧';
    desktopTempUntil = nowTs + 8000;
  }

  postHost({ type: 'sleepState', sleeping: main.status === 'sleeping' });
  postHost({ type: 'syncAttach', attach: cfg.desktopAttach !== false });

  const hasDesktopTemp = nowTs < desktopTempUntil && desktopTempSprite;
  const isTyping = nowTs < typingPulseUntil && !main.active && !headpat && !isDraggingHost;
  const overrideSprite = hasDesktopTemp ? desktopTempSprite : isTyping ? 'typing-bongo.webp' : (desktopPose === 'loaf' ? 'loaf.webp' : desktopPose === 'float' ? 'float.webp' : '');
  const key = JSON.stringify({ h: headpat, pk: isPeeking, c: collapsedBubble, ov: overrideSprite, dp: desktopPose, dg: isDraggingHost, sq: rigSquint, tp: isTyping, sk: cfg.skin || 'default', m: state.main, s: state.subagents, p: cfg.praiseMode });
  if (!force && key === lastKey) return;
  lastKey = key;

  const subs = state.subagents || [];
  const label = isDraggingHost ? '被拎起来啦' : isTyping ? '一起敲代码' : (STATUS_LABELS[hasDesktopTemp ? (desktopTempSprite.replace('.webp','')) : (desktopPose || main.status)] || STATUS_LABELS[main.status] || main.status || '待机');
  const bubbleMsg = isDraggingHost
    ? (rigSquint ? '呜哇哇快放手嘛＞﹏＜（小脚乱蹬中）' : '被主人提溜起来啦喵！快放我回去～💦')
    : headpat
    ? (state.memory?.quip || '呼噜噜…再摸一下喵～')
    : hasDesktopTemp
    ? desktopTempText
    : isTyping
    ? '哒哒哒…陪主人一起飞速敲代码中✦'
    : (desktopPose === 'loaf' ? '趴在桌面上暖呼呼地打盹喵～' : desktopPose === 'float' ? '反重力悬浮中～' : main.actionText);

  const mainVisualHtml = isDraggingHost
    ? '<div class="desktop-rig">' +
        '<img class="desktop-rig-tail" src="' + escHtml(resolveSrc('rig-tail.webp')) + '" />' +
        '<img class="desktop-rig-legl" src="' + escHtml(resolveSrc('rig-leg-l.webp')) + '" />' +
        '<img class="desktop-rig-legr" src="' + escHtml(resolveSrc('rig-leg-r.webp')) + '" />' +
        '<img class="desktop-rig-body" src="' + escHtml(resolveSrc(rigSquint ? 'rig-body-squint.webp' : 'rig-body.webp')) + '" />' +
      '</div>'
    : renderMainGeminiImg(main.status, headpat, resolveSrc, isPeeking, subs.length > 0, overrideSprite);

  const chibisHtml = subs.length
    ? '<div class="chibis">' + subs.map((s, i) =>
        '<div class="chibi">' +
          '<div class="chibi-bubble">' + escHtml(s.actionText) + '</div>' +
          '<div class="chibi-svg">' + renderChibiImg(s.status, i, resolveSrc) + '</div>' +
          '<div class="chibi-tag">' + escHtml(s.role) + '</div>' +
        '</div>'
      ).join('') + '</div>'
    : '';

  const isApproval = main.status === 'waiting_approval';
  stageEl.innerHTML =
    '<div class="toolbar">' +
      '<button class="tbtn" id="btnHide" title="隐藏桌面桌宠">✕</button>' +
    '</div>' +
    (collapsedBubble && !isApproval && !isDraggingHost && !hasDesktopTemp ? '' :
      '<div class="bubble' + (isApproval ? ' approval-warn' : '') + '" id="dragHandle">' +
        '<div class="bhead"><span class="pill">✦ ' + escHtml(label) + '</span>' +
        (isApproval ? '<span class="subcount">点击拉起窗口</span>' : subs.length ? '<span class="subcount">子代理×' + subs.length + '</span>' : '') +
        '</div>' +
        '<div class="btext">' + escHtml(bubbleMsg) + '</div>' +
        (main.praiseLine ? '<div class="bpraise">✨「' + escHtml(main.praiseLine) + '」</div>' : '') +
      '</div>'
    ) +
    '<div class="pets-row">' +
      '<div class="main-wrap" id="petBody">' + mainVisualHtml + '</div>' +
      chibisHtml +
    '</div>';

  const dragEl = document.getElementById('dragHandle');
  const petBody = document.getElementById('petBody');
  for (const el of [dragEl, petBody]) {
    if (!el) continue;
    el.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        if (el === dragEl && isApproval) {
          postHost({ type: 'focusIde' });
          return;
        }
        postHost({ type: 'drag' });
      }
    });
  }
  window.addEventListener('mouseup', () => { if (isDraggingHost) postHost({ type: 'dragEnd' }); }, { once: true });
  requestAnimationFrame(pushHitRects);
  if (petBody) {
    petBody.addEventListener('dblclick', () => {
      headpatUntil = Date.now() + 2600;
      render(lastState, true);
      setTimeout(() => render(lastState, true), 2650);
      fetch('/headpat', { method: 'POST' }).then(r => r.json()).then(s => render(s)).catch(() => {});
    });
    petBody.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      collapsedBubble = !collapsedBubble;
      render(lastState, true);
    });
  }
  document.getElementById('btnHide')?.addEventListener('click', () => sendSettings({ displayMode: 'in_app' }));
}

fetch('/state').then(r => r.json()).then(s => render(s, true)).catch(() => {});
const es = new EventSource('/events');
es.onmessage = (ev) => {
  try { render(JSON.parse(ev.data)); } catch {}
};
es.addEventListener('quit', () => {
  postHost({ type: 'quit' });
});
es.addEventListener('reload', () => {
  location.reload();
});
`;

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
      max-width: 300px;
      background: #1a1336;
      color: #f5f3ff;
      border: 1.5px solid #38bdf8;
      border-radius: 12px;
      padding: 7px 10px;
      margin-bottom: 4px;
      cursor: move;
    }
    .bubble.approval-warn {
      border-color: #fbbf24;
      background: #3b1724;
      cursor: pointer;
    }
    .bhead { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 3px; }
    .pill {
      font-size: 10.5px;
      font-weight: 700;
      color: #38bdf8;
      background: #1e293b;
      padding: 1px 7px;
      border-radius: 999px;
    }
    .subcount { font-size: 10.5px; color: #c4b5fd; }
    .btext { font-size: 12px; font-weight: 600; line-height: 1.35; }
    .bpraise { font-size: 10.5px; color: #fbbf24; margin-top: 3px; line-height: 1.3; }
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
console.log('Built ui/app.html (' + Buffer.byteLength(appHtml, 'utf8') + ' bytes) and ui/desktop.html');
