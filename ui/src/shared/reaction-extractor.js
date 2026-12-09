/**
 * Pure extractor for Antigravity turn completion reactions and dual-end celebration dedup.
 * Safe for both Node (hub) and browser/Electron (composer + desktop) bundles.
 */

const TOOL_LOG_LINE_RE = /^(?:[✓✔✘▸▹•\-*]\s*)?(?:Ran|Edited|Viewed|Wrote|Created|Deleted|Searched|Checked|Listed|Read|Updated|Running|Invoked|Called|Tool|Command|File)\b(?:\s+command|\s+file|\s+tool)?\s*[:\s`"'/\\A-Za-z0-9._-]/i;
const TABLE_LINE_RE = /^\s*\|.*\|?\s*$/;
const TABLE_SEP_RE = /^\s*\|?[\s:-]+\|[\s|:-]*$/;
const HEADER_INTRO_RE = /^[\u4e00-\u9fffA-Za-z0-9_\-\s]{2,24}[：:]\s*$/;
const PURE_NOISE_RE = /^(?:exit\s*code\s*\d+|ok|done|passed|failed|yes|no|true|false|\d+(?:\/\d+)?\s*(?:passed|pass|ok)?|[-=_*~·.。!！?？\s]+)$/i;
const GENERIC_SIGNOFF_RE = /^(?:希望这?对你?有帮助|如果有任何问题|如有需要请?随时告诉我|欢迎随时提问|请告诉我)[。！!~～]*$/;
const CONCLUSION_SIGNAL_RE = /(?:已|完成|修复|搞定|通过|接入|移除|下线|重构|同步|验证|测试|构建|确认|实现|解决|支持|更新|跑通|全部|成功|目前|可以|需要|注意|发现|排查|清理|收尾|补充|fixed|done|passed|completed|verified|removed|updated|ready|working)/i;

function hashFnv1a(str) {
  let h = 0x811c9dc5;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

/**
 * Compute a deterministic turn ID stable across snapshot polls & SSE reconnects.
 */
export function makeTurnId(convId, turnStartedAt, seedText = '') {
  const cid = String(convId || 'main').trim() || 'main';
  const ts = Number(turnStartedAt || 0) || 0;
  const hash = hashFnv1a(String(seedText || '').slice(0, 512));
  return `${cid}:${ts}:${hash}`;
}

function isFilenameOrPathLike(text) {
  const t = String(text || '').trim();
  if (!t) return true;
  if (/^(?:https?:\/\/|file:\/\/)/i.test(t)) return true;
  if (/^[A-Za-z]:\\/.test(t)) return true;
  if (/[\\/]/.test(t) && /\.[a-z0-9]{1,8}(?:#L\d+(?:-L?\d+)?)?$/i.test(t)) return true;
  if (/^[\w.-]+\.(?:m?js|cjs|ts|tsx|jsx|py|json|md|html|css|txt|webp|png|svg|mavatar)(?:#L\d+(?:-L?\d+)?)?$/i.test(t)) return true;
  return false;
}

/**
 * Strip markdown code blocks, tables, URLs, file paths, tool logs, and formatting syntax.
 */
export function stripReplyNoise(rawText) {
  let text = String(rawText || '');
  if (!text.trim()) return '';

  // Remove internal prompt/tool XML tags and fenced code blocks (closed or unclosed trailing)
  text = text.replace(/<(?:tool_call|tool_result|system|context|USER_REQUEST|CONTEXT_SUMMARY)[^>]*>[\s\S]*?<\/(?:tool_call|tool_result|system|context|USER_REQUEST|CONTEXT_SUMMARY)>/gi, '\n');
  text = text.replace(/```[\s\S]*?```/g, '\n');
  text = text.replace(/```[\s\S]*$/g, '\n');
  text = text.replace(/~~~[\s\S]*?~~~/g, '\n');

  const rawLines = text.replace(/\r\n/g, '\n').split('\n');
  const keptLines = [];
  for (let i = 0; i < rawLines.length; i++) {
    let line = rawLines[i].trim();
    if (!line) {
      keptLines.push('');
      continue;
    }
    if (TABLE_SEP_RE.test(line) || TABLE_LINE_RE.test(line)) continue;
    if (/^[-*_]{3,}$/.test(line)) continue;
    if (TOOL_LOG_LINE_RE.test(line)) continue;

    // Strip blockquote / heading / list prefix
    line = line.replace(/^>+\s*/, '');
    const isHeading = /^#{1,6}\s+/.test(line);
    line = line.replace(/^#{1,6}\s+/, '');
    line = line.replace(/^\s*(?:[-*+•]|\d+[.)])\s+/, '');

    // Replace markdown links: keep prose labels, drop raw file/url links
    line = line.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, target) => {
      const cleanLabel = String(label || '').trim();
      if (/^(?:file|https?):/i.test(String(target || '').trim()) && isFilenameOrPathLike(cleanLabel)) {
        return '';
      }
      return isFilenameOrPathLike(cleanLabel) ? '' : cleanLabel;
    });

    // Strip bare URLs, file:// URIs, Windows/POSIX file paths, and line-ref suffixes
    line = line.replace(/(?:https?|file):\/\/[^\s)）>]+/gi, '');
    line = line.replace(/[A-Za-z]:\\[^\s,，。；;：:()（）\]】>]+/g, '');
    line = line.replace(/(?:^|(?<=[\s(（\[【`'"]))\.?\.?\/(?:[\w.-]+\/)+[\w.-]+(?:#L\d+(?:-L?\d+)?)?/g, '');
    line = line.replace(/(?:^|(?<=[\s(（\[【`'"]))(?:[\w.-]+\/)+[\w.-]+\.[a-zA-Z0-9]{1,8}(?:#L\d+(?:-L?\d+)?)?/g, '');
    line = line.replace(/#L\d+(?:-L?\d+)?/g, '');

    // Unwrap inline code spans: strip path-like tokens, keep readable short tokens
    line = line.replace(/`([^`\n]*)`/g, (_m, inner) => {
      const tok = String(inner || '').trim();
      if (!tok || isFilenameOrPathLike(tok)) return '';
      if (tok.length > 36) return '';
      return tok;
    });

    // Clean orphaned separators left when paths/URLs inside prose were stripped
    line = line.replace(/\s+[、，,]\s*(?=[、，,])/g, '').replace(/(^|\s)[、]\s+/g, '$1');

    // Strip markdown emphasis/decoration
    line = line.replace(/\*\*|__|~~/g, '');
    line = line.replace(/\s+/g, ' ').trim();
    if (!line) continue;
    if (isHeading && line.length <= 16 && !/[。！？!?]$/.test(line)) continue;
    if (HEADER_INTRO_RE.test(line) || /[：:]\s*$/.test(line)) continue;

    keptLines.push(line);
  }

  return keptLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function effectiveCharLen(s) {
  return String(s || '').replace(/[\s,，.。!！?？;；:：、~～\-—()（）[\]【】"'`]/g, '').length;
}

function splitSentencesFromParagraph(para) {
  const cleaned = String(para || '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const out = [];
  let buf = '';
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    buf += ch;
    const isZhEnd = ch === '。' || ch === '！' || ch === '？' || ch === '!' || ch === '?';
    const next = cleaned[i + 1] || '';
    const isEnDotEnd = ch === '.' && (!next || /\s/.test(next)) && !/\d\.$/.test(buf);
    if (isZhEnd || isEnDotEnd) {
      // Consume trailing ~ or repeating !/?
      while (cleaned[i + 1] && /[！？!?~～]/.test(cleaned[i + 1])) {
        i++;
        buf += cleaned[i];
      }
      const s = buf.trim();
      if (s) out.push(s);
      buf = '';
    }
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}

/**
 * Smartly fit a real conclusion sentence to 16..48 characters without mangling words.
 */
export function fitReactionLength(sentence, maxLen = 48) {
  let s = String(sentence || '').replace(/\s+/g, ' ').trim();
  s = s.replace(/^[,，;；:：、\-—]+\s*/, '').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  if (s.length <= maxLen) return s;

  // Prefer cutting at a natural clause separator inside [16, maxLen]
  const minKeep = 16;
  let cutIdx = -1;
  for (let i = Math.min(maxLen - 1, s.length - 1); i >= minKeep; i--) {
    const ch = s[i];
    if (ch === '。' || ch === '！' || ch === '？' || ch === '!' || ch === '?') {
      return s.slice(0, i + 1).trim();
    }
    if (cutIdx < 0 && (ch === '，' || ch === '；' || ch === '、' || ch === ',' || ch === ';')) {
      cutIdx = i;
    }
  }
  if (cutIdx >= minKeep) {
    return s.slice(0, cutIdx).trim() + '…';
  }
  // Word boundary for ASCII runs
  const slice = s.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(' ');
  if (lastSpace >= minKeep && /[a-zA-Z0-9]$/.test(slice)) {
    return slice.slice(0, lastSpace).trim() + '…';
  }
  return slice.trim() + '…';
}

function buildFactualFallback(eventCtx = {}) {
  const err = String(eventCtx?.error || '').trim();
  if (err) {
    return '本轮执行出现报错，请检查输出详情';
  }
  const cmd = String(eventCtx?.lastCommand || '').replace(/\s+/g, ' ').trim();
  if (cmd) {
    const cleanCmd = cmd.length > 26 ? cmd.slice(0, 25) + '…' : cmd;
    if (/\b(?:test|vitest|jest|pytest|check)\b/i.test(cmd)) {
      return fitReactionLength(`已运行测试验证（${cleanCmd}）`, 48);
    }
    if (/\b(?:build|compile|tsc|vite|esbuild)\b/i.test(cmd)) {
      return fitReactionLength(`已完成构建命令（${cleanCmd}）`, 48);
    }
    return fitReactionLength(`已执行命令（${cleanCmd}）`, 48);
  }
  const summary = stripReplyNoise(String(eventCtx?.lastWorkSummary || '')).replace(/\s+/g, ' ').trim();
  if (summary && effectiveCharLen(summary) >= 4) {
    const normalized = summary.replace(/^正在/, '已完成');
    return fitReactionLength(normalized, 48);
  }
  const toolName = String(eventCtx?.lastToolName || '').trim();
  const toolCount = Number(eventCtx?.toolCount || 0) || 0;
  if (toolCount > 0) {
    return `本轮已完成 ${toolCount} 次工具操作`;
  }
  if (toolName) {
    return fitReactionLength(`已完成工具操作（${toolName}）`, 48);
  }
  return '本轮输出为纯代码或格式内容';
}

/**
 * Extract one real, representative conclusion/closing sentence (~16-48 chars)
 * from Antigravity's actual turn response, stripping code/tables/paths/logs.
 * Falls back strictly to objective factual event hints (never hardcoded formulas).
 */
export function extractTurnReaction(rawText, eventCtx = {}) {
  const cleaned = stripReplyNoise(rawText);
  const paragraphs = cleaned
    .split(/\n{2,}|\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const candidates = [];
  for (let pIdx = 0; pIdx < paragraphs.length; pIdx++) {
    const sents = splitSentencesFromParagraph(paragraphs[pIdx]);
    for (let sIdx = 0; sIdx < sents.length; sIdx++) {
      let text = sents[sIdx].trim();
      if (!text || PURE_NOISE_RE.test(text) || HEADER_INTRO_RE.test(text)) continue;

      // Merge adjacent short conclusion sentence from same paragraph to hit ~16-48 chars naturally
      if (text.length < 16 && sIdx + 1 < sents.length) {
        const nextSent = sents[sIdx + 1].trim();
        if (nextSent && !PURE_NOISE_RE.test(nextSent) && !GENERIC_SIGNOFF_RE.test(nextSent)) {
          const combined = `${text} ${nextSent}`.replace(/([。！？!?])\s+/g, '$1').trim();
          if (combined.length <= 54) {
            text = combined;
            sIdx++;
          }
        }
      }

      const effLen = effectiveCharLen(text);
      if (effLen < 5) continue;

      candidates.push({
        text,
        pIdx,
        sIdx,
        isLastPara: pIdx === paragraphs.length - 1,
        isGenericSignoff: GENERIC_SIGNOFF_RE.test(text),
        effLen,
      });
    }
  }

  if (candidates.length === 0) {
    return buildFactualFallback(eventCtx);
  }

  let best = candidates[0];
  let bestScore = -Infinity;
  const total = candidates.length;

  for (let i = 0; i < total; i++) {
    const c = candidates[i];
    if (c.isGenericSignoff && total > 1) continue;

    let score = 0;
    // Prefer later sentences (natural conclusions / closing remarks)
    const posRatio = total === 1 ? 1 : i / (total - 1);
    score += posRatio * 26;
    if (c.isLastPara) score += 12;

    // Prefer 16..48 chars sweet spot; still accept longer sentences via clean clause trim
    const len = c.text.length;
    if (len >= 16 && len <= 48) {
      score += 30;
    } else if (len >= 10 && len < 16) {
      score += 18;
    } else if (len > 48 && len <= 85) {
      score += 22;
    } else if (len > 85) {
      score += 12;
    } else {
      score += 6;
    }

    if (CONCLUSION_SIGNAL_RE.test(c.text)) {
      score += 16;
    }

    if (score >= bestScore) {
      bestScore = score;
      best = c;
    }
  }

  return fitReactionLength(best.text, 48);
}

/**
 * Shared state controller for turnId deduplication, hover-pause, 6-8s auto-fade, and click-dismiss.
 * Used identically by both IDE Composer and Electron Desktop so both surfaces stay synced.
 */
export function createTurnCelebrationController({
  autoHideMs = 7000,
  storageKey = 'gp_seen_celebrate_turn_id',
  storage = null,
  nowFn = () => Date.now(),
  onChange = null,
} = {}) {
  const seenTurnIds = new Set();
  try {
    const saved = storage?.getItem?.(storageKey);
    if (saved) seenTurnIds.add(String(saved));
  } catch {}

  let activeTurnId = '';
  let activeText = '';
  let remainingMs = autoHideMs;
  let deadlineAt = 0;
  let hovered = false;
  let dismissed = false;
  let expired = false;
  let timer = null;

  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function persistSeen(turnId) {
    if (!turnId) return;
    seenTurnIds.add(turnId);
    try {
      storage?.setItem?.(storageKey, turnId);
    } catch {}
  }

  function scheduleTimer(ms) {
    clearTimer();
    const wait = Math.max(0, Number(ms) || 0);
    if (wait === 0) {
      expired = true;
      deadlineAt = 0;
      if (typeof onChange === 'function') onChange();
      return;
    }
    deadlineAt = nowFn() + wait;
    timer = setTimeout(() => {
      timer = null;
      if (hovered) {
        remainingMs = 0;
        return;
      }
      expired = true;
      remainingMs = 0;
      deadlineAt = 0;
      if (typeof onChange === 'function') onChange();
    }, wait);
  }

  function sync(main = {}, opts = {}) {
    const now = nowFn();
    const status = main?.status || '';
    const turnId = String(main?.turnId || '').trim();
    const reactionText = String(main?.reactionText || '').trim();

    if (status !== 'celebrating' || !turnId || !reactionText) {
      if (activeTurnId && status !== 'celebrating') {
        clearTimer();
        activeTurnId = '';
        activeText = '';
        dismissed = false;
        expired = false;
        remainingMs = autoHideMs;
        deadlineAt = 0;
      }
      return { visible: false, text: '', turnId: '' };
    }

    // Check deadline synchronously in case host timer hasn't fired yet (or deterministic test clocks)
    if (activeTurnId === turnId && !dismissed && !expired && !hovered && deadlineAt > 0 && now >= deadlineAt) {
      expired = true;
      remainingMs = 0;
      deadlineAt = 0;
      clearTimer();
    }

    if (turnId !== activeTurnId) {
      if (seenTurnIds.has(turnId)) {
        return { visible: false, text: '', turnId, deduped: true };
      }
      persistSeen(turnId);
      activeTurnId = turnId;
      activeText = reactionText;
      dismissed = false;
      expired = false;
      remainingMs = autoHideMs;
      if (typeof opts.hovered === 'boolean') hovered = opts.hovered;
      if (!hovered) {
        scheduleTimer(autoHideMs);
      } else {
        clearTimer();
        deadlineAt = 0;
      }
    } else if (reactionText !== activeText && !dismissed && !expired) {
      activeText = reactionText;
    }

    const visible = Boolean(activeTurnId && activeText && !dismissed && !expired);
    return {
      visible,
      text: visible ? activeText : '',
      turnId: activeTurnId,
      dismissed,
      expired,
    };
  }

  function setHover(nextHover) {
    const flag = Boolean(nextHover);
    if (flag === hovered) return;
    hovered = flag;
    if (!activeTurnId || dismissed || expired) return;
    const now = nowFn();
    if (hovered) {
      if (deadlineAt > 0) {
        remainingMs = Math.max(250, deadlineAt - now);
      }
      clearTimer();
      deadlineAt = 0;
    } else {
      scheduleTimer(Math.max(250, remainingMs));
    }
  }

  function dismiss() {
    if (!activeTurnId) return false;
    dismissed = true;
    expired = true;
    remainingMs = 0;
    deadlineAt = 0;
    clearTimer();
    persistSeen(activeTurnId);
    if (typeof onChange === 'function') onChange();
    return true;
  }

  function dispose() {
    clearTimer();
  }

  return {
    sync,
    setHover,
    dismiss,
    dispose,
    isActive: () => Boolean(activeTurnId && activeText && !dismissed && !expired),
    getState: () => ({
      activeTurnId,
      activeText,
      hovered,
      dismissed,
      expired,
      remainingMs,
    }),
  };
}
