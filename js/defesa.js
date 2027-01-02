'use strict';
/* ===== DEFESA E DIFICULDADE =====
   1) escudo: o herói levanta a guarda quando vê o golpe chegar   2) arma de perto sem escudo: apara golpes
   3) atordoar tem dois níveis, leve e em cheio, para os dois lados   4) dificuldade Normal e Difícil
   Tudo corre dentro do passo e só mexe em G.h e nos monstros, para dar igual em todos os telemóveis do co-op.
   Campos do herói: gd guarda levantada · gdC até a poder levantar · gm quanto aguentou (1 = parte-se) · gA para onde · apT2 até poder aparar · sbH atordoamento acumulado */
const GDT=.5,GDL=1.5,APC=5,APD=3.5;
/* ---------- 1) guarda ---------- */
/* o que vem aí e chega já: devolve de onde vem, ou null */
function defVem(h,dg){let b=null,bd=9;for(const e of G.mobs){if(e.dead||!(e.wd>0)||e.wd>.3||e.b.pj&&!e.boss)continue;const d=Math.hypot(e.x-h.x,e.y-h.y);if(d<=e.r+.6&&d<bd&&(e.tg==null||e.tg===h||e.boss)){bd=d;b=[e.x,e.y]}}if(b)return b;
 for(const p of G.pr)if(p.foe){const X=h.x-p.x,Y=h.y-p.y,l=Math.hypot(X,Y);if(l<1.7&&l>.2&&(X*p.dx+Y*p.dy)/l>.85)return[p.x,p.y]}
 if(dg&&dg.l<.35&&dg.g&&dg.g.src)return[dg.g.src.x,dg.g.src.y];return null}
/* tempo entre guardas: quanto mais Bloqueio, mais depressa a volta a levantar */
const gdEsp=S=>4.2-1.9*Math.min(1,S.block/60);
function guardaPasso(dt,dg){const h=G.h,S=G.S;if(h.gm>0)h.gm=Math.max(0,h.gm-dt*.16);if(h.sbH>0)h.sbH=Math.max(0,h.sbH-dt*.1);if(!S.sh||h.form){h.gd=0;return false}
 if(h.gd>0){h.gd-=dt;h.dir=dirOf(Math.cos(h.gA),Math.sin(h.gA));return true}
 if(h.gdC>G.t||h.act)return false;const v=defVem(h,dg);if(!v)return false;h.gd=GDT;h.gdC=G.t+gdEsp(S);h.gA=Math.atan2(v[1]-h.y,v[0]-h.x);return true}
/* ---------- golpes que chegam ao herói: devolve quanto passa (0 a 1) ---------- */
function defHeroi(v,me,o){const h=G.h,S=G.S,g=S.g;
 if(h.gd>0){const q=o.area?.6:1;h.gm=(h.gm||0)+v*q/(S.life*GDL+S.es*.9+1);if((h.gdF||0)<G.t){h.gdF=G.t+.12;say('bloqueio');ftx(h.x,h.y,'Guarda','#dfe8ff');fxp({k:'corte',x:h.x,y:h.y,a:h.gA,r:.75,w:3,c:'#dfe8ff',d:.12})}if(g('fxBlockLife'))h.hp=Math.min(S.life,h.hp+S.life*g('fxBlockLife')/100);uqEv('bloq',me);
  if(h.gm>=1){h.gd=0;h.gm=0;h.gdC=G.t+6;fxp({k:'onda',x:h.x,y:h.y,r:1.1,c:'#c8d8ff',d:.35});if(!g('fxNoStn')){h.stn=Math.max(h.stn||0,.6);h.stc=4}ftx(h.x,h.y,'Guarda quebrada','#ffb84a',1)}return 1-q}
 /* aparar: só golpes de perto, um de cada vez, e nunca os de chefe com aviso no chão */
 if(S.wg==='m'&&!S.sh&&!h.form&&me&&!me.dead&&!o.area&&!o.ex&&!(h.stn>0)&&!((h.apT2||0)>G.t)&&o.src){const d=Math.hypot(me.x-h.x,me.y-h.y);if(d<=me.r+1){h.apT2=G.t+(G.H.c==='duelista'?APD:APC);h.dir=dirOf(me.x-h.x,me.y-h.y);say('bloqueio');ftx(h.x,h.y,'Aparou','#ffe8b0');fxp({k:'corte',x:lerp(h.x,me.x,.5),y:lerp(h.y,me.y,.5),a:Math.atan2(me.y-h.y,me.x-h.x),r:.8,w:3,c:'#ffe8b0',d:.18});burst(lerp(h.x,me.x,.5),lerp(h.y,me.y,.5),'#ffe8b0',5,.6);me.sb+=me.boss?.12:me.rar===2?.2:.35;me.cd=Math.max(me.cd,.7);if(!me.boss)atLeve(me,.5);uqEv('bloq',me);return 0}}
 return 1}
/* ---------- 3) atordoar ---------- */
/* leve: interrompe o que o monstro está a fazer, por um instante. Os chefes não sentem */
function atLeve(e,t){if(e.boss||e.sA||e.imo||e.stn>0||(e.alT||0)>G.t)return;e.alT=G.t+1.6;e.lev=t;e.wd=0;e.atk=0;if(e.cv||e.gu>0)iaLarga(e);e.fj=0;e.fm=null;e.pz=0}
/* um golpe que tira 30% da Vida de uma vez atordoa de leve; o "Atordoamento" da peça ou do suporte ajuda. Os Raros aguentam o dobro */
function atGolpe(e,T,c){if(!e.boss&&T*c.stun*(e.aR||1)/e.mhp>=(e.rar===2?.16:.3))atLeve(e,.28)}
/* o herói também acumula: golpes fortes seguidos acabam por o atordoar em cheio */
function atHeroi(v){const h=G.h,S=G.S;if(S.g('fxNoStn')||v<S.stT*.25||!(h.hp>0)||h.act&&h.act.c.k.k==='leap')return;h.sbH=(h.sbH||0)+Math.min(.6,v/S.stT*.4);if(h.sbH<1||h.stc2>G.t)return;h.sbH=0;h.stc2=G.t+9;h.stn=Math.max(h.stn||0,.9);h.stc=4;h.gd=0;ftx(h.x,h.y,'Atordoado em cheio','#ff9a3a',1);fxp({k:'onda',x:h.x,y:h.y,r:1,c:'#ffb84a',d:.35})}
/* ---------- 4) dificuldade ---------- */
const DFN=[['Normal','#e8dcc4'],['Difícil','#ff7a4a']],DFP={rar:30,xp:20};
/* quanto aperta: a campanha no Normal sobe até ao nível 18; o Difícil vale em todo o lado e soma-se ao resto */
function dfMul(d,df){const r={hp:1,dm:1,bh:1};if(!d)return r;const l=d.l||1,f=df==null?d.df:df,cp=/^d\d/.test(d.id||'')&&!d.no;if(cp){const k=clamp((l-4)/14,0,1);r.hp*=1+.1*k;r.dm*=1+.2*k}if(f){const k=clamp(l/15,.4,1);/* depois da campanha os heróis já aguentam mais, por isso aperta mais */r.hp*=1+(cp?.4:.6)*k;r.dm*=1+(cp?.4:.75)*k;r.bh*=1.15}return r}
function dfMonta(def,o,at){const m=dfMul(def);o.hp*=m.hp;o.dm*=m.dm;o.bh*=m.bh;if(def.df){o.rar+=DFP.rar;at.xp=(at.xp||0)+DFP.xp}}
/* vitórias no Difícil, para os Desafios */
{const f0=pgFim;pgFim=function(d,R){f0(d,R);if(d.df&&R.win){cnt('df');if(d.id==='d16')cnt('dfS')}}}
function dfHTML(){const f=A.cfg.df?1:0;return`<h3>Modo</h3><div class="seg">${DFN.map(([n],i)=>`<button class="${f===i?'on':''}" data-a="df" data-v="${i}">${n}</button>`).join('')}</div><p style="margin:6px 0 0">${f?`Os monstros têm mais Vida e batem mais. Em troca, <b style="color:#ffe08a">+${DFP.rar}% de Raridade e +${DFP.xp}% de experiência</b>.`:'A forma normal de jogar. No Difícil há mais loot e mais experiência.'} Podes mudar sempre que entras.</p>`}
CHL.push(['df1','Pelo Caminho Mais Duro','Vence 10 dungeons no Difícil',()=>A.st.df||0,10,{o:['exal',3]}],['df2','Sem Misericórdia','Vence o Soberano de Cinza no Difícil',()=>A.st.dfS||0,1,{o:['divino',1]}],['df3','Feito de Ferro','Vence 100 dungeons no Difícil',()=>A.st.df||0,100,{o:['divino',3]}]);
