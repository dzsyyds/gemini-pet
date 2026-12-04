export const LOOP_STATES = Object.freeze({
  IDLE: 'IDLE',
  WATCH: 'WATCH',
  SUSPECT: 'SUSPECT',
  ALERT: 'ALERT',
  SNOOZED: 'SNOOZED',
});

export const LOOP_KINDS = Object.freeze({
  SAME_ERROR: 'SAME_ERROR',
  EDIT_THRASH: 'EDIT_THRASH',
  PING_PONG: 'PING_PONG',
  TOOL_RETRY: 'TOOL_RETRY',
});

function fnv1a32(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function fingerprintError(raw) {
  const s = String(raw || '')
    .replace(/\x1b\[[0-9;]*[a-zA-Z]/g, ' ')
    .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, '<uuid>')
    .replace(/\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?/g, '<ts>')
    .replace(/\b\d{2}:\d{2}:\d{2}(?:\.\d+)?\b/g, '<ts>')
    .replace(/\b0x[0-9a-f]+\b|\b[0-9a-f]{7,}\b/gi, '<hex>')
    .replace(/:\d+(?::\d+)?/g, ':<line>')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160);
  if (!s) return '00000000';
  return fnv1a32(s);
}

function normalizeCmdTemplate(cmd) {
  return String(cmd || '')
    .replace(/\b[0-9a-f]{7,}\b/gi, '<hex>')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

export function createLoopGuard({
  maxEvents = 12,
  windowMs = 5 * 60 * 1000,
  cooldownMs = 90 * 1000,
  nowMs = () => Date.now(),
} = {}) {
  /** @type {Array<any>} */
  const events = [];
  let state = LOOP_STATES.IDLE;
  let loopKind = null;
  let diagnosis = '';
  let target = '';
  let count = 0;
  let cooldownUntil = 0;
  let snoozedUntil = 0;
  let lastErrorFp = '';

  function prune(now) {
    while (events.length > 0 && (events.length > maxEvents || now - events[0].ts > windowMs)) {
      events.shift();
    }
  }

  function resetToIdle() {
    events.length = 0;
    state = LOOP_STATES.IDLE;
    loopKind = null;
    diagnosis = '';
    target = '';
    count = 0;
    lastErrorFp = '';
  }

  function onUserPrompt() {
    resetToIdle();
    snoozedUntil = 0;
    cooldownUntil = 0;
  }

  function snooze(durationMs = cooldownMs, now = nowMs()) {
    snoozedUntil = now + Math.max(1000, durationMs);
    state = LOOP_STATES.SNOOZED;
    return getSnapshot(now);
  }

  function evaluate(now) {
    prune(now);
    if (snoozedUntil > now) {
      state = LOOP_STATES.SNOOZED;
      return;
    }

    // 1. PING_PONG: file A change hash H1 -> H2 -> H1 oscillation
    const fileHistory = new Map();
    for (const ev of events) {
      if (ev.kind === 'edit' && ev.filePath && ev.contentHash) {
        const list = fileHistory.get(ev.filePath) || [];
        list.push(ev.contentHash);
        fileHistory.set(ev.filePath, list);
      }
    }
    for (const [fp, hashes] of fileHistory.entries()) {
      if (hashes.length >= 3) {
        const n = hashes.length;
        const h1 = hashes[n - 3];
        const h2 = hashes[n - 2];
        const h3 = hashes[n - 1];
        if (h1 === h3 && h1 !== h2) {
          applyDetection(LOOP_KINDS.PING_PONG, fp, 3, `文件 ${fp} 在两个版本间来回震荡修改`, now);
          return;
        }
      }
    }

    // 2. EDIT_THRASH: edit file A + same error fingerprint E alternating >= 3x
    const errorCountsByFile = new Map();
    let recentEditedFile = '';
    for (const ev of events) {
      if (ev.kind === 'edit' && ev.filePath) {
        recentEditedFile = ev.filePath;
      } else if (ev.kind === 'fail' && ev.errorFp && recentEditedFile) {
        const key = `${recentEditedFile}::${ev.errorFp}`;
        errorCountsByFile.set(key, (errorCountsByFile.get(key) || 0) + 1);
      }
    }
    for (const [key, c] of errorCountsByFile.entries()) {
      if (c >= 3) {
        const [fp] = key.split('::');
        applyDetection(LOOP_KINDS.EDIT_THRASH, fp, c, `反复修改 ${fp} 仍触发同一报错 (${c}次)`, now);
        return;
      }
    }

    // 3. SAME_ERROR: same command template + same error fingerprint 3x
    const cmdErrCounts = new Map();
    for (const ev of events) {
      if (ev.kind === 'fail' && ev.cmdTemplate && ev.errorFp) {
        const key = `${ev.cmdTemplate}::${ev.errorFp}`;
        cmdErrCounts.set(key, (cmdErrCounts.get(key) || 0) + 1);
      }
    }
    for (const [key, c] of cmdErrCounts.entries()) {
      if (c >= 3) {
        const [cmd] = key.split('::');
        applyDetection(LOOP_KINDS.SAME_ERROR, cmd, c, `命令 ${cmd} 连续命中同一报错 ${c} 次`, now);
        return;
      }
    }

    // 4. TOOL_RETRY: same tool + target failing 3x
    const toolRetryCounts = new Map();
    for (const ev of events) {
      if (ev.kind === 'fail' && ev.toolName && ev.target) {
        const key = `${ev.toolName}::${ev.target}`;
        toolRetryCounts.set(key, (toolRetryCounts.get(key) || 0) + 1);
      }
    }
    for (const [key, c] of toolRetryCounts.entries()) {
      if (c >= 3) {
        const [tName, tgt] = key.split('::');
        applyDetection(LOOP_KINDS.TOOL_RETRY, tgt, c, `${tName} 对 ${tgt} 连续失败 ${c} 次`, now);
        return;
      }
    }

    // Check 2x suspect threshold
    const maxPair = Math.max(
      0,
      ...cmdErrCounts.values(),
      ...toolRetryCounts.values(),
      ...errorCountsByFile.values()
    );
    if (maxPair === 2) {
      state = LOOP_STATES.SUSPECT;
      count = 2;
      diagnosis = '';
      return;
    }

    if (events.length > 0 && state === LOOP_STATES.IDLE) {
      state = LOOP_STATES.WATCH;
    }
  }

  function applyDetection(kind, tgt, cnt, msg, now) {
    loopKind = kind;
    target = tgt;
    count = cnt;
    if (now < cooldownUntil) {
      state = LOOP_STATES.SUSPECT;
      diagnosis = '';
      return;
    }
    state = LOOP_STATES.ALERT;
    diagnosis = String(msg).slice(0, 72);
    cooldownUntil = now + cooldownMs;
  }

  function recordEvent(ev = {}) {
    const now = typeof ev.now === 'number' ? ev.now : nowMs();
    prune(now);

    if (ev.exitCode === 0 || ev.success === true) {
      resetToIdle();
      return getSnapshot(now);
    }

    if (ev.type === 'edit' || ev.filePath && ev.contentHash) {
      events.push({
        ts: now,
        kind: 'edit',
        filePath: String(ev.filePath || ''),
        contentHash: String(ev.contentHash || ''),
      });
      evaluate(now);
      return getSnapshot(now);
    }

    if (ev.error || (typeof ev.exitCode === 'number' && ev.exitCode !== 0)) {
      const errorFp = fingerprintError(ev.error || ev.output || ev.summary || 'error');
      if (lastErrorFp && errorFp !== lastErrorFp && (state === LOOP_STATES.SUSPECT || state === LOOP_STATES.ALERT || state === LOOP_STATES.WATCH)) {
        // Error evolved (e.g., TDD fixing one failure reveals the next): clear prior failure streak
        for (let i = events.length - 1; i >= 0; i--) {
          if (events[i].kind === 'fail') events.splice(i, 1);
        }
        state = LOOP_STATES.WATCH;
        loopKind = null;
        diagnosis = '';
        count = 0;
      }
      lastErrorFp = errorFp;
      events.push({
        ts: now,
        kind: 'fail',
        toolName: String(ev.toolName || ''),
        target: String(ev.target || ev.filePath || ev.command || ''),
        cmdTemplate: normalizeCmdTemplate(ev.command || ''),
        errorFp,
      });
      evaluate(now);
      return getSnapshot(now);
    }

    return getSnapshot(now);
  }

  function getSnapshot(now = nowMs()) {
    prune(now);
    if (state === LOOP_STATES.SNOOZED && now >= snoozedUntil) {
      snoozedUntil = 0;
      state = events.length > 0 ? LOOP_STATES.WATCH : LOOP_STATES.IDLE;
    }
    const say = state === LOOP_STATES.ALERT ? diagnosis : null;
    const digest = `${state}:${loopKind || ''}:${target}:${count}:${diagnosis}:${snoozedUntil > now ? 1 : 0}`;
    return {
      state,
      loopKind,
      diagnosis,
      say,
      target,
      count,
      cooldownUntil,
      snoozedUntil,
      digest,
    };
  }

  return {
    recordEvent,
    onUserPrompt,
    snooze,
    reset: resetToIdle,
    getSnapshot,
  };
}
