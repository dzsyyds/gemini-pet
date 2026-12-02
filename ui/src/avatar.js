export const AVATAR_CSS = `
@keyframes floatSlow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
}
@keyframes floatChibi {
  0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
  50% { transform: translateY(-4px) rotate(1.5deg); }
}
@keyframes celebrateJump {
  0%, 100% { transform: translateY(0px) scaleX(1) scaleY(1); }
  15% { transform: translateY(2px) scaleX(1.06) scaleY(0.94); }
  42% { transform: translateY(-9px) scaleX(0.96) scaleY(1.05); }
  72% { transform: translateY(2px) scaleX(1.05) scaleY(0.95); }
  88% { transform: translateY(-1px) scaleX(0.99) scaleY(1.01); }
}
@keyframes praiseLean {
  0%, 100% { transform: translate(0px, 0px) rotate(1deg); }
  50% { transform: translate(3px, -2px) rotate(4deg); }
}
@keyframes patHandBob {
  0%, 100% { transform: translateY(0px) rotate(-6deg); }
  40%, 55% { transform: translateY(6px) rotate(4deg); }
}
@keyframes sleepBreath {
  0%, 100% { transform: translateY(0px) scaleX(1) scaleY(1); }
  50% { transform: translateY(2px) scaleX(1.02) scaleY(0.98); }
}
@keyframes loafBreath {
  0%, 100% { transform: translateY(4px) scaleY(1) scaleX(1); }
  50% { transform: translateY(5.5px) scaleY(0.96) scaleX(1.04); }
}
@keyframes zzzFloat {
  0% { opacity: 0; transform: translate(0, 4px) scale(0.75); }
  40% { opacity: 1; }
  100% { opacity: 0; transform: translate(12px, -18px) scale(1.2); }
}
.gemini-float { transform-origin: center bottom; animation: floatSlow 3.2s ease-in-out infinite; }
.gemini-celebrate { transform-origin: center bottom; animation: celebrateJump 0.95s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
.gemini-praise { transform-origin: center bottom; animation: praiseLean 0.85s ease-in-out infinite; }
.gemini-sleep { transform-origin: center bottom; animation: sleepBreath 3.6s ease-in-out infinite; }
.gemini-loaf { transform-origin: center bottom; animation: loafBreath 2.8s ease-in-out infinite; }
.power-save * { animation-play-state: paused !important; }
@keyframes rigPendulum { 0% { transform: rotate(-3deg) translateY(0px); } 50% { transform: rotate(0deg) translateY(-1.5px); } 100% { transform: rotate(3deg) translateY(0px); } }
@keyframes rigKickL { 0%, 100% { transform: rotate(9deg); } 50% { transform: rotate(-7deg); } }
@keyframes rigKickR { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(9deg); } }
@keyframes rigTail { 0% { transform: rotate(-8deg); } 100% { transform: rotate(8deg); } }
.desktop-rig { position: relative; width: 100%; height: 100%; pointer-events: none; transform-origin: center 14%; animation: rigPendulum 0.65s ease-in-out infinite alternate; }
.desktop-rig img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; }
.desktop-rig-tail { z-index: 1; transform-origin: 66.0% 71.3%; animation: rigTail 0.38s ease-in-out -0.08s infinite alternate; }
.desktop-rig-legl { z-index: 2; transform-origin: 41.5% 73.2%; animation: rigKickL 0.48s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
.desktop-rig-legr { z-index: 2; transform-origin: 57.2% 72.9%; animation: rigKickR 0.48s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
.desktop-rig-body { z-index: 3; }
.pat-hand-svg {
  position: absolute;
  left: 50%;
  top: -14px;
  width: 28px;
  height: 22px;
  margin-left: -14px;
  transform-origin: 75% 80%;
  animation: patHandBob 0.48s ease-in-out infinite;
  pointer-events: none;
  z-index: 6;
}
.chibi-float { transform-origin: center bottom; animation: floatChibi 2.4s ease-in-out infinite; }
.pet-sprite {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  transform-origin: center bottom;
  display: block;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
  transition: transform 0.14s ease-out;
}
.zzz-overlay {
  position: absolute;
  right: 12px;
  top: 8px;
  color: #38bdf8;
  font-weight: 800;
  font-size: 16px;
  animation: zzzFloat 2.4s ease-in-out infinite;
  pointer-events: none;
}
.heart-overlay {
  position: absolute;
  right: 14px;
  top: 10px;
  color: #fb7185;
  font-size: 20px;
  animation: zzzFloat 1.5s ease-in-out infinite;
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;

export const STATUS_LABELS = {
  idle: '待机摸鱼',
  bored: '无聊晃悠',
  sleeping: '打盹休眠',
  thinking: '思考规划',
  reading: '阅读资料',
  writing: '编写代码',
  terminal: '运行终端',
  searching: '联网检索',
  browser: '操控网页',
  delegating: '指挥子代理',
  celebrating: '庆祝胜利',
  praising: '摸头夸夸',
  praised: '被摸头中',
  waiting: '等你回应',
  waiting_approval: '等待审批',
  error: '遇到异常',
  loaf: '趴着小憩',
  floating: '反重力浮空',
  drink: '喝水充能',
  stretch: '伸懒腰中',
  tired: '电量告急',
  happy: '开心雀跃',
  proud: '得意洋洋',
  puffed: '鼓脸傲娇',
  coaxed: '顺毛哄好',
  yawn: '犯困打哈欠',
  surprised: '吓了一跳',
  dizzy: '晕头转向',
  redhot: '炸毛红温',
  forgiven: '勉强原谅',
  sulk: '委屈撇嘴',
  listening: '认真聆听',
  vision: '看屏幕中',
  pomodoro: '喝茶休息',
};

export const MAIN_SPRITE_MAP = {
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
  loaf: 'loaf.webp',
  floating: 'float.webp',
  tired: 'tired.webp',
  drink: 'drink.webp',
  stretch: 'stretch.webp',
  yawn: 'yawn.webp',
  puffed: 'puffed.webp',
  coaxed: 'coaxed.webp',
  proud: 'proud.webp',
  happy: 'happy.webp',
  listening: 'listening.webp',
  surprised: 'surprised.webp',
  dizzy: 'dizzy.webp',
  redhot: 'redhot.webp',
  forgiven: 'forgiven.webp',
  sulk: 'sulk.webp',
  vision: 'vision-peek.webp',
  pomodoro: 'pomodoro-tea.webp',
  pat: 'pat.webp',
};

export const CHIBI_SPRITE_MAP = {
  idle: 'chibi/f0.webp',
  celebrating: 'chibi/f1.webp',
  praised: 'chibi/f16.webp',
  sleeping: 'chibi/f2.webp',
  terminal: 'chibi/f4.webp',
  reading: 'chibi/f7.webp',
  thinking: 'chibi/f8.webp',
  writing: 'chibi/f10.webp',
  delegating: 'chibi/f11.webp',
  searching: 'chibi/f13.webp',
  browser: 'chibi/f13.webp',
  waiting: 'chibi/f0.webp',
  error: 'chibi/f15.webp',
  loaf: 'chibi/f19.webp',
};

export function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderMainGeminiImg(status = 'idle', headpat = false, resolveSrc, peeking = false, hasSubagents = false, overrideSprite = '') {
  let spriteFile = overrideSprite || MAIN_SPRITE_MAP[status] || 'idle.webp';
  if (headpat) spriteFile = 'pat.webp';
  else if (peeking) spriteFile = 'edge_right_peek.webp';
  else if (!overrideSprite && status === 'celebrating' && hasSubagents) spriteFile = 'proud.webp';

  let mirrorLeft = false;
  let resolvedUrl = resolveSrc(spriteFile);
  if (spriteFile === 'edge_left_peek.webp' && (!resolvedUrl || resolvedUrl === resolveSrc('idle.webp'))) {
    const rightUrl = resolveSrc('edge_right_peek.webp');
    if (rightUrl) {
      resolvedUrl = rightUrl;
      mirrorLeft = true;
    }
  } else if (spriteFile === 'mini.webp' && (!resolvedUrl || resolvedUrl === resolveSrc('idle.webp'))) {
    resolvedUrl = resolveSrc('compact.webp') || resolveSrc('idle.webp');
  }

  const animClass =
    status === 'praising'
      ? 'gemini-praise'
      : headpat || status === 'celebrating' || status === 'happy' || status === 'coaxed' || overrideSprite === 'happy.webp' || overrideSprite === 'coaxed.webp' || overrideSprite === 'celebrate-confetti.webp'
      ? 'gemini-celebrate'
      : status === 'sleeping'
      ? 'gemini-sleep'
      : status === 'loaf' || overrideSprite === 'loaf.webp' || overrideSprite === 'chibi/f19.webp'
      ? 'gemini-loaf'
      : 'gemini-float';

  const extra =
    status === 'sleeping'
      ? '<span class="zzz-overlay">Zzz</span>'
      : headpat
      ? '<span class="heart-overlay">♥</span>'
      : '';

  return `<div class="${animClass}" style="position:relative;width:100%;height:100%">
    <img class="pet-sprite" src="${escHtml(resolvedUrl)}" style="${mirrorLeft ? 'transform:scaleX(-1)' : ''}" alt="Gemini 娘" />
    ${extra}
  </div>`;
}

export function renderChibiImg(status = 'thinking', idx = 0, resolveSrc, activeSkin = 'default') {
  const isPraised = status === 'praised';
  const useSkinMain = Boolean(activeSkin && activeSkin !== 'default');
  const spriteFile = useSkinMain
    ? (isPraised ? 'happy.webp' : (MAIN_SPRITE_MAP[status] || 'thinking.webp'))
    : (CHIBI_SPRITE_MAP[status] || 'chibi/f8.webp');
  const delay = (idx * 0.25).toFixed(2);
  const animClass = isPraised || status === 'celebrating' ? 'gemini-celebrate' : 'chibi-float';
  const patOverlay = isPraised
    ? '<svg class="pat-hand-svg" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg><span class="heart-overlay" style="right:0;top:-6px;font-size:14px">♥</span>'
    : '';
  return `<div class="${animClass}" style="position:relative;animation-delay:${delay}s;width:100%;height:100%">
    ${patOverlay}
    <img class="pet-sprite" src="${escHtml(resolveSrc(spriteFile))}" alt="Q版子代理" />
  </div>`;
}
