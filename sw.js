// Service worker di Allenamatica: l'app si apre anche senza connessione.
// A ogni aggiornamento dell'app fai salire il numero della cache (v1, v2, v3...).
const CACHE='allenamatica-v2';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'fonts/fonts.css', 'fonts/fredoka-latin-500-normal.woff2', 'fonts/fredoka-latin-600-normal.woff2', 'fonts/fredoka-latin-700-normal.woff2', 'fonts/nunito-latin-400-normal.woff2', 'fonts/nunito-latin-600-normal.woff2', 'fonts/nunito-latin-700-normal.woff2', 'fonts/nunito-latin-800-normal.woff2', 'icons/favicon.svg', 'icons/favicon-32.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return; // Firebase passa sempre dalla rete
  if(r.mode==='navigate'){ // la pagina: prima dalla rete (aggiornamenti), poi dalla copia salvata
    e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(CACHE).then(k=>k.put('index.html',c))}return x}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(x=>x||fetch(r))); // gli altri file: dalla cache
});
