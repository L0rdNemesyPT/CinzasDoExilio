'use strict';
/* ===== TERCEIRA LEVA: 4 classes, Atos V e VI, Exército, Provações, Expedição, builds ===== */
/* ---------- armas novas ---------- */
WF.lanca={n:['Pau Afiado','Lança de Caça','Lança de Ferro','Lança Alada','Alabarda Curta','Lança Rúnica','Lança do Falcão','Lança do Horizonte'],aps:1.4,cr:6,dm:.98,g:'m',im:['projP',8,4]};
WF.adaga={n:['Faca de Osso','Punhal','Adaga de Ferro','Estilete','Adaga Negra','Adaga Rúnica','Presa da Noite','Último Segredo'],aps:1.65,cr:11,dm:.74,g:'m',im:['critM',10,3]};
WF.talisma={n:['Talismã de Raiz','Talismã de Garra','Talismã de Osso','Talismã do Urso','Talismã de Âmbar','Talismã Rúnico','Talismã da Matilha','Talismã do Mundo Velho'],aps:1.25,cr:6,dm:1.6,two:1,g:'m',im:['spP',14,8]};
for(const f of['lanca','adaga','talisma'])WF[f].n.forEach((n,i)=>addB(f+i,{n,sl:'arma',f,t:i,l:BL[i],w:WF[f]}));
const WFN={espada:'Espada',maca:'Maça',machadao:'Machado',martelo:'Martelo',arco:'Arco',besta:'Besta',varinha:'Varinha',cajado:'Cajado',bordao:'Bordão',lanca:'Lança',adaga:'Adaga',talisma:'Talismã'};
/* ---------- habilidades: fm = forma animal, post = muda com a postura, cr = bónus de crítico ---------- */
Object.assign(SK,{
 estocada:{n:'Estocada',tp:'m',wf:'lanca',k:'arc',c:1.3,t:.85,mana:4,rng:2.4,arc:.6,bleed:35,ic:['spear','#e8dcc4'],lv:1,d:'Golpe comprido que atinge a fila à frente e pode pôr a sangrar.'},
 arremesso:{n:'Lança Voadora',tp:'m',wf:'lanca',k:'proj',c:1.15,t:.95,mana:7,rng:6.8,n0:1,pierce:3,pj:'lancaP',ic:['lance','#8cff9a'],lv:1,d:'Atira uma lança que atravessa três inimigos.'},
 mergulho:{n:'Mergulho do Falcão',tp:'m',wf:'lanca',k:'leap',c:1.95,t:1,mana:11,cd:3.5,rng:6.5,r:1.8,ic:['leap','#8cff9a'],lv:5,d:'Sobe no ar e cai de lança em cima do grupo.'},
 redemoinho:{n:'Redemoinho',tp:'m',wf:'lanca',k:'orb',vis:'tw',c:.55,t:.8,mana:14,cd:4,rng:5,r:1.7,dur:5,ic:['twist','#b0ffd8'],lv:8,d:'Levanta um tornado que persegue os inimigos.'},
 chuvalancas:{n:'Chuva de Lanças',tp:'m',wf:'lanca',k:'rain',c:.72,t:1.15,mana:15,rng:7,r:1.25,n0:8,area:2.2,ic:['rain','#8cff9a'],lv:14,d:'Oito lanças caem do céu sobre o grupo.'},
 lancaraio:{n:'Lança do Trovão',tp:'m',wf:'lanca',k:'proj',c:2.7,t:1.2,mana:18,cd:4,rng:8,n0:1,ex:1.9,conv:[0,0,.7,0],raios:4,pj:'lancaP',ic:['bolt','#8cff9a'],lv:20,d:'Uma lança de raio que rebenta e salta para quem está perto.'},
 patada:{n:'Patada do Urso',tp:'m',wf:'talisma',fm:'urso',k:'slam',c:1.4,t:1.05,mana:6,rng:1.8,r:1.8,stun:1.5,ic:['paw','#c89a5a'],lv:1,d:'Em forma de urso. Esmaga o chão e atordoa. Como urso sofres menos 18% de dano.'},
 mordida:{n:'Bote do Lobo',tp:'m',wf:'talisma',fm:'lobo',k:'dash',c:1.6,t:.5,mana:7,cd:2,rng:7,r:1.4,bleed:60,ic:['claw','#a8b8c8'],lv:1,d:'Em forma de lobo. Salta ao pescoço e põe a sangrar. Como lobo corres mais 15%.'},
 vulcao:{n:'Vulcão',tp:'s',k:'zone',lav:1,c:.8,el:1,t:.9,mana:15,cd:4,rng:6,r:1.6,dur:5,ic:['volcano','#ff7a2a'],lv:4,d:'Abre uma boca de lava que queima e cospe pedras em brasa.'},
 uivo:{n:'Uivo da Matilha',tp:'s',fm:'lobo',k:'pack',t:.7,mana:14,cd:12,dur:9,buff:1,ic:['cry','#a8c8e8'],lv:7,d:'Três lobos respondem à chamada e lutam contigo durante 9 segundos.'},
 raizes:{n:'Raízes Famintas',tp:'s',k:'zone',vis:'raiz',slow:1,c:.75,el:4,t:.8,mana:12,cd:3,rng:6.5,r:2.1,dur:4.5,ic:['wall','#8ce04a'],lv:10,d:'O chão agarra os inimigos: ficam lentos e perdem vida.'},
 esmagar:{n:'Queda do Urso',tp:'m',wf:'talisma',fm:'urso',k:'leap',c:2.5,t:1.2,mana:14,cd:5,rng:6,r:2.4,stun:2,ic:['quake','#d8a86a'],lv:12,d:'O urso atira-se para o meio do grupo.'},
 bafo:{n:'Bafo da Serpe',tp:'s',fm:'serpe',k:'proj',c:.6,el:1,t:.95,mana:14,rng:5.2,n0:6,spr:.8,pierce:3,ign:20,pj:'fogo',ic:['fire','#ff5a3c'],lv:18,d:'Em forma de serpe. Um cone de fogo que atravessa tudo.'},
 tempsel:{n:'Tempestade Selvagem',tp:'s',k:'orb',c:.72,el:3,t:.9,mana:18,cd:4.5,rng:6,r:3,dur:5.5,ic:['orb','#8ce0ff'],lv:22,d:'Uma nuvem que fica a descarregar raios sozinha.'},
 cortecruz:{n:'Corte Cruzado',tp:'m',wf:'espada',post:1,k:'arc',c:1.2,t:.78,mana:4,rng:1.75,arc:1.15,ic:['swords','#e8dcc4'],lv:1,d:'Em Postura de Sangue põe a sangrar. Em Postura de Aço lança duas lâminas.'},
 passod:{n:'Passo do Duelista',tp:'m',wf:'espada',k:'dash',c:1.55,t:.45,mana:7,cd:2.2,rng:6.5,r:1.4,ic:['wind','#ffd0a0'],lv:1,d:'Um passo, um corte. Quando o veem já passou.'},
 laminas:{n:'Vaga de Lâminas',tp:'m',wf:'espada',k:'proj',c:.72,t:.95,mana:9,rng:5.5,n0:3,spr:.5,pierce:4,pj:'corteP',ic:['wave','#ffb0a0'],lv:6,d:'Três cortes de ar que atravessam a sala.'},
 riposta:{n:'Riposta',tp:'s',k:'cry',rip:1,c:0,t:.45,mana:10,cd:8,dur:5,buff:1,ic:['shield','#ffd84a'],lv:8,d:'Durante 5 segundos sofres menos 30% e respondes a cada golpe com um corte à volta.'},
 vendavald:{n:'Dança das Lâminas',tp:'m',wf:'espada',k:'spin',c:.58,t:1.1,hits:4,mana:12,rng:1.6,r:1.9,ic:['spin','#ff9a8a'],lv:11,d:'Quatro voltas de espada enquanto avanças.'},
 final:{n:'Estocada Final',tp:'m',wf:'espada',k:'arc',c:3.6,t:1.1,mana:15,cd:3.5,rng:2.1,arc:.5,cr:60,ic:['snipe','#ff8a7a'],lv:18,d:'Um golpe só, com muita hipótese de crítico. Feito para chefes.'},
 punhalada:{n:'Punhalada',tp:'m',wf:'adaga',k:'arc',c:1.08,t:.62,mana:3,rng:1.55,arc:.8,cr:50,pois:25,ic:['slash','#b08aff'],lv:1,d:'Rápida, venenosa e com muita hipótese de crítico.'},
 facas:{n:'Leque de Facas',tp:'m',wf:'adaga',k:'proj',c:.56,t:.85,mana:7,rng:5.5,n0:7,spr:1.1,pierce:1,pj:'faca',ic:['multi','#b08aff'],lv:1,d:'Sete facas em leque.'},
 armfogo:{n:'Armadilha de Fogo',tp:'m',wf:'adaga',k:'trap',c:2.5,t:.55,mana:9,cd:1.3,rng:5.5,r:1.9,conv:[.75,0,0,0],ic:['trap','#ff8a3c'],lv:5,d:'Fica no chão e rebenta quando alguém a pisa.'},
 engodo:{n:'Sombra Falsa',tp:'s',k:'decoy',t:.4,mana:11,cd:9,dur:5,buff:1,ic:['mask','#8a7aff'],lv:8,d:'Deixa uma sombra igual a ti. Os inimigos atacam-na a ela.'},
 armgelo:{n:'Armadilha de Gelo',tp:'m',wf:'adaga',k:'trap',c:2.2,t:.55,mana:11,cd:1.8,rng:5.5,r:2.3,conv:[0,.8,0,0],ic:['trap','#7fd4ff'],lv:12,d:'Rebenta em gelo e congela quem lá passar.'},
 sentenca:{n:'Sentença',tp:'m',wf:'adaga',k:'dash',c:3,t:.45,mana:14,cd:4,rng:7,r:1.2,cr:80,ic:['skull','#b08aff'],lv:18,d:'Aparece nas costas do alvo e corta onde dói.'}});
Object.assign(CLS,{
 cacadora:{n:'Caçadora',at:[9,15,8],d:'Lança na mão ou a voar. Entra, fura a fila e sai antes de levar.',sk:['estocada','arremesso'],w:'lanca',sec:5},
 druida:{n:'Druida',at:[13,6,13],d:'Muda de forma em combate: urso que aguenta, lobo que caça, serpe que queima.',sk:['patada','mordida'],w:'talisma',sec:11},
 duelista:{n:'Duelista',at:[12,13,6],d:'Espada e duas posturas: Sangue com muita Vida (+15% de dano), Aço quando aperta (-18% de dano sofrido).',sk:['cortecruz','passod'],w:'espada',sec:1},
 sombra:{n:'Sombra',at:[6,14,12],d:'Adagas, veneno e armadilhas. Críticos enormes e um engodo para fugir.',sk:['punhalada','facas'],w:'adaga',sec:7}});
Object.assign(CLR,{cacadora:{g:'m',d:'ev',k:'escudo',f:'lanca'},druida:{g:'m',d:'ar',k:'escudo',f:'talisma'},duelista:{g:'m',d:'ar',k:'escudo',f:'espada'},sombra:{g:'m',d:'ev',k:'escudo',f:'adaga'}});
const CLDR={arqueira:7,mercenario:9,guerreiro:9,monge:5,cacadora:6,druida:7,duelista:7,sombra:5};
Object.assign(ASC,{
 amazona:{c:'cacadora',n:'Amazona',d:'Pontaria perfeita e o céu do seu lado',b:[['Ponta Certeira',{crit:20},{crit:60,critM:20}],['Braço de Funda',{projP:15},{proj:1}],['Passada Larga',{ms:4},{ms:14,evP:35}],['Tempestade no Punho',{lightP:15},{gL:16}],['Sem Desperdício',{atkP:15},{moreA:17}],['Corpo de Caça',{lifeP:4},{lifeP:13,resA:6}]]},
 ritualista:{c:'cacadora',n:'Ritualista',d:'Sangue derramado que volta em força',b:[['Primeira Gota',{physP:15},{bleedC:35,dot:40}],['Oferta',{lok:5},{lok:30,leech:.6}],['Dedos Emprestados',{as:4},{as:14}],['Marcas Antigas',{atr:6},{atr:25,resA:8}],['Jura Escura',{chaosP:15},{gX:15}],['Pele Riscada',{evP:15},{fxDodge:11}]]},
 oraculo:{c:'druida',n:'Oráculo',d:'Vê o golpe antes de ele chegar',b:[['Visão',{lifeP:4},{fxDodge:12}],['Destino Dobrado',{crit:20},{fxDouble:14}],['Raiz Funda',{regenP:.3},{regenP:1.6,lifeP:6}],['Elementos em Paz',{eleP:15},{pen:14,resA:8}],['Voz do Bosque',{minP:15},{minP:70,spirit:25}],['Casca Velha',{arP:15},{arP:45,dr:5}]]},
 xama3:{c:'druida',n:'Xamã',d:'Fúria animal e fogo da terra',b:[['Garras',{meleeP:15},{moreM:19}],['Coração de Brasa',{fireP:15},{gF:16}],['Fúria',{as:4},{as:13,leech:.8}],['Pelo Grosso',{lifeP:5},{lifeP:16}],['Terra Viva',{aoe:8},{aoe:24,areaP:35}],['Voz do Trovão',{spP:15},{moreS:18}]]},
 cavaleiro:{c:'duelista',n:'Cavaleiro',d:'Escudo, honra e contra-ataque',b:[['Guarda Alta',{block:3},{block:12,fxBlockLife:3}],['Aço Temperado',{arP:15},{arP:55}],['Juramento',{lifeP:4},{lifeP:15}],['Resposta',{atkP:15},{moreA:15,thornP:250}],['Inabalável',{resA:3},{resA:12,dr:5}],['Peso da Lei',{stun:20},{stun:60,physP:35}]]},
 mestrearmas:{c:'duelista',n:'Mestre de Armas',d:'Duas armas, dois elementos, nenhum erro',b:[['Lâmina Leve',{as:4},{as:15}],['Fio Perfeito',{crit:20},{crit:55,critM:20}],['Aço em Brasa',{fireP:15},{gF:13,gL:6}],['Corte Limpo',{physP:15},{moreA:17}],['Passo ao Lado',{evP:15},{evP:45,ms:8}],['Trocar de Mão',{atkP:15},{fxEcho:14}]]},
 assassino:{c:'sombra',n:'Assassino',d:'Um corte. Um nome riscado da lista.',b:[['Nervo',{crit:20},{crit:70}],['Ponto Mole',{critM:12},{critM:48}],['Frasco Escuro',{chaosP:15},{poisC:35,dot:40}],['Ninguém Viu',{evP:15},{fxDodge:12}],['Pressa Fria',{as:5},{as:14}],['Fim da Lista',{atkP:15},{fxCull:12}]]},
 infiltrador:{c:'sombra',n:'Infiltrador',d:'Armadilhas maiores, mais depressa',b:[['Oficina',{cdr:6},{cdr:32}],['Pólvora Negra',{areaP:15},{aoe:22,areaP:40}],['Gelo Fino',{coldP:15},{gC:16}],['Bolsos Fundos',{spirit:12},{spirit:45}],['Mão Rápida',{atkP:15},{moreA:17}],['Saída de Trás',{ms:4},{ms:13,lifeP:9}]]}});

/* ---------- auras, companheiros e gatilhos ---------- */
Object.assign(AU,{
 coldh:{n:'Arauto da Geada',sp:30,ic:['nova','#7fd4ff'],lv:12,d:'Inimigos mortos estilhaçam em gelo.',s:l=>({coldP:10+l*2})},
 veu:{n:'Aura do Véu',sp:30,ic:['orb','#8fd0ff'],lv:10,d:'Muito mais Escudo de Energia.',s:l=>({es:8+l*l*1.1,esP:18+l*2})},
 mira:{n:'Aura da Mira',sp:30,ic:['snipe','#9ad0ff'],lv:16,d:'Mais críticos, e mais fortes.',s:l=>({crit:25+l*2.5,critM:8+l*.8})},
 praga:{n:'Aura da Praga',sp:30,ic:['curse','#8ce04a'],lv:18,d:'Veneno, sangue e fogo doem mais.',s:l=>({dot:20+l*2.5,poisC:8+l*.6})},
 lobo:{n:'Companheiro: Lobo',sp:30,pet:'lobo',ic:['claw','#c8d0d8'],lv:6,d:'Um lobo cinzento que caça contigo. Morde depressa.',s:l=>({minP:l*3})},
 falcao:{n:'Companheiro: Falcão',sp:30,pet:'falcao',ic:['wind','#ffd8a0'],lv:14,d:'Um falcão que ataca do ar e marca o alvo: sofre mais 12% de dano.',s:l=>({minP:l*3})},
 ursa:{n:'Companheiro: Urso',sp:60,pet:'urso',ic:['paw','#a87a4a'],lv:22,d:'Um urso enorme que aguenta golpes por ti e bate em área.',s:l=>({minP:l*3})},
 gcrit:{n:'Gatilho: Crítico',sp:60,mt:'crit',ic:['spark','#ffd84a'],lv:14,d:'Os teus críticos juntam energia. Cheia, lança o feitiço que escolheres.',s:()=>({})},
 gmorte:{n:'Gatilho: Morte',sp:60,mt:'morte',ic:['skull','#ff8a6a'],lv:10,d:'Cada inimigo morto junta energia para lançar o feitiço que escolheres.',s:()=>({})},
 ggelo:{n:'Gatilho: Gelo',sp:60,mt:'gelo',ic:['shard','#a8e8ff'],lv:14,d:'Congelar inimigos junta energia para lançar o feitiço que escolheres.',s:()=>({})},
 ggolpe:{n:'Gatilho: Dor',sp:60,mt:'golpe',ic:['heart','#ff5a6a'],lv:12,d:'Cada golpe que levas junta energia para lançar o feitiço que escolheres.',s:()=>({})}});
const PET={lobo:{m:'petLobo',n:'Lobo',dm:1.5,cd:.7,rg:1,sp:4.6,hp:9},falcao:{m:'petFalcao',n:'Falcão',dm:1.7,cd:1.1,rg:1.2,sp:5.4,hp:6,mark:1},urso:{m:'petUrso',n:'Urso',dm:2.6,cd:1.3,rg:1.4,sp:3.6,hp:22,ar:1.5},alcateia:{m:'petLobo',n:'Lobo',dm:1.1,cd:.75,rg:1,sp:4.6,hp:6}};
const mtOK=id=>SK[id]&&SK[id].tp==='s'&&!SK[id].buff&&SK[id].k!=='pack'&&!SK[id].hid&&SK[id].k!=='corpse'&&SK[id].k!=='canal'&&SK[id].k!=='curse';
/* ---------- suportes novos ---------- */
SU.area.tk+=' trap';SU.conc.tk+=' trap';
Object.assign(SU,{
 caosI:{n:'Infusão de Caos',c:'#c57aff',d:'Ganha 22% do dano como Caos',e:{exX:22}},
 pesada:{n:'Mão Pesada',c:'#a86a4a',d:'+48% de dano, -18% de velocidade',e:{more:48,spd:-18}},
 desc:{n:'Descuido',c:'#ffd0a0',d:'+38% de velocidade, -10% de dano',e:{spd:38,more:-10}},
 preco:{n:'Preço Alto',c:'#ff4a6a',d:'+34% de dano, custa +70% de Mana',e:{more:34,mana:70}},
 estil:{n:'Estilhaçar',c:'#c8f0ff',d:'+60% de dano a inimigos congelados',e:{shat:60}},
 caca:{n:'Caça Grossa',c:'#ffb84a',d:'+36% de dano a Raros e chefes',e:{vsb:36}},
 longa:{n:'Permanência',tk:'zone orb',c:'#b8a0ff',d:'Dura mais 45% e causa +12% de dano',e:{dur:45,more:12}},
 lamina:{n:'Fio Duplo',tg:'mb',c:'#ffe48a',d:'+35% de crítico e +25% de dano crítico',e:{crit:35,critM:25}},
 forno:{n:'Fornalha',c:'#ff6a2a',d:'+35% de hipótese de incendiar, +12% de dano',e:{ign:35,more:12}},
 onda2:{n:'Onda de Choque',tk:'slam leap dash trap nova comet',c:'#e8c070',d:'+20% de dano e +15% de área',e:{more:20,aoe:15}}});

/* ---------- Atos V e VI ---------- */
Object.assign(BIO,{
 porto:{fl:'laje',g:'#6a5448',g2:'#785f50',s:'#2e221e',wa:'#2a3a44',wall:'tijolo',wc:'#7a5a4a',deco:['barril','destroco','vela','barril'],dk:.68},
 vidro:{fl:'laje',g:'#7f8f9c',g2:'#8d9eab',s:'#3c4a56',wa:'#8fd8e8',wall:'tijolo',wc:'#94a8b4',deco:['cristalG','estatua','coluna','cristalG'],dk:.5},
 ossario:{fl:'laje',g:'#8f8672',g2:'#9d947f',s:'#443e32',wa:'#3a1a1a',wall:'tijolo',wc:'#a89e86',deco:['ossos','caixao','vela','ossos'],dk:.74},
 catedral:{fl:'laje',g:'#5a4a5e',g2:'#68576c',s:'#2a2030',wa:'#7a1a2a',wall:'tijolo',wc:'#75627c',deco:['coluna','vela','estatua','coluna'],dk:.66},
 costaM:{fl:'org',g:'#8f8f86',g2:'#9c9c92',p:'#6f6f66',s:'#4a4a44',wa:'#3a4048',wall:'rocha',deco:['ossos','destroco','rocha','ossos'],dk:.58},
 jardim:{fl:'org',g:'#7a8468',g2:'#87916f',p:'#a8a08a',s:'#4a5240',wa:'#5a8a7a',wall:'selva',deco:['estatua','coluna','estatua','cogumelos'],dk:.52},
 muralha:{fl:'laje',g:'#a8a8b8',g2:'#b6b6c6',s:'#5a5a70',wa:'#6a8ad8',wall:'tijolo',wc:'#b4b4c8',deco:['coluna','cristalG','estatua','coluna'],dk:.46},
 coracao:{fl:'org',g:'#4a2a34',g2:'#56323c',p:'#7a3040',s:'#24121a',wa:'#e0304a',lava:1,wall:'vazio',deco:['cristalF','ossos','cristal','ossos'],dk:.74}});
Object.assign(MAPN,{porto:'Cais Afundado',vidro:'Avenida de Vidro',ossario:'Vala Real',catedral:'Cripta dos Bispos',costaM:'Praia Cinzenta',jardim:'Labirinto de Pedra',muralha:'Torre das Nuvens',coracao:'Veia do Mundo'});
Object.assign(MOB,{
 sabujo:{n:'Sabujo de Brasa',hp:.85,dm:.95,sp:2.9,at:.85,el:1},templario:{n:'Templário Queimado',hp:1.6,dm:1.25,sp:1.6,at:1.3,arm:.35,el:1},
 vidrado:{n:'Vidrado',hp:.7,dm:1.1,sp:1.5,at:1.7,r:6,el:3,pj:'raio'},coveiro:{n:'Coveiro',hp:2.4,dm:1.7,sp:1.2,at:1.7,big:1},
 gargula:{n:'Gárgula',hp:1.1,dm:1.05,sp:2.5,at:1,arm:.3,fly:1},serafim:{n:'Serafim Caído',hp:.95,dm:1.15,sp:1.6,at:1.6,r:6,el:1,pj:'bola',fly:1},
 petreo:{n:'Homem de Pedra',hp:2.6,dm:1.6,sp:1.1,at:1.8,arm:.45,big:1},sangueS:{n:'Filho do Coração',hp:1,dm:1.1,sp:2.2,at:1,el:4},
 runico:{n:'Guerreiro Rúnico',hp:1.35,dm:1.15,sp:1.9,at:1.1,el:3,ex:1},runicoA:{n:'Atirador Rúnico',hp:.9,dm:1,sp:1.5,at:1.6,r:6,pj:'seta',ex:1},
 portao:{n:'Portão',hp:16,dm:0,sp:0,at:9,arm:.35,big:1,ex:1,imo:1},torreI:{n:'Torre de Arqueiros',hp:5,dm:1.1,sp:0,at:1.5,r:7,pj:'seta',arm:.3,big:1,ex:1,imo:1}});
Object.assign(BOSS,{
 almirante:{n:'Almirante Cinzento',el:1,mv:['chuva','leque','smash','cruz'],ad:'sabujo',sp:1.6},
 vidreira:{n:'A Vidreira',el:3,mv:['espiral','leque','cruz','nova'],ad:'vidrado',sp:1.5},
 reisgemeos:{n:'Os Reis Gémeos',el:0,mv:['smash','carga','smash','invoca','cruz'],ad:'coveiro',sp:1.7},
 cardeal:{n:'Cardeal Ambrósio',el:1,mv:['cruz','chama','chuva','espiral'],ad:'templario',sp:1.4},
 leviata:{n:'Leviatã Seco',el:2,mv:['chama','nova','chuva','smash'],ad:'caranguejo',sp:1.5},
 jardineira:{n:'A Jardineira de Pedra',el:4,mv:['espiral','invoca','chuva','cruz'],ad:'petreo',sp:1.5},
 querubim:{n:'Querubim de Ferro',el:3,mv:['cruz','espiral','carga','leque'],ad:'serafim',sp:1.9},
 primeiro:{n:'O Primeiro Exilado',el:4,mv:['smash','espiral','cruz','carga','invoca','nova'],ad:'sangueS',sp:1.9},
 barao:{n:'Barão',el:0,mv:['smash','carga','invoca'],ad:'guarda',sp:1.7,pin:1},condessa:{n:'Condessa',el:2,mv:['espiral','leque','cruz','invoca'],ad:'lancador',sp:1.6,pin:1},
 marechal:{n:'Marechal',el:1,mv:['carga','smash','chama','cruz'],ad:'templario',sp:1.8,pin:1},usurpador:{n:'Usurpador',el:3,mv:['smash','espiral','carga','cruz','invoca'],ad:'guarda',sp:1.8,pin:1},
 carcereiro:{n:'Carcereiro',el:0,mv:['smash','carga','leque'],ad:'esqueleto',sp:1.6,pin:1}});
DUNG.push(
 {id:'d17',a:5,n:'Porto em Chamas',l:50,b:'porto',m:['sabujo','afogado','goblin','templario'],boss:'almirante'},
 {id:'d18',a:5,n:'Ruas de Vidro',l:52,b:'vidro',m:['vidrado','lancador','gargula','magoL'],boss:'vidreira'},
 {id:'d19',a:5,n:'Ossário Real',l:54,b:'ossario',m:['coveiro','esqueleto','arqueiro','espetro'],boss:'reisgemeos'},
 {id:'d20',a:5,n:'Catedral Partida',l:56,b:'catedral',m:['templario','cultista','gargula','serafim'],boss:'cardeal'},
 {id:'d21',a:6,n:'Costa Sem Maré',l:58,b:'costaM',m:['caranguejo','afogado','magoG','coveiro'],boss:'leviata'},
 {id:'d22',a:6,n:'Jardim Petrificado',l:60,b:'jardim',m:['petreo','planta','aranha','vidrado'],boss:'jardineira'},
 {id:'d23',a:6,n:'Muralha do Céu',l:62,b:'muralha',m:['serafim','gargula','templario','magoL'],boss:'querubim'},
 {id:'d24',a:6,n:'O Coração do Mundo',l:65,b:'coracao',m:['sangueS','demonio','olho','petreo'],boss:'primeiro'});
ACTN.push('Ato V · A Cidade Queimada','Ato VI · O Fim da Luz');

/* ---------- Provações: portas com bênção e maldição ---------- */
const BEN=[['Fúria','+25% de Dano',{dmgP:25}],['Fôlego','+18% de Vida',{lifeP:18}],['Pressa','+12% de Velocidade de Ataque e Feitiço',{as:12,cs:12}],['Fonte','Regeneras 1,5% de Vida por segundo',{regenP:1.5}],['Mão Cheia','+1 Projétil e +10% de Área',{proj:1,aoe:10}],['Olho Frio','+45% de Crítico',{crit:45}],['Pele de Sal','+12% às Resistências Elementais',{resA:12}],['Couraça','Sofres 8% menos dano',{dr:8}],['Sede','Rouba 1,2% do dano como Vida',{leech:1.2}],['Pés de Vento','+18% de Movimento, 6% de evitar golpes',{ms:18,fxDodge:6}],['Limpeza','+20% de Resistência a Caos',{resX:20}],['Punho de Ferro','+60% de Atordoar e +15% de Dano',{stun:60,dmgP:15}]];
const MAL=[['Carne Dura','Monstros têm +25% de Vida',{hp:.25}],['Garras','Monstros causam +15% de Dano',{dm:.15}],['Corrida','Monstros são 15% mais rápidos',{sp:.15}],['Pele Fina','-10% às tuas Resistências',{res:10}],['Seca','Regeneras 40% menos Vida e Mana',{reg:-.4}],['Multidão','+30% de grupos de monstros',{pk:.3}],['Elite','+60% de monstros Raros',{rr:.6}],['Casca','Monstros têm +15% de Resistência Elemental',{mres:15}],['Trono','O chefe final tem +25% de Vida e Dano',{boss:.25}]];
const PORT={onda:['Três Vagas','Aguenta três vagas numa sala fechada.','swords','#ff8a6a'],tempo:['Sobrevive','Fica de pé durante 25 segundos.','heart','#ffd84a'],guarda:['O Carcereiro','Passa pelos corredores e derrota o Carcereiro.','skull','#c8d0da']};
const PRW={orbes:['Orbes','4 orbes','#ffd24a'],gema:['Gema','1 gema por lapidar','#5affd8'],ouro:['Ouro','Um saco cheio','#ffd24a'],raro:['Peça Rara','1 item Raro com o teu nome','#ffe45a'],ess:['Essência','1 essência','#8fe0ff'],runa:['Runas','2 runas','#c8a0ff']};
/* ---------- Expedição ---------- */
const ART={sol:{n:'Moeda do Sol Partido',c:'#ffb84a'},lobo:{n:'Dente Rúnico',c:'#c8d8e8'},lua:{n:'Prata da Lua Negra',c:'#a08aff'}};
CUR.art=ART;
const RELQ=[['Runas de Sangue','+35% de Vida','+45% de artefactos',{hp:1.35},45],['Runas de Fúria','+20% de Dano','+50% de artefactos',{dm:1.2},50],['Runas de Vento','+20% de Velocidade','+35% de artefactos',{sp:1.2},35],['Runas de Reis','Mais Raros','+60% de artefactos',{rr:1},60]];
const EXM=[['sol','Ragna, a Armeira','Peças Raras à medida'],['lobo','Tovik, o Feirante','Orbes e runas'],['lua','Selene, a Muda','Raridades e Únicos']];
/* ---------- Exército ---------- */
const TROP={
 inf:{n:'Escudeiros',d:'Aguentam na frente.',hp:5,dm:.8,cd:1,rg:1.1,sp:3.1,es:1,au:40,ic:['shield','#9ab4d0']},
 lan:{n:'Lanceiros',d:'Batem de mais longe e com força.',hp:3,dm:1.25,cd:1.1,rg:1.9,sp:3.2,es:1,au:55,ic:['spear','#d8c8a8']},
 arq:{n:'Arqueiros',d:'Disparam por cima dos outros.',hp:1.9,dm:1,cd:1.15,rg:6,sp:3,es:1,au:60,pj:1,ic:['arrow','#8cff9a']},
 cav:{n:'Cavaleiros',d:'Rápidos e duros. Ocupam 2 lugares.',hp:5.5,dm:2.1,cd:1.1,rg:1.4,sp:4.6,es:2,au:130,ic:['swords','#ffd84a']},
 cur:{n:'Curandeiras',d:'Curam-te a ti e às tropas. Ocupam 2 lugares.',hp:2.4,dm:.4,cd:1.4,rg:5,sp:3,es:2,au:140,heal:1,ic:['heart','#8cffb0']},
 ari:{n:'Aríete',d:'Lento, mas arrasa portões. Ocupa 3 lugares.',hp:11,dm:.7,cd:1.5,rg:1.6,sp:2.2,es:3,au:220,gate:9,ic:['bomb','#c89a5a']}};
const CAST=[
 ['Torre do Barqueiro',20,'costaM','barao','Barão da Foz',['goblin','guarda','arqueiro']],['Forte do Lenhador',27,'bosque','barao','Barão Ourives',['guarda','lobo','arqueiro']],['Castelo de Areia',34,'dunas','condessa','Condessa Rubra',['lancador','escorpiao','guarda']],
 ['Rocha Negra',41,'minas','marechal','Marechal Tição',['orc','goblin','golemP']],['Atalaia Branca',48,'gelo','condessa','Condessa do Gelo',['guarda','magoG','lancador']],['Cidadela Dourada',55,'cidadela','barao','Barão Áureo',['templario','lancador','magoL']],
 ['Bastião dos Mortos',62,'ossario','marechal','Marechal Sem Rosto',['coveiro','esqueleto','arqueiro']],['Fortaleza do Trovão',69,'fortaleza','usurpador','Lorde Trovoada',['guarda','magoL','templario']],['Castelo das Nuvens',76,'muralha','condessa','Condessa do Alto',['serafim','gargula','templario']],['O Trono Roubado',82,'trono','usurpador','O Usurpador',['templario','demonio','guarda','serafim']]
].map(([n,l,b,boss,bn,m],i)=>({id:null,siege:i+1,n,l,b,boss,bn,m,o:{hp:.8+i*.11,dm:.35-i*.005,pk:.15}}));
const tropL=l=>12+l*7,tropCap=()=>8+(A.ex.k||0)*2,tropUse=()=>Object.keys(TROP).reduce((a,k)=>a+(A.ex.n[k]||0)*TROP[k].es,0);
const tropUp=l=>({g:Math.round(180*Math.pow(1.62,l)),b:2+l*2}),tropAu=k=>Math.round(TROP[k].au*(1+(A.ex.l[k]||1)*.45));
const newEx=()=>({n:{inf:3,arq:2},l:{},b:0,k:0});

/* ---------- Únicos novos ---------- */
const u3=(id,n,b,il,c,m,f,o)=>uq(id,n,b,il,c,m,f,o);
u3('w1','Farpa do Arrais','lanca2',20,'6a8a9a a0ffe0',[['wP',80,105],['wAs',10,14],['bleedC',25,35],['ms',6,10]],'Puxa sempre para o lado do mar.',{src:4});
u3('w2','Bico do Falcão','lanca4',40,'a8743a ffe0a0',[['wP',115,145],['proj',1,1],['crit',25,35],['pierce',2,2]],'Solta-se da mão quando vê presa.',{src:13});
u3('w3','Risca-Céus','lanca7',72,'5a7ad8 fff27a',[['wP',170,215],['wL',55,80],['fxHitArc',25,35],['as',10,14]],'Aponta-a para cima e afasta-te.',{w:4});
u3('w4','Dente de Leite','adaga1',10,'e8dcc8 c86aff',[['wP',55,75],['poisC',25,35],['wAs',10,14]],'Pequeno. Mas já mordia.',{src:2});
u3('w5','Carta Anónima','adaga4',38,'4a4a5a ff5a6a',[['wP',110,140],['critM',35,50],['fxCull',8,10],['fxDodge',4,6]],'Só tinha uma palavra escrita.',{src:12});
u3('w6','O Que Ficou Por Dizer','adaga7',73,'1a1a2a b08aff',[['wP',160,205],['fxDouble',14,18],['crit',50,70],['poisC',30,40]],'Diz-se baixinho, encostado ao ouvido.',{w:3});
u3('w7','Totem do Urso Velho','talisma2',18,'8a5a30 ffb86a',[['wP',80,105],['life',35,50],['stun',40,60],['physT',10,15]],'Ainda ressona.',{src:6});
u3('w8','Olho da Alcateia','talisma4',39,'7a8a9a c8f0ff',[['wP',110,140],['minP',50,70],['spirit',20,30],['as',8,12]],'Pisca quando a lua sobe.',{src:12});
u3('w9','Coração de Musgo','talisma7',72,'3a6a3a a8ff7a',[['wP',165,210],['spP',70,100],['regenP',1.5,2.2],['lifeP',10,14]],'Bate uma vez por estação.',{w:4});
u3('w10','Palavra de Honra','espada5',50,'d8c8a0 fff0c0',[['wP',125,160],['block',10,14],['fxBlockLife',4,6],['resA',12,16]],'Dada uma vez. Cobrada para sempre.',{src:15});
u3('q1','Leme do Almirante','esc6',52,'5a4a44 ff8a3a',[['dP',110,150],['block',8,12],['resF',30,40],['ms',8,12]],'Continua a virar para casa.',{src:16});
u3('q2','Lágrimas de Vidro','amu4',54,'c8f0ff ffffff',[['critM',30,40],['es',50,70],['resL',25,35],['fxCritNova',20,30]],'Não as limpes. Cortam.',{src:17});
u3('q3','Coroa Dividida','elar6',56,'d8b050 e8e8f0',[['dP',120,160],['gem',1,1],['fxDouble',8,12],['life',70,90]],'Metade manda. A outra metade também.',{src:18});
u3('q4','Mitra do Cardeal','eles6',58,'a01a3a ffd86a',[['dP',120,160],['spP',50,70],['gF',12,16],['resX',15,25]],'Perdoa toda a gente, depois.',{src:19});
u3('q5','Pele de Leviatã','peev6',60,'4a6a70 a0f0ff',[['dP',120,160],['lifeP',10,14],['resC',30,40],['fxNoFrz',1,1]],'Seca há mil anos. Ainda pinga.',{src:20});
u3('q6','Tesoura da Jardineira','luar7',62,'8a9a80 b0ff8a',[['dP',120,160],['as',12,16],['bleedC',25,35],['dot',40,60]],'Corta o que cresce sem licença.',{src:21});
u3('q7','Asa de Ferro','boar7',64,'b0b8c8 a0c8ff',[['dP',120,160],['ms',28,34],['gL',10,14],['fxDodge',5,8]],'Pesa como a queda.',{src:22});
u3('q8','O Primeiro Nome','ane7',67,'e8304a ffd0c0',[['gem',1,1],['atr',20,30],['dmgP',35,50],['resX',15,22]],'O teu já lá estava escrito.',{src:23,w:5});
u3('q9','Batimento','pear7',67,'8a1a2a ff5a6a',[['dP',150,190],['lifeP',12,16],['fxExpl',20,30],['leech',.8,1.2]],'Encosta-o ao peito. Agora são dois.',{src:23,w:5});
u3('g1','Estandarte Roto','cin5',40,'a02a2a ffd84a',[['life',70,90],['minP',60,80],['atkP',25,35],['resA',10,14]],'Ainda se segue o que resta dele.',{sg:1});
u3('g2','Chave de Todos os Portões','ane6',52,'c8a85a fff0b0',[['physP',30,40],['aoe',12,16],['goldP',40,60],['str',25,35]],'Pesa mais do que uma porta.',{sg:1});
u3('g3','Quebra-Cercos','martelo6',60,'6a6a70 ff9a4a',[['wP',160,200],['aoe',20,26],['stun',70,100],['fxExpl',20,28]],'As muralhas lembram-se.',{sg:1});
u3('g4','Manto do Usurpador','pees7',76,'5a2a7a ffe06a',[['dP',160,210],['spirit',50,60],['minN',1,1],['gem',1,1],['minP',60,80]],'Ficava-lhe largo. Ninguém se riu.',{sg:1,w:4});
u3('k1','Ferrolho','luev5',46,'7a7a8a c8d8ff',[['dP',100,140],['cdr',15,22],['aoe',12,16],['critM',20,30]],'Abre por dentro. Fecha por fora.',{pv:1});
u3('k2','Sétima Porta','amu3',62,'d8d0b0 a0a0ff',[['spirit',30,45],['proj',1,1],['dr',5,8],['fxSave',40,40]],'As primeiras seis eram para te cansar.',{pv:1,w:5});
for(const u of UQ)UQM[u.id]=u;
/* ---------- desafios novos ---------- */
CHL.push(['a5','A Cidade Queimada','Vence a Catedral Partida',()=>best(h=>h.prog.d20?1:0),1,{o:['exal',6]}],['a6','O Fim da Luz','Vence O Coração do Mundo',()=>best(h=>h.prog.d24?1:0),1,{o:['divino',8]}],
 ['cs1','Primeira Bandeira','Conquista um castelo',()=>A.ex.k,1,{g:1500}],['cs10','Rei da Colina','Conquista os 10 castelos',()=>A.ex.k,10,{o:['divino',10]}],['ex','Arqueólogo','Completa 10 Expedições',()=>A.st.exped||0,10,{o:['exal',6]}],
 ['pv','Sete Portas','Completa 5 Provações',()=>A.st.prov||0,5,{o:['caos',8]}],['ws','Duas Mãos Cheias','Usa um 2.º conjunto de armas',()=>best(h=>h.ws&&h.ws.arma?1:0),1,{o:['regio',4]}],['cl6','Toda a Gente','Leva 6 classes ao nível 20',()=>new Set(A.heroes.filter(h=>h.lv>=20).map(h=>h.c)).size,6,{o:['divino',4]}]);
/* ---------- Únicos dos sítios únicos do Atlas (un = sítio) ---------- */
{const n=(id,nm,b,c,m,f,un)=>{uq(id,nm,b,56,c,m,f,{un});UQM[id]=UQ[UQ.length-1]};
n('n1','Último Cêntimo','ane5','d8a83a fff0a0',[['goldP',90,130],['rar',24,34],['life',50,70],['resA',10,14]],'Gastaram tudo o resto primeiro.','moeda');
n('n2','Os Dois Rostos','amu2','b8c4d8 ffffff',[['fxEcho',14,18],['crit',38,52],['spirit',22,32],['life',45,65]],'Um olha para ti. O outro para quem vem atrás.','espelho');
n('n3','Olho do Faroleiro','elev5','4a5a6a ffe48a',[['dP',120,160],['luz',40,60],['crit',34,46],['resF',28,36],['life',70,90]],'Viu chegar todos os barcos. Não avisou nenhum.','farol');
n('n4','Coração de Vidro','pees5','a8dcf0 ffffff',[['dP',150,190],['dmgP',55,75],['resA',12,16],['dr',-12,-12]],'Bate mais depressa quem sabe que vai partir.','vidro');
n('n5','Margem Anotada','foc5','6a4a2a 8fd0ff',[['dP',110,150],['gem',1,1],['xpP',12,18],['cs',12,16],['manaP',14,20]],'As respostas estavam escritas ao lado das perguntas.','saber');
n('n6','Vértebra de Rei','cin5','e0d4b0 ff5a4a',[['life',100,130],['fxHead',14,14],['str',28,38],['stunT',90,130]],'Dobrou-se só uma vez, e foi para sempre.','reis');
n('n7','Bússola do Afogado','boev5','2f5a6a 7ae0d8',[['dP',90,130],['ms',30,34],['rar',18,26],['resC',30,38],['fxDodge',6,9]],'Aponta sempre para o fundo.','galeao');
n('n8','Grão Que Falta','luev5','c8b07a fff4c8',[['dP',100,140],['as',14,18],['cdr',14,20],['critM',26,36],['life',50,70]],'Sem ele, a ampulheta nunca acabou de contar.','ampulheta')}
