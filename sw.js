/* Hundespor – offline-cache af appens egne filer.
   Selve siden hentes fra nettet først, så opdateringer slår igennem med det samme,
   og falder tilbage til cachen, når der ikke er forbindelse. */
const CACHE = 'hundespor-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(()=>self.skipWaiting()).catch(()=>{}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin !== location.origin) return;   /* vejrdata caches ikke */

  const erSiden = r.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
  if (erSiden){
    e.respondWith(
      fetch(r).then(res => {
        if (res && res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
        return res;
      }).catch(()=> caches.match(r, { ignoreSearch:true }).then(h => h || caches.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(r, { ignoreSearch:true }).then(hit => {
      const net = fetch(r).then(res => {
        if (res && res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
        return res;
      }).catch(()=> hit);
      return hit || net;
    })
  );
});
