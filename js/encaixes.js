'use strict';
/* ===== ENCAIXES À MANEIRA DO POE2 =====
   Peito e armas de duas mãos: até 2. Armas de uma mão, elmo, luvas, botas e mão esquerda: 1. Joalharia, cintos e aljavas: nenhum.
   A corrupção e as peças Excecionais passam deste limite. As peças que já tinham mais encaixes ficam com eles. */
const soMax=b=>maxSo(b)?b.sl==='peito'||b.w&&b.w.two?2:1:0;
{const e0=craftErr;craftErr=function(it,o){const r=e0(it,o);if(o==='artif'&&!r&&(it.so||0)>=soMax(BASE[it.b]))return'Já tem todos os encaixes.';return r};
 /* quase tudo cai sem encaixes; nas peças que levam 2, um quarto das que trazem encaixe já traz os dois */
 const m0=mkItem;mkItem=function(...a){const it=m0(...a);if(it.so&&soMax(BASE[it.b])===2&&Math.random()<.25)it.so=2;return it}}
/* ---------- Estilhaços do Artífice: 10 fazem um Orbe ---------- */
const ESTN=10,ESTP=2;let esG=0;
{const s0=salvage;salvage=function(it){const o=s0(it);if(it.so>0){const n=ESTP*it.so;if(!esG)setTimeout(()=>esG=0);esG+=n;let t=(A.sa|0)+n;while(t>=ESTN){t-=ESTN;o.artif=(o.artif||0)+1}A.sa=t}return o}}
/* texto do que se ganhou desde a última vez que se perguntou */
const esM=[()=>{const n=esG;esG=0;return n?`${n}× Estilhaço do Artífice (tens ${A.sa|0} de ${ESTN})`:''}],esTx=()=>esM.map(f=>f()).filter(Boolean).join('<br>');
Object.defineProperty(ORB.artif,'d',{get:()=>`Abre um encaixe para runas. Peito e armas de duas mãos levam 2, o resto leva 1. Desmanchar uma peça com encaixes dá Estilhaços: 10 fazem um Orbe${typeof A!=='undefined'&&A?` (tens ${A.sa|0})`:''}.`,enumerable:true,configurable:true});
/* ---------- peças Excecionais: Normais que passam um dos limites ---------- */
const EXL=65,EXP=.012,EXN={so:'Um encaixe a mais do que esta peça costuma levar',q:'Qualidade acima do limite de 20%'};
function exFaz(L,c,b){if(!b){const sl=wpick(['arma','peito','elmo','luvas','botas','mao'],k=>k==='arma'?5:k==='peito'?3:2);for(let i=0;i<20&&!(b&&maxSo(b));i++)b=rollBase(L,c,sl)}if(!b||!maxSo(b))return null;const it=mkItem(b.id,L,0);it.ex=Math.random()<.6?'so':'q';if(it.ex==='so')it.so=soMax(b)+1;else it.q=ri(21,30);return it}
{const r0=rollItem;rollItem=function(il,o={}){const it=r0(il,o);if(o.r==null&&!o.sl&&it.r<2&&typeof G!=='undefined'&&G&&G.def&&il>=EXL&&Math.random()<EXP)return exFaz(il,o.c)||it;return it};
 /* o filtro de loot nunca deita fora uma Excecional */
 const t0=takeItem;takeItem=function(it,R,log){if(!it.ex){const q=esG;t0(it,R,log);if(esG>q&&log)log(esG-q+'× Estilhaço do Artífice','#c89a5a');return}const f=A.filt,a=f['r'+it.r],m=f.min;f['r'+it.r]='guarda';f.min=0;try{return t0(it,R,log)}finally{f['r'+it.r]=a;f.min=m}};
 /* nem o Juntar 3 em 1 as gasta: contam como bloqueadas enquanto ele escolhe */
 const semEx=f=>function(...a){const L=A.stash.filter(i=>i.ex&&!i.lk);for(const i of L)i.lk=1;try{return f(...a)}finally{for(const i of L)delete i.lk}};reforge=semEx(reforge);sheetRef=semEx(sheetRef);
 const l0=dropLook;dropLook=function(d){const novo=!d.lk,l=l0(d);if(novo&&d.k==='item'&&d.it.ex&&d.it.r<2){l.lb=BASE[d.it.b].n+' Excecional';l.beam=l.c='#f4f0e4'}return l};
 /* Provações: o chefe pode deixar Núcleos e, na do Abismo, uma peça Excecional */
 const d0=dropLoot;dropLoot=function(e,src){d0(e,src);if(!e.boss||!G||!G.def.trial)return;const L=G.L;if(L>=30&&Math.random()<.35)drop(e.x,e.y,{k:'rune',r:pick(rGr('c'))});if(L>=62&&Math.random()<.25){const it=exFaz(Math.max(L,EXL),G.H.c);if(it)drop(e.x,e.y,{k:'item',it})}}}
RFON.c='Caem dos chefes das Provações, a partir do nível 30, no Templo Soterrado e ao acender todos os Faróis Vaal.';
/* ---------- mostrar ---------- */
/* desenho de um encaixe: aro, brilho da cor da runa, a runa, e as garras por cima a segurá-la. O metal muda com o tipo de runa */
const SOG={r:0,a:1,n:2,c:3,i:4};
let soNv=null;/* runa acabada de encaixar: cai no sítio com um clarão */
const soCai=(it,i)=>!!soNv&&soNv.id===it.id&&soNv.i===i&&performance.now()-soNv.t<500;
function soArt(r,nv){const q=r&&RUNE[r],g=q?SOG[q.g]||0:5,u=arUrl('so_'+g),v=q&&arUrl('so_g'+g);return`<span class="so${q?' ch':''}${u?'':' sa'}${nv?' nov':''}"${q?` style="--c:${q.c}"`:''}>${u?`<img src="${u}" alt="">`:''}${q?`<img class="r" src="${runeUrl(r)}" alt="">`:''}${v?`<img class="g" src="${v}" alt="">`:''}</span>`}
const soNm=k=>(RUNE[k].g==='r'&&RFAM[RUNE[k].f]||RUNE[k]).n.replace(/^(Runa|Núcleo|Ídolo) (d[aeo]s? )?/,'')+(ruT(k)?' '+ruT(k):'');
/* fila de encaixes na ficha: tocar num abre a Bancada já nas runas e nesse encaixe */
function soHTML(it){const n=it.so||0;if(!n||!it.u&&!maxSo(BASE[it.b])&&!(it.ru||[]).length)return'';return`<div class="sok">${Array.from({length:n},(_,i)=>{const r=(it.ru||[])[i],q=r&&RUNE[r];return`<button data-a="soI" data-i="${it.id}" data-n="${i}" aria-label="${q?q.n:'Encaixe vazio'}">${soArt(r,soCai(it,i))}<small${q?` style="color:${q.c}"`:''}>${q?soNm(r):'Vazio'}</small></button>`}).join('')}</div>`}
/* encaixes pequenos nas casas do Baú e do herói: o mesmo aro, em 11 por 11 píxeis */
const SOP=['...ooooo...','..oLLLMMo..','.oLLoooMMo.','oLLo123oMMo','oLo12234oDo','oMo22334oDo','oMo23344oDo','oMMo344oDDo','.oMMoooDDo.','..oMDDDDo..','...ooooo...'],SOM=[['#e8b468','#a8733a','#5f3b1e'],['#c4cbe4','#8088a4','#454a62'],['#fff0a0','#d8a834','#7a5414'],['#f0a0a0','#8c3444','#481624'],['#fff2d0','#c8b088','#6e5638'],['#b4b0b0','#76706e','#3c3634']];
const soMini=(()=>{const M={};return r=>{const q=r&&RUNE[r],g=q?SOG[q.g]||0:5,c=q?q.c:'',k=g+c;if(M[k])return M[k];const v=document.createElement('canvas');v.width=v.height=11;const x=v.getContext('2d'),m=SOM[g];
 let P={o:'#0c0708',L:m[0],M:m[1],D:m[2],1:'#060405',2:'#0b0809',3:'#15100f',4:'#231b18'};if(q){const h=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),f=(z,b)=>`rgb(${h.map(e=>Math.round(z<1?e*z:e+(255-e)*b)).join()})`;P={...P,1:f(1,.75),2:f(1,.2),3:f(.82),4:f(.5)}}
 SOP.forEach((l,j)=>[...l].forEach((e,i)=>{if(e!=='.'){x.fillStyle=P[e];x.fillRect(i,j,1,1)}}));return M[k]=v.toDataURL()}})();
const soPips=it=>it.so>0&&(it.u||maxSo(BASE[it.b]))?`<i class="skp">${Array.from({length:Math.min(6,it.so)},(_,i)=>`<img src="${soMini((it.ru||[])[i])}" alt="">`).join('')}</i>`:'';
{const u0=runeUsa;runeUsa=function(it,k){const i=ruSl(it),t=(it.ru||[]).join();soNv={id:it.id,i,t:performance.now()};const r=u0(it,k);if((it.ru||[]).join()===t&&(it.ru||[])[i]!==k)soNv=null;return r}}
Object.assign(ACT,{soI(d){const f=findIt(d.i);if(!f)return;const it=f.it,L=it.ru||[],n=+d.n;closeP();cI=it.id;cM='';cT='rune';ruS=n<=L.length?n:-1;cO=runeUm(it);if(RUNE[cO.slice(2)]&&A.rune[cO.slice(2)]>0)ruC=RUNE[cO.slice(2)].g;S1('clique',sheetCraft);const e=$('shB').querySelector('.enc');if(e)e.scrollIntoView({block:'center'})}});
GITN.push(['Encaixes','#c89a5a','Peito e armas de duas mãos levam até 2. Armas de uma mão, elmo, luvas, botas, escudo e foco levam 1. Joalharia, cintos e aljavas não levam. O Orbe do Artífice abre-os, e uma runa nova destrói a que lá estava. O Orbe da Corrupção pode abrir mais um além do limite, e as peças corrompidas continuam a aceitar runas.'],['Peças Excecionais','#f4f0e4','Normais que trazem um encaixe a mais ou Qualidade de 21% a 30%. Caem a partir do nível 65 e na Provação do Abismo. O filtro guarda-as sempre. Como vêm sem atributos, és tu que as fazes na Bancada.']);
