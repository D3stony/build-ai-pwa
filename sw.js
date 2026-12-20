const prefix = 'build-ai-pwa-';
const cacheName = prefix + 'f443628a1740343bc3f205a9c97b45e01a1b47000993b2508bf38c237ee8d1b5';
const files = ["index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "flutter_bootstrap.js", "main.dart.js", "sqflite_sw.js", "sqlite3.wasm", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "Roboto-OFL.txt", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/Roboto.ttf", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag"];
const root = self.registration.scope;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(files.map(file => new Request(new URL(file, root), {cache: 'reload'})))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(root)) return;
  const key = request.mode === 'navigate' ? new URL('index.html', root).href : request;
  event.respondWith(caches.open(cacheName).then(async cache =>
    (await cache.match(key, {ignoreSearch: true})) || fetch(request)
  ));
});
