'use strict';
const cv=document.getElementById('tela'); c=cv.getContext('2d',{alpha:false});
const FILME=+new URLSearchParams(location.search).get('filme')||(new URLSearchParams(location.search).has('filme')?1:0);
// episódios: cenas, toques e pasta dos sons. Os efeitos e a música dos toques ficam em ep1/
const EPS={1:{c:CENAS,a:ATOS,dir:'ep1',resp:'resp_dino'},2:{c:CENAS2,a:ATOS2,dir:'ep2',resp:'resp_casa'},3:{c:CENAS3,a:ATOS3,dir:'ep3',resp:'resp_bus'}};let ep=FILME||1,E=EPS[ep];
let D=null, idx=0, modo='menu', A=null, tAto=0, ocioso=0, esperando=0, ultimo=0, relogio=0, blobs={}, dica=0, tentou=0, tResp=0;
const $=i=>document.getElementById(i), som=$('som'), laco=$('laco');
let prog={}; try{prog=JSON.parse(localStorage.getItem('dinos-v1')||'{}')}catch(e){}
const pr=(n=ep)=>n===1?prog:(prog['e'+n]=prog['e'+n]||{}); // o episódio 1 fica na raiz, como já estava salvo
const guarda=()=>{prog.cor=G.cor;try{localStorage.setItem('dinos-v1',JSON.stringify(prog))}catch(e){}};
if(CORES[prog.cor])G.cor=prog.cor;
// efeitos curtos
let AC=null; const buf={}, FX=['toc','escova','nhac','encaixe','faixa','pop','brilho','conquista','apito','tum'], eventos=[];
function fx(n){if(FILME){eventos.push([n,now]);return}if(!AC||!buf[n])return;const s=AC.createBufferSource();s.buffer=buf[n];s.connect(AC.destination);s.start()}
async function abreSom(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();for(const n of FX)if(!buf[n]&&blobs['ep1/fx_'+n])buf[n]=await new Promise(async(r,j)=>AC.decodeAudioData(await blobs['ep1/fx_'+n].arrayBuffer(),r,j))}catch(e){}}
const url={}; const fonte=n=>{const k=(n==='laco'?'ep1':E.dir)+'/'+n;return blobs[k]?(url[k]=url[k]||URL.createObjectURL(blobs[k])):k+'.mp3'};
let vozNome='';
function voz(n){if(FILME){eventos.push([E.dir+'/'+n,now]);return}if(falaAinda){falaAinda=false;if(modo==='ato')tocaLaco()}vozNome=n;som.src=fonte(n);const p=som.play();if(p)p.catch(()=>{})}
function tamanho(){const r=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;let H=h,L=w;if(w/h>1.9)L=h*1.9;if(w/h<1.32)H=w/1.32;cv.style.width=L+'px';cv.style.height=H+'px';const e=Math.min(1,2200/(L*r));cv.width=Math.round(L*r*e);cv.height=Math.round(H*r*e);W=1000*L/H;_cache.clear()}
function pinta(){const k=cv.height/1000;c.setTransform(k,0,0,k,cv.width/2,0);c.save();E.c[D.segs[idx].id]();c.restore();if(A&&A.sobre)A.sobre();papel()}
function estado(t){const s=D.segs[idx];S.t=Math.min(t,s.dur);S.tm=s.t;S.A=A;S.falando=!A&&s.leg.some(l=>t>=l[0]&&t<l[1])}
function toca(i,t=0){idx=i;A=null;falaAinda=false;modo='fala';relogio=t;pr().seg=i;guarda();vozNome='';som.src=fonte(D.segs[i].id);som.currentTime=t;const p=som.play();if(p)p.catch(e=>{if(e.name!=='AbortError')pausa(true)});laco.pause();barra();leg()}
function ato(antes){A=E.a[D.segs[idx].act]();modo='ato';tAto=0;ocioso=0;esperando=0;dica=0;tentou=0;laco.currentTime=0;laco.volume=.5;falaAinda=!!antes;if(!antes)tocaLaco();leg()}
// falaAinda: a criança tocou enquanto o Bento ainda fazia o pedido; ele termina a frase e o toque já vale
let falaAinda=false;const tocaLaco=()=>{const p=laco.play();if(p)p.catch(()=>{})};
function segue(){if(idx+1<D.segs.length)toca(idx+1);else fim()}
function fim(){modo='menu';pr().feito=true;pr().seg=0;guarda();laco.pause();menu()}
let pausado=false;
function pausa(v){if(modo==='menu')return;pausado=v;$('pausado').classList.toggle('on',v);if(v){som.pause();laco.pause()}else{if(modo==='fala'||modo==='resp'||vozNome||falaAinda){som.play().catch(()=>{})}if(modo==='ato'&&!falaAinda)tocaLaco();abreSom()}}
function barra(){const cap=D.segs[idx].cap;document.querySelectorAll('#caps i').forEach((e,i)=>{const ss=D.segs.filter(s=>s.cap===i+1),k=i+1<cap?1:i+1>cap?0:(ss.indexOf(D.segs[idx])+.5)/ss.length;e.style.setProperty('--k',k*100+'%')})}
let legAtual='';
function leg(){let t='';if(prog.leg&&D&&modo!=='menu'){const s=D.segs[idx];
  if(modo==='fala'){const l=s.cc.find((l,i)=>relogio>=l[0]-.1&&relogio<Math.min(l[1]+.6,(s.cc[i+1]||[1e9])[0]-.1));t=l?l[2]:''}
  else if(modo==='resp')t=D.textos[vozNome]||'';
  else t=D.textos[vozNome]||s.leg[s.leg.length-1][2]}
  const el=$('leg');if(t!==legAtual){el.textContent=t;legAtual=t}el.classList.toggle('alto',modo==='ato');el.classList.toggle('lado',modo==='ato'&&['montar','cor','fila','ordem'].includes(D.segs[idx].act))}
function mudaLeg(){prog.leg=!prog.leg;guarda();botoesLeg();leg()}
function botoesLeg(){for(const b of ['bleg','bcc'])$(b).setAttribute('aria-pressed',!!prog.leg);$('bleg').textContent=prog.leg?'Legendas ligadas':'Legendas desligadas'}
function terminouVoz(){if(modo==='fala'&&!vozNome){D.segs[idx].act?ato():segue()}else if(modo==='resp')segue();else{vozNome='';if(falaAinda){falaAinda=false;if(modo==='ato'&&!pausado)tocaLaco()}}}
som.addEventListener('ended',terminouVoz);
function passo(dt){now+=dt;if(modo==='fala'){const r=som.currentTime;relogio+=som.paused?0:dt;if(Math.abs(relogio-r)>.12)relogio=r;estado(relogio);leg()}
  else if(modo==='ato'||modo==='resp'){tAto+=dt;ocioso+=dt;if(A.upd)A.upd(dt);if(modo==='ato'){if(A.fim){esperando+=dt;if(esperando>(A.espera||.8)){laco.pause();if(A.resposta){modo='resp';tResp=0;voz(A.resposta())}else segue();if(modo==='fala')return passo(0)}}else if(ocioso>9){ocioso=3;tentou++;dica=3.2;voz('dica_'+D.segs[idx].act)}}dica=Math.max(0,dica-dt);if(modo==='resp'&&(tResp+=dt)>9){segue();return passo(0)}estado(D.segs[idx].dur);leg()}}
function quadroTela(ts){const dt=Math.min(.05,(ts-ultimo)/1000||0);ultimo=ts;if(modo!=='menu'&&!document.hidden&&!pausado){passo(dt);if(modo!=='menu'){pinta();if(modo==='ato'&&!A.fim&&(dica>0||(tAto<3&&ocioso>1.2))){const d=A.dica();mao(d[0],d[1],Math.sin(now*6)>0)}}}requestAnimationFrame(quadroTela)}
const pt=e=>{const r=cv.getBoundingClientRect(),k=1000/r.height;return [(e.clientX-r.left)*k-W/2,(e.clientY-r.top)*k]};
let dedo=null;
cv.addEventListener('pointerdown',e=>{if(pausado)return;if(modo==='fala'){const s=D.segs[idx],l=s.leg[s.leg.length-1];if(!s.act||relogio<l[0]+Math.min(1.2,(l[1]-l[0])*.5))return;ato(true);estado(s.dur)}if(modo!=='ato')return;if(dedo!==null&&A.up)A.up();dedo=e.pointerId;try{cv.setPointerCapture(dedo)}catch(_){}ocioso=0;dica=0;tAto=9;A.down&&A.down(...pt(e))});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==dedo||modo!=='ato')return;ocioso=0;A.move&&A.move(...pt(e))});
for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(e.pointerId!==dedo)return;dedo=null;if(modo==='ato'&&A.up)A.up()});
function menu(){document.body.classList.remove('vendo');$('menu').classList.add('on');$('pausado').classList.remove('on');pausado=false;document.querySelectorAll('.ep').forEach(s=>{const p=pr(+s.dataset.ep);s.querySelector('.continuar').style.display=p.seg>0?'':'none';s.querySelector('.selo').style.display=p.feito?'':'none'});botoesLeg()}
async function comeca(i,n=1){ep=n;E=EPS[n];D=E.D;$('menu').classList.remove('on');document.body.classList.add('vendo');tamanho();
  // destrava os dois tocadores dentro do toque (exigência do iPad)
  laco.src=fonte('laco');laco.loop=true;laco.muted=true;laco.play().then(()=>{if(modo!=='ato')laco.pause();laco.muted=false}).catch(()=>{laco.muted=false});abreSom();toca(i)}
async function carrega(){for(const e of [1,2,3])EPS[e].D=await (await fetch(`ep${e}/tempos.json`)).json();D=E.D;
  // baixa um episódio por vez, para o primeiro abrir logo
  for(const e of [1,2,3]){const X=EPS[e],ns=[...X.D.segs.map(s=>s.id),...Object.keys(X.D.soltas),...(e===1?[...FX.map(n=>'fx_'+n),'laco']:[])].map(n=>X.dir+'/'+n),sec=document.querySelector(`.ep[data-ep="${e}"]`);let n=0;
    const um=async k=>{for(let v=0;v<3;v++)try{const r=await fetch(k+'.mp3');if(!r.ok)throw 0;blobs[k]=await r.blob();break}catch(_){await new Promise(r=>setTimeout(r,500))}sec.querySelector('.carga').style.setProperty('--k',++n/ns.length*100+'%')};
    const fila=[...ns];await Promise.all([1,2,3,4].map(async()=>{while(fila.length)await um(fila.shift())}));sec.classList.add('pronto')}}
document.querySelectorAll('.ep').forEach(s=>{const n=+s.dataset.ep,vai=i=>EPS[n].D&&comeca(i,n);s.querySelector('.assistir').onclick=()=>vai(0);s.querySelector('.continuar').onclick=()=>vai(pr(n).seg||0);
  s.querySelectorAll('[data-cap]').forEach(b=>b.onclick=()=>vai(EPS[n].D.segs.findIndex(x=>x.cap==b.dataset.cap)))});
$('bpausa').onclick=()=>pausa(true);$('play').onclick=()=>pausa(false);$('casa').onclick=()=>{som.pause();laco.pause();modo='menu';menu()};
$('volta').onclick=()=>{if(modo==='fala'&&relogio>4)toca(idx,Math.max(0,relogio-10));else if(modo==='fala'&&idx>0)toca(idx-1,Math.max(0,D.segs[idx-1].dur-8));else toca(idx,Math.max(0,D.segs[idx].dur-8))};
$('bleg').onclick=$('bcc').onclick=mudaLeg;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausa(true)});addEventListener('resize',()=>{if(!FILME)tamanho()});
if(!FILME&&'serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
// miniatura do episódio no menu
function capa(){const s=c,w=W;for(const [id,f] of [['capa',()=>{cretaceo();dino(120,840,.92,{cor:'verde',balanco:0});bento(-W/2+230,980,1.3,{})}],['capa2',()=>{triassico();buri(110,900,1.75);bento(-W/2+190,980,1.1,{ox:1})}],['capa3',()=>{cretaceo({tarde:1});dino(90,800,.98,{cor:UB,hy:-520,balanco:0});for(let i=0;i<4;i++)carro(-330+i*215,890,1.05,CCAR[i])}]]){const m=$(id);c=m.getContext('2d');W=1000*m.width/m.height;const k=m.height/1000;c.setTransform(k,0,0,k,m.width/2,0);now=1;f()}c=s;W=w;_cache.clear()}
// ---------- versão em vídeo: quadros determinísticos
window.filme={async prepara(w,h){cv.width=w;cv.height=h;W=1000*w/h;await document.fonts.load('800 40px "Baloo 2"')},
  plano(){return D.segs.map((s,i)=>{const a=s.act?E.a[s.act]():null;const d=a?a.dur+(a.espera||.6):0;return {i,id:s.id,dur:s.dur,ato:d,resp:s.act==='palpite'?D.soltas[E.resp]:0}})},
  abre(i,t0){idx=i;A=null;now=t0;eventos.length=0;this.on={}},
  quadro(f,fps){const s=D.segs[idx],t=f/fps,dt=1/fps;now+=dt;if(t<s.dur){relogio=t;estado(t);pinta();return}
    if(!A)A=E.a[s.act]();const u=t-s.dur;let m=null;A.auto.forEach((a,i)=>{if(a[0]==='tap'){if(u>=a[1]&&!this.on[i]){this.on[i]=1;A.down(a[2],a[3]);A.up&&A.up()}if(u>a[1]-.7&&u<a[1]+.35)m=[a[2]+(a[1]>u?(a[1]-u)*90:0),a[3]+(a[1]>u?(a[1]-u)*130:0),u>=a[1]]}else{const k=(u-a[1])/a[2];if(k>=0&&k<=1){const p=a[3](k);if(!this.on[i]){this.on[i]=1;A.down(...p)}else A.move(...p);m=[...p,1]}else if(k>1&&this.on[i]===1){this.on[i]=2;A.up()}else if(k<0&&k*a[2]>-.5)m=[...a[3](0),0]}});
    if(A.upd)A.upd(dt);estado(s.dur);pinta();if(m)mao(...m)},
  eventos:()=>eventos, jpeg:q=>cv.toDataURL('image/jpeg',q).slice(23)};
if(FILME){window.pronto=fetch(E.dir+'/tempos.json').then(r=>r.json()).then(j=>{D=E.D=j})}else{menu();document.fonts.load('800 40px "Baloo 2"').finally(capa);tamanho();window.pronto=carrega();requestAnimationFrame(quadroTela)}
