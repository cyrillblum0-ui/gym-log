const CACHE="gym-v1";
const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png", "img/bank.webp", "img/bauch.webp", "img/bizeps.webp", "img/butterfly.webp", "img/latbreit.webp", "img/lateng.webp", "img/laufband.webp", "img/rudern.webp", "img/ruecken.webp", "img/schulter.webp", "img/seitheben.webp", "img/trizeps.webp", "img/velo.webp"];
self.addEventListener("install",e=>{ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))); });
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// zuerst das Netz, damit Aenderungen ankommen; ohne Netz der gespeicherte Stand
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==="opaque"){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); }
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
