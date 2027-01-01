// Pharmacy Platform — Smart Hybrid Offline Service Worker (v2.1 - Instant Updates)
// - Network-first with `cache: 'no-cache'` for index.html, courses.js, and manifest.json
//   so GitHub Pages updates appear immediately once deployed (bypassing 10-min HTTP cache).
// - Single unified offline cache to prevent stale version collisions.
// - Skips external links (YouTube / Google Drive / Google Forms) and admin.html.

const CACHE_PREFIX = 'pharmacy-platform-';
const CACHE_NAME = 'pharmacy-platform-offline-v2';

function loadCatalogData() {
  try {
    importScripts('./courses.js');
    if (self.PLATFORM_DATA) return self.PLATFORM_DATA;
  } catch (e) {
    // Fallback if courses.js could not be imported during install
  }
  return {
    version: 'v2.0',
    coreAssets: [
      './',
      './index.html',
      './courses.js',
      './manifest.json',
      './banner.jpg',
      './icon-192.png',
      './icon-512.png',
      './pharma_p1.js',
      './pharma_p2.js'
    ],
    courses: []
  };
}

function isLocalCacheableUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (/^(https?:|mailto:|tel:|javascript:|data:|blob:|#)/i.test(trimmed)) return false;
  if (/admin\.html$/i.test(trimmed) || /sw\.js$/i.test(trimmed)) return false;
  return true;
}

function normalizeLocalUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  if (trimmed === './' || trimmed === '/') return './';
  return trimmed.startsWith('./') ? trimmed : './' + trimmed.replace(/^\/+/, '');
}

function collectLocalAssets(data) {
  const set = new Set([
    './',
    './index.html',
    './courses.js',
    './manifest.json',
    './banner.jpg',
    './icon-192.png',
    './icon-512.png',
    './pharma_p1.js',
    './pharma_p2.js'
  ]);

  if (data && Array.isArray(data.coreAssets)) {
    data.coreAssets.forEach((u) => {
      if (isLocalCacheableUrl(u)) set.add(normalizeLocalUrl(u));
    });
  }

  if (data && Array.isArray(data.courses)) {
    data.courses.forEach((course) => {
      if (course.hidden) return;
      if (!Array.isArray(course.items)) return;
      course.items.forEach((item) => {
        if (item.hidden) return;
        if (!item.isExternal && isLocalCacheableUrl(item.url)) {
          set.add(normalizeLocalUrl(item.url));
        }
        if (Array.isArray(item.extraFiles)) {
          item.extraFiles.forEach((extra) => {
            if (isLocalCacheableUrl(extra)) set.add(normalizeLocalUrl(extra));
          });
        }
      });
    });
  }

  return Array.from(set);
}

async function cacheUrlsSafely(urls, onProgress) {
  const cache = await caches.open(CACHE_NAME);
  const validUrls = Array.from(new Set(urls.filter(isLocalCacheableUrl).map(normalizeLocalUrl)));
  let done = 0;
  let failed = 0;
  const total = validUrls.length;

  for (const url of validUrls) {
    try {
      const req = new Request(url, { cache: 'reload' });
      const res = await fetch(req);
      if (res && res.ok) {
        await cache.put(url, res.clone());
        done++;
      } else {
        failed++;
      }
    } catch (err) {
      failed++;
    }
    if (onProgress) onProgress(done, total, failed);
  }
  return { done, total, failed };
}

async function cleanupOldCaches() {
  const keys = await caches.keys();
  await Promise.all(
    keys
      .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
      .map((k) => caches.delete(k))
  );
}

self.addEventListener('install', (event) => {
  const data = loadCatalogData();
  const assets = collectLocalAssets(data);

  event.waitUntil(
    cacheUrlsSafely(assets).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    cleanupOldCaches().then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const msg = event.data;
  if (!msg || !msg.type) return;

  if (msg.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (msg.type === 'CACHE_ALL') {
    const targetVersion = msg.version || 'v2';
    const urls = Array.isArray(msg.urls) && msg.urls.length
      ? msg.urls
      : collectLocalAssets(loadCatalogData());

    event.waitUntil(
      (async () => {
        const result = await cacheUrlsSafely(urls, (done, total, failed) => {
          if (event.source) {
            event.source.postMessage({
              type: 'CACHE_PROGRESS',
              done,
              total,
              failed
            });
          }
        });

        await cleanupOldCaches();

        const clients = await self.clients.matchAll({ includeUncontrolled: true });
        clients.forEach((client) => {
          client.postMessage({
            type: 'CACHE_COMPLETE',
            done: result.done,
            total: result.total,
            failed: result.failed,
            version: targetVersion
          });
        });
      })()
    );
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // NEVER intercept external domains (YouTube, Google Drive, Google Forms, GitHub API, etc.)
  if (url.origin !== self.location.origin) return;

  // NEVER cache admin panel or service worker itself
  const pathname = url.pathname;
  if (/\/admin\.html$/i.test(pathname) || /\/sw\.js$/i.test(pathname)) return;

  const cleanUrl = url.origin + url.pathname;

  // Network-first with `cache: 'no-cache'` for core app shell & catalog
  // Ensures updates from GitHub Pages appear immediately once live (no 10-min HTTP cache wait)
  const isNetworkFirst =
    pathname.endsWith('/') ||
    /\/index\.html$/i.test(pathname) ||
    /\/courses\.js$/i.test(pathname) ||
    /\/manifest\.json$/i.test(pathname);

  if (isNetworkFirst) {
    event.respondWith(
      fetch(cleanUrl, { cache: 'no-cache' })
        .then((networkRes) => {
          if (networkRes && networkRes.ok) {
            const copy = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cleanUrl, copy));
          }
          return networkRes;
        })
        .catch(() =>
          caches.open(CACHE_NAME).then((cache) =>
            cache.match(cleanUrl, { ignoreSearch: true })
              .then((cached) => cached || cache.match('./index.html'))
          )
        )
    );
    return;
  }

  // Cache-first with background refresh (Stale-While-Revalidate) for exams, scripts, and media
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(request, { ignoreSearch: true }).then((cachedRes) => {
        const fetchPromise = fetch(request, { cache: 'no-cache' })
          .then((networkRes) => {
            if (networkRes && networkRes.ok) {
              cache.put(cleanUrl, networkRes.clone());
            }
            return networkRes;
          })
          .catch(() => cachedRes);

        return cachedRes || fetchPromise;
      })
    )
  );
});
