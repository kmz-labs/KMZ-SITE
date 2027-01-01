const CACHE="kmz-site-v20261231-secure-prints-cronometro2";
const CORE=["./","index.html","apps.html","downloads.html","ajuda.html","apoie.html","suporte.html","feedback.html","novidades.html","sobre.html","apps/tomplay.html","apps/eletronic.html","404.html","privacidade.html","termos.html","manifest.webmanifest","assets/css/style.css","assets/js/main.js","assets/img/icon.svg","assets/img/logo.svg","assets/img/qr-downloads.svg","assets/img/qr-eletronic.svg","assets/img/qr-tomplay.svg","assets/img/pix-qr.svg","assets/img/apps/eletronic.svg","assets/img/apps/tomplay.svg","assets/img/apps/secure.svg","assets/img/apps/treino.svg","assets/img/apps/securitycam.svg","assets/img/apps/novos-apps.svg","apps/secure.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
  const url=new URL(req.url);
  if(req.mode==="navigate"||/\.(css|js|html)$/.test(url.pathname)||url.pathname.endsWith("/")){
    e.respondWith(fetch(req).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return r;}).catch(()=>caches.match(req).then(r=>r||caches.match("404.html"))));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return r;})));
});
