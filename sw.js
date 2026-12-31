// Lightweight Service Worker for flyagt: caches static data tiles & Sculta GLB landmarks
// so repeat opens on tablets and phones load almost instantaneously.
const CACHE = 'flyagt-v3';
const CORE = [
  '/',
  '/index.html',
  '/style.css',
  '/manifest.webmanifest',
  '/data/index.json',
  '/data/river.json',
  '/data/places.json',
  '/data/models/ujjayanta_palace.glb',
  '/data/models/ujjayanta_gate.glb',
  '/data/models/jagannath_bari.glb',
  '/data/models/kunjaban_palace.glb',
  '/data/models/capital_complex.glb',
  '/data/models/haora_bridge.glb',
  '/data/models/mbb_airport.glb',
  '/data/models/rabindra_bhavan.glb',
  '/data/models/astabal_stadium.glb',
  '/data/models/heritage_gate.glb',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/data/')) {
    e.respondWith(
      caches.match(e.request).then(
        (hit) =>
          hit ||
          fetch(e.request).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(e.request, copy));
            }
            return res;
          }),
      ),
    );
  }
});
