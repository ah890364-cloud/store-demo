/* توتة كيدز — service worker: الصفحة والصور الأساسية تشتغل أوفلاين */
const CACHE = 'tote-kids-v2';

const CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './images/hero.webp',
  './images/promo.webp',
  './images/p01.webp',
  './images/p08.webp',
  './images/p12.webp',
  './images/p14.webp',
  './images/p38.webp',
  './images/p40.webp',
  './images/p47.webp',
  './images/p57.webp',
  './images/p59.webp',
  './images/p62.webp',
  './images/p63.webp',
  './images/p73.webp',
  './images/p76.webp',
  './images/p78.webp',
  './images/p80.webp',
  './images/life6.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) => {
      // add one by one so a single missing file never breaks the install
      return Promise.all(CORE.map((url) =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
      ));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // fonts etc. go to the network

  // pages: network first, fall back to the cached shell
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // assets: cache first, then network (and keep what we fetch)
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
