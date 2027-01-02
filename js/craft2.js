'use strict';
/* ===== CATALISADORES, NÍVEIS DAS ESSÊNCIAS, OSSOS COM ESCOLHA E RECEITAS: regras =====
   Catalisador: anéis e amuletos ganham Qualidade de um só tipo (it.qt, it.q): cada 1% aumenta 1% os atributos desse tipo (ver modL, em afixos.js).
   Essências: k1 = Menor, k = Normal, k3 = Maior. As de sempre são as Normais.
   Ossos Antigos: a peça guarda três atributos (it.oe) até escolheres um. Receitas: 3 de um nível fazem 1 do seguinte. */
const CAT={
 carne:{n:'Catalisador de Carne',s:'Carne',c:'#ff6a5a',g:'Vida e Mana',k:'life lifeP mana manaP regen regenP manaR lok mok leech lepL lepM recL recM'},
 prisma:{n:'Catalisador de Prisma',s:'Prisma',c:'#c0dcff',g:'Resistências',k:'resA resF resC resL resX'},
 rocha:{n:'Catalisador de Rocha',s:'Rocha',c:'#b0a890',g:'Defesas',k:'ar ev es arP evP esP block dr'},
 ferro:{n:'Catalisador de Ferro',s:'Ferro',c:'#d8843a',g:'Ataques e Dano Físico',k:'addPh qPh physP atkP as acc moreA'},
 tempes:{n:'Catalisador da Trovoada',s:'Trovoada',c:'#ffd84a',g:'Fogo, Gelo e Raio',k:'fireP coldP lightP eleP qF qC qL addF addC addL gF gC gL pen shockE frzB ignC expE'},
 vazio:{n:'Catalisador do Vazio',s:'Vazio',c:'#b45aff',g:'Caos e Dano ao Longo do Tempo',k:'chaosP gX addX poisC dot ailD'},
 verbo:{n:'Catalisador do Verbo',s:'Verbo',c:'#6a8aff',g:'Feitiços, Crítico, Auras e Guardiões',k:'spP moreS cs crit critM critS critA auraE curE minP'},
 pacto:{n:'Catalisador do Pacto',s:'Pacto',c:'#7ae08a',g:'Força, Destreza e Inteligência',k:'str dex int atr'}};
for(const k in CAT)CAT[k].K=new Set(CAT[k].k.split(' '));CUR.cat=CAT;const CTMX=20,CTP=5,ctPeca=it=>['anel','amuleto'].includes(BASE[it.b].sl);
const ctTem=(it,c)=>it.m.some(m=>(it.u?[m[0]]:AF[m[0]].ks&&!AF[m[0]].r?AF[m[0]].ks:[AF[m[0]].k]).some(k=>CAT[c].K.has(k)));
function ctErr(it,c){if(!CAT[c])return'Catalisador desconhecido.';if(!ctPeca(it))return'Só serve em anéis e amuletos.';if(it.co)return'Este item está corrompido.';if(!ctTem(it,c))return'Esta peça não tem atributos de '+CAT[c].g+'.';return it.qt===c&&(it.q||0)>=CTMX?'Já tem 20% desta Qualidade.':0}
function ctFaz(it,c){const e=ctErr(it,c);if(e)return e;it.q=it.qt===c?Math.min(CTMX,(it.q||0)+CTP):CTP;it.qt=c;delete it.vi;return 0}
/* ---------- Essências ---------- */
for(const k of Object.keys(ESS)){const o=ESS[k],r=o.n.replace('Essência ','');ESS[k+'1']={...o,n:'Essência Menor '+r,v:1,bs:k};ESS[k+'3']={...o,n:'Essência Maior '+r,v:3,bs:k}}
const ESB=Object.keys(ESS).filter(k=>!ESS[k].v);
/* o que cai: as Menores vêm aos pares; as Maiores só a partir do nível 55 */
const essSai=L=>{const k=pick(ESB),x=Math.random();return L>=55&&x<.1?{id:k+'3',n:1}:x>.68?{id:k+'1',n:2}:{id:k,n:1}};
/* ---------- Ossos Antigos ---------- */
function osFaz(it){const L=[],us=new Set();for(let i=0;i<3;i++){const c={...it,m:it.m.map(m=>[...m])};delete c.oe;if(!(addAff(c,null,a=>a.des&&!us.has(grp(a)))||addAff(c,null,a=>!a.des&&!a.bs&&!us.has(grp(a)))))break;const m=c.m[c.m.length-1];us.add(grp(AF[m[0]]));L.push(m)}if(L.length===1)it.m.push(L[0]);else if(L.length)it.oe=L}
function osEscolhe(it,i){const m=it.oe&&it.oe[i];if(!m)return false;it.m.push(m);delete it.oe;return m}
const OSP='Escolhe primeiro um dos atributos do Osso Antigo.';
{const e0=craftErr;craftErr=function(it,o){return it.oe?OSP:e0(it,o)};const f0=fjErr;fjErr=function(it,k){return it.oe?OSP:f0(it,k)};const c0=ctErr;ctErr=function(it,c){return it.oe?OSP:c0(it,c)}}
/* ---------- receitas ---------- */
const RCF={trans:3,aum:3,regio:3,exal:3,caos:3};
/* conjunto completo de Raros de nível 60 ou mais: uma arma (e o que vai na outra mão), cinco de armadura, cinto, amuleto e dois anéis. Usa as piores para o teu herói e nunca as protegidas */
function rcConj(){const H=Hc(),L=A.stash.filter(i=>!(typeof bauPr==='function'?bauPr(i):i.lk)&&i.r===2&&!i.u&&!i.oe&&!i.ex&&i.il>=60&&!i.m.some(m=>m[4])&&!BASE[i.b].jk&&!isFl(BASE[i.b])),g=i=>fits(H,i)?cmpItem(H,i).p:-9,S={};for(const i of L){const q=BASE[i.b],s=q.sl;(S[s]=S[s]||[]).push(i)}for(const s in S)S[s].sort((a,b)=>g(a)-g(b));const P=[],tira=(s,n=1)=>{for(let j=0;j<n;j++){const i=S[s]&&S[s].shift();if(!i)return false;P.push(i)}return true},fa=[];
 const ar=S.arma&&S.arma.find(i=>BASE[i.b].w.two);if(ar){P.push(ar)}else{if(!tira('arma'))fa.push('arma');if(!tira('mao'))fa.push('escudo, foco ou aljava')}for(const s of['elmo','peito','luvas','botas','cinto','amuleto'])if(!tira(s))fa.push(s);const na=(S.anel||[]).length;if(!tira('anel',2))fa.push(na===1?'1 anel':'2 anéis');return{P,fa,n:!fa.length&&P.every(i=>i.il>=75)?3:2}}
/* lista do que se pode fazer agora: [id, de, quantos, para, tem] */
function rcLista(){const L=[];for(const k of OMF){L.push(['o:'+k,'orb',k,3,k+2,A.orb[k]||0],['o:'+k+2,'orb',k+2,5,k+3,A.orb[k+2]||0])}for(const k of ESB)L.push(['e:'+k+1,'ess',k+'1',3,k,A.ess[k+'1']||0],['e:'+k,'ess',k,3,k+'3',A.ess[k]||0]);return L}
function rcFaz(id,tudo){const r=rcLista().find(q=>q[0]===id);if(!r||r[5]<r[3])return 0;const M=A[r[1]],n=tudo?Math.floor(M[r[2]]/r[3]):1;M[r[2]]-=n*r[3];M[r[4]]=(M[r[4]]||0)+n;cnt('rc',n);return n}
function rcConjFaz(){const c=rcConj();if(c.fa.length)return 0;const s=new Set(c.P);A.stash=A.stash.filter(i=>!s.has(i));A.orb.caos=(A.orb.caos||0)+c.n;cnt('rc');return c.n}
/* ---------- de onde vêm os Catalisadores: Fendas, chefes e, às vezes, qualquer monstro ---------- */
{const ct=(x,y)=>drop(x,y,{k:'cur',c:'cat',id:pick(Object.keys(CAT))});const m0=mechDone;mechDone=function(o){m0(o);if(o.k==='fenda'&&!o.tt0&&G.L>=15){ct(o.x,o.y);if(Math.random()<.35)ct(o.x,o.y)}};
 const d0=dropLoot;dropLoot=function(e,src){d0(e,src);if(e.imo||G.def.st||G.L<15)return;if(Math.random()<(e.boss?.2:.0014*(src?3:[1,2,5.5,0][e.rar]||0)*(e.add?.15:1)))ct(e.x,e.y)}}
/* progresso: o que estiver estragado sai */
{const f0=fixFj;fixFj=function(r){f0(r);const o={};if(r.cat&&typeof r.cat==='object')for(const k in CAT){const n=Math.floor(+r.cat[k]||0);if(n>0)o[k]=n}r.cat=o;const L=[...(Array.isArray(r.stash)?r.stash:[])];for(const H of Array.isArray(r.heroes)?r.heroes:[])if(H&&typeof H==='object')for(const c of[H.eq,H.ws])if(c&&typeof c==='object')L.push(...Object.values(c));
 for(const i of L){if(!i||typeof i!=='object')continue;if('qt'in i&&(!CAT[i.qt]||!(i.q>0)))delete i.qt;if('vi'in i&&!Number.isInteger(i.vi))delete i.vi;if('oe'in i&&!(Array.isArray(i.oe)&&i.oe.length&&i.oe.every(m=>Array.isArray(m)&&AF[m[0]]&&AF[m[0]].v[m[1]])))delete i.oe}}}
CHL.push(['ct1','Polir o Brilho','Usa 10 Catalisadores',()=>A.st.ct||0,10,{o:['regio2',2]}],['rc1','Alquimista de Bolso','Faz 20 receitas',()=>A.st.rc||0,20,{o:['exal2',2]}],['es3','Gota Perfeita','Usa uma Essência Maior',()=>A.st.es3||0,1,{o:['caos2',2]}]);
