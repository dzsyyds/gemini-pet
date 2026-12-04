export function createBridgeSseHub({
  maxBuffer = 64,
  ttlMs = 120000,
  maxClients = 16,
  nowMs = () => Date.now(),
} = {}) {
  /** @type {Set<any>} */
  const clients = new Set();
  /** @type {Array<{ id: number, event: string, payload: any, ts: number, frame: string }>} */
  const buffer = [];
  let nextId = 1;
  let droppedBeforeId = 0;

  function prune(now = nowMs()) {
    while (buffer.length > 0 && (buffer.length > maxBuffer || (ttlMs > 0 && now - buffer[0].ts > ttlMs))) {
      const removed = buffer.shift();
      if (removed && removed.id > droppedBeforeId) {
        droppedBeforeId = removed.id;
      }
    }
  }

  function safeWrite(res, chunk) {
    if (!res || res.writableEnded || res.destroyed) {
      clients.delete(res);
      return false;
    }
    try {
      res.write(chunk);
      return true;
    } catch {
      clients.delete(res);
      return false;
    }
  }

  function emit(eventName, payload) {
    const now = nowMs();
    const id = nextId++;
    const frame = `id: ${id}\nevent: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
    const entry = { id, event: eventName, payload, ts: now, frame };
    buffer.push(entry);
    prune(now);

    for (const res of Array.from(clients)) {
      safeWrite(res, frame);
    }
    return entry;
  }

  function detach(res) {
    clients.delete(res);
  }

  function attach(res, { lastEventId = undefined, snapshotBuilder } = {}) {
    const now = nowMs();
    prune(now);

    while (clients.size >= maxClients) {
      const oldest = clients.values().next().value;
      if (!oldest) break;
      clients.delete(oldest);
      try { oldest.end(); } catch {}
    }

    const latestId = nextId - 1;
    const rawId = lastEventId === undefined || lastEventId === null ? '' : String(lastEventId).trim();
    const parsedId = /^\d+$/.test(rawId) ? Number(rawId) : NaN;
    const hasValidId = Number.isInteger(parsedId) && parsedId >= 0;

    let replayed = 0;
    let sentSnapshot = false;

    const canReplay =
      hasValidId &&
      parsedId <= latestId &&
      parsedId >= droppedBeforeId &&
      (buffer.length > 0 || parsedId === latestId);

    if (canReplay) {
      const toReplay = buffer.filter((ev) => ev.id > parsedId);
      for (const ev of toReplay) {
        if (safeWrite(res, ev.frame)) {
          replayed += 1;
        }
      }
    } else {
      const snap = typeof snapshotBuilder === 'function' ? snapshotBuilder() : {};
      safeWrite(res, `id: ${latestId}\nevent: snapshot\ndata: ${JSON.stringify(snap)}\n\n`);
      sentSnapshot = true;
    }

    clients.add(res);
    return { replayed, sentSnapshot, latestId };
  }

  function ping() {
    if (clients.size === 0) return;
    for (const res of Array.from(clients)) {
      safeWrite(res, ': ping\n\n');
    }
  }

  function getStats() {
    prune(nowMs());
    return {
      clients: clients.size,
      buffered: buffer.length,
      latestId: nextId - 1,
      oldestId: buffer.length > 0 ? buffer[0].id : 0,
    };
  }

  return {
    emit,
    attach,
    detach,
    ping,
    getStats,
  };
}
