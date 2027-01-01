'use strict';
/* ===== SUPORTES À MANEIRA DO POE2: DADOS =====
   at: atributo que pede (s Força, d Destreza, i Inteligência) · cm: quanto encarece a habilidade · on(k): só serve se der verdadeiro
   · bu: serve em habilidades de apoio · au: serve em auras ('au' todas, 'lc' só lacaios e companheiros) · st: atributos que a aura passa a dar. */
const SUMX=5,SULV=[0,1,20,40,58,72],SUCU=[0,1,2,3,4,0],SLMX=5;
ROM.push('IV','V');
const elSk=k=>k.el!=null?k.el:k.conv?k.conv.findIndex(v=>v)+1:0;
/* números revistos: o que é forte passa a ter um preço */
{const u=(k,d,e,cm)=>{if(d)SU[k].d=d;if(e)SU[k].e=e;if(cm!=null)SU[k].cm=cm};
 u('brutal','+42% de dano Físico, mas -40% de dano dos outros tipos',{phM:42,elN:-40},15);
 u('multi','+2 projéteis, -28% de dano, -8% de velocidade',{proj:2,more:-28,spd:-8},20);
 u('ricoc','+2 saltos para outros alvos, -14% de dano',{chain:2,more:-14},15);
 u('conc','+40% de dano, -30% de área',{more:40,aoe:-30},18);
 u('letal','+65% de dano crítico, -15% de hipótese de crítico',{critM:65,crit:-15},15);
 u('desc','+38% de velocidade, -14% de dano',{spd:38,more:-14},20);
 u('pesada','+50% de dano, -20% de velocidade',{more:50,spd:-20},12);
 u('eco','35% de hipótese de repetir sem custo, -8% de velocidade',{echo:35,spd:-8},18);
 u('exec','+60% de dano a inimigos com pouca Vida, -5% aos outros',{exec:60,more:-5},12);
 u('abre','+60% de dano a inimigos com a Vida cheia, -5% aos outros',{full:60,more:-5},12);
 u('perto',null,null,15);u('longe',null,null,15);u('terc','Cada terceira utilização causa +95% de dano',{ter:95},18);u('expl',null,null,18);u('casc',null,null,20);u('totm',null,null,20);u('armd',null,null,15);u('bifu',null,null,18);u('bumer',null,null,18);u('gigan',null,null,18);
 for(const k of['efic','frugal','manar'])u(k,null,null,0);for(const k of['recarga','urgen','vidar','vamp','prega','atord','quebra'])u(k,null,null,8);for(const k of['fogo','gelo','raio','caosI','cvf','cvc','cvl','cvx'])u(k,null,null,15)}
Object.assign(SU,{
 /* Combo */
 cmLeve:{n:'Mão Leve',c:'#ffe48a',at:'d',cm:8,on:k=>k.wf==='bordao'&&!k.cmb&&k.tp==='m',d:'50% de hipótese de juntar mais 1 de Combo por golpe, +6% de velocidade',e:{cmX:50,spd:6}},
 cmFim:{n:'Tudo de Uma Vez',c:'#ffc84a',at:'d',cm:18,on:k=>!!k.cmb,d:'Gasta todo o Combo: +12% de dano por cada ponto a mais',e:{cmA:12}},
 /* canalizadas */
 caFol:{n:'Fôlego Longo',c:'#8ad8ff',at:'i',cm:5,tk:'canal',d:'Canalizas por mais 60% de tempo, +8% de dano',e:{caT:60,more:8}},
 caCres:{n:'Crescendo',c:'#ff9a4a',at:'i',cm:18,tk:'canal',d:'O dano da canalizada pode crescer mais 65%, mas começa com -10%',e:{caG:65,more:-10}},
 caFir:{n:'Pés no Chão',c:'#c8a878',at:'s',cm:8,tk:'canal',d:'Enquanto canalizas sofres menos 20% de dano e nada te faz parar',e:{caD:20}},
 /* maldições */
 mdForte:{n:'Maldição Funda',c:'#c57aff',at:'i',cm:15,bu:1,on:k=>k.k==='curse',d:'A maldição tem mais 25% de efeito',e:{cuE:25}},
 mdLarga:{n:'Maldição Larga',c:'#a88aff',at:'i',cm:10,bu:1,on:k=>k.k==='curse',d:'+45% de área da maldição e dura mais 25%',e:{aoe:45,dur:25}},
 mdPraga:{n:'Praga Que Salta',c:'#8ae04a',at:'i',cm:10,bu:1,on:k=>k.k==='curse',d:'Quando um amaldiçoado morre, a maldição passa a quem está perto. Dura mais 15%',e:{cuS:1,dur:15}},
 mdHora:{n:'Hora Marcada',c:'#ff6ac8',at:'i',cm:18,bu:1,on:k=>k.k==='curse',d:'2 segundos depois, cada amaldiçoado rebenta com dano de Caos à volta. Sobe com o nível do suporte',e:{cuB:100}},
 /* gás */
 gsVol:{n:'Mistura Volátil',c:'#ffb04a',at:'s',cm:12,on:k=>!!k.gas,d:'O gás rebenta com mais 60% de dano',e:{gaX:60}},
 gsDen:{n:'Nuvem Densa',c:'#a8d84a',at:'d',cm:12,on:k=>!!(k.gas||k.cloud),d:'A nuvem é 35% maior e dura mais 35%',e:{gaR:35}},
 /* Infusões */
 inSob:{n:'Sobrecarga',c:'#ffd84a',at:'i',cm:12,on:k=>!!k.infC,d:'Cada Infusão que gastas dá mais 30% de dano',e:{inX:30}},
 inGua:{n:'Guardar a Faísca',c:'#9ad8ff',at:'i',cm:8,on:k=>k.tp==='s'&&!!k.c,d:'Esta habilidade não gasta Infusões. +7% de dano por cada uma que tenhas guardada',e:{inK:7}},
 inDup:{n:'Resto a Dobrar',c:'#c8f0ff',at:'i',cm:10,on:k=>!!k.infG,d:'Deixa mais 1 Infusão, +8% de dano',e:{inR:1,more:8}},
 /* totens, gritos e marcas */
 toRap:{n:'Totem Apressado',c:'#d8b87a',at:'s',cm:12,tk:'totem',d:'Os totens usam a habilidade 30% mais depressa',e:{tov:30}},
 toPar:{n:'Par de Totens',c:'#b0a078',at:'s',cm:20,on:k=>k.k==='totem',d:'Podes ter mais 1 totem destes ao mesmo tempo, com -25% de dano',e:{tmx:1,more:-25}},
 grEco:{n:'Grito Que Ecoa',c:'#ffb84a',at:'s',cm:15,bu:1,on:k=>k.k==='cry'&&!k.rip&&!k.ofe,d:'O grito fortalece mais 2 ataques e volta 12% mais cedo',e:{grX:2,cdr:12}},
 maFun:{n:'Marca Funda',c:'#ff8a6a',at:'d',cm:12,bu:1,on:k=>k.k==='marca',d:'O alvo marcado sofre mais 12% de dano',e:{mrX:12}},
 /* mestrias: níveis em vez de números */
 msF:{n:'Mestria do Fogo',c:'#ff7a2a',at:'s',cm:18,on:k=>k.c&&elSk(k)===1,d:'+1 ao nível da habilidade de Fogo, +10% de dano',e:{lvl:1,more:10}},
 msC:{n:'Mestria do Gelo',c:'#6ac8ff',at:'i',cm:18,on:k=>k.c&&elSk(k)===2,d:'+1 ao nível da habilidade de Gelo, +10% de dano',e:{lvl:1,more:10}},
 msL:{n:'Mestria do Raio',c:'#ffe45a',at:'i',cm:18,on:k=>k.c&&elSk(k)===3,d:'+1 ao nível da habilidade de Raio, +10% de dano',e:{lvl:1,more:10}},
 msX:{n:'Mestria do Caos',c:'#c04aff',at:'i',cm:18,on:k=>k.c&&elSk(k)===4,d:'+1 ao nível da habilidade de Caos, +10% de dano',e:{lvl:1,more:10}},
 msP:{n:'Mestria da Força',c:'#e8dcc4',at:'s',cm:18,on:k=>k.c&&elSk(k)===0,d:'+1 ao nível da habilidade Física, +10% de dano',e:{lvl:1,more:10}},
 /* gerais */
 geTemp:{n:'Tempestade Crescente',c:'#d8b0ff',at:'i',cm:12,on:k=>!!k.c,d:'+11% de dano por cada elemento diferente que usaste nos últimos 8 segundos',e:{riT:11}},
 geAnc:{n:'Força dos Antigos',c:'#ffd0a0',at:'s',cm:15,tg:'m',d:'A cada 5 segundos, o golpe seguinte causa mais 75% de dano',e:{anc:75}},
 geEst:{n:'Estoico',c:'#a8b8a8',at:'s',cm:8,on:k=>!!k.c,d:'+5% de dano por cada segundo sem rolar, até +30%',e:{est:5}},
 geSel:{n:'Selos',c:'#b8a0ff',at:'i',cm:20,tg:'s',nt:'canal orb zone totem trap corpse',on:k=>!!k.c,d:'Juntas 1 selo a cada 2 segundos, até 3. Cada selo repete o feitiço com 45% do dano',e:{sel:45}},
 geCir:{n:'Em Círculo',c:'#8ce0d0',at:'d',cm:20,tk:'proj',d:'Os projéteis saem para todos os lados. +4 projéteis, -30% de dano',e:{cir:1,proj:4,more:-30}},
 /* auras */
 auFor:{n:'Presença Forte',c:'#ffd84a',at:'i',au:'au',d:'A aura tem mais 22% de efeito, mas reserva mais 10% de Espírito',e:{auE:22,auP:10}},
 auPou:{n:'Economia',c:'#a8c8e8',at:'i',au:'au',d:'A aura reserva menos 18% de Espírito e tem -10% de efeito',e:{auP:-18,auE:-10}},
 auVid:{n:'Aura: Vitalidade',c:'#ff7a7a',at:'s',au:'au',d:'A aura também regenera 0,6% da tua Vida por segundo',st:{regenP:.6},e:{}},
 auMan:{n:'Aura: Clareza',c:'#6ab0ff',at:'i',au:'au',d:'A aura também dá 20% de Regeneração de Mana',st:{manaR:20},e:{}},
 auCri:{n:'Aura: Precisão',c:'#9ad0ff',at:'d',au:'au',d:'A aura também dá 18% de Hipótese de Crítico',st:{crit:18},e:{}},
 auDef:{n:'Aura: Couraça',c:'#c8d0da',at:'s',au:'au',d:'A aura também dá 10% de Armadura, Evasão e Escudo de Energia',st:{arP:10,evP:10,esP:10},e:{}},
 /* lacaios e companheiros */
 lcFer:{n:'Ferocidade',c:'#ff5a4a',at:'s',au:'lc',d:'Estes lacaios causam mais 32% de dano, mas têm -15% de Vida',e:{lD:32,lV:-15}},
 lcPel:{n:'Pele Dura',c:'#a8a08a',at:'s',au:'lc',d:'Estes lacaios têm mais 60% de Vida e chamam a si os golpes dos inimigos',e:{lV:60,lT:1}},
 lcPre:{n:'Pressa dos Mortos',c:'#8cff9a',at:'d',au:'lc',d:'Estes lacaios atacam 24% mais depressa',e:{lS:24}},
 lcFog:{n:'Fogo nos Ossos',c:'#ff9a3a',at:'s',au:'lc',d:'Estes lacaios queimam quem está encostado a eles',e:{lF:100}},
 lcFim:{n:'Fim Explosivo',c:'#ffb84a',at:'i',au:'lc',d:'Estes lacaios rebentam em fogo quando caem, e também ao atacar, com metade da força, de 8 em 8 segundos',e:{lX:100}},
 lcMais:{n:'Mais Um',c:'#e8e0c8',at:'i',au:'lc',d:'Mais 1 lacaio deste tipo, e todos com -18% de dano',e:{lN:1,lD:-18}},
 /* Linhagem */
 ln13:{ln:1,n:'Cume Solitário',at:'s',cm:0,c:'#e8e8f8',on:k=>!!k.c,d:'+3 níveis à habilidade se não tiver mais nenhum suporte',e:{solo:3}},
 ln14:{ln:1,n:'Juramento a Dois',at:'s',cm:0,c:'#ffd8a0',on:k=>!!k.c,d:'+2 níveis à habilidade se tiver só mais um suporte',e:{duo:2}},
 ln15:{ln:1,n:'Capricho da Lapidadora',at:'i',cm:12,c:'#8af0ff',on:k=>!!k.c,d:'+1 ao nível, +10% de qualidade e +15% de dano',e:{lvl:1,qli:10,more:15}},
 ln16:{ln:1,n:'Paixão da Arena',at:'s',cm:8,c:'#ff6a4a',bu:2,on:k=>!!k.gl,d:'Precisa de metade da Glória',e:{glr:50}},
 ln17:{ln:1,n:'Coro dos Sinos',at:'d',cm:12,c:'#ffe9a0',on:k=>!!k.cmb,d:'Gastar Combo dá 2 cargas de Poder, +30% de dano',e:{cmP:2,more:30}},
 ln18:{ln:1,n:'Beijo da Aranha',at:'d',cm:15,c:'#9ae04a',on:k=>!!k.c,d:'+9% de dano por cada veneno no inimigo, até 7. +40% de envenenar',e:{pob:9,pois:40}},
 ln19:{ln:1,n:'Volta da Fenda',at:'d',cm:18,c:'#c08aff',tk:'proj',d:'Os projéteis atravessam tudo e voltam para ti',e:{ret:1,pierce:20}},
 ln20:{ln:1,n:'Cadeia Sem Fim',at:'d',cm:18,c:'#fff27a',tk:'proj arcl',d:'+5 saltos para outros alvos',e:{chain:5}},
 ln21:{ln:1,n:'Duas Bocas',at:'i',cm:15,c:'#e06aff',bu:1,on:k=>k.k==='curse',d:'Esta maldição junta-se a outra que o inimigo já tenha, com mais 15% de efeito',e:{cuD:1,cuE:15}},
 ln22:{ln:1,n:'Refrão da Torre',at:'i',cm:25,c:'#d0a8ff',tg:'s',nt:'canal orb zone totem trap corpse',on:k=>!!k.c,d:'Cada uso repete o feitiço mais 3 vezes, com 32% do dano',e:{ec3:32}},
 ln23:{ln:1,n:'Três Venenos',at:'i',cm:15,c:'#b86aff',on:k=>!!k.c,d:'Ganha 45% do dano Elemental como Caos',e:{fxX:45}},
 ln24:{ln:1,n:'Cerco do Exílio',at:'s',cm:15,c:'#d8a86a',tk:'slam spin leap nova comet zone orb rain area dash trap erup canal',d:'+35% de área e +55% de dano a um inimigo sozinho',e:{aoe:35,iso:55}},
 ln25:{ln:1,n:'Devoção Sangrenta',at:'s',cm:15,c:'#e02a3a',tg:'mb',d:'Acertar solta um anel de sangue com 80% do dano, uma vez por segundo',e:{nvs:80}},
 ln26:{ln:1,n:'Inverno Partido',at:'i',cm:15,c:'#b8f0ff',on:k=>!!k.c,d:'+120% de dano a congelados, mas o golpe quebra o gelo',e:{frC:120}},
 ln27:{ln:1,n:'Abraço do Vazio',at:'s',cm:15,c:'#8a4ad8',tg:'mb',d:'Ganha 50% do dano Físico como Caos, +60% de partir armadura',e:{phX:50,brk:60}},
 ln28:{ln:1,n:'Quem Não Morre',at:'s',c:'#d8d0b0',au:'lc',d:'Nada fere estes lacaios, mas causam -45% de dano',e:{lI:1,lD:-45}},
 ln29:{ln:1,n:'Gigante Manso',at:'s',c:'#c8906a',au:'lc',d:'Estes lacaios têm mais 120% de Vida e causam mais 55% de dano',e:{lV:120,lD:55}},
 ln30:{ln:1,n:'Fome das Almas',at:'i',c:'#a0ffd8',au:'lc',d:'Cada inimigo morto dá 4% de dano a estes lacaios, até 80%, durante 10 segundos',e:{lH:4}},
 ln31:{ln:1,n:'Trono Partilhado',at:'i',c:'#ffd84a',au:'au',d:'A aura tem mais 45% de efeito, mas reserva mais 15% de Espírito',e:{auE:45,auP:15}},
 ln32:{ln:1,n:'Sangue por Espírito',at:'i',c:'#ff3a5a',au:'au',d:'A aura não reserva Espírito, mas tira 10% da tua Vida máxima',st:{lifeP:-10},e:{auZ:1}}});
LNS.length=0;LNS.push(...Object.keys(SU).filter(k=>SU[k].ln));
{const q=(ids,a)=>{for(const k of ids.split(' '))SU[k].at=a};
 q('brutal conc fogo atord vamp exec pesada preco lamina forno onda2 totm quebra aprov cgrS terc degola pacto cvf gigan raiva cheia vidar ferida furia hemor area longa gemeo ln1 ln2 ln3 ln4 ln8 ln9','s');
 q('multi perf ricoc rapid desc veneno abre recarga armd bumer bifu cgfS prega veloz perto longe sozin multid virul urgen sorte cvx ln5 ln10 ln12','d');
 q('gelo raio crit letal efic eco tormen caosI estil caca expl casc cgpS desca lento penet defin manar choq cong resson frugal expos sifao cvc cvl ln6 ln7 ln11','i')}
for(const k in SU){if(SU[k].cm==null)SU[k].cm=SU[k].au?0:12;if(!SU[k].at)SU[k].at='i'}
for(const k of['mdForte','mdLarga','mdPraga','mdHora','grEco','maFun','ln21'])SU[k].so=1;
/* valores que não sobem com o nível */
for(const k of['cuS','cuD','cir','inR','tmx','solo','duo','qli','glr','cmP','ret','auZ','lI','lN','grX','ec3','auP','lvl'])SUI.add(k);
/* auras com suportes: soma dos efeitos ligados */
/* os Guardiões de Osso não têm Vida: nada que mexa na Vida ou na queda lhes serve. O que reforça o efeito só serve em auras com números */
const supAuOK=(su,a)=>{const s=SU[su];if(!s||!AU[a]||!s.au)return false;if(s.au==='au')return!(s.e.auE>0)||Object.values(AU[a].s(10)).some(v=>v>0);/* o Falcão voa e nunca leva golpes */if(AU[a].pet==='falcao'&&(s.e.lT||s.e.lI))return false;return!!AU[a].pet||a==='guardioes'&&!s.e.lV&&!s.e.lI||a==='guardioes'&&su==='lcFer'};
function auSu(H,a){const o={st:{}};for(const s of(H.aus||{})[a]||[])if(supAuOK(s,a)){const t=suT(H,s),q=SU[s];for(const e in q.e)o[e]=(o[e]||0)+suV(s,e,t);for(const e in q.st||{})o.st[e]=(o.st[e]||0)+q.st[e]*(q.ln?1:1+.1*(t-1))}return o}
/* Espírito que uma aura reserva, já com os suportes */
const spA=(H,a)=>{const o=auSu(H,a);return o.auZ?0:Math.max(5,Math.round(AU[a].sp*(1+(o.auP||0)/100)))};
/* ---------- espaços: cada gema nasce com 2 e abre-se com Orbes do Joalheiro ---------- */
const JOAL=[null,{n:'Orbe do Joalheiro Menor',c:'#b8c8d8',d:'Abre o 3.º espaço'},{n:'Orbe do Joalheiro Maior',c:'#ffd84a',d:'Abre o 4.º espaço'},{n:'Orbe do Joalheiro Perfeito',c:'#ff7ad8',d:'Abre o 5.º espaço'}];
const slotsDe=(H,id)=>clamp((H.sks||{})[id]||2,2,SLMX);
/* que orbe cai consoante o nível do sítio */
const joSai=L=>{const r=Math.random();return L>=56?r<.35?1:r<.86?2:3:L>=26?r<.6?1:2:1};
/* cada suporte pede mais 5 do atributo da sua cor */
function faltaSup(H,S,id,L){const au=id.startsWith('a_'),k=SK[id],p=au||H.old&&H.old[id]?{}:{...atPede(k,H.sk[id]||1)},v={s:S.str,d:S.dex,i:S.int};for(const s of L)if(s&&SU[s])p[SU[s].at]=(p[SU[s].at]||0)+5;for(const a in p)if(v[a]<p[a])return`Faltam ${p[a]-v[a]} de ${ATN[a]}`;return''}
