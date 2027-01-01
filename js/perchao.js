'use strict';
/* ===== CHÃO PERIGOSO DOS MONSTROS E MAIS COMBINAÇÕES: MOTOR =====
   1. Poças e rastos dos monstros (G.hz) passam a ter o efeito do seu elemento, e os golpes elementais dos chefes deixam chão.
   2. Orbe da Tempestade dispara quando usas raios perto dele · Projétil Glacial, de onde pode sair a Nova de Gelo · Estalo Elemental. */
/* ---------- 1. chão perigoso ---------- */
const CPL=8,CPM=5;let CPON=1;
const semEf=el=>el===2?!!G.S.g('fxNoFrz'):el===3?!!G.S.g('fxNoShk'):el===1?!!G.S.g('fxNoIgn'):false;
/* estar em cima: gelado abranda, em choque sofres +20% de dano, a arder continua a queimar depois de saíres */
function pisaChao(dt){const h=G.h;if(!CPON||G.over||h.roll||(h.pcT=(h.pcT||0)-dt)>0)return;for(const z of G.hz)if(z.el>0&&z.el<4&&z.t>.3&&Math.hypot(h.x-z.x,h.y-z.y)<z.r+.05){h.pcT=.4;if(z.el===2&&semEf(2))continue;if(z.el===2)h.chl=Math.max(h.chl||0,.9*(1-Math.min(80,G.S.g('chlR'))/100));else if(z.el===3)debOn(h,'shk',.9);else debOn(h,'ign',1.6,z.dps*.3)}}
{const h0=hzStep;hzStep=function(dt){h0(dt);pisaChao(dt)}}
/* golpe elemental de um chefe (ou grande, de um Raro): fica uma mancha onde bateu, sem encher a sala */
function chaoGolpe(g){const e=g.src;if(!CPON||!e||e.dead||!(g.el>0&&g.el<4)||G.L<CPL||G.bossDead||!(e.boss||e.rar===2&&g.k==='c'&&g.r>=2)||(e.chT||0)>G.t||G.hz.filter(z=>z.ch).length>=CPM)return;
 const D=g.k==='c'?0:g.k==='l'?g.len*.5:g.k==='s'?g.r*.55:(g.r0+Math.min(g.r,5.4))/2,x=g.x+Math.cos(g.a||0)*D,y=g.y+Math.sin(g.a||0)*D,r=g.k==='c'?clamp(g.r*.75,.7,1.6):g.k==='l'?.85:1.1;if(!walk(x,y)||G.hz.some(z=>Math.hypot(z.x-x,z.y-y)<z.r+r*.4))return;e.chT=G.t+(e.hp<e.mhp*.45?1.1:1.7);G.hz.push({x,y,r,dur:4.5,dps:e.dm*.22,el:g.el,t:0,nx:.35,ch:1})}
/* vale a pena sair do gelado e do de choque, mas sem passar a luta a fugir: 1 segundo a tentar, depois luta */
function chaoMau(z){const h=G.h;if(!CPON||!(z.el===2||z.el===3)||semEf(z.el)||(h.evP||0)>G.t)return false;if(G.t-(h.evU||-9)>.5)h.evI=G.t;h.evU=G.t;if(G.t-h.evI>1){h.evP=G.t+2.5;return false}return true}
/* ---------- 2a. Orbe da Tempestade: cada habilidade de Raio usada perto fá-lo disparar ---------- */
const ORBX=6,ORBR=4;
function orbeDispara(c,tx,ty){if(!c.k.c||c.id==='orbe'||elC(c)!==3)return;const h=G.h;for(const z of G.zn){if(z.k!=='orbe'||!z.c||z.c.id!=='orbe'||z.t>=z.dur||(z.ox||0)>=ORBX||(z.oT||0)>G.t||Math.min(Math.hypot(z.x-h.x,z.y-h.y),Math.hypot(z.x-tx,z.y-ty))>ORBR)continue;const L=near(z.x,z.y,z.r+1.2,1).slice(0,3);if(!L.length)continue;z.oT=G.t+.3;z.ox=(z.ox||0)+1;z.oA=G.t;castDe(z.x,z.y,()=>{for(const e of L){fxp({k:'raio',x:z.x,y:z.y,z:.9,X:e.x,Y:e.y,Z:.5,s:(e.x*3+e.y*7+z.ox*.31)%1,d:.24});hurtMob(e,z.c,z.mul*.5)}});say('raio')}}
/* ---------- 2b. Projétil Glacial: lento, atravessa tudo, deixa chão gelado e rebenta no fim ---------- */
const GLV=.3,NOVX=1.6;
{const s0=shoot;shoot=function(c,x,y,a,o){s0(c,x,y,a,o);if(c.k.glac&&!(o&&o.v)){const p=G.pr[G.pr.length-1];p.v*=GLV;p.l/=GLV;p.gx=x;p.gy=y}}}
function glacStep(p){if(p.l<=0){if(p.gf)return;p.gf=1;const c=p.c,r=1.6*Math.sqrt(c.ar||1),x=p.x-p.dx*.15,y=p.y-p.dy*.15;for(const e of near(x,y,r))hurtMob(e,c,p.mul*.8);fxp({k:'gelo',x,y,r,d:.5});say('bomgelo');return}if(Math.hypot(p.x-p.gx,p.y-p.gy)>=.9){p.gx=p.x;p.gy=p.y;poeChao(2,p.x,p.y,.75)}}
/* o Projétil Glacial em voo que apanha mais gente à volta */
function glacAlvo(r){let b=null,n=0;for(const p of G.pr)if(p.c&&!p.foe&&p.c.k.glac&&p.l>0){const q=near(p.x,p.y,r).length;if(q>n){n=q;b=p}}return b&&{p:b,n}}
{const c0=castInf;castInf=function(c,tx,ty,tg,mul){const h=G.h;let r;const q=c.id==='novagelo'&&!G.trg?glacAlvo(c.r):null;if(q&&q.n>=near(h.x,h.y,c.r).length){const x=h.x,y=h.y;h.x=q.p.x;h.y=q.p.y;try{r=c0(c,tx,ty,tg,(mul==null?1:mul)*NOVX)}finally{h.x=x;h.y=y}}else r=c0(c,tx,ty,tg,mul);if(!G.trg)orbeDispara(c,tx,ty);return r}}
const novaN=(c,n)=>{if(c.id!=='novagelo')return n;const q=glacAlvo(c.r);return q?Math.max(n,q.n*NOVX):n};
/* alternar: um Projétil no ar, e depois a Nova a partir dele */
{const v0=valeMec;valeMec=function(c,tg){let v=v0(c,tg);if(c.k.glac&&G.bar.some(b=>b.id==='novagelo'))v*=G.pr.some(p=>p.c&&!p.foe&&p.c.k.glac&&p.l>.35)?.25:G.bar.some(b=>b.id==='novagelo'&&!(G.h.cd.novagelo>0)&&Math.hypot(tg.x-G.h.x,tg.y-G.h.y)>b.r*.85)?2:1;return v}}
/* ---------- 2c. Estalo Elemental: gasta o congelamento, o choque ou o fogo do inimigo ---------- */
const ESTR=3.6,ailE=e=>e.frz>0?2:e.shk>0?3:e.ign>0?1:0,ailK=['','ign','frz','shk'];
const estN=(c,tg)=>{const a=ailE(tg);if(!a)return 0;let n=near(tg.x,tg.y,c.r).length;let m=0;for(const e of near(tg.x,tg.y,ESTR))if(e!==tg&&e[ailK[a]]>0&&++m<5)n+=.9;return n};
function poeEstalo(c,tx,ty,tg,mul){let t=tg&&!tg.dead&&ailE(tg)?tg:near(tx,ty,2.6,1).find(e=>ailE(e));if(!t)return;const el=ailE(t),K=ailK[el],T=c.d.reduce((a,b)=>a+b),d=[0,0,0,0,0];d[el]=T;const q={...c,_e:el,d,k:{...c.k,el}},L=[t,...near(t.x,t.y,ESTR,1).filter(e=>e!==t&&e[K]>0).slice(0,4)];
 L.forEach((e,i)=>{if(!(e[K]>0)&&i)return;e[K]=0;const x=e.x,y=e.y,r=c.r*(i?.75:1);for(const a of near(x,y,r))hurtMob(a,q,mul*(i?.5:1));fxp(el===2?{k:'gelo',x,y,r,d:.5}:{k:'expl',el,x,y,r,d:.45});if(i<3)fxp({k:'onda',x,y,r,c:ELC[el],d:.3})});G.shake=Math.max(G.shake,.15);say(el===2?'bomgelo':el===3?'raio':'boom');if(!G.trg)resto(el,t.x,t.y)}
