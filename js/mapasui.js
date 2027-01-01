'use strict';
/* ===== TEMPLO E FORTALEZA NO ESTILO DO ATLAS =====
   Só aspeto: sheetTemplo() e sheetFort() continuam a escrever o ecrã, com os mesmos botões e regras. Aqui trocam-se os fundos, as ligações e os medalhões.
   Ferro = fechado, bronze = podes entrar, ouro = vencido, como no Atlas. Os fundos vêm de icones/ilus-ecras.bin (testes/arte/ecras_i.py).
   Com os retratos em Simples, com Pixel art ou sem o ficheiro, ficam os mapas de antes. */
const maOn=()=>ecOn()&&!!arUrl('ec_fort')&&!!arUrl('vn_not0');
/* um caminho em camadas, como no Atlas: 0 por abrir, 1 a correr, 2 aceso */
function maCam(d,e,c='#ffb040'){return e===2?`<path d="${d}" stroke="${c}" stroke-opacity=".10" stroke-width="20"/><path d="${d}" stroke="${c}" stroke-opacity=".20" stroke-width="13"/><path d="${d}" stroke="#1a0e05" stroke-width="8"/><path d="${d}" stroke="${c}" stroke-width="4.6"/><path d="${d}" stroke="#fff3cf" stroke-width="1.6"/>`
 :e?`<path d="${d}" stroke="#060406" stroke-opacity=".75" stroke-width="9"/><path d="${d}" stroke="#7a5a34" stroke-width="5.4"/><path d="${d}" stroke="#20140c" stroke-width="3"/><path class="cor" d="${d}" stroke="#ffdf9a" stroke-width="2.4" stroke-dasharray="6 11"/>`
 :`<path d="${d}" stroke="#060406" stroke-opacity=".7" stroke-width="8"/><path d="${d}" stroke="#54605c" stroke-width="4"/><path d="${d}" stroke="#101a1c" stroke-width="2"/>`}
const maMed=(m,mo,e)=>`<i class="mm" style="background-image:url(${arUrl(m)})"></i><b class="mo" style="background-image:url(${arUrl('vn_'+mo+e)})"></b>`;
/* ---------- Templo ---------- */
function maTemplo(){const B=$('shB').querySelector('.tb');if(!B)return;const P=tMapa(),al=TAL in P,L=[],C=k=>tXY(k).map(v=>38.4+v*71.3),V=new Set();B.classList.add('ma');B.style.backgroundImage=`url(${arUrl('ec_templo')})`;
 for(const k in P)for(const v of tViz(k)){const id=[k,v].sort().join();if(V.has(id)||!(v in P)||P[k]!==v&&P[v]!==k)continue;V.add(id);const[a,b]=C(k),[x,y]=C(v);L.push(maCam(`M${a} ${b}L${x} ${y}`,2,k===TAL||v===TAL?'#ff4a4a':'#ffb040'))}
 /* para onde ainda se pode crescer */
 const F=[];if(tNum()<TPMAX)for(const k of tLivre())for(const v of tViz(k))if(v in P&&v!==TAL){const[a,b]=C(v),[x,y]=C(k);F.push(`<path class="cor" d="M${a} ${b}L${x} ${y}" stroke="#ffdf9a" stroke-opacity=".55" stroke-width="2" stroke-dasharray="4 8"/>`)}
 B.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 362 362" fill="none" stroke-linecap="round">${F.join('')}${L.join('')}</svg>`);
 for(const[c,m,mo]of[['.ent','h_t_ent','ini'],['.alt','h_t_altar','fun']]){const e=B.querySelector('.tc'+c),i=e&&e.querySelector('img');if(i)i.outerHTML=`<span class="mr">${maMed(m,mo,c==='.ent'||al?2:0)}</span>`}}
/* ---------- Fortaleza ---------- */
const MAR={f4:'#a8d8ff',f6:'#ff7a3a',f9:'#8af0ff',f11:'#ffe24a'},maC=q=>[foP(q).x+foW(q)/2,foP(q).y+(q.tp==='f'?52:36)];
function maForte(){const m=$('foB')&&$('foB').querySelector('.fom'),s=m&&m.querySelector('svg');if(!s)return;m.classList.add('ma');m.style.backgroundImage=`linear-gradient(90deg,#0a1214,#0a121400 7% 93%,#0a1214),url(${arUrl('ec_fort')})`;const L=[[],[],[]];
 for(const q of FORT)for(const a of q.a||[]){if(q.tp==='f'&&FOM[a].tp==='r')continue;const[x,y]=maC(FOM[a]),[X,Y]=maC(q),b=(hash(q.y*7+q.x,FOM[a].x*5)-.5)*34,e=foOk(a)&&foOk(q.id)?2:foOk(a)?1:0;L[e].push(maCam(`M${x} ${y}Q${(x+X)/2+b} ${(y+Y)/2} ${X} ${Y}`,e))}
 /* cada Reator ligado alimenta a sala do fim */
 for(const q of FORT)if(q.tp==='r'&&foOk(q.id)){const[x,y]=maC(q),[X,Y]=maC(FOM.f14),l=x<186?18:x>187?354:x;L[0].unshift(`<path class="cor" d="M${x} ${y}C${l} ${y-80} ${l} ${Y+90} ${X} ${Y}" stroke="${MAR[q.id]}" stroke-opacity=".7" stroke-width="2.2" stroke-dasharray="3 9"/>`)}
 s.setAttribute('fill','none');s.setAttribute('stroke-linecap','round');s.innerHTML=L.map(l=>l.join('')).join('');
 for(const e of m.querySelectorAll('.fod')){const q=FOM[e.dataset.v],o=foOk(q.id),d=foPode(q),n=o?2:d?1:0,sp=e.querySelector('span');sp.innerHTML=maMed(q.tp==='f'?'w_fort':'w_'+q.b,q.tp==='f'?'ini':q.tp==='r'?'fun':'not',n)+(o?'<u>✓</u>':'')+(o&&q.tp!=='f'?'':`<em>Nv. ${foMin(q)}</em>`);if(q.tp==='r')e.style.setProperty('--rc',MAR[q.id])}}
{const t0=sheetTemplo,f0=sheetFort;sheetTemplo=function(){t0.apply(this,arguments);if(sheet==='templo'&&maOn()&&arUrl('h_t_ent'))maTemplo()};sheetFort=function(){f0.apply(this,arguments);if(sheet==='fort'&&maOn())maForte()}}
