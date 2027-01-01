'use strict';
/* ===== TROCA DIRETA DE JOIAS =====
   Uma Joia do Baú entra em qualquer encaixe da árvore com um toque: a que lá estava volta para o Baú.
   Diz em qual rende mais e o que ganhas e perdes em cada um. */
const jkEncs=H=>H.tree.filter(n=>TREE[n]&&TREE[n].t===4).sort((a,b)=>a-b),jkNome=(H,n)=>`Encaixe ${jkEncs(H).indexOf(+n)+1}${H.tw&&H.tw[n]?` · só arma ${H.tw[n]}`:''}`;
/* corre f com esta Joia neste encaixe e volta a pôr tudo como estava */
function jkCom(H,n,it,f){const o=H.jw;H.jw={...o,[n]:it};try{return f()}finally{H.jw=o}}
function jkCmp(H,n,it,A0){const B=jkCom(H,n,it,()=>heroPow(H,null,1));return{n,pf:A0.pf,o:H.jw[n]||null,A:A0,B,d:B.rd/Math.max(1,A0.rd)-1,e:B.ehp/A0.ehp-1,p:B.pw/A0.pw-1}}
function jkMuda(H,q){const a=q.A.S,b=q.B.S,o=[],D=(n,x,y,u='')=>{const v=Math.round(y)-Math.round(x);if(v)o.push([n,v,u])};D('Vida',a.life,b.life);D('Escudo',a.es,b.es);D('Mana',a.mana,b.mana);D('Armadura',a.ar,b.ar);D('Evasão',a.ev,b.ev);for(let i=1;i<5;i++)D('Resist. '+ELN[i],a.resC[i],b.resC[i],'%');D('Espírito',a.sp,b.sp);D('Raridade',a.g('rar'),b.g('rar'),'%');return o}
const jkMods=(H,i,n)=>i.m.map(m=>modTxt(modK(i,m),m[2])).join(' · ')+(BASE[i.b].ra?`${i.m.length?'<br>':''}${nosR(raioN(H,+n,H.tw&&H.tw[n]||1))}`:''),jkPc=(q,g)=>`<span class="jkp">${[['Dano',q.d],['Defesa',q.e],...g?[['Geral',q.p]]:[]].map(([n,v])=>`<em>${n} <i class="${sbd(v)}">${pc(v)}</i></em>`).join(' ')}</span>`;
/* todos os encaixes que tens, do melhor para o pior */
function jkLista(H,it){const A0=heroPow(H,null,1);return jkEncs(H).map(n=>jkCmp(H,n,it,A0)).sort((a,b)=>b.p-a.p||!!a.o-!!b.o)}
function jkHTML(H,it){const L=jkLista(H,it),m=L[0],ok=m.p>=MELJ,vz=L.some(q=>!q.o),t=ok?m.o?`Melhor troca: sai <b>${esc(itName(m.o))}</b>`:`Fica melhor no <b>${jkNome(H,m.n)}</b>, que está vazio`:vz?'Tens um encaixe vazio':m.p>=.0005?'A diferença é tão pequena que não compensa trocar':'Não compensa trocar: as Joias que usas são iguais ou melhores';
 return`<div class="msg fr parv${ok?' sim':''}">${t}</div>${(c=>`<div class="jkl">${c.slice(0,3).join('')}</div>${c.length>3?`<details class="jkd"><summary class="btn wide">Ver ${c.length>4?`os outros ${c.length-3} encaixes`:'o outro encaixe'}</summary><div class="jkl">${c.slice(3).join('')}</div></details>`:''}`)(L.map((q,i)=>{const g=ok&&!i,M=jkMuda(H,q);return`<div class="jkc${g?' on':''}">${jsArt(q.o)}<div><small>${jkNome(H,q.n)}</small><b style="color:${q.o?RC[q.o.r]:'var(--dim)'}">${q.o?esc(itName(q.o)):'Vazio'}</b>${q.o?`<span>${jkMods(H,q.o,q.n)}</span>`:''}${jkPc(q,1)}${M.length?`<span class="jkm">${M.map(([n,v,u])=>`<i class="${v>0?'up':'dn'}">${v>0?'+':'−'}${int(Math.abs(v))}${u} ${n}</i>`).join(' ')}</span>`:''}${q.B.S.spU>q.B.S.sp&&q.A.S.spU<=q.A.S.sp?'<span class="dn">Desliga uma aura</span>':''}</div><button class="btn${g?' gold':''}" data-a="jkOK" data-i="${it.id}" data-n="${q.n}">${q.o?'Trocar':'Encaixar'}</button></div>`}))}`}
/* a troca em si: nunca muda o número de peças que tens */
function jkTroca(H,id,n){n=+n;const i=A.stash.findIndex(q=>q.id===id),it=A.stash[i];if(!it||!BASE[it.b].jk||!H.tree.includes(n)||!TREE[n]||TREE[n].t!==4)return null;const o=H.jw[n];if(o)A.stash.splice(i,1,o);else A.stash.splice(i,1);H.jw[n]=it;it.nw=0;trU=[];return{it,o}}
/* "Equipar o melhor do Baú" punha a Joia num espaço que não existe e ela desaparecia: se alguma lá ficou, volta para o Baú */
{const f0=fixSave;fixSave=function(o){const r=f0(o);for(const H of r.heroes||[])if(H){if(H.pf!=='d'&&H.pf!=='e')delete H.pf;if(H.eq&&H.eq.joia){r.stash.push(H.eq.joia);delete H.eq.joia}}return r}}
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
 open('sock',j?'Trocar Joia':'Escolher Joia',`${j?`<div class="jkl"><div class="jkc">${jsArt(j)}<div><small>${jkNome(H,n)} · em uso</small><b style="color:${RC[j.r]}">${esc(itName(j))}</b><span>${jkMods(H,j,n)}</span></div><button class="btn" data-a="unsock" data-n="${n}">Tirar</button></div></div>`:''}${L.length?`<h3>${j?'Trocar por':'No Baú'}</h3><div class="jkr">${L.map(({i,q},k)=>row(itUrl(i),`<i style="font-style:normal;color:${RC[i.r]}">${esc(itName(i))}</i>`,jkPc(q)+jkMods(H,i,n),`<i class="${sbd(q.p)}" style="font-style:normal">${pc(q.p)}</i>`,`data-a="sockOK" data-i="${i.id}"`,!k&&q.p>=MELJ?'on':'')).join('')}</div>`:'<p>Não tens Joias no Baú. Caem a partir das dungeons de nível 12.</p>'}`,{back:jkDe})};
const jkFim=()=>{const d=jkDe;jkDe='pass';if(d==='heroi')ACT.heroi({});else{sheet='x';sheetPass()}},sockJ=ACT.sock,unsockJ=ACT.unsock;
Object.assign(ACT,{
 jkOK(d){const r=jkTroca(Hc(),d.i,d.n);if(!r)return;closeP();S1('gema',refr);jkDiz(r)},
 jkT(d){const n=+d.n,H=Hc();if(!H.jw[n])return;closeP();TV.sel=n;jkDe=sheet==='heroi'?'heroi':'pass';sfx('clique');sheetSock(n)},
 sock(d){jkDe='pass';sockJ(d)},
 sockOK(d){const r=jkTroca(Hc(),d.i,TV.sel);if(!r)return;S1('gema',()=>{const p=jkDe!=='heroi';jkFim();if(p)jsCai(TV.sel)});jkDiz(r)},
 unsock(d){if(sheet==='sock'&&jkDe==='heroi'){const H=Hc(),j=H.jw[d.n];if(!j)return;A.stash.push(j);delete H.jw[d.n];trU=[];S1('clique',jkFim);return}unsockJ(d)}});
/* ---------- Joias do Tempo antigas ----------
   Os atributos guardam-se pelo número na tabela AF. Os 12 desta Joia ficam no fim e foram empurrados quando entraram atributos novos antes deles,
   por isso as que caíram entre a 1.ª árvore com Joias do Tempo e a Reforja apontavam para o atributo errado e a ficha não abria.
   Aqui cada uma volta a ter os atributos com que caiu. Atributos novos na tabela AF: acrescentar sempre DEPOIS destes. */
const JKV0=AF.findIndex(a=>a.n==='Do Eco'&&a.k==='dmgP'&&a.dec),JKVN=12,JKVA=[395,386,366,361];
function jkVelha(it){if(JKV0<0||it.u||!it.m.length)return false;const cabe=(m,s)=>{const i=m[0]-s,a=AF[JKV0+i];return i>=0&&i<JKVN&&a&&a.v[m[1]]?{ok:m[2]>=a.v[m[1]][0]-.051&&m[2]<=a.v[m[1]][1]+.051}:null};
 const nota=(M,s)=>{let n=0;for(const m of M){const c=cabe(m,s);if(!c)return-1;n+=c.ok?2:1}return n},melhor=(M,S)=>{let b=null,v=0;for(const s of S){const n=nota(M,s);if(n>v){v=n;b=s}}return b};
 let M=it.m,s=melhor(M,[JKV0,...JKVA]);/* melhorada já depois da mudança: só os atributos de fora da zona atual são antigos */if(s==null){M=it.m.filter(m=>m[0]<JKV0);s=melhor(M,JKVA)}
 if(s==null||s===JKV0)return false;for(const m of M)m[0]+=JKV0-s;return true}
/* percorre o save inteiro (Baú, heróis, Mercado, Mercador); um escalão que já não exista passa para o mais próximo, para a ficha abrir sempre */
function jkVelhas(r){let n=0;const w=(x,p)=>{if(!x||typeof x!=='object'||p>9)return;if(Array.isArray(x)){for(const q of x)w(q,p+1);return}if(typeof x.b==='string'&&Array.isArray(x.m)&&BASE[x.b]){if(x.b==='jo_tempo'&&jkVelha(x))n++;if(!x.u&&x.m.some(m=>!Array.isArray(m)||!AF[m[0]]))x.m=x.m.filter(m=>Array.isArray(m)&&AF[m[0]]);if(!x.u)for(const m of x.m){const v=AF[m[0]].v;if(!v[m[1]])m[1]=Math.max(0,Math.min(v.length-1,m[1]|0))}return}for(const k in x)w(x[k],p+1)};
 if(r)for(const k in r)if(k!=='wd'&&k!=='maps')w(r[k],0);return n}
{const f0=fixSave;fixSave=function(o){const r=f0(o);jkVelhas(r);return r};if(typeof A!=='undefined'&&A&&A.stash)jkVelhas(A)}
