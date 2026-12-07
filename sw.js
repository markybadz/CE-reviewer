// Offline support. The cache name follows APP_VERSION, so bumping version.js ships an update.
importScripts("version.js");
const CACHE = "ce-reviewer-" + self.APP_VERSION;
const SHELL = [
  "./", "index.html", "styles.css", "app.js", "version.js",
  "data/questions.js", "data/questions-web.js", "data/generators.js", "data/notes.js", "data/notes-view.js", "data/references.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
];

self.addEventListener("install", (e) => {
  // Fetch fresh copies (bypass the HTTP cache) so the new version is complete.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))));
  // Do not skipWaiting here: the page shows "Update available" and the user chooses when to switch.
});

self.addEventListener("message", (e) => {
  if (e.data === "skipWaiting") self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("ce-reviewer-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.endsWith(".pdf")) return;
  // Serve from cache, refresh the cached copy in the background (new questions show up on the next open).
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => {
    const net = fetch(e.request).then((res) => { if (res.ok) c.put(e.request, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
