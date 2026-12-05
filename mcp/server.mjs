import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import * as z from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.GEMINI_PET_PORT || 47921);
const HUB_SCRIPT = path.join(PLUGIN_ROOT, 'hub', 'state-hub.mjs');

const dataDirArg = process.argv.find((a) => a.startsWith('--data-dir='));
const DATA_DIR = dataDirArg
  ? dataDirArg.slice('--data-dir='.length)
  : (process.env.PLUGIN_DATA || path.join(PLUGIN_ROOT, 'data'));

function readHubToken() {
  if (process.env.GEMINI_PET_TOKEN) return process.env.GEMINI_PET_TOKEN;
  const candidates = [
    process.env.PLUGIN_DATA ? path.join(process.env.PLUGIN_DATA, 'hub.token') : '',
    path.join(DATA_DIR, 'hub.token'),
    path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'gemini-pet', 'hub.token'),
    path.join(PLUGIN_ROOT, 'data', 'hub.token'),
  ].filter(Boolean);
  for (const tp of candidates) {
    try {
      if (fs.existsSync(tp)) {
        const v = fs.readFileSync(tp, 'utf8').trim();
        if (v) return v;
      }
    } catch {}
  }
  return '';
}

function httpRequest(method, urlPath, bodyObj = null, timeoutMs = 800) {
  return new Promise((resolve, reject) => {
    const body = bodyObj ? JSON.stringify(bodyObj) : null;
    const token = readHubToken();
    const headers = {};
    if (token) headers['X-Gemini-Pet-Token'] = token;
    if (body) {
      headers['Content-Type'] = 'application/json; charset=utf-8';
      headers['Content-Length'] = Buffer.byteLength(body);
    }

    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: PORT,
        path: urlPath,
        method,
        headers,
        timeout: timeoutMs,
      },
      (res) => {
        let out = '';
        res.setEncoding('utf8');
        res.on('data', (c) => (out += c));
        res.on('end', () => {
          try {
            resolve(JSON.parse(out));
          } catch {
            resolve({ raw: out });
          }
        });
      }
    );
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('timeout'));
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

async function ensureHubRunning() {
  try {
    await httpRequest('GET', '/health', null, 300);
    return true;
  } catch {
    try {
      const child = spawn(process.execPath, [HUB_SCRIPT, `--data-dir=${DATA_DIR}`], {
        detached: false,
        stdio: 'ignore',
        windowsHide: true,
      });
      child.unref();
      for (let i = 0; i < 8; i++) {
        await new Promise((r) => setTimeout(r, 120));
        try {
          await httpRequest('GET', '/health', null, 300);
          return true;
        } catch {}
      }
    } catch {}
    return false;
  }
}

async function updateSettings(patch) {
  await ensureHubRunning();
  return await httpRequest('POST', '/settings', patch);
}

const server = new McpServer({
  name: 'gemini_pet_ui',
  version: '0.7.0',
});

// Headless settings tool only — no sidebar/aux_pane/inline panel entrypoints
server.registerTool(
  'configure_gemini_pet',
  {
    title: '切换 Gemini 娘显示模式',
    description:
      '切换 Gemini 娘展示形态（in_app 仅输入框边沿内置 / desktop 仅桌面悬浮桌宠 / both 双开）或开关夸夸台词模式（图形开关已整合在 Antigravity 设置页中）。',
    inputSchema: {
      mode: z.enum(['in_app', 'desktop', 'both']).optional().describe('显示模式：in_app / desktop / both'),
      praiseMode: z.boolean().optional().describe('是否开启夸夸台词'),
    },
  },
  async (args = {}) => {
    const state = await updateSettings({
      ...(args.mode ? { displayMode: args.mode } : {}),
      ...(typeof args.praiseMode === 'boolean' ? { praiseMode: args.praiseMode } : {}),
    });
    return {
      content: [
        {
          type: 'text',
          text: `已更新设置：displayMode=${state?.settings?.displayMode}, desktopRunning=${state?.settings?.desktopRunning}, praiseMode=${state?.settings?.praiseMode}`,
        },
      ],
    };
  }
);

await ensureHubRunning();
const transport = new StdioServerTransport();
await server.connect(transport);
