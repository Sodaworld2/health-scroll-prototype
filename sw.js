// Health Scroll offline copy (2026-12-28: "when I turn off the wifi what happens?" → it should still open).
// Only registered inside the iPhone/iPad app (index.html, end). Keeps the whole app on the phone, so Health Scroll
// opens and works with no internet. Same web address as online, so coins and time (localStorage) stay the same.
//
// files.json lists every file with a short hash (tools/bump-prototype.sh writes it, and stamps BUILD below).
// Installing a build only downloads the small core (the page + its scripts) plus what changed; files that didn't change
// are copied from the old copy. Everything else downloads in the background whenever the app is open ("warm"), and
// carries on where it stopped next time (iOS pauses it when the phone sleeps).
const BUILD = '20261231173025';
const CACHE = 'hs-' + BUILD, FONTS = 'hs-fonts';
const BASE = new URL('./', self.location).href;                 // …/health-scroll-prototype/
const META = BASE + '__files.json';                               // the list this copy was made from
const isCore = (p) => !p.includes('/') || p.startsWith('lib/');   // index.html, the scripts, lottie

async function getList(cache) {
  const m = cache && await cache.match(META);
  if (m) return m.json();
  return (await fetch(`files.json?v=${BUILD}`, { cache: 'reload' })).json();
}
// a file saved with its hash, so any later build can tell if it's still the same file
async function save(cache, p, hash) {
  const res = await fetch(`${p}?v=${hash}`, { cache: 'reload' });
  if (!res.ok) throw new Error(p + ' ' + res.status);
  const h = new Headers(res.headers); h.set('x-hs', hash); h.delete('vary');
  await cache.put(BASE + p, new Response(await res.blob(), { status: 200, headers: h }));
}
// fill this build's copy: copy unchanged files from older copies, download the rest (only the core when installing)
async function fill(list, installing, deadline = Infinity) {
  const cache = await caches.open(CACHE);
  const olds = [];
  for (const k of await caches.keys()) if (k.startsWith('hs-') && k !== CACHE && k !== FONTS) olds.push(await caches.open(k));
  const paths = Object.keys(list);
  let i = 0, failed = 0;
  const worker = async () => {
    while (i < paths.length && Date.now() < deadline) {   // iOS stops long jobs: do a bit, the page asks again
      const p = paths[i++], url = BASE + p, want = list[p];
      const have = await cache.match(url);
      if (have && have.headers.get('x-hs') === want) continue;
      let copied = false;
      for (const o of olds) { const r = await o.match(url); if (r && r.headers.get('x-hs') === want) { await cache.put(url, r); copied = true; break; } }
      if (copied || (installing && !isCore(p))) continue;
      try { await save(cache, p, want); } catch (e) { if (installing) throw e; failed++; }
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));                       // 6 at a time
  return failed + (paths.length - Math.min(i, paths.length));                 // 0 = this copy has everything
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const list = await getList(null);
    await fill(list, true);
    await (await caches.open(CACHE)).put(META, new Response(JSON.stringify(list), { headers: { 'content-type': 'application/json' } }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  // older copies stay until this one has everything (they still hold pictures to copy over)
  e.waitUntil(self.clients.claim());
});
let warming = null;
async function warm() {
  const cache = await caches.open(CACHE), list = await getList(cache);
  const failed = await fill(list, false, Date.now() + 25000);
  if (!failed) for (const k of await caches.keys()) if (k.startsWith('hs-') && k !== CACHE && k !== FONTS) await caches.delete(k);   // complete: drop the old copies
  return failed;
}
self.addEventListener('message', (e) => {
  if (e.data !== 'warm') return;
  warming ||= warm().catch(() => 1).finally(() => { warming = null; });
  e.waitUntil(warming.then((left) => e.source && e.source.postMessage(left ? 'hs-warm-more' : 'hs-warm-done')));
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === self.location.origin && u.href.startsWith(BASE)) {
    const p = u.pathname.slice(new URL(BASE).pathname.length);
    if (p === 'version.txt' || p === 'sw.js' || p === 'files.json') return;   // always the real, newest ones
    const key = r.mode === 'navigate' || p === '' ? BASE + 'index.html' : BASE + p;
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(key);
      if (hit) return hit;
      try { return await fetch(r); }                                           // not in the copy yet: from the internet
      catch (err) {                                                            // offline: an older copy may still have it
        for (const k of await caches.keys()) { if (!k.startsWith('hs-') || k === FONTS) continue; const o = await (await caches.open(k)).match(key); if (o) return o; }
        throw err;
      }
    }));
  } else if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {   // the Fredoka font, offline too
    e.respondWith(caches.open(FONTS).then(async (c) => {
      const hit = await c.match(r);
      if (hit) return hit;
      const res = await fetch(r);
      if (res.ok || res.type === 'opaque') c.put(r, res.clone());
      return res;
    }));
  }
});
