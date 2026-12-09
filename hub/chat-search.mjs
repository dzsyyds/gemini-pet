/**
 * hub/chat-search.mjs — Instant Cross-Chat & Notes Search
 *
 * Searches across up to 500 recent Antigravity conversations (`transcript.jsonl`,
 * including pre-compact messages) and all saved per-chat notes.
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { isValidConvId } from './context-meter.mjs';

const DEFAULT_APP_DATA = path.join(os.homedir(), '.gemini', 'antigravity');
const MAX_CHATS_SCAN = 500;
const MAX_RESULTS = 40;
const MAX_TRANSCRIPT_BYTES = 12 * 1024 * 1024;

function tokenizeQuery(raw = '') {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length >= 1)
    .slice(0, 6);
}

function cleanUserText(raw = '') {
  const s = String(raw || '');
  const m = /<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/i.exec(s);
  return (m ? m[1] : s).replace(/\s+/g, ' ').trim();
}

function buildSnippet(text, terms) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const lower = clean.toLowerCase();
  let firstIdx = -1;
  for (const term of terms) {
    const idx = lower.indexOf(term);
    if (idx === -1) return null;
    if (firstIdx === -1 || idx < firstIdx) firstIdx = idx;
  }
  const start = Math.max(0, firstIdx - 48);
  const end = Math.min(clean.length, firstIdx + 132);
  let out = clean.slice(start, end);
  if (start > 0) out = '…' + out;
  if (end < clean.length) out = out + '…';
  return out;
}

function searchSingleTranscript(convId, filePath, terms, titleHint = '', limit = 4) {
  let stat;
  try {
    stat = fs.statSync(filePath);
  } catch {
    return [];
  }
  if (stat.size <= 0 || stat.size > MAX_TRANSCRIPT_BYTES) return [];

  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch {
    return [];
  }

  const lines = raw.split('\n');
  let lastCheckpointIdx = -1;
  const candidates = [];
  let fallbackTitle = titleHint;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (!line || line[0] !== '{') continue;
    let obj;
    try { obj = JSON.parse(line); } catch { continue; }
    const rawType = String(obj.type || obj.stepType || obj.kind || '').toUpperCase();
    const stepIndex = Number(obj.stepIndex ?? obj.step_index ?? i) || i;
    if (rawType.includes('CHECKPOINT')) {
      lastCheckpointIdx = Math.max(lastCheckpointIdx, stepIndex);
      continue;
    }
    const isUser = rawType.includes('USER_INPUT') || rawType === 'USER';
    const isPlanner = rawType.includes('PLANNER_RESPONSE') || rawType === 'ASSISTANT' || rawType === 'MODEL';
    if (!isUser && !isPlanner) continue;
    const rawContent = typeof obj.content === 'string'
      ? obj.content
      : (typeof obj.text === 'string' ? obj.text : (typeof obj.message === 'string' ? obj.message : ''));
    if (!rawContent) continue;
    const text = isUser ? cleanUserText(rawContent) : rawContent;
    if (!fallbackTitle && isUser && text) {
      fallbackTitle = text.slice(0, 48);
    }
    const snippet = buildSnippet(text, terms);
    if (snippet) {
      candidates.push({
        source: 'chat',
        conversationId: convId,
        title: fallbackTitle || convId.slice(0, 8),
        role: isUser ? 'user' : 'assistant',
        stepIndex,
        snippet,
        mtimeMs: stat.mtimeMs,
      });
    }
  }

  const hits = candidates.slice(-limit).reverse().map((hit) => ({
    ...hit,
    title: fallbackTitle || hit.title,
    beforeCompact: lastCheckpointIdx >= 0 && hit.stepIndex < lastCheckpointIdx,
  }));
  return hits;
}

export function createChatSearcher({
  appDataDir = DEFAULT_APP_DATA,
  notesStore = null,
  lsClient = null,
} = {}) {
  async function search({ query = '', scope = 'all', conversationId = '' } = {}) {
    const terms = tokenizeQuery(query);
    if (!terms.length) return { ok: true, query: '', results: [], scannedChats: 0 };

    let titles = new Map();
    if (lsClient && lsClient.isConnected()) {
      try {
        const live = await lsClient.getLiveStatus(conversationId);
        if (live?.titles) titles = live.titles;
      } catch {}
    }

    const results = [];

    // 1. Search per-chat notes first (instant)
    if (notesStore) {
      const noteGroups = scope === 'current' && isValidConvId(conversationId)
        ? [{ conversationId, cards: notesStore.getNotes(conversationId).cards || [] }]
        : notesStore.listAllNotes();

      for (const group of noteGroups) {
        for (const card of group.cards) {
          const snippet = buildSnippet(card.text, terms);
          if (snippet) {
            results.push({
              source: 'note',
              conversationId: group.conversationId,
              title: titles.get(group.conversationId) || group.conversationId.slice(0, 8),
              cardId: card.id,
              pinned: Boolean(card.pinned),
              snippet,
              beforeCompact: false,
              mtimeMs: Number(card.updatedAt) || 0,
            });
          }
          if (results.length >= MAX_RESULTS) break;
        }
        if (results.length >= MAX_RESULTS) break;
      }
    }

    // 2. Search transcripts
    let scannedChats = 0;
    const brainDir = path.join(appDataDir, 'brain');
    if (scope === 'current' && isValidConvId(conversationId)) {
      const tp = path.join(brainDir, conversationId, '.system_generated', 'logs', 'transcript.jsonl');
      scannedChats = 1;
      const hits = searchSingleTranscript(conversationId, tp, terms, titles.get(conversationId) || '', 12);
      results.push(...hits);
    } else if (fs.existsSync(brainDir)) {
      let entries = [];
      try {
        entries = fs.readdirSync(brainDir, { withFileTypes: true });
      } catch {}
      const files = [];
      for (const ent of entries) {
        if (!ent.isDirectory() || !isValidConvId(ent.name)) continue;
        const tp = path.join(brainDir, ent.name, '.system_generated', 'logs', 'transcript.jsonl');
        try {
          const st = fs.statSync(tp);
          files.push({ convId: ent.name, tp, mtimeMs: st.mtimeMs });
        } catch {}
      }
      files.sort((a, b) => b.mtimeMs - a.mtimeMs);
      const slice = files.slice(0, MAX_CHATS_SCAN);
      for (const item of slice) {
        if (results.length >= MAX_RESULTS) break;
        scannedChats += 1;
        const hits = searchSingleTranscript(item.convId, item.tp, terms, titles.get(item.convId) || '', 3);
        for (const h of hits) {
          results.push(h);
          if (results.length >= MAX_RESULTS) break;
        }
      }
    }

    return {
      ok: true,
      query: String(query || '').trim(),
      scope,
      scannedChats,
      results: results.slice(0, MAX_RESULTS),
    };
  }

  return { search };
}
