'use strict';
/* ===== ELIXIRES, AFIXOS DE FRASCO E ITENS ÚNICOS =====
   Chaves f_* mexem no próprio frasco. Chaves u:* só contam enquanto o efeito dura. */
const EX={granito:['Granito','#b0a898','ar',[[60,40],[90,260],[120,900]]],jade:['Jade','#4ad08a','ev',[[60,40],[90,260],[120,900]]],mercurio:['Mercúrio','#c8e0f0',{ms:[20,28,35]}],diamante:['Diamante','#f0f8ff',{crit:[50,80,110]}],rubi:['Rubi','#ff4a3a',{resF:[20,30,40],gF:[6,9,12]}],safira:['Safira','#4a9aff',{resC:[20,30,40],gC:[6,9,12]}],topazio:['Topázio','#ffd83a',{resL:[20,30,40],gL:[6,9,12]}],ametista:['Ametista','#b060ff',{resX:[15,25,35],gX:[5,7,10]}],prata:['Prata','#e8e8f0',{as:[8,12,16],cs:[8,12,16]}],enxofre:['Enxofre','#e8c040',{dmgP:[25,40,60]}]};
for(const k in EX)['','Maior ','Supremo '].forEach((p,i)=>{const e=EX[k],us=typeof e[2]==='string'?{[e[2]+'P']:e[3][i][0],[e[2]]:e[3][i][1]}:Object.fromEntries(Object.entries(e[2]).map(([a,v])=>[a,v[i]]));addB('el_'+k+i,{n:'Elixir '+p+'de '+e[0],sl:'elixir',t:i,l:[1,28,55][i],ek:k,ec:e[1],us,dur:6})});
SLOTS.push('elixir1','elixir2');Object.assign(SLN,{elixir:'Elixir',elixir1:'Elixir',elixir2:'Elixir'});
Object.assign(ST,{f_rec:'+{}% de Recuperação',f_ins:'{}% da recuperação é imediata',f_chg:'+{}% de Cargas ganhas',f_cost:'{}% menos Cargas por uso',f_dur:'+{}% de Duração',f_eff:'+{}% de Efeito',f_full:'Enche a Vida por completo quando o efeito acaba',
 gF:'Ganha {}% do dano como Fogo extra',gC:'Ganha {}% do dano como Gelo extra',gL:'Ganha {}% do dano como Raio extra',gX:'Ganha {}% do dano como Caos extra',k_fogo:'Todo o teu Dano Físico passa a Fogo',k_gelo:'Todo o teu Dano Físico passa a Gelo',k_raio:'Todo o teu Dano Físico passa a Raio',
 fxHead:'Ao matares um monstro Raro, roubas-lhe os poderes durante {} segundos',fxMage:'Os teus Elixires estão sempre ativos',fxMoM:'{}% do dano sofrido sai primeiro da Mana',physT:'{}% do Dano Físico sofrido passa a Raio',fxMirror:'Copia todos os atributos do outro anel',fxHitArc:'{}% de hipótese de soltar um raio ao acertar',fxCritNova:'{}% de hipótese de os críticos soltarem uma nova de gelo',fxCull:'Mata logo os inimigos com menos de {}% de Vida (metade nos chefes)',fxNoFrz:'O gelo não te abranda',fxBlockLife:'Recuperas {}% da Vida quando bloqueias',fxFrenzy:'Cada morte dá +4% de Dano e +3% de Velocidade, até {} vezes',fxTrail:'Deixas um rasto de chamas por onde passas',fxEvMs:'+1% de Velocidade de Movimento por cada {} de Evasão (máx. 40%)',fxAttr:'+1% de Dano por cada {} pontos de Atributos',fxLifeDmg:'+1% de Dano por cada {} de Vida máxima',fxSpAtk:'O Dano de Feitiço conta também para os Ataques',fxLow:'{}% mais Dano com menos de metade da Vida',fxEcho:'{}% de hipótese de as habilidades se repetirem',fxLuck:'O crítico é sorteado duas vezes e fica o melhor',fxFree:'As habilidades não gastam Mana',auraE:'+{}% de Efeito das tuas Auras',chgR:'+{}% de Cargas ganhas em todos os frascos'});
FL1.add('f_x');
/* afixos mágicos dos frascos: 1 prefixo + 1 sufixo */
af('Farto','p','f_rec','fvida fmana',L8(15,25,4,5),10);af('Fervente','p','f_ins','fvida fmana',L8(20,30,5,6),7);af('Económico','p','f_cost','fvida fmana elixir',L8(8,14,2,3),7);af('Sedento','p','f_chg','fvida fmana elixir',L8(12,20,4,5),10);af('Potente','p','f_eff','elixir',L8(8,14,3,4),9);af('Duradouro','p','f_dur','elixir',L8(12,20,4,5),9);
af('da Muralha','s','u:arP','fvida fmana elixir',L8(20,30,6,7),8);af('da Neblina','s','u:evP','fvida fmana elixir',L8(20,30,6,7),8);af('da Fuga','s','u:ms','fvida fmana elixir',L8(6,9,1,1.5).map(v=>v.map(Math.round)),8);af('do Frenesi','s','u:as','fvida elixir',L8(4,6,1,1),7);af('do Cântico','s','u:cs','fmana elixir',L8(4,6,1,1),7);af('do Abrigo','s','u:resA','fvida fmana elixir',L8(8,12,2,3),8);af('da Sanguessuga','s','u:leech','fvida elixir',L8(.3,.5,.1,.1),6);af('da Fúria','s','u:dmgP','fmana elixir',L8(10,16,4,5),7);FL1.add('u:leech');

/* c = [cor da peça, cor do brilho] · w = peso (baixo = mais raro) · vz = só do Arauto do Vazio */
const UC={u1:['#7a9a9a','#5ad8c8'],u2:['#a8a8b8','#b0d0ff'],u3:['#e8e0c8','#8cff6a'],u4:['#8a6a3a','#d8b060'],u5:['#5a1420','#ff3a4a'],u6:['#a03a2a','#8cff5a'],u7:['#e8b534','#ff7a2a'],u8:['#d8b84a','#c0a0ff'],u9:['#d8a02a','#ffd84a'],u10:['#5a6a2a','#a0e04a'],u11:['#8a9ab8','#ffe45a'],u12:['#4a2a5a','#ff4a6a'],u13:['#3a2a5a','#ffb84a'],u14:['#8ab8d8','#d8f4ff'],u15:['#c8d4e8','#ffe45a'],u16:['#8a2a1a','#ff8a2a'],u17:['#5a5054','#ff6a1a'],u18:['#6a4a3a','#e8e0c8'],u19:['#a8b8d0','#d8e8ff'],u20:['#e8d8a0','#8fd0ff'],u21:['#3a2458','#c06aff'],u22:['#5a3a8a','#d88aff'],u23:['#6a1a3a','#ff5a8a'],u24:['#b8a890','#fff0c0']};
for(const u of UQ)u.c=UC[u.id];
const uq=(id,n,b,il,c,m,f,o)=>UQ.push(Object.assign({id,n,b,il,c:c.split(' ').map(x=>'#'+x),m,f},o||{}));
/* --- armas --- */
uq('v1','Espinho de Ferrugem','espada1',8,'a85a2a e04a3a',[['wP',50,70],['wAs',10,15],['bleedC',25,35],['physP',15,25]],'Um arranhão. É só preciso um arranhão.');
uq('v2','Duelista Cego','espada4',36,'d8d8e8 a0c0ff',[['wP',110,140],['wCr',50,70],['fxLuck',1,1],['critM',15,25]],'Nunca viu o adversário. Nunca precisou.');
uq('v3','Soneto de Inverno','espada6',58,'a8dcf4 e0faff',[['wP',100,130],['wC',55,75],['wCr',30,40],['fxCritNova',60,80]],'Cada verso cai como neve. Cada rima mata.',{w:5});
uq('v4','Fio do Infinito','espada7',72,'2a2a4a 8a9aff',[['wP',200,250],['wAs',10,15],['aoe',12,18],['life',80,100],['stun',30,50]],'Forjada onde as estrelas vêm morrer.',{w:3});
uq('v5','Trovejante','maca5',48,'8a9ab0 fff27a',[['wP',90,120],['wL',35,50],['str',30,40],['fxHitArc',30,40]],'O céu responde sempre que ela fala.',{w:5});
uq('v6','Cetro do Rei Afogado','maca3',26,'3a7a8a 7ae8ff',[['wP',90,120],['k_gelo',1,1],['coldP',30,45],['lok',6,10]],'Reina ainda, lá em baixo, sobre quem não voltou.');
uq('v7','Ladra de Almas','machadao4',37,'5a3a6a c57aff',[['wP',120,150],['fxCull',10,12],['lok',15,25],['mok',5,8]],'Não corta a carne. Corta o que está por trás.');
uq('v8','Taça de Sangue','machadao2',16,'9a2a2a ff5a5a',[['wP',75,100],['leech',.8,1.2],['life',30,45]],'Bebe primeiro. Pergunta depois.');
uq('v9','Veredicto Final','machadao7',70,'e8d090 fff0b0',[['wP',190,240],['fxCull',14,16],['critM',35,45],['moreM',10,14]],'Não há recurso.',{w:4});
uq('v10','Passo do Gigante','martelo3',25,'8a7a60 d8b070',[['wP',170,210],['wAs',-25,-20],['aoe',18,24],['stun',50,70]],'Devagar. Mas chega sempre.');
uq('v11','Fome da Terra','martelo7',70,'6a4a2a ffb03a',[['wP',160,200],['aoe',22,28],['fxLifeDmg',45,45],['life',100,130]],'A terra come tudo. Só lhe falta quem sirva.',{w:4});
uq('v12','Lira da Viúva','arco2',16,'2a2a34 e0607a',[['wP',60,85],['proj',1,1],['critM',20,30],['wAs',8,12]],'Três cordas, três maridos.');
uq('v13','Chuva de Penas','arco3',25,'e8e4d8 ffffff',[['wAs',70,85],['moreA',-20,-20],['ms',8,12],['lok',5,9]],'Leve como uma pena. Mil penas por minuto.');
uq('v14','Fenda Voltaica','arco5',46,'4a3a8a ffe45a',[['wP',60,80],['wL',50,70],['gX',12,18],['shockE',50,70]],'O raio abriu a porta. Outra coisa entrou.');
uq('v15','Sopro do Norte','arco6',58,'b8d8e8 8fe8ff',[['wP',80,110],['wC',50,70],['wL',50,70],['rar',25,40],['wAs',12,18]],'O frio traz presentes a quem lhe sobrevive.',{w:6});
uq('v16','Cuspidor','besta1',8,'6a5a4a ff7a2a',[['wP',65,90],['wF',6,9],['ignC',25,35],['fireP',20,30]],'Mal-educado e bem apontado.');
uq('v17','Língua de Dragão','besta4',36,'a02a1a ffb02a',[['wP',110,140],['k_fogo',1,1],['ignC',30,40],['aoe',12,16]],'Já só sabe dizer uma palavra.');
uq('v18','Última Palavra','besta7',70,'3a3a42 ff4a4a',[['wP',180,220],['pierce',3,3],['critM',45,60],['wCr',30,40]],'Ninguém respondeu.',{w:4});
uq('v19','Raminho Verde','varinha0',2,'6a8a3a 8cff6a',[['spP',20,30],['gemS',1,1],['regen',2,4],['mana',15,20]],'Ainda cresce, se a regares.');
uq('v20','Dedo Acusador','varinha4',36,'d8c8a8 ff6a6a',[['spP',70,95],['crit',50,70],['fxLuck',1,1],['critM',15,25]],'Foi ele. Foi ele. E ele também.');
uq('v21','Ponta do Abismo','varinha6',58,'2a1a3a b04aff',[['spP',100,135],['gX',18,24],['gemS',2,2],['cs',10,15]],'Aponta-a para baixo e ouve.',{w:6});
uq('v22','Centelha Primordial','varinha7',72,'e8e0ff fff27a',[['spP',130,170],['gemS',3,3],['lightP',40,60],['fxHitArc',18,25]],'A primeira luz ainda não se apagou.',{w:4});
uq('v23','Bordão do Pastor','cajado1',8,'8a7a5a d8ffb0',[['spP',40,60],['minN',1,1],['minP',35,50],['regen',3,5]],'O rebanho dele nunca dorme.');
uq('v24','Pira','cajado3',27,'5a2a1a ff8a1a',[['spP',70,95],['fireP',45,60],['ignC',30,40],['fxTrail',1,1]],'O caminho faz-se ardendo.');
uq('v25','Coluna do Firmamento','cajado7',72,'c8d8f8 ffffff',[['spP',150,190],['gemS',3,3],['cs',18,24],['fxEcho',15,20]],'Segura o céu. Larga-o quando quiseres.',{w:3});
/* --- elmos --- */
uq('v26','Aro do Viajante','elev0',2,'e8c04a ffe48a',[['resA',22,30],['rar',8,12],['life',10,15]],'Não protege a cabeça. Protege o resto.');
uq('v27','Rosto do Abismo','elar4',36,'1a1a22 ff3a3a',[['dP',80,110],['addPh',9,13],['critM',55,75],['dr',-12,-12]],'Olhou de volta e ficou com a cara dele.');
uq('v28','Focinho de Ratazana','elev3',26,'6a5a50 ffb0b0',[['dP',50,80],['as',10,14],['crit',50,65],['ms',6,8],['lifeP',-6,-6]],'Come depressa, morde depressa, foge depressa.');
uq('v29','Uivo da Alcateia','elev5',46,'8a8a98 a8d8ff',[['dP',90,130],['spirit',30,40],['auraE',18,25],['resC',20,30]],'Um chama. Todos ouvem.');
uq('v30','Coroa dos Mil Olhos','eles5',47,'8a6a2a 8cffb0',[['dP',90,120],['fxSpAtk',1,1],['spP',50,70],['crit',30,40]],'Fecha-os todos menos um. Dispara.',{w:6});
uq('v31','Voto de Silêncio','eles7',70,'e8e4f8 9ab0ff',[['dP',130,170],['manaP',18,24],['cs',12,16],['fxMoM',18,24]],'O que não diz pesa mais do que qualquer feitiço.',{w:5});
uq('v32','Elmo do Último Rei','elar7',70,'e8c860 ffb03a',[['dP',140,180],['life',110,140],['resA',16,22],['regenP',1.2,1.8]],'Não havia trono. Ele sentou-se na mesma.',{w:5});
/* --- peitos --- */
uq('v33','Túnica Lisa','pees0',1,'f0ead8 ffffff',[['ms',2,2]],'Sem nada escrito. O resto é contigo.',{so:6,w:4});
uq('v34','Coração do Vulcão','pear6',58,'5a1a10 ff5a1a',[['life',320,420],['fireP',25,40],['resF',25,35]],'Não tem lugar para mais nada.',{nos:1,w:4});
uq('v35','Casca do Trovão','peev4',36,'3a4a7a fff27a',[['dP',70,100],['physT',28,36],['resL',25,35],['life',50,70]],'Quem lhe bate sente cócegas. Depois, sente o resto.');
uq('v36','Dona da Mata','peev6',58,'2a6a3a a0ff8a',[['dP',150,200],['fxEvMs',220,220],['resA',14,18],['life',60,80]],'A floresta abre-lhe caminho.',{w:5});
uq('v37','Manto do Desafio','pees3',26,'4a3a8a 7aa8ff',[['dP',50,80],['mana',50,70],['fxMoM',25,30],['manaR',35,50]],'Dói menos quando é só na cabeça.');
uq('v38','Invólucro Pálido','pees5',50,'d8d0e8 c8b0ff',[['dP',110,150],['fxFull',1,1],['es',40,60],['resL',20,30]],'Nem o veneno lhe encontra a pele.',{w:6});
uq('v39','O Saltimbanco','peev5',46,'a04a6a ffb0d0',[['dP',80,110],['aoe',20,26],['areaP',30,45],['life',60,80],['resA',10,14]],'Senhoras e senhores, afastem-se.');
uq('v40','Couraça da Vingança','pear3',25,'6a6a72 ff6a4a',[['dP',70,100],['thorns',45,70],['life',40,55],['resF',15,25]],'Bate. Vá. Outra vez.');
uq('v41','Sudário do Conquistador','pear7',70,'3a3034 ffcf5a',[['dP',160,210],['lifeP',12,16],['fxLow',30,40],['regenP',1.5,2.2]],'Vestiram-no para o enterrar. Levantou-se.',{w:4});
/* --- luvas --- */
uq('v42','Punho da Tempestade','luev5',46,'4a5a8a ffe45a',[['dP',80,110],['addL',20,30],['as',9,13],['k_raio',1,1]],'Aperto de mão a não repetir.');
uq('v43','Mãos da Geada','lues2',17,'9ac8e0 d8f8ff',[['dP',40,60],['k_gelo',1,1],['coldP',25,35],['gC',8,12]],'Frias por fora. Por dentro também.');
uq('v44','Garras da Virtuosa','luev4',36,'8a4a3a ffd0a0',[['dP',60,90],['crit',40,55],['critM',22,30],['as',7,10],['dex',18,26]],'Toca-a uma vez e já não há mais música.');
uq('v45','Punhos de Pedra','luar3',26,'8a8478 e0d8c0',[['dP',70,100],['meleeP',35,50],['stun',60,90],['addPh',5,8],['as',-6,-6]],'Os dedos não fecham. Nem precisam.');
uq('v46','Dedos do Relojoeiro','lues6',60,'c89a4a ffe8a0',[['dP',100,130],['cdr',18,25],['cs',12,16],['as',10,14]],'Tiquetaque. Já passou.',{w:6});
/* --- botas --- */
uq('v47','Vontade de Andar','boes0',2,'a89878 c8f0ff',[['ms',18,22],['fxNoFrz',1,1],['mana',12,18]],'Descalço ia mais longe do que tu.');
uq('v48','Rasto de Brasa','boar2',17,'6a2a1a ff7a1a',[['dP',40,60],['ms',18,22],['fxTrail',1,1],['resF',22,30]],'É fácil segui-lo. Difícil é voltar.');
uq('v49','Raízes Fundas','boar5',48,'5a4a30 8aa84a',[['dP',80,110],['life',120,150],['fxNoFrz',1,1],['dr',4,6]],'Quem criou raízes não cai.');
uq('v50','Sete Léguas','boev5',46,'c8b080 a0ffd8',[['ms',42,48],['dex',15,25]],'O primeiro passo foi ontem.',{w:6});
uq('v51','Pegadas do Vazio','boes7',72,'2a1a40 b05aff',[['dP',130,170],['ms',26,30],['resX',22,30],['gX',8,12]],'Onde pisa, falta um bocado de mundo.',{w:5});
/* --- cintos --- */
uq('v52','Troféus do Caçador','cin6',60,'6a4a2a ffd84a',[['fxHead',20,20],['life',50,70],['str',25,40],['dex',25,40]],'Cada fivela tinha um nome. Agora são todos dele.',{w:2});
uq('v53','Veias do Alquimista','cin7',74,'3a1a5a 5affd8',[['fxMage',1,1],['str',25,35],['resA',14,20]],'O que lhe corre no sangue não é sangue.',{w:1});
uq('v54','Corda do Enforcado','cin1',9,'a89060 d0d0d0',[['life',25,35],['lok',5,8],['fxLow',20,30]],'Partiu-se. Ele levou-a como recordação.');
uq('v55','Fivela do Ébrio','cin3',27,'8a5a2a ffb04a',[['chgR',35,50],['flask',30,45],['life',35,50]],'Mais uma. Só mais uma.');
uq('v56','Faixa da Lua Nova','cin4',38,'3a3a6a c0c8ff',[['es',40,60],['esP',14,20],['cs',7,10],['manaR',30,45]],'Vê-se melhor quando não está lá.');
/* --- amuletos --- */
uq('v57','Centro do Mundo','amu4',40,'e8d8a0 ffffff',[['atr',45,65],['fxAttr',12,12]],'Tudo gira à volta de quem o traz.',{w:4});
uq('v58','Dente do Pântano','amu1',26,'6a8a4a 8cff5a',[['poisC',25,35],['dot',30,45],['dex',15,25],['resX',10,15]],'Arrancado a algo que ainda o procura.');
uq('v59','Olho da Inocência','amu2',34,'e8e0d0 ff8a3a',[['ignC',18,25],['fireP',35,50],['gF',8,12],['life',30,45]],'Viu tudo arder e não chorou.');
uq('v60','Ecos dos Caídos','amu3',46,'8a8a7a b0ffc8',[['minN',1,1],['minP',50,70],['spirit',15,25],['resA',8,12]],'Respondem todos ao mesmo tempo.');
uq('v61','Pedra do Peregrino','amu0',5,'c8a060 ffe0a0',[['str',10,15],['regen',2,4],['xpP',8,12]],'Gasta de tanto ser esfregada para dar sorte.');
ST.xpP='+{}% de Experiência';
/* --- anéis --- */
uq('v62','Reflexo Partido','ane7',62,'d8e8f0 ffffff',[['fxMirror',1,1]],'Do outro lado, alguém usa o mesmo anel.',{w:2});
uq('v63','Aposta do Avarento','ane6',30,'e8b534 fff0a0',[['rar',-10,40],['resF',-20,45],['resC',-20,45],['resL',-20,45],['life',0,60]],'Às vezes ganhas. Ele ganha sempre.');
uq('v64','Febre do Matador','ane0',12,'8a2a2a ff5a4a',[['fxFrenzy',8,8],['lok',3,6],['life',12,20]],'A mão treme-lhe. De vontade.');
uq('v65','Laço dos Gémeos','ane2',28,'5a8ac8 ffe45a',[['coldP',22,32],['lightP',22,32],['gC',5,8],['gL',5,8]],'Um queima de frio, o outro brilha de raiva.');
uq('v66','Brasa Viva','ane1',20,'c03a1a ff9a3a',[['fireP',22,32],['gF',6,9],['ignC',10,15],['regen',4,7]],'Nunca arrefeceu. Nunca vai arrefecer.');
uq('v67','Anel do Homem Comum','ane0',35,'a8a090 e8dcc0',[['dmgP',22,30],['life',30,42],['resA',10,14],['rar',12,18],['atr',8,12]],'Não tem nada de especial. É esse o truque.');
/* --- mão secundária --- */
uq('v68','Égide da Aurora','esc6',58,'f0d890 fff0c0',[['dP',110,150],['block',9,13],['fxBlockLife',4,6],['resA',12,16]],'Cada golpe acende-a um pouco mais.',{w:5});
uq('v69','Porta do Templo','esc3',26,'8a7a5a ffc86a',[['dP',80,110],['block',8,10],['thorns',35,55],['life',40,55]],'Arrancaram a porta. O templo ficou aberto. A culpa é tua.');
uq('v70','Prisma Quebrado','foc2',17,'c8d8f0 ffb0ff',[['spirit',18,25],['spP',20,30],['gF',4,6],['gC',4,6],['gL',4,6]],'Uma luz entra. Saem três.');
uq('v71','Caveira Faladora','foc6',58,'e8e0c8 8cff8a',[['dP',80,110],['minN',2,2],['minP',60,85],['spirit',15,20]],'Não se cala. Pelo menos os outros obedecem-lhe.',{w:6});
uq('v72','Aljava Sem Fundo','alj4',38,'5a3a2a ffd8a0',[['proj',1,1],['projP',30,45],['life',35,50]],'Mete a mão. Há sempre mais uma.',{w:6});
uq('v73','Penas de Corvo','alj1',9,'2a2a3a a0a0ff',[['addPh',2,3],['chain',1,1],['ms',4,6]],'As flechas sabem voltar para casa.');
uq('v74','Espinho Negro','alj6',58,'1a2a1a 6aff4a',[['gX',12,16],['poisC',30,45],['crit',35,50],['as',8,11]],'Mil anos a fermentar no mesmo veneno.',{w:6});
/* --- frascos de vida e mana --- */
uq('fr1','Sangue dos Primeiros','fv2',17,'c01a1a ff8a7a',[['f_rec',10,20],['f_full',1,1]],'Beberam-no em guerra. Acabaram de pé.');
uq('fr2','Lágrima da Fénix','fv4',36,'ff7a2a ffe48a',[['f_ins',100,100],['f_rec',-15,-15],['u:dr',10,14]],'Chora uma vez em cada morte.');
uq('fr3','Cálice da Carniceira','fv5',46,'7a0a2a ff4a6a',[['f_rec',20,30],['u:leech',1.2,1.8],['u:dmgP',30,45]],'Não perguntes de quem é.');
uq('fr4','Mel de Tasca','fv0',2,'e0a02a ffd86a',[['f_chg',40,60],['f_rec',15,25],['u:ms',8,12]],'Cura tudo menos a ressaca.');
uq('fr5','Sonho Engarrafado','fm3',26,'6a6af0 e0d8ff',[['f_rec',-20,-20],['u:fxFree',1,1]],'Enquanto dormes, nada custa.',{w:6});
uq('fr6','Tinta do Louco','fm5',46,'2a1a5a c86aff',[['f_rec',20,30],['u:moreS',16,22],['u:moreA',16,22],['u:resX',-15,-15]],'Escreve-se bem com isto. Vive-se mal.');
uq('fr7','Orvalho da Manhã','fm1',9,'a0e8d8 ffffff',[['f_chg',30,45],['f_ins',40,60],['u:regenP',1,2]],'Só se apanha acordado.');
/* --- elixires --- */
uq('e1','Sol Poente','el_rubi2',58,'ff6a1a ffe06a',[['u:proj',2,2],['u:aoe',15,20]],'O último raio é o que queima mais.',{w:4});
uq('e2','Rancor de Inverno','el_safira2',58,'4ac8f0 e8fbff',[['u:gC',14,20],['u:physT',20,30]],'Serve-se como a vingança.',{w:4});
uq('e3','Jura da Rainha','el_ametista1',30,'8a2ab0 ff8aff',[['u:gX',12,16],['u:leech',.6,1]],'Prometeu tudo. Só cumpriu o veneno.');
uq('e4','Rugido Preso','el_granito1',30,'c89a4a ffd84a',[['u:moreM',20,28],['u:stun',50,80]],'Tira a rolha e tapa os ouvidos.');
uq('e5','Fé em Vidro','el_diamante2',64,'fff4c8 ffffff',[['u:crit',40,60],['u:regenP',3,5],['u:fxLuck',1,1]],'Acredita, e bebe depressa.',{w:3});
uq('e6','Receita do Boticário','el_granito0',9,'7a9a6a c8ffa0',[['u:block',12,18],['f_dur',20,30]],'Duas partes de casca, uma de teimosia.');
uq('e7','Destilado do Adivinho','el_topazio1',34,'e8c84a fff8c0',[['u:rar',45,65],['u:resA',8,12]],'Vês o ouro antes de ele cair.');
uq('e8','Relâmpago em Garrafa','el_mercurio1',30,'d8f0ff ffe45a',[['u:as',10,14],['u:cs',10,14],['u:fxHitArc',12,18]],'Segura com as duas mãos. Largar já não dá.');
uq('e9','Engole-Cinzas','el_enxofre2',60,'5a5054 ff7a2a',[['u:fxExpl',25,35],['u:lifeP',6,9],['f_chg',20,30]],'Sabe a casa queimada.',{w:4});
uq('e10','Primeira Gota','el_ametista2',74,'c8a8ff ffffff',[['u:dr',16,20],['f_dur',15,25]],'Antes do mundo, já havia sede.',{w:2});
uq('e11','Seiva do Carvalho Velho','el_jade1',30,'4a8a3a d8ff9a',[['u:pen',9,13],['u:resA',10,14]],'Cem invernos de paciência.');
uq('e12','Suor de Ladrão','el_mercurio0',5,'9aa8a0 d8ffe8',[['u:fxDodge',6,9],['f_chg',30,40]],'Escorrega de qualquer mão.');
const UQM=Object.fromEntries(UQ.map(u=>[u.id,u])),uOf=it=>it&&it.u?UQM[it.u]:null;
/* de onde vem cada Único: chefes da campanha (até ao nível 50) ou Mapas */
UQ.forEach(u=>{const i=+u.id.slice(1);if(u.id[0]==='u'&&i<=16)u.src=i-1});
{const cnt=DUNG.map((_,i)=>UQ.filter(u=>u.src===i).length);UQ.filter(u=>u.src==null&&u.il<=50&&!u.vz).sort((a,b)=>a.il-b.il).forEach(u=>{let b=0,bv=1e9;DUNG.forEach((d,i)=>{const df=d.l-u.il;if(df<-9||df>4)return;const v=cnt[i]*2+Math.abs(df)*.7;if(v<bv){bv=v;b=i}});u.src=b;cnt[b]++})}
const uMap=u=>clamp(Math.ceil((u.il-49)/2),1,15);
const uSrc=u=>u.vz?'O Arauto do Vazio':u.src!=null?DUNG[u.src].n+' · '+BOSS[DUNG[u.src].boss].n:'Atlas, com Pedras-Guia de nível '+uMap(u)+' ou mais';
const uPick=L=>wpick(L,u=>u.w||10);
