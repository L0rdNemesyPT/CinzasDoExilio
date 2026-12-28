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
/* fila de encaixes na ficha: tocar num abre a Bancada já nas runas e nesse encaixe */
function soHTML(it){const n=it.so||0;if(!n||!it.u&&!maxSo(BASE[it.b])&&!(it.ru||[]).length)return'';return`<div class="sok">${Array.from({length:n},(_,i)=>{const r=(it.ru||[])[i],q=r&&RUNE[r];return`<button data-a="soI" data-i="${it.id}" data-n="${i}" class="${q?'on':''}" style="${q?'--c:'+q.c:''}" aria-label="${q?q.n:'Encaixe vazio'}">${q?`<img src="${runeUrl(r)}" alt="">`:''}</button>`}).join('')}</div>`}
const soPips=it=>it.so>0&&(it.u||maxSo(BASE[it.b]))?`<i class="skp">${Array.from({length:Math.min(6,it.so)},(_,i)=>{const r=(it.ru||[])[i];return`<i${r&&RUNE[r]?` style="background:${RUNE[r].c}"`:''}></i>`}).join('')}</i>`:'';
Object.assign(ACT,{soI(d){const f=findIt(d.i);if(!f)return;const it=f.it,L=it.ru||[],n=+d.n;closeP();cI=it.id;cM='';cT='rune';ruS=n<=L.length?n:-1;cO=runeUm(it);if(RUNE[cO.slice(2)]&&A.rune[cO.slice(2)]>0)ruC=RUNE[cO.slice(2)].g;S1('clique',sheetCraft);const e=$('shB').querySelector('.enc');if(e)e.scrollIntoView({block:'center'})}});
GITN.push(['Encaixes','#c89a5a','Peito e armas de duas mãos levam até 2. Armas de uma mão, elmo, luvas, botas, escudo e foco levam 1. Joalharia, cintos e aljavas não levam. O Orbe do Artífice abre-os, e uma runa nova destrói a que lá estava. O Orbe da Corrupção pode abrir mais um além do limite, e as peças corrompidas continuam a aceitar runas.'],['Peças Excecionais','#f4f0e4','Normais que trazem um encaixe a mais ou Qualidade de 21% a 30%. Caem a partir do nível 65 e na Provação do Abismo. O filtro guarda-as sempre. Como vêm sem atributos, és tu que as fazes na Bancada.']);
