'use strict';
/* ===== RUNAS À MANEIRA DO POE2 =====
   Cada runa dá uma coisa diferente consoante a peça:
   w: armas de ataque · s: varinhas e cajados · a: armadura, luvas, botas, elmo e escudo/foco · x: uma peça só (família da arma, 'escudo', 'foco' ou lugar).
   As 13 famílias têm 4 escalões. As que já existiam (fogo, gelo, raio, vida, ferro, mente) ficam no escalão normal e com o mesmo código. */
const RTN=['Menor','','Maior','Perfeita'],RTL=[1,16,44,62],RCAT={r:'Runas',a:'Antigas',n:'Nobres',c:'Núcleos',i:'Ídolos'};
const RFAM={};
{const f=(k,n,c,w,s,a)=>{RFAM[k]={n,c};for(let t=0;t<4;t++){const at=L=>L.map(([q,...v])=>[q,v.length===1?v[0]:v[t]]),id=k+(t===1?'':t);RUNE[id]={n:n+(t===1?'':' '+(RTN[t]==='Perfeita'?'Perfeita':RTN[t])),c,w:at(w),s:at(s),a:at(a),t,f:k,l:RTL[t],g:'r'}}};
 f('fogo','Runa do Fogo','#ff8a3c',[['wF',.11,.16,.22,.29]],[['gF',5,7,9,12]],[['resF',10,14,18,22]]);
 f('gelo','Runa do Gelo','#7fd4ff',[['wC',.1,.15,.21,.27]],[['gC',5,7,9,12]],[['resC',10,14,18,22]]);
 f('raio','Runa do Raio','#ffe45a',[['wL',.12,.18,.25,.32]],[['gL',5,7,9,12]],[['resL',10,14,18,22]]);
 f('vida','Runa da Vida','#ff6a6a',[['leech',.5,.8,1,1.3]],[['leech',.5,.8,1,1.3],['es',12,20,40,65]],[['life',18,30,50,75]]);
 f('ferro','Runa do Ferro','#c8d0da',[['wP',14,20,26,32]],[['spP',18,26,34,42]],[['dP',14,20,26,32]]);
 f('mente','Runa da Mente','#6aa0ff',[['lepM',1.5,2.5,3.5,4.5]],[['mana',30,50,80,120],['manaP',3,4,6,8]],[['mana',18,30,45,65]]);
 f('renas','Runa do Renascer','#8cff9a',[['lok',4,10,24,45]],[['lok',4,10,24,45]],[['regen',2,5,12,24]]);
 f('inspi','Runa da Inspiração','#b8a0ff',[['mok',2,5,11,20]],[['manaR',18,26,34,42]],[['manaR',10,14,18,22]]);
 f('pedra','Runa da Pedra','#b8a890',[['stun',20,28,36,46]],[['frzB',16,24,32,40]],[['stunT',25,60,130,210]]);
 f('visao','Runa da Visão','#ffb0f0',[['critA',16,22,28,36]],[['critS',16,22,28,36]],[['crit',6,8,10,13]]);
 f('forca','Runa Robusta','#ff7a5a',[['str',6,9,13,18]],[['str',6,9,13,18]],[['str',6,9,13,18]]);
 f('destr','Runa Destra','#7ae06a',[['dex',6,9,13,18]],[['dex',6,9,13,18]],[['dex',6,9,13,18]]);
 f('intel','Runa Sábia','#7ab8ff',[['int',6,9,13,18]],[['int',6,9,13,18]],[['int',6,9,13,18]]);
 /* o valor antigo da Mente nas varinhas era Dano de Feitiço: agora é o Ferro que o dá (os saves trocam sozinhos) */
 const R=(g,l)=>(id,n,c,o)=>{RUNE[id]={n,c,g,l,t:0,...o}};
 const an=R('a',12);
 an('anEsp','Runa Antiga das Lâminas','#d8e0ea',{x:{espada:[['fxAltD',14]]}});an('anMaca','Runa Antiga do Estilhaço','#c89a6a',{x:{maca:[['brkG',40]]}});an('anMach','Runa Antiga do Talho','#d8583a',{x:{machadao:[['bleedC',15],['fxBldD',14]]}});an('anMart','Runa Antiga do Titã','#c8a878',{x:{martelo:[['ecoA',15]]}});
 an('anArco','Runa Antiga das Farpas','#a8d86a',{x:{arco:[['prC',40]]}});an('anBes','Runa Antiga do Rastilho','#ff9a4a',{x:{besta:[['grCd',30],['areaP',12]]}});an('anVar','Runa Antiga da Ruína','#c06aff',{x:{varinha:[['spC',14]]}});an('anCaj','Runa Antiga da Descoberta','#8ad8ff',{x:{cajado:[['fxInfD',4]]}});
 an('anBor','Runa Antiga do Compasso','#ffd84a',{x:{bordao:[['fxCmX',25]]}});an('anLan','Runa Antiga da Proeza','#7affb0',{x:{lanca:[['cgXf',25],['cgXp',25]]}});an('anAda','Runa Antiga do Vulto','#a88aff',{x:{adaga:[['fxFirstD',45]]}});an('anTal','Runa Antiga da Fera','#ff8a3a',{x:{talisma:[['fxRagC',2]]}});
 an('anEsc','Runa Antiga da Retaliação','#c8d8ff',{x:{escudo:[['fxBlkD',.5]]}});an('anFoc','Runa Antiga da Bruxaria','#e06aff',{x:{foco:[['curE',18],['fxCurD',8]]}});
 const nm=R('n',65);
 nm('nmCaca','Juramento da Caçadora','#ff6a4a',{w:[['fxBossD',17]],s:[['fxBossD',17]]});nm('nmFlec','A Sétima Flecha','#9ae04a',{x:{arco:[['proj',1]],besta:[['proj',1]]}});nm('nmAgon','Agonia de Mirela','#b05aff',{w:[['gX',11]],s:[['gX',11]]});nm('nmEcoa','Voz Repetida','#8ad8ff',{w:[['fxEcho',6]],s:[['fxEcho',6]]});
 nm('nmPass','Passo da Raposa','#ffb84a',{x:{botas:[['ms',6]]}});nm('nmRola','Sorriso do Ladrão','#d8ffe8',{x:{botas:[['fxDodge',3]]}});nm('nmCrue','Mão da Cortesã','#e04a6a',{x:{luvas:[['ailD',22]]}});nm('nmFiar','Roca da Aranha','#a0e0a0',{x:{luvas:[['cs',8],['as',5]]}});
 nm('nmMare','Regresso da Maré','#5ad0e8',{x:{peito:[['esR',30],['recL',8]]}});nm('nmVoto','Voto do Condado','#ffe48a',{x:{peito:[['spirit',22]]}});nm('nmMatil','Uivo de Três','#c8c8d8',{x:{elmo:[['fxMinS',12],['minP',20]]}});nm('nmHora','Hora Emprestada','#b8f0ff',{x:{elmo:[['cdr',9]]}});
 const nc=R('c',35);
 nc('ncVen','Núcleo da Peçonha','#8ae04a',{w:[['poisC',15]],s:[['dot',20]],a:[['resX',9]]});nc('ncSan','Núcleo do Sacrifício','#e03a4a',{w:[['bleedC',15]],s:[['lok',30]],a:[['flask',12]]});nc('ncVid','Núcleo do Coração','#ff7a8a',{w:[['loh',4]],s:[['regenP',.5]],a:[['lifeP',2]]});nc('ncMan','Núcleo da Água','#5a9aff',{w:[['mok',14]],s:[['mok',14]],a:[['manaP',3]]});
 nc('ncEle','Núcleo do Eclipse','#ffe0a0',{w:[['eleP',28]],s:[['eleP',28]],a:[['resA',5]]});nc('ncFog','Núcleo da Brasa','#ff8a2a',{w:[['flam',30]],s:[['flam',30]],a:[['mxF',1]]});nc('ncGel','Núcleo da Geada','#a0e8ff',{w:[['frzB',30]],s:[['frzB',30]],a:[['mxC',1]]});nc('ncRai','Núcleo da Trovoada','#fff27a',{w:[['shkC',30]],s:[['shkC',30]],a:[['mxL',1]]});
 nc('ncCao','Núcleo do Abismo','#a04aff',{w:[['chaosP',25]],s:[['chaosP',25]],a:[['mxX',1]]});nc('ncEsp','Núcleo dos Antigos','#ffd84a',{w:[['spirit',15]],s:[['spirit',15]],a:[['goldP',9]]});nc('ncVel','Núcleo do Mensageiro','#a0ffd8',{w:[['as',5]],s:[['cs',5]],a:[['rar',6]]});nc('ncCri','Núcleo do Olho','#ff9af0',{w:[['critM',14]],s:[['critM',14]],a:[['critM',6]]});
 const id=R('i',28);
 id('idLobo','Ídolo do Lobo','#a8b8c8',{x:{elmo:[['minP',22]],luvas:[['as',4]],peito:[['petL',15]],botas:[['ms',3]]}});id('idUrso','Ídolo do Urso','#c8906a',{x:{elmo:[['stun',22]],luvas:[['meleeP',14]],peito:[['lifeP',3]],botas:[['stunT',90]]}});id('idGato','Ídolo do Gato','#ffb0c8',{x:{elmo:[['crit',12]],luvas:[['critM',12]],peito:[['evP',14]],botas:[['fxDodge',2]]}});id('idVea','Ídolo do Veado','#8ce08a',{x:{elmo:[['regenP',.4]],luvas:[['lok',16]],peito:[['regenP',.6]],botas:[['ms',4]]}});
 id('idCob','Ídolo da Serpente','#8ad84a',{x:{elmo:[['dot',14]],luvas:[['poisC',12]],peito:[['resX',12]],botas:[['resX',8]]}});id('idCor','Ídolo da Coruja','#b8a8ff',{x:{elmo:[['int',14]],luvas:[['cs',5]],peito:[['esP',14]],botas:[['manaR',18]]}});id('idJav','Ídolo do Javali','#d8a878',{x:{elmo:[['life',45]],luvas:[['fxRagH',1]],peito:[['arP',16]],botas:[['stunT',90]]}});id('idRap','Ídolo da Raposa','#ff9a4a',{x:{elmo:[['rar',8]],luvas:[['goldP',10]],peito:[['resA',5]],botas:[['rar',6]]}})}
/* o que uma runa dá nesta peça: lista de [atributo, valor], ou nada se não servir */
function runeEf(id,b){const R=RUNE[id];if(!R||!b)return null;const L=R.x?R.x[b.f]||R.x[b.k]||R.x[b.sl]:b.sl==='arma'?b.w.g==='s'?R.s:R.w:R.a;if(!L||!L.length)return null;return L.map(([q,v])=>[q,['wF','wC','wL'].includes(q)?Math.round(WD(b.l)*v*(b.w.two?1.4:1)+2):v])}
const runeTx=(id,b,it)=>{const L=runeEf(id,b);return L?L.map(([q,v])=>modTxt(q,['wF','wC','wL'].includes(q)?fltV(q,v,it||{b:b.id,il:b.l}):v)).join(' · '):''};
/* onde encaixa, para a lista geral */
const RONDE={espada:'Espadas',maca:'Maças',machadao:'Machados',martelo:'Martelos',arco:'Arcos',besta:'Bestas',varinha:'Varinhas',cajado:'Cajados',bordao:'Bordões',lanca:'Lanças',adaga:'Adagas',talisma:'Talismãs',escudo:'Escudos',foco:'Focos',elmo:'Elmo',luvas:'Luvas',botas:'Botas',peito:'Peito'};
function runeTudo(id){const R=RUNE[id],t=L=>L.map(([q,v])=>modTxt(q,['wF','wC','wL'].includes(q)?Math.max(1,Math.round(WQ(R.l)*v+1)):v)).join(' e ');if(R.x)return Object.entries(R.x).map(([k,L])=>[RONDE[k],t(L)]);const o=[];if(R.w)o.push(['Armas de ataque',t(R.w)]);if(R.s)o.push(['Varinhas e cajados',t(R.s)]);if(R.a)o.push(['Armadura e escudo',t(R.a)]);if(o.length>1&&o[0][1]===o[1][1])o.splice(0,2,[o[2]&&o[2][1]===o[0][1]?'Qualquer peça':'Todas as armas',o[0][1]]);if(o.length===2&&o[0][0]==='Qualquer peça')o.pop();return o}
/* ---------- de onde caem ---------- */
const RDEF=Object.keys(RUNE).filter(k=>RUNE[k].g==='r'),rGr=g=>Object.keys(RUNE).filter(k=>RUNE[k].g===g);
/* f: fonte — '' monstros, 'i' Espíritos Azmeri, 'c' Templo e Faróis, 'n' chefes do Atlas */
function runeSai(L,f){const r=Math.random();if(f==='i'&&L>=28&&r<.5)return pick(rGr('i'));if(f==='c'&&L>=30&&r<.75)return pick(rGr('c'));if(f==='n'&&L>=65)return pick(rGr('n'));if(L>=12&&r<.1)return pick(rGr('a'));
 const t=wpick([0,1,2,3],t=>L<RTL[t]?0:L<30?[6,5,0,0][t]:L<RTL[2]?[2,6,0,0][t]:L<RTL[3]?[0,6,4,0][t]:[0,2,6,1.6][t]),k=pick(Object.keys(RFAM));return k+(t===1?'':t)}
const runeSobe=id=>{const R=RUNE[id];return R&&R.g==='r'&&R.t<3?R.f+(R.t+1===1?'':R.t+1):null};
/* saves antigos: a Runa da Mente nas varinhas passa a Runa do Ferro, que agora dá o Dano de Feitiço */
function runaMig(r,o){const w=x=>{if(!x||typeof x!=='object')return;if(Array.isArray(x)){for(const q of x)w(q);return}if(typeof x.b==='string'&&Array.isArray(x.ru)){const b=BASE[x.b];x.ru=x.ru.filter(k=>RUNE[k]).map(k=>!o.ruV&&k==='mente'&&b&&b.w&&b.w.g==='s'?'ferro':k)}else if(!('b'in x&&'m'in x))for(const k in x)w(x[k])};w(r.stash);w(r.mk);for(const h of r.heroes||[])if(h){w(h.eq);w(h.ws)}r.ruV=1;const q={};for(const k in r.rune||{})if(RUNE[k]&&r.rune[k]>0)q[k]=r.rune[k]|0;r.rune=q}
/* chefes do Atlas: runas de nome e Núcleos; o Templo dá sempre Núcleos */
function runaChefe(e){const L=G.L,p=G.def.pg||0;if(G.def.tpl){drop(e.x,e.y,{k:'rune',r:runeSai(L,'c')});return}if((G.mp&&G.mp.t>=4||G.def.pin)&&Math.random()<(G.def.pin?.35:.05+.012*p))drop(e.x,e.y,{k:'rune',r:runeSai(Math.max(65,L),'n')})}
