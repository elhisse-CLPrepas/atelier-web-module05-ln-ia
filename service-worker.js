"use strict";

const CACHE_PREFIX = "lnia-module05-";
const CACHE_NAME = `${CACHE_PREFIX}v2-20260808-1`;
const APP_SHELL = [
  "./",
  "./index.html",
  "./seance-20.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./css/tokens.css",
  "./css/styles.css",
  "./css/print.css",
  "./js/data-loader.js",
  "./js/ui.js",
  "./js/progress.js",
  "./js/app.js",
  "./js/install.js",
  "./data/module.json",
  "./data/sessions.json",
  "./data/projects.json",
  "./data/prompts.json",
  "./data/resources.json",
  "./data/checklist.json",
  "./assets/images/logo-ln-ia.png",
  "./assets/images/affiche-module-05.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./laboratoire-seance-19-v2/index.html",
  "./laboratoire-seance-19-v2/preparation-pwa.html",
  "./laboratoire-seance-19-v2/css/styles.css",
  "./laboratoire-seance-19-v2/js/app.js",
  "./laboratoire-seance-19-v2/data/projets.json",
  "./laboratoire-seance-19-v2/data/pwa-content-inventory.json"
  ,"./preuve-20-paquet-deployable.md"
  ,"./supports/seance-20/guide/index.html"
  ,"./supports/seance-20/guide/assets/styles.css"
  ,"./supports/seance-20/guide/assets/navigation.css"
  ,"./supports/seance-20/guide/assets/app.js"
  ,"./supports/seance-20/guide/assets/logo-LN-IA.png"
  ,"./supports/seance-20/presentation/index.html"
  ,"./supports/seance-20/presentation/styles.css"
  ,"./supports/seance-20/presentation/enhancements.css"
  ,"./supports/seance-20/presentation/presentation.js"
  ,"./supports/seance-20/presentation/assets/logo-LN-IA.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request, fallback) {
  try {
    const response = await fetch(request);
    if (response.ok) (await caches.open(CACHE_NAME)).put(request, response.clone());
    return response;
  } catch {
    return await caches.match(request) ||
      (fallback && await caches.match(fallback)) ||
      new Response("Ressource indisponible hors connexion.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}

async function staticCache(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && response.type === "basic") (await caches.open(CACHE_NAME)).put(request, response.clone());
  return response;
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") return event.respondWith(networkFirst(request, "./offline.html"));
  if (url.pathname.endsWith(".json")) return event.respondWith(networkFirst(request));
  event.respondWith(staticCache(request));
});
