const PREFIX='argos:'+self.registration.scope+':';
const CACHE=PREFIX+'10';
const paths=['./','index.html','app.webmanifest','style.css','pdf.js','kurs.js','import-worker.js','excel.js','Platzbelegung.xlsx','icon.svg','icon-192.png','icon-512.png','inter.woff2','Vera.ttf','saal.glb'];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(paths)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method==='GET'&&event.request.url.startsWith(self.registration.scope)&&!event.request.url.startsWith(self.registration.scope+'companion/')&&!event.request.url.startsWith(self.registration.scope+'assistenz/'))
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(event.request,{ignoreSearch:true}))||fetch(event.request)));
});
