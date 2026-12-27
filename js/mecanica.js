'use strict';
/* ===== MECÂNICAS DO POE2 LIGADAS AOS ATRIBUTOS =====
   Fúria, Glória, Exposição, Decomposição, Infusões, Guarda e gritos que fortalecem ataques.
   Marcas nas habilidades: rgi (Fúria por golpe) · gl (Glória que gasta) · xp (aplica Exposição)
   · infG (elemento da Infusão que deixa) · infC (elementos que consome). */
const INFN=['','Fogo','Gelo','Raio'],FURM=30,INFM=3,INFD=20,INFP=35,GRITP=30;
Object.assign(SK,{
 martelod:{n:'Martelo dos Deuses',tp:'m',k:'slam',c:7.5,t:1.5,mana:18,cd:2,gl:40,rng:2.6,r:3.1,stun:2.5,ic:['quake','#ffd84a'],lv:20,d:'Precisa de 40 de Glória. Um martelo enorme cai do céu e esmaga tudo à volta do alvo.'},
 estandarte:{n:'Estandarte de Guerra',tp:'s',k:'estand',t:.5,mana:10,cd:2,dur:12,buff:1,gl:30,ic:['cry','#ff5a4a'],lv:14,d:'Precisa de 30 de Glória. Enquanto estás perto do estandarte, tu e os teus aliados causam mais 20% de dano e os teus ataques são 12% mais rápidos. Dura 12 segundos.'}});
QKT.estand={dur:1.5};
for(const[k,o]of Object.entries({rodopio:{rgi:2},lacerar:{rgi:3},patada:{rgi:2},mordida:{rgi:3},novagelo:{xp:1,infG:2},bafo:{xp:1},voltagem:{xp:1},orbe:{infG:3},tempsel:{infG:3},combustao:{infG:1},avalancha:{infG:2},arco:{infC:[3]},chamas:{xp:1,infC:[3]},faisca:{infC:[2]},bolafogo:{infC:[1]},cometa:{infC:[2,1]},meteoros:{infC:[1,2,3]}})){const s=Object.assign(SK[k],o),L=[];if(o.rgi)L.push(`Junta ${o.rgi} de Fúria ao acertar.`);if(o.xp)L.push('Aplica Exposição.');if(o.infG)L.push(`Deixa uma Infusão de ${INFN[o.infG]}.`);if(o.infC)L.push(`Consome ${o.infC.length>1?'Infusões':'uma Infusão'} de ${o.infC.map(e=>INFN[e]).join(', ').replace(/, ([^,]*)$/,' e $1')}: +${INFP}% de dano${o.infC.length>1?' por cada uma':''}.`);s.d+=' '+L.join(' ')}
for(const k in SK)if(SK[k].k==='cry'&&!SK[k].rip&&!SK[k].ofe)SK[k].d+=` Os 2 ataques seguintes causam +${GRITP}% de dano.`;
Object.assign(ST,{rgM:'+{} ao máximo de Fúria',gloK:'Ganha mais {} de Glória por inimigo morto',expE:'+{}% de Efeito da Exposição',decE:'+{}% de Decomposição infligida',infM:'+{} ao máximo de cada Infusão',fisX:'{}% de hipótese de as Fissuras abrirem mais uma',gritA:'Os Gritos fortalecem mais {} ataque',f_guar:'Dá {} de Guarda ao ser usado'});
/* ---------- Fúria: cada ponto dá 1% mais dano aos ataques; foge ao fim de 4 s sem ganhar nem ser atingido ---------- */
const furMx=()=>FURM+G.S.g('rgM');
function maisFuria(n){const h=G.h;h.rgT=4;h.rag=Math.min(furMx(),(h.rag||0)+n)}
/* ---------- Glória: cada habilidade junta a sua ---------- */
const poder=e=>e.boss?15:[1,2,5][e.rar]||1;
/* Glória que a habilidade gasta, já com os suportes */
const glN=c=>Math.ceil(c.k.gl*(1-(c.glr||0)/100));
function maisGloria(n){const h=G.h;for(const c of G.bar)if(c.k.gl){h.gl=h.gl||{};const a=h.gl[c.id]||0,m=glN(c);h.gl[c.id]=Math.min(m,a+n);if(a<m&&h.gl[c.id]>=m)fxp({k:'onda',x:h.x,y:h.y,r:1.1,c:'#ffd84a',d:.35});h.glT=15}}
const glOK=c=>(!c.k.gl||((G.h.gl||{})[c.id]||0)>=glN(c))&&(!c.k.cmb||(G.h.cmb||0)>=c.k.cmb);
/* ---------- Exposição: baixa as três resistências elementais ---------- */
const expV=e=>e.exT>G.t?20*e.exM*(e.boss?.5:[1,.85,.7][e.rar]||1):0;
function expoe(e,c){const m=c.expM||1;if(!(e.exT>G.t)&&e.rar>=2)ftx(e.x,e.y,'Exposto','#ffc0f0');e.exM=e.exT>G.t?Math.max(e.exM,m):m;e.exT=G.t+8}
/* ---------- Infusões: uma por uso, e mais uma por cada 3 inimigos perto ---------- */
function resto(el,x,y){const h=G.h,q=h.infN||(h.infN={});if((q[el]||0)>G.t)return;q[el]=G.t+2;const n=1+Math.floor(near(x,y,2.6).length/3);for(let i=0;i<Math.min(n,4);i++)G.zn.push({k:'resto',el,x:x+(i?rnd(-.8,.8):0),y:y+(i?rnd(-.8,.8):0),r:.3,t:0,dur:.9+i*.12,fn:()=>{const f=h.inf||(h.inf={});f[el]=Math.min(INFM+G.S.g('infM'),(f[el]||0)+1);h.infT=h.infT||{};h.infT[el]=INFD;say('gema')}})}
function gastaInf(c){const h=G.h;let m=1;c.inU=[];if(c.inK){let n=0;for(const e in h.inf||{})n+=h.inf[e]>0?h.inf[e]:0;return 1+n*c.inK/100}if(c.k.infC&&h.inf)for(const el of c.k.infC)if(h.inf[el]>0){h.inf[el]--;c.inU.push(el);m+=(INFP+(c.inX||0))/100;fxp({k:'onda',x:h.x,y:h.y,r:1.1,c:ELC[el],d:.3})}return m}
/* ---------- a cada golpe da própria mão ---------- */
function mecGolpe(e,c,p,T){const h=G.h,k=c.k;if((k.rgi||c.rgS)&&k.tp!=='s'&&!((h.rgC||0)>G.t)){h.rgC=G.t+.5;maisFuria((k.rgi||0)+(c.rgS||0))}
 juntaCombo(c);if(p[1]>0&&G.zn.some(z=>z.gas))detonaGas(e.x,e.y);
 if(k.xp||c.xpo&&Math.random()*100<c.xpo)expoe(e,c);
 if(p[4]>0){if(k.k==='zone')e.dcz=G.t+1;else{e.dec=Math.min(e.mhp*.35,(e.dec||0)+p[4]*.25*(c.decM||1));e.dcT=8}}
 if((e.boss||e.rar===2)&&!((e.gloT||0)>G.t)){e.gloT=G.t+.5;maisGloria(1)}
 if(c.infS&&Math.random()*100<c.infS){const el=e.frz>0&&p[2]?2:e.ign>0&&p[1]?1:e.shk>0&&p[3]?3:0;if(el)resto(el,e.x,e.y)}}
/* a Decomposição não faz nada sozinha: o Veneno e as nuvens de Caos gastam-na em dano */
function decTick(e,dt){e.dcT-=dt;if(e.dcT<=0){e.dec=0;return}if(!(e.dcz>G.t)&&!(e.psn&&e.psn.length))return;const v=Math.min(e.dec,Math.max(e.dec/2,e.mhp*.03)*dt);e.dec-=v;dotMob(e,v)}
/* ---------- a cada passo do herói ---------- */
function mecStep(dt){const h=G.h;poeStep(dt);supStep(dt);uqStep(dt);if(h.rag>0&&(h.rgT-=dt)<=0)h.rag=Math.max(0,h.rag-5*dt);if(h.glT>0)h.glT-=dt;else if(h.gl)for(const k in h.gl)h.gl[k]=Math.max(0,h.gl[k]-2*dt);if(h.infT)for(const k in h.infT)if((h.infT[k]-=dt)<=0)h.inf[k]=0;if(h.grd>0&&(h.grT-=dt)<=0)h.grd=0;
 h.ban=G.zn.some(z=>z.k==='estand'&&Math.hypot(z.x-h.x,z.y-h.y)<z.r)?1:0}
/* peso destas mecânicas na escolha da habilidade e na comparação de itens */
function valeMec(c,tg){const k=c.k,h=G.h;let v=valePoe(c,tg);if(k.infC&&h.inf)for(const e of k.infC)if(h.inf[e]>0)v+=INFP/100;if(k.infG&&((h.inf||{})[k.infG]||0)<1&&!((h.infN||{})[k.infG]>G.t)&&G.bar.some(b=>b.k.infC&&b.k.infC.includes(k.infG)))v*=1.35;if(k.xp&&!(tg.exT>G.t)&&tg.rar>=2)v*=1.4;if(k.gl&&tg.rar<2&&near(tg.x,tg.y,c.r).length<4)v*=.1;return v}
function dpsMec(H,g,k,z,d,T){let m=1;const B=H.bar.filter(Boolean),el=T?(d[1]+d[2]+d[3])/T:0;if(k.tp!=='s'&&(z('rgS')||k.rgi||B.some(b=>SK[b.id].rgi&&SK[b.id].tp!=='s'||(b.su||[]).includes('furia'))))m*=1+(FURM+g('rgM'))*.7/100;if(k.xp||z('xpo')||B.some(b=>SK[b.id].xp))m*=1+.14*el*(1+g('expE')/100);if(T&&d[4]&&k.k!=='zone')m*=1+.12*d[4]/T*(1+g('decE')/100);if(k.infC&&B.some(b=>SK[b.id].infG&&k.infC.includes(SK[b.id].infG)))m*=1.12+g('infM')*.03;if(k.after)m*=1+g('fisX')/100*k.after/(1+k.after);if(k.tp!=='s'&&B.some(b=>SK[b.id].k==='cry'))m*=1+.012*(2+g('gritA'));if(k.gl)m*=.45*(1+.12*g('gloK'));return m}
