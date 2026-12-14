// Oflayn üçün service worker. Fayl dəyişəndə VERSION-u artır.
const VERSION = 'v1.0.0';
const CACHE = `idman-qida-${VERSION}`;
const FILES = [
  './',
  './index.html',
  './app.css',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './js/app.js',
  './js/core/importers.js',
  './js/core/kegel.js',
  './js/core/nutrition.js',
  './js/core/schedule.js',
  './js/core/store.js',
  './js/core/workout.js',
  './js/ui/dom.js',
  './js/ui/figure.js',
  './js/ui/gym.js',
  './js/ui/kegel.js',
  './js/ui/settings.js',
  './js/ui/today.js',
  './js/ui/week.js',
  './data/exercises.js',
  './data/foods.js',
  './data/sampleday.js',
  './data/targets.js',
  './data/templates.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('idman-qida-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Keş birinci: oflayn həmişə açılır. Yeni versiya yeni VERSION ilə gəlir.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => {
    if (hit) return hit;
    return fetch(req).then((res) => {
      if (res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
  }));
});
