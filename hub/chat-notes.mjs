/**
 * hub/chat-notes.mjs — Per-Conversation Card Notes Store
 *
 * Stores fast card-based notes per conversation under
 * `~/.gemini/antigravity/gemini-pet-notes/<convId>.json`.
 * Auto-migrates existing legacy Antimetro notes on first read.
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { isValidConvId } from './context-meter.mjs';

const DEFAULT_APP_DATA = path.join(os.homedir(), '.gemini', 'antigravity');
const DEFAULT_NOTES_DIR = path.join(DEFAULT_APP_DATA, 'gemini-pet-notes');
const LEGACY_ANTIMETRO_NOTES_DIR = path.join(
  DEFAULT_APP_DATA,
  'sidecar_data',
  'antimetro',
  'antimetro',
  'data',
  'notes',
);

const MAX_CARDS_PER_CHAT = 80;
const MAX_CARD_TEXT_LEN = 8000;

function sanitizeCards(rawCards) {
  if (!Array.isArray(rawCards)) return [];
  const out = [];
  const seen = new Set();
  for (const item of rawCards) {
    if (!item || typeof item !== 'object') continue;
    const id = String(item.id || `n_${Date.now()}_${out.length}`).slice(0, 64);
    if (seen.has(id)) continue;
    seen.add(id);
    const text = String(item.text ?? item.body ?? item.content ?? '').slice(0, MAX_CARD_TEXT_LEN);
    out.push({
      id,
      text,
      pinned: Boolean(item.pinned),
      updatedAt: Number(item.updatedAt ?? item.updated_at) || Date.now(),
    });
    if (out.length >= MAX_CARDS_PER_CHAT) break;
  }
  return out;
}

function parseNotesFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (Array.isArray(parsed)) return sanitizeCards(parsed);
    if (parsed && Array.isArray(parsed.cards)) return sanitizeCards(parsed.cards);
    return [];
  } catch {
    return null;
  }
}

export function createChatNotesStore({
  notesDir = DEFAULT_NOTES_DIR,
  legacyNotesDir = LEGACY_ANTIMETRO_NOTES_DIR,
} = {}) {
  function notePath(convId) {
    return path.join(notesDir, `${convId}.json`);
  }

  function legacyPath(convId) {
    return path.join(legacyNotesDir, `${convId}.json`);
  }

  function getNotes(convId) {
    if (!isValidConvId(convId)) return { ok: false, cards: [], error: 'Invalid conversationId' };
    const p = notePath(convId);
    let cards = parseNotesFile(p);
    if (cards === null && legacyNotesDir) {
      const migrated = parseNotesFile(legacyPath(convId));
      if (migrated !== null) {
        cards = migrated;
        saveNotes(convId, cards);
      }
    }
    return { ok: true, conversationId: convId, cards: cards || [] };
  }

  function saveNotes(convId, rawCards) {
    if (!isValidConvId(convId)) return { ok: false, error: 'Invalid conversationId' };
    const cards = sanitizeCards(rawCards);
    try {
      fs.mkdirSync(notesDir, { recursive: true });
      const target = notePath(convId);
      const tmp = `${target}.tmp.${process.pid}`;
      fs.writeFileSync(tmp, JSON.stringify({ conversationId: convId, updatedAt: Date.now(), cards }, null, 2), 'utf8');
      fs.renameSync(tmp, target);
      return { ok: true, conversationId: convId, cards };
    } catch (err) {
      return { ok: false, error: String(err?.message || err) };
    }
  }

  function listAllNotes() {
    const out = [];
    const seen = new Set();
    const scanDir = (dir) => {
      if (!dir || !fs.existsSync(dir)) return;
      let files = [];
      try { files = fs.readdirSync(dir); } catch { return; }
      for (const f of files) {
        if (!f.endsWith('.json')) continue;
        const convId = f.slice(0, -5);
        if (!isValidConvId(convId) || seen.has(convId)) continue;
        const cards = parseNotesFile(path.join(dir, f));
        if (cards && cards.length) {
          seen.add(convId);
          out.push({ conversationId: convId, cards });
        }
      }
    };
    scanDir(notesDir);
    scanDir(legacyNotesDir);
    return out;
  }

  return {
    getNotes,
    saveNotes,
    listAllNotes,
  };
}
