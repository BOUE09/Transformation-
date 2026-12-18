/* Service worker de Torrents d'Amour.
   - Garde l'application (page, icônes, bibliothèques) sur le téléphone pour un démarrage rapide.
   - Ne met JAMAIS en cache les données de la base (Firestore) : elles viennent toujours du serveur.
   Pour forcer la mise à jour chez tous les membres, changez la VERSION ci-dessous. */
const VERSION = 'tda-2026-12-18';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Données de la base : toujours en direct
  if (/firestore\.googleapis\.com|firebaseio\.com|identitytoolkit|securetoken/.test(url.hostname)) return;
  // Page : réseau d'abord (pour recevoir les mises à jour), sinon la copie gardée
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', cp)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Bibliothèques et polices : la copie gardée d'abord, mise à jour en arrière-plan
  const lib = /cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com/.test(url.hostname);
  if (lib || url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
