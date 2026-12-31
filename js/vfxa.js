'use strict';
/* ===== AURAS, ESTADOS, PREPARAÇÃO E BOSSES =====
   Só desenho, por cima de vfx.js e vfxh.js. O que fica na camada 0 aparece por trás das figuras, para nunca as tapar. */
/* ---------- auras do herói: cada tipo tem forma, movimento e luz próprios ---------- */
const VXA={brasa:'fogo',sedef:'forca',coldh:'gelo',artica:'gelo',trovoada:'raio',arquimago:'raio',trindade:'sagrada',praga:'veneno',peste:'veneno',vital:'sagrada',clareza:'sagrada',blasf:'trevas',presenca:'trevas',odio:'forca',hsangue:'forca',ferro:'protecao',veu:'protecao',vento:'vento',cacaf:'vento',mira:'vento'};
const VXAL={fogo:'#ff8a30',gelo:'#7ab8e0',raio:'#a8a4ff',veneno:'#8cb84a',sagrada:'#f0d088',trevas:'#8a50b0',forca:'#e05038',protecao:'#a8c0d8',vento:'#a8d8c0'};
const vxPt=(o,dt,q)=>{if(ptOn()&&mbDt>0&&Math.random()<mbDt*q*(vxNivel()>1?1:.5))ptN(dt(o))},vxRd=r=>{const a=Math.random()*6.283,d=r*(.55+Math.random()*.6);return[Math.cos(a)*d,Math.sin(a)*d]};
const VXAD={
 fogo(X,Y,o,a,s){vfChao(6,o.x,o.y,.95,{s,c:'#d86820',w:2.4,a:a*.8});vfPe(0,4,5,X,Y+5,58,64,{s,e:1,w:1.1*a});for(let i=0;i<3;i++){const t=vfT*1.3+i*2.094+s,l=Math.sin(t)>0?1:0;vfPe(l,4,0,X+Math.cos(t)*18,Y+4+Math.sin(t)*8,11,19+4*Math.sin(vfT*5+i*2),{s:s+i*5,e:1,w:1.5,a:Math.min(1,a*.6)})};vxPt(o,o=>{const[x,y]=vxRd(.55);return{f:1,x:o.x+x,y:o.y+y,z:.05,vz:.9+Math.random(),w:.2,a:.3,d:.8+Math.random()*.7,s:1+(Math.random()>.7),c:Math.random()>.5?'#ffb85a':'#e8661a',l:1}},14*a)},
 gelo(X,Y,o,a,s){vfChao(1,o.x,o.y,.78,{k:.3,s,e:2,a:a*.5});vf(0,3,1,X,Y,-34,-20,34,24,-34,-20,34,24,{k:.42+.06*Math.sin(vfT*1.3),s,R:.95,e:2,a:a*.55});for(let i=0;i<4;i++){const t=vfT*.9+i*1.571,f=Math.sin(t)>0?1:0,q=cri(2,8+i%2*3,Math.cos(t)*2);ctx.globalAlpha=.8*a;if(!f)ctx.drawImage(q,X+Math.cos(t)*19-q.width/2|0,Y-17+Math.sin(t)*8-q.height/2+Math.sin(vfT*2+i)*2|0);ctx.globalAlpha=1}vxPt(o,o=>{const[x,y]=vxRd(.7);return{f:1,x:o.x+x,y:o.y+y,z:1.1,vz:-.35,w:.35,a:.4,d:1.6,s:1,c:'#d8eef8',l:1,k:'vaga'}},7*a)},
 raio(X,Y,o,a,s){vfChao(10,o.x,o.y,.86,{s,e:3,w:Math.min(1,a*.7)});vfPe(0,5,2,X,Y+3,60,60,{s:s+5,e:3,w:a});vfPe(1,5,2,X,Y-1,38,44,{s,e:3,w:a*.55});vxPt(o,o=>{const[x,y]=vxRd(.4);return{f:1,x:o.x+x,y:o.y+y,z:.5+Math.random()*.6,vx:x*4,vy:y*4,vz:1,g:4,a:1,d:.3,s:1,c:'#d8d8ff',l:1}},9*a)},
 veneno(X,Y,o,a,s){vfChao(6,o.x,o.y,.95,{s,c:'#6a8a28',w:-1.6,a:a*.75});vf(0,3,0,X,Y,-34,-14,34,40,-34,-14,34,40,{s,R:.92,e:5,w:a*1.05,a:1});for(let i=0;i<2;i++)vfPe(0,3,2,X+(i?13:-13),Y+3,30,48,{s:s+i*7,e:5,w:.8*a,dx:.26});vfChao(2,o.x,o.y,.72,{k:.4,s,e:5,a:a*.4});vxPt(o,o=>{const[x,y]=vxRd(.6);return{f:1,x:o.x+x,y:o.y+y,z:.05,vz:.45,w:.1,a:.2,d:1.2,s:2,c:Math.random()>.5?'#b0c058':'#6a8a30',l:1}},7*a)},
 sagrada(X,Y,o,a,s){vfChao(6,o.x,o.y,.92,{s,c:'#c8a050',w:1.1,a:a*.7});vfPe(0,2,7,X,Y+3,52,58,{s:s+3,c:'#e8c878',dy:.7,w:a*.8});vfPe(0,2,4,X,Y+5,70,104,{k:.12+.04*Math.sin(vfT*1.1),s:s+Math.floor(vfT/900),e:7,w:1,a:a*1.0});vxPt(o,o=>{const[x,y]=vxRd(.6);return{f:1,x:o.x+x,y:o.y+y,z:.1,vz:.5+Math.random()*.4,a:.1,d:1.7,s:1,c:'#f4dc9c',l:1,k:'vaga'}},8*a)},
 trevas(X,Y,o,a,s){vfChao(3,o.x,o.y,.98,{k:.4,s,e:4,a:a*.8});for(let i=0;i<2;i++)vfPe(0,3,2,X+(i?14:-14),Y+2,30,46,{s:s+i*9,e:4,a:a*.75});for(let i=0;i<2;i++){const t=vfT*1.15+i*3.1416+s,x=X+Math.cos(t)*21,y=Y-20+Math.sin(t)*9-Math.sin(vfT*1.7+i)*4;vf(Math.sin(t)>0?1:0,2,3,x,y,0,-6,24,6,0,-1,1,1,{s:s+i,c:'#9a62c0',a:a*.8,w:1,r:-(t-1.571)+3.1416*0})}},
 forca(X,Y,o,a,s){vfChao(7,o.x,o.y,.8,{k:.22+.03*Math.sin(vfT*4),s,e:8,w:9,a:a*.7});vfPe(0,2,7,X,Y+2,58,66,{s,c:'#e04a28',dy:1.5,w:a*(1.35+.35*Math.sin(vfT*4.2))});vxPt(o,o=>{const[x,y]=vxRd(.6);return{f:1,x:o.x+x,y:o.y+y,z:.02,vz:1.1,g:.8,a:.5,d:.9,s:2,c:Math.random()>.4?'#c84830':'#e8a070',l:1}},8*a)},
 protecao(X,Y,o,a,s){vfCt(0,2,9,X,Y-19,30,34,{s,c:'#a4c4e4',a:a});vfCt(1,2,2,X,Y-18,17,25,{s,c:'#7890ac',a:a*.5,w:0})},
 vento(X,Y,o,a,s){for(let j=0;j<2;j++)vfCt(j,2,6,X,Y-6-j*15,33-j*5,16-j*2,{s:s+j*7,e:0,a:a*(1-j*.25),dx:1.1,dy:1,w:.42});vxPt(o,o=>{const[x,y]=vxRd(.7);return{f:1,x:o.x+x,y:o.y+y,z:.3+Math.random()*.7,vx:-y*3,vy:x*3,vz:.2,a:.6,d:.7,s:1,c:'#d0e8dc',l:1}},8*a)}};
function vxAuras(g){const h=g.h;if(g.over&&!g.win)return;const X=hxX(h.x,h.y),Y=hxY(h.x,h.y,h.z||0),V=[];for(const id of g.H.aur||[]){const t=VXA[id];if(t&&!V.includes(t))V.push(t)}if(h.buf&&h.buf.cry>0&&!V.includes('forca'))V.unshift('forca');vxAuT=V;const N=vxNivel()>1?3:2;V.slice(0,N).forEach((t,i)=>VXAD[t](X,Y,h,[.84,.6,.42][i]*(.72+.28*vxC),i*37+11));
 /* Escudo de Energia e Guarda: a película acende quando leva um golpe */
 if(h.es>1){const p=clamp(h.es/Math.max(1,g.S.es||h.es),0,1);if(h.vxEs!=null&&h.es<h.vxEs-1)h.vxEh=g.t;h.vxEs=h.es;const u=h.vxEh!=null?clamp(1-(g.t-h.vxEh)/.3,0,1):0;vfCt(1,2,2,X,Y-18,17,25,{s:5,c:'#6a9cc8',a:.16+.22*p+.55*u,w:u})}
 if(h.grd>0)vfCt(0,2,9,X,Y-19,29,33,{s:3,c:'#c8a468',a:.8})}
let vxAuT=[];
/* ---------- estados dos inimigos ---------- */
const VXCU={ruina:'#a868c8',fraq:'#7c98b8',tempo:'#c8b068',carne:'#c04a44',desesp:'#8038b8'};
function vxEst(e,X,Y,w,H,s,now,n){let u=0;w=w*1.55+4;H=H*1.6+3;const b=e.boss?1:0,muito=n>=(vxNivel()>1?20:9);
 if(e.frz>0){u=1;const q=Math.min(1,e.frz*4),r=clamp(w/38,.3,1);vf(1,1,0,X,Y+3,-w-14,-w*.5-4,w+14,w*.5+34,-w-14,-w*.5-4,w+14,w*.5+34,{k:.42,s,R:r,e:2,w:b?1:.55,a:.95*q});if(!muito)vfPe(1,2,7,X,Y,w*2,H*1.1,{s,c:'#9cc8e0',dy:.25,w:.6*q})}
 else if(e.chl>0&&e.chV>.25&&!muito){u=1;vfChao(1,e.x,e.y,clamp(w/38,.4,1.2),{k:.3,s,e:2,a:.6})}
 if(muito&&!b)return u;
 if(e.ign>0){u=1;const q=Math.min(1,e.ign*3);vfPe(1,4,5,X,Y+2,w*2.5,H*1.35,{s,e:1,w:1.05*q});if(b)vfPe(0,4,5,X,Y+4,w*3.2,H*1.5,{s:s+3,e:1,w:q})}
 if(e.shk>0){u=1;vfPe(1,5,2,X,Y,w*2.6,H*1.15,{s,e:3,w:1})}
 if(e.psn&&e.psn.length){u=1;const k=Math.min(1,.45+e.psn.length*.09);vfPe(1,3,2,X,Y,w*2.1,H*1.35,{s,e:5,w:k*1.1,dx:.24});vxPt(e,o=>({f:1,x:o.x+(Math.random()-.5)*o.sz*1.3,y:o.y+(Math.random()-.5)*o.sz*1.3,z:.15+Math.random()*.5,vz:.45,a:.2,d:.8,s:2,c:Math.random()>.4?'#a8c050':'#587828',l:1}),5*k)}
 if(e.bld>0&&A.cfg.sg)for(let i=0;i<3;i++){u=1;const t=(now/560+hash(i,s))%1,x=X+(hash(s,i+4)-.5)*w,y=Y-H*.6+t*t*H*.6;ctx.globalAlpha=.9;ctx.fillStyle=t<.5?'#a01c18':'#6c100e';ctx.fillRect(x|0,y|0,1,t>.3?4:2);ctx.globalAlpha=1}
 if(e.dec>0){u=1;vfPe(1,3,2,X,Y,w*2,H*1.4,{s:s+7,e:4,w:1.2})}
 if(e.exT>G.t){u=1;/* vulnerável: luz vermelha que escorre para baixo */vfPe(1,2,7,X,Y,w*2,H*1.15,{s,c:'#e0603c',dy:-1.2,w:1.35})}
 if(e.stn>0){u=1;vfCt(1,2,6,X,Y-H*.92,w*.62+4,w*.25+3,{s,e:7,dx:1.7,dy:1,w:.42,a:1});for(let i=0;i<3;i++){const a=vfT*5+i*2.094,x=X+Math.cos(a)*(w*.5+2),y=Y-H*.92+Math.sin(a)*(w*.18+2);vfCt(1,2,8,x,y,5,5,{c:'#f4d888',w:1});vfFx(1,2,8,X+Math.cos(a-.55)*(w*.5+2),Y-H*.92+Math.sin(a-.55)*(w*.18+2),x,y,2,{c:'#c89c48',a:.8,w:0})}}
 if(e.cur>0){u=1;const C=VXCU[e.cuk]||VXCU.ruina;vfChao(5,e.x,e.y,clamp(e.sz*1.55,.55,1.8),{k:.4,s,c:C,a:.8});if(!muito)vfPe(1,2,7,X,Y,w*2.1,H*1.2,{s:s+5,c:C,dy:-.6,w:.5});if(e.rar||b){const M={ruina:'caveira',fraq:'quebrada',tempo:'ampulheta',carne:'coracao',desesp:'gota'}[e.cuk]||'caveira';ctx.globalAlpha=.85;bota(hxI(M,C),X,Y-H-18+Math.sin(now/260+s)*1.5);ctx.globalAlpha=1}}
 return u}
/* cargas e Infusões: brasas vivas com cauda, em vez de bolas */
function vxOrb(X,Y,a,R,p,w,at){const x=X+Math.cos(a)*R,y=Y+Math.sin(a)*R*.45,l=Math.sin(a)>0?1:0,c=vxTom(p[1]);vfCt(l,2,8,x,y,3+w*1.7,3+w*1.7,{c,a:at,w:.9});const b=a-.42;vfFx(l,2,8,X+Math.cos(b)*R,Y+Math.sin(b)*R*.45,x,y,1.6+w*.4,{c:vxTom(p[2]),a:at*.6,w:0})}
/* ---------- preparar um feitiço ---------- */
const VXU=new Set(['martelod','cometa','meteoros','milecos','sacrificio','avalancha','tempaco','final','sismo','punho','condutor','mortal','combustao','vulcao','fendavulc','luacheia']);
function vxConj(g){const h=g.h,a=h.act;if(!a||g.over)return;const c=a.c,k=c.k,X=isoX(h.x,h.y)+OX,Y=isoY(h.x,h.y)+OY,q=clamp(a.t/a.d,0,1),e=elC(c),s=h.vxA===a?h.vxAs:(h.vxA=a,h.vxAs=++vxN*7.3%997);if(k.k==='dash'||k.k==='leap')return;const cor=e?LZE[e]:k.ic?vxTom(k.ic[1]):'#e8c888',al=Math.min(1,q*4,(1-q)*3+.15),z=k.tp==='s'?26:18,ul=VXU.has(c.id);
 if(k.tp==='s'&&!k.rip&&(!k.fm||k.k==='pack')){vfChao(6,h.x,h.y,ul?1.55:.95,{s,c:vxTom(cor),w:ul?5:3,a:al*(ul?1:.8)});if(ul)vfChao(5,h.x,h.y,1.25,{k:.18+.4*q,s,c:vxTom(cor),a:al*.8})}
 if(q<.62&&(k.tp==='s'||e||ul)){const u=q/.62,r=(ul?15:9)*(.35+.65*u);if(e===1){vfPe(1,4,0,X,Y-z-5,r*1.9,r*2.5,{s,e:1,w:1.4,a:al})}else if(e===3)vfCt(1,5,1,X,Y-z,r*1.35,r*1.35,{s,e:3,a:al});else if(e===2){vf(1,1,0,X,Y-z-4,-14,-6,14,20,-14,-6,14,20,{k:.12+.2*u,s,R:.26,e:2,w:.4,a:al})}else if(e===4)vfFx(1,4,3,X+r*.6,Y-z,X-r*2,Y-z-3,r,{s,e:4,w:0,a:al});vfCt(1,2,8,X,Y-z,r*1.7,r*1.7,{c:cor,a:al*.7,w:.4+.5*u});
  /* fios de energia que se juntam nas mãos */
  const n=ul?7:3;for(let i=0;i<n;i++){const t=(u*1.5+hash(i,s|0))%1,w=hash(i,7)*6.283+u*3.2,R=(1-t*t)*(ul?46:26);vf(1,2,3,X+Math.cos(w)*R,Y-z+Math.sin(w)*R*.7,0,-4,17,4,0,-1,1,1,{s:s+i,c:vxTom(cor),a:Math.sin(t*3.14)*al,w:0,r:-w})}}
 /* energia do elemento a percorrer a arma e o corpo nos ataques */
 if(k.tp!=='s'&&e&&q<.7){if(e===3)vfPe(1,5,2,X,Y-4,40,42,{s,e:3,w:.8*al});else if(e===1)vfPe(1,4,5,X,Y-6,38,38,{s,e:1,w:.6*al})}}
/* ---------- o que se lê uma vez por imagem ---------- */
const VXB=new WeakMap();
function vxLe(g,now){if(vxG!==g){vxG=g;VXL.length=0}const M=VXL.length+g.zn.length*1.5+g.pr.length*.4;vxC+=(clamp(1.12-M*.0085,.5,1)-vxC)*.12;
 for(const f of g.fx)if(f.k==='corpo'&&!f.vx){f.vx=1;if(!f.hero){if(f.boss&&typeof BOSS!=='undefined'&&BOSS[f.m])f.vxE=BOSS[f.m].el||0;hxTry(()=>vxCorpo(f))}}
 for(const o of g.mobs)if(o.boss&&!o.dead&&o.aw){const q=pzB.get(o);if(!q)continue;const v=VXB.get(o)||{t:q.t,ft:q.ft,c:null},e=o.el||0,c=vxTom(ELC[o.el]||'#ffb84a'),s=o.id|0;
  if(q.t!==v.t&&now-q.t<400){for(let i=0;i<3;i++)vx('chao',o.x,o.y,{ty:4,e:8,r:2+i*1.1,d:.7,at:.05+i*.13});vx('po',o.x,o.y,{e:6,r:2.6,d:1.4});vxMarca(7,o.x,o.y,2.1,{e:0,d:7});vx('lasca',o.x,o.y,{e:9,r:1.6,w:1,d:1})}
  if(q.ft!==v.ft&&now-q.ft<400){/* muda de fase */vx('luz',o.x,o.y,{r:3,e,z:.8,d:.6});for(let i=0;i<3;i++)vx('chao',o.x,o.y,{ty:4,e:i===1?8:e||8,r:2.6+i*1.5,d:.85,at:i*.12});vx('expl',o.x,o.y,{e:e||8,r:1.9,z:.6,d:1.2});vx('feixes',o.x,o.y,{e:e||8,w:22,h:170,d:1.2});vxMarca(e===2?1:e===4?3:e===5?2:0,o.x,o.y,2.6,{e:e||1,d:7})}
  VXB.set(o,{t:q.t,ft:q.ft});const X=hxX(o.x,o.y),Y=hxY(o.x,o.y),w=clamp(o.sz*62,50,120),H=eH(o)*34;vfChao(6,o.x,o.y,o.sz*(q.f?2.3:1.8),{s,c:q.f?vxTom('#e04030'):c,w:q.f?3:1.2,a:q.f?.95:.55});vfPe(0,2,7,X,Y+4,w,H,{s,c,dy:q.f?1.7:.8,w:q.f?.95:.42});
  /* a preparar um golpe próprio: puxa energia para si */
  if(g.cast&&g.cast.e===o&&g.cast.t<.95){const u=g.cast.t/.95;for(let i=0;i<6;i++){const t=(u*1.7+hash(i,s))%1,a=hash(i,3)*6.283+u*2,R=(1-t*t)*62;vf(1,2,3,X+Math.cos(a)*R,Y-H*.45+Math.sin(a)*R*.6,0,-6,26,6,0,-1,1,1,{s:s+i,c,a:Math.sin(t*3.14)*.95,w:0,r:-a})}vfCt(1,2,8,X,Y-H*.45,26+u*14,26+u*14,{c,a:u*.7,w:.3})}}
 vxAuras(g)}
/* desenha os acontecimentos da camada certa; o chão sai todo na primeira passagem */
const vxC0={chao:1};
function vxVe(c){let j=0;const Z=vxDz;if(!c)Z.length=0;for(const f of VXL){const u=(G.t-f.t0)/f.d;if(u>=1){if(!c)continue}else if(!c)VXL[j++]=f;if(u<0||u>=1||!!vxC0[f.k]===!!c)continue;const D=VXD[f.k];if(D)hxTry(()=>D(f,u))}if(!c)VXL.length=j;
 if(!c&&vxNivel()>1)for(const f of VXL){if(Z.length>=3)break;const u=(G.t-f.t0)/f.d;if(f.k==='chao'&&f.ty===4&&f.r>1.25&&!(f.w<3)&&u>0&&u<1)Z.push([hxX(f.x,f.y),hxY(f.x,f.y),(1-(1-u)**2.3)*f.r*34,(1-u)**1.5*Math.min(5,1.6+f.r)*(GR.vx>2?1.25:.8)])}}
const vxDz=[];/* distorção do ar que relevo.js aplica à imagem: x, y, raio, força */
/* partículas com luz: pontos macios esticados pelo movimento */
function vxPart(now){for(const p of PTL){if(p.l!==1)continue;const X=isoX(p.x,p.y)+OX,Y=isoY(p.x,p.y,p.z)+OY;if(X<-6||Y<-6||X>VW+6||Y>VH+6)continue;const k=p.t/p.d;let a=k>.55?(1-k)/.45:p.t<.18&&!p.f?p.t/.18:1;if(p.k==='vaga')a*=.35+.65*Math.max(0,Math.sin(now/260+p.r*9));const vx_=(p.vx-p.vy)*24,vy_=(p.vx+p.vy)*12-p.vz*29.4,v=Math.hypot(vx_,vy_),q=(p.s>1?2.5:1.75)*(.75+.5*(p.r%1))*(1-k*.35),l=p.f?Math.min(9,v*.035):0;vf(1,6,0,X,Y,-q-l,-q,q+l*.3,q,-1,-1,1,1,{c:vxTom(p.c),a:Math.min(1,a*1.25),r:l>1?Math.atan2(-vy_,vx_):0})}}
{const p0=ptPinta;ptPinta=function(l,now){if(l&&vxOn()&&G&&mode==='play')return vxPart(now);p0(l,now)}}
/* os golpes que os inimigos marcam no chão são deles: a frente de choque sai a vermelho */
{const t0=tgFx;tgFx=function(g){const L=G.fx,n=L.length;t0(g);for(let i=n;i<L.length;i++)L[i].foe=1}}
/* enchimento animado das áreas redondas de aviso; o contorno exato continua a ser o de sempre */
{const d0=drawTg;drawTg=function(g,now){d0(g,now);if(!vxOn())return;for(const t of g.tg)if(t.k==='c'&&t.r<6)vfChao(6,t.x,t.y,t.r*.98,{s:(t.x*7+t.y*3)%97,c:t.sg&&t.el?vxTom(LZE[t.el]):'#d03820',w:4,a:.35+.65*clamp(t.t/t.dl,0,1)})}}
/* luz que as auras deitam à volta */
{const l0=luzFx;luzFx=function(g,now,fk){l0(g,now,fk);if(!vxOn())return;vxAuT.slice(0,2).forEach((t,i)=>light(g.h.x,g.h.y,.5,i?58:74,VXAL[t],(t==='raio'?.16+.22*hash(now/80|0,3):.13+.03*Math.sin(now/230))*(i?.6:1)));let n=0;for(const f of VXL){if(n>=(vxNivel()>1?7:3))break;const u=(G.t-f.t0)/f.d;if(u<0||u>=1)continue;if(f.k==='expl'&&f.r>.5&&f.e!==6&&f.e){n++;light(f.x,f.y,.5,46+f.r*34,LZE[f.e]||'#c04030',Math.max(0,1-u*1.5)*.6)}else if(f.k==='pilar'){n++;light(f.x,f.y,.8,80,LZE[f.e]||LZE[1],(1-u)*.5)}}}}
/* preparar os shaders durante o ecrã de entrada, para não prender a primeira luta */
{const r0=run0;run0=async function(d,m){if(GR.vx>0)vfIni();return r0(d,m)}}
