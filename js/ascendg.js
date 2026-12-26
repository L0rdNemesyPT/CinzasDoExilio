'use strict';
/* ===== EFEITOS DAS ASCENDÊNCIAS NOVAS DENTRO DA DUNGEON ===== */
/* o golpe que serve de medida: a habilidade de dano mais forte da barra */
const ascGolpe=()=>{let b=null;for(const c of G.bar)if(c.k.c&&!c.k.buff&&(!b||c.dps>b.dps))b=c;return b||G.basic};
/* p% do dano por segundo dela, dito em golpes; o teto trava as habilidades de muitos toques */
const ascBate=(L,c,p)=>{const n=clamp((c.dps||0)/Math.max(1,c.hit*(1+c.crit/100*(c.cm-1))),.5,14);for(const e of L)if(!e.dead)hurtMob(e,c,n*p/100,{tr:1})};
/* golpe da Arma Viva e do Urso Espírito */
const ascPet=P=>{const c=ascGolpe();return Math.min(c.dps||0,14*c.hit*(1+c.crit/100*(c.cm-1))/Math.max(.3,c.time))*G.S.g(P.asc)/100*P.cd};
function ascStep(dt){const h=G.h,g=G.S.g,tg=h.tg;if(!tg||tg.dead||Math.hypot(tg.x-h.x,tg.y-h.y)>8||G.over)return;const T=h.asT||(h.asT={c:1.5,m:1.5,t:2});
 if(g('fxCanhao')&&(T.c-=dt)<=0){let b=null,n=0;for(const e of near(h.x,h.y,7)){if(!e.aw&&e!==tg)continue;const q=near(e.x,e.y,2.1).length+(e.rar>=2?2:0);if(q>n){n=q;b=e}}if(b){T.c=5;const c=ascGolpe(),x=b.x,y=b.y,p=g('fxCanhao');fxp({k:'bala',x,y,d:.45});G.zn.push({k:'eco',t:0,dur:.42,fn:()=>{ascBate(near(x,y,2.1),c,p);fxp({k:'expl',el:1,x,y,r:2.1,d:.45});G.shake=Math.max(G.shake,.18);say('golpe')}})}}
 if(g('fxManada')&&(T.m-=dt)<=0){T.m=5;const c=ascGolpe(),d=Math.hypot(tg.x-h.x,tg.y-h.y)||1,a=(tg.x-h.x)/d,b=(tg.y-h.y)/d,x=h.x-a*1.5,y=h.y-b*1.5,L=8.5,p=g('fxManada');fxp({k:'manada',x,y,a,b,L,d:.8});
  G.zn.push({k:'eco',t:0,dur:.3,fn:()=>{ascBate(G.mobs.filter(e=>{const X=e.x-x,Y=e.y-y,l=X*a+Y*b;return!e.dead&&l>0&&l<L&&Math.abs(X*b-Y*a)<1.3+e.sz*.5&&los(h.x,h.y,e.x,e.y)}),c,p);say('golpe')}})}
 if(g('fxTempo')&&(T.t-=dt)<=0){const N=near(h.x,h.y,7).filter(e=>!e.gate);if(tg.rar>=2||N.length>=4){T.t=12;const s=g('fxTempo');for(const e of N)e.frz=Math.max(e.frz||0,e.boss?s/2:s);ftx(h.x,h.y,'O TEMPO PAROU','#ffe0a0',1);fxp({k:'relogio',x:h.x,y:h.y,r:7,d:Math.min(1.6,s)});say('magia')}}}
/* cada vez que usa uma habilidade de dano */
function ascUso(c,tg){const h=G.h,g=G.S.g;if(c.cd&&!c.gu&&g('fxRec')&&Math.random()*100<g('fxRec')){h.cd[c.id]=.15;ftx(h.x,h.y,'Outra vez','#ffe0a0')}
 if(g('fxSino')&&c.k.c&&(h.sino=(h.sino||0)+1)>=5){h.sino=0;const x=tg.x,y=tg.y,p=g('fxSino'),m=ascGolpe();fxp({k:'sino',x,y,d:.7});G.zn.push({k:'eco',t:0,dur:.3,fn:()=>{ascBate(near(x,y,2.4),m,p);fxp({k:'onda',x,y,r:2.4,c:'#ffe9a8',d:.4});say('golpe')}})}}
/* acerto e morte com a maldição da Dona da Tumba */
const ascAcerto=e=>{const v=G.S.g('fxCur');if(v&&!(e.cur>v)){if(!(e.cur>0))e.cuk='ruina';e.cur=v}};
function ascMorte(e){const v=G.S.g('fxCurX');if(!v||!(e.cur>0)||e.gate||(G.curT||0)>G.t)return;G.curT=G.t+.12;const x=e.x,y=e.y,d=Math.min(e.mhp,XV())*v/100;G.zn.push({k:'eco',t:0,dur:.12,fn:()=>{const c=rawC([0,0,0,0,d]);for(const q of near(x,y,2.1))hurtMob(q,c);fxp({k:'expl',el:4,x,y,r:2.1,d:.4})}})}
/* um monstro gigante não pode rebentar o sítio inteiro */
const XV=()=>MHP(G.L)*12*G.o.hp;
