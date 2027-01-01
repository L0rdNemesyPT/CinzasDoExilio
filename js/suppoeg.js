'use strict';
/* ===== SUPORTES À MANEIRA DO POE2: MOTOR ===== */
/* este inimigo tem esta maldição? (só com Duas Bocas é que pode ter duas) */
const temC=(e,q)=>e.cur>0&&(e.cuk||'ruina')===q||e.cu2>0&&e.ck2===q;
function poeMald(e,c){const k=c.k,d=c.dur*(k.cu==='tempo'?1.3:1);if(c.cuD&&e.cur>0&&e.cuk!==k.cu){e.cu2=d;e.ck2=k.cu;e.cuE=Math.max(e.cuE||1,1+(c.cuE||0)/100)}else if(e.cur>0&&e.cuk!==k.cu&&G.bar.some(b=>b.cuD&&b.k.cu===e.cuk)){e.cu2=e.cur;e.ck2=e.cuk;e.cur=d;e.cuk=k.cu;e.cuE=Math.max(e.cuE||1,1+(c.cuE||0)/100)}else{e.cur=d;e.cuk=k.cu;e.cuE=1+(c.cuE||0)/100}e.cuS=c.cuS?1:0;if(c.cuB){e.cuB=c.cuB*(1+.05*c.gl);e.cuT=G.t+2}}
/* ---------- o que os suportes dão em cada uso ---------- */
function supUso(c){const h=G.h;if(G.trg)return 1;let m=1;if(c.cmA&&h.cmU){m*=1+h.cmU*c.cmA/100;h.cmU=0}
 if(c.anc&&!((h.anT||0)>G.t)){h.anT=G.t+5;m*=1+c.anc/100;fxp({k:'onda',x:h.x,y:h.y,r:1.5,c:'#ffd0a0',d:.35})}
 if(c.est)m*=1+Math.min(6,Math.floor(h.esT||0))*c.est/100;
 const el=elC(c);if(!c.k.buff){const q=h.elT||(h.elT={});if(c.riT){let n=0;for(const i in q)if(+i!==el&&q[i]>G.t)n++;m*=1+n*c.riT/100}q[el]=G.t+8}
 if(c.inR&&c.k.infG&&!((h.inD||0)>G.t)){h.inD=G.t+2;const f=h.inf||(h.inf={});f[c.k.infG]=Math.min(INFM+G.S.g('infM'),(f[c.k.infG]||0)+1);h.infT=h.infT||{};h.infT[c.k.infG]=INFD}
 return m}
/* Selos e Refrão da Torre: o feitiço volta a sair sozinho */
function supRepete(c,tx,ty,tg,mul,o){if(G.trg&&!o)return;const h=G.h,vai=(t,m)=>G.zn.push({k:'eco',t:0,dur:t,fn:()=>castDe((o||G.h).x,(o||G.h).y,()=>{const e=tg&&!tg.dead?tg:near(tx,ty,3,1)[0];cast0(c,e?e.x:tx,e?e.y:ty,e||tg,mul*m)})});
 if(c.sel){const s=h.selo||(h.selo={}),n=Math.floor(s[c.id]||0);if(n){s[c.id]=0;for(let i=1;i<=n;i++)vai(.13*i,c.sel/100)}}
 if(c.ec3)for(let i=1;i<4;i++)vai(.17*i,c.ec3/100)}
/* ---------- em cada golpe ---------- */
function supGolpe(e,c){const h=G.h;if(e.frX){e.frX=0;e.frz=0}
 if(c.nvs&&!((h.nvT||0)>G.t)){h.nvT=G.t+1;const x=e.x,y=e.y,v=rawC([c.hit*c.nvs/100,0,0,0,0],{crit:c.crit,cm:c.cm});G.zn.push({k:'eco',t:0,dur:.08,fn:()=>{for(const q of near(x,y,2.1))hurtMob(q,v);fxp({k:'onda',x,y,r:2.1,c:'#e02a3a',d:.4});if(A.cfg.sg)bleed(x,y,.4,'r',8,null)}})}}
/* ---------- mortes: a maldição salta, os lacaios comem ---------- */
function supMorte(e){const h=G.h;if(e.cur>0&&e.cuS){let n=0;for(const q of near(e.x,e.y,3)){if(q.dead||q.cur>0||n>5)continue;n++;q.cur=Math.max(3,e.cur);q.cuk=e.cuk;q.cuE=e.cuE;q.cuS=1}if(n)fxp({k:'onda',x:e.x,y:e.y,r:3,c:'#c57aff',d:.4})}
 if(Object.values(G.S.la).some(l=>l.lH)){h.fmN=(h.fmT>G.t?h.fmN||0:0)+1;h.fmT=G.t+10}}
/* ---------- lacaios ---------- */
function lacFogo(g,L,dt){if((g.fgT=(g.fgT||0)-dt)>0||g.dead)return;g.fgT=.6;const v=G.S.minD*.28*L.lF/100*(1+(G.S.g('fireP')+G.S.g('eleP'))/200);for(const e of near(g.x,g.y,1.15))hurtMob(e,rawC([0,v,0,0,0],{ign:10,gd:1}))}
function lacCai(g,p=1){const L=G.S.la[g.a||(!g.k?'guardioes':'')];if(!L||!L.lX||G.over)return;const x=g.x,y=g.y,v=G.S.minD*4*p*L.lX/100*(1+(G.S.g('fireP')+G.S.g('eleP'))/200);G.zn.push({k:'eco',t:0,dur:.05,fn:()=>{for(const e of near(x,y,2.2))hurtMob(e,rawC([0,v,0,0,0],{ign:40,gd:1}));fxp({k:'expl',el:1,x,y,r:2.2,d:.45});say('boom')}})}
/* ---------- a cada passo ---------- */
function supStep(dt){const h=G.h;h.esT=h.roll?0:(h.esT||0)+dt;for(const c of G.bar)if(c.sel){const s=h.selo||(h.selo={});s[c.id]=Math.min(3,(s[c.id]||0)+dt/2)}
 if((h.cbTk=(h.cbTk||0)-dt)<=0){h.cbTk=.2;for(const e of G.mobs)if(e.cuB&&e.cuT<=G.t){const f=e.cuB;e.cuB=0;if(e.dead||!(e.cur>0))continue;const g=G.S.g,v=rawC([0,0,0,0,WD(G.H.lv)*2.2*f/100*(1+(g('chaosP')+g('spP')+g('dmgP'))/100)],{gd:0});for(const q of near(e.x,e.y,1.9))hurtMob(q,v);fxp({k:'expl',el:4,x:e.x,y:e.y,r:1.9,d:.4});say('boom')}}}
/* peso no dano por segundo que o jogo mostra e usa para comparar */
function dpsSup(H,k,o){let m=1;const B=H.bar.filter(Boolean).map(b=>SK[b.id]);if(o.cmA)m*=1+o.cmA*2/100;if(o.caG)m*=1+o.caG/100*.3;if(o.caT)m*=1+o.caT/100*.12;if(o.inX)m*=B.some(b=>b.infG&&(k.infC||[]).includes(b.infG))?1+o.inX/100*.4:1;if(o.inK)m*=B.some(b=>b.infG)?1+o.inK*2.5/100:1;if(o.gaX)m*=B.some(b=>b.c&&(b.el===1||b.conv&&b.conv[0]))?1+o.gaX/100*.3:1;if(o.gaR)m*=1+o.gaR/100*.4;if(o.tmx)m*=1+o.tmx;if(o.riT)m*=1+Math.min(3,new Set(B.filter(b=>b.c).map(elSk)).size-1)*o.riT/100;if(o.anc)m*=1+o.anc/100*Math.min(1,Math.max(o.time,o.cd||0)/5+.05);if(o.est)m*=1+o.est*4.5/100;if(o.sel)m*=1+Math.min(3,Math.max(o.time,o.cd||0)/2)*o.sel/100;if(o.ec3)m*=1+3*o.ec3/100;if(o.cir)m*=.6;if(o.pob&&(o.d[0]+o.d[4]>0&&o.pois>0||B.some(b=>b!==k&&b.pois>20)))m*=1+o.pob*2.5/100;if(o.nvs)m*=1+o.nvs/100*Math.min(1,Math.max(o.time,o.cd||0));if(o.frC)m*=1+o.frC/100*(o.d[2]>0||B.some(b=>b!==k&&(b.el===2||b.conv&&b.conv[1]))?.22:.03);if(o.glr)m*=1+o.glr/100*.8;return m}
