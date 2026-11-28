import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const COMPACT_DIR = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'gemini_compact');
const FULL_DIR = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'gemini');
const SKINS_DIR = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'skins');

const NEEDED_SPRITES = [
  'idle.webp',
  'hum.webp',
  'sleeping.webp',
  'thinking.webp',
  'reading.webp',
  'writing.webp',
  'typing-bongo.webp',
  'vision-peek.webp',
  'approval-wave.webp',
  'pomodoro-tea.webp',
  'celebrate-confetti.webp',
  'running.webp',
  'searching.webp',
  'delegating.webp',
  'happy.webp',
  'proud.webp',
  'asking.webp',
  'oops.webp',
  'pat.webp',
  'float.webp',
  'rig-body.webp',
  'rig-body-squint.webp',
  'rig-leg-l.webp',
  'rig-leg-r.webp',
  'rig-tail.webp',
  'dangle-1.webp',
  'dangle-2.webp',
  'surprised.webp',
  'dizzy.webp',
  'redhot.webp',
  'coaxed.webp',
  'forgiven.webp',
  'puffed.webp',
  'sulk.webp',
  'yawn.webp',
  'idle-2.webp',
  'idle-3.webp',
  'stretch.webp',
  'drink.webp',
  'listening.webp',
  'loaf.webp',
  'tired.webp',
  'chibi/f0.webp',
  'chibi/f1.webp',
  'chibi/f2.webp',
  'chibi/f4.webp',
  'chibi/f7.webp',
  'chibi/f8.webp',
  'chibi/f10.webp',
  'chibi/f11.webp',
  'chibi/f13.webp',
  'chibi/f15.webp',
  'chibi/f16.webp',
  'chibi/f17.webp',
  'chibi/f18.webp',
  'chibi/f19.webp',
];

function loadSpriteDataMap() {
  const map = {};
  for (const rel of NEEDED_SPRITES) {
    const p1 = path.join(COMPACT_DIR, rel);
    const p2 = path.join(FULL_DIR, rel);
    const src = fs.existsSync(p1) ? p1 : fs.existsSync(p2) ? p2 : null;
    if (src) {
      map[rel] = 'data:image/webp;base64,' + fs.readFileSync(src).toString('base64');
    }
  }
  try {
    if (fs.existsSync(SKINS_DIR)) {
      for (const skinId of fs.readdirSync(SKINS_DIR)) {
        const sdir = path.join(SKINS_DIR, skinId);
        if (!fs.statSync(sdir).isDirectory()) continue;
        for (const fn of fs.readdirSync(sdir)) {
          if (fn.endsWith('.webp')) {
            map['skins/' + skinId + '/' + fn] = 'data:image/webp;base64,' + fs.readFileSync(path.join(sdir, fn)).toString('base64');
          }
        }
      }
    }
  } catch {}
  return map;
}

function getPortFilePath() {
  if (process.platform === 'win32') {
    const appData = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');
    return path.join(appData, 'Antigravity', 'DevToolsActivePort');
  }
  if (process.platform === 'darwin') {
    return path.join(os.homedir(), 'Library', 'Application Support', 'Antigravity', 'DevToolsActivePort');
  }
  const cfg = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config');
  return path.join(cfg, 'Antigravity', 'DevToolsActivePort');
}

function readDevToolsPort() {
  try {
    const p = getPortFilePath();
    if (!fs.existsSync(p)) return 0;
    const first = fs.readFileSync(p, 'utf8').split(/\r?\n/)[0]?.trim();
    const port = Number(first);
    return Number.isInteger(port) && port > 0 && port < 65536 ? port : 0;
  } catch {
    return 0;
  }
}

function isEligibleTarget(target) {
  if (!target || target.type !== 'page' || !target.webSocketDebuggerUrl) return false;
  const url = String(target.url || '').trim();
  const title = String(target.title || '').trim();
  if (!url) return false;
  const lowUrl = url.toLowerCase();
  if (
    lowUrl.startsWith('devtools://') ||
    lowUrl.startsWith('data:') ||
    lowUrl.startsWith('about:') ||
    lowUrl.startsWith('chrome:') ||
    lowUrl.startsWith('chrome-extension:') ||
    lowUrl.startsWith('edge:') ||
    lowUrl.startsWith('blob:') ||
    lowUrl.startsWith('plugin:')
  ) {
    return false;
  }
  if (/^(?:untitled|launchpad)$/i.test(title) || /\/launchpad(?:\.html)?(?:[?#]|$)/i.test(lowUrl)) return false;
  if (lowUrl.startsWith('vscode-file://') || lowUrl.startsWith('app://')) return true;
  if (lowUrl.startsWith('file://')) return /workbench|antigravity/i.test(lowUrl) || /\bantigravity\b/i.test(title);
  const m = /^(https?):\/\/(127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(\/[^?#]*)?(?:[?#]|$)/i.exec(url);
  if (!m) return false;
  const pathname = (m[3] || '/').toLowerCase();
  if (/^\/(?:viewer(?:\/|$)|sandbox(?:\/|$)|stream(?:\/|$)|api(?:\/|$))/.test(pathname)) return false;
  if (/\bantigravity\b/i.test(title)) return true;
  return m[1].toLowerCase() === 'https' && (!title || /^127\.0\.0\.1(?::\d+)?/.test(title));
}

function buildInjectScript(spritesMap, initialState) {
  const spritesJson = JSON.stringify(spritesMap);
  const stateJson = JSON.stringify(initialState);
  return `(() => {
  try {
    if (window.__geminiComposerPet && window.__geminiComposerPet.version === 24) {
      window.__geminiComposerPet.setState(${stateJson});
      return 'already-mounted';
    }
    try { window.__geminiComposerPet?.destroy?.(); } catch {}
    try {
      document.querySelectorAll('#ag-gemini-pet-dock').forEach((el) => {
        el.removeAttribute('data-gp-live');
        el.remove();
      });
    } catch {}
    const INSTANCE_ID = 'gp-' + Math.random().toString(36).slice(2) + '-' + Date.now();
    window.__geminiComposerPetInst = INSTANCE_ID;
    const isAlive = () => window.__geminiComposerPetInst === INSTANCE_ID;

    const SPRITES = ${spritesJson};
    const preloadCache = [];
    setTimeout(() => {
      try {
        for (const u of Object.values(SPRITES)) {
          const im = new Image();
          im.src = u;
          if (typeof im.decode === 'function') im.decode().catch(() => {});
          preloadCache.push(im);
        }
      } catch {}
    }, 80);
    const STATUS_LABELS = {
      idle: '待机摸鱼', bored: '无聊晃悠', sleeping: '打盹休眠',
      thinking: '思考规划', reading: '阅读资料', writing: '编写代码',
      terminal: '运行终端', searching: '联网检索', browser: '操控网页',
      delegating: '指挥子代理', celebrating: '庆祝胜利', praising: '摸头夸夸',
      waiting: '等你回应', waiting_approval: '等待审批', error: '遇到异常',
      loaf: '趴着晒太阳', floating: '反重力浮空', dragged: '被拎起来啦',
      dizzy: '眩晕星云', redhot: '炸毛红温', coaxed: '顺毛哄好',
      drink: '补充能量', stretch: '伸懒腰中', listening: '认真听打字',
      tired: '额度告急'
    };
    const MAIN_MAP = {
      idle: 'idle.webp', bored: 'hum.webp', sleeping: 'sleeping.webp',
      thinking: 'thinking.webp', reading: 'reading.webp', writing: 'typing-bongo.webp',
      terminal: 'running.webp', searching: 'searching.webp', browser: 'searching.webp',
      delegating: 'delegating.webp', celebrating: 'celebrate-confetti.webp', praising: 'happy.webp',
      waiting: 'asking.webp', waiting_approval: 'approval-wave.webp', error: 'oops.webp',
      vision: 'vision-peek.webp', pomodoro: 'pomodoro-tea.webp',
      loaf: 'loaf.webp', floating: 'float.webp', dizzy: 'dizzy.webp',
      redhot: 'redhot.webp', coaxed: 'coaxed.webp', forgiven: 'forgiven.webp',
      puffed: 'puffed.webp', sulk: 'sulk.webp', yawn: 'yawn.webp',
      drink: 'drink.webp', stretch: 'stretch.webp', listening: 'listening.webp',
      surprised: 'surprised.webp', tired: 'tired.webp',
      dangle1: 'dangle-1.webp', dangle2: 'dangle-2.webp'
    };
    const CHIBI_MAP = {
      idle: 'chibi/f0.webp', celebrating: 'chibi/f1.webp', praised: 'chibi/f16.webp',
      sleeping: 'chibi/f2.webp', terminal: 'chibi/f4.webp', reading: 'chibi/f7.webp',
      thinking: 'chibi/f8.webp', writing: 'chibi/f10.webp', delegating: 'chibi/f11.webp',
      searching: 'chibi/f13.webp', browser: 'chibi/f13.webp', waiting: 'chibi/f0.webp',
      error: 'chibi/f15.webp', loaf: 'chibi/f19.webp'
    };
    const POKE_LINES = [
      '喵！？干嘛突然戳我呀～',
      '（耳朵抖了抖）在待命呢喵✦',
      '要摸头请双击，要换地方就拎起我拖走喵～',
      '♪ 尾巴借你捏一秒，不许拽太用力！',
      '主人写代码的时候记得多喝水喵💧'
    ];

    const STYLE_ID = 'ag-gemini-pet-composer-css';
    if (!document.getElementById(STYLE_ID)) {
      const st = document.createElement('style');
      st.id = STYLE_ID;
      st.textContent = \`
        @keyframes gpFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
        @keyframes gpRigPendulum {
          0% { transform: rotate(-4.5deg) translateY(0px); }
          50% { transform: rotate(0deg) translateY(-2.5px); }
          100% { transform: rotate(4.5deg) translateY(0px); }
        }
        @keyframes gpRigKickL {
          0%, 100% { transform: rotate(28deg) translateY(-2.5px) scaleY(0.93); }
          50% { transform: rotate(-16deg) translateY(1px) scaleY(1); }
        }
        @keyframes gpRigKickR {
          0%, 100% { transform: rotate(16deg) translateY(1px) scaleY(1); }
          50% { transform: rotate(-28deg) translateY(-2.5px) scaleY(0.93); }
        }
        @keyframes gpRigTail {
          0% { transform: rotate(-16deg); }
          100% { transform: rotate(16deg); }
        }
        #ag-gemini-pet-dock .gp-rig {
          position: relative;
          width: 100%;
          height: 100%;
          pointer-events: none;
          transform-origin: center 14%;
          animation: gpRigPendulum 0.42s ease-in-out infinite alternate;
        }
        #ag-gemini-pet-dock .gp-rig img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          pointer-events: none;
          transition: none !important;
          filter: drop-shadow(0 2px 5px rgba(0,0,0,0.45));
        }
        #ag-gemini-pet-dock .gp-rig-tail {
          z-index: 1;
          transform-origin: 66.0% 71.3%;
          animation: gpRigTail 0.22s ease-in-out infinite alternate;
        }
        #ag-gemini-pet-dock .gp-rig-legl {
          z-index: 2;
          transform-origin: 41.5% 73.2%;
          animation: gpRigKickL 0.21s ease-in-out infinite;
        }
        #ag-gemini-pet-dock .gp-rig-legr {
          z-index: 2;
          transform-origin: 57.2% 72.9%;
          animation: gpRigKickR 0.21s ease-in-out infinite;
        }
        #ag-gemini-pet-dock .gp-rig-body {
          z-index: 3;
        }
        @keyframes gpLoafBreath { 0%,100% { transform: translateY(3px) scaleY(1) scaleX(1); } 50% { transform: translateY(4.5px) scaleY(0.96) scaleX(1.03); } }
        @keyframes gpZeroG { 0%,100% { transform: translateY(-2px) rotate(-2deg); } 50% { transform: translateY(-10px) rotate(2.5deg); } }
        @keyframes gpDizzyWobble { 0%,100% { transform: rotate(-7deg) translateX(-2px); } 50% { transform: rotate(7deg) translateX(2px); } }
        @keyframes gpBounceLand { 0% { transform: translateY(-12px) scaleX(0.94) scaleY(1.08); } 45% { transform: translateY(4px) scaleX(1.12) scaleY(0.86); } 75% { transform: translateY(-3px) scaleX(0.98) scaleY(1.02); } 100% { transform: translateY(0px) scale(1); } }
        @keyframes gpWalkBob { 0%,100% { transform: translateY(0px) rotate(-2deg); } 50% { transform: translateY(-3px) rotate(2deg); } }
        @keyframes gpJump { 0%,100% { transform: translateY(0px) scale(1); } 40% { transform: translateY(-7px) scale(1.03); } }
        @keyframes gpPraiseLean { 0%,100% { transform: translate(0px,0px) rotate(-3deg); } 50% { transform: translate(-4px,-4px) rotate(-7deg); } }
        @keyframes gpChibi { 0%,100% { transform: translateY(0px) rotate(-1.5deg); } 50% { transform: translateY(-3px) rotate(1.5deg); } }
        @keyframes gpPatHand { 0%,100% { transform: translateY(0px) rotate(-8deg); } 50% { transform: translateY(5px) rotate(4deg); } }
        @keyframes gpHeartRise { 0% { opacity: 0; transform: translateY(4px) scale(0.7); } 45% { opacity: 1; } 100% { opacity: 0; transform: translateY(-18px) scale(1.18); } }
        @keyframes gpToastPop {
          0% { opacity: 0; transform: translateY(7px) scale(0.86); }
          65% { opacity: 1; transform: translateY(-2px) scale(1.03); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        #ag-gemini-pet-dock {
          position: absolute;
          right: 54px;
          bottom: calc(100% - 8px);
          z-index: 40;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          pointer-events: none;
          user-select: none;
          font-family: "PingFang SC", "Microsoft YaHei UI", "Segoe UI", system-ui, sans-serif;
          will-change: transform;
          transition: bottom 0.28s cubic-bezier(0.36, 0, 0.88, 0.44), right 0.28s ease-out;
        }
        #ag-gemini-pet-dock.gp-no-trans, #ag-gemini-pet-dock.gp-no-trans * { transition: none !important; }
        #ag-gemini-pet-dock[data-hidden="1"],
        #ag-gemini-pet-dock:not([data-gp-live="1"]) { display: none !important; }
        #ag-gemini-pet-dock .gp-toast {
          --gp-b-bg1: rgba(41, 26, 72, 0.97);
          --gp-b-bg2: rgba(24, 21, 52, 0.98);
          --gp-b-bd: rgba(216, 180, 254, 0.78);
          --gp-b-tx: #fdf4ff;
          --gp-b-glow: rgba(192, 132, 252, 0.3);
          --gp-ear-fill: #2f1e54;
          --gp-ear-in: #f9a8d4;
          --gp-spark: #fde047;
          position: relative;
          pointer-events: none;
          max-width: 286px;
          background: linear-gradient(135deg, var(--gp-b-bg1), var(--gp-b-bg2));
          backdrop-filter: blur(12px) saturate(1.3);
          color: var(--gp-b-tx);
          border: 1.5px solid var(--gp-b-bd);
          border-radius: 16px 16px 14px 16px;
          padding: 6px 12px;
          margin-bottom: 10px;
          box-shadow:
            0 6px 18px rgba(15, 10, 34, 0.45),
            0 0 14px var(--gp-b-glow),
            inset 0 1px 0 rgba(255, 255, 255, 0.24);
          font-size: 11px;
          font-weight: 500;
          line-height: 1.42;
          letter-spacing: 0.01em;
          font-variant-numeric: tabular-nums;
          white-space: normal;
          word-break: break-word;
          overflow: visible;
          transform-origin: calc(100% - 28px) bottom;
          animation: gpToastPop 0.26s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }
        #ag-gemini-pet-dock .gp-toast[data-mood="praise"] {
          --gp-b-bg1: rgba(74, 25, 66, 0.97);
          --gp-b-bg2: rgba(45, 21, 58, 0.98);
          --gp-b-bd: rgba(249, 168, 212, 0.85);
          --gp-b-tx: #fff1f2;
          --gp-b-glow: rgba(244, 114, 182, 0.36);
          --gp-ear-fill: #4f1a48;
          --gp-ear-in: #fda4af;
          --gp-spark: #fbcfe8;
        }
        #ag-gemini-pet-dock .gp-toast[data-mood="token"] {
          --gp-b-bg1: rgba(30, 32, 74, 0.97);
          --gp-b-bg2: rgba(22, 24, 58, 0.98);
          --gp-b-bd: rgba(125, 211, 252, 0.82);
          --gp-b-tx: #f0f9ff;
          --gp-b-glow: rgba(56, 189, 248, 0.32);
          --gp-ear-fill: #222456;
          --gp-ear-in: #f472b6;
          --gp-spark: #fde68a;
        }
        #ag-gemini-pet-dock .gp-toast[data-mood="warn"] {
          --gp-b-bg1: rgba(76, 26, 40, 0.97);
          --gp-b-bg2: rgba(54, 21, 30, 0.98);
          --gp-b-bd: rgba(251, 191, 36, 0.86);
          --gp-b-tx: #fffbeb;
          --gp-b-glow: rgba(251, 146, 60, 0.36);
          --gp-ear-fill: #541d2c;
          --gp-ear-in: #fdba74;
          --gp-spark: #fde047;
        }
        #ag-gemini-pet-dock .gp-toast-ears {
          position: absolute;
          top: -9px;
          right: 16px;
          width: 36px;
          height: 11px;
          pointer-events: none;
          overflow: visible;
        }
        #ag-gemini-pet-dock .gp-toast-ears .ear-out {
          fill: var(--gp-ear-fill);
          stroke: var(--gp-b-bd);
          stroke-width: 1.5;
          stroke-linejoin: round;
        }
        #ag-gemini-pet-dock .gp-toast-ears .ear-in {
          fill: var(--gp-ear-in);
          opacity: 0.92;
        }
        #ag-gemini-pet-dock .gp-toast-ears .spark {
          fill: var(--gp-spark);
        }
        #ag-gemini-pet-dock .gp-toast-tail {
          position: absolute;
          bottom: -7.5px;
          right: 26px;
          width: 16px;
          height: 10px;
          pointer-events: none;
          overflow: visible;
        }
        #ag-gemini-pet-dock .gp-toast-tail .tail-fill {
          fill: var(--gp-b-bg2);
        }
        #ag-gemini-pet-dock .gp-toast-tail .tail-stroke {
          fill: none;
          stroke: var(--gp-b-bd);
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        #ag-gemini-pet-dock .gp-toast-txt {
          position: relative;
          display: block;
        }
        #ag-gemini-pet-dock .gp-stage {
          display: flex;
          align-items: flex-end;
          gap: 3px;
          pointer-events: none;
        }
        #ag-gemini-pet-dock .gp-main {
          width: 72px;
          height: 82px;
          pointer-events: auto;
          cursor: grab;
          animation: gpFloat 3.2s ease-in-out infinite;
          position: relative;
          transform-origin: center 80%;
        }
        #ag-gemini-pet-dock .gp-main.gp-loaf {
          width: 80px;
          height: 71px;
          animation: gpLoafBreath 2.8s ease-in-out infinite;
        }
        #ag-gemini-pet-dock .gp-main.gp-floating {
          animation: gpZeroG 2.6s ease-in-out infinite;
        }
        #ag-gemini-pet-dock .gp-main.gp-dragged {
          animation: none !important;
          cursor: grabbing;
        }
        #ag-gemini-pet-dock .gp-main.gp-dizzy {
          animation: gpDizzyWobble 0.36s ease-in-out infinite;
        }
        #ag-gemini-pet-dock .gp-main.gp-walking {
          animation: gpWalkBob 0.35s ease-in-out infinite;
        }
        #ag-gemini-pet-dock .gp-main.gp-land {
          animation: gpBounceLand 0.48s ease-out 1;
        }
        #ag-gemini-pet-dock .gp-main.gp-happy { animation: gpJump 0.9s ease-in-out infinite; }
        #ag-gemini-pet-dock .gp-main.gp-praising { animation: gpPraiseLean 0.85s ease-in-out infinite; }
        #ag-gemini-pet-dock .gp-main:active { cursor: grabbing; }
        #ag-gemini-pet-dock .gp-main.gp-flip-left img { transform: scaleX(-1); }
        #ag-gemini-pet-dock .gp-shadow {
          position: absolute;
          left: 50%;
          bottom: 2px;
          width: 44px;
          height: 7px;
          margin-left: -22px;
          border-radius: 999px;
          background: radial-gradient(ellipse at center, rgba(139, 92, 246, 0.45), transparent 72%);
          pointer-events: none;
          transition: opacity 0.2s, transform 0.2s;
        }
        #ag-gemini-pet-dock .gp-chibi {
          width: 46px;
          height: 52px;
          animation: gpChibi 2.4s ease-in-out infinite;
          position: relative;
        }
        #ag-gemini-pet-dock .gp-chibi.gp-praised {
          animation: gpJump 0.75s ease-in-out infinite;
          filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.7));
        }
        #ag-gemini-pet-dock .gp-pat-hand {
          position: absolute;
          left: 50%;
          top: -12px;
          width: 24px;
          height: 20px;
          margin-left: -12px;
          animation: gpPatHand 0.42s ease-in-out infinite;
          pointer-events: none;
          z-index: 5;
        }
        #ag-gemini-pet-dock .gp-sub-heart {
          position: absolute;
          right: -2px;
          top: -8px;
          color: #fb7185;
          font-size: 12px;
          font-weight: 800;
          animation: gpHeartRise 1.1s ease-in-out infinite;
          pointer-events: none;
        }
        #ag-gemini-pet-dock .gp-main img, #ag-gemini-pet-dock .gp-chibi img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          pointer-events: none;
          filter: drop-shadow(0 2px 5px rgba(0,0,0,0.45));
          transition: transform 0.14s ease-out;
        }
        #ag-gemini-pet-dock .gp-chibis {
          display: flex;
          align-items: flex-end;
          gap: 3px;
          pointer-events: none;
        }
        #ag-gemini-pet-dock .gp-chibi-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          pointer-events: auto;
        }
        #ag-gemini-pet-dock .gp-chibi-tip {
          font-size: 9.5px;
          line-height: 1.25;
          background: linear-gradient(135deg, rgba(24, 34, 62, 0.94), rgba(32, 24, 64, 0.94));
          color: #e0f2fe;
          border: 1px solid rgba(125, 211, 252, 0.62);
          border-radius: 999px;
          padding: 2px 7px;
          max-width: 102px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          margin-bottom: 3px;
          box-shadow: 0 3px 8px rgba(15, 23, 42, 0.36);
        }
        @keyframes gpPixBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        @keyframes gpPixHopOnce {
          0% { transform: translateY(0px) scale(1); }
          35% { transform: translateY(-9px) scale(1.06, 0.96); }
          70% { transform: translateY(1px) scale(1.04, 0.94); }
          100% { transform: translateY(0px) scale(1); }
        }
        #ag-gemini-pet-dock .gp-props {
          display: flex;
          align-items: flex-end;
          gap: 6px;
          margin-right: 4px;
          margin-bottom: 5px;
          pointer-events: auto;
          cursor: pointer;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));
        }
        #ag-gemini-pet-dock .gp-pix-buddy {
          width: 34px;
          height: 28px;
          animation: gpPixBob 2.6s ease-in-out infinite;
          transform-origin: bottom center;
        }
        #ag-gemini-pet-dock .gp-pix-catwrap {
          display: flex;
          align-items: flex-end;
          gap: 1px;
          animation: gpPixBob 2.2s ease-in-out infinite 0.55s;
          transform-origin: bottom center;
        }
        #ag-gemini-pet-dock .gp-pix-cat {
          width: 30px;
          height: 30px;
          display: block;
        }
        #ag-gemini-pet-dock .gp-pix-cactus {
          width: 18px;
          height: 22px;
          display: block;
          margin-left: -4px;
        }
        #ag-gemini-pet-dock .gp-props.gp-props-hop .gp-pix-buddy,
        #ag-gemini-pet-dock .gp-props.gp-props-hop .gp-pix-catwrap {
          animation: gpPixHopOnce 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) 1;
        }
        #ag-gemini-pet-dock .gp-fx {
          position: absolute;
          right: 4px;
          top: -4px;
          color: #fb7185;
          font-size: 13px;
          font-weight: 700;
          animation: gpHeartRise 1.2s ease-out infinite;
          pointer-events: none;
        }
        #ag-gemini-pet-settings-sec {
          margin-top: 12px;
          border: 1px solid rgba(139, 92, 246, 0.28);
          border-radius: 10px;
          padding: 12px 14px;
          background: rgba(124, 58, 237, 0.05);
          font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;
        }
        #ag-gemini-pet-settings-sec .gps-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 10px;
        }
        #ag-gemini-pet-settings-sec .gps-title {
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        #ag-gemini-pet-settings-sec .gps-meta {
          font-size: 11px;
          opacity: 0.72;
        }
        #ag-gemini-pet-settings-sec .gps-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 8px 0;
          border-top: 1px solid rgba(148, 163, 184, 0.16);
        }
        #ag-gemini-pet-settings-sec .gps-label {
          font-size: 12.5px;
          font-weight: 600;
        }
        #ag-gemini-pet-settings-sec .gps-desc {
          font-size: 11px;
          opacity: 0.72;
          margin-top: 2px;
        }
        #ag-gemini-pet-settings-sec .gps-seg {
          display: inline-flex;
          gap: 4px;
          padding: 2px;
          border-radius: 8px;
          border: 1px solid rgba(148, 163, 184, 0.28);
          background: rgba(15, 23, 42, 0.18);
          flex-shrink: 0;
        }
        #ag-gemini-pet-settings-sec .gps-btn {
          border: none;
          background: transparent;
          color: inherit;
          font-size: 11.5px;
          padding: 4px 10px;
          border-radius: 6px;
          cursor: pointer;
          opacity: 0.78;
          transition: background 0.14s ease, opacity 0.14s ease, color 0.14s ease;
        }
        #ag-gemini-pet-settings-sec .gps-btn:hover {
          opacity: 1;
          background: rgba(139, 92, 246, 0.2);
        }
        #ag-gemini-pet-settings-sec .gps-btn.active {
          opacity: 1;
          background: #7c3aed;
          color: #fff;
          font-weight: 600;
        }
        #ag-gemini-pet-settings-sec .gps-num {
          width: 40px;
          border: none;
          border-radius: 6px;
          background: rgba(148, 163, 184, 0.16);
          color: inherit;
          font-size: 11.5px;
          padding: 3px 4px;
          text-align: center;
          outline: none;
        }
        #ag-gemini-pet-settings-sec .gps-unit {
          font-size: 11px;
          opacity: 0.72;
          padding-right: 4px;
          align-self: center;
        }
      \`;
      document.head.appendChild(st);
    }

    const dock = document.createElement('div');
    dock.id = 'ag-gemini-pet-dock';
    dock.setAttribute('data-ag-no-i18n', '');
    dock.setAttribute('data-ag-owned', '1');
    dock.setAttribute('data-gp-live', '1');
    dock.setAttribute('data-gp-inst', INSTANCE_ID);

    // Persistent DOM elements (never destroyed on render or drag -> 0 stutter)
    const toastEl = document.createElement('div');
    toastEl.className = 'gp-toast';
    toastEl.style.display = 'none';
    toastEl.innerHTML =
      '<svg class="gp-toast-ears" viewBox="0 0 36 12" aria-hidden="true">' +
        '<path class="ear-out" d="M3 11 C3.5 5 5.8 1.5 8.5 1.5 C11.2 1.5 13 5.5 14 11" />' +
        '<path class="ear-in" d="M6.2 10.5 C6.7 6.8 7.6 4.5 8.6 4.5 C9.6 4.5 10.6 7 11.2 10.5 Z" />' +
        '<path class="ear-out" d="M22 11 C23 5.5 24.8 1.5 27.5 1.5 C30.2 1.5 32.5 5 33 11" />' +
        '<path class="ear-in" d="M24.8 10.5 C25.4 7 26.4 4.5 27.4 4.5 C28.4 4.5 29.3 6.8 29.8 10.5 Z" />' +
        '<path class="spark" d="M18 0.5 L18.8 3.2 L21.5 4 L18.8 4.8 L18 7.5 L17.2 4.8 L14.5 4 L17.2 3.2 Z" />' +
      '</svg>' +
      '<span class="gp-toast-txt"></span>' +
      '<svg class="gp-toast-tail" viewBox="0 0 16 10" aria-hidden="true">' +
        '<path class="tail-fill" d="M1 0 L14 0 C11 2 9.5 5 10.5 8.5 C6.5 4.8 4 1.5 1 0 Z" />' +
        '<path class="tail-stroke" d="M2 1.2 C4.5 2.2 6.8 5 10.5 8.5 C9.5 5.2 10.8 2.6 13.5 1.2" />' +
      '</svg>';
    const toastTxtEl = toastEl.querySelector('.gp-toast-txt');

    const stageEl = document.createElement('div');
    stageEl.className = 'gp-stage';

    const chibisWrapEl = document.createElement('div');
    chibisWrapEl.className = 'gp-chibis';
    chibisWrapEl.style.display = 'none';

    const mainEl = document.createElement('div');
    mainEl.className = 'gp-main';
    mainEl.title = '按住拖拽(松手自然下落 · 摇晃会晕) · 单击趣味动作 · 双击摸头 · 右键切换趴着/站立';

    const shadowEl = document.createElement('div');
    shadowEl.className = 'gp-shadow';

    const mainImgEl = document.createElement('img');
    mainImgEl.alt = 'Gemini 娘';

    const rigEl = document.createElement('div');
    rigEl.className = 'gp-rig';
    rigEl.style.display = 'none';
    const rigTailEl = document.createElement('img');
    rigTailEl.className = 'gp-rig-tail';
    const rigLegLEl = document.createElement('img');
    rigLegLEl.className = 'gp-rig-legl';
    const rigLegREl = document.createElement('img');
    rigLegREl.className = 'gp-rig-legr';
    const rigBodyEl = document.createElement('img');
    rigBodyEl.className = 'gp-rig-body';
    rigEl.appendChild(rigTailEl);
    rigEl.appendChild(rigLegLEl);
    rigEl.appendChild(rigLegREl);
    rigEl.appendChild(rigBodyEl);

    const propsEl = document.createElement('div');
    propsEl.className = 'gp-props';
    propsEl.title = '像素小伙伴 & 小仙人掌盆栽 · 点一点一起蹦哒喵';
    propsEl.innerHTML =
      '<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="3" y="2" width="11" height="8" fill="#d97757" />' +
        '<rect x="1" y="6" width="2" height="1" fill="#d97757" />' +
        '<rect x="2" y="7" width="1" height="1" fill="#d97757" />' +
        '<rect x="1" y="8" width="2" height="1" fill="#d97757" />' +
        '<rect x="14" y="7" width="3" height="2" fill="#d97757" />' +
        '<rect x="6" y="4" width="1" height="3" fill="#18181b" />' +
        '<rect x="10" y="4" width="1" height="3" fill="#18181b" />' +
        '<rect x="4" y="10" width="1" height="4" fill="#d97757" />' +
        '<rect x="6" y="10" width="1" height="4" fill="#d97757" />' +
        '<rect x="10" y="10" width="1" height="4" fill="#d97757" />' +
        '<rect x="12" y="10" width="1" height="4" fill="#d97757" />' +
      '</svg>' +
      '<div class="gp-pix-catwrap">' +
        '<svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' +
          '<rect x="2" y="1" width="1" height="2" fill="#9b7ede" />' +
          '<rect x="3" y="2" width="1" height="1" fill="#9b7ede" />' +
          '<rect x="11" y="1" width="1" height="2" fill="#9b7ede" />' +
          '<rect x="10" y="2" width="1" height="1" fill="#9b7ede" />' +
          '<rect x="2" y="3" width="10" height="8" fill="#9b7ede" />' +
          '<rect x="4" y="5" width="1" height="3" fill="#18181b" />' +
          '<rect x="9" y="5" width="1" height="3" fill="#18181b" />' +
          '<rect x="12" y="9" width="2" height="1" fill="#8b5cf6" />' +
          '<rect x="13" y="4" width="1" height="5" fill="#8b5cf6" />' +
          '<rect x="3" y="11" width="1" height="4" fill="#9b7ede" />' +
          '<rect x="5" y="11" width="1" height="4" fill="#9b7ede" />' +
          '<rect x="8" y="11" width="1" height="4" fill="#9b7ede" />' +
          '<rect x="10" y="11" width="1" height="4" fill="#9b7ede" />' +
        '</svg>' +
        '<svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true">' +
          '<rect x="3" y="2" width="2" height="6" fill="#4ade80" />' +
          '<rect x="5" y="3" width="1" height="5" fill="#86efac" />' +
          '<rect x="1" y="4" width="1" height="3" fill="#4ade80" />' +
          '<rect x="2" y="6" width="1" height="1" fill="#4ade80" />' +
          '<rect x="7" y="5" width="1" height="2" fill="#22c55e" />' +
          '<rect x="6" y="6" width="1" height="1" fill="#22c55e" />' +
          '<rect x="1" y="8" width="8" height="1" fill="#a16207" />' +
          '<rect x="2" y="9" width="6" height="2" fill="#854d0e" />' +
          '<rect x="3" y="11" width="4" height="1" fill="#713f12" />' +
        '</svg>' +
      '</div>';

    const fxEl = document.createElement('span');
    fxEl.className = 'gp-fx';
    fxEl.style.display = 'none';

    mainEl.appendChild(shadowEl);
    mainEl.appendChild(mainImgEl);
    mainEl.appendChild(rigEl);
    mainEl.appendChild(fxEl);
    stageEl.appendChild(chibisWrapEl);
    stageEl.appendChild(propsEl);
    stageEl.appendChild(mainEl);
    dock.appendChild(toastEl);
    dock.appendChild(stageEl);

    let lastMainFile = '';
    let lastChibisSig = '';
    let dragBaseTransform = '';

    let currentState = ${stateJson};
    let headpatUntil = 0;
    let bubbleCollapsed = false;
    let customRightPx = 54;
    let customLiftPx = 0;
    let manualPose = ''; // '', 'loaf', 'float'
    let tempMood = ''; // '', 'drink', 'stretch', 'coaxed', 'dizzy', 'redhot', 'surprised', 'listening', 'happy'
    let tempLine = '';
    let tempFx = '';
    let tempUntil = 0;
    let walkingDir = 0; // -1 left, 1 right, 0 still
    let landBounceUntil = 0;
    let flipLeft = false;

    let dragging = false;
    let dragMoved = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartRight = 54;
    let dragStartLift = 0;
    let dragDx = 0;
    let dragDy = 0;
    let dragStartedAt = 0;
    let lastDragX = 0;
    let lastDragVx = 0;
    let dragTiltDeg = 0;
    let shakeScore = 0;
    let lastDragPoseKey = '';
    let dragMaxR = 440;
    let dragDomRefs = null;
    let dragRafId = 0;
    let lastRenderSig = '';
    let currentAnchor = null;
    let boundInputBox = null;
    let keyBurstTimes = [];
    let lastActivityAt = Date.now();
    let clickTimer = null;
    let dropTimer = null;
    let dragAnimTimer = 0;
    let pokeIdx = 0;
    let animPhase = 0;

    function getActiveSkin() {
      const sk = currentState?.settings?.skin;
      return (sk && sk !== 'default') ? sk : 'default';
    }

    function resolveSprite(file) {
      const sk = getActiveSkin();
      return (sk !== 'default' && SPRITES['skins/' + sk + '/' + file]) || SPRITES[file] || SPRITES['idle.webp'] || '';
    }

    let lastRigSkin = '';
    function syncRigSkin(force) {
      const sk = getActiveSkin();
      if (!force && sk === lastRigSkin) return;
      lastRigSkin = sk;
      lastDragPoseKey = '';
      rigTailEl.src = resolveSprite('rig-tail.webp');
      rigLegLEl.src = resolveSprite('rig-leg-l.webp');
      rigLegREl.src = resolveSprite('rig-leg-r.webp');
      rigBodyEl.src = resolveSprite('rig-body.webp');
    }

    syncRigSkin(true);

    propsEl.addEventListener('click', (e) => {
      e.stopPropagation();
      propsEl.classList.remove('gp-props-hop');
      void propsEl.offsetWidth;
      propsEl.classList.add('gp-props-hop');
      setTimeout(() => propsEl.classList.remove('gp-props-hop'), 520);
      setTempReaction('happy', '像素小伙伴和小仙人掌也在输入框陪着主人喵✦', 2400, '✦');
    });

    function sendCmd(obj) {
      try {
        if (typeof window.__geminiPetCmd === 'function') {
          window.__geminiPetCmd(JSON.stringify(obj));
        }
      } catch {}
    }

    function findComposerAnchor() {
      const cards = Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card'))
        .filter((c) => !c.closest('[data-testid="subagent-tab-conversation"]'));
      const visCard = cards.find((c) => c.offsetWidth > 0 && c.offsetHeight > 0);
      if (visCard || cards[0]) return visCard || cards[0];
      const boxes = Array.from(document.querySelectorAll('[data-testid="agent-input-box"]'))
        .filter((b) => !b.closest('[data-testid="subagent-tab-conversation"]'));
      return boxes.find((b) => b.offsetWidth > 0 && b.offsetHeight > 0) || boxes[0] || null;
    }

    function sweepForeignDocks() {
      try {
        document.querySelectorAll('#ag-gemini-pet-dock').forEach((el) => {
          if (el !== dock) {
            el.removeAttribute('data-gp-live');
            el.remove();
          }
        });
      } catch {}
    }

    function setTempReaction(mood, line, durationMs = 3600, fx = '') {
      if (!isAlive()) { destroySelf(); return; }
      tempMood = mood;
      tempLine = line;
      tempFx = fx;
      tempUntil = Date.now() + durationMs;
      render(true);
      setTimeout(() => {
        if (!isAlive()) { destroySelf(); return; }
        if (Date.now() >= tempUntil - 30) render(true);
      }, durationMs + 40);
    }

    function onComposerInput() {
      if (!isAlive()) { destroySelf(); return; }
      lastActivityAt = Date.now();
      if (currentState?.settings?.typingSync === false) return;
      const now = Date.now();
      keyBurstTimes = keyBurstTimes.filter((t) => now - t < 1500);
      keyBurstTimes.push(now);
      const st = currentState?.main?.status || 'idle';
      if (dragging || headpatUntil > now) return;
      if (st !== 'idle' && st !== 'bored') return;
      if (keyBurstTimes.length >= 9) {
        if (tempMood !== 'happy' || now > tempUntil - 500) {
          setTempReaction('happy', '哇！主人打字手速好像闪电呀✦', 2400, '✦');
        }
      } else if (!manualPose && tempMood !== 'dizzy' && tempMood !== 'redhot') {
        if (tempMood !== 'listening' || now > tempUntil - 400) {
          setTempReaction('listening', '嗯嗯，认真听主人敲指令中喵～', 2000, '♪');
        }
      }
    }

    function ensureMounted() {
      if (!isAlive()) { destroySelf(); return false; }
      sweepForeignDocks();
      const anchor = findComposerAnchor();
      if (!anchor) return false;
      if (dock.parentElement !== anchor) {
        try {
          const cs = getComputedStyle(anchor);
          if (cs.position === 'static') anchor.style.position = 'relative';
        } catch {}
        anchor.appendChild(dock);
        currentAnchor = anchor;
      }
      const inputBox = anchor.closest('[data-testid="agent-input-box"]') || anchor;
      if (boundInputBox !== inputBox) {
        if (boundInputBox) {
          try { boundInputBox.removeEventListener('input', onComposerInput, true); } catch {}
        }
        boundInputBox = inputBox;
        boundInputBox.addEventListener('input', onComposerInput, true);
      }
      return true;
    }

    function esc(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function triggerHeadpat() {
      const now = Date.now();
      lastActivityAt = now;
      if ((tempUntil > now && (tempMood === 'dizzy' || tempMood === 'redhot')) || shakeScore >= 5) {
        shakeScore = 0;
        tempUntil = 0;
        setTempReaction('coaxed', '哼…咕噜噜…才不是因为被顺毛才原谅你喵！', 3400, '♥');
        sendCmd({ type: 'headpat' });
        return;
      }
      headpatUntil = now + 2600;
      render(true);
      setTimeout(() => render(true), 2650);
      sendCmd({ type: 'headpat' });
    }

    function applyPositionStyles(poseKey) {
      const baseBottom = poseKey === 'loaf' ? -2 : -8;
      const totalBottom = baseBottom + customLiftPx;
      dock.style.right = Math.round(customRightPx) + 'px';
      dock.style.bottom = 'calc(100% + ' + Math.round(totalBottom) + 'px)';
    }

    function render(force) {
      if (!ensureMounted() || !currentState) return;
      const cfg = currentState.settings || {};
      const shouldShow = cfg.displayMode !== 'desktop';
      dock.setAttribute('data-hidden', shouldShow ? '0' : '1');
      if (!shouldShow) return;

      const now = Date.now();
      const main = currentState.main || {};
      const subs = currentState.subagents || [];
      const headpat = now < headpatUntil;
      const hasTemp = now < tempUntil && tempMood;
      const isLanding = now < landBounceUntil;
      const isBusyWorking = main.active && main.status !== 'idle' && main.status !== 'bored';

      // Resolve effective visual pose key
      let poseKey = main.status || 'idle';
      let displayLine = main.actionText || '待机中';
      let fxChar = '';

      if (dragging && dragMoved) {
        if (shakeScore >= 9) {
          poseKey = 'redhot';
          displayLine = '哈——！（炸毛）别再甩我啦要挠你喵！！';
          fxChar = '💢';
        } else if (shakeScore >= 5) {
          poseKey = 'dizzy';
          displayLine = '喵呜呜…天旋地转成螺旋星云了 >_<';
          fxChar = '💫';
        } else if (now - dragStartedAt < 320) {
          poseKey = 'surprised';
          displayLine = '喵！？突然被主人拎起来了！';
          fxChar = '❗';
        } else {
          const kickStep = Math.floor((now - dragStartedAt - 320) / 155) % 2;
          poseKey = kickStep === 0 ? 'dangle1' : 'dangle2';
          displayLine = kickStep === 0 ? '呜哇哇别拎着我乱晃嘛＞﹏＜（拼命蹬腿）' : '快放我回输入框上啦喵！！（扑腾小脚）';
          fxChar = kickStep === 0 ? '💦' : '❗';
        }
      } else if (headpat) {
        poseKey = 'pat';
        displayLine = manualPose === 'loaf' ? '趴着被主人呼噜呼噜…暖呼呼的喵～' : '呼噜噜…再多摸两下喵～';
        fxChar = '♥';
      } else if (main.status === 'praising' && (!hasTemp || tempMood === 'loaf')) {
        poseKey = 'praising';
        displayLine = main.praiseLine || main.actionText || '辛苦啦~ 这块交接得很漂亮！';
        fxChar = '♥';
      } else if (hasTemp) {
        poseKey = tempMood;
        displayLine = tempLine || STATUS_LABELS[tempMood] || displayLine;
        fxChar = tempFx || '';
      } else if (walkingDir !== 0 && !isBusyWorking) {
        poseKey = 'terminal';
        displayLine = walkingDir > 0 ? '溜达溜达…向右巡逻边框喵～' : '哒哒哒…在输入框上散步巡逻中～';
      } else if (customLiftPx > 28) {
        poseKey = 'floating';
        displayLine = '悬停在半空偷看主人写字~（拖下去或点归位落下）';
      } else if (manualPose === 'float') {
        poseKey = 'floating';
        displayLine = isBusyWorking
          ? '反重力悬浮盯着干活中：' + (main.actionText || '工作')
          : '反——重——力——喵～（正在空中翻身）';
      } else if (manualPose === 'loaf') {
        poseKey = 'loaf';
        displayLine = isBusyWorking
          ? '趴在输入框上监工中：' + (main.actionText || '工作')
          : '舒舒服服趴在输入框篮子上晒太阳喵～';
      }

      applyPositionStyles(poseKey);

      const sig = JSON.stringify({
        h: headpat, pk: poseKey, dl: displayLine, fx: fxChar, b: bubbleCollapsed,
        m: main, s: subs, d: cfg.displayMode, p: cfg.praiseMode, sk: cfg.skin || 'default',
        pp: cfg.pixelProps !== false,
        mp: manualPose, dr: dragging && dragMoved, lf: customLiftPx > 28,
        wl: walkingDir, lb: isLanding, fl: flipLeft, ap: animPhase
      });
      if (!force && sig === lastRenderSig) return;
      lastRenderSig = sig;

      const activeSkin = getActiveSkin();
      syncRigSkin(false);
      propsEl.style.display = (cfg.pixelProps === false) ? 'none' : '';

      let mainFile = poseKey === 'pat' ? 'pat.webp' : (MAIN_MAP[poseKey] || 'idle.webp');
      if (!headpat && !dragging && !hasTemp && main.status === 'celebrating' && subs.length > 0 && poseKey === 'celebrating') {
        mainFile = 'proud.webp';
      } else if (!headpat && !dragging && !hasTemp && walkingDir !== 0) {
        mainFile = (animPhase % 2 === 0) ? 'running.webp' : 'happy.webp';
      } else if (!headpat && !dragging && !hasTemp && !manualPose && poseKey === 'idle') {
        const slot = animPhase % 16;
        mainFile = (slot === 5 || slot === 6) ? 'idle-2.webp'
          : (slot === 11 || slot === 12) ? 'idle-3.webp'
          : (slot === 15) ? 'yawn.webp'
          : 'idle.webp';
      }
      const mainSrc = resolveSprite(mainFile);
      const label = dragging && dragMoved
        ? (shakeScore >= 9 ? STATUS_LABELS.redhot : shakeScore >= 5 ? STATUS_LABELS.dizzy : STATUS_LABELS.dragged)
        : (STATUS_LABELS[poseKey] || STATUS_LABELS[main.status] || '待机');
      const isPraising = main.status === 'praising' && !dragging && !headpat;

      const mainClasses = ['gp-main'];
      if (dragging && dragMoved) mainClasses.push('gp-dragged');
      else if (poseKey === 'dizzy' || poseKey === 'redhot') mainClasses.push('gp-dizzy');
      else if (poseKey === 'loaf') mainClasses.push('gp-loaf');
      else if (poseKey === 'floating') mainClasses.push('gp-floating');
      else if (walkingDir !== 0) mainClasses.push('gp-walking');
      else if (isPraising) mainClasses.push('gp-praising');
      else if (headpat || poseKey === 'celebrating' || poseKey === 'happy' || poseKey === 'coaxed') mainClasses.push('gp-happy');
      if (isLanding) mainClasses.push('gp-land');
      if (flipLeft) mainClasses.push('gp-flip-left');

      const patHandSvg = '<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>';

      const chibisHtmlInner = subs.length
        ? subs.slice(0, 4).map((s, i) => {
            const isPraised = s.status === 'praised' || (isPraising && !s.active);
            const cf = isPraised ? 'chibi/f16.webp' : (CHIBI_MAP[s.status] || 'chibi/f8.webp');
            const csrc = SPRITES[cf] || '';
            const tip = (s.role ? s.role + ': ' : '') + (s.actionText || '');
            return '<div class="gp-chibi-wrap" title="' + esc(tip) + '">' +
              '<div class="gp-chibi-tip">' + esc(s.actionText || s.role) + '</div>' +
              '<div class="gp-chibi ' + (isPraised ? 'gp-praised' : '') + '" style="animation-delay:' + (i * 0.2).toFixed(2) + 's">' +
                (isPraised ? patHandSvg + '<span class="gp-sub-heart">♥</span>' : '') +
                '<img src="' + csrc + '" alt="sub" />' +
              '</div></div>';
          }).join('')
        : '';

      const isCelebratingToken = !dragging && !headpat && !hasTemp && main.status === 'celebrating' && cfg.tokenReport !== false && Boolean(main.turnTokenReport);
      const isApprovalWait = !dragging && !headpat && !hasTemp && main.status === 'waiting_approval';
      const showToast = (dragging && dragMoved) || headpat || hasTemp || isPraising || isCelebratingToken || isApprovalWait;
      const toastLine = isPraising && !dragging && !headpat && !hasTemp
        ? (main.praiseLine || '辛苦啦～摸摸头夸奖喵✦')
        : isApprovalWait
        ? (main.actionText || '⏳ 有操作正在等待 Allow/Reject 审批确认喵！')
        : isCelebratingToken
        ? main.turnTokenReport
        : (headpat && currentState?.memory?.quip && Math.random() < 0.35)
        ? currentState.memory.quip
        : displayLine;
      const toastMood =
        (isCelebratingToken || (typeof toastLine === 'string' && toastLine.indexOf('📊') >= 0))
          ? 'token'
          : (isApprovalWait || poseKey === 'tired' || poseKey === 'redhot' || poseKey === 'dizzy' || main.status === 'error')
          ? 'warn'
          : (headpat || isPraising || poseKey === 'pat' || poseKey === 'coaxed' || poseKey === 'praising' || poseKey === 'happy')
          ? 'praise'
          : 'soft';

      if (showToast) {
        const wasHidden = toastEl.style.display === 'none';
        toastEl.style.display = '';
        toastEl.setAttribute('data-mood', toastMood);
        if (toastTxtEl.textContent !== toastLine) toastTxtEl.textContent = toastLine;
        if (wasHidden) {
          toastEl.style.animation = 'none';
          void toastEl.offsetWidth;
          toastEl.style.animation = '';
        }
      } else {
        toastEl.style.display = 'none';
      }

      const chibisSig = JSON.stringify({ subs, isPraising });
      if (chibisSig !== lastChibisSig) {
        lastChibisSig = chibisSig;
        if (subs.length) {
          chibisWrapEl.style.display = '';
          chibisWrapEl.innerHTML = chibisHtmlInner;
        } else {
          chibisWrapEl.style.display = 'none';
          chibisWrapEl.innerHTML = '';
        }
      }

      mainEl.className = mainClasses.join(' ');
      shadowEl.style.display = (customLiftPx > 12 || (dragging && dragMoved)) ? 'none' : '';
      if (!(dragging && dragMoved)) {
        if (rigEl.style.display !== 'none') rigEl.style.display = 'none';
        if (mainImgEl.style.display !== '') mainImgEl.style.display = '';
      }
      const spriteKey = activeSkin + ':' + mainFile;
      if (spriteKey !== lastMainFile) {
        lastMainFile = spriteKey;
        mainImgEl.src = mainSrc;
      }
      if (fxChar) {
        fxEl.style.display = '';
        fxEl.textContent = fxChar;
      } else {
        fxEl.style.display = 'none';
      }

      if (dragging && dragMoved) {
        mainEl.style.transform = 'rotate(' + dragTiltDeg.toFixed(1) + 'deg) scale(1.04)';
      } else {
        mainEl.style.transform = '';
      }
    }

    const startDrag = (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (dropTimer) { clearTimeout(dropTimer); dropTimer = null; }
      dock.style.transition = '';
      dock.style.transform = '';
      dragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragDx = 0;
      dragDy = 0;
      lastDragX = e.clientX;
      lastDragVx = 0;
      dragTiltDeg = 0;
      shakeScore = 0;
      dragStartRight = customRightPx;
      dragStartLift = customLiftPx;
      dragMaxR = Math.max(20, (currentAnchor?.clientWidth || 520) - 84);
      dragStartedAt = Date.now();
      lastActivityAt = dragStartedAt;
      walkingDir = 0;
    };

    mainEl.addEventListener('mousedown', startDrag);
    mainEl.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      manualPose = manualPose === 'loaf' ? '' : 'loaf';
      customLiftPx = 0;
      lastActivityAt = Date.now();
      setTempReaction(
        manualPose === 'loaf' ? 'loaf' : 'happy',
        manualPose === 'loaf' ? '趴在输入框边上歇会儿喵～' : '站起来伸展一下喵✦',
        1800,
        '✦'
      );
    });
    mainEl.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
      triggerHeadpat();
    });

    function computeDragPose(now) {
      if (shakeScore >= 9) {
        return { key: 'redhot', file: 'redhot.webp', toast: '哈——！（炸毛）别再甩我啦要挠你喵！！', fx: '💢', useRig: false };
      }
      if (shakeScore >= 5) {
        return { key: 'dizzy', file: 'dizzy.webp', toast: '喵呜呜…天旋地转成螺旋星云了 >_<', fx: '💫', useRig: false };
      }
      if (now - dragStartedAt < 220) {
        return { key: 'surprised', file: 'surprised.webp', toast: '喵！？突然被主人拎起来了！', fx: '❗', useRig: false };
      }
      const squint = ((now - dragStartedAt - 220) % 1050) > 560;
      return {
        key: squint ? 'rig-squint' : 'rig-open',
        file: squint ? 'rig-body-squint.webp' : 'rig-body.webp',
        toast: squint ? '呜哇哇快放手嘛＞﹏＜（小脚乱蹬中）' : '被主人提溜起来啦喵！快放我回去～💦',
        fx: squint ? '💢' : '💦',
        useRig: true
      };
    }

    function applyDragTransformFrame() {
      dragRafId = 0;
      if (!dragging || !dragMoved) return;
      syncRigSkin(false);
      const now = Date.now();
      const next = computeDragPose(now);
      const activeSkin = getActiveSkin();
      const rigReady = Boolean(resolveSprite('rig-body.webp'));
      dock.style.transform = 'translate3d(' + dragDx.toFixed(1) + 'px,' + dragDy.toFixed(1) + 'px,0)';
      mainEl.style.transform = 'rotate(' + dragTiltDeg.toFixed(1) + 'deg) scale(1.05)';
      if (next.useRig && rigReady) {
        if (mainImgEl.style.display !== 'none') mainImgEl.style.display = 'none';
        if (rigEl.style.display !== '') rigEl.style.display = '';
        mainImgEl.style.transform = '';
      } else {
        if (rigEl.style.display !== 'none') rigEl.style.display = 'none';
        if (mainImgEl.style.display !== '') mainImgEl.style.display = '';
        mainImgEl.style.transform = flipLeft ? 'scaleX(-1)' : '';
      }
      const poseCacheKey = activeSkin + ':' + next.key;
      if (poseCacheKey !== lastDragPoseKey) {
        lastDragPoseKey = poseCacheKey;
        const nextSrc = resolveSprite(next.file);
        if (next.useRig && nextSrc) {
          rigBodyEl.src = nextSrc;
        } else if (nextSrc) {
          lastMainFile = activeSkin + ':' + next.file;
          mainImgEl.src = nextSrc;
        }
        toastEl.style.display = '';
        toastEl.setAttribute('data-mood', (next.key === 'redhot' || next.key === 'dizzy') ? 'warn' : (next.useRig ? 'praise' : 'soft'));
        toastTxtEl.textContent = next.toast;
        if (next.fx) {
          fxEl.style.display = '';
          fxEl.textContent = next.fx;
        } else {
          fxEl.style.display = 'none';
        }
      }
    }

    const onMove = (e) => {
      if (!dragging) return;

      const rawDx = e.clientX - dragStartX;
      const rawDy = e.clientY - dragStartY;
      if (!dragMoved && Math.hypot(rawDx, rawDy) > 4) {
        dragMoved = true;
        dock.classList.add('gp-no-trans');
        lastDragPoseKey = '';
        mainEl.className = 'gp-main gp-dragged';
        shadowEl.style.display = 'none';
        if (!dragAnimTimer) {
          dragAnimTimer = setInterval(() => {
            if (!isAlive() || !dragging || !dragMoved) {
              clearInterval(dragAnimTimer);
              dragAnimTimer = 0;
              return;
            }
            applyDragTransformFrame();
          }, 65);
        }
      }
      if (!dragMoved) return;

      const maxR = dragMaxR;
      const clampedRight = Math.max(4, Math.min(maxR, dragStartRight - rawDx));
      const clampedLift = Math.max(-16, Math.min(260, dragStartLift - rawDy));
      dragDx = dragStartRight - clampedRight;
      dragDy = -(clampedLift - dragStartLift);

      const vx = e.clientX - lastDragX;
      lastDragX = e.clientX;
      if (Math.abs(vx) > 7 && Math.abs(lastDragVx) > 7 && (vx > 0) !== (lastDragVx > 0)) {
        shakeScore = Math.min(14, shakeScore + 2);
      } else if (Math.abs(vx) < 2) {
        shakeScore = Math.max(0, shakeScore - 0.15);
      }
      if (Math.abs(vx) > 2) {
        lastDragVx = vx;
        flipLeft = vx < -3;
      }
      dragTiltDeg = Math.max(-24, Math.min(24, -vx * 0.85));

      applyDragTransformFrame();
    };

    const onUp = () => {
      if (!dragging) return;
      if (dragRafId) { cancelAnimationFrame(dragRafId); dragRafId = 0; }
      if (dragAnimTimer) { clearInterval(dragAnimTimer); dragAnimTimer = 0; }
      const moved = dragMoved;
      const maxR = Math.max(20, (currentAnchor?.clientWidth || 520) - 84);
      const landedRight = Math.max(4, Math.min(maxR, dragStartRight - dragDx));
      const releasedLift = Math.max(-16, Math.min(260, dragStartLift - dragDy));

      dragging = false;
      dragMoved = false;
      dragDomRefs = null;
      lastDragPoseKey = '';
      dragTiltDeg = 0;

      if (!moved) {
        dock.classList.remove('gp-no-trans');
        if (clickTimer) clearTimeout(clickTimer);
        clickTimer = setTimeout(() => {
          clickTimer = null;
          const mode = pokeIdx % 5;
          pokeIdx++;
          if (mode === 0) {
            setTempReaction('drink', '吨吨吨～冰奶茶充能喵💧', 3200, '💧');
          } else if (mode === 1) {
            setTempReaction('stretch', '伸——懒——腰——✦', 3000, '✦');
          } else if (mode === 2 && (quotaInfo || currentState?.main?.turnTokenReport)) {
            const msg = currentState?.main?.turnTokenReport
              ? (currentState.main.turnTokenReport + (quotaInfo ? ' | ' + quotaInfo.summaryText : ''))
              : ('🔋 ' + quotaInfo.summaryText);
            setTempReaction(quotaInfo?.isLow ? 'tired' : 'happy', msg, 4000, '📊');
          } else if (mode === 3) {
            setTempReaction('puffed', '哼！别老戳人家脸颊嘛要鼓包了喵(｡•ˇ‸ˇ•｡)', 2800, '💢');
          } else {
            const line = POKE_LINES[Math.floor(Math.random() * POKE_LINES.length)];
            setTempReaction('surprised', line, 2400, '✦');
          }
        }, 230);
        return;
      }

      customRightPx = landedRight;
      customLiftPx = 0;
      dragDx = 0;
      dragDy = 0;

      if (shakeScore >= 8) {
        setTempReaction('redhot', '哈——！（炸毛）快双击摸头才消气喵！！', 6000, '💢');
      } else if (shakeScore >= 5) {
        setTempReaction('dizzy', '晕乎乎的…双击摸头帮我醒醒神喵 >_<', 4800, '💫');
      } else {
        render(true);
      }

      // GPU-accelerated gravity drop from exact release height back to rim
      if (releasedLift !== 0) {
        const dropMs = Math.round(Math.min(480, Math.max(180, 140 + Math.abs(releasedLift) * 1.4)));
        dock.classList.add('gp-no-trans');
        dock.style.transform = 'translate3d(0px,' + (-releasedLift).toFixed(1) + 'px,0)';
        void dock.offsetHeight;
        dock.classList.remove('gp-no-trans');
        dock.style.transition = 'transform ' + dropMs + 'ms cubic-bezier(0.36, 0, 0.88, 0.44)';
        dock.style.transform = 'translate3d(0px,0px,0)';
        if (dropTimer) clearTimeout(dropTimer);
        dropTimer = setTimeout(() => {
          dropTimer = null;
          dock.style.transition = '';
          dock.style.transform = '';
          landBounceUntil = Date.now() + 480;
          render(true);
          setTimeout(() => { landBounceUntil = 0; render(true); }, 500);
        }, dropMs);
      } else {
        dock.classList.remove('gp-no-trans');
        dock.style.transform = '';
        landBounceUntil = Date.now() + 420;
        render(true);
        setTimeout(() => { landBounceUntil = 0; render(true); }, 440);
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('blur', onUp);

    // Lively micro-expression cadence (blinking/hand-pose/yawn + brisk walk frame)
    const exprTicker = setInterval(() => {
      if (!isAlive()) { destroySelf(); return; }
      const cfg = currentState?.settings || {};
      if (cfg.displayMode === 'desktop' || dragging || headpatUntil > Date.now() || Date.now() < tempUntil || manualPose) return;
      const st = currentState?.main?.status || 'idle';
      if (st === 'idle' || walkingDir !== 0) {
        animPhase++;
        render(false);
      }
    }, 850);

    // Autonomous idle patrol, stretch & loafing timer
    const idleTicker = setInterval(() => {
      if (!isAlive()) { destroySelf(); return; }
      const now = Date.now();
      const main = currentState?.main || {};
      const cfg = currentState?.settings || {};
      if (cfg.displayMode === 'desktop') return;
      if (dragging || headpatUntil > now || now < tempUntil || customLiftPx > 28) return;
      if (main.active && main.status !== 'idle' && main.status !== 'bored') {
        if (walkingDir !== 0) { walkingDir = 0; render(true); }
        return;
      }
      const idleAge = now - lastActivityAt;
      if (manualPose || idleAge < 12000) return;

      const r = Math.random();
      if (r < 0.30) {
        // Auto-loaf on the basket edge
        lastActivityAt = now;
        setTempReaction('loaf', '趴在输入框上小憩一会儿喵～', 9000, '♪');
      } else if (r < 0.50) {
        // Stretch
        lastActivityAt = now;
        setTempReaction('stretch', '伸——懒——腰——✦', 3600, '✦');
      } else if (r < 0.68) {
        // Sleepy yawn
        lastActivityAt = now;
        setTempReaction('yawn', '哈啊…写代码写得有点困啦，不过还可以继续陪主人喵~', 2800, '♪');
      } else {
        // Short patrol walk along the composer rim
        lastActivityAt = now;
        const maxR = Math.max(40, (currentAnchor?.clientWidth || 500) - 96);
        const dir = customRightPx > maxR * 0.65 ? -1 : customRightPx < 36 ? 1 : (Math.random() < 0.5 ? -1 : 1);
        walkingDir = dir;
        flipLeft = dir > 0;
        const delta = Math.round(32 + Math.random() * 68);
        customRightPx = Math.max(18, Math.min(maxR, customRightPx + dir * delta));
        render(true);
        const walkStepTimer = setInterval(() => {
          if (!isAlive() || walkingDir === 0) { clearInterval(walkStepTimer); return; }
          animPhase++;
          render(false);
        }, 210);
        setTimeout(() => {
          clearInterval(walkStepTimer);
          if (!isAlive()) { destroySelf(); return; }
          walkingDir = 0;
          render(true);
        }, 1900);
      }
    }, 6000);

    const mo = new MutationObserver(() => {
      if (!isAlive()) { destroySelf(); return; }
      sweepForeignDocks();
      if (!dock.isConnected) render(true);
      if (!dragging && document.querySelector('[role="dialog"]')) ensureSettingsMounted();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    let quotaTicker = 0;
    let destroyedSelf = false;
    function destroySelf() {
      if (destroyedSelf) return;
      destroyedSelf = true;
      try { clearInterval(idleTicker); } catch {}
      try { clearInterval(exprTicker); } catch {}
      try { if (dragAnimTimer) clearInterval(dragAnimTimer); } catch {}
      try { if (quotaTicker) clearInterval(quotaTicker); } catch {}
      try { if (clickTimer) clearTimeout(clickTimer); } catch {}
      try { if (dropTimer) clearTimeout(dropTimer); } catch {}
      try { mo.disconnect(); } catch {}
      try { if (boundInputBox) boundInputBox.removeEventListener('input', onComposerInput, true); } catch {}
      try { window.removeEventListener('mousemove', onMove); } catch {}
      try { window.removeEventListener('mouseup', onUp); } catch {}
      try { window.removeEventListener('blur', onUp); } catch {}
      try { dock.removeAttribute('data-gp-live'); dock.remove(); } catch {}
      if (isAlive()) {
        try { document.getElementById(SETTINGS_SEC_ID)?.remove(); } catch {}
        try { document.getElementById(STYLE_ID)?.remove(); } catch {}
      }
    }
    const SETTINGS_SEC_ID = 'ag-gemini-pet-settings-sec';
    let lastSettingsSig = '';
    let quotaInfo = null;
    let lastQuotaData = null;
    let wasLowQuota = false;
    let lastQuotaWarnAt = 0;

    function getQuotaThreshold() {
      const n = Number(currentState?.settings?.quotaThreshold ?? 5);
      return Number.isFinite(n) ? Math.max(1, Math.min(50, Math.round(n))) : 5;
    }

    function fmtResetMs(ms) {
      if (!(ms > 0) || !Number.isFinite(ms)) return '即将刷新';
      const s = Math.max(1, Math.round(ms / 1000));
      const d = Math.floor(s / 86400);
      const h = Math.floor((s % 86400) / 3600);
      const m = Math.floor((s % 3600) / 60);
      return d ? (d + 'd' + h + 'h') : h ? (h + 'h' + m + 'm') : (Math.max(1, m) + 'm');
    }

    function evaluateQuotaMetrics(data) {
      if (!data || !Array.isArray(data.groups) || !data.groups.length) return quotaInfo;
      lastQuotaData = data;
      const model = String(data?.speed?.model || currentState?.main?.modelName || '');
      const want3p = /claude|anthropic|sonnet|opus|haiku|gpt/i.test(model);
      const picked =
        data.groups.find((g) => {
          const id = String((g.id || '') + ' ' + (g.name || '')).toLowerCase();
          return want3p ? /3p|claude|anthropic|gpt/.test(id) : /gemini/.test(id);
        }) || data.groups[0];
      if (!picked) return quotaInfo;

      const validFrac = (w) => {
        if (!w || w.available === false || w.disabled) return null;
        if (w.expired) return 1;
        const v = typeof w.remaining === 'number' ? w.remaining : w.remainingFraction;
        return typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1 ? v : null;
      };

      const w5 = picked.windows?.['5h'] || picked.fiveHour;
      const ww = picked.windows?.weekly || picked.weekly;
      const f5 = validFrac(w5);
      const fw = validFrac(ww);

      const parts = [];
      if (f5 !== null) parts.push('5h ' + Math.round(f5 * 100) + '%');
      if (fw !== null) parts.push('周 ' + Math.round(fw * 100) + '%');
      const gName = picked.name || picked.id || '当前模型';
      const summaryText = parts.length ? (gName + ' · ' + parts.join(' · ')) : gName;

      let lowWin = null;
      let lowFrac = null;
      let lowObj = null;
      if (f5 !== null && (fw === null || f5 <= fw)) {
        lowWin = '5h额度';
        lowFrac = f5;
        lowObj = w5;
      } else if (fw !== null) {
        lowWin = '周额度';
        lowFrac = fw;
        lowObj = ww;
      }

      const th = getQuotaThreshold();
      const isLow = lowFrac !== null && lowFrac < (th / 100);
      const minPctNum = lowFrac !== null ? lowFrac * 100 : 100;
      const minPctText = minPctNum < 1 && minPctNum > 0 ? minPctNum.toFixed(1) : String(Math.round(minPctNum));
      const resetInMs = lowObj?.resetAt ? Math.max(0, Date.parse(lowObj.resetAt) - Date.now()) : 0;
      const resetText = fmtResetMs(resetInMs);

      quotaInfo = {
        groupName: gName,
        fivePct: f5 !== null ? Math.round(f5 * 100) : null,
        weekPct: fw !== null ? Math.round(fw * 100) : null,
        minFrac: lowFrac,
        isLow,
        summaryText,
        alertText: isLow
          ? ('⚠ ' + gName + ' ' + lowWin + '仅剩 ' + minPctText + '%（' + resetText + '后刷新），快没电啦喵🔋')
          : ''
      };

      const alertEnabled = currentState?.settings?.quotaAlert !== false;
      const now = Date.now();
      if (isLow && alertEnabled && (!wasLowQuota || now - lastQuotaWarnAt > 300000)) {
        lastQuotaWarnAt = now;
        setTempReaction('tired', quotaInfo.alertText, 7000, '🔋');
        sendCmd({ type: 'quotaAlert', message: quotaInfo.alertText });
      }
      wasLowQuota = isLow;
      if (document.querySelector('[role="dialog"]')) ensureSettingsMounted();
      return quotaInfo;
    }

    async function pollQuota() {
      try {
        let data = null;
        if (typeof window.agPulseHost?.getMetrics === 'function') {
          data = await window.agPulseHost.getMetrics({ force: false }).catch(() => null);
        }
        if (!data && typeof window.__agPrismMetricsBridge?.getMetrics === 'function') {
          data = await window.__agPrismMetricsBridge.getMetrics({ force: false }).catch(() => null);
        }
        if (data) evaluateQuotaMetrics(data);
      } catch {}
    }

    quotaTicker = setInterval(() => {
      if (!isAlive()) { destroySelf(); return; }
      pollQuota();
    }, 15000);
    setTimeout(() => {
      if (!isAlive()) { destroySelf(); return; }
      pollQuota();
    }, 1500);

    function ensureSettingsMounted() {
      const targetTitles = new Set(['Appearance', '外观', '外觀', '外観', 'General', '通用', '一般']);
      let panel = null;
      for (const h2 of document.querySelectorAll('[role="dialog"] h2')) {
        if (targetTitles.has((h2.textContent || '').trim())) {
          panel = h2.closest('div.p-6') || h2.parentElement?.parentElement;
          if (panel) break;
        }
      }
      if (!panel) return false;

      let sec = document.getElementById(SETTINGS_SEC_ID);
      if (sec && !panel.contains(sec)) {
        try { sec.remove(); } catch {}
        sec = null;
      }
      if (!sec) {
        const sections = Array.from(panel.querySelectorAll('div.space-y-2')).filter(
          (s) => !s.id.startsWith('ag-cs-') && s.id !== SETTINGS_SEC_ID && !s.parentElement?.closest('div.space-y-2')
        );
        const anchor = sections[sections.length - 1];
        const mountParent = anchor?.parentElement || panel;
        sec = document.createElement('div');
        sec.id = SETTINGS_SEC_ID;
        sec.className = 'space-y-2';
        sec.setAttribute('data-ag-no-i18n', '');
        sec.setAttribute('data-ag-owned', '1');
        sec.setAttribute('data-prism-ignore', '1');
        mountParent.appendChild(sec);
        lastSettingsSig = '';
      }

      const cfg = currentState?.settings || {};
      const st = currentState?.stats || {};
      const en = currentState?.energy || {};
      const qth = getQuotaThreshold();
      const trOn = cfg.tokenReport !== false;
      const atOn = cfg.desktopAttach !== false;
      const tsOn = cfg.typingSync !== false;
      const pomo = Number(cfg.pomodoroMin ?? 45);
      const sk = cfg.skin || 'default';
      const ppOn = cfg.pixelProps !== false;
      const sig = JSON.stringify({
        dm: cfg.displayMode || 'both',
        pm: Boolean(cfg.praiseMode),
        qa: cfg.quotaAlert !== false,
        tr: trOn,
        at: atOn,
        ts: tsOn,
        pmo: pomo,
        sk,
        pp: ppOn,
        qth,
        qt: quotaInfo?.summaryText || '',
        dr: Boolean(cfg.desktopRunning),
        mp: manualPose || '',
        td: st.turnsDone || 0,
        wm: en.workMinutes || 0,
        hp: st.headpats || 0,
      });
      if (sig === lastSettingsSig && sec.childElementCount > 0) return true;
      lastSettingsSig = sig;

      const dm = cfg.displayMode || 'both';
      const pm = cfg.praiseMode !== false;
      const qaOn = cfg.quotaAlert !== false;

      sec.innerHTML =
        '<div class="gps-head">' +
          '<div class="gps-title">✦ Gemini 娘桌宠</div>' +
          '<div class="gps-meta">今日 ' + (st.turnsDone || 0) + ' 轮 · 专注 ' + (en.workMinutes || 0) + 'm · 摸头 ' + (st.headpats || 0) + (quotaInfo ? ' · ' + esc(quotaInfo.summaryText) : '') + '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">显示模式</div><div class="gps-desc">切换输入框边沿内置、Windows 桌面悬浮宠或双开</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (dm === 'in_app' ? 'active' : '') + '" data-gps-mode="in_app">仅内置</button>' +
            '<button type="button" class="gps-btn ' + (dm === 'desktop' ? 'active' : '') + '" data-gps-mode="desktop">仅桌面</button>' +
            '<button type="button" class="gps-btn ' + (dm === 'both' ? 'active' : '') + '" data-gps-mode="both">双开</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">子代理夸夸台词</div><div class="gps-desc">子代理完成任务时以协调者口吻摸头夸奖</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (pm ? 'active' : '') + '" data-gps-praise="1">开启</button>' +
            '<button type="button" class="gps-btn ' + (!pm ? 'active' : '') + '" data-gps-praise="0">关闭</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">每次运行汇报 Token</div><div class="gps-desc">每轮执行结束时展示新输入/输出/缓存命中消耗统计</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (trOn ? 'active' : '') + '" data-gps-tok="1">开启</button>' +
            '<button type="button" class="gps-btn ' + (!trOn ? 'active' : '') + '" data-gps-tok="0">关闭</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">低额度预警</div><div class="gps-desc">' + (qaOn ? ('当前模型 5h 或周额度低于 ' + qth + '% 时变疲惫贴图提醒') : '已关闭低额度提醒') + '</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (qaOn && qth === 5 ? 'active' : '') + '" data-gps-qth="5">5%</button>' +
            '<button type="button" class="gps-btn ' + (qaOn && qth === 10 ? 'active' : '') + '" data-gps-qth="10">10%</button>' +
            '<button type="button" class="gps-btn ' + (qaOn && qth === 20 ? 'active' : '') + '" data-gps-qth="20">20%</button>' +
            '<button type="button" class="gps-btn ' + (qaOn && qth === 30 ? 'active' : '') + '" data-gps-qth="30">30%</button>' +
            '<input type="number" class="gps-num" min="1" max="50" value="' + qth + '" title="自定义阈值 (1-50%)" data-gps-qinput="1" />' +
            '<span class="gps-unit">%</span>' +
            '<button type="button" class="gps-btn ' + (!qaOn ? 'active' : '') + '" data-gps-quota="0">关闭</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">输入框内置小宠</div><div class="gps-desc">支持按住拖拽（松手自然下落）、右键切趴着、双击摸头</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (manualPose === '' ? 'active' : '') + '" data-gps-pose="stand">站立</button>' +
            '<button type="button" class="gps-btn ' + (manualPose === 'loaf' ? 'active' : '') + '" data-gps-pose="loaf">托腮趴着</button>' +
            '<button type="button" class="gps-btn" data-gps-reset="1">归位</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">桌面窗口磁吸 & 敲码同步</div><div class="gps-desc">桌面宠自动趴在活跃窗口上沿、并随打字节奏摆动</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (atOn ? 'active' : '') + '" data-gps-attach="1">磁吸开</button>' +
            '<button type="button" class="gps-btn ' + (!atOn ? 'active' : '') + '" data-gps-attach="0">磁吸关</button>' +
            '<button type="button" class="gps-btn ' + (tsOn ? 'active' : '') + '" data-gps-typing="1">敲码开</button>' +
            '<button type="button" class="gps-btn ' + (!tsOn ? 'active' : '') + '" data-gps-typing="0">敲码关</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">久坐喝水番茄钟</div><div class="gps-desc">连续专注达设定时长后端出奶茶提醒休息</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (pomo === 0 ? 'active' : '') + '" data-gps-pomo="0">关闭</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 30 ? 'active' : '') + '" data-gps-pomo="30">30m</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 45 ? 'active' : '') + '" data-gps-pomo="45">45m</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 60 ? 'active' : '') + '" data-gps-pomo="60">60m</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">角色换装皮肤</div><div class="gps-desc">一键切换 Gemini 娘主题配色皮肤包</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (sk === 'default' ? 'active' : '') + '" data-gps-skin="default">星光原版</button>' +
            '<button type="button" class="gps-btn ' + (sk === 'sakura' ? 'active' : '') + '" data-gps-skin="sakura">樱花粉恋</button>' +
            '<button type="button" class="gps-btn ' + (sk === 'cyber' ? 'active' : '') + '" data-gps-skin="cyber">赛博冰蓝</button>' +
            '<button type="button" class="gps-btn ' + (sk === 'moonlight' ? 'active' : '') + '" data-gps-skin="moonlight">月光银白</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div><div class="gps-label">像素小伙伴挂件</div><div class="gps-desc">在输入框上沿显示像素小猫、橙色小怪与仙人掌小盆栽</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (ppOn ? 'active' : '') + '" data-gps-props="1">开启</button>' +
            '<button type="button" class="gps-btn ' + (!ppOn ? 'active' : '') + '" data-gps-props="0">隐藏</button>' +
          '</div>' +
        '</div>';

      sec.querySelectorAll('[data-gps-mode]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const mode = btn.getAttribute('data-gps-mode');
          if (currentState && currentState.settings) currentState.settings.displayMode = mode;
          sendCmd({ type: 'settings', patch: { displayMode: mode } });
          ensureSettingsMounted();
          render(true);
        });
      });
      sec.querySelectorAll('[data-gps-praise]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = btn.getAttribute('data-gps-praise') === '1';
          if (currentState && currentState.settings) currentState.settings.praiseMode = next;
          sendCmd({ type: 'settings', patch: { praiseMode: next } });
          ensureSettingsMounted();
        });
      });
      sec.querySelectorAll('[data-gps-tok]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = btn.getAttribute('data-gps-tok') === '1';
          if (currentState && currentState.settings) currentState.settings.tokenReport = next;
          sendCmd({ type: 'settings', patch: { tokenReport: next } });
          ensureSettingsMounted();
          render(true);
        });
      });
      sec.querySelectorAll('[data-gps-quota]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = btn.getAttribute('data-gps-quota') === '1';
          if (currentState && currentState.settings) currentState.settings.quotaAlert = next;
          sendCmd({ type: 'settings', patch: { quotaAlert: next } });
          ensureSettingsMounted();
        });
      });
      const applyThreshold = (val) => {
        const clamped = Math.max(1, Math.min(50, Math.round(Number(val) || 5)));
        if (currentState && currentState.settings) {
          currentState.settings.quotaAlert = true;
          currentState.settings.quotaThreshold = clamped;
        }
        wasLowQuota = false;
        sendCmd({ type: 'settings', patch: { quotaAlert: true, quotaThreshold: clamped } });
        if (lastQuotaData) evaluateQuotaMetrics(lastQuotaData);
        ensureSettingsMounted();
      };
      sec.querySelectorAll('[data-gps-qth]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          applyThreshold(btn.getAttribute('data-gps-qth'));
        });
      });
      const qInput = sec.querySelector('[data-gps-qinput]');
      if (qInput) {
        qInput.addEventListener('change', (e) => {
          e.stopPropagation();
          applyThreshold(qInput.value);
        });
      }
      sec.querySelectorAll('[data-gps-pose]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const p = btn.getAttribute('data-gps-pose');
          manualPose = p === 'loaf' ? 'loaf' : '';
          customLiftPx = 0;
          ensureSettingsMounted();
          render(true);
        });
      });
      sec.querySelectorAll('[data-gps-reset]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          customRightPx = 54;
          customLiftPx = 0;
          manualPose = '';
          tempMood = '';
          tempUntil = 0;
          ensureSettingsMounted();
          render(true);
        });
      });
      sec.querySelectorAll('[data-gps-attach]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = btn.getAttribute('data-gps-attach') === '1';
          if (currentState && currentState.settings) currentState.settings.desktopAttach = next;
          sendCmd({ type: 'settings', patch: { desktopAttach: next } });
          ensureSettingsMounted();
        });
      });
      sec.querySelectorAll('[data-gps-typing]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = btn.getAttribute('data-gps-typing') === '1';
          if (currentState && currentState.settings) currentState.settings.typingSync = next;
          sendCmd({ type: 'settings', patch: { typingSync: next } });
          ensureSettingsMounted();
        });
      });
      sec.querySelectorAll('[data-gps-pomo]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const val = Number(btn.getAttribute('data-gps-pomo') || 45);
          if (currentState && currentState.settings) currentState.settings.pomodoroMin = val;
          sendCmd({ type: 'settings', patch: { pomodoroMin: val } });
          ensureSettingsMounted();
        });
      });
      sec.querySelectorAll('[data-gps-skin]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const nextSkin = btn.getAttribute('data-gps-skin') || 'default';
          if (currentState && currentState.settings) currentState.settings.skin = nextSkin;
          sendCmd({ type: 'settings', patch: { skin: nextSkin } });
          ensureSettingsMounted();
          render(true);
        });
      });
      sec.querySelectorAll('[data-gps-props]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = btn.getAttribute('data-gps-props') === '1';
          if (currentState && currentState.settings) currentState.settings.pixelProps = next;
          sendCmd({ type: 'settings', patch: { pixelProps: next } });
          ensureSettingsMounted();
          render(true);
        });
      });
      return true;
    }

    let lastVisionHandledTs = 0;
    let lastBreakHandledAt = 0;

    window.__geminiComposerPet = {
      version: 24,
      setState(next) {
        if (!isAlive()) { destroySelf(); return; }
        if (dragging) { currentState = next; return; }
        currentState = next;
        const now = Date.now();
        if (next?.visionResult?.ts && next.visionResult.ts !== lastVisionHandledTs) {
          lastVisionHandledTs = next.visionResult.ts;
          setTempReaction('vision', next.visionResult.text, 8000, '👀');
        } else if (next?.energy?.breakDue && now - lastBreakHandledAt > 600000) {
          lastBreakHandledAt = now;
          setTempReaction('pomodoro', '主人已经连续专注 ' + next.energy.workMinutes + ' 分钟啦，起身喝口水伸个懒腰喵💧', 7500, '💧');
        } else {
          render(false);
        }
        if (document.querySelector('[role="dialog"]')) ensureSettingsMounted();
      },
      setPose(pose) {
        manualPose = pose || '';
        customLiftPx = 0;
        render(true);
        return manualPose;
      },
      playAction(act) {
        if (act === 'drink') setTempReaction('drink', '吨吨吨～补满能量继续干活！', 3200, '💧');
        else if (act === 'stretch') setTempReaction('stretch', '伸——懒——腰——✦', 3000, '✦');
        else if (act === 'dizzy') setTempReaction('dizzy', '喵呜呜…晕头转向了 >_<', 3600, '💫');
        else if (act === 'loaf') { manualPose = 'loaf'; customLiftPx = 0; tempMood = ''; tempUntil = 0; render(true); }
        else if (act === 'stand') { customRightPx = 54; manualPose = ''; customLiftPx = 0; tempMood = ''; tempUntil = 0; shakeScore = 0; dock.style.transform = ''; dock.style.transition = ''; render(true); }
        return true;
      },
      mountSettings() {
        return ensureSettingsMounted();
      },
      checkQuota(mockData) {
        if (mockData) return evaluateQuotaMetrics(mockData);
        return pollQuota().then(() => quotaInfo);
      },
      getDebugState() {
        return {
          version: 24,
          spriteCount: Object.keys(SPRITES).length,
          dockCount: document.querySelectorAll('#ag-gemini-pet-dock').length,
          customRightPx,
          customLiftPx,
          manualPose,
          tempMood,
          shakeScore,
          dragging,
          quotaInfo
        };
      },
      destroy: destroySelf,
    };

    render(true);
    if (document.querySelector('[role="dialog"]')) ensureSettingsMounted();
    return 'mounted';
  } catch (err) {
    return 'err:' + String(err && err.stack ? err.stack : err);
  }
})()`;
}

class CdpClient {
  constructor(wsUrl, onCommand, onClose) {
    this.wsUrl = wsUrl;
    this.onCommand = onCommand;
    this.onClose = onClose;
    this.ws = null;
    this.nextId = 1;
    this.pending = new Map();
    this.ready = false;
  }

  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      const timer = setTimeout(() => {
        try { ws.close(); } catch {}
        reject(new Error('ws timeout'));
      }, 3000);

      ws.addEventListener('open', async () => {
        clearTimeout(timer);
        try {
          await this.send('Runtime.enable');
          await this.send('Runtime.addBinding', { name: '__geminiPetCmd' });
          this.ready = true;
          resolve();
        } catch (e) {
          reject(e);
        }
      });

      ws.addEventListener('message', (ev) => {
        let msg;
        try { msg = JSON.parse(String(ev.data)); } catch { return; }
        if (msg.id && this.pending.has(msg.id)) {
          const { res, rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message || 'cdp error'));
          else res(msg.result);
        } else if (msg.method === 'Runtime.bindingCalled' && msg.params?.name === '__geminiPetCmd') {
          try {
            const payload = JSON.parse(msg.params.payload || '{}');
            this.onCommand(payload);
          } catch {}
        }
      });

      ws.addEventListener('close', () => {
        this.ready = false;
        for (const { rej } of this.pending.values()) rej(new Error('closed'));
        this.pending.clear();
        this.onClose();
      });

      ws.addEventListener('error', () => {
        clearTimeout(timer);
      });
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      if (!this.ws || this.ws.readyState !== 1) return reject(new Error('not open'));
      const id = this.nextId++;
      this.pending.set(id, { res: resolve, rej: reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  evaluate(expression) {
    if (!this.ready) return Promise.resolve(null);
    return this.send('Runtime.evaluate', { expression, returnByValue: true }).catch(() => null);
  }
}

export function createComposerBridge({ getSnapshot, onCommand }) {
  const spritesMap = loadSpriteDataMap();
  /** @type {Map<string, CdpClient>} */
  const clients = new Map();
  let scanning = false;

  async function syncTargets() {
    if (scanning) return;
    scanning = true;
    try {
      const port = readDevToolsPort();
      if (!port) return;
      const res = await fetch(`http://127.0.0.1:${port}/json/list`, {
        signal: AbortSignal.timeout(1500),
      }).catch(() => null);
      if (!res || !res.ok) return;
      const targets = await res.json();
      const eligible = targets.filter(isEligibleTarget);
      const aliveIds = new Set(eligible.map((t) => t.id));

      for (const [id, client] of clients.entries()) {
        if (!aliveIds.has(id)) {
          try { client.ws?.close(); } catch {}
          clients.delete(id);
        }
      }

      const snap = getSnapshot();
      for (const target of eligible) {
        const existing = clients.get(target.id);
        if (!existing) {
          const client = new CdpClient(
            target.webSocketDebuggerUrl,
            (cmd) => onCommand(cmd),
            () => clients.delete(target.id)
          );
          clients.set(target.id, client);
          try {
            await client.connect();
            await client.evaluate(buildInjectScript(spritesMap, snap));
          } catch {
            clients.delete(target.id);
          }
        } else {
          const probe = await existing.evaluate('window.__geminiComposerPet?.version || 0');
          const ver = probe?.result?.value;
          if (ver !== 24) {
            await existing.evaluate(buildInjectScript(spritesMap, snap));
          }
        }
      }
    } finally {
      scanning = false;
    }
  }

  function pushState(snapshot) {
    if (clients.size === 0) return;
    const expr = `window.__geminiComposerPet?.setState?.(${JSON.stringify(snapshot)})`;
    for (const client of clients.values()) {
      client.evaluate(expr);
    }
  }

  const timer = setInterval(syncTargets, 3000);
  syncTargets();

  return {
    pushState,
    syncTargets,
    getStatus: () => ({ port: readDevToolsPort(), attachedPages: clients.size }),
    stop: () => clearInterval(timer),
  };
}
