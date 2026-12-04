import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createAdapterRegistry } from '../hub/adapters/registry.mjs';
import { createAntigravityAdapter } from '../hub/adapters/antigravity-adapter.mjs';

test('createAdapterRegistry registers, lists, overwrites, and degrades safely on unknown id', () => {
  const ag = createAntigravityAdapter();
  const reg = createAdapterRegistry([ag]);

  assert.equal(reg.list().length, 1);
  assert.equal(reg.get('antigravity')?.id, 'antigravity');
  assert.equal(reg.get('unknown-agent'), null);
  assert.equal(reg.normalizeHook('unknown-agent', { conversationId: 'c1' }), null);

  reg.register({ id: 'antigravity', displayName: 'Antigravity v2', normalizeHook: () => null });
  assert.equal(reg.get('antigravity')?.displayName, 'Antigravity v2');
});

test('antigravity-adapter normalizes PreToolUse, PermissionRequest, PostToolUse, and Stop hooks', () => {
  const ag = createAntigravityAdapter();
  const reg = createAdapterRegistry([ag]);

  const perm = reg.normalizeHook('antigravity', {
    hookEventName: 'PermissionRequest',
    conversationId: 'conv-1',
    toolCall: { name: 'run_command' },
    workspacePath: 'C:\\repo\\demo',
  });
  assert.equal(perm.adapterId, 'antigravity');
  assert.equal(perm.source, 'hook');
  assert.equal(perm.sessionId, 'conv-1');
  assert.equal(perm.status, 'waiting_approval');
  assert.equal(perm.toolName, 'run_command');
  assert.equal(perm.workspacePath, 'C:\\repo\\demo');

  const postOk = reg.normalizeHook('antigravity', {
    hookEventName: 'PostToolUse',
    conversationId: 'conv-1',
    toolCall: { name: 'run_command', args: { CommandLine: 'npm test' } },
  });
  assert.equal(postOk.status, 'terminal');
  assert.match(postOk.actionText, /npm test/);

  const stopCancel = reg.normalizeHook('antigravity', {
    hookEventName: 'Stop',
    conversationId: 'conv-1',
    terminationReason: 'USER_CANCELED',
  });
  assert.equal(stopCancel.status, 'idle');

  assert.equal(reg.normalizeHook('antigravity', { hookEventName: 'Stop' }), null);
});

test('antigravity-adapter parseTranscript delegates incremental parsing cleanly', () => {
  const ag = createAntigravityAdapter();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-adapter-'));
  try {
    const tPath = path.join(tmpDir, 'transcript.jsonl');
    fs.writeFileSync(
      tPath,
      JSON.stringify({ type: 'USER_INPUT', created_at: new Date().toISOString(), content: '<USER_REQUEST>hello world</USER_REQUEST>' }) + '\n',
      'utf8'
    );
    const conv = {
      id: 'conv-tr',
      transcriptPath: tPath,
      transcriptOffset: 0,
      transcriptPartial: '',
      status: 'idle',
      actionText: '',
      active: false,
      turnToolCount: 0,
      turnInputTokens: 0,
      turnCacheReadTokens: 0,
      turnOutputTokens: 0,
      turnLlmCalls: 0,
    };
    const changed = ag.parseTranscript(conv, {
      conversations: new Map([[conv.id, conv]]),
      stats: { turnsDone: 0, toolCalls: 0 },
      settings: {},
      getOrCreateConv: () => conv,
      formatSwarmPraise: () => '',
      saveStats: () => {},
    });
    assert.equal(changed, true);
    assert.ok(conv.transcriptOffset > 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
