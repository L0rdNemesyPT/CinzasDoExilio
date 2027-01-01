'use strict';
/* ===== DOIS ESPAÇOS IGUAIS: ANÉIS E ELIXIRES =====
   Diz em qual dos dois a peça nova rende mais, com o que ganhas e perdes em cada troca. */
const PARN={anel1:'1.º anel',anel2:'2.º anel',elixir1:'1.º elixir',elixir2:'2.º elixir'};
/* pôr esta peça neste espaço: dano, defesa e total em relação ao que usas agora */
function cmpNo(H,it,s,A0){const A=A0||heroPow(H,null,1);return{...cmpDif(s,A,powCom(H,eqWith(H.eq,it,s).eq,A)),o:H.eq[s]||null}}
/* os dois lados, ou null se a peça só tem um sítio possível (o mesmo Elixir não conta duas vezes) */
function pares(H,it){const b=BASE[it.b],L=equipSlots(b);if(L.length<2)return null;if(b.ek){const k=i=>i&&(i.u||BASE[i.b].ek),n=k(it);if(L.some(s=>k(H.eq[s])===n))return null}
 const A=heroPow(H,null,1),R=L.map(s=>cmpNo(H,it,s,A));R.m=R[1].p>R[0].p+1e-9?1:0;R.v=cmpV(R[R.m]);R.ok=R.v==='sim';return R}
/* o que muda no herói fora dos Elixires (o efeito de um Elixir só conta enquanto dura, por isso não se lista) */
function parMuda(H,it,q){if(BASE[it.b].ek)return[];const a=stats(H),b=stats(H,eqWith(H.eq,it,q.s).eq),o=[],D=(n,x,y,u='')=>{const v=Math.round(y)-Math.round(x);if(v)o.push([n,v,u])};D('Vida',a.life,b.life);D('Escudo',a.es,b.es);D('Mana',a.mana,b.mana);D('Armadura',a.ar,b.ar);D('Evasão',a.ev,b.ev);
 for(let i=1;i<5;i++)D('Resist. '+ELN[i],a.resC[i],b.resC[i],'%');D('Espírito',a.sp,b.sp);D('Raridade',a.g('rar'),b.g('rar'),'%');D('Vel. de movimento',a.ms*100,b.ms*100,'%');return o}
/* o porquê de uma troca com perdas */
function cmpPor(c){const g=c.d>=c.e,L=[`ganhas <i class="up">${pc(Math.max(c.d,c.e))}</i> de ${g?'dano':'defesa'}`],m=Math.min(c.d,c.e);if(m<=-.0005)L.push(`perdes <i class="dn">${pc(-m).slice(1)}</i> de ${g?'defesa':'dano'}`);if(c.off)L.push(c.off>1?`desligas ${c.off} auras`:'desligas uma aura');if(c.hab)L.push(c.hab>1?`${c.hab} habilidades deixam de servir`:'uma habilidade deixa de servir');return L.length>1?L.slice(0,-1).join(', ')+' e '+L[L.length-1]:L[0]}
const cmpIg=c=>!c.fl&&Math.max(c.d,c.e)<.0005&&c.p<-.0005?'Um pouco pior do que o que usas':!c.fl&&Math.min(c.d,c.e)<-.06?`No geral fica igual: ${cmpPor(c)}`:'Quase igual ao que usas: não compensa trocar só por isto';
const pfTx=H=>PFN[H.pf]&&H.pf!=='m'?`<small>A contar com a tua preferência: ${PFN[H.pf].toLowerCase()}</small>`:'';
/* a peça nova com as runas e a Qualidade da que usas, e o que falta para lá chegar (a vermelho o que não tens) */
function prBox(H,it){const r=fits(H,it)&&cmpPr(H,it);if(!r)return'';const{c,v,f}=r,L=[],x=(n,t,h)=>L.push(`<i class="${h>=n?'up':'dn'}">${n>1?n+'× ':''}${t}</i>`),R={};for(const k of f.ru)R[k]=(R[k]||0)+1;for(const k in R)x(R[k],RUNE[k].n,A.rune[k]||0);if(f.so)x(f.so,ORB.artif.n,A.orb.artif||0);if(f.q)x(f.q,ORB.sucata.n,A.orb.sucata||0);
 const q=f.ru.length&&f.q?'as mesmas runas e Qualidade':f.ru.length?'as mesmas runas':'a mesma Qualidade';
 return`<div class="msg fr parv pr${v==='sim'?' sim':v==='troca'?' meio':''}">Com ${q} da que usas: <b>${pc(c.p)}</b> no geral<span>Dano <i class="${sbd(c.d)}">${pc(c.d)}</i> · Defesa <i class="${sbd(c.e)}">${pc(c.e)}</i></span><small>Precisa de: ${L.join(', ')}</small></div>`}
const pfHTML=H=>`<div class="pfs"><span>O que preferes neste herói</span><div class="seg">${Object.keys(PFN).map(k=>`<button class="${(H.pf||'m')===k?'on':''}" data-a="hPf" data-v="${k}">${PFN[k]}</button>`).join('')}</div></div>`;
/* dano, defesa e o resumo em palavras, para qualquer peça de um só espaço */
function cmpBox(H,it,q){if(q.fl)return'';const v=cmpV(q),o=H.eq[q.s],T=v==='sim'?o?`Melhor do que o que usas: <b>${pc(q.p)}</b> no geral`:'Não tens nada neste espaço':v==='troca'?'É uma troca: '+cmpPor(q):v==='igual'?cmpIg(q):`Pior do que o que usas: <b>${pc(q.p)}</b> no geral`;
 return`<div class="msg fr parv${v==='sim'?' sim':v==='troca'?' meio':''}">${T}${pfTx(H)}</div><div class="cmp"><div>Teu dano<b class="${sbd(q.d)}">${pc(q.d)}</b></div><div>Resistência a golpes<b class="${sbd(q.e)}">${pc(q.e)}</b></div></div>${prBox(H,it)}`}
/* os dois cartões lado a lado; com botões só quando a peça já é tua. sbd e pc vêm de ui.js */
function parHTML(H,it,bt){const R=pares(H,it);if(!R)return'';const an=BASE[it.b].sl==='anel',ok=BASE[it.b].l<=H.lv,uma=R.find(q=>!q.o);
 const v=R.ok?`Troca pelo <b>${PARN[R[R.m].s]}</b>`:R.v==='troca'?`No <b>${PARN[R[R.m].s]}</b> ${cmpPor(R[R.m])}`:R.v==='igual'?cmpIg(R[R.m]):`Não compensa trocar: ${an?'os anéis':'os elixires'} que usas são iguais ou melhores`,vz=uma&&R.v!=='nao'&&!R[R.m].o?`Tens o <b>${PARN[R[R.m].s]}</b> vazio`:v;
 return`<div class="msg fr parv${R.ok?' sim':R.v==='troca'?' meio':''}">${vz}${pfTx(H)}</div><div class="par">${R.map((q,i)=>{const m=parMuda(H,it,q),g=(R.ok||R.v==='troca')&&R.m===i,l=(c,L)=>L.map(([n,x,u])=>`<span class="${c}">${x>0?'+':'−'}${int(Math.abs(x))}${u} ${n}</span>`).join('');
  return`<div class="pc${g?' on':''}"><small>${PARN[q.s]}</small>${q.o?`<img src="${itUrl(q.o)}" alt=""><b class="pn" style="color:${RC[q.o.r]}">${esc(itName(q.o))}</b>`:'<b class="pn" style="color:var(--dim)">Vazio</b>'}<dl><dt>Dano</dt><dd class="${sbd(q.d)}">${pc(q.d)}</dd><dt>Defesa</dt><dd class="${sbd(q.e)}">${pc(q.e)}</dd><dt>No geral</dt><dd class="${sbd(q.p)}">${pc(q.p)}</dd></dl>${m.length?'<div class="pm">':'<div style="flex:1">'}${l('up',m.filter(x=>x[1]>0))}${l('dn',m.filter(x=>x[1]<0))}</div>${q.off?`<div class="dn pw">Desliga ${q.off>1?q.off+' auras':'uma aura'}</div>`:''}${bt?`<button class="btn${g?' gold':''}" data-a="equip" data-i="${it.id}" data-s="${q.s}"${ok?'':' disabled'}>${ok?q.o?'Trocar este':'Equipar aqui':'Nível '+BASE[it.b].l}</button>`:''}</div>`}).join('')}</div>`}
/* as peças que tens nos dois espaços, inteiras, para leres os atributos */
const parEq=H=>L=>L.filter(s=>H.eq[s]).map(s=>`<h3>${PARN[s]}</h3>`+itemHTML(H.eq[s])).join('');
