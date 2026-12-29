'use strict';
// Desenhos reutilizáveis. Mundo: 1000 de altura, x=0 no centro, largura W variável.
let c, W=1333, now=0;
const TAU=Math.PI*2, clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,k)=>a+(b-a)*k;
const ease=k=>{k=clamp(k);return k*k*(3-2*k)}, back=k=>{k=clamp(k);const s=1.7;return 1+(s+1)*(k-1)**3+s*(k-1)**2};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const mix=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(k))).toString(16).padStart(2,'0')).join('')};
const em=(x,y,s,r,f)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(s[0],s[1]);else c.scale(s,s);f();c.restore()};
const al=(a,f)=>{if(a<=.004)return;c.save();c.globalAlpha*=clamp(a);f();c.restore()};
const el=(x,y,rx,ry,cor,r=0)=>{c.beginPath();c.ellipse(x,y,rx,ry,r,0,TAU);c.fillStyle=cor;c.fill()};
const rr=(x,y,w,h,r,cor)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=cor;c.fill()};
const gradV=(y0,y1,...cs)=>{const g=c.createLinearGradient(0,y0,0,y1);cs.forEach((k,i)=>g.addColorStop(i/(cs.length-1),k));return g};
const gradR=(x,y,r,...cs)=>{const g=c.createRadialGradient(x,y,0,x,y,r);cs.forEach((k,i)=>g.addColorStop(i/(cs.length-1),k));return g};
const linha=(pts,cor,w)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const curva=(d,cor,w)=>{c.strokeStyle=cor;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))};
const forma=(d,cor)=>{c.fillStyle=cor;c.fill(new Path2D(d))};
// fundo guardado em cache para não redesenhar a cada quadro
const _cache=new Map();
function fundo(chave,f){
  const k=chave+'|'+Math.round(W); let o=_cache.get(k);
  if(!o){o=document.createElement('canvas');o.width=Math.round(W*1.5);o.height=1500;const s=c;c=o.getContext('2d');c.scale(1.5,1.5);c.translate(W/2,0);f();c=s;_cache.set(k,o);
    if(_cache.size>8)_cache.delete(_cache.keys().next().value)}
  c.drawImage(o,-W/2,0,W,1000);
}
let _papel;
function papel(){
  if(!_papel){_papel=document.createElement('canvas');_papel.width=_papel.height=256;const x=_papel.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<65536;i++){const v=rnd(i)*255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v>127?255:60;d.data[i*4+3]=Math.abs(v-127)*.11}x.putImageData(d,0,0)}
  c.fillStyle=c.createPattern(_papel,'repeat');c.fillRect(-W/2,0,W,1000);
}
// morro de borda irregular
function morro(y,amp,seed,cor,freq=1){
  c.beginPath();c.moveTo(-W/2-5,1005);
  for(let x=-W/2-5;x<=W/2+25;x+=20){const u=x*freq/260+seed*9.7;c.lineTo(x,y+amp*(Math.sin(u)+.5*Math.sin(u*2.3+seed)+.2*Math.sin(u*5.1)))}
  c.lineTo(W/2+25,1005);c.fillStyle=cor;c.fill();
}
const pintas=(n,seed,x0,y0,x1,y1,cor,r0,r1)=>{for(let i=0;i<n;i++)el(lerp(x0,x1,rnd(seed+i)),lerp(y0,y1,rnd(seed+i+.37)),lerp(r0,r1,rnd(seed+i+.71)),lerp(r0,r1,rnd(seed+i+.71))*.55,cor)};
function nuvem(x,y,s,cor='#ffffff',cor2){em(x,y,s,0,()=>{for(const [a,b,r] of [[-70,10,42],[-25,-14,56],[35,-6,50],[78,14,36]])el(a,b,r,r*.82,cor2||cor);for(const [a,b,r] of [[-72,3,38],[-25,-22,50],[33,-14,45],[76,8,31]])el(a,b,r,r*.78,cor);rr(-105,12,215,34,17,cor2||cor)})}
function sol(x,y,r){el(x,y,r*2.6,r*2.6,gradR(x,y,r*2.6,'rgba(255,236,150,.75)','rgba(255,220,120,0)'));for(let i=0;i<14;i++)em(x,y,1,i*TAU/14+now*.05,()=>{rr(r*1.18,-5,r*(.24+.06*Math.sin(now*2+i)),10,5,'#ffd75e')});el(x,y,r,r,'#ffd04a');el(x-r*.2,y-r*.2,r*.7,r*.7,'#ffdf7d')}
function ipe(x,y,s){em(x,y,s,0,()=>{curva('M0 0C-8 -60 6 -100 -4 -170M-2 -110C20 -140 50 -150 62 -190M-4 -130C-30 -160 -50 -165 -66 -200','#6b4630',16);for(const [a,b,r,k] of [[-60,-220,58,0],[0,-260,72,0],[62,-215,60,0],[-20,-205,55,0],[-65,-232,44,1],[-5,-276,56,1],[58,-230,44,1]])el(a,b,r,r*.8,k?'#ffd23f':'#eda81c');pintas(16,x+3,-100,-310,100,-180,'#ffe88a',5,11)})}
function conifera(x,y,s,k='#2f6a55'){em(x,y,s,0,()=>{rr(-11,-330,22,335,8,'#6a4733');for(let i=0;i<6;i++){const w=130-i*17,yy=-120-i*42;forma(`M${-w} ${yy+16}Q${-w*.5} ${yy-26} 0 ${yy-44}Q${w*.5} ${yy-26} ${w} ${yy+16}Q${w*.4} ${yy+2} 0 ${yy+12}Q${-w*.4} ${yy+2} ${-w} ${yy+16}Z`,mix(k,'#9ccf86',i*.09))}})}
function samambaia(x,y,s,cor='#4f9358'){em(x,y,s,0,()=>{for(let i=-3;i<=3;i++){const a=i*.42+Math.sin(now*1.1+x+i)*.03;em(0,0,1,a,()=>{curva('M0 0Q6 -50 0 -100',cor,5);for(let j=1;j<8;j++){const w=26*(1-j/9);el(-w*.6,-j*13,w*.65,5,cor,.35);el(w*.6,-j*13,w*.65,5,cor,-.35)}})}})}
function brilhos(x,y,r,n,k,cor='#ffe27a'){for(let i=0;i<n;i++){const a=i*TAU/n+rnd(i)*.8,d=r*(.4+.6*ease(k))*(.7+.5*rnd(i+9)),s=(1-k)*(.6+.7*rnd(i+4));if(s>0)em(x+Math.cos(a)*d,y+Math.sin(a)*d,s,a+k*2,()=>forma('M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z',cor))}}
function confete(k,seed=1){if(k<=0||k>=1)return;const cs=['#ff6b5e','#ffd23f','#4fb8a5','#5a9fe0','#f39ac0'];for(let i=0;i<70;i++){const x=(rnd(seed+i)-.5)*W,v=.7+rnd(i+.5)*.7,y=-60+k*v*1150;em(x+Math.sin(k*9+i)*34,y,1,k*12*(rnd(i+.2)-.5)*2,()=>rr(-9,-6,18,12,3,cs[i%5]))}}
// osso comprido com pontas arredondadas
function osso(x1,y1,x2,y2,w,cor='#f3e6c8',somb='#cdb78d'){const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);em(x1,y1,1,a,()=>{const f=(d,k)=>{c.beginPath();c.moveTo(0,-w*.95+d);c.quadraticCurveTo(L*.2,-w*.45+d,L*.5,-w*.42+d);c.quadraticCurveTo(L*.8,-w*.45+d,L,-w*.85+d);c.quadraticCurveTo(L+w*.75,-w*.55+d,L+w*.35,d);c.quadraticCurveTo(L+w*.8,w*.6+d,L,w*.85+d);c.quadraticCurveTo(L*.8,w*.45+d,L*.5,w*.42+d);c.quadraticCurveTo(L*.2,w*.45+d,0,w*.95+d);c.quadraticCurveTo(-w*.9,w*.7+d,-w*.4,d);c.quadraticCurveTo(-w*.95,-w*.7+d,0,-w*.95+d);c.fillStyle=k;c.fill()};f(w*.14,somb);f(0,cor)})}
// o osso misterioso (úmero), desenhado deitado com centro em 0,0
function umero(x,y,s,r=0,cor='#f1e3c3'){em(x,y,s,r,()=>{const d='M-262 -92C-215 -128 -160 -100 -120 -62C-60 -34 60 -34 130 -48C180 -62 232 -104 276 -74C306 -52 290 -14 276 2C300 26 300 74 262 86C212 98 176 58 126 44C50 26 -60 34 -126 58C-176 92 -236 106 -272 74C-304 44 -290 14 -286 -6C-300 -34 -296 -70 -262 -92Z';c.save();c.translate(0,14);forma(d,mix(cor,'#7c5b36',.5));c.restore();forma(d,cor);c.save();c.clip(new Path2D(d));el(0,70,330,52,mix(cor,'#a98452',.32));el(-250,-40,42,30,mix(cor,'#ffffff',.45),-.5);curva('M-90 -34Q0 -20 110 -30',mix(cor,'#ffffff',.5),9);curva('M-60 8l34 10l22 -8M90 2l28 12l-6 16M-190 20l26 -10',mix(cor,'#7c5b36',.45),4);c.restore()})}
// tubo que afina ao longo de uma curva
const bez=(P,u)=>{const v=1-u,f=i=>v*v*v*P[0][i]+3*v*v*u*P[1][i]+3*v*u*u*P[2][i]+u*u*u*P[3][i];return [f(0),f(1)]};
const nrm=(P,u)=>{const a=bez(P,Math.max(0,u-.01)),b=bez(P,Math.min(1,u+.01)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]};
function tubo(P,w0,w1,cor,lado=0){const A=[],B=[];for(let i=0;i<=24;i++){const u=i/24,p=bez(P,u),n=nrm(P,u),w=lerp(w0,w1,Math.pow(u,.8))/2;A.push([p[0]+n[0]*w,p[1]+n[1]*w]);const q=lado?w*lado:w;B.push([p[0]-n[0]*q,p[1]-n[1]*q])}c.beginPath();A.concat(B.reverse()).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=cor;c.fill()}
const CORES={verde:['#7fb069','#c9dfa0','#5d8c50'],azul:['#5aa3c7','#bfe3e6','#3e7fa6'],laranja:['#e8935a','#fbd9a5','#c76f3d'],roxo:['#9a7fc2','#dccdf0','#7760a3']};
// geometria comum ao dinossauro vivo e ao esqueleto (voltado para a direita, chão em y=0)
function geo(o={}){const l=o.deita||0,b=-232+l*122+(o.resp||0),hx=lerp(o.hx??400,500,l),hy=lerp(o.hy??-560,-38,l),t=o.balanco||0;
  return {b,l,pes:[[142,b-34],[lerp(225,300,l),b-58+l*40],[lerp(hx-150,hx-150,l),lerp(hy+150,-60,l)],[hx,hy]],rab:[[-150,b-30],[-300,b-50+l*20],[-430,lerp(-60,-24,l)+t*20],[-640,lerp(-70,-16,l)-t*46]],H:[hx,hy]}}
function dino(x,y,s,o={}){const [k,bar,esc]=typeof o.cor==='object'?o.cor:CORES[o.cor||'verde'],g=geo({...o,balanco:o.balanco??Math.sin(now*1.3)*.6,resp:Math.sin(now*1.6)*3}),b=g.b,esq=mix(k,esc,.75);
  em(x,y,[s*(o.vira?-1:1),s],0,()=>{
    el(0,4,300,20,'rgba(60,40,30,.18)');
    const perna=(px,f,q,cor)=>{if(g.l>.6){el(px,-24,66,26,cor);return}const ph=(o.passo||0)+f,sw=o.anda?Math.sin(ph)*30:0,up=o.anda?Math.max(0,Math.cos(ph))*20:0,h=-(b+20)*(1);em(px,b+20,1,0,()=>{tubo([[0,-20],[sw*.2,h*.35],[sw*.7,h*.6],[sw,h-16-up]],100,66,cor);rr(sw-38,h-32-up,80,32,14,cor);for(const n of [-22,2,26])el(sw+n+4,h-7-up,9,7,bar)})};
    perna(-88,2.2,0,esq);perna(92,5.1,0,esq);
    tubo(g.rab,150,5,k);
    // corpo
    const corpo=new Path2D(`M-215 ${b-20}C-200 ${b-112} -70 ${b-128} 20 ${b-118}C110 ${b-116} 190 ${b-96} 205 ${b-34}C214 ${b+30} 150 ${b+92} 20 ${b+100}C-120 ${b+104} -222 ${b+66} -215 ${b-20}Z`);
    c.fillStyle=k;c.fill(corpo);c.save();c.clip(corpo);el(10,b+112,232,50,mix(k,bar,.6));c.restore();
    tubo(g.pes,140,48,k);
    c.save();c.globalAlpha*=.8;for(let i=2;i<20;i++){const p=bez(g.pes,i/20),n=nrm(g.pes,i/20),w=lerp(140,48,(i/20)**.8)*.36;el(p[0]+n[0]*w,p[1]+n[1]*w,lerp(20,7,i/20),lerp(12,5,i/20),bar)}c.restore();
    // plaquinhas nas costas e manchas
    for(const [px,py] of [[-130,-88],[-70,-108],[-5,-112],[60,-108],[120,-94]])el(px,b+py+4,20,11,esc,(px)/900);
    for(const [px,py,r] of [[-120,-30,20],[-50,-52,26],[30,-30,18],[90,-58,22],[-70,14,14],[130,-10,13]])el(px,b+py,r,r*.75,mix(k,esc,.55));
    for(let i=1;i<6;i++){const p=bez(g.rab,i*.13),n=nrm(g.rab,i*.13);el(p[0]+n[0]*lerp(34,6,i/6),p[1]+n[1]*lerp(34,6,i/6),18-i*2,9-i,esc)}
    perna(-128,0,1,k);perna(138,3.3,1,k);
    // cabeça
    em(g.H[0],g.H[1],1,lerp(.12,.05,g.l)+(o.cab||0),()=>{const m=o.boca||0;
      forma(`M-34 -26C-14 -50 30 -48 44 -26C74 -24 104 -14 106 6C106 20 84 24 60 24L-10 30C-40 30 -50 -4 -34 -26Z`,k);
      em(0,14,1,m*.32,()=>forma('M-22 6L78 6C84 20 58 28 30 28C0 30 -24 26 -22 6Z',mix(k,bar,.55)));
      el(86,-6,5,4,esc);el(4,-30,22,20,k);
      if(o.olho==='fecha'||(g.l>.5)||((now%4.1)<.13))curva('M-8 -24Q6 -14 20 -24','#3a2c2c',5);else{el(6,-27,14,15,'#fff');el(9+(o.olhaX||0)*3,-25,8.5,10,'#33262b');el(12+(o.olhaX||0)*3,-29,3.2,3.6,'#fff')}
      el(-8,-2,13,8,'rgba(240,120,110,.35)');if(!m)curva('M52 16Q34 24 16 14',esc,4)})})}
// esqueleto em peças
const PARTES=['rabo','pernaT','costelas','pernaF','pescoco','cranio'];
const CENTRO={rabo:[-420,-190],pernaT:[-112,-110],costelas:[10,-256],pernaF:[118,-110],pescoco:[290,-400],cranio:[430,-565]};
function parte(n,o={}){const g=geo(o),b=g.b,k=o.osso||'#f0e2c0',z=mix(k,'#7c5b36',.42);
  const vert=(P,u0,u1,m,s0,s1)=>{for(let i=0;i<=m;i++){const u=lerp(u0,u1,i/m),p=bez(P,u),q=nrm(P,u),s=lerp(s0,s1,i/m);em(p[0],p[1],1,Math.atan2(q[1],q[0])-Math.PI/2,()=>{rr(-s*.5,-s*1.05,s*.42,s*.9,s*.16,z);rr(-s*.62,-s*.45,s*1.16,s*.95,s*.3,z);rr(-s*.62,-s*.52,s*1.16,s*.9,s*.3,k)})}};
  if(n==='rabo')vert(g.rab,.16,.99,17,36,8);
  if(n==='pescoco')vert(g.pes,.12,.93,12,44,24);
  if(n==='costelas'){for(let i=0;i<8;i++){const px=-96+i*30,h=96+Math.sin(i/7*Math.PI)*52;curva(`M${px} ${b-62}Q${px+44} ${b-52+h*.5} ${px+8} ${b-62+h}`,z,15);curva(`M${px} ${b-64}Q${px+40} ${b-54+h*.5} ${px+6} ${b-66+h}`,k,10)}vert([[-176,b-52],[-80,b-92],[60,b-92],[165,b-52]],0,1,9,42,44)}
  const pata=(px,f)=>{if(g.l>.6){osso(px-60,-20,px+60,-26,17,k,z);return}const h=-(b+0);osso(px+30*f,b+14,px,b+h*.55,21,k,z);osso(px-8,b+h*.6,px-4,-26,14,k,z);osso(px+13,b+h*.6,px+12,-26,11,k,z);for(const d of [-22,0,22])osso(px+d*.7,-20,px+d+4,-7,7,k,z)};
  if(n==='pernaT'){c.save();c.globalAlpha*=.75;c.translate(48,0);pata(-128,-.5);c.restore();el(-140,b-14,50,30,z,-.3);el(-140,b-19,50,28,k,-.3);el(-134,b-12,14,10,z);pata(-128,-.5)}
  if(n==='pernaF'){c.save();c.globalAlpha*=.75;c.translate(-46,0);pata(138,.4);c.restore();osso(168,b-52,146,b+8,17,k,z);pata(138,.4)}
  if(n==='cranio')em(g.H[0],g.H[1],1,.12,()=>{forma('M-30 -26C-10 -52 32 -50 46 -24C78 -20 104 -8 104 8L92 14L-6 14C-34 14 -44 -8 -30 -26Z',z);forma('M-30 -30C-10 -54 32 -52 46 -28C78 -24 104 -12 104 4L92 10L-6 10C-34 10 -44 -12 -30 -30Z',k);el(6,-20,14,13,'#5b4632');el(66,-10,9,6,'#5b4632');for(let i=0;i<6;i++)rr(38+i*10,8,6,13,3,k);forma('M-18 18L92 20C90 34 50 36 20 34C-6 34 -20 28 -18 18Z',k)})}
function esqueleto(x,y,s,o={}){em(x,y,[s*(o.vira?-1:1),s],0,()=>PARTES.forEach(n=>parte(n,o)))}
// Bento, o tatu
function bento(x,y,s,o={}){const f=o.fala?Math.abs(Math.sin(now*11))*.8+.2*Math.abs(Math.sin(now*17)):0,pu=Math.abs(Math.sin(now*(o.pula?7:2)))*(o.pula?26:3);
  em(x,y-pu,[s*(o.vira?-1:1),s],0,()=>{const K='#c98f63',E='#a56b45',B='#f3d9b1',R='#8a5636';
    el(0,pu/1+4,95,13,'rgba(60,40,30,.2)');
    tubo([[-60,-50],[-110,-40],[-140,-20],[-168,-52+Math.sin(now*3)*8]],40,7,E);
    rr(-48,-34,40,36,14,R);rr(14,-34,44,36,14,R);
    el(-8,-108,82,92,E);el(-14,-114,76,86,K); // casco
    for(let i=0;i<5;i++)curva(`M${-82+i*8} ${-150+i*27}Q-30 ${-168+i*33} 26 ${-150+i*29}`,E,7);
    el(24,-92,46,68,B);for(let i=0;i<4;i++)curva(`M-10 ${-120+i*20}Q24 ${-110+i*20} 58 ${-122+i*20}`,'#e0bd8d',4);
    // cabeça
    em(26,-190,1,(o.cab||0)+Math.sin(now*2.2)*.02,()=>{
      em(-36,-44,1,-.35+Math.sin(now*1.7)*.05,()=>{el(0,-28,19,40,E);el(3,-26,11,29,'#eab08e')});em(12,-54,1,.12-Math.sin(now*1.7)*.05,()=>{el(0,-26,18,38,E);el(2,-24,10,28,'#eab08e')});
      el(0,0,60,54,K);if(f)em(34,20,1,f*.24,()=>forma('M-20 4L62 2C64 16 40 24 14 24C-8 24 -22 18 -20 4Z','#b35a4c'));
      forma('M10 -30C50 -30 96 -8 102 8C104 22 90 26 66 28C36 34 0 40 -20 34Z',K);forma('M0 26C30 34 66 28 92 22C84 34 40 44 8 42Z',B);
      el(98,8,13,11,'#4a3030');el(95,4,4,3,'#a98080');
      if((now%3.7)<.12||o.olho==='fecha')curva('M8 -14Q20 -4 32 -14','#33262b',5);else{el(20,-12,15,17,'#fff');el(23+(o.ox||0)*4,-10+(o.oy||0)*4,9,11,'#33262b');el(26+(o.ox||0)*4,-14+(o.oy||0)*4,3.6,4,'#fff')}
      el(12,14,14,9,'rgba(240,110,100,.35)');
      // chapéu
      el(-6,-44,74,15,'#5f7f4a');forma('M-52 -46C-50 -92 -30 -100 -6 -98C20 -100 40 -90 42 -48Z','#6f9356');rr(-52,-58,95,13,5,'#e9c25a')});
    // braços
    const m=o.aceno?Math.sin(now*9)*.35-2.2:(o.braco??.5);em(46,-120,1,m,()=>{tubo([[0,0],[14,16],[22,34],[26,56]],28,20,K);el(27,60,13,13,E);if(o.pincel)em(27,62,1,.3,()=>{rr(-5,0,10,46,4,'#b9743f');rr(-11,42,22,14,3,'#8d99a3');forma('M-11 56L11 56L15 86L-15 86Z','#f2dfb0')});if(o.lupa)em(27,62,1,.2,()=>{rr(-5,0,10,34,4,'#7a4b32');el(0,62,32,32,'#e9c25a');el(0,62,25,25,'rgba(210,240,250,.85)');curva('M-12 54Q-8 44 4 44','#fff',5)})});
    em(-40,-122,1,.5,()=>{tubo([[0,0],[-2,18],[0,34],[6,50]],28,20,K);el(6,52,13,13,E)});
    // lenço
    forma('M-22 -148Q20 -128 66 -150L58 -132Q40 -118 34 -100Q24 -120 -14 -134Z','#e2574c');
  })}
function elefante(x,y,s,o={}){em(x,y,s,0,()=>{const K='#93a4b5',E='#74869a';el(0,3,130,12,'rgba(60,40,30,.18)');for(const p of [-70,50])rr(p,-90,42,92,14,E);tubo([[-105,-140],[-130,-120],[-132,-90],[-126,-66]],14,8,E);el(-10,-140,112,82,K);for(const p of [-92,28])rr(p,-90,44,92,14,K);el(92,-176,62,58,K);tubo([[132,-176],[176,-160],[168,-90],[158+Math.sin(now*2)*10,-46]],46,20,K);forma('M118 -146C140 -132 150 -132 164 -140C150 -118 128 -118 112 -130Z','#fff6e2');em(66,-186,[1+Math.sin(now*2.4)*.05,1],0,()=>{el(0,6,46,58,E);el(3,6,33,44,'#d9a7a7')});el(114,-190,8,10,'#33262b');el(116,-193,3,3,'#fff')})}
function cachorro(x,y,s,o={}){em(x,y,s,0,()=>{const K='#d99b5b',E='#a96b38';el(0,3,110,12,'rgba(60,40,30,.18)');em(-86,-130,1,-.7+Math.sin(now*9)*.3,()=>tubo([[0,0],[-14,-18],[-20,-40],[-14,-62]],24,12,K));for(const p of [-68,40])rr(p,-78,30,80,12,E);el(-8,-104,92,50,K);for(const p of [-84,22])rr(p,-84,32,86,12,K);el(76,-168,50,48,K);el(116,-150,36,26,'#f3dcb8');el(142,-162,12,10,'#33262b');curva('M120 -136Q132 -128 142 -138','#33262b',4);rr(118,-134,16,20,8,'#ee7f80');em(48,-192,1,.25,()=>el(0,22,20,42,E));el(88,-176,8,10,'#33262b');el(90,-179,3,3,'#fff');curva('M40 -130Q66 -110 94 -124','#d9483f',12)})}
function crianca(x,y,s,o={}){em(x,y,s,0,()=>{const P='#e8b48c',H='#4a3024';el(0,3,46,8,'rgba(60,40,30,.18)');rr(-24,-44,19,46,8,o.calca||'#4a6a9a');rr(5,-44,19,46,8,o.calca||'#4a6a9a');rr(-32,-108,64,72,20,o.roupa||'#e9695a');em(26,-96,1,o.br??-.5,()=>{rr(-8,0,17,52,8,o.roupa||'#e9695a');el(0,54,10,10,P)});em(-26,-96,1,.4,()=>{rr(-8,0,17,50,8,o.roupa||'#e9695a');el(0,52,10,10,P)});el(0,-146,44,42,P);forma('M-46 -146C-50 -204 48 -206 46 -146C30 -170 6 -176 -10 -168C-24 -164 -36 -160 -46 -146Z',H);el(-14,-142,5,7,'#33262b');el(16,-142,5,7,'#33262b');curva('M-10 -126Q2 -114 14 -126','#a3503f',4);el(-24,-130,8,5,'rgba(240,110,100,.4)');el(26,-130,8,5,'rgba(240,110,100,.4)')})}
function trem(x,y,s,o={}){em(x,y,s,0,()=>{const r=(px,py,q)=>em(px,py,1,(o.roda||0)/q*40,()=>{el(0,0,q,q,'#3b3f55');el(0,0,q*.72,q*.72,'#e9c25a');for(let i=0;i<4;i++)em(0,0,1,i*Math.PI/4,()=>rr(-q*.66,-3,q*1.32,6,3,'#3b3f55'));el(0,0,q*.2,q*.2,'#3b3f55')});
  // locomotiva voltada para a esquerda
  for(let i=0;i<5;i++){const k=((now*.7+i/5)%1);al((1-k)*.8,()=>el(-262+k*150*(o.anda?1:.2),-270-k*110,16+k*36,14+k*30,'#fff'))}
  rr(-290,-250,54,80,8,'#3b3f55');rr(-300,-262,74,20,8,'#e9c25a');rr(-330,-176,210,116,54,'#d9483f');rr(-330,-126,210,16,0,'#b93a33');el(-332,-118,14,40,'#e9c25a');rr(-180,-196,30,30,12,'#e9c25a');
  rr(-130,-262,150,206,14,'#e2574c');rr(-146,-280,182,28,12,'#3b3f55');rr(-104,-230,98,86,12,'#cfeef2');
  forma('M-352 -30L-300 -74L-300 -30Z','#3b3f55');rr(-320,-66,350,26,8,'#3b3f55');
  rr(28,-52,30,10,4,'#3b3f55');rr(56,-186,300,130,18,'#3f8f8a');rr(44,-262,324,26,13,'#e9c25a');for(const p of [64,200,336])rr(p,-250,12,80,4,'#2f716d');rr(56,-74,300,14,0,'#2f716d');
  if(o.dentro)o.dentro();
  rr(56,-150,300,94,18,'#3f8f8a');for(let i=0;i<5;i++)el(92+i*57,-104,14,14,'#ffd98a');
  r(-262,-28,28);r(-196,-28,28);r(-70,-38,40);r(112,-28,28);r(300,-28,28)})}
function mao(x,y,p){em(x,y,p?.92:1,-.35,()=>{c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=14;forma('M-14 6C-16 -6 14 -6 14 6L16 62C40 56 66 66 66 88L62 130C60 156 36 166 10 164C-18 162 -34 144 -46 118L-60 92C-64 78 -46 70 -34 82L-16 100Z','#fff');c.shadowBlur=0;curva('M-14 6C-16 -6 14 -6 14 6L16 62C40 56 66 66 66 88L62 130C60 156 36 166 10 164C-18 162 -34 144 -46 118L-60 92C-64 78 -46 70 -34 82L-16 100Z','#4a3a3a',5)})}
