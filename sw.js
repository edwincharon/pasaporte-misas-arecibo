const CACHE='pasaporte-v10';
const FILES=['./','./index.html','./firebase-config.js','./talleres.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  // Solo se guardan los archivos propios de la app; Firebase y Google van siempre por internet.
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  // Primero la versión nueva; sin conexión, la guardada.
  e.respondWith(fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res})
    .catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
