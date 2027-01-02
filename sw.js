/* Bharat News Monitor - service worker.
   Network-first for everything on this site (so news.json and the page are ALWAYS fresh when online),
   with the last good copy as an offline fallback. Bump VER to force every phone to drop old caches. */
const VER = 'rk-news-sw-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const key = req => { const u = new URL(req.url); return u.origin + u.pathname; };   // ignore ?m=timestamp cache-busters

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VER).then(c => c.put(key(req), copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(key(req)).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
