import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { composeDebrief } from '../hub/duty/debrief-composer.mjs';
import { createAfkHandover, DUTY_STATES } from '../hub/duty/afk-handover.mjs';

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
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: urlPath,
        method,
        headers,
      },
      (res) => {
        let raw = '';
        res.on('data', (c) => (raw += c));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: raw ? JSON.parse(raw) : null });
          } catch {
            resolve({ status: res.statusCode, body: raw });
          }
        });
      }
    );
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function waitForHub(port, timeoutMs = 6000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const r = await requestJson(port, 'GET', '/health');
      if (r.status === 200) return r.body;
    } catch {}
    await new Promise((r) => setTimeout(r, 120));
  }
  throw new Error(`Hub did not start on port ${port}`);
}

test('debrief-composer enforces P0..P4 priority and <= 45 char cap', () => {
  const p4 = composeDebrief({ counts: { tasksDone: 0, testsPassed: 0, testsFailed: 0, mobileApproved: 0, mobileDenied: 0, compactions: 0, loopAlerts: 0 } });
  assert.equal(p4.say, null);
  assert.equal(p4.severity, 'quiet');

  const p3 = composeDebrief({ counts: { tasksDone: 2, testsPassed: 1 } });
  assert.equal(p3.severity, 'ok');
  assert.ok(p3.say && p3.say.length <= 45);

  const p2 = composeDebrief({ counts: { tasksDone: 2, mobileApproved: 1, compactions: 1 } });
  assert.equal(p2.severity, 'info');
  assert.ok(p2.say.includes('远程放行'));
  assert.ok(p2.say.length <= 45);

  const p1 = composeDebrief({ counts: { mobileApproved: 2, testsFailed: 3, testsPassed: 5 } });
  assert.equal(p1.severity, 'warn');
  assert.ok(p1.say.includes('失败'));
  assert.ok(p1.say.length <= 45);

  const p0 = composeDebrief({ counts: { loopAlerts: 2, testsFailed: 1, tasksDone: 3 } });
  assert.equal(p0.severity, 'alert');
  assert.ok(p0.say.includes('死循环'));
  assert.ok(p0.say.length <= 45);
});

test('afk-handover tracks state machine, stale escalation, FIFO 8 timeline, and ack', () => {
  let now = 100_000;
  const handover = createAfkHandover({ nowMs: () => now, staleConfirmMs: 20000, maxTimeline: 8 });
  assert.equal(handover.getSnapshot().state, DUTY_STATES.ACTIVE);

  const staleConf = { id: 'c1', createdAt: now - 25000 };
  const freshConf = { id: 'c2', createdAt: now - 5000 };
  const enter = handover.setPresence({ away: true, pendingConfirmations: [staleConf, freshConf], now });
  assert.equal(enter.transition, 'ON_DUTY');
  assert.equal(enter.escalated.length, 1);
  assert.equal(enter.escalated[0].id, 'c1');
  assert.equal(handover.getSnapshot().state, DUTY_STATES.ON_DUTY);

  for (let i = 0; i < 10; i++) {
    now += 1000;
    handover.recordEvent('task_done', `task-${i}`, now);
  }
  const midSnap = handover.getSnapshot();
  assert.equal(midSnap.counts.tasksDone, 10);
  assert.equal(midSnap.timeline.length, 8);
  assert.equal(midSnap.timeline[0].text, 'task-2');

  const ret = handover.setPresence({ away: false, now: now + 1000 });
  assert.equal(ret.transition, 'DEBRIEF_READY');
  assert.ok(ret.debrief.say && ret.debrief.say.length <= 45);

  assert.equal(handover.ackDebrief(), true);
  const finalSnap = handover.getSnapshot();
  assert.equal(finalSnap.state, DUTY_STATES.ACTIVE);
  assert.equal(finalSnap.say, null);
  assert.equal(finalSnap.timeline.length, 0);
});

test('state-hub /presence and /duty/ack drive AFK handover end-to-end', async (t) => {
  const port = 49100 + Math.floor(Math.random() * 500);
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-duty-'));
  const child = spawn(process.execPath, [path.join(PLUGIN_ROOT, 'hub', 'state-hub.mjs'), `--data-dir=${dataDir}`], {
    env: { ...process.env, GEMINI_PET_PORT: String(port), GEMINI_PET_DISABLE_CDP: '1' },
    stdio: 'ignore',
  });
  t.after(() => {
    try { child.kill(); } catch {}
    try { fs.rmSync(dataDir, { recursive: true, force: true }); } catch {}
  });

  await waitForHub(port);
  const token = fs.readFileSync(path.join(dataDir, 'hub.token'), 'utf8').trim();

  const awayRes = await requestJson(port, 'POST', '/presence', { away: true, idleSec: 120 }, token);
  assert.equal(awayRes.status, 200);
  assert.equal(awayRes.body.duty.state, DUTY_STATES.ON_DUTY);

  await requestJson(port, 'POST', '/hook', {
    hookEventName: 'Compact',
    conversationId: 'conv-duty',
    summary: 'compressed context',
  }, token);

  const backRes = await requestJson(port, 'POST', '/presence', { away: false, idleSec: 0 }, token);
  assert.equal(backRes.status, 200);
  assert.equal(backRes.body.duty.state, DUTY_STATES.DEBRIEF_READY);
  assert.equal(backRes.body.duty.counts.compactions, 1);
  assert.ok(backRes.body.duty.say && backRes.body.duty.say.includes('上下文压缩'));
  assert.ok(backRes.body.duty.say.length <= 45);

  const ackRes = await requestJson(port, 'POST', '/duty/ack', {}, token);
  assert.equal(ackRes.status, 200);
  assert.equal(ackRes.body.duty.state, DUTY_STATES.ACTIVE);
  assert.equal(ackRes.body.duty.say, null);
});
