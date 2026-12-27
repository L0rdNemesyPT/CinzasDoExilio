'use strict';
/* ===== ARTE DOS ÍCONES =====
   Cada peça é um desenho em pixel art com fundo transparente, feito por testes/arte e guardado em dois pacotes:
   icones/arte-base.bin (itens, orbes, runas, gemas, materiais, menus e molduras) e icones/arte-unicos.bin (Únicos, chegam logo a seguir).
   js/artek.js diz o nome e o tamanho de cada uma. Só se abre a que aparece no ecrã, para gastar pouca memória.
   Para juntar um item novo: acrescenta-se uma linha em testes/arte (pecas.py, materiais.py ou unicos.py) com a chave do item e corre-se testes/arte/faz.sh.
   Nomes: item = chave de BASE · Único = u_<id> · orbe = o_<id> · runa = r_<id> · material = m_<tipo><cor sem #> · símbolo = g_<nome> ou s_<nome>.
   O que ainda não tiver ilustração continua a usar o ícone de antes, por isso nada fica sem desenho. */
const ARP=['arte-base','arte-unicos'],ARB=[null,null],ARM=new Map(),ARU=new Map();
(typeof ARTK==='undefined'?[]:ARTK).forEach((s,p)=>{const q=s.split(' ');let o=0;for(let i=0;i<q.length;i+=2){const n=+q[i+1];ARM.set(q[i],[p,o,n]);o+=n}ARB['n'+p]=o});
/* desenhos dos menus que servem mais do que um símbolo */
const ARTN={g_tHero:'mheroi',g_tBau:'mbau',g_tDun:'mportal',g_tGem:'mgemas',g_tPas:'marvore',g_tTrof:'mtrofeu',g_tCasa:'mvila',g_tVolta:'mvolta',g_tExer:'mexer',g_tLivro:'livro','g_volcano#e08aff':'mtemplo','g_skull#ff9a4a':'muniq'};
const arPac=async p=>{const r=await fetch(`icones/${ARP[p]}.bin?v=${ARB['n'+p]}`);if(!r.ok)throw new Error(ARP[p]);const b=await r.blob();if(b.size!==ARB['n'+p])throw new Error('tamanho');ARB[p]=b};
/* o primeiro pacote é esperado no arranque; o dos Únicos vem por trás e, até chegar, mostra-se a peça de base.
   Se a rede falhar, volta a tentar por trás e troca os ícones quando chegarem */
const arVe=()=>{if(typeof mode!=='undefined'&&mode==='home'&&!popK&&['heroi','baul','cole','mk','loja'].includes(sheet))refr()};
async function arTenta(p,ok,ms=2500){for(let i=0;i<6;i++){await new Promise(f=>setTimeout(f,ms*(i+1)));try{await arPac(p);return ok()}catch(e){}}}
const arLoad=()=>{if(!ARM.size)return Promise.resolve();const un=()=>arPac(1).then(arVe).catch(()=>{arTenta(1,arVe)}),ok=()=>{arPele();un()};return arPac(0).then(ok).catch(()=>{arTenta(0,()=>{ok();arVe()})})};
/* endereço da ilustração de uma peça, ou null */
function arUrl(n){n=ARTN[n]||n;let u=ARU.get(n);if(u!==undefined)return u;const k=ARM.get(n);if(k){const b=ARB[k[0]];if(!b)return null;u=URL.createObjectURL(b.slice(k[1],k[1]+k[2],'image/webp'))}else u=null;ARU.set(n,u);return u}
/* chave dos ícones antigos: i<base><único>, o<orbe>, m<material><cor> */
const ARK=new Map();
function arChave(k){let q=ARK.get(k);if(!q){q=[];if(k[0]==='i'){const s=k.slice(1);let b='';for(const n in BASE)if(n.length>b.length&&s.startsWith(n)&&(s.length===n.length||UQM[s.slice(n.length)]))b=n;if(b){if(s.length>b.length)q.push('u_'+s.slice(b.length));q.push(b)}}else q.push(k[0]+'_'+k.slice(1).replace('#',''));ARK.set(k,q)}for(const n of q){const u=arUrl(n);if(u)return u}return null}
{const g0=glyph;glyph=function(n,c){return arUrl('g_'+n+c)||arUrl('g_'+n)||arUrl('s_'+n)||g0(n,c)}}
/* ---------- raridade à vista: não muda o item, só o aspeto ----------
   0 Normal · 1 Mágico · 2 Raro · 3 Épico (Raro completo, com os 6 atributos) · 4 Lendário (Único) · 5 Único de chefe */
const arR=it=>it.r<2?it.r:it.r===2?(it.m&&it.m.length>=6?3:2):it.u&&UQM[it.u]&&UQM[it.u].src!=null?5:4;
const ARNM=['Normal','Mágico','Raro','Raro épico','Único lendário','Único de chefe'],ARCR=['#b9b3a6','#7f9fff','#ffd966','#c07bff','#ff9a4a','#ff5a3c'];
function arPele(){const r=document.documentElement,f=(n,u)=>r.style.setProperty(n,`url(${u})`);if(!arUrl('pedra'))return;f('--pd',arUrl('pedra'));f('--mroda',arUrl('mroda'));gI=arUrl('mouro');const gi=$('gI');if(gi)gi.src=gI;
 /* f = moldura da casa quadrada; c = a mesma, com o meio curto, para esticar em caixas compridas */
 for(let i=0;i<6;i++){f('--q'+i,arUrl('f'+i));f('--c'+i,arUrl('c'+i))}
 r.classList.add('arte');if(typeof navUI==='function'&&mode==='home')navUI()}
/* ---------- efeitos de equipar e de recolher (só aspeto) ---------- */
const arMexe=()=>document.documentElement.classList.contains('arte')&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
let ARS=null;const ARF=new Map();
/* a peça acabou de entrar no equipamento deste herói? */
function arNovo(it){const H=Hc(),v=new Set(Object.values(H.eq).filter(Boolean).map(i=>i.id)),t=performance.now();if(ARS&&ARS.h===H)for(const i of v)if(!ARS.v.has(i))ARF.set(i,t);if(!ARS||ARS.h!==H)ARF.clear();ARS={h:H,v};return t-(ARF.get(it.id)??-1e9)<450}
/* antes de equipar, para se saber o que já lá estava */
const arAntes=()=>{const H=Hc();ARS={h:H,v:new Set(Object.values(H.eq).filter(Boolean).map(i=>i.id))}};
/* sem o herói à vista (Baú, por exemplo), a peça brilha a meio do ecrã e desaparece */
function arVoa(it){if(!arMexe()||document.querySelector('.sl.eqp'))return;ARF.clear();ARS=null;const o=document.querySelector('.arv');if(o)o.remove();const d=document.createElement('div');d.className='arv q'+arR(it);d.style.setProperty('--c',ARCR[arR(it)]);d.innerHTML=`<i></i><img src="${itUrl(it)}" alt="">`;document.body.append(d);setTimeout(()=>d.remove(),820)}
/* desenho pequeno ao lado do que o herói vai apanhando na dungeon */
function arLoot(d){switch(d.k){case'orb':return orbUrl(d.o);case'rune':return runeUrl(d.r);case'cur':return curUrl(d.c,d.id);case'map':return mapUrl(d.m);case'key':return keyUrl();case'gem':return d.g==='l'?supUrl(d.id):d.g==='q'?misUrl('prisma',''):d.g==='j'?misUrl('joa',JOAL[d.l].c):gemUrl(d.g==='h'?'#5affd8':d.g==='s'?'#ffd08a':'#ffb0f0')}return''}
{const p0=pickup;pickup=function(d){const L=G.run.log,a=L[L.length-1];p0(d);const b=L[L.length-1];if(b&&b!==a&&ARB[0])b.im=d.k==='item'?itUrl(d.it):arLoot(d)}}
