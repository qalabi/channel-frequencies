const CACHE='freq-v3';
const CORE=['./','./index.html','./nilesat-7w.html','./badr-26e.html','./hotbird-13e.html','./turksat-42e.html','./eutelsat-8w.html','./guide.html','./alerts.html','./manifest.webmanifest'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  /* ملفات البيانات لازم تيجي من الشبكة، مش من الكاش */
  if(/\.json$/.test(u.pathname)) return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(res=>{ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(e.request,cp)); return res; }).catch(()=>hit);
    return hit||net;
  }));
});
