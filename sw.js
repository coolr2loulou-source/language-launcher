const CACHE_NAME = "linguavault-v8";
const ASSETS = ["./", "./index.html", "./japanese.html", "./latin.html", "./spanish.html", "./manifest.json", "./assets/lofi-sunset.mp3", "./assets/lofi-japanese.mp3", "./assets/lofi-latin.mp3", "./assets/lofi-spanish.mp3", "./assets/lofi-cover.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request)).catch(() => caches.match("./index.html"))
  );
});
