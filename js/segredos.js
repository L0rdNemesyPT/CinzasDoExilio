'use strict';
/* ===== CHEFES SECRETOS: dados =====
   Três chefes que só se mostram no Difícil, depois de caído o chefe da dungeon, a quem chegou como a pista pede.
   Aqui ficam nomes, pistas e Únicos. Golpes, fases, arenas e regras estão em segredosg.js; os modelos no fim de monstros.js. */
Object.assign(BOSS,{
 apagada:{n:'Neferis, a Rainha Apagada',el:4,mv:['leque','nova','chama','invoca'],ad:'mumia',sp:1.7,pin:1,sx:1},
 provador:{n:'Tomé, o Provador do Rei',el:4,mv:['chuva','leque','cruz'],ad:'guarda',sp:1.9,pin:1,sx:1},
 barqueiro:{n:'O Barqueiro',el:2,mv:['smash','carga','espiral'],ad:'afogado',sp:1.5,pin:1,sx:1}});
/* d: dungeon · p: pista no Guia · c: a condição, que só se lê depois de o venceres · f: o que dizer no cartão */
const SGD={
 apagada:{d:'d7',t:'A Rainha Apagada',p:'“Ao Faraó tiraram o nome. À rainha tiraram até isso. Não lhe apareças à frente com coisas que se gabem do nome que têm.”',c:'Vence o Faraó Sem Nome no Difícil sem nenhum Único equipado, nem no segundo conjunto de armas'},
 provador:{d:'d16',t:'O Provador do Rei',p:'“À mesa do trono, há sempre quem beba primeiro. Só se levanta para servir quem chega sem nada no copo.”',c:'Vence o Soberano de Cinza no Difícil sem nenhum elixir equipado'},
 barqueiro:{d:'d21',t:'O Barqueiro',p:'“O barco é pequeno. Não leva cantigas, nem feras, nem espíritos à tua volta. Quem vem calado, esse ele leva.”',c:'Vence o Leviatã Seco no Difícil sem nenhuma aura, lacaio ou companheiro ligado'}};
/* a condição, vista no herói */
const SGC={
 apagada:H=>![...Object.values(H.eq||{}),...Object.values(H.ws||{})].some(it=>it&&it.u),
 provador:H=>!(H.eq.elixir1||H.eq.elixir2),
 barqueiro:H=>!(H.aur||[]).length};
const sgDe=d=>d&&d.id?Object.keys(SGD).find(k=>SGD[k].d===d.id):null,sgN=k=>A.st['sg_'+k]||0;
/* Únicos: dois de cada, só deles */
{const L0=UQ.length,S=(id,n,b,il,c,m,f,k)=>uq(id,n,b,il,c,m,f,{sx:k,src:-1});
S('sg1','Nome Riscado','amu1',20,'3a2a5a d8b8ff',[['gem',1,1],['resA',8,12],['fxDodge',5,7]],'Lê-se bem. Só não se consegue dizer.','apagada');
S('sg2','Véu da Rainha Apagada','eles2',20,'d8c8a0 7af0e0',[['dP',80,110],['life',30,45],['cs',9,13],['fxFulD',18,26]],'Por baixo do véu há outro véu.','apagada');
S('sg3','Anel do Provador','ane4',50,'5a7a2a d8ff7a',[['resC',28,38],['lifeP',6,9],['chaosP',30,42],['fxNoPsn',1,1]],'Ele provou tudo. Ainda cá está.','provador');
S('sg4','Luvas de Servir','luev5',50,'e8e0d0 9a2a3a',[['dP',100,140],['as',10,14],['leech',1,1.4],['dr',4,6]],'Nunca entornaram uma gota.','provador');
S('sg5','Remo do Barqueiro','bordao6',60,'3a5a6a b8f0ff',[['wP',150,190],['as',10,14],['coldP',35,50],['fxFrzD',26,34]],'Três mil travessias. Nenhuma de volta.','barqueiro');
S('sg6','Última Moeda','amu3',60,'8a7a4a e8fbff',[['resA',12,16],['fxKcg',8,12],['gem',1,1],['rar',25,40]],'Ninguém sabe o que ele faz com elas.','barqueiro');
for(const u of UQ.slice(L0))UQM[u.id]=u}
const SGU=k=>UQ.filter(u=>u.sx===k);
CHL.push(['sg1','O Que Não Vem no Mapa','Vence um chefe secreto. As pistas estão no Guia, em Segredos',()=>Object.keys(SGD).filter(sgN).length,1,{o:['exal',5]}],['sg3','Três Lugares à Mesa','Vence os três chefes secretos',()=>Object.keys(SGD).filter(sgN).length,3,{o:['divino',5]}],['sg9','Visita da Casa','Vence chefes secretos 15 vezes',()=>Object.keys(SGD).reduce((a,k)=>a+sgN(k),0),15,{o:['divino',5]}]);
