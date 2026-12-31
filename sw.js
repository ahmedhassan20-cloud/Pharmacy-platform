/* Pharmacy Platform — Zero-Dependency Offline Service Worker */
try {
  importScripts("./courses.js");
} catch (e) {}

const APP_VERSION = self.PHARMACY_APP_VERSION || "v1.1";
const CACHE_NAME = "pharmacy-platform-cache-" + APP_VERSION;

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./courses.js",
  "./manifest.json",
  "./banner.jpg",
  "./icon-192.png",
  "./icon-512.png",
  "./pharma_p1.js",
  "./pharma_p2.js"
];

function getCourseFiles() {
  const list = [];
  const courses = Array.isArray(self.PHARMACY_COURSES) ? self.PHARMACY_COURSES : [];
  courses.forEach(function (c) {
    if (c && Array.isArray(c.items)) {
      c.items.forEach(function (item) {
        if (item && item.file) {
          list.push(item.file.startsWith("./") ? item.file : "./" + item.file);
        }
      });
    }
  });
  return list;
}

async function cacheAllAssetsResilient() {
  const cache = await caches.open(CACHE_NAME);
  const allUrls = Array.from(new Set(CORE_ASSETS.concat(getCourseFiles())));
  let cachedCount = 0;
  await Promise.allSettled(
    allUrls.map(async function (url) {
      try {
        const req = new Request(url, { cache: "no-cache" });
        const res = await fetch(req);
        if (res && res.ok) {
          await cache.put(url, res.clone());
          cachedCount++;
        }
      } catch (err) {}
    })
  );
  return { cachedCount: cachedCount, totalCount: allUrls.length };
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    cacheAllAssetsResilient().then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          if (k.startsWith("pharmacy-platform-cache-") && k !== CACHE_NAME) {
            return caches.delete(k);
          }
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("message", function (event) {
  if (!event.data) return;
  if (event.data.type === "CACHE_ALL_NOW") {
    event.waitUntil(
      cacheAllAssetsResilient().then(function (stats) {
        if (event.source && event.source.postMessage) {
          event.source.postMessage({ type: "CACHE_ALL_DONE", stats: stats, version: APP_VERSION });
        }
      })
    );
  }
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isImage = /\.(png|jpg|jpeg|webp|svg|ico)$/i.test(url.pathname);

  if (isImage) {
    // Cache-First for images (instant banner & icon offline)
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
          }
          return res;
        }).catch(function () {
          return cached;
        });
      })
    );
    return;
  }

  // Network-First with Instant Cache Fallback for HTML, JS, JSON
  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        if (req.mode === "navigate") {
          return caches.match("./index.html");
        }
      });
    })
  );
});
