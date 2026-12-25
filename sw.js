const prefix='fog-'+self.registration.scope+'-',key=prefix+'1b9e7b300f02'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./index.html','./app.webmanifest','./icon.png','./small.png'].map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(ns=>Promise.all(ns.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(key).then(c=>c.match(e.request.mode==='navigate'?'./index.html':e.request)).then(r=>r||fetch(e.request)))}
