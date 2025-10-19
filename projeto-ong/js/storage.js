
export const Storage = (() => {
  const KEY = "ong_registros_v1";
  const _load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const _save = (list) => localStorage.setItem(KEY, JSON.stringify(list));
  const add = (registro) => { const list = _load(); const withId = { id: Date.now(), ...registro }; list.push(withId); _save(list); return withId; };
  const all = () => _load();
  const clear = () => _save([]);
  return { add, all, clear };
})();
