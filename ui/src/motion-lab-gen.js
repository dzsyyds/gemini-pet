import { AVATAR_CSS, MAIN_SPRITE_MAP, CHIBI_SPRITE_MAP } from './avatar.js';
import { COMPOSER_CSS } from './composer/styles.js';
import { NAPE_MOTION_CONFIG } from './shared/motion-physics.js';

export function buildMotionLabHtml() {
  const safeAvatarCss = AVATAR_CSS.replace(/<\/style>/gi, '<\\/style>');
  const safeComposerCss = COMPOSER_CSS.replace(/<\/style>/gi, '<\\/style>');
  const spriteMapJson = JSON.stringify(MAIN_SPRITE_MAP).replace(/<\/script>/gi, '<\\/script>');
  const chibiMapJson = JSON.stringify(CHIBI_SPRITE_MAP).replace(/<\/script>/gi, '<\\/script>');
  const napeCfgJson = JSON.stringify(NAPE_MOTION_CONFIG).replace(/<\/script>/gi, '<\\/script>');

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Gemini Pet Motion Lab</title>
  <style>
    ${safeAvatarCss}
    ${safeComposerCss}

    :root {
      --bg: #0b0e17;
      --surface: #121726;
      --surface-2: #181f33;
      --border: rgba(255, 255, 255, 0.1);
      --text: #eef2ff;
      --muted: #94a3b8;
      --accent: #8fa2ff;
      --accent-soft: rgba(143, 162, 255, 0.16);
      --ok: #34d399;
      --warn: #fbbf24;
      --danger: #fb7185;
    }

    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
    }

    .lab-shell {
      max-width: 1140px;
      margin: 0 auto;
      padding: 20px 24px 32px;
      display: grid;
      grid-template-columns: 356px 1fr;
      gap: 20px;
    }

    @media (max-width: 860px) {
      .lab-shell { grid-template-columns: 1fr; }
    }

    .lab-header {
      grid-column: 1 / -1;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 18px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
    }

    .lab-title-group {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .lab-title-group svg {
      color: var(--accent);
      flex-shrink: 0;
    }

    .lab-title {
      font-size: 16px;
      font-weight: 650;
      letter-spacing: 0.2px;
    }

    .lab-sub {
      font-size: 12px;
      color: var(--muted);
    }

    .lab-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .seg {
      display: inline-flex;
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 10px;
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
      transition: background 140ms ease, color 140ms ease;
    }

    .seg-btn:hover { color: var(--text); }
    .seg-btn.active {
      background: var(--accent-soft);
      color: var(--accent);
    }

    .toggle-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text);
      font-size: 12px;
      font-weight: 550;
      padding: 6px 11px;
      border-radius: 10px;
      cursor: pointer;
      transition: border-color 140ms ease, background 140ms ease;
    }

    .toggle-btn.active {
      border-color: var(--accent);
      background: var(--accent-soft);
      color: var(--accent);
    }

    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
    }

    .panel-title {
      font-size: 12px;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--muted);
      margin: 0 0 10px;
    }

    .action-group + .action-group { margin-top: 14px; }

    .action-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    .act-btn {
      text-align: left;
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 9px;
      padding: 7px 10px;
      font-size: 12px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 2px;
      transition: border-color 140ms ease, background 140ms ease, transform 120ms ease;
    }

    .act-btn:hover {
      border-color: rgba(143, 162, 255, 0.45);
      transform: translateY(-1px);
    }

    .act-btn.active {
      border-color: var(--accent);
      background: var(--accent-soft);
    }

    .act-name { font-weight: 600; }
    .act-meta { font-size: 10.5px; color: var(--muted); font-family: ui-monospace, Consolas, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .stage-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .stage-viewport {
      position: relative;
      height: 410px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background-color: #0e1320;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 24px 24px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding-bottom: 48px;
    }

    .mock-composer {
      width: min(460px, calc(100% - 40px));
      height: 54px;
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.04);
      position: relative;
      display: flex;
      align-items: center;
      padding: 0 16px;
      color: var(--muted);
      font-size: 12px;
    }

    /* Override fixed/hidden safeguards so #ag-gemini-pet-dock mounts cleanly in lab */
    #labComposerMount #ag-gemini-pet-dock {
      display: flex !important;
      right: 54px;
      bottom: calc(100% - 8px);
    }

    .desktop-stage-host {
      position: relative;
      width: 220px;
      height: 240px;
      display: none;
      align-items: flex-end;
      justify-content: center;
      margin-bottom: 14px;
    }

    .desktop-stage-host .main-wrap {
      width: 175px;
      height: 202px;
      position: relative;
    }

    .overlay-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 99;
      display: none;
    }

    .overlay-layer.visible { display: block; }

    .bbox-box {
      position: absolute;
      border: 1px dashed rgba(56, 189, 248, 0.85);
      background: rgba(56, 189, 248, 0.05);
    }

    .bbox-label {
      position: absolute;
      left: 0;
      top: -16px;
      font-size: 10px;
      font-family: ui-monospace, Consolas, monospace;
      color: #7dd3fc;
      background: rgba(11, 14, 23, 0.88);
      padding: 1px 4px;
      border-radius: 4px;
      white-space: nowrap;
    }

    .origin-dot {
      position: absolute;
      width: 9px;
      height: 9px;
      margin-left: -4.5px;
      margin-top: -4.5px;
      border-radius: 999px;
      background: #fb7185;
      border: 1.5px solid #fff;
      box-shadow: 0 0 0 2px rgba(251, 113, 133, 0.35);
    }

    .drag-zone-hint {
      position: absolute;
      top: 12px;
      left: 14px;
      font-size: 11.5px;
      color: var(--muted);
      background: rgba(15, 23, 42, 0.78);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 5px 9px;
      z-index: 20;
    }

    .telemetry-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .stat-card {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
    }

    .stat-k { font-size: 11px; color: var(--muted); margin-bottom: 3px; }
    .stat-v { font-size: 12.5px; font-weight: 600; font-family: ui-monospace, Consolas, monospace; color: var(--text); }

    .rapid-log {
      margin-top: 8px;
      font-size: 11.5px;
      font-family: ui-monospace, Consolas, monospace;
      color: var(--muted);
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
      min-height: 54px;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="lab-shell">
    <header class="lab-header">
      <div class="lab-title-group">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
        <div>
          <div class="lab-title">Gemini Pet Motion Lab</div>
          <div class="lab-sub">离线动效验收台 · 单动作触发 / 慢放倍速 / 锚点与边界框可视化</div>
        </div>
      </div>

      <div class="lab-toolbar">
        <div class="seg" role="group" aria-label="Playback Speed">
          <button type="button" class="seg-btn" data-speed="0.25">0.25x</button>
          <button type="button" class="seg-btn" data-speed="0.5">0.5x</button>
          <button type="button" class="seg-btn active" data-speed="1">1x</button>
        </div>

        <button type="button" class="toggle-btn active" id="toggleOverlayBtn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="4 3" />
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          </svg>
          锚点 &amp; 边界框
        </button>

        <button type="button" class="toggle-btn" id="rapidTestBtn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          状态连切防鬼畜测试
        </button>
      </div>
    </header>

    <aside class="panel">
      <div class="action-group">
        <h2 class="panel-title">Composer 输入框端动作</h2>
        <div class="action-grid" id="composerActions"></div>
      </div>
      <div class="action-group">
        <h2 class="panel-title">Desktop 桌面端动作</h2>
        <div class="action-grid" id="desktopActions"></div>
      </div>
    </aside>

    <main class="panel stage-panel">
      <div class="stage-viewport" id="stageViewport">
        <div class="drag-zone-hint" id="stageHint">点击左侧动作按钮预览；在拖拽模式下可左右拖动主角色体验阻尼倾斜与松手落地回弹</div>

        <div class="desktop-stage-host" id="desktopStageHost">
          <div class="main-wrap" id="desktopMainWrap"></div>
        </div>

        <div class="mock-composer" id="labComposerMount">
          <span>模拟输入框锚点（支持拖拽测试）</span>
          <div id="ag-gemini-pet-dock" data-gp-live="1">
            <div class="gp-toast" id="labToast" style="display:none">
              <div class="gp-toast-row">
                <span class="gp-toast-dot"></span>
                <span class="gp-toast-txt" id="labToastTxt">待机中</span>
              </div>
            </div>
            <div class="gp-stage">
              <div class="gp-chibis" id="labChibis" style="display:none"></div>
              <div class="gp-props" id="labProps" style="display:none">
                <svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges"><rect x="3" y="2" width="11" height="8" fill="#d97757"/><rect x="6" y="4" width="1" height="3" fill="#18181b"/><rect x="10" y="4" width="1" height="3" fill="#18181b"/><rect x="4" y="10" width="1" height="4" fill="#d97757"/><rect x="12" y="10" width="1" height="4" fill="#d97757"/></svg>
                <div class="gp-pix-catwrap">
                  <svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="3" width="10" height="8" fill="#9b7ede"/><rect x="4" y="5" width="1" height="3" fill="#18181b"/><rect x="9" y="5" width="1" height="3" fill="#18181b"/><rect x="3" y="11" width="1" height="4" fill="#9b7ede"/><rect x="10" y="11" width="1" height="4" fill="#9b7ede"/></svg>
                </div>
              </div>
              <div class="gp-main" id="labMain">
                <div class="gp-shadow" id="labShadow"></div>
                <img id="labMainImg" src="../assets/sprites/gemini/idle.webp" alt="Gemini 娘" />
                <div class="lr-stage" id="labLiveRig" style="display:none" data-expr="idle" data-ear="idle" data-tail="idle">
                  <img class="lr-tail" src="../assets/sprites/gemini/live-tail.webp" alt="" />
                  <img class="lr-ear-l" src="../assets/sprites/gemini/live-ear-l.webp" alt="" />
                  <img class="lr-ear-r" src="../assets/sprites/gemini/live-ear-r.webp" alt="" />
                  <img class="lr-body" id="labLiveBody" src="../assets/sprites/gemini/live-body.webp" alt="Gemini 娘" />
                  <img class="lr-expr" id="labLiveExpr" style="display:none" src="" alt="" />
                  <img class="lr-bangs" id="labLiveBangs" style="display:none" src="../assets/sprites/gemini/live-bangs.webp" alt="" />
                </div>
                <div class="gp-rig" id="labRig" style="display:none">
                  <img class="gp-rig-tail" src="../assets/sprites/gemini/rig-tail.webp" alt="" />
                  <img class="gp-rig-legl" src="../assets/sprites/gemini/rig-leg-l.webp" alt="" />
                  <img class="gp-rig-legr" src="../assets/sprites/gemini/rig-leg-r.webp" alt="" />
                  <img class="gp-rig-body" src="../assets/sprites/gemini/rig-body.webp" alt="" />
                </div>
                <svg class="gp-pat-hand" id="labPatHand" style="display:none" viewBox="0 0 36 28">
                  <path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/>
                  <path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
                <span class="gp-fx" id="labFx" style="display:none"></span>
              </div>
            </div>
          </div>
        </div>

        <div class="overlay-layer visible" id="overlayLayer"></div>
      </div>

      <div class="telemetry-bar">
        <div class="stat-card">
          <div class="stat-k">当前动作</div>
          <div class="stat-v" id="statAction">idle (gpFloat)</div>
        </div>
        <div class="stat-card">
          <div class="stat-k">当前倍速</div>
          <div class="stat-v" id="statSpeed">1x</div>
        </div>
        <div class="stat-card">
          <div class="stat-k">变换锚点 (transform-origin)</div>
          <div class="stat-v" id="statOrigin">center bottom</div>
        </div>
      </div>

      <div class="rapid-log" id="rapidLog">
        状态防抽搐监控：点击「状态连切防鬼畜测试」将每 150ms 注入一次状态跳变，验证 600ms 最短展示保护。
      </div>
    </main>
  </div>

  <script>
    const SPRITE_BASE = '../assets/sprites/gemini/';
    const MAIN_MAP = ${spriteMapJson};
    const CHIBI_MAP = ${chibiMapJson};
    const NAPE_CFG = ${napeCfgJson};

    const COMPOSER_ACTIONS = [
      { id: 'nape-lift', name: '后颈拎起', meta: '50% 14% · 重力微拉 + 轻晃', sprite: 'grab-nape-squint.webp', cls: 'gp-dragged', napeDemo: 'lift', fx: '💦' },
      { id: 'nape-swing', name: '拖拽甩动', meta: '二阶钟摆阻尼 + 悬空甩动', sprite: 'grab-nape-squint.webp', cls: 'gp-dragged', napeDemo: 'swing', fx: '💦' },
      { id: 'land', name: '落地回弹', meta: 'Squash & Stretch · 0.42s', sprite: 'idle.webp', cls: 'gp-land', oneShot: true },
      { id: 'floating', name: '浮空悬停', meta: '双频非对称漂浮 + 影子联动', sprite: 'float.webp', cls: 'gp-floating' },
      { id: 'state-cycle', name: '状态切换', meta: '微弹过渡 · 消除硬切感', sprite: 'idle.webp', cls: '', stateCycle: true },
      { id: 'idle', name: '待机呼吸', meta: 'gpFloat · 3.6s 有机曲线', sprite: 'idle.webp', cls: '' },
      { id: 'happy', name: '开心跳跃', meta: 'gpJump + ShadowJump', sprite: 'celebrate-confetti.webp', cls: 'gp-happy' },
      { id: 'praising', name: '摸头夸夸', meta: 'gpPraiseLean · 统一右倾', sprite: 'happy.webp', cls: 'gp-praising', fx: '♥' },
      { id: 'pat', name: '被摸头手势', meta: 'gpPatHand · 75% 80%', sprite: 'pat.webp', cls: 'gp-happy', pat: true, fx: '♥' },
      { id: 'loaf', name: '趴着小憩', meta: 'gpLoafBreath · Q版画风', sprite: 'loaf.webp', cls: 'gp-loaf' },
      { id: 'walking', name: '巡逻散步', meta: 'gpWalkBob + translate3d', sprite: 'running.webp', cls: 'gp-walking', walk: true },
      { id: 'dizzy', name: '晕眩摇晃', meta: 'gpDizzyWobble · 0.36s', sprite: 'dizzy.webp', cls: 'gp-dizzy', fx: '💫' },
      { id: 'thinking', name: '思考规划', meta: 'thinking.webp', sprite: 'thinking.webp', cls: '' },
      { id: 'chibi', name: 'Q版子代理被夸', meta: 'gpChibi + gp-praised', sprite: 'idle.webp', cls: '', showChibi: true },
      { id: 'pixel-props', name: '像素小摆件跳', meta: 'gpPixHopOnce', sprite: 'idle.webp', cls: '', showProps: true },
    ];

    const DESKTOP_ACTIONS = [
      { id: 'desk-celebrate', name: '桌面庆祝跳', meta: 'celebrateJump · 体积守恒', sprite: 'celebrate-confetti.webp', cls: 'gemini-celebrate' },
      { id: 'desk-sleep', name: '桌面睡眠呼吸', meta: 'sleepBreath + Zzz', sprite: 'sleeping.webp', cls: 'gemini-sleep', extra: '<span class="zzz-overlay">Zzz</span>' },
      { id: 'desk-praise', name: '桌面摸头夸夸', meta: 'praiseLean · 统一右倾', sprite: 'happy.webp', cls: 'gemini-praise' },
      { id: 'desk-pat', name: '桌面被摸头', meta: 'pat-hand-svg · 75% 80%', sprite: 'pat.webp', cls: 'gemini-celebrate', patSvg: true },
    ];

    const stageViewport = document.getElementById('stageViewport');
    const labComposerMount = document.getElementById('labComposerMount');
    const desktopStageHost = document.getElementById('desktopStageHost');
    const desktopMainWrap = document.getElementById('desktopMainWrap');
    const dockEl = document.getElementById('ag-gemini-pet-dock');
    const mainEl = document.getElementById('labMain');
    const mainImg = document.getElementById('labMainImg');
    const labLiveRig = document.getElementById('labLiveRig');
    const labLiveBody = document.getElementById('labLiveBody');
    const labLiveExpr = document.getElementById('labLiveExpr');
    const labLiveBangs = document.getElementById('labLiveBangs');
    const rigEl = document.getElementById('labRig');

    function showLabLiveRig(expr, earMode, tailMode, tiltDeg) {
      rigEl.style.display = 'none';
      mainImg.style.display = 'none';
      labLiveRig.style.display = '';
      const isIdle = !expr || expr === 'idle';
      labLiveBody.src = SPRITE_BASE + (isIdle ? 'live-body.webp' : 'live-body-blank.webp');
      if (isIdle) {
        labLiveExpr.style.display = 'none';
        labLiveBangs.style.display = 'none';
      } else {
        labLiveExpr.src = SPRITE_BASE + 'live-expr-' + expr + '.webp';
        labLiveExpr.style.display = '';
        labLiveBangs.style.display = '';
      }
      labLiveRig.setAttribute('data-expr', expr || 'idle');
      labLiveRig.setAttribute('data-ear', earMode || 'idle');
      labLiveRig.setAttribute('data-tail', tailMode || 'idle');
      labLiveRig.style.transform = tiltDeg ? ('rotate(' + tiltDeg + 'deg)') : '';
    }

    function hideLabLiveRig() {
      labLiveRig.style.display = 'none';
    }
    const patHandEl = document.getElementById('labPatHand');
    const fxEl = document.getElementById('labFx');
    const chibisEl = document.getElementById('labChibis');
    const propsEl = document.getElementById('labProps');
    const toastEl = document.getElementById('labToast');
    const toastTxtEl = document.getElementById('labToastTxt');
    const overlayLayer = document.getElementById('overlayLayer');
    const statAction = document.getElementById('statAction');
    const statSpeed = document.getElementById('statSpeed');
    const statOrigin = document.getElementById('statOrigin');
    const rapidLog = document.getElementById('rapidLog');

    let currentSpeed = 1;
    let showOverlay = true;
    let currentActionId = 'idle';
    let walkAnimTimer = null;
    let stateCycleTimer = null;
    let napeDemoRaf = 0;
    let rapidTimer = null;
    const shadowEl = mainEl.querySelector('.gp-shadow');

    function computeLabShadow(liftPx) {
      const t = Math.max(0, Math.min(1, liftPx / 160));
      const eased = 1 - Math.pow(1 - t, 1.6);
      return {
        scale: +(1 - eased * 0.58).toFixed(3),
        opacity: +(0.9 - eased * 0.74).toFixed(3),
      };
    }

    function syncPlaybackRate() {
      try {
        const anims = stageViewport.getAnimations({ subtree: true });
        for (const a of anims) {
          a.playbackRate = currentSpeed;
        }
      } catch {}
    }

    function clearWalkDemo() {
      if (walkAnimTimer) { clearInterval(walkAnimTimer); walkAnimTimer = null; }
      if (stateCycleTimer) { clearInterval(stateCycleTimer); stateCycleTimer = null; }
      if (napeDemoRaf) { cancelAnimationFrame(napeDemoRaf); napeDemoRaf = 0; }
      dockEl.style.transition = '';
      dockEl.style.transform = '';
      mainEl.style.transform = '';
      mainEl.style.transformOrigin = '';
      if (shadowEl) {
        shadowEl.style.transform = '';
        shadowEl.style.opacity = '';
        shadowEl.style.display = '';
      }
      mainEl.classList.remove('gp-flip-left');
    }

    function renderActionButtons() {
      const cWrap = document.getElementById('composerActions');
      const dWrap = document.getElementById('desktopActions');
      cWrap.innerHTML = COMPOSER_ACTIONS.map((a) =>
        '<button type="button" class="act-btn' + (a.id === currentActionId ? ' active' : '') + '" data-kind="composer" data-id="' + a.id + '">' +
          '<span class="act-name">' + a.name + '</span>' +
          '<span class="act-meta">' + a.meta + '</span>' +
        '</button>'
      ).join('');
      dWrap.innerHTML = DESKTOP_ACTIONS.map((a) =>
        '<button type="button" class="act-btn' + (a.id === currentActionId ? ' active' : '') + '" data-kind="desktop" data-id="' + a.id + '">' +
          '<span class="act-name">' + a.name + '</span>' +
          '<span class="act-meta">' + a.meta + '</span>' +
        '</button>'
      ).join('');
      document.querySelectorAll('.act-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const kind = btn.getAttribute('data-kind');
          triggerAction(kind, id);
        });
      });
    }

    function triggerAction(kind, id) {
      currentActionId = id;
      clearWalkDemo();
      renderActionButtons();

      if (kind === 'desktop') {
        labComposerMount.style.display = 'none';
        desktopStageHost.style.display = 'flex';
        const act = DESKTOP_ACTIONS.find((x) => x.id === id) || DESKTOP_ACTIONS[0];
        const pat = act.patSvg
          ? '<svg class="pat-hand-svg" viewBox="0 0 36 28"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg><span class="heart-overlay">♥</span>'
          : (act.extra || '');
        desktopMainWrap.innerHTML =
          '<div class="' + act.cls + '" style="position:relative;width:100%;height:100%">' +
            pat +
            '<img class="pet-sprite" src="' + SPRITE_BASE + act.sprite + '" alt="Desktop Pet" />' +
          '</div>';
        statAction.textContent = act.id + ' (' + act.cls + ')';
        const targetEl = desktopMainWrap.firstElementChild;
        statOrigin.textContent = targetEl ? getComputedStyle(targetEl).transformOrigin : '-';
        requestAnimationFrame(syncPlaybackRate);
        return;
      }

      desktopStageHost.style.display = 'none';
      labComposerMount.style.display = 'flex';
      const act = COMPOSER_ACTIONS.find((x) => x.id === id) || COMPOSER_ACTIONS[0];

      mainEl.className = 'gp-main';
      mainEl.style.transform = '';
      void mainEl.offsetWidth;
      if (act.cls) mainEl.classList.add(act.cls);

      if (act.napeDemo) {
        hideLabLiveRig();
        rigEl.style.display = 'none';
        mainImg.style.display = '';
        mainImg.src = SPRITE_BASE + 'grab-nape-squint.webp';
        mainEl.style.transformOrigin = NAPE_CFG.napeOrigin;
        const liftPx = 56;
        let angle = 0;
        let vel = 0;
        let lastTs = performance.now();
        const startTs = lastTs;
        const stepNape = (ts) => {
          const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000)) * currentSpeed;
          lastTs = ts;
          const elapsed = ((ts - startTs) / 1000) * currentSpeed;
          const xPos = act.napeDemo === 'swing' ? Math.sin(elapsed * 2.4) * 72 : 0;
          const vx = act.napeDemo === 'swing' ? Math.cos(elapsed * 2.4) * 72 * 2.4 : 0;
          const sway = Math.sin(elapsed * Math.PI * 2 * NAPE_CFG.holdSwayFreqHz) * NAPE_CFG.holdSwayAmpDeg;
          const target = Math.max(-NAPE_CFG.maxTiltDeg, Math.min(NAPE_CFG.maxTiltDeg, vx * NAPE_CFG.velocityToAngleDeg + sway));
          const acc = NAPE_CFG.stiffness * (target - angle) - NAPE_CFG.damping * vel;
          vel += acc * dt;
          angle = Math.max(-NAPE_CFG.maxTiltDeg, Math.min(NAPE_CFG.maxTiltDeg, angle + vel * dt));
          dockEl.style.transform = 'translate3d(' + xPos.toFixed(1) + 'px,' + (-liftPx) + 'px,0)';
          mainEl.style.transform =
            'rotate(' + angle.toFixed(2) + 'deg) scale(' + NAPE_CFG.gravityPinchX + ',' + NAPE_CFG.gravityStretchY + ')';
          if (shadowEl) {
            const sh = computeLabShadow(liftPx);
            shadowEl.style.transform = 'translate3d(0,' + liftPx + 'px,0) rotate(' + (-angle).toFixed(2) + 'deg) scale(' + sh.scale + ')';
            shadowEl.style.opacity = String(sh.opacity);
          }
          napeDemoRaf = requestAnimationFrame(stepNape);
        };
        napeDemoRaf = requestAnimationFrame(stepNape);
      } else if (act.stateCycle) {
        const cycle = [
          { expr: 'idle', ear: 'idle', tail: 'idle', tilt: 0, label: 'idle (待机 · 分层Rig)' },
          { expr: 'thinking', ear: 'think', tail: 'think', tilt: -2.4, label: 'thinking (思考 · 分层Rig)' },
          { expr: 'happy', ear: 'perk', tail: 'wag', tilt: 0, label: 'happy (开心 · 分层Rig)' },
          { expr: 'surprised', ear: 'perk', tail: 'alert', tilt: 0, label: 'surprised (惊呆 · 分层Rig)' },
          { expr: 'sleeping', ear: 'rest', tail: 'rest', tilt: 2, label: 'sleeping (小憩 · 分层Rig)' },
        ];
        let ci = 0;
        const applyCycle = () => {
          const item = cycle[ci % cycle.length];
          ci++;
          showLabLiveRig(item.expr, item.ear, item.tail, item.tilt);
          statAction.textContent = 'state-cycle -> ' + item.label;
        };
        applyCycle();
        stateCycleTimer = setInterval(applyCycle, Math.round(1200 / currentSpeed));
      } else if (act.isRig) {
        hideLabLiveRig();
        mainImg.style.display = 'none';
        rigEl.style.display = '';
        dockEl.style.transform = 'translate3d(0px, -42px, 0)';
      } else if (act.id === 'loaf') {
        hideLabLiveRig();
        rigEl.style.display = 'none';
        mainImg.style.display = '';
        mainImg.src = SPRITE_BASE + act.sprite;
      } else {
        const liveMap = {
          idle: ['idle', 'idle', 'idle', 0],
          land: ['idle', 'idle', 'idle', 0],
          happy: ['happy', 'perk', 'wag', 0],
          praising: ['happy', 'perk', 'wag', 0],
          pat: ['squint', 'perk', 'wag', 1.5],
          floating: ['happy', 'perk', 'idle', 0],
          dizzy: ['squint', 'airplane', 'alert', 0],
          thinking: ['thinking', 'think', 'think', -2.4],
          walking: ['happy', 'perk', 'wag', 0],
          chibi: ['happy', 'perk', 'wag', 0],
          'pixel-props': ['happy', 'perk', 'wag', 0],
        };
        const preset = liveMap[act.id];
        if (preset) {
          showLabLiveRig(preset[0], preset[1], preset[2], preset[3]);
        } else {
          hideLabLiveRig();
          rigEl.style.display = 'none';
          mainImg.style.display = '';
          mainImg.src = SPRITE_BASE + act.sprite;
        }
      }

      patHandEl.style.display = act.pat ? '' : 'none';
      fxEl.style.display = act.fx ? '' : 'none';
      fxEl.textContent = act.fx || '';

      if (act.showChibi) {
        chibisEl.style.display = '';
        chibisEl.innerHTML =
          '<div class="gp-chibi-wrap"><div class="gp-chibi gp-praised">' +
            '<svg class="pat-hand-svg gp-pat-hand" viewBox="0 0 36 28"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/></svg>' +
            '<span class="gp-sub-heart">♥</span>' +
            '<img src="' + SPRITE_BASE + CHIBI_MAP.praised + '" alt="chibi" />' +
          '</div></div>';
      } else {
        chibisEl.style.display = 'none';
        chibisEl.innerHTML = '';
      }

      if (act.showProps) {
        propsEl.style.display = '';
        propsEl.classList.remove('gp-props-hop');
        void propsEl.offsetWidth;
        propsEl.classList.add('gp-props-hop');
      } else {
        propsEl.style.display = 'none';
        propsEl.classList.remove('gp-props-hop');
      }

      if (act.walk) {
        let dir = -1;
        const step = () => {
          dir *= -1;
          mainEl.classList.toggle('gp-flip-left', dir > 0);
          dockEl.style.transition = 'transform ' + (1.8 / currentSpeed).toFixed(2) + 's cubic-bezier(0.22, 1, 0.36, 1)';
          dockEl.style.transform = 'translate3d(' + (dir * 90) + 'px, 0, 0)';
        };
        step();
        walkAnimTimer = setInterval(step, Math.round(2000 / currentSpeed));
      }

      if (act.oneShot) {
        // Restart animation cleanly for repeated clicks
        mainEl.style.animation = 'none';
        void mainEl.offsetWidth;
        mainEl.style.animation = '';
      }

      statAction.textContent = act.id + ' (' + (act.cls || 'gpFloat') + ')';
      statOrigin.textContent = getComputedStyle(mainEl).transformOrigin;
      requestAnimationFrame(syncPlaybackRate);
    }

    // Drag & drop nape-scruff pendulum + lift-linked shadow + landing bounce inside lab
    let labDragging = false;
    let labStartX = 0;
    let labStartY = 0;
    let labLastX = 0;
    let labLastMoveTs = 0;
    let labVxPerSec = 0;
    let labTilt = 0;
    let labTiltVel = 0;
    let labLastFrameTs = 0;
    let labDx = 0;
    let labDy = 0;
    let labDragRaf = 0;
    let labDragStartedAt = 0;
    let labLastSq = false;

    function tickLabDrag(ts) {
      labDragRaf = 0;
      if (!labDragging) return;
      const nowTs = typeof ts === 'number' ? ts : performance.now();
      const dt = labLastFrameTs ? Math.min(0.05, Math.max(0.001, (nowTs - labLastFrameTs) / 1000)) : 1 / 60;
      labLastFrameTs = nowTs;
      const sway = Math.sin((nowTs / 1000) * Math.PI * 2 * NAPE_CFG.holdSwayFreqHz) * NAPE_CFG.holdSwayAmpDeg;
      const target = Math.max(-NAPE_CFG.maxTiltDeg, Math.min(NAPE_CFG.maxTiltDeg, labVxPerSec * NAPE_CFG.velocityToAngleDeg + sway));
      const acc = NAPE_CFG.stiffness * (target - labTilt) - NAPE_CFG.damping * labTiltVel;
      labTiltVel += acc * dt;
      labTilt = Math.max(-NAPE_CFG.maxTiltDeg, Math.min(NAPE_CFG.maxTiltDeg, labTilt + labTiltVel * dt));
      labVxPerSec *= 0.72;
      if (Math.abs(labVxPerSec) < 4) labVxPerSec = 0;

      dockEl.style.transform = 'translate3d(' + labDx.toFixed(1) + 'px,' + labDy.toFixed(1) + 'px,0)';
      mainEl.style.transformOrigin = NAPE_CFG.napeOrigin;
      mainEl.style.transform =
        'rotate(' + labTilt.toFixed(2) + 'deg) scale(' + NAPE_CFG.gravityPinchX + ',' + NAPE_CFG.gravityStretchY + ')';
      if (shadowEl) {
        const lift = Math.max(8, -labDy);
        const sh = computeLabShadow(lift);
        shadowEl.style.transform = 'translate3d(0,' + Math.min(92, lift).toFixed(1) + 'px,0) rotate(' + (-labTilt).toFixed(2) + 'deg) scale(' + sh.scale + ')';
        shadowEl.style.opacity = String(sh.opacity);
      }
      labDragRaf = requestAnimationFrame(tickLabDrag);
    }

    mainEl.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      clearWalkDemo();
      labDragging = true;
      labStartX = e.clientX;
      labStartY = e.clientY;
      labLastX = e.clientX;
      labLastMoveTs = performance.now();
      labLastFrameTs = labLastMoveTs;
      labDragStartedAt = Date.now();
      labLastSq = false;
      labDx = 0;
      labDy = 0;
      labTilt = 0;
      labTiltVel = 0;
      labVxPerSec = 0;
      mainEl.className = 'gp-main gp-dragged';
      mainEl.style.transformOrigin = NAPE_CFG.napeOrigin;
      hideLabLiveRig();
      rigEl.style.display = 'none';
      mainImg.style.display = '';
      mainImg.src = SPRITE_BASE + 'grab-nape-squint.webp';
      dockEl.classList.add('gp-no-trans');
      statOrigin.textContent = NAPE_CFG.napeOrigin;
      labDragRaf = requestAnimationFrame(tickLabDrag);
    });

    window.addEventListener('mousemove', (e) => {
      if (!labDragging) return;
      labDx = Math.max(-180, Math.min(80, e.clientX - labStartX));
      labDy = Math.max(-160, Math.min(10, e.clientY - labStartY));
      const nowPerf = performance.now();
      const dtMove = Math.max(0.008, (nowPerf - labLastMoveTs) / 1000);
      labLastMoveTs = nowPerf;
      const vx = e.clientX - labLastX;
      labLastX = e.clientX;
      const rawVx = Math.max(-1800, Math.min(1800, vx / dtMove));
      labVxPerSec = labVxPerSec * 0.45 + rawVx * 0.55;
    });

    window.addEventListener('mouseup', () => {
      if (!labDragging) return;
      labDragging = false;
      if (labDragRaf) { cancelAnimationFrame(labDragRaf); labDragRaf = 0; }
      dockEl.classList.remove('gp-no-trans');
      mainEl.style.transform = '';
      mainEl.style.transformOrigin = '';
      if (shadowEl) {
        shadowEl.style.transform = '';
        shadowEl.style.opacity = '';
      }
      rigEl.style.display = 'none';
      showLabLiveRig('idle', 'idle', 'idle', 0);
      statOrigin.textContent = 'center bottom';
      const dropMs = Math.round(Math.min(440, Math.max(170, 140 + Math.abs(labDy) * 1.3)) / currentSpeed);
      dockEl.style.transition = 'transform ' + dropMs + 'ms cubic-bezier(0.32, 0, 0.84, 0.48)';
      dockEl.style.transform = 'translate3d(0px, 0px, 0)';
      setTimeout(() => {
        dockEl.style.transition = '';
        dockEl.style.transform = '';
        mainEl.className = 'gp-main gp-land';
        requestAnimationFrame(syncPlaybackRate);
      }, dropMs);
    });

    // Speed buttons
    document.querySelectorAll('[data-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentSpeed = Number(btn.getAttribute('data-speed') || '1');
        document.querySelectorAll('[data-speed]').forEach((b) => b.classList.toggle('active', b === btn));
        statSpeed.textContent = currentSpeed + 'x';
        syncPlaybackRate();
      });
    });

    // Overlay toggle
    document.getElementById('toggleOverlayBtn').addEventListener('click', (e) => {
      showOverlay = !showOverlay;
      e.currentTarget.classList.toggle('active', showOverlay);
      overlayLayer.classList.toggle('visible', showOverlay);
    });

    // Rapid state switch anti-twitch simulator (600ms min-hold)
    document.getElementById('rapidTestBtn').addEventListener('click', () => {
      if (rapidTimer) { clearInterval(rapidTimer); rapidTimer = null; }
      const seq = ['thinking', 'writing', 'reading', 'terminal', 'thinking', 'idle'];
      let idx = 0;
      let held = 'idle';
      let heldAt = Date.now();
      const MIN_HOLD = Math.round(600 / currentSpeed);
      const STEP_MS = Math.round(150 / currentSpeed);
      rapidLog.textContent = '开始连切测试 (输入间隔 ' + STEP_MS + 'ms / 最短保护 ' + MIN_HOLD + 'ms)...';

      rapidTimer = setInterval(() => {
        if (idx >= seq.length) {
          clearInterval(rapidTimer);
          rapidTimer = null;
          held = 'idle';
          mainImg.src = SPRITE_BASE + (MAIN_MAP[held] || 'idle.webp');
          rapidLog.textContent += ' -> 结束归位: idle';
          return;
        }
        const incoming = seq[idx++];
        const now = Date.now();
        if (now - heldAt >= MIN_HOLD) {
          held = incoming;
          heldAt = now;
          mainImg.src = SPRITE_BASE + (MAIN_MAP[held] || 'idle.webp');
          rapidLog.textContent += ' [' + incoming + ' -> 放行]';
        } else {
          rapidLog.textContent += ' [' + incoming + ' -> 拦截保持 ' + held + ']';
        }
      }, STEP_MS);
    });

    // Live bounding-box & transform-origin overlay loop
    function drawOverlay() {
      if (showOverlay) {
        const vpRect = stageViewport.getBoundingClientRect();
        const targets = [
          { el: mainEl, label: 'gp-main', color: '#38bdf8', lStyle: 'left:-104px;top:0' },
          { el: document.getElementById('labShadow'), label: 'gp-shadow', color: '#a78bfa', lStyle: 'left:calc(100% + 6px);top:0' },
          { el: rigEl.querySelector('.gp-rig-tail'), label: 'rig-tail', color: '#fbbf24', lStyle: 'left:calc(100% + 6px);top:0' },
          { el: rigEl.querySelector('.gp-rig-legl'), label: 'rig-legL', color: '#34d399', lStyle: 'left:-98px;top:36px' },
          { el: rigEl.querySelector('.gp-rig-legr'), label: 'rig-legR', color: '#34d399', lStyle: 'left:calc(100% + 6px);top:36px' },
          { el: patHandEl, label: 'gp-pat-hand', color: '#fb7185', lStyle: 'left:calc(100% + 6px);top:-4px' },
          { el: desktopMainWrap.firstElementChild, label: 'desktop-pet', color: '#38bdf8', lStyle: 'left:-122px;top:0' },
          { el: desktopMainWrap.querySelector('.pat-hand-svg'), label: 'pat-hand-svg', color: '#fb7185', lStyle: 'left:calc(100% + 6px);top:-4px' },
        ];

        let html = '';
        for (const t of targets) {
          if (!t.el) continue;
          const r = t.el.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) continue;
          const left = r.left - vpRect.left;
          const top = r.top - vpRect.top;
          const cs = getComputedStyle(t.el);
          const parts = (cs.transformOrigin || '50% 50%').split(' ');
          const ox = parseFloat(parts[0]) || 0;
          const oy = parseFloat(parts[1]) || 0;
          // Approximate origin point inside rendered box
          const wBase = parseFloat(cs.width) || t.el.clientWidth || r.width;
          const hBase = parseFloat(cs.height) || t.el.clientHeight || r.height;
          const dotX = left + (ox / (wBase || 1)) * r.width;
          const dotY = top + (oy / (hBase || 1)) * r.height;
          html +=
            '<div class="bbox-box" style="left:' + left.toFixed(1) + 'px;top:' + top.toFixed(1) + 'px;width:' + r.width.toFixed(1) + 'px;height:' + r.height.toFixed(1) + 'px;border-color:' + t.color + '">' +
              '<span class="bbox-label" style="color:' + t.color + ';' + t.lStyle + '">' + t.label + ' (' + Math.round(ox) + ',' + Math.round(oy) + ')</span>' +
            '</div>' +
            '<div class="origin-dot" style="left:' + dotX.toFixed(1) + 'px;top:' + dotY.toFixed(1) + 'px"></div>';
        }
        overlayLayer.innerHTML = html;
      }
      requestAnimationFrame(drawOverlay);
    }

    triggerAction('composer', 'idle');
    requestAnimationFrame(drawOverlay);
  </script>
</body>
</html>
`;
}
