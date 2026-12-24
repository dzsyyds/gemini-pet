export const CONTEXT_STATES = Object.freeze({
  FRESH: 'FRESH',
  WARM: 'WARM',
  HEAVY: 'HEAVY',
  COMPACTING: 'COMPACTING',
  AMNESIA_WINDOW: 'AMNESIA_WINDOW',
  FATIGUED: 'FATIGUED',
});

export function createContextSense({
  maxAnchors = 3,
  amnesiaTurns = 3,
  amnesiaWindowMs = 10000,
  nowMs = () => Date.now(),
} = {}) {
  let turns = 0;
  let toolOutputKB = 0;
  const uniqueFiles = new Set();
  /** @type {string[]} */
  const recentFiles = [];
  let exactTokens = 0;
  let maxTokens = 0;
  let hasExactTokens = false;
  let compactionCount = 0;
  let turnsSinceCompaction = -1;
  let compactingUntil = 0;
  let lastCompactionAt = 0;
  const seenCompactions = new Set();

  function touchFile(filePath) {
    const clean = String(filePath || '').trim();
    if (!clean) return;
    uniqueFiles.add(clean);
    const idx = recentFiles.indexOf(clean);
    if (idx !== -1) recentFiles.splice(idx, 1);
    recentFiles.unshift(clean);
    if (recentFiles.length > maxAnchors * 2) recentFiles.length = maxAnchors * 2;
  }

  function computePressure() {
    if (hasExactTokens && maxTokens > 0) {
      return Math.max(0, Math.min(0.95, Number((exactTokens / maxTokens).toFixed(3))));
    }
    const heuristic = turns * 0.025 + toolOutputKB * 0.004 + uniqueFiles.size * 0.015;
    return Math.max(0, Math.min(0.95, Number(heuristic.toFixed(3))));
  }

  function syncExactTokens({ contextTokens = 0, contextWindow = 0 } = {}) {
    const win = Number(contextWindow) || 0;
    if (win > 0) {
      hasExactTokens = true;
      exactTokens = Math.max(0, Number(contextTokens) || 0);
      maxTokens = win;
    }
    return getSnapshot();
  }

  function recordTurn({ contextTokens = 0, contextWindow = 0 } = {}) {
    turns += 1;
    if (contextTokens > 0 && contextWindow > 0) {
      hasExactTokens = true;
      exactTokens = contextTokens;
      maxTokens = contextWindow;
    }
    if (turnsSinceCompaction >= 0) {
      turnsSinceCompaction += 1;
    }
    return getSnapshot();
  }

  function recordTool({ filePath = '', outputBytes = 0 } = {}) {
    if (filePath) touchFile(filePath);
    if (outputBytes > 0) {
      toolOutputKB += outputBytes / 1024;
    }
    return getSnapshot();
  }

  function recordCompaction({ now = nowMs(), contextTokens = 0, contextWindow = 0, fingerprint = '' } = {}) {
    const fp = String(fingerprint || '').trim();
    if (fp) {
      if (seenCompactions.has(fp)) return getSnapshot(now);
      seenCompactions.add(fp);
      if (seenCompactions.size > 50) {
        const first = seenCompactions.values().next().value;
        if (first) seenCompactions.delete(first);
      }
    } else if (lastCompactionAt > 0 && Math.abs(now - lastCompactionAt) < 2000) {
      return getSnapshot(now);
    }
    compactionCount += 1;
    turnsSinceCompaction = 0;
    lastCompactionAt = now;
    compactingUntil = now + 2500;
    if (contextTokens > 0 && contextWindow > 0) {
      hasExactTokens = true;
      exactTokens = contextTokens;
      maxTokens = contextWindow;
    } else {
      hasExactTokens = false;
      exactTokens = 0;
      turns = Math.max(0, Math.floor(turns * 0.35));
      toolOutputKB = Math.max(0, toolOutputKB * 0.3);
    }
    return getSnapshot(now);
  }

  function resetSession() {
    turns = 0;
    toolOutputKB = 0;
    uniqueFiles.clear();
    recentFiles.length = 0;
    exactTokens = 0;
    maxTokens = 0;
    hasExactTokens = false;
    compactionCount = 0;
    turnsSinceCompaction = -1;
    compactingUntil = 0;
    lastCompactionAt = 0;
    seenCompactions.clear();
  }

  function getSnapshot(now = nowMs()) {
    const pressure = computePressure();
    const withinTurnWindow = turnsSinceCompaction >= 0 && turnsSinceCompaction < amnesiaTurns;
    const withinTimeWindow = lastCompactionAt > 0 && (now - lastCompactionAt) < amnesiaWindowMs;
    const amnesiaActive = withinTurnWindow && withinTimeWindow;

    let state = CONTEXT_STATES.FRESH;
    if (compactingUntil > now) {
      state = CONTEXT_STATES.COMPACTING;
    } else if (compactionCount >= 3 && (!hasExactTokens || pressure >= 0.78)) {
      state = CONTEXT_STATES.FATIGUED;
    } else if (amnesiaActive) {
      state = CONTEXT_STATES.AMNESIA_WINDOW;
    } else if (pressure >= 0.78) {
      state = CONTEXT_STATES.HEAVY;
    } else if (pressure >= 0.55) {
      state = CONTEXT_STATES.WARM;
    }

    const anchors = recentFiles.slice(0, maxAnchors);
    const amnesiaRemainingTurns = amnesiaActive ? amnesiaTurns - turnsSinceCompaction : 0;
    const digest = `${state}:${pressure}:${compactionCount}:${amnesiaRemainingTurns}:${anchors.join(',')}`;

    return {
      state,
      pressure,
      compactionCount,
      amnesiaRemainingTurns,
      anchors,
      lastCompactionAt,
      digest,
    };
  }

  return {
    syncExactTokens,
    recordTurn,
    recordTool,
    recordCompaction,
    resetSession,
    getSnapshot,
  };
}

export function createContextSenseRegistry({ maxSessions = 64, ...senseOpts } = {}) {
  /** @type {Map<string, ReturnType<typeof createContextSense>>} */
  const sessions = new Map();
  const fallback = createContextSense(senseOpts);

  function get(convId = '') {
    const key = String(convId || '').trim();
    if (!key) return fallback;
    if (sessions.has(key)) {
      const existing = sessions.get(key);
      sessions.delete(key);
      sessions.set(key, existing);
      return existing;
    }
    const created = createContextSense(senseOpts);
    sessions.set(key, created);
    if (sessions.size > maxSessions) {
      const oldestKey = sessions.keys().next().value;
      if (oldestKey !== undefined) sessions.delete(oldestKey);
    }
    return created;
  }

  function reset(convId = '') {
    const key = String(convId || '').trim();
    if (!key) {
      fallback.resetSession();
      return;
    }
    const existing = sessions.get(key);
    if (existing) existing.resetSession();
  }

  function clear() {
    sessions.clear();
    fallback.resetSession();
  }

  function size() {
    return sessions.size;
  }

  return {
    get,
    reset,
    clear,
    size,
  };
}
