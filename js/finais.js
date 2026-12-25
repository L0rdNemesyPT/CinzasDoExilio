'use strict';
/* ===== OS FINAIS: quatro chefes para o fim do Atlas =====
   Aqui ficam os dados: chaves, chefes, Únicos e desafios. Os golpes e as fases estão em finaisg.js e os modelos em monstros.js. */
const FRF={
 forja:{n:'Selo da Forja',c:'#ff8a3c',b:'forjaF',t:'A Última Fornalha',q:2,l:82,bio:'forja',m:['diabrete','golemP','demonio'],src:'Cidadelas e chefes do Atlas com Perigo 2 ou mais'},
 mare:{n:'Selo da Maré',c:'#7fd4ff',b:'mareF',t:'O Mar Que Parou',q:2,l:82,bio:'costaM',m:['afogado','caranguejo','magoG'],src:'Xalath, o Rei do Nevoeiro, a Voz de Dentro e o Senhor do Poço'},
 juizo:{n:'Selo do Juízo',c:'#ffe45a',b:'juizF',t:'O Tribunal Vazio',q:2,l:82,bio:'catedral',m:['templario','serafim','magoL'],src:'O Arauto do Vazio'},
 cinza:{n:'Brasa do Fim',c:'#ff5a8a',b:'cinzaF',t:'Onde Tudo Ardeu',q:3,l:84,bio:'coracao',m:['sangueS','olho','cultista'],src:'Orvath, Nhalia e o Juiz Sem Rosto'}};
const FRX={...FRG,...FRF},pinQ=k=>k==='vazio'?3:FRF[k]?FRF[k].q:FRN,pinTem=k=>k==='vazio'?A.key:A.frag[k]||0;
/* ph: Vida em relação a um monstro · pd: dano · fs: fases, cada uma com a Vida (p) a que começa */
Object.assign(BOSS,{
 forjaF:{n:'Orvath, a Forja Viva',el:1,mv:['smash','chama','carga'],ad:'diabrete',sp:1.5,pin:1,ph:560,pd:4.7},
 mareF:{n:'Nhalia, a Maré Parada',el:2,mv:['nova','leque','chuva'],ad:'afogado',sp:1.8,pin:1,ph:580,pd:5.4},
 juizF:{n:'O Juiz Sem Rosto',el:3,mv:['leque','nova','carga'],ad:'templario',sp:2,pin:1,ph:540,pd:4.6},
 cinzaF:{n:'A Primeira Cinza',el:1,mv:['chama','smash','leque'],ad:'cultista',sp:1.9,pin:1,ph:760,pd:4.4,
  fs:[{p:.66,el:3,s:'A Primeira Cinza · Trovão',t:'“Isto? Isto é só o princípio.”',sig:['balanca','sentencaF','passosC']},{p:.33,el:4,s:'A Primeira Cinza · Fim',t:'“Ardi antes de haver fogo.”',sig:['cinzeiro','relogio','fimTudo']}]}});
const uf=(id,n,b,c,m,f,pb,w)=>uq(id,n,b,82,c,m,f,{pb,w:w||10});
uf('f1','Coração de Bigorna','martelo7','5a3a30 ff8a3c',[['wP',210,260],['wF',70,100],['ecoA',35,50],['fisX',40,60],['stun',40,60]],'Ainda lhe pedem espadas. Ele responde com isto.','forja');
uf('f2','Dedos de Fornalha','luar7','4a3a3a ff7a2a',[['dP',150,190],['gF',18,26],['flam',60,90],['as',12,16],['life',100,130]],'Não se tiram. Arrefecem, e já é bom.','forja');
uf('f3','Lágrima Que Não Caiu','amu4','6ab0d8 e8fbff',[['gem',1,1],['gC',16,24],['frzB',60,90],['manaP',18,26],['cs',12,18]],'Parou a meio da cara, há mil anos.','mare');
uf('f4','Vestido da Maré Parada','pees7','3a7a9a d8f6ff',[['dP',160,210],['es',120,160],['fxMoM',20,28],['resC',30,40],['esR',40,60]],'Molhado por dentro, seco por fora.','mare');
uf('f5','Venda do Juiz','elev7','d8d0b0 fff27a',[['dP',150,190],['fxLuck',1,1],['critM',40,60],['resL',30,40],['ev',250,350]],'Vê melhor quem não olha.','juizo');
uf('f6','Sentença','ane7','f0c850 fff27a',[['fxHitArc',18,26],['gL',14,20],['crit',30,45],['resA',12,16]],'Já estava escrita quando chegaste.','juizo');
uf('f7','A Última Brasa','amu3','8a2a3a ffb84a',[['gem',2,2],['dmgP',50,75],['resA',16,22],['lifeP',8,12],['fxEcho',8,12]],'Quem a guarda não volta a ter frio. Nem mais nada.','cinza',4);
uf('f8','Cinta do Primeiro Exílio','cin7','4a4048 ff5a8a',[['life',150,190],['resA',20,28],['resX',20,30],['dr',5,8],['fxFrenzy',10,10]],'Foi com ela que o arrastaram para fora do mundo.','cinza',6);
uf('f9','Pele de Cinza','pear7','3a3438 ff9a5a',[['dP',180,230],['life',140,180],['fxSave',50,70],['fxLow',30,45],['physT',18,24]],'Queima quem a vê. Protege quem a merece.','cinza',5);
for(const u of UQ)UQM[u.id]=u;
CHL.push(['fi1','Diante do Fim','Vence um dos Finais',()=>Object.keys(FRF).filter(k=>A.pk[k]).length,1,{o:['divino',5]}],['fi4','Só Restou Cinza','Vence A Primeira Cinza',()=>A.pk.cinza||0,1,{o:['divino',15]}]);
/* chaves ganhas no fim de uma vitória; o Perigo dá hipótese de vir mais uma */
function finChaves(d,R){const p=d.pg||0,G1=(k,n)=>{if(!n)return;A.frag[k]=(A.frag[k]||0)+n;R.gift.push(`+${n} ${n>1?FRF[k].n.replace('Selo','Selos').replace('Brasa','Brasas'):FRF[k].n}`)},ex=Math.random()<p*.06?1:0;
 if(d.pin){const k=d.pk;if(k==='vazio')G1('juizo',1+ex);else if(FRG[k])G1('mare',1+ex);else if(FRF[k]&&k!=='cinza')G1('cinza',1+ex)}
 else if(d.cid)G1('forja',1+ex);else if(G.mp&&p>=2&&Math.random()<.12+.02*p)G1('forja',1)}
/* cada classe aguenta e bate de forma diferente nestas lutas longas: acerta a força do Final à classe do herói, medido com heróis de nível 92 a 95 */
const FCL={guerreiro:1,monge:.7,bruxa:.84,cacadora:1.1,duelista:1.12,feiticeira:.93,druida:.86,sombra:1,arqueira:.92,mercenario:.68};
const finCl=k=>{const h=Hc();return FRF[k]&&h&&FCL[h.c]||1};
/* para o cartão de entrada dizer a verdade sobre a dificuldade */
const finDf=(k,p)=>({hp:(FRF[k]?2:1)*finCl(k)*(1+PGH*p),dm:(FRF[k]?1.7:1)*finCl(k)*(1+PGD*p)});
