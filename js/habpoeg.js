'use strict';
/* ===== HABILIDADES À MANEIRA DO POE2: MOTOR =====
   Combo, sino, gás que rebenta, Infusões que mudam a habilidade, canalizadas, Passo Relâmpago e auras novas. */
const CMBM=10,CMBT=8;
/* ---------- Combo: 1 por cada golpe de bordão que acerta (as sequências dão até 3); perde-se ao fim de 8 s sem acertar ---------- */
function juntaCombo(c){const k=c.k,h=G.h;if(G.trg||k.cmb||k.tp!=='m'||!(k.wf==='bordao'||G.S.wf==='bordao'))return;if((c.cbn||0)>=(k.hits?3:1)||k.hits&&(c.cbT||0)>G.t)return;c.cbn=(c.cbn||0)+1;c.cbT=G.t+.12;h.cmb=Math.min(CMBM,(h.cmb||0)+1+(c.cmX&&Math.random()*100<c.cmX?1:0));h.cmT=CMBT}
/* ---------- orbes com regras próprias: sino, vórtice de lâminas e esfera lenta ---------- */
function poeOrbe(c,tx,ty,mul){const k=c.k,h=G.h,d=c.dur||k.dur;
 if(k.vis==='si'){const L=G.zn.filter(z=>z.vis==='si'&&z.t<z.dur);if(L.length>=3)L[0].t=1e9;G.zn.push({k:'orbe',vis:'si',x:tx,y:ty,r:c.r,t:0,dur:d,mul:mul*.6,c,n:0,nt:0,tq:G.t});for(const e of near(tx,ty,c.r))hurtMob(e,c,mul);fxp({k:'pedras',x:tx,y:ty,r:1.1,d:.4});say('forja');return true}
 if(k.vis==='vl'){for(const z of G.zn)if(z.vis==='vl')z.t=1e9;G.zn.push({k:'orbe',vis:'vl',x:h.x,y:h.y,r:c.r,t:0,dur:d,tk:.35,nx:.1,mul,c});say('hab');return true}
 if(k.vis==='br'){const q=Math.hypot(tx-h.x,ty-h.y)||1;G.zn.push({k:'orbe',vis:'br',x:h.x,y:h.y,vx:(tx-h.x)/q*1.7,vy:(ty-h.y)/q*1.7,r:c.r,t:0,dur:d,tk:.32,nx:.1,mul,c});say('raio');return true}
 return false}
function tocaSino(e,c){if(c.k.vis==='si'||G.trg)return;for(const z of G.zn)if(z.vis==='si'&&z.t<z.dur&&z.nt<=G.t&&Math.hypot(z.x-e.x,z.y-e.y)<z.r+.3){z.nt=G.t+.3;z.tq=G.t;z.n++;fxp({k:'onda',x:z.x,y:z.y,r:z.r,c:'#ffe48a',d:.35});say('golpe');castDe(z.x,z.y,()=>{for(const q of near(z.x,z.y,z.r))hurtMob(q,z.c,z.mul)});if(z.n>=10)z.t=1e9}}
/* ---------- gás: qualquer golpe de fogo ali dentro faz rebentar a nuvem ---------- */
function detonaGas(x,y){if(G.dgn)return;const L=G.zn.filter(z=>z.gas&&z.k==='nuvem'&&z.t<z.dur&&Math.hypot(z.x-x,z.y-y)<z.r+.5);if(!L.length)return;G.dgn=1;try{for(const z of L){z.t=1e9;z.tk=0;z.gas=0;const T=z.c.d.reduce((a,b)=>a+b),c={...z.c,_e:1,d:[0,T,0,0,0],pois:0,cbv:0,k:{...z.c.k,conv:[1,0,0,0],gas:0,cb:null,cg:null}};castDe(z.x,z.y,()=>{for(const e of near(z.x,z.y,z.r*1.2))hurtMob(e,c,1.9*(1+(z.c.gaX||0)/100))});fxp({k:'expl',el:1,x:z.x,y:z.y,r:z.r*1.2,d:.5});fxp({k:'onda',x:z.x,y:z.y,r:z.r*1.2,c:'#ffb04a',d:.35});G.shake=Math.max(G.shake,.22);say('boom')}}finally{G.dgn=0}}
/* ---------- Infusões que mudam a habilidade ---------- */
function castInf(c,tx,ty,tg,mul){const U=!G.trg&&c.inU||[];c.inU=null;if(!U.length||!INFX[c.id])return cast0(c,tx,ty,tg,mul);const h=G.h,n0=G.pr.length,a=Math.atan2(ty-h.y,tx-h.x);
 if(c.id==='arco')return cast0({...c,ch:c.ch+4},tx,ty,tg,mul);cast0(c,tx,ty,tg,mul);
 if(c.id==='bolafogo')for(const p of G.pr.slice(n0,n0+2))p.anel=mul;
 else if(c.id==='chamas'){const z=G.zn[G.zn.length-1];if(z&&z.k==='fogo')z.inf=1}
 else if(c.id==='faisca')for(let i=0;i<4;i++)shoot(c,h.x,h.y,a+rnd(-.7,.7),{mul:mul*.8});
 else if(c.id==='meteoros')for(let i=0;i<U.length*2;i++){const q=Math.random()*6.28,r=Math.sqrt(Math.random())*c.area;G.zn.push({k:'chuva',x:tx+Math.cos(q)*r,y:ty+Math.sin(q)*r,r:c.r,t:0,dur:.95+i*.09,burst:mul,c})}
 else if(c.id==='cometa'){if(U.includes(1)){const T=c.d.reduce((p,q)=>p+q),f={...c,_e:1,d:[0,T,0,0,0],cbv:0,k:{...c.k,cb:null}};G.zn.push({k:'eco',t:0,dur:.76,fn:()=>G.zn.push({k:'fogo',x:tx,y:ty,r:c.r*.95,t:0,dur:3,tk:.6,nx:.1,mul:mul*.11,c:f})})}
  if(U.includes(2))G.zn.push({k:'eco',t:0,dur:.76,fn:()=>{for(let i=0;i<8;i++)shoot(c,tx,ty,i*.785+.3,{mul:mul*.16,k:'gelo',l:.4,boom:1,cl:1,arc:1,pc:3,ch:0})}})}}
function anelFogo(p,e){const m=p.anel;p.anel=0;for(let i=0;i<12;i++)shoot(p.c,e.x,e.y,i*.5236,{mul:m*.28,k:'fogo',l:.34,v:8,boom:1,cl:1,arc:1,fk:1,pc:2,ch:0,hs:new Set([e])});fxp({k:'onda',x:e.x,y:e.y,r:2.2,c:'#ff9a4a',d:.3})}
/* ---------- canalizadas: repetem o golpe, crescem até ao dobro e param sem mana, sem alvo ou perante um golpe forte ---------- */
function canalStep(a,c,dt){const h=G.h,k=c.k,S=G.S,g=S.g,fim=()=>{a.t=a.d};h.atk=clamp(1-(a.t/a.tq)%1,0,1);
 if(k.cf==='roda'){h.dir=Math.floor(a.t*20)%8;const e=near(h.x,h.y,5,1)[0];if(e&&k.mv&&Math.hypot(e.x-h.x,e.y-h.y)>.8){const d=h.dir;heroGo(e.x,e.y,dt,.7);h.dir=d}}
 if(a.nx==null){a.nx=a.tq*.5;a.mg=gastaCg(c)*multUso(c)}
 for(let z=0;a.t>=a.nx&&a.t<a.d&&z<4;z++){const gr=a.ec;a.ec=0;if(c.echo&&!gr&&Math.random()*100<c.echo){a.ec=1;a.nx+=a.tq*.15}else a.nx+=gr?a.tq*.85:a.tq;a.n++;
  if(a.n>1&&!gr){const dg=c.caD?null:danger();if(dg&&dg.g.dm>S.life*.12&&dg.l<1.1&&h.rcd>0)return fim();if(g('fxFree'));else if(g('fxLife')||c.sgm){if(h.hp<c.mana+S.life*.25)return fim();h.hp-=c.mana}else{if(h.mp<c.mana)return fim();h.mp-=c.mana}}
  c.gn=0;let t=a.tg;if(!t||t.dead||Math.hypot(t.x-h.x,t.y-h.y)>k.rng+t.sz*.6+.4||!los(h.x,h.y,t.x,t.y))t=a.tg=near(h.x,h.y,k.rng,1).find(e=>los(h.x,h.y,e.x,e.y));if(!t)return fim();
  const m=a.mg*(1+Math.min(1+(c.caG||0)/100,a.t/2.4)),q=Math.atan2(t.y-h.y,t.x-h.x),e=elC(c);if(k.cf!=='roda')h.dir=dirOf(t.x-h.x,t.y-h.y);
  if(k.cf==='roda'){for(const o of near(h.x,h.y,c.r))hurtMob(o,c,m);fxp({k:'corte',x:h.x,y:h.y,a:a.t*21,r:c.r,w:2.9,el:e,c:k.ic[1],d:.2});if(k.fm==='urso'){fxp({k:'pedras',x:h.x,y:h.y,r:c.r*.8,d:.3});say('boom')}else say('golpe')}
  else if(k.cf==='cone'){const R=k.rng*Math.sqrt(c.ar);for(const o of near(h.x,h.y,R+.2))if(Math.abs(angd(Math.atan2(o.y-h.y,o.x-h.x),q))<k.arc+.12&&los(h.x,h.y,o.x,o.y))hurtMob(o,c,m);for(let i=0;i<3;i++)fxp({k:'sopro',x:h.x,y:h.y,a:q+rnd(-k.arc,k.arc)*.8,r:R*rnd(.8,1),el:e,s:Math.random()*99|0,d:.42});if(a.n%2)say('fogo')}
  else{for(const o of G.mobs){if(o.dead)continue;const X=o.x-h.x,Y=o.y-h.y,l=X*Math.cos(q)+Y*Math.sin(q),s=Math.abs(-X*Math.sin(q)+Y*Math.cos(q));if(l>-.2&&l<k.rng+.3&&s<.38*c.ar+o.sz*.5&&los(h.x,h.y,o.x,o.y))hurtMob(o,c,m)}fxp({k:'feixe',x:h.x,y:h.y,a:q,l:Math.min(k.rng,Math.hypot(t.x-h.x,t.y-h.y)+.8),el:e,w:.6+.5*Math.min(1,a.t/2.4),d:.3,s:a.n});if(a.n%2)say(['magia','fogo','gelo','raio','caos'][e])}
  if(G.over)return fim()}}
/* ---------- Passo Relâmpago ---------- */
function flickStep(a,c){const h=G.h,k=c.k;if(!a.nh){const n=h.cg.p;a.mg=gastaCg(c)*multUso(c);a.nh=k.hits+2*n;a.d*=1+n*.12}if(a.t/a.d<(a.n+.4)/a.nh||a.n>=a.nh)return;a.n++;const L=near(h.x,h.y,5,1).filter(e=>losW(h.x,h.y,e.x,e.y)),e=L.length>1?L.filter(q=>q!==a.ul)[Math.random()*Math.min(3,L.length-1)|0]:L[0];if(!e){a.t=a.d;return}a.ul=e;
 const q=Math.random()*6.28,X=e.x+Math.cos(q)*.6,Y=e.y+Math.sin(q)*.6,x=h.x,y=h.y;if(walk(X,Y)&&losW(h.x,h.y,X,Y)){h.x=X;h.y=Y;unstick(h)}fxp({k:'raio',x,y,z:.5,X:h.x,Y:h.y,Z:.5,s:Math.random(),d:.22});h.dir=dirOf(e.x-h.x,e.y-h.y);h.atk=1;for(const o of near(e.x,e.y,c.r))hurtMob(o,c,o===e?a.mg:a.mg*.5);ecoGolpe(c,()=>{for(const o of near(e.x,e.y,c.r))hurtMob(o,c,(o===e?a.mg:a.mg*.5)*.9);fxp({k:'corte',x:e.x,y:e.y,a:q,r:1.1,w:.9,el:3,c:'#fff27a',d:.16})});fxp({k:'corte',x:h.x,y:h.y,a:Math.atan2(e.y-h.y,e.x-h.x),r:1.3,w:.9,el:3,c:'#fff27a',d:.16});say('golpe')}
/* ---------- a cada passo: Combo, Blasfémia e Sede de Fúria ---------- */
function poeStep(dt){const h=G.h,H=G.H;if(h.cmb>0&&(h.cmT-=dt)<=0)h.cmb=0;if(h.rag>0&&H.aur.includes('sedef'))h.hp=Math.max(1,h.hp-G.S.life*.015*dt);
 if(H.aur.includes('blasf')&&(h.blT=(h.blT||0)-dt)<=0){h.blT=.6;const b=H.bar.find(b=>b&&SK[b.id].k==='curse'),cu=b&&SK[b.id].cu;if(cu)for(const e of near(h.x,h.y,3.6)){if(!e.aw)continue;if(!(e.cur>0)){e.cuk=cu;e.cuE=1}e.cur=Math.max(e.cur||0,1.6)}}}
const cacaF=()=>{const h=G.h;if(G.H.aur.includes('cacaf')&&!((h.cfT||0)>G.t)){h.cfT=G.t+3;maisCg('f')}};
function passaPeste(e){if(!G.H.aur.includes('peste')&&!G.S.g('fxPsS')||!e.psn||!e.psn.length)return;const L=e.psn.slice(-3).map(p=>p.v);let n=0;for(const q of near(e.x,e.y,2.3)){if(q.dead||n++>5)continue;q.psn=(q.psn||[]).filter(p=>p.t>0);for(const v of L)if(q.psn.length<12)q.psn.push({t:3,v})}if(n)fxp({k:'onda',x:e.x,y:e.y,r:2.3,c:'#7ae04a',d:.35})}
function gelaQuemBate(e){const h=G.h;if(!e||e.dead||!e.mhp||G.over||!G.H.aur.includes('artica')||(h.arT||0)>G.t||Math.hypot(e.x-h.x,e.y-h.y)>2.8)return;h.arT=G.t+.5;hurtMob(e,rawC([0,0,WD(G.H.lv)*1.1*(1+(G.S.g('coldP')+G.S.g('eleP'))/200),0,0]));fxp({k:'gelo',x:e.x,y:e.y,r:.9,d:.4})}
/* peso destas mecânicas na escolha da habilidade */
function valePoe(c,tg){const k=c.k,h=G.h;let v=1,ga=G.zn.some(z=>z.gas&&z.t<z.dur&&Math.hypot(z.x-tg.x,z.y-tg.y)<z.r+.5);if(ga&&c.d[1]>0)v*=1.7;if(k.gas)v*=ga?.6:G.bar.some(b=>b!==c&&b.d[1]>0)?1.35:1;if(k.hex)v*=tg.cur>0?2:G.bar.some(b=>b.k.k==='curse')?.45:1;if(k.cmb)v*=1.5;else if(k.tp==='m'&&(h.cmb||0)<CMBM&&k.wf==='bordao'&&G.bar.some(b=>b.k.cmb))v*=1.12;return v}
