// Généré par tools/pwa.py : ne pas modifier à la main.
const CACHE = 'lbc-unity-a045bd7ecb9d';
const FILES = [
"./",
"Build/webgl.data",
"Build/webgl.framework.js",
"Build/webgl.loader.js",
"Build/webgl.wasm",
"TemplateData/fonts/LICENSE-OFL.txt",
"TemplateData/fonts/fredoka-latin-500-normal.woff2",
"TemplateData/fonts/fredoka-latin-700-normal.woff2",
"icon.svg",
"index.html",
"manifest.webmanifest"
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lbc-unity-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // page : réseau d'abord (nouvelle version dès qu'elle existe), cache sinon ; fichiers du jeu : cache d'abord
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put('./', c)); return res; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; })));
});
