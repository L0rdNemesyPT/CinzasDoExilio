'use strict';
/* ===== DOIS ESPAÇOS IGUAIS: ANÉIS E ELIXIRES =====
   Diz em qual dos dois a peça nova rende mais, com o que ganhas e perdes em cada troca. */
const PARN={anel1:'1.º anel',anel2:'2.º anel',elixir1:'1.º elixir',elixir2:'2.º elixir'};
/* pôr esta peça neste espaço: dano, defesa e total em relação ao que usas agora */
function cmpNo(H,it,s,A0){const A=A0||heroPow(H,null,1),B=heroPow(H,eqWith(H.eq,it,s).eq,1);return{s,o:H.eq[s]||null,A,B,d:B.dps/Math.max(1,A.dps)-1,e:B.ehp/A.ehp-1,p:B.pw/A.pw-1}}
/* os dois lados, ou null se a peça só tem um sítio possível (o mesmo Elixir não conta duas vezes) */
function pares(H,it){const b=BASE[it.b],L=equipSlots(b);if(L.length<2)return null;if(b.ek){const k=i=>i&&(i.u||BASE[i.b].ek),n=k(it);if(L.some(s=>k(H.eq[s])===n))return null}
 const A=heroPow(H,null,1),R=L.map(s=>cmpNo(H,it,s,A));R.m=R[1].p>R[0].p+1e-9?1:0;R.ok=R[R.m].p>.005;return R}
/* o que muda no herói fora dos Elixires (o efeito de um Elixir só conta enquanto dura, por isso não se lista) */
function parMuda(H,it,q){if(BASE[it.b].ek)return[];const a=stats(H),b=stats(H,eqWith(H.eq,it,q.s).eq),o=[],D=(n,x,y,u='')=>{const v=Math.round(y)-Math.round(x);if(v)o.push([n,v,u])};D('Vida',a.life,b.life);D('Escudo',a.es,b.es);D('Mana',a.mana,b.mana);D('Armadura',a.ar,b.ar);D('Evasão',a.ev,b.ev);
 for(let i=1;i<5;i++)D('Resist. '+ELN[i],a.resC[i],b.resC[i],'%');D('Espírito',a.sp,b.sp);D('Raridade',a.g('rar'),b.g('rar'),'%');D('Vel. de movimento',a.ms*100,b.ms*100,'%');return o}
/* os dois cartões lado a lado; com botões só quando a peça já é tua. sbd e pc vêm de ui.js */
function parHTML(H,it,bt){const R=pares(H,it);if(!R)return'';const an=BASE[it.b].sl==='anel',ok=BASE[it.b].l<=H.lv,uma=R.find(q=>!q.o);
 const v=R.ok?`Troca pelo <b>${PARN[R[R.m].s]}</b>`:R[R.m].p>=.0005?'A diferença é tão pequena que não compensa trocar':`Não compensa trocar: ${an?'os anéis':'os elixires'} que usas são iguais ou melhores`,vz=uma&&R.ok&&!R[R.m].o?`Tens o <b>${PARN[R[R.m].s]}</b> vazio`:v;
 return`<div class="msg fr parv${R.ok?' sim':''}">${vz}</div><div class="par">${R.map((q,i)=>{const m=parMuda(H,it,q),g=R.ok&&R.m===i,l=(c,L)=>L.map(([n,x,u])=>`<span class="${c}">${x>0?'+':'−'}${int(Math.abs(x))}${u} ${n}</span>`).join('');
  return`<div class="pc${g?' on':''}"><small>${PARN[q.s]}</small>${q.o?`<img src="${itUrl(q.o)}" alt=""><b class="pn" style="color:${RC[q.o.r]}">${esc(itName(q.o))}</b>`:'<b class="pn" style="color:var(--dim)">Vazio</b>'}<dl><dt>Dano</dt><dd class="${sbd(q.d)}">${pc(q.d)}</dd><dt>Defesa</dt><dd class="${sbd(q.e)}">${pc(q.e)}</dd><dt>No geral</dt><dd class="${sbd(q.p)}">${pc(q.p)}</dd></dl>${m.length?'<div class="pm">':'<div style="flex:1">'}${l('up',m.filter(x=>x[1]>0))}${l('dn',m.filter(x=>x[1]<0))}</div>${q.B.S.spU>q.B.S.sp&&q.A.S.spU<=q.A.S.sp?'<div class="dn pw">Desliga uma aura</div>':''}${bt?`<button class="btn${g?' gold':''}" data-a="equip" data-i="${it.id}" data-s="${q.s}"${ok?'':' disabled'}>${ok?q.o?'Trocar este':'Equipar aqui':'Nível '+BASE[it.b].l}</button>`:''}</div>`}).join('')}</div>`}
/* as peças que tens nos dois espaços, inteiras, para leres os atributos */
const parEq=H=>L=>L.filter(s=>H.eq[s]).map(s=>`<h3>${PARN[s]}</h3>`+itemHTML(H.eq[s])).join('');
