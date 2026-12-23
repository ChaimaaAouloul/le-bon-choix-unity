// La version Unity est retirée : ce service worker efface ses fichiers puis se retire lui-même.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^lbc-unity-|^UnityCache.*Le bon choix/.test(k)).map(k => caches.delete(k)))).then(() => self.registration.unregister())));
