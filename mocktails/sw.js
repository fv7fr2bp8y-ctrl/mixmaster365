const CACHE_NAME = 'mock365-v16';
// Recipe photos live apart, so a new version does not throw them away (see saveAllPhotos)
const PHOTO_CACHE = 'mock365-photos';
const STATIC = [
  '/mocktails/',
  '/mocktails/index.html',
  '/mocktails/data.js',
  '/mocktails/plan31.js',
  '/mocktails/manifest.json',
  '/mocktails/icon-192.png',
  '/mocktails/icon-512.png',
  '/mocktails/icon-header.png',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Gelasio:wght@600;700&family=Inter:wght@400;500;600;700&display=swap'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      // One asset at a time on purpose: cache.addAll() is all-or-nothing, so a single
      // flaky CDN response left the whole cache empty and offline silently never worked.
      Promise.allSettled(STATIC.map(async url => {
        if (!url.startsWith('http')) return cache.add(url);
        // Third-party answers no-cors with an opaque response, which cache.add()
        // rejects — cache.put() accepts it, so offline keeps its styling.
        const request = new Request(url, { mode: 'no-cors' });
        return cache.put(request, await fetch(request));
      }))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mock365-')&&k!==CACHE_NAME&&k!==PHOTO_CACHE).map(k=>caches.delete(k))))); self.clients.claim(); });

self.addEventListener('fetch', e => {
  const u=new URL(e.request.url);
  if (u.hostname.includes('googleapis.com')||u.hostname.includes('script.google.com')||u.hostname.includes('drive.google.com')||u.hostname.includes('googleusercontent.com')) {
    e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))); return;
  }
  e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{ if(r&&r.status===200){const cl=r.clone();caches.open(u.pathname.startsWith('/mocktails/img/')?PHOTO_CACHE:CACHE_NAME).then(x=>x.put(e.request,cl));} return r;}).catch(()=>e.request.mode==='navigate'?caches.match('/mocktails/index.html'):Response.error())));
});
