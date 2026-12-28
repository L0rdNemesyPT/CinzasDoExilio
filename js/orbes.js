'use strict';
/* ===== ORBE DA SORTE E ORBE DE EXTRAÇÃO =====
   Sorte: uma peça Normal vira um Único do mesmo tipo de peça, ou desaparece. Só saem os Únicos que também caem em qualquer lado (uWild).
   Extração: destrói uma peça e devolve as runas que lá estavam. Só cai no Templo Soterrado; também se troca no Câmbio.
   Os dois podem destruir a peça: pedem dois toques, e só trabalham no que está no Baú e sem proteção. */
Object.assign(ORB,{sorte:{n:'Orbe da Sorte',s:'Sorte',c:'#4ad07a',w:5},extr:{n:'Orbe de Extração',s:'Extração',c:'#6ad8f0',w:0,d:'Destrói uma peça e devolve-te todas as runas que ela tinha. Vem dos chefes do Templo Soterrado e do Câmbio, no Mercado.'}});
Object.assign(MV,{sorte:1.5,extr:1});
/* desenhos de reserva, para quando as ilustrações ainda não chegaram */
MIS.sorte=P=>{P.add(cir(0,0,12),mGem('#2ab85a',0,0,13),{b:7});P.add(rng2(0,0,13.4,2),mMet('#d8a83a'),{b:1.4});for(let i=0;i<4;i++)P.add(cir(Math.cos(i*1.571+.785)*4.6,Math.sin(i*1.571+.785)*4.6,3.4),mMet('#e8c050'),{b:1.4})};
MIS.extr=P=>{P.add(ell(0,11,11,4),mMet('#a8743a'),{b:2});P.add(ell(0,1,5,9),mGem('#4ad0f0',0,0,9),{b:4});for(const s of[-1,1])P.add(uni(seg(0,-14,s*10,-6,1.6),seg(s*10,-6,s*6,5,1.4)),mMet('#a8b4c0'),{b:1.2})};
/* ---------- Sorte: que Únicos podem sair, e com que hipótese ---------- */
const SORP=.02,SORM=.4,SORB={};for(const u of UQ)if(uWild(u))(SORB[u.b]=SORB[u.b]||[]).push(u);
/* os Únicos mais raros também aqui são mais raros; com vários na mesma peça, juntos nunca passam de 40% */
function srU(it){const L=(it&&it.r===0&&!it.u&&SORB[it.b]||[]).map(u=>({u,ok:u.il<=it.il,p:Math.max(.03,(u.w||10)*SORP)})),s=L.reduce((a,x)=>a+(x.ok?x.p:0),0);if(s>SORM)for(const x of L)x.p*=SORM/s;return L}
const srPc=p=>(p*100<10?(Math.round(p*1000)/10).toString().replace('.',','):Math.round(p*100))+'%';
const orRu=it=>(it.ru||[]).filter(r=>RUNE[r]);
{const e0=craftErr;craftErr=function(it,o){
  if(o==='extr')return orRu(it).length?0:'Esta peça não tem runas para devolver.';
  if(o==='sorte'){if(it.co)return'Este item está corrompido.';if(it.r!==0)return'Precisa de um item Normal.';const L=srU(it);return!L.length?'Não há Únicos que possam sair desta peça.':L.some(x=>x.ok)?0:'Só dá um Único a partir do nível do item '+Math.min(...L.map(x=>x.u.il))+'.'}
  return e0(it,o)}}
/* a peça mantém o que já era dela: nome de registo, separador, Qualidade, runas e o maior número de encaixes */
function srVira(it,u){const q=mkUniq(u,it.il),so=u.nos?0:Math.max(it.so||0,q.so||0);for(const k in q)if(k!=='id'&&k!=='so')it[k]=q[k];delete it.et;if(so)it.so=so;else delete it.so;if(u.nos){for(const r of orRu(it))A.rune[r]=(A.rune[r]||0)+1;delete it.ru}it.nw=1;return it}
/* devolve o que aconteceu; quem chama trata do ecrã */
function orbeUsa(id,o){const i=A.stash.findIndex(x=>x.id===id);if(i<0)return{er:'Tira a peça do herói e guarda-a no Baú primeiro.'};const it=A.stash[i];if(!(A.orb[o]>0))return{er:'Não tens este Orbe.'};if(bauPr(it))return{er:'A peça está protegida. Desbloqueia-a primeiro.'};const e=craftErr(it,o);if(e)return{er:e};
 A.orb[o]--;cnt('cr');
 if(o==='extr'){const L=orRu(it),n={};for(const r of L){A.rune[r]=(A.rune[r]||0)+1;n[r]=(n[r]||0)+1}A.stash.splice(i,1);return{fim:1,runas:n}}
 let x=Math.random();for(const q of srU(it))if(q.ok&&(x-=q.p)<0){const novo=!A.uq[q.u.id];srVira(it,q.u);A.uq[q.u.id]=1;return{it,novo}}
 A.stash.splice(i,1);return{fim:1}}
Object.defineProperty(ORB.sorte,'d',{get:()=>`Transforma uma peça Normal num Único do mesmo tipo, ou destrói-a. Desmanchar Únicos dá Estilhaços da Sorte: ${ESTN} fazem um Orbe${typeof A!=='undefined'&&A?` (tens ${A.ss|0})`:''}.`,enumerable:true,configurable:true});
/* ---------- Estilhaços da Sorte: vêm de desmanchar Únicos ---------- */
let srG=0;const srEst=u=>{const w=u.w||10;return w>=10||!uWild(u)?1:w>=5?2:3};
{const s0=salvage;salvage=function(it){const o=s0(it),u=uOf(it);if(u){const n=srEst(u);if(!srG)setTimeout(()=>srG=0);srG+=n;let t=(A.ss|0)+n;while(t>=ESTN){t-=ESTN;o.sorte=(o.sorte||0)+1}A.ss=t}return o}}
esM.push(()=>{const n=srG;srG=0;return n?`${n}× Estilhaço da Sorte (tens ${A.ss|0} de ${ESTN})`:''});
/* ---------- de onde vem a Extração ---------- */
{const d0=dropLoot;dropLoot=function(e,src){d0(e,src);if(e.boss&&G&&G.def.tpl&&Math.random()<(G.def.tpl.al?.7:.25))drop(e.x,e.y,{k:'orb',o:'extr'})}}
/* ---------- filtro: guardar as Normais que a Sorte pode transformar ---------- */
const SORN=3,srQuer=it=>A.filt.sn&&it.r===0&&!it.ex&&srU(it).some(x=>x.ok)&&A.stash.filter(i=>i.b===it.b&&i.r===0).length<SORN;
{const t0=takeItem;takeItem=function(it,R,log){if(!srQuer(it))return t0(it,R,log);const f=A.filt,a=f.r0;f.r0='guarda';try{return t0(it,R,log)}finally{f.r0=a}};
 const s0=sheetFilt;sheetFilt=function(){s0();const B=$('shB'),q=document.createElement('div');q.innerHTML=`<h3>Orbe da Sorte</h3><button class="row${A.filt.sn?' on':''}" data-a="srF"><div class="ic"><img src="${orbUrl('sorte')}" alt=""></div><div><b>Guardar Normais com Único</b><span>Guarda as peças Normais que o Orbe da Sorte pode transformar, até ${SORN} de cada tipo.</span></div><em>${A.filt.sn?'Ligado':'Desligado'}</em></button>`;B.append(...q.childNodes)};
 /* ---------- Bancada: o que pode acontecer, e segundo toque para confirmar ---------- */
 let orC='',orK=0;const DEST=o=>o==='sorte'||o==='extr';
 const c0=sheetCraft;sheetCraft=function(){if(!orK)orC='';c0();const f=cI&&findIt(cI);if(!f)return;const it=f.it,B=$('shB');
  if(cT==='rune'&&orRu(it).length){const e=B.querySelector('.enc');if(e){const p=e.nextElementSibling&&e.nextElementSibling.tagName==='P'?e.nextElementSibling:e;p.insertAdjacentHTML('afterend',`<button class="row" data-a="orV"><div class="ic"><img src="${orbUrl('extr')}" alt=""></div><div><b>Recuperar as runas</b><span>O Orbe de Extração devolve-as e destrói a peça.</span></div><em>×${A.orb.extr||0}</em></button>`)}}
  if(cT!=='orb'||!DEST(cO))return;const er=craftErr(it,cO),t=B.querySelector('[data-a=cuse]'),g=B.querySelector('.orbs'),pr=f.eq?'Tira a peça do herói e guarda-a no Baú primeiro.':bauPr(it)?'A peça está protegida. Desbloqueia-a primeiro.':'';let h='';
  if(cO==='sorte'){const L=srU(it);if(L.length){const s=L.reduce((a,x)=>a+(x.ok?x.p:0),0);h=`<h3>O que pode sair</h3>${L.map(({u,ok,p})=>`<div class="row" style="cursor:default${ok?'':';opacity:.55'}"><div class="ic"><img src="${itUrl({b:u.b,u:u.id,m:[]})}" alt=""></div><div><b style="color:${RC[3]}">${u.n}</b><span>${ok?A.uq[u.id]?'Já o tens na coleção':'Ainda não o tens':'Pede nível do item '+u.il}</span></div><em>${ok?srPc(p):''}</em></div>`).join('')}${s?`<p>Nos outros ${srPc(1-s)} a peça desaparece.</p>`:''}`}}
  else if(!er){const n={};for(const r of orRu(it))n[r]=(n[r]||0)+1;h=`<h3>O que te devolve</h3>${Object.entries(n).map(([r,q])=>`<div class="row" style="cursor:default"><div class="ic">${runeImg(r)}</div><div><b style="color:${RUNE[r].c}">${RUNE[r].n}</b><span>${runeTx(r,BASE[it.b],it)||'Volta para as tuas runas'}</span></div><em>${q}×</em></div>`).join('')}<p>A peça desaparece, com todos os atributos que tinha.</p>`}
  if(g&&h)g.insertAdjacentHTML('afterend',h);
  if(!er&&pr&&t){t.disabled=true;const m=B.querySelector('.msg');if(m)m.insertAdjacentHTML('beforeend',`<br><span class="dn">${pr}</span>`)}
  if(t&&!t.disabled){const c=orC===it.id+cO;t.textContent=c?(cO==='sorte'?'Arriscar a peça':'Destruir a peça'):cO==='sorte'?'Tentar: '+srPc(srU(it).reduce((a,x)=>a+(x.ok?x.p:0),0)):'Extrair as runas';if(c){t.classList.remove('gold');t.classList.add('red')}}};
 const u0=ACT.cuse;ACT.cuse=function(d){const f=cI&&findIt(cI);if(!f||cT!=='orb'||!DEST(cO))return u0.call(ACT,d);const k=f.it.id+cO;
  if(orC!==k){orC=k;orK=1;S1('clique',()=>{try{sheetCraft()}finally{orK=0}});return}
  orC='';const n=itName(f.it),r=orbeUsa(f.it.id,cO);if(r.er)return toast(r.er);const topo=()=>{sheetCraft();$('shB').scrollTop=0};
  if(r.it){cM='Saiu um Único: '+esc(itName(r.it))+(r.novo?'. É novo na tua coleção!':'.');S1('unico',topo);return}
  cI=null;cM='';if(r.runas){toast('Runas de volta',Object.entries(r.runas).map(([q,c])=>c+'× '+RUNE[q].n).join('<br>'));S1('up',topo)}else{toast('Não houve sorte',esc(n)+' desfez-se em pó');S1('forja',topo)}};
 Object.assign(ACT,{orV(){cT='orb';cO='extr';cM='';S1('clique',()=>{sheetCraft();const e=$('shB').querySelector('.msg');if(e)e.scrollIntoView({block:'start'})})},srF(){A.filt.sn=A.filt.sn?0:1;S1('clique',sheetFilt)}})}
GITN.push(['Orbe da Sorte','#4ad07a','Usa-se numa peça Normal. Ou vira um Único do mesmo tipo de peça, ou desaparece. A Bancada mostra que Únicos podem sair e com que hipótese; muitas peças não têm nenhum. Só saem Únicos que caem em qualquer lado, nunca os dos chefes de topo. Encaixes e Qualidade mantêm-se.'],['Orbe de Extração','#6ad8f0','Destrói uma peça e devolve todas as runas que lá estavam, mesmo que esteja corrompida. Os chefes do Templo Soterrado deixam-no, e o Câmbio do Mercado troca-o por outros Orbes.']);
