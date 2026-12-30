import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createBridgeSseHub } from '../hub/bridge-sse.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HUB_PATH = path.resolve(__dirname, '..', 'hub', 'state-hub.mjs');

function makeMockRes() {
  const chunks = [];
  return {
    chunks,
    writableEnded: false,
    destroyed: false,
    write(c) { chunks.push(String(c)); },
    end() { this.writableEnded = true; },
  };
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
    srv.on('error', reject);
  });
}

async function waitForHealth(port, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/health`);
      if (r.ok) return true;
    } catch {}
    await new Promise((r) => setTimeout(r, 80));
  }
  throw new Error('hub_health_timeout');
}

describe('bridge-sse ring buffer & Last-Event-ID replay', () => {
  it('replays missed incremental events within window and falls back to snapshot on overflow/TTL/restart', () => {
    let now = 10000;
    const sse = createBridgeSseHub({ maxBuffer: 4, ttlMs: 5000, nowMs: () => now });

    // Initial connect sends snapshot
    const c1 = makeMockRes();
    const r1 = sse.attach(c1, { snapshotBuilder: () => ({ ok: true, seq: 0 }) });
    assert.equal(r1.sentSnapshot, true);
    assert.equal(r1.replayed, 0);
    assert.match(c1.chunks.join(''), /^id: 0\nevent: snapshot/);
    sse.detach(c1);

    // Emit 3 events while disconnected
    sse.emit('agent_status', { n: 1 });
    sse.emit('agent_status', { n: 2 });
    sse.emit('agent_status', { n: 3 });

    // Reconnect with Last-Event-ID: 1 -> replays events 2 and 3 without snapshot
    const c2 = makeMockRes();
    const r2 = sse.attach(c2, { lastEventId: '1', snapshotBuilder: () => ({ ok: true }) });
    assert.equal(r2.sentSnapshot, false);
    assert.equal(r2.replayed, 2);
    const c2Text = c2.chunks.join('');
    assert.match(c2Text, /id: 2\nevent: agent_status/);
    assert.match(c2Text, /id: 3\nevent: agent_status/);
    assert.doesNotMatch(c2Text, /event: snapshot/);
    sse.detach(c2);

    // Overflow buffer (maxBuffer=4): emit 3 more -> id 1,2 evicted
    sse.emit('agent_status', { n: 4 });
    sse.emit('agent_status', { n: 5 });
    sse.emit('agent_status', { n: 6 });

    const c3 = makeMockRes();
    const r3 = sse.attach(c3, { lastEventId: '1', snapshotBuilder: () => ({ ok: true, full: true }) });
    assert.equal(r3.sentSnapshot, true);
    assert.equal(r3.replayed, 0);
    assert.match(c3.chunks.join(''), /event: snapshot/);
    sse.detach(c3);

    // Hub restart case (lastEventId > latestId) -> snapshot
    const c4 = makeMockRes();
    const r4 = sse.attach(c4, { lastEventId: '999', snapshotBuilder: () => ({ ok: true }) });
    assert.equal(r4.sentSnapshot, true);
    sse.detach(c4);

    // TTL expiry -> snapshot
    now += 6000;
    const c5 = makeMockRes();
    const r5 = sse.attach(c5, { lastEventId: '5', snapshotBuilder: () => ({ ok: true }) });
    assert.equal(r5.sentSnapshot, true);
    sse.detach(c5);
  });

  describe('HTTP GET /bridge/events Last-Event-ID integration', () => {
    let hubProc = null;
    let hubPort = 0;
    let tmpDir = '';
    let hubToken = '';

    before(async () => {
      hubPort = await getFreePort();
      tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-sse-'));
      hubProc = spawn(process.execPath, [HUB_PATH, `--data-dir=${tmpDir}`], {
        env: {
          ...process.env,
          GEMINI_PET_PORT: String(hubPort),
          GEMINI_PET_DISABLE_CDP: '1',
        },
        stdio: 'ignore',
        windowsHide: true,
      });
      await waitForHealth(hubPort);
      hubToken = fs.readFileSync(path.join(tmpDir, 'hub.token'), 'utf8').trim();
    });

    after(() => {
      try { hubProc?.kill(); } catch {}
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
    });

    it('replays missed user_away event when reconnecting with Last-Event-ID', async () => {
      const hdr = { 'X-Gemini-Pet-Token': hubToken };

      // 1. Trigger user_away event (id = 1)
      await fetch(`http://127.0.0.1:${hubPort}/presence`, {
        method: 'POST',
        headers: { ...hdr, 'Content-Type': 'application/json' },
        body: JSON.stringify({ away: true, idleSec: 200 }),
      });

      // 2. Connect with Last-Event-ID: 0 -> should receive replayed user_away (id: 1)
      const ac = new AbortController();
      const resp = await fetch(`http://127.0.0.1:${hubPort}/bridge/events`, {
        headers: { ...hdr, 'Last-Event-ID': '0' },
        signal: ac.signal,
      });
      assert.equal(resp.status, 200);
      const reader = resp.body.getReader();
      const { value } = await reader.read();
      const text = new TextDecoder().decode(value);
      ac.abort();
      assert.match(text, /id: \d+\nevent: user_away/);
    });
  });
});
