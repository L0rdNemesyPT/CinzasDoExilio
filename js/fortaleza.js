'use strict';
/* ===== TÁBUAS NO MAPA, PEDRAS CORROMPIDAS, VIDAS E A FORTALEZA ===== */
/* ---------- Tábuas: gastam-se nos sítios, 10 usos cada; cabem 1 a 3, conforme os modificadores da Pedra-Guia ---------- */
const TBU=10,tbLug=m=>m?m.m.length>=4?3:m.m.length>=2?2:1:0,tbSel=m=>A.tbs.map(id=>A.tab.find(t=>t.id===id)).filter(Boolean).slice(0,tbLug(m));
/* num só sítio as percentagens valem mais do que valiam espalhadas à volta de uma Torre */
function tbEf(m){const at={},mec=[],E=1.6*(1+(atlSum().tabE||0)/100),S=tbSel(m);for(const t of S)for(const[k,v]of t.e)if(TBK[k][5])mec.push(k);else at[k]=(at[k]||0)+(k==='boss'?v:Math.round(v*E));return{at,mec,ids:S.map(t=>t.id)}}
const tbTx=t=>t.e.map(([k,v])=>TBK[k][5]?`Garante ${MEI[k][0]}`:TBK[k][1].replace('{v}',k==='boss'?v:Math.round(v*1.6*(1+(atlSum().tabE||0)/100))));
function tbGasta(ids){for(const id of ids||[]){const t=A.tab.find(q=>q.id===id);if(t&&--t.u<=0){A.tab=A.tab.filter(q=>q!==t);A.tbs=A.tbs.filter(q=>q!==id)}}}
function tbTroca(id,n){if(A.tbs.includes(id))A.tbs=A.tbs.filter(q=>q!==id);else{A.tbs=A.tbs.filter(q=>A.tab.some(t=>t.id===q));while(A.tbs.length>=n)A.tbs.shift();A.tbs.push(id)}}
/* ---------- Orbe da Corrupção numa Pedra-Guia: só assim há nível 16 ---------- */
function pdCorr(m){const novo=n=>[...WMOD].sort(()=>Math.random()-.5).slice(0,n).map(k=>[k.k,ri(k.v[0],k.v[1])]),x=Math.random();m.co=1;if(x<.25)return'Não mudou nada, mas ficou corrompida.';if(x<.55){m.t=Math.min(16,m.t+1);return'Subiu para o nível '+m.t+'.'}if(x<.8){m.r=2;m.m=novo(6);return'Ficou com 6 modificadores novos.'}m.r=2;const f=WMOD.filter(w=>!m.m.some(q=>q[0]===w.k)).sort(()=>Math.random()-.5).slice(0,2);m.m.push(...f.map(k=>[k.k,Math.round(k.v[1]*1.25)]));return'Ganhou '+(f.length>1?f.length+' modificadores fortes.':'um modificador forte.')}
/* ---------- vidas: quanto mais modificadores, menos vezes se volta ---------- */
const vidasDe=m=>m?[3,2,2,1,1][m.m.length]||0:0,pdDur=m=>{const n=m?m.m.length:0;return{hp:1+.06*n,dm:1+.035*n}};
const vidas=()=>Math.max(0,(G.vd||0)+(G.at.rev||0)-(G.vu||0));
/* volta à entrada com a Vida cheia; o chefe recupera a dele e os outros esquecem-se */
function voltaVida(h){if(vidas()<1)return false;G.vu=(G.vu||0)+1;G.H.deaths++;const s=G.map.start;fxp({k:'corpo',x:h.x,y:h.y,hero:1,dir:h.dir,d:1.4});stain(h.x,h.y,.6,'r',1);Object.assign(h,{x:s.cx+.5,y:s.cy+.5,hp:G.S.life,mp:G.S.mana,es:G.S.es,roll:null,act:null,tg:null,chm:null,sDiv:G.t+3,sinceHit:9});unstick(h);G.goal=null;G.hfK='';G.tg=[];G.hz=[];G.cast=null;G.pr=G.pr.filter(p=>!p.foe);for(const g of G.gd)if(!g.dead){g.x=h.x+rnd(-1,1);g.y=h.y+rnd(-1,1);unstick(g);g.t0=null}
 for(const e of G.mobs){if(e.dead)continue;if(e.boss){e.hp=e.mhp;if(e.q)e.q.length=0;e.vol=e.esp=null;e.hold=0;e.mc=2}e.aw=0;e.ign=e.bld=0;e.psn=[]}
 const n=vidas();G.ban={t:0,s:n?'Voltaste. '+(n>1?'Faltam '+n+' vidas':'Falta 1 vida'):'Voltaste. É a última',b:0};fxp({k:'onda',x:h.x,y:h.y,r:4,c:'#8fd0ff',d:.8});say('derrota');return true}
/* ---------- a Fortaleza: 14 divisões. tp n normal · r Reator · f o fim. at bónus · o dificuldade ---------- */
const FORT=[
 {id:'f1',x:1,y:7,n:'Portão Partido',b:'muralha',boss:'querubim',m:['golemP','serafim','arqueiro'],t:2,d:'Ninguém o arrombou. Abriu-se de cansaço.',at:{pk:10}},
 {id:'f2',x:.45,y:6,n:'Pátio dos Ecos',b:'cidadela',m:['templario','cultista','magoL'],t:3,a:['f1'],d:'Dois eventos a mais.',e:2},
 {id:'f3',x:1.55,y:6,n:'Oficina Muda',b:'minas',m:['golemP','cultista','diabrete'],t:3,a:['f1'],d:'Muitos Cofres, bem guardados.',mec:['cofre','cofre','cofre'],at:{cfG:2}},
 {id:'f4',x:0,y:5,n:'Reator do Sal',b:'costaM',m:['afogado','caranguejo','magoG'],t:5,a:['f2'],tp:'r',d:'Ligado, dá +10% de Raridade em todo o Atlas.',g:{rar:10}},
 {id:'f5',x:1,y:5,n:'Galeria dos Nomes',b:'catedral',m:['templario','espetro','serafim'],t:4,a:['f2','f3'],d:'O dobro dos monstros Raros.',at:{rr:100}},
 {id:'f6',x:2,y:5,n:'Reator da Brasa',b:'forja',m:['diabrete','demonio','golemP'],t:5,a:['f3'],tp:'r',d:'Ligado, dá +15% de Orbes em todo o Atlas.',g:{orbe:15}},
 {id:'f7',x:.45,y:4,n:'Jardim de Cobre',b:'jardim',m:['planta','lobo','serafim'],t:6,a:['f4','f5'],d:'Espíritos Azmeri e Santuários.',mec:['azmeri','santuario','santuario']},
 {id:'f8',x:1.55,y:4,n:'Arquivo Vazio',b:'cripta',m:['espetro','cultista','esqueleto'],t:6,a:['f5','f6'],d:'+60% de XP. Monstros com +20% de Vida.',at:{xp:60},o:{hp:.2}},
 {id:'f9',x:0,y:3,n:'Reator do Gelo',b:'gelo',m:['magoG','lobo','golemP'],t:8,a:['f7'],tp:'r',d:'Ligado, dá +10% de XP em todo o Atlas.',g:{xp:10}},
 {id:'f10',x:1,y:3,n:'Ponte Suspensa',b:'muralha',m:['arqueiro','serafim','magoL'],t:8,a:['f7','f8'],d:'+40% de grupos de monstros.',at:{pk:40}},
 {id:'f11',x:2,y:3,n:'Reator da Tormenta',b:'templo',m:['magoL','serafim','templario'],t:9,a:['f8'],tp:'r',d:'Ligado, dá +25% de Pedras-Guia em todo o Atlas.',g:{mapa:25}},
 {id:'f12',x:1,y:2,n:'Sala das Engrenagens',b:'vidro',m:['golemP','templario','magoL'],t:10,a:['f10'],d:'Um chefe à solta, além do da sala.',at:{bat:100}},
 {id:'f13',x:1,y:1,n:'Antecâmara',b:'trono',m:['templario','serafim','cultista'],t:12,a:['f12'],d:'Um Chefe Poderoso guarda a última porta.',pod:1},
 {id:'f14',x:1,y:0,n:'Sala da Planta',b:'vidro',boss:'arquiF',m:['templario','serafim','golemP'],t:14,a:['f13','f4','f6','f9','f11'],tp:'f',d:'Ório, o Arquiteto. Só se volta com uma Pedra-Guia de nível 15 ou mais.'}];
const FOM=Object.fromEntries(FORT.map(q=>[q.id,q])),foAb=()=>(A.st.wt||0)>0||!!(A.wd&&Object.keys(A.wd.f).some(k=>wDe(k).tp==='torre')),foOk=id=>(A.fo.f[id]||0)>0,foPode=q=>foAb()&&(!q.a||(q.tp==='f'?q.a.every(foOk):q.a.some(foOk)))&&(!foOk(q.id)||q.tp==='f'),foMin=q=>q.tp==='f'&&foOk('f14')?15:q.t;
/* pontos da árvore: 1 por divisão, 2 por Reator, 3 pelo fim */
const foPts=()=>FORT.reduce((a,q)=>a+(foOk(q.id)?q.tp==='f'?3:q.tp==='r'?2:1:0),0);
{const s0=atlSum;atlSum=function(d){const o=s0(d);for(const q of FORT)if(q.g&&foOk(q.id))for(const k in q.g)o[k]=(o[k]||0)+q.g[k];return o}}
const FOB=['guardiao','soberano','primeiro','vazio'];
function foDef(q,m){const tb=tbEf(m),at={...(q.at||{})};for(const k in tb.at)at[k]=(at[k]||0)+tb.at[k];const i=FORT.indexOf(q),bs=Object.keys(BOSS).filter(k=>!BOSS[k].pin&&!FOB.includes(k)),h=(A.wd?A.wd.s:7)%97;const mm=q.m.filter(k=>MOB[k]);return{id:null,fo:q.id,n:q.n+' · Nv. '+m.t,pg:pgAt(),l:mapLvl(m.t)+pgLv(pgAt())+(atlSum().lvl||0),b:q.b,m:mm,boss:q.boss||bs[(h*7+i*11)%bs.length],mec:[...(q.mec||[]),...tb.mec],at,o:{hp:.12,dm:.06,rar:25,...(q.o||{})},pod:q.pod||q.tp==='r'?1:0,fim:q.tp==='f'?1:0,ev:q.e||0,tbs:tb.ids}}
function foVence(id,R){const q=FOM[id],n1=!foOk(id);A.fo.f[id]=(A.fo.f[id]||0)+1;const g=R.gift;if(!n1){return}if(q.tp==='r')g.push('Reator ligado: '+q.d.replace('Ligado, dá ','').replace(/\.$/,''));if(q.tp==='f'){A.orb.divino=(A.orb.divino||0)+5;g.push('A Fortaleza é tua','+5 '+ORB.divino.n);cnt('fo')}const t=mkTab(q.tp?2:1);if(dTab(t))g.push(tabN(t))}
/* ---------- combate ---------- */
{const m0=meMonta;meMonta=function(def,map,rs){m0(def,map,rs);if(!map)return;G.vd=def.fim?0:vidasDe(map);for(let i=0;i<(def.ev||0);i++){const ks=Object.keys(EVP).filter(k=>def.l>=EVP[k][0]&&!['vaal','exilado'].includes(k));addOb(pick(ks),pick(rs))}}}
{const p0=mePod;mePod=function(e){const f=BOSS[e.bk].fm;if(f&&!G.def.pin){e.mhp*=f[0];e.hp=e.mhp;e.dm*=f[1];return}p0(e)}}
{const p0=mePremio;mePremio=function(e){p0(e);if(e.bk!=='arquiF')return;const U=UQ.filter(u=>u.fo);drop(e.x,e.y,{k:'item',it:mkUniq(uPick(U),G.L)});if(Math.random()<.3)drop(e.x,e.y,{k:'item',it:mkUniq(uPick(U),G.L)});for(let i=0;i<4;i++)drop(e.x,e.y,{k:'orb',o:pick(['exal','divino','caos','exal'])});for(let i=0;i<3;i++)avIt(e.x,e.y,{rar:300+G.o.rar})}}
Object.assign(SIG,{
 engrenagem:['Rodas Dentadas',K=>{const{e,a}=K,n=K.rg?5:4,s=Math.random()<.5?1:-1;for(let i=0;i<n;i++)for(let j=0;j<4;j++)K.S(e.x,e.y,a+s*i*.55+j*1.571,.5,6.4,.95+i*.62,1.65);return .9+n*.62}],
 pilares:['Quatro Pilares',K=>{const{e,h}=K,q=rnd(0,1.57),P=[];for(let i=0;i<4;i++){const x=h.x+cs(q+i*1.571)*2.3,y=h.y+sn(q+i*1.571)*2.3;P.push([x,y]);K.C(x,y,1.15,.85,1.6)}for(let i=0;i<4;i++){const[x,y]=P[i],[X,Y]=P[(i+1)%4];K.L(x,y,Math.atan2(Y-y,X-x),Math.hypot(X-x,Y-y),.36,1.45,1.6)}K.C(h.x,h.y,1.25,2.05,1.8);return 2.3}],
 compasso:['Compasso',K=>{const{e,a}=K,s=Math.random()<.5?1:-1,n=K.rg?18:13;for(let i=0;i<n;i++){const q=a+s*i*.55,r=1+i*.3;K.C(e.x+cs(q)*r,e.y+sn(q)*r,.95,.7+i*.11,1.45)}K.w(.9,()=>{const b=K.mira();K.L(e.x,e.y,b,6.8,.5,.9,1.7)});return 2.4}]});
BOSS.arquiF.sig=['engrenagem','veredito','relogio'];
/* ---------- saves ---------- */
function fixFo(r){for(const t of r.tab)t.u=clamp((t.u==null?TBU:t.u)|0,1,TBU);r.tbs=(Array.isArray(r.tbs)?r.tbs:[]).filter(id=>r.tab.some(t=>t.id===id)).slice(0,3);if(!r.fo||typeof r.fo!=='object')r.fo={f:{}};if(!r.fo.f||typeof r.fo.f!=='object')r.fo.f={};for(const k in r.fo.f)if(!FOM[k]||!(r.fo.f[k]>0))delete r.fo.f[k];for(const m of r.maps)m.t=Math.min(m.t,m.co?16:15)}
CHL.push(['fo1','Quatro Luzes Acesas','Liga os 4 Reatores da Fortaleza',()=>FORT.filter(q=>q.tp==='r'&&foOk(q.id)).length,4,{o:['divino',4]}],['fo2','A Planta Original','Vence Ório, o Arquiteto',()=>A.fo.f.f14||0,1,{o:['divino',10]}],['t16','Além do Limite','Vence com uma Pedra-Guia de nível 16',()=>A.best||0,16,{o:['divino',6]}]);
