'use strict';
/* ===== ATLAS: O MUNDO =====
   Um mundo sem fim de sítios ligados por caminhos. Tudo sai da semente (A.wd.s): só se grava o que já foi vencido (f)
   e as Tábuas postas nas Torres (tw). Cada sítio está numa casa (i,j); o Refúgio é (0,0).
   Tipos: n normal · torre · cid cidadela · merc mercador · tes tesouro · corr corrompido · ref refúgio */
const REG=[['Matas Velhas','#3f5c2e','#4f7038',['bosque','pantano','selva','jardim','cripta']],['Areais','#b0905a','#c2a268',['dunas','tumulo','cidadela','minas','praia']],['Neves Altas','#b4c4ce','#d2dee6',['gelo','fortaleza','muralha','vidro','ossario']],['Terras Queimadas','#4a3a38','#5c4640',['forja','trono','porto','minas','coracao']],['Ruínas','#6a645a','#7a7468',['cripta','solar','catedral','esgoto','ossario','templo']],['Costa Cinzenta','#8a8468','#9a9476',['praia','costaM','porto','esgoto','cidadela']],['Chagas','#46325e','#583e74',['vazio','templo','coracao','vidro','ossario']]];
const CIDS=[['Cidadela de Ferro','querubim','muralha','#b8c8e8'],['Cidadela de Cinza','soberano','trono','#ff9a4a'],['Cidadela de Sangue','primeiro','coracao','#ff5068']];
const MEI={fenda:['Fenda','#c57aff'],ritual:['Ritual','#ff5a5a'],delirio:['Delírio','#e8eefc'],abismo:['Abismo','#8cff8a'],essencia:['Essência','#8fe0ff'],exped:['Expedição','#5ab8ff'],cofre:['Emboscada','#ffd84a']};
const TPN={n:'',torre:'Torre Perdida',cid:'Cidadela',merc:'Mercador Perdido',tes:'Câmara do Tesouro',corr:'Sítio Corrompido',ref:'Refúgio'};
/* Tábuas: efeito nos sítios à volta da Torre; as de mecânica põem-na em n sítios */
const TBK={rar:['Raridade','+{v}% de Raridade',10,24,'#ffd24a'],pk:['Horda','+{v}% de grupos de monstros',6,14,'#ff7a5a'],rr:['Raros','+{v}% de monstros Raros',15,35,'#ffe45a'],xp:['Saber','+{v}% de XP',8,18,'#8cb4ff'],ouro:['Ouro','+{v}% de Ouro',20,50,'#f2c234'],orbe:['Orbes','+{v}% de Orbes',10,25,'#e8c890'],mapa:['Caminhos','+{v}% de Pedras-Guia',15,35,'#c8b890'],boss:['Tiranos','Chefes largam +{v} item',1,1,'#ff9a4a'],
 fenda:['Fenda','{v} sítios ganham uma Fenda',3,6,'#c57aff',1],ritual:['Ritual','{v} sítios ganham um Ritual',3,6,'#ff5a5a',1],delirio:['Delírio','{v} sítios ganham um Delírio',3,6,'#e8eefc',1],abismo:['Abismo','{v} sítios ganham um Abismo',3,6,'#8cff8a',1],essencia:['Essência','{v} sítios ganham uma Essência',3,6,'#8fe0ff',1],exped:['Expedição','{v} sítios ganham uma Expedição',3,6,'#5ab8ff',1],cofre:['Emboscada','{v} sítios ganham um cofre',3,6,'#ffd84a',1]};
const TRAIO=3.3,TMAX=3,TABMAX=60;
const wK=(i,j)=>i+','+j;let WNC=new Map(),WNS=null;
const wH=(i,j,k)=>hash(i*73+k*911+(A.wd.s%9973),j*97+k*131+(A.wd.s/9973|0)*3);
/* região: a da semente mais próxima, com uma por cada bloco de 5 casas */
function wReg(x,y){let b=null,B=Math.floor(x/5),C=Math.floor(y/5);for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const i=B+a,j=C+c,X=(i+.15+.7*wH(i,j,61))*5,Y=(j+.15+.7*wH(i,j,62))*5,d=(X-x)**2+(Y-y)**2;if(!b||d<b.d)b={d,i,j}}return b.i===0&&b.j===0?0:Math.floor(wH(b.i,b.j,63)*REG.length)}
const wBloco=(i,j,n,k)=>{const a=Math.floor(i/n),b=Math.floor(j/n);return[a*n+Math.floor(wH(a,b,k)*n),b*n+Math.floor(wH(a,b,k+1)*n),a,b]};
function wN(i,j){if(WNS!==A.wd.s){WNS=A.wd.s;WNC=new Map()}const k=wK(i,j);let n=WNC.get(k);if(n)return n;const d=Math.hypot(i,j),h=q=>wH(i,j,q);n={i,j,k,d,x:i+(i||j?(h(1)-.5)*.62:0),y:j+(i||j?(h(2)-.5)*.62:0),tp:'n',min:clamp(1+Math.floor((d-1)/1.9),1,15),ex:Math.max(0,d-29)*.03};
 if(!i&&!j)n.tp='ref';else{const c=wBloco(i,j,9,21),t=wBloco(i,j,4,23),e=h(25);if(d>=8&&c[0]===i&&c[1]===j)n.tp='cid';else if(d>1.6&&t[0]===i&&t[1]===j)n.tp='torre';else if(d>1.6)n.tp=e<.035?'merc':e<.075?'tes':e<.14&&d>4?'corr':'n'}
 n.r=wReg(n.x,n.y);const R=REG[n.r][3];n.b=R[Math.floor(h(3)*R.length)];const bs=Object.keys(BOSS).filter(q=>!BOSS[q].pin&&!['vazio','guardiao','soberano','primeiro'].includes(q));n.boss=bs[Math.floor(h(4)*bs.length)];const ms=Object.keys(MOB).filter(q=>!MOB[q].ex);n.ms=[];for(let q=0;n.ms.length<4&&q<20;q++){const m=ms[Math.floor(h(30+q)*ms.length)];if(!n.ms.includes(m))n.ms.push(m)}
 n.mec=[];for(const[m,p]of[['fenda',.17],['ritual',.14],['delirio',.11],['abismo',.12],['essencia',.15],['exped',.09],['cofre',.12]])if(h(50+n.mec.length*7+m.length+m.charCodeAt(0))<p&&n.mec.length<3)n.mec.push(m);
 n.n=n.tp==='ref'?'Refúgio':MAPN[n.b];if(n.tp==='cid'){const q=CIDS[Math.floor(h(26)*3)];n.n=q[0];n.boss=q[1];n.b=q[2];n.c=q[3];n.min=Math.max(n.min,6);n.mec=[]}else if(n.tp==='torre')n.n='Torre d'+['o Vigia','a Bruma','o Corvo','os Ventos','o Sal','a Lua'][Math.floor(h(27)*6)];else if(n.tp==='merc'){n.n=TPN.merc;n.mec=[]}else if(n.tp==='tes')n.mec=['cofre','cofre','cofre'];
 WNC.set(k,n);return n}
const wDe=k=>{const[a,b]=k.split(',');return wN(+a,+b)};
/* caminhos: cada sítio liga-se a um mais perto do centro (nunca há sítios soltos) e às vezes a mais um */
function wPai(i,j){if(!i&&!j)return null;if(!i)return wK(0,j-Math.sign(j));if(!j)return wK(i-Math.sign(i),0);return wH(i,j,11)<Math.abs(i)/(Math.abs(i)+Math.abs(j))?wK(i-Math.sign(i),j):wK(i,j-Math.sign(j))}
const wLig=(a,b,c,d)=>wPai(a,b)===wK(c,d)||wPai(c,d)===wK(a,b)||(a+b<c+d?wH(a,b,c>a?13:14):wH(c,d,a>c?13:14))<.3;
const wViz=(i,j)=>[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>wLig(i,j,i+a,j+b)).map(([a,b])=>wK(i+a,j+b));
/* ---------- progresso ---------- */
let wVer=0,wVC=null;const wFeito=k=>k==='0,0'||!!A.wd.f[k];
function wIni(){if(A.wd&&A.wd.f&&A.wd.s)return false;A.wd={s:1+Math.floor(Math.random()*9e7),f:{},tw:{},u:'0,0',v:0};wVer++;
 /* quem já jogava Mapas começa com um pedaço do mundo aberto */
 let n=Math.min(12,A.st.m||0),u='0,0';while(n-->0){const L=[...wAb()].map(wDe).filter(q=>['n','tes'].includes(q.tp)).sort((a,b)=>a.d-b.d);const q=L[Math.floor(Math.random()*Math.min(3,L.length))];if(!q)break;A.wd.f[q.k]=1;u=q.k;wVer++}A.wd.u=u;return true}
/* o que se vê e o que se pode abrir */
function wCalc(){if(wVC&&wVC.v===wVer&&wVC.s===A.wd.s)return wVC;const vis=new Set(),ab=new Set(),F=['0,0',...Object.keys(A.wd.f)];for(const k of F){const n=wDe(k),r=n.tp==='torre'?5:2.3,q=Math.ceil(r);for(let a=-q;a<=q;a++)for(let b=-q;b<=q;b++)if(a*a+b*b<=r*r)vis.add(wK(n.i+a,n.j+b));for(const z of wViz(n.i,n.j))if(!wFeito(z))ab.add(z)}return wVC={v:wVer,s:A.wd.s,vis,ab,F}}
const wAb=()=>wCalc().ab,wPode=k=>wAb().has(k),wMin=()=>Math.min(15,...[...wAb()].map(k=>wDe(k).min));
/* efeitos das Torres sobre um sítio */
function wEf(n){const o={},mec=[],T=[];for(const k in A.wd.tw){const t=wDe(k);if(Math.hypot(t.x-n.x,t.y-n.y)>TRAIO)continue;for(const b of A.wd.tw[k])for(const[q,v]of b.e){if(TBK[q][5]){if(b.on&&b.on[q]&&b.on[q].includes(n.k)&&!mec.includes(q))mec.push(q)}else o[q]=(o[q]||0)+v;}T.push(k)}return{o,mec,T}}
const wMec=n=>{const e=wEf(n);return[...n.mec,...e.mec.filter(m=>!n.mec.includes(m))]};
const wMais=n=>n.tp==='cid'?{hp:.7,dm:.3,boss:.6,rar:60}:n.tp==='corr'?{hp:.45,dm:.2,pk:.15,rar:70}:n.tp==='tes'?{rar:25}:{};
/* definição da dungeon para um sítio com uma Pedra-Guia */
function wDef(n,m){const e=wEf(n),o={...wMais(n)},at={...e.o};if(n.ex){o.hp=(o.hp||0)+n.ex;o.dm=(o.dm||0)+n.ex*.6;o.rar=(o.rar||0)+Math.round(n.ex*60)}if(n.tp==='tes')at.ouro=(at.ouro||0)+100;return{id:null,no:n.k,n:n.n+' · Nv. '+m.t,l:mapLvl(m.t),b:n.b,m:n.ms,boss:n.boss,mec:wMec(n),at,o,cid:n.tp==='cid'?1:0}}
const wPedras=n=>A.maps.filter(m=>m.t>=n.min);
/* a melhor sugestão: a mais fraca que chega, para não gastar as boas; com nível alvo, a mais próxima dele */
const wEscolhe=(n,t)=>wPedras(n).sort((a,b)=>t?Math.abs(a.t-t)-Math.abs(b.t-t)||b.r-a.r:a.t-b.t||b.r-a.r)[0]||null;
const pdNv=()=>A.wd?wMin():1,pdPr=()=>Math.round(500*Math.pow(pdNv(),1.35)/50)*50;
/* ---------- Tábuas ---------- */
function mkTab(r){r=r||(Math.random()<.3?2:1);const ks=Object.keys(TBK),e=[],n=r;while(e.length<n){const k=pick(ks);if(e.some(x=>x[0]===k))continue;e.push([k,ri(TBK[k][2],TBK[k][3])])}return{id:newId(),r,e}}
const tabN=t=>'Tábua '+(t.e.length>1?'Dupla':'d'+({ouro:'o ',orbe:'as ',pk:'a ',rr:'os ',mapa:'os ',boss:'os ',ritual:'o ',delirio:'o ',abismo:'o ',xp:'o '}[t.e[0][0]]||'a ')+TBK[t.e[0][0]][0]),tabL=t=>t.e.map(([k,v])=>TBK[k][1].replace('{v}',v));
const dTab=t=>{if(A.tab.length>=TABMAX)return false;A.tab.push(t);return true};
function wPoe(k,id){const n=wDe(k),L=A.wd.tw[k]||[],i=A.tab.findIndex(t=>t.id===id);if(n.tp!=='torre'||!wFeito(k)||L.length>=TMAX||i<0)return false;const t=A.tab.splice(i,1)[0];t.on={};for(const[q,v]of t.e)if(TBK[q][5]){const C=[];for(let a=-4;a<5;a++)for(let b=-4;b<5;b++){const m=wN(n.i+a,n.j+b);if(!wFeito(m.k)&&!['merc','cid','ref'].includes(m.tp)&&Math.hypot(m.x-n.x,m.y-n.y)<=TRAIO&&!wMec(m).includes(q))C.push(m.k)}t.on[q]=C.sort(()=>Math.random()-.5).slice(0,v)}L.push(t);A.wd.tw[k]=L;wVer++;return t}
/* ---------- fim de um sítio ---------- */
function wVence(k,R){const n=wDe(k);if(wFeito(k))return;A.wd.f[k]=1;A.wd.u=k;wVer++;const g=[];cnt('w');A.st.wd=Math.max(A.st.wd||0,Math.floor(n.d));
 if(n.tp==='torre'){cnt('wt');g.push('Torre conquistada: vês mais longe e podes pôr Tábuas');const t=mkTab(1);if(dTab(t))g.push(tabN(t))}
 else if(n.tp==='cid'){cnt('wc');A.key++;g.push('+1 Fragmento do Vazio','Cidadela tomada');const t=mkTab(2);if(dTab(t))g.push(tabN(t))}
 else if(n.tp==='tes'){A.orb.exal=(A.orb.exal||0)+1;g.push('+1 '+ORB.exal.n)}else if(n.tp==='corr'){A.orb.corr=(A.orb.corr||0)+2;g.push('+2 '+ORB.corr.n);if(Math.random()<.5){const t=mkTab();if(dTab(t))g.push(tabN(t))}}
 else if(Math.random()<.2){const t=mkTab();if(dTab(t))g.push(tabN(t))}
 R.gift.push(...g)}
/* próximo sítio quando o jogo repete sozinho: o mais perto do último, sem Cidadelas nem Corrompidos */
function wSeg(t){const u=wDe(A.wd.u),L=[...wAb()].map(wDe).filter(n=>!['cid','corr','merc'].includes(n.tp)&&n.min<=t).sort((a,b)=>(a.tp==='torre'?-1:0)-(b.tp==='torre'?-1:0)||Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y));for(const n of L){const m=wEscolhe(n,t);if(m&&m.t<=t)return{w:n.k,m}}return null}
/* ---------- mercador perdido: quatro ofertas, uma visita ---------- */
function wLoja(k){if(A.wd.lj&&A.wd.lj.k===k)return A.wd.lj;const n=wDe(k),t=Math.min(15,n.min+1),p=1+n.min*.22,L=[{k:'tab',v:mkTab(1),p:Math.round(1800*p)},{k:'tab',v:mkTab(2),p:Math.round(4200*p)},{k:'map',v:mkMap(t),p:Math.round(900*p)},{k:'orb',v:pick(['exal','caos','regio','anul']),n:2,p:Math.round(2600*p)}];if(Math.random()<.35)L.push({k:'key',p:Math.round(16000*p)});return A.wd.lj={k,L}}
const wLeva=o=>{if(o.k==='tab')return dTab(o.v);if(o.k==='map')A.maps.push(o.v);else if(o.k==='orb')A.orb[o.v]=(A.orb[o.v]||0)+o.n;else A.key++;return true};
/* melhorar Pedras-Guia com orbes */
const pdOrb={alq:m=>m.r===0,caos:m=>m.r>0,exal:m=>m.r===2&&m.m.length<6};
function pdMelhora(m,o){if(!pdOrb[o]||!pdOrb[o](m)||!(A.orb[o]>0))return false;A.orb[o]--;const novo=(n,f=[])=>{const L=[...WMOD].filter(w=>!f.some(q=>q[0]===w.k)).sort(()=>Math.random()-.5).slice(0,n);return[...f,...L.map(k=>[k.k,ri(k.v[0],k.v[1])])]};if(o==='alq'){m.r=2;m.m=novo(ri(3,5))}else if(o==='caos')m.m=novo(m.r===2?ri(3,5):ri(1,2));else m.m=novo(1,m.m);return true}
CHL.push(['w10','Pé na Estrada','Vence 10 sítios do Atlas',()=>A.st.w||0,10,{o:['alq',6]}],['w100','Terra Conhecida','Vence 100 sítios do Atlas',()=>A.st.w||0,100,{o:['divino',4]}],['wt5','Do Alto','Conquista 5 Torres',()=>A.st.wt||0,5,{o:['exal',4]}],['wc3','Cerco Final','Toma 3 Cidadelas',()=>A.st.wc||0,3,{o:['divino',6]}],['wd20','Longe de Casa','Chega a 20 passos do Refúgio',()=>A.st.wd||0,20,{o:['exal',6]}]);
