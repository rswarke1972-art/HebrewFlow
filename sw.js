const CACHE_NAME = "hebrewflow-v1";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./language.html",
  "./language.js",
  "./characters.html",
  "./characters.js",
  "./viewer.html",
  "./script.js",
  "./quiz.html",
  "./quiz.js",
  "./stories.html",
  "./stories.js",
  "./storyViewer.html",
  "./storyViewer.js",
  "./search.html",
  "./search.js",
  "./sentence.html",
  "./sentence.js",
  "./contact.html",
  "./contact.js",
  "./flashcards.html",
  "./flashcards.js",
  "./vocabulary.html",
  "./achievements.html",
  "./compare.html",
  "./style.css",
  "./config.js",
  "./progress.js",
  "./manifest.json",
  "./images/flag.png",
  "./images/logo.png",
  "./images/icon-192.png",
  "./images/icon-512.png",
  "./data/hebrew.json",
  "./data/yiddish.json",
  "./audio/hebrew.mp3",
  "./audio/yiddish.mp3"
];

// ===== INSTALL EVENT =====
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[Service Worker] Pre-caching offline assets");
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// ===== ACTIVATE EVENT =====
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("[Service Worker] Removing old cache:", key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// ===== FETCH EVENT =====
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);

  // Skip cross-origin requests, like EmailJS, cdn links, etc., except for basic matching
  if (url.origin !== self.location.origin) {
    // Stale-While-Revalidate for CDNs (like Noto Fonts or EmailJS minified scripts)
    e.respondWith(
      caches.match(e.request).then((cachedResponse) => {
        if (cachedResponse) {
          fetch(e.request).then((networkResponse) => {
            if (networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => cache.put(e.request, networkResponse));
            }
          }).catch(() => {});
          return cachedResponse;
        }
        return fetch(e.request);
      })
    );
    return;
  }

  // Audio and Images: Cache-First strategy (they are large and static)
  if (url.pathname.includes("/audio/") || url.pathname.includes("/images/")) {
    e.respondWith(
      caches.match(e.request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        
        return fetch(e.request).then((networkResponse) => {
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, networkResponse.clone());
            return networkResponse;
          });
        });
      })
    );
  } else {
    // HTML, CSS, JS, JSON: Stale-While-Revalidate (fast rendering with background caching updates)
    e.respondWith(
      caches.match(e.request).then((cachedResponse) => {
        const fetchPromise = fetch(e.request).then((networkResponse) => {
          if (networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(e.request, networkResponse.clone());
            });
          }
          return networkResponse;
        }).catch((err) => {
          console.warn("[Service Worker] Fetch failed, serving offline cache if available", err);
        });

        return cachedResponse || fetchPromise;
      })
    );
  }
});
