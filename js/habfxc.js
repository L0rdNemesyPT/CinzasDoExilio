'use strict';
/* ===== COMBINAÇÕES À VISTA =====
   Só desenho (ver habfx.js). Cada combinação que o motor já fazia ganha a sua imagem:
   congelado + golpe forte estilhaça · a arder + Combustão explode · em choque + Condutor chama raios · veneno, sangue e armadura
   partida rebentam cada um à sua maneira · fogo no gás corre pela nuvem · cargas e Infusões giram à volta do herói e entram nele ao gastar. */
const hxC=new WeakMap();
function hxCombo(e,q,c,v){const m=hxC.get(e)||{};if((m[q]||0)>G.t)return;m[q]=G.t+(v?.12:.45);hxC.set(e,m);const r=clamp((e.sz||.4)*2.1,.7,2.2),x=e.x,y=e.y,h=G.h,a=Math.atan2(y-h.y,x-h.x),n=v?20:11,z=e.boss?1:.5;
 if(q==='frz'){hx('lascas',x,y,{e:2,r,n:n+4,d:.8,z});hx('espinhos',x,y,{w:9,e:2,r:r*.8,n:7,h:.8,d:.45});if(v)hx('leque',x,y,{w:3.14,r:r*1.5,e:2,d:.35})}
 else if(q==='ign'){hx('pilar',x,y,{e:1,r:r*.8,h:46+r*16,w:7+r*4,d:.45});hx('lascas',x,y,{p:['#ffe68a','#f8701e','#4e2220'],r:r*.8,n:n*.7|0,d:.7,z})}
 else if(q==='shk'){hx('ceu',x,y,{r:r*.6,n:v?4:2,d:.5});hx('fenda',x,y,{w:9,n:5,r:r*.8,e:3,d:.6})}
 else if(q==='psn'){hx('lascas',x,y,{p:['#e4ff9a','#8ce04a','#3f6a24'],r:r*.9,n,d:.75,z});hx('sobe',x,y,{m:'alma',c:'#9aff6a',r:r*.6,n:8,d:.6,h:28})}
 else if(q==='bld'){const s=A.cfg.sg?['#ff6a5a','#b8201a','#6a0e0c']:['#ffffff','#d8dce8','#8a90a4'];hx('garra',x-Math.cos(a)*.5,y-Math.sin(a)*.5,{a,r:.8+r*.4,m:A.cfg.sg?'sangue':0,d:.4});hx('lascas',x,y,{p:s,r:r*.8,n,d:.6,z})}
 else if(q==='brk'){hx('lascas',x,y,{p:['#f0d0a8','#a89080','#5a4c44'],r:r*.9,n,d:.8,z});hx('cruz',x-Math.cos(a)*.6,y-Math.sin(a)*.6,{a,r:.8+r*.3,c:'#ffb090',d:.35})}
 else if(q==='stn')hx('leque',x,y,{w:3.14,r:r*1.2,e:3,d:.3})}
/* golpe que aproveita o estado do inimigo; hex = a maldição parte-se */
{const d0=danoCond;danoCond=function(e,c){const on=hxOn(),cb=on&&c.cbv&&c.k.cb&&cbOn(e,c.k.cb[0])?c.k.cb:null,hexa=on&&c.k.hex&&e.cur>0,fr=on&&!cb&&c.frC&&e.frz>0,r=d0(e,c);if(cb)hxTry(()=>hxCombo(e,cb[0],c,cb[2]));else if(fr)hxTry(()=>hxCombo(e,'frz',c,0));if(hexa)hxTry(()=>{hx('lascas',e.x,e.y,{e:4,r:1,n:12,d:.7});hx('emblema',e.x,e.y,{m:'caveira',c:'#c57aff',d:.5,h:34})});return r}}
/* morrer congelado: estátua em pedaços */
{const k0=killMob;killMob=function(e,c){const f=hxOn()&&!e.dead&&e.frz>0&&!e.boss,r=k0.apply(this,arguments);if(f&&e.dead)hxTry(()=>{const q=clamp((e.sz||.4)*2.3,.8,2);hx('lascas',e.x,e.y,{e:2,r:q,n:22,d:.95,z:.5});hx('leque',e.x,e.y,{w:3.14,r:q,e:2,d:.3})});return r}}
/* o gás a pegar fogo */
{const g0=detonaGas;detonaGas=function(x,y){const L=hxOn()&&!G.dgn?G.zn.filter(z=>z.gas&&z.k==='nuvem'&&z.t<z.dur):null,r=g0.apply(this,arguments);if(L)hxTry(()=>{for(const z of L)if(!z.gas){hx('rolo',z.x,z.y,{e:1,r:z.r*1.2,d:.95});hx('fenda',z.x,z.y,{w:9,n:7,r:z.r,e:1,d:1.3});hx('lascas',z.x,z.y,{p:['#ffe68a','#f8701e','#7ae04a'],r:1.6,n:18,d:.9})}});return r}}
/* cargas gastas num remate e Infusões consumidas */
{const g0=gastaCg0;gastaCg0=function(c){const s=c.k.gs,n=s&&!G.trg&&hxOn()?G.h.cg[s[0]]:0,r=g0(c);if(n)hxTry(()=>hx('suga',G.h.x,G.h.y,{o:G.h,n:Math.min(8,n),c:CGN[s[0]].c,d:.5}));return r}}
{const g0=gastaInf;gastaInf=function(c){const r=g0(c);if(hxOn()&&c.inU&&c.inU.length)hxTry(()=>c.inU.forEach((e,i)=>hx('suga',G.h.x,G.h.y,{o:G.h,n:5,c:LZE[e],d:.55,at:i*.08})));return r}}
/* ---------- estados que se veem sempre: herói e inimigos ---------- */
const HXK={p:['#fff','#8ab8ff','#3a68e8','#16245e'],f:['#fff','#8cf06a','#2c9a30','#103a14'],r:['#fff','#ffa050','#d8481a','#4e160a']};
const HXI2=[0,['#fff','#ffc04a','#f0601a','#5e1a0a'],['#fff','#a8ecff','#3a9ae0','#143a66'],['#fff','#ffee7a','#e0a820','#5a3a0a']];
const hxBol=(p,r)=>fxS('orb'+p[2]+r,r*2+3,r*2+3,set=>{const c=r+1;for(let y=0;y<r*2+3;y++)for(let x=0;x<r*2+3;x++){const d=Math.hypot(x-c,y-c)/r;if(d>1.15)continue;const l=Math.hypot(x-c+r*.35,y-c+r*.4)/r;set(x,y,d>.88?p[3]:l<.32?'#ffffff':l<.75?p[1]:p[2])}});
function hxOrb(X,Y,a,R,p,w,at){if(vxOn())return vxOrb(X,Y,a,R,p,w,at);for(let j=3;j>0;j--){const b=a-j*.2;ctx.globalAlpha=at*(.62-j*.16);ctx.fillStyle=p[2];const q=Math.max(1,w-j);ctx.fillRect(X+Math.cos(b)*R-q/2|0,Y+Math.sin(b)*R*.45-q/2|0,q,q)}ctx.globalAlpha=at;bota(hxBol(p,w),X+Math.cos(a)*R,Y+Math.sin(a)*R*.45)}
function hxEst(g,now){const h=g.h;if(!g.over){const X=hxX(h.x,h.y),Y=hxY(h.x,h.y,h.z||0)-20;
  /* cargas: azul Poder, verde Frenesi, laranja Resistência, cada uma na sua altura */
  let j=0;for(const t in HXK){const n=Math.min(8,h.cg[t]||0);for(let i=0;i<n;i++)hxOrb(X,Y+[-9,1,11][j],now/(620+j*90)*(j&1?-1:1)+i/n*6.283,20+j*2,HXK[t],2,1);j++}
  /* Infusões: esferas maiores e mais perto */
  const I=[];for(const e in h.inf||{})for(let i=0;i<h.inf[e];i++)I.push(+e);I.slice(0,9).forEach((e,i)=>hxOrb(X,Y-22,now/800+i/Math.min(9,I.length)*6.283,14,HXI2[e],3,1));
  /* Combo: marcas que se acendem aos pés; com o que é preciso para o remate, o anel brilha */
  if(h.cmb>0){const k=g.bar.find(c=>c.k.cmb),m=k?k.k.cmb:10,ok=h.cmb>=m;for(let i=0;i<Math.min(10,h.cmb);i++){const a=i*.628-1.57,x=X+Math.cos(a)*27|0,y=Y+20+Math.sin(a)*13|0;ctx.globalAlpha=ok?.75+.25*Math.sin(now/80+i):.8;ctx.fillStyle='#3a2a10';ctx.fillRect(x-2,y-1,5,4);ctx.fillStyle=ok?'#fff6c8':'#ffce5a';ctx.fillRect(x-1,y,3,2)}if(ok){ctx.globalAlpha=.4+.2*Math.sin(now/110);anel(X,Y+20,.86,'#ffe48a',1)}}
  /* Fúria: quanto mais há, mais arde */
  if(h.rag>=6&&vxOn())vfPe(1,4,5,X,Y+22,36,42,{s:9,e:8,w:Math.min(1,h.rag/30)});else if(h.rag>=6)for(let i=0;i<Math.min(9,h.rag/4)*FQ;i++){const t=(now/620+hash(i,3))%1;ctx.globalAlpha=(1-t)*.85;ctx.fillStyle=t<.35?'#ffb08a':'#e0301e';ctx.fillRect(X+(hash(i,7)-.5)*22+Math.sin(t*6+i)*2|0,Y+16-t*38|0,2,3)}
  if(h.pot>0&&vxOn())vfPe(1,2,7,X,Y+22,40,44,{s:4,c:'#d8b050',dy:1.4,w:.7});else if(h.pot>0){ctx.globalAlpha=.35+.15*Math.sin(now/120);anel(X,Y+20,.7,'#ffd84a',2,.3,now/90|0)}}
 /* inimigos: gelo, fogo, choque, veneno, sangue e maldições */
 let n=0;for(const e of g.mobs){if(e.dead||!e.aw)continue;const X=hxX(e.x,e.y),Y=hxY(e.x,e.y);if(X<-10||Y<0||X>VW+10||Y>VH+30)continue;const w=clamp(e.sz*24,8,34),H=eH(e)*24,s=e.id|0;let u=0;if(vxOn()){n+=vxEst(e,X,Y,w,H,s,now,n);continue}
  if(e.frz>0){u=1;const q=Math.min(1,e.frz*4);const nc=FQ<1?3:e.boss?7:4;ctx.globalAlpha=.8*q;for(let i=0;i<nc;i++){const o=(i/(nc-1)-.5)*2,c=cri(2,(5+Math.abs(o)*4+hash(i,s)*5)*(e.boss?1.7:e.big?1.35:1),o*2.6);ctx.drawImage(c,X+o*w*.8-c.width/2|0,Y+3+(1-Math.abs(o))*3-c.height|0)}ctx.globalAlpha=.8*q;ctx.fillStyle='#fff';for(let i=0;i<3;i++)if((now/240+i*1.3+s)%3<1)ctx.fillRect(X+(hash(i,s)-.5)*w*1.4|0,Y-H*hash(s,i)|0,i?1:2,i?1:2)}
  else if(e.chl>0&&e.chV>.25&&n<16){u=1;ctx.globalAlpha=.4;chao(X,Y,w/38,'#9ee2ff')}
  if(n<(FQ<1?8:18)){if(e.ign>0){u=1;ctx.globalAlpha=.92;for(let i=0;i<(e.boss?4:2);i++){const c=chm(1,(10+hash(i,s)*8)*(e.boss?1.6:1),(now/70|0)+i*3+s);ctx.drawImage(c,X+(hash(s,i)-.5)*w*1.2-c.width/2|0,Y-H*(.15+.4*hash(i,s+2))-c.height*.5|0)}}
   if(e.shk>0&&(now/110+s|0)%3===0){u=1;const f=now/55|0,a=hash(f,s)*6.28;bolt(X+Math.cos(a)*w*.8,Y-H*.2,X-Math.cos(a)*w*.8,Y-H*.8,f+s,.9,3,.7)}
   if(e.psn&&e.psn.length){u=1;const k=Math.min(6,1+e.psn.length/2);for(let i=0;i<k;i++){const t=(now/900+hash(i,s))%1;ctx.globalAlpha=(1-t)*.9;ctx.fillStyle=i&1?'#c8ff7a':'#6ac83a';const r=t<.7?2:3;ctx.fillRect(X+(hash(s,i)-.5)*w*1.3|0,Y-4-t*H|0,r,r)}}
   if(e.bld>0&&A.cfg.sg){u=1;for(let i=0;i<3;i++){const t=(now/520+hash(i,s))%1;ctx.globalAlpha=.9;ctx.fillStyle='#b8201a';ctx.fillRect(X+(hash(s,i+4)-.5)*w|0,Y-H*.55+t*H*.55|0,1,3)}}
   if(e.dec>0){u=1;ctx.globalAlpha=.5;for(let i=0;i<2;i++){const t=(now/1100+hash(i,s+3))%1;bota(puf(4,2,3,i),X+(hash(s,i+6)-.5)*w,Y-t*H)}}
   if(e.exT>g.t){u=1;ctx.globalAlpha=.75;const y=Y-H*.5;for(let i=0;i<3;i++){const a=now/300+i*2.094;ctx.fillStyle=['#ff8a30','#6ac8ff','#ffe45a'][i];ctx.fillRect(X+Math.cos(a)*w*.8-1|0,y+Math.sin(a)*5-1|0,2,2)}}}
  if(e.cur>0&&n<18){u=1;const C={ruina:'#c57aff',fraq:'#8ab0d8',tempo:'#ffe08a',carne:'#ff5a5a',desesp:'#a040ff'}[e.cuk]||'#c57aff',M={ruina:'caveira',fraq:'quebrada',tempo:'ampulheta',carne:'coracao',desesp:'gota'}[e.cuk]||'caveira';ctx.globalAlpha=.55;anel(X,Y,e.sz*1.2,C,1,.3,now/200|0);if(e.rar||e.boss){ctx.globalAlpha=.9;bota(hxI(M,C),X,Y-H-18+Math.sin(now/260+s)*1.5)}}
  n+=u}ctx.globalAlpha=1}
/* a luz das cargas, das Infusões e de quem arde ou está gelado */
function hxLuz(g){const h=g.h,L=[];for(const e in h.inf||{})if(h.inf[e]>0)L.push(LZE[e]);for(const t in HXK)if(h.cg[t]>0)L.push(CGN[t].c);L.slice(0,2).forEach(c=>light(h.x,h.y,.7,44,c,.45));let n=0;for(const e of g.mobs)if(!e.dead&&(e.ign>0||e.frz>0)&&n<6){const X=hxX(e.x,e.y),Y=hxY(e.x,e.y);if(X<0||Y<0||X>VW||Y>VH)continue;n++;light(e.x,e.y,.5,34,e.frz>0?LZE[2]:LZE[1],.6)}}
