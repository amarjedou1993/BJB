// BJB service worker: when a page cannot load because there is no connection, show the
// offline page (kept here on the first visit) instead of the browser's error.
const CACHE = "bjb-offline-v1";
const PAGES = ["/fr/offline", "/ar/offline", "/en/offline"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PAGES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(
    fetch(e.request).catch(async () => {
      const lang = new URL(e.request.url).pathname.split("/")[1];
      const page = PAGES.find((p) => p.startsWith(`/${lang}/`)) ?? PAGES[0];
      return (await caches.match(page)) ?? Response.error();
    }),
  );
});
