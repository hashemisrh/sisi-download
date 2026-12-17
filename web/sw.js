const scope = new URL(self.registration.scope);
const prefix = "sisi-pwa:" + scope.pathname + ":";
const cacheName = prefix + "0.5.17-1";
const shell = new Set([
  "index.html", "chat.js", "stickers.png", "i18n.js", "manifest.webmanifest",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"
].map(path => new URL(path, scope).href));
const start = new URL("index.html", scope).href;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...shell])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys
      .filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const isStart = request.mode === "navigate" &&
    (url.pathname === scope.pathname || url.pathname === new URL(start).pathname) &&
    url.origin === scope.origin;
  const asset = isStart ? start : url.href;
  if (!shell.has(asset)) return;

  event.respondWith(caches.open(cacheName).then(async cache => {
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        await cache.put(asset, response.clone()).catch(() => {});
      }
      return response;
    } catch {
      return (await cache.match(asset)) || Response.error();
    }
  }));
});
