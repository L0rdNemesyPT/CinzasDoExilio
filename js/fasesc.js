'use strict';
/* ===== CHEFES DA CAMPANHA: fases, falas e golpes novos =====
   Usa o sistema de fases de finaisg.js e as ferramentas de chefes.js.
   FCC[chefe] = { e: fala à entrada · m: última fala · f: fases }, e cada fase tem p (Vida a que começa), n (título), t (fala), el (elemento, se mudar) e g (golpe novo).
   Só vale nas dungeons da campanha. No Atlas, nas Provações e nos chefes de topo fica tudo como estava. */
Object.assign(SIG,{
 /* ato 1 */
 remoinho:['Remoinho',K=>{const{e,a}=K,s=Math.random()<.5?1:-1;for(let i=0;i<6;i++)raios(K,3,a+.6+i*.35*s,5.6,.4,.95+i*.3,1.5);return 2.5}],
 cercoM:['Cerco da Matilha',K=>{const{h,a}=K,x=h.x,y=h.y;for(let i=0;i<6;i++){const q=a+i*2.618;K.L(x+cs(q)*4,y+sn(q)*4,q+3.1416,8,.4,.95+i*.24,1.5)}return 2.1}],
 guardaR:['Guarda Real',K=>{const{e,h}=K,x=h.x,y=h.y;for(let i=0;i<8;i++)K.C(x+cs(i*.785)*2.9,y+sn(i*.785)*2.9,.8,1.1,1.5);K.C(x,y,1.6,1.9,1.8);K.cria(e.ad,2,e.x,e.y);return 1.9}],
 morcegos:['Enxame de Morcegos',K=>{const{e}=K;K.C(e.x,e.y,1.7,.95,1.7);for(let j=0;j<4;j++)K.w(.5+j*.45,()=>K.tiros(e.x,e.y,8,.55,j*.39));return 2.3}],
 meiaNoite:['Meia-Noite',K=>{const{e}=K;for(let i=0;i<4;i++)K.w(i*.62,()=>{const[x,y]=K.perto(2.6);K.vai(x,y);K.C(e.x,e.y,1.5,.85,1.5)});K.w(2.6,()=>K.S(e.x,e.y,K.mira(),1.2,4.8,.95,1.9));return 3.4}],
 /* ato 2 */
 tenazes:['Tenazes',K=>{const{e,a}=K;K.S(e.x,e.y,a-1.05,.72,4.6,.95,1.7);K.S(e.x,e.y,a+1.05,.72,4.6,.95,1.7);K.L(e.x,e.y,a,7,.5,1.7,1.9,{fn:g=>{for(const d of[2,3.8,5.6])K.P(g.x+cs(a)*d,g.y+sn(a)*d,.8,3)}});return 1.8}],
 erupcao:['Erupção',K=>{const{e,a}=K;K.C(e.x,e.y,1.5,.85,1.8);for(let j=1;j<4;j++)for(let i=0,n=3+j*2;i<n;i++){const q=a+i*6.283/n+j*.5,x=e.x+cs(q)*(.8+j*1.5),y=e.y+sn(q)*(.8+j*1.5);K.C(x,y,.8,.95+j*.38,1.5,{fn:i%3?null:()=>K.P(x,y,.8,4)})}return 2.2}],
 pragas:['Pragas',K=>{const{h}=K,L=(o,d)=>o.map(v=>[v,d]);faixas(K,h.x,h.y,0,10,.46,1.6,L([-2.7,0,2.7],1));faixas(K,h.x,h.y,0,10,.46,1.6,L([-1.35,1.35],1.65));faixas(K,h.x,h.y,1.571,10,.46,1.6,L([-2,0,2],2.3));return 2.3}],
 touros:['Fúria do Labirinto',K=>K.corre(K.rg?4:3,{cd:1,dl:.72,m:1.6,fn:()=>K.tiros(K.e.x,K.e.y,6,.5,K.a)})],
 solPique:['Sol a Pique',K=>{const{e,a}=K;K.A(e.x,e.y,1.8,5.6,1.25,1.8);raios(K,8,a+.39,6.4,.34,2.05,1.6);K.C(e.x,e.y,1.8,2.05,1.9);return 2.2}],
 /* ato 3 */
 feiticoL:['Feitiço do Lodo',K=>{const{e,h}=K,x=h.x,y=h.y,q=K.a;for(let i=0;i<3;i++){const X=x+cs(q+i*2.094)*1.6,Y=y+sn(q+i*2.094)*1.6;K.C(X,Y,1.3,1+i*.2,1.5,{fn:()=>K.P(X,Y,1.15,4.5)})}K.w(1.2,()=>K.S(e.x,e.y,K.mira(),.5,6,.95,1.7));return 2.3}],
 dancaC:['Dança da Chuva',K=>{const{h,a}=K,x=h.x,y=h.y;for(let i=0;i<14;i++){const q=a+i*.55,d=.5+i*.3;for(const s of[1,-1])K.C(x+cs(q)*d*s,y+sn(q)*d*s,.62,.85+i*.1,1.4)}return 2.2}],
 casulo:['Casulo',K=>{const{h}=K,x=h.x,y=h.y;K.A(x,y,1.35,2.7,1.05,1.7);K.C(x,y,1.35,1.95,1.9,{fn:()=>K.cria('aranha',2,x,y)});return 1.9}],
 luas:['Fases da Lua',K=>{const{e,a}=K,s=Math.random()<.5?1:-1;for(let i=0;i<(K.rg?4:3);i++)K.S(e.x,e.y,a+i*1.571*s,1.2,6,1.05+i*.7,1.7);return K.rg?3:2.4}],
 solApaga:['O Sol Apaga-se',K=>{for(let i=0;i<12;i++){const[x,y]=K.perto(4);K.C(x,y,.95,.95+i*.11,1.4)}K.w(1.5,()=>K.C(K.h.x,K.h.y,2,1.15,2));return 2.6}],
 /* ato 4 */
 punhos:['Punhos da Montanha',K=>{const{e,a}=K;for(let i=0;i<4;i++){const q=a+(i%2?.62:-.62),x=e.x+cs(q)*2.3,y=e.y+sn(q)*2.3;K.C(x,y,1.6,.95+i*.5,1.8,{fn:()=>K.tiros(x,y,5,.45,i)})}return 2.5}],
 ordem:['Última Ordem',K=>{const{e,a}=K;for(const o of[-.7,-.35,0,.35,.7])K.L(e.x,e.y,a+o,7,.3,.95,1.5);K.w(.75,()=>{const q=K.mira();for(const o of[-.52,-.175,.175,.52])K.L(e.x,e.y,q+o,7,.3,1,1.5)});K.w(1.6,()=>K.corre(1));return 2.9}],
 brasas:['Chuva de Brasas',K=>{const{h}=K;for(let i=0;i<10;i++){const[x,y]=i?K.perto(3.9):[h.x,h.y];K.C(x,y,1,.95+i*.15,1.5,{fn:i%2?null:()=>K.P(x,y,.95,4)})}return 2.3}],
 coroaF:['Coroa de Fogo',K=>{const{h}=K,x=h.x,y=h.y;for(let i=0;i<10;i++){const q=i*.6283,X=x+cs(q)*3.5,Y=y+sn(q)*3.5;K.C(X,Y,.8,1,1.5);K.L(X,Y,q+3.1416,2.1,.3,1.5+(i&1)*.35,1.5)}K.C(x,y,1.25,2.5,2);return 2.4}],
 dizimo:['O Dízimo',K=>{const{e}=K,n=K.segue(6,.34,1,.9,1.35);K.w(2.5,()=>{K.A(e.x,e.y,2,5.6,1.15,1.9);K.C(e.x,e.y,2,1.85,1.9)});return n+1.9}],
 /* ato 5 */
 abordagem:['Abordagem',K=>{const{e,a,h}=K;faixas(K,(e.x+h.x)/2,(e.y+h.y)/2,a,10,.55,1.6,[[-1.5,.95],[0,1.4],[1.5,1.85]]);K.cria(e.ad,2,e.x,e.y);return 1.9}],
 caleido:['Caleidoscópio',K=>{const{h}=K;for(let j=0;j<3;j++)K.w(j*.72,()=>{const x=h.x,y=h.y;for(let i=0;i<3;i++){const q=j*.7+i*2.094;faixas(K,x,y,q,7,.32,1.45,[[1.15,1.05]])}});K.w(2.2,()=>K.C(h.x,h.y,1.3,.9,1.7));return 3}],
 juramento:['Juramento dos Gémeos',K=>{const{e,h,a}=K,X=2*h.x-e.x,Y=2*h.y-e.y;K.S(e.x,e.y,a,.72,4.4,1,1.7);K.S(X,Y,a+3.1416,.72,4.4,1.7,1.7);K.C(h.x,h.y,1.4,2.35,1.9);return 2.3}],
 rosario:['Rosário',K=>{const{e,a}=K;for(let i=0;i<12;i++){const q=a+i*.5236,x=e.x+cs(q)*3,y=e.y+sn(q)*3;K.C(x,y,.95,.9+i*.13,1.5,{fn:i%3?null:()=>K.P(x,y,.9,3.5)})}K.C(e.x,e.y,1.8,1.6,1.8);return 2.5}],
 absolve:['Absolvição',K=>{for(let i=0;i<2;i++)K.w(i*1.65,()=>{const[x,y]=K.perto(1.9);K.A(x,y,1.5,8,1.5,1.9);fxp({k:'onda',x,y,r:1.5,c:'#fff3c8',d:1.1})});return 3.2}],
 /* ato 6 */
 jatos:['Jatos de Sal',K=>{const{e}=K,n=K.rg?4:3;for(let i=0;i<n;i++)K.w(i*.6,()=>{const a=K.mira();K.L(e.x,e.y,a,7.5,.5,.85,1.6,{fn:()=>{for(const d of[2.4,4.6])K.P(e.x+cs(a)*d,e.y+sn(a)*d,.8,3.5)}})});return n*.6+.6}],
 espinheiro:['Espinheiro',K=>{const{e,a}=K;for(let i=0;i<5;i++){const q=a+i*1.2566;K.L(e.x,e.y,q,6,.36,1,1.6,{fn:()=>{for(const d of[2.4,4.2])K.P(e.x+cs(q)*d,e.y+sn(q)*d,.7,4.5)}})}K.C(e.x,e.y,1.8,1.9,1.9);return 2}],
 espadaC:['Espada do Céu',K=>{const{e,a}=K,s=Math.random()<.5?1:-1;for(let i=0;i<9;i++)K.L(e.x,e.y,a+(i*.38-1.3)*s,6.6,.5,.9+i*.16,1.6);return 2.4}],
 nomesE:['Os Nomes Esquecidos',K=>{const{e}=K;for(let i=0;i<4;i++)K.w(i*.75,()=>{const x=e.x,y=e.y;K.C(x,y,1.3,1.15,1.5);K.vai(...K.perto(2.5));e.atkT=.7;K.S(e.x,e.y,K.mira(),.8,3.2,.8,1.5)});return 3.2}],
 fimExilio:['O Fim do Exílio',K=>{const{e}=K;K.C(e.x,e.y,1.8,1,1.8);K.A(e.x,e.y,1.8,3.7,1.55,1.8);K.A(e.x,e.y,3.7,5.8,2.1,1.8);K.w(1.9,()=>raios(K,6,K.mira(),6.6,.4,1,1.6));K.w(2.6,()=>raios(K,6,K.a+.5236,6.6,.4,1,1.6));return 3.6}]});
const fcF=(n,t,g,el,p=.5)=>({p,n,t,g,el}),FCC={
 capitao:{e:'“Mais um que o mar vai esquecer.”',f:[fcF('A maré sobe','“Respira fundo. É a última vez.”','remoinho')],m:'“Até que enfim… terra.”'},
 matriarca:{e:'O bosque cala-se de repente.',f:[fcF('A matilha responde','Um uivo. Depois outro, mais perto.','cercoM')],m:'Ao longe, os lobos calam-se.'},
 reiosso:{e:'“Ajoelha-te. Ainda sou rei aqui.”',f:[fcF('A coroa estala','“Guardas! Levantem-se outra vez!”','guardaR')],m:'“Então… era só isto, a morte?”'},
 conde:{e:'“Um convidado. Há séculos que não jantava acompanhado.”',f:[fcF('O Solar apaga as velas','“Perdoa a falta de luz. Vejo melhor assim.”','morcegos',null,.66),fcF('Meia-noite','“Basta de boas maneiras.”','meiaNoite',null,.33)],m:'“Mandavam cem… por ano. Sempre para norte.”'},
 rainhaE:{e:'A areia mexe-se debaixo dos teus pés.',f:[fcF('A carapaça abre-se','As tenazes estalam, e o ferrão levanta-se.','tenazes')],m:'A duna fica quieta.'},
 golemE:{e:'O chão ronca antes de ele acordar.',f:[fcF('O núcleo acende-se','A pedra racha, e por dentro está tudo a arder.','erupcao')],m:'O enxofre arrefece devagar.'},
 farao:{e:'“Diz o meu nome. Ninguém consegue.”',f:[fcF('As pragas soltam-se','“Se não há nome, não há piedade.”','pragas')],m:'“Um nome… tinha um nome…”'},
 minotauro:{e:'“Quem entra no labirinto fica com ele.”',f:[fcF('As paredes tremem','“Corre! Gosto mais quando correm!”','touros',null,.66),fcF('O sol a pique','“Nem sombra te resta!”','solPique',1,.33)],m:'“A saída… era por ali.”'},
 bruxa:{e:'“Cheiras a cinza, meu amor. Chega-te cá.”',f:[fcF('O caldeirão ferve','“Vais dar um caldo grosso.”','feiticoL')],m:'“Eu só queria ouvi-lo… mais um bocadinho.”'},
 xamaA:{e:'“Os ídolos viram-te chegar.”',f:[fcF('O céu desce','“Dancem, velhos deuses! Dancem!”','dancaC')],m:'“Não têm cara… nenhum deles tem cara.”'},
 maeA:{e:'Mil olhos abrem-se no escuro.',f:[fcF('Os ovos mexem-se','Ela chama, e as paredes respondem.','casulo')],m:'O silêncio dos esgotos pesa mais do que antes.'},
 eclipse:{e:'“Chegas à hora certa. A luz está a acabar.”',f:[fcF('A lua avança','“Olha para cima. É a última vez que há dia.”','luas',null,.66),fcF('Noite total','“Agora já não precisas de olhos.”','solApaga',null,.33)],m:'“Ele disse que não… e mandaram-no embora.”'},
 gigante:{e:'“Volta para trás, pequeno. Por favor.”',f:[fcF('A montanha desperta','“Eu avisei-te. Eu avisei todos.”','punhos')],m:'“Não subas… ninguém devia subir…”'},
 general:{e:'“A porta está guardada. Ainda.”',f:[fcF('O juramento','“Morri aqui uma vez. Não saio do posto.”','ordem')],m:'“Dispensado… finalmente… dispensado.”'},
 dragao:{e:'A forja respira, e não é o fole.',f:[fcF('A brasa acorda','O peito dele abre-se em luz.','brasas')],m:'O calor sai da sala como um suspiro.'},
 soberano:{e:'“Vieste cobrar. Todos vêm cobrar.”',f:[fcF('A coroa arde','“Sabes quantos mandei para o barco? Eu sei.”','coroaF',null,.66),fcF('O dízimo','“Cem por ano! Foi o preço de haver amanhã!”','dizimo',null,.33)],m:'“Diz à minha filha… que o jantar arrefeceu.”'},
 almirante:{e:'“Não há mais barcos. Fui eu que os queimei.”',f:[fcF('Todos ao convés','“Abordar! Não deixem ninguém no cais!”','abordagem')],m:'“O navio… vai ao fundo comigo.”'},
 vidreira:{e:'“Não te mexas. Ficas tão bem assim.”',f:[fcF('O vidro parte-se','“Estragaste a montra! Estragaste-os a todos!”','caleido')],m:'“Parados… assim ninguém me deixa.”'},
 reisgemeos:{e:'“O trono é nosso. Dos dois. De mais ninguém.”',f:[fcF('O juramento dos irmãos','“Um de cada lado, irmão. Como sempre.”','juramento')],m:'“Irmão?… Irmão, responde.”'},
 cardeal:{e:'“Deixa arder, filho. Isto é a salvação.”',f:[fcF('A missa começa','“De joelhos, e em silêncio!”','rosario',null,.66),fcF('Sem perdão','“Já ninguém pode ser mandado embora!”','absolve',null,.33)],m:'“E se… eu estiver enganado?”'},
 leviata:{e:'Ele abre os olhos. Ainda está à espera da maré.',f:[fcF('A sede','O sal estala-lhe na pele, e ele ruge.','jatos')],m:'Por um instante, ouve-se o mar.'},
 jardineira:{e:'“Cuidado com os canteiros. Ele ainda vem jantar.”',f:[fcF('O jardim fecha-se','“Pisaste as flores da família dele!”','espinheiro')],m:'“Quem… é que rega amanhã?”'},
 querubim:{e:'“DIZ O TEU NOME.”',f:[fcF('A ordem antiga','“QUEM TEM NOME NÃO PASSA.”','espadaC')],m:'“ORDEM… CUMPRIDA?”'},
 primeiro:{e:'“Mandaram-te embora também. Senta-te um pouco.”',f:[fcF('Os nomes','“Lembro-me de todos. Ninguém se lembra de mim.”','nomesE',null,.66),fcF('O fim do exílio','“Então acaba tu com isto. Já não tenho força.”','fimExilio',null,.33)],m:'“Chegaste mais longe do que eu.”'}};
/* as fases no formato de finaisg.js; o golpe novo sai logo a abrir a fase, e os antigos continuam */
for(const k in FCC){let S=BOSS[k].sig;FCC[k].fs=FCC[k].f.map((f,i)=>{S=[S[0],f.g,...S.slice(1)];return{p:f.p,el:f.el==null?BOSS[k].el:f.el,n:f.n,t:f.t,sig:S}})}
/* luta da campanha: nem Atlas, nem chefes de topo, nem Provações */
const fcE=(d,mp)=>!!d&&!mp&&!d.no&&!d.pin&&!d.trial&&!d.siege&&/^d\d/.test(d.id||''),fcDe=(d,mp)=>fcE(d,mp)&&FCC[d.boss]||null;
/* Vida a mais na campanha, para haver tempo de ver as fases. O primeiro chefe fica quase como estava */
const fcVida=L=>1+.75*clamp((L-1)/8,0,1);
function fcMonta(e){const F=fcE(G.def,G.mp)&&FCC[e.bk];if(!F)return;e.fsq=F.fs;e.mhp*=fcVida(G.L);e.hp=e.mhp}
/* apresentação: uma vez por chefe, acorde ele como acordar. Se vierem dois juntos, só se anuncia o primeiro */
function fcEntra(e){if(e.apr)return;e.apr=1;if((G.aprT||-9)>G.t-2)return;G.aprT=G.t;say('trompa');G.ban={t:0,s:e.bn,b:1,f:e.fsq?FCC[e.bk].e:''}}
const FCG={matriarca:1,rainhaE:1,bruxa:1,maeA:1,vidreira:1,jardineira:1,condessa:1,rainhaR:1,fonteC:1,furiaE:1,mareF:1,cinzaF:1,fendaB:1,delirioB:1,reisgemeos:2},fcDer=e=>['derrotado','derrotada','derrotados'][FCG[e.bk]||0];
const fcFim=e=>e.fsq?FCC[e.bk].m:'';
