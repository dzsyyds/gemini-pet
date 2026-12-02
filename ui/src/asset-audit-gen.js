import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AVATAR_CSS, STATUS_LABELS, MAIN_SPRITE_MAP, CHIBI_SPRITE_MAP } from './avatar.js';
import { COMPOSER_CSS } from './composer/styles.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..', '..');

const COMPOSER_MAIN_MAP = {
  idle: 'idle.webp',
  bored: 'hum.webp',
  sleeping: 'sleeping.webp',
  thinking: 'thinking.webp',
  reading: 'reading.webp',
  writing: 'typing-bongo.webp',
  terminal: 'running.webp',
  searching: 'searching.webp',
  browser: 'searching.webp',
  delegating: 'delegating.webp',
  celebrating: 'celebrate-confetti.webp',
  praising: 'happy.webp',
  waiting: 'asking.webp',
  waiting_approval: 'approval-wave.webp',
  error: 'oops.webp',
  vision: 'vision-peek.webp',
  pomodoro: 'pomodoro-tea.webp',
  loaf: 'loaf.webp',
  floating: 'float.webp',
  dizzy: 'dizzy.webp',
  redhot: 'redhot.webp',
  coaxed: 'coaxed.webp',
  forgiven: 'forgiven.webp',
  puffed: 'puffed.webp',
  sulk: 'sulk.webp',
  yawn: 'yawn.webp',
  drink: 'drink.webp',
  stretch: 'stretch.webp',
  listening: 'listening.webp',
  surprised: 'surprised.webp',
  tired: 'tired.webp',
  dangle1: 'dangle-1.webp',
  dangle2: 'dangle-2.webp',
  happy: 'happy.webp',
  proud: 'proud.webp',
  pat: 'pat.webp',
};

const ORPHAN_FILES = new Set([
  'compact.webp',
  'edge_left_peek.webp',
  'mini.webp',
  'writing.webp',
  'chibi/f3.webp',
  'chibi/f5.webp',
  'chibi/f6.webp',
  'chibi/f9.webp',
  'chibi/f12.webp',
  'chibi/f14.webp',
]);

function walkWebp(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkWebp(full, base));
    else if (ent.name.endsWith('.webp')) {
      out.push(path.relative(base, full).replace(/\\/g, '/'));
    }
  }
  return out.sort();
}

export function buildAssetAuditHtml() {
  const fullFiles = walkWebp(path.join(PLUGIN_ROOT, 'assets', 'sprites', 'gemini'));
  const compactFiles = walkWebp(path.join(PLUGIN_ROOT, 'assets', 'sprites', 'gemini_compact'));
  const compactSet = new Set(compactFiles);

  // Build reverse map: sprite file -> associated actions
  const fileToActions = {};
  const addRef = (file, tag) => {
    if (!file) return;
    if (!fileToActions[file]) fileToActions[file] = [];
    if (!fileToActions[file].includes(tag)) fileToActions[file].push(tag);
  };
  for (const [k, v] of Object.entries(COMPOSER_MAIN_MAP)) addRef(v, k);
  for (const [k, v] of Object.entries(MAIN_SPRITE_MAP)) addRef(v, `desk:${k}`);
  for (const [k, v] of Object.entries(CHIBI_SPRITE_MAP)) addRef(v, `chibi:${k}`);
  addRef('idle-2.webp', 'idle轮播');
  addRef('idle-3.webp', 'idle轮播');
  addRef('edge_right_peek.webp', 'peek');
  addRef('rig-body.webp', 'drag-rig');
  addRef('rig-body-squint.webp', 'drag-rig-squint');
  addRef('rig-tail.webp', 'drag-rig');
  addRef('rig-leg-l.webp', 'drag-rig');
  addRef('rig-leg-r.webp', 'drag-rig');

  const registeredActions = [
    ...Object.keys(COMPOSER_MAIN_MAP).map((key) => {
      const sprite = COMPOSER_MAIN_MAP[key];
      const inDesktopMap = Boolean(MAIN_SPRITE_MAP[key]) || key === 'pat';
      const noTrigger = key === 'dangle1' || key === 'dangle2' || key === 'forgiven' || key === 'sulk';
      const cls =
        key === 'loaf' ? 'gp-loaf'
        : key === 'floating' ? 'gp-floating'
        : key === 'dizzy' || key === 'redhot' ? 'gp-dizzy'
        : key === 'praising' ? 'gp-praising'
        : key === 'celebrating' || key === 'happy' || key === 'coaxed' || key === 'pat' ? 'gp-happy'
        : '';
      return {
        id: key,
        label: STATUS_LABELS[key] || key,
        sprite,
        cls,
        pat: key === 'pat',
        inDesktopMap,
        noTrigger,
      };
    }),
    { id: 'walking', label: '巡逻散步 (walk)', sprite: 'running.webp', cls: 'gp-walking', walk: true, inDesktopMap: true, noTrigger: false },
    { id: 'land', label: '落地回弹 (land)', sprite: 'idle.webp', cls: 'gp-land', forceLoop: true, inDesktopMap: true, noTrigger: false },
    { id: 'rig-drag', label: '拖拽分体骨骼', sprite: 'rig-body.webp', cls: 'gp-dragged', isRig: true, inDesktopMap: true, noTrigger: false },
    { id: 'peeking', label: '贴边偷看 (peek)', sprite: 'edge_right_peek.webp', cls: '', inDesktopMap: true, noTrigger: false },
    { id: 'writing-raw', label: '孤立资源 writing.webp', sprite: 'writing.webp', cls: '', inDesktopMap: false, noTrigger: true },
  ];

  const safeAvatarCss = AVATAR_CSS.replace(/<\/style>/gi, '<\\/style>');
  const safeComposerCss = COMPOSER_CSS.replace(/<\/style>/gi, '<\\/style>');
  const fullFilesJson = JSON.stringify(fullFiles).replace(/<\/script>/gi, '<\\/script>');
  const compactSetJson = JSON.stringify([...compactSet]).replace(/<\/script>/gi, '<\\/script>');
  const fileActionsJson = JSON.stringify(fileToActions).replace(/<\/script>/gi, '<\\/script>');
  const orphansJson = JSON.stringify([...ORPHAN_FILES]).replace(/<\/script>/gi, '<\\/script>');
  const actionsJson = JSON.stringify(registeredActions).replace(/<\/script>/gi, '<\\/script>');

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Gemini Pet Asset &amp; Action Audit</title>
  <style>
    ${safeAvatarCss}
    ${safeComposerCss}

    :root {
      --bg: #0a0d16;
      --surface: #121726;
      --surface-2: #182034;
      --border: rgba(255, 255, 255, 0.1);
      --text: #eef2ff;
      --muted: #94a3b8;
      --accent: #8fa2ff;
      --accent-soft: rgba(143, 162, 255, 0.16);
      --warn: #fbbf24;
      --danger: #fb7185;
      --ok: #34d399;
    }

    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: var(--bg);
      color: var(--text);
      font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
    }

    .audit-wrap {
      max-width: 1320px;
      margin: 0 auto;
      padding: 18px 22px 36px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .top-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px 18px;
    }

    .title-box { display: flex; align-items: center; gap: 10px; }
    .title-box svg { color: var(--accent); flex-shrink: 0; }
    .title-main { font-size: 16px; font-weight: 650; }
    .title-sub { font-size: 12px; color: var(--muted); }

    .controls-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }

    .seg {
      display: inline-flex;
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 9px;
      padding: 3px;
      gap: 2px;
    }

    .seg-btn {
      background: transparent;
      border: none;
      color: var(--muted);
      font-size: 12px;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 7px;
      cursor: pointer;
    }

    .seg-btn.active { background: var(--accent-soft); color: var(--accent); }

    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
    }

    .panel-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
    }

    .panel-title {
      font-size: 13px;
      font-weight: 650;
      letter-spacing: 0.3px;
      margin: 0;
    }

    .summary-pills { display: flex; flex-wrap: wrap; gap: 6px; font-size: 11.5px; }
    .pill {
      padding: 3px 9px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--muted);
    }
    .pill.warn { border-color: rgba(251, 191, 36, 0.4); color: var(--warn); }
    .pill.danger { border-color: rgba(251, 113, 133, 0.45); color: var(--danger); }

    /* Top Asset Grid */
    .asset-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
      gap: 10px;
    }

    .asset-card {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .asset-card.is-orphan { border-color: rgba(251, 113, 133, 0.45); }
    .asset-card.is-mismatch { border-color: rgba(251, 191, 36, 0.45); }

    .sprite-stage {
      position: relative;
      width: 108px;
      height: 123px;
      margin: 0 auto;
      background-color: rgba(10, 13, 22, 0.65);
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 16px 16px;
      border: 1px dashed rgba(143, 162, 255, 0.36);
      border-radius: 6px;
      overflow: hidden;
    }

    .sprite-stage img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      position: relative;
      z-index: 1;
    }

    /* Bottom-center red alignment guides */
    .sprite-stage::before {
      content: "";
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 1px;
      border-left: 1px dashed rgba(251, 113, 133, 0.6);
      pointer-events: none;
      z-index: 2;
    }

    .sprite-stage::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: rgba(251, 113, 133, 0.85);
      pointer-events: none;
      z-index: 3;
    }

    .foot-dot {
      position: absolute;
      left: 50%;
      bottom: 0;
      width: 7px;
      height: 7px;
      margin-left: -3.5px;
      margin-bottom: -2.5px;
      border-radius: 999px;
      background: #fb7185;
      border: 1px solid #fff;
      z-index: 4;
      pointer-events: none;
    }

    .asset-name {
      font-size: 11px;
      font-weight: 600;
      font-family: ui-monospace, Consolas, monospace;
      color: var(--text);
      word-break: break-all;
    }

    .asset-dim {
      font-size: 10.5px;
      font-family: ui-monospace, Consolas, monospace;
      color: var(--ok);
    }
    .asset-dim.warn { color: var(--warn); }
    .asset-dim.err { color: var(--danger); }

    .asset-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 3px;
    }

    .tag {
      font-size: 10px;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(143, 162, 255, 0.14);
      color: #c7d2fe;
    }
    .tag.orphan { background: rgba(251, 113, 133, 0.18); color: #fda4af; }

    /* Bottom Forced Action Test Area */
    .force-layout {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 16px;
      align-items: start;
    }

    @media (max-width: 960px) {
      .force-layout { grid-template-columns: 1fr; }
    }

    .action-btn-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(158px, 1fr));
      gap: 7px;
    }

    .force-btn {
      text-align: left;
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 9px;
      padding: 7px 9px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 3px;
      transition: border-color 140ms ease, background 140ms ease;
    }

    .force-btn:hover { border-color: rgba(143, 162, 255, 0.5); }
    .force-btn.active { border-color: var(--accent); background: var(--accent-soft); }

    .force-btn-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      font-size: 12px;
      font-weight: 600;
    }

    .force-btn-sub {
      font-size: 10px;
      font-family: ui-monospace, Consolas, monospace;
      color: var(--muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .badge-mini {
      font-size: 9.5px;
      padding: 1px 4px;
      border-radius: 4px;
      font-weight: 600;
      flex-shrink: 0;
    }
    .badge-mini.no-trig { background: rgba(251, 113, 133, 0.2); color: #fda4af; }
    .badge-mini.desk-miss { background: rgba(251, 191, 36, 0.2); color: #fde68a; }

    .preview-box {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      position: sticky;
      top: 14px;
    }

    .preview-stage {
      position: relative;
      height: 230px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background-color: #0b0e17;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 20px 20px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 34px;
      overflow: hidden;
    }

    .preview-stage .foot-guide {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 34px;
      height: 1px;
      background: rgba(251, 113, 133, 0.7);
      pointer-events: none;
    }

    .preview-stage .center-guide {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 1px;
      border-left: 1px dashed rgba(251, 113, 133, 0.55);
      pointer-events: none;
    }

    .preview-stage #ag-gemini-pet-dock {
      position: relative !important;
      right: auto !important;
      bottom: auto !important;
      display: flex !important;
      align-items: center !important;
    }

    .preview-stage .gp-main {
      outline: 1px dashed rgba(56, 189, 248, 0.55);
    }

    .preview-stage .gp-main.force-loop {
      animation-iteration-count: infinite !important;
    }

    .status-readout {
      font-size: 11.5px;
      font-family: ui-monospace, Consolas, monospace;
      color: var(--muted);
      background: rgba(10, 13, 22, 0.65);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 9px 11px;
      line-height: 1.55;
      word-break: break-word;
    }

    .status-readout strong { color: var(--text); }
  </style>
</head>
<body>
  <div class="audit-wrap">
    <header class="top-bar">
      <div class="title-box">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
        <div>
          <div class="title-main">Gemini Pet 素材对齐与全动作强测台</div>
          <div class="title-sub">只读离线诊断页面 · 脚底居中红线对齐检查 + 忽略冷却强制循环动作测试</div>
        </div>
      </div>

      <div class="controls-row">
        <div class="seg" role="group" aria-label="Sprite Directory">
          <button type="button" class="seg-btn active" data-dir="gemini">原图 gemini/ (${fullFiles.length})</button>
          <button type="button" class="seg-btn" data-dir="gemini_compact">紧凑包 gemini_compact/ (${compactFiles.length})</button>
        </div>

        <div class="seg" role="group" aria-label="Asset Filter">
          <button type="button" class="seg-btn active" data-filter="all">全部</button>
          <button type="button" class="seg-btn" data-filter="issue">异常尺寸/孤立</button>
          <button type="button" class="seg-btn" data-filter="main">主立绘</button>
          <button type="button" class="seg-btn" data-filter="chibi">Q版</button>
        </div>
      </div>
    </header>

    <section class="panel">
      <div class="panel-head">
        <h2 class="panel-title">1. 上方素材对比区（半透明边框 + 底部居中红线标尺）</h2>
        <div class="summary-pills" id="assetSummary">
          <span class="pill">加载统计中...</span>
        </div>
      </div>
      <div class="asset-grid" id="assetGrid"></div>
    </section>

    <section class="panel">
      <div class="panel-head">
        <h2 class="panel-title">2. 下方动作强测区（忽略冷却与概率 · 强制循环播放）</h2>
        <div class="controls-row">
          <div class="seg" role="group" aria-label="Playback Speed">
            <button type="button" class="seg-btn" data-speed="0.5">0.5x 慢放</button>
            <button type="button" class="seg-btn active" data-speed="1">1x 原速</button>
          </div>
        </div>
      </div>

      <div class="force-layout">
        <div class="action-btn-grid" id="actionGrid"></div>

        <div class="preview-box">
          <div class="preview-stage" id="previewStage">
            <div class="center-guide"></div>
            <div class="foot-guide"></div>
            <div id="ag-gemini-pet-dock" data-gp-live="1">
              <div class="gp-stage">
                <div class="gp-main" id="auditMain">
                  <div class="gp-shadow"></div>
                  <img id="auditMainImg" src="../assets/sprites/gemini/idle.webp" alt="预览" />
                  <div class="gp-rig" id="auditRig" style="display:none">
                    <img class="gp-rig-tail" src="../assets/sprites/gemini/rig-tail.webp" alt="" />
                    <img class="gp-rig-legl" src="../assets/sprites/gemini/rig-leg-l.webp" alt="" />
                    <img class="gp-rig-legr" src="../assets/sprites/gemini/rig-leg-r.webp" alt="" />
                    <img class="gp-rig-body" src="../assets/sprites/gemini/rig-body.webp" alt="" />
                  </div>
                  <svg class="gp-pat-hand" id="auditPatHand" style="display:none" viewBox="0 0 36 28">
                    <path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/>
                    <path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div class="status-readout" id="statusReadout">
            等待选择动作...
          </div>
        </div>
      </div>
    </section>
  </div>

  <script>
    const FULL_FILES = ${fullFilesJson};
    const COMPACT_SET = new Set(${compactSetJson});
    const FILE_ACTIONS = ${fileActionsJson};
    const ORPHAN_SET = new Set(${orphansJson});
    const ACTIONS = ${actionsJson};

    const assetGrid = document.getElementById('assetGrid');
    const assetSummary = document.getElementById('assetSummary');
    const actionGrid = document.getElementById('actionGrid');
    const previewStage = document.getElementById('previewStage');
    const dockEl = document.getElementById('ag-gemini-pet-dock');
    const mainEl = document.getElementById('auditMain');
    const mainImg = document.getElementById('auditMainImg');
    const rigEl = document.getElementById('auditRig');
    const patHandEl = document.getElementById('auditPatHand');
    const statusReadout = document.getElementById('statusReadout');

    let currentDir = 'gemini';
    let currentFilter = 'all';
    let currentSpeed = 1;
    let currentActionId = 'idle';
    let walkLoopTimer = null;
    const loadedDims = new Map();

    function isAnomalousDim(rel, w, h) {
      if (!w || !h) return true;
      if (rel.startsWith('chibi/')) return w < 100 || w > 120 || h < 125 || h > 145;
      if (currentDir === 'gemini') {
        if (rel.startsWith('rig-')) return w !== 572 || h !== 680;
        return h !== 640 || w < 440 || w > 600;
      }
      return Math.abs(h - 224) > 25;
    }

    function updateSummary() {
      const files = currentDir === 'gemini' ? FULL_FILES : [...COMPACT_SET];
      let orphanCount = 0;
      let mismatchCount = 0;
      for (const f of files) {
        if (ORPHAN_SET.has(f)) orphanCount++;
        const d = loadedDims.get(currentDir + ':' + f);
        if (d && isAnomalousDim(f, d.w, d.h)) mismatchCount++;
      }
      assetSummary.innerHTML =
        '<span class="pill">当前目录: ' + currentDir + '/ (' + files.length + ' 张)</span>' +
        '<span class="pill warn">尺寸偏差: ' + mismatchCount + ' 张</span>' +
        '<span class="pill danger">孤立未引用: ' + orphanCount + ' 张</span>';
    }

    function renderAssetGrid() {
      const files = currentDir === 'gemini' ? FULL_FILES : [...COMPACT_SET];
      const base = '../assets/sprites/' + currentDir + '/';
      const filtered = files.filter((f) => {
        if (currentFilter === 'chibi') return f.startsWith('chibi/');
        if (currentFilter === 'main') return !f.startsWith('chibi/');
        if (currentFilter === 'issue') {
          const d = loadedDims.get(currentDir + ':' + f);
          return ORPHAN_SET.has(f) || (d ? isAnomalousDim(f, d.w, d.h) : false);
        }
        return true;
      });

      assetGrid.innerHTML = filtered.map((rel) => {
        const actions = FILE_ACTIONS[rel] || [];
        const isOrphan = ORPHAN_SET.has(rel);
        const tagsHtml = isOrphan
          ? '<span class="tag orphan">孤立未引用</span>'
          : actions.slice(0, 4).map((a) => '<span class="tag">' + a + '</span>').join('');
        return '<div class="asset-card' + (isOrphan ? ' is-orphan' : '') + '" data-rel="' + rel + '">' +
          '<div class="sprite-stage">' +
            '<img src="' + base + rel + '" alt="' + rel + '" />' +
            '<span class="foot-dot"></span>' +
          '</div>' +
          '<div class="asset-name">' + rel + '</div>' +
          '<div class="asset-dim" data-dim>读取分辨率中...</div>' +
          '<div class="asset-tags">' + tagsHtml + '</div>' +
        '</div>';
      }).join('');

      assetGrid.querySelectorAll('.asset-card').forEach((card) => {
        const rel = card.getAttribute('data-rel');
        const img = card.querySelector('img');
        const dimEl = card.querySelector('[data-dim]');
        const applyDim = () => {
          const w = img.naturalWidth;
          const h = img.naturalHeight;
          loadedDims.set(currentDir + ':' + rel, { w, h });
          if (!w || !h) {
            dimEl.textContent = '404 加载失败';
            dimEl.className = 'asset-dim err';
            return;
          }
          const bad = isAnomalousDim(rel, w, h);
          dimEl.textContent = w + ' × ' + h + (bad ? ' (尺寸不一致)' : '');
          dimEl.className = 'asset-dim' + (bad ? ' warn' : '');
          if (bad) card.classList.add('is-mismatch');
          updateSummary();
        };
        if (img.complete) applyDim();
        else {
          img.addEventListener('load', applyDim);
          img.addEventListener('error', applyDim);
        }
      });
      updateSummary();
    }

    function syncPlaybackRate() {
      try {
        for (const a of previewStage.getAnimations({ subtree: true })) {
          a.playbackRate = currentSpeed;
        }
      } catch {}
    }

    function renderActionButtons() {
      actionGrid.innerHTML = ACTIONS.map((a) => {
        const badge = a.noTrigger
          ? '<span class="badge-mini no-trig">无入口</span>'
          : (!a.inDesktopMap ? '<span class="badge-mini desk-miss">桌面缺图</span>' : '');
        return '<button type="button" class="force-btn' + (a.id === currentActionId ? ' active' : '') + '" data-act="' + a.id + '">' +
          '<div class="force-btn-top"><span>' + a.label + '</span>' + badge + '</div>' +
          '<div class="force-btn-sub">' + a.id + ' -> ' + a.sprite + '</div>' +
        '</button>';
      }).join('');
      actionGrid.querySelectorAll('.force-btn').forEach((btn) => {
        btn.addEventListener('click', () => triggerForcedAction(btn.getAttribute('data-act')));
      });
    }

    function triggerForcedAction(id) {
      currentActionId = id;
      renderActionButtons();
      if (walkLoopTimer) { clearInterval(walkLoopTimer); walkLoopTimer = null; }
      dockEl.style.transition = '';
      dockEl.style.transform = '';

      const act = ACTIONS.find((x) => x.id === id) || ACTIONS[0];
      const base = '../assets/sprites/' + currentDir + '/';
      const useSprite = (currentDir === 'gemini_compact' && !COMPACT_SET.has(act.sprite))
        ? '../assets/sprites/gemini/' + act.sprite
        : base + act.sprite;

      mainEl.className = 'gp-main';
      if (act.cls) mainEl.classList.add(act.cls);
      if (act.forceLoop) mainEl.classList.add('force-loop');
      void mainEl.offsetWidth;

      if (act.isRig) {
        mainImg.style.display = 'none';
        rigEl.style.display = '';
        rigEl.querySelectorAll('img').forEach((im) => {
          const fname = im.className.replace('gp-rig-legl', 'rig-leg-l.webp').replace('gp-rig-legr', 'rig-leg-r.webp').replace('gp-rig-tail', 'rig-tail.webp').replace('gp-rig-body', 'rig-body.webp');
          im.src = (currentDir === 'gemini_compact' && COMPACT_SET.has(fname)) ? base + fname : '../assets/sprites/gemini/' + fname;
        });
      } else {
        rigEl.style.display = 'none';
        mainImg.style.display = '';
        mainImg.src = useSprite;
      }

      patHandEl.style.display = act.pat ? '' : 'none';

      if (act.walk) {
        let dir = -1;
        const step = () => {
          dir *= -1;
          mainEl.classList.toggle('gp-flip-left', dir > 0);
          dockEl.style.transition = 'transform ' + (1.4 / currentSpeed).toFixed(2) + 's cubic-bezier(0.22, 1, 0.36, 1)';
          dockEl.style.transform = 'translate3d(' + (dir * 60) + 'px, 0, 0)';
        };
        step();
        walkLoopTimer = setInterval(step, Math.round(1550 / currentSpeed));
      }

      const rigBodyImg = rigEl.querySelector('.gp-rig-body');
      const activeImg = act.isRig && rigBodyImg ? rigBodyImg : mainImg;
      const updateReadout = () => {
        const w = activeImg.naturalWidth || 0;
        const h = activeImg.naturalHeight || 0;
        const cs = getComputedStyle(mainEl);
        statusReadout.innerHTML =
          '<div><strong>动作:</strong> ' + act.id + ' (' + act.label + ')</div>' +
          '<div><strong>资源:</strong> ' + act.sprite + ' (' + (w ? w + '×' + h : '加载中') + ')</div>' +
          '<div><strong>类名:</strong> ' + mainEl.className + '</div>' +
          '<div><strong>倍速:</strong> ' + currentSpeed + 'x · <strong>origin:</strong> ' + cs.transformOrigin + '</div>' +
          '<div><strong>桌面端映射:</strong> ' + (act.inDesktopMap ? '已映射' : '缺失 (会回退 idle.webp)') +
          (act.noTrigger ? ' · <span style="color:#fda4af">无主动触发入口</span>' : '') + '</div>';
      };
      if (activeImg.complete) updateReadout();
      else activeImg.addEventListener('load', updateReadout, { once: true });
      updateReadout();
      requestAnimationFrame(syncPlaybackRate);
    }

    document.querySelectorAll('[data-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentDir = btn.getAttribute('data-dir');
        document.querySelectorAll('[data-dir]').forEach((b) => b.classList.toggle('active', b === btn));
        renderAssetGrid();
        triggerForcedAction(currentActionId);
      });
    });

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderAssetGrid();
      });
    });

    document.querySelectorAll('[data-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentSpeed = Number(btn.getAttribute('data-speed') || '1');
        document.querySelectorAll('[data-speed]').forEach((b) => b.classList.toggle('active', b === btn));
        syncPlaybackRate();
        triggerForcedAction(currentActionId);
      });
    });

    renderAssetGrid();
    renderActionButtons();
    triggerForcedAction('idle');
  </script>
</body>
</html>
`;
}
