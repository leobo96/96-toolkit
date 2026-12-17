// Inline this in a page that stores answers. It returns the hosted `db` when the artifact host provides one,
// else a local one served by scripts/local-db-server.py (page opened at http://127.0.0.1:<port>/<slug>/index.html),
// else null (render the page and keep the copy button). Same calls either way: doc(path).get/set/delete/onSnapshot,
// collection(name).get/onSnapshot/doc(id). Snapshots carry exists, id, data(), docs, empty, metadata.fromCache.
async function openDb() {
  try { const hosted = window.claude && (await window.claude.use("db")); if (hosted) return hosted; } catch (e) {}
  if (location.hostname !== "127.0.0.1" || !/^\/[^/]+\//.test(location.pathname)) return null;
  const base = "/" + location.pathname.split("/")[1] + "/_db/";
  const call = async (method, path, body) => {
    const r = await fetch(base + path, { method, headers: { "X-Local-Db": "1", ...(body ? { "Content-Type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined, cache: "no-store" });
    if (!r.ok) throw new Error("db " + r.status);
    return r.json();
  };
  const docSnap = (id, j) => ({ id, exists: !!j.exists, data: () => (j.exists ? Object.freeze({ ...j.data }) : undefined), metadata: { fromCache: false } });
  const listSnap = (j) => { const docs = j.docs.map((d) => docSnap(d.id, { exists: true, data: d.data })); return { docs, empty: docs.length === 0, metadata: { fromCache: false } }; };
  const watch = (read, cb, onError) => {
    let last = null, stopped = false;
    const tick = async () => {
      if (stopped) return;
      try { const j = await read(); const s = JSON.stringify(j); if (s !== last) { last = s; cb(j); } } catch (e) { if (onError) onError(e); }
      if (!stopped) setTimeout(tick, 2000);
    };
    tick();
    return () => { stopped = true; };
  };
  const doc = (path) => { const [c, id] = path.split("/"); return {
    id, get: async () => docSnap(id, await call("GET", c + "/" + id)),
    set: (data) => call("PUT", c + "/" + id, data), delete: () => call("DELETE", c + "/" + id),
    onSnapshot: (cb, err) => watch(() => call("GET", c + "/" + id), (j) => cb(docSnap(id, j)), err) }; };
  const collection = (c) => ({
    get: async () => listSnap(await call("GET", c)), doc: (id) => doc(c + "/" + id),
    onSnapshot: (cb, err) => watch(() => call("GET", c), (j) => cb(listSnap(j)), err) });
  return { doc, collection };
}
