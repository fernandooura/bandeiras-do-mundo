'use strict';
// Episódio 1: O osso misterioso. S = estado do quadro; G = escolhas guardadas
let S={t:0,tm:{},A:null}; const G={cor:'verde',palpite:'dino'};
const q=id=>S.t-S.tm[id][0], P=(id,d=.6,o=0)=>ease((q(id)-o)/d), dentro=(id,ex=0)=>S.t>=S.tm[id][0]&&S.t<S.tm[id][1]+ex;
const fala=()=>S.falando;
const veu=k=>{if(k>0){c.fillStyle=`rgba(255,244,221,${clamp(k)})`;c.fillRect(-W/2-5,-5,W+10,1010)}};
const troca=(tc,a,b,d=.9)=>{(S.t<tc?a:b)();veu(1-Math.abs(S.t-tc)/(d/2))};
const entra=()=>veu(1-S.t/.5);
const camera=(x,y,z,f)=>{c.save();c.translate(0,500);c.scale(z,z);c.translate(-x,-y);f();c.restore()};
function balao(x,y,r,k,f){if(k<=0)return;em(x,y,back(k),0,()=>{el(0,0,r,r*.82,'#fffaf0');el(-r*.7,r*.8,r*.16,r*.13,'#fffaf0');el(-r*.98,r*1.08,r*.09,r*.08,'#fffaf0');f()})}
const pedra=(x,y,s)=>em(x,y,s,0,()=>{forma('M-60 30C-74 -10 -40 -46 4 -44C46 -46 74 -10 62 30Z','#9a8f88');forma('M-40 -4C-30 -30 0 -36 20 -32C0 -22 -20 -14 -40 -4Z','#b8aea5')});
const galho=(x,y,s)=>em(x,y,s,-.3,()=>{curva('M-66 10Q0 -10 66 4M10 -4L36 -34M-22 2L-40 26','#7a5133',15)});

// ---------- cenários
function cerrado(o={}){
  fundo('cerrado',()=>{c.fillStyle=gradV(0,700,'#7cc6ea','#cfeaf0','#fff0d2');c.fillRect(-W/2,0,W,1000);morro(560,46,1,'#a9c08a',.8);morro(620,34,3,'#8bb06c');
    for(const [x,s] of [[-540,.62],[-60,.45],[60,.55]])ipe(x,655,s);morro(690,16,5,'#c9804f');
    // barranco vermelho
    const g=gradV(430,1000,'#cf6a41','#a94a30');c.fillStyle=g;c.beginPath();c.moveTo(30,1000);c.bezierCurveTo(60,800,90,560,220,500);c.bezierCurveTo(360,440,560,470,W/2+20,420);c.lineTo(W/2+20,1000);c.fill();
    for(let i=0;i<5;i++)curva(`M${110+i*18} ${620+i*66}Q360 ${570+i*70} ${W/2+10} ${540+i*72}`,i%2?'rgba(255,190,140,.35)':'rgba(120,40,25,.25)',12);
    forma(`M175 522C260 455 500 474 ${W/2+20} 408L${W/2+20} 446C520 500 320 490 200 545Z`,'#86a95d');
    forma(`M${-W/2} 850C-300 800 -60 800 60 830L20 1000L${-W/2} 1000Z`,'#b9593a');pintas(60,2,-W/2,860,W/2,990,'rgba(90,35,22,.35)',4,12);
    forma(`M${-W/2} 740C-300 716 -100 722 70 748L62 800C-100 776 -300 772 ${-W/2} 800Z`,'#6f6a70');curva(`M${-W/2} 770Q-250 742 60 774`,'#f4dc8b',5)});
  sol(-W/2+190,170,62);for(let i=0;i<3;i++)nuvem(((i*520+now*7)%(W+400))-W/2-200,150+i*62,.7+i*.12,'#fff','#dcecf2');
  if(o.carro>0&&o.carro<1){const x=lerp(-W/2-150,60,o.carro);c.save();c.beginPath();c.rect(-W/2,600,W/2+66,300);c.clip();em(x,764+Math.sin(now*20)*1.5,.8,0,()=>{rr(-90,-74,120,58,8,'#f4efe2');rr(34,-60,56,46,12,'#3f8f8a');rr(56,-52,26,20,5,'#d5f0f4');for(const p of [-60,-10,62]){el(p,-10,17,17,'#33323f');el(p,-10,7,7,'#ddd')}});c.restore()}
  if(o.ponta){em(330,660,.9,0,()=>{el(6,26,86,24,'rgba(90,35,22,.4)');c.save();c.beginPath();c.rect(-140,-160,280,186);c.clip();umero(-62,128,.6,-1.15);c.restore();forma('M-86 34C-50 6 60 4 96 34Z','#b9583a')});if(o.brilho>0&&o.brilho<1)brilhos(330,600,170,9,o.brilho)}
}
let _mask=null,_mctx;
function mascara(reset){if(!_mask||reset){_mask=document.createElement('canvas');_mask.width=1100;_mask.height=600;_mctx=_mask.getContext('2d');const s=c;c=_mctx;c.save();c.translate(550,-210);c.fillStyle=gradR(0,510,560,'#c4633d','#bf5e3a','#b9583a');c.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=1+.05*Math.sin(a*5)+.04*Math.sin(a*9);c.lineTo(Math.cos(a)*500*r,510+Math.sin(a)*255*r)}c.fill();pintas(90,40,-440,330,440,690,'rgba(100,38,24,.4)',4,13);pintas(40,80,-420,330,420,690,'rgba(255,190,150,.35)',3,9);c.restore();c=s}return _mask}
function escavacao(o={}){
  fundo('escava',()=>{c.fillStyle=gradV(0,1000,'#c9683f','#a94a30');c.fillRect(-W/2,0,W,1000);for(let i=0;i<7;i++)curva(`M${-W/2} ${80+i*150}Q0 ${30+i*150+rnd(i)*60} ${W/2} ${90+i*145}`,i%2?'rgba(255,190,140,.22)':'rgba(120,40,25,.2)',26);pintas(120,7,-W/2,0,W/2,1000,'rgba(90,35,22,.3)',4,15);
    el(0,524,560,292,'#93402a');el(0,512,535,270,'#a54c31');for(const [x,y,s] of [[-560,860,.8],[540,200,.7],[590,820,1],[-590,170,.6]])pedra(x,y,s)});
  if(!o.semOsso)umero(0,510,1.22,-.1);
  if(o.terra!==0)al(o.terra??1,()=>c.drawImage(mascara(),-550,210));
  if(o.pontinha)em(0,0,1,0,()=>{c.save();c.beginPath();c.ellipse(-300,420,70,44,-.3,0,TAU);c.clip();umero(0,510,1.22,-.1);c.restore()});
}
function tenda(sem){fundo('tenda',()=>{c.fillStyle=gradV(0,800,'#f3cf8e','#e9b46c');c.fillRect(-W/2,0,W,1000);for(let i=-6;i<7;i++){c.fillStyle=i%2?'rgba(255,255,255,.16)':'rgba(190,110,50,.10)';c.beginPath();c.moveTo(0,-160);c.lineTo(i*150,760);c.lineTo(i*150+150,760);c.fill()}
  curva(`M${-W/2} 120Q${-W/4} 210 0 120Q${W/4} 210 ${W/2} 120`,'#8a5636',5);for(let i=0;i<13;i++){const x=lerp(-W/2,W/2,(i+.5)/13);el(x,150+Math.abs(Math.sin((i+.5)/13*TAU))*22,12,15,'#fff2b8')}
  
  c.fillStyle=gradV(700,1000,'#a86b41','#7d4b2d');c.fillRect(-W/2,720,W,280);rr(-W/2,706,W,30,0,'#c58755');for(let i=0;i<4;i++)curva(`M${-W/2} ${790+i*60}Q0 ${776+i*62} ${W/2} ${794+i*58}`,'rgba(70,35,20,.22)',5)})}
function noite(k=1){fundo('noite',()=>{c.fillStyle=gradV(0,800,'#1f2a56','#4a4a86','#8d6a93');c.fillRect(-W/2,0,W,1000);for(let i=0;i<90;i++)el((rnd(i)-.5)*W,rnd(i+.3)*560,1.5+rnd(i+.6)*3,1.5+rnd(i+.6)*3,'#fff6d0');morro(640,40,2,'#3a3a68',.8);morro(710,24,6,'#2f2d52')});el(W/2-200,170,62,62,'#fff3c8');el(W/2-222,158,56,56,'#2b3565')}
const trilho=(y,off=0)=>{rr(-W/2,y-2,W,120,0,'#8a6248');for(let x=-W/2-90+((off%90)+90)%90;x<W/2+90;x+=90)rr(x,y+6,44,20,4,'#5a3b2b');rr(-W/2,y,W,9,0,'#c5ccd4')};
function passageiros(){em(118,-126,.62,0,()=>bento(0,40,1,{fala:fala(),vira:1}));em(236,-136,.8,0,()=>crianca(0,40,1,{roupa:'#ffd23f'}));}
function cretaceo(o={}){fundo('creta'+(o.tarde?1:0),()=>{c.fillStyle=o.tarde?gradV(0,760,'#f0916a','#f8c58a','#ffe7b8'):gradV(0,760,'#6fc3cf','#bfe6d4','#fdf0c4');c.fillRect(-W/2,0,W,1000);
   forma(`M${-W/2} 620L-420 380L-330 440L-230 330L-60 560L120 420L300 600L460 470L${W/2} 610L${W/2} 760L${-W/2} 760Z`,o.tarde?'#c98a83':'#94bfb4');morro(640,30,2,o.tarde?'#a87a62':'#79ad86');
   for(const [x,s] of [[-600,.8],[-470,.6],[-330,.45],[210,.4],[330,.55],[470,.42]])conifera(x,700,s,o.tarde?'#5f5a4a':'#3a7a62');morro(700,14,4,o.tarde?'#bf8f5c':'#d6b27a');
   c.fillStyle='#7fc4cf';c.beginPath();c.moveTo(-W/2,742);c.bezierCurveTo(-300,716,-100,760,120,738);c.bezierCurveTo(320,720,500,752,W/2,730);c.lineTo(W/2,768);c.bezierCurveTo(400,790,200,760,60,776);c.bezierCurveTo(-200,800,-400,760,-W/2,782);c.fill();
   morro(806,8,8,o.tarde?'#b98556':'#cfa368');pintas(50,3,-W/2,830,W/2,990,'rgba(120,75,40,.25)',5,15)});
  samambaia(-W/2+90,930,1.2);samambaia(-W/2+230,975,.9,'#5fa564');samambaia(W/2-80,960,1.25,'#5fa564')}
const LEAF=[[395,300],[505,180],[560,360],[455,440]];
function arvoreComida(){em(0,0,1,0,()=>{curva('M640 1000C600 760 640 520 590 250M618 620Q560 520 470 470M612 460Q500 380 410 330M600 380Q590 370 565 380M592 300Q560 230 510 200','#7a5133',26)})}
const folhagem=(x,y,s=1,r=0)=>em(x,y,s,r,()=>{for(let i=0;i<9;i++)em(0,0,1,i*TAU/9+Math.sin(now*1.5+i)*.05,()=>{forma('M0 0C24 -20 24 -58 0 -80C-24 -58 -24 -20 0 0Z',i%2?'#4f9a55':'#6dbb63')});el(0,0,17,17,'#8bd077')});

// enterro do dinossauro: k=lama e terra acumuladas, e=erosão
const CAM=['#8f5b40','#9f6d49','#d9b27a','#b96a45'];
function enterro(o){const k=o.k||0,e=o.e||0,ys=600-270*k+e*262,yd=600+150*k,tar=o.tarde||0;
  c.fillStyle=gradV(0,640,mix('#7cc4d6','#6d7f96',o.nublado||0),mix(mix('#f8e8bf','#f7b98a',tar),'#a9b3bd',o.nublado||0));c.fillRect(-W/2,0,W,1000);
  if((o.nublado||0)<.6&&!e)al(1-(o.nublado||0)*1.6,()=>sol(-W/2+200,lerp(170,360,tar),58));
  c.save();c.translate(0,ys-600);c.globalAlpha=1-e*.4;for(const [x,s] of [[-590,.75],[-460,.5],[480,.62],[600,.85]])conifera(x,628,s*(1-e),mix('#3a7a62','#5c6a6a',o.nublado||0));c.restore();
  // chão base
  const top=(y,cor,am=8,sd=1)=>{c.beginPath();c.moveTo(-W/2-5,1005);for(let x=-W/2-5;x<=W/2+55;x+=30)c.lineTo(x,y+am*Math.sin(x/130+sd)+am*.5*Math.sin(x/57+sd*2)+(o.morro||0)*Math.pow(x/(W/2),2)*170);c.lineTo(W/2+25,1005);c.fillStyle=cor;c.fill()};
  c.save();
  const corpo=()=>{const s=.86,X=30;al(1-(o.ossos||0),()=>dino(X,yd+6,s,{deita:o.deita??1,olho:(o.deita??1)>.4?'fecha':'',cor:'verde',balanco:(o.deita??1)>.9?0:undefined}));al(o.ossos||0,()=>esqueleto(X,yd+6,s,{deita:1,osso:mix('#f3e6c8','#d9a06a',o.pedra||0)}))};
  top(yd,'#a9764e',6,2);
  if(!k)corpo();
  for(let i=3;i>=0;i--){const h=clamp(k*4-i);if(h<=0)continue;top(Math.max(yd-(i+h)*105,e?ys:0),CAM[i],9,i+3)}
  if(k){top(yd+4,'#9a6a48',5,2);// recorte: mostra o que ficou enterrado
    corpo();
    if(!(o.ossos>0)){const h=clamp(k*4);al(.62*h*(1-(o.ossos||0)),()=>{const y0=yd-Math.min(2,k*4)*105+6;c.fillStyle=CAM[0];c.fillRect(-W/2,y0,W,yd+4-y0)})}}
  if(o.pedra>0&&o.pedra<1)for(let i=0;i<22;i++){const u=(now*.35+rnd(i))%1;em(lerp(-520,520,rnd(i+.4)),lerp(ys+20,yd-40,u),1,0,()=>forma('M0 -14C8 -2 9 4 0 10C-9 4 -8 -2 0 -14Z','#a8e0f0'))}
  if(!k)samambaia(-W/2+110,680,1);
  c.restore();
  if(o.vento>0)al(o.vento,()=>{for(let i=0;i<9;i++){const u=(now*.5+rnd(i))%1,x=lerp(-W/2-200,W/2+200,u),y=90+i*56;curva(`M${x} ${y}q70 -26 130 0t130 0`,'rgba(255,255,255,.7)',7)}pintas(40,Math.floor(now*8)%50,-W/2,ys-90,W/2,ys,'rgba(190,120,80,.6)',3,8)});
}
const NUV=[[-380,170],[0,130],[380,180]];
function nuvens(A,k=1){NUV.forEach(([x,y],i)=>{const g=A?clamp(A.n[i]):(k>1?1:0),X=x+(1-Math.min(1,k))*(i-1||.4)*900;if(g>0)for(let j=0;j<16;j++){const u=(now*1.6+rnd(i*40+j))%1;al(g,()=>linha([[X-140+rnd(j+i)*280-u*20,y+40+u*430],[X-146+rnd(j+i)*280-u*20,y+66+u*430]],'#9fd3ea',6))}nuvem(X,y+Math.sin(now*1.4+i)*7,1.5,mix('#ffffff','#7d8a9c',g),mix('#dbe6ee','#5f6b7d',g))})}

function museu(){fundo('museu',()=>{c.fillStyle=gradV(0,760,'#2f6f73','#4b9490');c.fillRect(-W/2,0,W,1000);for(let i=0;i<3;i++){const x=(i-1)*430;c.fillStyle='#bfe5e2';c.beginPath();c.moveTo(x-110,560);c.lineTo(x-110,220);c.arc(x,220,110,Math.PI,0);c.lineTo(x+110,560);c.fill();rr(x-5,112,10,448,0,'#2f6f73');rr(x-110,330,220,9,0,'#2f6f73')}
   for(let i=0;i<4;i++){const x=(i-1.5)*430;rr(x-28,60,56,660,4,'#f2e2bd');rr(x-44,40,88,34,6,'#e3cb97');rr(x-44,690,88,34,6,'#e3cb97')}
   c.fillStyle=gradV(720,1000,'#b97b4b','#8c5834');c.fillRect(-W/2,720,W,280);for(let i=-8;i<9;i++)linha([[i*110,720],[i*190,1000]],'rgba(80,40,20,.25)',4)})}
const DX=48,DY=700,DS=.9;
const plinto=()=>{rr(-620,694,1240,44,12,'#e9d3a0');rr(-620,722,1240,22,8,'#c9ab6d')};
const alvo=n=>[DX+CENTRO[n][0]*DS,DY+CENTRO[n][1]*DS];
const ORDEM=['cranio','costelas','rabo','pernaF','pescoco','pernaT'],bandeja=n=>{const i=ORDEM.indexOf(n);return [-510+i*204,i%2?905:850]};
const peca=(n,x,y,k,o)=>em(x,y,DS*k,0,()=>{c.translate(-CENTRO[n][0],-CENTRO[n][1]);parte(n,o)});
const FX_X=[-215,-108,0,108,215];
function faixas(n){const L=FX_X;c.save();c.translate(0,510);c.scale(1.22,1.22);c.rotate(-.1);L.forEach((x,i)=>{const k=Array.isArray(n)?n[i]:clamp(n-i);if(k<=0)return;const h=Math.abs(x)>200?218:Math.abs(x)>90?166:126;c.save();c.beginPath();c.rect(x-70,-h/2-8+(1-k)*0,140,(h+22)*ease(k));c.clip();rr(x-60,-h/2-4,122,h+16,26,'#dfe3e4');rr(x-60,-h/2-8,122,h+10,26,'#fbfaf5');for(let j=0;j<4;j++)curva(`M${x-52} ${-h/2+18+j*h/4}l104 ${-12}`,'#dcdedb',4);c.restore()});c.restore()}
const cartao=(x,y,w,h,sel,f)=>em(x,y,1+(sel||0)*.07,0,()=>{rr(-w/2,-h/2+10,w,h,34,'rgba(110,60,30,.3)');rr(-w/2,-h/2,w,h,34,sel?'#ffe28a':'#fffaf0');f()});
const CART=[['ele',-350],['cao',0],['dino',350]];
function cartoes(ks,sel){CART.forEach(([n,x],i)=>{const k=ks[i];if(k<=0)return;em(x,430,back(k),0,()=>cartao(0,0,310,370,sel===n?1:0,()=>{if(n==='ele')elefante(-20,122,.8);if(n==='cao')cachorro(-8,122,.95);if(n==='dino')dino(20,122,.24,{cor:'verde'})}))})}
function terizinosso(x,y,s,cor){em(x,y,s,0,()=>{tubo([[-30,-110],[-100,-130],[-170,-120],[-240,-150+Math.sin(now*3)*10]],60,5,cor);el(0,-112,62,40,cor,-.2);tubo([[40,-128],[70,-150],[70,-190],[96,-208]],44,24,cor);forma('M74 -226C100 -240 130 -222 156 -204C150 -190 110 -188 84 -190Z',cor);el(104,-214,5,6,'#fff');const p=Math.sin(now*7)*.35;for(const d of [1,-1])em(-4,-92,1,d*p,()=>linha([[0,0],[18,34],[-4,62],[2,90],[24,92]],cor,17));linha([[40,-104],[56,-84],[70,-88]],cor,9)})}

// ---------- segmentos
const CENAS={
'1a'(){const z=P('opa',1.2,.2)*.35+P('jeito',1.6)*1.1;
  const A=()=>camera(z*150,500+z*85,1+z*.75,()=>{cerrado({ponta:1,brilho:S.t>S.tm.opa[0]?((q('opa')*.55)%1):0,carro:(q('estrada'))/5});
     bento(-250,935,1.15,{fala:fala(),aceno:dentro('oi',.4),pula:dentro('bento')||dentro('opa'),ox:S.t>S.tm.opa[0]?1:0,lupa:S.t>S.tm.nos[0]&&S.t<S.tm.minas[0]});
     balao(40,360,135,P('sera',.5)*(1-P('jeito',.3)),()=>q('sera')<1.9?pedra(0,10,1.2):galho(0,0,1.2))});
  const B=()=>{escavacao({pontinha:!S.A});if(!S.A)bento(-W/2+170,1010,1.05,{fala:fala(),pincel:1,braco:-.6+Math.sin(now*4)*.2})};
  troca(S.tm.cuidado[0]-.4,A,B);entra()},
'1b'(){const A=()=>{escavacao({terra:1-S.t/.7});if(S.t<1.4)brilhos(0,500,420,14,S.t/1.4);bento(-W/2+170,1010,1.05,{fala:fala(),pula:S.t<4})};
  const B=()=>{fundo('ceu1',()=>{c.fillStyle=gradV(0,1000,'#ffe9bd','#f6c98d');c.fillRect(-W/2,0,W,1000);morro(800,14,3,'#cf7a4e')});
    const v=P('voce',.6)*(1-P('pequeno',.4));al(v,()=>{em(120,850,3.1,0,()=>{crianca(0,0,1,{roupa:'#ffd23f',br:lerp(-.5,-1.35,P('braco',.8))});al(P('sentiu',.5),()=>em(26,-96,1,-1.35,()=>osso(0,8,0,44,5,'#fff')))})});
    const s=S.A,g=P('pequeno',.5),e=P('este',.6);
    em(-450,470,back(P('pequeno',.5,2.4))*(1+(s?.n===0?Math.sin(now*20)*.04:0)),0,()=>{osso(-34,20,34,-20,11);em(0,110,.42,0,()=>{el(0,-40,66,52,'#fff');el(52,-92,30,28,'#fff');forma('M78 -98L108 -88L78 -78Z','#f2a63b');el(58,-98,5,6,'#333');forma('M34 -116L44 -138L54 -120L66 -138L72 -112Z','#d9483f');el(-56,-64,24,38,'#fff',-.6);linha([[-10,8],[-10,30]],'#f2a63b',7);linha([[14,8],[14,30]],'#f2a63b',7)})});
    em(-190,470,back(g),0,()=>{osso(-66,30,66,-34,17);em(0,196,.85,0,()=>crianca(0,0,1,{roupa:'#ffd23f'}))});
    if(e>0)umero(290,470,1.02*back(e),-.12);
    bento(lerp(-W/2+190,290,P('este',.7)),940,lerp(1.1,.95,e),{fala:fala(),oy:e>.5?-1:0})};
  troca(S.tm.voce[0]-.5,A,B)},
'1c'(){fundo('ceu1',()=>{c.fillStyle=gradV(0,1000,'#ffe9bd','#f6c98d');c.fillRect(-W/2,0,W,1000);morro(800,14,3,'#cf7a4e')});umero(110,430+Math.sin(now*1.5)*8,lerp(1.02,1.25,P('isso',.8)),-.12);if(S.t<1.5)brilhos(110,430,440,14,S.t/1.5);
  const k=P('perg',.5,.5);for(let i=0;i<3;i++)em(lerp(-250,460,i/2),190+Math.sin(now*2+i)*12,back(clamp(k*2-i*.4)),(i-1)*.2,()=>{curva('M-26 -34C-22 -74 40 -68 32 -26C28 -4 2 -4 2 24','#d9483f',17);el(2,54,11,11,'#d9483f')});bento(-W/2+210,950,1.25,{fala:fala(),lupa:1,braco:-.4})},
'2a'(){tenda();const z=P('segredo',1.4,1);const bat=S.A?.bate||0;
  el(100,770,350,22,'rgba(60,30,15,.28)');umero(90,630+Math.sin(bat*40)*bat*6,1.12,-.08);if(P('p1',.4)>0&&q('p1')<6){const k=P('p1',1);linha([[-250,390],[lerp(-250,430,k),390]],'#d9483f',8);linha([[-250,370],[-250,410]],'#d9483f',8);linha([[lerp(-250,430,k),370],[lerp(-250,430,k),410]],'#d9483f',8)}
  if(q('p2')>0&&!S.A)for(let i=0;i<3;i++){const u=(now*.7+i/3)%1;al(1-u,()=>{c.beginPath();c.arc(90,620,60+u*240,0,TAU);c.strokeStyle='#fffaf0';c.lineWidth=9;c.stroke()})}
  if(S.A)S.A.ondas.forEach(o=>al(1-o.k,()=>{c.beginPath();c.arc(o.x,o.y,20+o.k*170,0,TAU);c.strokeStyle='#fffaf0';c.lineWidth=12;c.stroke()}));
  bento(-W/2+190,965,1.25,{fala:fala(),lupa:1,braco:-.5+z*-.3});entra()},
'2b'(){tenda();const v=S.t<S.tm.agora[0]+3.2,s=1-P('agora',.6,2.6);
  if(s>0)em(90,630,s,0,()=>{el(10,140,350,22,'rgba(60,30,15,.28)');umero(0,0,1.12,-.08,mix('#f1e3c3','#d3a276',P('virou',1.2)));if(q('virou')>0&&q('virou')<1.4)brilhos(0,0,420,14,q('virou')/1.4)});
  const f=P('fossil',.4)*(1-P('paleo',.3));if(f>0)em(90,270,back(f),0,()=>{rr(-190,-62,380,112,56,'#fffaf0');c.font='800 84px "Baloo 2"';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#d9483f';c.fillText('FÓSSIL',0,2)});
  const p=P('paleo',.6)*(1-P('agora',.4));if(p>0)em(W/2-200,960,1.35*back(p),0,()=>{crianca(0,0,1.3,{roupa:'#d8b98a',calca:'#7a5b3c',br:-.9});el(0,-236,72,14,'#8a6a44');rr(-40,-280,80,46,16,'#a07f55');em(62,-108,1,.5,()=>{rr(-5,-50,10,50,4,'#b9743f');forma('M-12 -50L12 -50L16 -84L-16 -84Z','#f2dfb0')})});
  cartoes([P('ele',.5),P('cao',.5),P('dino',.5)],S.A?.sel);
  bento(-W/2+180,985,1.05,{fala:fala(),pula:dentro('bem',.3)})},
'2c'(){noite();const h=1-P('quem',.8,-.4);
  al(P('nao',.5)*h,()=>{const a=i=>1-ease((q('nao')-[2.4,4.6,7][i])/1);al(.15+.85*a(0),()=>elefante(-170,800,1.15));al(.15+.85*a(1),()=>cachorro(140,800,1.05));al(.15+.85*a(2),()=>crianca(370,800,1.3,{roupa:'#ffd23f'}));});
  al(P('rocha',.5)*(1-P('nao',.5,-.4)),()=>{em(150,560,1,0,()=>{for(let i=0;i<5;i++)rr(-330+rnd(i)*20,-180+i*78,660,76,22,['#d9b27a','#b96a45','#c98a5a','#8f5b40','#a9764e'][i]);umero(0,15,.8,-.08,'#e2bd90')})});
  al(P('como',.5)*(1-P('rocha',.5,-.4)),()=>em(150,520,1,0,()=>{for(let i=0;i<3;i++)em((i-1)*210,Math.sin(now*2+i)*10,back(P('como',.5,1.6+i*.5)),(i-1)*.1,()=>{rr(-85,-100,170,200,20,'#fffaf0');[()=>umero(0,0,.26),()=>{for(const [a,b] of [[-30,30],[0,-35],[34,24]]){el(a,b,20,25,'#a56b45');for(const d of [-14,0,14])el(a+d,b-30,6,9,'#a56b45')}},()=>{forma('M-30 -44C0 -60 34 -44 30 -10C24 30 6 50 0 62C-10 40 -34 0 -30 -44Z','#f1e3c3')}][i]()})}));
  const k=P('quem',.6)*(1-P('voltar',.5,1.8));al(k,()=>dino(150,790,.85,{cor:['#262748','#2b2c50','#262748'],olho:'fecha'}));
  const tr=q('escute')-1.2;trilho(880);if(tr>0){const x=lerp(W/2+460,40,ease(tr/3.4));al(.5,()=>el(x-330,790,260,110,gradR(x-330,790,260,'rgba(255,240,170,.9)','rgba(255,240,170,0)')));trem(x,890,.95,{roda:-x/40,anda:tr<3.4})}
  bento(-W/2+180,985,1.1,{fala:fala(),pula:dentro('trem',1),ox:tr>0?1:.3});entra()},
'3a'(){noite();trilho(880);trem(20,890,1.25,{roda:0,dentro:()=>{if(P('entre',.5)>.5)passageiros()}});if(P('entre',.5)<=.5){em(-W/2+180,985,1.1,0,()=>bento(0,0,1,{fala:fala(),ox:1}))}else if(q('entre')<1.3)brilhos(300,640,260,12,(q('entre')-.3)/1);
  const k=S.A?S.A.y/130:0,s=P('pede',.5);if(s>0)em(-120,lerp(-300,0,back(s)),1,0,()=>{linha([[0,-20],[0,210+k*130]],'#f4dcaa',12);em(0,240+k*130,1,Math.sin(now*2)*.05,()=>{rr(-62,-26,124,56,28,'#b93a33');rr(-62,-32,124,56,28,'#e2574c');rr(-44,-24,60,12,6,'rgba(255,255,255,.35)')})});entra()},
'3b'(){const ids=['vamos','bebe','vovo','barco','pregui','cont','chegamos'];let pos=0;ids.forEach((d,i)=>{if(i)pos+=ease((q(d)+1)/2.4)});
  const viagem=()=>{const L=W*1.04;for(let i=0;i<7;i++){const x=(pos-i)*L;if(Math.abs(x)<L)em(x,0,1,0,()=>{quadro(i);rr(-L/2-16,0,32,1000,0,'#fff4dd')})}
    const roda=pos*L/30+now*2;trilho(880,pos*L+now*240);trem(10,888+Math.sin(now*16)*1.5,.78,{roda:-roda,anda:1,dentro:passageiros})};
  const A=S.A,cret=()=>{const tr=S.tm.psiu[0]+1.2;let sh=0;for(const d of [1.6,2.5,3.4]){const u=q('psiu')-(S.tm.psiu[1]-S.tm.psiu[0])*0-d;if(u>0&&u<.4)sh=(1-u/.4)*9}
    em(0,Math.sin(now*60)*sh,1,0,()=>{cretaceo();const k=clamp((q('dino')+.9)/4.2),x=lerp(-1500,-80,1-(1-k)**1.6),anda=k>0&&k<1;arvoreComida();
     let hx=400,hy=-560,boca=0;if(A){const [a,b]=A.cabeca;hx=(a+80)/.95-60;hy=(b-830)/.95;boca=A.mastiga>0?Math.abs(Math.sin(now*14)):A.boca}
     const bus=P('nome',.7,2.2)*(1-P('come',.5));if(bus>0)em(lerp(-1500,-150,bus),826,1,0,()=>{rr(-500,-270,1000,236,34,'#f4c93b');rr(-500,-120,1000,16,0,'#d9a31f');for(let i=0;i<8;i++)rr(-470+i*118,-236,100,92,14,'#cfeef2');for(const p of [-330,320]){el(p,-34,48,48,'#33323f');el(p,-34,20,20,'#ddd')}});
     if(k>0)dino(x,830,.95,{passo:x/42,anda,hx,hy,boca});
     LEAF.forEach(([a,b],i)=>{const u=A?A.n[i]:0;if(u<1){const [mx,my]=A?A.cabeca:[a,b],e=ease(u);folhagem(lerp(a,mx+50,e),lerp(b,my+10,e)-Math.sin(e*Math.PI)*60,(1-.6*e)*(A&&!u?1.12+Math.sin(now*4+i)*.06:1),e*3)}});
     bento(-W/2+150,995,.9,{fala:fala(),pula:dentro('dino'),ox:1,oy:-1})})};
  troca(S.tm.lugar[0]-.7,viagem,cret)},
'3c'(){const A=S.A,cres=P('viveu',5,.5);
  const a=()=>{cretaceo();const x=lerp(-80,60,P('viveu',4));if(q('viveu')<0){arvoreComida();dino(-80,830,.95,{cab:Math.sin(now*3)*.05})}else dino(lerp(-420,160,cres),830,lerp(.42,.98,cres),{anda:1,passo:now*4});bento(-W/2+150,995,.9,{fala:fala(),ox:1})};
  const b=()=>{const d=P('morreu',3,1.2);enterro({deita:d,tarde:P('morreu',3)*(1-P('chuva',1.5)),nublado:P('chuva',2)*.8});const n=P('chuva',1.4);if(n>0)nuvens(A,n)};
  troca(S.tm.ninguem[0]+1.2,a,b);if(S.t<.01)entra()},
'3d'(){const v=P('vento',7,.5);const a=()=>{const k=P('lama',4,1)*.5+P('camadas',5)*.5;
    enterro({k,ossos:P('ossos',2.5,.6),pedra:P('pedra',9,1),e:v,morro:v,nublado:.8*(1-P('lama',2,5)),vento:v>0&&v<1?1:0});if(q('lama')<5)al(1-P('lama',1,4),()=>nuvens({n:[1,1,1]}))
    ;if(dentro('pedra',.5)&&q('pedra')>6)brilhos(30,560,420,12,(q('pedra')-6)/2)};
  const b=()=>{camera(150*.35,530,1.26,()=>{cerrado({ponta:1,brilho:(now*.5)%1});bento(-230,935,1.1,{fala:fala(),pula:dentro('foi',.8),vira:0});em(20,930,1.35,0,()=>crianca(0,0,1,{roupa:'#ffd23f',br:dentro('foi',1)?-2.6:-.9}))});confete((q('foi'))/3.4)};
  troca(S.tm.ponta[0]-.4,a,b)},
'4a'(){const a=()=>{cerrado({ponta:1});const k=P('dele',.8);if(k>0)em(-90,400,back(k),0,()=>{el(0,-20,250,190,'#fffaf0');dino(-18,92,.36,{cor:'verde'})});em(-W/2+430,935,1.35,0,()=>crianca(0,0,1,{roupa:'#ffd23f'}));bento(-W/2+200,950,1.15,{fala:fala(),pula:dentro('dele')})};
  const b=()=>{escavacao({terra:0});const m=1-P('quebra',.6);if(m>0)for(const [x,y,r] of [[-70,870,.3],[330,850,-.5],[420,190,.8]])al(m*P('mais',.6,.4),()=>osso(x-80,y+r*60,x+80,y-r*60,24));
    if(q('quebra')>0&&!S.A&&q('quebra')<4)curva('M20 440l24 40l-30 30l26 44','#7c5b36',7);
    const g=P('igual',.5)*(1-P('pede',.4));if(g>0)em(W/2-230,860,2*back(g),0,()=>{crianca(0,0,1,{roupa:'#5aa3c7',br:-1.2});em(26,-96,1,-1.2,()=>rr(-12,16,25,42,9,'#fff'))});
    if(S.A)faixas(S.A.n);if(!S.A)bento(-W/2+170,1010,1.05,{fala:fala(),pincel:1})};
  troca(S.tm.mais[0]-.3,a,b);entra()},
'4b'(){const a=()=>{escavacao({terra:0});faixas(5);if(S.t<1.4)brilhos(0,500,440,14,S.t/1.4);bento(-W/2+170,1010,1.05,{fala:fala(),pula:1})};
  const b=()=>{museu();plinto();const A=S.A;PARTES.forEach(n=>al(.3,()=>peca(n,...alvo(n),1,{osso:'#17393f'})));PARTES.forEach(n=>{const e=A?.p[n];if(e)peca(n,e.x,e.y,e.k);else{const [x,y]=bandeja(n);peca(n,x,lerp(1300,y,back(P('museu',.7,.6+ORDEM.indexOf(n)*.15))),.6)}});if(A)A.fx.forEach(o=>brilhos(o.x,o.y,190,10,o.k))
    };
  troca(S.tm.museu[0]-.6,a,b)},
'4c'(){museu();plinto();const A=S.A;PARTES.forEach((n)=>{const [id,o]={cranio:['partes',.6],pescoco:['partes',3.2],costelas:['partes2',.3],rabo:['partes2',2]}[n]||[null];let b=0;if(id){const u=q(id)-o;if(u>0&&u<1.6)b=Math.sin(u/1.6*Math.PI)}const falta=['pernaT','rabo'].includes(n)?P('faltam',.6,1.5)*(1-P('primos',1.2,1.5)):0;const [x,y]=alvo(n);al(1-falta*.72,()=>peca(n,x,y-b*22,1+b*.06,{osso:mix('#f0e2c0','#ffd86b',b)}))});
  confete(S.t/3.6);
  if(A)al(A.k,()=>dino(DX,DY,DS,{cor:A.sel||'verde',balanco:0}));
  const s=P('pede',.6);if(s>0)Object.entries(CORES).forEach(([n,v],i)=>em(-300+i*200,870,back(clamp(s*1.6-i*.15))*(A?.sel===n?1.16:1),0,()=>{el(0,64,74,14,'rgba(50,25,10,.25)');rr(-64,-30,128,96,18,'#e8edf0');rr(-64,-4,128,40,0,v[0]);el(0,-30,64,22,'#c9d2d8');el(0,-30,54,17,v[0]);el(-14,-34,20,6,v[1])}));
  if(s<1)al(1-s,()=>bento(-W/2+170,990,.95,{fala:fala(),pula:S.t<3}))},
'4d'(){const a=()=>{museu();plinto();dino(DX,DY,DS,{cor:G.cor});const ic=[[0,1.6],[1,3.2],[2,4.7],[3,6.4]];ic.forEach(([i,o])=>{const k=P('hoje',.4,o)*(1-P('viu',.4));if(k>0)em(-330+i*220,860,back(k),0,()=>{rr(-85,-85,170,170,30,'#fffaf0');if(i===0)umero(0,0,.27,-.3);if(i===1){curva('M-20 -30C-16 -62 34 -56 26 -20C22 0 2 0 2 20','#d9483f',14);el(2,48,9,9,'#d9483f')}if(i===2)trem(4,48,.2);if(i===3)esqueleto(8,42,.12)})});
     if(P('viu',.5)>0)bento(-W/2+190,985,1.1,{fala:fala()})};
  const b=()=>{fundo('estante',()=>{c.fillStyle=gradV(0,1000,'#f7d9a2','#eab876');c.fillRect(-W/2,0,W,1000);rr(-560,120,1120,640,28,'#8a5636');rr(-530,150,1060,580,16,'#5f3a26');for(let r=0;r<2;r++)for(let i=0;i<3;i++)rr(-515+i*350,165+r*290,330,265,12,'#a56b45');c.fillStyle='#b97b4b';c.fillRect(-W/2,820,W,180)});
     for(let i=1;i<6;i++){const x=-350+(i%3)*350,y=300+(i>2?290:0);em(x,y,1,0,()=>{al(.35,()=>{curva('M-24 -30C-20 -66 36 -60 28 -22C24 0 2 0 2 24','#3b2418',15);el(2,54,10,10,'#3b2418')})})}
     const k=P('peca',1.6,1.5);umero(lerp(0,-350,k),lerp(880,310,k)-Math.sin(k*Math.PI)*90,lerp(.9,.44,k),-.1);if(q('peca')>3)brilhos(-350,300,190,12,(q('peca')-3)/1.6);bento(W/2-190,985,1.15,{fala:fala(),vira:1,pula:q('peca')>3})};
  const d=()=>{fundo('areia',()=>{c.fillStyle=gradV(0,600,'#8fd0ec','#e6f5ee');c.fillRect(-W/2,0,W,1000);morro(560,20,2,'#8cc06f');c.fillStyle='#f0d595';c.beginPath();c.ellipse(0,860,W*.6,270,0,0,TAU);c.fill();pintas(70,5,-W/2,650,W/2,990,'rgba(180,130,60,.35)',4,9)});sol(W/2-190,150,56);
     const e=q('missao'),esc=ease((e-3)/2),des=ease((e-7)/3.5);em(120,lerp(775,850,esc)-des*95,1.5,.15,()=>{rr(-56,-52,96,40,10,'#e2574c');rr(-30,-84,54,40,10,'#e2574c');rr(-20,-76,34,24,5,'#d5f0f4');for(const p of [-34,20]){el(p,-10,17,17,'#33323f');el(p,-10,7,7,'#ddd')}});
     c.fillStyle='#e6c57c';c.beginPath();c.ellipse(120,860,230,lerp(0,1,esc)*lerp(108,54,des)+30,0,0,TAU);c.fill();
     em(-190,930,1.7,0,()=>crianca(0,0,1,{roupa:'#ffd23f',br:e>7?-1.3+Math.sin(now*8)*.25:-.5}));if(e>10)brilhos(120,740,220,12,(e-10)/2);bento(-W/2+150,985,.95,{fala:fala()})};
  const f=()=>{cretaceo({tarde:1});for(const [x,s,v] of [[-60,1.2,0],[180,.95,1],[380,1.1,2]])terizinosso(x+Math.sin(now*.5+v)*30,900-v*26,s,'#4a3040');bento(-W/2+180,985,1.1,{fala:fala(),aceno:dentro('tchau',2),pula:dentro('tchau',2)});if(q('tchau')>0)confete(q('tchau')/4,5)};
  const T=S.t;T<S.tm.missao[0]-1?troca(S.tm.peca[0]-.4,a,b):T<S.tm.prox[0]-1?troca(S.tm.missao[0]-.4,b,d):troca(S.tm.prox[0]-.4,d,f);if(q('tchau')>0)veu((S.t-S.tm.tchau[1]-1.8)/.9)}
};

// ---------- toques. auto = o que a mão faz na versão em vídeo
const longe=(x,y,a,b)=>Math.hypot(x-a,y-b);
// Toque pelo desenho: redesenha cada objeto em volta do dedo e mede a distância até a tinta.
// Devolve o objeto mais próximo, dentro da folga (tamanho de um dedo pequeno).
let _hc,_hx;const FOLGA=34;
function tocado(objs,x,y,folga=FOLGA){if(!_hc){_hc=document.createElement('canvas');_hc.width=_hc.height=48;_hx=_hc.getContext('2d',{willReadFrequently:true})}
  let m=null,md=folga+.01;const s=c,k=48/(2*folga);for(const [id,f] of objs){_hx.setTransform(1,0,0,1,0,0);_hx.globalAlpha=1;_hx.clearRect(0,0,48,48);_hx.setTransform(k,0,0,k,24-x*k,24-y*k);c=_hx;try{f()}finally{c=s}
    const d=_hx.getImageData(0,0,48,48).data;for(let i=0;i<2304;i++)if(d[i*4+3]>60){const q=Math.hypot(i%48+.5-24,(i/48|0)+.5-24)/k;if(q<md){md=q;m=id}}}return m}
const ATOS={
escovar(){mascara(true);const cel=new Set();const cols=11,rows=3;const A={n:0,fim:false,px:null,som:0,
  passa(x,y){_mctx.save();_mctx.globalCompositeOperation='destination-out';const g=_mctx.createRadialGradient(x+550,y-210,20,x+550,y-210,92);g.addColorStop(0,'#000');g.addColorStop(.7,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');_mctx.fillStyle=g;_mctx.fillRect(x+440,y-320,220,220);_mctx.restore();
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const a=-330+i*66,b=410+j*95;if(longe(x,y,a,b)<88)cel.add(i*9+j)}A.n=cel.size/(cols*rows)},
  down(x,y){A.px=[x,y];A.passa(x,y);fx('escova')},
  move(x,y){if(!A.px){A.px=[x,y]}const d=longe(x,y,...A.px),m=Math.ceil(d/30);for(let i=1;i<=m;i++)A.passa(lerp(A.px[0],x,i/m),lerp(A.px[1],y,i/m));if(now-A.som>.32&&d>6){A.som=now;fx('escova')}A.px=[x,y];if(A.n>=.8)A.fim=true},up(){A.px=null},
  sobre(){if(A.px)em(A.px[0],A.px[1],1.5,.5,()=>{rr(-7,-110,14,64,6,'#b9743f');rr(-16,-50,32,18,4,'#8d99a3');forma('M-16 -34L16 -34L24 10L-24 10Z','#f2dfb0')})},
  dica:()=>[-200+Math.sin(now*3)*220,500],auto:[['drag',.6,7.5,u=>[-400+((u*2)%2<1?(u*2)%1:1-(u*2)%1)*800,400+u*230+Math.sin(u*70)*46]]],dur:9};return A},
maior(){const A={n:-1,fim:false,down(x,y){const t=tocado([[0,()=>em(-450,470,1,0,()=>{osso(-34,20,34,-20,11);el(0,82,42,42,'#fff')})],[1,()=>em(-190,470,1,0,()=>{osso(-66,30,66,-34,17);em(0,196,.85,0,()=>crianca(0,0,1,{}))})],[2,()=>umero(290,470,1.02,-.12)]],x,y);
    if(t===2){fx('conquista');A.fim=true}else if(t!==null&&!A.fim){A.n=t;fx('pop');voz('erro_maior')}},dica:()=>[290,500],auto:[['tap',1.2,290,480]],dur:2};return A},
toc(){const A={n:0,bate:0,ondas:[],fim:false,down(x,y){if(!A.fim&&tocado([[1,()=>umero(90,630,1.12,-.08)]],x,y)){A.n++;A.bate=1;A.ondas.push({x,y,k:0});fx('toc');if(A.n>=3)A.fim=true}},upd(d){A.bate=Math.max(0,A.bate-d*3);A.ondas.forEach(o=>o.k=Math.min(1,o.k+d*1.5))},dica:()=>[90,640],auto:[['tap',.8,20,630],['tap',1.6,90,640],['tap',2.4,170,630]],dur:3.6};return A},
palpite(){const A={sel:null,fim:false,down(x,y){if(A.sel)return;CART.forEach(([n,a])=>{if(Math.abs(x-a)<165&&Math.abs(y-430)<195){A.sel=n;G.palpite=n;fx('brilho');A.fim=true}})},dica:()=>[Math.round(Math.sin(now*1.5))*350,520],auto:[['tap',1.6,350,470]],dur:2.6,resposta:()=>'resp_'+A.sel};return A},
apito(){const A={y:0,seg:null,fim:false,down(x,y){if(A.fim)return;if(Math.abs(x+120)<(y<200+A.y?50:105)&&y<310+A.y)A.seg=y-A.y},move(x,y){if(A.seg===null||A.fim)return;A.y=clamp(y-A.seg,0,130);if(A.y>=100){A.fim=true;A.solta=.5;fx('apito')}},up(){if(A.seg!==null&&!A.fim&&A.y<12){A.fim=true;A.y=120;A.solta=.5;fx('apito')}A.seg=null},upd(d){if(A.fim){A.solta-=d;if(A.solta<0)A.y=Math.max(0,A.y-d*400)}else if(A.seg===null)A.y=Math.max(0,A.y-d*300)},dica:()=>[-120,250+Math.abs(Math.sin(now*2))*110],auto:[['drag',.8,.9,u=>[-120,245+u*135]]],dur:3,espera:1.5};return A},
folhas(){const A={n:[0,0,0,0],cabeca:[330,298],boca:0,mastiga:0,fila:[],fim:false,down(x,y){const i=tocado(LEAF.map(([a,b],i)=>[i,()=>folhagem(a,b,1.12)]).filter(([i])=>!A.n[i]&&!A.fila.includes(i)).reverse(),x,y);if(i!==null){A.fila.push(i);fx('pop')}},
  upd(d){const i=A.fila.find(j=>A.n[j]<1);const alv=i===undefined?[330,298]:[LEAF[i][0]-110,LEAF[i][1]+20];A.cabeca=A.cabeca.map((v,j)=>v+(alv[j]-v)*Math.min(1,d*5));A.mastiga=Math.max(0,A.mastiga-d);A.boca=i===undefined?0:.9;if(i!==undefined){A.n[i]=Math.min(1,A.n[i]+d*1.5);if(A.n[i]>=1){fx('nhac');A.mastiga=.9}}if(A.n.every(v=>v>=1)&&!A.fim)A.fim=true},
  dica:()=>{const i=A.n.findIndex(v=>!v);return LEAF[i<0?0:i]},auto:LEAF.map(([a,b],i)=>['tap',.8+i*1.5,a,b]),dur:7.6,espera:1.3};return A},
chuva(){const A={n:[0,0,0],lig:[0,0,0],fim:false,down(x,y){const i=tocado(NUV.map(([a,b],i)=>[i,()=>nuvem(a,b+Math.sin(now*1.4+i)*7,1.5)]).filter(([i])=>!A.lig[i]),x,y);if(i!==null){A.lig[i]=1;fx('pop')}},upd(d){A.n=A.n.map((v,i)=>A.lig[i]?Math.min(1,v+d*2):0);if(A.lig.every(v=>v)&&!A.fim)A.fim=true},dica:()=>{const i=A.lig.indexOf(0);return NUV[i<0?0:i]},auto:NUV.map(([a,b],i)=>['tap',.8+i*1,a,b]),dur:4.6,espera:1.5};return A},
gesso(){const A={n:[0,0,0,0,0],lig:[0,0,0,0,0],px:null,fim:false,
  // posição do dedo ao longo do osso, que está inclinado
  passa(x,y){if(!tocado([['osso',()=>{umero(0,510,1.22,-.1);faixas(A.lig)}]],x,y))return;const u=(x*Math.cos(.1)-(y-510)*Math.sin(.1))/1.22;let m=0;FX_X.forEach((v,i)=>{if(Math.abs(v-u)<Math.abs(FX_X[m]-u))m=i});if(!A.lig[m]){A.lig[m]=1;fx('faixa')}},
  down(x,y){A.px=[x,y];A.passa(x,y)},move(x,y){if(!A.px)return;const d=longe(x,y,...A.px),q=Math.ceil(d/40);for(let i=1;i<=q;i++)A.passa(lerp(A.px[0],x,i/q),lerp(A.px[1],y,i/q));A.px=[x,y]},up(){A.px=null},
  upd(d){A.n=A.n.map((v,i)=>A.lig[i]?Math.min(1,v+d*3):0);if(A.n.every(v=>v>=1))A.fim=true},
  dica:()=>{const i=Math.max(0,A.lig.indexOf(0)),u=FX_X[i]*1.22;return [u*Math.cos(.1),510-u*Math.sin(.1)]},auto:[0,1,2,3,4].map(i=>['tap',.7+i*.8,-262+i*131,520+(2-i)*13]),dur:5};return A},
montar(){const A={p:{},fx:[],seg:null,fim:false,ini:1};ORDEM.forEach(n=>{const [x,y]=bandeja(n);A.p[n]={x,y,k:.6,ok:false}});
  Object.assign(A,{down(x,y){const m=tocado(ORDEM.filter(n=>!A.p[n].ok).map(n=>{const e=A.p[n];return [n,()=>peca(n,e.x,e.y,e.k)]}),x,y);if(m){const e=A.p[m];A.seg=m;A.u=[(x-e.x)/e.k,(y-e.y)/e.k];A.d=[x,y];fx('pop')}},
   prende(){const e=A.p[A.seg];e.x=A.d[0]-A.u[0]*e.k;e.y=A.d[1]-A.u[1]*e.k},
   move(x,y){if(A.seg){A.d=[x,y];A.prende();const e=A.p[A.seg],[a,b]=alvo(A.seg);if(e.k>.95&&longe(e.x,e.y,a,b)<40)A.up()}},
   up(){if(!A.seg)return;const n=A.seg,e=A.p[n],[a,b]=alvo(n);A.seg=null;if(longe(e.x,e.y,a,b)<115){e.ok=true;A.fx.push({x:a,y:b,k:0});fx('encaixe')}},
   upd(d){ORDEM.forEach(n=>{const e=A.p[n],s=A.seg===n;const [a,b]=e.ok?alvo(n):bandeja(n);if(!s){const u=Math.min(1,d*9);e.x+=(a-e.x)*u;e.y+=(b-e.y)*u}e.k+=((s||e.ok?1:.6)-e.k)*Math.min(1,d*9);if(s)A.prende()});A.fx.forEach(o=>o.k=Math.min(1,o.k+d*1.3));if(ORDEM.every(n=>A.p[n].ok))A.fim=true},
   dica(){const n=ORDEM.find(n=>!A.p[n].ok)||'cranio',u=ease((now*.5%1)*1.3),b=bandeja(n),a=alvo(n);return [lerp(b[0],a[0],u),lerp(b[1],a[1],u)]},
   auto:ORDEM.map((n,i)=>['drag',.6+i*1.9,1.3,u=>{const b=bandeja(n),a=alvo(n),e=ease(u);return [lerp(b[0],a[0],e),lerp(b[1],a[1],e)]}]),dur:12.8,espera:.9});return A},
cor(){const A={sel:null,k:0,fim:false,down(x,y){if(A.sel)return;const n=tocado(Object.keys(CORES).map((n,i)=>[n,()=>{rr(-364+i*200,840,128,96,18,'#000');el(-300+i*200,840,64,22,'#000')}]),x,y);if(n){A.sel=n;G.cor=n;fx('conquista')}},upd(d){if(A.sel){A.k=Math.min(1,A.k+d*.8);if(A.k>=1)A.fim=true}},dica:()=>[-300+(Math.floor(now)%4)*200,880],auto:[['tap',1.4,-300,880]],dur:3.8};return A}
};
// paradas da viagem no tempo
function quadro(i){const L=W*1.06,ceu=(a,b)=>{c.fillStyle=gradV(0,700,a,b);c.fillRect(-L/2,0,L,1000)},chao=(cor,y=700)=>{c.fillStyle=cor;c.fillRect(-L/2,y,L,1000-y)};
  if(i===0){ceu('#1f2a56','#8d6a93');for(let j=0;j<60;j++)el((rnd(j)-.5)*L,rnd(j+.3)*520,3,3,'#fff6d0');chao('#2f2d52');el(300,170,58,58,'#fff3c8')}
  if(i===1){ceu('#ffd9c9','#fff1dc');chao('#e8b98c');rr(-330,170,250,260,20,'#bfe5f2');rr(-212,170,14,260,0,'#fff');rr(-330,292,250,14,0,'#fff');for(let j=0;j<4;j++)em(-20+j*90,90+Math.abs(j-1.5)*8,1,Math.sin(now*1.5+j)*.1,()=>{linha([[0,-150],[0,60]],'#d8a98f',4);[()=>el(0,84,28,28,'#ffd23f'),()=>nuvem(0,84,.36,'#fff','#e8eef2'),()=>brilhos(0,84,1,1,.2,'#e2574c'),()=>el(0,84,24,28,'#7fb069')][j]()});
    em(120,575,1.15,Math.sin(now*1.6)*.03,()=>{for(let j=0;j<8;j++)rr(-210+j*57,-190,16,220,8,'#fffaf0');el(-40,-46,58,54,'#e8b48c');curva('M-46 -98q16 -26 28 -6','#4a3024',9);curva('M-68 -48q10 10 20 0M-30 -48q10 10 20 0','#33262b',5);curva('M-54 -22q14 12 28 0','#a3503f',5);el(-76,-30,11,7,'rgba(240,110,100,.45)');el(-6,-30,11,7,'rgba(240,110,100,.45)');rr(6,-76,170,82,40,'#8fd0c4');for(const [a,b] of [[50,-50],[96,-30],[138,-54]])el(a,b,10,10,'#fffaf0');rr(-222,-4,430,40,18,'#fffaf0')})}
  if(i===2){ceu('#f5e3b5','#f8efd6');morro(540,20,3,'#b9c98a');chao('#d9a873',585);em(0,-85,1,0,()=>{rr(-420,330,330,340,8,'#fff6e0');forma('M-460 340L-255 200L-50 340Z','#c9684a');rr(-300,470,96,200,6,'#4a7fa6');rr(-180,440,66,76,4,'#4a7fa6');rr(-392,440,66,76,4,'#4a7fa6');ipe(480,680,1.1);crianca(120,720,1.9,{roupa:'#9ec3d9',calca:'#8a6a44',br:-1.1});em(270,712,1.5,Math.sin(now*22)*.07,()=>{forma('M-30 -44C-30 -20 -8 -8 0 6C8 -8 30 -20 30 -44Z','#d9483f');rr(-30,-52,60,14,6,'#ffd23f');rr(-4,-66,8,16,3,'#7a5133')})})}
  if(i===3){ceu('#8fd3ea','#eaf6ee');nuvem(-330,170,1);nuvem(380,230,.8);const m=(y,k,cor)=>{c.beginPath();c.moveTo(-L/2,1000);for(let x=-L/2;x<=L/2+20;x+=20)c.lineTo(x,y+Math.sin(x/70+now*k)*11);c.lineTo(L/2,1000);c.fillStyle=cor;c.fill()};m(560,1.2,'#4fa8c4');em(100,560+Math.sin(now*1.6)*9,1.25,Math.sin(now*1.2)*.04,()=>{rr(-8,-300,13,250,3,'#6b4630');rr(-120,-250,11,190,3,'#6b4630');forma('M8 -290C110 -260 110 -150 8 -120Z','#fffaf0');forma('M-108 -240C-20 -215 -20 -130 -108 -105Z','#fffaf0');forma('M-8 -290L-8 -262L-48 -276Z','#d9483f');forma('M-190 -70L160 -70C150 -10 110 16 60 20L-120 20C-160 10 -184 -20 -190 -70Z','#8a5636');rr(-190,-76,352,16,6,'#b9743f')});m(620,-1.5,'#3b93b3');m(690,1.8,'#2f7f9e')}
  if(i===4){ceu('#cfe3c4','#f7eecb');morro(590,30,5,'#9dbb7d');chao('#c79a62',620);em(0,-70,1,0,()=>{curva('M330 700C320 520 350 380 320 200','#6b4630',46);for(const [a,b,r] of [[250,190,95],[360,140,115],[450,220,90]])el(a,b,r,r*.72,'#5f9a55');em(40,715,1.15,0,()=>{const K='#a8764a',E='#7f5535';tubo([[-120,-90],[-200,-60],[-240,-20],[-270,0]],110,30,E);el(-30,-190,150,205,K);rr(-120,-60,110,66,30,E);rr(-10,-60,110,66,30,E);el(20,-150,86,130,'#c9a06f');tubo([[60,-300],[130,-320],[170,-360],[215+Math.sin(now*2)*8,-400]],60,38,K);for(const d of [-12,2,16])curva(`M${212+d} -408q10 -22 24 -20`,'#f6ead0',7);el(50,-390,74,64,K);el(96,-372,44,36,'#c9a06f');el(130,-380,13,10,'#33262b');el(72,-400,34,13,'#6b4630',.35);el(66,-404,8,10,'#201716');el(69,-407,3,3,'#fff');curva('M96 -352q18 8 30 -4','#33262b',5);for(let j=0;j<16;j++)curva(`M${-140+(j%4)*34} ${-330+Math.floor(j/4)*66}q-10 22 -4 44`,E,6)})})}
  if(i===5){const f=now*2.1,d=(Math.sin(f)+1)/2;ceu(mix('#1f2a56','#7cc6ea',d),mix('#8d6a93','#fff0d2',d));const a=f/1;em(0,620,1,0,()=>{al(d,()=>sol(Math.cos(f)*L*.36,-180-d*230,54));al(1-d,()=>{el(-Math.cos(f)*L*.36,-180-(1-d)*230,48,48,'#fff3c8')})});al(1-d,()=>{for(let j=0;j<50;j++)el((rnd(j)-.5)*L,rnd(j+.3)*500,3,3,'#fff6d0')});morro(610+Math.sin(now*.9)*26,40+Math.sin(now*.7)*18,now*.05,mix('#3a3a68','#a9c08a',d));chao(mix('#2f2d52','#c9804f',d),700)}
  if(i===6){ceu('#6fc3cf','#fdf0c4');forma(`M${-L/2} 620L-420 380L-330 440L-230 330L-60 560L120 420L300 600L460 470L${L/2} 610L${L/2} 760L${-L/2} 760Z`,'#94bfb4');for(const [x,s] of [[-560,1.2],[-400,.9],[-220,.7],[330,.8],[480,1.1],[610,1.3]])conifera(x,715,s,'#3a7a62');chao('#cfa368',705);samambaia(-100,730,1.3);samambaia(130,735,1.1,'#5fa564')}
}
