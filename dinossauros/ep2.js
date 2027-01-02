'use strict';
// Episódio 2: Os primeiros moravam aqui. Usa os desenhos de arte.js e os cenários de ep1.js
// ---------- bichos
// Buriolestes: anda em duas pernas; chão em y=0, cabeça em cerca de -250, virado para a direita
function buri(x,y,s,o={}){const K='#d98b4e',B='#f8e2b8',E='#a65f2e';em(x,y,[s*(o.vira?-1:1),s],0,()=>{const f=now*7,b=o.anda?Math.abs(Math.sin(f))*6:Math.sin(now*1.7)*2;
  el(20,2,170,12,'rgba(60,40,30,.2)');
  const perna=(px,q,cor)=>{const w=o.anda?Math.sin(f+q)*.42:0,u=o.anda?Math.max(0,Math.cos(f+q))*14:0;em(px,-138-b,1,w,()=>{tubo([[0,-14],[20,10],[40,26],[30,58]],66,26,cor);tubo([[30,56],[8,74],[-6,88],[2,122+b-u]],24,14,cor);em(2,128+b-u,1,-w,()=>{for(const t of [0,14,28])el(14+t*.7,2-t*.08,17-t*.2,7,cor);el(-4,0,12,7,cor)})})};
  perna(6,Math.PI,mix(K,E,.6));
  tubo([[-34,-150-b],[-150,-168],[-250,-150],[-390,-186+Math.sin(now*2.4)*(o.anda?18:9)]],84,5,K);
  for(let i=0;i<7;i++){const P=[[-34,-150-b],[-150,-168],[-250,-150],[-390,-186]],p=bez(P,.12+i*.11),n=nrm(P,.12+i*.11),h=lerp(30,5,i/6);linha([[p[0]-n[0]*h,p[1]-n[1]*h],[p[0]+n[0]*h*.2,p[1]+n[1]*h*.2]],E,9-i)}
  em(26,-152-b,1,-.1,()=>{el(0,0,104,50,K);c.save();c.beginPath();c.ellipse(0,0,104,50,0,0,TAU);c.clip();el(6,40,104,30,B);for(let i=0;i<5;i++)linha([[-66+i*32,-54],[-60+i*32,-22]],E,10);c.restore()});
  tubo([[94,-164-b],[142,-168-b],[150,-206-b],[188,-222-b]],74,40,K);tubo([[106,-146-b],[150,-150-b],[162,-190-b],[190,-206-b]],24,14,B);
  em(196,-222-b,1,(o.cab||0),()=>{const m=o.boca||0;forma('M-26 -16C-14 -36 22 -36 40 -20C62 -16 88 -8 90 4C88 12 70 14 50 14L-6 20C-30 18 -34 -2 -26 -16Z',K);em(4,12,1,m*.3,()=>forma('M-14 2L80 -2C80 8 58 14 36 16C10 18 -10 14 -14 2Z',B));el(80,-2,3.5,3,E);
    if(o.olho==='fecha'||(now%3.9)<.13)curva('M8 -14Q18 -6 28 -14','#3a2c2c',4);else{el(17,-15,13,14,'#fff');el(20+(o.ox||0)*3,-14,8,9.5,'#33262b');el(22+(o.ox||0)*3,-18,3,3.4,'#fff')}});
  em(100,-132-b,1,Math.sin(now*3)*.08,()=>{tubo([[0,0],[8,16],[24,22],[34,14]],20,11,K);for(const d of [-5,2,9])linha([[34,14],[44,12+d]],E,4)});
  perna(-12,0,K)})}
// Velociraptor: mesmo porte do Buriolestes, com penas e a garra curva no pé
function veloci(x,y,s,o={}){const K='#7d8fa3',B='#f1ead9',E='#46586b',R='#b8604a';em(x,y,[s*(o.vira?-1:1),s],0,()=>{const b=Math.sin(now*1.6)*2;
  el(10,2,170,12,'rgba(60,40,30,.2)');
  const pena=(px,py,r,l,w,cor)=>em(px,py,1,r,()=>{forma(`M0 0C${l*.3} ${-w} ${l*.8} ${-w} ${l} 0C${l*.8} ${w} ${l*.3} ${w} 0 0Z`,cor);linha([[4,0],[l*.85,0]],'rgba(255,255,255,.35)',2)});
  const perna=(px,cor)=>em(px,-132-b,1,0,()=>{tubo([[0,-14],[22,10],[40,26],[28,56]],68,24,cor);tubo([[28,54],[6,72],[-6,86],[2,118+b]],22,12,'#c9a45c');em(2,124+b,1,0,()=>{el(18,2,24,6,'#c9a45c');el(32,2,12,5,'#c9a45c');tubo([[2,-2],[4,-16],[10,-24],[20,-24]],12,9,'#c9a45c');forma('M14 -31C32 -38 50 -26 48 -2C42 -14 34 -20 16 -18Z','#33262b')})});
  perna(8,mix(K,E,.55));
  const T=[[-34,-152-b],[-150,-166],[-250,-160],[-372,-178+Math.sin(now*2)*7]];
  for(let i=0;i<9;i++){const p=bez(T,.45+i*.066);pena(p[0],p[1],Math.PI-.55+i*.03,62,11,i%2?E:R);pena(p[0],p[1],Math.PI+.55-i*.03,62,11,i%2?E:R)}pena(T[3][0]+10,T[3][1],Math.PI,76,13,R);
  tubo(T,76,10,K);
  em(26,-152-b,1,-.08,()=>{el(0,0,102,48,K);c.save();c.beginPath();c.ellipse(0,0,102,48,0,0,TAU);c.clip();el(10,40,104,28,B);c.restore();for(let f=0;f<4;f++)for(let i=7;i>=0;i--){const u=-78+i*24+f%2*12,v=[24,6,-14,-34][f]-(Math.abs(u)>70&&f===3?-12:0);if(Math.abs(u)<92)pena(u,v,Math.PI-.28,38,9,(i+f)%3?mix(K,E,.25+.3*((i+f)%2)):'#98a9ba')}});
  for(let i=0;i<9;i++){const p=bez(T,.04+i*.05),h=34-i*3;pena(p[0],p[1]-h*.55,Math.PI+.16,40,8,i%2?'#98a9ba':mix(K,E,.45));pena(p[0],p[1]+h*.35,Math.PI-.16,40,8,i%2?mix(K,E,.45):'#98a9ba')}
  tubo([[92,-162-b],[138,-168-b],[146,-204-b],[184,-220-b]],72,38,K);for(let i=0;i<5;i++){const p=bez([[92,-162-b],[138,-168-b],[146,-204-b],[184,-220-b]],.2+i*.15);pena(p[0]+6,p[1]-12+i,2.5,34,8,i%2?'#98a9ba':mix(K,E,.45));pena(p[0]+10,p[1]+6,2.3,30,7,i%2?mix(K,E,.45):'#98a9ba')}
  for(let i=0;i<4;i++)pena(184-i*13,-240-b+i*7,Math.PI+.75-i*.16,40,8,R);
  em(192,-220-b,1,0,()=>{forma('M-26 -14C-14 -34 20 -34 40 -18C66 -12 98 -4 102 5C98 13 76 13 52 14L-6 20C-30 18 -34 -2 -26 -14Z',K);forma('M-10 14L92 8C84 15 60 18 38 20C12 22 -6 20 -10 14Z',B);el(92,1,3.2,2.8,E);if((now%4.1)<.13)curva('M8 -12Q18 -4 28 -12','#33262b',4);else{el(17,-13,12.5,13.5,'#fff');el(20,-12,7.6,9,'#33262b');el(22,-16,3,3.4,'#fff')}});
  em(92,-138-b,1,Math.sin(now*2)*.04,()=>{for(let i=0;i<7;i++)pena(8+i*3,8+i*3,2.75-i*.16,86-i*5,11,i%2?R:E);tubo([[0,0],[10,18],[28,24],[42,12]],26,11,K);for(const d of [-4,3,10])linha([[42,12],[54,10+d]],'#33262b',4)});
  perna(-12,K)})}
// Rincossauro: réptil de quatro patas, com bico. Não é dinossauro
function rinco(x,y,s,o={}){const K='#8c9a6b',B='#d8dcb0',E='#66734a';em(x,y,[s*(o.vira?-1:1),s],0,()=>{el(0,3,170,13,'rgba(60,40,30,.2)');for(const p of [-84,78])rr(p,-54,40,58,14,E);tubo([[-100,-70],[-160,-60],[-200,-34],[-240,-16]],60,8,K);el(-6,-84,128,68,K);c.save();c.beginPath();c.ellipse(-6,-84,128,68,0,0,TAU);c.clip();el(0,-26,128,34,B);pintas(14,5,-110,-150,100,-90,E,6,14);c.restore();for(const p of [-108,56])rr(p,-56,42,60,14,K);
  em(120,-96,1,Math.sin(now*1.6)*.05+(o.come?.25:0),()=>{el(16,0,58,46,K);forma('M44 -26C84 -24 98 -2 92 24C78 18 60 20 44 22Z','#e6cf96');forma('M34 22C54 18 72 22 82 30C66 40 44 40 26 34Z',B);if((now%4.3)<.13)curva('M14 -12Q24 -4 34 -12','#33262b',4);else{el(24,-13,11,12,'#fff');el(26,-12,7,8,'#33262b');el(28,-15,2.6,3,'#fff')}el(8,10,12,7,'rgba(240,120,110,.3)')})})}
const besouro=(x,y,s)=>em(x,y,s,0,()=>{for(const d of [-26,0,26]){linha([[d,-8],[d-12,10]],'#2d2a3a',5);linha([[d+6,-8],[d+16,10]],'#2d2a3a',5)}el(0,-22,48,30,'#3f6f8a');c.beginPath();c.moveTo(-14,-50);c.quadraticCurveTo(-4,-22,-12,6);c.strokeStyle='#2b5068';c.lineWidth=4;c.stroke();el(46,-20,20,18,'#2d2a3a');el(53,-24,4,4,'#fff');curva('M58 -34Q70 -46 82 -42','#2d2a3a',4);el(-16,-36,14,6,'rgba(255,255,255,.35)',-.3)});
const lagarto=(x,y,s)=>em(x,y,s,0,()=>{const K='#7fae62',E='#567d43';tubo([[-50,-24],[-100,-20],[-130,-34],[-170,-10+Math.sin(now*3)*8]],26,4,K);for(const p of [-40,34])linha([[p,-18],[p-10,0],[p+8,2]],E,10);el(0,-26,66,20,K);for(let i=0;i<5;i++)el(-40+i*20,-34,6,5,E);el(74,-34,30,19,K);el(82,-42,6,7,'#fff');el(84,-42,4,5,'#33262b');curva('M80 -26Q94 -22 102 -30',E,3)});
function cavalo(x,y,s){em(x,y,s,0,()=>{const K='#b5774a',E='#6d4128';el(0,3,120,11,'rgba(60,40,30,.18)');tubo([[-94,-150],[-130,-140],[-132,-90],[-124,-56]],20,12,E);for(const p of [-72,50])rr(p,-110,22,112,9,mix(K,E,.5));el(-10,-142,96,50,K);for(const p of [-90,34])rr(p,-114,24,116,9,K);for(const p of [-90,34])rr(p,-14,24,16,5,E);tubo([[58,-150],[84,-180],[92,-214],[108,-240]],70,44,K);tubo([[38,-170],[58,-206],[68,-240],[92,-266]],22,20,E);em(112,-244,1,.55,()=>{el(24,0,54,27,K);el(62,3,24,20,mix(K,'#f3dcb8',.5));el(72,-2,4,4,E)});forma('M88 -262L96 -298L112 -266Z',K);el(122,-250,6,8,'#33262b');el(124,-253,2.4,2.4,'#fff')})}
const casa=(x,y,s)=>em(x,y,s,0,()=>{rr(-120,-190,240,192,8,'#fff1d6');forma('M-150 -182L0 -310L150 -182Z','#d9583f');rr(-26,-104,56,106,8,'#8a5636');el(18,-52,5,5,'#ffd23f');for(const p of [-98,50]){rr(p,-150,50,50,7,'#8fd0ea');rr(p+22,-150,6,50,0,'#fff');rr(p,-128,50,6,0,'#fff')}});
// ---------- pegada de três dedos (vista de cima, dedos para cima)
const DEDO=['M-34 6C-66 -30 -104 -66 -112 -112C-112 -134 -92 -136 -80 -120C-58 -86 -26 -52 -4 -14Z','M-24 -6C-30 -60 -26 -130 -8 -178C0 -194 12 -192 16 -176C30 -128 32 -60 24 -6Z','M4 -14C28 -52 60 -86 82 -120C94 -136 114 -132 112 -110C104 -66 66 -30 36 8Z'];
const DC=[[-84,-92],[2,-124],[86,-92]];
const PALMA='M-42 4C-34 -26 34 -26 44 4C50 36 24 66 0 68C-26 66 -52 36 -42 4Z';
function pegada(x,y,s,r=0,o={}){em(x,y,s,r,()=>{const cor=o.cor||'#6f2f1e';if(!o.lisa){c.save();c.translate(5,8);for(const d of [PALMA,...DEDO]){c.strokeStyle='rgba(255,205,165,.5)';c.lineWidth=9;c.stroke(new Path2D(d))}c.restore()}for(const d of [PALMA,...DEDO])forma(d,cor);(o.luz||[]).forEach((k,i)=>{if(k>0)al(k,()=>forma(DEDO[i],'#ffd86b'))});if(o.luz)forma(PALMA,cor);if(o.brilho>0)al(o.brilho,()=>{for(const d of [PALMA,...DEDO])forma(d,'#ffd86b')})})}
// ---------- cenários
function pampa(o={}){fundo('pampa',()=>{c.fillStyle=gradV(0,640,'#86c9e8','#d6eef0','#fff3d8');c.fillRect(-W/2,0,W,1000);morro(500,36,2,'#b4d08a',.6);morro(560,40,5,'#98c06d',.7);for(const [x,s] of [[-420,.28],[-380,.22],[300,.3]])conifera(x,565,s,'#5d8c50');morro(640,34,1,'#7fae58',.8);
    forma(`M${-W/2} 800C-300 740 -60 770 120 800C300 830 480 800 ${W/2} 770L${W/2} 1000L${-W/2} 1000Z`,'#b9593a');curva(`M${-W/2} 802C-300 742 -60 772 120 802C300 832 480 802 ${W/2} 772`,'#5f9246',22);pintas(60,12,-W/2,850,W/2,990,'rgba(90,35,22,.3)',4,13);
    for(let i=0;i<26;i++){const x=(rnd(i+3)-.5)*W,y=660+rnd(i+8)*80;curva(`M${x} ${y}l-6 -20M${x} ${y}l2 -25M${x} ${y}l9 -18`,'#5f9246',4)}for(const [x,y,r] of [[-230,900,70],[180,930,96],[470,890,60]])el(x,y,r,r*.24,'#a8d3e0')});
  sol(W/2-190,170,56);for(let i=0;i<3;i++)nuvem(((i*520+now*6)%(W+400))-W/2-200,140+i*66,.7+i*.12,'#fff','#dcecf2')}
function barro(){fundo('barro',()=>{c.fillStyle=gradR(0,500,820,'#cb7049','#b85c3a','#a04b30');c.fillRect(-W/2,0,W,1000);for(let i=0;i<9;i++)curva(`M${-W/2} ${70+i*118}Q${-W/4} ${40+i*118+rnd(i)*50} 0 ${80+i*116}T${W/2} ${70+i*118}`,i%2?'rgba(255,200,155,.2)':'rgba(110,40,25,.16)',20);pintas(130,21,-W/2,0,W/2,1000,'rgba(90,35,22,.25)',3,11);for(const [x,y,s] of [[-W/2+70,900,.6],[W/2-90,860,.7],[W/2-60,200,.45]])pedra(x,y,s)})}
function triassico(){fundo('trias',()=>{c.fillStyle=gradV(0,700,'#8fcbd0','#dcecd0','#fdeec2');c.fillRect(-W/2,0,W,1000);morro(560,30,4,'#a8c3a0',.7);morro(620,22,7,'#86ab7c');for(const [x,s] of [[-590,.75],[-470,.55],[-250,.4],[260,.42],[420,.6],[590,.8]])conifera(x,668,s,'#3f7d5b');
    morro(664,10,3,'#c97b4f');c.fillStyle='#86c5cc';c.beginPath();c.moveTo(-W/2,704);c.bezierCurveTo(-300,680,-60,724,160,700);c.bezierCurveTo(360,684,520,716,W/2,696);c.lineTo(W/2,742);c.bezierCurveTo(380,764,200,730,20,748);c.bezierCurveTo(-200,768,-420,730,-W/2,750);c.fill();morro(776,8,6,'#bf6b44');pintas(60,31,-W/2,810,W/2,990,'rgba(95,40,25,.25)',5,14)});
  for(let i=0;i<5;i++){const u=(now*.05+i/5)%1;al(Math.sin(u*Math.PI)*.7,()=>curva(`M${lerp(-W/2,W/2,u)} ${716+(i%3)*9}q26 -7 52 0`,'#d8f0f0',5))}}
// moita com três samambaias juntas; abre>0 afasta as folhas
function moita(x,y,s,abre=0){em(x,y,s,0,()=>{for(const [a,b,k,r] of [[-58,0,1,-.25],[58,0,1.02,.25],[0,12,1.2,0]]){const d=a<0?-1:a>0?1:0;em(a+d*abre*90,b+(d?0:abre*60),d?1:1-abre*.45,r+d*abre*.5,()=>samambaia(0,0,k*1.35,d?'#4f9358':'#5fa564'))}})}
const FOL=[[-190,360],[30,330],[215,430],[-215,560],[10,560],[190,640]],FR=[.4,-.5,1,-.9,.2,2.2],FC=['#d99a3a','#c4653a','#e0b04a','#b9803a','#cf7a3c','#d9a24a'];
const folhaSeca=(x,y,s,r,cor)=>em(x,y,s,r,()=>{c.save();c.translate(6,12);forma('M0 -118C74 -84 82 34 0 104C-82 34 -74 -84 0 -118Z','rgba(70,25,12,.25)');c.restore();forma('M0 -118C74 -84 82 34 0 104C-82 34 -74 -84 0 -118Z',cor);curva('M0 -106L0 134M0 -50L36 -76M0 -50L-36 -76M0 0L46 -32M0 0L-46 -32M0 48L36 20M0 48L-36 20','rgba(90,45,15,.5)',6)});
const folhas2=A=>FOL.forEach(([x,y],i)=>{const e=A?A.f[i]:{x,y,k:0};if(e.k<1)al(1-e.k,()=>folhaSeca(e.x,e.y,1.12,FR[i]+e.k*1.2,FC[i]))});
// caminho de pegadas, da esquerda para a direita
const PEG=[[-500,700,1.25],[-330,540,1.4],[-140,640,1.2],[50,480,1.4],[240,580,1.25],[410,430,1.4]];
const caminho=A=>PEG.forEach(([x,y,r],i)=>pegada(x,y,.72,r,{brilho:A?A.n[i]:0}));
const ossinho=(x,y,s,r=-.3)=>em(x,y,s,r,()=>osso(-52,0,52,0,20,'#f3e6c8','#c9ad7c'));
const TAM=[['cao',-350],['cav',0],['casa',350]];
const tamanhos=(ks,sel)=>TAM.forEach(([n,x],i)=>{if(ks[i]>0)em(x,430,back(ks[i]),0,()=>cartao(0,0,310,370,sel===n?1:0,()=>{if(n==='cao')cachorro(-8,140,.5);if(n==='cav')cavalo(-4,140,.82);if(n==='casa')casa(0,146,.98)}))});
const MOI=[[-290,840],[60,905],[372,850]],BICHO=['bes','lag','dino'];
const BX=60,BY=880,BS=.92,RX=-360,RS=2.4;
const rafa=(x=RX,y=BY,s=RS)=>crianca(x,y,s,{roupa:'#ffd23f'});
const FILA=[['peq'],['med'],['gig']];
const bichoFila=n=>{if(n==='peq')buri(-480,694,.42);if(n==='med')dino(-205,694,.27,{cor:'azul'});if(n==='gig')dino(320,694,.62,{cor:G.cor})};
// dois cartões lado a lado: o dinossauro do episódio e o famoso
const DUO=[['buri',-322],['vel',322]];
const duoBicho=n=>n==='buri'?buri(-290,690,.72):veloci(354,690,.72);
function duo(k,sel){DUO.forEach(([n,x],i)=>{const d=k[i];if(d>0)em(x,470,back(d)*(sel===n?1.03:1),0,()=>{rr(-304,-240,608,560,36,'rgba(110,60,30,.3)');rr(-304,-250,608,560,36,sel===n?'#ffe28a':'#fffaf0');em(-x,-470,1,0,()=>duoBicho(n));c.font='800 54px "Baloo 2"';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#4a3024';c.fillText(n==='buri'?'Buriolestes':'Velociraptor',0,272)})})}
const placa=(x,n,k)=>em(x,806,back(k),0,()=>{el(0,0,48,48,'#ffd23f');c.font='800 62px "Baloo 2"';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#4a3024';c.fillText(n,0,5)});
const janela=i=>{if(i!==2){quadro([0,1,0,5][i]);return}const L=W*1.06;c.fillStyle=gradV(0,700,'#6fc3cf','#fdf0c4');c.fillRect(-L/2,0,L,1000);morro(610,26,2,'#94bfb4');c.fillStyle='#cfa368';c.fillRect(-L/2,700,L,300);for(const [x,s] of [[-520,.9],[-380,.6],[470,.8]])conifera(x,712,s,'#3a7a62');dino(-40,720,.7,{cor:G.cor,boca:Math.abs(Math.sin(now*5))*.6});folhagem(345,372,.8,.3)};

// a estante do Museu do Rafa
function estante(){fundo('estante',()=>{c.fillStyle=gradV(0,1000,'#f7d9a2','#eab876');c.fillRect(-W/2,0,W,1000);rr(-560,120,1120,640,28,'#8a5636');rr(-530,150,1060,580,16,'#5f3a26');for(let r=0;r<2;r++)for(let i=0;i<3;i++)rr(-515+i*350,165+r*290,330,265,12,'#a56b45');c.fillStyle='#b97b4b';c.fillRect(-W/2,820,W,180)});}
// ---------- segmentos
const CENAS2={
'1a'(){const a=()=>{pampa();const d=P('lembra',.5)*(1-P('hoje',.4));bento(-W/2+290,950,1.35,{fala:fala(),aceno:dentro('oi',.4),pula:dentro('bento'),lupa:q('campo')>0});balao(210,370,190,d,()=>{umero(0,-34,.44,-.2);dino(-20,104,.17,{cor:G.cor})});
      const r=P('hoje',.6,3.4)*(1-P('campo',.5));if(r>0)em(210,340,back(r),0,()=>{rr(-300,-62,600,120,60,'#fffaf0');c.font='800 66px "Baloo 2"';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#4c7a3a';c.fillText('Rio Grande do Sul',0,2)})};
    const b=()=>{barro();pegada(0,600,1.9);folhas2(S.A);if(!S.A)bento(-W/2+150,1000,.95,{fala:fala(),ox:1})};troca(S.tm.olha[0]-.4,a,b);entra()},
'1b'(){const a=()=>{barro();const pe=P('voce',.6)*(1-P('pedra',.5)),v=S.A;pegada(lerp(0,-190,pe),600,1.9,0,{cor:mix('#6f2f1e','#7b5a48',P('pedra',2.5,2.6)),luz:v?v.k:null});
      if(pe>0)al(pe,()=>em(330,560,1.05,.08,()=>{forma('M-62 -40C-74 -120 60 -150 72 -50C80 20 50 60 54 130C52 190 -36 196 -44 132C-46 70 -54 20 -62 -40Z','#6f2f1e');[[-54,-132,24],[-14,-156,20],[22,-156,18],[52,-140,16],[76,-116,14]].forEach(([x,y,r])=>el(x,y,r,r*1.15,'#6f2f1e'))}));
      if(!v)bento(-W/2+140,1000,.95,{fala:fala(),lupa:1,braco:-.4,ox:1})};a();if(S.t<1.4)brilhos(0,520,330,10,S.t/1.4)},
'1c'(){const a=()=>{barro();pegada(0,600,1.9,0,{luz:[1,1,1]});const k=P('tres',.5);DC.forEach(([x,y],i)=>em(x*1.9,600+y*1.9-46,back(clamp(k*2-i*.4))*.9,0,()=>{el(0,0,38,38,'#fffaf0');c.font='800 50px "Baloo 2"';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#d9483f';c.fillText(i+1,0,4)}));bento(-W/2+140,1000,.95,{fala:fala(),ox:1})};
    const b=()=>{barro();caminho(S.A);ossinho(560,330,.8);if(!S.A)bento(-W/2+140,1000,.9,{fala:fala(),ox:1})};troca(S.tm.mais[0]-.4,a,b)},
'2a'(){const a=()=>{barro();PEG.forEach(([x,y,r])=>al(.45,()=>pegada(x-260,y+60,.72,r)));const z=P('osso',1);ossinho(250,470,lerp(1,2.6,z));if(S.t<2)brilhos(250,470,230,10,S.t/2);bento(-W/2+190,985,1.15,{fala:fala(),lupa:1,braco:-.5,ox:1})};
    const b=()=>{tenda();const h=1-P('cao',.5);if(h>0)em(60,400,h,0,()=>ossinho(0,0,2.4));tamanhos([P('cao',.5),P('cav',.5),P('casa',.5)],S.A?.sel);bento(-W/2+170,990,1,{fala:fala()})};troca(S.tm.perg[0]-.4,a,b)},
'2b'(){CENAS['3a']()},
'3a'(){const ids=['vamos','bebe','prata','cont'];let pos=0;ids.forEach((d,i)=>{if(i)pos+=ease((q(d)+1)/2.6)});
    const v=()=>{const L=W*1.04;for(let i=0;i<4;i++){const x=(pos-i)*L;if(Math.abs(x)<L)em(x,0,1,0,()=>{janela(i);rr(-L/2-16,0,32,1000,0,'#fff4dd')})}trilho(880,pos*L+now*200);trem(10,888+Math.sin(now*14)*1.2,.78,{roda:-(pos*L/30+now*2),anda:1,dentro:passageiros})};
    const t=()=>{const A=S.A;triassico();const rk=P('rinco',.8)*(1-P('psiu',1.4));if(rk>0)rinco(lerp(W/2+260,80,rk),800,1.05,{vira:1,come:q('rinco')>5});
      MOI.forEach(([x,y],i)=>{const k=A?A.k[i]:0,on=q('psiu')>0||A;if(i===2){const s=on?1:0;if(s&&k<1)em(x+96,y-58,1.28,Math.sin(now*4)*.09,()=>{tubo([[0,26],[46,6],[88,-2],[142,-44]],40,5,'#d98b4e');for(let j=0;j<3;j++)linha([[42+j*28,-10-j*5],[47+j*28,4-j*4]],'#a65f2e',7)})}
        if(k>0){if(i===0)besouro(x,y-30-k*20,1.3*k);if(i===1)lagarto(x+10,y-40-k*16,1.2*k);if(i===2)al(k,()=>buri(x-90,y+16,.62*k+.2,{vira:1}))}
        moita(x,y,1,k*.9)});
      bento(-W/2+130,1000,.85,{fala:fala(),ox:1,cab:q('psiu')>0?.05:0})};
    troca(S.tm.chegamos[0]-.5,v,t)},
'3b'(){const a=()=>{triassico();const im=dentro('imita2',6.5),fz=im?q('imita2')/(S.tm.imita2[1]-S.tm.imita2[0]+6.5)*Math.PI*2:0,x=-160+Math.sin(fz)*100,vira=im&&Math.cos(fz)<0,cm=dentro('come',1);buri(x,880,1.35,{anda:im,vira,boca:cm?Math.abs(Math.sin(now*6)):0,ox:0});
      if(cm)al(1-P('come',.4,3.4),()=>besouro(lerp(560,330,P('come',3)),884,.7));
      const n=P('nome',.5)*(1-P('pernas',.4));if(n>0)em(0,270,back(n),0,()=>{rr(-290,-66,580,124,60,'#fffaf0');c.font='800 78px "Baloo 2"';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#a65f2e';c.fillText('Buriolestes',0,3)});
      if(dentro('imita',2.5)||im)em(W/2-190,900,2,0,()=>crianca(0,0,1,{roupa:'#ffd23f',br:-1.2+Math.sin(now*(im?4:1.5))*.12}));
      bento(-W/2+140,995,.95,{fala:fala(),ox:1})};
    const b=()=>{const A=S.A;triassico();em(330,604,1,0,()=>{forma('M-330 128C-300 40 -250 -6 -150 -8L190 -8C270 -4 310 40 350 128Z','#b9673f');forma('M-286 40C-262 6 -220 -8 -150 -8L190 -8C250 -6 286 14 310 44C200 16 -160 14 -286 40Z','#7fa768')});rafa();if(!A||A.p.k<1)al(.34,()=>sombraBuri());const e=A?A.p:{x:300,y:600};buri(e.x,e.y,BS,{ox:-1});if(A&&A.p.k>0&&A.p.k<1)brilhos(BX,BY-110,220,9,A.p.k)};troca(S.tm.tam[0]-.4,a,b);if(S.t<1.2)entra()},
'3c'(){const A=S.A;triassico();const p=A?.sel;em(0,0,1,0,()=>{rafa();buri(BX,BY,BS)});const k=P('olhe',.8);if(k>0){const yb=BY-252*BS,yr=BY-190*RS;linha([[RX-120,yb],[lerp(RX-120,BX+300,k),yb]],'#a65f2e',8);if(q('olhe')>3){const j=P('olhe',.8,3);linha([[RX-120,yr],[lerp(RX-120,BX+300,j),yr]],'#e2a800',8)}}if(p==='rafa')brilhos(RX,BY-240,260,10,clamp(A.k))},
'3d'(){triassico();rafa();const d=P('cao',.6)*(1-P('palpite',.5));buri(BX,BY,BS,{olho:''});if(d>0)em(W/2-160,BY,back(d),0,()=>cachorro(0,0,.85));if(q('palpite')>0)bento(W/2-170,985,1,{fala:fala(),vira:1});else if(q('cao')>4)linha([[RX-100,BY-252*BS],[BX+280,BY-252*BS]],'#a65f2e',8)},
'3e'(){const A=S.A;tenda();const s=A?A.sel:null;duo([P('parece',.6,-.2),P('conhece',.6,.6)],s);
    const v=A?0:P('longe',.5)*(1-P('pede',.4));if(v>0)DUO.forEach(([n,x],i)=>em(x,300,back(clamp(v*1.4-i*.3)),0,()=>{const t=n==='buri'?'Brasil':'Ásia';rr(-110,-40,220,80,40,n==='buri'?'#8cc06f':'#f0b45a');c.font='800 50px "Baloo 2"';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#4a3024';c.fillText(t,0,3)}));
    // lente de aumento: mostra de perto as penas e, depois, a garra
    if(!A)for(const [id,lx,ly,z] of [['penas',60,-150,1.5],['garra',26,-28,2.15]]){const k=back(P(id,.7,.9))*(1-P(id,.4,S.tm[id][1]-S.tm[id][0]+1));if(k>.01)em(322,350,k,0,()=>{el(0,6,124,124,'rgba(110,60,30,.3)');el(0,0,124,124,'#e2a800');c.save();c.beginPath();c.arc(0,0,114,0,TAU);c.clip();c.fillStyle='#fffaf0';c.fillRect(-130,-130,260,260);veloci(-lx*z,-ly*z,z);c.restore()})}
    if(A&&A.sel==='vel')brilhos(322,440,290,10,clamp(A.k));bento(-W/2+110,1000,.8,{fala:fala(),ox:1})},
'3f'(){const d=()=>{tenda();duo([1,1],'vel');bento(-W/2+110,1000,.8,{fala:fala(),ox:1})},a=()=>{triassico();buri(60,880,1.35);bento(-W/2+140,995,.95,{fala:fala(),ox:1})};
    const b=()=>{cretaceo({tarde:1});const g=P('gig',2.4),n=q('cresc');if(g<1)al(1-g,()=>{for(let i=0;i<4;i++){const k=P('cresc',.9,1+i*1.5);if(k>0)al(k,()=>i?dino(-300+i*230,850,.1+i*.075,{cor:'azul',anda:1,passo:now*3}):buri(-420,850,.42,{anda:n>0}))}});if(g>0)al(g,()=>dino(20,850,1.02,{cor:G.cor}));if(g>0)buri(-W/2+210,930,.42);
      if(q('volta')>.5)al(P('volta',.8,.6),()=>{noite();trilho(880);trem(lerp(W/2+460,20,P('volta',2.2,.8)),888,1,{roda:now*-3,anda:1,dentro:passageiros})})};S.t<S.tm.prim[0]+1?troca(S.tm.prim[0]-.4,d,a):troca(S.tm.cresc[0]-.5,a,b)},
'4a'(){museu();plinto();const A=S.A,f=P('tres',.7,-.3);if(f<1){const h=1-f;al(h,()=>{if(q('arg')<0||q('sabemos')>0){em(60,694,1,0,()=>buri(0,0,q('sabemos')>0?1.5:1.7))}else{// mapa simples: Brasil e Argentina vizinhos
        em(40,430,1,0,()=>{rr(-330,-270,660,530,40,'#fffaf0');c.save();c.beginPath();c.roundRect(-330,-270,660,530,40);c.clip();forma('M-60 -230C60 -250 210 -170 232 -80C236 10 150 60 110 120C80 150 60 130 40 100C0 40 -60 20 -120 -40C-170 -110 -130 -210 -60 -230Z','#8cc06f');forma('M-40 40C0 60 30 90 44 116C20 150 0 170 -10 200C-20 240 -40 262 -60 262C-96 220 -92 90 -40 40Z','#8fc7dd');c.restore();c.font='800 44px "Baloo 2"';c.textAlign='center';c.fillStyle='#3e6a2c';c.fillText('Brasil',70,-90);c.fillStyle='#2f6b85';c.font='800 38px "Baloo 2"';c.fillText('Argentina',-196,190);for(const [x,y] of [[52,98],[-54,96]])em(x,y,.22+Math.sin(now*3)*.015,0,()=>pegada(0,0,1,0,{lisa:1,cor:'#d9483f'}))})}})}
    if(f>0)al(f,()=>{FILA.forEach(([n],i)=>em(0,A&&A.treme===n?Math.sin(now*24)*3:0,1,0,()=>bichoFila(n)));if(A)A.n.forEach((n,i)=>placa({peq:-480,med:-205,gig:320}[n],i+1,A.k[i]))});
    if(!A)bento(-W/2+140,1000,.95,{fala:fala(),ox:1})},
'4b'(){const a=()=>{museu();plinto();FILA.forEach(([n],i)=>{bichoFila(n);placa({peq:-480,med:-205,gig:320}[n],i+1,1-P('hoje',.5))});bento(60,1000,.9,{fala:fala(),ox:1})};
    const b=()=>{estante();
      umero(-350,310,.44,-.1);const k=P('peca',1.8,1.2),x=0,y=lerp(870,325,k)-Math.sin(k*Math.PI)*60;em(x,y,lerp(1,.8,k),0,()=>{rr(-120,-130,240,230,34,'#c98a5a');pegada(0,34,.78,0)});if(q('peca')>3)brilhos(0,300,190,10,(q('peca')-3)/1.6);bento(W/2-190,985,1.1,{fala:fala(),vira:1})};
    const d=()=>{fundo('praia2',()=>{c.fillStyle=gradV(0,420,'#8fd0ec','#e6f5ee');c.fillRect(-W/2,0,W,1000);c.fillStyle='#5fb0c8';c.fillRect(-W/2,330,W,120);c.fillStyle='#f0d595';c.fillRect(-W/2,430,W,570);morro(430,8,2,'#e3c17e');pintas(70,5,-W/2,480,W/2,990,'rgba(180,130,60,.35)',4,9)});
      const pe=(x,y,s,k)=>al(k,()=>em(x,y,s,.1,()=>{forma('M-62 -40C-74 -120 60 -150 72 -50C80 20 50 60 54 130C52 190 -36 196 -44 132C-46 70 -54 20 -62 -40Z','#cfa25c');[[-54,-132,24],[-14,-156,20],[22,-156,18],[52,-140,16],[76,-116,14]].forEach(([x,y,r])=>el(x,y,r,r*1.15,'#cfa25c'))}));
      crianca(-150,650,1.5,{roupa:'#ffd23f'});crianca(60,650,2.3,{roupa:'#5aa3c7',calca:'#7a5b3c'});pe(-150,790,.5,P('pise',.8,2));pe(60,842,.84,P('pise',.8,3.2));
      const n=P('compare',.5,3.2);if(n>0)em(330,790,back(n)*.9,0,()=>{pegada(0,30,1,0,{cor:'#cfa25c',lisa:1})});bento(-W/2+140,990,.95,{fala:fala()})};
    const g=()=>{cretaceo({tarde:1});const k=P('prox',2.4,.6);al(k*(1-P('fim',1)),()=>em(70,850,1,0,()=>dino(0,0,1.02,{cor:['#5f5a6a','#6a6474','#5f5a6a'],olho:'fecha'})));bento(-W/2+190,985,1.15,{fala:fala(),aceno:dentro('fim',1.5)})};
    const T=S.t;T<S.tm.missao[0]-1?troca(S.tm.peca[0]-.4,a,b):T<S.tm.prox[0]-1?troca(S.tm.missao[0]-.4,b,d):troca(S.tm.prox[0]-.4,d,g);if(q('fim')>0)veu((S.t-S.tm.fim[1]-1.5)/.9)}
};
function sombraBuri(){// silhueta de uma cor só
  if(!sombraBuri.o){const o=sombraBuri.o=document.createElement('canvas');o.width=760;o.height=320;const s=c,n=now;c=o.getContext('2d');now=1;buri(410,290,BS,{});c.globalCompositeOperation='source-in';c.fillStyle='#4a2415';c.fillRect(0,0,760,320);c=s;now=n}c.drawImage(sombraBuri.o,BX-410,BY-290)}

// ---------- toques
const ATOS2={
soltar(){const A={f:FOL.map(([x,y])=>({x,y,k:0,v:null})),seg:null,fim:false,
  down(x,y){const i=tocado(FOL.map((_,i)=>[i,()=>folhaSeca(A.f[i].x,A.f[i].y,1.12,FR[i],FC[i])]).filter(([i])=>!A.f[i].v).reverse(),x,y);if(i!==null){A.seg=i;A.u=[x-A.f[i].x,y-A.f[i].y];A.o=[x,y];fx('escova')}},
  move(x,y){if(A.seg===null)return;const e=A.f[A.seg];e.x=x-A.u[0];e.y=y-A.u[1]},
  // solta: a folha sai voando para o lado em que foi puxada (ou para fora, se foi só um toque)
  up(){if(A.seg===null)return;const e=A.f[A.seg],[a,b]=FOL[A.seg];let dx=e.x-a,dy=e.y-b;if(Math.hypot(dx,dy)<30){dx=a||60;dy=b-500}const h=Math.hypot(dx,dy)||1;e.v=[dx/h*620,dy/h*620-60];A.seg=null;fx('faixa')},
  upd(d){A.f.forEach(e=>{if(e.v&&e.k<1){e.k=Math.min(1,e.k+d*1.5);e.x+=e.v[0]*d;e.y+=e.v[1]*d}});if(A.f.every(e=>e.k>=1))A.fim=true},
  dica(){const i=Math.max(0,A.f.findIndex(e=>!e.v)),[a,b]=FOL[i],u=ease((now*.5%1)*1.3);return [a+(a<0?-1:1)*u*170,b]},
  auto:FOL.map(([a,b],i)=>['drag',.7+i*1.5,.9,u=>[a+(a<0?-1:1)*ease(u)*190,b]]),dur:10.4,espera:.9};return A},
dedos(){const A={k:[0,0,0],lig:[0,0,0],n:0,fim:false,ult:0,down(x,y){const i=tocado(DEDO.map((d,i)=>[i,()=>em(0,600,1.9,0,()=>forma(d,'#000'))]),x,y);if(i!==null&&!A.lig[i]){A.lig[i]=1;A.n++;A.ult=now;fx('pop');voz('conta_'+A.n)}},
  upd(d){A.k=A.k.map((v,i)=>Math.min(1,v+(A.lig[i]?d*4:0)));if(A.n===3&&now-A.ult>.5)A.fim=true},dica:()=>{const i=Math.max(0,A.lig.indexOf(0));return [DC[i][0]*1.9,600+DC[i][1]*1.9]},auto:DC.map(([x,y],i)=>['tap',.9+i*1.7,x*1.9,600+y*1.9]),dur:6.2,espera:1.2};return A},
seguir(){const A={n:PEG.map(()=>0),lig:PEG.map(()=>0),px:null,fim:false,passa(x,y){const i=tocado(PEG.map(([a,b,r],i)=>[i,()=>pegada(a,b,.72,r,{lisa:1})]).filter(([i])=>!A.lig[i]),x,y);if(i!==null){A.lig[i]=1;fx('pop')}},
  down(x,y){A.px=[x,y];A.passa(x,y)},move(x,y){if(!A.px)return;const d=longe(x,y,...A.px),m=Math.ceil(d/35);for(let i=1;i<=m;i++)A.passa(lerp(A.px[0],x,i/m),lerp(A.px[1],y,i/m));A.px=[x,y]},up(){A.px=null},
  upd(d){A.n=A.n.map((v,i)=>Math.min(1,v+(A.lig[i]?d*4:0)));if(A.n.every(v=>v>=1))A.fim=true},dica(){const j=A.lig.indexOf(0),a=PEG[Math.max(0,j)],b=PEG[Math.min(PEG.length-1,Math.max(0,j)+1)],u=ease(now*.6%1);return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)]},
  auto:[['drag',.8,5.6,u=>{const t=u*(PEG.length-1),i=Math.min(PEG.length-2,Math.floor(t)),k=t-i;return [lerp(PEG[i][0],PEG[i+1][0],k),lerp(PEG[i][1],PEG[i+1][1],k)]}]],dur:7.2,espera:1};return A},
palpite(){const A={sel:null,fim:false,down(x,y){if(A.sel)return;TAM.forEach(([n,a])=>{if(Math.abs(x-a)<165&&Math.abs(y-430)<195){A.sel=n;fx('pop');A.fim=true}})},dica:()=>[Math.round(Math.sin(now*1.2))*350,520],auto:[['tap',2,350,470]],dur:3,resposta:()=>'resp_'+A.sel};return A},
apito:()=>ATOS.apito(),
procurar(){const A={k:[0,0,0],ab:[0,0,0],fim:false,down(x,y){if(A.ab[2])return;const i=tocado(MOI.map(([a,b],i)=>[i,()=>{moita(a,b,1);if(i===2)em(a+96,b-58,1.28,0,()=>tubo([[0,26],[46,6],[88,-2],[142,-44]],40,5,'#000'))}]).reverse(),x,y);if(i===null)return;if(!A.ab[i]){A.ab[i]=1;fx('escova')}if(i<2)voz('acha_'+BICHO[i])},
  upd(d){A.k=A.k.map((v,i)=>Math.min(1,v+(A.ab[i]?d*1.6:0)));if(A.k[2]>=1)A.fim=true},dica:()=>[MOI[2][0]+150,MOI[2][1]-70],auto:[['tap',1.6,MOI[2][0],MOI[2][1]-60]],dur:3.4,espera:1.2};return A},
medir(){const A={p:{x:300,y:600,k:0},seg:false,ok:false,fim:false,down(x,y){if(!A.ok&&tocado([[1,()=>buri(A.p.x,A.p.y,BS)]],x,y)){A.seg=true;A.u=[x-A.p.x,y-A.p.y];fx('pop')}},move(x,y){if(!A.seg)return;A.p.x=x-A.u[0];A.p.y=y-A.u[1]},
  up(){if(!A.seg)return;A.seg=false;if(longe(A.p.x,A.p.y,BX,BY)<115){A.ok=true;fx('encaixe')}},upd(d){if(A.ok){const u=Math.min(1,d*9);A.p.x+=(BX-A.p.x)*u;A.p.y+=(BY-A.p.y)*u;A.p.k=Math.min(1,A.p.k+d*1.1);if(A.p.k>=1)A.fim=true}else if(!A.seg){A.p.x=clamp(A.p.x,-W/2+200,W/2-200);A.p.y=clamp(A.p.y,300,960)}},
  dica:()=>{const u=ease((now*.5%1)*1.3);return [lerp(A.p.x+20,BX+20,u),lerp(A.p.y-140,BY-140,u)]},auto:[['drag',1,2.2,u=>[lerp(320,BX+20,ease(u)),lerp(460,BY-140,ease(u))]]],dur:4.8,espera:.7};return A},
famoso(){const A={sel:null,k:0,fim:false,down(x,y){if(A.sel==='vel')return;const t=DUO.find(([n,a])=>Math.abs(x-a)<304&&y>220&&y<780);if(!t)return;A.sel=t[0];if(t[0]==='vel')fx('conquista');else{fx('pop');voz('erro_famoso')}},upd(d){if(A.sel==='vel'){A.k+=d;if(A.k>1.1)A.fim=true}},dica:()=>[330,600],auto:[['tap',1.8,330,600]],dur:3.6,espera:.5};return A},
alto(){const A={sel:null,k:0,fim:false,down(x,y){if(A.fim||A.sel==='rafa')return;const t=tocado([['rafa',()=>rafa()],['dino',()=>buri(BX,BY,BS)]],x,y);if(t==='rafa'){A.sel=t;fx('conquista')}else if(t){A.sel=t;fx('pop');voz('erro_alto')}},upd(d){if(A.sel==='rafa'){A.k+=d;if(A.k>1)A.fim=true}},dica:()=>[RX,BY-240],auto:[['tap',1.6,RX,BY-250]],dur:3.4,espera:.6};return A},
fila(){const O=['peq','med','gig'],A={n:[],k:[0,0,0],treme:null,tt:0,fim:false,down(x,y){const t=tocado(O.map(n=>[n,()=>bichoFila(n)]),x,y);if(!t||A.n.includes(t))return;if(t===O[A.n.length]){A.n.push(t);fx('encaixe')}else{A.treme=t;A.tt=.4;fx('pop');voz('erro_fila')}},
  upd(d){A.tt-=d;if(A.tt<0)A.treme=null;A.k=A.k.map((v,i)=>i<A.n.length?Math.min(1,v+d*2.5):0);if(A.k[2]>=1)A.fim=true},dica:()=>({peq:[-470,630],med:[-205,625],gig:[320,540]})[O[Math.min(2,A.n.length)]],auto:[['tap',1.2,-470,632],['tap',2.8,-205,630],['tap',4.4,320,545]],dur:6,espera:1};return A}
};
