/**
 * Safe inline [emote:xxx] micro-stickers and persona switch instant preview effects.
 */

export const PERSONA_SWITCH_PREVIEWS = Object.freeze({
  catgirl: Object.freeze({
    text: '原版猫娘已就位，今天也一起敲出好代码喵~ [emote:happy]',
    fx: 'stars',
  }),
  roast_dev: Object.freeze({
    text: '毒舌搭子上线：先看边界条件和日志，别写玄学代码。[emote:bolt]',
    fx: 'bolt',
  }),
  gentle_senpai: Object.freeze({
    text: '温柔学姐模式开好啦，累了就歇口气，我们慢慢推进~ [emote:love]',
    fx: 'hearts',
  }),
  tsundere: Object.freeze({
    text: '哼，才不是特地陪你改 Bug 呢，可别写太慢了！[emote:grumpy]',
    fx: 'bolt',
  }),
  genki: Object.freeze({
    text: '元气满格！你敲下的每一行都闪闪发光，冲呀！[emote:happy]',
    fx: 'stars',
  }),
  concise: Object.freeze({
    text: '已切至简洁助手模式，聚焦结论与行动。[emote:thinking]',
    fx: 'stars',
  }),
});

export function getPersonaSwitchPreview(tonePreset) {
  const key = String(tonePreset || 'catgirl').trim().toLowerCase();
  return PERSONA_SWITCH_PREVIEWS[key] || {
    text: '人设已切换完成，继续陪你写代码~ [emote:happy]',
    fx: 'stars',
  };
}

const EMOTE_ALIASES = Object.freeze({
  happy: 'happy', '开心': 'happy', '喜': 'happy', '好耶': 'happy',
  love: 'love', '爱心': 'love', '贴贴': 'love', 'heart': 'love',
  thinking: 'thinking', '思考': 'thinking', '想': 'thinking',
  sleepy: 'sleepy', '困': 'sleepy', '打盹': 'sleepy', 'zzz': 'sleepy',
  grumpy: 'grumpy', '傲娇': 'grumpy', '哼': 'grumpy', '不满': 'grumpy',
  bolt: 'bolt', '闪电': 'bolt', '震惊': 'bolt', '惊': 'bolt',
  thumbs_up: 'thumbs_up', '点赞': 'thumbs_up', '赞': 'thumbs_up', '666': 'thumbs_up',
});

const EMOTE_SVGS = Object.freeze({
  happy: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fde047" stroke="#713f12" stroke-width="1.4"/><path d="M6.3 8.8 C6.8 7.5, 8.2 7.5, 8.7 8.8 M11.3 8.8 C11.8 7.5, 13.2 7.5, 13.7 8.8" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/><path d="M6.8 12.2 C8 14.3, 12 14.3, 13.2 12.2" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/></svg>',
  love: '<svg viewBox="0 0 20 20" fill="none"><path d="M10 16.8 C4.5 13, 2.5 9.6, 2.5 6.8 C2.5 4.4, 4.4 2.8, 6.6 2.8 C8.1 2.8, 9.3 3.6, 10 4.8 C10.7 3.6, 11.9 2.8, 13.4 2.8 C15.6 2.8, 17.5 4.4, 17.5 6.8 C17.5 9.6, 15.5 13, 10 16.8 Z" fill="#f472b6" stroke="#831843" stroke-width="1.3"/></svg>',
  thinking: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.4"/><circle cx="7.4" cy="8.4" r="1.2" fill="#0c4a6e"/><circle cx="12.6" cy="8.4" r="1.2" fill="#0c4a6e"/><path d="M7.5 13.2 L12.5 12.4" stroke="#0c4a6e" stroke-width="1.5" stroke-linecap="round"/></svg>',
  sleepy: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#ddd6fe" stroke="#4c1d95" stroke-width="1.4"/><path d="M6 9.5 H8.8 M11.2 9.5 H14" stroke="#4c1d95" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="13.2" r="1.3" fill="#4c1d95"/></svg>',
  grumpy: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fecdd3" stroke="#881337" stroke-width="1.4"/><path d="M6.2 7.4 L8.8 8.8 M13.8 7.4 L11.2 8.8" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/><path d="M7.2 13.6 C8.5 12.2, 11.5 12.2, 12.8 13.6" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/></svg>',
  bolt: '<svg viewBox="0 0 20 20" fill="none"><path d="M11.6 2 L4.2 11.2 H9.6 L8.4 18 L15.8 8.8 H10.4 Z" fill="#fbbf24" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/></svg>',
  thumbs_up: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bbf7d0" stroke="#14532d" stroke-width="1.4"/><path d="M6.4 10.4 L8.9 12.8 L13.8 7.4" stroke="#14532d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
});

const INLINE_EMOTE_RE = /\[(?:emote|表情包|贴纸)\s*[:：]\s*([^\[\]\r\n]{1,20})\]/gi;
const CODE_SEGMENT_RE = /(```[\s\S]*?```|`[^`\r\n]+`)/g;

export function normalizeEmoteKey(raw) {
  const k = String(raw || '').trim().toLowerCase().replace(/[-\s]+/g, '_');
  return EMOTE_ALIASES[k] || '';
}

function defaultEscHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Safely render bubble text with inline [emote:xxx] SVG micro-stickers,
 * automatically skipping Markdown code fences / inline code spans.
 */
export function renderBubbleContentHtml(text, { escHtml = defaultEscHtml } = {}) {
  const src = String(text || '');
  if (!src) return '';
  const parts = src.split(CODE_SEGMENT_RE);
  return parts.map((part, idx) => {
    if (idx % 2 === 1) return escHtml(part);
    let out = '';
    let last = 0;
    INLINE_EMOTE_RE.lastIndex = 0;
    let m;
    while ((m = INLINE_EMOTE_RE.exec(part)) !== null) {
      const key = normalizeEmoteKey(m[1]);
      if (!key || !EMOTE_SVGS[key]) continue;
      out += escHtml(part.slice(last, m.index));
      out += `<span class="gp-inline-emote" data-emote="${key}" aria-hidden="true">${EMOTE_SVGS[key]}</span>`;
      last = m.index + m[0].length;
    }
    out += escHtml(part.slice(last));
    return out;
  }).join('');
}

export function spawnBubbleFxParticles(hostEl, fx = 'stars') {
  if (!hostEl || typeof document === 'undefined' || !fx || fx === 'none') return 0;
  const glyphs = fx === 'hearts' ? ['♥', '✦'] : fx === 'bolt' ? ['⚡', '✦'] : ['✦', '✧'];
  const count = 4;
  for (let i = 0; i < count; i += 1) {
    const p = document.createElement('span');
    p.className = `gp-fx-particle gp-fx-${fx}`;
    p.setAttribute('aria-hidden', 'true');
    const dx = Math.round((i - 1.5) * 14 + (Math.random() - 0.5) * 8);
    const dy = -Math.round(18 + Math.random() * 14);
    p.style.setProperty('--fx-dx', `${dx}px`);
    p.style.setProperty('--fx-dy', `${dy}px`);
    p.style.left = `calc(50% + ${Math.round((i - 1.5) * 10)}px)`;
    p.textContent = glyphs[i % glyphs.length];
    hostEl.appendChild(p);
    setTimeout(() => {
      try { p.remove(); } catch {}
    }, 920);
  }
  return count;
}

export const BUBBLE_THEME_CSS = `
.gp-inline-emote {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  vertical-align: -3px;
  margin: 0 2px;
}
.gp-inline-emote svg {
  width: 100%;
  height: 100%;
  display: block;
}
.gp-fx-particle {
  position: absolute;
  top: 4px;
  z-index: 9;
  pointer-events: none;
  font-size: 12px;
  font-weight: 700;
  color: #fde68a;
  text-shadow: 0 0 8px rgba(251, 191, 36, 0.7);
  animation: gpFxParticlePop 0.88s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.gp-fx-particle.gp-fx-hearts {
  color: #f9a8d4;
  text-shadow: 0 0 8px rgba(244, 114, 182, 0.75);
}
.gp-fx-particle.gp-fx-bolt {
  color: #7dd3fc;
  text-shadow: 0 0 8px rgba(56, 189, 248, 0.75);
}
@keyframes gpFxParticlePop {
  0% { opacity: 0; transform: translate3d(0, 4px, 0) scale(0.6); }
  22% { opacity: 1; transform: translate3d(calc(var(--fx-dx) * 0.4), calc(var(--fx-dy) * 0.45), 0) scale(1.1); }
  100% { opacity: 0; transform: translate3d(var(--fx-dx), var(--fx-dy), 0) scale(0.8); }
}
`;
