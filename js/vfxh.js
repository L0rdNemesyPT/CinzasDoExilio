'use strict';
/* ===== O QUE CADA COISA MOSTRA =====
   Liga os acontecimentos da luta aos desenhos de vfx.js. Não muda números, alvos, zonas nem tempos: lê o que o motor já fez.
   Regras de leitura: o chão perigoso dos inimigos tem sempre a margem vermelha no alcance certo; os projéteis inimigos têm miolo negro e halo vermelho;
   os teus efeitos nunca levam vermelho na margem. Com muita coisa ao mesmo tempo, o fumo e a força baixam (vxC). */
let VXL=[],vxG=null,vxN=0,vxC=1;const VXM=[0,46,80,110];
const vxNivel=()=>FQ<1?Math.min(GR.vx,1):GR.vx;
/* acontecimento com vida própria: a fumaça e as marcas duram mais do que o golpe, sem mexer na duração dele */
function vx(k,x,y,o){if(vxG!==G){vxG=G;VXL.length=0}if(!(x>-1)||!(y>-1))return;const M=VXM[vxNivel()]||30;if(VXL.length>=M){const i=VXL.findIndex(v=>v.k==='chao');VXL.splice(i<0?0:i,1)}VXL.push(Object.assign({k,x,y,z:0,d:.6,r:1,e:0,a:1,s:++vxN*7.31%997},o,{t0:G.t+((o&&o.at)||0)}))}
/* marcas no chão: não se amontoam */
function vxMarca(ty,x,y,r,o){if(r<.55)return;const L=VXL.filter(v=>v.k==='chao'&&v.m);if(vxG===G&&L.some(v=>v.ty===ty&&Math.hypot(v.x-x,v.y-y)<r*.45&&G.t-v.t0<1))return;if(L.length>=[0,6,12,18][vxNivel()])VXL.splice(VXL.indexOf(L[0]),1);vx('chao',x,y,Object.assign({ty,r,m:1,d:4},o))}
const VXCH={0:7,1:0,2:1,3:10,4:3,5:2,6:7,7:0};
const VXD={
 chao(f,k){const o={k,s:f.s,e:f.e,a:f.a*(f.m?.92:1),w:f.w==null?9:f.w,c:f.c};if(f.g!=null)[o.dx,o.dy]=vfDir(f.g);if(f.ty===10){o.w=Math.min(1,k*9)*(1-k);}vfChao(f.ty,f.x,f.y,f.r,o)},
 expl(f,k){const X=hxX(f.x,f.y),Y=hxY(f.x,f.y,f.z)-3,r=(8+f.r*28)*(f.q||1);vfCt(1,4,1,X,Y+r*-.10,r,r,{k,s:f.s,e:f.e,a:f.a*vxC*(f.r>1.1?Math.max(.46,1.16-f.r*.30):1),w:vxNivel()>1?1:.35})},
 po(f,k){const X=hxX(f.x,f.y),Y=hxY(f.x,f.y),w=f.r*40,h=f.r*28;vf(1,vfFUMO,1,X,Y,-w,-h,w,h,-w,-h,w,h,{k,s:f.s,R:f.r,e:f.e,a:f.a*vxC})},
 cris(f,k){const X=hxX(f.x,f.y),Y=hxY(f.x,f.y),w=f.r*34+22,h=f.r*17,t=h+42*f.w;vf(1,1,0,X,Y,-w,-h-3,w,t,-w,-h-3,w,t,{k,s:f.s,R:f.r,e:f.e,a:f.a,w:f.w})},
 lasca(f,k){const X=hxX(f.x,f.y),Y=hxY(f.x,f.y,f.z),w=f.r*40+8,h=f.r*20+6,t=60*f.w+f.r*10;vf(1,1,1,X,Y,-w,-h,w,t,-w,-h,w,t,{k,s:f.s,R:f.r,e:f.e,a:f.a,w:f.w})},
 pilar(f,k){vfPe(1,4,4,hxX(f.x,f.y),hxY(f.x,f.y)+4,f.w*4.4,f.h*1.25,{k,s:f.s,e:f.e,a:f.a*vxC})},
 feixes(f,k){vfPe(1,2,4,hxX(f.x,f.y),hxY(f.x,f.y)+5,f.w*4,f.h,{k,s:f.s,e:f.e,a:f.a,w:f.u||1})},
 raio(f,k){const a=(k<.35?1:1-(k-.35)/.65)*f.a;vfFx(1,5,0,f.X?hxX(f.X,f.Y)+(f.ox||0):hxX(f.x,f.y)+(f.ox||0),f.X?hxY(f.X,f.Y,f.Z):hxY(f.x,f.y)-150,hxX(f.x,f.y),hxY(f.x,f.y,f.z),34,{k,s:f.s,e:f.e,a,w:f.w||1.3},1)},
 corte(f,k){const o=f.o||f,X=hxX(o.x,o.y),Y=hxY(o.x,o.y)-(f.h||14),r=f.r*34*1.06,[dx,dy]=vfDir(f.g),q=1.06;vf(1,2,0,X,Y,-r,-r*.5,r,r*.5,-q,-q,q,q,{k,s:f.s,e:f.e,a:f.a,dx,dy,w:f.w})},
 estoc(f,k){const n=f.n||1,c=Math.cos(f.g),s=Math.sin(f.g),A=[f.x+c*.3,f.y+s*.3],B=[f.x+c*f.r,f.y+s*f.r];for(let i=0;i<n;i++){const o=(i-(n-1)/2)*7;vfFx(1,2,1,hxX(...A),hxY(...A)-14+o,hxX(...B),hxY(...B)-14+o*.2,11,{k,s:f.s+i,e:f.e,a:f.a,w:f.w||3},1)}},
 garra(f,k){const X=hxX(f.x+Math.cos(f.g)*f.r*.6,f.y+Math.sin(f.g)*f.r*.6),Y=hxY(f.x+Math.cos(f.g)*f.r*.6,f.y+Math.sin(f.g)*f.r*.6)-15,r=12+f.r*11;vfCt(1,2,5,X,Y,r,r*.86,{k,s:f.s,e:f.e,a:f.a,dx:f.i?-1:1})},
 giro(f,k){const o=f.o||f,X=hxX(o.x,o.y),Y=hxY(o.x,o.y)-(f.h||9),r=f.r*34;vfCt(1,2,6,X,Y,r,r*.5,{k,s:f.s,e:f.e,a:f.a,dx:1,w:f.w==null?.3:f.w})},
 alma(f,k){const o=f.o&&!f.o.dead?f.o:f,X=hxX(o.x,o.y),Y=hxY(o.x,o.y),n=f.n||4;for(let i=0;i<n;i++){const h=hash(i,f.s|0),u=clamp(k*1.35-h*.35,0,1);if(!u||u>=1)continue;const a=h*40+u*3.2,R=f.r*(.35+.65*hash(f.s|0,i)),x=X+Math.cos(a)*R*30,y=Y+Math.sin(a)*R*14-8-u*(f.h||46),A=Math.sin(u*3.1416)*f.a,g=1.25+Math.sin(u*5+i)*.35;vf(1,2,3,x,y,0,-7,26,7,0,-1,1,1,{k:u,s:f.s+i,c:f.c,a:A,w:f.v?1:0,r:-g})}},
 suga(f,k){const o=f.o||f,X=hxX(o.x,o.y),Y=hxY(o.x,o.y)-20;for(let i=0;i<f.n;i++){const u=clamp(k*1.45-i*.06,0,1);if(u>=1||!u)continue;const a=i/f.n*6.283+u*3.6+f.s,R=(1-u*u)*34,x=X+Math.cos(a)*R,y=Y+Math.sin(a)*R*.6;vf(1,2,3,x,y,0,-5,20,5,0,-1,1,1,{s:f.s+i,c:f.c,a:Math.min(1,u*5),w:0,r:-(a+1.1)})}if(k>.62)vfCt(1,2,8,X,Y,17,20,{c:f.c,a:Math.sin((k-.62)/.38*3.14)*.8,w:.5})},
 luz(f,k){vfCt(1,2,8,hxX(f.x,f.y),hxY(f.x,f.y,f.z),f.r*34,f.r*26,{c:f.c||LZE[f.e]||LZE[0],a:f.a*(1-k)*(1-k),w:.8})},
 jato(f,k){const c=Math.cos(f.g),s=Math.sin(f.g),B=[f.x+c*f.r,f.y+s*f.r];vfFx(1,4,2,hxX(f.x,f.y),hxY(f.x,f.y)-15,hxX(...B),hxY(...B)-8,f.r*13,{k,s:f.s,e:f.e,a:f.a*vxC})},
 redoma(f,k){const o=f.o&&!f.o.dead?f.o:f;vfCt(1,2,2,hxX(o.x,o.y),hxY(o.x,o.y)-18,f.r*18*(1+k*.5),f.r*25*(1+k*.4),{c:f.c,s:f.s,a:f.a*(1-k),w:.6})}};
/* ---------- receitas por elemento ---------- */
function vxExpl(e,x,y,r,o={}){const N=vxNivel(),foe=o.foe,z=o.z||.1;if(e===2)return vxGelo(x,y,r,o);
 if(e===0||e===6)return vxPedra(x,y,r,o);
 vx('expl',x,y,{e,r,z,d:N>1?.95+r*.08:.62});vx('chao',x,y,{ty:4,e:foe?8:e,r:r*1.12,d:.42});
 if(r>.8){vxMarca(VXCH[e]==null?0:VXCH[e],x,y,r*(e===3?.9:.86),{e,d:e===3?.8:e===5?2.6:4.2});if(N>1)vx('po',x,y,{e:e===1?6:e,r:r*1.05,d:1.15,at:.05,a:.6})}
 if(e===3){const n=N>1?4:2;for(let i=0;i<n;i++){const a=hash(i,vxN)*6.283,q=r*(.6+.5*hash(vxN,i));vx('raio',x+Math.cos(a)*q,y+Math.sin(a)*q,{X:x,Y:y,Z:.5,e:3,d:.24+.05*i,w:1})}}
 else if(e===1&&r>1.1)vx('lasca',x,y,{e:9,r:r*.8,w:.7,d:.8,z:.1});
 else if(e===4&&r>1)vx('alma',x,y,{c:'#a868c8',r:r*.8,n:3,d:1.1})}
function vxGelo(x,y,r,o={}){const N=vxNivel();vx('chao',x,y,{ty:4,e:o.foe?8:2,r:r*1.15,d:.45});vxMarca(1,x,y,r*.98,{e:2,d:3.4});vx('cris',x,y,{e:2,r:r*.92,w:.72+Math.min(.5,r*.13),d:1.15});if(N>1)vx('po',x,y,{e:2,r:r*1.15,d:1.25,a:.55});if(r>.9)vx('lasca',x,y,{e:2,r:r*.85,w:.8,d:.75,z:.2})}
function vxPedra(x,y,r,o={}){vx('chao',x,y,{ty:4,e:o.foe?8:6,r:r*1.12,d:.38});if(r>.7)vxMarca(7,x,y,r*1.05,{e:0,d:3.2});vx('po',x,y,{e:6,r:r*1.15,d:.95,a:.85});vx('lasca',x,y,{e:9,r:r*.75,w:.75+r*.1,d:.85})}
/* ---------- os desenhos antigos passam por aqui ---------- */
const vxFoe=f=>f.foe?1:0;
/* devolve true se ficou tratado */
function vxFx(f,X,Y,k){if(!vxOn())return false;const n=f.vx?0:1;f.vx=1;const e=elDe(f);switch(f.k){
 case'expl':if(n)hxTry(()=>vxExpl(e<0?1:e,f.x,f.y,f.r,{foe:f.foe,z:f.z||.1}));return true;
 case'gelo':if(n)hxTry(()=>vxGelo(f.x,f.y,f.r,{foe:f.foe}));return true;
 case'pedras':if(n)hxTry(()=>e===4||e===3||e===1?vxExpl(e,f.x,f.y,f.r,{foe:f.foe}):vxPedra(f.x,f.y,f.r,{foe:f.foe}));return true;
 case'onda':if(n)hxTry(()=>{const q=e>0?e:/^#(ff[c-f]|f[0-9a-f]e|e8b)/i.test(f.c||'')?7:6;f.r>.5&&vx('chao',f.x,f.y,{ty:4,e:f.foe?8:q,r:f.r,d:Math.max(.3,f.d*1.2)})});return true;
 case'corte':if(n)hxTry(()=>vx('corte',f.x,f.y,{e:e<0?0:e,r:f.r*1.08,g:f.a,w:Math.min(f.w,2.7)*(f.s2||1),d:Math.max(.34,f.d*1.15),a:f.foe?.9:1}));return true;
 case'raio':if(n)hxTry(()=>{const ceu=(f.z||0)>2.5;vx('raio',f.X,f.Y,{X:f.x,Y:f.y,Z:f.z||.5,z:f.Z||.4,e:3,d:Math.max(.2,f.d),w:ceu?2:1.25});if(ceu){vx('luz',f.X,f.Y,{r:.9,z:.2,e:3,d:.22});vxMarca(10,f.X,f.Y,.8,{e:3,d:.6})}else if(vxNivel()>1)vx('luz',f.X,f.Y,{r:.45,z:.5,e:3,d:.16})});return true;
 case'imp':{if(n)hxTry(()=>{const q=f.el||0,z=f.z||.5,m=f.cr?1.6:1;if(q===1||q===4||q===5)vx('expl',f.x,f.y,{e:q,r:.10*m,z,d:.32,q:1.1});else if(q===3)for(let i=0;i<2;i++){const a=f.a+(i?2.2:-.6);vx('raio',f.x+Math.cos(a)*.42*m,f.y+Math.sin(a)*.42*m,{X:f.x,Y:f.y,Z:z,z,e:3,d:.16,w:.8})}else if(q===2)vx('lasca',f.x,f.y,{e:2,r:.42*m,w:.4,d:.42,z});if(f.cr||!q)vx('estoc',f.x-Math.cos(f.a)*.62*m,f.y-Math.sin(f.a)*.62*m,{g:f.a,r:1.15*m,e:q,w:1.2*m,d:.16,a:.85})});return true}
 case'cura':if(n)hxTry(()=>{vx('feixes',f.x,f.y,{e:f.c&&f.c[1]==='6'?5:7,w:9,h:58,d:.9,a:.55});vx('alma',f.x,f.y,{c:f.c||'#9ad88a',r:.5,n:3,d:.9,h:36,a:.7})});return true;
 case'morre':if(n)hxTry(()=>vxMorte(f));return true;
 case'feixe':return vxFeixe(f,X,Y,k);
 case'sopro':if(n&&!(G.vxS>G.t&&Math.abs(G.vxSa-f.a)<.5)){G.vxS=G.t+.09;G.vxSa=f.a;hxTry(()=>vx('jato',f.x,f.y,{e:f.el||1,g:f.a,r:f.r*1.05,d:.42,a:.9}))}return true}
 return false}
{const F0={...FX};for(const k of['expl','gelo','pedras','onda','corte','raio','imp','cura','morre','feixe','sopro'])FX[k]=function(f,X,Y,q,now){if(!vxFx(f,X,Y,q))return F0[k](f,X,Y,q,now)}}
function vxFeixe(f,X,Y,k){if(f.L==null){let l=0;while(l<f.l&&walk(f.x+Math.cos(f.a)*l,f.y+Math.sin(f.a)*l))l+=.2;f.L=Math.max(.6,l)}const e=f.el,B=[f.x+Math.cos(f.a)*f.L,f.y+Math.sin(f.a)*f.L],C=[hxX(...B),hxY(...B)-16],w=Math.max(1,f.w||1),a=k<.5?1:2-k*2;
 if(e===3){for(let i=0;i<(vxNivel()>1?3:2);i++)vfFx(1,5,0,X,Y-18,...C,36,{k,s:f.s*7+i*31,e:3,a:a*(i?.65:1),w:(i?1:2.2)*w},1)}else{vfFx(1,4,3,...C,X,Y-18,17*w*(1-k*.35),{k,s:f.s*7,e,a,w:0});vfFx(1,2,1,X,Y-18,...C,15*w,{k:Math.max(.31,k*.5+.25),s:f.s*3,e,a:a*.9,w:5*w},1)}
 vfCt(1,2,8,...C,16*w,16*w,{c:LZE[e],a:a*.8,w:.7});if(!f.vx2&&k>.05){f.vx2=1;hxTry(()=>{if(e===2)for(let i=1;i<4;i++)vx('cris',f.x+Math.cos(f.a)*f.L*i/3.6,f.y+Math.sin(f.a)*f.L*i/3.6,{e:2,r:.55,w:.55,d:.9,at:.03*i});vxExpl(e||1,...B,.7)})}return true}
/* ---------- mortes: pelo elemento e pela família ---------- */
const VXF={osso:/esq|arqueiro|mumia|afogado|carnical|zumbi|necro|osso|draugr|alma|fantasma|espectro|cavaleiroM/i,fogo:/demonio|diabr|infern|brasa|fogo|lava|serpe|dragao/i,pedra:/golem|troll|gargula|estatua|torre|portao|constru|automato|guardiaoP/i,inseto:/aranha|escorp|besouro|verme|sapo|lesma|vespa|carangue|planta|cogumelo/i};
const vxFam=k=>{for(const f in VXF)if(VXF[f].test(k||''))return f;return'carne'};
function vxMorte(f){const e=f.el,r=clamp((f.r||1)*.6,.45,1.6);if(e===1){vx('pilar',f.x,f.y,{e:1,w:7*r+3,h:44*r+14,d:.75});vxMarca(0,f.x,f.y,Math.max(.6,r),{e:1,d:3})}else if(e===2){vx('lasca',f.x,f.y,{e:2,r:r*1.1,w:1,d:.95,z:.4});vx('po',f.x,f.y,{e:2,r:r*1.1,d:.9,a:.55})}else if(e===3){for(let i=0;i<3;i++)vx('raio',f.x+(hash(i,vxN)-.5)*r*1.3,f.y+(hash(vxN,i)-.5)*r*1.3,{X:f.x,Y:f.y,Z:.9*r,e:3,d:.22+i*.05,at:i*.05,w:1})}else if(e===5){vx('expl',f.x,f.y,{e:5,r:r*.55,z:.3,d:.7});vxMarca(2,f.x,f.y,Math.max(.6,r*.9),{e:5,d:2.4})}else{vx('expl',f.x,f.y,{e:4,r:r*.6,z:.3,d:.8});vx('alma',f.x,f.y,{c:'#9a5cc0',r:.5,n:3,d:1.1})}}
function vxCorpo(f){const F=vxFam(f.m),r=f.boss?2.1:f.rar?.95:.62,b=f.boss?1:0;if(F==='osso'){vx('alma',f.x,f.y,{c:'#8fa8b8',r:r*.6,n:b?9:f.rar?4:2,d:1.4,h:52,v:1,a:.75});if(b||f.rar)vx('lasca',f.x,f.y,{e:0,r:r*.9,w:.9,d:.9})}else if(F==='fogo'){vx('expl',f.x,f.y,{e:1,r:r*.5,z:.3,d:.8})}else if(F==='pedra'){vx('lasca',f.x,f.y,{e:9,r,w:.8,d:.95});vx('po',f.x,f.y,{e:6,r:r*1.1,d:1,a:.8})}else if(F==='inseto'){vx('expl',f.x,f.y,{e:5,r:r*.32,z:.2,d:.55});if(f.rar||b)vxMarca(2,f.x,f.y,r*.8,{e:5,d:2})}else if(A.cfg.sg)vx('expl',f.x,f.y,{e:8,r:r*.22,z:.4,d:.42});else vx('po',f.x,f.y,{e:6,r:r*.8,d:.7,a:.6});
 if(b){const e=f.vxE==null?7:f.vxE;vx('luz',f.x,f.y,{r:3.2,e,z:.6,d:.7});for(let i=0;i<3;i++)vx('chao',f.x,f.y,{ty:4,e,r:3+i*1.4,d:.8,at:i*.16});vx('feixes',f.x,f.y,{e:e===0?7:e,w:26,h:190,d:1.7,at:.12});vx('expl',f.x,f.y,{e:e||6,r:2.2,z:.5,d:1.3,at:.1});vxMarca(e===2?1:e===4?3:0,f.x,f.y,2.6,{e,d:6})}}
/* ---------- os gestos de cada habilidade (habfx.js) com os desenhos novos ---------- */
const VXH={
 fenda:(f,k)=>{const[dx,dy]=vfDir(f.a||0);vfChao(7,f.x,f.y,f.r*1.08,{k,s:f.s,e:f.e||0,dx,dy,w:f.w>3?9:Math.max(.16,f.w*.8)})},
 leque:(f,k)=>{const[dx,dy]=vfDir(f.a||0);vfChao(4,f.x,f.y,f.r*1.1,{k,s:f.s,e:f.e||6,dx,dy,w:f.w>3?9:(f.w||.7),a:.9})},
 runa:(f,k)=>vfChao(5,f.x,f.y,f.r*1.03,{k,s:f.s,c:vxTom(f.c),a:.95}),
 trilho:(f,k)=>{const D=Math.hypot(f.x-f.x0,f.y-f.y0);if(D<.3)return;const A=[hxX(f.x,f.y),hxY(f.x,f.y)],B=[hxX(f.x0,f.y0),hxY(f.x0,f.y0)],a=1-k,n=Math.min(7,Math.ceil(D*1.1)),P=i=>[lerp(f.x0,f.x,(i+.5)/n),lerp(f.y0,f.y,(i+.5)/n)];if(f.m==='gelo'){for(let i=0;i<n;i++)vfChao(1,...P(i),.62,{k:k*.98+.02,s:f.s+i,e:2,a:.8});return}
  if(f.m==='po'){for(let i=0;i<n;i++){const[x,y]=P(i),X=hxX(x,y),Y=hxY(x,y),w=26;vf(1,vfFUMO,1,X,Y,-w,-w*.7,w,w*.7,-w,-w*.7,w,w*.7,{k:clamp(k*1.15-.1*(1-i/n)+.05,0,1),s:f.s+i,R:.7,e:6,a:.6*vxC})}return}
  if(f.m==='raio'){for(let i=0;i<2;i++)vfFx(1,5,0,A[0],A[1]-9,B[0],B[1]-9,30,{s:f.s+i*17,e:3,a:a*(i?.6:1),w:1.4},1);return}
  const e=f.m==='sombra'?4:f.m==='sangue'?8:0;vfFx(1,4,3,A[0],A[1]-13,B[0],B[1]-11,f.m==='vento'?8:13,{k,s:f.s,e:f.m==='vento'?6:e,a:a*(f.m==='vento'?.5:.85),w:0});vfFx(1,2,1,B[0],B[1]-13,A[0],A[1]-13,12,{k:.2+k*.7,s:f.s,e,a:.7,w:3},1)},
 pilar:(f,k)=>{const e=f.e;if(e===1||e===4||e===5)VXD.pilar({...f,a:1,w:f.w||9,h:f.h||80},k);else VXD.feixes({...f,a:.95,w:(f.w||9)*.95,h:(f.h||80)*1.2,e:e===0?6:e===3?7:e},k);if(e===3&&k<.5)vfFx(1,5,0,hxX(f.x,f.y)+(hash(f.s,1)-.5)*30,hxY(f.x,f.y)-(f.h||80)*1.3,hxX(f.x,f.y),hxY(f.x,f.y),36,{s:f.s,e:3,a:1-k*1.6,w:2},1)},
 estoc:(f,k)=>VXD.estoc({...f,g:f.a,a:1,w:3.2,n:f.n||1},k),
 garra:(f,k)=>VXD.garra({...f,g:f.a,a:1,e:f.m==='sangue'?8:f.e},k),
 cruz:(f,k)=>{const x=f.x+Math.cos(f.a)*f.r*.6,y=f.y+Math.sin(f.a)*f.r*.6,X=hxX(x,y),Y=hxY(x,y)-15,S=15+f.r*10,e=f.c==='#a040ff'?4:f.c==='#a8c8e8'?2:f.e||8;for(const[m,o]of[[1,0],[-1,.18]]){const u=(k-o)/(1-o);if(u>0)vfFx(1,2,1,X-m*S,Y-S*.62,X+m*S,Y+S*.62,12,{k:u,s:f.s+m,e,w:4.6},1)}},
 giro:(f,k)=>{const o=f.o||f;for(let j=0;j<2;j++)VXD.giro({...f,o,a:.85-j*.25,r:f.r*(1-j*.12),h:6+j*11,s:f.s+j*9,e:f.e||6,w:.34},k)},
 espinhos:(f,k)=>{const e=f.m==='osso'?0:f.m==='pedra'?9:f.m==='ferro'?0:f.e||2;if(f.w<3){const n=Math.max(2,Math.min(4,Math.round(f.r*1.2)));for(let i=0;i<n;i++){const d=f.r*(i+.7)/n,q=clamp(k-i*.05,0,1);if(q>0)VXD.cris({x:f.x+Math.cos(f.a)*d,y:f.y+Math.sin(f.a)*d,r:.36+f.r*f.w*.18,e,w:(f.h||1)*.72,s:f.s+i*5,a:1},q)}}else VXD.cris({...f,e,r:f.r*.96,w:(f.h||1)*.82,a:1},k)},
 ceu:(f,k)=>{const n=Math.max(1,f.n||3);for(let i=0;i<n;i++){const u=k*1.7-i*.7/n;if(u<0||u>1)continue;const a=hash(i,f.s)*6.28,d=n>1?f.r*(.35+.6*hash(f.s,i)):0,x=f.x+Math.cos(a)*d,y=f.y+Math.sin(a)*d,X=hxX(x,y),Y=hxY(x,y);vfFx(1,5,0,X+(hash(i,3)-.5)*46,Y-165,X,Y,38,{s:f.s+i*7,e:f.e===4?4:3,a:1-u*u,w:2.1},1);if(u<.55){vfCt(1,2,8,X,Y-2,26,17,{c:LZE[3],a:1-u*1.8,w:1});vfChao(10,x,y,.7,{s:f.s+i,e:3,w:1-u})}}},
 lascas:(f,k)=>{const p=f.p?f.p[1].toLowerCase():'',e=f.p?(/f8701e|b32/.test(p)?1:/7ae04a|8ce04a/.test(p)?5:/b8201a/.test(p)?8:9):f.e||0;VXD.lasca({...f,e,a:1,w:.95,z:f.z||.5,r:f.r*.92},k);if(k<.3)vfCt(1,2,8,hxX(f.x,f.y),hxY(f.x,f.y,f.z||.5),f.r*24,f.r*20,{c:LZE[e]||LZE[0],a:.6*(1-k/.3),w:.5})},
 suga:(f,k)=>VXD.suga({...f,c:vxTom(f.c)},k),
 rolo:(f,k)=>{const n=vxNivel()>1?6:3;for(let i=0;i<n;i++){const a=hash(i,f.s)*6.283,d=i?f.r*(.35+.4*hash(f.s,i)):0,u=clamp(k*1.35-d/f.r*.35,0,1);if(u>0&&u<1)VXD.expl({x:f.x+Math.cos(a)*d,y:f.y+Math.sin(a)*d,z:.1,r:f.r*.62,e:u<.12?5:1,s:f.s+i*13,a:.9},u)}},
 sobe:(f,k)=>{if(f.m==='alma')return VXD.alma({...f,c:vxTom(f.c),n:Math.min(7,Math.ceil((f.n||8)/2.4)),a:.9},k);const o=f.o||f,X=hxX(o.x,o.y),Y=hxY(o.x,o.y),n=f.n||12;for(let i=0;i<n;i++){const u=k*1.3-hash(i,f.s)*.3;if(u<0||u>1)continue;const a=hash(f.s,i)*6.283+u*2.4,R=f.r*(.5+.5*hash(i,9)),x=X+(Math.cos(a)-Math.sin(a))*24*R,y=Y+(Math.cos(a)+Math.sin(a))*12*R-u*(f.h||42)*(.7+.6*hash(i,4)),q=1.2+hash(i,2)*2.2;vf(1,6,f.m==='pena'?2:0,x,y,-q*(f.m==='pena'?1.8:1),-q,q*(f.m==='pena'?1.8:1),q,-1,-1,1,1,{c:vxTom(f.c),a:Math.sin(u*3.1416)*.9,r:f.m==='pena'?a*2:0})}},
 emblema:null};
/* cor da habilidade, sem ser berrante */
const vxTm=new Map(),vxTom=c=>{let r=vxTm.get(c);if(!r){const[a,b,d]=hex(c),l=a*.3+b*.59+d*.11,q=v=>Math.round(clamp((l+(v-l)*.78)*.92,0,255)).toString(16).padStart(2,'0');r='#'+q(a)+q(b)+q(d);vxTm.set(c,r)}return r};
for(const k in VXH)if(VXH[k]&&HXD[k]){const[c,d0]=HXD[k];HXD[k]=[c,function(f,u,now){return vxOn()?VXH[k](f,u,now):d0(f,u,now)}]}
{const[c,d0]=HXD.emblema;HXD.emblema=[c,function(f,k,now){if(!vxOn())return d0(f,k,now);/* só o símbolo, pequeno e a desfazer-se, com a luz por trás */const o=f.o&&!f.o.dead?f.o:f,i=hxI(f.m,vxTom(f.c)),X=hxX(o.x,o.y),q=Math.min(1,k*3.5),Y=hxY(o.x,o.y)-(f.h||46)-(1-(1-q)**2)*9,a=k<.1?k*10:k>.5?(1-k)/.5:1;vfCt(0,2,8,X,Y,19,17,{c:vxTom(f.c),a:a*.42,w:0});ctx.globalAlpha=a*.72;ctx.drawImage(i,X-i.width*.75|0,Y-i.height*.75|0,i.width*1.5|0,i.height*1.5|0)}]}
/* ---------- zonas ---------- */
function vxZ(z,c,now){if(!vxOn())return false;const X=isoX(z.x,z.y)+OX,Y=isoY(z.x,z.y)+OY,q=clamp(z.t/z.dur,0,1),nt=clamp(Math.min(1,z.t*5,(z.dur-z.t)*2.2),0,1),s=z.vxs||(z.vxs=++vxN*7.3%997),N=vxNivel(),fora=X<-z.r*36-60||Y<-90||X>VW+z.r*36+60||Y>VH+140;
 if(z.k==='fogo'){if(c||fora)return true;const lav=z.c.k&&z.c.k.lav;vfChao(9,z.x,z.y,z.r*1.02,{s,e:1,w:nt,k:q});const n=Math.round((N>1?5:3)+z.r*(N>1?3.4:2)),L=[];for(let i=0;i<n;i++){const[x,y]=semea(z,i);L.push([y,x,i])}L.sort((a,b)=>a[0]-b[0]);for(const[y,x,i]of L){const h=(26+hash(i,2)*24)*(.55+.45*nt)*(lav?.7:1);vfPe(1,4,0,x,y+3,h*.86,h,{s:s+i*3.7,e:1,a:nt*.92*vxC,w:1.5})}if(N>1)for(let i=0;i<2;i++)vfPe(1,vfFUMO,2,X+(i-.5)*z.r*26,Y-8,z.r*34,54+z.r*12,{s:s+i*9,e:6,a:nt*.38*vxC});return true}
 if(z.k==='nuvem'){if(!c){vfChao(2,z.x,z.y,z.r*.96,{s,e:5,k:q,a:nt*.9});return true}const w=z.r*36,h=z.r*30;vf(1,vfFUMO,0,X,Y,-w,-z.r*18,w,h,-w,-z.r*18,w,h,{s,R:z.r,e:5,w:nt,a:.80*vxC});return true}
 if(z.k==='fenda'){if(!c){vfChao(7,z.x,z.y,z.r*1.05,{k:.18+.12*q,s,e:elC(z.c)||1,w:9});vfChao(6,z.x,z.y,z.r*1.02,{s,c:vxTom(LZE[elC(z.c)||1]),w:3,a:.35+.6*q});if(q>.5)for(let i=0;i<8;i++){const[x,y]=semea(z,i);bota(pdr(i,3),x,y-(q-.5)*22*hash(i,2)-Math.random()*2)}}return!c}
 if(z.k==='cometa'&&z.vis!=='gr'){if(!c){vfChao(5,z.x,z.y,z.r*1.02,{k:.18+q*.4,s,c:'#8cc4e0',a:.55+.4*q});ctx.globalAlpha=.18+q*.3;chao(X,Y,z.r*(.3+.6*q),'#0a1826');ctx.globalAlpha=1;return true}const v=1-q,x=X+v*76,y=Y-v*178;vfFx(1,4,3,x,y,x+34,y-92,17,{s,e:2,a:1,w:0});vf(1,1,0,x,y-15,-26,-14,26,34,-26,-14,26,34,{k:.4,s:s+3,R:.55,e:2,w:.8});vfCt(1,2,8,x,y,24,24,{c:'#a8d4ec',a:.7,w:.7});return true}
 if(z.vis==='tw'){if(!c)return false;for(let i=0;i<(N>1?6:4);i++){const t=i/5,w=.30+t*t*.75;vfCt(1,2,6,X+Math.sin(now/170+i*.7)*(2+t*5),Y-3-t*50,w*34,w*15,{s:s+i*5,e:6,a:(.95-t*.35)*nt,dx:1.6,dy:1,w:.35})}vf(1,vfFUMO,1,X,Y,-34,-22,34,22,-34,-22,34,22,{k:.3+.1*Math.sin(now/200),s,R:.9,e:6,a:.6*nt});for(let i=0;i<6;i++){const a=now/90+i,t=(now/800+hash(i,2))%1;bota(pdr(i,3),X+Math.cos(a)*(6+t*18),Y-t*48)}return true}
 if(z.k==='orbe'&&!(z.r>2.8&&c&&false)){if(!c)return false;const y=Y-28+Math.sin(now/220)*2,cl=z.r>2.8;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(X-9|0,Y-1|0,18,3);if(cl){vf(1,vfFUMO,0,X,y+6,-34,-12,34,26,-34,-12,34,26,{s,R:.95,e:6,w:nt,a:.9});vfCt(1,5,1,X,y,24,15,{s,e:3,a:.7*nt});}else{vfCt(1,5,1,X,y,27,25,{s,e:3,a:nt});vfCt(1,2,8,X,y,38,34,{c:'#8f88e0',a:.42*nt,w:0})}vfChao(6,z.x,z.y,Math.min(1.1,z.r*.5),{s,c:'#7a74c8',w:2,a:.6*nt});return true}
 if(z.vis==='si'&&!c){const u=(z.t%.4)/.4;vfChao(4,z.x,z.y,z.r,{k:.1+u*.85,s,e:7,w:9,a:.8});vfChao(5,z.x,z.y,z.r,{k:.4,s,c:'#c8a860',a:.6*nt});return true}
 return false}
/* chão gelado e em choque deixado pelas combinações */
function vxSolo(z,al){if(!vxOn())return false;const s=z.vxs||(z.vxs=++vxN*7.3%997);if(z.el===2)vfChao(1,z.x,z.y,z.r*1.02,{k:.3,s,e:2,a:al*.92});else vfChao(10,z.x,z.y,z.r*1.02,{s,e:3,w:al});return true}
/* poças e chão perigoso dos monstros */
function vxHz(z){if(!vxOn())return false;const k=clamp(Math.min(1,z.t*4,(z.dur-z.t)*2),0,1),s=z.vxs||(z.vxs=++vxN*7.3%997);if(k<=0)return true;const e=z.el>0?z.el:8;vfChao(8,z.x,z.y,z.r,{s,e,w:k});const X=isoX(z.x,z.y)+OX,Y=isoY(z.x,z.y)+OY;if(X<-60||Y<-40||X>VW+60||Y>VH+80)return true;
 if(z.el===1){const n=Math.round(2+z.r*2.2);for(let i=0;i<n;i++){const a=hash(i,s|0)*6.283,d=Math.sqrt(hash(s|0,i+1))*z.r*.75,h=17+hash(i,7)*15;vfPe(1,4,0,X+(Math.cos(a)-Math.sin(a))*24*d,Y+(Math.cos(a)+Math.sin(a))*12*d+2,h*.8,h,{s:s+i*3.1,e:1,a:k*.85*vxC,w:1.4})}}
 else if(z.el===2)vf(1,1,0,X,Y,-z.r*30,-z.r*16,z.r*30,z.r*16+22,-z.r*30,-z.r*16,z.r*30,z.r*16+22,{k:.45,s,R:z.r*.8,e:2,w:.42,a:k*.9});
 else if(z.el===4&&vxNivel()>1)vf(1,vfFUMO,0,X,Y,-z.r*36,-z.r*18,z.r*36,z.r*26,-z.r*36,-z.r*18,z.r*36,z.r*26,{s,R:z.r,e:4,w:k,a:.42*vxC});return true}
/* ---------- projéteis ---------- */
function vxPr(p,X,Y,a,b,e){if(!vxOn())return false;const s=p.vxs||(p.vxs=++vxN*7.3%997),foe=p.foe?1:0,g=p.k,dp=Math.hypot(X-OX-(p.vxX==null?p.vxX=X-OX:p.vxX),Y-OY-(p.vxY==null?p.vxY=Y-OY:p.vxY)),C=(l,w,o)=>vfFx(1,4,3,X+a*w*.55,Y+b*w*.55,X-a*Math.min(l,8+dp),Y-b*Math.min(l,8+dp),w,Object.assign({s,e,w:foe},o));
 if(g==='fogo'||g==='bola'||g==='caos'||g==='raio'||g==='gelo'&&!(p.c&&p.c.k&&p.c.k.glac)){const E=e||1,R=(foe?9:11)+(p.c&&p.c.ex?2.5:0);if(E===3){vfCt(1,5,1,X,Y,R*1.45,R*1.45,{s,e:3});C(34,R*.7,{e:3,a:.75});if(foe)vfCt(1,2,8,X,Y,R*1.2,R*1.2,{c:'#c82818',a:.55,w:0})}else if(E===2){C(40,R*.86,{e:2,a:.85});vfFx(1,1,1,X-9,Y,X+9,Y,9,{k:.12+.2*Math.abs(Math.sin(G.t*4+s)),s,e:2,R:.5,w:.1,a:0});const q=cri(2,16,0);ctx.save();ctx.translate(X,Y);ctx.rotate(Math.atan2(b,a)+1.571);ctx.drawImage(q,-q.width/2|0,-q.height*.72|0);ctx.restore()}else{C(E===4?52:46,R,{});if(E===4&&vxNivel()>1)vf(1,2,3,X,Y,0,-6,34,6,0,-1,1,1,{s:s+2,c:'#7a3c98',a:.6,r:Math.atan2(b,-a)})}return true}
 if(g==='faisca'){vfCt(1,5,1,X,Y,13,13,{s,e:3});const q=G.t*17|0,w=hash(q,s|0)*6.28;vfFx(1,5,0,X,Y,X+Math.cos(w)*17,Y+Math.sin(w)*13,13,{s:s+q,e:3,w:.8,a:.8},1);return true}
 /* flechas e lanças: o corpo é o de sempre, com a cauda do elemento */
 if(e&&(g==='seta'||g.endsWith('S')))vfFx(1,4,3,X-a*2,Y-b*2,X-a*Math.min(32,6+dp),Y-b*Math.min(32,6+dp),6.5,{s,e,w:foe,a:.9});
 else if(foe&&g!=='corteP')vfCt(1,2,8,X,Y,9,9,{c:'#c82818',a:.5,w:0});
 else if(!foe&&(g==='seta'||g==='lancaP')&&vxNivel()>1)vfFx(1,2,1,X-a*40,Y-b*40,X,Y,7,{k:.2,s,e:0,w:1.1,a:.45},1);
 return false}
