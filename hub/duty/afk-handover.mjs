import { composeDebrief } from './debrief-composer.mjs';

export const DUTY_STATES = {
  ACTIVE: 'ACTIVE',
  ON_DUTY: 'ON_DUTY',
  DEBRIEF_READY: 'DEBRIEF_READY',
};

function emptyCounts() {
  return {
    tasksDone: 0,
    testsPassed: 0,
    testsFailed: 0,
    mobileApproved: 0,
    mobileDenied: 0,
    compactions: 0,
    loopAlerts: 0,
  };
}

const EVENT_TO_COUNT_KEY = {
  task_done: 'tasksDone',
  test_pass: 'testsPassed',
  test_fail: 'testsFailed',
  mobile_approved: 'mobileApproved',
  mobile_denied: 'mobileDenied',
  compaction: 'compactions',
  loop_alert: 'loopAlerts',
};

export function createAfkHandover({
  nowMs = () => Date.now(),
  staleConfirmMs = 20000,
  maxTimeline = 8,
} = {}) {
  let state = DUTY_STATES.ACTIVE;
  let startedAt = 0;
  let endedAt = 0;
  let counts = emptyCounts();
  let timeline = [];
  let debrief = { say: null, severity: 'quiet' };

  function resetLedger() {
    startedAt = 0;
    endedAt = 0;
    counts = emptyCounts();
    timeline = [];
    debrief = { say: null, severity: 'quiet' };
  }

  function enterOnDuty(pendingConfirmations = [], ts = nowMs()) {
    state = DUTY_STATES.ON_DUTY;
    startedAt = ts;
    endedAt = 0;
    counts = emptyCounts();
    timeline = [];
    debrief = { say: null, severity: 'quiet' };

    const escalated = [];
    for (const c of pendingConfirmations || []) {
      const created = Number(c?.createdAt || ts);
      if (ts - created >= staleConfirmMs) {
        escalated.push(c);
      }
    }
    return { transition: 'ON_DUTY', escalated };
  }

  function setPresence({ away, pendingConfirmations = [], now } = {}) {
    const ts = Number(now ?? nowMs());
    const isAway = Boolean(away);
    if (isAway && state !== DUTY_STATES.ON_DUTY) {
      return enterOnDuty(pendingConfirmations, ts);
    }
    if (!isAway && state === DUTY_STATES.ON_DUTY) {
      state = DUTY_STATES.DEBRIEF_READY;
      endedAt = ts;
      debrief = composeDebrief({ counts, timeline });
      return { transition: 'DEBRIEF_READY', debrief, escalated: [] };
    }
    return { transition: null, escalated: [] };
  }

  function manualHandover({ pendingConfirmations = [], now } = {}) {
    const ts = Number(now ?? nowMs());
    return enterOnDuty(pendingConfirmations, ts);
  }

  function ackDebrief() {
    if (state === DUTY_STATES.DEBRIEF_READY || state === DUTY_STATES.ON_DUTY) {
      state = DUTY_STATES.ACTIVE;
      resetLedger();
      return true;
    }
    return false;
  }

  function recordEvent(type, detail = '', now) {
    if (state !== DUTY_STATES.ON_DUTY) return false;
    const key = EVENT_TO_COUNT_KEY[type];
    if (!key) return false;
    const ts = Number(now ?? nowMs());
    counts[key] += 1;
    const text = String(detail || type).replace(/\s+/g, ' ').trim().slice(0, 60);
    timeline.push({ ts, type, text });
    if (timeline.length > maxTimeline) {
      timeline = timeline.slice(timeline.length - maxTimeline);
    }
    return true;
  }

  function getSnapshot() {
    const c = { ...counts };
    const digest = [
      state,
      startedAt,
      endedAt,
      c.tasksDone,
      c.testsPassed,
      c.testsFailed,
      c.mobileApproved,
      c.mobileDenied,
      c.compactions,
      c.loopAlerts,
      debrief.say || '',
      timeline.length,
    ].join(':');
    return {
      state,
      startedAt,
      endedAt,
      counts: c,
      timeline: timeline.slice(),
      say: debrief.say,
      severity: debrief.severity,
      digest,
    };
  }

  return {
    setPresence,
    manualHandover,
    ackDebrief,
    recordEvent,
    getSnapshot,
  };
}
