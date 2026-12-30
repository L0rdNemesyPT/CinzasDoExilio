'use strict';
/* ===== COFRE DOS ÚNICOS, ESPAÇO DO BAÚ, RECUPERAR E LIMPEZA =====
   As peças continuam todas em A.stash. O Cofre é uma regra: as 3 melhores de cada Único não contam para o limite.
   Assim equipar, comparar, Bancada, Mercado e gravações antigas funcionam sem mudar nada de sítio.
   A.rcp guarda o que é valioso e não coube: Únicos repetidos e peças melhores do que as dos teus heróis. */
const STMX=400,CFMX=3,RCMX=60;
/* quão boa saiu a peça: 0 no mínimo de tudo, 1 no máximo; null quando não varia */
const cfPerf=it=>{const u=UQM[it.u];if(!u)return null;let s=0,n=0;u.m.forEach(([id,a,b],k)=>{if(a===b)return;const m=it.m[k]&&it.m[k][0]===id?it.m[k]:it.m.find(q=>q[0]===id);if(!m)return;s+=clamp((m[2]-a)/(b-a),0,1);n++});return n?s/n:null};
const cfOrd=(a,b)=>(b.lk?1:0)-(a.lk?1:0)||(cfPerf(b)||0)-(cfPerf(a)||0);
/* os que estão no Cofre */
function cfSet(L=A.stash){const g=new Map(),S=new Set();for(const i of L)if(i.u)g.has(i.u)?g.get(i.u).push(i):g.set(i.u,[i]);for(const v of g.values())for(const i of v.length>CFMX?[...v].sort(cfOrd).slice(0,CFMX):v)S.add(i);return S}
/* espaços gastos e se ainda cabe */
const stN=(L=A.stash)=>{const c={};let n=0;for(const i of L)if(!i.u||(c[i.u]=(c[i.u]||0)+1)>CFMX)n++;return n};
const stCheio=it=>it&&it.u&&A.stash.reduce((n,i)=>n+(i.u===it.u?1:0),0)<CFMX?false:stN()>=STMX;
/* quanto uma peça melhora um herói qualquer dos teus, com memória por herói */
const cfM=new WeakMap();
function cfGanho(H,i,k=heroKey(H)){if(!fits(H,i))return 0;const q=k+'|'+i.m.length+i.m.reduce((a,m)=>a+m[2]+m[0],0)+(i.q||0)+(i.ru||'')+(i.an||'');let m=cfM.get(i);if(!m)cfM.set(i,m=new Map());if(!m.has(q)){if(m.size>12)m.clear();m.set(q,cmpItem(H,i).p)}return m.get(q)}
const cfServe=i=>A.heroes.some(H=>cfGanho(H,i)>.005);
/* ---------- apanhar com o Baú cheio ---------- */
function rcMete(it){const R=A.rcp||(A.rcp=[]);it.nw=1;R.unshift(it);while(R.length>RCMX){let n=R.length-1;while(n>0&&R[n].u)n--;if(R[n].u)n=R.length-1;const i=R.splice(n,1)[0],v=sellV(i);A.gold+=v;recG(i,v)}}
{const t0=takeItem;takeItem=function(it,R,log){const S=A.stash;if(S.length<STMAX)return t0(it,R,log);
  /* sim.js só conhece os 200 antigos: decide com uma lista curta e o espaço vê-se aqui */
  const T=S.filter(i=>i.b===it.b&&i.r===0).slice(0,STMAX-1),n=T.length;A.stash=T;try{t0(it,R,log)}finally{A.stash=S}if(T.length===n)return;
  if(!stCheio(it)){S.push(it);return}
  if(it.u){S.push(it);const L=S.filter(i=>i.u===it.u).sort(cfOrd),p=[...L].reverse().find(i=>!i.lk)||it;S.splice(S.indexOf(p),1);rcMete(p);R.rc=(R.rc||0)+1;return}
  if(cfServe(it)){rcMete(it);R.rc=(R.rc||0)+1;return}
  const k=R.items.indexOf(it),v=sellV(it);if(k>=0)R.items.splice(k,1);delete it.nw;A.gold+=v;R.soldG+=v;R.sold++}}
/* a árvore devolve as Joias ao Baú: a mesma conta */
{const r0=repor;repor=function(H){const S=A.stash,J=Object.values(H.jw);if(stN([...S,...J])>STMX)return false;A.stash=[];let ok;try{ok=r0(H)}finally{A.stash=S.concat(A.stash)}return ok};
 const f0=fixSave;fixSave=function(o){const r=f0(o);r.rcp=(Array.isArray(r.rcp)?r.rcp:[]).filter(i=>i&&BASE[i.b]&&Array.isArray(i.m)&&(!i.u||UQM[i.u])).slice(0,RCMX);return r}}
/* ---------- Recuperar ---------- */
function sheetRcp(){const R=A.rcp||[];open('rcp','Recuperar',`<p style="margin-top:0">Peças valiosas que não couberam no Baú. Faz lugar e guarda-as. Aqui cabem ${RCMX}.</p>${R.length?`<div class="cap" style="margin:8px 0"><u><i style="width:${Math.min(100,stN()/STMX*100)}%"></i></u><span>Baú: ${stN()} de ${STMX}</span></div><div class="acts"><button class="btn gold" data-a="rcT">Guardar as que cabem</button><button class="btn" data-a="bLp">Limpar o Baú</button></div>${R.map(i=>row(itUrl(i),`<span style="color:${RC[i.r]};font-size:inherit">${esc(itName(i))}</span>`,i.m.slice(0,3).map(m=>modIt(i,m)).join(' · ')||BASE[i.b].n,'Ver',`data-a="rcI" data-i="${i.id}"`)).join('')}`:'<p>Não há nada à espera.</p>'}`,{back:'baul',x:goldP()})}
const rcTira=id=>{const n=A.rcp.findIndex(i=>i.id===id);return n<0?null:A.rcp.splice(n,1)[0]};
/* ---------- Baú ---------- */
const cfVer=()=>{const S=cfSet();return i=>S.has(i)&&!i.nw&&!(fits(Hc(),i)&&!BASE[i.b].jk&&cmpItem(Hc(),i).p>.005)};
function cfBarra(){if(bSel)return'';const S=cfSet().size,R=(A.rcp||[]).length,n=stN();return(R?`<button class="bte rcb" data-a="rcp"><img src="${glyph('tBau','#ff9a4a')}" alt=""><span><b>${pcs(R)} por recuperar</b>Não couberam no Baú</span><em>Ver</em></button>`:'')+(n>=STMX*.9?`<button class="bte rcb" data-a="bLp"><img src="${gI}" alt=""><span><b>O Baú está ${n>=STMX?'cheio':'quase cheio'}</b>Vê o que nenhum herói teu aproveita</span><em>Limpar</em></button>`:'')+`<button class="bte cfb" data-a="cole"><img src="${glyph('skull','#ff9a4a')}" alt=""><span><b>Cofre dos Únicos</b>${S===1?'1 guardado':S+' guardados'}, sem gastar espaço</span><em>Abrir</em></button>`}
/* ---------- Cofre: a coleção mostra o que tens, o que já viste e o que falta ---------- */
const cfTem=()=>{const g={};const p=(i,o)=>{if(i&&i.u)(g[i.u]=g[i.u]||[]).push({i,o})};for(const i of A.stash)p(i,'');for(const i of A.rcp||[])p(i,'Recuperar');for(const H of A.heroes){for(const i of new Set([...Object.values(H.eq),...Object.values(H.jw||{}),...Object.values(H.ws||{})]))p(i,H.n)}return g};
{const s0=sheetUq;sheetUq=function(id){s0(id);const L=(cfTem()[id]||[]).sort((a,b)=>(cfPerf(b.i)||0)-(cfPerf(a.i)||0)),B=$('popB');if(!L.length)return;const S=cfSet(),e=[...B.querySelectorAll('p')].find(p=>/^Tens \d/.test(p.textContent)||p.textContent==='Já o encontraste.');if(e)e.remove();
  B.insertAdjacentHTML('beforeend',`<h3>Os teus · ${L.length}</h3>${L.map(({i,o})=>{const q=cfPerf(i),on=o||(S.has(i)?'No Cofre':'No Baú, repetido');return`<${o?'div':'button'} class="bte cfc"${o?'':` data-a="item" data-i="${i.id}"`}><span><b>${i.lk?CAD:''}${q==null?'Valores fixos':'Valores a '+Math.round(q*100)+'%'}</b>${o&&o!=='Recuperar'?'Equipado: '+esc(o):on}</span><em>${o?'':'Ver'}</em></${o?'div':'button'}>`}).join('')}`)}}
clGr=function(){const F=bFiltro(clQ),T=cfTem(),ok=u=>clT==='t'||(clT==='g'?!!T[u.id]:clT==='s'===!!A.uq[u.id]),L=UQ.filter(u=>(clQ||cGr(u)===cF)&&ok(u)&&(!clQ||F(clB(u)))).sort((a,b)=>BASE[a.b].l-BASE[b.b].l||a.il-b.il);
 return L.length?`<div class="grid">${L.map(u=>{const o=A.uq[u.id],t=T[u.id];return`<button class="sl ${t?'r3 q'+arR(uqFake(u)):o?'cfv':''}" data-a="uqI" data-v="${u.id}"><img class="${o||t?'':'uq'}" src="${itUrl(uqFake(u))}" alt="${esc(u.n)}">${t&&t.length>1?`<s class="cfn">×${t.length}</s>`:''}<u>${BASE[u.b].l}</u></button>`}).join('')}</div>`:`<p>${clQ?'Nenhum Único com isso.':clT==='n'?'Já encontraste todos os deste grupo.':clT==='g'?'Não tens nenhum deste grupo.':'Ainda não encontraste nenhum deste grupo.'}</p>`};
sheetCole=function(){const T=cfTem(),n=UQ.filter(u=>A.uq[u.id]).length,tn=UQ.filter(u=>T[u.id]).length,ok=u=>clT==='t'||(clT==='g'?!!T[u.id]:clT==='s'===!!A.uq[u.id]),N=k=>UQ.filter(u=>cGr(u)===k&&ok(u)).length;PQS.cole='';
 open('cole','Cofre dos Únicos',`<div class="dsp"><u><i style="width:${n/UQ.length*100}%;background:${RC[3]}"></i></u><span>${n} de ${UQ.length}</span></div><p style="margin:4px 0 8px">Os Únicos ficam aqui sozinhos e não gastam espaço no Baú. Cabem ${CFMX} de cada, com os melhores valores à frente.</p><div class="bpr so"><label><img src="${glyph('tLupa','#c6b595')}" alt=""><input id="clI" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nome, tipo ou efeito" value="${esc(clQ)}" aria-label="Procurar Único"></label></div><div class="fil">${[['t','Todos'],['g','Tenho · '+tn],['s','Já encontrei'],['n','Em falta']].map(([k,t])=>`<button class="${clT===k?'on':''}" data-a="clT" data-v="${k}">${t}</button>`).join('')}</div><div class="btb" id="clC"${clQ?' hidden':''}>${Object.entries(CFL).map(([k,t])=>`<button class="${cF===k?'on':''}" data-a="cF" data-v="${k}">${t}<i>${N(k)}</i></button>`).join('')}</div><div id="clG">${clGr()}</div><p>Com moldura: tens. Apagado: já encontraste, mas já não o tens. Silhueta: falta encontrar. O número é o nível para o usar.</p>`)};
/* ---------- limpeza: o que nenhum dos teus heróis aproveita ---------- */
let lpL=[],lpR=[1,1,1],lpT=0;
/* o que nunca se propõe limpar */
const lpFora=i=>bauPr(i)||i.r>2||i.ex||i.m.some(m=>m[4])||(i.ru||[]).some(Boolean)||i.r===0&&A.filt.sn&&srU(i).some(x=>x.ok);
bInut=()=>lpL.filter(i=>lpR[i.r]);
/* vê as peças aos poucos, para o telemóvel não prender */
function lpProcura(){const t=++lpT,mx=Math.max(...A.heroes.map(H=>H.lv)),C=A.stash.filter(i=>!lpFora(i)&&!(i.r===2&&BASE[i.b].l>mx)),HK=A.heroes.map(H=>[H,heroKey(H)]),O=new Set(C);let h=0,n=0;lpL=[];
 pop('limpa',`<b class="ptt">Limpar o Baú</b><p id="lpP">A comparar com os teus heróis…</p><div class="xp"><i id="lpB" style="width:0"></i></div>`);
 const passo=()=>{if(t!==lpT||popK!=='limpa')return;const f=performance.now()+14;while(h<HK.length&&performance.now()<f){const[H,k]=HK[h];if(n>=C.length){h++;n=0;continue}const i=C[n++];if(O.has(i)&&cfGanho(H,i,k)>.005)O.delete(i)}
  if(h<HK.length){const e=$('lpB');if(e)e.style.width=(h*C.length+n)/(HK.length*C.length||1)*100+'%';return setTimeout(passo,0)}lpL=C.filter(i=>O.has(i));popLimpa()};passo()}
popLimpa=function(){lpL=lpL.filter(i=>A.stash.includes(i)&&!i.lk);const T=lpL.length,L=bInut().sort((a,b)=>b.r-a.r||b.il-a.il),V=L.filter(i=>!bLx.has(i.id)),nh=A.heroes.length;pop('limpa',`<b class="ptt">Limpar o Baú</b><p style="margin-top:4px">${nh>1?`Nenhum dos teus ${nh} heróis melhora com estas peças.`:'O teu herói não melhora com estas peças.'} Ficam sempre os Únicos, as bloqueadas, as Excecionais, as que têm runas e as de separadores protegidos.</p>${T?`<div class="fil">${['Normais','Mágicas','Raras'].map((n,r)=>`<button class="${lpR[r]?'on':''}" data-a="lpF" data-v="${r}">${n} · ${lpL.filter(i=>i.r===r).length}</button>`).join('')}</div>`:''}${L.length?`<p>Toca numa peça para a guardar.</p><div class="grid g5 lpg">${L.map(i=>cell(i,'bLt').replace('class="sl','class="sl'+(bLx.has(i.id)?' fica':''))).join('')}</div><div class="lpb"><button class="btn gold" data-a="bLv" data-v="sell"${V.length?'':' disabled'}>Vender ${V.length} por ${big(V.reduce((a,i)=>a+sellV(i),0))}</button><button class="btn" data-a="bLv" data-v="salv"${V.length?'':' disabled'}>Desmanchar ${V.length}</button></div>`:T?'<p>Escolhe pelo menos um tipo de peça.</p>':'<p>Não há nada para limpar.</p>'}`)};
Object.assign(ACT,{bLp(){bLx=new Set();sfx('clique');lpProcura()},lpF(d){lpR[+d.v]=lpR[+d.v]?0:1;sfx('clique');popLimpa()},
 rcp(){sfx('clique');sheetRcp()},rcI(d){const i=(A.rcp||[]).find(q=>q.id===d.i);if(!i)return;sfx('clique');const c=stCheio(i);pop('rcI',itemHTML(i)+(parHTML(Hc(),i)||'')+`<button class="btn gold wide" data-a="rcG" data-i="${i.id}"${c?' disabled':''}>${c?'Baú cheio':'Guardar no Baú'}</button><button class="btn wide" data-a="rcV" data-i="${i.id}">Vender por ${big(sellV(i))}</button>`)},
 rcG(d){const i=(A.rcp||[]).find(q=>q.id===d.i);if(!i||stCheio(i))return;rcTira(d.i);A.stash.push(i);closeP();bFim('Está no teu Baú','clique',sheetRcp)},rcV(d){const i=rcTira(d.i);if(!i)return;const v=sellV(i);A.gold+=v;recG(i,v);closeP();bFim(`Vendida por ${big(v)} de ouro`,'ouro',sheetRcp)},
 rcT(){let n=0;for(const i of[...A.rcp||[]])if(!stCheio(i)){rcTira(i.id);A.stash.push(i);n++}bFim(n?pcs(n)+' no Baú':'O Baú está cheio',n?'clique':'erro',sheetRcp)}});
/* fim da dungeon: avisa o que foi para Recuperar */
{const e0=endRun,poe=()=>{const R=G&&G.run,B=$('shB');if(!R||!R.rc||sheet!=='end'||B.querySelector('.rcb'))return;const h=B.querySelector('h3');if(h)h.insertAdjacentHTML('beforebegin',`<button class="bte rcb" data-a="rcF"><img src="${glyph('tBau','#ff9a4a')}" alt=""><span><b>${pcs(R.rc)} por recuperar</b>O Baú encheu, mas não se perderam</span><em>Ver</em></button>`)};
 endRun=function(){e0();const d0=endRun.draw;if(d0)endRun.draw=()=>{d0();poe()};poe()};ACT.rcF=()=>{goHome();closeS();ACT.rcp()}}
if(typeof GMEC!=='undefined')GMEC.push(['Cofre dos Únicos','#ff9a4a',`Os Únicos não gastam espaço no Baú: cabem ${CFMX} de cada no Cofre, com os melhores valores. A partir daí, os repetidos contam como as outras peças.`],['Recuperar','#ffb84a',`Com o Baú cheio, os Únicos repetidos e as peças melhores do que as dos teus heróis esperam em Recuperar, em vez de serem vendidas.`]);
