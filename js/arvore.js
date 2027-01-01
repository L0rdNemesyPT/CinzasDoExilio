'use strict';
/* ===== ÁRVORE GRANDE =====
   Dois anéis novos por fora do antigo. Tudo entra no fim de TREE: os saves guardam índices, por isso os nós antigos nunca mudam de lugar. */
const NOT2={
 guerreiro:[
  [{brkG:12},'Rebenta-Escudos',{brkG:50,physP:22}],[{stun:12},'Peso Morto',{stun:45,fxCgR:2}],[{meleeP:10},'Braço de Pedra',{meleeP:30,cgrM:1}],[{totP:10},'Mestre dos Totens',{totP:36,totD:25}],
  [{lifeP:2},'Sangue Espesso',{lifeP:8,regenP:.5}],[{arP:12},'Muralha Andante',{arP:36,dr:3}],[{cbG:4},'Sem Pausa',{cbG:20,as:6}],[{areaP:10},'Onda Larga',{areaP:28,aoe:12}],
  [{fireP:10},'Coração de Fornalha',{fireP:30,ignC:15}],[{physP:10},'Golpe Seco',{physP:30,bleedC:18}],[{resA:3},'Pele Curtida',{resA:10,lifeP:4}],[{petL:12},'Alfa',{petL:40,minP:28}],
  [{dmgP:7},'Descarga Bruta',{gsG:30,dmgP:14}],[{leech:.2},'Fome de Guerra',{leech:.8,meleeP:14}],[{block:2},'Passo Firme',{block:6,stunT:80}],[{atkP:10},'Mão Cheia',{atkP:20,supM:3}]],
 arqueira:[
  [{projP:10},'Vista de Águia',{projP:30,critM:14}],[{as:3},'Dedos Rápidos',{as:8,fxCgF:2}],[{evP:12},'Folha ao Vento',{evP:36,ms:5}],[{critM:7},'Costura Fina',{critM:28,cgfM:1}],
  [{dot:10},'Ferida que Não Fecha',{dot:32,bleedC:18}],[{poisC:6},'Língua de Cobra',{poisC:22,dot:20}],[{atkP:10},'Caça Paciente',{atkP:26,cbG:12}],[{ms:2},'Pés de Vento',{ms:8,evP:16}],
  [{lightP:10},'Nuvem Baixa',{lightP:30,shkC:30}],[{crit:12},'Ponto Cego',{crit:36,critM:10}],[{cdr:4},'Bolso Interior',{cdr:14,areaP:14}],[{lifeP:2},'Fôlego Comprido',{lifeP:7,regenP:.4}],
  [{projP:10},'Aljava Cheia',{projP:20,pierce:1}],[{dmgP:7},'Tudo ou Nada',{gsG:32,as:4}],[{resA:3},'Couro Encerado',{resA:10,evP:14}],[{cgD:12},'Ritmo de Caçada',{cgD:50,atkP:16}]],
 feiticeira:[
  [{spP:10},'Letra Miúda',{spP:28,cgpM:1}],[{crit:12},'Olho Interior',{crit:34,fxCgP:5}],[{esP:12},'Casca de Luz',{esP:36,manaP:6}],[{coldP:10},'Inverno Curto',{coldP:30,frzB:25}],
  [{minP:10},'Voz dos Mortos',{minP:34,petL:25}],[{minP:10},'Coveiros de Serviço',{minP:16,petN:1}],[{fireP:10},'Cinza Quente',{fireP:28,ignC:14}],[{chaosP:10},'Tinta Negra',{chaosP:28,poisC:12}],
  [{cs:3},'Boca Rápida',{cs:9}],[{manaR:12},'Poço Sem Fundo',{manaR:45,manaP:8}],[{dmgP:7},'Tempestade Guardada',{gsG:32,dmgP:12}],[{totP:10},'Guardas de Barro',{totP:34,totD:25}],
  [{spP:10},'Gramática Perfeita',{spP:16,supM:3}],[{eleP:10},'Três Vozes',{eleP:26,pen:5}],[{spirit:4},'Quarto Sossegado',{spirit:22}],[{cbG:4},'Segunda Frase',{cbG:20,spP:14}]]};
const KEY2=[['Fúria de Ferro','As cargas de Resistência também te fazem sofrer menos 4% de dano cada. -10% de Velocidade de Movimento.',{fxCgR:4,ms:-10}],['Um Só Golpe','+45% de dano se só tiveres uma habilidade de dano em uso.',{fxOneSk:45}],['Artesão de Totens','+60% de dano dos totens, e eles rebentam no fim. 20% menos dano de ataque.',{totP:60,fxMinTot:1,moreA:-20}],
 ['Coração Leve','As cargas de Frenesi também te dão 4% de velocidade cada. 12% menos Vida.',{fxCgF:4,fxHalfLife:12}],['Mira Fixa','+3 perfurações e +25% de dano de projétil. -12% de Velocidade de Ataque.',{pierce:3,projP:25,as:-12}],['Ferida Eterna','+80% de dano ao longo do tempo. Nunca fazes críticos.',{dot:80,fxNoCrit:1}],
 ['Mente Acesa','As cargas de Poder também te dão 14% de crítico cada. 15% menos Vida.',{fxCgP:14,fxHalfLife:15}],['Rei dos Ossos','+1 lacaio de cada tipo e +40% da Vida deles. 15% menos dano teu.',{petN:1,petL:40,moreA:-15,moreS:-15}],['Dança dos Elementos','+25% nos combos, e cada um devolve 2% da Vida. -15% de dano ao longo do tempo.',{cbG:25,cbHeal:2,dot:-15}],
 ['Reserva Infinita','35% de hipótese de não gastar as cargas. 1 carga a menos no máximo.',{fxCgS:35,cgM:-1}],['Casa Cheia','+4% de dano por cada suporte ligado à habilidade. -10% de Velocidade de Ataque e de Feitiço.',{supM:4,as:-10,cs:-10}],['Barreira Viva','+70% de Escudo de Energia e recupera mais depressa. -25% de Armadura e de Evasão.',{esP:70,esR:40,arP:-25,evP:-25}]];
const TREE0=TREE.length;
(()=>{const AT={guerreiro:'str',arqueira:'dex',feiticeira:'int'},an=s=>(150+s*30)*Math.PI/180;const cls=s=>{s=((s%12)+12)%12;return s<=1.5||s>=9.5+.01&&s>=10?'guerreiro':s<6?'arqueira':'feiticeira'};
 const add=(r,s,o)=>{const n=Object.assign({i:TREE.length,x:Math.cos(an(s))*r,y:Math.sin(an(s))*r,e:[],m:{},c:cls(s)},o);TREE.push(n);return n},link=(a,b)=>{a.e.push(b.i);b.e.push(a.i)},small=(r,s,h)=>add(r,s,{m:{[AT[cls(s)]]:h?10:6},n:h?'Atributo':'Passagem'});
 const perto=(r,s)=>{const x=Math.cos(an(s))*r,y=Math.sin(an(s))*r;let b=null,d=1e9;for(let i=0;i<TREE0;i++){const n=TREE[i],q=Math.hypot(n.x-x,n.y-y);if(q<d&&n.t==null){d=q;b=n}}return b};
 const R5=1260,R6=1590,a5=[],a6=[],nc={guerreiro:0,arqueira:0,feiticeira:0};
 for(let i=0;i<48;i++)a5.push(small(R5,i/4,i%4===1));for(let i=0;i<48;i++)link(a5[i],a5[(i+1)%48]);
 for(let i=0;i<48;i++)a6.push(small(R6,i/4,i%4===3));for(let i=0;i<48;i++)link(a6[i],a6[(i+1)%48]);
 for(let s=0;s<12;s++){let p=perto(900,s+.25);for(const r of[1015,1100,1180]){const n=small(r,s+.25);link(p,n);p=n}link(p,a5[s*4+1])}
 for(let s=0;s<12;s++){let p=a5[s*4+3];for(const r of[1370,1480]){const n=small(r,s+.75);link(p,n);p=n}link(p,a6[s*4+3])}
 /* grupos: 2 por hora em cada anel, 48 notáveis no total */
 const grupo=(R,A,g,k)=>{const s=g/2,ai=A[(g*2)%48],c=cls(s),L=NOT2[c],T=L[nc[c]++%L.length],w=R<1500?.075:.06,a=add(R+62,s-w,{m:T[0],n:'Menor'}),b=add(R+62,s+w,{m:T[0],n:'Menor'}),d=add(R+118,s-w,{m:T[0],n:'Menor'}),e=add(R+118,s+w,{m:T[0],n:'Menor'}),nt=add(R+160,s,{m:T[2],n:T[1],t:1});link(ai,a);link(ai,b);link(a,d);link(b,e);link(d,nt);link(e,nt);if(k){const j=add(R+222,s,{n:'Encaixe de Joia',t:4});link(nt,j)}};
 for(let g=0;g<24;g++)grupo(R5,a5,g,g%2);for(let g=0;g<24;g++)grupo(R6,a6,g,g%2===0);
 for(let s=0;s<12;s++){const K=KEY2[s],n=add(1745,s+.25,{m:K[2],n:K[0],d:K[1],t:2}),p=small(1665,s+.25);link(a6[s*4+1],p);link(p,n)}
})();
/* ---------- joia com raio ---------- */
const RAIO=300;addB('jo_tempo',{n:'Joia do Tempo',sl:'joia',t:0,l:40,jc:'#ff8ae0',jk:'raio',ra:1});
{const v=(a,b)=>IL.map((l,i)=>[Math.round(a*(1+i*.1)*10)/10,Math.round(b*(1+i*.1)*10)/10]),f=(n,t,k,a,b)=>{af(n,t,k,'joia',v(a,b),10,'j:raio');AF[AF.length-1].dec=1};
 f('Do Eco','p','dmgP',1.2,1.8);f('Do Sangue Velho','p','life',4,7);f('Da Casca Velha','p','arP',1.6,2.4);f('Do Vento Velho','p','evP',1.6,2.4);f('Do Véu Velho','p','esP',1.6,2.4);f('Dos Mortos Velhos','p','minP',1.6,2.4);
 f('de Ontem','s','crit',2,3);f('de Amanhã','s','critM',1,1.6);f('de Sempre','s','resA',.4,.7);f('de Nunca','s','dot',1.4,2.2);f('da Hora Certa','s','as',.4,.6);f('da Hora Errada','s','cs',.4,.6)}
/* nós pequenos ativos à volta de um encaixe */
const raioN=(H,n,ws)=>{const a=TREE[n];let q=0;for(const i of H.tree){const b=TREE[i];if(q<22&&b.t==null&&(!H.tw||!H.tw[i]||H.tw[i]===ws)&&Math.hypot(a.x-b.x,a.y-b.y)<=RAIO)q++}return q};
/* repor todas as passivas de uma vez */
const reporC=H=>H.rf>0?0:Math.round(H.tree.length*(5+H.lv*6)*.8);
function repor(H){const c=reporC(H),J=Object.values(H.jw);if(!H.tree.length||A.gold<c||A.stash.length+J.length>STMAX)return false;if(H.rf>0)H.rf--;else A.gold-=c;A.stash.push(...J);H.jw={};H.tree=[];H.tw={};return true}
