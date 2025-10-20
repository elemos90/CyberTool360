// public/sw.js
const CACHE_STATIC = 'ct360-static-v1';
const CACHE_DYNAMIC = 'ct360-dyn-v1';
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_STATIC).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => ![CACHE_STATIC, CACHE_DYNAMIC].includes(k))
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Prioriza rede para APIs/JSON
  const isAPI = url.pathname.startsWith('/api') || req.headers.get('accept')?.includes('application/json');
  if (isAPI) {
    event.respondWith(networkFirst(req));
    return;
  }

  // Cache-first para assets estáticos
  if (req.method === 'GET') {
    event.respondWith(cacheFirst(req));
  }
});

async function cacheFirst(req) {
  const cache = await caches.open(CACHE_STATIC);
  const cached = await cache.match(req);
  if (cached) return cached;

  const fresh = await fetch(req);
  // apenas cacheia GETs válidos de mesmo domínio
  if (fresh.ok && new URL(req.url).origin === location.origin) {
    cache.put(req, fresh.clone());
  }
  return fresh;
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE_DYNAMIC);
  try {
    const fresh = await fetch(req);
    if (fresh.ok) cache.put(req, fresh.clone());
    return fresh;
  } catch (_) {
    const cached = await cache.match(req);
    if (cached) return cached;
    return new Response(JSON.stringify({ offline: true }), {
      headers: { 'Content-Type': 'application/json' },
      status: 503
    });
  }
}
