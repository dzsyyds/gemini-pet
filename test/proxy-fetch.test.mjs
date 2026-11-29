import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createChatBrain } from '../hub/chat-brain.mjs';
import { parseWindowsProxyServer, resolveProxyUrl } from '../hub/proxy-fetch.mjs';

describe('proxy-fetch resolution', () => {
  it('skips loopback and NO_PROXY targets while honoring HTTPS_PROXY', () => {
    const env = {
      HTTPS_PROXY: 'http://127.0.0.1:7897',
      NO_PROXY: 'internal.local,.corp.example',
    };
    assert.equal(resolveProxyUrl('http://127.0.0.1:47921/state', env, { platform: 'win32' }), null);
    assert.equal(resolveProxyUrl('http://localhost:11434/v1/chat/completions', env, { platform: 'win32' }), null);
    assert.equal(resolveProxyUrl('https://not-internal.local/v1', env, { platform: 'win32' }), 'http://127.0.0.1:7897');
    assert.equal(resolveProxyUrl('https://api.internal.local/v1', env, { platform: 'win32' }), null);
    assert.equal(resolveProxyUrl('https://internal.local/v1', env, { platform: 'win32' }), null);
    assert.equal(resolveProxyUrl('https://foo.corp.example/v1', env, { platform: 'win32' }), null);
    assert.equal(
      resolveProxyUrl('https://generativelanguage.googleapis.com/v1beta/models', env, { platform: 'win32' }),
      'http://127.0.0.1:7897'
    );
  });

  it('parses Windows ProxyServer bare host:port and protocol-mapped formats', () => {
    assert.equal(parseWindowsProxyServer('127.0.0.1:7897', 'https:'), 'http://127.0.0.1:7897');
    assert.equal(
      parseWindowsProxyServer('http=127.0.0.1:8080;https=127.0.0.1:7897', 'https:'),
      'http://127.0.0.1:7897'
    );
    assert.equal(
      parseWindowsProxyServer('http=127.0.0.1:8080;https=127.0.0.1:7897', 'http:'),
      'http://127.0.0.1:8080'
    );
    assert.equal(
      resolveProxyUrl(
        'https://generativelanguage.googleapis.com/v1beta/models',
        {},
        {
          platform: 'win32',
          readWinProxy: () => ({ enabled: true, server: '127.0.0.1:7897' }),
        }
      ),
      'http://127.0.0.1:7897'
    );
    assert.equal(
      resolveProxyUrl(
        'https://generativelanguage.googleapis.com/v1beta/models',
        {},
        {
          platform: 'win32',
          readWinProxy: () => ({ enabled: false, server: '127.0.0.1:7897' }),
        }
      ),
      null
    );
  });
});

describe('chat-brain upstream error fallback', () => {
  it('reports accurate upstream HTTP/network errors instead of offline API key prompt', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-up-err-'));
    try {
      const brain = createChatBrain({
        dataDir: tmp,
        getSettings: () => ({
          tonePreset: 'catgirl',
          chatProvider: { protocol: 'gemini', apiKey: 'AIzaSyFakeTestKey', model: 'gemini-2.5-flash' },
        }),
        getSensory: () => ({ recentErrors: [{ text: 'generating and executing: transp', ts: Date.now() }] }),
        getMemory: () => ({ facts: [] }),
        env: {},
      });

      const events429 = [];
      const res429 = await brain.streamReply({
        message: '你好呀',
        fetchImpl: async () => ({
          ok: false,
          status: 429,
          text: async () => '{"error":{"status":"RESOURCE_EXHAUSTED"}}',
        }),
        onEvent: (type, data) => events429.push({ type, data }),
      });
      assert.equal(res429.offlineFallback, true);
      assert.ok(!res429.text.includes('GEMINI_API_KEY'), 'must NOT blame missing GEMINI_API_KEY on 429');
      assert.ok(res429.text.includes('429'), 'should mention 429 rate limit');

      const res403 = await brain.streamReply({
        message: '在吗',
        fetchImpl: async () => ({
          ok: false,
          status: 403,
          text: async () => '{"error":{"status":"PERMISSION_DENIED","message":"API_KEY_INVALID"}}',
        }),
      });
      assert.ok(!res403.text.includes('配个 GEMINI_API_KEY'));
      assert.ok(res403.text.includes('401/403'));

      const resNet = await brain.streamReply({
        message: '今天怎么样',
        fetchImpl: async () => { throw new Error('fetch failed: ECONNREFUSED'); },
      });
      assert.ok(!resNet.text.includes('GEMINI_API_KEY'));
      assert.ok(resNet.text.includes('代理') || resNet.text.includes('网络'));
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});
