'use strict';
/* ===== ÚNICOS À MANEIRA DO POE2: MOTOR ===== */
/* chaves que não se multiplicam (contam-se em inteiros ou são regras) */
const uInt=k=>/^(fx|k_|kv_|tg|gem|es[VZD]$)/.test(k)||['proj','chain','pierce','minN','petN','cbG','infM'].includes(k);
/* efeitos ligados e habilidades próprias, vistos uma vez por mudança de atributos */
function uqLiga(H,S){const g=S.g,U={};for(const k in UFX)if(g(k))U[k]=g(k);G.uqD=Object.keys(U).length?U:null;const L=[];for(const k of TGK)if(g(k)>0){const d=TGD[k],c=uqC(H,S,d.s);c.uq=1;L.push({k,...d,c,v:d.e==='andar'?100:g(k)})}G.uqT=L;const q=G.h.uqT||(G.h.uqT={});for(const t of L)if(!(t.k in q))q[t.k]=0}
/* a habilidade de um Único acompanha o nível do herói */
function uqC(H,S,id){return skCalc({...H,sk:{...H.sk,[id]:gemLv(H.lv)},skq:{}},S,id,[])}
function uqEv(ev,e){const L=G.uqT;if(!L||!L.length||G.trg||G.over)return;const h=G.h;for(const t of L){if(t.e!==ev||h.uqT[t.k]>G.t||Math.random()*100>=t.v)continue;let q=e&&!e.dead?e:h.tg&&!h.tg.dead&&Math.hypot(h.tg.x-h.x,h.tg.y-h.y)<7?h.tg:near(h.x,h.y,7,1).find(e=>los(h.x,h.y,e.x,e.y));if(!q||t.s==='desespero'&&q.cur>0)continue;h.uqT[t.k]=G.t+t.cd;G.zn.push({k:'eco',t:0,dur:.02,fn:()=>castDe(G.h.x,G.h.y,()=>{const w=q.dead?near(q.x,q.y,4,1)[0]:q;if(!w)return;if(t.c.k.k==='curse')poeMaldU(t.c,w);else cast0(t.c,w.x,w.y,w,t.m)})});if((h.uqF||0)<G.t){h.uqF=G.t+.5;fxp({k:'onda',x:h.x,y:h.y,r:.9,c:SK[t.s].ic?SK[t.s].ic[1]:'#ffb84a',d:.3})}}}
function poeMaldU(c,w){for(const e of near(w.x,w.y,c.r||2.2))if(!e.dead&&!(e.cur>0))poeMald(e,c);fxp({k:'onda',x:w.x,y:w.y,r:c.r||2.2,c:'#c57aff',d:.4})}
/* dano que depende do alvo ou do estado do herói */
function danoUq(e,c){const U=G.uqD;if(!U)return 1;const h=G.h;let m=1;const p=(k,ok)=>{if(U[k]&&ok)m*=1+U[k]*(ok===true?1:ok)/100};
 const psn=!!(e.psn&&e.psn.length),bld=e.bld>0,ign=e.ign>0,fr=e.frz>0||e.chl>0,shk=e.shk>0;p('fxPsnD',psn);p('fxBldD',bld);p('fxIgnD',ign);p('fxFrzD',fr);p('fxShkD',shk);p('fxCurD',e.cur>0);if(U.fxAilD)p('fxAilD',psn+bld+ign+fr+shk);p('fxBossD',e.rar>=2||!!e.boss);
 if(U.fxFarD||U.fxNearD){const d=Math.hypot(e.x-h.x,e.y-h.y)-(e.sz||0)*.4;p('fxFarD',d>3.4);p('fxNearD',d<2.2)}if(U.fxSoloD)p('fxSoloD',near(e.x,e.y,2.4).length<2);if(U.fxMobD)p('fxMobD',Math.min(8,near(h.x,h.y,4).length));
 if(U.fxFirstD&&!e.uqP){e.uqP=1;p('fxFirstD',true)}p('fxFulD',h.hp>G.S.life*.9);p('fxMpD',h.mp>G.S.mana*.7);if(U.fxCgD)p('fxCgD',h.cg.p+h.cg.f+h.cg.r);if(U.fxMinD)p('fxMinD',uqLac());if(U.fxComD)p('fxComD',Math.max(h.cmb||0,h.uqCb||0));if(U.fxInfD){let n=0;for(const i in h.inf||{})n+=h.inf[i]>0?h.inf[i]:0;p('fxInfD',n)}if(U.fxCrAc)p('fxCrAc',h.uqCT>G.t?h.uqCN:0);p('fxAltD',!!h.uqAl);return m}
const uqLac=()=>Math.min(8,G.gd.filter(g=>(g.k==='pet'||!g.k)&&!g.dead&&!(g.rv>0)).length);
function uqHit(e,c){if(!c.uq&&!G.trg)uqEv('golpe',e)}
function uqCrit(e,c){if(c.uq||G.trg)return;const h=G.h,g=G.S.g;if(g('fxCrAc')){h.uqCN=Math.min(6,(h.uqCT>G.t?h.uqCN:0)+1);h.uqCT=G.t+5}if(!((h.uqCc||0)>G.t)){h.uqCc=G.t+.35;if(g('fxCrCg')&&Math.random()*100<g('fxCrCg'))maisCg('p');if(g('fxRagC'))maisFuria(g('fxRagC'))}uqEv('crit',e)}
function uqMorte(e){const h=G.h,g=G.S.g;if(e.gate)return;if(g('fxKcd'))for(const k in h.cd)h.cd[k]-=g('fxKcd');if(g('fxKcg')&&Math.random()*100<g('fxKcg'))maisCg(pick(['p','f','r']));if(g('fxIgS')&&e.ign>0){let n=0;for(const q of near(e.x,e.y,2.3)){if(q.dead||n++>5)continue;if(!(q.ign>0)||q.ignV<e.ignV)q.ignV=e.ignV;q.ign=3}if(n)fxp({k:'onda',x:e.x,y:e.y,r:2.3,c:'#ff8a3a',d:.35})}uqEv('morte',near(e.x,e.y,5,1)[0])}
function uqUso(c){const h=G.h;if(c.k.buff)return;h.uqAl=h.uqUl&&h.uqUl!==c.id?1:0;h.uqUl=c.id;h.uqCb=h.cmb||0;if(c.k.tp==='s')uqEv('feit',h.tg)}
function uqFrasco(){const h=G.h,v=G.S.g('fxFlGr');if(v){h.grd=Math.max(h.grd||0,G.S.life*v/100);h.grT=Math.max(h.grT||0,5)}uqEv('frasc')}
function uqStep(dt){const h=G.h,g=G.S.g;if(G.over)return;if((h.uqS=(h.uqS||0)-dt)>0)return;h.uqS=.3;const fr=g('fxFrio'),ar=g('fxArde'),ex=g('fxExpA'),dr=g('fxDren');const an=G.uqT&&G.uqT.some(t=>t.e==='andar');if(!(fr||ar||ex||dr||an))return;const L=near(h.x,h.y,3.6);
 if(fr)for(const e of L){e.chl=Math.max(e.chl||0,.6);e.chV=Math.max(e.chV||0,.25)}if(ex)for(const e of L)expoe(e,{});if(ar){const v=rawC([0,WD(G.H.lv)*.11*ar/100*(1+(g('fireP')+g('eleP')+g('dmgP'))/100),0,0,0],{gd:0,ign:0});for(const e of L)if(!e.imo)hurtMob(e,v)}
 if(dr&&h.tg&&!h.tg.dead&&h.hp>G.S.life*.35)h.hp-=G.S.life*dr/100*.3;if(an&&h.mt>0)uqEv('andar')}
/* ---------- peso no dano por segundo que o jogo mostra e usa para comparar ---------- */
function dpsUq(H,S,k,o){const g=S.g;let m=1;if(!S.uqN)return 1;const B=S.uqB||(S.uqB=H.bar.filter(Boolean).map(b=>SK[b.id])),el=i=>o.d[i]>0||B.some(b=>b.c&&elSk(b)===i);
 for(const q in UFX){const v=g(q);if(!v)continue;let w=UFX[q][1];if(q==='fxPsnD')w=o.pois>15?w:.08;else if(q==='fxBldD')w=o.bleed>15?w:.08;else if(q==='fxIgnD')w=o.ign>15||el(1)?w:.05;else if(q==='fxFrzD')w=el(2)||g('fxFrio')?w:.05;else if(q==='fxShkD')w=el(3)?w:.05;else if(q==='fxCurD')w=B.some(b=>b.k==='curse')||g('tgCriMal')?w:.03;else if(q==='fxAilD')w=(o.pois>15?.8:0)+(o.bleed>15?.7:0)+(el(1)?.7:0)+(el(2)?.8:0)+(el(3)?.6:0);
  else if(q==='fxFarD')w=k.rng>=4?.6:.05;else if(q==='fxNearD')w=k.rng>=4?.12:.7;else if(q==='fxCgD')w=B.some(b=>b.cg)||g('fxKcg')||g('fxCrCg')?2.4:.5;else if(q==='fxMinD')w=Math.min(8,S.minN+S.pets.length);else if(q==='fxComD')w=B.some(b=>b.cmb)?4:0;else if(q==='fxInfD')w=B.some(b=>b.infG)?2:0;else if(q==='fxCrAc')w=6*Math.min(1,o.crit/100*1.6);else if(q==='fxAltD')w=B.filter(b=>!b.buff).length>1?.4:0;m*=1+v*w/100}
 if(k.c)m*=1+(g('fxExpA')*8+g('fxKcg')*.3+g('fxCrCg')*.4+g('fxIgS')*(el(1)?4:0)+g('fxPsS')*(o.pois>15?5:0)+(o.cd?g('fxKcd')*12:0))/100;return m}
/* dano das habilidades que os Únicos lançam sozinhos e do fogo à volta */
function dpsTg(H,S){const g=S.g;let t=0;if(!S.uqN)return 0;for(const k of TGK){const v=g(k);if(!(v>0))continue;const d=TGD[k],c=uqC(H,S,d.s),sp=S.wg==='s',cr=(S.wp?S.wp.cr:5)*(1+g('crit')/100),ev={crit:Math.min(1.6,2*cr/100),golpe:2,morte:.7,feit:sp?1.1:.1,bloq:S.block/100*.9,apan:.7,andar:1,frasc:.06,rolar:.12}[d.e],r=Math.min(1/d.cd,ev*(d.e==='andar'?.4:v/100));t+=c.dps*Math.max(c.time,c.cd||0)*r*d.m*.8}
 const a=g('fxArde');if(a)t+=WD(H.lv)*.11*a/100*(1+(g('fireP')+g('eleP')+g('dmgP'))/100)/.3*1.5;return t}
