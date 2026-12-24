'use strict';
/* ===== TEMPLO SOTERRADO =====
   Tabuleiro de 5×5 que o jogador constrói sala a sala. As salas são as da dungeon: genMap() usa o próprio tabuleiro como planta.
   A.tp = {g:{'x,y':tipo}, h:[mão], c:cristais, dc:corrupções por gastar, n:visitas, w:rainhas vencidas} */
const TEN='2,4',TAL='2,0',TPMAX=12,TCMAX=40;
/* tipo: [nome, curto, cor, perigo, prémio por nível, par que sobe o nível] */
const TSL={
 pass:{n:'Passagem',c:'#a8a090',d:()=>'Liga salas sem trazer perigo nem prémio. Não gasta Cristais.',par:''},
 guar:{n:'Caserna',c:'#e07a5a',d:l=>`${l} ${l>1?'grupos':'grupo'} de monstros a mais e +${l*8}% de XP em todo o Templo`,par:'ars'},
 ars:{n:'Arsenal',c:'#c8d0dc',d:l=>`${l} ${l>1?'armas ou armaduras Raras':'arma ou armadura Rara'}`,par:'forja'},
 forja:{n:'Fornalha',c:'#ff9a4a',d:l=>`${l*2} Orbes de criação`,par:'ouro'},
 ouro:{n:'Tesouraria',c:'#ffd84a',d:l=>`Um cofre de ouro e +${l*20}% de ouro em todo o Templo`,par:'reli'},
 reli:{n:'Relicário',c:'#ff9a4a',d:l=>`+${[10,20,35][l-1]}% de hipótese de um Único do Templo, se venceres a Rainha`,par:'sang'},
 sang:{n:'Câmara de Sangue',c:'#ff5a6a',d:l=>`${l*20}+ de Tributo${l>2?' e um Presságio':''}`,par:'corr'},
 corr:{n:'Altar da Corrupção',c:'#d04aff',d:l=>`${l} ${l>1?'corrupções duplas':'corrupção dupla'}, se saíres com vida`,par:'alq'},
 alq:{n:'Laboratório',c:'#8cff6a',d:l=>`${l} ${l>1?'Essências':'Essência'} e ${l} ${l>1?'Emoções':'Emoção'}`,par:'jaula'},
 jaula:{n:'Jaulas',c:'#ffb05a',d:l=>`${l} ${l>1?'monstros Raros':'monstro Raro'} com loot a dobrar`,par:'guar'},
 gera:{n:'Gerador',c:'#8ad0ff',d:()=>'Sobe um nível a todas as salas ao lado',par:''}};
const tXY=k=>k.split(',').map(Number),tViz=k=>{const[x,y]=tXY(k);return[[x,y-1],[x+1,y],[x,y+1],[x-1,y]].filter(q=>q[0]>=0&&q[1]>=0&&q[0]<5&&q[1]<5).map(q=>q.join())};
const tNovo=()=>({g:{},h:[],c:8,dc:0,n:0,w:0}),tAb=()=>A.heroes.some(h=>h.prog.d12),tCarta=()=>wpick(Object.keys(TSL),k=>k==='pass'?16:k==='corr'||k==='reli'||k==='gera'?7:10);
function tIni(){if(!A.tp)A.tp=tNovo();while(A.tp.h.length<5)A.tp.h.push(tCarta());return A.tp}
const tCheia=k=>k===TEN||k===TAL||!!A.tp.g[k];
/* salas alcançáveis a partir da entrada, com o caminho mais curto */
function tMapa(){const pai={[TEN]:null},Q=[TEN];while(Q.length){const k=Q.shift();if(k===TAL)continue;for(const v of tViz(k))if(!(v in pai)&&tCheia(v)&&!(v===TAL&&k===TEN)){pai[v]=k;Q.push(v)}}return pai}
const tLivre=()=>{const P=tMapa(),S=new Set();for(const k in P)if(k!==TAL)for(const v of tViz(k))if(!tCheia(v))S.add(v);return S},tNum=()=>Object.keys(A.tp.g).length;
const tNv=k=>{const t=A.tp.g[k];if(!t||t==='pass'||t==='gera')return 1;let l=1;for(const v of tViz(k)){const o=A.tp.g[v];if(o==='gera'||o&&(TSL[t].par===o||TSL[o].par===t))l++}return Math.min(3,l)};
const tSoma=()=>{const s={};for(const k in A.tp.g){const t=A.tp.g[k];s[t]=(s[t]||0)+tNv(k)}return s},tAltar=()=>TAL in tMapa(),tGasta=t=>t==='pass'?0:1;
function tPoe(i,k){const t=A.tp.h[i];if(!t||!tLivre().has(k)||tNum()>=TPMAX||A.tp.c<tGasta(t))return false;A.tp.c-=tGasta(t);A.tp.g[k]=t;A.tp.h[i]=tCarta();return true}
function tBaralha(){if(A.tp.c<1)return false;A.tp.c--;A.tp.h=[];tIni();return true}
/* tirar uma sala: só se o resto continuar ligado */
const tFolha=k=>{const t=A.tp.g[k];delete A.tp.g[k];const P=tMapa(),ok=Object.keys(A.tp.g).every(q=>q in P);A.tp.g[k]=t;return ok};
function tTira(k){if(!A.tp.g[k]||!tFolha(k))return false;delete A.tp.g[k];return true}
const tL=H=>clamp(H.lv,33,82);
function tDef(H){const n=tNum(),s=tSoma(),P=tMapa(),al=TAL in P,L=tL(H);let fim=TAL;if(!al){fim=TEN;const D=k=>{let d=0;while(P[k]){k=P[k];d++}return d};for(const k in P)if(D(k)>D(fim))fim=k}
 const path=[];for(let k=fim;k;k=P[k])path.unshift(k);
 return{id:null,n:'Templo Soterrado',l:L,b:'templo',m:['cultista','magoL','guarda','demonio'],boss:al?'rainhaR':'guardiao',o:{hp:n*.035,dm:n*.012,rar:n*8},at:{xp:(s.guar||0)*8,ouro:(s.ouro||0)*20},tpl:{path,pai:P,al,rel:Math.max(0,...Object.keys(A.tp.g).filter(k=>A.tp.g[k]==='reli').map(k=>[10,20,35][tNv(k)-1])),sal:Object.fromEntries(Object.keys(A.tp.g).map(k=>[k,[A.tp.g[k],tNv(k)]]))}}}
/* depois de a planta estar feita: põe em cada sala o que lá deve estar */
function tMonta(){for(const r of G.map.rooms){const q=G.def.tpl.sal[r.tk];if(!q||r.boss||r.start)continue;const[t,l]=q;if(t==='pass'||t==='gera')continue;if(t==='guar'){for(let i=0;i<l;i++)spawnPack(r,G.def.m);continue}const n=G.ob.length;for(let i=0;i<6&&G.ob.length===n;i++)addOb('qst',r);const o=G.ob[n];if(o){o.tt0=t;o.tl=l;o.qi='tp_'+t;o.nome=TSL[t].n;o.fx=1}}}
function tUsa(o){const L=G.L,l=o.tl,x=o.x,y=o.y,d=q=>drop(x,y,q);burst(x,y,TSL[o.tt0].c,16,.6);
 if(o.tt0==='jaula'){ftx(x,y,'As jaulas abriram-se!','#ffb05a',1);say('trompa');for(let i=0;i<l;i++){const a=i*2.1,X=x+Math.cos(a)*1.5,Y=y+Math.sin(a)*1.5,ok=walk(X,Y),e=mkMob(pick(G.def.m),ok?X:x,ok?Y:y,2,o.r,{aw:1});e.amb=o}o.wv=0;return}
 say('gema');if(o.tt0==='ars')for(let i=0;i<l;i++)d({k:'item',it:rollItem(L,{c:G.H.c,r:2,rar:200})});
 else if(o.tt0==='forja')for(let i=0;i<l*2;i++)d({k:'orb',o:pick(['regio','alq','artif','caos','exal','anul','sucata','osso'])});
 else if(o.tt0==='ouro')for(let i=0;i<4;i++)d({k:'gold',n:Math.round((20+L*7)*l*rnd(.5,.8))});
 else if(o.tt0==='sang'){const n=Math.round(l*20*rnd(1,1.6)*(1+L/120));A.trib+=n;G.run.trib=(G.run.trib||0)+n;ftx(x,y,'+'+n+' de Tributo','#ff8a7a',1);if(l>2)d({k:'cur',c:'om',id:pick(Object.keys(OMN))})}
 else if(o.tt0==='alq')for(let i=0;i<l;i++){d({k:'cur',c:'ess',id:pick(Object.keys(ESS))});d({k:'cur',c:'emo',id:pick(Object.keys(EMO))})}
 else ftx(x,y,TSL[o.tt0].n+' ativo','#ffe08a',1)}
/* fim da visita: paga o que depende da vitória e deixa cair parte do teto */
function tFim(R){const T=A.tp,s=tSoma(),d=G.def.tpl;T.n++;cnt('tp');if(G.win){if(s.corr){let n=0;for(const k in T.g)if(T.g[k]==='corr')n+=tNv(k);T.dc+=n;R.gift.push(`+${n} ${n>1?'corrupções duplas':'corrupção dupla'} para usar no Altar`)}if(d.al){T.w++;cnt('tq');T.c=Math.min(TCMAX,T.c+3);R.gift.push('+3 Cristais do Templo')}}
 let n=Math.ceil(tNum()*(G.win&&d.al?.55:.35)),c=0;while(n-->0){const L=Object.keys(T.g).filter(tFolha);if(!L.length)break;delete T.g[pick(L)];c++}if(c)R.gift.push(`O teto cedeu: ${c} ${c>1?'salas perdidas':'sala perdida'}`)}
/* Cristais: cada vitória a partir do nível 30, com o Templo descoberto */
function tCris(R){if(!tAb()||G.def.tpl||G.def.siege||G.L<30)return;tIni();const n=Math.min(TCMAX-A.tp.c,(G.mp?2:1)+(Math.random()<.3?1:0));if(n>0){A.tp.c+=n;R.gift.push(`+${n} ${n>1?'Cristais':'Cristal'} do Templo`)}}
/* corrupção dupla: só em peças já corrompidas, uma vez por peça */
const dcOK=it=>it&&it.co&&!it.c2&&!isFl(BASE[it.b]);
function dcFaz(it){const x=Math.random();it.c2=1;if(x<.3)return{t:'O altar ficou com a peça. Não sobrou nada.',m:1};if(x<.7){const c=pick([['gem',1],['resA',14],['lifeP',8],['ms',10],['critM',28],['dmgP',32],['as',9],['cs',9],['spirit',20],['cdr',10],['leech',1.2],['resX',18]]);it.ci2=c;return{t:'A peça ganhou outro poder corrompido!',ok:1}}if(x<.88){it.m.forEach(m=>{const v=m[2]*1.2;m[2]=Math.abs(m[2])<10?Math.round(v*10)/10:Math.round(v)});return{t:'Todos os atributos subiram 20%!',ok:1}}return{t:'O altar aceitou a peça e devolveu-a igual.'}}
/* a Rainha e os Únicos dela */
BOSS.rainhaR={n:'Xaliri, a Rainha Rubra',el:4,mv:['cruz','espiral','leque','nova','invoca'],ad:'cultista',sp:1.75};
{const n=(id,nm,b,c,m,f)=>{uq(id,nm,b,58,c,m,f,{tp:1});UQM[id]=UQ[UQ.length-1]};
n('r1','Coroa da Rainha Rubra','elar5','c02a3a ffd870',[['gem',1,1],['lifeP',8,12],['resX',22,30],['crit',30,44]],'Quem a usa nunca mais volta a pedir por favor.');
n('r2','Última Oferenda','amu3','8a1424 ff8a7a',[['spirit',34,46],['leech',1.2,1.8],['dmgP',45,60],['dr',-9,-9]],'Dá-se o que se tem. Depois dá-se o resto.');
n('r3','Punhal do Altar','adaga5','d0d4e0 ff3a4a',[['dP',140,180],['critM',45,60],['as',12,16],['bleedC',30,40],['lok',14,20]],'Nunca foi usado para lutar.');
n('r4','Sandálias de Obsidiana','boes5','2a2430 c86aff',[['dP',100,140],['ms',30,35],['cdr',12,16],['fxDodge',6,9],['resX',18,26]],'Quentes por dentro, como a pedra de onde saíram.')}
function tUnico(x,y){const L=UQ.filter(u=>u.tp),nv=L.filter(u=>!A.uq[u.id]),p=.2+G.def.tpl.rel/100;if(!A.tp.w&&nv.length||Math.random()<p)drop(x,y,{k:'item',it:mkUniq(pick(nv.length?nv:L),G.L)})}
CHL.push(['tp5','Mestre de Obras','Visita o Templo Soterrado 5 vezes',()=>A.st.tp||0,5,{o:['exal',5]}],['tq1','A Rainha Caiu','Vence a Rainha Rubra',()=>A.st.tq||0,1,{o:['divino',3]}],['tq10','Dinastia Acabada','Vence a Rainha Rubra 10 vezes',()=>A.st.tq||0,10,{o:['divino',8]}],['hq9','Palavra Dada','Cumpre 9 missões das vilas com o mesmo herói',()=>best(h=>QST.filter(q=>h.q&&h.q[q.id]<0).length),9,{o:['exal',6]}],['hq18','Ninguém Ficou para Trás','Cumpre as 18 missões das vilas com o mesmo herói',()=>best(h=>QST.filter(q=>h.q&&h.q[q.id]<0).length),18,{o:['divino',10]}]);
function fixTp(r){const t=r.tp;if(!t)return;if(typeof t!=='object'||!t.g||typeof t.g!=='object'){r.tp=null;return}for(const k in t.g)if(!TSL[t.g[k]]||!/^[0-4],[0-4]$/.test(k)||k===TEN||k===TAL)delete t.g[k];t.h=(Array.isArray(t.h)?t.h:[]).filter(k=>TSL[k]).slice(0,5);for(const k of['c','dc','n','w'])t[k]=Math.max(0,+t[k]||0)}
