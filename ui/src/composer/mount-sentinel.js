export const SENTINEL_STATES = Object.freeze({
  DETACHED: 'DETACHED',
  MOUNTING: 'MOUNTING',
  MOUNTED: 'MOUNTED',
  DEGRADED: 'DEGRADED',
  RECOVERING: 'RECOVERING',
});

export function createMountSentinel({
  findAnchor,
  isConnected,
  mountToAnchor,
  debounceMs = 120,
  baseBackoffMs = 300,
  maxBackoffMs = 8000,
  degradeThreshold = 5,
  nowMs = () => Date.now(),
  onStateChange = () => {},
} = {}) {
  let state = SENTINEL_STATES.DETACHED;
  let failCount = 0;
  let remountCount = 0;
  let nextRetryAt = 0;
  let lastReason = 'init';
  let everMounted = false;
  let destroyed = false;
  let debounceTimer = null;
  let retryTimer = null;

  function setState(next, reason) {
    if (reason) lastReason = String(reason);
    if (state !== next) {
      state = next;
      try { onStateChange(getSnapshot()); } catch {}
    }
  }

  function clearTimers() {
    if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
  }

  function getSnapshot() {
    return {
      state,
      failCount,
      remountCount,
      nextRetryAt,
      lastReason,
    };
  }

  function scheduleBackoffRetry(delayMs) {
    if (destroyed || retryTimer) return;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      if (!destroyed) probe('backoff_retry');
    }, Math.max(20, delayMs));
  }

  function probe(reason = 'probe') {
    if (destroyed) return false;
    const now = nowMs();

    if (state === SENTINEL_STATES.MOUNTED) {
      const connected = typeof isConnected === 'function' ? Boolean(isConnected()) : true;
      if (connected) return true;
      setState(SENTINEL_STATES.RECOVERING, reason || 'detached_from_dom');
    } else if (state === SENTINEL_STATES.DEGRADED) {
      if (reason !== 'dom_mutation' && reason !== 'manual') {
        return false;
      }
      setState(SENTINEL_STATES.RECOVERING, reason);
    } else if (state === SENTINEL_STATES.DETACHED) {
      if (nextRetryAt > now && reason === 'probe') {
        return false;
      }
      setState(SENTINEL_STATES.MOUNTING, reason);
    }

    const anchor = typeof findAnchor === 'function' ? findAnchor() : null;
    if (anchor && typeof mountToAnchor === 'function' && mountToAnchor(anchor)) {
      if (everMounted && state === SENTINEL_STATES.RECOVERING) {
        remountCount += 1;
      }
      everMounted = true;
      failCount = 0;
      nextRetryAt = 0;
      if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
      setState(SENTINEL_STATES.MOUNTED, reason || 'mounted');
      return true;
    }

    failCount += 1;
    if (failCount >= degradeThreshold) {
      nextRetryAt = 0;
      if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
      setState(SENTINEL_STATES.DEGRADED, reason || 'anchor_missing_degraded');
      return false;
    }

    const backoff = Math.min(maxBackoffMs, baseBackoffMs * Math.pow(2, Math.max(0, failCount - 1)));
    nextRetryAt = now + backoff;
    setState(SENTINEL_STATES.DETACHED, reason || 'anchor_missing');
    scheduleBackoffRetry(backoff);
    return false;
  }

  function scheduleProbe(reason = 'dom_mutation') {
    if (destroyed) return;
    if (debounceTimer) return;
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      if (!destroyed) probe(reason);
    }, Math.max(10, debounceMs));
  }

  function reset() {
    if (destroyed) return;
    clearTimers();
    failCount = 0;
    nextRetryAt = 0;
    everMounted = false;
    setState(SENTINEL_STATES.DETACHED, 'reset');
  }

  function destroy() {
    destroyed = true;
    clearTimers();
  }

  return {
    probe,
    scheduleProbe,
    reset,
    destroy,
    getSnapshot,
  };
}
