const PREFIX='argos:'+self.registration.scope+':';
const CACHE=PREFIX+'assist1';
const paths=['./','index.html','app.webmanifest','style.css','assistenz.js','../saal.glb','../companion/style.css','../companion/icon.svg','../companion/icon-192.png','../companion/icon-512.png','../companion/inter.woff2'];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(paths)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method==='GET'&&event.request.url.startsWith(new URL("../",self.registration.scope).href))
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(event.request,{ignoreSearch:true}))||fetch(event.request)));
});
