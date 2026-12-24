'use strict';
/* ===== DADOS DO JOGO ===== */
const EL=['ph','f','c','l','x'],ELN=['Físico','Fogo','Gelo','Raio','Caos'],ELC=['#e8dcc4','#ff8a3c','#7fd4ff','#ffe45a','#c57aff'];
/* ---------- biomas: org = chão natural, laje = pedra trabalhada ---------- */
const BIO={
 praia:{fl:'org',g:'#a8935f',g2:'#b7a26c',p:'#8d7748',s:'#5b5136',wa:'#1f5a6e',wall:'rocha',deco:['rocha','destroco','palmeira','ossos'],dk:.5},
 bosque:{fl:'org',g:'#46562f',g2:'#546437',p:'#6d5a3a',s:'#33401f',wa:'#234a55',wall:'arvore',deco:['carvalho','rocha','cogumelos','toco'],dk:.66},
 cripta:{fl:'laje',g:'#6c665e',g2:'#7a736a',s:'#3a3632',wa:'#1a2a30',wall:'tijolo',wc:'#6f675c',deco:['coluna','caixao','vela','ossos'],dk:.76},
 solar:{fl:'laje',g:'#6e4a38',g2:'#7c5542',s:'#3a2219',wa:'#3a1414',wall:'tijolo',wc:'#84604e',deco:['coluna','vela','barril','estatua'],dk:.72},
 dunas:{fl:'org',g:'#b98f55',g2:'#c79d62',p:'#a07a45',s:'#7a5a30',wa:'#2f7a80',wall:'arenito',deco:['cato','ossos','rocha','vasos'],dk:.42},
 minas:{fl:'org',g:'#6b5038',g2:'#785b40',p:'#8a6a3a',s:'#3e2c1c',wa:'#b8a020',wall:'rochaE',deco:['ouro','barril','rocha','vela'],dk:.78},
 tumulo:{fl:'laje',g:'#a08654',g2:'#ae935f',s:'#5a4626',wa:'#2a4a40',wall:'tijolo',wc:'#b39560',deco:['coluna','vasos','caixao','estatua'],dk:.72},
 cidadela:{fl:'laje',g:'#b8a888',g2:'#c4b494',s:'#6a5a3a',wa:'#2a6a7a',wall:'tijolo',wc:'#d0bd94',deco:['coluna','estatua','vasos','vela'],dk:.5},
 pantano:{fl:'org',g:'#4a4f2e',g2:'#565a34',p:'#5d5030',s:'#2e331c',wa:'#3a5a2a',wall:'morta',deco:['morta','cogumelos','ossos','toco'],dk:.72},
 selva:{fl:'org',g:'#3f6a30',g2:'#4c7a38',p:'#6b5a34',s:'#28451d',wa:'#1f6a5a',wall:'selva',deco:['palmeira','cogumelos','estatua','rocha'],dk:.58},
 esgoto:{fl:'laje',g:'#56604f',g2:'#626d5a',s:'#2c3428',wa:'#4a7a22',wall:'tijolo',wc:'#5c6a56',deco:['barril','ossos','coluna','cogumelos'],dk:.78},
 templo:{fl:'laje',g:'#544a62',g2:'#60566f',s:'#2a2236',wa:'#5a1f7a',wall:'tijolo',wc:'#5b4f70',deco:['coluna','cristal','vela','estatua'],dk:.76},
 gelo:{fl:'org',g:'#c3d0d8',g2:'#d5e0e6',p:'#9fb0bc',s:'#7e94a4',wa:'#5a9ec4',wall:'neve',deco:['pinheiroN','cristalG','rocha','pinheiroN'],dk:.45},
 fortaleza:{fl:'laje',g:'#8c939a',g2:'#9aa1a8',s:'#4e555c',wa:'#6aa6c8',wall:'tijolo',wc:'#8d949c',deco:['barril','estatua','coluna','cristalG'],dk:.62},
 forja:{fl:'org',g:'#40363a',g2:'#4b4044',p:'#5a4038',s:'#251d20',wa:'#ff6a1e',lava:1,wall:'basalto',deco:['cristalF','ossos','rocha','barril'],dk:.72},
 trono:{fl:'laje',g:'#5a5456',g2:'#686163',s:'#2a2627',wa:'#ff5a1a',lava:1,wall:'tijolo',wc:'#5d5557',deco:['coluna','estatua','cristalF','ossos'],dk:.72},
 vazio:{fl:'org',g:'#3a2c52',g2:'#46365f',p:'#5a3a7a',s:'#1f1630',wa:'#8a3ad0',lava:1,wall:'vazio',deco:['cristal','cristal','ossos','cristal'],dk:.72}};

/* ---------- monstros: hp/dano relativos, sp velocidade, r alcance, el tipo de dano ---------- */
const MOB={
 afogado:{n:'Afogado',hp:1.1,dm:1,sp:1.25,at:1.3},caranguejo:{n:'Caranguejo de Pedra',hp:1.3,dm:.8,sp:1.5,at:1.2,arm:.3},
 goblin:{n:'Saqueador',hp:.7,dm:.8,sp:2.2,at:.9},lobo:{n:'Lobo Raivoso',hp:.8,dm:.9,sp:2.8,at:.9},
 esqueleto:{n:'Esqueleto',hp:1,dm:1,sp:1.7,at:1.1},arqueiro:{n:'Esqueleto Arqueiro',hp:.7,dm:.85,sp:1.5,at:1.6,r:6,pj:'seta'},
 xama:{n:'Xamã',hp:.9,dm:1,sp:1.3,at:1.9,r:5.5,el:1,pj:'bola'},aranha:{n:'Aranha',hp:.6,dm:.75,sp:2.7,at:.8,el:4},
 harpia:{n:'Morcego Vil',hp:.5,dm:.7,sp:3,at:.8,fly:1},orc:{n:'Bruto',hp:1.8,dm:1.5,sp:1.4,at:1.6},
 troll:{n:'Gigante',hp:3.2,dm:2.1,sp:1.1,at:2.1,big:1},cultista:{n:'Cultista',hp:.8,dm:1,sp:1.4,at:1.7,r:5.5,el:4,pj:'caos'},
 escorpiao:{n:'Escorpião',hp:1,dm:1.05,sp:2,at:1.1,el:4},mumia:{n:'Múmia',hp:1.5,dm:1.2,sp:1,at:1.5},
 espetro:{n:'Espetro',hp:.7,dm:1,sp:1.8,at:1.4,el:2,fly:1},sapo:{n:'Sapo do Lodo',hp:.9,dm:.9,sp:1.8,at:1.3,r:4.5,el:4,pj:'caos'},
 planta:{n:'Devoradora',hp:1.3,dm:1.2,sp:.9,at:1.4,r:3.2,el:4,pj:'caos'},guarda:{n:'Guarda Caído',hp:1.5,dm:1.2,sp:1.6,at:1.3,arm:.3},
 lancador:{n:'Lanceiro',hp:1.1,dm:1.2,sp:1.7,at:1.4,r:1.7},magoG:{n:'Bruxa do Gelo',hp:.8,dm:1.1,sp:1.3,at:1.8,r:6,el:2,pj:'gelo'},
 magoL:{n:'Oráculo',hp:.8,dm:1.1,sp:1.3,at:1.8,r:6,el:3,pj:'raio'},diabrete:{n:'Diabrete',hp:.6,dm:.85,sp:2.4,at:1,el:1},
 demonio:{n:'Demónio',hp:2.1,dm:1.6,sp:1.6,at:1.5,el:1,big:1},golemP:{n:'Golem',hp:3.4,dm:2,sp:1,at:2.2,arm:.4,big:1},
 olho:{n:'Olho do Vazio',hp:.8,dm:1.1,sp:1.5,at:1.6,r:6,el:4,pj:'caos',fly:1}};
/* chefes: mv = ataques (smash, nova, leque, chama, carga, chuva, invoca) */
const BOSS={
 capitao:{n:'Capitão Afogado',el:2,mv:['smash','leque','invoca'],ad:'afogado',sp:1.5},
 matriarca:{n:'Matriarca Uivante',el:0,mv:['carga','invoca','smash'],ad:'lobo',sp:2.4},
 reiosso:{n:'Rei de Osso',el:0,mv:['smash','invoca','leque'],ad:'esqueleto',sp:1.4},
 conde:{n:'Conde Varek',el:4,mv:['leque','nova','chuva','carga'],ad:'harpia',sp:1.8},
 rainhaE:{n:'Rainha Escorpião',el:4,mv:['carga','leque','chuva'],ad:'escorpiao',sp:1.9},
 golemE:{n:'Colosso de Enxofre',el:1,mv:['smash','nova','chuva'],ad:'goblin',sp:1.1},
 farao:{n:'Faraó Sem Nome',el:1,mv:['chama','invoca','chuva'],ad:'mumia',sp:1.3},
 minotauro:{n:'Minotauro Solar',el:0,mv:['carga','smash','nova'],ad:'guarda',sp:1.9},
 bruxa:{n:'Bruxa do Lodo',el:4,mv:['chuva','leque','invoca'],ad:'sapo',sp:1.4},
 xamaA:{n:'Xamã Ancião',el:3,mv:['chuva','leque','nova'],ad:'xama',sp:1.4},
 maeA:{n:'Mãe das Aranhas',el:4,mv:['invoca','carga','leque'],ad:'aranha',sp:2},
 eclipse:{n:'Sacerdote do Eclipse',el:4,mv:['nova','chuva','leque','invoca'],ad:'cultista',sp:1.5},
 gigante:{n:'Jotnar, o Gigante',el:2,mv:['smash','chama','nova'],ad:'lobo',sp:1.2},
 general:{n:'General Caído',el:3,mv:['carga','smash','leque','invoca'],ad:'guarda',sp:1.7},
 dragao:{n:'Dragão da Brasa',el:1,mv:['chama','chuva','smash','leque'],ad:'diabrete',sp:1.4},
 soberano:{n:'Soberano de Cinza',el:1,mv:['smash','nova','chuva','carga','leque'],ad:'demonio',sp:1.7},
 guardiao:{n:'Guardião da Provação',el:0,mv:['smash','carga','nova'],ad:'esqueleto',sp:1.6},
 vazio:{n:'O Arauto do Vazio',el:4,mv:['nova','chuva','chama','leque','invoca','smash'],ad:'olho',sp:1.7}};
/* ---------- campanha ---------- */
const DUNG=[
 {id:'d1',a:1,n:'Praia dos Náufragos',l:1,b:'praia',m:['afogado','caranguejo','goblin'],boss:'capitao'},
 {id:'d2',a:1,n:'Bosque Uivante',l:3,b:'bosque',m:['lobo','goblin','aranha'],boss:'matriarca'},
 {id:'d3',a:1,n:'Cripta Esquecida',l:6,b:'cripta',m:['esqueleto','arqueiro','harpia'],boss:'reiosso'},
 {id:'d4',a:1,n:'Solar do Conde',l:9,b:'solar',m:['harpia','cultista','guarda'],boss:'conde'},
 {id:'d5',a:2,n:'Dunas Rubras',l:12,b:'dunas',m:['escorpiao','goblin','lancador'],boss:'rainhaE'},
 {id:'d6',a:2,n:'Minas de Enxofre',l:15,b:'minas',m:['goblin','orc','golemP','aranha'],boss:'golemE'},
 {id:'d7',a:2,n:'Túmulos de Areia',l:18,b:'tumulo',m:['mumia','esqueleto','escorpiao','magoL'],boss:'farao'},
 {id:'d8',a:2,n:'Cidadela do Sol',l:21,b:'cidadela',m:['guarda','lancador','magoL','arqueiro'],boss:'minotauro'},
 {id:'d9',a:3,n:'Pântano Febril',l:24,b:'pantano',m:['sapo','planta','afogado','aranha'],boss:'bruxa'},
 {id:'d10',a:3,n:'Selva dos Ídolos',l:27,b:'selva',m:['orc','xama','planta','lobo'],boss:'xamaA'},
 {id:'d11',a:3,n:'Esgotos Alagados',l:30,b:'esgoto',m:['aranha','sapo','afogado','cultista'],boss:'maeA'},
 {id:'d12',a:3,n:'Templo do Eclipse',l:33,b:'templo',m:['cultista','espetro','demonio','magoL'],boss:'eclipse'},
 {id:'d13',a:4,n:'Passo Gelado',l:36,b:'gelo',m:['lobo','magoG','troll','espetro'],boss:'gigante'},
 {id:'d14',a:4,n:'Fortaleza Quebrada',l:40,b:'fortaleza',m:['guarda','arqueiro','lancador','magoG'],boss:'general'},
 {id:'d15',a:4,n:'Forja do Abismo',l:44,b:'forja',m:['diabrete','demonio','golemP','xama'],boss:'dragao'},
 {id:'d16',a:4,n:'Trono de Cinza',l:48,b:'trono',m:['demonio','guarda','diabrete','cultista'],boss:'soberano'}];
const ACTN=['','Ato I · A Costa','Ato II · O Deserto','Ato III · A Selva','Ato IV · As Cinzas'];
const TRIAL=[{id:'t1',n:'Provação do Sangue',l:16,b:'tumulo',m:['esqueleto','mumia','guarda']},{id:'t2',n:'Provação da Sombra',l:30,b:'templo',m:['cultista','espetro','esqueleto']},{id:'t3',n:'Provação do Gelo',l:44,b:'fortaleza',m:['guarda','magoG','espetro']},{id:'t4',n:'Provação do Abismo',l:62,b:'vazio',m:['demonio','olho','cultista']}];
const MAPN={praia:'Enseada Perdida',bosque:'Mata Sombria',cripta:'Catacumbas',solar:'Mansão em Ruínas',dunas:'Mar de Areia',minas:'Galerias Fundas',tumulo:'Necrópole',cidadela:'Praça Dourada',pantano:'Charco Negro',selva:'Trilho dos Ídolos',esgoto:'Canais Podres',templo:'Santuário Profano',gelo:'Glaciar',fortaleza:'Bastilha',forja:'Coração de Lava',trono:'Salão das Cinzas',vazio:'Fenda do Vazio'};
const mapLvl=t=>49+t*2;
const WMOD=[{k:'hp',n:'Monstros têm +{v}% de Vida',v:[20,50],q:.55},{k:'dm',n:'Monstros causam +{v}% de Dano',v:[10,28],q:.9},{k:'sp',n:'Monstros são {v}% mais rápidos',v:[12,28],q:.8},{k:'pk',n:'+{v}% de grupos de monstros',v:[15,35],q:.4},{k:'rr',n:'+{v}% de monstros Raros',v:[30,80],q:.35},{k:'res',n:'-{v}% às tuas Resistências',v:[6,16],q:1.4},{k:'mres',n:'Monstros têm +{v}% de Resistência Elemental',v:[12,28],q:.8},{k:'boss',n:'Chefe com +{v}% de Vida e Dano',v:[15,40],q:.6},{k:'reg',n:'Regeneras {v}% menos Vida e Mana',v:[25,50],q:.6}];
const RMOD={rapido:{n:'Veloz',c:'#8cff6a'},vigor:{n:'Vigoroso',c:'#ff7a6a'},blind:{n:'Blindado',c:'#c8d0da'},fogo:{n:'Incendiário',c:'#ff8a3c'},gelo:{n:'Gélido',c:'#7fd4ff'},raio:{n:'Trovejante',c:'#ffe45a'},regen:{n:'Regenerador',c:'#5ae08a'},vamp:{n:'Vampírico',c:'#e04060'},expl:{n:'Explosivo',c:'#ffb03c'},furia:{n:'Aura de Fúria',c:'#ff5a3c'}};

/* ---------- classes ---------- */
const CLS={
 guerreiro:{n:'Guerreiro',at:[16,8,7],d:'Corpo a corpo. Muita vida e armadura, sofre 9% menos dano e tem golpes que fazem tremer o chão.',sk:['pesado','terramoto'],w:'maca',sec:0},
 arqueira:{n:'Arqueira',at:[8,16,7],d:'Arco e destreza. Mantém a distância e enche o ecrã de flechas.',sk:['tiro','salva'],w:'arco',sec:4},
 feiticeira:{n:'Feiticeira',at:[7,8,16],d:'Fogo, gelo e raio. Frágil, mas limpa salas inteiras.',sk:['bolafogo','faisca'],w:'varinha',sec:8}};
/* ascendências: 6 ramos de pequeno + notável */
const ASC={
 colosso:{c:'guerreiro',n:'Colosso',d:'Terramotos gigantes e um corpo de pedra',b:[['Punho da Montanha',{aoe:10},{aoe:25,areaP:40}],['Pele de Granito',{arP:15},{arP:50,resA:8}],['Coração de Titã',{lifeP:5},{lifeP:15,regenP:1}],['Peso Esmagador',{meleeP:15},{moreM:18}],['Abalo',{stun:20},{stun:60,physP:40}],['Inquebrável',{block:4},{block:10,dr:6}]]},
 carniceiro:{c:'guerreiro',n:'Carniceiro',d:'Sangue, velocidade e roubo de vida',b:[['Sede de Sangue',{leech:.4},{leech:1.5,lifeP:6}],['Frenesim',{as:5},{as:16,ms:6}],['Ferida Aberta',{physP:15},{bleedC:40,dot:40}],['Executor',{crit:20},{critM:35,crit:40}],['Fúria Viva',{atkP:15},{moreA:15}],['Sem Medo',{lok:8},{lok:40,lifeP:8}]]},
 falcao:{c:'arqueira',n:'Olho de Falcão',d:'Críticos certeiros e chuva de projéteis',b:[['Olhar Mortal',{crit:20},{crit:70}],['Ponto Fraco',{critM:12},{critM:45}],['Flecha Gémea',{projP:15},{proj:1}],['Trespassar',{projP:15},{pierce:2,projP:30}],['Vento de Cauda',{as:5},{as:12,ms:10}],['Caçadora Elemental',{eleP:15},{pen:12,eleP:30}]]},
 vibora:{c:'arqueira',n:'Víbora',d:'Veneno que não para e uma sombra difícil de acertar',b:[['Presas',{chaosP:15},{poisC:40}],['Toxina Pura',{dot:15},{dot:70}],['Escorregadia',{evP:15},{evP:60}],['Sangue Frio',{lifeP:4},{lifeP:12,resX:20}],['Praga',{aoe:8},{aoe:20,chaosP:40}],['Bote Rápido',{as:5},{moreA:15}]]},
 tempestade:{c:'feiticeira',n:'Senhora da Tempestade',d:'Dano elemental puro e lançamento rápido',b:[['Condutora',{lightP:15},{shockE:50,lightP:40}],['Olho do Furacão',{cs:5},{cs:15}],['Força dos Elementos',{eleP:15},{moreS:18}],['Quebra-Escudos',{eleP:15},{pen:15}],['Fonte Arcana',{manaP:8},{manaP:25,manaR:60}],['Sobrecarga',{crit:20},{crit:60,critM:25}]]},
 ossos:{c:'feiticeira',n:'Dama dos Ossos',d:'Exércitos de mortos e um escudo de energia enorme',b:[['Legião',{minP:15},{minN:2}],['Medula Negra',{minP:15},{minP:80}],['Véu Pálido',{esP:12},{esP:45}],['Colheita',{es:20},{lok:25,mok:12}],['Comunhão',{spirit:15},{spirit:50}],['Gelo da Cova',{coldP:15},{moreS:12,coldP:30}]]}};

/* ---------- habilidades ---------- */
/* tp: m corpo a corpo, b arco, s feitiço · k tipo de efeito · c coeficiente · conv [fogo,gelo,raio,caos] · t tempo */
const SK={
 pesado:{n:'Golpe Pesado',tp:'m',k:'arc',c:1.45,t:1,mana:4,rng:1.55,arc:1.1,ic:['clava','#d8c8a8'],lv:1,d:'Pancada forte que atinge os inimigos à frente e enche a barra de atordoar.',stun:1.5},
 terramoto:{n:'Terramoto',tp:'m',k:'slam',c:1.25,t:1.25,mana:9,rng:1.7,r:1.7,after:1.3,ic:['quake','#c89a5a'],lv:1,d:'Bate no chão. Um segundo depois, a fenda rebenta outra vez com mais força.'},
 rodopio:{n:'Rodopio',tp:'m',k:'spin',c:.62,t:1.1,hits:3,mana:10,rng:1.5,r:1.65,ic:['spin','#c8d0da'],lv:4,d:'Gira com a arma e atinge três vezes tudo à volta, enquanto avança.'},
 salto:{n:'Salto Esmagador',tp:'m',k:'leap',c:1.9,t:1.1,mana:12,cd:4,rng:6,r:1.9,ic:['leap','#ffb86a'],lv:8,d:'Salta para o meio do grupo e esmaga quem estiver debaixo.'},
 grito:{n:'Grito de Guerra',tp:'s',k:'cry',t:.6,mana:12,cd:12,dur:7,ic:['cry','#ffd84a'],lv:6,buff:1,d:'Durante 7 segundos causas mais dano e sofres menos.'},
 lacerar:{n:'Lacerar',tp:'m',k:'arc',c:1.1,t:.85,mana:6,rng:1.7,arc:1.5,bleed:100,ic:['slash','#e04040'],lv:10,d:'Corte largo que põe todos a sangrar.'},
 magma:{n:'Golpe de Magma',tp:'m',k:'slam',c:1.35,t:1.1,mana:11,rng:1.8,r:1.4,conv:[.7,0,0,0],bolas:4,ic:['slam','#ff6a2a'],lv:14,d:'Fogo no chão e bolas de magma que saltam para os lados.'},
 investida:{n:'Investida de Escudo',tp:'m',k:'dash',c:1.6,t:.6,mana:8,cd:3,rng:6.5,r:1.2,stun:3,sh:1,ic:['shield','#9ab4d0'],lv:5,d:'Precisa de escudo. Corre contra o alvo e atordoa quem apanhar.'},
 trovao:{n:'Martelo do Trovão',tp:'m',k:'arc',c:1.2,t:1,mana:10,rng:1.6,arc:1.2,conv:[0,0,.7,0],raios:4,ic:['bolt','#ffe45a'],lv:20,d:'Cada golpe solta raios que saltam entre inimigos.'},
 tiro:{n:'Tiro Certeiro',tp:'b',k:'proj',c:1.35,t:.95,mana:4,rng:7,n0:1,pierce:1,ic:['arrow','#e8dcc4'],lv:1,d:'Uma flecha rápida que atravessa um inimigo.'},
 salva:{n:'Salva',tp:'b',k:'proj',c:.78,t:1,mana:8,rng:6.5,n0:5,spr:.8,ic:['multi','#d8c8a8'],lv:1,d:'Cinco flechas em leque.'},
 flecharaio:{n:'Flecha Relâmpago',tp:'b',k:'proj',c:1,t:.95,mana:8,rng:7,n0:1,conv:[0,0,.6,0],raios:3,ic:['arrowL','#ffe45a'],lv:5,d:'Ao acertar, solta raios para os inimigos próximos.'},
 flechagelo:{n:'Flecha Glacial',tp:'b',k:'proj',c:1.15,t:1.1,mana:10,rng:7,n0:1,conv:[0,.7,0,0],ex:1.5,ic:['arrowC','#7fd4ff'],lv:9,d:'Explode em gelo e congela o grupo.'},
 flechaex:{n:'Flecha Explosiva',tp:'b',k:'proj',c:1.35,t:1.15,mana:12,rng:7,n0:1,conv:[.7,0,0,0],ex:1.9,ic:['arrowF','#ff8a3c'],lv:14,d:'Uma grande explosão de fogo no impacto.'},
 chuva:{n:'Chuva de Flechas',tp:'b',k:'rain',c:.62,t:1.2,mana:14,rng:7,r:1.15,n0:8,area:2.1,ic:['rain','#e8dcc4'],lv:8,d:'Oito impactos espalhados sobre o grupo.'},
 toxica:{n:'Flecha Tóxica',tp:'b',k:'proj',c:.8,t:1,mana:9,rng:7,n0:1,conv:[0,0,0,.6],cloud:1.6,pois:100,ic:['arrowX','#8cff6a'],lv:6,d:'Envenena e deixa uma nuvem que continua a causar dano.'},
 mortal:{n:'Tiro Mortal',tp:'b',k:'proj',c:4.2,t:1.9,mana:18,cd:5,rng:9,n0:1,pierce:9,ic:['snipe','#ff5a4a'],lv:18,d:'Carrega o arco e dispara uma flecha brutal. Ideal para chefes.'},
 bolafogo:{n:'Bola de Fogo',tp:'s',k:'proj',c:1.45,el:1,t:1,mana:8,rng:6.5,n0:1,ex:1.3,ign:25,pj:'fogo',ic:['fire','#ff8a3c'],lv:1,d:'Explode ao acertar e pode incendiar.'},
 faisca:{n:'Faíscas',tp:'s',k:'proj',c:.62,el:3,t:.85,mana:6,rng:6,n0:4,spr:1,pierce:1,pj:'faisca',ic:['spark','#ffe45a'],lv:1,d:'Quatro faíscas que atravessam inimigos.'},
 novagelo:{n:'Nova de Gelo',tp:'s',k:'nova',c:1.15,el:2,t:.9,mana:11,rng:2.3,r:2.7,ic:['nova','#7fd4ff'],lv:4,d:'Um anel de gelo à tua volta que abranda e congela.'},
 arco:{n:'Arco Elétrico',tp:'s',k:'arcl',c:1.1,el:3,t:.95,mana:9,rng:6.5,ch:5,ic:['arc','#fff27a'],lv:8,d:'Um raio que salta entre seis inimigos.'},
 cometa:{n:'Cometa',tp:'s',k:'comet',c:4.4,el:2,t:1.5,mana:26,cd:3,rng:7,r:2.2,ic:['comet','#a8e4ff'],lv:18,d:'Demora a cair, mas arrasa tudo o que apanha.'},
 chamas:{n:'Muralha de Chamas',tp:'s',k:'zone',c:.85,el:1,t:.8,mana:14,cd:3,rng:6,r:1.7,dur:4.5,ic:['wall','#ff6a2a'],lv:10,d:'O chão arde durante alguns segundos.'},
 orbe:{n:'Orbe da Tempestade',tp:'s',k:'orb',c:.6,el:3,t:.9,mana:16,cd:4,rng:6,r:2.6,dur:5,ic:['orb','#c8b0ff'],lv:14,d:'Uma esfera que fica no ar a disparar raios sozinha.'},
 maldicao:{n:'Maldição da Ruína',tp:'s',k:'curse',t:.6,mana:14,cd:8,rng:7,r:2.6,dur:9,buff:1,ic:['curse','#c57aff'],lv:12,d:'Os amaldiçoados sofrem mais dano e perdem resistências.'},
 lancaC:{n:'Lança Sombria',tp:'s',k:'proj',c:1.75,el:4,t:1,mana:11,rng:7,n0:1,pierce:3,pois:30,pj:'caos',ic:['lance','#c57aff'],lv:20,d:'Uma lança de caos que atravessa a fila inteira.'}};
/* auras (reservam Espírito) */
const AU={
 brasa:{n:'Arauto da Brasa',sp:30,ic:['fire','#ff5a2a'],lv:4,d:'Inimigos mortos explodem em fogo.',s:l=>({fireP:10+l*2})},
 trovoada:{n:'Arauto da Trovoada',sp:30,ic:['arc','#ffe45a'],lv:8,d:'Inimigos mortos soltam raios.',s:l=>({lightP:10+l*2})},
 guardioes:{n:'Guardiões de Osso',sp:40,ic:['skull','#e8e0c8'],lv:4,d:'Três esqueletos lutam ao teu lado.',s:l=>({minP:l*4})},
 vital:{n:'Aura de Vitalidade',sp:30,ic:['heart','#ff6a6a'],lv:6,d:'Regeneras Vida sem parar.',s:l=>({regenP:.8+l*.07,lifeP:4+l*.4})},
 ferro:{n:'Aura de Ferro',sp:30,ic:['shield','#c8d0da'],lv:10,d:'Muito mais Armadura.',s:l=>({ar:15+l*l*2.2,arP:20+l*2})},
 vento:{n:'Aura do Vento',sp:30,ic:['wind','#8cffb0'],lv:10,d:'Mais Evasão e velocidade.',s:l=>({ev:15+l*l*2.2,evP:20+l*2,ms:6})},
 clareza:{n:'Aura de Clareza',sp:25,ic:['mana','#5aa8ff'],lv:5,d:'Regeneras Mana muito mais depressa.',s:l=>({manaR:40+l*5,manaP:5+l*.5})},
 odio:{n:'Aura do Ódio',sp:50,ic:['curse','#ff5a4a'],lv:24,d:'Todo o teu dano aumenta.',s:l=>({moreA:8+l*.6,moreS:8+l*.6})}};
/* gemas de suporte */
const SU={
 brutal:{n:'Brutalidade',tg:'mb',c:'#ff6a5a',d:'+28% de dano',e:{more:28}},
 fogo:{n:'Infusão de Fogo',c:'#ff8a3c',d:'Ganha 25% do dano como Fogo',e:{exF:25}},
 gelo:{n:'Infusão de Gelo',c:'#7fd4ff',d:'Ganha 25% do dano como Gelo',e:{exC:25}},
 raio:{n:'Infusão de Raio',c:'#ffe45a',d:'Ganha 25% do dano como Raio',e:{exL:25}},
 multi:{n:'Projéteis Extra',tk:'proj',c:'#d8c8a8',d:'+2 projéteis, -22% de dano',e:{proj:2,more:-22}},
 perf:{n:'Perfuração',tk:'proj',c:'#c8d0da',d:'+3 perfurações, +8% de dano',e:{pierce:3,more:8}},
 ricoc:{n:'Ricochete',tk:'proj arcl',c:'#8cffb0',d:'+2 saltos para outros alvos, -10% de dano',e:{chain:2,more:-10}},
 area:{n:'Área Ampliada',tk:'slam spin leap nova comet zone orb rain area dash',c:'#c89a5a',d:'+35% de área',e:{aoe:35}},
 conc:{n:'Efeito Concentrado',tk:'slam spin leap nova comet zone orb rain area dash',c:'#ffb03c',d:'+38% de dano, -25% de área',e:{more:38,aoe:-25}},
 rapid:{n:'Rapidez',c:'#8cff6a',d:'+22% de velocidade',e:{spd:22}},
 crit:{n:'Precisão',c:'#9ad0ff',d:'+80% de hipótese de crítico',e:{crit:80}},
 letal:{n:'Golpe Letal',c:'#5a9aff',d:'+45% de dano crítico',e:{critM:45}},
 vamp:{n:'Sanguessuga',c:'#e04060',d:'Rouba 2% do dano como Vida',e:{leech:2}},
 efic:{n:'Eficiência',c:'#5aa8ff',d:'-40% de custo, +10% de dano',e:{mana:-40,more:10}},
 exec:{n:'Execução',c:'#c03030',d:'+55% de dano a inimigos com pouca Vida',e:{exec:55}},
 abre:{n:'Primeiro Sangue',c:'#ff9a9a',d:'+55% de dano a inimigos com a Vida cheia',e:{full:55}},
 veneno:{n:'Veneno',c:'#7ae04a',d:'+50% de hipótese de envenenar',e:{pois:50}},
 hemor:{n:'Hemorragia',tg:'mb',c:'#d02a2a',d:'+60% de hipótese de sangrar',e:{bleed:60}},
 eco:{n:'Eco',c:'#c8b0ff',d:'35% de hipótese de repetir sem custo',e:{echo:35}},
 tormen:{n:'Tormento',c:'#ffb86a',d:'+70% ao efeito de incêndio, choque, gelo e veneno',e:{ail:70}},
 recarga:{n:'Recarga Rápida',cd:1,c:'#b0f0ff',d:'-35% de tempo de recarga',e:{cdr:35}},
 atord:{n:'Impacto',tg:'m',c:'#d8b87a',d:'+100% de atordoar, +12% de dano',e:{stun:100,more:12}}};
const supOK=(su,sk)=>{const s=SU[su],k=SK[sk];if(!s||!k||k.buff)return su==='recarga'&&k&&!!k.cd||su==='efic'&&!!k;if(s.tg&&!s.tg.includes(k.tp))return false;if(s.cd&&!k.cd)return false;if(s.tk){const l=s.tk.split(' ');return l.includes(k.k)||(l.includes('area')&&!!k.ex)}return true};
const supSlots=l=>l>=16?5:l>=11?4:l>=6?3:2;

/* ---------- nomes dos atributos ---------- */
const ST={life:'+{} de Vida',lifeP:'+{}% de Vida máxima',mana:'+{} de Mana',manaP:'+{}% de Mana máxima',es:'+{} de Escudo de Energia',esP:'+{}% de Escudo de Energia',ar:'+{} de Armadura',arP:'+{}% de Armadura',ev:'+{} de Evasão',evP:'+{}% de Evasão',str:'+{} de Força',dex:'+{} de Destreza',int:'+{} de Inteligência',atr:'+{} a todos os Atributos',
 resF:'+{}% de Resistência a Fogo',resC:'+{}% de Resistência a Gelo',resL:'+{}% de Resistência a Raio',resX:'+{}% de Resistência a Caos',resA:'+{}% às Resistências Elementais',
 dmgP:'+{}% de Dano',physP:'+{}% de Dano Físico',fireP:'+{}% de Dano de Fogo',coldP:'+{}% de Dano de Gelo',lightP:'+{}% de Dano de Raio',chaosP:'+{}% de Dano de Caos',eleP:'+{}% de Dano Elemental',atkP:'+{}% de Dano de Ataque',spP:'+{}% de Dano de Feitiço',meleeP:'+{}% de Dano Corpo a Corpo',projP:'+{}% de Dano de Projétil',areaP:'+{}% de Dano em Área',minP:'+{}% de Dano dos Guardiões',minN:'+{} Guardiões',dot:'+{}% de Dano ao Longo do Tempo',
 addPh:'Adiciona {r} de Dano Físico',addF:'Adiciona {r} de Dano de Fogo',addC:'Adiciona {r} de Dano de Gelo',addL:'Adiciona {r} de Dano de Raio',addX:'Adiciona {r} de Dano de Caos',
 as:'+{}% de Velocidade de Ataque',cs:'+{}% de Velocidade de Feitiço',crit:'+{}% de Hipótese de Crítico',critM:'+{}% de Dano Crítico',ms:'+{}% de Velocidade de Movimento',regen:'Regenera {} de Vida por segundo',regenP:'Regenera {}% de Vida por segundo',manaR:'+{}% de Regeneração de Mana',leech:'Rouba {}% do Dano como Vida',lok:'+{} de Vida por inimigo morto',mok:'+{} de Mana por inimigo morto',block:'+{}% de Hipótese de Bloquear',rar:'+{}% de Raridade de Itens',goldP:'+{}% de Ouro',spirit:'+{} de Espírito',gem:'+{} ao Nível de todas as Habilidades',gemM:'+{} ao Nível de Habilidades Corpo a Corpo',gemB:'+{} ao Nível de Habilidades de Arco',gemS:'+{} ao Nível de Feitiços',aoe:'+{}% de Área de Efeito',cdr:'+{}% de Recuperação de Recarga',pen:'Penetra {}% das Resistências',stun:'+{}% de Atordoamento',flask:'+{}% de Recuperação dos Frascos',thorns:'Reflete {} de Dano',dr:'Sofres {}% menos Dano',proj:'+{} Projétil',pierce:'+{} Perfurações',chain:'+{} Ricochetes',ail:'+{}% de Efeito de Estados',shockE:'+{}% de Efeito de Choque',poisC:'+{}% de Hipótese de Envenenar',bleedC:'+{}% de Hipótese de Sangrar',ignC:'+{}% de Hipótese de Incendiar',
 moreM:'{}% mais Dano Corpo a Corpo',moreA:'{}% mais Dano de Ataque',moreS:'{}% mais Dano de Feitiço',
 wP:'+{}% de Dano Físico da arma',wPh:'Adiciona {r} de Dano Físico à arma',wF:'Adiciona {r} de Dano de Fogo à arma',wC:'Adiciona {r} de Dano de Gelo à arma',wL:'Adiciona {r} de Dano de Raio à arma',wAs:'+{}% de Velocidade de Ataque da arma',wCr:'+{}% de Crítico da arma',dP:'+{}% das Defesas da peça',
 fxExpl:'Inimigos mortos têm {}% de hipótese de explodir',fxLife:'As habilidades gastam Vida em vez de Mana',fxDouble:'{}% de hipótese de causar o dobro do dano',fxSave:'Uma vez por dungeon, sobrevives a um golpe fatal com {}% de Vida',fxNoCrit:'Os teus golpes nunca são críticos',fxDodge:'{}% de hipótese de evitar todo o dano de um golpe',fxFull:'O Escudo de Energia protege também do Caos',fxGold:'Ganhas {}% mais ouro',fxNoEs:'Não tens Escudo de Energia',fxHalfLife:'{}% menos Vida máxima'};
const FL1=new Set(['leech','regenP']); // com uma casa decimal

/* ---------- afixos ---------- */
const IL=[1,9,18,28,38,50,62,74];
const S_AR='elmo peito luvas botas escudo',S_J='anel amuleto',S_W='arma',S_ALL='elmo peito luvas botas escudo cinto anel amuleto foco aljava';
const AF=[];
const af=(n,t,k,sl,v,w=10,on)=>AF.push({i:AF.length,n,t,k,sl:new Set(sl.split(' ')),v,w,on});
const G8=(a,b,g=1.5)=>IL.map((l,i)=>[Math.round(a*Math.pow(g,i)),Math.round(b*Math.pow(g,i))]);
const L8=(a,b,da,db)=>IL.map((l,i)=>[a+da*i,b+db*i]);
// prefixos
af('Robusto','p','life','elmo peito luvas botas escudo cinto anel amuleto',[[8,14],[16,26],[28,40],[42,58],[60,78],[80,100],[102,124],[126,150]],16);
af('Lúcido','p','mana','elmo luvas botas anel amuleto foco cinto',[[8,14],[15,24],[25,36],[37,50],[51,66],[67,84],[85,104],[105,130]],9);
af('Reforçado','p','dP',S_AR+' foco',L8(12,20,12,13),12);
af('Couraçado','p','ar',S_AR+' cinto',G8(8,14,1.72),8,'ar');
af('Esquivo','p','ev','elmo peito luvas botas escudo aljava',G8(8,14,1.72),8,'ev');
af('Cintilante','p','es','elmo peito luvas botas foco amuleto anel',G8(5,9,1.55),8,'es');
af('Veloz','p','ms','botas',[[8,10],[10,13],[13,16],[16,19],[19,22],[22,26],[26,30],[30,35]],14);
af('Pesado','p','wP','arma',L8(18,32,17,18),14,'wm');
af('Afiado','p','wPh','arma',G8(2,4,1.72),12,'wm');
af('Ardente','p','wF','arma',G8(3,6,1.72),9,'wm');
af('Gelado','p','wC','arma',G8(3,5,1.72),9,'wm');
af('Faiscante','p','wL','arma',G8(3,7,1.72),9,'wm');
af('Arcano','p','spP','arma foco',L8(14,24,14,15),14,'wc');
af('Do Incêndio','p','fireP','arma foco amuleto anel',L8(10,18,8,9),7,'el');
af('Do Glaciar','p','coldP','arma foco amuleto anel',L8(10,18,8,9),7,'el');
af('Da Tormenta','p','lightP','arma foco amuleto anel',L8(10,18,8,9),7,'el');
af('Do Abismo','p','chaosP','arma foco amuleto anel aljava',L8(10,18,7,8),4,'el');
af('Do Exército','p','minP','foco elmo amuleto',L8(12,20,10,11),4);
af('Mordaz','p','addPh','anel luvas aljava amuleto',G8(1,3,1.6),9);
af('Em Brasa','p','addF','anel luvas aljava',G8(2,4,1.6),8);
af('Glacial','p','addC','anel luvas aljava',G8(2,3,1.6),8);
af('Elétrico','p','addL','anel luvas aljava',G8(2,5,1.6),8);
af('Ágil','p','projP','aljava',L8(10,18,7,8),12);
af('Feroz','p','atkP','amuleto cinto aljava',L8(8,14,7,8),7);
af('Espiritual','p','spirit','peito amuleto',[null,null,[8,12],[13,17],[18,23],[24,30],[31,38],[39,48]],6);
// sufixos
af('do Touro','s','str',S_ALL+' arma',L8(5,8,4,4),7);
af('do Lince','s','dex',S_ALL+' arma',L8(5,8,4,4),7);
af('da Coruja','s','int',S_ALL+' arma',L8(5,8,4,4),7);
af('das Estrelas','s','atr','amuleto anel',L8(3,5,3,3),5);
af('da Fornalha','s','resF',S_ALL,L8(8,13,5,5),13);
af('do Degelo','s','resC',S_ALL,L8(8,13,5,5),13);
af('do Para-Raios','s','resL',S_ALL,L8(8,13,5,5),13);
af('do Vazio','s','resX',S_ALL,[null,null,null,[5,8],[9,12],[13,16],[17,20],[21,25]],6);
af('do Arco-Íris','s','resA','anel amuleto escudo',[null,null,[4,6],[7,8],[9,10],[11,12],[13,14],[15,17]],6);
af('da Pressa','s','wAs','arma',[[5,7],[7,9],[9,11],[11,14],[14,17],[17,20],[20,23],[23,27]],10,'wm');
af('do Ímpeto','s','as','luvas aljava anel',[[3,4],[4,5],[5,6],[6,7],[7,9],[9,11],[11,13],[13,15]],8);
af('da Conjuração','s','cs','arma foco anel amuleto',[[5,7],[7,9],[9,11],[11,14],[14,17],[17,20],[20,24],[24,28]],10,'wc');
af('do Corte','s','wCr','arma',[[8,12],[12,16],[16,20],[20,25],[25,30],[30,36],[36,42],[42,50]],8,'wm');
af('da Precisão','s','crit','elmo luvas amuleto aljava foco',[[8,12],[12,16],[16,20],[20,25],[25,30],[30,35],[35,40],[40,46]],8);
af('do Carrasco','s','critM','arma luvas amuleto aljava foco',[[6,9],[9,12],[12,16],[16,20],[20,24],[24,28],[28,33],[33,39]],7);
af('da Cura','s','regen','elmo peito escudo cinto botas anel',G8(1,2,1.6),8);
af('do Poço','s','manaR','elmo arma foco amuleto anel',L8(10,18,8,8),7,'any');
af('do Vampiro','s','leech','luvas anel arma',[null,[.3,.4],[.4,.5],[.5,.6],[.6,.8],[.8,1],[1,1.2],[1.2,1.5]],5,'wm');
af('da Colheita','s','lok','luvas anel arma aljava',G8(2,4,1.5),6);
af('do Eco','s','mok','luvas anel arma foco',G8(1,2,1.38),5);
af('do Garimpeiro','s','rar','elmo luvas botas anel amuleto',[[5,8],[8,11],[11,14],[14,17],[17,20],[20,23],[23,27],[27,32]],7);
af('do Mestre','s','gem','amuleto',[null,null,null,null,[1,1],[1,1],[2,2],[3,3]],3);
af('do Guerreiro','s','gemM','arma',[null,[1,1],[1,1],[2,2],[2,2],[3,3],[4,4],[5,5]],6,'wl');
af('do Arqueiro','s','gemB','arma aljava',[null,[1,1],[1,1],[2,2],[2,2],[3,3],[4,4],[5,5]],6,'wb');
af('do Mago','s','gemS','arma foco',[null,[1,1],[1,1],[2,2],[2,2],[3,3],[4,4],[5,5]],6,'wc');
af('do Baluarte','s','block','escudo',[[3,4],[4,5],[5,6],[6,7],[7,8],[8,10],[10,12],[12,14]],10);
af('da Expansão','s','aoe','peito arma amuleto',[null,null,[5,7],[7,9],[9,12],[12,15],[15,18],[18,22]],4,'any');
af('do Boticário','s','flask','cinto',L8(8,14,5,6),9);
af('dos Espinhos','s','thorns','peito escudo cinto',G8(3,6,1.7),6);

/* ---------- bases ---------- */
const BL=[1,8,16,25,35,46,58,70]; // nível de cada escalão
const WF={ // famílias de armas: aps, crit, mult de dano, 2 mãos, modelo
 espada:{n:['Espada Gasta','Espada Curta','Gládio','Espada de Guerra','Lâmina Nobre','Espada Rúnica','Lâmina Ancestral','Espada do Soberano'],aps:1.5,cr:6,dm:.82,g:'m'},
 maca:{n:['Clava de Madeira','Maça de Ferro','Estrela da Manhã','Maça Pesada','Cetro de Guerra','Maça Rúnica','Quebra-Crânios','Maça do Juízo'],aps:1.35,cr:5,dm:.94,g:'m',im:['stun',25]},
 machadao:{n:['Machado Lenhador','Machado Largo','Machado Duplo','Machado do Carrasco','Machado de Aço Negro','Machado Rúnico','Fende-Montanhas','Machado do Fim'],aps:1.2,cr:6,dm:1.62,two:1,g:'m'},
 martelo:{n:['Malho Tosco','Malho de Ferro','Marreta','Martelo de Guerra','Martelo do Gigante','Martelo Rúnico','Quebra-Muralhas','Martelo do Trovão Velho'],aps:1.05,cr:5,dm:1.88,two:1,g:'m',im:['aoe',12]},
 arco:{n:['Arco Torto','Arco Curto','Arco de Caça','Arco Composto','Arco Longo','Arco Rúnico','Arco do Vento','Arco da Lua'],aps:1.25,cr:6,dm:1.3,two:1,g:'b',off:1},
 besta:{n:['Besta Leve','Besta de Caça','Besta Reforçada','Besta de Cerco','Besta Dupla','Besta Rúnica','Besta do Dragão','Besta do Apocalipse'],aps:1,cr:5,dm:1.66,two:1,g:'b',off:1,im:['pierce',1]},
 varinha:{n:['Varinha de Osso','Varinha de Teixo','Varinha Entalhada','Varinha de Cristal','Varinha Astral','Varinha Rúnica','Varinha do Oráculo','Varinha das Estrelas'],aps:1.4,cr:8,dm:.4,g:'s',im:['spP',12,8]},
 cajado:{n:['Bordão','Cajado de Freixo','Cajado Nodoso','Cajado de Cristal','Cajado Astral','Cajado Rúnico','Cajado do Profeta','Cajado do Eclipse'],aps:1.15,cr:7,dm:.65,two:1,g:'s',im:['spP',26,15]}};
const DT={ar:['Ferro Gasto','Ferro','Aço','Cota de Aço','Legionário','Guardião','Colosso','Soberano'],ev:['Trapos','Couro','Couro Cru','Caçador','Batedor','Sombra','Serpente','Falcão'],es:['Linho','Seda','Aprendiz','Ocultista','Astrónomo','Vidente','Arcanista','Eclipse']};
const PREP={ar:['de','de','de','de','do','do','do','do'],ev:['de','de','de','do','do','da','da','do'],es:['de','de','de','do','do','do','do','do']};
const AS={elmo:{n:{ar:'Elmo',ev:'Capuz',es:'Diadema'},f:.6},peito:{n:{ar:'Couraça',ev:'Gibão',es:'Manto'},f:1.5},luvas:{n:{ar:'Manoplas',ev:'Luvas',es:'Mitenes'},f:.42},botas:{n:{ar:'Grevas',ev:'Botas',es:'Sandálias'},f:.42}};
const BASE={};
const addB=(id,o)=>{o.id=id;BASE[id]=o};
for(const f in WF)WF[f].n.forEach((n,i)=>addB(f+i,{n,sl:'arma',f,t:i,l:BL[i],w:WF[f]}));
for(const s in AS)for(const d in DT)DT[d].forEach((m,i)=>addB(s[0]+s[1]+d+i,{n:AS[s].n[d]+' '+PREP[d][i]+' '+m,sl:s,d,t:i,l:BL[i],df:Math.round((6+BL[i]*2.1)*Math.pow(1.021,BL[i])*AS[s].f*(d==='es'?.62:1))}));
['Broquel','Escudo de Madeira','Escudo de Ferro','Escudo de Aço','Escudo Torre','Escudo Rúnico','Égide','Bastião Eterno'].forEach((n,i)=>addB('esc'+i,{n,sl:'mao',k:'escudo',d:'ar',t:i,l:BL[i],bl:18+i,df:Math.round((6+BL[i]*2.1)*Math.pow(1.021,BL[i])*.95)}));
['Aljava Gasta','Aljava de Couro','Aljava do Caçador','Aljava Pesada','Aljava Élfica','Aljava Rúnica','Aljava do Vento','Aljava da Lua'].forEach((n,i)=>addB('alj'+i,{n,sl:'mao',k:'aljava',t:i,l:BL[i],im:[['projP',8+i*4]]}));
['Foco Rachado','Foco de Vidro','Foco de Ámbar','Foco de Cristal','Foco Astral','Foco Rúnico','Foco do Oráculo','Foco do Eclipse'].forEach((n,i)=>addB('foc'+i,{n,sl:'mao',k:'foco',d:'es',t:i,l:BL[i],im:[['spP',8+i*4]],df:Math.round((6+BL[i]*2.1)*Math.pow(1.021,BL[i])*.45)}));
['Corda','Cinto de Couro','Cinto Largo','Cinto de Placas','Cinto do Veterano','Cinto Rúnico','Cinto do Gigante','Cinto do Titã'].forEach((n,i)=>addB('cin'+i,{n,sl:'cinto',t:i,l:BL[i],im:[['life',8+i*9]]}));
[['Amuleto de Âmbar','str'],['Amuleto de Jade','dex'],['Amuleto de Lápis','int'],['Amuleto Solar','spirit'],['Amuleto Estrelado','atr']].forEach((a,i)=>addB('amu'+i,{n:a[0],sl:'amuleto',t:[1,1,1,4,6][i],l:[1,1,1,24,34][i],im:[[a[1],[12,12,12,12,9][i]]]}));
[['Anel de Ferro','addPh',2,1],['Anel de Rubi','resF',18,1],['Anel de Safira','resC',18,1],['Anel de Topázio','resL',18,1],['Anel de Coral','life',22,6],['Anel de Ametista','resX',10,20],['Anel de Ouro','rar',12,14],['Anel Prismático','resA',9,30]].forEach((a,i)=>addB('ane'+i,{n:a[0],sl:'anel',t:i,l:a[3],im:[[a[1],a[2]]]}));
['Frasco Pequeno','Frasco Médio','Frasco Grande','Frasco Reforçado','Frasco Ancestral','Frasco Rúnico','Frasco Divino','Frasco Eterno'].forEach((n,i)=>{addB('fv'+i,{n:n+' de Vida',sl:'fvida',t:i,l:BL[i],rec:Math.round(45+BL[i]*13+BL[i]*BL[i]*.12)});addB('fm'+i,{n:n+' de Mana',sl:'fmana',t:i,l:BL[i],rec:Math.round(35+BL[i]*6)})});
const SLOTS=['arma','mao','elmo','peito','luvas','botas','cinto','amuleto','anel1','anel2','fvida','fmana'];
const SLN={arma:'Arma',mao:'Mão secundária',elmo:'Elmo',peito:'Peito',luvas:'Luvas',botas:'Botas',cinto:'Cinto',amuleto:'Amuleto',anel1:'Anel',anel2:'Anel',anel:'Anel',fvida:'Frasco de Vida',fmana:'Frasco de Mana'};
const RN=['Normal','Mágico','Raro','Único'],RC=['#d9d2c2','#86a2ff','#ffe45a','#ff9a4a'];
const RNA=['Presságio','Sombra','Corvo','Tormento','Ruína','Véu','Garra','Eco','Vigília','Cólera','Osso','Brasa','Lamento','Víbora','Trovão','Pesar','Juramento','Fúria'],RNB=['do Lobo','da Peste','do Abismo','da Aurora','do Exilado','das Cinzas','da Viúva','do Carniceiro','do Inverno','da Serpente','do Rei Morto','da Forca','da Maré','do Eclipse'];
/* ---------- únicos ---------- */
const UQ=[
 {id:'u1',n:'Dente do Náufrago',b:'maca1',il:6,m:[['wP',60,90],['wC',4,7],['life',20,30],['leech',.6,1]],f:'O mar devolve sempre o que lhe tiram.'},
 {id:'u2',n:'Uivo da Matilha',b:'arco1',il:7,m:[['wP',55,85],['wAs',12,18],['proj',1,1],['ms',8,12]],f:'Quando um uiva, todos disparam.'},
 {id:'u3',n:'Dedo do Rei de Osso',b:'varinha1',il:8,m:[['spP',35,50],['minN',1,1],['minP',30,45],['mana',20,35]],f:'Ainda aponta quem deve morrer.'},
 {id:'u4',n:'Botas do Andarilho',b:'boev1',il:8,m:[['ms',20,25],['ev',20,30],['resA',8,12],['dex',10,15]],f:'Gastas por mil caminhos sem regresso.'},
 {id:'u5',n:'Manto do Conde',b:'pees2',il:14,m:[['dP',60,90],['leech',.8,1.2],['resX',12,18],['fxLife',1,1]],f:'O preço é sempre cobrado em vermelho.'},
 {id:'u6',n:'Ferrão da Rainha',b:'arco3',il:24,m:[['wP',80,110],['poisC',40,55],['chaosP',30,45],['dot',25,40]],f:'Uma gota basta. Ela dá-te mil.'},
 {id:'u7',n:'Coração de Enxofre',b:'amu0',il:18,m:[['fireP',30,45],['fxExpl',20,30],['resF',20,30],['life',25,40]],f:'Bate mais forte perto do fogo.'},
 {id:'u8',n:'Coroa Sem Nome',b:'eles3',il:22,m:[['dP',80,120],['gem',1,1],['int',18,28],['manaR',30,50]],f:'Apagaram-lhe o nome. Ficou o poder.'},
 {id:'u9',n:'Cornos do Sol',b:'elar3',il:25,m:[['dP',80,120],['life',50,70],['aoe',10,15],['stun',40,60]],f:'Baixa a cabeça e não pares.'},
 {id:'u10',n:'Lamaçal',b:'luev3',il:28,m:[['dP',70,100],['poisC',25,35],['as',10,14],['life',40,60]],f:'As mãos nunca mais ficam limpas.'},
 {id:'u11',n:'Ídolo Rachado',b:'foc4',il:36,m:[['dP',60,90],['lightP',40,60],['gemS',1,2],['cs',12,18],['shockE',30,40]],f:'Rachou no dia em que respondeu às preces.'},
 {id:'u12',n:'Oito Olhos',b:'ane5',il:32,m:[['chaosP',20,30],['crit',30,45],['dex',18,28],['fxDodge',5,7]],f:'Vêem tudo, menos misericórdia.'},
 {id:'u13',n:'Eclipse Total',b:'cajado4',il:36,m:[['spP',90,130],['gemS',2,2],['chaosP',35,50],['cs',15,22],['fxDouble',8,12]],f:'Por um instante, o sol foi teu.'},
 {id:'u14',n:'Couraça de Jotnar',b:'pear5',il:46,m:[['dP',110,150],['life',90,120],['resC',30,40],['regenP',1,1.5],['thorns',60,90]],f:'Cabe num gigante. Ou em alguém com vontade de o ser.'},
 {id:'u15',n:'Último Comando',b:'espada5',il:46,m:[['wP',130,170],['wL',30,45],['wAs',15,22],['critM',25,35],['fxDouble',8,12]],f:'“Ninguém recua.” E ninguém recuou.'},
 {id:'u16',n:'Escama da Brasa',b:'esc5',il:46,m:[['dP',100,140],['block',8,12],['resF',35,45],['fireP',30,40],['life',70,90]],f:'Ainda quente ao fim de cem anos.'},
 {id:'u17',n:'Martelo das Cinzas',b:'martelo5',il:50,m:[['wP',140,190],['wF',50,70],['aoe',18,25],['fxExpl',25,35],['gemM',2,2]],f:'O que ele toca deixa de ter nome.'},
 {id:'u18',n:'Cinto do Penitente',b:'cin5',il:50,m:[['life',90,120],['flask',40,60],['str',30,40],['resA',14,20]],f:'Aperta-se um furo por cada pecado.'},
 {id:'u19',n:'Passo do Fantasma',b:'boes6',il:60,m:[['dP',110,150],['ms',30,35],['fxDodge',8,12],['resA',12,18]],f:'O chão já não se lembra de ti.'},
 {id:'u20',n:'Arco do Horizonte',b:'arco7',il:72,m:[['wP',150,200],['wL',60,90],['proj',2,2],['pierce',2,2],['critM',30,40]],f:'Nunca chega. Mas acerta sempre.'},
 {id:'u21',n:'Vontade do Arauto',b:'peev7',il:76,vz:1,m:[['dP',150,200],['lifeP',12,16],['proj',1,1],['aoe',15,20],['fxSave',50,50],['resA',15,20]],f:'O Vazio não te levou. Escolheu-te.'},
 {id:'u22',n:'Olho do Vazio',b:'amu4',il:76,vz:1,m:[['gem',2,3],['atr',25,35],['fxDouble',12,16],['resX',20,30],['spirit',30,40]],f:'Fechá-lo não serve de nada.'},
 {id:'u23',n:'Luvas do Ladrão de Almas',b:'luar6',il:60,m:[['dP',100,140],['leech',1.5,2],['as',12,16],['addX',18,26]],f:'Aperta a mão a toda a gente.'},
 {id:'u24',n:'Nada',b:'ane6',il:55,m:[['rar',40,60],['goldP',40,60],['resA',10,15],['life',50,70]],f:'“O que é que encontraste?” “Nada.”'}];
/* ---------- orbes ---------- */
const ORB={
 trans:{n:'Orbe da Transmutação',s:'Transmutação',c:'#7a9cff',w:100,d:'Normal → Mágico, com 1 atributo.'},
 aum:{n:'Orbe do Aumento',s:'Aumento',c:'#5ac8ff',w:75,d:'Dá o 2.º atributo a um item Mágico.'},
 regio:{n:'Orbe Régio',s:'Régio',c:'#ffd24a',w:26,d:'Mágico → Raro, com mais 1 atributo.'},
 alq:{n:'Orbe da Alquimia',s:'Alquimia',c:'#e8b534',w:30,d:'Normal → Raro, com 4 atributos.'},
 exal:{n:'Orbe Exaltado',s:'Exaltado',c:'#fff0c0',w:16,d:'Junta 1 atributo a um item Raro (máx. 6).'},
 caos:{n:'Orbe do Caos',s:'Caos',c:'#d8a86a',w:15,d:'Tira 1 atributo ao acaso e põe outro novo num Raro.'},
 anul:{n:'Orbe da Anulação',s:'Anulação',c:'#e8e8f0',w:6,d:'Remove 1 atributo ao acaso.'},
 divino:{n:'Orbe Divino',s:'Divino',c:'#ffe48a',w:3,d:'Sorteia de novo os valores dos atributos.'},
 artif:{n:'Orbe do Artífice',s:'Artífice',c:'#c89a5a',w:18,d:'Abre um encaixe para runas (armas e peito: 2, resto: 1).'},
 sucata:{n:'Sucata do Ferreiro',s:'Sucata',c:'#b4bac2',w:60,d:'+5% de Qualidade (máx. 20%).'},
 corr:{n:'Orbe da Corrupção',s:'Corrupção',c:'#d02a3a',w:7,d:'Aposta sem volta: pode ficar incrível ou estragar-se. O item não se altera mais.'}};
const RUNE={fogo:{n:'Runa do Fogo',c:'#ff8a3c',w:['wF',.16],a:['resF',14]},gelo:{n:'Runa do Gelo',c:'#7fd4ff',w:['wC',.15],a:['resC',14]},raio:{n:'Runa do Raio',c:'#ffe45a',w:['wL',.18],a:['resL',14]},vida:{n:'Runa da Vida',c:'#ff6a6a',w:['leech',.8],a:['life',30]},ferro:{n:'Runa do Ferro',c:'#c8d0da',w:['wP',20],a:['dP',20]},mente:{n:'Runa da Mente',c:'#6aa0ff',w:['spP',25],a:['mana',30]}};
/* ataques básicos: gratuitos, usados quando falta mana */
SK.bm={n:'Ataque',hid:1,tp:'m',k:'arc',c:.95,t:1,mana:0,rng:1.5,arc:.8};SK.bb={n:'Disparo',hid:1,tp:'b',k:'proj',c:.95,t:1,mana:0,rng:6.5,n0:1};SK.bs={n:'Centelha',hid:1,tp:'s',k:'proj',c:.6,el:3,t:.9,mana:0,rng:6,n0:1,pj:'faisca'};
