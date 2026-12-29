// Ia mereu ultima versiune de pe net, ca toți din cameră să aibă același joc; din cache doar dacă netul nu răspunde.
const CACHE = "ce-zice-asta-1";
const FILES = ["./", "style.css", "js/app.js", "js/game.js", "js/words.js", "js/net.js", "js/faces.js", "js/qrcode.mjs", "icon.svg", "fonts/paytone.woff2", "fonts/paytone-ext.woff2", "fonts/gabarito.woff2", "fonts/gabarito-ext.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ce-zice-asta-") && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit && e.request.destination === "font") return hit;
    const net = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    if (!hit) return net;
    return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(ok, 3000, hit))]);
  })());
});
