const CACHE_NAME = 'mixmaster-v20';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/data.js',
  '/qty.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Forum&family=Poiret+One&display=swap'
];

// Install — cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      // One asset at a time on purpose: cache.addAll() is all-or-nothing, so a single
      // flaky CDN response left the whole cache empty and offline silently never worked.
      Promise.allSettled(STATIC_ASSETS.map(async url => {
        if (!url.startsWith('http')) return cache.add(url);
        // Third-party (Tailwind, fonts) answers no-cors with an opaque response, which
        // cache.add() rejects — cache.put() accepts it, so offline keeps its styling.
        const request = new Request(url, { mode: 'no-cors' });
        return cache.put(request, await fetch(request));
      }))
    )
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('mixmaster-') && k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch — network first, fallback to cache
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Always network for Google APIs (cocktail data, Gemini)
  if (url.hostname.includes('googleapis.com') ||
      url.hostname.includes('script.google.com') ||
      url.hostname.includes('drive.google.com')) {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
    return;
  }

  // Cache first for static assets
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => caches.match('/index.html'));
    })
  );
});
