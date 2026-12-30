// Desenhos do jogo: cada bicho cabe numa caixa de -100 a 100, com o centro em 0,0.
// .ab = olho aberto, .fe = olho fechado (cena final). As classes de partes (rabo, nad...) mexem só quando o bicho é encontrado.
const olho=(x,y,r=8)=>`<g class="ab"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r*.68}" fill="#2b2b3a"/><circle cx="${x+r*.25}" cy="${y-r*.28}" r="${r*.22}" fill="#fff"/></g><path class="fe" d="M${x-r} ${y}q${r} ${r*.9} ${r*2} 0" fill="none" stroke="#2b2b3a" stroke-width="3.5" stroke-linecap="round"/>`;
const sorriso=(x,y,w=14,cor='#2b2b3a')=>`<path d="M${x-w} ${y}q${w} ${w*.8} ${w*2} 0" fill="none" stroke="${cor}" stroke-width="3.5" stroke-linecap="round"/>`;

function bracos(){ // oito braços do polvo
  let s='';
  [[-34,-84,30],[-26,-62,70],[-15,-34,84],[-5,-11,90],[5,11,90],[15,34,84],[26,62,70],[34,84,30]].forEach(([x,fx,fy])=>{
    const d=Math.sign(fx);
    s+=`<path d="M${x} 10C${x*1.3} 45 ${fx} ${fy-38} ${fx} ${fy-6}q0 12 ${d*11} 9" fill="none" stroke="#9a6fb8" stroke-width="15" stroke-linecap="round"/>`;
  });
  return s;
}

function estrela(R,r){
  let p=[];
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r:R;p.push([(k*Math.cos(a)).toFixed(1),(k*Math.sin(a)).toFixed(1)])}
  return 'M'+p.map(q=>q.join(' ')).join('L')+'Z';
}

const patas=d=>[0,1,2].map(i=>`<path d="M${d*46} ${22+i*9}q${d*26} ${-4+i*5} ${d*(38-i*6)} ${26+i*3}" fill="none" stroke="#c04f3f" stroke-width="9" stroke-linecap="round"/>`).join('');
const pinca=d=>`<path d="M${d*48} 0Q${d*78} -8 ${d*72} -34" fill="none" stroke="#c04f3f" stroke-width="11" stroke-linecap="round"/><path d="M${d*72} -30C${d*46} -40 ${d*50} -76 ${d*70} -80L${d*74} -58L${d*86} -76C${d*102} -60 ${d*96} -34 ${d*72} -30Z" fill="#d9624e"/>`;

const BICHOS={
peixe:{chao:0,tam:.95,arte:`
  <g class="rabo" style="transform-origin:-48px 0"><path d="M-46 0C-66 -14 -80 -40 -94 -42C-88 -16 -88 16 -94 42C-80 40 -66 14 -46 0Z" fill="#e0862f"/></g>
  <path d="M-14 -44C0 -76 34 -70 42 -40Z" fill="#e0862f"/><path d="M-6 44C2 66 24 64 30 42Z" fill="#e0862f"/>
  <path d="M-58 0C-34 -50 34 -66 74 -26Q92 -8 92 2Q92 14 72 28C34 62 -34 50 -58 0Z" fill="#f2a541"/>
  <path d="M-8 -48C8 -20 8 22 -8 47C4 50 16 50 26 47C40 20 40 -24 26 -50C14 -52 2 -51 -8 -48Z" fill="#fdf0d5"/>
  <path d="M-14 6C-24 22 -10 34 8 22Q6 8 -14 6Z" fill="#e0862f"/>
  ${olho(60,-12,10)}${`<path d="M72 14q8 4 16 -2" fill="none" stroke="#8a4a1c" stroke-width="3.5" stroke-linecap="round"/>`}`},
tartaruga:{chao:0,tam:1.02,arte:`
  <path class="nad" style="transform-origin:-46px 20px" d="M-44 14C-70 16 -88 34 -92 52C-72 56 -46 46 -34 28Z" fill="#6f9f5a"/>
  <path d="M-62 6Q-80 4 -88 14Q-74 20 -58 18Z" fill="#6f9f5a"/>
  <path d="M44 6C58 -26 98 -26 96 2C95 24 66 28 46 22Z" fill="#86b56c"/>
  <path d="M-66 20C-66 -36 -30 -62 0 -62C34 -62 60 -34 60 20Q-4 38 -66 20Z" fill="#4d7f58"/>
  <path d="M-66 20Q-4 38 60 20Q62 30 52 32Q-4 48 -58 32Q-68 30 -66 20Z" fill="#e3d29a"/>
  <g fill="#6a9c6c"><path d="M-14 -48L14 -48L24 -20L0 -4L-24 -20Z"/><path d="M-26 -44L-33 -20L-56 -8C-52 -26 -42 -38 -26 -44Z"/><path d="M26 -44L33 -20L53 -8C50 -26 41 -38 26 -44Z"/><path d="M-30 -10L-6 4L-8 24Q-34 24 -56 16L-54 2Z"/><path d="M30 -10L6 4L8 24Q32 23 51 16L51 2Z"/></g>
  <path class="nad" style="transform-origin:30px 24px" d="M14 24C16 52 0 78 -16 88C-24 66 -14 38 -2 26Z" fill="#86b56c"/>
  ${olho(76,-4,8)}${`<path d="M80 12q8 3 13 -3" fill="none" stroke="#33513a" stroke-width="3.5" stroke-linecap="round"/>`}`},
polvo:{chao:1,tam:1,arte:`
  <g class="bracos" style="transform-origin:0 10px">${bracos()}</g>
  <path d="M-46 14C-46 0 -56 -16 -56 -38C-56 -74 -30 -94 0 -94C30 -94 56 -74 56 -38C56 -16 46 0 46 14Q0 40 -46 14Z" fill="#b088cb"/>
  <g fill="#c9a9de"><circle cx="-26" cy="-66" r="8"/><circle cx="-6" cy="-76" r="5"/><circle cx="32" cy="-62" r="6"/></g>
  ${olho(-20,-26,11)}${olho(20,-26,11)}${sorriso(0,-4,11,'#4b2f5e')}`},
caranguejo:{chao:1,tam:1,arte:`
  <g transform="translate(0 14)">${patas(-1)}${patas(1)}${pinca(-1)}${pinca(1)}
  <path d="M-22 -22L-24 -46M22 -22L24 -46" stroke="#c04f3f" stroke-width="7" stroke-linecap="round"/>
  <path d="M-62 6C-62 -24 -34 -34 0 -34C34 -34 62 -24 62 6C62 32 34 46 0 46C-34 46 -62 32 -62 6Z" fill="#e0705b"/>
  <g fill="#eb9280"><circle cx="-34" cy="-12" r="6"/><circle cx="34" cy="-12" r="6"/><circle cx="0" cy="-22" r="5"/></g>
  ${olho(-24,-52,11)}${olho(24,-52,11)}${sorriso(0,12,15,'#7a2a20')}</g>`},
baleia:{chao:0,tam:1.22,arte:`
  <g class="jato"><path d="M28 -50C28 -72 14 -80 4 -74M28 -50C28 -72 42 -80 52 -74" fill="none" stroke="#e9f7fa" stroke-width="7" stroke-linecap="round"/></g>
  <g class="rabo" style="transform-origin:-62px 0"><path d="M-54 14C-72 8 -76 -10 -74 -22C-90 -22 -100 -36 -98 -50C-84 -52 -72 -44 -66 -32C-60 -44 -48 -50 -36 -46C-36 -32 -46 -22 -58 -20C-56 -8 -48 -4 -38 -2Z" fill="#345f8f"/></g>
  <path d="M-64 2C-40 -6 -20 -44 28 -46C72 -48 98 -20 96 8C94 40 58 54 14 54C-30 54 -56 34 -64 2Z" fill="#3f73a8"/>
  <path d="M95 14C90 42 56 54 14 54C-12 54 -34 47 -48 32C-6 36 50 34 95 14Z" fill="#dbe9f0"/>
  <g fill="none" stroke="#b4cad8" stroke-width="3" stroke-linecap="round"><path d="M-14 42Q30 46 72 34"/><path d="M8 49Q32 49 54 44"/></g>
  <path d="M10 30C6 50 -10 66 -26 68C-28 52 -18 36 -6 28Z" fill="#345f8f"/>
  ${olho(62,2,7)}`},
estrela:{chao:1,tam:.92,arte:`
  <path d="${estrela(80,42)}" fill="#eab54d" stroke="#eab54d" stroke-width="28" stroke-linejoin="round"/>
  <g fill="#f6d58c"><circle cx="0" cy="-66" r="6"/><circle cx="0" cy="-46" r="5"/><circle cx="62" cy="-20" r="6"/><circle cx="43" cy="-14" r="5"/><circle cx="-62" cy="-20" r="6"/><circle cx="-43" cy="-14" r="5"/><circle cx="39" cy="53" r="6"/><circle cx="27" cy="37" r="5"/><circle cx="-39" cy="53" r="6"/><circle cx="-27" cy="37" r="5"/></g>
  ${olho(-16,-6,9)}${olho(16,-6,9)}${sorriso(0,14,11,'#7d5714')}`},
agua:{chao:0,tam:1,arte:`
  <g class="bracos" style="transform-origin:0 0" fill="none" stroke-linecap="round"><g stroke="#e48fb0" stroke-width="7"><path d="M-46 4C-58 30 -34 48 -46 82"/><path d="M46 4C34 30 58 48 46 82"/><path d="M-24 6C-36 34 -12 56 -24 94"/><path d="M24 6C12 34 36 56 24 94"/></g><path d="M0 6C-14 34 14 58 0 90" stroke="#f3b6cb" stroke-width="13"/></g>
  <path d="M-68 4C-70 -52 -38 -88 0 -88C38 -88 70 -52 68 4Q57 16 45 5Q34 16 22 5Q11 16 0 5Q-11 16 -22 5Q-34 16 -45 5Q-57 16 -68 4Z" fill="#f0a3bf"/>
  <path d="M-46 -34C-42 -56 -26 -70 -8 -73" fill="none" stroke="#fbd9e5" stroke-width="9" stroke-linecap="round"/>
  ${olho(-20,-22,9)}${olho(20,-22,9)}${sorriso(0,-8,9,'#7b2f4b')}`},
cavalo:{chao:0,tam:1.05,arte:`
  <path class="nad" style="transform-origin:-22px 4px" d="M-20 -14C-46 -18 -54 4 -46 22C-36 24 -24 18 -18 8Z" fill="#f0cf9a"/>
  <path d="M4 44C16 66 14 90 -8 92C-28 93 -32 70 -16 68C-6 67 -4 78 -11 79" fill="none" stroke="#c98b4a" stroke-width="13" stroke-linecap="round"/>
  <path d="M-22 -62L-34 -72L-20 -76L-24 -92L-8 -84L0 -98L10 -82Z" fill="#b87838"/>
  <path d="M-24 -56C-22 -86 22 -92 32 -64L70 -56Q78 -50 70 -42L34 -38C24 -28 36 -6 34 14C32 38 18 54 6 60C-2 56 -4 48 -4 42C-24 26 -28 0 -20 -20C-14 -34 -26 -42 -24 -56Z" fill="#d99c58"/>
  <path d="M20 -26C30 -6 34 16 14 42C4 30 2 -6 20 -26Z" fill="#f3d9ab"/>
  <g stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"><path d="M10 -8L27 -6M7 6L29 8M8 20L25 22"/></g>
  ${olho(16,-62,9)}<path d="M58 -46q6 2 11 -2" fill="none" stroke="#7a4a1c" stroke-width="3" stroke-linecap="round"/>`}
};
