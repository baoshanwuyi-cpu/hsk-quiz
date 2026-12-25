// 電波がなくても使えるように、アプリのファイルを端末に保存する
const V="hsk-8b641da753";
const PRE=["./","app.css","app.js","data/col1.json","data/col2.json","data/col3.json","data/col4.json","data/col5.json","data/col6.json","data/col79.json","data/err.json","data/index.json","data/ord.json","data/res.json","data/syn.json","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","ui.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(PRE))));
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="hsk-fonts").map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);
  if(u.origin===location.origin){
    e.respondWith(caches.open(V).then(c=>c.match(req,{ignoreSearch:true}).then(r=>r||(req.mode==="navigate"?c.match("./"):null)).then(r=>r||fetch(req))));
  }else if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){
    e.respondWith(caches.open("hsk-fonts").then(async c=>{
      const hit=await c.match(req);
      const net=fetch(req).then(res=>{if(res.ok||res.type==="opaque")c.put(req,res.clone());return res}).catch(()=>hit);
      return hit||net;
    }));
  }
});
