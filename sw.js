// Offline support. Only handles same-origin GET requests; never touches anything else.
const CACHE = "fit-0b0b7365f908";
const ASSETS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/dm-mono-latin-400-normal-4GdczIuU.woff2",
  "./assets/dm-mono-latin-500-normal-DRMDZjhP.woff2",
  "./assets/dm-sans-latin-400-normal-CW0RaeGs.woff2",
  "./assets/dm-sans-latin-500-normal-B9HHJjqV.woff2",
  "./assets/index-db06b418.js",
  "./assets/playfair-display-latin-400-normal-CFtfchNt.woff2",
  "./assets/playfair-display-latin-700-normal-CuDiGg7c.woff2",
  "./assets/style-0053503a.css",
  "./assets/easier-march-ebf91e66.svg",
  "./assets/easier-hipcirc-cefbf4f0.svg",
  "./assets/easier-cat-76a8327c.svg",
  "./assets/easier-squat-ecfe5265.svg",
  "./assets/easier-glute-42532eac.svg",
  "./assets/easier-sumo-4a1cd173.svg",
  "./assets/easier-lunge-728a0bf8.svg",
  "./assets/easier-donkey-513d3c19.svg",
  "./assets/easier-clamshell-37301413.svg",
  "./assets/easier-hipthrust-f0cddee9.svg",
  "./assets/easier-calf-bdb4026a.svg",
  "./assets/easier-plank-b8aca6a3.svg",
  "./assets/easier-deadbug-50a23b71.svg",
  "./assets/easier-bicycle-0f199baa.svg",
  "./assets/easier-legraise-cb4ef0f4.svg",
  "./assets/easier-kneepush-1a47accb.svg",
  "./assets/easier-wallpush-e56becd4.svg",
  "./assets/easier-tricep-aebea162.svg",
  "./assets/easier-pidgeon-54d571a4.svg",
  "./assets/easier-hamstring-a5cc2d4c.svg",
  "./assets/easier-childpose-5f425213.svg",
  "./assets/easier-hipflex-8701e3e3.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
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
