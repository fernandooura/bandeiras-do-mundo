const V='mar-v1';
const FILES=['./', 'index.html', 'arte.js', 'jogo.js', 'manifest.webmanifest', 'fonts/baloo2.woff2', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'som/achou.mp3', 'som/e_agua.mp3', 'som/e_baleia.mp3', 'som/e_caranguejo.mp3', 'som/e_cavalo.mp3', 'som/e_estrela.mp3', 'som/e_peixe.mp3', 'som/e_polvo.mp3', 'som/e_tartaruga.mp3', 'som/fim.mp3', 'som/gota.mp3', 'som/ola.mp3', 'som/q_agua.mp3', 'som/q_baleia.mp3', 'som/q_caranguejo.mp3', 'som/q_cavalo.mp3', 'som/q_estrela.mp3', 'som/q_peixe.mp3', 'som/q_polvo.mp3', 'som/q_tartaruga.mp3', 'som/r_agua.mp3', 'som/r_baleia.mp3', 'som/r_caranguejo.mp3', 'som/r_cavalo.mp3', 'som/r_estrela.mp3', 'som/r_peixe.mp3', 'som/r_polvo.mp3', 'som/r_tartaruga.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mar-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  if(/\.(js|json)$/.test(new URL(req.url).pathname)){ // código: internet primeiro, para nunca misturar versões
    e.respondWith(fetch(req).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(req,cp));return res}).catch(()=>caches.match(req,{ignoreSearch:true})));
    return;
  }
  const isPage=req.mode==='navigate'||/\/mar\/(index\.html)?$/.test(new URL(req.url).pathname);
  if(isPage){
    // Página: internet primeiro (pega versão nova); sem internet usa a guardada
    e.respondWith(fetch(req).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(req,cp));return res})));
});
