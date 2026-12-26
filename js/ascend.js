'use strict';
/* ===== SEIS ASCENDÊNCIAS NOVAS =====
   Uma terceira para as seis classes que no PoE2 têm três. Cada uma tem um ou dois efeitos só dela (fx...), que correm em ascendg.js. */
Object.assign(ST,{fxArma:'A tua arma ganha vida e luta sozinha ao teu lado com {}% do teu dano por segundo',fxPeito:'A peça do peito dá {}% mais Defesa',fxUrso:'Um Urso Espírito aguenta golpes por ti e causa {}% do teu dano por segundo',fxManada:'A cada 5 segundos, uma manada de espíritos atropela os inimigos com {}% do teu dano por segundo',
 fxFilac:'As Joias da árvore têm {}% mais efeito',fxCur:'Os teus golpes amaldiçoam durante {} segundos',fxCurX:'Os inimigos amaldiçoados rebentam ao morrer e causam {}% da Vida deles como Caos',fxManaP:'+1% de Dano de Feitiço por cada {} de Mana máxima (máx. 60%)',
 fxTempo:'A cada 12 segundos de luta, o tempo para {} segundos para os inimigos (metade nos chefes)',fxRec:'{}% de hipótese de uma habilidade com espera ficar logo pronta outra vez',
 fxCanhao:'A cada 5 segundos, um canhão dispara para o maior grupo com {}% do teu dano por segundo',fxTropa:'As tropas dos cercos causam e aguentam mais {}%',
 fxSino:'A cada 5 golpes aparece um sino que rebenta com {}% do teu dano por segundo',fxPunho:'+1% de Dano de Ataque por cada {} de Defesa das tuas luvas (máx. 60%)'});
Object.assign(PET,{armaV:{m:'petArma',n:'Arma Viva',asc:'fxArma',dm:1,cd:.85,rg:1.35,sp:5.2,hp:0,imo:1},ursoE:{m:'petUrsoE',n:'Urso Espírito',asc:'fxUrso',dm:1,cd:1.25,rg:1.4,sp:4,hp:26,ar:1.5}});
Object.assign(ASC,{
 forjador:{c:'guerreiro',n:'Forjador da Brasa',d:'Uma armadura sem igual e uma arma que luta sozinha',b:[['Arma Viva',{meleeP:15},{fxArma:12}],['Obra-Prima',{arP:15},{fxPeito:70,lifeP:6}],['Calor da Forja',{fireP:15},{gF:18}],['Contra a Bigorna',{stun:20},{moreM:14,stun:40}],['Placas Frias',{resF:10},{resA:12,dr:5}],['Carvoeiro',{regenP:.3},{fireP:45,ignC:30}]]},
 feras:{c:'cacadora',n:'Guia das Feras',d:'Um urso à frente e uma manada atrás',b:[['Urso Protetor',{lifeP:4},{fxUrso:9,lifeP:4}],['Manada',{ms:4},{fxManada:80}],['Penas de Coruja',{evP:15},{fxDodge:10,ms:6}],['Ordem Natural',{eleP:15},{pen:13,eleP:25}],['Laço Antigo',{spirit:15},{spirit:40,lifeP:7}],['Garra e Lança',{atkP:15},{moreA:15}]]},
 tumba:{c:'bruxa',n:'Dona da Tumba',d:'Maldições que rebentam e a alma guardada numa joia',b:[['Filactéria',{es:20},{fxFilac:50}],['Maldição que Passa',{curE:12},{fxCur:4,fxCurX:15}],['Coração Negro',{chaosP:15},{gX:16}],['Vida Emprestada',{esP:12},{esP:40,fxFull:1}],['Canal Frio',{manaP:8},{fxManaP:25,manaP:15}],['Rasgar a Alma',{spP:15},{moreS:15}]]},
 horas:{c:'feiticeira',n:'Guardiã das Horas',d:'Para o tempo, repete feitiços e volta atrás quando corre mal',b:[['Parar o Tempo',{cs:5},{fxTempo:2,cs:6}],['Outra Vez',{cdr:6},{fxRec:30,cdr:10}],['Eco do Instante',{cs:4},{fxEcho:15}],['Voltar Atrás',{lifeP:4},{fxSave:60,lifeP:9}],['Pegadas na Areia',{ms:4},{fxDodge:10,ms:8}],['Areia Fina',{spP:15},{moreS:16}]]},
 estratega:{c:'mercenario',n:'Estratega',d:'Canhões, tropas e um plano para cada luta',b:[['Canhões a Postos',{areaP:15},{fxCanhao:80}],['Ordens Claras',{minP:15},{fxTropa:40,minP:60}],['Plano Sólido',{spirit:15},{spirit:45,auraE:10}],['Fogo de Supressão',{projP:15},{projP:35,as:8}],['Leve e Abrigado',{arP:10,evP:10},{arP:35,evP:35}],['Quem Paga Melhor',{atkP:15},{moreA:15,fxGold:25}]]},
 punhos:{c:'monge',n:'Mestre dos Punhos',d:'Mãos de pedra e sinos que só ele ouve',b:[['Sinos Vazios',{areaP:15},{fxSino:35}],['Punhos de Pedra',{meleeP:15},{fxPunho:4,stun:40}],['Caminho da Montanha',{lifeP:4},{lifeP:10,dr:6}],['Meridianos',{atr:6},{atr:25,resA:8}],['Forma Oca',{evP:15},{fxDodge:12}],['Cem Golpes',{as:4},{as:15}]]}});
/* quanto rendem no dano por segundo mostrado: fração a somar */
const ascDps=(g,t)=>(g('fxCanhao')+g('fxManada'))/100/5+(g('fxArma')+g('fxUrso'))/100+g('fxSino')/100/(5*Math.max(.3,t));
/* mudar de Ascendência: a primeira vez é grátis, depois custa ouro */
const ascCusto=H=>H.aMu?Math.round((2000+H.lv*220)/100)*100:0;
function ascMuda(H){const c=ascCusto(H);if(!H.asc||A.gold<c)return false;A.gold-=c;H.aMu=(H.aMu||0)+1;H.asc=null;H.ascn=[];fixAur(H);return true}
