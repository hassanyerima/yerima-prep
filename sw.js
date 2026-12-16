// Yerima Prep service worker
// The build cell bumps the version below each time, so phones know there is an update.
const CACHE = "yerima-prep-v100";

const FILES = [
  "./", "./index.html", "./welcome.html", "./topics.html", "./question.html",
  "./solution.html", "./result.html", "./progress.html", "./me.html",
  "./style.css", "./nav.js", "./questions.js", "./manifest.json", "./logo.svg",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"
];

// 1. Install: save every file for offline use, and take over at once (no waiting)
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(FILES.map(f => cache.add(f).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

// 2. Activate: delete old saved versions and control open pages straight away
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 3. Fetch: try the internet first (newest files); if offline, use the saved copy
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok && new URL(event.request.url).origin === location.origin) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true })
        .then(hit => hit || caches.match("./index.html")))
  );
});
