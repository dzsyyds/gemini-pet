export function createAdapterRegistry(initialAdapters = []) {
  /** @type {Map<string, any>} */
  const adapters = new Map();

  function register(adapter) {
    if (!adapter || typeof adapter.id !== 'string' || !adapter.id.trim()) {
      throw new Error('Adapter must define a non-empty string id');
    }
    adapters.set(adapter.id.trim(), adapter);
  }

  for (const item of initialAdapters) {
    if (item) register(item);
  }

  function get(id) {
    return adapters.get(String(id || '').trim()) || null;
  }

  function list() {
    return Array.from(adapters.values()).map((a) => ({
      id: a.id,
      displayName: a.displayName || a.id,
    }));
  }

  function normalizeHook(adapterId, rawHook) {
    const adapter = get(adapterId);
    if (!adapter || typeof adapter.normalizeHook !== 'function') return null;
    return adapter.normalizeHook(rawHook);
  }

  return {
    register,
    get,
    list,
    normalizeHook,
  };
}
