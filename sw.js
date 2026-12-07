// Räumt die alte App unter /braindump/ auf und leitet zur neuen Adresse weiter.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))c.navigate('https://yungtsunade.github.io/dump/');
})())});
