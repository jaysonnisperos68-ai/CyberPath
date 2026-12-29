const CACHE_NAME = "cyberpath-v18";
const CORE_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./lessons/networking.js",
  "./lessons/linux.js",
  "./lessons/security-operations.js",
  "./lessons/red-blue.js",
  "./lessons/scripting.js",
  "./lessons/packet-analysis.js",
  "./data/terminal-commands.js",
  "./data/cmd-commands.js",
  "./data/powershell-commands.js",
  "./data/redhat-commands.js",
  "./js/core.js",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match(event.request).then(cached => cached || caches.match("./index.html")))
  );
});
