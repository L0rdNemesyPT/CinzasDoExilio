'use strict';
/* ===== FORTALEZA: chefe e Únicos (os dados que têm de vir antes dos itens) =====
   fm: Vida e dano a mais · fs: fases (ver finaisg.js) */
BOSS.arquiF={n:'Ório, o Arquiteto',el:3,mv:['leque','nova','cruz'],ad:'templario',sp:1.7,pin:1,fm:[6.5,2.1],
 fs:[{p:.66,el:1,s:'Ório · Molde de Fogo',t:'“A primeira planta ardeu. Tenho cópias.”',sig:['pilares','fornalha','compasso']},{p:.33,el:4,s:'Ório · Obra Acabada',t:'“Tirei-lhe as pessoas. Ficou perfeita.”',sig:['engrenagem','compasso','pilares']}]};
const ufo=(id,n,b,il,c,m,f,w)=>uq(id,n,b,il,c,m,f,{fo:1,w:w||10});
ufo('fo1','Coração do Primeiro Motor','pear7',80,'8a7a4a 8ff0e0',[['dP',160,210],['life',120,160],['pdr',6,10],['arE',30,45],['fxSave',30,45]],'Ainda faz tique-taque. Não lhe digas que horas são.');
ufo('fo2','Olho da Planta','amu4',80,'b89a4a 9affe8',[['gem',1,1],['fxLuck',1,1],['critM',30,45],['resA',14,20],['spirit',30,45]],'Vê o que devia estar ali, e não o que está.');
ufo('fo3','Luvas de Régua e Esquadro','luev7',80,'c8b070 8ff0e0',[['dP',140,180],['as',14,18],['cs',14,18],['fxDouble',6,9],['acc',250,350]],'Medir duas vezes. Bater quantas forem precisas.',8);
for(const u of UQ)UQM[u.id]=u;
