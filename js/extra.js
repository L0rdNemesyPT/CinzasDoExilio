'use strict';
/* ===== SEGUNDA LEVA: classes, joias, essências, presságios, emoções, mecânicas, Atlas, desafios ===== */
/* ---------- armas e habilidades novas ---------- */
WF.bordao={n:['Vara Torta','Bordão de Viagem','Bordão de Ferro','Bordão do Peregrino','Bordão de Jade','Bordão Rúnico','Bordão do Vendaval','Bordão dos Mil Passos'],aps:1.4,cr:7,dm:1.38,two:1,g:'m',im:['crit',20]};
WF.bordao.n.forEach((n,i)=>addB('bordao'+i,{n,sl:'arma',f:'bordao',t:i,l:BL[i],w:WF.bordao}));
Object.assign(SK,{
 rajada:{n:'Rajada Perfurante',tp:'b',wf:'besta',k:'proj',c:.62,t:.85,mana:5,rng:7,n0:3,spr:.22,pierce:1,ic:['multi','#d8b07a'],lv:1,d:'Três virotes seguidos que atravessam quem apanham.'},
 granada:{n:'Granada Explosiva',tp:'b',wf:'besta',k:'comet',vis:'gr',c:2.5,t:.8,mana:11,cd:2.2,rng:6.5,r:1.8,conv:[.7,0,0,0],ic:['bomb','#ff8a3c'],lv:1,d:'Rola até ao grupo e rebenta em fogo.'},
 estilhacos:{n:'Estilhaços de Gelo',tp:'b',wf:'besta',k:'proj',c:.5,t:1,mana:9,rng:4.2,n0:8,spr:1.1,conv:[0,.7,0,0],ic:['shard','#7fd4ff'],lv:6,d:'Uma nuvem de gelo à queima-roupa. Congela quem está perto.'},
 voltagem:{n:'Virote Galvânico',tp:'b',wf:'besta',k:'proj',c:1.15,t:.95,mana:10,rng:7,n0:1,pierce:2,conv:[0,0,.7,0],raios:4,ic:['arrowL','#fff27a'],lv:12,d:'Atravessa a fila e solta raios em cada alvo.'},
 cerco:{n:'Tiro de Cerco',tp:'b',wf:'besta',k:'proj',c:3.4,t:1.7,mana:18,cd:4,rng:9,n0:1,ex:2.2,conv:[.4,0,0,0],ic:['snipe','#ffb03c'],lv:20,d:'Um virote pesado que faz tremer tudo onde cai.'},
 palma:{n:'Palma Gelada',tp:'m',wf:'bordao',k:'arc',c:1.2,t:.75,mana:4,rng:1.7,arc:1,conv:[0,.6,0,0],ic:['palm','#8fe0ff'],lv:1,d:'Golpes rápidos que arrefecem e congelam.'},
 onda:{n:'Onda Trovejante',tp:'m',wf:'bordao',k:'proj',c:1.05,t:1,mana:8,rng:4.6,n0:3,spr:.45,pierce:9,conv:[0,0,.7,0],pj:'raio',ic:['wave','#ffe45a'],lv:1,d:'Bate com o bordão e lança três ondas que atravessam tudo.'},
 sino:{n:'Sino da Tempestade',tp:'m',wf:'bordao',k:'orb',vis:'si',c:.75,t:.8,mana:15,cd:5,rng:3,r:2.8,dur:5,conv:[0,.3,.4,0],ic:['bell','#ffd84a'],lv:8,d:'Deixa um sino no chão. Cada badalada acerta em quem está à volta.'},
 vento:{n:'Passo do Vento',tp:'m',wf:'bordao',k:'dash',c:1.5,t:.5,mana:8,cd:2.5,rng:6.5,r:1.5,ic:['wind','#b0ffd8'],lv:5,d:'Desaparece e reaparece em cima do inimigo.'},
 punho:{n:'Punho do Dragão',tp:'m',wf:'bordao',k:'slam',c:2.1,t:1.2,mana:14,cd:2,rng:1.9,r:2.1,conv:[.7,0,0,0],after:.7,ic:['slam','#ff7a2a'],lv:18,d:'Concentra tudo num golpe de fogo que rebenta duas vezes.'},
 lancaosso:{n:'Lança de Osso',tp:'s',k:'proj',c:1.45,el:0,t:1,mana:8,rng:7,n0:1,pierce:2,pj:'osso',ic:['lance','#e8e0c8'],lv:1,d:'Osso afiado que atravessa a fila. Dano Físico.'},
 cadaver:{n:'Explosão de Cadáveres',tp:'s',k:'corpse',c:2.1,el:1,t:.75,mana:10,rng:7,r:1.9,ic:['skull','#ff7a3a'],lv:1,d:'Faz explodir os inimigos que acabaram de morrer.'},
 contagio:{n:'Contágio',tp:'s',k:'zone',vis:'nuvem',c:.7,el:4,t:.8,mana:11,cd:2.5,rng:6.5,r:2,dur:4.5,pois:35,ic:['curse','#7ae04a'],lv:6,d:'Uma nuvem de peste que come quem lá passa.'},
 oferenda:{n:'Oferenda de Sangue',tp:'s',k:'cry',ofe:1,t:.6,mana:14,cd:10,dur:7,ic:['skull','#ff4a6a'],lv:10,buff:1,d:'Durante 7 segundos os teus Guardiões batem muito mais depressa e com mais força.'}});
Object.assign(CLS,{
 mercenario:{n:'Mercenário',at:[12,12,7],d:'Besta e pólvora. Rajadas, granadas e distância curta. Sofre 9% menos dano.',sk:['rajada','granada'],w:'besta',sec:2},
 monge:{n:'Monge',at:[7,12,12],d:'Bordão, gelo e raio. O mais rápido de todos.',sk:['palma','onda'],w:'bordao',sec:6},
 bruxa:{n:'Bruxa',at:[9,7,14],d:'Comanda mortos e rebenta os que caem. Começa com Guardiões.',sk:['lancaosso','cadaver'],w:'varinha',sec:10}});
Object.assign(ASC,{
 inquisidor:{c:'mercenario',n:'Inquisidor',d:'Caça chefes e Raros sem piedade',b:[['Sentença',{physP:15},{fxCull:10}],['Olhar Frio',{critM:10},{critM:40,crit:30}],['Zelo',{as:5},{as:14}],['Armadura da Fé',{arP:15},{arP:40,dr:6}],['Sem Perdão',{atkP:15},{moreA:18}],['Vigília',{regenP:.3},{regenP:1.4,resA:8}]]},
 artilheiro:{c:'mercenario',n:'Artilheiro',d:'Mais projéteis e explosões maiores',b:[['Carregador Extra',{projP:15},{proj:1}],['Pólvora Fina',{fireP:15},{gF:15}],['Raio de Ação',{aoe:8},{aoe:24,areaP:30}],['Engenheiro',{cdr:6},{cdr:30}],['Perfurante',{projP:15},{pierce:3,pen:8}],['Colete Forrado',{lifeP:4},{lifeP:14}]]},
 vendaval:{c:'monge',n:'Filho do Vendaval',d:'Gelo e raio a cada golpe',b:[['Punhos de Trovão',{lightP:15},{gL:16}],['Mãos de Geada',{coldP:15},{gC:16}],['Corrente de Ar',{ms:4},{ms:14,evP:30}],['Eco do Golpe',{as:4},{fxEcho:14}],['Centelha Interior',{crit:20},{crit:60}],['Harmonia',{eleP:15},{pen:14,resA:8}]]},
 discipulo:{c:'monge',n:'Discípulo do Vazio',d:'Caos, escudo e golpes que se evitam',b:[['Respirar o Vazio',{chaosP:15},{gX:16}],['Corpo Ausente',{evP:15},{fxDodge:12}],['Véu',{esP:12},{esP:45,fxFull:1}],['Sede',{leech:.3},{leech:1.4}],['Foco',{atkP:15},{moreA:18}],['Desapego',{manaP:6},{fxMoM:25,manaP:18}]]},
 pactuante:{c:'bruxa',n:'Pactuante',d:'Um pacto com o fogo que consome tudo',b:[['Primeira Cláusula',{fireP:15},{gF:16}],['Chama Eterna',{ignC:8},{ignC:30,dot:60}],['Letra Pequena',{spP:15},{moreS:18}],['Rasto Ardente',{fireP:15},{fxTrail:1,fireP:40}],['Garantia',{lifeP:4},{lifeP:14,resF:15}],['Juros',{cs:5},{cs:15}]]},
 matriarcaS:{c:'bruxa',n:'Mãe do Sangue',d:'Mais Guardiões, mais fortes, e vida em troca',b:[['Prole',{minP:15},{minN:2}],['Leite Negro',{minP:15},{minP:90}],['Sangue Partilhado',{lok:4},{lok:25,leech:.8}],['Coração Extra',{lifeP:5},{lifeP:16}],['Linhagem',{spirit:12},{spirit:50}],['Rancor',{chaosP:15},{gX:14,moreS:8}]]}});
const CLR={guerreiro:{g:'m',d:'ar',k:'escudo'},arqueira:{g:'b',d:'ev',k:'aljava'},feiticeira:{g:'s',d:'es',k:'foco'},mercenario:{g:'b',d:'ar',k:'aljava',f:'besta'},monge:{g:'m',d:'ev',k:'escudo',f:'bordao'},bruxa:{g:'s',d:'es',k:'foco'}};

/* ---------- joias para a árvore ---------- */
[['Rubi','rubi','#ff4a3a'],['Esmeralda','esm','#4ae07a'],['Safira','saf','#4a8aff'],['Diamante','dia','#f0f8ff']].forEach(([n,k,c])=>addB('jo_'+k,{n:'Joia de '+n,sl:'joia',t:0,l:1,jc:c,jk:k}));
SLN.joia='Joia';const J8=(a,b)=>IL.map((l,i)=>[Math.round(a*(1+i*.13)),Math.round(b*(1+i*.16))]);
const jf=(n,t,k,a,b,on)=>af(n,t,k,'joia',J8(a,b),10,'j:'+on);
jf('Rubra','p','lifeP',2,3,'rubi');jf('Pesada','p','meleeP',7,11,'rubi');jf('De Ferro','p','physP',7,11,'rubi dia');jf('Ardente','p','fireP',7,11,'rubi saf');jf('Couraçada','p','arP',8,13,'rubi');
jf('Certeira','p','projP',7,11,'esm');jf('Fugidia','p','evP',8,13,'esm');jf('Venenosa','p','chaosP',7,11,'esm saf');jf('Letal','p','atkP',6,10,'esm rubi');
jf('Arcana','p','spP',7,11,'saf');jf('Glacial','p','coldP',7,11,'saf esm');jf('Elétrica','p','lightP',7,11,'saf esm');jf('Velada','p','esP',8,13,'saf');jf('Do Coveiro','p','minP',8,13,'saf dia');jf('Suprema','p','dmgP',6,9,'dia');
jf('da Pressa','s','as',2,3,'esm rubi');jf('do Verbo','s','cs',2,3,'saf');jf('do Olho','s','crit',7,12,'esm saf dia');jf('do Algoz','s','critM',5,8,'esm rubi dia');jf('do Escudo','s','resA',2,4,'rubi esm saf dia');jf('do Passo','s','ms',1,2,'esm');jf('do Sangue','s','regen',2,4,'rubi');jf('do Eco','s','areaP',7,11,'rubi saf');jf('da Agonia','s','dot',7,11,'esm saf');jf('do Impacto','s','stun',10,16,'rubi');
/* ---------- atributos dessacrados (só com Ossos Antigos, do Abismo) ---------- */
const df=(n,t,k,sl,v,on)=>{af(n,t,k,sl,v,10,on);AF[AF.length-1].des=1};
const D4=(a,b)=>IL.map((l,i)=>i<3?null:[Math.round(a*(.55+i*.065)),Math.round(b*(.55+i*.065))]).map((v,i)=>i<3?[Math.max(1,Math.round(a*.5)),Math.max(1,Math.round(b*.55))]:v);
df('Profanado','p','gX','arma aljava foco luvas amuleto',D4(10,15));df('Sepulto','p','lifeP','peito cinto elmo escudo',D4(6,9));df('Exumado','p','auraE','elmo amuleto peito',D4(9,14));df('Amaldiçoado','p','physT','peito escudo elmo',D4(12,18));df('Dos Vermes','p','moreA','luvas anel aljava',D4(5,8));df('Da Ossada','p','moreS','foco anel amuleto',D4(5,8));
df('da Cova','s','resX','elmo peito luvas botas cinto anel amuleto escudo foco aljava',D4(18,25));df('do Além','s','fxDodge','botas elmo peito',D4(4,6));df('do Sudário','s','pen','arma amuleto anel luvas',D4(8,12));df('da Podridão','s','poisC','arma aljava luvas anel',D4(18,26));df('do Coveiro','s','lok','cinto botas',D4(15,25));

/* ---------- essências ---------- */
const ESS={corpo:{n:'Essência do Corpo',c:'#ff6a6a',g:'+Vida'},mente:{n:'Essência da Mente',c:'#6aa0ff',g:'+Mana'},batalha:{n:'Essência da Batalha',c:'#e8c070',g:'Dano da arma, ou Dano de Ataque'},saber:{n:'Essência do Saber',c:'#c08aff',g:'Dano de Feitiço'},chama:{n:'Essência da Chama',c:'#ff8a3c',g:'Fogo: dano em armas, resistência no resto'},geada:{n:'Essência da Geada',c:'#7fd4ff',g:'Gelo: dano em armas, resistência no resto'},faisca:{n:'Essência da Faísca',c:'#ffe45a',g:'Raio: dano em armas, resistência no resto'},pressa:{n:'Essência da Pressa',c:'#8cff6a',g:'Velocidade'},olho:{n:'Essência do Olhar',c:'#ffb0d0',g:'Crítico'},casca:{n:'Essência da Casca',c:'#b8c8d8',g:'Defesas'},ruina:{n:'Essência da Ruína',c:'#b04aff',g:'Caos: dano em armas, resistência no resto'}};
const ESK={corpo:['life'],mente:['mana','manaR'],batalha:['wP','qPh','bowP','atkP'],saber:['moreS','spP'],chama:['nF','gF','fireP','resF'],geada:['nC','gC','coldP','resC'],faisca:['nL','gL','lightP','resL'],pressa:['wAs','cs','ms','as'],olho:['wCr','critS','critA','crit','critM'],casca:['dP','lar','lev','les','es','ar','ev'],ruina:['chaosP','gemX','resX']};
/* ---------- presságios: mudam o próximo uso de uma orbe ---------- */
const OMN={exal:{n:'Presságio da Fartura',c:'#fff0c0',o:'exal',d:'O próximo Orbe Exaltado junta 2 atributos.'},caos:{n:'Presságio da Troca Justa',c:'#d8a86a',o:'caos',d:'O próximo Orbe do Caos tira o atributo mais fraco.'},anul:{n:'Presságio da Poda',c:'#e8e8f0',o:'anul',d:'O próximo Orbe da Anulação tira o atributo mais fraco.'},divino:{n:'Presságio da Bênção',c:'#ffe48a',o:'divino',d:'O próximo Orbe Divino só pode subir os valores.'},corr:{n:'Presságio da Sorte Negra',c:'#d02a3a',o:'corr',d:'A próxima Corrupção nunca estraga o item.'},morte:{n:'Presságio do Regresso',c:'#8cffb0',d:'Se morreres numa dungeon, levantas-te uma vez com metade da Vida.'}};
/* ---------- emoções: ungir amuletos ---------- */
const EMO={ira:{n:'Ira Destilada',c:'#ff5a4a'},medo:{n:'Medo Destilado',c:'#b8a0ff'},inveja:{n:'Inveja Destilada',c:'#8ce04a'},culpa:{n:'Culpa Destilada',c:'#8ab0c8'}};
/* ossos: orbe especial */
ORB.osso={n:'Osso Antigo',s:'Osso',c:'#d8d0a8',w:0,d:'Junta a um Raro um atributo dessacrado, que só existe assim (máx. 6 atributos, 1 dessacrado).'};
/* ---------- mecânicas de topo ---------- */
const FRG={fenda:{n:'Estilhaço de Fenda',c:'#c57aff',b:'fendaB',t:'O Coração da Fenda'},ritual:{n:'Selo do Ritual',c:'#ff5a5a',b:'ritualB',t:'O Círculo do Nevoeiro'},delirio:{n:'Caco de Espelho',c:'#d8e0f0',b:'delirioB',t:'O Outro Lado'},abismo:{n:'Vértebra Funda',c:'#8cff8a',b:'abismoB',t:'O Fundo do Poço'}},FRN=15;
Object.assign(BOSS,{fendaB:{n:'Xalath, a Mão da Fenda',el:4,mv:['invoca','chuva','carga','leque','nova'],ad:'olho',sp:2,pin:1},ritualB:{n:'O Rei do Nevoeiro',el:0,mv:['chama','carga','invoca','chuva','smash'],ad:'lobo',sp:1.9,pin:1},delirioB:{n:'A Voz de Dentro',el:3,mv:['leque','nova','chuva','chama'],ad:'espetro',sp:1.6,pin:1},abismoB:{n:'O Senhor do Poço',el:2,mv:['smash','nova','invoca','chama','carga'],ad:'esqueleto',sp:1.4,pin:1}});
Object.assign(MOB,{exilado:{n:'Exilado Rival',hp:1.7,dm:1.25,sp:2.2,at:1,ex:1,arm:.15},exilada:{n:'Exilada Rival',hp:1.3,dm:1.2,sp:1.9,at:1.2,r:6,pj:'seta',ex:1}});
BOSS.guardiao.pin=1;BOSS.vazio.pin=1;
/* novos Únicos: joias e chefes de topo */
const uj=(id,n,b,il,c,m,f,o)=>uq(id,n,b,il,c,m,f,o);
uj('j1','Fragmento de Sol','jo_rubi',20,'ff8a2a ffe48a',[['fireP',18,26],['ignC',8,12],['resF',8,12]],'Ainda aquece a mão.');
uj('j2','Olho de Víbora','jo_esm',34,'2a8a3a c8ff6a',[['poisC',12,18],['crit',18,26],['as',4,6]],'Pisca quando não estás a ver.');
uj('j3','Memória de Ninguém','jo_saf',48,'3a5ac8 d8e8ff',[['gem',1,1],['manaP',8,12],['cs',4,6]],'Lembras-te disto. Nunca aconteceu.',{w:4});
uj('j4','Lágrima Perfeita','jo_dia',66,'ffffff c8f0ff',[['dmgP',22,30],['resA',8,12],['lifeP',5,8]],'Sem um único defeito. Desconfia.',{w:3});
uj('p1','Mão de Xalath','luev6',78,'3a1a5a e07aff',[['dP',140,180],['proj',1,1],['gX',10,15],['as',10,14]],'Mexe os dedos sozinha, de noite.',{pb:'fenda'});
uj('p2','Anel da Fenda','ane5',76,'2a103a c06aff',[['gX',12,18],['critM',25,35],['resA',10,14],['life',50,70]],'Dentro dele cabe um corredor sem fim.',{pb:'fenda'});
uj('p3','Coroa do Nevoeiro','elev6',78,'5a7a6a d8fff0',[['dP',140,180],['spirit',40,50],['fxDodge',8,11],['auraE',20,28]],'Quem a usa deixa de ser visto. Depois, deixa de ser lembrado.',{pb:'ritual'});
uj('p4','Cinta de Hastes','cin7',76,'6a3a2a ffb08a',[['life',100,130],['str',30,45],['dex',30,45],['fxFrenzy',10,10]],'Ainda sangra na lua cheia.',{pb:'ritual'});
uj('p5','Espelho Calado','esc7',78,'b8c0d0 ffffff',[['dP',130,170],['block',10,14],['fxBlockLife',5,7],['spP',60,90],['resL',25,35]],'Mostra-te. Só não diz quando.',{pb:'delirio'});
uj('p6','Fio de Pensamento','amu2',76,'c8c8e8 fff0a0',[['gem',2,2],['fxEcho',12,16],['manaP',15,20]],'Puxa a ponta e não acaba.',{pb:'delirio'});
uj('p7','Couraça do Poço','pear7',78,'3a4a3a 8cff8a',[['dP',170,220],['life',120,150],['minN',2,2],['physT',18,25]],'Foi feita com quem lá ficou.',{pb:'abismo'});
uj('p8','Última Pá','martelo7',78,'8a8a7a a8ff9a',[['wP',190,240],['wC',60,90],['fxExpl',25,35],['aoe',15,20]],'Abriu o buraco. Fechou o mundo.',{pb:'abismo'});
for(const u of UQ)UQM[u.id]=u;
UQ.forEach(u=>{if(u.src==null&&u.il<=50&&!u.vz&&!u.pb){let b=0;DUNG.forEach((d,i)=>{if(d.l<=u.il+2)b=i});u.src=b}});
const uSrc2=u=>u.pg?'Chefes do Atlas com Perigo '+u.pg+' ou mais':u.tp?'Templo Soterrado: '+BOSS.rainhaR.n:u.un?'Atlas: '+SUN[u.un][0]:u.pb?BOSS[FRG[u.pb].b].n+' ('+FRG[u.pb].t+')':u.sg?'Cercos a castelos, a partir do nível '+Math.max(20,u.il-3):u.pv?'O Guardião no fim das Provações, a partir do nível '+Math.max(16,u.il-3):uSrc(u),uWild=u=>!u.pg&&!u.tp&&!u.un&&!u.vz&&!u.pb&&!u.sg&&!u.pv;

/* ---------- árvore do Atlas ---------- */
const ATL=[
 {n:'Cartografia',c:'#e8c890',i:'map',l:[['+15% de Pedras-Guia encontradas',{mapa:15}],['+20% de Pedras-Guia encontradas',{mapa:20}],['+10% de grupos de monstros',{pk:10}],['+30% de Pedras-Guia encontradas',{mapa:30}],['As pedras podem vir 1 nível acima mais vezes',{sobe:25}]]},
 {n:'Fortuna',c:'#ffd24a',i:'gold',l:[['+15% de Raridade',{rar:15}],['+30% de Ouro',{ouro:30}],['+25% de Raridade',{rar:25}],['+25% de Orbes',{orbe:25}],['+40% de Raridade',{rar:40}]]},
 {n:'Horda',c:'#ff7a5a',i:'skull',l:[['+8% de grupos',{pk:8}],['+25% de monstros Raros',{rr:25}],['+10% de XP',{xp:10}],['+12% de grupos',{pk:12}],['+15% de XP',{xp:15}]]},
 {n:'Tiranos',c:'#ff9a4a',i:'boss',l:[['Chefes largam +1 item',{boss:1}],['+30% de Únicos dos chefes',{uni:30}],['Chefes largam +1 item',{boss:1}],['+30% de fragmentos dos chefes',{key:30}],['+60% de Únicos dos chefes',{uni:60}]]},
 {n:'Fenda',c:'#c57aff',i:'fenda',l:[['+30% de Fendas',{fenda:30}],['Fendas duram mais 3 segundos',{fendaT:3}],['+40% de Fendas',{fenda:40}],['+1 Estilhaço por Fenda',{fendaF:1}],['+2 Estilhaços por Fenda',{fendaF:2}]]},
 {n:'Ritual',c:'#ff5a5a',i:'ritual',l:[['+30% de Rituais',{ritual:30}],['+30% de Tributo',{tri:30}],['+40% de Rituais',{ritual:40}],['+1 Selo por Ritual',{ritualF:1}],['+60% de Tributo',{tri:60}]]},
 {n:'Delírio',c:'#d8e0f0',i:'delirio',l:[['+30% de Espelhos',{delirio:30}],['O Delírio dura mais 10 segundos',{delT:10}],['+40% de Espelhos',{delirio:40}],['+1 Emoção por Espelho',{emo:1}],['+1 Caco por Espelho',{delirioF:1}]]},
 {n:'Abismo',c:'#8cff8a',i:'abismo',l:[['+30% de Abismos',{abismo:30}],['+30% de Essências presas',{essencia:30}],['+40% de Abismos',{abismo:40}],['+1 Osso por Abismo',{osso:1}],['+1 Vértebra por Abismo',{abismoF:1}]]}];
const atlPts=()=>Object.keys(A.mt).length+Object.keys(A.mb).length+Object.keys(A.pk).length*2,atlFree=()=>atlPts()-A.at.length;
const atlSum=()=>{const o={};for(const i of A.at){const m=ATL[i/5|0].l[i%5][1];for(const k in m)o[k]=(o[k]||0)+m[k]}return o};

/* ---------- desafios ---------- */
const best=f=>Math.max(0,...A.heroes.map(f));
const CHL=[
 ['lv10','Aprendiz','Chega ao nível 10',()=>best(h=>h.lv),10,{o:['regio',2]}],['lv30','Veterano','Chega ao nível 30',()=>best(h=>h.lv),30,{o:['exal',2]}],['lv60','Lenda','Chega ao nível 60',()=>best(h=>h.lv),60,{o:['divino',2]}],['lv90','Imortal','Chega ao nível 90',()=>best(h=>h.lv),90,{o:['divino',8]}],
 ['a1','A Costa','Vence o Solar do Conde',()=>best(h=>h.prog.d4?1:0),1,{s:1}],['a2','O Deserto','Vence a Cidadela do Sol',()=>best(h=>h.prog.d8?1:0),1,{s:1,o:['alq',3]}],['a3','A Selva','Vence o Templo do Eclipse',()=>best(h=>h.prog.d12?1:0),1,{s:2}],['a4','As Cinzas','Vence o Trono de Cinza',()=>best(h=>h.prog.d16?1:0),1,{o:['exal',5]}],
 ['k1','Caçador','Mata 1000 monstros',()=>A.st.k||0,1000,{g:800}],['k2','Exterminador','Mata 20 000 monstros',()=>A.st.k||0,20000,{o:['caos',10]}],['b1','Sem Reis','Vence 50 chefes',()=>A.st.b||0,50,{o:['exal',4]}],
 ['asc','Outro Caminho','Escolhe uma Ascendência',()=>best(h=>h.asc?1:0),1,{s:1}],['asc8','Completo','Gasta 8 pontos de Ascendência',()=>best(h=>h.ascn.length),8,{o:['divino',3]}],['cl','Muitas Vidas','Leva 3 classes ao nível 20',()=>new Set(A.heroes.filter(h=>h.lv>=20).map(h=>h.c)).size,3,{o:['exal',5]}],
 ['u10','Colecionador','Encontra 10 Únicos',()=>Object.keys(A.uq).length,10,{o:['caos',4]}],['u50','Museu','Encontra 50 Únicos',()=>Object.keys(A.uq).length,50,{o:['divino',4]}],['u100','Tesouro Nacional','Encontra 100 Únicos',()=>Object.keys(A.uq).length,100,{o:['divino',12]}],
 ['cr','Mãos de Ferreiro','Usa 50 orbes na Bancada',()=>A.st.cr||0,50,{o:['regio',6]}],['es','Quebra-Cristais','Usa 5 Essências',()=>A.st.es||0,5,{s:1}],['jo','Joalheiro','Encaixa 3 Joias na árvore',()=>best(h=>Object.keys(h.jw).length),3,{o:['exal',3]}],['un','Perfumista','Unge um amuleto',()=>A.st.un||0,1,{o:['exal',3]}],
 ['fe','Do Outro Lado','Fecha 10 Fendas',()=>A.st.fenda||0,10,{f:['fenda',5]}],['ri','Devoto','Completa 10 Rituais',()=>A.st.ritual||0,10,{f:['ritual',5]}],['de','Lúcido','Sai de 10 Delírios',()=>A.st.delirio||0,10,{f:['delirio',5]}],['ab','Vertigem','Fecha 10 Abismos',()=>A.st.abismo||0,10,{f:['abismo',5]}],
 ['m1','Cartógrafo','Vence 10 vezes com Pedras-Guia',()=>A.st.m||0,10,{o:['alq',8]}],['m15','Fim do Caminho','Vence com uma Pedra-Guia de nível 15',()=>A.best||0,15,{o:['divino',5]}],['pn','Os Quatro','Vence os 4 chefes das mecânicas',()=>Object.keys(FRG).filter(k=>A.pk[k]).length,4,{o:['divino',10]}],['vz','Silêncio','Vence o Arauto do Vazio',()=>A.pk.vazio?1:0,1,{o:['divino',10]}]];
const chlOK=c=>!A.ch[c[0]]&&c[3]()>=c[4];
const cnt=(k,n=1)=>{A.st[k]=(A.st[k]||0)+n};
/* registo único das moedas novas */
const CUR={ess:ESS,om:OMN,emo:EMO,frag:FRG};
