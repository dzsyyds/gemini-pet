import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.GEMINI_PET_PORT || 47921);
const HUB_SCRIPT = path.join(PLUGIN_ROOT, 'hub', 'state-hub.mjs');

function readStdin(timeoutMs = 150) {
  return new Promise((resolve) => {
    let data = '';
    const timer = setTimeout(() => resolve(data), timeoutMs);
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (c) => (data += c));
    process.stdin.on('end', () => {
      clearTimeout(timer);
      resolve(data);
    });
    process.stdin.on('error', () => {
      clearTimeout(timer);
      resolve(data);
    });
  });
}

function postHook(payload) {
  return new Promise((resolve) => {
    const body = JSON.stringify(payload);
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: PORT,
        path: '/hook',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': Buffer.byteLength(body),
        },
        timeout: 250,
      },
      (res) => {
        res.resume();
        resolve(true);
      }
    );
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
    req.on('error', () => resolve(false));
    req.write(body);
    req.end();
  });
}

async function main() {
  const eventArg = process.argv[2] || '';
  const raw = await readStdin(150);
  let payload = {};
  try {
    payload = raw ? JSON.parse(raw) : {};
  } catch {
    payload = {};
  }
  if (!payload.hookEventName && eventArg) {
    payload.hookEventName = eventArg;
  }

  let ok = await postHook(payload);
  if (!ok) {
    try {
      const args = [HUB_SCRIPT];
      if (process.env.PLUGIN_DATA) args.push(`--data-dir=${process.env.PLUGIN_DATA}`);
      const child = spawn(process.execPath, args, {
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
      });
      child.unref();
      for (let i = 0; i < 6; i++) {
        await new Promise((r) => setTimeout(r, 120));
        if (await postHook(payload)) break;
      }
    } catch {}
  }

  process.stdout.write('{}');
}

main().catch(() => {
  process.stdout.write('{}');
});
