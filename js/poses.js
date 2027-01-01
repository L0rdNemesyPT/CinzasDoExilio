'use strict';
/* ===== POSES VIVAS =====
   Movimento por cima das figuras já desenhadas, sem gastar mais imagens nem tocar na simulação: respirar, tomar balanço e empurrar o golpe,
   encolher ao levar dano, enrolar na esquiva, cair e ficar no chão, entrada e fúria dos bosses. GR.pe e GR.an ligam e desligam. */
const pzOn=()=>GR.pe===1&&GR.an===1;
/* desenha a figura e o mapa de luz com a mesma transformação, presa aos pés */
function pzT(s,x,y,z,dx,dy,a,b,c,d,cy=0){const X=isoX(x,y)+OX,Y=isoY(x,y,z)+OY;if(X<-140||Y<-160||X>VW+140||Y>VH+160)return;for(const[g,i]of NMA&&s.n?[[ctx,s.c],[nvX,s.n]]:[[ctx,s.c]]){g.save();g.imageSmoothingEnabled=false;g.translate(Math.round(X+dx),Math.round(Y+dy)-cy);g.transform(a,b,c,d,0,0);g.drawImage(i,-s.ax,-s.ay+cy);g.restore()}}
/* respirar: o peito sobe um píxel e volta */
function pzResp(s,x,y,z,now,id){const X=Math.round(isoX(x,y))-s.ax+OX,Y=Math.round(isoY(x,y,z))-s.ay+OY;if(X>VW||Y>VH||X+s.w<0||Y+s.h<0)return;const u=Math.sin(now/(s.ay>70?760:520)+id*1.7)>.15,B=Math.round(s.ay*.56);if(!u||B<8)return put(s,x,y,z);for(const[g,i]of NMA&&s.n?[[ctx,s.c],[nvX,s.n]]:[[ctx,s.c]]){g.drawImage(i,0,B-1,s.w,s.h-B+1,X,Y+B-1,s.w,s.h-B+1);g.drawImage(i,0,0,s.w,B,X,Y-1,s.w,B)}}
poeP=(s,x,y,now,id)=>now&&pzOn()?pzResp(s,x,y,0,now,id||0):put(s,x,y);
const pzDir=d=>{const a=d*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return[(c-s)*.9,(c+s)*.45]},pzI=new WeakMap();let pzN=0;const pzId=o=>{let i=pzI.get(o);if(i==null)pzI.set(o,i=o.id||++pzN);return i};
/* ---------- entrada e fúria dos bosses ---------- */
const pzB=new WeakMap();let pzFx=null;
function pzBoss(o,now){let q=pzB.get(o);if(!q)pzB.set(o,q={v:o.sn?1:0,t:-1e9,f:o.hp<o.mhp*.45,ft:-1e9});const c=ELC[o.el]||'#ffb84a';
 if(o.sn&&!q.v){q.v=1;q.t=now;pzFx={o,t:now};if(ptOn()){ptJ(o.x,o.y,.05,34,3.4,{c:['#8a7a68','#5c5048','#a89880'],d:1.2,g:5,up:2.6,s:2,b:.3});ptJ(o.x,o.y,.05,18,2.2,{c:'#7a6c5c',d:1.5,a:2,up:.6,s:4,k:'fumo'});ptJ(o.x,o.y,.6,22,1.3,{c:[c,'#ffffff',c],d:1.7,g:-1,a:.9,up:1.8,s:2,l:1})}}
 if(!q.f&&o.hp<o.mhp*.45){q.f=1;q.ft=now;if(ptOn()){ptJ(o.x,o.y,.7,40,3,{c:[c,'#ffffff',c],d:1.3,g:1.5,a:1,up:3,s:2,l:1});ptJ(o.x,o.y,.1,16,2.6,{c:'#5a4c44',d:1.2,a:2,up:.8,s:4,k:'fumo'})}}
 /* aura do seu elemento, mais forte em fúria */
 if(ptOn()&&mbDt>0&&Math.random()<mbDt*(q.f?15:6)){const a=Math.random()*6.283,r=o.sz*(.5+Math.random()*.6);ptN({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r,z:.1+Math.random()*.5,vz:.7+Math.random()*.8,w:.15,a:.2,d:1+Math.random(),s:Math.random()>.6?2:1,c:Math.random()>.7?'#ffffff':c,l:1,k:'vaga'})}
 return q}
{const l0=luzFx;luzFx=function(g,now,fk){l0(g,now,fk);if(!GR.pe)return;for(const o of g.mobs)if(o.boss&&!o.dead&&o.aw){const q=pzB.get(o);if(!q)continue;const c=ELC[o.el]||'#ffb84a';light(o.x,o.y,.6,q.f?120:86,c,(q.f?.3:.14)+.05*Math.sin(now/170));const t=now-q.t,u=now-q.ft;if(t<900)light(o.x,o.y,.8,190,c,1-t/900);if(u<700)light(o.x,o.y,.8,220,c,1.1*(1-u/700))}}}
/* ---------- a figura em pé ---------- */
{const p0=mbPoe;mbPoe=function(s,o,z=0){if(!pzOn()||!s)return p0(s,o,z);const now=performance.now(),id=pzId(o),cong=o.frz>0||o.stn>0;let dx=0,dy=0,a=1,b=0,c=0,d=1,usa=0;
 if(o===(G&&G.h)&&o.roll&&(o.roll.x||o.roll.y)){/* esquiva: enrola sobre si */const q=clamp(o.roll.t/(o.roll.d||.32),0,1),e=(o.roll.x-o.roll.y>=0?1:-1),A=e*q*6.283,k=1-.24*Math.sin(q*3.1416);mbM.get(o);const cy=Math.round(s.ay*.38);pzT(s,o.x,o.y,z,0,-4*Math.sin(q*3.1416),Math.cos(A)*k,Math.sin(A)*k,-Math.sin(A)*k,Math.cos(A)*k,cy);mbM.set(o,[o.x,o.y,z]);return}
 if(o.boss){const q=pzBoss(o,now),t=(now-q.t)/1000,u=(now-q.ft)/1000;if(t<1.05){/* ergue-se: agachado, estica, assenta */const e=t<.42?lerp(.34,1.12,1-(1-t/.42)**3):t<.7?lerp(1.12,.96,(t-.42)/.28):lerp(.96,1,(t-.7)/.35);d=e;a=1+(1-e)*.4;usa=1;if(t<.7)dx+=Math.sin(now/22)*1.4}if(u<.75){dx+=Math.sin(now/19)*1.8*(1-u/.75);d*=1+.07*Math.sin(u/.75*3.1416);usa=1}}
 const kf=o.atk>0?-1:glFim(o,now);if((o.atk>0||kf>=0)&&!cong&&!usa){const k=kf>=0?.55+.45*kf:o.wd>0&&o.wd0?(1-o.atk)*.55:1-o.atk,v=pzDir(o.dir),m=clamp((o.sz||.4)*4.6,1.6,5),q=k<.3?-.55*Math.sin(k/.3*1.571):k<.55?lerp(-.55,1,(k-.3)/.25):1-(k-.55)/.45;dx+=v[0]*m*q;dy+=v[1]*m*q;usa=1}
 if(o.hit>0&&!o.boss){const h=G&&G.h,k=clamp(o.hit/.1,0,1),e=h&&o!==h?(o.x-h.x-(o.y-h.y)>=0?1:-1):-1;dx+=e*2.2*k;c+=-e*.09*k;d*=1-.05*k;usa=1}
 /* os do mesmo bando não têm todos o mesmo tamanho */
 if(o.b&&!o.boss&&!o.b.obj&&!cong&&/^(?!portao|torre)/.test(o.k)){const e=1+((id*7919%11)-5)*.011;if(Math.abs(e-1)>.02){a*=e;d*=e;usa=1}}
 if(usa){if(mbOn())mbM.set(o,[o.x,o.y,z]);return pzT(s,o.x,o.y,z,dx,dy,a,b,c,d)}
 if(!(o.mt>0)&&!(o.atk>0)&&!cong&&!(z>0)&&!(o.b&&o.b.fly)){if(mbOn())mbM.set(o,[o.x,o.y,z]);return pzResp(s,o.x,o.y,z,now,id)}
 return p0(s,o,z)}}
/* ---------- caídos ---------- */
const PZC=[],PZV=new WeakSet();let pzG=null;
/* de que é feito: o que salta quando cai */
const PZM=[[/esq|reiosso|reisgemeos|abismoB|runico|arqueiro|ritualB/,['#d8ccb0','#a89878','#e8e0c8'],8,1],[/golem|gargula|petreo|furiaE|forjaF|jardineira|portao/,['#8a8276','#5c564e','#a8a094'],9,1],[/espetro|vidrado|dec|olho|vazio|fendaB|delirioB|cultista|eclipse/,['#c8a8ff','#8ad8ff','#ffffff'],-.9,0],[/sabujo|demonio|diabrete|templario|soberano|marechal|cinzaF|almirante/,['#ff9a3a','#ff5a1e','#ffd86a'],-1.2,0],[/planta|sapo|bruxa/,['#6a8a34','#a8c84a','#4a5a24'],3,1]];
caidos=function(g,now){if(!GR.pe)return null;if(pzG!==g){pzG=g;PZC.length=0}for(const f of g.fx)if(f.k==='corpo'&&!PZV.has(f)){PZV.add(f);const cq=f.hero&&CP&&CP.P[f.ck],key=f.hero?cq?cq.hk:g.hk:(f.boss?'B':'')+f.m,fn=f.hero?cq?EMODEL[cq.hk]:g.hfn:f.boss?BMOD[f.m]:EMODEL[f.m];if(!fn||/^(portao|torre)/.test(f.m||''))continue;if(PZC.length>=(GR.pt===2?22:12))PZC.shift();const c={x:f.x,y:f.y,dir:f.dir,key,fn,t:now,v:f.boss?5200:f.hero?9e9:2600,g:0,big:f.boss?2:1};c.poe=n=>pzCorpo(c,n);PZC.push(c)}
 while(PZC.length&&now-PZC[0].t>PZC[0].v)PZC.shift();return PZC};
function pzCorpo(c,now){const t=now-c.t,sl=c.big>1?2.1:1,i=t<95*sl?0:t<205*sl?1:2,q=clamp((c.v-t)/700,0,1);if(t>c.v)return;const s=uspr(c.key,c.fn,c.dir,'d'+i),tem=SPR.has(`u|${c.key}|${c.dir}|d${i}`);
 if(i===2&&!c.g){c.g=1;if(ptOn()){ptJ(c.x,c.y,.04,c.big>1?20:4,c.big>1?2.2:.9,{c:PTP[G&&G.map.b]||'#a8a090',d:.7,g:1,up:.6,a:2.2,s:2,k:'fumo'});for(const[r,C,gv,b]of PZM)if(r.test(c.key)){ptJ(c.x,c.y,.2,c.big>1?22:7,1.3,{c:C,d:1.2,g:gv,a:gv<0?1:.3,up:gv<0?1:2.6,s:2,l:gv<0?1:0,b:b?.4:0});break}}}
 const a0=ctx.globalAlpha;ctx.globalAlpha=q;const nm=NMA;if(q<.5)NMA=false;const p=i===2?clamp((t-205*sl)/110,0,1):1,dy=i===2?-2*Math.sin(p*3.1416)*c.big:0;
 if(tem)put(s,c.x,c.y,0,dy);else if(s){const A=[.5,1.1,1.45][i]*(c.dir>1&&c.dir<6?-1:1);pzT(s,c.x,c.y,0,0,dy,Math.cos(A),Math.sin(A)*.8,-Math.sin(A),Math.cos(A)*.8)}
 NMA=nm;ctx.globalAlpha=a0}
/* ---------- barras de cinema na entrada de um boss ---------- */
{const d0=drawGame;drawGame=function(now,dt){d0(now,dt);if(!pzFx||!pzOn())return;const t=(now-pzFx.t)/1000;if(t>1.7||!G||pzFx.o.dead){pzFx=null;return}const k=t<.25?t/.25:t>1.35?1-(t-1.35)/.35:1,h=Math.round(VH*.075*clamp(k,0,1));ctx.fillStyle='#050304';ctx.fillRect(0,0,VW,h);ctx.fillRect(0,VH-h,VW,h)}}
