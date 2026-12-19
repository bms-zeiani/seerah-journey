// Service worker (v22): works offline, but always tries the network first so updates show up straight away.
const CACHE = "seerah-v22";
const FILES = ["./", "ayahs.js", "card.js", "data/episodes.json", "data/flags.json", "data/map.json", "data/pack-0.bin", "data/pack-1.bin", "data/pack-2.bin", "data/pack-3.bin", "data/pack.json", "data/people.json", "data/timeline.json", "family.js", "famviews.js", "fonts/OFL.txt", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-500-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/inter-latin-700-normal.woff2", "fonts/inter-latin-800-normal.woff2", "fonts/noto-naskh-arabic-arabic-400-normal.woff2", "fonts/noto-naskh-arabic-arabic-700-normal.woff2", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/icon.svg", "images/badr-dunes.jpg", "images/badr.jpg", "images/bani-sad.jpg", "images/desert.jpg", "images/hijaz.jpg", "images/hira.jpg", "images/jerusalem.jpg", "images/madinah.jpg", "images/quba.jpg", "images/taif.jpg", "images/thawr.jpg", "images/uhud.jpg", "index.html", "j.css", "jdata.js", "jmap.js", "journey.js", "jquiz.js", "kin.js", "lineage.js", "manifest.webmanifest", "model.js", "nasab.js", "photos.js", "quizbank.js", "ref.css", "sources.js", "store.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
