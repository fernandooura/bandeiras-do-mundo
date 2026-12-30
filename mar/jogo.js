const $=s=>document.querySelector(s),NS='http://www.w3.org/2000/svg',body=document.body,mar=$('#mar'),voz=$('#voz'),fx=$('#fx');
const IDS=Object.keys(BICHOS),RODADAS=6,FOLGA=22; // FOLGA: distância máxima, em px, entre o dedo e o desenho
const NOMES={peixe:'o peixe',tartaruga:'a tartaruga',polvo:'o polvo',caranguejo:'o caranguejo',baleia:'a baleia',estrela:'a estrela-do-mar',agua:'a água-viva',cavalo:'o cavalo-marinho'};
const mai=t=>t[0].toUpperCase()+t.slice(1),sorteia=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);

// O que fica guardado no aparelho: quantos bichos aparecem e quais ela ainda confunde
let mem={n:3,dif:{}};try{mem=Object.assign(mem,JSON.parse(localStorage.getItem('mar-v1')||'{}'))}catch(e){}
const guarda=()=>{try{localStorage.setItem('mar-v1',JSON.stringify(mem))}catch(e){}};

// ---------- som: dois <audio>, porque no iPad o Web Audio fica mudo no modo silencioso ----------
const SONS={},NOMESOM=['ola','fim','gota','achou',...IDS.flatMap(i=>['q_'+i,'e_'+i,'r_'+i])];
let fila=[],aoFim=null;
function fala(lista,depois){fila=[...lista];aoFim=depois||null;proxima()}
function proxima(){const n=fila.shift();if(!n){const f=aoFim;aoFim=null;if(f)f();return}voz.src=SONS[n];voz.play().catch(()=>{})}
voz.onended=proxima;
function som(n){fx.src=SONS[n];fx.play().catch(()=>{})}

// ---------- relógio único da rodada ----------
let relogios=[];
const depois=(ms,f)=>relogios.push(setTimeout(f,ms)),para=()=>{relogios.forEach(clearTimeout);relogios=[]};

// ---------- cenário parado ----------
let W=0,H=0;
function cenario(){
  W=innerWidth;H=innerHeight;mar.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const y=H*.8,k=Math.min(W,H)/750;
  const alga=(x,h,c)=>`<path d="M${x} ${H}C${x-26*k} ${H-h*.35} ${x+26*k} ${H-h*.65} ${x} ${H-h}" fill="none" stroke="${c}" stroke-width="${15*k}" stroke-linecap="round"/>`;
  const pedra=(x,w,h)=>`<path d="M${x-w} ${H}C${x-w} ${H-h} ${x-w*.3} ${H-h*1.15} ${x} ${H-h}C${x+w*.6} ${H-h*1.1} ${x+w} ${H-h*.5} ${x+w} ${H}Z" fill="#8fa9a6"/>`;
  $('#fundo').innerHTML=`<defs><linearGradient id="agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9e2e3"/><stop offset="1" stop-color="#7fbdc9"/></linearGradient><radialGradient id="luz"><stop offset=".45" stop-color="#fff8dc"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#agua)"/>
  <g fill="#fff" opacity=".13"><path d="M${W*.12} 0L${W*.3} 0L${W*.2} ${H}L${W*-.06} ${H}Z"/><path d="M${W*.52} 0L${W*.62} 0L${W*.6} ${H}L${W*.42} ${H}Z"/></g>
  <path d="M0 ${y-H*.05}Q${W*.25} ${y-H*.12} ${W*.5} ${y-H*.05}T${W} ${y-H*.06}V${H}H0Z" fill="#a3cdc9"/>
  <path d="M0 ${y+H*.02}Q${W*.3} ${y-H*.05} ${W*.6} ${y+H*.02}T${W} ${y}V${H}H0Z" fill="#ecdcb4"/>
  ${pedra(W*.02,W*.07,H*.1)}${pedra(W*.99,W*.06,H*.13)}${alga(W*.015,H*.3,'#6fa58c')}${alga(W*.045,H*.21,'#83b69a')}${alga(W*.985,H*.27,'#6fa58c')}${alga(W*.955,H*.18,'#83b69a')}`;
}

// ---------- bichos em cena ----------
let cena=[],alvo=null,ocupado=true,erros=0,rodada=0,ordem=[],certos=0,falado=null;
const poe=b=>b.el.style.transform=`translate(${b.x}px,${b.y}px) scale(${b.s})`;
function escolhe(id,n){
  // Cavalo-marinho também é peixe: os dois nunca aparecem juntos. No máximo dois bichos de chão.
  const r=[id];
  for(const b of sorteia(IDS)){
    if(r.length===n)break;
    if(r.includes(b)||(b==='cavalo'&&r.includes('peixe'))||(b==='peixe'&&r.includes('cavalo')))continue;
    if(BICHOS[b].chao&&r.filter(x=>BICHOS[x].chao).length===2)continue;
    r.push(b);
  }
  return r;
}
function lugares(ids){
  // Grade 3x2 deitado, 2x3 em pé: ninguém fica por cima de ninguém
  const col=W>=H?3:2,lin=W>=H?2:3,topo=Math.min(H*.03,20),base=H-Math.max(H*.05,34),cw=W*.94/col,ch=(base-topo)/lin;
  const baixo=sorteia([...Array(col).keys()].map(c=>[c,lin-1])),cima=[];
  for(let l=0;l<lin-1;l++)for(let c=0;c<col;c++)cima.push([c,l]);
  const m={};ids.filter(i=>BICHOS[i].chao).forEach(i=>m[i]=baixo.pop());
  const livre=sorteia([...cima,...baixo]);ids.filter(i=>!BICHOS[i].chao).forEach(i=>m[i]=livre.pop());
  const s=Math.min(cw,ch)/250;
  return ids.map(i=>({id:i,x:W*.03+(m[i][0]+.5)*cw,y:topo+(m[i][1]+.5)*ch,s:s*BICHOS[i].tam}));
}
function monta(ids){
  $('#bichos').innerHTML='';
  cena=lugares(ids).map(b=>{
    const g=document.createElementNS(NS,'g');g.setAttribute('class','bicho entra'+(BICHOS[b.id].chao?' chao':''));g.dataset.id=b.id;
    g.innerHTML=`<circle class="halo" r="130" fill="url(#luz)"/><g class="boia"><g class="corpo">${BICHOS[b.id].arte}</g></g>`;
    $('#bichos').append(g);b.el=g;poe(b);return b;
  });
  mar.getBoundingClientRect();requestAnimationFrame(()=>cena.forEach(b=>b.el.classList.remove('entra')));
}

// ---------- rodada ----------
function comeca(){
  para();body.className='jogo';rodada=0;certos=0;ocupado=true;
  // Primeiro os que ela confundiu da outra vez, depois os outros
  const d=sorteia(IDS).sort((a,b)=>(mem.dif[b]||0)-(mem.dif[a]||0));ordem=sorteia([...d.slice(0,2),...sorteia(d.slice(2)).slice(0,RODADAS-2)]);
  $('#frase').textContent='Vamos ver quem mora no fundo do mar?';monta([]);
  fala(['ola'],()=>depois(700,novaRodada));
}
function novaRodada(){
  para();alvo=ordem[rodada];erros=0;falado=null;monta(escolhe(alvo,mem.n));mar.dataset.alvo=alvo;
  depois(1300,()=>{ocupado=false;pergunta()});
}
function pergunta(antes=[]){
  para();$('#frase').textContent=`Cadê ${NOMES[alvo]}?`;
  // Sem pressa: repete uma vez, depois acende uma luz calma no bicho certo, e então só espera
  fala([...antes,'q_'+alvo],()=>{falado=null;depois(9000,()=>fala(['q_'+alvo],()=>depois(9000,()=>{dica();fala(['q_'+alvo])})))});
}
const dica=()=>cena.find(b=>b.id===alvo).el.classList.add('dica');
function acertou(b){
  para();ocupado=true;som('achou');
  if(erros){mem.dif[b.id]=(mem.dif[b.id]||0)+1}else{certos++;mem.dif[b.id]=Math.max(0,(mem.dif[b.id]||0)-1)}guarda();
  $('#frase').textContent=mai(NOMES[b.id])+'!';
  cena.forEach(o=>o!==b&&o.el.classList.add('apagado'));b.el.classList.remove('dica','nao');$('#bichos').append(b.el);
  mar.getBoundingClientRect();b.x=W/2;b.y=H*.47;b.s*=1.45;poe(b);
  depois(500,()=>{b.el.classList.add('certo');fala(['r_'+b.id],()=>depois(1800,()=>{
    cena.forEach(o=>o.el.classList.add('apagado'));b.el.style.opacity=0;cena.forEach(o=>o.el.style.opacity=0);
    depois(1100,++rodada<RODADAS?novaRodada:fim);
  }))});
}
function errou(b){
  b.el.classList.remove('nao');b.el.getBoundingClientRect();b.el.classList.add('nao');
  if(falado===b.id)return; // já está dizendo o nome deste
  falado=b.id;if(++erros>=2)dica();
  pergunta(['e_'+b.id]);$('#frase').textContent=`${/^a/.test(NOMES[b.id])?'Essa':'Esse'} é ${NOMES[b.id]}. Cadê ${NOMES[alvo]}?`;
}
function fim(){
  para();ocupado=true;alvo=null;delete mar.dataset.alvo;
  // A quantidade só muda entre uma vez e outra, nunca no meio
  if(certos>=5)mem.n=Math.min(5,mem.n+1);else if(certos<=2)mem.n=Math.max(2,mem.n-1);guarda();
  monta(escolhe(ordem[0],5));cena.forEach(b=>b.el.classList.add('dorme'));body.className='fim';
  $('#frase').textContent='Os bichos vão descansar. Vamos brincar de esconder fora da tela?';fala(['fim']);
}

// ---------- toque: vale o desenho que está debaixo do dedo, com uma folga pequena ----------
function tocado(x,y){
  for(let r=0;r<=FOLGA;r+=5.5)for(let i=0,n=r?16:1;i<n;i++){
    const a=i*Math.PI*2/n,e=document.elementFromPoint(x+r*Math.cos(a),y+r*Math.sin(a)),g=e&&e.closest&&e.closest('.bicho');
    if(g)return cena.find(b=>b.el===g);
  }
}
mar.addEventListener('pointerdown',e=>{
  if(!body.className)return;
  const c=document.createElementNS(NS,'circle');c.setAttribute('cx',e.clientX);c.setAttribute('cy',e.clientY);c.setAttribute('r',13);$('#bolhas').append(c);setTimeout(()=>c.remove(),1100);
  if(ocupado)return;
  const b=tocado(e.clientX,e.clientY);
  if(!b)som('gota');else if(b.id===alvo)acertou(b);else errou(b);
});
$('#ouvir').onclick=()=>{if(!ocupado){falado=null;pergunta()}};
$('#jogar').onclick=()=>{fx.src=SONS.gota;fx.muted=true;fx.play().then(()=>{fx.pause();fx.muted=false}).catch(()=>fx.muted=false);comeca()};
let seg;const bt=$('#denovo'),solta=()=>{clearTimeout(seg);bt.classList.remove('segura')};
bt.onpointerdown=()=>{bt.classList.add('segura');seg=setTimeout(()=>{solta();comeca()},1500)};
bt.onpointerup=bt.onpointerleave=bt.onpointercancel=solta;
['gesturestart','contextmenu','dblclick'].forEach(t=>document.addEventListener(t,e=>e.preventDefault()));

// ---------- girar o iPad e sair do app ----------
addEventListener('resize',()=>{
  cenario();if(!cena.length)return;
  const novo=lugares(cena.map(b=>b.id));cena.forEach((b,i)=>{const g=b.el.classList.contains('certo');Object.assign(b,g?{x:W/2,y:H*.47,s:novo[i].s*1.45}:{x:novo[i].x,y:novo[i].y,s:novo[i].s});poe(b)});
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){voz.pause();if(!ocupado)para()}
  else if(!ocupado&&alvo){falado=null;pergunta()}
  else if(voz.src&&!voz.ended&&voz.currentTime>0)voz.play().catch(()=>{});
});

cenario();
Promise.all(NOMESOM.map(async n=>{SONS[n]=URL.createObjectURL(await(await fetch(`som/${n}.mp3`)).blob())})).then(()=>$('#jogar').disabled=false);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
