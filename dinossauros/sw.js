const V='dinos-v1';
const FILES=['./', 'index.html', 'arte.js', 'ep1.js', 'app.js', 'manifest.webmanifest', 'fonts/baloo2.woff2', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'ep1/1a.mp3', 'ep1/1b.mp3', 'ep1/1c.mp3', 'ep1/2a.mp3', 'ep1/2b.mp3', 'ep1/2c.mp3', 'ep1/3a.mp3', 'ep1/3b.mp3', 'ep1/3c.mp3', 'ep1/3d.mp3', 'ep1/4a.mp3', 'ep1/4b.mp3', 'ep1/4c.mp3', 'ep1/4d.mp3', 'ep1/dica_apito.mp3', 'ep1/dica_chuva.mp3', 'ep1/dica_cor.mp3', 'ep1/dica_escovar.mp3', 'ep1/dica_folhas.mp3', 'ep1/dica_gesso.mp3', 'ep1/dica_maior.mp3', 'ep1/dica_montar.mp3', 'ep1/dica_palpite.mp3', 'ep1/dica_toc.mp3', 'ep1/erro_maior.mp3', 'ep1/fx_apito.mp3', 'ep1/fx_brilho.mp3', 'ep1/fx_conquista.mp3', 'ep1/fx_encaixe.mp3', 'ep1/fx_escova.mp3', 'ep1/fx_faixa.mp3', 'ep1/fx_nhac.mp3', 'ep1/fx_pop.mp3', 'ep1/fx_toc.mp3', 'ep1/fx_tum.mp3', 'ep1/laco.mp3', 'ep1/resp_cao.mp3', 'ep1/resp_dino.mp3', 'ep1/resp_ele.mp3', 'ep1/tempos.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('dinos-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  if(/\.(js|json)$/.test(new URL(req.url).pathname)){ // código: internet primeiro, para nunca misturar versões
    e.respondWith(fetch(req).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(req,cp));return res}).catch(()=>caches.match(req,{ignoreSearch:true})));
    return;
  }
  const isPage=req.mode==='navigate'||/\/dinossauros\/(index\.html)?$/.test(new URL(req.url).pathname);
  if(isPage){
    // Página: internet primeiro (pega versão nova); sem internet usa a guardada
    e.respondWith(fetch(req).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(req,cp));return res})));
});
