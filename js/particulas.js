'use strict';
/* ===== PARTÍCULAS =====
   Camada só de desenho, por cima dos efeitos que já existem (efeitos.js): não toca na simulação, nem no loot, nem no dano.
   Lê o que aconteceu (g.fx, g.pr, passos, tochas) e lança partículas com peso, vento e ressaltos.
   GR.pt: 2 muitas, 1 poucas, 0 nenhuma. */
const PTM=[0,150,380,560],PTL=[];
/* o que anda no ar em cada sítio: [tipo, quantas por segundo num ecrã, cores] */
const PTA={praia:['po',5,['#e8dcb8','#cfe8ec']],bosque:['folha',5,['#7fa83c','#b8a03a','#c8702a']],cripta:['po',7,['#a8b0a0','#7a8478']],solar:['po',6,['#d8b890','#b8906a']],dunas:['areia',26,['#e8c890','#c89a58']],minas:['po',7,['#c8a870','#8a7458']],tumulo:['po',9,['#e0c088','#b8945a']],cidadela:['po',5,['#f0dcb0','#d8bc88']],pantano:['vaga',5,['#d8ff6a','#8cff5a']],selva:['vaga',4,['#e8ff8a','#9aff6a']],esgoto:['bolha',5,['#a8e060','#6a9a34']],templo:['alma',6,['#c88aff','#8a5aff']],gelo:['neve',34,['#ffffff','#d0e8f8']],fortaleza:['neve',24,['#ffffff','#c8dcf0']],forja:['brasa',15,['#ffb23a','#ff6a1e','#ffe68a']],trono:['brasa',9,['#ff8a3a','#c84a1e']],vazio:['alma',9,['#b06aff','#6a8aff']],porto:['cinza',10,['#8a8480','#c8a890']],vidro:['alma',5,['#dff6ff','#a8d8f0']],ossario:['po',7,['#c8c0a0','#8f8672']],catedral:['po',5,['#ffd8e8','#d8a8c0']],costaM:['neve',7,['#c8d4d8','#8fa0a8']],jardim:['folha',6,['#ffb8d0','#ffe0ea','#a8c860']],muralha:['folha',4,['#ffffff','#d8e0ff']],coracao:['brasa',8,['#ff4a60','#ff8a90']]};
/* pó que os passos levantam */
const PTP={praia:'#d8c898',bosque:'#8a7a52',cripta:'#8a857a',dunas:'#d8b070',minas:'#8a6a48',tumulo:'#c8a868',pantano:'#6a7a3a',selva:'#7a6a42',gelo:'#f0f8ff',fortaleza:'#e0ecf4',forja:'#6a5a5a',trono:'#7a7072',vazio:'#7a5aa0',porto:'#7a6a60',costaM:'#a8a89c',jardim:'#a8a078',coracao:'#8a4a58'};
const ptOn=()=>GR.pt>0;
/* uma partícula: x,y em casas, z em altura; g = peso, a = atrito, w = quanto o vento a leva, l = luz própria */
function ptN(o){const M=PTM[GR.pt]*(FQ<1?.5:1);if(PTL.length>=M){if(!o.f)return;PTL.shift()}PTL.push(Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,a:.6,w:0,t:0,d:1,s:1,c:'#fff',l:0,k:'',r:Math.random()*99},o))}
const ptQ=n=>{n*=GR.pt===1?.45:1;if(FQ<1)n*=.5;return Math.floor(n)+(Math.random()<n%1?1:0)};
/* jorro em volta de um ponto */
function ptJ(x,y,z,n,v,o){for(let i=ptQ(n);i>0;i--){const a=Math.random()*6.283,q=v*(.35+Math.random()*.8);ptN(Object.assign({f:1,x,y,z,vx:Math.cos(a)*q,vy:Math.sin(a)*q,vz:(o.up||2)*(.4+Math.random()*.8)},o,{c:Array.isArray(o.c)?o.c[Math.random()*o.c.length|0]:o.c,d:o.d*(.6+Math.random()*.7)}))}}
/* o que cada efeito novo lança; f.pt marca os que já lançaram */
function ptFx(f){const e=elDe(f),p=PAL[e<0?1:e]||PAL[0],R=f.r||.5;switch(f.k){
 case'expl':ptJ(f.x,f.y,.35,7+R*5,2.2+R*1.5,{c:p.slice(0,4),d:.8,g:7,up:3.6,s:2,l:e>0?1:0,b:.35});if(e===1)ptJ(f.x,f.y,.5,3+R*2,.5,{c:'#4a3a38',d:1.5,g:-.7,a:1.4,up:.8,s:3,k:'fumo'});break;
 case'gelo':ptJ(f.x,f.y,.3,7+R*4,2+R,{c:['#ffffff','#9ee2ff','#58b0ec'],d:.9,g:8,up:3.4,s:2,l:1,b:.45});break;
 case'pedras':ptJ(f.x,f.y,.2,7+R*4,1.8+R,{c:['#9a8468','#5c4c40','#d8c4a0'],d:1.1,g:9,up:4,s:2,b:.4});ptJ(f.x,f.y,.1,4+R*2,1.2+R*.6,{c:'#a8926e',d:1,a:2.2,up:.5,s:3,k:'fumo'});break;
 case'imp':ptJ(f.x,f.y,f.z||.45,f.cr?6:2.4,f.cr?3.4:2.2,{c:e>0?p.slice(0,3):['#fff6d0','#ffd86a'],d:.38,g:6,up:1.8,s:f.cr?2:1,l:1,b:.3});break;
 case'raio':ptJ(f.X,f.Y,f.Z||.4,4,2.6,{c:['#ffffff','#fffbd0','#8a6ae0'],d:.4,g:5,up:2.4,s:1,l:1});break;
 case'morre':ptJ(f.x,f.y,.4,8,.7,{c:p.slice(0,4),d:1.3,g:-1.1,a:1.2,up:.9,s:2,l:1});break;
 case'cura':ptJ(f.x,f.y,.2,6,.5,{c:[f.c||'#8cffb0','#ffffff'],d:1,g:-1.6,a:1,up:.8,s:1,l:1});break;
 case'onda':if(R>1.1)for(let i=ptQ(9);i>0;i--){const a=Math.random()*6.283;ptN({f:1,x:f.x+Math.cos(a)*R*.4,y:f.y+Math.sin(a)*R*.4,z:.05,vx:Math.cos(a)*R*1.7,vy:Math.sin(a)*R*1.7,vz:.5,a:3,d:.5+Math.random()*.3,s:2,c:f.c||'#fff',l:1})}break;
 case'corte':ptJ(f.x+Math.cos(f.a||0)*R*.7,f.y+Math.sin(f.a||0)*R*.7,.5,2.5,1.8,{c:e>0?p.slice(0,3):['#ffffff','#ffe8c0'],d:.32,g:4,up:1.2,s:1,l:1})}}
/* vento: muda devagar e em rajadas */
const ptV=now=>[(noise(now/5200,1.5)-.42)*2.6,(noise(now/6100,8.5)-.5)*1.6];
function ptAmb(b,now,dt){const A0=PTA[b];if(!A0)return;const[k,q,C]=A0;for(let i=ptQ(q*dt*(VW*VH/95000));i>0;i--){const X=(Math.random()*1.24-.12)*VW-OX,Y=(Math.random()*1.2-.1)*VH-OY,x=(X/24+Y/12)/2,y=(Y/12-X/24)/2,c=C[Math.random()*C.length|0],R=Math.random();
  if(k==='neve')ptN({x,y,z:2.6+R*2,vz:-.75-R*.5,w:.8,a:0,d:4.5,s:R>.45?2:1,c,k});
  else if(k==='folha')ptN({x,y,z:2+R*1.6,vz:-.42-R*.2,w:.9,a:0,d:6,s:2,c,k});
  else if(k==='areia')ptN({x,y,z:.1+R*.9,vx:2.2,vy:-.5,w:1.6,a:0,d:1.1+R,s:1,c,k:'risco'});
  else if(k==='brasa'||k==='cinza')ptN({x,y,z:R*.4,vz:.55+R*.7,w:.6,a:.1,d:2.4+R*1.8,s:R>.8?2:1,c,l:k==='brasa'?1:0,k});
  else if(k==='vaga')ptN({x,y,z:.4+R*.9,w:.15,a:.8,d:4+R*3,s:1,c,l:1,k});
  else if(k==='alma')ptN({x,y,z:R*.6,vz:.25+R*.3,w:.2,a:.1,d:3+R*2,s:R>.75?2:1,c,l:1,k:'vaga'});
  else if(k==='bolha')ptN({x,y,z:0,vz:.5+R*.4,w:.1,a:0,d:1.4+R,s:2,c,k});
  else ptN({x,y,z:.3+R*1.6,vz:.04,w:.35,a:.2,d:4+R*3,s:1,c,k})}}
/* lê a imagem atual do jogo e lança o que for preciso */
let ptG=null;const ptP=new WeakMap();
function ptLe(g,now,dt){if(ptG!==g){ptG=g;PTL.length=0}if(!(dt>0))return;const m=g.map,h=g.h,vis=(x,y)=>{const X=isoX(x,y)+OX,Y=isoY(x,y)+OY;return X>-40&&Y>-40&&X<VW+40&&Y<VH+60};
 for(const f of g.fx)if(!f.pt){f.pt=1;if(vis(f.x,f.y))ptFx(f)}
 for(const p of g.pr){const e=PEL[p.k]||0;if(e&&Math.random()<dt*(GR.pt>=2?26:9)&&vis(p.x,p.y))ptN({f:1,x:p.x,y:p.y,z:p.z||.5,vx:p.dx*.8+(Math.random()-.5),vy:p.dy*.8+(Math.random()-.5),vz:.3,g:e===1?-1:2.5,a:1.6,d:.35+Math.random()*.35,s:1+(Math.random()>.6?1:0),c:PAL[e][Math.random()*3|0],l:1})}
 /* passos: pó, neve ou salpicos, conforme o chão */
 const passo=(o,r,z)=>{const q=ptP.get(o);if(!q){ptP.set(o,{x:o.x,y:o.y,n:0});return}const d=Math.hypot(o.x-q.x,o.y-q.y);q.x=o.x;q.y=o.y;if(d>1.4||z>.1)return;q.n+=d;if(q.n<r)return;q.n=0;const c=PTP[m.b]||'#a8a090';ptJ(o.x,o.y,.03,r>.6?4:1.8,.55,{c,d:.5,g:1.2,up:.7,a:2.4,s:m.b==='gelo'||m.b==='fortaleza'?1:2,k:'fumo'})};
 if(!g.over)passo(h,.42,h.z||0);for(const e of g.mobs)if(!e.dead&&e.aw&&(e.boss||e.big||e.rar===2)&&vis(e.x,e.y))passo(e,.75,0);
 for(const t of m.torch)if(!t[2]&&Math.random()<dt*2.2&&vis(t[0],t[1]))ptN({x:t[0],y:t[1],z:.95,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,vz:.7+Math.random()*.5,w:.25,a:.3,d:.7+Math.random()*.6,s:1,c:Math.random()>.5?'#ffd86a':'#ff8a2a',l:1});
 if(m.bio.lava)for(const[x,y]of m.liq||[])if(Math.random()<dt*.9&&vis(x,y))ptJ(x+Math.random(),y+Math.random(),.02,2,.5,{c:PTA[m.b]?PTA[m.b][2]:['#ffb23a'],d:.7,g:4,up:1.9,s:2,l:1});
 for(const d of g.dr)if(d.lk&&d.lk.beam&&Math.random()<dt*3&&vis(d.x,d.y))ptN({x:d.x+(Math.random()-.5)*.35,y:d.y+(Math.random()-.5)*.35,z:.1,vz:.8+Math.random()*.6,a:.2,d:1+Math.random()*.5,s:1,c:d.lk.beam,l:1});
 ptAmb(m.b,now,dt)}
/* avança tudo; com o jogo em pausa, dt = 0 */
function ptAnda(now,dt){if(!(dt>0))return;const[wx,wy]=ptV(now);let j=0;for(let i=0;i<PTL.length;i++){const p=PTL[i];p.t+=dt;if(p.t>=p.d)continue;const q=Math.max(0,1-p.a*dt);p.vx*=q;p.vy*=q;p.vz-=p.g*dt;if(p.k==='vaga'){p.vx+=Math.sin(now/700+p.r*7)*dt*.9;p.vy+=Math.cos(now/830+p.r*5)*dt*.9}p.x+=(p.vx+wx*p.w)*dt;p.y+=(p.vy+wy*p.w)*dt;p.z+=p.vz*dt;if(p.k==='folha')p.x+=Math.sin(now/420+p.r)*dt*.5;
  if(p.z<0){if(p.b&&p.vz<-.9){p.z=0;p.vz*=-p.b;p.vx*=.6;p.vy*=.6}else{p.z=0;p.vz=0;p.vx=p.vy=0;p.g=0;p.w=0;if(p.k==='neve'||p.k==='folha')p.t=Math.max(p.t,p.d-.5)}}PTL[j++]=p}PTL.length=j}
/* l=0: baças (antes da fotografia do brilho); l=1: com luz própria */
function ptPinta(l,now){let c='';for(const p of PTL){if(p.l!==l)continue;const X=isoX(p.x,p.y)+OX|0,Y=isoY(p.x,p.y,p.z)+OY|0;if(X<-4||Y<-4||X>VW+4||Y>VH+4)continue;const k=p.t/p.d;let a=k>.65?(1-k)/.35:p.t<.18&&!p.f?p.t/.18:1,s=p.s;
  if(p.k==='vaga')a*=.35+.65*Math.max(0,Math.sin(now/260+p.r*9));else if(p.k==='po')a*=.42;else if(p.k==='fumo'){a*=.5;s=p.s+Math.floor(k*2.5)}else if(p.k==='areia'||p.k==='risco')a*=.55;ctx.globalAlpha=clamp(a,0,1);if(c!==p.c)ctx.fillStyle=c=p.c;
  if(p.k==='risco')ctx.fillRect(X,Y,4,1);else if(p.k==='folha'){const v=Math.sin(now/160+p.r);ctx.fillRect(X,Y,v>.3?3:v<-.3?2:1,v>.3?1:2)}else if(p.k==='bolha'){ctx.fillRect(X,Y,1,2);ctx.fillRect(X+2,Y,1,2);ctx.fillRect(X+1,Y-1,1,1)}else if(p.f&&p.l&&p.s>1){ctx.fillRect(X,Y,2,2);ctx.globalAlpha*=.5;ctx.fillRect((isoX(p.x-p.vx*.03,p.y-p.vy*.03)+OX)|0,(isoY(p.x-p.vx*.03,p.y-p.vy*.03,p.z-p.vz*.03)+OY)|0,1,1)}else ctx.fillRect(X,Y,s,s)}ctx.globalAlpha=1}
function ptJogo(g,now,dt){if(!ptOn()){if(PTL.length)PTL.length=0;return}const d=paused?0:Math.min(dt,.05);ptLe(g,now,d);ptAnda(now,d);ptPinta(0,now)}
/* no Esconderijo e nas vilas só o que anda no ar */
let ptH=null;function ptCasa(m,now,dt){if(!ptOn()){if(PTL.length)PTL.length=0;return}if(ptH!==m||ptG){ptH=m;ptG=null;PTL.length=0}const d=Math.min(dt,.05);if(d>0)ptAmb(m.b,now,d);ptAnda(now,d);ptPinta(0,now)}
