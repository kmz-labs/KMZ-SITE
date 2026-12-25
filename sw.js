const CACHE="kmz-site-v20261225-eletronic104";
const CORE=["./","index.html","apps.html","downloads.html","ajuda.html","apoie.html","suporte.html","feedback.html","novidades.html","sobre.html","apps/tomplay.html","apps/eletronic.html","404.html","privacidade.html","termos.html","manifest.webmanifest","assets/css/style.css","assets/js/main.js","assets/img/icon.svg","assets/img/logo.svg","assets/img/qr-downloads.svg","apps/secure.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
  const url=new URL(req.url);
  if(req.mode==="navigate"||/\.(css|js|html)$/.test(url.pathname)||url.pathname.endsWith("/")){
    e.respondWith(fetch(req).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy));return r;}).catch(()=>caches.match(req).then(r=>r||caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return r;})));
});
