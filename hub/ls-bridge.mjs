/**
 * hub/ls-bridge.mjs — Headless Antigravity Sidecar & Language Server RPC Client
 *
 * When launched by Antigravity as a headless sidecar (`has_web_ui: false`),
 * this script receives official `ANTIGRAVITY_LS_ADDRESS` and `ANTIGRAVITY_CSRF_TOKEN`
 * env vars and forwards them safely (loopback-only) to Gemini Pet's state-hub.
 *
 * Also exports `createLsClient()` for calling Language Server RPCs:
 *   - RetrieveUserQuotaSummary (Gemini & Other 5h / weekly quota rings)
 *   - GetAllCascadeTrajectories / ListBackgroundTasks (live busy status & titles)
 *   - GetSlashCommands + SendUserCascadeMessage (/compact)
 *   - RevertToCascadeStep (1-click undo compact, conversationOnly: true)
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const APP_DATA_DIR = path.join(os.homedir(), '.gemini', 'antigravity');
export const LS_BRIDGE_STATE_FILE = path.join(APP_DATA_DIR, 'gemini-pet-ls-bridge.json');
export const HUB_TOKEN_CANDIDATES = [
  process.env.PLUGIN_DATA ? path.join(process.env.PLUGIN_DATA, 'hub.token') : '',
  path.join(APP_DATA_DIR, 'plugin_data', 'gemini-pet', 'hub.token'),
  path.join(PLUGIN_ROOT, 'data', 'hub.token'),
  path.join(APP_DATA_DIR, 'gemini-pet-hub.token'),
].filter(Boolean);

export function collectHubTokens(candidates = HUB_TOKEN_CANDIDATES) {
  const seen = new Set();
  const tokens = [];
  for (const f of candidates) {
    if (!f) continue;
    try {
      if (!fs.existsSync(f)) continue;
      const t = fs.readFileSync(f, 'utf8').trim();
      if (t && !seen.has(t)) {
        seen.add(t);
        tokens.push(t);
      }
    } catch {}
  }
  return tokens;
}
const HUB_PORT = Number(process.env.GEMINI_PET_PORT || process.env.GEMINI_PET_HUB_PORT || 47921);

export function isLoopbackAuthority(raw = '') {
  const s = String(raw || '').trim().replace(/^http:\/\//i, '').replace(/\/+$/, '');
  if (!s || s.includes('/') || s.includes('@') || /\s/.test(s)) return false;
  // IPv6 loopback [::1]:port
  if (s.startsWith('[')) {
    const m = /^\[(::1)\]:(\d{1,5})$/i.exec(s);
    if (!m) return false;
    const p = Number(m[2]);
    return p >= 1 && p <= 65535;
  }
  const idx = s.lastIndexOf(':');
  if (idx <= 0) return false;
  const host = s.slice(0, idx).toLowerCase();
  const port = Number(s.slice(idx + 1));
  if (!Number.isInteger(port) || port < 1 || port > 65535) return false;
  return host === '127.0.0.1' || host === 'localhost';
}

export function normalizeLsCreds(raw = {}) {
  const rawAddr = String(raw.lsAddress || raw.address || '').trim().replace(/\/+$/, '');
  const rawCsrf = String(raw.csrfToken || raw.csrf || '');
  if (/[\r\n]/.test(rawCsrf)) return null;
  const csrf = rawCsrf.trim();
  if (!rawAddr || !csrf) return null;
  if (/^https:\/\//i.test(rawAddr)) return null;
  const hostPort = rawAddr.replace(/^http:\/\//i, '');
  if (!isLoopbackAuthority(hostPort)) return null;
  return {
    hostPort,
    csrf,
    conversationId: String(raw.conversationId || '').trim(),
    pid: Number(raw.pid) || 0,
    updatedAt: Number(raw.updatedAt) || Date.now(),
  };
}

export function loadPersistedLsCreds(filePath = LS_BRIDGE_STATE_FILE) {
  try {
    if (!fs.existsSync(filePath)) return null;
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const creds = normalizeLsCreds(parsed);
    if (!creds) return null;
    // Ignore stale creds older than 24h if owning PID is no longer alive
    if (creds.pid > 0) {
      try {
        process.kill(creds.pid, 0);
      } catch (err) {
        if (err && err.code === 'ESRCH') return null;
      }
    }
    return creds;
  } catch {
    return null;
  }
}

export function savePersistedLsCreds(creds, filePath = LS_BRIDGE_STATE_FILE) {
  const clean = normalizeLsCreds(creds);
  if (!clean) return false;
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    const tmp = `${filePath}.tmp.${process.pid}`;
    fs.writeFileSync(tmp, JSON.stringify({
      lsAddress: clean.hostPort,
      csrfToken: clean.csrf,
      conversationId: clean.conversationId,
      pid: process.pid,
      updatedAt: Date.now(),
    }, null, 2), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmp, filePath);
    return true;
  } catch {
    return false;
  }
}

export function parseQuotaSummary(raw) {
  const root = (raw && typeof raw === 'object' && raw.response && typeof raw.response === 'object')
    ? raw.response
    : raw;
  const groups = Array.isArray(root?.groups) ? root.groups : [];
  const parsedGroups = [];

  for (const g of groups) {
    if (!g || typeof g !== 'object') continue;
    const label = String(g.displayName || g.display_name || '').trim();
    const rawBuckets = Array.isArray(g.buckets) ? g.buckets : [];
    const buckets = [];
    for (const b of rawBuckets) {
      if (!b || typeof b !== 'object' || b.disabled) continue;
      const fracRaw = b.remainingFraction ?? b.remaining_fraction;
      const frac = Number.isFinite(Number(fracRaw)) ? Math.max(0, Math.min(1, Number(fracRaw))) : 0;
      const rawPct = Math.max(0, Math.min(100, Math.round(frac * 100)));
      const pct = (frac > 0 && rawPct === 0) ? 1 : rawPct;
      buckets.push({
        label: String(b.displayName || b.display_name || '').trim(),
        window: String(b.window || '').trim(),
        pct,
        resetTime: String(b.resetTime || b.reset_time || '').trim(),
      });
    }
    if (!buckets.length) continue;

    const info = { label, weekly: null, fiveHour: null };
    const unmatched = [];
    for (const b of buckets) {
      const hint = `${b.label} ${b.window}`.toLowerCase();
      if ((hint.includes('week') || hint.includes('7d') || hint.includes('168h')) && !info.weekly) {
        info.weekly = { label: b.label, pct: b.pct, resetTime: b.resetTime };
      } else if ((hint.includes('5h') || hint.includes('5 h') || hint.includes('hour')) && !info.fiveHour) {
        info.fiveHour = { label: b.label, pct: b.pct, resetTime: b.resetTime };
      } else {
        unmatched.push({ label: b.label, pct: b.pct, resetTime: b.resetTime });
      }
    }
    for (const b of unmatched) {
      if (!info.weekly) info.weekly = b;
      else if (!info.fiveHour) info.fiveHour = b;
    }
    if (info.weekly || info.fiveHour) parsedGroups.push(info);
  }

  let gemini = null;
  let other = null;
  for (const g of parsedGroups) {
    if (g.label.toLowerCase().includes('gemini')) {
      if (!gemini) gemini = g;
    } else if (!other) {
      other = g;
    }
  }
  return {
    available: Boolean(gemini || other),
    gemini,
    other,
  };
}

function defaultPostLsJson({ hostPort, csrf, endpoint, body, timeoutMs = 4000, maxBytes = 2 * 1024 * 1024 }) {
  return new Promise((resolve, reject) => {
    const idx = hostPort.lastIndexOf(':');
    const hostname = hostPort.slice(0, idx).replace(/^\[|\]$/g, '');
    const port = Number(hostPort.slice(idx + 1));
    const payload = typeof body === 'string' ? body : JSON.stringify(body || {});

    const req = http.request({
      hostname,
      port,
      path: endpoint,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-codeium-csrf-token': csrf,
        'Content-Length': Buffer.byteLength(payload),
        Connection: 'close',
      },
      timeout: timeoutMs,
    }, (res) => {
      const chunks = [];
      let total = 0;
      res.on('data', (chunk) => {
        if (total < maxBytes) {
          chunks.push(chunk);
          total += chunk.length;
        }
      });
      res.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve({ status: res.statusCode || 0, text });
      });
    });

    req.on('timeout', () => {
      req.destroy(new Error('LS request timeout'));
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

export function createLsClient({
  stateFile = LS_BRIDGE_STATE_FILE,
  postLsJson = defaultPostLsJson,
  now = () => Date.now(),
} = {}) {
  let creds = loadPersistedLsCreds(stateFile);
  let quotaCache = { fetchedAt: 0, lastForceAt: 0, ok: false, data: { available: false, gemini: null, other: null } };
  let liveCache = { fetchedAt: 0, titles: new Map(), running: new Map(), waiting: new Map(), statuses: new Map(), bgConvs: new Set() };

  function setCreds(next) {
    const clean = normalizeLsCreds(next);
    if (!clean) return false;
    creds = clean;
    quotaCache.fetchedAt = 0;
    liveCache.fetchedAt = 0;
    return true;
  }

  function getCreds() {
    if (!creds) {
      creds = loadPersistedLsCreds(stateFile);
    }
    return creds;
  }

  function reloadPersistedCredsIfChanged(prevCreds) {
    const fresh = loadPersistedLsCreds(stateFile);
    if (!fresh) return null;
    if (!prevCreds || fresh.hostPort !== prevCreds.hostPort || fresh.csrf !== prevCreds.csrf) {
      creds = fresh;
      quotaCache.fetchedAt = 0;
      liveCache.fetchedAt = 0;
      return fresh;
    }
    return null;
  }

  async function attemptRpc(c, endpoint, body, timeoutMs, maxBytes) {
    try {
      const res = await postLsJson({
        hostPort: c.hostPort,
        csrf: c.csrf,
        endpoint,
        body,
        timeoutMs,
        maxBytes,
      });
      let json = null;
      try { json = res.text ? JSON.parse(res.text) : null; } catch {}
      if (res.status >= 200 && res.status < 300) {
        return { ok: true, status: res.status, json, text: res.text };
      }
      return {
        ok: false,
        status: res.status,
        json,
        error: `LS HTTP ${res.status}: ${String(res.text || '').slice(0, 160)}`,
      };
    } catch (err) {
      return { ok: false, status: 0, error: String(err?.message || err) };
    }
  }

  async function callRpc(endpoint, body = {}, timeoutMs = 4000, maxBytes = 2 * 1024 * 1024) {
    const c = getCreds();
    if (!c) {
      return { ok: false, status: 0, error: 'LS bridge not connected yet (restart Antigravity once to activate headless sidecar)' };
    }
    const res = await attemptRpc(c, endpoint, body, timeoutMs, maxBytes);
    if (!res.ok && (res.status === 0 || res.status === 401 || res.status === 403)) {
      const reloaded = reloadPersistedCredsIfChanged(c);
      if (reloaded) {
        return attemptRpc(reloaded, endpoint, body, timeoutMs, maxBytes);
      }
    }
    return res;
  }

  async function getQuota({ force = false } = {}) {
    const t = now();
    if (force) {
      if (quotaCache.lastForceAt && t - quotaCache.lastForceAt < 800) {
        return quotaCache.data;
      }
    } else if (quotaCache.fetchedAt) {
      const ttl = quotaCache.ok ? 8000 : 15000;
      if (t - quotaCache.fetchedAt < ttl) {
        return quotaCache.data;
      }
    }

    const res = await callRpc(
      '/exa.language_server_pb.LanguageServerService/RetrieveUserQuotaSummary',
      force ? { forceRefresh: true } : {},
      5000,
      512 * 1024,
    );
    const parsed = res.ok && res.json ? parseQuotaSummary(res.json) : { available: false, gemini: null, other: null };
    quotaCache = {
      fetchedAt: t,
      lastForceAt: force ? t : quotaCache.lastForceAt,
      ok: parsed.available,
      data: parsed,
    };
    return parsed;
  }

  async function getLiveStatus(convId = '', { force = false } = {}) {
    const buildLiveResult = (cache) => {
      const waitingIds = [];
      for (const [id, isW] of cache.waiting.entries()) {
        if (isW) waitingIds.push(id);
      }
      return {
        known: cache.running.has(convId),
        isRunning: Boolean(cache.running.get(convId)),
        isWaiting: Boolean(cache.waiting.get(convId)),
        waitingIds,
        statuses: cache.statuses,
        hasBgTask: cache.bgConvs.has(convId),
        titles: cache.titles,
      };
    };

    const t = now();
    if (!force && liveCache.fetchedAt && t - liveCache.fetchedAt < 2500) {
      return buildLiveResult(liveCache);
    }

    const allRes = await callRpc(
      '/exa.language_server_pb.LanguageServerService/GetAllCascadeTrajectories',
      {},
      900,
      8 * 1024 * 1024,
    );
    const titles = new Map();
    const running = new Map();
    const waiting = new Map();
    const statuses = new Map();
    const summaries = allRes.ok && allRes.json && typeof allRes.json.trajectorySummaries === 'object'
      ? allRes.json.trajectorySummaries
      : null;
    if (summaries) {
      for (const [id, item] of Object.entries(summaries)) {
        if (!item || typeof item !== 'object') continue;
        if (item.summary) titles.set(id, String(item.summary));
        const st = String(item.status || '').toUpperCase();
        running.set(id, st.includes('RUNNING') || st.includes('WAITING'));
        waiting.set(id, st.includes('WAITING'));
        statuses.set(id, st);
      }
    }

    const bgConvs = new Set();
    if (allRes.ok) {
      const bgRes = await callRpc(
        '/exa.language_server_pb.LanguageServerService/ListBackgroundTasks',
        {},
        600,
        2 * 1024 * 1024,
      );
      const tasks = Array.isArray(bgRes.json?.tasks) ? bgRes.json.tasks : [];
      for (const entry of tasks) {
        const inner = entry?.task && typeof entry.task === 'object' ? entry.task : entry;
        const cid = String(
          entry?.cascadeId || entry?.conversationId || inner?.cascadeId || inner?.conversationId || '',
        ).trim();
        if (!cid) continue;
        const isDaemon = Boolean(entry?.isDaemon || inner?.isDaemon || entry?.is_daemon || inner?.is_daemon);
        const toolName = String(inner?.toolName || inner?.tool_name || entry?.toolName || '').toLowerCase();
        if (isDaemon || toolName === 'schedule') continue;
        const st = String(entry?.status || inner?.status || '').toUpperCase();
        if (!st || st.includes('RUNNING') || st.includes('PENDING')) {
          bgConvs.add(cid);
        }
      }
    }

    liveCache = { fetchedAt: t, titles, running, waiting, statuses, bgConvs };
    return buildLiveResult(liveCache);
  }

  async function triggerCompact(convId) {
    if (!convId) return { ok: false, error: 'Missing conversationId' };
    let compactInfo = { name: 'compact' };
    const slashRes = await callRpc(
      '/exa.language_server_pb.LanguageServerService/GetSlashCommands',
      { cascadeId: convId },
      3000,
    );
    const cmds = Array.isArray(slashRes.json?.commands) ? slashRes.json.commands : [];
    const found = cmds.find(
      (c) => String(c?.info?.name || c?.name || c?.title || '').trim().toLowerCase() === 'compact',
    );
    if (found && typeof found === 'object') {
      compactInfo = (found.info && typeof found.info === 'object') ? found.info : found;
    }

    const sendEndpoint = '/exa.language_server_pb.LanguageServerService/SendUserCascadeMessage';
    const first = await callRpc(sendEndpoint, {
      cascadeId: convId,
      items: [{ item: { slashCommand: { info: compactInfo } } }],
    }, 5000);
    if (first.ok) return { ok: true };

    if (compactInfo !== null && Object.keys(compactInfo).length > 1) {
      const retry = await callRpc(sendEndpoint, {
        cascadeId: convId,
        items: [{ item: { slashCommand: { info: { name: 'compact' } } } }],
      }, 5000);
      if (retry.ok) return { ok: true };
      return { ok: false, error: retry.error || first.error || 'Compact RPC failed' };
    }
    return { ok: false, error: first.error || 'Compact RPC failed' };
  }

  async function triggerUndoCompact(convId, stepIndex) {
    if (!convId || !Number.isFinite(Number(stepIndex))) {
      return { ok: false, error: 'Missing conversationId or stepIndex' };
    }
    const res = await callRpc(
      '/exa.language_server_pb.LanguageServerService/RevertToCascadeStep',
      {
        cascadeId: convId,
        stepIndex: Math.max(0, Math.floor(Number(stepIndex))),
        conversationOnly: true,
      },
      5000,
    );
    return res.ok ? { ok: true } : { ok: false, error: res.error || 'Undo compact RPC failed' };
  }

  return {
    setCreds,
    getCreds,
    isConnected: () => Boolean(getCreds()),
    getQuota,
    getLiveStatus,
    triggerCompact,
    triggerUndoCompact,
  };
}

function postCredsOnce(creds, token, port) {
  return new Promise((resolve) => {
    const payload = JSON.stringify({
      lsAddress: creds.hostPort,
      csrfToken: creds.csrf,
      conversationId: creds.conversationId,
      pid: process.pid,
    });
    const req = http.request({
      hostname: '127.0.0.1',
      port,
      path: '/ls-bridge/register',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Gemini-Pet-Token': token,
        'Content-Length': Buffer.byteLength(payload),
      },
      timeout: 2500,
    }, (res) => {
      res.resume();
      resolve(res.statusCode || 0);
    });
    req.on('error', () => resolve(0));
    req.on('timeout', () => { req.destroy(); resolve(0); });
    req.write(payload);
    req.end();
  });
}

export async function postCredsToHub(creds, { candidates = HUB_TOKEN_CANDIDATES, port = HUB_PORT } = {}) {
  const tokens = collectHubTokens(candidates);
  if (!tokens.length) return false;
  for (const token of tokens) {
    const status = await postCredsOnce(creds, token, port);
    if (status >= 200 && status < 300) return true;
    if (status !== 401 && status !== 403) return false;
  }
  return false;
}

function runHeadlessSidecar() {
  const creds = normalizeLsCreds({
    lsAddress: process.env.ANTIGRAVITY_LS_ADDRESS,
    csrfToken: process.env.ANTIGRAVITY_CSRF_TOKEN,
    conversationId: process.env.ANTIGRAVITY_CONVERSATION_ID,
    pid: process.pid,
  });

  if (!creds) {
    console.error('[gemini-pet/ls-bridge] Missing or invalid ANTIGRAVITY_LS_ADDRESS / ANTIGRAVITY_CSRF_TOKEN; idling.');
  } else {
    savePersistedLsCreds(creds);
    void postCredsToHub(creds);
    console.log(`[gemini-pet/ls-bridge] active headless bridge (${creds.hostPort})`);
  }

  // Heartbeat every 25s so hub restarts always pick up live LS creds
  const timer = setInterval(() => {
    if (creds) {
      savePersistedLsCreds(creds);
      void postCredsToHub(creds);
    }
  }, 25000);

  const shutdown = () => {
    clearInterval(timer);
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

const isDirectEntry = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectEntry) {
  runHeadlessSidecar();
}
