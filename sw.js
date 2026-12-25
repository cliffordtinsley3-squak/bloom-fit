// Offline support. Only handles same-origin GET requests; never touches anything else.
const CACHE = "fit-6e82849ffae5";
const ASSETS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/dm-mono-latin-400-normal-4GdczIuU.woff2",
  "./assets/dm-mono-latin-500-normal-DRMDZjhP.woff2",
  "./assets/dm-sans-latin-400-normal-CW0RaeGs.woff2",
  "./assets/dm-sans-latin-500-normal-B9HHJjqV.woff2",
  "./assets/index-bb3bc9a7.js",
  "./assets/playfair-display-latin-400-normal-CFtfchNt.woff2",
  "./assets/playfair-display-latin-700-normal-CuDiGg7c.woff2",
  "./assets/style-7b3829a2.css",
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
  "./assets/move-march-3aac36bc.svg",
  "./assets/thumb-march-ab548e1e.svg",
  "./assets/move-hipcirc-415c27ab.svg",
  "./assets/thumb-hipcirc-d9e41620.svg",
  "./assets/move-cat-b81b1210.svg",
  "./assets/thumb-cat-259c9eb9.svg",
  "./assets/move-squat-df522c02.svg",
  "./assets/thumb-squat-346d365b.svg",
  "./assets/move-glute-d8d16248.svg",
  "./assets/thumb-glute-27235057.svg",
  "./assets/move-sumo-c29c41c9.svg",
  "./assets/thumb-sumo-81816fba.svg",
  "./assets/move-lunge-f54c2beb.svg",
  "./assets/thumb-lunge-9d95780d.svg",
  "./assets/move-donkey-2920fe75.svg",
  "./assets/thumb-donkey-654277a5.svg",
  "./assets/move-clamshell-b7580d45.svg",
  "./assets/thumb-clamshell-c1ccffa8.svg",
  "./assets/move-hipthrust-8363b13c.svg",
  "./assets/thumb-hipthrust-f75bfe9e.svg",
  "./assets/move-calf-2f31ae03.svg",
  "./assets/thumb-calf-818b14e6.svg",
  "./assets/move-plank-1fa10949.svg",
  "./assets/thumb-plank-caa52783.svg",
  "./assets/move-deadbug-09316284.svg",
  "./assets/thumb-deadbug-ca663986.svg",
  "./assets/move-bicycle-23e0f7e4.svg",
  "./assets/thumb-bicycle-fc933acb.svg",
  "./assets/move-legraise-af38e17d.svg",
  "./assets/thumb-legraise-5d40581c.svg",
  "./assets/move-kneepush-5bde5cc9.svg",
  "./assets/thumb-kneepush-aa606f3e.svg",
  "./assets/move-wallpush-ed08ece8.svg",
  "./assets/thumb-wallpush-51863d88.svg",
  "./assets/move-tricep-ac6cd748.svg",
  "./assets/thumb-tricep-7b8b21b2.svg",
  "./assets/move-pidgeon-9886bffc.svg",
  "./assets/thumb-pidgeon-635e658e.svg",
  "./assets/move-hamstring-6472153c.svg",
  "./assets/thumb-hamstring-1060fd86.svg",
  "./assets/move-childpose-a76387f3.svg",
  "./assets/thumb-childpose-04707af4.svg",
  "./assets/move-hipflex-db013772.svg",
  "./assets/thumb-hipflex-08fd6033.svg",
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
