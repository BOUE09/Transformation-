// TRANSFORMATION : service worker (hors ligne et mise à jour contrôlée)
// Les données ne sont pas dans le cache : elles restent dans le stockage du navigateur.
const VERSION = 'transformation-v44';
const COQUILLE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(COQUILLE); }));
});

// La nouvelle version n'est activée que lorsque l'utilisateur le demande.
self.addEventListener('message', function (e) {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (clés) {
        return Promise.all(clés.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // polices externes : réseau direct
  e.respondWith(
    fetch(e.request)
      .then(function (r) {
        var copie = r.clone();
        caches.open(VERSION).then(function (c) { c.put(e.request, copie); });
        return r;
      })
      .catch(function () {
        return caches.match(e.request).then(function (r) { return r || caches.match('./index.html'); });
      })
  );
});
