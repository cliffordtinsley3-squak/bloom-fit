// Offline support. Only handles same-origin GET requests; never touches anything else.
const CACHE = "fit-a769019435d6";
const ASSETS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/dm-mono-latin-400-normal-4GdczIuU.woff2",
  "./assets/dm-mono-latin-500-normal-DRMDZjhP.woff2",
  "./assets/dm-sans-latin-400-normal-CW0RaeGs.woff2",
  "./assets/dm-sans-latin-500-normal-B9HHJjqV.woff2",
  "./assets/index-BTAx_H4F.js",
  "./assets/playfair-display-latin-400-normal-CFtfchNt.woff2",
  "./assets/playfair-display-latin-700-normal-CuDiGg7c.woff2",
  "./assets/style-D-C-7cFc.css",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("fit-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    // Try the network briefly so updates arrive, then fall back to the saved copy.
    e.respondWith(
      Promise.race([
        fetch(req),
        new Promise((_, rej) => setTimeout(() => rej(new Error("slow")), 3000)),
      ]).catch(() => caches.match("./index.html"))
    );
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
