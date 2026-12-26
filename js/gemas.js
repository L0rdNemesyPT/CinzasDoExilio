'use strict';
/* ===== GEMAS: cargas, combos, qualidade, suportes por níveis, Linhagem, habilidades e lacaios novos ===== */
/* ---------- cargas ---------- */
const CGN={p:{n:'Poder',c:'#6aa8ff'},f:{n:'Frenesi',c:'#7ae06a'},r:{n:'Resistência',c:'#ff8a4a'}};
const CGQ={h:'ao acertar',c:'ao fazer um crítico',k:'ao matar',s:'ao atordoar',f:'ao congelar',b:'ao partir a armadura',u:'ao usar'};
/* estados que um combo aproveita */
const CBN={frz:'congelados',brk:'com a armadura partida',stn:'atordoados',shk:'em choque',ign:'a arder',bld:'a sangrar',psn:'envenenados'};
const cbOn=(e,s)=>s==='psn'?!!(e.psn&&e.psn.length):e[s]>0;
/* ---------- habilidades novas ---------- */
Object.assign(SK,{
 totguerra:{n:'Totem de Guerra',tp:'m',k:'totem',c:1.15,t:.6,mana:14,cd:6,rng:4.5,r:2,dur:8,int:1.15,vt:'guerra',in:{k:'slam',rng:1.9,r:2,tp:'m'},ic:['quake','#ff9a5a'],lv:9,d:'Ergue um totem que esmaga o chão sozinho durante 8 segundos.'},
 brado:{n:'Brado do Ferro',tp:'s',k:'cry',t:.5,mana:12,cd:11,dur:6,buff:1,cgn:['r',3],ic:['cry','#ff9a5a'],lv:16,d:'Mais dano, menos dano sofrido e 3 cargas de Resistência de uma vez.'},
 sismo:{n:'Sismo',tp:'m',k:'slam',c:2.5,t:1.35,mana:17,cd:3,rng:2,r:2.5,after:.8,ic:['quake','#ffb84a'],lv:24,d:'O chão cede duas vezes à volta do golpe.'},
 espelhada:{n:'Flecha Espelhada',tp:'b',k:'proj',c:1.15,t:.95,mana:8,rng:7,n0:1,pierce:3,ret:1,ic:['arrow','#b8ffd8'],lv:10,d:'Atravessa a fila, dá a volta e atravessa-a outra vez.'},
 marcaq:{n:'Marca do Caçador',tp:'s',k:'marca',t:.45,mana:9,cd:6,rng:8,dur:9,buff:1,cgn:['f',2],ic:['snipe','#7ae06a'],lv:12,d:'O alvo sofre mais 25% de dano. Se morrer marcado, ganhas 2 cargas de Frenesi.'},
 saraiva:{n:'Saraivada Gelada',tp:'b',k:'rain',c:.72,t:1.2,mana:16,rng:7,r:1.2,n0:9,area:2.2,conv:[0,.7,0,0],ic:['rain','#7fd4ff'],lv:22,d:'Nove flechas de gelo caem sobre o grupo.'},
 feixeg:{n:'Raio de Gelo',tp:'s',k:'feixe',c:1.3,el:2,t:.9,mana:10,rng:6.5,ic:['shard','#7fd4ff'],lv:12,d:'Um raio direito que atravessa todos os que estão na linha.'},
 combustao:{n:'Combustão',tp:'s',k:'erup',c:2.1,el:1,t:.9,mana:14,cd:1.5,rng:6.5,r:1.9,ign:20,ic:['fire','#ffd06a'],lv:16,d:'Rebenta o alvo por dentro.'},
 meteoros:{n:'Chuva de Meteoros',tp:'s',k:'rain',c:.95,el:1,t:1.2,mana:24,cd:2.5,rng:7,r:1.4,n0:7,area:2.4,ign:25,ic:['comet','#ff7a3a'],lv:26,d:'Sete pedras em brasa caem do céu.'},
 minas:{n:'Carga de Choque',tp:'b',wf:'besta',k:'trap',c:2.3,t:.55,mana:10,cd:1.5,rng:5.5,r:2,conv:[0,0,.75,0],ic:['trap','#ffe45a'],lv:9,d:'Fica no chão e descarrega em quem a pisar.'},
 fogodrag:{n:'Cartucho de Dragão',tp:'b',wf:'besta',k:'proj',c:.62,t:.95,mana:12,rng:4.6,n0:7,spr:.95,pierce:2,ign:25,conv:[.75,0,0,0],pj:'fogo',ic:['fire','#ff6a2a'],lv:16,d:'Sete línguas de fogo à queima-roupa.'},
 torreta:{n:'Torreta',tp:'b',wf:'besta',k:'totem',c:.75,t:.7,mana:18,cd:6,rng:5,dur:9,int:.5,vt:'torreta',in:{k:'proj',rng:7,n0:1,pierce:1,tp:'b'},ic:['multi','#ffb84a'],lv:22,d:'Monta uma torreta que dispara duas vezes por segundo.'},
 passogelo:{n:'Passo Gelado',tp:'m',wf:'bordao',k:'dash',c:1.6,t:.5,mana:10,cd:3,rng:6.5,r:1.8,conv:[0,.75,0,0],ic:['wind','#8fe0ff'],lv:10,d:'Desliza até ao alvo e deixa o grupo gelado.'},
 setegolpes:{n:'Sete Golpes',tp:'m',wf:'bordao',k:'spin',c:.42,t:1.2,hits:7,mana:12,rng:1.6,r:1.9,ic:['spin','#b0ffd8'],lv:14,d:'Sete golpes seguidos à tua volta.'},
 dedo:{n:'Dedo do Trovão',tp:'m',wf:'bordao',k:'feixe',c:2.4,t:1.1,mana:15,cd:2.5,rng:6.5,conv:[0,0,.75,0],ic:['bolt','#ffe45a'],lv:20,d:'Aponta. Tudo o que está na linha leva com o raio.'},
 prisao:{n:'Prisão de Ossos',tp:'s',k:'erup',c:1.5,el:0,t:.8,mana:11,cd:3,rng:6.5,r:2.1,pin:100,ic:['skull','#e8e0c8'],lv:9,d:'Ossos saem do chão, ferem e prendem os inimigos no sítio.'},
 almas:{n:'Enxame de Almas',tp:'s',k:'proj',c:.62,el:4,t:1,mana:12,rng:6.5,n0:5,spr:.9,ch0:2,pj:'caos',ic:['lance','#b08aff'],lv:14,d:'Cinco almas que saltam de alvo em alvo.'},
 sacrificio:{n:'Sacrifício',tp:'s',k:'erup',c:3,el:4,t:1,mana:18,cd:2.5,rng:7,r:2.3,lac:14,ic:['curse','#ff4a6a'],lv:22,d:'Explosão de Caos com +14% de dano por cada lacaio vivo.'},
 lequelanca:{n:'Leque de Lanças',tp:'m',wf:'lanca',k:'proj',c:.75,t:1,mana:10,rng:6,n0:5,spr:.9,pierce:1,pj:'lancaP',ic:['multi','#8cff9a'],lv:11,d:'Cinco lanças de uma vez.'},
 gritofalcao:{n:'Grito do Falcão',tp:'s',k:'cry',t:.45,mana:10,cd:11,dur:6,buff:1,cgn:['f',3],ic:['cry','#8cff9a'],lv:16,d:'Mais dano, menos dano sofrido e 3 cargas de Frenesi.'},
 empalar:{n:'Empalar',tp:'m',wf:'lanca',k:'arc',c:2.9,t:1.05,mana:14,cd:3,rng:2.6,arc:.5,pin:100,ic:['spear','#ff8a7a'],lv:24,d:'Um golpe comprido que espeta e prende.'},
 totespinho:{n:'Totem de Espinhos',tp:'s',k:'totem',c:.62,el:4,t:.6,mana:14,cd:6,rng:5,r:0,dur:8,int:.8,vt:'espinho',in:{k:'proj',rng:6,n0:3,spr:.6,el:4,tp:'s',pj:'caos'},pois:30,ic:['wall','#8ce04a'],lv:9,d:'Cospe espinhos venenosos sozinho durante 8 segundos.'},
 avalancha:{n:'Avalancha',tp:'s',k:'rain',c:.85,el:2,t:1.1,mana:17,rng:6.5,r:1.35,n0:7,area:2.1,cd:1.5,ic:['shard','#a8e4ff'],lv:15,d:'Blocos de gelo caem uns atrás dos outros.'},
 luacheia:{n:'Lua Cheia',tp:'s',k:'cry',t:.5,mana:14,cd:13,dur:8,buff:1,lua:1,cgn:['f',2],ic:['cry','#c8d8ff'],lv:24,d:'Durante 8 segundos corres e atacas mais depressa, e causas mais dano. Ganhas 2 cargas de Frenesi.'},
 bumerangue:{n:'Lâmina Arremessada',tp:'m',wf:'espada',k:'proj',c:1.15,t:.9,mana:8,rng:5.5,n0:1,pierce:9,ret:1,pj:'corteP',ic:['swords','#ffd0a0'],lv:9,d:'Vai, volta e corta nos dois sentidos.'},
 desafio:{n:'Desafio',tp:'s',k:'marca',t:.4,mana:9,cd:6,rng:7,dur:9,buff:1,cgn:['r',2],ic:['snipe','#ff8a4a'],lv:14,d:'O alvo sofre mais 25% de dano. Se cair marcado, ganhas 2 cargas de Resistência.'},
 tempaco:{n:'Tempestade de Aço',tp:'m',wf:'espada',k:'rain',c:.85,t:1.1,mana:17,cd:2,rng:6,r:1.3,n0:8,area:2.1,ic:['rain','#ffb0a0'],lv:24,d:'Oito espadas caem à volta do alvo.'},
 nevoa:{n:'Névoa Tóxica',tp:'m',wf:'adaga',k:'zone',vis:'nuvem',c:.6,t:.7,mana:11,cd:3,rng:5.5,r:2,dur:5,conv:[0,0,0,.75],pois:45,ic:['curse','#8ce04a'],lv:9,d:'Uma nuvem verde que envenena quem lá fica.'},
 passosombrio:{n:'Passo Sombrio',tp:'m',wf:'adaga',k:'dash',c:1.5,t:.4,mana:8,cd:2.6,rng:7,r:1.3,cr:40,ic:['wind','#b08aff'],lv:15,d:'Desaparece e volta a aparecer atrás do alvo.'},
 estilhada:{n:'Armadilha de Estilhaços',tp:'m',wf:'adaga',k:'trap',c:3,t:.6,mana:13,cd:2,rng:5.5,r:2.2,ic:['trap','#c8d0da'],lv:22,d:'Rebenta em pregos e lascas de ferro.'}});
/* ---------- cargas e combos: cg=[tipo,quando,n] junta · gs=[tipo,% por carga] gasta · cb=[estado,%,gasta o estado] · bk=% de partir armadura ---------- */
const CGT={
 pesado:{bk:90,cg:['r','s',1]},terramoto:{gs:['r',14]},salto:{cb:['brk',45,1]},lacerar:{bk:45},magma:{cb:['brk',40,1]},investida:{cg:['r','h',1]},trovao:{gs:['r',18]},sismo:{gs:['r',24]},totguerra:{bk:50},rodopio:{cg:['f','k',1]},
 tiro:{cg:['f','c',1]},salva:{gs:['f',12]},flecharaio:{cg:['f','k',1]},flechaex:{cb:['frz',35,1]},mortal:{gs:['f',24]},espelhada:{cg:['f','c',1]},saraiva:{gs:['f',12]},toxica:{cg:['f','k',1]},chuva:{gs:['f',10]},
 bolafogo:{cb:['ign',20]},faisca:{cg:['p','c',1]},arco:{cg:['p','c',1]},cometa:{cb:['frz',45,1],gs:['p',12]},novagelo:{cg:['p','f',1]},combustao:{cb:['ign',70,1]},feixeg:{cg:['p','f',1]},meteoros:{gs:['p',16]},orbe:{gs:['p',14]},lancaC:{gs:['p',16]},chamas:{gs:['p',10]},
 rajada:{bk:50},granada:{cb:['brk',35,1]},estilhacos:{cg:['p','f',1]},voltagem:{cg:['p','c',1]},cerco:{cb:['brk',45,1]},minas:{cg:['p','h',1]},fogodrag:{cb:['frz',30,1]},
 palma:{cg:['p','f',1]},onda:{cb:['frz',30,1]},vento:{cg:['p','h',1]},punho:{gs:['p',22]},setegolpes:{cg:['p','c',1]},dedo:{gs:['p',24]},passogelo:{cg:['p','f',1]},sino:{cb:['shk',20]},
 lancaosso:{bk:55},cadaver:{cg:['p','k',1]},contagio:{cb:['psn',20]},prisao:{bk:80},almas:{cg:['p','k',1]},sacrificio:{gs:['p',18]},
 estocada:{bk:50},arremesso:{cg:['f','c',1]},mergulho:{cb:['brk',45,1]},redemoinho:{cg:['f','k',1]},chuvalancas:{gs:['f',14]},lancaraio:{gs:['f',20]},lequelanca:{cg:['f','k',1]},empalar:{cb:['bld',40]},
 patada:{bk:70,cg:['r','s',1]},mordida:{cg:['f','h',1]},vulcao:{gs:['r',10]},esmagar:{cb:['brk',50,1],gs:['r',12]},bafo:{cb:['ign',25]},tempsel:{gs:['f',12]},raizes:{cb:['psn',20]},avalancha:{gs:['r',12]},
 cortecruz:{bk:45},passod:{cg:['f','h',1]},laminas:{cb:['bld',25]},vendavald:{cg:['f','k',1]},final:{cb:['brk',50,1],gs:['f',14]},bumerangue:{bk:40},tempaco:{gs:['f',18]},
 punhalada:{cg:['p','c',1]},facas:{cb:['psn',25]},armfogo:{cg:['p','h',1]},armgelo:{cg:['p','f',1]},sentenca:{cb:['psn',45],gs:['p',14]},nevoa:{},passosombrio:{cg:['f','h',1]},estilhada:{bk:90,cb:['frz',35,1]}};
for(const k in CGT)Object.assign(SK[k],CGT[k]);
for(const k in SK){const s=SK[k],L=[];if(s.bk)L.push('Parte a armadura.');if(s.cg)L.push(`Junta ${s.cg[2]>1?s.cg[2]+' cargas':'1 carga'} de ${CGN[s.cg[0]].n} ${CGQ[s.cg[1]]}.`);if(s.gs)L.push(`Gasta as cargas de ${CGN[s.gs[0]].n}: +${s.gs[1]}% de dano por cada uma.`);if(s.cb)L.push(`+${s.cb[1]}% de dano a inimigos ${CBN[s.cb[0]]}.`);if(L.length)s.d+=' '+L.join(' ')}
/* ---------- qualidade: efeito por cada 1%, e um extra aos 20% ---------- */
const QKT={arc:{aoeA:1,spd:.5},slam:{aoe:1},spin:{spd:.6},leap:{aoe:1.2},dash:{cdr:1},proj:{prs:1,more:.5},rain:{aoe:1},nova:{aoe:1},arcl:{more:.7},comet:{aoe:1},zone:{dur:1.5},orb:{dur:1.5},trap:{aoe:1},totem:{dur:1.5},feixe:{crit:2},erup:{aoe:1},corpse:{aoe:1},cry:{cdr:1.2},curse:{cdr:1.2},pack:{cdr:1.2},decoy:{cdr:1.2},marca:{cdr:1.2}};
const QKX={arc:{echo:8},slam:{stun:40},spin:{leech:.8},leap:{more:12},dash:{more:12},proj:{pierce:1},rain:{more:10},nova:{ail:40},arcl:{chain:1},comet:{more:12},zone:{more:10},orb:{more:10},trap:{cdr:20},totem:{more:12},feixe:{pen:10},erup:{echo:8},corpse:{more:12}};
/* algumas habilidades têm o seu próprio efeito */
const QKI={lacerar:[{bleed:2},{ail:40}],bolafogo:[{ign:1.5},{more:10}],toxica:[{pois:2},{ail:30}],contagio:[{pois:2},{dur:25}],flechagelo:[{ail:2},{aoe:20}],salva:[{more:.4},{proj:1}],faisca:[{spd:.5},{proj:1}],facas:[{pois:1.5},{proj:1}],mortal:[{critM:1.5},{exec:30}],final:[{critM:1.5},{exec:30}],sentenca:[{critM:1.5},{exec:30}],cerco:[{aoe:1.2},{brk:60}],punhalada:[{crit:3},{critM:20}],voltagem:[{ail:2},{chain:1}],almas:[{more:.4},{chain:1}],estilhacos:[{more:.4},{proj:2}],bafo:[{ign:1.5},{proj:2}],granada:[{aoe:1},{cdr:25}],punho:[{more:.6},{exk:25}],combustao:[{ign:2},{exk:30}]};
const QEN={aoeA:'+{}% de dano',aoe:'+{}% de área',spd:'+{}% de velocidade',cdr:'-{}% de recarga',prs:'+{}% de velocidade dos projéteis',more:'+{}% de dano',dur:'+{}% de duração',crit:'+{}% de crítico',critM:'+{}% de dano crítico',bleed:'+{}% de sangrar',ign:'+{}% de incendiar',pois:'+{}% de envenenar',ail:'+{}% ao efeito dos estados',echo:'{}% de repetir',stun:'+{}% de atordoar',leech:'rouba {}% do dano como Vida',pierce:'+{} perfuração',chain:'+{} salto',proj:'+{} projétil',exec:'+{}% a inimigos com pouca Vida',brk:'+{}% de partir armadura',pen:'ignora {}% das resistências',exk:'{}% de fazer explodir quem mata'};
const qEf=id=>{const k=SK[id];return QKI[id]||[QKT[k.k]||{more:.5},QKX[k.k]||null]};
const qTxt=(id,q)=>{const[a,b]=qEf(id),f=(o,m)=>Object.entries(o).map(([k,v])=>QEN[k].replace('{}',nf(v*m)).replace('+2 projétil','+2 projéteis')).join(', ');return f(a,q||20)+(b&&(q>=20||!q)?(q?', ':' e, aos 20%, ')+f(b,1):'')};
/* ---------- suportes novos ---------- */
SU.area.tk+=' erup totem';SU.conc.tk+=' erup totem';SU.longa.tk+=' totem';SU.onda2.tk+=' erup totem';SU.perf.tk+=' totem';SU.ricoc.tk+=' totem';
Object.assign(SU,{
 totm:{n:'Totem',c:'#c89a5a',nt:'leap dash spin totem trap orb zone corpse',d:'Um totem lança a habilidade por ti durante 8 s, com -35% de dano',e:{tot:1,more:-35}},
 armd:{n:'Armadilhar',c:'#a8b0bc',nt:'leap dash spin totem trap orb zone corpse',d:'A habilidade fica no chão e dispara quando alguém se aproxima, com +55% de dano',e:{arm:1,more:55}},
 expl:{n:'Detonação',c:'#ff9a4a',d:'Quem morre tem 35% de hipótese de explodir',e:{exk:35}},
 casc:{n:'Cascata',tk:'slam nova erup comet',c:'#e8c070',d:'Repete dos dois lados com menos dano, e perde -12% de dano no centro',e:{cas:1,more:-12}},
 bumer:{n:'Regresso',tk:'proj',c:'#b8ffd8',d:'Os projéteis voltam para ti. -15% de dano',e:{ret:1,more:-15}},
 bifu:{n:'Bifurcação',tk:'proj',c:'#d8e8a0',d:'Cada projétil divide-se em dois ao acertar. -8% de dano',e:{frk:1,more:-8}},
 quebra:{n:'Martelar',tg:'mb',c:'#c8a878',d:'+70% de partir armadura, +10% de dano',e:{brk:70,more:10}},
 aprov:{n:'Brecha',c:'#ffb090',d:'+48% de dano a inimigos com a armadura partida',e:{vbk:48}},
 cgfS:{n:'Sede de Frenesi',c:'#7ae06a',d:'25% de juntar uma carga de Frenesi ao matar, +6% de velocidade',e:{cgk:25,spd:6}},
 cgpS:{n:'Foco de Poder',c:'#6aa8ff',d:'30% de juntar uma carga de Poder ao fazer um crítico, +20% de crítico',e:{cgc:30,crit:20}},
 cgrS:{n:'Endurecer',tg:'m',c:'#ff8a4a',d:'50% de juntar uma carga de Resistência ao atordoar ou partir armadura, +30% de atordoar',e:{cgs:50,stun:30}},
 desca:{n:'Descarga',gs:1,c:'#ffe48a',d:'As cargas gastas rendem mais 60%',e:{gsM:60}},
 terc:{n:'Terceiro Golpe',c:'#ffd0a0',d:'Cada terceira utilização causa +110% de dano',e:{ter:110}},
 degola:{n:'Degola',c:'#e04050',d:'Mata logo quem ficar abaixo de 8% de Vida',e:{cul:8}},
 pacto:{n:'Pacto de Sangue',c:'#b02030',d:'Gasta Vida em vez de Mana. +34% de dano',e:{sgm:1,more:34}},
 prega:{n:'Pregar',c:'#a8a8b8',d:'30% de prender o inimigo no sítio, +8% de dano',e:{pin:30,more:8}},
 cvf:{n:'Conversão: Fogo',tg:'mb',c:'#ff8a3c',d:'60% do dano Físico passa a Fogo. +14% de dano',e:{cvF:60,more:14}},
 cvc:{n:'Conversão: Gelo',tg:'mb',c:'#7fd4ff',d:'60% do dano Físico passa a Gelo. +14% de dano',e:{cvC:60,more:14}},
 cvl:{n:'Conversão: Raio',tg:'mb',c:'#ffe45a',d:'60% do dano Físico passa a Raio. +14% de dano',e:{cvL:60,more:14}},
 cvx:{n:'Conversão: Caos',tg:'mb',c:'#c57aff',d:'60% do dano Físico passa a Caos. +14% de dano',e:{cvX:60,more:14}},
 lento:{n:'Queima Lenta',c:'#d86a4a',d:'+90% de dano ao longo do tempo, -18% de dano direto',e:{dotM:90,more:-18}},
 penet:{n:'Penetração',c:'#c8b0ff',d:'Ignora 16% das resistências',e:{pen:16}},
 defin:{n:'Definhar',c:'#8a5ab0',d:'60% de fazer o alvo sofrer mais Caos, até +50%',e:{wit:60}},
 gigan:{n:'Passo de Gigante',tk:'slam leap',c:'#a87a4a',d:'+20% de área, +26% de dano, -10% de velocidade',e:{aoe:20,more:26,spd:-10}},
 veloz:{n:'Projéteis Velozes',tk:'proj',c:'#d8f0ff',d:'+35% de velocidade dos projéteis, +15% de dano',e:{prs:35,more:15}},
 perto:{n:'À Queima-Roupa',tk:'proj',c:'#ff9a7a',d:'+45% de dano a inimigos perto de ti',e:{per:45}},
 longe:{n:'Tiro Longo',tk:'proj feixe rain',c:'#9ad0b0',d:'+42% de dano a inimigos longe de ti',e:{lon:42}},
 sozin:{n:'Duelo',c:'#e8b0a0',d:'+42% de dano a um inimigo sozinho',e:{iso:42}},
 multid:{n:'Multidão',c:'#b8d870',d:'+7% de dano por cada inimigo junto ao alvo, até 5',e:{mlt:7}},
 raiva:{n:'Raiva',c:'#ff5a3a',d:'+50% de dano quando tens menos de metade da Vida',e:{lowL:50}},
 cheia:{n:'Saúde de Ferro',c:'#8ae08a',d:'+30% de dano enquanto tens mais de 90% da Vida',e:{fulL:30}},
 manar:{n:'Colheita',c:'#5aa8ff',d:'Cada morte devolve 4% da Mana, +10% de dano',e:{mokP:4,more:10}},
 vidar:{n:'Ceifa',c:'#ff7a9a',d:'Cada morte devolve 2% da Vida, +10% de dano',e:{lokP:2,more:10}},
 choq:{n:'Condutor',c:'#fff27a',d:'+90% de hipótese de choque, +10% de dano',e:{shk:90,more:10}},
 cong:{n:'Frio Cortante',c:'#a8e8ff',d:'+90% de hipótese de congelar, +10% de dano',e:{frzS:90,more:10}},
 virul:{n:'Virulência',c:'#9ae04a',d:'+35% de envenenar e +35% ao efeito dos estados',e:{pois:35,ail:35}},
 ferida:{n:'Ferida Aberta',tg:'mb',c:'#c02838',d:'+42% de sangrar e +35% ao efeito dos estados',e:{bleed:42,ail:35}},
 resson:{n:'Ressonância',tk:'nova erup slam feixe arcl',c:'#d0b8ff',d:'22% de hipótese de repetir sem custo, +12% de dano',e:{echo:22,more:12}},
 urgen:{n:'Urgência',cd:1,c:'#90e8d8',d:'-20% de tempo de recarga, +10% de velocidade',e:{cdr:20,spd:10}},
 frugal:{n:'Frugal',c:'#80b8e8',d:'-60% de custo, +7% de velocidade',e:{mana:-60,spd:7}},
 sorte:{n:'Sorte Cega',c:'#ffe070',d:'13% de hipótese de causar o dobro do dano',e:{dbl:13}},
 furia:{n:'Fúria Crescente',tg:'mb',c:'#ff4a3a',d:'Junta 3 de Fúria ao acertar, até duas vezes por segundo. Cada ponto dá 1% mais dano aos ataques',e:{rgS:3}},
 expos:{n:'Exposição',c:'#ffa0e8',d:'60% de aplicar Exposição, que baixa as resistências elementais, +8% de dano',e:{xpo:60,more:8}},
 sifao:{n:'Sifão dos Elementos',tg:'s',c:'#9ad8ff',d:'30% de deixar uma Infusão ao acertar em quem arde, congela ou tem choque, +8% de dano',e:{infS:30,more:8}},
 gemeo:{n:'Engenho',tk:'totem trap zone orb',c:'#d0a870',d:'+24% de dano e +25% de duração',e:{more:24,dur:25}}});
/* ---------- Linhagem: só caem de chefes; uma por habilidade ---------- */
Object.assign(SU,{
 ln1:{ln:1,n:'Fogo de Varek',c:'#ff7a2a',d:'Ganha 45% do dano como Fogo e quem morre tem 45% de explodir',e:{exF:45,exk:45}},
 ln2:{ln:1,n:'Sede da Condessa',c:'#e03050',d:'Rouba 3% do dano como Vida e +60% de dano com menos de metade da Vida',e:{leech:3,lowL:60}},
 ln3:{ln:1,n:'Juízo do Soberano',c:'#ffd84a',d:'Cada terceira utilização causa +240% de dano',e:{ter:240}},
 ln4:{ln:1,n:'Mãos do Jotnar',tk:'slam leap arc',c:'#a8d0e8',d:'+40% de área, +62% de dano, -15% de velocidade',e:{aoe:40,more:62,spd:-15}},
 ln5:{ln:1,n:'Dentes da Matriarca',tk:'proj',c:'#d8c8a0',d:'+3 projéteis, -5% de dano',e:{proj:3,more:-5}},
 ln6:{ln:1,n:'Eco de Xalath',c:'#b06aff',d:'55% de hipótese de repetir sem custo',e:{echo:55}},
 ln7:{ln:1,n:'Cinza do Primeiro',c:'#c8a8a0',d:'+150% de dano ao longo do tempo e 100% de fazer definhar',e:{dotM:150,wit:100}},
 ln8:{ln:1,n:'Oferta da Rainha Rubra',c:'#ff3a5a',d:'Gasta Vida em vez de Mana. +68% de dano',e:{sgm:1,more:68}},
 ln9:{ln:1,n:'Guarda de Pedra',c:'#b0a078',nt:'leap dash spin totem trap orb zone corpse',d:'Dois totens lançam a habilidade por ti, cada um com -30% de dano',e:{tot:2,more:-30}},
 ln10:{ln:1,n:'Relógio Parado',cd:1,c:'#c8b8f0',d:'-55% de tempo de recarga e +20% de dano',e:{cdr:80,more:20}},
 ln11:{ln:1,n:'Gelo Que Não Esquece',c:'#c0f0ff',d:'+150% de hipótese de congelar e +80% de dano a congelados',e:{frzS:150,shat:80}},
 ln12:{ln:1,n:'Moeda de Duas Caras',c:'#ffe8a0',d:'32% de hipótese de causar o dobro do dano',e:{dbl:32}}});
const LNS=Object.keys(SU).filter(k=>SU[k].ln);
const SUI=new Set(['tot','arm','cas','ret','frk','sgm']),SUN1=new Set(['proj','pierce','chain']),ROM=['','I','II','III'];
/* valor de um suporte no nível t: o que é bom sobe 20% por nível, o que é mau encolhe */
const suV=(id,k,t)=>{const v=SU[id].e[k];if(t<2||SUI.has(k)||SU[id].ln)return v;if(SUN1.has(k))return v+(t>=5?1:0);return v>0&&!(k==='mana')||k==='mana'&&v<0?(x=>Math.abs(x)>=10?Math.round(x):Math.round(x*10)/10)(v*(k==='mana'||k==='cdr'?1+.05*(t-1):1+.1*(t-1))):Math.round(v*(1-.125*(t-1)))};
const suT=(H,id)=>H&&H.sul&&H.sul[id]||1;
function suD(id,t=1){const s=SU[id];if(t<2||s.ln)return s.d;let d=s.d;for(const k in{...s.e,...s.st}){const ex=!(k in s.e),a=Math.abs(ex?s.st[k]:s.e[k]),b=ex?Math.round(a*(1+.1*(t-1))*100)/100:Math.abs(suV(id,k,t));if(a!==b)d=d.replace(new RegExp('(^|[^\\d#])'+String(a).replace('.','[,.]')+'(?![\\d#])'),(m,p)=>p+'#'+nf(b)+'#')}return d.replace(/#/g,'')}
const suUp=t=>SUCU[t]||0;
const supOK=(su,sk)=>{const s=SU[su],k=SK[sk];if(!s||!k||s.au)return false;if(k.buff&&!s.bu)return(s.cd&&!!k.cd&&!s.ln)||su==='efic'||su==='frugal';if(s.bu===1&&!k.buff)return false;if(s.on&&!s.on(k))return false;if(s.tg&&!s.tg.includes(k.tp))return false;if(s.cd&&!k.cd)return false;if(s.gs&&!k.gs)return false;if(s.nt&&s.nt.split(' ').includes(k.k))return false;if(s.tk){const l=s.tk.split(' '),q=k.in?k.in.k:k.k;return l.includes(k.k)||k.k==='totem'&&l.includes('totem')||(s.tk.includes('proj')&&q==='proj')||(l.includes('area')&&!!k.ex)}return true};
/* ---------- lacaios da Bruxa ---------- */
Object.assign(AU,{
 lacarq:{n:'Lacaios: Arqueiros',sp:40,pet:'esqArq',ic:['arrow','#e8e0c8'],lv:8,d:'Dois arqueiros de osso disparam de longe.',s:l=>({minP:l*2})},
 lacmago:{n:'Lacaios: Magos',sp:50,pet:'esqMago',ic:['skull','#8fd0ff'],lv:16,d:'Dois magos de osso lançam gelo que abranda os inimigos.',s:l=>({minP:l*2})},
 lacgolem:{n:'Lacaio: Golem de Carne',sp:60,pet:'golemC',ic:['paw','#c86a5a'],lv:24,d:'Um golem enorme que atrai os golpes e esmaga em área.',s:l=>({minP:l*2,lifeP:2+l*.2})}});
Object.assign(PET,{esqArq:{m:'petEsqArq',n:'Arqueiro',dm:.95,cd:1.05,rg:6,sp:3.6,hp:5,q:2,pj:'seta',lc:1},esqMago:{m:'petEsqMago',n:'Mago',dm:1.15,cd:1.35,rg:5.6,sp:3.4,hp:5,q:2,pj:'gelo',el:2,lc:1},golemC:{m:'petGolem',n:'Golem',dm:3,cd:1.5,rg:1.4,sp:3.3,hp:32,ar:1.7,lc:1}});
/* ---------- atributos novos ---------- */
Object.assign(ST,{cgM:'+{} ao máximo de todas as cargas',cgpM:'+{} ao máximo de cargas de Poder',cgfM:'+{} ao máximo de cargas de Frenesi',cgrM:'+{} ao máximo de cargas de Resistência',cgD:'+{}% de duração das cargas',gsG:'As cargas gastas rendem mais {}%',fxCgP:'+{}% de Crítico por carga de Poder',fxCgF:'+{}% de velocidade por carga de Frenesi',fxCgR:'Sofres menos {}% por carga de Resistência',cbG:'+{}% de dano nos combos',brkG:'+{}% de partir armadura',totP:'+{}% de Dano dos Totens',totD:'+{}% de Duração dos Totens',petN:'+{} lacaio de cada tipo',petL:'+{}% de Vida dos lacaios e companheiros',supM:'+{}% de Dano por cada suporte na habilidade',fxCgS:'{}% de hipótese de não gastar as cargas',
 fxOneSk:'+{}% de dano se só usares uma habilidade de dano',fxMinTot:'Os Totens também rebentam no fim',cbHeal:'Cada combo devolve {}% da Vida'});
