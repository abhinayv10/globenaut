// Offline support. App code: network first (so updates arrive), cache as fallback.
// Flags, fonts, icons and libraries: cache first (they never change).
const CACHE = "globenaut-v1";
const CORE = [
  "./", "index.html", "styles.css", "manifest.webmanifest",
  "js/world.js", "js/data-core.js", "js/data-europe.js", "js/data-asia.js", "js/data-africa.js", "js/data-americas-oceania.js",
  "js/data-capitals.js", "js/hints-europe.js", "js/hints-asia.js", "js/hints-africa.js", "js/hints-americas-oceania.js", "js/sync.js", "js/globe.js", "js/app.js",
  "vendor/d3.min.js", "vendor/topojson-client.min.js",
  "fonts/vt323-latin.woff2", "fonts/vt323-ext.woff2", "fonts/plex-400.woff2", "fonts/plex-400-ext.woff2",
  "fonts/plex-500.woff2", "fonts/plex-500-ext.woff2", "fonts/plex-600.woff2", "fonts/plex-600-ext.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/favicon-32.png",
];
const FLAGS = "ad ae af ag al am ao ar at au az ba bb bd be bf bg bh bi bj bn bo br bs bt bw by bz ca cd cf cg ch ci cl cm cn co cr cu cv cy cz de dj dk dm do dz ec ee eg er es et fi fj fm fr ga gb gd ge gh gm gn gq gr gt gw gy hn hr ht hu id ie il in iq ir is it jm jo jp ke kg kh ki km kn kp kr kw kz la lb lc li lk lr ls lt lu lv ly ma mc md me mg mh mk ml mm mn mr mt mu mv mw mx my mz na ne ng ni nl no np nr nz om pa pe pg ph pk pl ps pt pw py qa ro rs ru rw sa sb sc sd se sg si sk sl sm sn so sr ss st sv sy sz td tg th tj tl tm tn to tr tt tv tw tz ua ug us uy uz va vc ve vn vu ws xk ye za zm zw".split(" ").map((c) => `flags/${c}.svg`);

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    await c.addAll(CORE);
    await Promise.allSettled(FLAGS.map((f) => c.add(f)));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
const STATIC = /\/(flags|fonts|icons|vendor)\//;
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (STATIC.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })));
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await Promise.race([fetch(req, { cache: "no-cache" }), new Promise((_, rej) => setTimeout(() => rej(new Error("slow")), 4000))]);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(req, { ignoreSearch: true })) || (req.mode === "navigate" ? cache.match("index.html") : Response.error());
    }
  })());
});
