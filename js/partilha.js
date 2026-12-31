'use strict';
/* ===== GEMAS LAPIDADAS DE TODOS =====
   A.gm guarda o melhor de cada gema lapidada, para todos os heróis: sk e au = nível, su = suportes, sul = nível do suporte, skq = qualidade, sks = espaços abertos.
   Cada herói continua a ter as suas em H (é o que as contas, as lutas e o co-op leem): aqui só se junta o que ele tem à arca e se lhe dá o que falta.
   Nada baixa: um herói só recebe até ao nível de gema que o nível e os atributos dele deixam, e o resto espera. O que está na barra, as auras ligadas e as ligações de suportes são de cada um. */
const GMK=['sk','au','sul','skq','sks'],gmVaz=()=>({sk:{},au:{},su:[],sul:{},skq:{},sks:{}}),gmObj=o=>o&&typeof o==='object'&&!Array.isArray(o);
/* um save estragado não pode dar gemas que não existem */
function gmLimpa(g){const r=gmVaz();if(!gmObj(g))return r;const mx={sk:20,au:20,sul:SUMX,skq:20,sks:SLMX},ha={sk:k=>SK[k]&&!SK[k].hid,au:k=>AU[k],sul:k=>SU[k],skq:k=>SK[k],sks:k=>k.startsWith('a_')?AU[k.slice(2)]:SK[k]};for(const c of GMK)if(gmObj(g[c]))for(const k in g[c]){const v=Math.min(mx[c],Math.floor(+g[c][k]));if(v>=1&&ha[c](k))r[c][k]=v}if(Array.isArray(g.su))r.su=[...new Set(g.su)].filter(s=>SU[s]);return r}
/* herói -> arca */
function gmJunta(a,H){const g=a.gm||(a.gm=gmVaz());if(!H)return g;for(const c of GMK)for(const k in H[c]||{})if(H[c][k]>(g[c][k]||0)&&!(c==='sk'&&(!SK[k]||SK[k].hid)))g[c][k]=H[c][k];for(const s of H.su||[])if(SU[s]&&!g.su.includes(s))g.su.push(s);return g}
const gmPode=(S,k,n)=>{const p=atPede(SK[k],n),v={s:S.str,d:S.dex,i:S.int};for(const a in p)if(v[a]<p[a])return false;return true};
/* arca -> herói em jogo */
function gmDa(H){if(!H||!A)return;const g=gmJunta(A,H),cp=gemLv(H.lv);let S=null,S2=null;
 for(const k in g.sk){const o=SK[k],c=H.sk[k]||0,m=Math.min(g.sk[k],cp);if(m<=c||(o.lv||1)>H.lv)continue;if(!S){S=stats(H);S2=ws2(H)}const b=H.bar.find(b=>b&&b.id===k);let n=c;for(let q=m;q>c;q--){if(!(H.old&&H.old[k])&&!gmPode(S,k,q)&&!(S2&&gmPode(S2,k,q)))continue;/* os suportes ligados também pedem atributos: não os deixar sem eles */if(b&&b.su.length&&!faltaSup(H,S,k,b.su)){H.sk[k]=q;const f=faltaSup(H,S,k,b.su);if(c)H.sk[k]=c;else delete H.sk[k];if(f)continue}n=q;break}if(n>c)H.sk[k]=n;else if(!c)H.sk[k]=1}
 for(const k in g.au){const m=Math.min(g.au[k],cp);if(m>(H.au[k]||0)&&(AU[k].lv||1)<=H.lv)H.au[k]=m}
 for(const s of g.su)if(!H.su.includes(s))H.su.push(s);
 for(const k in g.sul){let t=g.sul[k];while(t>1&&SULV[t]>H.lv)t--;if(t>(H.sul[k]||1))H.sul[k]=t}
 for(const c of['skq','sks'])for(const k in g[c])if(g[c][k]>(H[c][k]||0))H[c][k]=g[c][k]}
/* nível guardado na arca, quando é maior do que o que este herói usa */
const gmMais=(H,t,k)=>{const v=A.gm&&A.gm[t][k]||0;return v>(H[t][k]||0)?v:0};
{const f0=fixSave;fixSave=function(o){const r=f0(o);r.gm=gmLimpa(r.gm);for(const h of r.heroes)gmJunta(r,h);return r};
 if(typeof A!=='undefined'&&A&&A.heroes){A.gm=gmLimpa(A.gm);for(const h of A.heroes)gmJunta(A,h)}
 const s0=save;save=function(){if(canSave&&mode==='home'&&A.heroes)gmJunta(A,Hc());return s0.apply(this,arguments)};
 const h0=goHome;goHome=function(){gmDa(Hc());return h0.apply(this,arguments)};
 const r0=run;run=function(){if(mode==='home')gmDa(Hc());return r0.apply(this,arguments)};
 const p0=ACT.pickH;ACT.pickH=function(d){gmJunta(A,Hc());const h=A.heroes[+d.n];if(h)gmDa(h);return p0.apply(this,arguments)};
 const d0=ACT.delH;ACT.delH=function(){gmJunta(A,Hc());const r=d0.apply(this,arguments);gmDa(Hc());return r};
 /* não gastar uma gema no que a arca já tem */
 const c0=ACT.cutOK;ACT.cutOK=function(d){const H=Hc();gmDa(H);if(cut&&(cut.t==='h'||cut.t==='a')){const t=cut.t==='h'?'sk':'au',v=gmMais(H,t,d.v),n=cut.t==='h'?cutNv(H,cut.l):cut.l;if(v>=n)return toast('Já a tens no nível '+v,'Este herói sobe-a sozinho, com o nível e os atributos dele')}return c0.apply(this,arguments)};
 const g0=sheetGem;sheetGem=function(){if(mode==='home')gmDa(Hc());g0.apply(this,arguments);if(gmT==='c')gmColecao()};
 const f1=sheetSkF;sheetSkF=function(id){f1(id);gmNota('sk',id,'skF')};const a1=popAu;popAu=function(a){a1(a);gmNota('au',a,'gau')}}
/* ---------- o que se vê ---------- */
function gmNota(t,k,p){const v=mode==='home'&&popK===p&&gmMais(Hc(),t,k);if(v)$('popB').insertAdjacentHTML('beforeend',`<div class="msg">Guardada no nível ${v}. ${esc(Hc().n)} usa-a no nível ${Hc()[t][k]||1}, e ela sobe sozinha com o nível${t==='sk'?' e os atributos':''} do herói.</div>`)}
function gmColecao(){const H=Hc(),B=$('shB'),f=B.querySelector('.fil');if(!f)return;const T=gcF==='h'?'sk':gcF==='a'?'au':'';
 f.insertAdjacentHTML('afterend',`<p style="margin:8px 0 0">${A.heroes.length>1?'O que lapidas serve a todos os teus heróis.':'O que lapidas serve a todos os heróis que criares.'} Cada um escolhe o que usa.</p>`);if(!T)return;
 for(const b of B.querySelectorAll('.gcl')){const v=gmMais(H,T,b.dataset.v);if(v)b.querySelector('u').textContent=H[T][b.dataset.v]+'/'+v}
 const D=T==='sk'?SK:AU,L=Object.keys(A.gm[T]).filter(k=>D[k]&&!H[T][k]).sort((a,b)=>(D[a].lv||1)-(D[b].lv||1));if(L.length)B.insertAdjacentHTML('beforeend',`<h3>Mais tarde · ${L.length}</h3><p>Já estão lapidadas. ${esc(H.n)} recebe-as ao chegar ao nível que pedem.</p><div class="orbs">${L.map(k=>`<div class="orb gcl no"><u>${A.gm[T][k]}</u><img src="${skUrl(D[k].ic)}" alt="">${D[k].n}<small style="display:block;color:var(--dim)">Nível ${D[k].lv}</small></div>`).join('')}</div>`)}
if(typeof GMEC!=='undefined')GMEC.push(['Gemas de todos os heróis','#5affd8','Habilidades, auras e suportes lapidados são de todos os teus heróis, tal como o Baú, com o nível, a qualidade e os espaços abertos. Cada herói usa cada gema até ao nível que o nível e os atributos dele deixam, e ela sobe sozinha à medida que ele cresce. A barra e as auras ligadas são de cada um.']);
