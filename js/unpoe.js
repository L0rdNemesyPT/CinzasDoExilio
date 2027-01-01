'use strict';
/* ===== ÚNICOS À MANEIRA DO POE2: DADOS =====
   1) TGD: habilidades que um Único lança sozinho (tg*). O valor é a hipótese em %.
   2) Efeitos novos (fx*, kv_*), com o texto e o peso no dano (UFX) que o jogo usa para comparar peças.
   3) NVLN: linhas novas para os Únicos que só tinham números.
   4) Únicos novos. */
/* e: quando acontece · s: habilidade · m: força · cd: intervalo mínimo */
const TGE={crit:'ao dares um crítico',golpe:'ao acertares',morte:'quando um inimigo morre',feit:'ao lançares um feitiço',bloq:'ao bloqueares',apan:'quando te batem',andar:'enquanto andas',frasc:'ao beberes um frasco',rolar:'ao rolares'};
const TGD={
 tgCriRaio:{e:'crit',s:'arco',m:.8,cd:.6},tgCriCom:{e:'crit',s:'cometa',m:.6,cd:1.6},tgCriFog:{e:'crit',s:'bolafogo',m:.8,cd:.6},tgCriMal:{e:'crit',s:'desespero',m:1,cd:5},
 tgMorFog:{e:'morte',s:'combustao',m:.8,cd:.7},tgMorAlm:{e:'morte',s:'almas',m:.9,cd:.7},tgMorOss:{e:'morte',s:'prisao',m:.8,cd:1},tgMorGel:{e:'morte',s:'novagelo',m:.9,cd:.8},
 tgFeiFog:{e:'feit',s:'bolafogo',m:.6,cd:.5},tgFeiFai:{e:'feit',s:'faisca',m:.6,cd:.5},tgFeiMet:{e:'feit',s:'meteoros',m:.5,cd:2},
 tgGolLan:{e:'golpe',s:'lancaosso',m:.8,cd:.6},tgGolVul:{e:'golpe',s:'vulcao',m:.7,cd:5},tgGolRai:{e:'golpe',s:'bolaraio',m:.7,cd:2.5},
 tgBloNov:{e:'bloq',s:'novagelo',m:1.1,cd:.6},tgBloRai:{e:'bloq',s:'arco',m:1.1,cd:.5},tgApaRaz:{e:'apan',s:'raizes',m:.9,cd:3},tgApaPri:{e:'apan',s:'prisao',m:1,cd:1.2},
 tgAndTox:{e:'andar',s:'contagio',m:.8,cd:2},tgAndCha:{e:'andar',s:'chamas',m:.7,cd:3},tgFraGel:{e:'frasc',s:'avalancha',m:1.6,cd:.5},tgFraFog:{e:'frasc',s:'meteoros',m:1.3,cd:.5},tgRolAlm:{e:'rolar',s:'almas',m:1.6,cd:.5}};
const TGK=Object.keys(TGD);
for(const k of TGK){const d=TGD[k];ST[k]=d.e==='andar'?`Lanças ${SK[d.s].n} sem parar ${TGE.andar}`:`{}% de hipótese de lançares ${SK[d.s].n} ${TGE[d.e]}`}
/* [texto, peso no dano por segundo por cada 1 do valor] */
const UFX={
 fxPsnD:['+{}% de Dano a inimigos envenenados',.55],fxBldD:['+{}% de Dano a inimigos a sangrar',.55],fxIgnD:['+{}% de Dano a inimigos a arder',.55],fxFrzD:['+{}% de Dano a inimigos com frio ou congelados',.55],fxShkD:['+{}% de Dano a inimigos eletrocutados',.5],fxCurD:['+{}% de Dano a inimigos amaldiçoados',.5],
 fxAilD:['+{}% de Dano por cada estado diferente no inimigo',1.4],fxBossD:['+{}% de Dano a Raros e chefes',.6],fxFarD:['+{}% de Dano a inimigos longe de ti',.5],fxNearD:['+{}% de Dano a inimigos encostados a ti',.5],fxSoloD:['+{}% de Dano quando só há um inimigo perto dele',.35],fxMobD:['+{}% de Dano por cada inimigo à tua volta, até 8',2.6],
 fxFirstD:['O primeiro golpe em cada inimigo causa +{}% de Dano',.2],fxFulD:['+{}% de Dano com mais de 90% da Vida',.6],fxMpD:['+{}% de Dano com mais de 70% da Mana',.6],fxCgD:['+{}% de Dano por cada carga que tenhas',1.5],fxMinD:['+{}% de Dano por cada lacaio ou companheiro vivo, até 8',0],fxComD:['+{}% de Dano por cada ponto de Combo que tenhas',0],fxInfD:['+{}% de Dano por cada Infusão que tenhas',0],
 fxCrAc:['Cada crítico dá +{}% de Dano durante 5 segundos, até 6 vezes',0],fxAltD:['Usar uma habilidade diferente da anterior dá +{}% de Dano',.4]};
for(const k in UFX)ST[k]=UFX[k][0];
Object.assign(ST,{fxStrD:'+1% de Dano por cada {} de Força',fxDexD:'+1% de Dano por cada {} de Destreza',fxIntD:'+1% de Dano por cada {} de Inteligência',fxBlkD:'+{}% de Dano por cada 1% de Hipótese de Bloquear',fxSpiD:'+{}% de Dano por cada 10 de Espírito',fxMsD:'+{}% de Dano por cada 1% de Velocidade de Movimento',fxResD:'+{}% de Dano por cada 10% de Resistência a Caos',fxMinT:'Metade do aumento de Dano dos lacaios também conta para ti',
 kv_FC:'Todo o teu Dano de Fogo passa a Gelo',kv_LC:'Todo o teu Dano de Raio passa a Gelo',kv_CL:'Todo o teu Dano de Gelo passa a Raio',kv_CF:'Todo o teu Dano de Gelo passa a Fogo',kv_EX:'Todo o teu Dano Elemental passa a Caos',
 fxMiss:'Antes de cada golpe recuperas {}% da Vida que te falta',fxNoIgn:'Nada te faz arder',fxNoShk:'Nada te eletrocuta',fxNoPsn:'Nada te envenena',fxNoStn:'Nada te atordoa',fxFlGr:'Beber um frasco dá-te uma guarda de {}% da Vida',
 fxKcd:'Cada morte tira {} segundos às esperas das habilidades',fxKcg:'{}% de hipótese de cada morte te dar uma carga ao acaso',fxCrCg:'{}% de hipótese de os críticos darem 1 carga de Poder',fxIgS:'Quem morre a arder pega fogo a quem está perto',fxPsS:'Quem morre envenenado passa o veneno a quem está perto',fxCuS:'Quando um amaldiçoado morre, a maldição passa a quem está perto',fxCuN:'Os inimigos podem ter duas maldições tuas ao mesmo tempo',
 fxTotN:'+{} totem de cada tipo ao mesmo tempo',fxCmX:'{}% de hipótese de juntares mais 1 de Combo por golpe',fxInR:'As tuas habilidades deixam mais 1 Infusão',fxRet:'Os teus projéteis voltam para ti',fxRagH:'Ganhas {} de Fúria quando te batem',fxRagC:'Ganhas {} de Fúria ao dares um crítico',
 fxFrio:'Os inimigos perto de ti ficam com frio',fxArde:'Os inimigos perto de ti ardem, com {}% de força',fxExpA:'Os inimigos perto de ti ficam Expostos',fxMinX:'Os teus lacaios rebentam em fogo quando caem. Os Guardiões, que não caem, rebentam ao atacar de 8 em 8 segundos',fxMinS:'Os teus lacaios atacam {}% mais depressa',fxMinF:'Os teus lacaios queimam quem está encostado a eles',fxMinH:'Cada morte dá {}% de Dano aos teus lacaios, até 80%, durante 10 segundos',
 fxNot:'As passivas Notáveis da tua árvore têm {}% mais efeito',fxPeq:'As passivas pequenas da tua árvore têm {}% mais efeito',fxRing:'Os teus Anéis têm {}% mais efeito',esV:'+{}% de Vida por cada Espectro na árvore, até 3',esZ:'+{}% de Resistências Elementais por cada Espectro na árvore, até 3',esD:'+{}% de Dano por cada Espectro na árvore, até 3',
 fxDren:'Perdes {}% da Vida por segundo durante a luta',fxCust:'As habilidades custam mais {}% de Mana'});
for(const k of['fxKcd','fxBlkD','fxDren','fxMsD','fxSpiD','fxMinH'])FL1.add(k);
/* desvantagens: as peças que já existiam nos saves nunca as recebem */
const uMau=m=>m[2]<0||m[0]==='fxDren'||m[0]==='fxCust';
/* ---------- linhas novas dos Únicos que só tinham números ---------- */
const NVLN={
 u1:[['fxFrzD',25,35]],u2:[['fxMobD',3,4]],u3:[['tgGolLan',18,25]],u4:[['fxMsD',.5,.8]],u6:[['fxPsS',1,1]],u8:[['fxMpD',20,30]],u9:[['fxStrD',8,8]],u10:[['fxPsnD',22,32]],u11:[['tgFeiFai',30,40],['fxCust',12,12]],u14:[['fxFrio',1,1]],u16:[['fxArde',60,90]],u18:[['fxMiss',10,14]],u20:[['fxFarD',35,50]],u23:[['tgMorAlm',25,35],['resA',-8,-8]],u24:[['fxKcg',8,12]],
 v1:[['fxBldD',22,32]],v4:[['fxFirstD',90,130]],v8:[['fxNearD',22,32],['fxDren',1,1]],v10:[['fxNoStn',1,1]],v12:[['fxCrAc',4,6]],v13:[['fxAltD',22,30]],v14:[['fxShkD',30,42]],v15:[['fxAilD',12,16]],v16:[['fxIgS',1,1]],v18:[['fxBossD',30,42]],v19:[['fxMpD',14,20]],v21:[['kv_EX',1,1]],v23:[['fxMinD',3,4]],v26:[['fxNoIgn',1,1]],v27:[['fxCrCg',12,18]],v28:[['fxMsD',.8,1.2]],v29:[['fxMinS',15,22]],
 v32:[['fxFulD',30,42]],v33:[['fxPeq',12,20]],v34:[['fxArde',100,140]],v35:[['tgApaPri',35,50]],v39:[['fxAltD',25,35]],v40:[['fxRagH',4,6]],v44:[['fxCrAc',4,6]],v45:[['fxSoloD',35,50]],v46:[['fxKcd',.3,.5]],v50:[['fxMsD',.5,.8]],v51:[['tgAndTox',1,1]],v55:[['fxFlGr',15,22]],v56:[['fxCurD',28,38]],v58:[['fxNoPsn',1,1]],v59:[['fxIgnD',28,38]],v60:[['fxMinH',2,3]],v61:[['fxMiss',6,9]],v63:[['fxKcg',0,14]],
 v65:[['fxFrzD',18,26]],v66:[['fxNoShk',1,1]],v67:[['fxAltD',15,22]],v69:[['tgBloRai',40,55]],v70:[['fxInfD',5,7]],v71:[['fxMinX',1,1]],v72:[['fxRet',1,1]],v73:[['fxFarD',16,24]],v74:[['fxPsnD',28,38]],j1:[['fxIgnD',12,18]],j2:[['fxCrAc',2,3]],j3:[['fxInfD',4,6]],j4:[['fxFulD',14,20]],
 p1:[['tgRolAlm',100,100]],p2:[['fxResD',3,5]],p7:[['fxMinF',1,1]],w1:[['fxBldD',22,32]],w2:[['fxFarD',28,40]],w4:[['fxFirstD',60,90]],w7:[['fxStrD',8,8]],w8:[['fxMinT',1,1]],w9:[['tgApaRaz',30,45]],q1:[['fxBlkD',.8,1.2]],q4:[['tgFeiFog',30,40]],q6:[['fxBldD',35,48]],q8:[['fxRing',15,25]],
 g1:[['fxMinD',4,6]],g2:[['fxBossD',25,35]],g4:[['fxMinS',20,30],['lifeP',-10,-10]],k1:[['fxKcd',.3,.5]],n1:[['fxKcg',10,15]],n3:[['fxFarD',28,40]],n4:[['fxFulD',35,50]],n5:[['fxIntD',9,9]],n8:[['fxAltD',35,48]],
 pg1:[['fxCgD',4,6]],pg2:[['fxExpA',1,1]],f1:[['tgGolVul',40,55]],f2:[['fxIgnD',40,55],['resC',-20,-20]],f3:[['kv_FC',1,1],['kv_LC',1,1]],r1:[['fxCurD',35,48]],r2:[['fxFulD',30,42]],r3:[['tgCriMal',30,45]]};
/* ---------- Únicos novos ---------- */
const NVUN=[];const un=(id,n,b,il,c,m,f,o)=>{uq(id,n,b,il,c,m,f,o);const u=UQ[UQ.length-1];UQM[id]=u;NVUN.push(u)};
/* bordões do Monge */
un('b1','Cana do Barqueiro','bordao0',2,'8a9a6a a8e0c8',[['wP',50,70],['wAs',8,12],['fxCmX',25,35],['mana',12,20]],'Bate-se no fundo e o rio obedece.');
un('b2','Resposta Curta','bordao2',18,'6a5a4a ffd84a',[['wP',90,120],['stun',50,70],['fxStrD',8,8],['fxNoStn',1,1],['wAs',-8,-8]],'Perguntaram-lhe o caminho. Ficaram no chão a pensar.');
un('b3','Vértebra de Tempestade','bordao3',28,'8ab0d8 fff27a',[['wP',100,130],['wL',40,60],['tgGolRai',25,35],['shkC',30,45]],'Tem trinta e três ossos e todos dão choque.');
un('b4','Sopro Contado','bordao5',46,'c8e0d0 7affd0',[['wP',130,165],['fxComD',4,6],['critM',25,35],['ms',6,9]],'Inspira. Expira. Um deles já caiu.');
un('b5','Dois Caminhos','bordao6',60,'e8d8c0 ff8a6a',[['wP',150,190],['wAs',14,19],['fxAltD',45,60],['fxCgD',3,5]],'Na dúvida, foi pelos dois.');
un('b6','Dobra do Mundo','bordao7',74,'5a4a9a c8f0ff',[['wP',175,220],['eleP',60,80],['tgCriCom',30,40],['gem',1,1],['fxCust',20,20]],'Do outro lado está a parte de cá.',{w:4});
/* outras armas */
un('x1','Vigília da Cinza','cajado0',4,'5a5054 ff9a3a',[['spP',35,50],['tgFeiFog',35,45],['lok',3,5],['mana',15,25]],'Fica acesa a noite toda, à espera de alguém.');
un('x2','Raiz do Raio','cajado4',38,'7a6a9a ffe45a',[['spP',85,115],['tgCriRaio',45,60],['critS',50,70],['cs',14,20]],'Plantaram-na durante a trovoada.');
un('x3','Regra da Rainha Morta','cajado7',74,'8a1a3a ff5a7a',[['spP',140,180],['gemS',2,3],['lifeP',8,12],['fxLife',1,1],['fxFulD',40,55]],'O trono paga-se todos os dias, em vermelho.',{w:4});
un('x4','Agulha de Praga','varinha3',28,'5a7a2a c57aff',[['spP',70,95],['fxCuS',1,1],['fxCurD',25,35],['lok',-6,-6]],'Uma picada para cada nome da lista.');
un('x5','Promessa Azul','espada0',2,'4a6ac8 a8d8ff',[['wP',50,70],['wCr',30,40],['fxMpD',20,30],['mana',15,25]],'Diz a verdade, mas corta a conversa.');
un('x6','Lâmina Nua','espada3',30,'8a2020 ff4a4a',[['wP',110,140],['wAs',10,14],['bleedC',30,40],['fxBldD',35,50],['fxDren',1.5,1.5]],'Agarra-se pela lâmina. Ela gosta.');
un('x7','Chumbo do Capataz','maca5',48,'6a6058 ff7a2a',[['wP',125,160],['tgGolVul',45,60],['str',20,30],['fxStrD',7,7]],'Dizia que era para medir a obra.');
un('x8','Lamento de Sete Cordas','arco5',50,'a89070 ffe0a0',[['wP',115,150],['proj',2,2],['fxRet',1,1],['moreA',-15,-15],['lok',12,20]],'A sétima corda só toca quando voltam.');
un('x9','Virote do Antepassado','besta5',52,'8a7a5a 8affc8',[['wP',120,155],['totP',40,60],['fxTotN',1,1],['fxSpiD',2,3]],'Montou-se sozinho. Continua a disparar.');
un('x10','Dente de Morcego','adaga6',62,'3a2a3a ff5a6a',[['wP',150,190],['wCr',40,55],['fxFirstD',150,220],['leech',1,1.5]],'Morde uma vez. É quanto baste.');
un('x11','Rancor Atirado','lanca7',74,'a83a1a ffd86a',[['wP',165,210],['wF',60,90],['fxNearD',35,48],['fxFarD',35,48],['as',8,12]],'Vai e volta, como as desculpas.',{w:4});
un('x12','Marreta do Pregador','martelo4',36,'8a8a98 c0a0ff',[['wP',120,150],['spirit',35,45],['minP',50,70],['fxMinT',1,1],['minN',1,1]],'Cada pancada acorda mais um fiel.');
un('x13','Rosnado','talisma4',37,'9a7a4a ff8a3a',[['wP',105,135],['fxRagC',4,6],['fxNearD',30,42],['life',50,70]],'Ainda não decidiu se é aviso.');
/* mão */
un('m1','Roda do Moinho','esc0',3,'8a6a4a d8c08a',[['dP',50,80],['life',18,28],['mana',12,18],['fxFlGr',10,15]],'Girou cem anos. Agora gira contigo.');
un('m2','Espelho de Gelo','esc4',38,'8ac8e8 e8fbff',[['dP',90,120],['block',9,12],['tgBloNov',55,75],['resC',28,36]],'Bate-lhe e vê o que acontece ao teu reflexo.');
un('m3','Coluna da Casa Negra','esc7',74,'3a3034 ff7a3a',[['dP',140,180],['fxBlkD',1.2,1.8],['life',130,165],['resF',30,40],['ms',-6,-6]],'Era o que segurava o teto. Agora segura-te a ti.',{w:5});
un('m4','Broca do Vento','alj6',60,'7a8a9a c8f8e0',[['projP',40,55],['pierce',2,2],['fxRet',1,1],['as',9,13],['life',70,95]],'Fura à ida. Fura à volta.');
un('m5','Livro Sem Fim','foc4',38,'5a3a2a c8a0ff',[['dP',70,100],['spP',50,70],['fxInR',1,1],['fxInfD',6,9],['manaP',10,15]],'Chegas à última página e há mais uma.');
/* elmo, peito, luvas e botas */
un('y1','Capuz da Matilha Cinzenta','elev6',60,'8a8a94 a8c8ff',[['dP',120,155],['spirit',45,55],['auraE',18,26],['fxMinS',18,26],['resC',28,38]],'Há sempre mais um atrás dele.');
un('y2','Visco e Vazio','eles3',28,'4a6a3a c57aff',[['dP',80,110],['fxCuN',1,1],['curE',15,25],['int',18,26]],'Duas pragas dão menos trabalho do que uma boa.');
un('y3','Avô de Bronze','elar1',10,'b87a3a ffc86a',[['dP',60,90],['life',35,50],['fxNoIgn',1,1],['fxNoShk',1,1],['ms',-5,-5]],'Pesa tanto que nem o fogo lhe pega.');
un('y4','Pele de Javali','peev0',2,'7a5a3a ff9a5a',[['life',25,38],['fxRagH',6,9],['regen',2,4]],'Quanto mais lhe batem, mais corre.');
un('y5','Vestes do Pecado','pees5',50,'3a1a4a d86aff',[['dP',110,150],['kv_EX',1,1],['chaosP',35,50],['resX',25,35],['resA',-12,-12]],'Lavadas mil vezes. Nunca saiu.');
un('y6','Estômago de Ogre','pear3',28,'8a3a3a ffb09a',[['dP',80,110],['life',80,105],['flask',30,45],['fxFlGr',20,30],['stunT',90,120]],'Lá dentro é quente e ninguém reclama.');
un('y7','Mortalha Queimada','pees6',62,'8a4a2a ffb84a',[['dP',120,160],['tgMorFog',30,40],['fxIgS',1,1],['fireP',35,50],['resF',35,45]],'Uma faísca e a fila toda arde.');
un('y8','Punhos da Chama Azul','luar4',36,'4a7ac8 9ae8ff',[['dP',80,110],['kv_FC',1,1],['coldP',40,55],['flam',40,60],['fxFrzD',22,32]],'Queima na mesma. Só muda a cor.');
un('y9','Sete Anéis Num Dedo','luev7',74,'c8a83a fff0a0',[['dP',140,180],['fxRing',30,45],['as',10,14],['resA',10,14]],'Os outros nove dedos têm inveja.',{w:4});
un('y10','Mãos do Coveiro','lues4',37,'8a8a6a a0ffd8',[['dP',70,100],['tgMorOss',30,40],['minP',40,55],['cs',9,13]],'Enterra um. Aparecem dois.');
un('y11','Solas de Carcaça','boar2',18,'6a7a3a a0d84a',[['dP',50,75],['ms',18,22],['tgAndTox',1,1],['life',35,50]],'Deixa-se o cheiro para trás. Quase todo.');
un('y12','Chão Que Arde','boar4',38,'a83a1a ff8a3a',[['dP',80,110],['ms',24,28],['tgAndCha',1,1],['resF',28,38],['fxNoIgn',1,1]],'Não olhes para trás. Está tudo a arder.');
un('y13','Pé Leve','boes6',62,'a8b8d8 e8f0ff',[['dP',110,145],['ms',32,36],['tgRolAlm',100,100],['fxKcd',.2,.3],['es',50,70]],'Rolou e deixou lá os fantasmas.');
/* cintos, amuletos e anéis */
un('z1','Corda do Géiser','cin0',4,'5a8a9a a8e8ff',[['life',16,26],['tgFraGel',100,100],['chgR',30,45],['flask',-25,-25]],'Puxa-se a rolha e sai o mar.');
un('z2','Fivela da Fornalha','cin5',48,'8a3a1a ffa04a',[['life',80,105],['tgFraFog',100,100],['resF',30,40],['fireP',30,42]],'Um gole, e chove.');
un('z3','Herança do Cobarde','cin4',36,'6a6a5a d0c8a0',[['life',60,80],['ms',8,11],['fxDodge',6,9],['fxMsD',1,1.5],['str',-18,-10]],'Fugiu de todas. Está vivo.');
un('z4','Trança da Meia-Noite','cin3',26,'2a2a5a 9ab0ff',[['mana',45,60],['recM',18,26],['fxMpD',28,40],['resA',9,13]],'Aperta quando dói.');
un('z5','Destino Adiado','amu1',10,'3a8a6a ffe48a',[['lifeP',6,9],['fxMiss',18,26],['str',10,16],['manaR',25,40]],'Falhou por pouco. Falha sempre por pouco.');
un('z6','Coro da Trovoada','amu1',22,'5a6ab0 fff27a',[['tgCriRaio',40,55],['resL',30,45],['crit',22,32],['shockE',20,30]],'Cantam todos na mesma nota.');
un('z7','Ninho Inquieto','amu3',46,'c8b04a c0ff8a',[['atr',14,20],['fxCgD',4,6],['fxCrCg',18,26],['resX',16,22]],'Ainda não nasceu e já morde.');
un('z8','Bigorna de Bolso','amu0',30,'6a6a74 c8d8e8',[['block',12,16],['fxBlkD',.8,1.2],['arP',30,45],['ms',-8,-8]],'Não perguntes como a traz ao pescoço.');
un('z9','Só Uma Vez','ane5',70,'4a1a5a ff6aff',[['kv_EX',1,1],['resX',18,24],['fxResD',4,6],['chaosP',30,42]],'Foi quanto bastou.',{w:3});
un('z10','Metade do Coração','ane5',44,'5a2a6a e8a0ff',[['gX',26,34],['lifeP',-15,-15],['dmgP',20,30]],'A outra metade ainda bate noutro lado.');
un('z11','Aliança do Irmão','ane3',18,'d8c04a 8ad8ff',[['kv_LC',1,1],['coldP',25,38],['int',10,16],['frzB',25,35]],'Prometeram dividir tudo. Dividiram o trovão.');
un('z12','Sussurro da Irmã','ane2',18,'5aa0e0 fff27a',[['kv_CL',1,1],['lightP',25,38],['dex',10,16],['cs',6,9],['as',6,9]],'O gelo dela sempre estalou mais alto.');
un('z13','Condenação','ane2',38,'3a3a6a c57aff',[['fxCuN',1,1],['curE',10,16],['resA',7,11],['mok',4,7]],'Assina aqui. E aqui.');
un('z14','Três Feras','ane7',66,'e0b84a ffb0f0',[['resA',14,20],['fxAilD',14,20],['ailD',30,45]],'Uma só trela chega para todas.',{w:5});
/* joias da árvore */
un('j5','Dono da Razão','jo_dia',58,'e8e8ff ff9af0',[['resA',3,6]],'Já sabia tudo antes de lhe perguntarem.',{nt:2,w:5});
un('j6','Cor da Fé','jo_dia',50,'fff0c0 ffe45a',[['lifeP',2,4]],'Acredita com força e ele muda de cor.',{rk:1,w:5});
un('j7','Espectro Rubro','jo_rubi',30,'d83a3a ffa0a0',[['esV',2,3]],'São três. Procura os outros.');
un('j8','Espectro Celeste','jo_saf',30,'3a7ad8 a0d0ff',[['esZ',4,6]],'São três. Um já olhou para ti.');
un('j9','Espectro Verde','jo_esm',30,'3aa85a a0ffb0',[['esD',9,13]],'São três. Nunca se dão bem.');
un('j10','Raiz Profunda','jo_dia',66,'6a8a4a d8ff9a',[['fxNot',12,18],['resA',-6,-6]],'Bebe onde mais ninguém chega.',{w:4});
un('j11','Mil Velas','jo_dia',44,'2a2a3a ffe48a',[['fxPeq',18,26]],'Uma só não chegava.',{w:6});
un('j12','Vitrine','jo_dia',72,'f0d0ff ffffff',[['fxFilac',18,28]],'Só fica bem com companhia.',{w:3});
/* de onde caem: chefes da campanha até ao nível 50, Atlas daí para cima */
{const cnt=DUNG.map((_,i)=>UQ.filter(u=>u.src===i).length);NVUN.filter(u=>u.il<=50).sort((a,b)=>a.il-b.il).forEach(u=>{let b=0,bv=1e9;DUNG.forEach((d,i)=>{const df=d.l-u.il;if(df<-9||df>4)return;const v=cnt[i]*2+Math.abs(df)*.7;if(v<bv){bv=v;b=i}});u.src=b;cnt[b]++})}
/* sorteio próprio de algumas joias: passivas Notáveis e níveis de habilidade */
const RKK=['gemF','gemC','gemL','gemX','gemP','gemM','gemB','gemN','gemT'];
function uEsp(u,it){if(u.nt){const L=TREE.filter(n=>n.t===1&&n.n&&n.m&&Object.keys(n.m).length).map(n=>n.i);it.ans=[];while(it.ans.length<u.nt){const i=pick(L);if(!it.ans.includes(i))it.ans.push(i)}}if(u.rk)it.m.push([pick(RKK),0,ri(1,3)]);return it}
