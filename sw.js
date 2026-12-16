// Yerima Prep service worker: keeps the app working offline
const CACHE = "yerima-prep-v32";

const FILES = [
  "./", "index.html", "welcome.html", "topics.html", "question.html",
  "solution.html", "result.html", "progress.html", "me.html",
  "style.css", "questions.js", "nav.js", "manifest.json",
  "logo.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png"
];

// 1. INSTALL: save every app file on the phone
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(FILES);
    })
  );
  self.skipWaiting();
});

// 2. ACTIVATE: delete old saved versions
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names.filter(function (name) { return name !== CACHE; })
             .map(function (name) { return caches.delete(name); })
      );
    })
  );
  self.clients.claim();
});

// 3. FETCH: answer from the saved copy, and refresh it from the internet when possible
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (saved) {
      const fromInternet = fetch(event.request)
        .then(function (response) {
          if (response.ok || response.type === "opaque") {
            const copy = response.clone();
            caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
          }
          return response;
        })
        .catch(function () { return saved; });

      return saved || fromInternet;
    })
  );
});