import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  detectWebhookProvider,
  buildWebhookRequest,
  sendWebhookMessage,
} from '../hub/webhook.mjs';

function assertAsciiHeaders(headers) {
  for (const [k, v] of Object.entries(headers || {})) {
    assert.match(k, /^[\x20-\x7E]*$/, `header name must be ASCII: ${k}`);
    assert.match(String(v), /^[\x20-\x7E]*$/, `header value must be ASCII for ${k}: ${v}`);
  }
}

describe('multi-platform away webhook helper', () => {
  it('detects supported webhook providers accurately', () => {
    assert.equal(detectWebhookProvider('https://open.feishu.cn/open-apis/bot/v2/hook/abc'), 'feishu');
    assert.equal(detectWebhookProvider('https://open.larksuite.com/open-apis/bot/v2/hook/abc'), 'feishu');
    assert.equal(detectWebhookProvider('https://oapi.dingtalk.com/robot/send?access_token=xyz'), 'dingtalk');
    assert.equal(detectWebhookProvider('https://api.telegram.org/bot123:abc/sendMessage?chat_id=99'), 'telegram');
    assert.equal(detectWebhookProvider('https://api.day.app/mykey/'), 'bark');
    assert.equal(detectWebhookProvider('https://bark.example.com/push'), 'bark');
    assert.equal(detectWebhookProvider('https://ntfy.sh/mytopic'), 'ntfy');
    assert.equal(detectWebhookProvider('https://ntfy.internal.local/alerts'), 'ntfy');
    assert.equal(detectWebhookProvider('https://hooks.example.com/event'), 'generic');
  });

  it('builds valid payloads with strictly ASCII-only headers even for Chinese text', () => {
    const sample = { title: '模型额度告急', body: 'Gemini 5h 剩余 4%', eventType: 'quota_alert' };

    const feishu = buildWebhookRequest('https://open.feishu.cn/open-apis/bot/v2/hook/abc', sample);
    assert.equal(feishu.provider, 'feishu');
    assertAsciiHeaders(feishu.headers);
    assert.equal(JSON.parse(feishu.body).msg_type, 'text');
    assert.ok(JSON.parse(feishu.body).content.text.includes('模型额度告急'));

    const dingtalk = buildWebhookRequest('https://oapi.dingtalk.com/robot/send?access_token=xyz', sample);
    assert.equal(dingtalk.provider, 'dingtalk');
    assertAsciiHeaders(dingtalk.headers);
    assert.equal(JSON.parse(dingtalk.body).msgtype, 'text');

    const tg = buildWebhookRequest('https://api.telegram.org/bot123:abc/sendMessage?chat_id=42', sample);
    assert.equal(tg.provider, 'telegram');
    assertAsciiHeaders(tg.headers);
    assert.equal(JSON.parse(tg.body).chat_id, '42');
    assert.ok(JSON.parse(tg.body).text.includes('Gemini 5h'));

    const bark = buildWebhookRequest('https://api.day.app/mykey/', sample);
    assert.equal(bark.provider, 'bark');
    assertAsciiHeaders(bark.headers);
    assert.equal(JSON.parse(bark.body).title, '模型额度告急');
    assert.equal(JSON.parse(bark.body).group, 'gemini-pet');

    const ntfy = buildWebhookRequest('https://ntfy.sh/mytopic', sample);
    assert.equal(ntfy.provider, 'ntfy');
    assertAsciiHeaders(ntfy.headers);
    assert.equal(ntfy.headers.Title, 'gemini-pet');
    assert.ok(ntfy.body.includes('模型额度告急'));

    const generic = buildWebhookRequest('https://hooks.example.com/event', sample);
    assert.equal(generic.provider, 'generic');
    assertAsciiHeaders(generic.headers);
    assert.equal(JSON.parse(generic.body).eventType, 'quota_alert');
    assert.equal(JSON.parse(generic.body).source, 'gemini-pet');

    assert.throws(() => buildWebhookRequest('ftp://example.com/hook', sample));
    assert.throws(() => buildWebhookRequest('not-a-url', sample));
  });

  it('sends webhook messages safely with redirect:error and does not echo raw error bodies', async () => {
    let seenRedirect = '';
    const okRes = await sendWebhookMessage(
      'https://hooks.example.com/ok',
      { title: '测试', body: '已连通' },
      {
        fetchImpl: async (_url, init) => {
          seenRedirect = init?.redirect || '';
          return { ok: true, status: 200, text: async () => 'ok' };
        },
      },
    );
    assert.deepEqual(okRes, { ok: true, status: 200, provider: 'generic' });
    assert.equal(seenRedirect, 'error');

    const httpFail = await sendWebhookMessage(
      'https://api.day.app/badkey/',
      { title: '测试', body: '失败' },
      { fetchImpl: async () => ({ ok: false, status: 403, text: async () => 'secret-internal-forbidden' }) },
    );
    assert.equal(httpFail.ok, false);
    assert.equal(httpFail.status, 403);
    assert.equal(httpFail.provider, 'bark');
    assert.equal(httpFail.error, 'HTTP 403');
    assert.ok(!httpFail.error.includes('forbidden'));

    const invalid = await sendWebhookMessage('javascript:alert(1)', { title: 'x' });
    assert.equal(invalid.ok, false);
    assert.equal(invalid.status, 0);
  });

  it('blocks loopback, private, link-local, metadata, IPv4-mapped IPv6, and DNS-rebinding targets', async () => {
    const blockedUrls = [
      'http://127.0.0.1:47921/state',
      'http://localhost/hook',
      'http://[::1]:8080/hook',
      'http://10.0.0.1/hook',
      'http://192.168.1.1/hook',
      'http://172.16.0.1/hook',
      'http://169.254.169.254/latest/meta-data/',
      'http://[::ffff:127.0.0.1]/hook',
      'http://[::ffff:7f00:1]/hook',
      'https://metadata.google.internal/computeMetadata/v1/',
      'https://user:pass@hooks.example.com/hook',
    ];
    for (const bad of blockedUrls) {
      assert.throws(() => buildWebhookRequest(bad, { title: 'x' }), `Expected block for ${bad}`);
    }

    const dnsBlocked = await sendWebhookMessage(
      'https://evil-rebind.example.com/hook',
      { title: 'x' },
      {
        lookupImpl: async () => [{ address: '127.0.0.1', family: 4 }],
        fetchImpl: async () => { throw new Error('should_not_fetch'); },
      },
    );
    assert.equal(dnsBlocked.ok, false);
    assert.equal(dnsBlocked.status, 0);
  });
});
