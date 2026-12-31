'use strict';
/* ===== EQUILÍBRIO =====
   Afinações medidas em lutas simuladas (testes/equilibrio.js), tudo num só sítio.
   1) força de cada habilidade  2) Lança do Trovão como no PoE2  3) Vida dos chefes  4) dano por segundo mostrado */
/* 1) as que ficavam muito atrás das outras sobem; as três que se destacavam descem um pouco */
for(const[k,c]of Object.entries({salto:2.6,mergulho:2.5,esmagar:3.2,estampida:1.9,totguerra:1.45,sentenca:3.6,cacada:2.3,prisao:2,empalar:3.4,condutor:2.3,estilhada:3.6,armgelo:2.7,vortice:.5,nevoa:.8,contagio:.95,raizes:.95,chamas:1.1,vulcao:1,milecos:4,lancaosso:1.65,estalo:2.8,dedo:2.8,final:4.1,fendavulc:1.02,onda:.93,saraiva:.65,bafo:.53,magma:1.22}))SK[k].c=c;
/* 2) sem recarga e mais cedo. Gasta uma só carga de Frenesi (uma:1) e então divide-se (divide) por inimigos perto, e cada cópia rebenta */
Object.assign(SK.lancaraio,{c:1.9,t:1.4,cd:0,lv:6,mana:11,raios:5,conv:[0,0,.8,0],gs:['f',15],uma:1,divide:3,d:'Uma lança de raio que rebenta e salta para quem está perto. Gasta 1 carga de Frenesi para se dividir por mais 3 inimigos, e cada cópia rebenta também, com 60% do dano. Essa carga dá +15% de dano. Deixa chão em choque: quem lá passa sofre mais dano.'});
{const g0=gastaCg0;gastaCg0=function(c){const s=c.k.gs,h=G.h;if(!c.k.uma||G.trg)return g0(c);c.dvN=0;const n=h.cg[s[0]];if(!n)return 1;h.cg[s[0]]=1;const m=g0(c);h.cg[s[0]]=n-1+(h.cg[s[0]]?1:0);c.dvN=c.k.divide;return m};
 const s0=shoot;shoot=function(c,x,y,a,o){s0(c,x,y,a,o);if(c.k.divide&&c.dvN&&!(o&&o.fk)){G.pr[G.pr.length-1].dv=c.dvN}};
 const p0=projHit;projHit=function(p,e){const n=p.dv;p.dv=0;p0(p,e);if(!n)return;const c=p.c,L=near(e.x,e.y,5,1).filter(q=>q!==e&&los(e.x,e.y,q.x,q.y)).slice(0,n);for(const q of L){const X=q.x,Y=q.y;fxp({k:'raio',x:e.x,y:e.y,z:.5,X,Y,Z:.5,s:Math.random(),d:.22});for(const z of near(X,Y,c.ex))hurtMob(z,c,p.mul*(z===q?.6:.45));fxp({k:'expl',el:3,x:X,y:Y,r:c.ex*.55,d:.28})}if(L.length)say('raio')}}
/* 3) os heróis crescem mais depressa do que os chefes: a partir do nível 10, a Vida deles acompanha */
function chVida(L){return G.mp?1.5:1+1.8*clamp((L-10)/30,0,1)+1.2*clamp((L-40)/20,0,1)}
/* 4) dano verdadeiro contra um chefe parado, a dividir pelo que a conta dava (1 = certo). Gerado por testes/equilibrio.js */
const DPC={relampasso:0.24,raizes:0.27,chamas:0.28,nevoa:0.32,contagio:0.34,torreta:0.39,vulcao:0.41,martelod:0.5,milecos:0.5,estilhada:0.55,salto:0.55,sentenca:0.55,totguerra:0.58,cacada:0.59,esmagar:0.61,dedo:0.68,punho:0.68,minas:0.69,vortice:0.69,mortal:0.7,sacrificio:0.7,mergulho:0.73,setegolpes:0.73,sino:0.74,estampida:0.76,rodopio:0.77,empalar:0.77,perfura:0.77,sismo:0.77,devasta:0.77,espelhada:1.27,pararaio:1.3,tornado:1.31,cortecruz:1.35,meteoros:1.46,bumerangue:1.46,salva:1.47,bolafogo:1.49,facas:1.49,chuvalancas:1.54,lequelanca:1.58,laminas:1.62,chuva:1.73,almas:1.76,tempaco:1.78,fogodrag:1.96,onda:2.05,saraiva:2.15,toxica:2.22,avalancha:2.3,armgas:2.38,estilhacos:2.46,gasarr:2.57,fendavulc:2.58,vinhas:2.73,magma:2.93,bafo:3.2,gasgran:3.2};
{const k0=skCalc;skCalc=function(H,S,id,su){const o=k0(H,S,id,su);if(DPC[id])o.dps*=DPC[id];return o}}
/* 5) uma habilidade cara só vale se houver mana para a usar. Por segundo: [gasta, recupera (com a reserva e os frascos)] */
function manaSeg(S,c){const g=c.mana/Math.max(c.time,c.cd||0,.2);return[g,c.sgm?(S.regen||0)+S.life*.02:(S.manaR||0)+S.mana*.04]}
const manaVale=(S,c)=>{if(!c.mana||c.k.buff)return 1;const[g,r]=manaSeg(S,c);return .25+.75*Math.min(1,r/g)};
