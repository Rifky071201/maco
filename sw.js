/* Menyimpan tampilan MACO agar cepat terbuka. Versi terbaru dari GitHub selalu didahulukan.
   Data outsale tidak disimpan di sini. */
var NAMA = 'maco-1';
self.addEventListener('install', function (e) { e.waitUntil(caches.open(NAMA).then(function (c) { return c.addAll(['./', 'manifest.json', 'icon-192.png']); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('maco-') === 0 && n !== NAMA; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r.ok) { var s = r.clone(); e.waitUntil(caches.open(NAMA).then(function (c) { return c.put(e.request, s); })); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || Response.error(); }); }));
});
