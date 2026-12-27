'use strict';
/* ===== TROCA DIRETA DE JOIAS =====
   Uma Joia do Baú entra em qualquer encaixe da árvore com um toque: a que lá estava volta para o Baú.
   Diz em qual rende mais e o que ganhas e perdes em cada um. */
const jkEncs=H=>H.tree.filter(n=>TREE[n]&&TREE[n].t===4).sort((a,b)=>a-b),jkNome=(H,n)=>`Encaixe ${jkEncs(H).indexOf(+n)+1}${H.tw&&H.tw[n]?` · só arma ${H.tw[n]}`:''}`;
/* corre f com esta Joia neste encaixe e volta a pôr tudo como estava */
function jkCom(H,n,it,f){const o=H.jw;H.jw={...o,[n]:it};try{return f()}finally{H.jw=o}}
function jkCmp(H,n,it,A0){const B=jkCom(H,n,it,()=>heroPow(H,null,1));return{n,o:H.jw[n]||null,A:A0,B,d:B.dps/Math.max(1,A0.dps)-1,e:B.ehp/A0.ehp-1,p:B.pw/A0.pw-1}}
function jkMuda(H,q){const a=q.A.S,b=q.B.S,o=[],D=(n,x,y,u='')=>{const v=Math.round(y)-Math.round(x);if(v)o.push([n,v,u])};D('Vida',a.life,b.life);D('Escudo',a.es,b.es);D('Mana',a.mana,b.mana);D('Armadura',a.ar,b.ar);D('Evasão',a.ev,b.ev);for(let i=1;i<5;i++)D('Resist. '+ELN[i],a.resC[i],b.resC[i],'%');D('Espírito',a.sp,b.sp);D('Raridade',a.g('rar'),b.g('rar'),'%');return o}
const jkMods=(H,i,n)=>i.m.map(m=>modTxt(modK(i,m),m[2])).join(' · ')+(BASE[i.b].ra?`${i.m.length?'<br>':''}${nosR(raioN(H,+n,H.tw&&H.tw[n]||1))}`:''),jkPc=(q,g)=>`<span class="jkp">${[['Dano',q.d],['Defesa',q.e],...g?[['Geral',q.p]]:[]].map(([n,v])=>`<em>${n} <i class="${sbd(v)}">${pc(v)}</i></em>`).join(' ')}</span>`;
/* todos os encaixes que tens, do melhor para o pior */
function jkLista(H,it){const A0=heroPow(H,null,1);return jkEncs(H).map(n=>jkCmp(H,n,it,A0)).sort((a,b)=>b.p-a.p||!!a.o-!!b.o)}
function jkHTML(H,it){const L=jkLista(H,it),m=L[0],ok=m.p>.005,vz=L.some(q=>!q.o),t=ok?m.o?`Melhor troca: sai <b>${esc(itName(m.o))}</b>`:`Fica melhor no <b>${jkNome(H,m.n)}</b>, que está vazio`:vz?'Tens um encaixe vazio':m.p>=.0005?'A diferença é tão pequena que não compensa trocar':'Não compensa trocar: as Joias que usas são iguais ou melhores';
 return`<div class="msg fr parv${ok?' sim':''}">${t}</div>${(c=>`<div class="jkl">${c.slice(0,3).join('')}</div>${c.length>3?`<details class="jkd"><summary class="btn wide">Ver ${c.length>4?`os outros ${c.length-3} encaixes`:'o outro encaixe'}</summary><div class="jkl">${c.slice(3).join('')}</div></details>`:''}`)(L.map((q,i)=>{const g=ok&&!i,M=jkMuda(H,q);return`<div class="jkc${g?' on':''}">${q.o?`<img src="${itUrl(q.o)}" alt="">`:'<u></u>'}<div><small>${jkNome(H,q.n)}</small><b style="color:${q.o?RC[q.o.r]:'var(--dim)'}">${q.o?esc(itName(q.o)):'Vazio'}</b>${q.o?`<span>${jkMods(H,q.o,q.n)}</span>`:''}${jkPc(q,1)}${M.length?`<span class="jkm">${M.map(([n,v,u])=>`<i class="${v>0?'up':'dn'}">${v>0?'+':'−'}${int(Math.abs(v))}${u} ${n}</i>`).join(' ')}</span>`:''}${q.B.S.spU>q.B.S.sp&&q.A.S.spU<=q.A.S.sp?'<span class="dn">Desliga uma aura</span>':''}</div><button class="btn${g?' gold':''}" data-a="jkOK" data-i="${it.id}" data-n="${q.n}">${q.o?'Trocar':'Encaixar'}</button></div>`}))}`}
/* a troca em si: nunca muda o número de peças que tens */
function jkTroca(H,id,n){n=+n;const i=A.stash.findIndex(q=>q.id===id),it=A.stash[i];if(!it||!BASE[it.b].jk||!H.tree.includes(n)||!TREE[n]||TREE[n].t!==4)return null;const o=H.jw[n];if(o)A.stash.splice(i,1,o);else A.stash.splice(i,1);H.jw[n]=it;it.nw=0;trU=[];return{it,o}}
const jkDiz=r=>toast(r.o?'Joia trocada':'Joia encaixada',r.o?itName(r.o)+' voltou para o Baú':itName(r.it));
/* peças que não levam runas deixam de cair com um encaixe de runas que ninguém pode usar */
{const m0=mkItem;mkItem=function(...a){const it=m0(...a);if(it.so&&!maxSo(BASE[it.b]))delete it.so;return it}}
/* ficha da Joia: no Baú mostra os encaixes; se já está na árvore, deixa trocar */
const sheetItemJ=sheetItem;sheetItem=function(id){sheetItemJ(id);const f=popK==='item'&&findIt(id);if(!f||!BASE[f.it.b].jk)return;const B=$('popB'),H=Hc();
 if(f.eq==='joia'){const b=B.querySelector('[data-a=unsock]');if(b)b.insertAdjacentHTML('beforebegin',`<button class="btn gold" data-a="jkT" data-n="${f.n}">Trocar</button>`);return}
 const b=B.querySelector('[data-a=sockIt]');if(!b||!jkEncs(H).length)return;const c=B.querySelector('.cmp');if(c)c.remove();b.closest('.acts').outerHTML=jkHTML(H,f.it)};
/* escolher a Joia para um encaixe: as melhores primeiro, com o que muda */
let jkDe='pass';
sheetSock=function(n){const H=Hc(),j=H.jw[n],A0=heroPow(H,null,1),L=A.stash.filter(i=>BASE[i.b].jk).map(i=>({i,q:jkCmp(H,n,i,A0)})).sort((a,b)=>b.q.p-a.q.p);
 open('sock',j?'Trocar Joia':'Escolher Joia',`${j?`<div class="jkl"><div class="jkc"><img src="${itUrl(j)}" alt=""><div><small>${jkNome(H,n)} · em uso</small><b style="color:${RC[j.r]}">${esc(itName(j))}</b><span>${jkMods(H,j,n)}</span></div><button class="btn" data-a="unsock" data-n="${n}">Tirar</button></div></div>`:''}${L.length?`<h3>${j?'Trocar por':'No Baú'}</h3><div class="jkr">${L.map(({i,q},k)=>row(itUrl(i),`<i style="font-style:normal;color:${RC[i.r]}">${esc(itName(i))}</i>`,jkPc(q)+jkMods(H,i,n),`<i class="${sbd(q.p)}" style="font-style:normal">${pc(q.p)}</i>`,`data-a="sockOK" data-i="${i.id}"`,!k&&q.p>.005?'on':'')).join('')}</div>`:'<p>Não tens Joias no Baú. Caem a partir das dungeons de nível 12.</p>'}`,{back:jkDe})};
const jkFim=()=>{const d=jkDe;jkDe='pass';if(d==='heroi')ACT.heroi({});else{sheet='x';sheetPass()}},sockJ=ACT.sock,unsockJ=ACT.unsock;
Object.assign(ACT,{
 jkOK(d){const r=jkTroca(Hc(),d.i,d.n);if(!r)return;closeP();S1('gema',refr);jkDiz(r)},
 jkT(d){const n=+d.n,H=Hc();if(!H.jw[n])return;closeP();TV.sel=n;jkDe=sheet==='heroi'?'heroi':'pass';sfx('clique');sheetSock(n)},
 sock(d){jkDe='pass';sockJ(d)},
 sockOK(d){const r=jkTroca(Hc(),d.i,TV.sel);if(!r)return;S1('gema',jkFim);jkDiz(r)},
 unsock(d){if(sheet==='sock'&&jkDe==='heroi'){const H=Hc(),j=H.jw[d.n];if(!j)return;A.stash.push(j);delete H.jw[d.n];trU=[];S1('clique',jkFim);return}unsockJ(d)}});
