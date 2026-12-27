'use strict';
/* ===== HABILIDADES À MANEIRA DO POE2: DADOS =====
   Requisitos (nível, atributos e arma), crescimento por nível, crítico de cada feitiço e habilidades, maldições e auras novas.
   Marcas: wq (armas que servem) · at (atributos: s Força, d Destreza, i Inteligência) · cr0 (crítico base) · cmb (Combo que gasta)
   · gas (nuvem que rebenta com fogo) · cu (maldição) · hex (gasta a maldição) · cf (forma da habilidade canalizada). */
/* nível que o herói precisa para cada nível da gema */
const GREQ=[0,1,3,6,10,14,18,22,26,31,36,41,46,52,58,64,66,72,78,84,90];
/* os ataques vão de 85% a 255% do dano da arma, e o custo sobe mais do que o dano */
const atqN=b=>.85*Math.pow(3,(Math.min(b,20)-1)/19),custoN=(k,gl)=>Math.pow(k.tp==='s'?6:5,(gl-1)/19);
const INFX={bolafogo:'Com essa Infusão solta também um anel de 12 chamas.',faisca:'Com essa Infusão saem mais 4 faíscas.',arco:'Com essa Infusão salta mais 4 vezes.',cometa:'A Infusão de Fogo deixa o chão a arder e a de Gelo solta estilhaços.',meteoros:'Cada Infusão junta 2 pedras.',chamas:'Com essa Infusão os projéteis ganham também dano de Raio.'};
Object.assign(SK,{
 /* guerreiro */
 estampida:{n:'Estampida',tp:'m',k:'dash',c:1.5,t:.8,mana:11,cd:4,rng:7,r:1.6,after:1.1,ic:['quake','#d89a5a'],lv:10,d:'Corres contra o grupo e, um segundo depois, o chão rebenta onde paraste.',gs:['r',10]},
 fendavulc:{n:'Fenda Vulcânica',tp:'m',k:'slam',c:1.2,t:1.15,mana:12,rng:1.9,r:1.6,conv:[.7,0,0,0],after:1,bolas:3,ign:20,ic:['slam','#ff7a2a'],lv:17,d:'Abre uma fenda de lava que cospe fogo e volta a rebentar.',cb:['ign',30]},
 /* arqueira */
 vinhas:{n:'Flecha de Vinhas',tp:'b',k:'proj',c:.7,t:1,mana:7,rng:7,n0:1,conv:[0,0,0,.5],cloud:2,cvis:'raiz',slow:1,pois:40,ic:['wall','#8ce04a'],lv:3,d:'Onde acerta nascem vinhas que prendem os passos e ferem quem lá está.'},
 gasarr:{n:'Flecha de Gás',tp:'b',k:'proj',c:.75,t:1,mana:9,rng:7,n0:1,conv:[0,0,0,.6],cloud:2.2,gas:1,pois:60,ic:['arrowX','#b8e04a'],lv:7,d:'Enche o sítio de gás venenoso.'},
 barragem:{n:'Barragem',tp:'b',k:'proj',c:.5,t:1.3,mana:12,cd:1.5,rng:7.5,n0:6,spr:.14,ic:['multi','#ffd88a'],lv:16,d:'Seis flechas quase em linha, todas para o mesmo lado.',gs:['f',16]},
 tornado:{n:'Flecha Tornado',tp:'b',k:'orb',vis:'tw',c:.6,t:1,mana:14,cd:4,rng:7,r:1.7,dur:5,ic:['twist','#b0ffd8'],lv:20,d:'A flecha abre um tornado que anda atrás dos inimigos.',cg:['f','k',1]},
 pararaio:{n:'Flecha Para-Raios',tp:'b',k:'comet',vara:1,c:.7,t:.85,mana:6,rng:7,r:1.8,conv:[0,0,.9,0],ic:['arrowL','#c8b8ff'],lv:2,d:'Cai do céu com uma descarga e fica cravada no chão até 20 segundos. Os raios em cadeia de outras habilidades saltam para ela e ela descarrega outra vez em quem estiver perto, com 65% do dano, até 8 vezes. Podes ter 10 cravadas.'},
 /* feiticeira */
 incinerar:{n:'Incinerar',tp:'s',k:'canal',cf:'cone',c:.36,el:1,t:.3,mana:2,rng:3.8,arc:.45,mx:4,ign:12,ic:['fire','#ff9a3a'],lv:9,d:'Um jato de fogo que não para e fica cada vez mais forte.',xp:1},
 bolaraio:{n:'Esfera de Raios',tp:'s',k:'orb',vis:'br',c:.42,el:3,t:1,mana:15,cd:3,rng:6,r:2.2,dur:4.5,ic:['orb','#fff27a'],lv:12,d:'Uma esfera lenta que avança e dá choque a tudo o que passa perto.',cg:['p','k',1]},
 condutor:{n:'Condutor de Raios',tp:'s',k:'feixe',c:2,el:3,t:1,mana:19,cd:2,rng:6.5,ic:['bolt','#c8b8ff'],lv:24,d:'Uma descarga em linha, enorme em quem já está em choque.',cb:['shk',110,1]},
 projglac:{n:'Projétil Glacial',tp:'s',k:'proj',glac:1,c:1.15,el:2,t:.8,mana:9,rng:6,n0:1,pierce:99,pj:'gelo',ic:['shard','#a8ecff'],lv:6,d:'Avança devagar, atravessa toda a gente, deixa chão gelado por onde passa e rebenta no fim. Se usares a Nova de Gelo com ele em voo, a Nova sai do Projétil e causa mais 60% de dano.'},
 estalo:{n:'Estalo Elemental',tp:'s',k:'erup',snap:1,c:2.3,el:2,t:.7,mana:14,cd:2,rng:7,r:1.9,ic:['orb','#ffd0f0'],lv:11,d:'Só em inimigos congelados, em choque ou a arder. Gasta esse estado numa explosão do mesmo elemento, passa a outros 4 com o mesmo estado e deixa uma Infusão.'},
 /* mercenário */
 gasgran:{n:'Granada de Gás',tp:'b',k:'comet',vis:'gr',c:1.1,t:.8,mana:10,cd:2.5,rng:6.5,r:1.9,conv:[0,0,0,.7],pois:60,gasg:2.1,gas:1,ic:['bomb','#8ce04a'],lv:5,d:'Rebenta e deixa uma nuvem de gás.'},
 perfura:{n:'Virote Veloz',tp:'b',k:'proj',c:2.4,t:1,mana:13,cd:1.5,rng:8,n0:1,pierce:4,ic:['arrow','#e8ecf4'],lv:13,d:'Um virote muito rápido que atravessa quatro inimigos.',cb:['brk',80,1]},
 /* monge */
 cascata:{n:'Cascata Glacial',tp:'m',k:'feixe',c:1.45,t:1,mana:9,rng:5,conv:[0,.75,0,0],ic:['shard','#a8ecff'],lv:6,d:'Bates com o bordão e uma linha de gelo sai do chão.',cg:['p','f',1]},
 milecos:{n:'Golpe dos Mil Ecos',tp:'m',k:'slam',c:3.4,cmb:6,t:1.1,mana:16,rng:2,r:2.6,conv:[0,0,.6,0],ic:['bell','#fff27a'],lv:16,d:'Tudo o que juntaste sai num golpe só, com trovões à volta.'},
 relampasso:{n:'Passo Relâmpago',tp:'m',k:'flick',c:.95,t:1.1,hits:4,mana:16,cd:1,rng:6,r:.9,ic:['wind','#fff27a'],lv:24,d:'Saltas de inimigo em inimigo e bates em todos. Cada carga de Poder que gastas dá mais 2 golpes.',gs:['p',4]},
 /* bruxa */
 drena:{n:'Drenar Alma',tp:'s',k:'canal',cf:'feixe',c:.42,el:4,t:.3,mana:2,rng:6,mx:4,lch:.6,ic:['curse','#b08aff'],lv:10,d:'Um fio de sombra que puxa a Vida do inimigo para ti e aperta cada vez mais.'},
 hexa:{n:'Quebra-Maldição',tp:'s',k:'erup',c:2.4,el:4,t:1,mana:16,cd:1.5,rng:7,r:2.3,hex:110,ic:['skull','#d88aff'],lv:18,d:'Rebenta a maldição do inimigo. +110% de dano aos amaldiçoados, que perdem a maldição.'},
 /* caçadora */
 lancexp:{n:'Lança Explosiva',tp:'m',wf:'lanca',k:'comet',vis:'gr',c:2.1,t:.95,mana:9,cd:2,rng:6.8,r:1.9,conv:[.7,0,0,0],ic:['lance','#ff9a4a'],lv:3,d:'Uma lança com carga que rebenta em fogo onde cai.'},
 cacada:{n:'Caçada Sangrenta',tp:'m',wf:'lanca',k:'dash',c:1.8,t:.6,mana:12,cd:2.5,rng:6.5,r:1.6,ic:['claw','#e04040'],lv:16,d:'Saltas sobre quem já sangra e abres-lhe a ferida.',cb:['bld',90,1]},
 /* druida */
 garras:{n:'Garras Cruzadas',tp:'m',wf:'talisma',fm:'lobo',k:'arc',c:1.2,t:.72,mana:6,rng:1.8,arc:1.2,bleed:40,conv:[0,.4,0,0],rgi:2,ic:['claw','#a8d8ff'],lv:5,d:'Em forma de lobo. Dois cortes gelados que põem a sangrar. Junta 2 de Fúria ao acertar.'},
 devasta:{n:'Devastação',tp:'m',wf:'talisma',fm:'urso',k:'canal',cf:'roda',c:.6,t:.42,mana:2,rng:1.9,r:1.9,mx:4,mv:1,stun:1.3,ic:['paw','#ff9a5a'],lv:20,d:'Em forma de urso. Avanças a esmagar o chão, cada vez com mais força.',cb:['brk',30]},
 /* duelista */
 milcortes:{n:'Mil Cortes',tp:'m',wf:'espada',k:'canal',cf:'roda',c:.46,t:.3,mana:1.2,rng:1.8,r:1.8,mx:4,mv:1,bleed:15,ic:['spin','#ffd0a0'],lv:13,d:'Giras com a espada sem parar e avanças pelo grupo.'},
 lamraio:{n:'Lâmina Condutora',tp:'m',wf:'espada',k:'nova',c:1.8,t:.9,mana:13,cd:2,rng:2.4,r:2.8,conv:[0,0,.75,0],ic:['swords','#fff27a'],lv:20,d:'Cravas a espada no chão e um anel de raios sai à tua volta.',gs:['f',20]},
 /* sombra */
 armgas:{n:'Armadilha de Gás',tp:'m',wf:'adaga',k:'trap',c:1.4,t:.55,mana:10,cd:2,rng:5.5,r:2.1,conv:[0,0,0,.75],pois:60,gasg:2,gas:1,ic:['trap','#8ce04a'],lv:7,d:'Quando alguém a pisa, rebenta e deixa uma nuvem de gás.'},
 vortice:{n:'Vórtice de Lâminas',tp:'m',wf:'adaga',k:'orb',vis:'vl',c:.4,t:.8,mana:14,cd:5,rng:3,r:2,dur:6,ic:['multi','#c8b8ff'],lv:11,d:'Lâminas que giram à tua volta e vão contigo durante 6 segundos.',cb:['psn',25]},
 /* maldições: cada inimigo só tem uma de cada vez */
 fraqueza:{n:'Maldição da Fraqueza',tp:'s',k:'curse',cu:'fraq',t:.6,mana:14,cd:8,rng:7,r:2.6,dur:9,buff:1,ic:['curse','#8a9ab8'],lv:6,d:'Os amaldiçoados causam menos 25% de dano. Os chefes, menos 12%.'},
 correntes:{n:'Correntes do Tempo',tp:'s',k:'curse',cu:'tempo',t:.6,mana:14,cd:8,rng:7,r:2.6,dur:9,buff:1,ic:['curse','#7fd4ff'],lv:14,d:'Os amaldiçoados andam e atacam 35% mais devagar, e a maldição dura mais.'},
 carneviva:{n:'Carne Viva',tp:'s',k:'curse',cu:'carne',t:.6,mana:14,cd:8,rng:7,r:2.6,dur:9,buff:1,ic:['curse','#ff5a5a'],lv:14,d:'A armadura dos amaldiçoados deixa de contar e sofrem mais 25% de dano Físico.'},
 desespero:{n:'Maldição do Desespero',tp:'s',k:'curse',cu:'desesp',t:.6,mana:14,cd:8,rng:7,r:2.6,dur:9,buff:1,ic:['curse','#c84aff'],lv:18,d:'Menos 35% de Resistência a Caos nos amaldiçoados, e o dano de Caos aumenta 15%.'}});
Object.assign(SK.sino,{cmb:4,cd:1,dur:6,c:1.05,d:'Precisa de 4 de Combo. Deixa um sino no chão que toca quando acertas em alguém ali perto. Parte-se ao fim de 10 toques. +20% de dano a inimigos em choque.'});
SK.orbe.d+=' Dispara mais uma vez, com metade do dano, sempre que usas uma habilidade de Raio perto dele, até 6 vezes.';SK.novagelo.d+=' Pode sair de um Projétil Glacial em voo.';
SK.chamas.d+=' Os teus projéteis que a atravessam ganham dano de Fogo.';
/* chão que fica durante 4 segundos: 2 gelado, 3 em choque */
for(const[e,l]of[[2,'cometa flechagelo passogelo cascata avalancha armgelo'],[3,'lancaraio lamraio minas milecos']])for(const k of l.split(' ')){SK[k].so=e;SK[k].d+=e===2?' Deixa chão gelado, que abranda quem lá passa.':' Deixa chão em choque: quem lá passa sofre mais dano.'}
Object.assign(SK.toxica,{gas:1});Object.assign(SK.nevoa,{gas:1});SK.maldicao.cu='ruina';
QKT.canal={spd:.6};QKT.flick={spd:.6};QKX.canal={more:12};QKX.flick={more:12};
for(const k of['area','conc'])SU[k].tk+=' canal';SU.eco.nt='canal flick';
/* totens, armadilhas e ecos não sabem canalizar nem gastar Combo */
for(const k of['totm','armd','ln9'])SU[k].nt+=' canal flick';
/* quem pede o quê */
const WHEAVY=['maca','martelo'],WCORTE=['maca','martelo','machadao','espada'];
{const q=(ids,at,w)=>{for(const i of ids.split(' ')){SK[i].at=at;if(w)SK[i].wq=w}};
 q('pesado terramoto salto magma trovao totguerra sismo martelod estampida fendavulc','s',WHEAVY);q('rodopio lacerar','s',WCORTE);q('investida grito brado estandarte','s');
 q('tiro salva flecharaio flechagelo flechaex chuva toxica mortal espelhada saraiva vinhas gasarr barragem tornado pararaio','d',['arco']);q('marcaq gritofalcao','d');
 q('bolafogo faisca novagelo arco cometa chamas orbe maldicao lancaC feixeg combustao meteoros incinerar bolaraio condutor lancaosso cadaver contagio oferenda prisao almas sacrificio drena hexa fraqueza correntes carneviva desespero projglac estalo','i');
 q('rajada granada estilhacos voltagem cerco minas fogodrag torreta gasgran perfura','sd',['besta']);
 q('palma onda sino vento punho passogelo setegolpes dedo cascata milecos relampasso','di',['bordao']);
 q('estocada arremesso mergulho redemoinho chuvalancas lancaraio lequelanca empalar lancexp cacada','d',['lanca']);
 q('patada mordida esmagar garras devasta','si',['talisma']);q('vulcao uivo raizes bafo tempsel totespinho avalancha luacheia','si');
 q('cortecruz passod laminas vendavald final bumerangue tempaco milcortes lamraio','sd',['espada']);q('riposta desafio','sd');
 q('punhalada facas armfogo armgelo sentenca nevoa passosombrio estilhada armgas vortice','di',['adaga']);q('engodo','di');
 const cr={bolafogo:7,faisca:9,novagelo:9,arco:9,cometa:13,chamas:6,orbe:8,feixeg:10,combustao:12,meteoros:9,lancaC:10,lancaosso:14,cadaver:7,contagio:5,prisao:10,almas:8,sacrificio:10,vulcao:8,raizes:5,bafo:8,tempsel:8,totespinho:8,avalancha:10,incinerar:6,drena:7,hexa:10,bolaraio:8,condutor:11,projglac:10,estalo:11};for(const k in cr)SK[k].cr0=cr[k];
 const novas='estampida fendavulc vinhas gasarr barragem tornado incinerar bolaraio condutor perfura cascata milecos drena cacada devasta lamraio vortice'.split(' ');
 for(const k of novas){const s=SK[k],L=[];if(s.cg)L.push(`Junta ${s.cg[2]} carga de ${CGN[s.cg[0]].n} ${CGQ[s.cg[1]]}.`);if(s.gs)L.push(`Gasta as cargas de ${CGN[s.gs[0]].n}: +${s.gs[1]}% de dano por cada uma.`);if(s.cb)L.push(`+${s.cb[1]}% de dano a inimigos ${CBN[s.cb[0]]}.`);if(s.xp)L.push('Aplica Exposição.');if(L.length)s.d+=' '+L.join(' ')}
 for(const k in INFX)SK[k].d+=' '+INFX[k];
 for(const k in SK){const s=SK[k];s.id=k;if(s.gas)s.d+=' O gás rebenta quando lhe chega fogo.';if(s.cmb&&k!=='sino')s.d=`Precisa de ${s.cmb} de Combo. `+s.d;if(s.k==='canal')s.d+=` Até ${s.mx} segundos, e gasta mana enquanto dura.`}}
/* nomes para as etiquetas e para os requisitos */
const ATN={s:'Força',d:'Destreza',i:'Inteligência'},WNM={maca:'Maça',martelo:'Martelo',machadao:'Machado',espada:'Espada',arco:'Arco',besta:'Besta',bordao:'Bordão',lanca:'Lança',adaga:'Adaga',talisma:'Talismã'};
/* atributos que uma gema de nível l pede: um só atributo pesa mais do que dois */
const atPede=(k,l)=>{const a=k.at||'';if(!a)return{};const f=(GREQ[clamp(l,1,20)]-1)/89,n=a.length>1?Math.round(4+78*f):Math.round(4+136*f),o={};for(const c of a)o[c]=n;return o};
const armaServe=(S,k)=>k.wq?k.wq.includes(S.wf):k.tp==='s'||(k.tp==='b'?S.wg==='b':S.wg==='m');
/* o que falta para usar: '' se não falta nada */
function faltaSk(S,k,l){if(k.sh&&!S.sh)return'Precisa de escudo';if(!armaServe(S,k))return k.wq?'Precisa de '+k.wq.map(w=>WNM[w]).join(', ').replace(/, ([^,]*)$/,' ou $1'):'Arma errada';const p=atPede(k,l),v={s:S.str,d:S.dex,i:S.int};for(const a in p)if(v[a]<p[a])return`Faltam ${p[a]-v[a]} de ${ATN[a]}`;return''}
const TAGK={slam:['Impacto','Área'],spin:['Área'],leap:['Impacto','Área','Movimento'],dash:['Movimento'],proj:['Projétil'],rain:['Projétil','Área'],nova:['Nova','Área'],arcl:['Salto'],comet:['Área'],zone:['Área','Duração'],orb:['Área','Duração'],trap:['Armadilha','Área'],totem:['Totem','Duração'],feixe:['Área'],erup:['Área'],corpse:['Área'],cry:['Grito','Duração'],curse:['Maldição','Área','Duração'],marca:['Marca','Duração'],pack:['Companheiros','Duração'],decoy:['Duração'],estand:['Estandarte','Duração'],canal:['Canalizada','Área'],flick:['Movimento'],arc:['Golpe']};
function skTags(k){const L=[k.tp==='s'?'Feitiço':'Ataque'];if(k.tp==='m')L.push('Corpo a corpo');L.push(...TAGK[k.k]||[]);if(k.in&&k.in.k==='proj'||k.vis==='gr'&&k.tp==='b')L.push(k.vis==='gr'?'Granada':'Projétil');if(k.vara)L.push('Projétil','Duração');if(k.snap)L.push('Remate');if(k.ex||k.cloud)L.push('Área');const e=k.c&&(k.el!=null?k.el:k.conv?k.conv.findIndex(v=>v)+1:0);if(k.c)L.push(k.snap?'Elemental':['Físico','Fogo','Gelo','Raio','Caos'][e]);if(k.cmb)L.push('Combo');if(k.gl)L.push('Glória');if(k.gas)L.push('Gás');if(k.raios||k.k==='arcl')L.push('Cadeia');if(k.fm)L.push('Transformação');if(k.gs||k.cb&&k.cb[2]||k.hex)L.push('Remate');return[...new Set(L)]}
/* ---------- auras novas ---------- */
Object.assign(AU,{
 artica:{n:'Armadura Ártica',sp:30,ic:['shard','#9ae4ff'],lv:8,d:'Quem te bate leva com gelo e fica lento.',s:l=>({resC:6+l*.4})},
 peste:{n:'Arauto da Peste',sp:30,ic:['curse','#7ae04a'],lv:12,d:'Quem morre envenenado passa o veneno aos que estão perto.',s:l=>({poisC:6+l*.6})},
 hsangue:{n:'Arauto do Sangue',sp:30,ic:['heart','#d02a2a'],lv:12,d:'Quem morre a sangrar rebenta e fere os outros.',s:l=>({bleedC:6+l*.6})},
 presenca:{n:'Presença Esmagadora',sp:30,ic:['cry','#c8a8ff'],lv:14,d:'Atordoas mais e os estados que causas têm mais efeito.',s:l=>({stun:20+l,ail:10+l})},
 cacaf:{n:'Caça Frenética',sp:30,ic:['wind','#7ae06a'],lv:14,d:'Congelar, prender ou atordoar um inimigo dá-te 1 carga de Frenesi. Uma vez a cada 3 segundos.',s:l=>({as:2+l*.2,cs:2+l*.2})},
 blasf:{n:'Blasfémia',sp:60,ic:['curse','#d88aff'],lv:20,d:'A primeira maldição da tua barra passa a cair sozinha em quem se aproxima.',s:l=>({curE:4+l})},
 sedef:{n:'Sede de Fúria',sp:30,ic:['fire','#ff4a3a'],lv:24,d:'A Fúria dá mais 40% de dano por ponto, mas perdes 1,5% da Vida por segundo enquanto a tens.',s:l=>({rgM:5+l*.25})},
 trindade:{n:'Trindade',sp:100,ic:['orb','#ffd84a'],lv:40,d:'Muito mais dano Elemental, e parte dele ignora resistências.',s:l=>({eleP:20+l*2,pen:4+l*.3})},
 arquimago:{n:'Arquimago',sp:100,ic:['mana','#8ab8ff'],lv:40,d:'Os teus feitiços custam mais 50% de mana e ganham dano de Raio consoante a tua Mana máxima.',s:l=>({manaP:4+l*.4})}});
