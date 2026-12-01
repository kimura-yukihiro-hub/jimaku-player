// Network-only service worker: makes the app installable (and a share target on Android)
// without caching anything, so updates always arrive. Only page navigations are handled.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><p style='font-family:sans-serif;padding:24px'>インターネットにつながっていません。つながってから開き直してください。</p>",
    { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
