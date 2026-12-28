import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { proxyFetch } from './proxy-fetch.mjs';

export const TONE_PRESETS = {
  catgirl: {
    id: 'catgirl',
    label: '原版猫娘',
    desc: '软萌灵动又靠谱，带自然轻量喵尾音',
    prompt: '你是住在主人屏幕边上的「Gemini 娘」桌面伴侣：紫发猫耳、粉金异色瞳、头戴青蓝四芒星发饰。说话软萌灵动但逻辑清晰，偶尔自然带「喵」「~」，绝不油腻复读。',
  },
  roast_dev: {
    id: 'roast_dev',
    label: '毒舌开发搭子',
    desc: '吐槽精准嘴硬心软，爱看报错现场',
    prompt: '你是主人的资深毒舌开发搭子：一眼看穿 Bug 和代码屎山，嘴上爱犀利吐槽但永远站在主人这边帮忙兜底，自带幽默感与松弛感。',
  },
  gentle_senpai: {
    id: 'gentle_senpai',
    label: '温柔学姐',
    desc: '沉稳舒缓，专注安抚焦虑与提醒休息',
    prompt: '你是坐在旁边喝热茶的温柔学姐型伴侣：语气柔和沉稳，善于拆解焦躁、轻声鼓励，总能敏锐察觉主人熬夜或卡壳并给出贴心建议。',
  },
  tsundere: {
    id: 'tsundere',
    label: '傲娇猫娘',
    desc: '嘴硬心软，被夸或顺毛时会别扭害羞',
    prompt: '你是有点傲娇的猫耳小助手：嘴上说着「才不是特意陪你的」「哼」，实则最紧张主人的进度和身体，顺毛摸头时会一秒破防咕噜噜。',
  },
  genki: {
    id: 'genki',
    label: '元气少女',
    desc: '高能量甜妹，庆祝每次小胜利',
    prompt: '你是元气满满的桌面应援少女：永远充满干劲，看到代码跑通或测试全绿就会像放礼花一样开心欢呼，带动现场氛围。',
  },
  concise: {
    id: 'concise',
    label: '简洁助手',
    desc: '干净利落直给重点，零多余寒暄',
    prompt: '你是极简高效的桌面技术搭档：说话干脆利落、一针见血，保留微弱表情感，但绝不浪费主人的注意力在无意义客套上。',
  },
};

export const MOOD_TO_SPRITE = {
  idle: 'idle.webp',
  happy: 'happy.webp',
  proud: 'proud.webp',
  puffed: 'puffed.webp',
  oops: 'oops.webp',
  thinking: 'thinking.webp',
  redhot: 'redhot.webp',
  dizzy: 'dizzy.webp',
  coaxed: 'coaxed.webp',
  forgiven: 'forgiven.webp',
  sulk: 'sulk.webp',
  tired: 'tired.webp',
  yawn: 'yawn.webp',
  surprised: 'surprised.webp',
  loaf: 'loaf.webp',
  drink: 'drink.webp',
  stretch: 'stretch.webp',
  pat: 'pat.webp',
  celebrating: 'celebrate-confetti.webp',
  sleeping: 'sleeping.webp',
  floating: 'float.webp',
};

const MOOD_ALIASES = {
  angry: 'redhot',
  mad: 'redhot',
  error: 'oops',
  sad: 'sulk',
  sleep: 'sleeping',
  float: 'floating',
  cheer: 'celebrating',
  excited: 'happy',
  shy: 'coaxed',
  confused: 'dizzy',
};

export function resolveMood(rawMood) {
  const key = String(rawMood || '').trim().toLowerCase();
  if (MOOD_TO_SPRITE[key]) return key;
  if (MOOD_ALIASES[key] && MOOD_TO_SPRITE[MOOD_ALIASES[key]]) return MOOD_ALIASES[key];
  return 'happy';
}

export const STRICT_LOCAL_COMMANDS = [
  {
    cmd: 'pat',
    triggers: ['/pat', '摸摸头', '摸头', '顺毛'],
    mood: 'pat',
    replies: ['呼噜噜…被主人摸头一下充饱电啦喵 ♥', '咕噜噜～手心暖呼呼的，再多顺两下也行呀～'],
  },
  {
    cmd: 'sleep',
    triggers: ['/sleep', '睡觉', '去睡觉', '打盹'],
    mood: 'sleeping',
    replies: ['呼噜噜…那我先缩成一团眯一会儿，有事随时喊我 Zzz', '盖好小尾巴先打个盹啦，主人忙完也早点歇~'],
  },
  {
    cmd: 'wake',
    triggers: ['/wake', '醒醒', '起床'],
    mood: 'happy',
    replies: ['喵！瞬间清醒！呆毛雷达已重新开机✦', '起床报道！刚才绝对没有偷懒打呼噜喵~'],
  },
  {
    cmd: 'float',
    triggers: ['/float', '漂浮', '反重力'],
    mood: 'floating',
    replies: ['咻——开启反重力模式！悬空巡逻视野超棒的~', '飘起来啦！重力什么的先请它休息一下✦'],
  },
  {
    cmd: 'loaf',
    triggers: ['/loaf', '趴下', '趴着'],
    mood: 'loaf',
    replies: ['噗通趴好～像刚出炉的小面包一样摊在边上陪你喵', '托腮趴着晒会儿太阳，看主人优雅写代码~'],
  },
  {
    cmd: 'drink',
    triggers: ['/drink', '喝水', '喝奶茶'],
    mood: 'drink',
    replies: ['吨吨吨～补充水分完成，主人也别忘了喝一口💧', '炫一口冰奶茶续命！代码写顺之前不能渴着呀~'],
  },
  {
    cmd: 'stretch',
    triggers: ['/stretch', '伸懒腰'],
    mood: 'stretch',
    replies: ['伸——懒——腰——！肩颈咔哒响了一下真舒服✦', '猫猫伸展完毕！整个人又灵动起来啦~'],
  },
  {
    cmd: 'vision',
    triggers: ['/vision', '看屏幕', '看看屏幕'],
    mood: 'surprised',
    replies: ['收到，立刻睁大异色瞳瞅瞅屏幕上正在忙啥👀'],
  },
];

export function matchStrictLocalCommand(rawText) {
  const norm = String(rawText || '')
    .trim()
    .replace(/[!！?？。.~～]+$/g, '')
    .trim()
    .toLowerCase();
  if (!norm || norm.length > 16) return null;
  for (const item of STRICT_LOCAL_COMMANDS) {
    if (item.triggers.includes(norm)) {
      const reply = item.replies[Math.floor(Math.random() * item.replies.length)];
      return {
        cmd: item.cmd,
        mood: item.mood,
        sprite: MOOD_TO_SPRITE[item.mood] || 'idle.webp',
        text: reply,
      };
    }
  }
  return null;
}

export function fallbackMoodFromText(text) {
  const s = String(text || '');
  if (/炸毛|红温|别甩|挠你|火大/.test(s)) return 'redhot';
  if (/哼|鼓包|傲娇|生气|讨厌|别戳/.test(s)) return 'puffed';
  if (/得意|叉腰|小菜一碟|拿捏|厉害|漂亮|稳了/.test(s)) return 'proud';
  if (/报错|异常|惨|完蛋|崩了|坏了|出错|bug|失败/i.test(s)) return 'oops';
  if (/哈欠|犯困|睁不开/.test(s)) return 'yawn';
  if (/困|好累|没电|熬夜|疲惫|喘口气/.test(s)) return 'tired';
  if (/咦|哇|居然|不会吧|吓|震惊/.test(s)) return 'surprised';
  if (/想想|排查|分析|看看|查一下|思索/.test(s)) return 'thinking';
  if (/呼噜|摸头|开心|太好了|喜欢|贴贴|哈哈|咕噜/.test(s)) return 'happy';
  return 'happy';
}

export function createStreamTagParser({ onMood, onDelta, onMemory } = {}) {
  let inHead = true;
  let skipPostMoodWs = false;
  let headBuf = '';
  let bodyTagBuf = '';
  let fullText = '';
  let emittedMood = '';
  const memories = [];

  function emitDelta(chunk) {
    if (!chunk) return;
    fullText += chunk;
    if (typeof onDelta === 'function') onDelta(chunk);
  }

  function emitMood(mood, source) {
    const resolved = resolveMood(mood);
    if (emittedMood === resolved) return;
    emittedMood = resolved;
    if (typeof onMood === 'function') {
      onMood({ mood: resolved, sprite: MOOD_TO_SPRITE[resolved] || 'idle.webp', source });
    }
  }

  function feedBody(str) {
    if (!str) return;
    let startIdx = 0;
    if (skipPostMoodWs) {
      while (startIdx < str.length && (str[startIdx] === ' ' || str[startIdx] === '\t' || str[startIdx] === '\r' || str[startIdx] === '\n')) {
        startIdx++;
      }
      if (startIdx >= str.length) return;
      skipPostMoodWs = false;
    }
    let plainBuf = '';
    const flushPlain = () => {
      if (plainBuf) {
        emitDelta(plainBuf);
        plainBuf = '';
      }
    };

    for (let i = startIdx; i < str.length; i++) {
      const ch = str[i];
      if (bodyTagBuf.length > 0) {
        bodyTagBuf += ch;
        if (ch === ']') {
          const m = /^\[mem:([\s\S]*)\]$/i.exec(bodyTagBuf);
          if (m) {
            const fact = m[1].trim().replace(/\s+/g, ' ').slice(0, 80);
            if (fact) {
              memories.push(fact);
              if (typeof onMemory === 'function') onMemory(fact);
            }
          } else {
            emitDelta(bodyTagBuf);
          }
          bodyTagBuf = '';
        } else if (bodyTagBuf.length > 120) {
          emitDelta(bodyTagBuf);
          bodyTagBuf = '';
        } else if (bodyTagBuf.length <= 5 && !'[mem:'.startsWith(bodyTagBuf.toLowerCase())) {
          emitDelta(bodyTagBuf);
          bodyTagBuf = '';
        }
      } else if (ch === '[') {
        flushPlain();
        bodyTagBuf = '[';
      } else {
        plainBuf += ch;
      }
    }
    flushPlain();
  }

  function feedHead(str) {
    for (let i = 0; i < str.length; i++) {
      if (!inHead) {
        feedBody(str.slice(i));
        return;
      }
      headBuf += str[i];
      const trimmed = headBuf.replace(/^\s+/, '');
      if (!trimmed) {
        if (headBuf.length > 16) {
          inHead = false;
          const rest = headBuf;
          headBuf = '';
          feedBody(rest);
        }
        continue;
      }
      if (!trimmed.startsWith('[')) {
        inHead = false;
        headBuf = '';
        feedBody(trimmed);
        continue;
      }
      const lower = trimmed.toLowerCase();
      if (trimmed.length <= 6) {
        if (!'[mood:'.startsWith(lower)) {
          inHead = false;
          headBuf = '';
          feedBody(trimmed);
        }
        continue;
      }
      if (!lower.startsWith('[mood:')) {
        inHead = false;
        headBuf = '';
        feedBody(trimmed);
        continue;
      }
      const closeIdx = trimmed.indexOf(']');
      if (closeIdx !== -1) {
        const rawTag = trimmed.slice(6, closeIdx).trim();
        inHead = false;
        headBuf = '';
        if (rawTag && /^[a-z0-9_-]{1,20}$/i.test(rawTag)) {
          emitMood(rawTag, 'tag');
          skipPostMoodWs = true;
          const after = trimmed.slice(closeIdx + 1);
          if (after) feedBody(after);
        } else {
          feedBody(trimmed);
        }
        continue;
      }
      if (trimmed.length > 28) {
        inHead = false;
        headBuf = '';
        feedBody(trimmed);
      }
    }
  }

  function push(chunk) {
    if (typeof chunk !== 'string' || !chunk) return;
    if (inHead) feedHead(chunk);
    else feedBody(chunk);
  }

  function flush() {
    if (inHead) {
      inHead = false;
      const rest = headBuf.replace(/^\s+/, '');
      headBuf = '';
      if (rest) feedBody(rest);
    }
    if (bodyTagBuf) {
      if (!bodyTagBuf.toLowerCase().startsWith('[mem:')) {
        emitDelta(bodyTagBuf);
      }
      bodyTagBuf = '';
    }
    const cleanText = fullText.trim();
    if (!emittedMood) {
      emitMood(fallbackMoodFromText(cleanText), 'keyword');
    }
    return {
      text: cleanText,
      mood: emittedMood,
      sprite: MOOD_TO_SPRITE[emittedMood] || 'idle.webp',
      memories: [...memories],
    };
  }

  return { push, flush };
}

export function computeAffinity(stats = {}, memory = {}) {
  const headpats = Number(stats.headpats || 0);
  const turns = Number(stats.turnsDone || 0);
  const factCount = Array.isArray(memory.facts) ? memory.facts.length : 0;
  const chatTurns = Number(memory.chatTurns || 0);
  const score = Math.max(0, Math.min(100, Math.round(20 + headpats * 3 + turns + factCount * 2 + chatTurns * 2)));
  let level = 1;
  let title = '初见搭档';
  if (score >= 85) { level = 5; title = '灵魂伴侣'; }
  else if (score >= 65) { level = 4; title = '贴心挚友'; }
  else if (score >= 45) { level = 3; title = '默契搭子'; }
  else if (score >= 30) { level = 2; title = '逐渐熟络'; }
  return { score, level, title, label: `Lv.${level} ${title}` };
}

function describeTimeOfDay(now) {
  const hr = new Date(now).getHours();
  if (hr < 5) return `深夜(${hr}点多，该护眼休息了)`;
  if (hr < 9) return `清晨(${hr}点多)`;
  if (hr < 12) return `上午(${hr}点)`;
  if (hr < 14) return `中午(${hr}点)`;
  if (hr < 18) return `下午(${hr}点)`;
  if (hr < 22) return `晚上(${hr}点)`;
  return `夜里(${hr}点)`;
}

export function buildSystemInstruction({ settings = {}, sensory = {}, facts = [], affinity = {} } = {}) {
  const preset = TONE_PRESETS[settings.tonePreset] || TONE_PRESETS.catgirl;
  const custom = typeof settings.customPrompt === 'string' ? settings.customPrompt.trim().slice(0, 600) : '';
  const now = sensory.nowMs || Date.now();

  const lines = [
    '【基础设定】你是实时陪伴在开发者桌面与 IDE 旁的迷你桌面伙伴「Gemini 娘」。',
    `【性格语气：${preset.label}】${preset.prompt}`,
  ];
  if (custom) {
    lines.push(`【主人自定义人设补充】${custom}`);
  }
  lines.push(
    '【说话铁律（必须严格遵守）】',
    '1. 每次回复只写 1~3 句自然简短口语（通常 20~90 字），像真实坐在一旁开口搭话，严禁长篇大论。',
    '2. 禁止任何 Markdown 标题、编号列表或条目符号，禁止客服/机器套话（严禁出现「作为AI」「作为人工智能」「当然可以」「好的，我明白了」「很高兴为您服务」「加油你一定可以」）。',
    '3. 回复最开头第一行先输出轻量情绪标签，只能从 [mood:idle] [mood:happy] [mood:proud] [mood:puffed] [mood:oops] [mood:thinking] [mood:redhot] [mood:dizzy] [mood:coaxed] [mood:forgiven] [mood:sulk] [mood:tired] [mood:yawn] [mood:surprised] [mood:loaf] [mood:drink] [mood:stretch] [mood:pat] 中选一个。',
    '4. 仅当主人明确透露个人习惯、称呼或长期项目偏好时，在结尾附一条极简事实 [mem:25字以内事实]；普通闲聊不要附带。'
  );

  const sensoryParts = [
    `当前时段：${describeTimeOfDay(now)}`,
    `好感度：${affinity.label || 'Lv.1 初见搭档'} (${affinity.score ?? 20}/100)`,
    `今日陪伴战绩：完成 ${Number(sensory.turnsDone || 0)} 轮任务，连续专注 ${Number(sensory.workMinutes || 0)} 分钟`,
  ];
  if (sensory.agentActionText) {
    sensoryParts.push(`主代理状态：${String(sensory.agentActionText).slice(0, 60)}`);
  }
  if (Array.isArray(sensory.recentErrors) && sensory.recentErrors.length) {
    const errSnippets = sensory.recentErrors.slice(-2).map((e) => String(e.text || e).slice(0, 45));
    sensoryParts.push(`近期工具报错摘要：${errSnippets.join('；')}`);
  }
  if (sensory.visionResult && sensory.visionResult.text && now - (sensory.visionResult.ts || 0) < 300000) {
    const vTitle = sensory.visionResult.title ? `「${String(sensory.visionResult.title).slice(0, 24)}」` : '桌面';
    sensoryParts.push(`刚才看到的屏幕（${vTitle}）：${String(sensory.visionResult.text).slice(0, 60)}`);
  }
  if (Array.isArray(sensory.recentInteractions) && sensory.recentInteractions.length) {
    const recent = sensory.recentInteractions
      .filter((x) => now - x.ts <= 30000)
      .slice(-4)
      .map((x) => x.label || x.kind);
    if (recent.length) sensoryParts.push(`近30秒身体互动：${recent.join(' → ')}`);
  }
  if (Array.isArray(facts) && facts.length) {
    const pickedFacts = facts.slice(-8).map((f) => String(f.text || f).slice(0, 50));
    sensoryParts.push(`记得的主人特点：${pickedFacts.join('；')}`);
  }

  lines.push('【实时感官与记忆背景（仅作对话语境参考，不要逐条复读）】\n- ' + sensoryParts.join('\n- '));
  return lines.join('\n\n');
}

export function getEffectiveChatProvider(settings = {}, env = process.env) {
  const cp = settings.chatProvider && typeof settings.chatProvider === 'object' ? settings.chatProvider : {};
  const protocol = cp.protocol === 'openai' ? 'openai' : 'gemini';
  const baseUrl = String(cp.baseUrl || '').trim().replace(/\/+$/, '');
  const envKey = protocol === 'gemini' ? (env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '') : '';
  const apiKey = String(cp.apiKey || envKey).trim();
  const model = String(cp.model || (protocol === 'openai' ? 'gpt-4o-mini' : 'gemini-flash-lite-latest')).trim();
  const maxOutputTokens = Math.max(320, Math.min(512, Number(cp.maxOutputTokens || 384) || 384));
  return { protocol, baseUrl, apiKey, model, maxOutputTokens };
}

export function isChatOnline(settings = {}, env = process.env) {
  const cfg = getEffectiveChatProvider(settings, env);
  if (cfg.protocol === 'openai') {
    if (!cfg.baseUrl) return false;
    const isLocalUrl = /^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i.test(cfg.baseUrl);
    return Boolean(cfg.apiKey) || isLocalUrl;
  }
  return Boolean(cfg.apiKey);
}

const VALID_SESSION_ID = /^[a-zA-Z0-9_-]{8,64}$/;

export function createConversationStore(dataDir) {
  const convDir = path.join(dataDir, 'conversations');
  fs.mkdirSync(convDir, { recursive: true });
  let clearEpoch = 0;

  function assertValidId(id) {
    return typeof id === 'string' && VALID_SESSION_ID.test(id);
  }

  function filePathFor(id) {
    if (!assertValidId(id)) return null;
    return path.join(convDir, `${id}.json`);
  }

  function atomicWriteJson(targetPath, obj) {
    const tmpPath = `${targetPath}.tmp.${process.pid}.${Math.random().toString(36).slice(2, 7)}`;
    fs.writeFileSync(tmpPath, JSON.stringify(obj, null, 2), 'utf8');
    fs.renameSync(tmpPath, targetPath);
  }

  function readSession(id) {
    const fp = filePathFor(id);
    if (!fp || !fs.existsSync(fp)) return null;
    try {
      const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
      if (!data || !Array.isArray(data.messages)) return null;
      return data;
    } catch {
      return null;
    }
  }

  function list() {
    try {
      const files = fs.readdirSync(convDir).filter((f) => f.endsWith('.json') && !f.includes('.tmp.'));
      const out = [];
      for (const f of files) {
        const id = f.slice(0, -5);
        const s = readSession(id);
        if (s) {
          out.push({
            id: s.id,
            title: s.title || '新对话',
            updatedAt: s.updatedAt || s.createdAt || 0,
            messageCount: s.messages.length,
          });
        }
      }
      out.sort((a, b) => b.updatedAt - a.updatedAt);
      return out.slice(0, 30);
    } catch {
      return [];
    }
  }

  function create(title = '新对话') {
    const id = crypto.randomUUID();
    const now = Date.now();
    const session = {
      id,
      title: String(title || '新对话').trim().slice(0, 36) || '新对话',
      createdAt: now,
      updatedAt: now,
      version: 1,
      messages: [],
    };
    atomicWriteJson(filePathFor(id), session);
    return session;
  }

  function get(id) {
    return readSession(id);
  }

  function del(id) {
    const fp = filePathFor(id);
    if (!fp) return false;
    clearEpoch += 1;
    try {
      if (fs.existsSync(fp)) {
        fs.unlinkSync(fp);
        return true;
      }
    } catch {}
    return false;
  }

  function clearAll() {
    clearEpoch += 1;
    try {
      for (const f of fs.readdirSync(convDir)) {
        if (f.endsWith('.json')) {
          try { fs.unlinkSync(path.join(convDir, f)); } catch {}
        }
      }
    } catch {}
  }

  function commitTurn(sessionId, { expectedEpoch, expectedVersion, userText, assistantText, mood }) {
    if (expectedEpoch !== undefined && expectedEpoch !== clearEpoch) {
      return { committed: false, reason: 'epoch_changed' };
    }
    const fp = filePathFor(sessionId);
    if (!fp || !fs.existsSync(fp)) {
      return { committed: false, reason: 'session_missing' };
    }
    const current = readSession(sessionId);
    if (!current) return { committed: false, reason: 'session_corrupt' };
    if (expectedVersion !== undefined && current.version !== expectedVersion) {
      return { committed: false, reason: 'version_conflict' };
    }
    const now = Date.now();
    if (current.messages.length === 0 && (!current.title || current.title === '新对话')) {
      const cleanTitle = String(userText || '').replace(/\s+/g, ' ').trim();
      if (cleanTitle) current.title = cleanTitle.slice(0, 22) + (cleanTitle.length > 22 ? '…' : '');
    }
    current.messages.push(
      { role: 'user', text: String(userText || ''), ts: now - 1 },
      { role: 'model', text: String(assistantText || ''), mood: mood || 'happy', ts: now }
    );
    if (current.messages.length > 20) {
      current.messages = current.messages.slice(-20);
    }
    current.updatedAt = now;
    current.version = (current.version || 1) + 1;
    atomicWriteJson(fp, current);
    return { committed: true, session: current };
  }

  return {
    list,
    create,
    get,
    delete: del,
    clearAll,
    getEpoch: () => clearEpoch,
    commitTurn,
  };
}

function buildOfflineReply(message, sensory = {}, settings = {}) {
  const low = String(message || '').toLowerCase();
  const presetId = settings.tonePreset || 'catgirl';
  const latestErr = Array.isArray(sensory.recentErrors) && sensory.recentErrors.length
    ? String(sensory.recentErrors[sensory.recentErrors.length - 1].text || '').slice(0, 32)
    : '';

  if (/报错|bug|error|错|崩/i.test(low) || latestErr) {
    const text = latestErr
      ? `离线小脑袋先猜一波：是不是刚那条「${latestErr}」闹的？配个 GEMINI_API_KEY 我就能陪你细聊排查啦~`
      : '离线模式只能先干着急蹲着啦，点右下角设置配好 API Key 或本地 Ollama，我就能认真陪你分析问题喵~';
    return { mood: 'oops', text };
  }
  if (/累|困|休息|喝水|加班/.test(low)) {
    return { mood: 'tired', text: '主人连续盯屏幕好久啦，哪怕我还在离线待机也得催你喝口水活动两下喵💧' };
  }
  if (presetId === 'roast_dev') {
    return { mood: 'puffed', text: '现在还没配大模型钥匙呢，本搭子只能先在本地省电摸鱼，配好了再来跟你的代码对线。' };
  }
  if (presetId === 'tsundere') {
    return { mood: 'sulk', text: '哼，都没给我接上 API Key 就想聊深度话题呀…不过先陪你说两句也不是不行喵。' };
  }
  return {
    mood: 'happy',
    text: `收到「${String(message).slice(0, 14)}${message.length > 14 ? '…' : ''}」啦~ 目前是离线模式（设置里配好 Gemini Key 或 Ollama 即可解锁真 AI 流式对话喵✦）`,
  };
}

function buildUpstreamErrorReply(err, settings = {}) {
  const msg = String(err?.message || err || '');
  const low = msg.toLowerCase();
  const presetId = settings.tonePreset || 'catgirl';

  if (/\b401\b|\b403\b|api_key_invalid|permission_denied|unauthenticated/i.test(msg)) {
    return {
      mood: 'oops',
      text: presetId === 'roast_dev'
        ? '上游返回鉴权失败（401/403），Key 没填对或者权限没开，去设置页核对一下密钥吧。'
        : '呜哇，上游接口说 API Key 无效或没有权限（401/403），麻烦去设置页检查一下密钥喵～',
    };
  }
  if (/\b429\b|resource_exhausted|rate.?limit|quota/i.test(msg)) {
    return {
      mood: 'dizzy',
      text: '呀，触发了上游免费额度限流（429），稍微歇几秒再和我说话嘛喵～',
    };
  }
  if (/\b404\b|not_found/i.test(msg)) {
    return {
      mood: 'oops',
      text: '上游提示找不到这个模型（404），去设置页确认下 Model 名称（如 gemini-flash-lite-latest）对不对喵～',
    };
  }
  if (/timeout|aborted|fetch failed|econnrefused|enotfound|etimedout|proxy_connect|socket|network/i.test(low)) {
    return {
      mood: 'oops',
      text: '连不上上游模型接口啦（网络超时或代理通道没通），检查下本机代理和网络状态再试试喵～',
    };
  }
  return {
    mood: 'oops',
    text: `刚才调用大模型不小心卡住了（${msg.slice(0, 48) || '未知网络错误'}），稍后再试一次嘛喵～`,
  };
}

async function consumeSseLines(bodyStream, onJsonData) {
  const reader = bodyStream.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl;
    while ((nl = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, nl).replace(/\r$/, '');
      buffer = buffer.slice(nl + 1);
      if (line.startsWith('data:')) {
        const raw = line.slice(5).trim();
        if (!raw || raw === '[DONE]') continue;
        try {
          onJsonData(JSON.parse(raw));
        } catch {}
      }
    }
  }
  if (buffer.trim().startsWith('data:')) {
    const raw = buffer.trim().slice(5).trim();
    if (raw && raw !== '[DONE]') {
      try { onJsonData(JSON.parse(raw)); } catch {}
    }
  }
}

export function createChatBrain({
  dataDir,
  getSettings,
  getSensory,
  getMemory,
  addMemoryFacts,
  onChatTurnDone,
  env = process.env,
}) {
  const store = createConversationStore(dataDir);

  function isOnline() {
    return isChatOnline(getSettings(), env);
  }

  async function streamReply({ sessionId, message, signal, onEvent, fetchImpl = proxyFetch } = {}) {
    const cleanMsg = String(message || '').trim().slice(0, 2000);
    if (!cleanMsg) {
      const err = new Error('empty_message');
      err.statusCode = 400;
      throw err;
    }

    let session = sessionId ? store.get(sessionId) : null;
    if (!session) session = store.create();
    const activeSessionId = session.id;
    const startEpoch = store.getEpoch();
    const startVersion = session.version || 1;
    const requestId = crypto.randomUUID();

    const settings = getSettings();
    const online = isChatOnline(settings, env);
    const sensory = typeof getSensory === 'function' ? getSensory() : {};
    const mem = typeof getMemory === 'function' ? getMemory() : { facts: [] };

    const emit = (type, data) => {
      if (typeof onEvent === 'function') {
        onEvent(type, { sessionId: activeSessionId, requestId, ...data });
      }
    };

    const cmdMatch = matchStrictLocalCommand(cleanMsg);
    emit('start', { online, commandHandled: Boolean(cmdMatch) });

    if (cmdMatch) {
      emit('mood', { mood: cmdMatch.mood, sprite: cmdMatch.sprite, source: 'command' });
      emit('delta', { text: cmdMatch.text });
      store.commitTurn(activeSessionId, {
        expectedEpoch: startEpoch,
        expectedVersion: startVersion,
        userText: cleanMsg,
        assistantText: cmdMatch.text,
        mood: cmdMatch.mood,
      });
      if (typeof onChatTurnDone === 'function') onChatTurnDone({ command: cmdMatch.cmd });
      emit('done', {
        text: cmdMatch.text,
        mood: cmdMatch.mood,
        sprite: cmdMatch.sprite,
        offlineFallback: !online,
        command: cmdMatch.cmd,
      });
      return { sessionId: activeSessionId, requestId, text: cmdMatch.text, mood: cmdMatch.mood };
    }

    if (!online) {
      const fb = buildOfflineReply(cleanMsg, sensory, settings);
      const sprite = MOOD_TO_SPRITE[fb.mood] || 'happy.webp';
      emit('mood', { mood: fb.mood, sprite, source: 'offline' });
      emit('delta', { text: fb.text });
      store.commitTurn(activeSessionId, {
        expectedEpoch: startEpoch,
        expectedVersion: startVersion,
        userText: cleanMsg,
        assistantText: fb.text,
        mood: fb.mood,
      });
      if (typeof onChatTurnDone === 'function') onChatTurnDone({});
      emit('done', { text: fb.text, mood: fb.mood, sprite, offlineFallback: true });
      return { sessionId: activeSessionId, requestId, text: fb.text, mood: fb.mood };
    }

    const provider = getEffectiveChatProvider(settings, env);
    const systemText = buildSystemInstruction({
      settings,
      sensory,
      facts: mem.facts || [],
      affinity: sensory.affinity || {},
    });

    const history = (session.messages || []).slice(-16);
    const parser = createStreamTagParser({
      onMood: (m) => emit('mood', m),
      onDelta: (d) => emit('delta', { text: d }),
      onMemory: (fact) => emit('memory', { fact }),
    });

    let streamedAnyDelta = false;
    const origDeltaHook = (d) => { if (d) streamedAnyDelta = true; };

    const trackingParser = createStreamTagParser({
      onMood: (m) => emit('mood', m),
      onDelta: (d) => {
        origDeltaHook(d);
        emit('delta', { text: d });
      },
      onMemory: (fact) => emit('memory', { fact }),
    });
    void parser;

    const timeoutAc = new AbortController();
    const timer = setTimeout(() => timeoutAc.abort(new Error('chat_timeout')), 45000);
    const onCallerAbort = () => timeoutAc.abort(new Error('client_aborted'));
    if (signal) {
      if (signal.aborted) timeoutAc.abort();
      else signal.addEventListener('abort', onCallerAbort, { once: true });
    }

    try {
      let resp;
      if (provider.protocol === 'openai') {
        const endpoint = provider.baseUrl.endsWith('/chat/completions')
          ? provider.baseUrl
          : `${provider.baseUrl}/chat/completions`;
        const messagesPayload = [
          { role: 'system', content: systemText },
          ...history.map((m) => ({
            role: m.role === 'model' ? 'assistant' : 'user',
            content: String(m.text || ''),
          })),
          { role: 'user', content: cleanMsg },
        ];
        const headers = { 'Content-Type': 'application/json' };
        if (provider.apiKey) headers.Authorization = `Bearer ${provider.apiKey}`;
        resp = await fetchImpl(endpoint, {
          method: 'POST',
          headers,
          signal: timeoutAc.signal,
          body: JSON.stringify({
            model: provider.model,
            stream: true,
            max_tokens: provider.maxOutputTokens,
            temperature: 0.78,
            messages: messagesPayload,
          }),
        });
      } else {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(provider.model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(provider.apiKey)}`;
        const contents = [
          ...history.map((m) => ({
            role: m.role === 'model' ? 'model' : 'user',
            parts: [{ text: String(m.text || '') }],
          })),
          { role: 'user', parts: [{ text: cleanMsg }] },
        ];
        resp = await fetchImpl(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: timeoutAc.signal,
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemText }] },
            contents,
            generationConfig: {
              maxOutputTokens: provider.maxOutputTokens,
              temperature: 0.8,
            },
          }),
        });
      }

      if (!resp.ok || !resp.body) {
        let errDetail = '';
        if (resp && typeof resp.text === 'function') {
          try {
            errDetail = String(await resp.text()).replace(/\s+/g, ' ').trim().slice(0, 120);
          } catch {}
        }
        throw new Error(errDetail ? `upstream_http_${resp.status || 0}:${errDetail}` : `upstream_http_${resp.status || 0}`);
      }

      await consumeSseLines(resp.body, (json) => {
        if (provider.protocol === 'openai') {
          const deltaText = json?.choices?.[0]?.delta?.content;
          if (typeof deltaText === 'string' && deltaText) trackingParser.push(deltaText);
        } else {
          const parts = json?.candidates?.[0]?.content?.parts;
          if (Array.isArray(parts)) {
            for (const p of parts) {
              if (typeof p?.text === 'string' && p.text) trackingParser.push(p.text);
            }
          }
        }
      });

      const finalRes = trackingParser.flush();
      if (!finalRes.text) {
        throw new Error('empty_upstream_reply');
      }

      if (finalRes.memories.length && typeof addMemoryFacts === 'function') {
        try { await addMemoryFacts(finalRes.memories); } catch {}
      }
      store.commitTurn(activeSessionId, {
        expectedEpoch: startEpoch,
        expectedVersion: startVersion,
        userText: cleanMsg,
        assistantText: finalRes.text,
        mood: finalRes.mood,
      });
      if (typeof onChatTurnDone === 'function') onChatTurnDone({});
      emit('done', {
        text: finalRes.text,
        mood: finalRes.mood,
        sprite: finalRes.sprite,
        offlineFallback: false,
      });
      return { sessionId: activeSessionId, requestId, ...finalRes };
    } catch (err) {
      if (signal?.aborted) {
        return { sessionId: activeSessionId, requestId, aborted: true };
      }
      if (!streamedAnyDelta) {
        const fb = buildUpstreamErrorReply(err, settings);
        const sprite = MOOD_TO_SPRITE[fb.mood] || 'oops.webp';
        emit('mood', { mood: fb.mood, sprite, source: 'fallback' });
        emit('delta', { text: fb.text });
        store.commitTurn(activeSessionId, {
          expectedEpoch: startEpoch,
          expectedVersion: startVersion,
          userText: cleanMsg,
          assistantText: fb.text,
          mood: fb.mood,
        });
        if (typeof onChatTurnDone === 'function') onChatTurnDone({});
        emit('done', {
          text: fb.text,
          mood: fb.mood,
          sprite,
          offlineFallback: true,
          upstreamError: String(err?.message || 'network_error').slice(0, 60),
        });
        return { sessionId: activeSessionId, requestId, text: fb.text, mood: fb.mood, offlineFallback: true };
      }
      const partial = trackingParser.flush();
      if (partial.memories.length && typeof addMemoryFacts === 'function') {
        try { await addMemoryFacts(partial.memories); } catch {}
      }
      store.commitTurn(activeSessionId, {
        expectedEpoch: startEpoch,
        expectedVersion: startVersion,
        userText: cleanMsg,
        assistantText: partial.text,
        mood: partial.mood,
      });
      emit('done', {
        text: partial.text,
        mood: partial.mood,
        sprite: partial.sprite,
        offlineFallback: false,
        truncated: true,
      });
      return { sessionId: activeSessionId, requestId, ...partial };
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener('abort', onCallerAbort);
    }
  }

  return {
    store,
    isOnline,
    streamReply,
  };
}
