// Speichert die App auf dem Gerät. Zuerst Netz, ohne Internet aus dem Speicher.
importScripts('data.js');
const C='wmquiz-30',DATEIEN=['./','index.html','style.css','data.js','fotos.js','werte.js','fragen.js','videos.js','bilder.js','ton.js','elfer.js','kino.js','hilfe.js','elfshow.js','turnier.js','album.js','extras.js','qr.js','jsqr.js','code.js','app.js','icon.svg',
  ...TEAMS.map(t=>`flags/${t.iso}.webp`),...TEAMS.map(t=>`fotos/${t.c}.webp`),...['andika-latin-400','andika-latin-700','andika-latin-ext-400','andika-latin-ext-700','baloo-2-latin-800','baloo-2-latin-ext-800'].map(f=>`fonts/${f}-normal.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(DATEIEN)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
