// Offline-Speicher der App. Bei Änderungen VERSION erhöhen.
const VERSION='zw-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./fonts/fonts.css',   './fonts/Caveat-500-latin-ext.woff2',   './fonts/Caveat-500-latin.woff2',   './fonts/Caveat-600-latin-ext.woff2',   './fonts/Caveat-600-latin.woff2',   './fonts/Figtree-400-latin-ext.woff2',   './fonts/Figtree-400-latin.woff2',   './fonts/Figtree-500-latin-ext.woff2',   './fonts/Figtree-500-latin.woff2',   './fonts/Figtree-600-latin-ext.woff2',   './fonts/Figtree-600-latin.woff2',   './fonts/Marcellus-400-latin-ext.woff2',   './fonts/Marcellus-400-latin.woff2', ];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put('./index.html',c));return r;}).catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
