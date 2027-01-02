'use strict';
/* ===== CONTAS: árvore, itens, atributos, dano ===== */
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const wpick=(a,w)=>{let s=0;for(const x of a)s+=w(x);let r=Math.random()*s;for(const x of a){r-=w(x);if(r<=0)return x}return a[a.length-1]};
const WD=l=>(6+1.9*l)*Math.pow(1.025,l);      // dano médio de uma arma de nível l
const MHP=l=>(13+5.2*l)*Math.pow(1.07,l)*(1+Math.max(0,l-55)*.024);     // vida de um monstro normal
const MDM=l=>(4.7+1.95*l)*Math.pow(1.031,l);     // dano de um monstro normal
const XPM=l=>(8+3*l)*Math.pow(1.03,l);
const XPN=l=>Math.round(XPM(l)*(18+4*l+(l>8?(l-8)*6:0)+(l>50?(l-50)*30:0)+(l>75?Math.pow(1.17,l-75)*70:0)));
const MAXL=100;

/* ---------- árvore de passivas ---------- */
const TC={ // 16 grupos por classe: [atributo pequeno, nome do notável, bónus do notável]
 guerreiro:[
  [{lifeP:3},'Sangue Espesso',{lifeP:8,str:10}],[{meleeP:10},'Braço Forte',{meleeP:25,stun:20}],[{arP:12},'Pele Curtida',{arP:30,resA:5}],[{physP:10},'Ferreiro de Guerra',{physP:28}],
  [{aoe:4},'Passo Pesado',{aoe:12,areaP:20}],[{block:1},'Muro Vivo',{block:6,arP:20}],[{regenP:.2},'Recuperar o Fôlego',{regenP:.9,lifeP:4}],[{as:3},'Ritmo de Batalha',{as:9}],
  [{fireP:10},'Forja Interior',{fireP:30,ignC:15}],[{atkP:10},'Mestre de Armas',{atkP:28,as:4}],[{lifeP:4},'Coração de Urso',{lifeP:12}],[{stun:15},'Demolidor',{stun:50,meleeP:25}],
  [{critM:6},'Golpe Cruel',{critM:24,physP:20}],[{leech:.15},'Banquete de Guerra',{leech:.7,atkP:15}],[{arP:15},'Fortaleza Andante',{arP:45,dr:3}],[{physP:12},'Quebra-Ossos',{physP:35,bleedC:15}]],
 arqueira:[
  [{projP:10},'Pontaria',{projP:24,dex:10}],[{evP:12},'Pés Leves',{evP:30,ms:4}],[{as:3},'Dedos Rápidos',{as:9}],[{crit:12},'Olho Treinado',{crit:35}],
  [{lifeP:3},'Vida na Mata',{lifeP:8,evP:15}],[{chaosP:10},'Glândula de Veneno',{chaosP:26,poisC:15}],[{ms:2},'Corredora',{ms:8,evP:15}],[{lightP:10},'Céu Carregado',{lightP:30,shockE:15}],
  [{projP:12},'Flechas Pesadas',{projP:32,pierce:1}],[{critM:6},'Ponto Vital',{critM:26}],[{dot:10},'Agonia Lenta',{dot:34,poisC:10}],[{atkP:10},'Caçadora Nata',{atkP:28,as:4}],
  [{coldP:10},'Geada Matinal',{coldP:30,ail:20}],[{evP:15},'Sombra na Folhagem',{evP:45,fxDodge:3}],[{crit:15},'Instinto Assassino',{crit:42,critM:12}],[{lifeP:4},'Sobrevivente',{lifeP:11,resA:5}]],
 feiticeira:[
  [{spP:10},'Primeiras Letras',{spP:24,int:10}],[{esP:12},'Barreira Mental',{esP:30,mana:20}],[{manaP:4},'Poço Fundo',{manaP:12,manaR:25}],[{cs:3},'Língua Solta',{cs:9}],
  [{fireP:10},'Piromante',{fireP:30,ignC:12}],[{coldP:10},'Alma Gelada',{coldP:30,ail:15}],[{lightP:10},'Fio Condutor',{lightP:30,shockE:20}],[{crit:12},'Clarividência',{crit:36}],
  [{minP:12},'Coveira',{minP:36,minN:1}],[{eleP:10},'Tríade',{eleP:26,pen:4}],[{esP:14},'Aura Espessa',{esP:40,resA:5}],[{spirit:4},'Comunhão Silenciosa',{spirit:20}],
  [{critM:6},'Palavra Final',{critM:24,spP:15}],[{chaosP:10},'Pacto Sombrio',{chaosP:32,resX:8}],[{cdr:4},'Tempo Dobrado',{cdr:15,cs:5}],[{aoe:4},'Voz que Ecoa',{aoe:12,spP:20}]]};
const KEY=[['Avatar do Fogo','Todo o teu dano Físico passa a Fogo. +20% de Dano de Fogo.',{k_fogo:1,fireP:20}],['Sangue por Poder','As habilidades gastam Vida em vez de Mana. +25% de Vida.',{fxLife:1,lifeP:25}],['Corpo de Ferro','+100% de Armadura. Não consegues evitar golpes.',{arP:100,k_noEv:1}],
 ['Mão Firme','25% mais dano de Ataque. Nunca fazes críticos.',{moreA:25,fxNoCrit:1}],['Acrobata','18% de hipótese de evitar todo o dano. -40% de Armadura.',{fxDodge:18,arP:-40}],['Tiro Duplo','+1 Projétil. 12% menos dano.',{proj:1,moreA:-12,moreS:-12}],
 ['Peçonha','+60% de dano ao longo do tempo e +25% de envenenar. 15% menos dano direto.',{dot:60,poisC:25,moreA:-15,moreS:-15}],['Inoculação do Caos','O Caos não gasta o Escudo de Energia a dobrar. +60% de Escudo, 35% menos Vida.',{fxFull:1,esP:60,fxHalfLife:35}],['Foco Absoluto','+90% de crítico. 12% menos Vida.',{crit:90,fxHalfLife:12}],
 ['Mestre dos Mortos','+2 Guardiões e +50% do seu dano. 20% menos dano teu.',{minN:2,minP:50,moreA:-20,moreS:-20}],['Mente sobre Matéria','+35% de Mana e +60% de regeneração de Mana.',{manaP:35,manaR:60}],['Resolução Eterna','Sofres 8% menos dano. -10% de Velocidade de Ataque e de Feitiço.',{dr:8,as:-10,cs:-10}]];
const TREE=[],TSTART={};
(()=>{const C=['guerreiro','arqueira','feiticeira'],AT={guerreiro:'str',arqueira:'dex',feiticeira:'int'},an=s=>(150+s*30)*Math.PI/180;
 const add=(r,s,o)=>{const n=Object.assign({i:TREE.length,x:Math.cos(an(s))*r,y:Math.sin(an(s))*r,e:[],m:{}},o);TREE.push(n);return n},link=(a,b)=>{a.e.push(b.i);b.e.push(a.i)};
 const cls=s=>{s=((s%12)+12)%12;return s<=1.5||s>=9.5+.01&&s>=10?'guerreiro':s<6?'arqueira':'feiticeira'};
 const small=(s,h)=>{const c=cls(s);return{m:{[AT[c]]:h?10:6},n:h?'Atributo':'Passagem',c}};
 const R=[230,430,660,900],hub=[];
 for(let q=0;q<4;q++){hub.push([]);for(let s=0;s<12;s++)hub[q].push(add(R[q],s,small(s,1)))}
 for(let q=0;q<3;q++)for(let s=0;s<12;s++){const n=add((R[q]+R[q+1])/2,s,small(s));link(hub[q][s],n);link(n,hub[q+1][s])}
 const mids=[];
 for(let q=0;q<4;q++){mids.push([]);const k=q===0?1:q===1?1:3;for(let s=0;s<12;s++){let p=hub[q][s],mid=null;for(let j=1;j<=k;j++){const n=add(R[q],s+j/(k+1),small(s+j/(k+1)));link(p,n);p=n;if(j===(k+1)/2)mid=n}link(p,hub[q][(s+1)%12]);mids[q].push(mid)}}
 const cnt={};
 for(let q=0;q<4;q++)for(let g=0;g<12;g++){const c=cls(g+.5),i=cnt[c]=(cnt[c]||0),T=TC[c][i];cnt[c]++;const r=R[q],w=q===0?.17:q===1?.12:.075;
   const a=add(r+52,g+.5-w,{m:T[0],n:'Menor',c}),b=add(r+52,g+.5+w,{m:T[0],n:'Menor',c}),d=add(r+94,g+.5-w,{m:T[0],n:'Menor',c}),nt=add(r+112,g+.5+w*.6,{m:T[2],n:T[1],t:1,c});
   link(mids[q][g],a);link(mids[q][g],b);link(a,d);link(d,nt);link(b,nt)}
 for(let s=0;s<12;s++){const n=add(1035,s,{m:KEY[s][2],n:KEY[s][0],d:KEY[s][1],t:2,c:cls(s)});link(hub[3][s],n)}
 C.forEach((c,i)=>{const n=add(105,i*4,{m:{},n:CLS[c].n,t:3,c});TSTART[c]=n.i;link(n,hub[0][i*4]);link(n,hub[0][(i*4+1)%12]);link(n,hub[0][(i*4+11)%12])});
 ['mercenario','monge','bruxa'].forEach((c,i)=>{const s=2+i*4,n=add(105,s,{m:{},n:CLS[c].n,t:3,c});TSTART[c]=n.i;link(n,hub[0][s]);link(n,hub[0][s-1]);link(n,hub[0][(s+1)%12])});
 const sp=TREE.filter(n=>Math.abs(Math.hypot(n.x,n.y)-330)<1);
 for(let s=1;s<12;s+=2){const p=sp.find(n=>Math.hypot(n.x-Math.cos(an(s))*330,n.y-Math.sin(an(s))*330)<2),n=add(372,s+.16,{m:{},n:'Encaixe de Joia',t:4,c:cls(s)});link(p,n)}
 for(let g=0;g<12;g+=2){const n=add(826,g+.5,{m:{},n:'Encaixe de Joia',t:4,c:cls(g+.5)});link(mids[3][g],n)}
 /* classes da terceira leva: sempre no fim, para não mexer nos saves */
 [['duelista',1],['cacadora',5],['sombra',7],['druida',11]].forEach(([c,s])=>{const n=add(152,s,{m:{},n:CLS[c].n,t:3,c});TSTART[c]=n.i;link(n,hub[0][s]);link(n,hub[0][s-1]);link(n,hub[0][(s+1)%12])});
})();
/* passivas por conjunto de armas: H.tw[nó]=1 ou 2; sem marca conta para os dois. Um nó da arma 2 é grátis enquanto houver outro da arma 1 a pagar por ele */
let TWM=0;const twN=(H,w)=>{let n=0;for(const k in H.tw||{})if(H.tw[k]===w)n++;return n},twMax=H=>Math.min(20,Math.floor(H.lv/5)),ptsUsa=H=>{const a=twN(H,1),b=twN(H,2);return H.tree.length-Math.min(a,b)};
const twOwn=(H,w)=>{const s=new Set([TSTART[H.c]]);for(const i of H.tree)if(!H.tw||!H.tw[i]||H.tw[i]===w)s.add(i);return s};
/* quanto custam n nós novos no modo w */
const twCusta=(H,n,w)=>{if(!w)return n;const a=twN(H,w),b=twN(H,3-w);return Math.max(a+n,b)-Math.max(a,b)},twCabe=(H,n,w)=>!w||twN(H,w)+n<=twMax(H);
const allocOK=(H,i,w=TWM)=>!H.tree.includes(i)&&TREE[i].t!==3&&(()=>{const o=twOwn(H,w);return TREE[i].e.some(j=>o.has(j))})();
function treePath(H,to,w=0){const own=twOwn(H,w),tem=new Set(H.tree);if(own.has(to)||tem.has(to))return[];const pv=new Map(),q=[...own];for(const o of own)pv.set(o,-1);
 while(q.length){const a=q.shift();if(a===to){const p=[];let x=a;while(!own.has(x)){p.push(x);x=pv.get(x)}return p.reverse()}for(const b of TREE[a].e)if(!pv.has(b)&&!tem.has(b)&&TREE[b].t!==3&&(TREE[b].t!==2||b===to)){pv.set(b,a);q.push(b)}}return null}
function canRefund(H,i){if(!H.tree.includes(i))return false;const w0=H.tw&&H.tw[i]||0;for(const w of w0?[w0]:[0,1,2]){const s=twOwn(H,w);if(!s.delete(i))continue;const seen=new Set([TSTART[H.c]]),q=[TSTART[H.c]];while(q.length){const a=q.pop();for(const b of TREE[a].e)if(s.has(b)&&!seen.has(b)){seen.add(b);q.push(b)}}if(seen.size!==s.size)return false}return true}
const ptsTotal=H=>H.lv-1+(H.bp||0),ptsFree=H=>ptsTotal(H)-ptsUsa(H),ascFree=H=>(H.ap||0)-H.ascn.length;

/* ---------- itens ---------- */
const slotKey=b=>b.k||b.sl, equipSlots=b=>b.sl==='anel'?['anel1','anel2']:b.sl==='elixir'?['elixir1','elixir2']:[b.sl];
function affOK(a,b){if(a.nw){const k=slotKey(b);return!a.old&&(a.sl.has(k)||b.d&&a.sl.has(k+':'+b.d)||b.w&&a.sl.has(b.f))&&(!a.jk||a.jk.has(b.jk))}if(a.old)return false;if(!a.sl.has(slotKey(b)))return false;if(b.jk)return a.on&&a.on.startsWith('j:')&&a.on.slice(2).split(' ').includes(b.jk);const o=a.on;if(!o||o==='any')return true;
 if(b.sl==='arma'){const g=b.w.g;return o==='wm'?g!=='s':o==='wl'?g==='m':o==='wb'?g==='b':o==='wc'||o==='el'?g==='s':true}
 if(o==='ar'||o==='ev'||o==='es')return b.d?b.d===o:true;if(o==='wb')return b.k==='aljava';if(o==='wm'||o==='wl')return b.k!=='foco'&&!(a.k==='wAs'||a.k==='wCr');return true}
const isFl=b=>b.sl==='fvida'||b.sl==='fmana'||b.sl==='elixir';
const roll1=(v,k)=>FL1.has(k)||v[1]<3&&v[1]%1?Math.round(rnd(v[0],v[1])*10)/10:ri(v[0],v[1]);
/* Escalão do item (2 a 5, como no PoE2): só conta para os atributos com que a peça cai, não para os que se juntam na Bancada.
   Num Raro saem os que pedem um nível de item abaixo do limite; num Mágico saem os piores de cada atributo. Fica sempre pelo menos um. */
const ETN=[0,0,20,34,52,65],ETR=[0,0,11,23,35,48],ETM=[0,0,.5,.68,.8,.8];
const etCorta=(a,L,et)=>{if(!et||L.length<2)return L;const Q=et>0?L.filter(i=>afIL(a)[i]>=ETR[et]):L.slice(Math.min(L.length-1,Math.floor(L.length*ETM[-et])));return Q.length?Q:L.slice(-1)};
/* a Raridade que o herói e a zona têm dá mais hipóteses de um escalão alto */
const etSai=(il,rar)=>{let t=0,p=.13*(1+Math.min(3,(rar||0)/150));for(let k=2;k<6&&il>=ETN[k]&&Math.random()<p;k++){t=k;p=Math.min(.62,.36*(1+(rar||0)/600))}return t};
/* escalões que podem sair e o peso de cada um. Na Bancada só saem os 4 melhores que o nível do item permite;
   no que cai do chão há cerca de 10% de hipótese de sair um dos 3 logo abaixo (no PoE2 podem sair todos). */
function afPes(a,il,ch,et){let L=[];a.v.forEach((v,i)=>{if(v&&afIL(a)[i]<=il)L.push(i)});L=etCorta(a,L,et);const t=L.slice(ch?-7:-4),n=t.length;return t.map((x,i)=>[x,[.35,.5,.75,5,4,3,1.8][i+7-n]])}
/* ainda há algum atributo que caiba nesta peça? */
function cabeAff(it,F){const b=BASE[it.b],p=it.m.filter(m=>AF[m[0]].t==='p').length,s=it.m.length-p,mx=it.r===1?1:b.jk?2:3,has=new Set(it.m.map(m=>grp(AF[m[0]])));return AF.some(a=>(F?F(a):!a.des&&!a.bs)&&(a.t==='p'?p<mx:s<mx)&&!has.has(grp(a))&&affOK(a,b)&&afTop(a,it.il)>=0)}
function addAff(it,t,F,ch,et){const b=BASE[it.b],p=it.m.filter(m=>AF[m[0]].t==='p').length,s=it.m.length-p,mx=it.r===1?1:b.jk?2:3,has=new Set(it.m.map(m=>grp(AF[m[0]])));
 const pool=AF.filter(a=>(F?F(a):!a.des&&!a.bs)&&(!t||a.t===t)&&(a.t==='p'?p<mx:s<mx)&&!has.has(grp(a))&&affOK(a,b)&&afTop(a,it.il)>=0);if(!pool.length)return false;
 const a=wpick(pool,x=>x.w),ti=wpick(afPes(a,it.il,ch,et),x=>x[1])[0];it.m.push([a.i,ti,...rollAf(a,ti)]);return true}
let UIDN=1;const newId=()=>Date.now().toString(36)+(UIDN++).toString(36)+ri(0,1295).toString(36);
function mkItem(bid,il,r=0,et=0){const it={id:newId(),b:bid,il,r,m:[]};if(isFl(BASE[bid]))it.r=r=Math.min(r,1);if(et&&r>0)it.et=et;else et=0;if(r===1){addAff(it,null,null,1,-et);if(Math.random()<.55)addAff(it,null,null,1,-et)}else if(r===2){/* Raros caem com 4, 5 ou 6 atributos, na proporção 8:3:1; as Joias levam no máximo 4 */const n=BASE[bid].jk?wpick([3,4],x=>x===3?3:5):wpick([4,5,6],x=>[8,3,1][x-4]);for(let i=0;i<n;i++)addAff(it,null,null,1,et)}
 if(!isFl(BASE[bid])&&Math.random()<.08)it.so=1;return it}
function mkUniq(u,il){const so=u.so?{so:u.so}:{};const it={...so,v2:1,id:newId(),b:u.b,il:Math.max(il,u.il),r:3,u:u.id,m:u.m.map(m=>[m[0],0,FL1.has(m[0])||m[2]%1?Math.round(rnd(m[1],m[2])*10)/10:ri(m[1],m[2])]),v3:1};return u.nt||u.rk?uEsp(u,it):it}
const SW={arma:15,mao:8,elmo:10,peito:10,luvas:10,botas:10,cinto:8,amuleto:6,anel:11,fvida:3,fmana:3,elixir:6,joia:5};
function rollBase(il,c,sl){sl=sl||wpick(Object.keys(SW),k=>k==='joia'&&il<12?0:SW[k]);let L=Object.values(BASE).filter(b=>b.sl===sl&&b.l<=il);
 if(c&&Math.random()<.65){const{g,d,k,f}=CLR[c],wf=f&&Math.random()<.6;const Q=L.filter(b=>b.w?wf?b.f===f:b.w.g===g:b.k?b.k===k:b.d?b.d===d:true);if(Q.length)L=Q}
 if(!['anel','amuleto','joia'].includes(sl)){const mx=Math.max(...L.map(b=>b.t));L=L.filter(b=>b.t>=mx-2);return wpick(L,b=>[5,3,1][mx-b.t])}return pick(L)}
function rollItem(il,o={}){let r=o.r;if(r==null){const q=1+(o.rar||0)/100,u=Math.random();r=u<.0045*q?3:u<.0045*q+.075*q?2:u<.0045*q+.075*q+.33*Math.min(q,2)?1:0}
 if(r===3){const L=UQ.filter(u=>u.il<=il+2&&uWild(u));if(L.length){const Q=o.sl?L.filter(u=>BASE[u.b].sl===o.sl):L;if(Q.length)return mkUniq(uPick(Q),il)}r=2}
 /* como no PoE2: os Mágicos caem 1 nível acima da zona e os Raros 2 */
 il+=r;return mkItem(rollBase(il,o.c,o.sl).id,il,r,r>0?etSai(il,o.rar):0)}
const itName=it=>it.u?UQM[it.u].n:it.r===2?(()=>{const h=[...it.id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0;return RNA[h%RNA.length]+' '+RNB[(h>>>5)%RNB.length]})():it.r===1&&it.m.length?(()=>{const p=it.m.find(m=>AF[m[0]].t==='p'),s=it.m.find(m=>AF[m[0]].t==='s');return BASE[it.b].n+(s?' '+AF[s[0]].n:'')+(p?' · '+AF[p[0]].n:'')})():BASE[it.b].n;
const modK=(it,m)=>it.u?m[0]:AF[m[0]].k;
const nf=v=>{v=Math.round(v*10)/10;return Math.abs(v)>=1000?Math.round(v).toLocaleString('pt-PT'):String(v).replace('.',',')};
function modTxt(k,v){if(k.startsWith('u:'))return modTxt(k.slice(2),v)+' durante o efeito';if(v<0&&k.startsWith('more'))return ST[k].replace('{}',nf(-v)).replace('mais','menos');if(v<0&&k==='dr')return'Sofres '+nf(-v)+'% mais Dano';const s=ST[k]||k;if(FL2.has(k))return s.replace('{}',String(Math.round(v*100)/100).replace('.',','));return s.replace('{r}',Math.max(1,Math.floor(v*.65))+'–'+Math.max(2,Math.ceil(v*1.35))).replace(/\+?\{\}/,x=>x[0]==='+'?(v<0?'':'+')+nf(v):nf(v)).replace(/Projétil$/,Math.abs(v)>1?'Projéteis':'Projétil').replace(/(Perfuraç)ões$/,v>1?'$1ões':'$1ão').replace('Ricochetes',v>1?'Ricochetes':'Ricochete').replace(/Guardiões$/,v===1&&k==='minN'?'Guardião':'Guardiões')}
/* efeitos locais e globais de uma peça */
const LOC=new Set(['wP','wPh','wF','wC','wL','wAs','wCr','dP','nPh','nF','nC','nL','lar','lev','les','blP']);
/* texto de um atributo de um item: os danos antigos e dos Únicos aparecem já na escala nova */
const fltV=(k,v,it)=>FLT.has(k)?v/DK(['wPh','wF','wC','wL'].includes(k)?BASE[it.b].l:Math.min(80,it.il)):v;
function modIt(it,m){const a=it.u?null:AF[m[0]];if(a&&a.r)return ST[a.k].replace('{r}',nf(ctV(it,a.k,m[3][0]))+'–'+nf(ctV(it,a.k,m[3][1])));return modL(it,m).map(([k,v])=>modTxt(k,fltV(k,v,it))).join(' e ')}
const modT=(it,m)=>it.u?'':'T'+(AF[m[0]].v.length-m[1]);
function itemCalc(it){const b=BASE[it.b],lo={},gl=[],us={};const add=(k,v)=>{if(k.startsWith('u:'))us[k.slice(2)]=(us[k.slice(2)]||0)+v;else if(LOC.has(k)||k.startsWith('f_'))lo[k]=(lo[k]||0)+v;else gl.push([k,v])};
 for(const m of it.m)for(const[k,v]of modL(it,m))add(k,v);if(it.ci)add(it.ci[0],it.ci[1]);if(it.ci2)add(it.ci2[0],it.ci2[1]);if(it.an!=null&&TREE[it.an])for(const k in TREE[it.an].m)add(k,TREE[it.an].m[k]);if(it.ans)for(const i of it.ans)if(TREE[i])for(const k in TREE[i].m)add(k,TREE[i].m[k]);
 for(const r of it.ru||[])for(const[q,v]of runeEf(r,b)||[])add(q,v);
 if(b.im)for(const i of b.im)gl.push(i);
 const r={gl,lo,us},q=(it.q||0);if(isFl(b)){r.dur=(b.dur||4)*(1+(lo.f_dur||0)/100);r.cost=(b.sl==='elixir'?30:20)*(1-Math.min(60,lo.f_cost||0)/100);r.mx=60*(1+(lo.f_max||0)/100);r.rt=1+(lo.f_rate||0)/100;r.chg=1+(lo.f_chg||0)/100;r.has=Object.keys(us).length>0;if(b.us)for(const k in b.us)us[k]=(us[k]||0)+Math.round(b.us[k]*(1+((lo.f_eff||0)+q)/100));if(b.rec)r.heal=Math.round(b.rec*(1+q/100)*(1+((lo.f_rec||0)+(lo.f_sac||0)+(lo.f_sacV||0))/100)*(1-(lo.f_now||0)/100))}
 if(b.w){const f=b.w,two=f.two?1.45:1,K=DK(b.l),n=k=>(lo[k]||0)*K;r.K=K;r.d=[(WD(b.l)*f.dm+(lo.wPh||0)*two+n('nPh'))*(1+((lo.wP||0)+q)/100),(lo.wF||0)*two+n('nF'),(lo.wC||0)*two+n('nC'),(lo.wL||0)*two+n('nL'),0];r.aps=f.aps*(1+(lo.wAs||0)/100);r.cr=f.cr*(1+(lo.wCr||0)/100);r.dps=r.d.reduce((a,c)=>a+c)*r.aps;
   if(f.im)gl.push([f.im[0],f.im[2]?f.im[1]+f.im[2]*b.t:f.im[1]])}
 if(b.df){r.df=Math.round((b.df+(lo['l'+b.d]||0))*(1+((lo.dP||0)+q)/100));gl.push([b.d,r.df])}if(b.bl)gl.push(['block',r.bl=Math.round(b.bl*(1+(lo.blP||0)/100))]);if(b.rec)r.rec=b.rec;return r}
const ICM=new WeakMap();const icalc=it=>{const k=JSON.stringify([it.m,it.q,it.qt,it.ru,it.ci,it.ci2,it.an,it.ans]);let c=ICM.get(it);if(!c||c.k!==k){c=itemCalc(it);c.k=k;ICM.set(it,c)}return c};
const sellV=it=>Math.max(1,Math.round((2+it.il*.7)*[1,2.2,5.5,22][it.r]));
/* ---------- artesanato ---------- */
const maxSo=b=>b.sl==='arma'||b.sl==='peito'?2:['cinto','amuleto','anel','fvida','fmana','elixir','joia'].includes(b.sl)||b.k==='aljava'?0:1;
const SCAB='Nenhum outro atributo serve nesta peça com este nível do item.';
function craftErr(it,o){const b=BASE[it.b];if(isFl(b)&&!['trans','aum','sucata','anul','divino'].includes(o))return'Não funciona em frascos.';if(it.co)return'Este item está corrompido.';if(it.u&&!['divino','corr','artif','sucata'].includes(o))return'Não funciona em Únicos.';
 switch(o){case'trans':return it.r===0?0:'Precisa de um item Normal.';case'aum':return it.r===1?it.m.length<2?cabeAff(it)?0:SCAB:'Já tem 2 atributos.':'Precisa de um item Mágico.';case'regio':return it.r===1?0:'Precisa de um item Mágico.';case'alq':return it.r===0?0:'Precisa de um item Normal.';
  case'exal':return it.r===2?it.m.length<(b.jk?4:6)?cabeAff(it)?0:SCAB:'Já não cabem mais atributos.':'Precisa de um item Raro.';case'caos':return it.r===2&&it.m.length?it.m.every(m=>m[4])?'Todos os atributos estão presos.':0:'Precisa de um item Raro.';case'anul':return it.r>0&&it.m.length?it.m.every(m=>m[4])?'Todos os atributos estão presos.':0:'Não tem atributos para remover.';case'divino':return it.m.length?!it.u&&it.m.every(m=>m[4])?'Todos os atributos estão presos.':0:'Não tem atributos.';
  case'artif':return uOf(it)&&uOf(it).nos?'Esta peça não aceita encaixes.':(it.so||0)<maxSo(b)?0:maxSo(b)?'Já tem todos os encaixes.':'Esta peça não leva runas.';case'osso':return it.r!==2||b.jk?'Precisa de uma peça Rara.':it.m.length>=6?'Já tem 6 atributos.':it.m.some(m=>AF[m[0]].des)?'Já tem um atributo dessacrado.':cabeAff(it,a=>a.des)||cabeAff(it)?0:SCAB;case'sucata':return b.sl==='anel'||b.sl==='amuleto'?'A Qualidade de anéis e amuletos vem dos Catalisadores.':b.jk||b.sl==='cinto'||b.k==='aljava'?'Esta peça não tem Qualidade.':(it.q||0)<20?0:'Já tem 20% de Qualidade.';case'corr':return 0}}
const weak=it=>{const t=m=>m[1]-AF[m[0]].v.length;return it.m.reduce((b,m,i)=>m[4]?b:b<0||t(m)<t(it.m[b])?i:b,-1)};
function craft(it,o,om){const e=craftErr(it,o);if(e)return e;/* os atributos presos na Reforja (m[4]) nunca saem nem mudam */const rm=()=>it.m.splice(om?weak(it):it.m.indexOf(pick(it.m.filter(m=>!m[4]))),1);
 switch(o){case'trans':it.r=1;addAff(it);break;case'aum':addAff(it,AF[it.m[0]?.[0]]?.t==='p'?'s':it.m[0]?'p':null)||addAff(it);break;case'regio':it.r=2;addAff(it);break;case'alq':it.r=2;for(let i=0;i<4;i++)addAff(it);break;case'exal':addAff(it);if(om)addAff(it);break;case'osso':osFaz(it);break;case'caos':rm();addAff(it);break;case'anul':rm();break;
  case'divino':it.m.forEach(m=>{if(!it.u&&m[4])return;if(!it.u&&AF[m[0]].nw){const n=rollAf(AF[m[0]],m[1]);if(!om||n[0]>=m[2]){m[2]=n[0];if(n[1])m[3]=n[1]}return}if(it.u&&!UQM[it.u].m.some(x=>x[0]===m[0]))return;const v=it.u?UQM[it.u].m.find(x=>x[0]===m[0]).slice(1):AF[m[0]].v[m[1]];const n=!it.u&&AF[m[0]].dec?Math.round(rnd(v[0],v[1])*10)/10:roll1(v,modK(it,m));m[2]=om?Math.max(n,m[2]):n});break;case'artif':it.so=(it.so||0)+1;break;case'sucata':it.q=Math.min(20,(it.q||0)+5);break;
  case'corr':{it.co=1;const x=om?rnd(.25,.72):Math.random();if(x<.25)return{t:'Nada aconteceu… mas ficou corrompido.'};if(x<.5){const c=pick([['gem',1],['resA',10],['lifeP',6],['ms',8],['critM',20],['dmgP',25],['as',7],['cs',7],['spirit',15],['aoe',10],['leech',.8]]);it.ci=c;return{t:'Ganhou um poder corrompido!',ok:1}}
    if(x<.72&&maxSo(BASE[it.b])&&!(uOf(it)&&uOf(it).nos)){it.so=(it.so||0)+1;return{t:'Abriu-se um encaixe extra!',ok:1}}if(it.u||!it.m.length){it.m.forEach(m=>{const v=m[2],q=rnd(.75,1.3);if(!v||Math.abs(v)===1&&!FL1.has(m[0]))return;const n=v<0?v*(2-q):v*q;m[2]=FL1.has(m[0])?Math.max(.1,Math.round(n*10)/10):Math.round(n)||Math.sign(v)});return{t:'Os valores mudaram.'}}const n=it.m.length;it.r=2;it.m=it.m.filter(m=>m[4]);for(let i=it.m.length;i<Math.max(4,n);i++)addAff(it);return{t:'Os atributos foram todos trocados!'}}}
 return 0}
/* essência: Normal ou Mágico passa a Raro com um atributo garantido */
const esN=e=>ESS[e]&&ESS[e].v||2,esB=e=>ESS[e]&&ESS[e].bs||e;
/* num Raro (só as Maiores), o atributo garantido entra no lugar de outro: o do mesmo grupo, se houver; senão um ao acaso, do mesmo lado quando já não cabe */
const essTr=(it,a)=>{const g=it.m.findIndex(m=>grp(AF[m[0]])===grp(a));if(g>=0)return it.m[g][4]?[]:[g];const ch=it.m.filter(m=>AF[m[0]].t===a.t).length>=3,L=[];it.m.forEach((m,i)=>{if(!m[4]&&(!ch||AF[m[0]].t===a.t))L.push(i)});return L};
function essAff(it,e){const b=BASE[it.b],rr=it.r===2,has=new Set(it.m.map(m=>grp(AF[m[0]])));for(const k of ESK[esB(e)]){const a=AF.find(a=>a.nw&&a.k===k&&a.ks.length===1&&(rr||!has.has(grp(a)))&&affOK(a,b)&&afTop(a,it.il)>=0);if(a&&(!rr||essTr(it,a).length))return a}return null}
/* escalão garantido: as Menores dão dois abaixo do melhor; as outras o melhor, e as Maiores com o valor no máximo */
const essT=(a,il,e)=>{const t=afTop(a,il);if(esN(e)>1)return t;const L=[];a.v.forEach((v,i)=>{if(v&&i<=t)L.push(i)});return L[Math.max(0,L.length-3)]};
const essErr=(it,e)=>it.co?'Este item está corrompido.':it.oe?OSP:it.u||it.r>(esN(e)===3?2:1)?esN(e)===3?'Não funciona em Únicos.':'Precisa de um item Normal ou Mágico. Nos Raros só servem as Essências Maiores.':isFl(BASE[it.b])||BASE[it.b].jk?'Não funciona nesta peça.':essAff(it,e)?0:'Esta essência não serve nesta peça.';
function useEss(it,e){const er=essErr(it,e);if(er)return er;const a=essAff(it,e),ti=essT(a,it.il,e),n=[a.i,ti,...rollAf(a,ti,esN(e)===3?1:0)];if(it.r===2){it.m.splice(pick(essTr(it,a)),1);it.m.push(n);return 0}it.r=2;it.m.push(n);while(it.m.length<4&&addAff(it));return 0}
/* reforjar: 3 peças do mesmo tipo e raridade dão uma nova */
const refGroups=()=>{const g={};for(const i of A.stash)if(!(typeof bauPr==='function'?bauPr(i):i.lk)&&!i.u&&i.r>0&&!i.m.some(m=>m[4])){const k=slotKey(BASE[i.b])+'|'+i.r;(g[k]=g[k]||[]).push(i)}return Object.entries(g).filter(([,l])=>l.length>=3)};
function reforge(k){const e=refGroups().find(g=>g[0]===k);if(!e)return null;const L=e[1].sort((a,b)=>cmpItem(Hc(),a).p-cmpItem(Hc(),b).p).slice(0,3),il=Math.max(...L.map(i=>i.il)),src=pick(L),s=new Set(L);A.stash=A.stash.filter(i=>!s.has(i));const b=BASE[src.b],n=mkItem(isFl(b)||b.jk||b.sl==='anel'||b.sl==='amuleto'?src.b:Object.values(BASE).filter(q=>slotKey(q)===slotKey(b)&&(q.d||q.f)===(b.d||b.f)&&q.l<=il).pop().id,il,L[0].r);n.nw=1;A.stash.push(n);return n}
function salvage(it){const o={};const g=(k,n=1)=>o[k]=(o[k]||0)+n;if(it.r===0){if(Math.random()<.3)g('sucata')}else if(it.r===1){g(Math.random()<.6?'trans':'aum');if(Math.random()<.2)g('sucata')}else if(it.r===2){g('sucata');g('aum');if(Math.random()<.2)g('regio');if(Math.random()<.1)g('alq');if(Math.random()<.06)g('caos')}else{g('regio',2);g('exal');if(Math.random()<.3)g('caos')}return o}

/* ---------- atributos do herói ---------- */
/* GTR: quando é uma lista, guarda [atributo, valor, origem] de cada soma, para o menu do Herói mostrar de onde vem cada valor */
let GTR=null;
function gather(H,ov,tmp,fw,ws=1){const m={};let sr=['cl'];const add=(k,v)=>{m[k]=(m[k]||0)+v;if(GTR)GTR.push([k,v,sr])},am=o=>{for(const k in o)add(k,o[k])};
 const eq=ov||H.eq,C=CLS[H.c];add('str',C.at[0]+H.lv*(C.at[0]>9?1.2:.5));add('dex',C.at[1]+H.lv*(C.at[1]>9?1.2:.5));add('int',C.at[2]+H.lv*(C.at[2]>9?1.2:.5));if(H.c==='feiticeira')add('fxMoM',15);
 const tw=H.tw||{};for(const i of H.tree)if(!tw[i]||tw[i]===ws){sr=['tr',i];am(TREE[i].m)}if(H.asc)for(const i of H.ascn){sr=['as',i];am(ASC[H.asc].b[i>>1][1+(i&1)])}sr=['qs'];qBon(H,add);
 const eN=new Set(),eV={};if(!ov||ov.jw!==0){const J=ov&&ov.jw||H.jw;for(const n in J)if(H.tree.includes(+n)&&(!tw[n]||tw[n]===ws)){sr=['jw',n];const ra=BASE[J[n].b].ra,q=(ra?raioN(H,+n,ws):1)*(1+(m.fxFilac||0)/100);for(const[k,v]of icalc(J[n]).gl)if(k==='esV'||k==='esZ'||k==='esD')eN.add(n),eV[k]=Math.max(eV[k]||0,v);else add(k,uInt(k)?v:v*q)}}const eQ=Math.min(3,eN.size);sr=['jw',''];if(eQ)for(const k in eV)add({esV:'lifeP',esZ:'resA',esD:'dmgP'}[k],eV[k]*eQ);
 let wp=null;const it={};for(const s of SLOTS){const x=eq[s];if(!x)continue;const c=icalc(x);it[s]=c;if(s==='arma')wp=c;sr=['eq',s];for(const[k,v]of c.gl)add(k,v)}sr=['eq','peito'];if(m.fxPeito&&it.peito&&it.peito.df)add(BASE[eq.peito.b].d,Math.round(it.peito.df*m.fxPeito/100));
 for(const[a,b]of[['anel1','anel2'],['anel2','anel1']])if(it[a]&&it[b]&&it[a].gl.some(g=>g[0]==='fxMirror')&&(sr=['eq',a]))for(const[k,v]of it[b].gl)if(k!=='fxMirror')add(k,v);
 if(m.fxRing)for(const s of['anel1','anel2'])if(it[s]&&(sr=['eq',s]))for(const[k,v]of it[s].gl)if(!uInt(k))add(k,v*m.fxRing/100);if(m.fxNot||m.fxPeq)for(const i of H.tree)if(!tw[i]||tw[i]===ws){sr=['tr',i];const n=TREE[i],q=n.t===1?m.fxNot||0:n.t?0:m.fxPeq||0;if(q)for(const k in n.m)if(!uInt(k))add(k,n.m[k]*q/100)}
 if(fw||m.fxMage){const sn=new Set();for(const s of['elixir1','elixir2']){if(!it[s])continue;const k=eq[s].u||BASE[eq[s].b].ek;if(sn.has(k))continue;sn.add(k);sr=['eq',s];for(const q in it[s].us)add(q,it[s].us[q]*(m.fxMage?1:.45*Math.min(1.6,it[s].chg*it[s].dur/6*30/it[s].cost)))}}
 sr=['tm'];if(tmp)for(const t of tmp)am(t.st);
 const glv=m.gem||0,ae=1+(m.auraE||0)/100;for(const a of H.aur)if(H.au[a]){sr=['au',a];const o=AU[a].s(H.au[a]+glv),q=auSu(H,a),f=ae*(1+(q.auE||0)/100);for(const k in o)add(k,o[k]*f);for(const k in q.st)add(k,q.st[k])}
 return{m,wp,it}}
function stats(H,ov,tmp,fw,ws=1){const{m,wp,it}=gather(H,ov,tmp,fw,ws),g=k=>m[k]||0,S={m,g,it,old:H.old,skl:H.sk};
 S.str=Math.round(g('str')+g('atr'));S.dex=Math.round(g('dex')+g('atr'));S.int=Math.round(g('int')+g('atr'));
 S.life=Math.max(1,Math.round((38+12.5*H.lv+S.str*2+g('life'))*(1+g('lifeP')/100)*(1-g('fxHalfLife')/100)));S.mana=Math.round((40+5*H.lv+S.int*1.6+g('mana'))*(1+g('manaP')/100));
 S.es=g('fxNoEs')?0:Math.round(g('es')*(1+(g('esP')+S.int*.25)/100));S.ar=Math.round(g('ar')*(1+(g('arP')+S.str*.1)/100));S.ev=g('k_noEv')?0:Math.round((10+5*H.lv+S.dex*1.5+g('ev'))*(1+g('evP')/100));
 S.res=[0,g('resF')+g('resA'),g('resC')+g('resA'),g('resL')+g('resA'),g('resX')];const pen=H.pen||0;S.res=S.res.map((v,i)=>i&&i<4?v-pen:v);S.mx=[0,'mxF','mxC','mxL','mxX'].map((k,i)=>i?Math.min(90,75+g(k)+(i<4?g('mxA'):0)):75);S.resC=S.res.map((v,i)=>Math.min(S.mx[i],v));S.wK=wp?wp.K:DK(H.lv);S.acc=60+8*H.lv+S.dex*3+g('acc');S.hc=Math.min(1,1.1*S.acc/(S.acc+10+2.2*H.lv));S.stT=Math.round(S.life*.35+g('stunT'));
 if(g('fxAttr'))m.dmgP=g('dmgP')+Math.floor((S.str+S.dex+S.int)/g('fxAttr'));if(g('fxLifeDmg'))m.dmgP=g('dmgP')+Math.floor(S.life/Math.max(40,g('fxLifeDmg')));if(g('fxSpAtk'))m.atkP=g('atkP')+g('spP');if(g('fxPunho')&&it.luvas&&it.luvas.df)m.atkP=g('atkP')+Math.min(60,Math.floor(it.luvas.df/g('fxPunho')));if(g('fxManaP'))m.spP=g('spP')+Math.min(60,Math.floor(S.mana/g('fxManaP')));if(g('fxEvMs'))m.ms=g('ms')+Math.min(40,Math.floor(S.ev/Math.max(200,g('fxEvMs'))));
 S.block=Math.min(60,g('block'));S.ms=Math.min(1.75,1+g('ms')/100);S.regen=S.life*(.006+g('regenP')/100)+g('regen');S.manaR=(3+S.mana*.045)*(1+g('manaR')/100);
 S.sp=30+(H.c==='bruxa'?20:0)+(H.spv||0)+(H.spq||0)+g('spirit');S.spU=H.aur.reduce((a,x)=>a+spA(H,x),0);S.la={};for(const a of H.aur)if(AU[a].pet||a==='guardioes')S.la[a]=auSu(H,a);S.pets=H.aur.filter(a=>AU[a].pet).flatMap(a=>Array.from({length:(PET[AU[a].pet].q||1)+(PET[AU[a].pet].lc?g('petN'):0)+(S.la[a].lN||0)},()=>({k:AU[a].pet,l:H.au[a]||1,a})));if(g('fxUrso'))S.pets.push({k:'ursoE',l:Math.min(20,Math.ceil(H.lv/5))});if(g('fxArma')&&wp)S.pets.push({k:'armaV',l:1});S.wp=wp;S.wg=wp?BASE[(ov||H.eq).arma.b].w.g:'m';S.wf=wp?BASE[(ov||H.eq).arma.b].f:'';S.sh=BASE[(ov||H.eq).mao?.b]?.k==='escudo';
 S.evC=Math.min(.75,S.ev/(S.ev+60+24*H.lv));S.arR=Math.min(.85,S.ar/(S.ar+4.2*MDM(H.lv)*1.4)+g('pdr')/100);const aE=S.ar*g('arE')/100;S.arER=Math.min(.75,aE/(aE+4.2*MDM(H.lv)*1.4));const dv=S.ev*g('defl')/100;S.defC=Math.min(.75,dv/(dv+15+6*H.lv));S.dr=Math.min(40,g('dr')+(CLDR[H.c]||0));S.dodge=g('k_noEv')?0:Math.min(40,g('fxDodge'));
 const rAvg=(S.resC[1]+S.resC[2]+S.resC[3])/300,caosW=H.lv<15?.06:H.lv<40?.1:.16,caosP=g('fxFull')?1:(S.life+S.es)/(S.life+S.es*.5);const pT=Math.min(60,g('physT'))/100;S.ehp=(S.life+S.es+Math.min(S.life*Math.min(60,g('fxMoM'))/100*1.3,S.mana))/(((.5-caosW/2)*((1-S.arR)*(1-pT)+pT*(1-S.resC[3]/100))*(1-S.evC)+(.5-caosW/2)*(1-rAvg)*(1-S.arER)*(1-S.evC*.6)+caosW*(1-S.resC[4]/100)*caosP*(1-S.evC*.6))*(1-S.block/200)*(1-S.defC*.4)*(1-S.dr/100)*(1-S.dodge/100))*(1+Math.min(.08,g('stunT')/S.life*.25))*(1+g('recL')*.004);
 S.minN=H.aur.includes('guardioes')?3+g('minN')+(S.la.guardioes.lN||0):0;S.minD=WD(H.lv)*.52*(1+(g('minP')+g('dmgP'))/100)*(1+.08*g('gemN'));{const Q=[['fxMinS','lS',0],['fxMinF','lF',70],['fxMinX','lX',100],['fxMinH','lH',0]];for(const[f,l,v]of Q)if(g(f))for(const a in S.la)S.la[a][l]=(S.la[a][l]||0)+(v||g(f))}S.lgD=laD(S,'guardioes');for(const k in m)if(m[k]&&(k in UFX||k.startsWith('tg')||/^fx(ExpA|Kc|CrCg|IgS|PsS|Arde|Frio)/.test(k)))S.uqN=1;
 const uD=(g('fxStrD')?S.str/g('fxStrD'):0)+(g('fxDexD')?S.dex/g('fxDexD'):0)+(g('fxIntD')?S.int/g('fxIntD'):0)+S.block*g('fxBlkD')+S.sp/10*g('fxSpiD')+Math.max(0,g('ms'))*g('fxMsD')+Math.max(0,S.resC[4])/10*g('fxResD')+(g('fxMinT')?g('minP')*.5:0);if(uD)m.dmgP=g('dmgP')+Math.floor(uD);
 S.ehp*=(1+g('fxMiss')*.011)*(1+g('fxFlGr')*.004)*(1+(g('fxNoStn')?.03:0)+(g('fxNoIgn')?.015:0)+(g('fxNoShk')?.015:0)+(g('fxNoPsn')?.015:0)+(g('fxFrio')?.05:0))/(1+g('fxDren')*.03);return S}
/* ---------- habilidades ---------- */
/* só as armas novas são obrigatórias: bordão e besta sempre aceitaram outras do mesmo género, e há saves que contam com isso */
const WFX=new Set(['lanca','adaga','talisma','espada']);
const canUse=(S,k)=>S.old&&S.old[k.id]||!k.id||k.hid?usaAnt(S,k):!faltaSk(S,k,S.skl&&S.skl[k.id]||1);
/* regra antiga: vale para as gemas que o herói já tinha antes dos requisitos */
const usaAnt=(S,k)=>k.tp==='s'?true:(!k.wf||!WFX.has(k.wf)||S.wf===k.wf)&&(k.tp==='b'?S.wg==='b':S.wg==='m'&&(!k.sh||S.sh));
/* segundo conjunto de armas: as defesas vêm sempre do primeiro; as habilidades usam o que lhes servir melhor */
const ws2=(H,ov,tmp,fw)=>H.ws&&H.ws.arma?stats(H,{...(ov||H.eq),arma:H.ws.arma,mao:H.ws.mao},tmp,fw,2):null;
/* H.wsk: conjunto de armas que o jogador escolheu para a habilidade. Só conta se as duas armas servirem */
function skOn(H,S,S2,id,su){let b=null;const k=SK[id],f=S2&&H.wsk&&H.wsk[id],fw=(f===1||f===2)&&canUse(S,k)&&canUse(S2,k)?f-1:-1;for(const[q,w]of[[S,0],[S2,1]])if(q&&(fw<0||fw===w)&&canUse(q,k)){const c=skCalc(H,q,id,su);c.w2=w;if(!b||c.dps>b.dps*1.001)b=c}return b}
function skCalc(H,S,id,sups=[]){const k=SK[id],g=S.g,su={};let nS=0,cmT=0;for(const x of sups)if(x&&supOK(x,id)){nS++;cmT+=SU[x].cm;for(const e in SU[x].e)su[e]=(su[e]||0)+suV(x,e,suT(H,x))}const ql=(H.skq&&H.skq[id]||0)+(su.qli||0);if(ql){const[a,b]=qEf(id);for(const e in a)su[e]=(su[e]||0)+a[e]*ql;if(b&&ql>=20)for(const e in b)su[e]=(su[e]||0)+b[e]}if(su.aoeA)su.more=(su.more||0)+su.aoeA;const z=e=>su[e]||0;
 const base=k.hid?gemLv(H.lv):(H.sk[id]||1),pj=k.tp==='b'||k.k==='proj'&&k.tp!=='s',xl=g('gem')+(k.tp==='s'?g('gemS')+g(['gemP','gemF','gemC','gemL','gemX'][k.el]):Math.max(k.tp==='m'?g('gemM'):0,pj?g('gemB'):0))+(k.k==='trap'?g('gemT'):0)+z('lvl')+(nS===1?z('solo'):nS===2?z('duo'):0),gl=base+xl,aq=k.tp==='s'&&k.c&&H.aur.includes('arquimago')&&H.au.arquimago;let d=[0,0,0,0,0];
 if(k.c){if(k.tp==='s'){d[k.el]=WD(GREQ[clamp(base,1,20)])*Math.pow(1.15,xl)*1.18*(1+clamp((H.lv-30)*.012,0,.5))*k.c}else{const w=S.wp?S.wp.d:[4,0,0,0,0],f=k.c*atqN(base)*Math.pow(1.035,xl),q=S.wK,ad=[g('addPh')+g('qPh')*q,g('addF')+g('qF')*q,g('addC')+g('qC')*q,g('addL')+g('qL')*q,g('addX')];d=w.map((v,i)=>(v+ad[i])*f)}
  if(g('k_fogo')){d[1]+=d[0];d[0]=0}else if(g('k_gelo')){d[2]+=d[0];d[0]=0}else if(g('k_raio')){d[3]+=d[0];d[0]=0}if(k.conv){const p=d[0];let s=0;k.conv.forEach((c,i)=>{d[i+1]+=p*c;s+=c});d[0]=p*(1-s)}{const cv=[z('cvF'),z('cvC'),z('cvL'),z('cvX')],s=cv.reduce((a,c)=>a+c);if(s&&d[0]){const p=d[0],q=Math.min(1,s/100);cv.forEach((c,i)=>d[i+1]+=p*c/s*q);d[0]=p*(1-q)}}
  const T=d.reduce((a,c)=>a+c);if(aq)d[3]+=T*Math.min(.6,S.mana/3500);d[1]+=T*z('exF')/100;d[2]+=T*z('exC')/100;d[3]+=T*z('exL')/100;d[4]+=T*z('exX')/100;for(const[i,q]of[[1,'gF'],[2,'gC'],[3,'gL'],[4,'gX']])d[i]+=T*g(q)/100;
  {const X=g('kv_EX'),to=[0,X?4:g('kv_FC')?2:1,X?4:g('kv_CL')?3:g('kv_CF')?1:2,X?4:g('kv_LC')?2:3,4];if(to[1]!==1||to[2]!==2||to[3]!==3){const e=[d[0],0,0,0,d[4]];for(let i=1;i<4;i++)e[to[i]]+=d[i];d=e}}
  const area=k.r||k.ex||k.area,proj=k.k==='proj';let inc=g('dmgP')+(area?g('areaP'):0)+(proj?g('projP'):0)+(k.tp==='s'?g('spP')+S.int*.3:g('atkP')+(k.tp==='m'?g('meleeP')+S.str*.3:(proj?0:g('projP'))+S.dex*.3)+(S.wf==='arco'&&k.tp==='b'?g('bowP'):0));const eA=k.tp==='s'?0:g('atkE');
  const ty=[g('physP'),g('fireP')+g('eleP')+eA,g('coldP')+g('eleP')+eA,g('lightP')+g('eleP')+eA,g('chaosP')];const more=(1+z('more')/100)*(1+(k.tp==='s'?g('moreS'):g('moreA'))/100)*(k.tp==='m'?1+g('moreM')/100:1)*(1+(k.k==='totem'||z('tot')?g('totP'):0)/100)*(1+nS*g('supM')/100)*(g('fxOneSk')&&H.bar.filter(b=>b&&!SK[b.id].buff).length<2?1+g('fxOneSk')/100:1);d=d.map((v,i)=>v*(1+(inc+ty[i])/100)*more);if(z('phM')||z('elN'))d=d.map((v,i)=>v*(1+(i?z('elN'):z('phM'))/100));if(z('fxX'))d[4]+=(d[1]+d[2]+d[3])*z('fxX')/100;if(z('phX'))d[4]+=d[0]*z('phX')/100}
 const spd=1+(z('spd')+(k.tp==='s'?g('cs'):g('as')))/100,time=k.t/(k.tp==='s'?1.25:S.wp?S.wp.aps:1.2)/Math.max(.3,spd),ar=Math.sqrt(1+(z('aoe')+g('aoe'))/100);
 let crit=g('fxNoCrit')?0:Math.min(95,(k.tp==='s'?k.cr0||8:S.wp?S.wp.cr:5)*(1+(g('crit')+g(k.tp==='s'?'critS':'critA')+z('crit')+(k.cr||0))/100));if(g('fxLuck'))crit=100*(1-(1-crit/100)*(1-crit/100));const cm=2+(g('critM')+g(k.tp==='s'?'critMS':'critMA')+z('critM'))/100-0.4;
 const o={hc:k.tp==='s'?1:S.hc,lpL:k.tp==='s'?0:g('lepL'),lpM:k.tp==='s'?0:g('lepM'),piC:k.tp==='s'?0:g('piC'),nx:k.k==='proj'?(k.tp==='s'?g('spC')*2:k.tp==='b'&&S.wf==='arco'?g('prC'):0):0,prS:1+(z('prS')+z('prs')+(k.tp==='s'?0:g('prS')))/100,id,k,gl,d,time,crit,cm,ar,r:(k.r||0)*ar,ex:(k.ex||0)*ar,area:(k.area||0)*ar,cloud:(k.cloud||0)*ar*(1+z('gaR')/100),gasg:(k.gasg||0)*ar*(1+z('gaR')/100),n:k.k==='proj'?k.n0+z('proj')+g('proj'):k.in&&k.in.n0?k.in.n0+z('proj'):k.n0||1,pierce:(k.pierce||0)+z('pierce')+g('pierce'),chain:(k.ch0||0)+z('chain')+g('chain'),ch:(k.ch||0)+z('chain')+g('chain'),leech:g('leech')+z('leech')+(k.lch||0),exec:z('exec'),full:z('full'),pois:(k.pois||0)+z('pois')+g('poisC'),bleed:(k.bleed||0)+z('bleed')+g('bleedC'),ign:(k.ign||0)+z('ign')+g('ignC'),flam:1+g('flam')/100,shkC:1+(g('shkC')+z('shk'))/100,frzB:1+(g('frzB')+z('frzS'))/100,shat:z('shat'),vsb:z('vsb'),dur:(k.dur||(k.k==='trap'?10:0))*(1+z('dur')/100),echo:z('echo')+g('fxEcho'),ail:1+(z('ail')+g('ail'))/100,shock:1+g('shockE')/100,dot:(1+(g('dot')+g('ailD'))/100)*(1+z('dotM')/100),stun:(k.stun||1)*(1+(z('stun')+g('stun'))/100),pen:g('pen')+z('pen'),cd:(k.cd||0)/(1+(g('cdr')+z('cdr')*1.5+(id==='granada'?g('grCd'):0))/100),dbl:g('fxDouble')+z('dbl'),tot:z('tot'),arm:z('arm'),cas:z('cas'),ret:k.ret||z('ret')||(k.k==='proj'?g('fxRet'):0),frk:z('frk'),exk:z('exk'),brk:((k.bk||0)+z('brk'))*(1+g('brkG')/100),vbk:z('vbk'),cmX:z('cmX')+(k.tp==='m'?g('fxCmX'):0),cmA:z('cmA'),cmP:z('cmP'),caT:z('caT'),caG:z('caG'),caD:z('caD'),cuE:z('cuE'),cuS:z('cuS')||g('fxCuS'),cuB:z('cuB'),cuD:z('cuD')||g('fxCuN'),gaX:z('gaX'),gaR:z('gaR'),inX:z('inX'),inK:z('inK'),inR:z('inR')||(k.infG?g('fxInR'):0),tov:z('tov'),tmx:z('tmx')+(k.k==='totem'?g('fxTotN'):0),grX:z('grX'),mrX:z('mrX'),riT:z('riT'),anc:z('anc'),est:z('est'),sel:z('sel'),cir:z('cir'),pob:z('pob'),ec3:z('ec3'),nvs:z('nvs'),frC:z('frC'),glr:z('glr'),cgk:z('cgk'),cgc:z('cgc'),cgs:z('cgs'),gsM:1+(z('gsM')+g('gsG'))/100,ter:z('ter'),cul:z('cul'),rgS:z('rgS'),xpo:z('xpo'),infS:z('infS'),expM:1+g('expE')/100,decM:1+g('decE')/100,fis:k.after?g('fisX'):0,abl:k.k==='slam'?g('ecoA'):0,witM:1+g('witG')/100,gu:id==='granada'?g('grU'):0,sgm:z('sgm'),pin:(k.pin||0)+z('pin'),wit:z('wit'),per:z('per'),lon:z('lon'),iso:z('iso'),mlt:z('mlt'),lowL:z('lowL'),fulL:z('fulL'),mokP:z('mokP'),lokP:z('lokP'),cbv:k.cb?k.cb[1]+g('cbG'):0,
  mana:Math.max(1,Math.round((k.mana||0)*custoN(k,Math.min(gl,26))*(1+cmT/100)*(1+z('mana')/100)*(1+g('fxCust')/100)*(aq?1.5:1)))};
 const T=d.reduce((a,c)=>a+c),mu=dpsSup(H,k,o)*dpsUq(H,S,k,o)*o.hc*(1+o.nx/100*.25/(o.n||1)*(k.spr?2:1))*(1+o.piC/100*.15)*(1+o.crit/100*(o.cm-1))*(1+o.dbl/100)*(1+o.echo/100)*(1+(o.exec+o.full+o.shat*.6+o.vsb*1.5)/300);o.hit=T;
 if(o.tot)o.cd=Math.max(o.cd,5);if(o.arm)o.cd=Math.max(o.cd,1.2);if(k.k==='totem'||o.tot){o.dur=(k.k==='totem'?o.dur:8)*(1+g('totD')/100);o.int=(k.int?k.int/Math.max(.4,spd):Math.max(.45,time*1.25))/(1+o.tov/100)}const hits=k.k==='totem'?o.dur/o.int*(k.in.n0>1?1.7:1)*.8:k.k==='spin'?k.hits:k.k==='canal'?1.55:k.k==='flick'?k.hits+2:k.vis==='si'?6:k.k==='zone'?o.dur*(k.lav?2:1.6):k.k==='orb'?o.dur*(k.vis==='tw'?2:2.5):k.k==='rain'?3:k.k==='proj'&&k.spr?Math.min(o.n,k.spr<.3?o.n*.85:k.pj==='faisca'?2.2:1.8):k.after?1+k.after:k.k==='proj'&&o.n>1?1+(o.n-1)*.25:1;
 o.dps=T*mu*hits/Math.max(time,o.cd||0,k.cmb?k.cmb*.75:0)*(k.hex&&H.bar.some(b=>b&&SK[b.id].k==='curse')?1+k.hex/200:1);if(o.tot)o.dps=T*mu*(o.dur/o.int)*1.1/o.dur*o.int*o.tot;if(k.c)o.dps*=(1+(o.cbv*(k.cb&&k.cb[2]?.3:.5)+o.vbk*.4+o.ter/3+o.per*.4+o.lon*.5+o.iso*.35+o.mlt*1.5+o.lowL*.3+o.fulL*.6+o.wit*.08+o.exk*.25+o.cul*.7+o.frk*10+o.cas*25+(k.gs?k.gs[1]*o.gsM*1.3:0))/100)*(o.ret?1.3:1)*(1+Math.min(60,o.brk)/100*.08);if(k.c)o.dps*=1+(g('fxHitArc')*.6+Math.min(100,g('fxCritNova'))*o.crit/100*.8+g('fxLow')*.35+g('fxFrenzy')*2+g('fxCull')*1.1)/100;o.dps*=(1+o.abl/100)*(k.c?dpsMec(H,g,k,z,d,T):1);if(k.c)o.dps*=(g('fxCur')?1.17:1)*(o.cd&&g('fxRec')?1+g('fxRec')/250:1)*(1+ascDps(g,Math.max(time,o.cd||0)));o.dps+=((d[0]+d[4])*o.pois/100*.9+d[0]*o.bleed/100*.5)*o.dot*o.ail/Math.max(time,o.cd,k.cmb?k.cmb*.75:0)*.6;return o}
/* o que ajuda sem mexer no dano nem na defesa por golpe: andar depressa, recuperar Vida e Mana, frascos, loot e estados.
   Cada ponto vale esta percentagem no total com que o jogo compara peças; dantes valiam zero e umas botas rápidas pareciam iguais a umas lentas. */
const UTL={ms:.25,rar:.1,spirit:.1,regen:.07,manaR:.03,mana:.01,manaP:.2,lepL:.3,lepM:.2,leech:1.5,lok:.03,mok:.04,loh:.5,flL:.04,flM:.03,chgS:3,chgR:.04,flC:.07,elD:.05,elG:.04,elC:.06,chlR:.02,igR:.025,psR:.025,blR:.025,shR:.025,frR:.03,recM:.06,thornP:.01,stun:.02,shkC:.02,flam:.02,frzB:.025,brkG:.03,cgXf:.05,cgXr:.05,cgXp:.05,witG:.05,decE:.03,expE:.03,infM:1,gloK:1,gritA:1.5,prS:.04,luz:.02,curE:.06,esR:.06};
const utilV=S=>{let u=0;for(const k in UTL){const v=S.m[k];if(v)u+=UTL[k]*(k==='ms'?Math.min(75,v):v)}for(const s of['elixir1','elixir2']){const c=S.it[s];if(c)u+=Math.min(6,((c.lo.f_life||0)+(c.lo.f_guar||0))/S.life*6+(c.lo.f_man||0)/Math.max(1,S.mana)*3)}return Math.max(.5,1+u/100)};
/* dano da barra toda, como o herói a usa: primeiro a que rende mais por segundo de gesto e, enquanto ela recarrega, as outras.
   Serve só para comparar peças: uma só habilidade dizia melhor ou pior por causa de gemas que o herói quase não usa.
   As que gastam cadáveres só contam uma parte, porque contra um chefe não há corpos. */
function ritmo(L){let r=1,t=0;for(const[v,q]of L.map(c=>{const u=Math.max(.05,c.time),e=Math.max(u,c.cd||0,c.k.cmb?c.k.cmb*.75:0);return[c.dps*e/u,c.k.k==='corpse'?Math.min(.3,u/e):u/e]}).sort((a,b)=>b[0]-a[0])){const s=Math.min(r,q);t+=v*s;r-=s;if(r<=0)break}return t}
/* o que o jogador prefere neste herói (H.pf): d mais dano · e mais defesa · sem nada, equilíbrio.
   Muda o peso de cada lado no total e quanto se aceita perder do outro. Dano e defesa em si não mudam. */
const PFX={d:[.72,.28,.3,1.5],e:[.36,.64,1.5,.3],m:[.55,.45,.6,.6]},PFN={d:'Mais dano',m:'Equilíbrio',e:'Mais defesa'},pfX=p=>PFX[p]||PFX.m;
function heroPow(H,ov,fw){const S=stats(H,ov,null,fw),S2=ws2(H,ov,null,fw);let best=null;const L=[];for(const b of H.bar)if(b&&H.sk[b.id]&&!SK[b.id].buff){const c=skOn(H,S,S2,b.id,b.su);if(c&&c.dps>0)L.push(c);if(c&&(!best||c.dps>best.dps))best=c}const md=S.minN*S.minD*S.lgD*1.1*(1+(S.la.guardioes&&S.la.guardioes.lS||0)/100)+S.pets.reduce((a,p)=>a+petD(S,p)/PET[p.k].cd*(1+(p.a&&S.la[p.a].lS||0)/100),0)+S.minD*.003*(S.minN*(S.la.guardioes&&S.la.guardioes.lX||0)+S.pets.reduce((a,p)=>a+(p.a&&S.la[p.a].lX||0),0))+dpsTg(H,S);const rt=L.length?ritmo(L):WD(H.lv)*2;return{S,dps:(best?best.dps:0)+md,rd:rt+md,nh:L.length,best,ehp:S.ehp,pf:H.pf,pw:Math.pow(rt+md+1,pfX(H.pf)[0])*Math.pow(S.ehp,pfX(H.pf)[1])*utilV(S)}}
/* dano de um companheiro: escala como os Guardiões e com o nível da gema */
const petD=(S,p)=>PET[p.k].asc?0:S.minD*PET[p.k].dm*(1+p.l*.05)*laD(S,p.a);
/* dano dos lacaios de uma aura, com os suportes dela */
function laD(S,a){const o=a&&S.la[a];return o?Math.max(.1,1+(o.lD||0)/100):1}
const fits=(H,it)=>BASE[it.b].l<=H.lv;
/* equipar com regras de duas mãos; devolve peças que voltam ao baú */
function eqWith(eq,it,slot){const n=Object.assign({},eq),b=BASE[it.b],out=[];if(n[slot])out.push(n[slot]);n[slot]=it;
 const w=n.arma&&BASE[n.arma.b].w,o=n.mao&&BASE[n.mao.b];if(o){const bad=w?(w.off?o.k!=='aljava':w.two||o.k==='aljava'):o.k==='aljava';if(bad){if(slot==='mao'){if(n.arma)out.push(n.arma);delete n.arma}else{out.push(n.mao);delete n.mao}}}return{eq:n,out}}
function bestSlot(H,it){const b=BASE[it.b],L=equipSlots(b);if(L.length===1)return L[0];const[x,y]=L;if(b.ek){const k=i=>i&&(i.u||BASE[i.b].ek),n=it.u||b.ek;if(k(H.eq[x])===n)return x;if(k(H.eq[y])===n)return y}if(!H.eq[x])return x;if(!H.eq[y])return y;const Z=heroPow(H,null,1),a=powCom(H,eqWith(H.eq,it,x).eq,Z).pw,c=powCom(H,eqWith(H.eq,it,y).eq,Z).pw;return a>=c?x:y}
/* valor de um frasco: quanto cura, a que velocidade, e quantas vezes dá para o usar */
const flV=i=>{const c=icalc(i),l=c.lo;return c.heal*(l.f_now?2.15:1+Math.min(100,l.f_ins||0)/100*.35+(c.rt-1)*.2)*(1+(l.f_low||0)*.003+(l.f_min||0)*.0005)*(.55+.4*(c.chg+(l.f_sec||0)*.8+(l.f_kill||0)*.004)/(c.cost/20)+.05*c.mx/60)*(l.f_full?1.6:1)*(1+Object.values(modsU(i)).length*.12*(i.u?1.6:1))};
const modsU=i=>icalc(i).us;
const heroKey=H=>H.id+H.lv+(H.pf||'')+'|'+H.tree.length+'|'+H.ascn.length+'|'+SLOTS.map(s=>H.eq[s]?H.eq[s].id+H.eq[s].m.length+(H.eq[s].q||0)+(H.eq[s].qt||'')+(H.eq[s].ru||'')+(H.eq[s].an||'')+H.eq[s].m.reduce((a,m)=>a+m[2],0):'').join()+'|'+JSON.stringify([H.tw,H.sul,H.skq,H.aus,H.wsk])+'|'+H.aur+'|'+H.bar.map(b=>b?b.id+(H.sk[b.id]||0)+b.su:'')+'|'+(H.ws&&H.ws.arma?H.ws.arma.id+H.ws.arma.m.length+(H.ws.mao?H.ws.mao.id:''):'')+'|'+Object.entries(H.jw).map(([k,j])=>k+j.id+j.m.length).join()+H.tree[H.tree.length-1];
const CMC=new WeakMap();let CMA={k:'',v:null};
function cmpItem(H,it){const k=heroKey(H),ik=k+it.m.length+it.m.reduce((a,m)=>a+m[2]+m[0],0)+(it.q||0)+(it.qt||'')+(it.ru||'')+(it.an||'')+(it.ci||'')+(it.ci2||'');const c=CMC.get(it);if(c&&c.k===ik)return c.v;if(CMA.k!==k)CMA={k,v:heroPow(H,null,1)};const v=cmpRaw(H,it,CMA.v);CMC.set(it,{k:ik,v});return v}
/* ---------- o que dizer de uma troca ----------
   Um ganho de 1% perde-se na sorte dos golpes e não se sente a jogar: só é "melhor" a partir de MELP (as Joias são muitas e pequenas, chega MELJ).
   Se o ganho vem à custa de muito dano ou defesa, de uma aura que se desliga ou de uma habilidade que deixa de servir, é uma troca, e quem decide é o jogador.
   sim melhor · troca ganha de um lado e perde do outro · igual quase igual · nao pior */
const MELP=.03,MELJ=.01;
function cmpV(c,j){if(!c||c.no)return'nao';const m=j||c.s==='joia'?MELJ:MELP;if(c.p<=-m)return'nao';if(c.p<m)return'igual';const q=pfX(c.pf),t=k=>Math.max(k<.5?.02:k>1?.08:.04,c.p*k);return!c.fl&&(c.off||c.hab||-c.d>t(q[2])||-c.e>t(q[3]))?'troca':'sim'}
const cmpSim=(H,i)=>fits(H,i)&&cmpV(cmpItem(H,i))==='sim';
/* o herói com estas peças, já com as auras que o Espírito deixa ligadas */
function powCom(H,eq,A){let B=heroPow(H,eq,1);if(B.S.spU>B.S.sp&&A.S.spU<=A.S.sp){const a=H.aur;H.aur=a.slice();try{while(H.aur.length){H.aur.pop();const S=stats(H,eq);if(S.spU<=S.sp)break}const n=a.length-H.aur.length;B=heroPow(H,eq,1);B.off=n}finally{H.aur=a}}return B}
const cmpDif=(s,A,B)=>({s,A,B,pf:A.pf,off:B.off||0,hab:Math.max(0,A.nh-B.nh),d:B.rd/Math.max(1,A.rd)-1,e:B.ehp/A.ehp-1,p:B.pw/A.pw-1});
/* ---------- a mesma peça, pronta a usar ----------
   A que o herói usa conta com as runas e a Qualidade dela; a do Baú, acabada de cair, conta vazia. Aqui a nova fica com o que a outra tem,
   até onde as regras deixam (encaixes, corrupção, runas que não servem). Devolve null se não houver nada para igualar. */
function igualar(it,o){const b=BASE[it.b];if(!o||isFl(b)||b.jk||!b.w&&!b.df)return null;const n={...it},R=(o.ru||[]).filter(k=>RUNE[k]&&runeEf(k,b)),f={so:0,q:0,ru:[]},tem=(n.ru||[]).filter(Boolean).length;
 while((n.so||0)<Math.min(6,tem+R.length)&&!craftErr(n,'artif')){n.so=(n.so||0)+1;f.so++}
 if(!(uOf(it)&&uOf(it).nos)){const r=(n.ru||[]).slice();for(let i=0;i<(n.so||0)&&R.length;i++)if(!r[i]){r[i]=R.shift();f.ru.push(r[i])}if(f.ru.length)n.ru=r}
 if(!f.ru.length&&f.so){n.so-=f.so;f.so=0}
 while((n.q||0)<Math.min(20,o.q||0)&&!craftErr(n,'sucata')){n.q=Math.min(20,(n.q||0)+5);f.q++}
 return f.ru.length||f.q?{it:n,f}:null}
const CPRC=new WeakMap();
/* comparação com a peça já pronta: {c, v, f} ou null. Guarda-se, porque o Baú pergunta por todas */
function cmpPr(H,it){const c0=cmpItem(H,it);if(c0.fl||c0.no||c0.s==='joia')return null;const o=H.eq[c0.s],k=heroKey(H)+JSON.stringify([it.m,it.q,it.so,it.ru,it.co]);let c=CPRC.get(it);if(c&&c.k===k)return c.v;const g=igualar(it,o);let v=null;if(g){const q=cmpRaw(H,g.it,c0.A);v={c:q,v:cmpV(q),f:g.f}}CPRC.set(it,{k,v});return v}
/* só é "melhor com runas" se ainda não é melhor como está */
const cmpPot=(H,i)=>{if(!fits(H,i)||cmpV(cmpItem(H,i))==='sim')return null;const r=cmpPr(H,i);return r&&r.v==='sim'?r:null};
/* o máximo que a peça pode dar: é o que protege das limpezas */
const gMax=(H,i)=>{const p=cmpItem(H,i).p;if(p>.005)return p;const r=cmpPot(H,i);return r?r.c.p:p};
const freeSock=H=>H.tree.find(n=>TREE[n].t===4&&!H.jw[n]);
function cmpRaw(H,it,A0){const b0=BASE[it.b];if(b0.jk){let n=freeSock(H),v=null;const ss=n!=null?[n]:H.tree.filter(i=>TREE[i].t===4);if(!ss.length)return{s:'joia',p:0,d:0,e:0,no:1};for(const q of ss){const o=H.jw;H.jw={...o,[q]:it};const B=heroPow(H,null,1);H.jw=o;const r={s:'joia',n:q,pf:A0.pf,d:B.rd/Math.max(1,A0.rd)-1,e:B.ehp/A0.ehp-1,p:B.pw/A0.pw-1};if(!v||r.p>v.p)v=r}return v}
 const s=bestSlot(H,it),b=BASE[it.b];if(b.rec){const o=H.eq[s];return{s,p:o?flV(it)/flV(o)-1:1,fl:1}}
 return cmpDif(s,A0,powCom(H,eqWith(H.eq,it,s).eq,A0))}
/* espaços de gema como no PoE2: 9 ao todo, partilhados por habilidades e auras. O ataque da arma não conta */
const NSL=9,usados=H=>H.bar.filter(Boolean).length+H.aur.length,livres=H=>Math.max(0,NSL-usados(H));
/* desliga auras quando o Espírito já não chega */
function fixAur(H){let n=0;while(H.aur.length>1&&usados(H)>NSL){H.aur.pop();n++}while(H.aur.length){const S=stats(H);if(S.spU<=S.sp)break;H.aur.pop();n++}return n}
/* gastar um ponto de passiva no melhor caminho */
function suggest(H){const base=heroPow(H).pw,free=ptsFree(H);let best=null;for(const n of TREE)if(n.t===1&&!H.tree.includes(n.i)){const p=treePath(H,n.i);if(!p||p.length>9)continue;const o=H.tree;H.tree=o.concat(p);const v=(heroPow(H).pw/base-1)/p.length;H.tree=o;if(!best||v>best.v)best={v,p}}return best&&best.p.slice(0,free)}

/* ---------- herói novo ---------- */
function newHero(n,c){const C=CLS[c],H={id:newId(),n,c,lv:1,xp:0,eq:{},tree:[],bp:0,asc:null,ascn:[],ap:0,sk:{},su:[],au:{},aur:[],bar:Array(NSL).fill(null),old:{},sks:{},aus:{},sv:6,spv:0,jw:{},tw:{},sul:{},skq:{},rf:0,prog:{},spq:0,t:0,kills:0,deaths:0,pen:0,ws:{},mt:{},q:{},qe:{},cn:{}};
 H.eq.arma=mkItem(C.w+'0',1,0);H.eq.fvida=mkItem('fv0',1);H.eq.fmana=mkItem('fm0',1);H.eq.peito=mkItem('pe'+CLR[c].d+'0',1,0);
 C.sk.forEach((s,i)=>{H.sk[s]=1;H.bar[i]={id:s,su:[]}});if(c==='bruxa'){H.au.guardioes=1;H.aur.push('guardioes')}return H}
const newAcc=()=>({v:1,pg:0,pgm:0,ts:0,gold:50,orb:{trans:3,aum:2},rune:{},unc:{h:{},a:{},s:0,q:0,l:{},j:{1:0,2:0,3:0}},ess:{},om:{},omOn:{},emo:{},frag:{},trib:0,rit:null,fj:{},cat:{},at:[],av:[],ao:{},obj:{},tbs:[],fo:{f:{}},me:{a:'',q:{cac:0,esp:0,sab:0},o:{cac:[0,0,0,0],esp:[0,0,0,0],sab:[0,0,0,0]}},mt:{},mb:{},pk:{},ch:{},st:{},stash:[],maps:[],key:0,ex:newEx(),art:{},exo:null,heroes:[],uq:{},uqF:1,ruV:1,cur:0,theme:'bosque',shop:null,best:0,
 wd:null,tab:[],cfg:{vm:2,vs:2,sp:1,expl:1,hp:50,mp:25,rep:0,num:1,sg:1},filt:{r0:'vende',r1:'desf',r2:'guarda',r3:'guarda',up:1,min:0,at:newFat()}});
function gainXp(H,x){let up=0;H.xp+=x;while(H.lv<MAXL&&H.xp>=XPN(H.lv)){H.xp-=XPN(H.lv);H.lv++;up++}if(H.lv>=MAXL)H.xp=0;return up}
const gemLv=l=>{let n=1;while(n<20&&GREQ[n+1]<=l)n++;return n};
function mkMap(t){const b=pick(Object.keys(BIO).filter(x=>x!=='vazio'||t>=12)),r=Math.random()<.35?0:Math.random()<.65?1:2,n=[0,ri(1,2),ri(3,5)][r],ks=[...WMOD].sort(()=>Math.random()-.5).slice(0,n);const ms=Object.keys(MOB).filter(k=>!MOB[k].ex).sort(()=>Math.random()-.5).slice(0,4),m={id:newId(),t:clamp(t,1,15),b,r,m:ks.map(k=>[k.k,ri(k.v[0],k.v[1])]),ms,boss:pick(Object.keys(BOSS).filter(x=>!BOSS[x].pin))};return m}
const mapBonus=m=>Math.round(m.m.reduce((a,x)=>a+WMOD.find(w=>w.k===x[0]).q*x[1],0)+m.t*4+m.m.length*4);
