'use strict';
/* ===== COMBINAÇÕES ENTRE HABILIDADES: MOTOR =====
   1. Muralha de Chamas: os teus projéteis que a atravessam ganham dano de Fogo; com uma Infusão de Raio, também de Raio.
   2. Flecha Para-Raios: fica cravada no chão; os raios em cadeia podem saltar para ela e ela descarrega à volta.
   3. Chão gelado e chão em choque: ficam depois de certas habilidades (marca `so`) e afetam os inimigos que lá passam.
   Quem não usa nada disto tem a luta de sempre: sem estas zonas, nenhuma conta muda e não se gasta sorte. */
const MURF=.25,MURX=.5,VARM=10,VARD=20,VARN=8,VARB=.65,SOLD=4,SOLM=8;
/* ---------- 1. Muralha de Chamas ---------- */
const eMuro=z=>z.k==='fogo'&&z.c&&z.c.id==='chamas'&&z.t<z.dur;
/* dano que o projétil ganha: uma parte do da Muralha, até metade do que ele já tinha */
function muroPr(p,L){if(p.fd||!p.c||!p.c.d)return;for(const z of L)if(Math.hypot(z.x-p.x,z.y-p.y)<z.r){const T=z.c.d.reduce((a,b)=>a+b),v=Math.min(T*MURF,p.c.d.reduce((a,b)=>a+b)*MURX),d=[...p.c.d];if(!(v>0))return;elC(p.c);d[1]+=v;if(z.inf)d[3]+=v;p.fd=d;p.fdR=z.inf?1:0;return}}
/* só enquanto este projétil acerta é que a habilidade leva o dano a mais: as cargas e o resto continuam a ser as dela */
{const p0=projHit;projHit=function(p,e){if(!p.fd)return p0(p,e);const c=p.c,d=c.d;c.d=p.fd;try{return p0(p,e)}finally{c.d=d}}}
/* ---------- 2. Flecha Para-Raios ---------- */
const varas=()=>G.zn.filter(z=>z.k==='vara'&&z.t<z.dur);
function poeVara(c,x,y,mul){const L=varas();if(L.length>=VARM)L[0].t=1e9;G.zn.push({k:'vara',x,y,r:c.r,t:0,dur:VARD,mul,c,n:0,b:.3,m:1,rd:0});say('flecha')}
const varaOK=z=>z.k==='vara'&&z.t<z.dur&&!z.b&&z.t>=z.rd&&z.n<VARN;
/* para onde salta o raio: primeiro uma flecha pronta com inimigos ao pé, depois o inimigo mais perto */
function raioAlvo(x,y,R,e,hs){let b=null,bd=R;for(const z of G.zn)if(varaOK(z)&&!(hs&&hs.has(z))){const d=Math.hypot(z.x-x,z.y-y);if(d<=bd&&near(z.x,z.y,z.r).length){b=z;bd=d}}return b||near(x,y,R,1).find(q=>q!==e&&!(hs&&hs.has(q)))}
/* a Flecha Relâmpago fá-la descarregar quase logo */
function carregaVara(z,c){z.n++;z.m=VARB;z.b=z.t+(c.id==='flecharaio'?.1:.3)}
function varaStep(z){if(!z.b||z.t<z.b)return;z.b=0;z.rd=z.t+.4;z.at=z.t;const m=z.mul*z.m;castDe(z.x,z.y,()=>{for(const e of near(z.x,z.y,z.r))hurtMob(e,z.c,m)});fxp({k:'onda',x:z.x,y:z.y,r:z.r,c:'#ffe45a',d:.3});if(z.m<1)for(let i=0;i<4;i++){const a=i*1.571+z.n*.7+z.x;fxp({k:'raio',x:z.x,y:z.y,z:.9,X:z.x+Math.cos(a)*z.r*.9,Y:z.y+Math.sin(a)*z.r*.9,Z:.2,s:(i*.31+z.n*.17+z.x*.1)%1,d:.2})}else fxp({k:'expl',el:3,x:z.x,y:z.y,r:z.r*.8,d:.3});fxp({k:'raio',x:z.x,y:z.y,z:z.m<1?1.6:4.5,X:z.x,Y:z.y,Z:.2,s:(z.x*7+z.y*3+z.n*.37)%1,d:.25});say('raio');if(z.n>=VARN)z.t=1e9}
/* ---------- 3. chão gelado (2) e chão em choque (3) ---------- */
function poeChao(el,x,y,r){if(!walk(x,y))return;const L=G.zn.filter(z=>z.k==='solo'&&z.el===el&&z.t<z.dur),q=L.find(z=>Math.hypot(z.x-x,z.y-y)<.8);if(q){q.t=Math.min(q.t,.3);q.r=Math.max(q.r,r);return}if(L.length>=SOLM)L[0].t=1e9;G.zn.push({k:'solo',el,x,y,r,t:0,dur:SOLD,nx:.1})}
function soloStep(z){if(z.t<z.nx||z.t>=z.dur)return;z.nx+=.2;for(const e of near(z.x,z.y,z.r)){if(e.imu>0)continue;if(z.el===2){e.chV=e.chl>0?Math.max(e.chV||0,.25):.25;e.chl=Math.max(e.chl||0,.4)}else{const v=e.boss?.12:.2;e.shkV=e.shk>0?Math.max(e.shkV||0,v):v;e.shk=Math.max(e.shk||0,.4)}}}
/* habilidades que o deixam logo onde batem; as que caem, explodem ou são projéteis tratam disso ao acertar */
{const c0=castInf;castInf=function(c,tx,ty,tg,mul){const r=c0(c,tx,ty,tg,mul),k=c.k;if(k.so&&!G.trg){const h=G.h;if(k.k==='feixe'){const a=Math.atan2(ty-h.y,tx-h.x);for(let l=1;l<k.rng;l+=1.5)poeChao(k.so,h.x+Math.cos(a)*l,h.y+Math.sin(a)*l,.95)}else if(k.k==='dash'||k.k==='nova')poeChao(k.so,h.x,h.y,c.r*.9);else if(k.k==='slam')poeChao(k.so,h.x+(tx-h.x)*.6,h.y+(ty-h.y)*.6,c.r*.85)}return r}}
/* ---------- escolha automática: montar o combo e aproveitá-lo ---------- */
{const v0=valeMec;valeMec=function(c,tg){let v=v0(c,tg);const k=c.k;if(c.id==='chamas'&&G.bar.some(b=>b.k.k==='proj'&&b.k.c))v*=1.3;else if(k.k==='proj'&&G.zn.some(z=>eMuro(z)&&Math.hypot(z.x-tg.x,z.y-tg.y)<z.r+.6))v*=1.2;
 if((k.raios||k.k==='arcl')){let n=0;for(const z of G.zn)if(varaOK(z)&&Math.hypot(z.x-tg.x,z.y-tg.y)<3.4)n++;if(n)v*=1+.45*Math.min(3,n)}return v}}
/* quantas flechas valem a pena ao pé deste alvo */
function valeVara(c,tg,nT){const n=nT(c.r);if(!G.bar.some(b=>b.k.raios||b.k.k==='arcl'))return n;let q=0;for(const z of G.zn)if(z.k==='vara'&&z.t<z.dur&&z.n<VARN-1&&Math.hypot(z.x-tg.x,z.y-tg.y)<3.2)q++;return q<(tg.rar>=2?5:nT(3)>=4?2:0)?n+3:n*.35}
