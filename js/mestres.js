'use strict';
/* ===== MESTRES DO ATLAS, ZONAS CORROMPIDAS E CHEFES PODEROSOS =====
   Três Mestres. Cada um tem quatro passos; cada passo abre uma linha de três opções, das quais fica uma. Só um Mestre conta de cada vez.
   Opção: [ícone, nome, texto, efeitos]. Os efeitos somam-se aos da árvore do Atlas (atlSum). */
const PODN=[2,5,8,11],MEST={
 cac:{n:'Helga',t:'a Caçadora',c:'#ffb05a',g:'helga',f:'As feras grandes escolhem as melhores tocas. Segue-as e não te falta nada.',q:PODN.map(t=>`Vence um Chefe Poderoso com uma Pedra-Guia de nível ${t} ou mais`),l:[
  [['s_caca','Época de Caça','+40% de monstros Raros',{rr:40}],['s_gigan','Presa Grande','20% de hipótese de um chefe normal ser Poderoso',{pod:20}],['a_ursa','Carniça','As Essências dão +1, mas os presos têm +40% de Vida',{esM:1,esH:40}]],
  [['desafio','Jogo Perigoso','+40% de Exilados. Têm +50% de Vida e largam +2 itens',{exilado:40,exH:50,exI:2}],['s_vamp','Devora-Almas','Chefes com +30% de Vida e dano. Largam +2 itens e +40% de Únicos',{bhp:30,boss:2,uni:40}],['a_lobo','Vontade dos Espíritos','+80% de Espíritos Azmeri e +20% de Sagrados',{azmeri:80,azS:20}]],
  [['uivo','Chamado','35% de hipótese de um Espírito a mais. Os Possuídos largam +1 item Raro',{x_azmeri:35,azI:1}],['s_area','Inscrições Antigas','+35% de efeito das Tábuas',{tabE:35}],['s_raiva','Adaptação Letal','Os Raros têm +1 modificador. +35% de Raridade',{rrm:1,rar:35}]],
  [['s_multid','Batida','35% de hipótese de andar outro chefe à solta no sítio',{bat:35}],['s_degola','Esfola','+60% de Únicos dos chefes, que largam +2 Orbes',{uni:60,bO:2}],['estandarte','Território','50% de hipótese de mais um evento ao acaso',{xq:50}]]]},
 esp:{n:'Zaco',t:'o Espião',c:'#8cffb0',g:'zaco',f:'Eu não roubo. Encontro coisas antes de se perderem.',q:[1,2,3,4].map(t=>t<2?'Vence um Sítio Único':`Vence ${t} Sítios Únicos diferentes`),l:[
  [['t_ouro','Caça-Tesouros','+80% de Cofres e +12% de hipótese de serem únicos',{cofre:80,cfU:12}],['t_reli','Mãos Erradas','Os Chefes Poderosos têm 35% de hipótese de largar mais um Único',{podU:35}],['s_bifu','Missões Inesperadas','25% de hipótese de abrir um sítio por perto ao venceres',{abre:25}]],
  [['a_mira','Ameaças Escondidas','30% de hipótese de revelar um Sítio Único por perto',{revU:30}],['a_veu','Presentes Misteriosos','+60% de fragmentos dos chefes',{key:60}],['a_falcao','Segredos dos Espíritos','Os Possuídos largam +1 item Raro e 1 Orbe',{azI:1,azO:1}]],
  [['s_casc','Traduções','+80% de Tábuas encontradas',{tab:80}],['t_ent','Relíquias Roubadas','Os Cofres largam +35% de itens e +60% de Raridade',{cfI:35,cfR:60}],['s_longa','Dias Longos','60% de hipótese de mais um evento ao acaso',{xq:60}]],
  [['s_crit','Olho Clínico','+50% de Raridade',{rar:50}],['s_ln6','Histórias por Contar','O triplo da hipótese de Gemas de Linhagem nos chefes',{lin:200}],['s_onda2','Ativações Antigas','Os Chefes Poderosos têm 45% de hipótese de largar uma Tábua Dupla',{podT:45}]]]},
 sab:{n:'Doriano',t:'o Sábio',c:'#8fd0ff',g:'doriano',f:'A corrupção tem regras. Já descobri três. A quarta custou-me o sono.',q:['Limpa um Nexo Corrompido','Limpa 2 Nexos Corrompidos','Limpa 3 Nexos Corrompidos','Vence a Fúria Emparedada numa zona limpa'],l:[
  [['s_vidar','Coser a Carne','Uma vida extra em cada sítio',{rev:1}],['t_corr','Corrupção Arcaica','+60% de Essências presas e +35% de Corrompidas',{essencia:60,esC:35}],['s_forno','Pressão','+8% de Raridade por cada modificador da Pedra-Guia',{modR:8}]],
  [['s_sorte','Calibração','As Pedras-Guia dão +30% do loot delas',{cal:30}],['s_defin','Travões Soltos','Monstros e itens 1 nível acima e +12% de XP',{lvl:1,xp:12}],['s_frugal','Procura Cuidada','+35% de Orbes',{orbe:35}]],
  [['orbe','Ligação Volátil','25% de hipótese de o sítio se corromper: monstros +25% de Vida, +70% de Raridade e 1 Orbe da Corrupção',{vol:25}],['a_ferro','Guardiões Mecânicos','Os Cofres têm +2 guardas e largam +50% de itens',{cfG:2,cfI:50}],['s_bumer','Padrões Ocultos','30% de hipótese de abrir um sítio por perto ao venceres',{abre:30}]],
  [['s_ln10','Cabeça da Serpente','Os chefes de topo têm 35% de hipótese de largar mais um Único',{pinU:35}],['vento','Represa','+80% de Espíritos Azmeri e +120% de Raridade dos Possuídos',{azmeri:80,azR:120}],['t_gera','Restos de Grandeza','Chefes com +20% de Vida. Largam +2 itens e +30% de fragmentos',{bhp:20,boss:2,key:30}]]]}};
const newMe=()=>({a:'',q:{cac:0,esp:0,sab:0},o:{cac:[0,0,0,0],esp:[0,0,0,0],sab:[0,0,0,0]}});
function fixMe(r){const m=newMe(),o=r.me&&typeof r.me==='object'?r.me:{};for(const k in MEST){m.q[k]=clamp((o.q&&o.q[k])|0,0,4);const L=o.o&&o.o[k];if(Array.isArray(L))m.o[k]=[0,1,2,3].map(i=>clamp(L[i]|0,0,2))}if(MEST[o.a]&&m.q[o.a]>0)m.a=o.a;r.me=m;if(r.wd){if(!r.wd.ab||typeof r.wd.ab!=='object')r.wd.ab={};if(r.wd.un)m.q.esp=Math.max(m.q.esp,Math.min(4,Object.keys(r.wd.un).length));if(!m.a&&m.q.esp)m.a='esp'}}
const meEf=()=>{const k=A.me.a,o=[];if(!k)return o;for(let i=0;i<A.me.q[k];i++)o.push(MEST[k].l[i][A.me.o[k][i]][3]);return o};
{const s0=atlSum;atlSum=function(d){const o=s0(d);for(const m of meEf())for(const k in m)o[k]=(o[k]||0)+m[k];return o}}
/* avança a missão de um Mestre; o primeiro a chegar fica logo ativo */
function mePasso(k,n,g){const a=A.me.q[k];if(n<=a)return;A.me.q[k]=Math.min(4,n);if(!A.me.a)A.me.a=k;g.push(`${MEST[k].n}, ${MEST[k].t}: ${a?'opções novas':'passa a ajudar-te'}`)}
/* ---------- zonas corrompidas ---------- */
const NXR=2.05,nxLimpo=k=>!!(A.wd&&A.wd.f[k]),wZona=n=>n.zc?{k:n.zc,limpa:nxLimpo(n.zc)}:null,nxN=()=>Object.keys(A.wd.f).filter(k=>wDe(k).tp==='nexo').length;
const wTipo0=(i,j)=>{const c=wBloco(i,j,9,21),t=wBloco(i,j,4,23),d=Math.hypot(i,j);if(d>=8&&c[0]===i&&c[1]===j||d>1.6&&t[0]===i&&t[1]===j)return false;const U=wBloco(i,j,6,71),S=wBloco(i,j,7,75);return!(d>=3.5&&U[0]===i&&U[1]===j||d>=3&&S[0]===i&&S[1]===j)};
/* que Nexo toma conta desta casa (só depende da semente) */
function nxDe(i,j){let b=null;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const q=wBloco(i+a*7,j+c*7,7,81),d=Math.hypot(q[0]-i,q[1]-j);if(d<=NXR&&Math.hypot(q[0],q[1])>=5&&(!b||d<b.d)&&wTipo0(q[0],q[1]))b={k:wK(q[0],q[1]),d}}return b}
{const m0=wMais;wMais=n=>{const o={...m0(n)},z=wZona(n);if(n.tp==='nexo')Object.assign(o,{hp:.6,dm:.35,boss:.5,rar:90});else if(z)if(z.limpa)o.rar=(o.rar||0)+25;else{o.hp=(o.hp||0)+.25;o.dm=(o.dm||0)+.1;o.rar=(o.rar||0)+45}return o}}
/* a Pedra-Guia serve neste sítio? O Nexo pede pelo menos 3 modificadores */
const wServe=(n,m)=>m.t>=n.min&&(n.tp!=='nexo'||m.m.length>=3);
/* ---------- abrir e revelar sítios à distância ---------- */
function meAbre(k,tp){const u=wDe(k),L=[];for(let a=-4;a<5;a++)for(let b=-4;b<5;b++){const n=wN(u.i+a,u.j+b),d=Math.hypot(a,b);if(wFeito(n.k)||wAb().has(n.k)||A.wd.ab[n.k]||(tp?n.tp!==tp:!['n','tes','torre'].includes(n.tp)))continue;L.push([d+Math.random()*1.5,n])}L.sort((a,b)=>a[0]-b[0]);if(!L.length)return null;const n=L[0][1];A.wd.ab[n.k]=1;wVer++;return n}
/* ---------- combate ---------- */
Object.assign(BOSS,{fonteC:{n:'Fonte da Corrupção',el:4,mv:['nova','espiral','cruz','invoca'],ad:'sangueS',sp:.55,pin:1},furiaE:{n:'Fúria Emparedada',el:0,mv:['smash','carga','nova','leque'],ad:'petreo',sp:2.1,pin:1}});
BOSS.fonteC.sig=['batida','circuloS','rasgoes','fendas'];BOSS.furiaE.sig=['terramoto','machados','grilhetas','queda'];
/* mais forte e com modificadores; larga mais (ver mePremio) */
function mePod(e){if(!G.def.pod||G.def.pin||e.bk==='fonteC'||e.bk==='furiaE')return;e.pod=1;e.mhp*=2.5;e.hp=e.mhp;e.dm*=1.6;e.sz*=1.12;e.bn+=' · Poderoso';for(const q of PGB.filter(k=>RMOD[k]&&!e.mods.includes(k)).sort(()=>Math.random()-.5).slice(0,2))daMod(e,q);e.hp=e.mhp}
/* o Nexo: quando o chefe cai, sai de lá a Fonte */
/* a Fúria luta ao lado do chefe do sítio */
function meFuria(){for(const e of G.mobs)if(e.bk==='furiaE'){e.mhp*=3.6;e.hp=e.mhp;e.dm*=2.2;e.mc=1.5}}
function meMorre(e){if(!G.def.nexo||e.bk==='fonteC'||G.nxF)return;G.nxF=1;spawnBoss(G.map.bossR,'fonteC');const f=G.boss;f.x=e.x;f.y=e.y;unstick(f);f.mhp*=1.5;f.hp=f.mhp;f.dm*=1.45;f.aw=1;f.mc=2;f.imu=1.6;fxp({k:'expl',el:4,x:f.x,y:f.y,r:3.4,d:.7});fxp({k:'onda',x:f.x,y:f.y,r:6,c:'#ff4a5a',d:1});G.shake=.7;say('trompa')}
function mePremio(e){const x=e.x,y=e.y,P=k=>Math.random()*100<(G.at[k]||0);if(e.pod){for(let i=0;i<3;i++)avIt(x,y,{rar:220+G.o.rar});avIt(x,y,{r:2});if(G.mp)drop(x,y,{k:'map',m:mkMap(Math.min(15,G.mp.t+1))});if(G.L>=50&&Math.random()<.08)drop(x,y,{k:'gem',g:'l',id:pick(LNS)});if(P('podU'))avIt(x,y,{r:3});if(P('podT')){const t=mkTab(2);if(dTab(t)){(G.run.tab=G.run.tab||[]).push(t);logL(tabN(t),'#ffe08a')}}}
 if(G.def.pin&&P('pinU'))avIt(x,y,{r:3});if(e.bk==='fonteC'){for(let i=0;i<3;i++)avIt(x,y,{rar:260+G.o.rar});drop(x,y,{k:'orb',o:'corr'});drop(x,y,{k:'orb',o:pick(['exal','divino','caos'])})}if(e.bk==='furiaE')for(let i=0;i<4;i++)avIt(x,y,{rar:300+G.o.rar})}
/* outro chefe à solta: um Raro com o nome e o tamanho de um chefe */
function meMonta(def,map,rs){const at=G.at;if(!map)return;if(def.boss2==='furiaE')meFuria();if(at.xq&&Math.random()*100<at.xq){const ks=Object.keys(EVP).filter(k=>def.l>=EVP[k][0]&&!['vaal','exilado'].includes(k));addOb(pick(ks),pick(rs))}if(at.bat&&Math.random()*100<at.bat){const id=pick(Object.keys(BOSS).filter(q=>!BOSS[q].pin&&MOB[BOSS[q].ad])),[x,y]=spot(pick(rs)),e=mkMob(BOSS[id].ad,x,y,2,pick(rs));unstick(e);e.mhp*=2.8;e.hp=e.mhp;e.dm*=1.2;e.sz*=1.3;e.nm=BOSS[id].n+', à solta';e.bat=1}}
const meVida=h=>{if((G.at.rev||0)<=(h.rvA||0))return false;h.rvA=(h.rvA||0)+1;h.hp=G.S.life*.6;h.es=G.S.es;h.roll={t:0,x:0,y:0};G.tg=G.tg.filter(t=>!t.src);h.sDiv=Math.max(h.sDiv||0,G.t+2);ftx(h.x,h.y,'VIDA EXTRA','#8fd0ff',1);fxp({k:'onda',x:h.x,y:h.y,r:4,c:'#8fd0ff',d:.8});say('up');return true};
/* antes de o sítio começar: o que se sorteia ao entrar */
function meEntra(def,map,at,o){if(!map)return;if(!def.pod&&!def.nexo&&!def.cid&&!def.boss2&&at.pod&&Math.random()*100<at.pod)def.pod=1;if(at.vol&&!def.nexo&&Math.random()*100<at.vol){def.vol=1;o.hp*=1.25;o.rar+=70}if(at.modR)o.rar+=at.modR*map.m.length;if(at.cal)o.rar+=Math.round(mapBonus(map)*at.cal/100)}
/* depois de vencer um sítio */
function meVence(n,R){const g=[],d=G.def,t=R.nivel||0,z=wZona(n);if(d.pod){cnt('pod');const k=A.me.q.cac;if(k<4&&t>=PODN[k])mePasso('cac',k+1,g)}if(n.tp==='uni')mePasso('esp',Math.min(4,Object.keys(A.wd.un).length),g);
 if(n.tp==='nexo'){cnt('nx');A.orb.corr=(A.orb.corr||0)+2;const T=mkTab(2);g.push('Nexo limpo: a zona à volta dá mais loot e XP','+2 '+ORB.corr.n);if(dTab(T))g.push(tabN(T));mePasso('sab',Math.min(3,Math.max(A.me.q.sab,nxN())),g)}else if(d.boss2==='furiaE'){mePasso('sab',4,g);cnt('fur')}
 if(d.vol){A.orb.corr=(A.orb.corr||0)+1;g.push('+1 '+ORB.corr.n)}const P=k=>Math.random()*100<(G.at[k]||0);if(P('abre')){const q=meAbre(n.k);if(q)g.push('Caminho novo: '+q.n)}if(P('revU')){const q=meAbre(n.k,'uni');if(q)g.push('Sítio Único revelado: '+q.n)}return g}
CHL.push(['pod1','Caça Grossa','Vence 15 Chefes Poderosos',()=>A.st.pod||0,15,{o:['exal',8]}],['nx1','Raiz do Mal','Limpa 5 Nexos Corrompidos',()=>A.st.nx||0,5,{o:['divino',4]}],['me1','Três Mestres','Acaba as missões dos três Mestres do Atlas',()=>Object.values(A.me.q).filter(v=>v>3).length,3,{o:['divino',8]}]);
