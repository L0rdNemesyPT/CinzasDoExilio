'use strict';
/* ===== ORBES MAIORES E PERFEITOS, FRATURA E VISÃO =====
   Como no Path of Exile 2: cinco orbes têm versão Maior e Perfeita, que não deixam sair os escalões baixos.
   Fratura: prende para sempre um atributo ao acaso de um Raro (m[4]=2). Visão: a peça passa a mostrar o que cada orbe lhe faria (it.vi).
   ORB[k].v = 2 Maior, 3 Perfeito · ORB[k].bs = o orbe normal · OMV = nível mínimo do atributo que pode sair */
const OMF=['trans','aum','regio','exal','caos'],OMV=[0,0,50,62],OMN2=['','','Maior','Perfeito'],orB=o=>ORB[o]&&ORB[o].bs||o,orV=o=>ORB[o]&&ORB[o].v||1;
for(const v of[2,3])for(const k of OMF){const o=ORB[k],de=o.n.replace(/^Orbe ?/,'');ORB[k+v]={n:/^d[ao]/.test(de)?`Orbe ${OMN2[v]} ${de}`:`${o.n} ${OMN2[v]}`,s:o.s+(v===2?' M.':' P.'),c:o.c,w:0,v,bs:k,d:`${o.d} Só saem atributos de nível ${OMV[v]} ou mais, ou o melhor escalão dos que não chegam lá. Pede nível do item ${OMV[v]}.`}}
ORB.frat={n:'Orbe da Fratura',s:'Fratura',c:'#ff9a5a',w:0,d:'Prende para sempre 1 atributo ao acaso de um Raro com 4 ou mais. Nenhum orbe o tira nem muda. Só uma vez por peça.'};
ORB.visao={n:'Orbe da Visão',s:'Visão',c:'#9af0e0',w:0,d:'A peça passa a mostrar o que cada orbe lhe faria, antes de o gastares. Dura até usares um.'};
/* nível mínimo em vigor enquanto um destes orbes trabalha: afPes só devolve esses escalões, ou o melhor que houver */
let afMn=0;{const p0=afPes;afPes=function(a,il,ch,et){const L=p0(a,il,ch,et);if(!afMn||L.length<2)return L;const V=afIL(a),M=L.filter(x=>V[x[0]]>=afMn);return M.length?M:L.slice(-1)}}
{const e0=craftErr;craftErr=function(it,o){const b=BASE[it.b],v=orV(o);if(v>1){const e=e0(it,orB(o));return e||(it.il<OMV[v]?`Pede uma peça com nível do item ${OMV[v]} ou mais.`:0)}
  if(o==='frat')return it.co?'Este item está corrompido.':it.u||it.r!==2||isFl(b)?'Precisa de um item Raro.':it.m.some(m=>m[4]===2)?'Já tem um atributo fraturado.':it.m.length<4?'Precisa de 4 atributos ou mais.':it.m.every(m=>m[4])?'Todos os atributos estão presos.':0;
  if(o==='visao')return it.co?'Este item está corrompido.':it.vi?'Já mostra o que aí vem.':isFl(b)?'Não funciona em frascos.':0;
  return e0(it,o)};
 /* sorteio com semente: a mesma peça e o mesmo orbe dão sempre o mesmo */
 const sem=(s,f)=>{const r0=Math.random;let c=s|0;Math.random=()=>{c=c+0x6D2B79F5|0;let t=Math.imul(c^c>>>15,1|c);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=r0}};
 const c0=craft,faz=(it,o,om)=>{if(o==='frat'){const L=it.m.filter(m=>!m[4]),m=pick(L);if(m[3]===undefined)m[3]=null;m[4]=2;return{t:'Preso para sempre: '+modIt(it,m),ok:1}}const v=orV(o);if(v<2)return c0(it,o,om);afMn=OMV[v];try{return c0(it,orB(o),om)}finally{afMn=0}};
 craft=function(it,o,om){const e=craftErr(it,o);if(e)return e;if(o==='visao'){it.vi=ri(1,2147483646);return{t:'A peça mostra agora o que cada orbe lhe faria.',ok:1}}
  if(!it.vi)return faz(it,o,om);let h=it.vi;for(const ch of o)h=Math.imul(h^ch.charCodeAt(0),16777619);h^=om?40503:0;const r=sem(h,()=>faz(it,o,om));delete it.vi;return r}}
/* mexer na peça de outra forma também gasta a Visão */
{const u0=useEss;useEss=function(it,e){const r=u0(it,e);if(!r)delete it.vi;return r};const f0=fjFaz;fjFaz=function(it,k,i){const r=f0(it,k,i);if(typeof r!=='string')delete it.vi;return r}}
/* o que sairia: [peça como ficaria, texto] ou null se não der */
function orVe(it,o,om){if(!it.vi||o==='visao'||craftErr(it,o))return null;const n=JSON.parse(JSON.stringify(it)),r=craft(n,o,om);return[n,r&&r.t||'']}
/* ---------- de onde vêm ---------- */
/* os orbes normais que caem podem sair numa versão melhor: Maior a partir do nível 50, Perfeito a partir do 65 */
const orSobe=(k,L)=>{if(!OMF.includes(k)||L<50)return k;const x=Math.random(),p3=L<65?0:.012+.0008*Math.min(20,L-65);return x<p3?k+3:x<p3+.09?k+2:k};
{const d0=drop;drop=function(x,y,o){if(o&&o.k==='orb')o.o=orSobe(o.o,G.L);return d0(x,y,o)};
 const l0=dropLoot;dropLoot=function(e,src){l0(e,src);if(!e.boss||!G||G.def.st||G.L<50)return;const P=p=>Math.random()<p,sx=BOSS[e.bk]&&BOSS[e.bk].sx,pin=G.def.pin;if(P(pin?.3:sx?.2:.03))drop(e.x,e.y,{k:'orb',o:'frat'});if(P(pin?.08:sx?.06:G.L>=75?.006:0))drop(e.x,e.y,{k:'orb',o:'visao'})}}
CHL.push(['om1','Mão Certeira','Usa 10 Orbes Maiores ou Perfeitos',()=>A.st.om2||0,10,{o:['caos2',3]}],['fr1','Para Sempre','Fratura um atributo',()=>A.st.frt||0,1,{o:['exal2',2]}],['vi1','Ver Antes de Querer','Usa um Orbe da Visão',()=>A.st.vis||0,1,{o:['exal3',1]}]);
