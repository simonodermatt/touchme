const CACHE_NAME = 'touchme-ep133-v5';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './src/app.js',
  './src/i18n.js',
  './src/pwa.js',
  './src/midi-core.js',
  './src/midi-bridge-ui.js',
  './src/wav-zip.js',
  './src/audio-analyzer.js',
  './src/usb-audio-core.js',
  './src/sample-slicer-ui.js',
  './src/guide-content.js',
  './src/guide-ui.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Externe Origins (z. B. teenage.engineering) unangetastet lassen
  if (url.origin !== self.location.origin) return;

  event.respondWith(staleWhileRevalidate(event, request));
});

async function staleWhileRevalidate(event, request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then(async (response) => {
      if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
        await cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    event.waitUntil(networkPromise);
    return cached;
  }

  const networkResponse = await networkPromise;
  if (networkResponse) {
    return networkResponse;
  }

  if (request.mode === 'navigate') {
    const fallback = await cache.match('./index.html');
    if (fallback) return fallback;
  }

  return new Response('Offline', { status: 503, statusText: 'Offline' });
}

async function responsesDiffer(oldRes, newRes) {
  if (!oldRes) return true;

  const oldEtag = oldRes.headers.get('etag');
  const newEtag = newRes.headers.get('etag');
  if (oldEtag && newEtag) {
    return oldEtag !== newEtag;
  }

  const oldMod = oldRes.headers.get('last-modified');
  const newMod = newRes.headers.get('last-modified');
  if (oldMod && newMod && oldMod !== newMod) {
    return true;
  }

  const [oldBuf, newBuf] = await Promise.all([
    oldRes.clone().arrayBuffer(),
    newRes.clone().arrayBuffer()
  ]);

  if (oldBuf.byteLength !== newBuf.byteLength) {
    return true;
  }

  const a = new Uint8Array(oldBuf);
  const b = new Uint8Array(newBuf);
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return true;
  }
  return false;
}

async function refreshPrecache() {
  const cache = await caches.open(CACHE_NAME);
  let updated = false;

  await Promise.all(
    PRECACHE_ASSETS.map(async (assetUrl) => {
      try {
        const freshRes = await fetch(assetUrl, { cache: 'reload' });
        if (!freshRes || !freshRes.ok) return;

        const existingRes = await cache.match(assetUrl);
        const changed = await responsesDiffer(existingRes, freshRes);
        if (changed) {
          updated = true;
        }
        await cache.put(assetUrl, freshRes.clone());
      } catch {
        // Offline oder einzelner Asset-Fetch fehlgeschlagen -> bestehenden Cache behalten
      }
    })
  );

  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const client of clients) {
    client.postMessage({ type: 'CACHE_REFRESHED', updated });
  }
}

self.addEventListener('message', (event) => {
  if (!event.data || typeof event.data !== 'object') return;
  if (event.data.type === 'REFRESH_CACHE') {
    event.waitUntil(refreshPrecache());
  }
});
