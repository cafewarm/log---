// Bump VERSION on every change to index.html → users see "New version · Reload".
// Only the app's own files are cached. Journal data never passes through here: it lives encrypted in IndexedDB.
const VERSION = 'v1';
const CACHE = 'journal-' + VERSION;
const CORE = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-512.png',
  './fonts/figtree-latin-400-normal.woff2', './fonts/figtree-latin-600-normal.woff2', './fonts/figtree-latin-700-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'reload'}))))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('journal-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('./', {cacheName: CACHE}).then(h => h || fetch(r))); return; }
  e.respondWith(caches.match(r, {ignoreSearch: true, cacheName: CACHE}).then(h => h || fetch(r)));
});
