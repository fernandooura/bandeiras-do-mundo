'use strict';
// Episódio 3: O gigante de Uberaba. Usa os desenhos de arte.js e os cenários de ep1.js e ep2.js
const UB=['#c08a5c','#efd6a8','#8c5f3c'];
const texto=(t,x,y,px,cor='#4a3024')=>{c.font=`800 ${px}px "Baloo 2"`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=cor;c.fillText(t,x,y)};
const faixaNome=(t,x,y,k,larg,cor='#a65f2e')=>{if(k>0)em(x,y,back(k),0,()=>{rr(-larg/2,-62,larg,120,60,'#fffaf0');texto(t,0,2,66,cor)})};
// ---------- desenhos
// ovo redondo de titanossauro; fresco ou virado pedra. racha: 0 a 3
function ovo(x,y,s,o={}){const k=o.fresco?'#f3e7cd':'#b99a80',e=o.fresco?'#d9c39a':'#8d6f58';em(x,y,s,o.r||0,()=>{el(4,62,60,10,'rgba(60,30,15,.25)');el(0,0,66,64,mix(k,e,.55));el(-3,-4,61,58,k);for(let i=0;i<16;i++){const a=rnd(i)*TAU,d=Math.sqrt(rnd(i+.4))*50;el(Math.cos(a)*d-2,Math.sin(a)*d-2,2+rnd(i+.7)*3,2+rnd(i+.7)*3,e)}el(-22,-28,15,9,'rgba(255,255,255,.35)',-.5);
  if(o.racha>0)curva('M-8 -58L6 -36L-10 -22L8 -8','#6b4a35',5);if(o.racha>1)curva('M6 -36L30 -30L40 -12M-10 -22L-34 -16L-44 2','#6b4a35',5)})}
const PEDRA=['M-70 40L-84 -6L-40 -58L2 -40L48 -66L82 -4L60 44Z','M-90 34L-60 -30L-18 -18L10 -72L60 -24L92 36Z','','M-62 46L-78 -40L-20 -62L16 -34L74 -50L66 48Z'];
const PED=[[-360,470],[-110,620],[150,440],[360,600]];
const pedraSolta=i=>{const [x,y]=PED[i];if(i===2){ovo(x,y,1.2);return}em(x,y,1.05,0,()=>{c.save();c.translate(4,12);forma(PEDRA[i],'rgba(60,30,15,.28)');c.restore();forma(PEDRA[i],'#b99a80');c.save();c.clip(new Path2D(PEDRA[i]));forma('M-90 60L-50 4L10 14L50 -14L95 10L95 60Z','#9b7c65');c.restore();linha([[-30,-34],[-10,-10]],'rgba(255,255,255,.3)',7)})};
const NIN=[[-190,390],[0,378],[190,390],[-280,520],[-94,512],[94,512],[280,520],[-190,650],[0,644],[190,650]];
const laranja=(x,y,s)=>em(x,y,s,0,()=>{el(3,54,46,8,'rgba(60,30,15,.25)');el(0,0,52,50,'#f0922f');el(-4,-5,46,43,'#f7a748');pintas(18,4,-34,-34,34,34,'rgba(200,100,20,.4)',1.5,3);el(0,-44,7,5,'#5d8c50');forma('M2 -46C14 -70 42 -70 50 -58C36 -44 16 -42 2 -46Z','#6fa35a')});
function onibus(x,y,s){em(x,y,s,0,()=>{el(0,2,126,7,'rgba(60,40,30,.2)');rr(-122,-66,244,56,12,'#e2574c');rr(-122,-34,244,10,0,'#fff3dd');for(let i=0;i<6;i++)rr(-112+i*35,-58,29,22,4,'#d5f0f4');rr(98,-58,20,40,4,'#d5f0f4');for(const p of [-76,70]){el(p,-10,13,13,'#33323f');el(p,-10,5,5,'#ddd')}})}
const CCAR=['#3f8f8a','#e2574c','#f0b02f','#5a8fd0','#8a6bb5','#6fa35a'];
function carro(x,y,s,cor){em(x,y,s,0,()=>{el(0,1,96,7,'rgba(60,40,30,.22)');forma('M-92 -14C-96 -38 -80 -46 -58 -48C-44 -76 -30 -82 0 -82C34 -82 44 -70 58 -50C80 -48 94 -40 92 -14Z',cor);forma('M-44 -50C-34 -70 -26 -72 -6 -72L-6 -50Z','#d5f0f4');forma('M4 -50L4 -72C28 -72 34 -66 44 -50Z','#d5f0f4');el(84,-32,6,6,'#fff2b8');for(const p of [-52,52]){el(p,-14,18,18,'#33323f');el(p,-14,7,7,'#ddd')}})}
// Braquiossauro: pernas da frente mais altas, costas inclinadas, pescoço para cima
function braquio(x,y,s){const K='#7f9fb3',B='#d6e5e6',E='#557a90';em(x,y,s,0,()=>{const b=Math.sin(now*1.5)*3,Q=mix(K,E,.6);
  el(20,4,270,18,'rgba(60,40,30,.18)');
  const perna=(px,h,cor)=>{tubo([[px,-h],[px+4,-h*.7],[px-6,-h*.35],[px,-14]],104,62,cor);rr(px-38,-32,78,32,14,cor);for(const n of [-22,2,26])el(px+n,-7,9,7,B)};
  perna(-112,200,Q);perna(150,330,Q);
  tubo([[-130,-214+b],[-250,-196],[-370,-130],[-500,-70+Math.sin(now*1.3)*16]],124,8,K);
  tubo([[120,-360+b],[220,-430+b],[250,-580+b],[300,-720+b]],150,46,K);
  const d=`M-196 ${-218+b}C-190 ${-296+b} -60 ${-330+b} 60 ${-416+b}C130 ${-462+b} 214 ${-420+b} 222 ${-340+b}C226 ${-262+b} 150 ${-214+b} 40 ${-170+b}C-70 ${-130+b} -196 ${-140+b} -196 ${-218+b}Z`;forma(d,K);
  c.save();c.clip(new Path2D(d));em(20,-160+b,1,-.42,()=>el(0,0,240,56,mix(K,B,.6)));for(const [px,py,r] of [[-90,-238,22],[-10,-280,26],[70,-330,24],[130,-380,20],[10,-220,16],[120,-300,16]])el(px,py+b,r,r*.75,mix(K,E,.45));c.restore();
  perna(-72,210,K);perna(108,330,K);
  em(306,-724+b,1,.1,()=>{forma('M-34 -14C-26 -54 24 -60 40 -28C72 -26 100 -16 104 4C104 20 80 24 56 24L-8 28C-36 28 -42 4 -34 -14Z',K);el(6,-42,26,16,K);el(86,-6,5,4,E);if((now%4.3)<.13)curva('M-8 -20Q6 -10 20 -20','#3a2c2c',5);else{el(6,-20,14,15,'#fff');el(10,-18,8.5,10,'#33262b');el(12,-22,3.2,3.6,'#fff')}el(-10,6,13,8,'rgba(240,120,110,.3)');curva('M52 16Q34 24 16 14',E,4)})})}
// Tiranossauro: cabeça grande, pernas fortes, braços bem curtos. Uns 600 de comprimento
function trex(x,y,s,o={}){const K='#8f9a5a',B='#e4e0b4',E='#5f6a38';em(x,y,[s*(o.vira?-1:1),s],0,()=>{const b=Math.sin(now*1.5)*2;el(0,2,150,12,'rgba(60,40,30,.2)');
  const perna=(px,cor)=>{tubo([[px,-128-b],[px+34,-96],[px+40,-72],[px+14,-54]],84,30,cor);tubo([[px+16,-56],[px-6,-38],[px-8,-22],[px+2,-8]],28,18,cor);for(const t of [0,16,32])el(px+t,-6,17,7,cor)};
  perna(8,mix(K,E,.6));tubo([[-20,-140-b],[-130,-150],[-220,-150],[-330,-176+Math.sin(now*1.9)*7]],104,7,K);
  em(40,-146-b,1,-.12,()=>{el(0,0,104,56,K);c.save();c.beginPath();c.ellipse(0,0,104,56,0,0,TAU);c.clip();el(8,44,106,32,B);for(let i=0;i<5;i++)linha([[-62+i*32,-60],[-56+i*32,-26]],E,10);c.restore()});
  tubo([[108,-160-b],[146,-170-b],[150,-194-b],[176,-206-b]],88,66,K);
  em(190,-206-b,1,0,()=>{forma('M-38 -22C-26 -50 22 -50 46 -34C80 -32 104 -20 106 -2C106 8 96 12 78 13L-10 22C-42 20 -48 -2 -38 -22Z',K);forma('M-16 20L92 11C92 26 70 34 46 36C16 38 -8 34 -16 20Z',mix(K,B,.5));el(94,-10,4,3.4,E);if((now%4.5)<.13)curva('M8 -20Q18 -12 28 -20','#33262b',4);else{el(17,-20,12,13,'#fff');el(20,-19,7.4,8.6,'#33262b');el(22,-22,2.8,3.2,'#fff')}curva('M88 12Q40 20 2 18',E,3)});
  em(116,-132-b,1,Math.sin(now*2)*.05,()=>{tubo([[0,0],[8,14],[18,18],[26,12]],18,9,K);for(const d of [-3,5])linha([[26,12],[35,11+d]],E,4)});perna(-22,K)})}
// ---------- cenários e posições
const cova=()=>escavacao({semOsso:1,terra:0});
const ninhoPedra=A=>NIN.forEach(([x,y],i)=>{const n=A?A.ord[i]:0;ovo(x,y,1.12*(n&&now-A.t[i]<.3?1.06:1));if(n){el(x,y,34,34,'#ffd23f');texto(n,x,y+3,44)}});
const TAM3=[['cav',-350],['ele',0],['bus',350]];
const tamanhos3=(ks,sel)=>TAM3.forEach(([n,x],i)=>{if(ks[i]>0)em(x,430,back(ks[i]),0,()=>cartao(0,0,310,370,sel===n?1:0,()=>{if(n==='cav')cavalo(-4,140,.44);if(n==='ele')elefante(-10,140,.66);if(n==='bus')onibus(0,140,1.14)}))});
const NOV=[[-265,850],[-70,882],[130,850],[330,885]],NS=1.25;
const ovoNovo=(i,A)=>{const [x,y]=NOV[i],m=i===2,k=A?A.n:0,tr=A&&A.treme===i?Math.sin(now*26)*.05:0;ovo(x,y,NS,{fresco:1,racha:m?k:0,r:m&&k<3?Math.sin(now*5)*.09*(Math.sin(now*1.1)>-.4?1:.2):tr})};
function ninhoNovo(A){el(40,905,490,82,'#b98556');el(40,895,452,66,'#a5744a');const sai=A&&A.n>2?A.s:0;NOV.forEach((_,i)=>{if(i===2&&sai>0){const [x,y]=NOV[2];// a casca abre e o filhote aparece
      dino(x-16,y+60,lerp(.12,.27,ease(sai)),{cor:UB});em(x,y,NS,0,()=>forma('M-64 -4L-44 14L-24 -6L0 14L24 -6L44 14L64 -4C64 40 36 62 0 62C-36 62 -64 40 -64 -4Z','#f3e7cd'));em(x+80+sai*40,y-50+sai*100,NS*.8,1+sai,()=>forma('M-54 0L-34 -14L-14 4L8 -14L30 4L54 0C50 -44 28 -60 0 -60C-28 -60 -50 -44 -54 0Z','#f3e7cd'));return}
    ovoNovo(i,A)});for(let i=0;i<7;i++)samambaia(-390+i*145,985,.42,i%2?'#5fa564':'#4f9358')}
// filhote que come e cresce
const FX0=-130,FY=890,LEV=[[330,330],[540,470],[-470,400],[470,690]];
const tamFil=A=>.5+.085*(A?A.cres:0);
const boca=A=>{const s=tamFil(A);return [FX0+478*s,FY-548*s]};
const bichoFome=A=>dino(FX0,FY,tamFil(A),{cor:UB,boca:A?A.boca:0});
// fila de carros: o gigante tem 26 m e cada carro, uns 4,3 m
const GX=66,GY=752,GS=1.02,CL=195,CY=850,CP=968,vaga=i=>-585+CL/2+i*CL,parado=i=>-560+i*224;
const gigante=(o={})=>dino(GX,GY,GS,{cor:UB,hy:-520,...o});
function filaCarros(A,k=1){gigante();al(k,()=>{for(let i=0;i<6;i++){c.save();c.setLineDash([14,12]);c.strokeStyle='rgba(255,250,240,.9)';c.lineWidth=5;c.beginPath();c.roundRect(vaga(i)-92,CY-86,184,92,16);c.stroke();c.restore()}
  for(let i=0;i<6;i++){const e=A?A.p[i]:{x:parado(i),y:CP};carro(e.x,e.y,.98,CCAR[i])}})}
const carrosProntos=()=>{for(let i=0;i<6;i++)carro(vaga(i),CY,.98,CCAR[i])};
const DUO3=[['ub',-322],['bra',322]];
const duoBicho3=n=>n==='ub'?dino(-292,690,.43,{cor:UB}):braquio(360,690,.47);
function duo3(k,sel){DUO3.forEach(([n,x],i)=>{const d=k[i];if(d>0)em(x,470,back(d)*(sel===n?1.03:1),0,()=>{rr(-304,-240,608,560,36,'rgba(110,60,30,.3)');rr(-304,-250,608,560,36,sel===n?'#ffe28a':'#fffaf0');em(-x,-470,1,0,()=>duoBicho3(n));texto(n==='ub'?'Uberabatitan':'Braquiossauro',0,272,54)})})}
const ORD3=['ovo','fil','gig'],OX={ovo:20,fil:-480,gig:330};
const itemOrdem=n=>{if(n==='ovo')ovo(-130,660,.62,{fresco:1});if(n==='fil')dino(-450,694,.2,{cor:UB});if(n==='gig')dino(290,694,.62,{cor:UB})};
const PLX={ovo:-130,fil:-450,gig:290};
function parque(){fundo('parque',()=>{c.fillStyle=gradV(0,560,'#8fd0ec','#e8f5ea');c.fillRect(-W/2,0,W,1000);morro(480,26,4,'#a9cf8a',.7);for(const [x,s] of [[-560,.9],[-300,.6],[330,.7],[580,1]])em(x,560,s,0,()=>{rr(-12,-150,24,160,6,'#7a5133');el(0,-190,86,78,'#6fa85a');el(-40,-160,52,46,'#7cb866');el(44,-164,54,46,'#62984f')});morro(556,8,7,'#8cc06f');forma(`M${-W/2} 700C-200 676 200 676 ${W/2} 700L${W/2} 880C200 860 -200 860 ${-W/2} 880Z`,'#e6cf9c');pintas(60,8,-W/2,900,W/2,990,'rgba(60,110,50,.3)',4,10)})}

// ---------- segmentos
const CENAS3={
'1a'(){const a=()=>{cerrado();bento(-250,935,1.15,{fala:fala(),aceno:dentro('oi',.4),lupa:q('lugar')>0});faixaNome('Uberaba',-W/2+360,330,P('lugar',.6,1)*(1-P('terra',.4)),400,'#b9583a')};
    const b=()=>{const A=S.A;cova();PED.forEach((_,i)=>em(A&&A.treme===i?Math.sin(now*24)*3:0,0,1,0,()=>pedraSolta(i)));if(A&&A.sel)brilhos(PED[2][0],PED[2][1],170,10,clamp(A.k));if(!A)bento(-W/2+140,990,.95,{fala:fala(),lupa:1,braco:-.5,ox:1})};
    troca(S.tm.terra[0]-.4,a,b);if(S.t<1.2)entra()},
'1b'(){const a=()=>{cova();const l=P('tam',.6);ovo(lerp(0,-170,l),510,lerp(2.1,2.9,P('ovo',.8)),{});if(S.t<2)brilhos(0,510,260,10,S.t/2);if(l>0)em(230,538,back(l),0,()=>laranja(0,0,2.3));bento(-W/2+140,990,.95,{fala:fala(),ox:1})};
    const b=()=>{cova();ninhoPedra(S.A);if(!S.A)bento(-W/2+140,990,.95,{fala:fala(),ox:1})};troca(S.tm.ninho[0]-.4,a,b)},
'1c'(){cova();NIN.forEach(([x,y])=>ovo(x,y,1.12));const f=P('fam',1.4,.8);if(f>0){al(f*.93,()=>{c.fillStyle='#f7e3bd';c.fillRect(-W/2,0,W,1000)});al(f,()=>{dino(40,880,1.02,{cor:['#9a7a5e','#a3836a','#8f6f55'],olho:'fecha'});ovo(-330,905,.5,{})})}
    balao(W/2-250,210,150,P('quem',.5)*(1-P('fam',.4)),()=>texto('?',0,8,190,'#b9583a'));bento(-W/2+140,990,.95,{fala:fala(),ox:1})},
'2a'(){const a=()=>{tenda();crianca(0,905,2.9,{roupa:'#ffd23f'});em(0,690,1,0,()=>dino(-10,60,.2,{cor:UB}));em(0,0,1,0,()=>{for(const d of [-1,1])tubo([[d*84,690],[d*110,740],[d*80,772],[d*36,764]],34,26,'#ffd23f')});for(const d of [-1,1])el(d*30,762,20,16,'#e8b48c');bento(-W/2+170,990,1,{fala:fala(),ox:1})};
    const b=()=>{tenda();const h=1-P('cav',.5);if(h>0){em(-30,560,h,0,()=>dino(0,0,.24,{cor:UB}));em(250,430,h,0,()=>texto('?',0,0,260,'#b9583a'))}tamanhos3([P('cav',.5),P('ele',.5),P('bus',.5)],S.A?.sel);bento(-W/2+170,990,1,{fala:fala()})};troca(S.tm.perg[0]-.4,a,b);if(S.t<1)entra()},
'2b'(){CENAS['3a']()},
'3a'(){const ids=['vamos','bebe','vovo','cont'];let pos=0;ids.forEach((d,i)=>{if(i)pos+=ease((q(d)+1)/2.6)});
    const v=()=>{const L=W*1.04;for(let i=0;i<4;i++){const x=(pos-i)*L;if(Math.abs(x)<L)em(x,0,1,0,()=>{quadro([0,1,2,5][i]);rr(-L/2-16,0,32,1000,0,'#fff4dd')})}trilho(880,pos*L+now*200);trem(10,888+Math.sin(now*14)*1.2,.78,{roda:-(pos*L/30+now*2),anda:1,dentro:passageiros})};
    const t=()=>{const A=S.A;cretaceo();const k=A?1:P('ninho',.9,-.3);if(k>0)em(0,(1-k)*330,1,0,()=>ninhoNovo(A));if(!A)bento(-W/2+105,995,.75,{fala:fala(),ox:1})};
    troca(S.tm.chegamos[0]-.5,v,t)},
'3b'(){const A=S.A;cretaceo();const cm=dentro('engole',.5)||dentro('come',.4);if(A)bichoFome(A);else dino(FX0,FY,.5,{cor:UB,boca:cm?Math.abs(Math.sin(now*4))*.8:0,cab:S.t<2?Math.sin(now*3)*.06:0});
    if(S.t<1.6&&!A)brilhos(0,700,280,10,S.t/1.6);faixaNome('Uberabatitan',0,210,P('nome',.5)*(1-P('mas',.4)),640);
    const k=A?1:P('pede',.6,-.5);if(k>0)LEV.forEach((_,i)=>{const e=A?A.f[i]:{x:LEV[i][0],y:LEV[i][1],k:0};if(e.k<1)folhagem(e.x,e.y,1.05*k*(1-e.k))});
    if(!A)bento(-W/2+105,995,.75,{fala:fala(),ox:1})},
'3c'(){const a=()=>{cretaceo();const g=P('cresceu',5.5,.6),p=P('pesc',1.2),s=lerp(.84,1.02,g),e=P('estica',1),u=Math.sin(now*.6)*40*p;dino(0,870,s,{cor:UB,hx:lerp(400,350,e),hy:-560-u*(1-e)-lerp(0,50,e),boca:dentro('pesc')?Math.abs(Math.sin(now*3.4))*.6:0});if(p>0)folhagem(lerp(W/2+200,W/2-70,p),330,1.5);
      if(q('estica')>-.3)em(-W/2+190,930,[1.9,1.9*(1+.06*P('estica',.8,.6))],0,()=>crianca(0,0,1,{roupa:'#ffd23f',br:-.2}));else bento(-W/2+105,995,.75,{fala:fala(),ox:1})};
    const b=()=>{cretaceo();filaCarros(S.A,S.A?1:P('agora',.8,2.6))};troca(S.tm.agora[0]-.4,a,b)},
'3d'(){const a=()=>{cretaceo();gigante();al(1-P('bus',.7),carrosProntos);const t=q('seis');for(let i=0;i<6;i++){const k=clamp((t-.3-i*.42)/.35)*(1-P('bus',.4));if(k>0)em(vaga(i),CY+62,back(k),0,()=>{el(0,0,36,36,'#ffd23f');texto(i+1,0,3,46)})}
      const o=P('bus',1.1);if(o>0)onibus(lerp(-W/2-320,-315,o),925,2.2)};
    const b=()=>{cretaceo();dino(40,870,1,{cor:UB,boca:Math.abs(Math.sin(now*3.2))*.7});folhagem(W/2-90,380,1.3);bento(-W/2+150,985,1,{fala:fala(),ox:1})};troca(S.tm.calma[0]-.4,a,b)},
'3e'(){const A=S.A;tenda();duo3([P('parece',.6,-.2),P('conhece',.6,.6)],A?A.sel:null);
    if(!A){const pe=P('pernas',.6,.4)*(1-P('esc',.4)),es=P('esc',1.2,1)*(1-P('longe',.4));
      if(pe>0)al(pe,()=>{for(const [x,y] of [[421,535],[318,592]]){linha([[x+(x>400?44:-54),685],[x+(x>400?44:-54),y]],'#e2574c',9);linha([[x+(x>400?26:-72),y],[x+(x>400?62:-36),y]],'#e2574c',9)}});
      // as costas viram escorregador; no cartão ao lado, são quase retas
      if(es>0){c.save();c.beginPath();c.rect(434-180*es,200,400,500);c.clip();curva('M434 480C400 490 378 506 366 520C330 544 300 544 270 582','#e2a800',12);c.restore();al(clamp(es*2-1),()=>curva('M-382 536C-340 528 -270 528 -210 542','#e2a800',12))}
      const v=P('longe',.5)*(1-P('pede',.4));if(v>0)DUO3.forEach(([n,x],i)=>em(x,i?268:268,back(clamp(v*1.4-i*.3)),0,()=>{const u=n==='ub';if(!u)c.translate(-96,0);rr(u?-160:-190,-38,u?320:380,76,38,u?'#8cc06f':'#f0b45a');texto(u?'Minas Gerais':'América do Norte',0,3,44)}))}
    if(A&&A.sel==='bra')brilhos(322,440,290,10,clamp(A.k));bento(-W/2+110,1000,.8,{fala:fala(),ox:1})},
'3f'(){const d=()=>{tenda();duo3([1,1],'bra');bento(-W/2+110,1000,.8,{fala:fala(),ox:1})};
    const b=()=>{cretaceo({tarde:1});dino(GX,690,GS,{cor:UB,hy:-520});const r=P('rex',.9,-.2),s=P('dois',.9,.4);if(r>0)trex(lerp(W/2+320,-309,r),945,.93);if(s>0)trex(lerp(W/2+320,258,s),945,.93);if(q('dois')>1.6){const k=P('dois',1.2,1.6);linha([[-585,968],[lerp(-585,540,k),968]],'#fff3dd',9);al(k,()=>linha([[lerp(-585,585,k),712],[-585,712]],'#ffd23f',9))}
      if(q('volta')>.5)al(P('volta',.8,.6),()=>{noite();trilho(880);trem(lerp(W/2+460,20,P('volta',2.2,.8)),888,1,{roda:now*-3,anda:1,dentro:passageiros})})};troca(S.tm.rex[0]-.5,d,b)},
'4a'(){museu();plinto();const A=S.A,f=P('tres',.7,-.3);if(f<1)al(1-f,()=>{const m=P('falta',.8);em(66,700,1,0,()=>PARTES.forEach((n,i)=>al(1-m*((i===0||i===4||i===5)?.78:0),()=>em(0,0,.98,0,()=>parte(n,{})))))});
    if(f>0)al(f,()=>{ORD3.forEach(n=>em(A&&A.treme===n?Math.sin(now*24)*3:0,0,1,0,()=>itemOrdem(n)));if(A)A.n.forEach((n,i)=>placa(PLX[n],i+1,A.k[i]))});
    if(!A)bento(-W/2+140,1000,.95,{fala:fala(),ox:1})},
'4b'(){const a=()=>{museu();plinto();ORD3.forEach((n,i)=>{itemOrdem(n);placa(PLX[n],i+1,1)});bento(60,1000,.9,{fala:fala(),ox:1})};
    const b=()=>{estante();umero(-350,310,.44,-.1);em(0,325,.8,0,()=>{rr(-120,-130,240,230,34,'#c98a5a');pegada(0,34,.78,0)});const k=P('peca',1.8,1.2);ovo(350,lerp(880,300,k)-Math.sin(k*Math.PI)*60,lerp(1.7,1.35,k));if(q('peca')>3)brilhos(350,300,180,10,(q('peca')-3)/1.6);bento(W/2-190,985,1.1,{fala:fala(),vira:1})};
    const d=()=>{parque();const k=P('passos',6,2.5),x=lerp(-W/2+190,W/2-170,k),g=P('fim26',.9,.4);if(g>0)al(g*.3,()=>dino(40,690,lerp(.9,1.02,g),{cor:['#6a5a4a','#6a5a4a','#6a5a4a'],olho:'fecha',hy:-470}));
      for(let i=0;i<26;i++)if(k>(i+.5)/26)el(lerp(-W/2+190,W/2-170,(i+.5)/26),820+(i%2?12:-12),13,7,'rgba(140,95,50,.6)');crianca(-W/2+110,805,.62,{roupa:'#ffd23f'});crianca(x,805,1,{roupa:'#5aa3c7',calca:'#7a5b3c'});bento(-W/2+150,1000,.6,{fala:fala(),ox:1})};
    const g=()=>{cretaceo({tarde:1});const k=P('prox',1,.4)*(1-P('fim',1));al(k,()=>{em(-60,470,back(clamp(k)),0,()=>{rr(-150,-170,300,340,40,'#fffaf0');forma('M-52 -110C-20 -124 30 -122 56 -104C52 -20 30 70 -16 124C-34 60 -58 -20 -52 -110Z','#f1e3c3');curva('M-30 -90C-32 -20 -22 40 -12 92','#cdb78d',7)});em(300,470,back(clamp(k)),0,()=>{rr(-150,-170,300,340,40,'#fffaf0');forma('M-56 120C-60 20 -58 -60 -46 -104C-20 -122 30 -122 50 -104C60 -40 58 40 54 120C20 132 -24 132 -56 120Z','#f1e3c3');curva('M-20 -96L-22 100M18 -96L20 100','#cdb78d',7)})});bento(-W/2+190,985,1.15,{fala:fala(),aceno:dentro('fim',1.5)})};
    const T=S.t;T<S.tm.missao[0]-1?troca(S.tm.peca[0]-.4,a,b):T<S.tm.prox[0]-1?troca(S.tm.missao[0]-.4,b,d):troca(S.tm.prox[0]-.4,d,g);if(q('fim')>0)veu((S.t-S.tm.fim[1]-1.5)/.9)}
};

// ---------- toques
const ATOS3={
redonda(){const A={sel:0,k:0,treme:null,tt:0,fim:false,down(x,y){if(A.sel)return;const i=tocado(PED.map((_,i)=>[i,()=>pedraSolta(i)]),x,y);if(i===null)return;if(i===2){A.sel=1;fx('conquista')}else{A.treme=i;A.tt=.4;fx('toc');voz('erro_redonda')}},upd(d){A.tt-=d;if(A.tt<0)A.treme=null;if(A.sel){A.k+=d;if(A.k>1)A.fim=true}},dica:()=>PED[2],auto:[['tap',1.8,...PED[2]]],dur:3.4,espera:.5};return A},
contar(){const A={ord:NIN.map(()=>0),t:NIN.map(()=>-9),n:0,ult:0,fim:false,down(x,y){const i=tocado(NIN.map(([a,b],i)=>[i,()=>ovo(a,b,1.12)]).filter(([i])=>!A.ord[i]),x,y,14);if(i===null)return;A.ord[i]=++A.n;A.t[i]=A.ult=now;fx('pop');voz('conta_'+A.n)},upd(){if(A.n===10&&now-A.ult>1.1)A.fim=true},dica:()=>NIN[Math.max(0,A.ord.indexOf(0))],auto:NIN.map(([x,y],i)=>['tap',.9+i*1.5,x,y]),dur:16,espera:.8};return A},
palpite(){const A={sel:null,fim:false,down(x,y){if(A.sel)return;TAM3.forEach(([n,a])=>{if(Math.abs(x-a)<165&&Math.abs(y-430)<195){A.sel=n;fx('pop');A.fim=true}})},dica:()=>[Math.round(Math.sin(now*1.2))*350,520],auto:[['tap',2,350,470]],dur:3,resposta:()=>'resp_'+A.sel};return A},
apito:()=>ATOS.apito(),
nascer(){const A={n:0,s:0,treme:null,tt:0,fim:false,down(x,y){if(A.n>2)return;const i=tocado(NOV.map(([a,b],i)=>[i,()=>ovo(a,b,NS,{fresco:1})]).reverse(),x,y);if(i===null)return;if(i!==2){A.treme=i;A.tt=.4;fx('pop');voz('erro_nascer');return}A.n++;fx(A.n>2?'conquista':'toc')},upd(d){A.tt-=d;if(A.tt<0)A.treme=null;if(A.n>2){A.s=Math.min(1,A.s+d*.7);if(A.s>=1)A.fim=true}},dica:()=>NOV[2],auto:[1.2,2.4,3.6].map(t=>['tap',t,...NOV[2]]),dur:6,espera:1.2};return A},
comer(){const A={f:LEV.map(([x,y])=>({x,y,k:0,vai:0})),seg:null,cres:0,alvo:0,boca:0,fim:false,
  down(x,y){const i=tocado(LEV.map((_,i)=>[i,()=>folhagem(A.f[i].x,A.f[i].y,1.05)]).filter(([i])=>!A.f[i].vai).reverse(),x,y);if(i!==null){A.seg=i;A.u=[x-A.f[i].x,y-A.f[i].y];A.o=[x,y];A.l=0;fx('pop')}},
  move(x,y){if(A.seg===null)return;const e=A.f[A.seg];e.x=x-A.u[0];e.y=y-A.u[1];A.l=Math.max(A.l,longe(x,y,...A.o))},
  // perto da boca, ou só um toque: a folha vai até ele
  up(){if(A.seg===null)return;const e=A.f[A.seg];if(A.l<24||longe(e.x,e.y,...boca(A))<135)e.vai=1;A.seg=null},
  upd(d){const b=boca(A);let p=0;A.f.forEach(e=>{if(e.vai&&e.k<1){const u=Math.min(1,d*5);e.x+=(b[0]-e.x)*u;e.y+=(b[1]-e.y)*u;if(longe(e.x,e.y,...b)<60){if(!e.k){fx('nhac');A.alvo++}e.k=Math.min(1,e.k+d*2.4)}p=1}});if(A.seg!==null&&longe(A.f[A.seg].x,A.f[A.seg].y,...b)<220)p=1;A.boca+=((p?.9:0)-A.boca)*Math.min(1,d*7);A.cres+=(A.alvo-A.cres)*Math.min(1,d*2.2);if(A.alvo===4&&A.cres>3.93&&A.f.every(e=>e.k>=1))A.fim=true},
  dica(){const i=Math.max(0,A.f.findIndex(e=>!e.vai)),e=A.f[i],b=boca(A),u=ease((now*.5%1)*1.3);return [lerp(e.x,b[0],u),lerp(e.y,b[1],u)]},
  auto:LEV.map((_,i)=>['drag',.9+i*2.3,1.3,u=>{const s=.5+.085*i,b=[FX0+478*s,FY-548*s],k=ease(u);return [lerp(LEV[i][0],b[0],k),lerp(LEV[i][1],b[1],k)]}]),dur:11,espera:1.3};return A},
carros(){const A={p:[0,1,2,3,4,5].map(i=>({x:parado(i),y:CP,v:null})),seg:null,fim:false,livre:()=>[0,1,2,3,4,5].filter(j=>!A.p.some(e=>e.v===j)),
  down(x,y){const i=tocado(A.p.map((e,i)=>[i,()=>carro(e.x,e.y,.98,'#000')]).filter(([i])=>A.p[i].v===null),x,y);if(i!==null){A.seg=i;A.u=[x-A.p[i].x,y-A.p[i].y];A.o=[x,y];A.l=0;fx('pop')}},
  move(x,y){if(A.seg===null)return;const e=A.p[A.seg];e.x=x-A.u[0];e.y=y-A.u[1];A.l=Math.max(A.l,longe(x,y,...A.o))},
  // encaixa na vaga livre mais perto de onde foi solto; se foi só um toque, na primeira livre
  up(){if(A.seg===null)return;const e=A.p[A.seg],L=A.livre();A.seg=null;if(A.l<24){e.v=L[0]}else{const j=L.sort((a,b)=>Math.abs(vaga(a)-e.x)-Math.abs(vaga(b)-e.x))[0];if(Math.abs(vaga(j)-e.x)<150&&Math.abs(CY-e.y)<85)e.v=j}if(e.v!==null)fx('encaixe')},
  upd(d){let ok=0;A.p.forEach((e,i)=>{if(e.v!==null){const u=Math.min(1,d*9);e.x+=(vaga(e.v)-e.x)*u;e.y+=(CY-e.y)*u;if(Math.abs(e.x-vaga(e.v))<2)ok++}else if(i!==A.seg){e.x=clamp(e.x,-W/2+90,W/2-90);e.y=clamp(e.y,120,985)}});if(ok===6)A.fim=true},
  dica(){const i=Math.max(0,A.p.findIndex(e=>e.v===null)),e=A.p[i],j=A.livre()[0]??0,u=ease((now*.5%1)*1.3);return [lerp(e.x,vaga(j),u),lerp(e.y,CY,u)-35]},
  auto:[0,1,2,3,4,5].map(i=>['drag',.8+i*1.7,1.1,u=>[lerp(parado(i),vaga(i),ease(u)),lerp(CP,CY,ease(u))-35]]),dur:11.4,espera:.8};return A},
famoso3(){const A={sel:null,k:0,fim:false,down(x,y){if(A.sel==='bra')return;const t=DUO3.find(([n,a])=>Math.abs(x-a)<304&&y>220&&y<780);if(!t)return;A.sel=t[0];if(t[0]==='bra')fx('conquista');else{fx('pop');voz('erro_famoso3')}},upd(d){if(A.sel==='bra'){A.k+=d;if(A.k>1.1)A.fim=true}},dica:()=>[330,600],auto:[['tap',1.8,330,600]],dur:3.6,espera:.5};return A},
ordem(){const A={n:[],k:[0,0,0],treme:null,tt:0,fim:false,down(x,y){const t=tocado(ORD3.map(n=>[n,()=>itemOrdem(n)]),x,y);if(!t||A.n.includes(t))return;if(t===ORD3[A.n.length]){A.n.push(t);fx('encaixe')}else{A.treme=t;A.tt=.4;fx('pop');voz('erro_ordem')}},
  upd(d){A.tt-=d;if(A.tt<0)A.treme=null;A.k=A.k.map((v,i)=>i<A.n.length?Math.min(1,v+d*2.5):0);if(A.k[2]>=1)A.fim=true},dica:()=>({ovo:[-130,660],fil:[-450,640],gig:[290,560]})[ORD3[Math.min(2,A.n.length)]],auto:[['tap',1.2,-130,660],['tap',2.8,-450,645],['tap',4.4,290,550]],dur:6,espera:1};return A}
};
