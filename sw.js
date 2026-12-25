// 頁面：有網路就抓最新版，斷網用快取。其他檔案與字型：先用快取，背景更新。
const CACHE='quit-farm-1.2';
const FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/veg.webp?v=1.2", "img/things.webp?v=1.2", "js/three.js?v=1.2", "js/core.js?v=1.2", "js/world.js?v=1.2", "js/music.js?v=1.2", "js/ui.js?v=1.2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('quit-farm-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(r.mode==='navigate'){
    e.respondWith((async()=>{
      const c=await caches.open(CACHE);
      try{
        const n=await fetch(r,{cache:'no-cache',signal:AbortSignal.timeout(4000)});
        if(n.ok)await c.put('./',n.clone());
        return n;
      }catch(x){return(await c.match('./'))||Response.error()}
    })());
    return;
  }
  if(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),hit=await c.match(r);
    const net=fetch(r).then(async n=>{if(n.ok||n.type==='opaque')await c.put(r,n.clone());return n});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  })());
});
