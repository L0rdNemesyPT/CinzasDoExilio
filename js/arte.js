'use strict';
/* ===== ARTE DOS ÍCONES =====
   Há dois conjuntos com os mesmos nomes: o ilustrado (icones/ilus-*.bin, js/ilusk.js), que se usa por omissão, e o pixel art (icones/arte-*.bin, js/artek.js), mais leve, para o nível Baixo ou para quem preferir.
   Enquanto o ilustrado não chega ao aparelho mostra-se o pixel art, por isso o arranque não espera por ele.
   Cada peça é um desenho em pixel art com fundo transparente, feito por testes/arte e guardado em dois pacotes:
   icones/arte-base.bin (itens, orbes, runas, gemas, materiais, menus e molduras) e icones/arte-unicos.bin (Únicos, chegam logo a seguir).
   js/artek.js diz o nome e o tamanho de cada uma. Só se abre a que aparece no ecrã, para gastar pouca memória.
   Para juntar um item novo: acrescenta-se uma linha em testes/arte (pecas.py, materiais.py ou unicos.py) com a chave do item e corre-se testes/arte/faz.sh.
   Nomes: item = chave de BASE · Único = u_<id> · orbe = o_<id> · runa = r_<id> · material = m_<tipo><cor sem #> · símbolo = g_<nome> ou s_<nome>.
   O que ainda não tiver ilustração continua a usar o ícone de antes, por isso nada fica sem desenho. */
const ARX=[{f:['arte-base','arte-unicos'],k:typeof ARTK==='undefined'?[]:ARTK},{f:['ilus-base','ilus-unicos','ilus-habil','ilus-arvore','ilus-dung','ilus-atlas','ilus-hud','ilus-gente','ilus-ecras'],k:typeof ILUK==='undefined'?[]:[...ILUK,...(typeof ILHK==='undefined'?[]:typeof ILTK==='undefined'?[ILHK]:[ILHK,ILTK,...(typeof ILDK==='undefined'||typeof ILAK==='undefined'?[]:[ILDK,ILAK,...(typeof ILGK==='undefined'?[]:[ILGK]),...(typeof ILPK==='undefined'?[]:typeof ILEK==='undefined'?[ILPK]:[ILPK,ILEK])])])]}].map(c=>{const m=new Map(),t=c.k.map((s,p)=>{const q=s.split(' ');let o=0;for(let i=0;i<q.length;i+=2){const n=+q[i+1];m.set(q[i],[p,o,n]);o+=n}return o});return{f:c.f,m,t,b:c.f.map(()=>null)}});
let arQ=0,ARB=ARX[0].b,ARM=ARX[0].m;const ARU=new Map();
/* desenhos dos menus que servem mais do que um símbolo */
const ARTN={g_tHero:'mheroi',g_tBau:'mbau',g_tDun:'mportal',g_tGem:'mgemas',g_tPas:'marvore',g_tTrof:'mtrofeu',g_tCasa:'mvila',g_tVolta:'mvolta',g_tExer:'mexer',g_tLivro:'livro','g_volcano#e08aff':'mtemplo','g_skull#ff9a4a':'muniq'};
const arPac=async(p,c=0)=>{const X=ARX[c],r=await fetch(`icones/${X.f[p]}.bin?v=${X.t[p]}`);if(!r.ok)throw new Error(X.f[p]);const b=await r.blob();if(b.size!==X.t[p])throw new Error('tamanho');X.b[p]=b;if(c)arGuarda(X.f[p],b)};
/* na primeira visita o jogo ainda não tem quem guarde ficheiros: põe-se aqui, para não os receber outra vez */
async function arGuarda(f,b){try{if(!navigator.serviceWorker||navigator.serviceWorker.controller)return;await navigator.serviceWorker.ready;const u=new URL(`icones/${f}.bin`,location.href).href;for(const k of await caches.keys())if(k.startsWith('cinzas-')&&k!=='cinzas-letras'){const c=await caches.open(k);if(!await c.match(u))await c.put(u,new Response(b))}}catch(e){}}
/* o primeiro pacote é esperado no arranque; o dos Únicos vem por trás e, até chegar, mostra-se a peça de base.
   Se a rede falhar, volta a tentar por trás e troca os ícones quando chegarem */
/* passa a mostrar um conjunto que já esteja no aparelho */
function arUsa(c){if(arQ===c&&document.documentElement.classList.contains('arte'))return;arQ=c;ARB=ARX[c].b;ARM=ARX[c].m;const v=[...ARU.values()];ARU.clear();setTimeout(()=>v.forEach(u=>u&&URL.revokeObjectURL(u)),9000);document.documentElement.classList.toggle('ilus',c===1);if(typeof dtMuda==='function')dtMuda();arPele()}
const arVe=()=>{if(typeof mode!=='undefined'&&mode==='home'&&!popK&&['heroi','baul','cole','mk','loja','dung'].includes(sheet))refr()};
async function arTenta(p,ok,ms=2500,c=0){for(let i=0;i<6;i++){await new Promise(f=>setTimeout(f,ms*(i+1)));try{await arPac(p,c);return ok()}catch(e){}}}
/* o conjunto c, primeiro a base e depois os Únicos; devolve quando a base já se vê */
const arConj=c=>{const X=ARX[c],un=()=>{for(let p=X.t.length-1;p>0;p--)if(!X.b[p]){const ok=()=>{if(arQ===c)(p>1?arHab:arVe)()};arPac(p,c).then(ok).catch(()=>{arTenta(p,ok,2500,c)})}},ve=()=>{if(c===1&&!GR.ic||c===0&&GR.ic&&ARX[1].b[0])return;arUsa(c);un()};if(X.b[0]){ve();return Promise.resolve()}return arPac(0,c).then(ve)};
/* já está guardado neste aparelho? */
const arTem=async f=>{try{return!!await caches.match(`icones/${f}.bin`,{ignoreSearch:true})}catch(e){return false}};
/* o jogador mudou a opção: troca logo se já cá estiver, senão quando chegar */
function arTroca(){const c=GR.ic?1:0;if(!ARX[c].m.size||c===arQ&&ARX[c].b[0])return;if(c&&!ARX[1].b[0])arTem('ilus-base').then(t=>{if(!t&&GR.ic)toast('Ícones ilustrados','A receber as imagens, cerca de 8 MB')});arConj(c).then(()=>{if(typeof mode!=='undefined'&&mode==='home'){if(typeof gpBot==='function')gpBot();if(sheet==='cfg')sheetCfg();else arVe()}}).catch(()=>{if(c)arTenta(0,()=>{if(GR.ic)arConj(1).then(arVe)},2500,1)})}
const arLoad=async()=>{if(!ARX[0].m.size)return;const px=()=>arConj(0).catch(()=>{arTenta(0,()=>{arConj(0).then(arVe)})}),il=()=>arConj(1).then(arVe);
 if(!GR.ic||!ARX[1].m.size)return px();
 if(await arTem('ilus-base'))try{return await arConj(1)}catch(e){}
 await px();il().catch(()=>{arTenta(0,()=>{il()},2500,1)})};
/* endereço da ilustração de uma peça, ou null */
function arUrl(n){n=ARTN[n]||n;let u=ARU.get(n);if(u!==undefined)return u;const k=ARM.get(n);if(k){const b=ARB[k[0]];if(!b)return null;u=URL.createObjectURL(b.slice(k[1],k[1]+k[2],'image/webp'))}else u=null;ARU.set(n,u);return u}
/* chave dos ícones antigos: i<base><único>, o<orbe>, m<material><cor> */
const ARK=new Map();
function arChave(k){let q=ARK.get(k);if(!q){q=[];if(k[0]==='i'){const s=k.slice(1);let b='';for(const n in BASE)if(n.length>b.length&&s.startsWith(n)&&(s.length===n.length||UQM[s.slice(n.length)]))b=n;if(b){if(s.length>b.length)q.push('u_'+s.slice(b.length));q.push(b)}}else q.push(k[0]+'_'+k.slice(1).replace('#',''));ARK.set(k,q)}for(const n of q){const u=arUrl(n);if(u)return u}return null}
{const g0=glyph;glyph=function(n,c){return arUrl('g_'+n+c)||arUrl('g_'+n)||arUrl('s_'+n)||g0(n,c)}}
/* o quarto pacote é o da árvore de passivas: ver arvoreui.js */
/* habilidades, auras, suportes e salas do Templo: h_<nome> no terceiro pacote ilustrado (js/ilushk.js). Enquanto não chega, e no pixel art, usa-se icones/habil.webp */
{const h0=habUrl;habUrl=function(k){return arQ===1&&ARX[1].b[2]&&arUrl('h_'+k)||h0(k)}}
/* chegaram as das habilidades: volta a desenhar o ecrã aberto que as mostre */
let arHab=()=>{if(typeof dtMuda==='function')dtMuda();for(const[k,u]of ARU)if(k.startsWith('h_')&&!u)ARU.delete(k);if(typeof mode!=='undefined'&&mode==='home'&&!popK&&['heroi','gemas','pass','sock','dung','fort','templo','vila','finais','baul','mk','loja','cole','exer','craft','desa'].includes(sheet))refr()};
/* ---------- raridade à vista ----------
   As quatro do PoE2, e mais nenhuma: 0 Normal (cinzento), 1 Mágico (azul), 2 Raro (amarelo), 3 Único (castanho). Nomes e cores estão em data.js (RN, RC) */
const arR=it=>it.r,ARNM=RN,ARCR=RC;
function arPele(){const r=document.documentElement,f=(n,u)=>r.style.setProperty(n,`url(${u})`);if(!arUrl('pedra'))return;f('--pd',arUrl('pedra'));f('--mroda',arUrl('mroda'));gI=arUrl('mouro');const gi=$('gI');if(gi)gi.src=gI;
 /* f = moldura da casa quadrada; c = a mesma, com o meio curto, para esticar em caixas compridas */
 for(let i=0;i<4;i++){f('--q'+i,arUrl('f'+i));f('--c'+i,arUrl('c'+i))}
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

/* ---------- uma linha de história nas peças que não são Únicas (as Únicas já têm a sua) ----------
   Duas por família: escalões baixos e altos. Só aparece ao abrir os detalhes, ou logo se a peça não tiver detalhes. */
const LORE={espada:['O fio já não é direito, mas ainda corta.','Forjada para durar mais do que quem a empunha.'],adaga:['Cabe na bota e não faz barulho.','Quem a sente já não a ouve.'],maca:['Pesada, simples e difícil de discutir.','Amolga elmos e convicções.'],machadao:['Serviu para lenha antes de servir para isto.','Cada marca na lâmina teve um nome.'],martelo:['O ferreiro deu-lhe falta no dia seguinte.','O chão lembra-se de cada golpe.'],arco:['A madeira range, a flecha não.','Dobrado durante um inverno inteiro.'],besta:['Lenta a armar, rápida a convencer.','O mecanismo ainda cheira a óleo e a cerco.'],varinha:['Um resto de feitiço ficou preso na ponta.','Treme na mão de quem mente.'],cajado:['Arrancado a uma árvore que não queria.','A pedra no topo está mais quente do que devia.'],bordao:['Gasto por muitos caminhos.','Quieto até ao momento certo.'],lanca:['A distância também é uma armadura.','Já segurou uma ponte sozinha.'],talisma:['Osso, cordel e uma promessa.','A fera lá dentro ainda ouve.'],escudo:['Tem mais marcas do que tinta.','Atrás dele coube uma aldeia.'],aljava:['Couro remendado pela terceira vez.','As flechas saem sem fazer barulho.'],foco:['Mostra as coisas ligeiramente tortas.','Não olhes para ele durante muito tempo.'],elmo:['O último dono baixou a cabeça tarde demais.','Por dentro ainda se ouve o mar, ou outra coisa.'],peito:['As correias foram trocadas. As manchas não.','Feito à medida de alguém que nunca o veio buscar.'],luvas:['Ficaram com o jeito de outras mãos.','Agarram com mais força do que tu.'],botas:['Conhecem o caminho de volta.','Não deixam pegadas na cinza.'],cinto:['Um furo a mais, feito à faca.','Já segurou mais do que calças.'],amuleto:['Usado junto à pele, contra o frio e o resto.','Fica mais leve quando alguém mente.'],anel:['Saiu de um dedo com algum trabalho.','Por dentro tem um nome riscado.'],fvida:['Sabe a ferro e a ervas.','Vermelho demais para ser vinho.'],fmana:['Frio até ao fim da garrafa.','Quem bebe sonha com o fundo do mar.'],joia:['Se a encostares ao ouvido, zumbe.','Se a encostares ao ouvido, zumbe.']};
const loreDe=it=>{const b=BASE[it.b],k=b.jk?'joia':b.w?b.f:b.k||(''+b.sl).replace(/\d$/,''),L=LORE[k];return L?L[(+(it.b.match(/\d+$/)||[0])[0])>3?1:0]:''};
{const h0=itemHTML;itemHTML=function(it){const h=h0(it);if(it.u)return h;const t=loreDe(it);if(!t)return h;const i=h.indexOf('<button class="vd"');return i<0?h.replace(/<\/div>$/,()=>`<div class="lor">${t}</div></div>`):h.slice(0,i)+`<div class="lor dt">${t}</div>`+h.slice(i)}}
