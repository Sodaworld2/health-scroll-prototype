// Health Scroll offline copy (2026-12-28: "when I turn off the wifi what happens?" → it should still open).
// Only registered inside the iPhone/iPad app (index.html, end). Keeps the whole app on the phone, so Health Scroll
// opens and works with no internet. Same web address as online, so coins and time (localStorage) stay the same.
//
// files.json lists every file with a short hash (tools/bump-prototype.sh writes it, and stamps BUILD below).
// A new build only downloads the files whose hash changed; the rest are copied from the old copy.
const BUILD = '20261228114113';
const CACHE = 'hs-' + BUILD, FONTS = 'hs-fonts';
const BASE = new URL('./', self.location).href;                 // …/health-scroll-prototype/
const META = BASE + '__files.json';                               // the list this copy was made from

async function precache() {
  const list = await (await fetch(`files.json?v=${BUILD}`, { cache: 'reload' })).json();
  const cache = await caches.open(CACHE);
  const olds = (await caches.keys()).filter((k) => k.startsWith('hs-') && k !== CACHE && k !== FONTS);
  let old = null, oldList = {};
  for (const k of olds) { const c = await caches.open(k), m = await c.match(META); if (m) { old = c; oldList = await m.json(); break; } }
  const paths = Object.keys(list);
  let i = 0;
  const worker = async () => {
    while (i < paths.length) {
      const p = paths[i++], url = BASE + p;
      if (await cache.match(url)) continue;                                   // got it already (an earlier try of this build)
      const same = old && oldList[p] === list[p] && await old.match(url);
      if (same) { await cache.put(url, same); continue; }
      const res = await fetch(`${p}?v=${list[p]}`, { cache: 'reload' });
      if (!res.ok) throw new Error(p + ' ' + res.status);
      await cache.put(url, res);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));                       // 6 downloads at a time
  await cache.put(META, new Response(JSON.stringify(list), { headers: { 'content-type': 'application/json' } }));
}

self.addEventListener('install', (e) => { e.waitUntil(precache().then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('hs-') && k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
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
      const res = await fetch(r);                                               // not in the copy (yet): online only
      if (res.ok && !p.startsWith('vendor/')) c.put(key, res.clone());
      return res;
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
