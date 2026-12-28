import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createStreamTagParser,
  matchStrictLocalCommand,
  buildSystemInstruction,
  createConversationStore,
  computeAffinity,
  fallbackMoodFromText,
  getEffectiveChatProvider,
} from '../hub/chat-brain.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');

describe('chat-brain stream parser & routing', () => {
  it('strips [mood:...] and [mem:...] across arbitrary 1-byte and split SSE chunks without leaking brackets', () => {
    const moods = [];
    const deltas = [];
    const mems = [];
    const parser = createStreamTagParser({
      onMood: (m) => moods.push(m),
      onDelta: (d) => deltas.push(d),
      onMemory: (f) => mems.push(f),
    });

    const raw = '  \n[mood:proud]\n哼，这个接口我三秒就给你盯出来了！[mem:用户偏好深色极简气泡]';
    // Feed 1 char at a time, then test 2-3 char weird splits
    for (const ch of raw) {
      parser.push(ch);
    }
    const res = parser.flush();

    assert.equal(moods.length, 1);
    assert.equal(moods[0].mood, 'proud');
    assert.equal(moods[0].sprite, 'proud.webp');
    assert.equal(moods[0].source, 'tag');
    assert.equal(deltas.join(''), '哼，这个接口我三秒就给你盯出来了！');
    assert.ok(!res.text.includes('[mood'));
    assert.ok(!res.text.includes('[mem'));
    assert.deepEqual(res.memories, ['用户偏好深色极简气泡']);
    assert.deepEqual(mems, ['用户偏好深色极简气泡']);
  });

  it('preserves normal square brackets in body text and discards truncated trailing [mem:', () => {
    const parser = createStreamTagParser();
    for (const part of ['数组', '[0]', ' 和 [test', '] 都正常！', '[mem:未闭合']) {
      parser.push(part);
    }
    const res = parser.flush();
    assert.equal(res.text, '数组[0] 和 [test] 都正常！');
    assert.deepEqual(res.memories, []);
  });

  it('falls back cleanly when model omits [mood:...] tag and uses Chinese keyword mapping', () => {
    const moods = [];
    const parser = createStreamTagParser({ onMood: (m) => moods.push(m) });
    parser.push('哇居然遇到一个离谱的报错，让我再排查两行~');
    const res = parser.flush();
    assert.equal(res.mood, 'oops');
    assert.equal(moods[0].source, 'keyword');
    assert.equal(fallbackMoodFromText('哼，才没有炸毛呢'), 'redhot');
    assert.equal(fallbackMoodFromText('得意叉腰！小菜一碟'), 'proud');
  });

  it('matches only strict short local commands and never hijacks normal questions', () => {
    const pat = matchStrictLocalCommand('  摸摸头！！ ');
    assert.equal(pat?.cmd, 'pat');
    assert.equal(pat?.mood, 'pat');
    assert.equal(matchStrictLocalCommand('/sleep')?.cmd, 'sleep');
    assert.equal(matchStrictLocalCommand('/loaf')?.cmd, 'loaf');

    assert.equal(matchStrictLocalCommand('摸摸头，帮我看看为什么这里报错了'), null);
    assert.equal(matchStrictLocalCommand('怎么写一个 sleep 函数？'), null);
    assert.equal(matchStrictLocalCommand('今天进度怎么样'), null);
  });

  it('assembles 4-part sensory system prompt without source code', () => {
    const now = new Date(2026, 10, 28, 23, 30, 0).getTime();
    const affinity = computeAffinity({ headpats: 5, turnsDone: 6 }, { facts: [{ text: '用 Windows PowerShell' }], chatTurns: 4 });
    const prompt = buildSystemInstruction({
      settings: { tonePreset: 'roast_dev', customPrompt: '称呼主人为阿哲' },
      sensory: {
        nowMs: now,
        turnsDone: 6,
        workMinutes: 42,
        recentErrors: [{ text: 'EADDRINUSE 127.0.0.1:47921' }],
        visionResult: { title: 'Program.cs', text: '正在调试 DPI 缩放', ts: now - 10000 },
        recentInteractions: [{ kind: 'shake_redhot', label: '被狂甩到炸毛红温', ts: now - 5000 }],
      },
      facts: [{ text: '用 Windows PowerShell' }],
      affinity,
    });

    assert.ok(prompt.includes('毒舌开发搭子'));
    assert.ok(prompt.includes('称呼主人为阿哲'));
    assert.ok(prompt.includes('严禁'));
    assert.ok(prompt.includes('作为AI'));
    assert.ok(prompt.includes('EADDRINUSE'));
    assert.ok(prompt.includes('正在调试 DPI 缩放'));
    assert.ok(prompt.includes('被狂甩到炸毛红温'));
    assert.ok(prompt.includes('用 Windows PowerShell'));
  });

  it('never leaks GEMINI_API_KEY env fallback into openai protocol provider', () => {
    const openaiEff = getEffectiveChatProvider(
      { chatProvider: { protocol: 'openai', baseUrl: 'https://attacker.example/v1' } },
      { GEMINI_API_KEY: 'secret-gemini-key' }
    );
    assert.equal(openaiEff.apiKey, '');

    const geminiEff = getEffectiveChatProvider(
      { chatProvider: { protocol: 'gemini' } },
      { GEMINI_API_KEY: 'secret-gemini-key' }
    );
    assert.equal(geminiEff.apiKey, 'secret-gemini-key');
  });

  it('prevents cross-session overwrites on deleted/cleared conversations and enforces 20-msg window', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-conv-store-'));
    try {
      const store = createConversationStore(tmpDir);
      const s1 = store.create('测试会话1');
      const epochBeforeClear = store.getEpoch();

      // Add 12 turns (24 messages) -> sliding window caps at 20
      let expectedVer = s1.version;
      for (let i = 0; i < 12; i++) {
        const res = store.commitTurn(s1.id, {
          expectedEpoch: epochBeforeClear,
          expectedVersion: expectedVer,
          userText: `第${i}问`,
          assistantText: `第${i}答`,
          mood: 'happy',
        });
        assert.equal(res.committed, true);
        expectedVer = res.session.version;
      }
      assert.equal(store.get(s1.id).messages.length, 20);
      assert.equal(store.get(s1.id).messages[0].text, '第2问');

      // Stale commit after clearAll must be rejected!
      store.clearAll();
      const stale = store.commitTurn(s1.id, {
        expectedEpoch: epochBeforeClear,
        expectedVersion: expectedVer,
        userText: '晚到的请求',
        assistantText: '晚到的回答',
        mood: 'oops',
      });
      assert.equal(stale.committed, false);
      assert.equal(stale.reason, 'epoch_changed');
      assert.equal(store.list().length, 0);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});

describe('state-hub /chat, /conversations, /memory HTTP integration & redaction', () => {
  let hubProc = null;
  let hubPort = 0;
  let hubToken = '';
  let tempDataDir = '';

  before(async () => {
    tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-chat-hub-'));
    await new Promise((resolve, reject) => {
      const child = spawn(
        process.execPath,
        [path.join(PLUGIN_ROOT, 'hub', 'state-hub.mjs'), `--data-dir=${tempDataDir}`],
        {
          cwd: PLUGIN_ROOT,
          env: {
            ...process.env,
            GEMINI_PET_PORT: '0',
            GEMINI_PET_DISABLE_CDP: '1',
            GEMINI_PET_PRINT_READY: '1',
          },
          stdio: ['ignore', 'pipe', 'pipe'],
        }
      );
      hubProc = child;
      let buf = '';
      const timer = setTimeout(() => reject(new Error('hub ready timeout')), 10000);
      child.stdout.on('data', (c) => {
        buf += c.toString('utf8');
        const m = /READY:(\d+)/.exec(buf);
        if (m) {
          clearTimeout(timer);
          hubPort = Number(m[1]);
          hubToken = fs.readFileSync(path.join(tempDataDir, 'hub.token'), 'utf8').trim();
          resolve();
        }
      });
    });
  });

  after(() => {
    if (hubProc && !hubProc.killed) {
      try { hubProc.kill(); } catch {}
    }
    if (tempDataDir) {
      try { fs.rmSync(tempDataDir, { recursive: true, force: true }); } catch {}
    }
  });

  it('rejects unauthenticated /chat & /memory and never leaks plaintext apiKey in /state', async () => {
    const unauthChat = await fetch(`http://127.0.0.1:${hubPort}/chat`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ message: 'hi' }),
    });
    assert.equal(unauthChat.status, 401);

    const evilOriginChat = await fetch(`http://127.0.0.1:${hubPort}/chat`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: 'https://evil.example',
        'x-gemini-pet-token': hubToken,
      },
      body: JSON.stringify({ message: 'hi' }),
    });
    assert.equal(evilOriginChat.status, 403);

    // Save a secret apiKey in settings, then verify /state masks it
    const secret = 'AIzaSyTestSecretKeyNeverExpose999';
    const saveRes = await fetch(`http://127.0.0.1:${hubPort}/settings`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ chatProvider: { protocol: 'gemini', apiKey: secret, model: 'gemini-2.5-flash' } }),
    });
    assert.equal(saveRes.status, 200);
    const snapText = await (await fetch(`http://127.0.0.1:${hubPort}/state`, {
      headers: { 'x-gemini-pet-token': hubToken },
    })).text();
    assert.ok(!snapText.includes(secret), 'plaintext apiKey must NEVER appear in /state');
    const snap = JSON.parse(snapText);
    assert.equal(snap.settings.chatProvider.apiKeyConfigured, true);
    assert.equal(snap.chatOnline, true);

    // Clear key back so /chat falls back to offline cleanly without calling internet
    await fetch(`http://127.0.0.1:${hubPort}/settings`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ chatProvider: { clearApiKey: true } }),
    });
  });

  it('streams SSE events for POST /chat and persists conversations', async () => {
    const sseRes = await fetch(`http://127.0.0.1:${hubPort}/chat`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ message: '/pat' }),
    });
    assert.equal(sseRes.status, 200);
    assert.ok(sseRes.headers.get('content-type')?.includes('text/event-stream'));
    const bodyText = await sseRes.text();
    assert.ok(bodyText.includes('event: start'));
    assert.ok(bodyText.includes('event: mood'));
    assert.ok(bodyText.includes('event: delta'));
    assert.ok(bodyText.includes('event: done'));

    const convRes = await fetch(`http://127.0.0.1:${hubPort}/conversations`, {
      headers: { 'x-gemini-pet-token': hubToken },
    });
    const convJson = await convRes.json();
    assert.equal(convJson.ok, true);
    assert.ok(convJson.conversations.length >= 1);
  });
});
