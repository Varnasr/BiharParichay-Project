const CACHE_NAME = 'bihar-parichay-v11';

// The page cannot work offline without these, so the install fails if one is missing.
const ASSETS = [
  '/',
  '/index.html',
  '/js/dyslexia-font.js',
  '/vendor/chart.umd.min.js',
  '/vendor/d3.min.js',
  '/vendor/d3-sankey.min.js',
  '/vendor/leaflet.js',
  '/vendor/leaflet.css'
];

// Fetched if it answers. A slow font server must not stop the install.
const OPTIONAL = [
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Newsreader:wght@300;400;500;600;700&family=Noto+Serif+Devanagari:wght@400;700&family=JetBrains+Mono:wght@400;500&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(ASSETS).then(() =>
        Promise.allSettled(OPTIONAL.map(url => cache.add(url)))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Network-first for HTML, cache-first for assets
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('/index.html'))
    );
  } else {
    event.respondWith(
      caches.match(event.request).then(cached => cached || fetch(event.request))
    );
  }
});
