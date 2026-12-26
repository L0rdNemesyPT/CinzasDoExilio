'use strict';
/* ===== DIFICULDADE DO ATLAS =====
   As Pedras-Guia ficam mais duras do nível 1 ao 15. Por cima disso, o jogador escolhe o Perigo (0 a 10):
   monstros mais fortes em troca de melhor loot, mais XP, itens de nível mais alto e Únicos que só caem ali. */
const PGMX=10;
/* def.pg existe em tudo o que é do Atlas (sítios e chefes de topo); t é o nível da pedra */
/* a partir do nível 8 sobe mais depressa: os heróis chegam lá com Únicos, suportes e Joias muito mais fortes */
const PGH=.28,PGD=.12,pgHp=(t,p)=>(1+.045*(t-1)+.02*Math.max(0,t-7))*(1+PGH*p),pgDm=(t,p)=>(1+.018*(t-1)+.008*Math.max(0,t-7))*(1+PGD*p);
/* os chefes dos mapas ganham Vida própria: caíam em segundos. Com Perigo a Vida já sobe de outra forma, por isso conta menos */
const pgBs=(t,p)=>1+.07*Math.max(0,t-3)/(1+.12*p);
/* chefes de topo dos fragmentos e do Vazio */
const PGT=2.5,PGTD=1.12,PGFN=1.22;
const pgLv=p=>Math.ceil(p/3),pgRar=p=>p*20,pgXp=p=>p*8,pgPed=p=>Math.min(15,5+p);
/* até onde pode escolher: abre com uma vitória de nível 6 e sobe um de cada vez */
const pgMax=()=>(A.best||0)>=6?Math.min(PGMX,(A.pgm||0)+1):0,pgAt=()=>clamp(A.pg||0,0,pgMax());
const pgTx=p=>[`+${Math.round(p*PGH*100)}% de Vida e +${Math.round(p*PGD*100)}% de dano dos monstros`,p>=3?'Os Raros trazem mais um modificador':0,p>=5?`O chefe tem ${p>=8?'2 modificadores':'1 modificador'}`:0].filter(Boolean);
const pgPr=p=>[`+${pgRar(p)}% de loot`,`+${pgXp(p)}% de XP`,`Monstros e itens +${pgLv(p)} de nível`,`${1+Math.floor(p/2)} ${p>1?'Orbes':'Orbe'} no fim`,p>=5?'Podem cair Únicos do Perigo':0].filter(Boolean);
/* no arranque da dungeon */
function pgMonta(def,map,o){const p=def.pg||0;if(!map&&!p)return;const t=map?map.t:15;o.hp*=map?pgHp(t,p):1+PGH*p;o.dm*=map?pgDm(t,p):1+PGD*p;{const q=pdDur(map);o.hp*=q.hp;o.dm*=q.dm}if(p){o.rar+=pgRar(p);if(p>=3)o.mm=(o.mm||0)+1}}
/* modificadores do chefe: os que mudam o combate sem o tornarem impossível */
const PGB=['rapido','fogo','gelo','raio','caosE','enrS','emp','critR'];
function pgChefe(e){const p=G.def.pg||0,n=p>=8?2:p>=5?1:0;if(!n)return;for(const q of PGB.filter(k=>RMOD[k]).sort(()=>Math.random()-.5).slice(0,n))daMod(e,q);e.hp=e.mhp}
/* prémio no fim e desbloqueio do Perigo seguinte */
function pgFim(d,R){const p=d.pg||0;if(!p)return;cnt('pg');const c={};for(let i=0;i<1+Math.floor(p/2);i++){const o=wpick(['caos','regio','exal','anul','divino'],k=>({caos:30,regio:25,exal:28,anul:9,divino:4+p})[k]);A.orb[o]=(A.orb[o]||0)+1;c[o]=(c[o]||0)+1}R.gift.push('Perigo '+p+': '+Object.entries(c).map(([k,n])=>`${n}× ${ORB[k].n}`).join(', '));
 if(G.mp&&p>(A.pgm||0)&&G.mp.t>=pgPed(p)){A.pgm=p;R.gift.push(p<PGMX?`Perigo ${p+1} desbloqueado`:'Venceste o Perigo mais alto')}}
const pgUq=()=>{const p=G.def.pg||0;return p>=5&&Math.random()<.05+.02*(p-5)?UQ.filter(u=>u.pg&&u.pg<=p):[]};
/* ---------- Únicos que só caem dos chefes com Perigo ---------- */
uq('pg1','Coroa do Último Exilado','elar7',80,'c8a040 ff5a3a',[['dP',130,170],['life',120,150],['rgM',8,12],['moreA',10,14],['resA',12,18]],'Governou um reino de cinza. Foi obedecido.',{pg:5,w:6});
uq('pg2','Olho Que Não Fecha','amu4',80,'5a4a8a ffa0e8',[['gem',1,1],['expE',40,60],['cs',14,20],['esP',30,45],['critM',30,45]],'Viu o fim do mundo e continuou a olhar.',{pg:5,w:6});
uq('pg3','Passos de Quem Voltou','boev7',80,'3a5a4a 9affc8',[['dP',130,170],['ms',35,35],['fxDodge',8,12],['resA',15,22],['life',80,110]],'Ninguém volta das Cinzas. Estas botas voltaram.',{pg:5,w:6});
uq('pg4','Promessa das Cinzas','ane7',82,'8a2a1a ffd84a',[['fxDouble',10,14],['resA',14,20],['life',70,100],['dmgP',35,50]],'Prometeu arder até ao fim. Cumpriu.',{pg:8,w:4});
uq('pg5','Coração do Exílio','pear7',82,'6a1a2a ff8a5a',[['dP',150,200],['lifeP',12,16],['dr',7,10],['resX',22,30],['fxSave',35,50]],'Ainda bate. Não se sabe por quem.',{pg:8,w:4});
for(const u of UQ)UQM[u.id]=u;
CHL.push(['pg1','Gosto pelo Perigo','Vence 10 vezes com Perigo',()=>A.st.pg||0,10,{o:['exal',6]}],['pg5','Sem Medo','Vence um mapa com Perigo 5',()=>A.pgm||0,5,{o:['divino',3]}],['pg10','O Último Exilado','Vence um mapa com Perigo 10',()=>A.pgm||0,10,{o:['divino',10]}]);
