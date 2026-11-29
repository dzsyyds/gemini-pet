import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');

let hubProc = null;
let hubPort = 0;
let hubToken = '';
let tempDataDir = '';

function startIsolatedHub() {
  return new Promise((resolve, reject) => {
    tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-hub-sec-'));
    const child = spawn(process.execPath, [path.join(PLUGIN_ROOT, 'hub', 'state-hub.mjs'), `--data-dir=${tempDataDir}`], {
      cwd: PLUGIN_ROOT,
      env: {
        ...process.env,
        GEMINI_PET_PORT: '0',
        GEMINI_PET_DISABLE_CDP: '1',
        GEMINI_PET_PRINT_READY: '1',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    hubProc = child;

    let stdoutBuf = '';
    let stderrBuf = '';
    const timer = setTimeout(() => {
      reject(new Error(`Timed out waiting for READY from state-hub. stdout=${stdoutBuf} stderr=${stderrBuf}`));
    }, 10000);

    child.stdout.on('data', (chunk) => {
      stdoutBuf += chunk.toString('utf8');
      const m = /READY:(\d+)/.exec(stdoutBuf);
      if (m) {
        clearTimeout(timer);
        const port = Number(m[1]);
        const token = fs.readFileSync(path.join(tempDataDir, 'hub.token'), 'utf8').trim();
        resolve({ port, token });
      }
    });
    child.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString('utf8');
    });
    child.on('exit', (code) => {
      if (!hubPort && code !== null) {
        clearTimeout(timer);
        reject(new Error(`state-hub exited early (${code}): ${stderrBuf}`));
      }
    });
  });
}

function rawHttpRequest(port, rawPayload) {
  return new Promise((resolve, reject) => {
    const sock = net.createConnection({ host: '127.0.0.1', port }, () => {
      sock.write(rawPayload);
    });
    let resp = '';
    sock.on('data', (chunk) => {
      resp += chunk.toString('utf8');
    });
    sock.on('end', () => resolve(resp));
    sock.on('error', reject);
  });
}

before(async () => {
  const res = await startIsolatedHub();
  hubPort = res.port;
  hubToken = res.token;
});

after(() => {
  if (hubProc && !hubProc.killed) {
    try {
      hubProc.kill();
    } catch {}
  }
  if (tempDataDir) {
    try {
      fs.rmSync(tempDataDir, { recursive: true, force: true });
    } catch {}
  }
});

describe('state-hub security & skin discovery', () => {
  it('allows public /health and /skins without auth token and discovers built-in skins', async () => {
    const healthRes = await fetch(`http://127.0.0.1:${hubPort}/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.ok, true);
    assert.equal(health.port, hubPort);

    const skinsRes = await fetch(`http://127.0.0.1:${hubPort}/skins`);
    assert.equal(skinsRes.status, 200);
    const skinsJson = await skinsRes.json();
    assert.equal(skinsJson.ok, true);
    const ids = skinsJson.skins.map((s) => s.id);
    assert.ok(ids.includes('default'));
    assert.ok(ids.includes('sakura'));
    assert.ok(ids.includes('cyber'));
    assert.ok(ids.includes('moonlight'));
  });

  it('rejects unauthenticated or wrong-token calls on protected endpoints with 401', async () => {
    const stateNoTok = await fetch(`http://127.0.0.1:${hubPort}/state`);
    assert.equal(stateNoTok.status, 401);

    const settingsNoTok = await fetch(`http://127.0.0.1:${hubPort}/settings`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ skin: 'sakura' }),
    });
    assert.equal(settingsNoTok.status, 401);

    const settingsBadTok = await fetch(`http://127.0.0.1:${hubPort}/settings`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-gemini-pet-token': 'deadbeef00000000',
      },
      body: JSON.stringify({ skin: 'sakura' }),
    });
    assert.equal(settingsBadTok.status, 401);
  });

  it('blocks evil Origin and evil Host (DNS rebinding) with 403 and does not emit wildcard CORS', async () => {
    const evilOriginRes = await fetch(`http://127.0.0.1:${hubPort}/settings`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: 'https://evil.example',
        'x-gemini-pet-token': hubToken,
      },
      body: JSON.stringify({ skin: 'sakura' }),
    });
    assert.equal(evilOriginRes.status, 403);
    assert.equal(evilOriginRes.headers.get('access-control-allow-origin'), null);

    const rawResp = await rawHttpRequest(
      hubPort,
      `GET /health HTTP/1.1\r\nHost: evil.local:${hubPort}\r\nConnection: close\r\n\r\n`
    );
    assert.ok(rawResp.startsWith('HTTP/1.1 403'), `Expected 403 for evil Host, got: ${rawResp.split('\r\n')[0]}`);
  });

  it('accepts valid X-Gemini-Pet-Token on /state and /settings and persists processBlacklist', async () => {
    const stateRes = await fetch(`http://127.0.0.1:${hubPort}/state`, {
      headers: { 'x-gemini-pet-token': hubToken },
    });
    assert.equal(stateRes.status, 200);
    const snap = await stateRes.json();
    assert.ok(snap.settings);
    assert.ok(Array.isArray(snap.availableSkins));

    const updateRes = await fetch(`http://127.0.0.1:${hubPort}/settings`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-gemini-pet-token': hubToken,
      },
      body: JSON.stringify({ processBlacklist: ['CS2.EXE', 'TestGame.exe'] }),
    });
    assert.equal(updateRes.status, 200);
    const updatedSnap = await updateRes.json();
    assert.deepEqual(updatedSnap.settings.processBlacklist, ['cs2.exe', 'testgame.exe']);
  });

  it('injects window.__GP_HUB_TOKEN__ into /desktop.html in memory', async () => {
    const htmlRes = await fetch(`http://127.0.0.1:${hubPort}/desktop.html`);
    assert.equal(htmlRes.status, 200);
    const html = await htmlRes.text();
    assert.ok(html.includes('window.__GP_HUB_TOKEN__'));
    assert.ok(html.includes(hubToken));
  });
});
