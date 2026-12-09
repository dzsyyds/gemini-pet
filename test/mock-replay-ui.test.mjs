import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createLoopGuard } from '../hub/sentinel/loop-guard.mjs';
import { createContextSense } from '../hub/sentinel/context-sense.mjs';
import { createAfkHandover } from '../hub/duty/afk-handover.mjs';
import { runMockScenario, DEMO_SCENARIOS } from '../hub/adapters/mock.mjs';
import {
  buildSentinelBadgeState,
  renderSentinelBadgesHtml,
  renderDebriefCardHtml,
  formatAnchorPath,
  SENTINEL_BADGE_CSS,
} from '../ui/src/shared/sentinel-badges.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');

function requestJson(port, method, urlPath, body, token = '') {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const headers = {};
    if (token) headers['X-Gemini-Pet-Token'] = token;
    if (data) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(data);
    }
    const req = http.request({ hostname: '127.0.0.1', port, path: urlPath, method, headers }, (res) => {
      let raw = '';
      res.on('data', (c) => (raw += c));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: raw ? JSON.parse(raw) : null });
        } catch {
          resolve({ status: res.statusCode, body: raw });
        }
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function waitForHealth(port, timeoutMs = 6000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const r = await requestJson(port, 'GET', '/health');
      if (r.status === 200) return true;
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('hub_health_timeout');
}

test('runMockScenario drives loop-alert, context-amnesia, and away-debrief deterministically', () => {
  const loopGuard = createLoopGuard();
  const contextSense = createContextSense();
  const afkHandover = createAfkHandover();

  const r1 = runMockScenario('demo:loop-alert', { loopGuard, nowMs: 10000 });
  assert.equal(r1.ok, true);
  assert.equal(r1.loop.state, 'ALERT');
  assert.equal(r1.loop.loopKind, 'SAME_ERROR');

  const r2 = runMockScenario('demo:context-amnesia', { contextSense, nowMs: 20000 });
  assert.equal(r2.ok, true);
  assert.equal(r2.context.state, 'AMNESIA_WINDOW');
  assert.ok(r2.context.anchors.length >= 2);

  const r3 = runMockScenario('demo:away-debrief', { afkHandover, nowMs: 30000 });
  assert.equal(r3.ok, true);
  assert.equal(r3.duty.state, 'DEBRIEF_READY');
  assert.ok(r3.duty.say && r3.duty.say.length <= 45);
  assert.equal(r3.duty.timeline.length, 3);

  const bad = runMockScenario('demo:unknown', { loopGuard });
  assert.equal(bad.ok, false);
  assert.deepEqual(bad.available, DEMO_SCENARIOS);
});

test('sentinel-badges renders sweat, amnesia anchors, loop alert, and debrief card while respecting toggles', () => {
  assert.ok(SENTINEL_BADGE_CSS.includes('.gp-sentinel-sweat') && SENTINEL_BADGE_CSS.includes('pointer-events:none'));
  assert.ok(!SENTINEL_BADGE_CSS.includes('backdrop-filter'));

  const heavyHtml = renderSentinelBadgesHtml({
    surface: 'desktop',
    state: { sentinel: { context: { state: 'HEAVY' }, loop: { state: 'QUIET' } } },
  });
  assert.ok(heavyHtml.includes('gp-sentinel-sweat'));

  const amnesiaOn = renderSentinelBadgesHtml({
    surface: 'composer',
    state: {
      settings: { compactNotify: true },
      sentinel: {
        context: {
          state: 'AMNESIA_WINDOW',
          anchors: [
            'C:\\Users\\dzs\\.gemini\\antigravity\\brain\\19ef8e35\\screenshots\\step_343_shot_1.png',
            'ui/src/desktop.js',
          ],
        },
        loop: { state: 'QUIET' },
      },
    },
  });
  assert.ok(amnesiaOn.includes('data-gp-anchor-copy="C:\\Users\\dzs\\.gemini\\antigravity\\brain\\19ef8e35\\screenshots\\step_343_shot_1.png"'));
  assert.ok(amnesiaOn.includes('title="C:\\Users\\dzs\\.gemini\\antigravity\\brain\\19ef8e35\\screenshots\\step_343_shot_1.png"'));
  assert.ok(amnesiaOn.includes('>step_343_shot_1.png</button>'));
  assert.ok(amnesiaOn.includes('>desktop.js</button>'));
  assert.equal(formatAnchorPath('ui/src/desktop.js'), 'desktop.js');
  assert.equal(formatAnchorPath('ui/src/desktop.js', { includeParent: true }), 'src/desktop.js');
  const amnesiaDup = renderSentinelBadgesHtml({
    surface: 'composer',
    state: {
      settings: { compactNotify: true },
      sentinel: {
        context: {
          state: 'AMNESIA_WINDOW',
          anchors: ['ui/src/composer/index.js', 'ui/src/desktop/index.js'],
        },
        loop: { state: 'QUIET' },
      },
    },
  });
  assert.ok(amnesiaDup.includes('>composer/index.js</button>'));
  assert.ok(amnesiaDup.includes('>desktop/index.js</button>'));
  assert.ok(amnesiaDup.includes('data-gp-amnesia-close="1"'));
  assert.ok(SENTINEL_BADGE_CSS.includes('flex-wrap:wrap'));

  const sleepingHide = renderSentinelBadgesHtml({
    surface: 'composer',
    state: {
      main: { status: 'sleeping' },
      settings: { compactNotify: true },
      sentinel: { context: { state: 'AMNESIA_WINDOW', lastCompactionAt: 5000, anchors: ['a.js'] }, loop: { state: 'QUIET' } },
    },
  });
  assert.equal(sleepingHide, '');

  const sleepingHover = renderSentinelBadgesHtml({
    surface: 'composer',
    state: {
      main: { status: 'sleeping' },
      settings: { compactNotify: true },
      sentinel: { context: { state: 'AMNESIA_WINDOW', lastCompactionAt: 5000, anchors: ['a.js'] }, loop: { state: 'QUIET' } },
    },
    badgeOpts: { hovered: true },
  });
  assert.ok(sleepingHover.includes('data-gp-sentinel="amnesia"'));
  assert.ok(SENTINEL_BADGE_CSS.includes('text-overflow:ellipsis'));

  const amnesiaOff = renderSentinelBadgesHtml({
    surface: 'composer',
    state: {
      settings: { compactNotify: false },
      sentinel: { context: { state: 'AMNESIA_WINDOW', anchors: ['state-hub.mjs'] }, loop: { state: 'QUIET' } },
    },
  });
  assert.equal(amnesiaOff, '');

  const quietDebrief = renderDebriefCardHtml({
    surface: 'desktop',
    state: { duty: { state: 'DEBRIEF_READY', say: null, timeline: [] } },
  });
  assert.equal(quietDebrief, '');

  const activeDebrief = renderDebriefCardHtml({
    surface: 'desktop',
    state: {
      duty: {
        state: 'DEBRIEF_READY',
        say: '离座期间完成 1 轮任务',
        severity: 'ok',
        timeline: [{ text: 'task-1' }],
      },
    },
    expanded: true,
  });
  assert.ok(activeDebrief.includes('gp-debrief-card'));
  assert.ok(activeDebrief.includes('data-gp-duty-ack="1"'));
  assert.ok(activeDebrief.includes('task-1'));
  assert.ok(buildSentinelBadgeState({ sentinel: { loop: { state: 'ALERT' } } }).showLoopAlert);
});

function startIsolatedDemoHub() {
  return new Promise((resolve, reject) => {
    const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-demo-'));
    const child = spawn(process.execPath, [path.join(PLUGIN_ROOT, 'hub', 'state-hub.mjs'), `--data-dir=${dataDir}`], {
      env: {
        ...process.env,
        GEMINI_PET_PORT: '0',
        GEMINI_PET_DISABLE_CDP: '1',
        GEMINI_PET_PRINT_READY: '1',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdoutBuf = '';
    let stderrBuf = '';
    const timer = setTimeout(() => {
      try { child.kill(); } catch {}
      try { fs.rmSync(dataDir, { recursive: true, force: true }); } catch {}
      reject(new Error(`hub_health_timeout (stdout=${stdoutBuf} stderr=${stderrBuf})`));
    }, 10000);
    child.stdout.on('data', (chunk) => {
      stdoutBuf += chunk.toString('utf8');
      const m = /READY:(\d+)/.exec(stdoutBuf);
      if (m) {
        clearTimeout(timer);
        resolve({ child, dataDir, port: Number(m[1]) });
      }
    });
    child.stderr.on('data', (chunk) => { stderrBuf += chunk.toString('utf8'); });
    child.on('exit', (code) => {
      if (!/READY:\d+/.test(stdoutBuf)) {
        clearTimeout(timer);
        try { fs.rmSync(dataDir, { recursive: true, force: true }); } catch {}
        reject(new Error(`hub_exited_early(${code}): ${stderrBuf}`));
      }
    });
  });
}

test('state-hub POST /demo replays all 3 scenarios cleanly', async (t) => {
  const { child, dataDir, port } = await startIsolatedDemoHub();
  t.after(() => {
    try { child.kill(); } catch {}
    try { fs.rmSync(dataDir, { recursive: true, force: true }); } catch {}
  });

  await waitForHealth(port, 10000);
  const token = fs.readFileSync(path.join(dataDir, 'hub.token'), 'utf8').trim();

  for (const scenario of DEMO_SCENARIOS) {
    const res = await requestJson(port, 'POST', '/demo', { scenario }, token);
    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(res.body.scenario, scenario);
  }

  const stateRes = await requestJson(port, 'GET', '/state', null, token);
  assert.equal(stateRes.status, 200);
  assert.equal(stateRes.body.sentinel.loop.state, 'ALERT');
  assert.equal(stateRes.body.sentinel.context.state, 'AMNESIA_WINDOW');
  assert.equal(stateRes.body.duty.state, 'DEBRIEF_READY');

  const snoozeRes = await requestJson(port, 'POST', '/sentinel/snooze', { durationMs: 90000 }, token);
  assert.equal(snoozeRes.status, 200);
  assert.equal(snoozeRes.body.ok, true);
  assert.equal(snoozeRes.body.loop.state, 'SNOOZED');
});
