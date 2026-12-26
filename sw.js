/* KisanSaathi Phase 3 — Offline Service Worker (complete app shell!) */
const CACHE_NAME = 'kisansaathi-v3';
const CORE_ASSETS = [
  './', './index.html', './manifest.json',
  './css/tokens.css', './css/animations.css', './css/app.css',
  './js/data/states.js', './js/data/districts.js', './js/data/services.js', './js/data/i18n.js',
  './js/data/crops.js', './js/data/mandi.js', './js/data/schemes.js', './js/data/legal.js',
  './js/lib/state.js', './js/lib/calculators.js', './js/lib/journal.js', './js/lib/mandiAdapter.js',
  './js/lib/community.js', './js/lib/bhashiniAdapter.js', './js/lib/voice.js', './js/lib/voiceRouter.js',
  './js/lib/weather.js', './js/lib/visionAdapter.js',
  './js/views/welcome.js', './js/views/home.js', './js/views/crops.js', './js/views/scan.js',
  './js/views/mandi.js', './js/views/loans.js', './js/views/schemes.js', './js/views/legal.js',
  './js/app.js',
  './assets/images/welcome-farm.jpg', './assets/images/tile-crop.jpg', './assets/images/tile-scan.jpg',
  './assets/images/tile-mandi.jpg', './assets/images/tile-loan.jpg', './assets/images/tile-schemes.jpg',
  './assets/images/tile-legal.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const net = fetch(e.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
