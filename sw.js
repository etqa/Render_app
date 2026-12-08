const V='rpm-v20',A=['./','index.html','manifest.webmanifest','icon.svg','lib/sql-wasm.js','lib/sql-wasm.wasm'];
const put=(r,n)=>{if(n.ok)caches.open(V).then(c=>c.put(r,n))};
self.oninstall=e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)));self.skipWaiting()};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 const same=u.origin==location.origin;if(!same&&!/(cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com)$/.test(u.hostname))return;
 e.respondWith(same?fetch(r).then(n=>{put(r,n.clone());return n}).catch(()=>caches.match(r).then(c=>c||caches.match('index.html')))
 :caches.match(r).then(c=>c||fetch(r).then(n=>{put(r,n.clone());return n})))};
