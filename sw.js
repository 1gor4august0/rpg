const C="rpg-v3";
const F=["./","index.html","lizzie.html","sete.html","mestre.html","manifest.webmanifest","lizzie.webmanifest","sete.webmanifest","mestre.webmanifest","icon-192.png","icon-512.png","lizzie-192.png","lizzie-512.png","sete-192.png","sete-512.png","mestre-192.png","mestre-512.png","fb-app.js","fb-auth.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(f)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;const u=new URL(q.url);
  if(u.origin===location.origin){e.respondWith(fetch(q).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>caches.match(q).then(r=>r||caches.match("index.html"))))}
  else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(q).then(r=>r||fetch(q).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(q,cp));return res})))}
});
