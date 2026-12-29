// Network first, cache as a fallback: the app opens offline with the last known tasks.
// The deploy script stamps CACHE. The archived app (archive/) has its own worker: this one leaves it alone.
const CACHE = 'radar-1798578148';
const SHELL = ['./', './icon-180.png','./manifest.webmanifest','./assets/index-BqPHntHJ.js','./assets/geist-BgDaEnEv.woff2','./assets/index-BQ5tJbbP.css','./favicon.svg','./icon-512.png']; // the deploy script adds the files of the build
const HOME = new URL('./', self.location).pathname;
// Take the whole app before the switch: the first visit and each release work offline at once. A failure keeps the old worker.
self.addEventListener('install', e =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener('activate', e =>
  e.waitUntil(
    (async () => {
      // tasks-stable-*: the cache of the app that lived here before. Offline, it would come back.
      for (const k of await caches.keys()) if (k !== CACHE && /^(radar-|tasks-stable-)/.test(k)) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith(HOME + 'archive/')) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        if (r.ok) {
          const copy = r.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
        }
        return r;
      })
      .catch(async () => {
        const c = await caches.open(CACHE);
        return (await c.match(e.request)) || (e.request.mode === 'navigate' && (await c.match(HOME))) || Response.error();
      }),
  );
});
