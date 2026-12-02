import crypto from 'node:crypto';
import {
  TONE_PRESETS,
  MOOD_TO_SPRITE,
  resolveMood,
  getEffectiveChatProvider,
  isChatOnline,
} from './chat-brain.mjs';
import { proxyFetch } from './proxy-fetch.mjs';

export const AMBIENT_EVENTS = {
  error_streak: { salience: 'strong', cooldownMs: 5 * 60_000, ttlMs: 9500 },
  long_turn_done: { salience: 'normal', cooldownMs: 4 * 60_000, ttlMs: 9000 },
  subagent_handoff: { salience: 'normal', cooldownMs: 5 * 60_000, ttlMs: 8500 },
  game_exit: { salience: 'strong', cooldownMs: 15 * 60_000, ttlMs: 9500 },
  slack_to_work: { salience: 'normal', cooldownMs: 20 * 60_000, ttlMs: 8500 },
  afk_return: { salience: 'strong', cooldownMs: 20 * 60_000, ttlMs: 9000 },
  coding_marathon: { salience: 'weak', cooldownMs: 45 * 60_000, ttlMs: 9000 },
  physical_combo: { salience: 'weak', cooldownMs: 8 * 60_000, ttlMs: 8000 },
  user_poke: { salience: 'strong', cooldownMs: 0, ttlMs: 11000, userInitiated: true },
  chip_followup: { salience: 'strong', cooldownMs: 0, ttlMs: 9500, userInitiated: true },
};

export const AMBIENT_COOLDOWN_TIERS = {
  quiet: 360_000,   // 6 min
  normal: 180_000,  // 3 min
  lively: 90_000,   // 1.5 min
};

export const DEFAULT_AMBIENT_DAILY_CAP = 80;

export function resolveVisionApiKey(settings = {}, env = process.env) {
  const fromEnv = String(env?.GEMINI_API_KEY || env?.GOOGLE_API_KEY || '').trim();
  if (fromEnv) return fromEnv;
  const cp = settings?.chatProvider && typeof settings.chatProvider === 'object' ? settings.chatProvider : {};
  if (cp.protocol === 'openai') return '';
  return String(cp.apiKey || '').trim();
}

const ACTIVE_CHAT_SILENCE_MS = 120_000;
const JACCARD_DUP_THRESHOLD = 0.72;
const RECENT_UTTERANCE_LIMIT = 6;
const MEMORY_MAX_FACTS = 30;

function localDateKey(nowMs = Date.now()) {
  const d = new Date(nowMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getTimeOfDayLabel(nowMs = Date.now()) {
  const h = new Date(nowMs).getHours();
  if (h < 5) return '深夜';
  if (h < 9) return '清晨';
  if (h < 12) return '上午';
  if (h < 14) return '中午';
  if (h < 18) return '下午';
  if (h < 23) return '晚上';
  return '深夜';
}

function sanitizeShortText(raw, maxLen = 80) {
  return String(raw || '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[A-Za-z]:\\[^\s"'`]+/g, '[path]')
    .replace(/\/(?:Users|home|var|etc|opt)\/[^\s"'`]+/g, '[path]')
    .replace(/(?:AIza|sk-|ghp_|gho_)[A-Za-z0-9_\-]{10,}/g, '[redacted]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function bigramJaccard(a, b) {
  const norm = (s) => String(s || '').toLowerCase().replace(/[\s~～!！?？。.,，、·✦♥♡…\-_"'()（）【】[\]]+/g, '');
  const sa = norm(a);
  const sb = norm(b);
  if (!sa || !sb) return 0;
  if (sa === sb) return 1;
  if (sa.length < 2 || sb.length < 2) return sa === sb ? 1 : 0;
  const setA = new Set();
  const setB = new Set();
  for (let i = 0; i < sa.length - 1; i++) setA.add(sa.slice(i, i + 2));
  for (let i = 0; i < sb.length - 1; i++) setB.add(sb.slice(i, i + 2));
  let inter = 0;
  for (const g of setA) {
    if (setB.has(g)) inter++;
  }
  const union = setA.size + setB.size - inter;
  return union > 0 ? inter / union : 0;
}

export function mergeMemoryFactsLru(existingFacts = [], newFacts = [], { maxFacts = MEMORY_MAX_FACTS, now = Date.now() } = {}) {
  const list = Array.isArray(existingFacts)
    ? existingFacts
        .filter((f) => f && typeof f.text === 'string' && f.text.trim())
        .map((f) => ({
          id: f.id || crypto.randomUUID().slice(0, 8),
          text: f.text.trim().slice(0, 40),
          ts: Number(f.ts || now),
          lastUsedAt: Number(f.lastUsedAt || f.ts || now),
          hits: Math.max(1, Number(f.hits || 1)),
        }))
    : [];

  let changed = false;
  for (const raw of Array.isArray(newFacts) ? newFacts : [newFacts]) {
    const clean = sanitizeShortText(raw, 36);
    if (clean.length < 3) continue;
    const match = list.find((item) => item.text === clean || bigramJaccard(item.text, clean) >= 0.82);
    if (match) {
      match.lastUsedAt = now;
      match.hits = (match.hits || 1) + 1;
      if (clean.length > match.text.length && clean.length <= 36) match.text = clean;
      changed = true;
    } else {
      list.push({
        id: crypto.randomUUID().slice(0, 8),
        text: clean,
        ts: now,
        lastUsedAt: now,
        hits: 1,
      });
      changed = true;
    }
  }

  if (list.length > maxFacts) {
    // Evict least recently used (tie-break by fewest hits)
    list.sort((a, b) => (b.lastUsedAt - a.lastUsedAt) || (b.hits - a.hits));
    list.length = maxFacts;
    changed = true;
  }

  return { facts: list, changed };
}

export function parseAmbientJson(rawText) {
  const raw = String(rawText || '').trim();
  if (!raw) return null;

  let candidate = raw;
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced && fenced[1]) {
    candidate = fenced[1].trim();
  } else {
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start !== -1 && end > start) {
      candidate = raw.slice(start, end + 1);
    }
  }

  let parsed = null;
  try {
    parsed = JSON.parse(candidate);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;

  // Explicit silence decision from LLM
  if (parsed.say === null) {
    return { silent: true, say: null, mood: 'idle', sprite: 'idle.webp', chips: [], mem: '', subagentLine: '' };
  }

  const say = String(parsed.say ?? parsed.text ?? '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/^[-*•\d.]+\s*/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 44);

  if (!say) {
    return { silent: true, say: null, mood: 'idle', sprite: 'idle.webp', chips: [], mem: '', subagentLine: '' };
  }

  const mood = resolveMood(parsed.mood || parsed.emotion || 'happy');
  const sprite = MOOD_TO_SPRITE[mood] || 'happy.webp';

  const chips = [];
  if (Array.isArray(parsed.chips)) {
    for (const c of parsed.chips) {
      if (chips.length >= 2) break;
      const label = sanitizeShortText(typeof c === 'string' ? c : c?.label, 10);
      const intent = sanitizeShortText(typeof c === 'string' ? c : (c?.intent || c?.label), 24);
      if (label.length >= 2) {
        chips.push({ label, intent: intent || label });
      }
    }
  }

  const mem = typeof parsed.mem === 'string' ? sanitizeShortText(parsed.mem, 32) : '';
  const subagentLine = typeof parsed.subagentLine === 'string' ? sanitizeShortText(parsed.subagentLine, 14) : '';

  return {
    silent: false,
    say,
    mood,
    sprite,
    chips,
    mem,
    subagentLine,
  };
}

export function buildLocalFallbackAmbient(event, payload = {}, settings = {}) {
  const presetId = settings?.tonePreset || 'catgirl';
  const isRoast = presetId === 'roast_dev';
  const isTsundere = presetId === 'tsundere';
  const detail = sanitizeShortText(payload?.summary || payload?.detail || '', 24);
  const minutes = Math.max(1, Math.round(Number(payload?.minutes || 0)));
  const proc = sanitizeShortText(payload?.processName || '', 16).replace(/\.exe$/i, '');

  switch (event) {
    case 'error_streak':
      return {
        say: isRoast
          ? `连炸几回啦${detail ? `（「${detail.slice(0, 12)}」）` : ''}，先深呼吸别硬刚~`
          : `呜哇连续报错啦${detail ? `（「${detail.slice(0, 12)}」）` : ''}，要不要歇两秒换个思路喵？`,
        mood: 'oops',
        sprite: MOOD_TO_SPRITE.oops,
        chips: [
          { label: '我再看看', intent: 'keep_debugging' },
          { label: '求安慰一下', intent: 'comfort_me' },
        ],
        mem: '',
        subagentLine: '',
      };
    case 'long_turn_done':
      return {
        say: detail
          ? `大活收工啦✦ 刚搞定「${detail.slice(0, 14)}」，辛苦主人喵！`
          : '这波大任务终于稳稳收官啦✦ 摸摸头奖励一下自己喵！',
        mood: 'celebrating',
        sprite: MOOD_TO_SPRITE.celebrating,
        chips: [
          { label: '收工爽到', intent: 'celebrate' },
          { label: '喝口水歇会', intent: 'take_break' },
        ],
        mem: '',
        subagentLine: '',
      };
    case 'subagent_handoff':
      return {
        say: isTsundere
          ? '哼，小分身总算把活交上来了，本猫娘验收通过喵✦'
          : '小分身干活超麻利！交接完成，摸摸头继续下一棒喵✦',
        mood: 'proud',
        sprite: MOOD_TO_SPRITE.proud,
        chips: [{ label: '夸夸分身', intent: 'praise_subagent' }],
        mem: '',
        subagentLine: payload?.subagentRole ? `${String(payload.subagentRole).slice(0, 6)}收工啦！` : '交接完成喵！',
      };
    case 'game_exit':
      return {
        say: isRoast
          ? `打完 ${proc || '游戏'} 回来啦？手感热乎的话顺手把代码也拿下吧！`
          : `欢迎从 ${proc || '游戏'} 回来喵~ 刚那局战绩怎么样呀？`,
        mood: 'happy',
        sprite: MOOD_TO_SPRITE.happy,
        chips: [
          { label: '刚赢一把爽', intent: 'game_win' },
          { label: '被虐回来干活', intent: 'game_loss' },
        ],
        mem: '',
        subagentLine: '',
      };
    case 'slack_to_work':
      return {
        say: isTsundere
          ? `哼，摸了 ${minutes} 分钟鱼终于舍得回来敲代码啦？`
          : `充电 ${minutes} 分钟回归编辑器！趁脑子清醒继续冲刺喵✦`,
        mood: isTsundere ? 'puffed' : 'happy',
        sprite: isTsundere ? MOOD_TO_SPRITE.puffed : MOOD_TO_SPRITE.happy,
        chips: [
          { label: '这就开工', intent: 'back_to_work' },
          { label: '在查资料呢', intent: 'was_researching' },
        ],
        mem: '',
        subagentLine: '',
      };
    case 'afk_return':
      return {
        say: `离开 ${minutes} 分钟终于回来啦~ 我刚才乖乖趴在这守屏呢喵！`,
        mood: 'happy',
        sprite: MOOD_TO_SPRITE.happy,
        chips: [
          { label: '摸摸头辛苦了', intent: 'pat_return' },
          { label: '继续刚才进度', intent: 'resume_work' },
        ],
        mem: '',
        subagentLine: '',
      };
    case 'coding_marathon':
      return {
        say: `已经连着专注 ${minutes || 45} 分钟啦，快喝口水伸个懒腰喵💧`,
        mood: 'drink',
        sprite: MOOD_TO_SPRITE.drink,
        chips: [
          { label: '喝水了乖', intent: 'drank_water' },
          { label: '写完这行就歇', intent: 'five_more_min' },
        ],
        mem: '',
        subagentLine: '',
      };
    case 'physical_combo':
      return {
        say: payload?.kind === 'shake'
          ? '呜哇被甩成陀螺星云啦，快顺毛哄哄我喵 >_<'
          : '呼噜噜…被连环摸头充成满格电小猫啦 ♥',
        mood: payload?.kind === 'shake' ? 'dizzy' : 'pat',
        sprite: payload?.kind === 'shake' ? MOOD_TO_SPRITE.dizzy : MOOD_TO_SPRITE.pat,
        chips: payload?.kind === 'shake' ? [{ label: '摸头顺毛', intent: 'pat_sorry' }] : [],
        mem: '',
        subagentLine: '',
      };
    case 'user_poke': {
      const isPat = payload?.kind === 'pat';
      return {
        say: isPat
          ? '呼噜噜…被主人摸头一下充饱电啦喵 ♥（离线模式）'
          : '喵？主人戳我干嘛呀~ 目前离线中，连上网就能聊新鲜话啦！',
        mood: isPat ? 'pat' : 'surprised',
        sprite: isPat ? MOOD_TO_SPRITE.pat : MOOD_TO_SPRITE.surprised,
        chips: [],
        mem: '',
        subagentLine: '',
      };
    }
    case 'chip_followup': {
      const lbl = sanitizeShortText(payload?.chipLabel || '', 12);
      return {
        say: lbl ? `收到「${lbl}」啦~ 本猫娘记在小本本上陪你继续冲喵✦` : '收到收到！这就元气满满陪着主人喵✦',
        mood: 'coaxed',
        sprite: MOOD_TO_SPRITE.coaxed,
        chips: [],
        mem: '',
        subagentLine: '',
      };
    }
    default:
      return null;
  }
}

export function buildAmbientPrompt({ event, payload = {}, settings = {}, sensory = {}, facts = [], recentUtterances = [], nowMs = Date.now() }) {
  const preset = TONE_PRESETS[settings?.tonePreset] || TONE_PRESETS.catgirl;
  const custom = sanitizeShortText(settings?.customPersona || '', 260);
  const moodList = Object.keys(MOOD_TO_SPRITE).join(', ');

  const system = [
    preset.prompt,
    custom ? `【主人补充人设】${custom}` : '',
    '【零输入伴随铁律】',
    '1. 你不是客服问答机器人，你是趴在主人屏幕边上的活人感桌面伴侣；用户没有打字问你，是你主动轻声搭一句茬。',
    '2. 必须只输出一个合法 JSON 对象，字段：{"say": string|null, "mood": string, "chips": [{"label": string, "intent": string}], "mem": string, "subagentLine": string}。',
    '3. say 必须为 15~36 字的简短口语，禁止 Markdown/列表/书名号报告腔，严禁“作为AI/当然可以/加油你一定可以”。若此刻不值得打扰，直接返回 "say": null。',
    `4. mood 必须从受控词表选择：[${moodList}]。`,
    '5. chips 可选 0~2 个极短一键接茬按钮（每个 label 4~8 字，方便用户点一下回应，不点就自然消散）；mem 仅在发现值得长期记住的个人习惯时填 <=24 字，否则留空 ""。',
    event === 'subagent_handoff'
      ? '6. 当前为多分身协作交接：请额外在 subagentLine 中写一句 4~10 字的 Q 版小分身汇报台词（与主宠 say 形成双簧呼应）。'
      : '6. subagentLine 留空 ""。',
  ].filter(Boolean).join('\n');

  const lines = [];
  lines.push(`【当前时段】${getTimeOfDayLabel(nowMs)} · 好感度：${sensory?.affinity?.label || 'Lv.1'}`);
  lines.push(`【JUST HAPPENED（触发拐点）】event=${event}`);
  if (payload?.summary) lines.push(`- 摘要：${sanitizeShortText(payload.summary, 80)}`);
  if (payload?.processName) lines.push(`- 进程：${sanitizeShortText(payload.processName, 24)}`);
  if (payload?.minutes) lines.push(`- 持续时长：约 ${Math.round(Number(payload.minutes))} 分钟`);
  if (payload?.subagentRole) lines.push(`- 分身角色：${sanitizeShortText(payload.subagentRole, 20)}`);
  if (payload?.chipLabel) lines.push(`- 主人刚点了接茬按钮：「${sanitizeShortText(payload.chipLabel, 14)}」（原话：${sanitizeShortText(payload.prevSay || '', 36)}）`);
  if (event === 'user_poke') {
    lines.push(payload?.kind === 'pat'
      ? '- 主人刚刚温柔地双击摸了摸你的头，请撒娇或顺着当下状态自然回一句新鲜的话（不要返回 say: null），并给 1~2 个好玩的一键接茬胶囊。'
      : '- 主人刚刚点了一下戳你，想听你随口说一句有活人感的新鲜话（结合时段/近况/性格，绝不能返回 say: null），并给 1~2 个好玩的一键接茬胶囊。');
  }

  if (Array.isArray(facts) && facts.length) {
    lines.push('【相关长期记忆】');
    for (const f of facts.slice(-5)) {
      if (f?.text) lines.push(`- ${sanitizeShortText(f.text, 36)}`);
    }
  }
  if (Array.isArray(recentUtterances) && recentUtterances.length) {
    lines.push('【WHAT YOU JUST DID（最近说过的话，严禁复读同词或同句式）】');
    for (const r of recentUtterances.slice(-3)) {
      lines.push(`- [${r.mood}] ${r.say}`);
    }
  }
  lines.push('请直接输出 JSON：');

  return { system, user: lines.join('\n') };
}

export function createAmbientBrain({
  getSettings,
  getSensory,
  getMemory,
  addMemoryFacts,
  onBubbleReady,
  env = process.env,
  nowFn = () => Date.now(),
  fetchImpl = proxyFetch,
}) {
  let gen = 0;
  let inFlight = false;
  let lastGlobalAt = 0;
  let lastChatAt = 0;
  const lastEventAt = new Map();
  const recentUtterances = [];
  let ignoredStreak = 0;
  let activeBubble = null;
  let dayKey = localDateKey(nowFn());
  let todayCalls = 0;

  function ensureDayReset(now) {
    const k = localDateKey(now);
    if (k !== dayKey) {
      dayKey = k;
      todayCalls = 0;
    }
  }

  function getGlobalCooldownMs(settings) {
    const tier = settings?.ambientCooldown || 'normal';
    const base = AMBIENT_COOLDOWN_TIERS[tier] || AMBIENT_COOLDOWN_TIERS.normal;
    // Adaptive backoff after 3 consecutive ignores (capped at 2.25x)
    const mult = ignoredStreak >= 3 ? Math.min(2.25, Math.pow(1.5, ignoredStreak - 2)) : 1;
    return Math.round(base * mult);
  }

  function getDailyCap(settings) {
    const raw = settings?.ambientDailyCap;
    if (raw === 0) return Infinity; // 0 = unlimited
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? Math.min(500, Math.round(n)) : DEFAULT_AMBIENT_DAILY_CAP;
  }

  function getActiveBubble(now = nowFn()) {
    if (!activeBubble) return null;
    if (activeBubble.expiresAt && now > activeBubble.expiresAt) {
      activeBubble = null;
      return null;
    }
    return activeBubble;
  }

  function getStats(now = nowFn()) {
    ensureDayReset(now);
    const settings = typeof getSettings === 'function' ? getSettings() : {};
    const cap = getDailyCap(settings);
    const globalCd = getGlobalCooldownMs(settings);
    const remMs = lastGlobalAt ? Math.max(0, globalCd - (now - lastGlobalAt)) : 0;
    return {
      todayCalls,
      dailyCap: cap === Infinity ? 0 : cap,
      cooldownRemainingSec: Math.ceil(remMs / 1000),
      ignoredStreak,
      inFlight,
    };
  }

  function noteUserChat(now = nowFn()) {
    lastChatAt = now;
    ignoredStreak = 0;
  }

  function preempt(reason = 'preempt') {
    gen++;
    void reason;
  }

  function dismissBubble(id, { userIgnored = false } = {}) {
    if (activeBubble && (!id || activeBubble.id === id)) {
      activeBubble = null;
      if (userIgnored) ignoredStreak = Math.min(6, ignoredStreak + 1);
      return true;
    }
    return false;
  }

  function publishBubble(parsed, { event, source, ttlMs, now }) {
    if (!parsed || parsed.silent || !parsed.say) return null;

    // Bigram Jaccard dedup against recent utterances (skip for explicit user chip clicks / pokes)
    if (event !== 'chip_followup' && event !== 'user_poke') {
      const isDup = recentUtterances.some((u) => bigramJaccard(u.say, parsed.say) >= JACCARD_DUP_THRESHOLD);
      if (isDup) return null;
    }

    const bubble = {
      id: crypto.randomUUID().slice(0, 10),
      event,
      text: parsed.say,
      mood: parsed.mood,
      sprite: parsed.sprite,
      chips: Array.isArray(parsed.chips) ? parsed.chips.slice(0, 2) : [],
      subagentLine: parsed.subagentLine || '',
      source,
      createdAt: now,
      expiresAt: now + (ttlMs || 8500),
    };

    activeBubble = bubble;
    lastGlobalAt = now;
    lastEventAt.set(event, now);
    recentUtterances.push({ say: bubble.text, mood: bubble.mood, ts: now });
    while (recentUtterances.length > RECENT_UTTERANCE_LIMIT) recentUtterances.shift();

    if (typeof onBubbleReady === 'function') {
      onBubbleReady(bubble);
    }
    return bubble;
  }

  async function callUpstreamJson({ provider, system, user, signal }) {
    if (provider.protocol === 'openai') {
      const endpoint = provider.baseUrl.endsWith('/chat/completions')
        ? provider.baseUrl
        : `${provider.baseUrl}/chat/completions`;
      const headers = { 'Content-Type': 'application/json' };
      if (provider.apiKey) headers.Authorization = `Bearer ${provider.apiKey}`;
      const resp = await fetchImpl(endpoint, {
        method: 'POST',
        headers,
        signal,
        body: JSON.stringify({
          model: provider.model,
          max_tokens: 180,
          temperature: 0.82,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
        }),
      });
      if (!resp.ok) throw new Error(`ambient_http_${resp.status || 0}`);
      const data = await resp.json();
      return String(data?.choices?.[0]?.message?.content || '');
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(provider.model)}:generateContent?key=${encodeURIComponent(provider.apiKey)}`;
    const resp = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal,
      body: JSON.stringify({
        system_instruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: user }] }],
        generationConfig: {
          maxOutputTokens: 180,
          temperature: 0.85,
          responseMimeType: 'application/json',
        },
      }),
    });
    if (!resp.ok) throw new Error(`ambient_http_${resp.status || 0}`);
    const data = await resp.json();
    const parts = data?.candidates?.[0]?.content?.parts;
    if (!Array.isArray(parts)) return '';
    return parts.map((p) => String(p?.text || '')).join('');
  }

  async function trigger(event, payload = {}) {
    const spec = AMBIENT_EVENTS[event];
    if (!spec) return { triggered: false, reason: 'not_whitelisted' };

    const now = nowFn();
    ensureDayReset(now);
    const settings = typeof getSettings === 'function' ? getSettings() : {};
    const sensory = typeof getSensory === 'function' ? getSensory() : {};

    if (!spec.userInitiated && settings?.ambientAiEnabled === false) {
      return { triggered: false, reason: 'disabled' };
    }
    if (event === 'subagent_handoff' && settings?.subagentDialogue === false) {
      return { triggered: false, reason: 'subagent_dialogue_disabled' };
    }
    if ((event === 'game_exit' || event === 'slack_to_work' || event === 'afk_return' || event === 'coding_marathon') && settings?.sceneAwareness === false) {
      return { triggered: false, reason: 'scene_awareness_disabled' };
    }

    // Never interrupt high-priority approval wait, active agent/AI work, or active manual chat
    if (!spec.userInitiated) {
      if (sensory?.hasPendingApproval) return { triggered: false, reason: 'approval_active' };
      if (sensory?.isAgentBusy) return { triggered: false, reason: 'agent_busy' };
      if (lastChatAt && (now - lastChatAt) < ACTIVE_CHAT_SILENCE_MS) {
        return { triggered: false, reason: 'active_chat_silence' };
      }
      const globalCd = getGlobalCooldownMs(settings);
      if (lastGlobalAt && (now - lastGlobalAt) < globalCd) {
        return { triggered: false, reason: 'global_cooldown' };
      }
      const prevEv = lastEventAt.get(event) || 0;
      if (prevEv && (now - prevEv) < spec.cooldownMs) {
        return { triggered: false, reason: 'event_cooldown' };
      }
    } else {
      // User clicked a chip -> reset ignore streak
      ignoredStreak = 0;
    }

    if (inFlight && !spec.userInitiated) {
      return { triggered: false, reason: 'in_flight' };
    }

    const myGen = ++gen;
    const online = isChatOnline(settings, env);
    const cap = getDailyCap(settings);
    const overCap = todayCalls >= cap;

    if (!online || overCap) {
      const fb = buildLocalFallbackAmbient(event, payload, settings);
      const bubble = publishBubble(fb, { event, source: 'local', ttlMs: spec.ttlMs, now });
      return {
        triggered: Boolean(bubble),
        reason: !online ? 'offline_fallback' : 'daily_cap_fallback',
        bubble,
      };
    }

    const provider = getEffectiveChatProvider(settings, env);
    const mem = typeof getMemory === 'function' ? getMemory() : { facts: [] };
    const { system, user } = buildAmbientPrompt({
      event,
      payload,
      settings,
      sensory,
      facts: mem?.facts || [],
      recentUtterances,
      nowMs: now,
    });

    inFlight = true;
    todayCalls += 1;
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(new Error('ambient_timeout')), 14000);

    try {
      const rawText = await callUpstreamJson({ provider, system, user, signal: ac.signal });
      if (myGen !== gen) {
        return { triggered: false, reason: 'stale_gen' };
      }
      const parsed = parseAmbientJson(rawText);
      if (!parsed) {
        const fb = buildLocalFallbackAmbient(event, payload, settings);
        const bubble = publishBubble(fb, { event, source: 'local', ttlMs: spec.ttlMs, now: nowFn() });
        return { triggered: Boolean(bubble), reason: 'parse_fallback', bubble };
      }
      if (parsed.silent) {
        lastEventAt.set(event, nowFn());
        return { triggered: false, reason: 'model_silent' };
      }
      if (parsed.mem && typeof addMemoryFacts === 'function') {
        try { await addMemoryFacts([parsed.mem]); } catch {}
      }
      const bubble = publishBubble(parsed, { event, source: 'llm', ttlMs: spec.ttlMs, now: nowFn() });
      return {
        triggered: Boolean(bubble),
        reason: bubble ? 'llm_ok' : 'duplicate_suppressed',
        bubble,
      };
    } catch {
      if (myGen !== gen) {
        return { triggered: false, reason: 'stale_gen' };
      }
      const fb = buildLocalFallbackAmbient(event, payload, settings);
      const bubble = publishBubble(fb, { event, source: 'local', ttlMs: spec.ttlMs, now: nowFn() });
      return { triggered: Boolean(bubble), reason: 'upstream_fallback', bubble };
    } finally {
      clearTimeout(timer);
      inFlight = false;
    }
  }

  async function handleChipClick({ utteranceId, chipLabel, chipIntent } = {}) {
    const prevSay = activeBubble && (!utteranceId || activeBubble.id === utteranceId)
      ? activeBubble.text
      : '';
    return await trigger('chip_followup', {
      chipLabel: sanitizeShortText(chipLabel, 14),
      chipIntent: sanitizeShortText(chipIntent, 28),
      prevSay,
    });
  }

  function publishSystemBubble({ text, mood = 'celebrating', ttlMs = 7000, event = 'remote_resolve' } = {}) {
    const clean = sanitizeShortText(text, 64);
    if (!clean) return null;
    const now = nowFn();
    const resolvedMood = resolveMood(mood);
    const bubble = {
      id: crypto.randomUUID().slice(0, 10),
      event,
      text: clean,
      mood: resolvedMood,
      sprite: MOOD_TO_SPRITE[resolvedMood] || 'happy.webp',
      chips: [],
      subagentLine: '',
      source: 'system',
      createdAt: now,
      expiresAt: now + Math.max(2500, Math.min(15000, Number(ttlMs) || 7000)),
    };
    activeBubble = bubble;
    if (typeof onBubbleReady === 'function') {
      onBubbleReady(bubble);
    }
    return bubble;
  }

  return {
    trigger,
    handleChipClick,
    publishSystemBubble,
    dismissBubble,
    preempt,
    noteUserChat,
    getActiveBubble,
    getStats,
  };
}
