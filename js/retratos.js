'use strict';
/* ===== RETRATOS =====
   Um só sítio para todas as caras do jogo: os 10 heróis (id = classe) e toda a gente das vilas (id = o de GEN em historia.js), os Mestres e o Mercador.
   As imagens estão em icones/ilus-gente.bin, feitas uma vez por testes/arte/gente.py e retratos2.py: a mesma pessoa tem sempre a mesma cara.
   r_<id> é o retrato; x_<id>_<expressão> é só o pedaço da cara que muda, e ILPP diz onde encaixa. Só se abre a imagem que aparece no ecrã.
   Para juntar alguém: uma linha em gente.py, correr retratos2.py final <id> e gente_i.py, e uma linha em RETI. O que não tiver retrato fica com o boneco de antes.
   Nada daqui mexe nas falas, nas missões ou nos bónus. */
/* id: [moldura, símbolo]. Molduras: 0 jogador, 1 gente, 2 mercador, 3 missão, 4 importante, 5 lendário */
const RETI={guerreiro:[0,'machadao5'],arqueira:[0,'arco5'],feiticeira:[0,'cajado5'],mercenario:[0,'besta5'],monge:[0,'bordao5'],bruxa:[0,'foc5'],cacadora:[0,'lanca5'],druida:[0,'talisma5'],duelista:[0,'espada5'],sombra:[0,'adaga5'],
 iris:[4,'m_mapffd84a'],tome:[1,'w_porto'],berta:[1,'martelo5'],osorio:[1,'w_cripta'],zaida:[1,'fm3'],cobre:[1,'w_minas'],nefer:[1,'w_tumulo'],moira:[1,'h_vinhas'],kanu:[1,'arco3'],teodoro:[1,'h_a_veu'],elvira:[1,'esc5'],bruno:[1,'m_flag'],nara:[1,'pear5'],mateus:[1,'h_sino'],vera:[1,'w_u_espelho'],anselmo:[1,'h_cadaver'],olga:[1,'w_u_farol'],petro:[1,'w_jardim'],um:[5,'w_muralha'],
 helga:[4,'h_a_lobo'],zaco:[4,'adaga5'],doriano:[4,'livro'],mercador:[2,'mouro']};
const retUrl=id=>GR.hu===1&&arQ===1?arUrl('r_'+id):null,reTem=retUrl;
/* moldura de cada um agora: quem tem trabalho para ti leva a de missão */
function retTipo(id){const t=RETI[id]?RETI[id][0]:1;if(t!==1)return t;const H=Hc(),q=QST.find(q=>q.g===id);return H&&q&&qAb(H,q)&&!qFeita(H,q)?3:1}
const retPos=o=>`left:${o[0]}%;top:${o[1]}%;width:${o[2]}%;height:${o[3]}%`;
/* o retrato. k: classes a mais (mini0 = quadrado pequeno) · ex: expressão · t: moldura */
function reHTML(id,k='',ex='',t=retTipo(id)){const u=retUrl(id);if(!u)return'';const P=ILPP[id]||{},f=ILGP['harco'+t],mi=k.includes('mini0'),n=CLS[id]?CLS[id].n:GEN[id]?GEN[id].n:id==='iris'?'Íris':id,s=!mi&&RETI[id]&&arUrl(RETI[id][1]);
 return`<span class="ret ${k} t${t}" data-ret="${id}" style="--r:${(-performance.now()%6000/1000).toFixed(1)}s;--rc:${CC[id]||(GEN[id]?GEN[id].c:'#c8a878')}${mi?'':`;aspect-ratio:${f[4]}`}"><span class="rj"${mi?'':` style="inset:${((f[1]-.022)*100).toFixed(1)}% ${((1-f[0]-f[2]-.022)*100).toFixed(1)}% ${((1-f[1]-f[3]-.022)*100).toFixed(1)}% ${((f[0]-.022)*100).toFixed(1)}%"`}><span class="rb"><img src="${u}" alt="${n}">${P.fecha?`<img class="ol" src="${arUrl('x_'+id+'_fecha')}" alt="" style="${retPos(P.fecha)}">`:''}<img class="xe" alt="" hidden></span><i></i></span><b${mi?'':` style="background-image:var(--harco${t})"`}></b>${s?`<u style="left:50%;top:${((1-.138*f[4])*100).toFixed(1)}%"><img src="${s}" alt=""></u>`:''}</span>`}
/* muda a expressão de um retrato que já está no ecrã; '' volta ao neutro. Se essa pessoa não tiver a variante, fica neutra */
function retEx(e,ex){if(!e)return;const id=e.dataset.ret,o=ex&&ILPP[id]&&ILPP[id][ex],x=e.querySelector('.xe');if(!x||(e.dataset.ex||'')===(o?ex:''))return;e.dataset.ex=o?ex:'';if(!o){x.classList.remove('on');return}const y=x.cloneNode();y.hidden=false;y.classList.remove('on');y.src=arUrl('x_'+id+'_'+ex);y.setAttribute('style',retPos(o));x.after(y);const v=()=>{y.classList.add('on');x.classList.remove('on');setTimeout(()=>x.remove(),380)};if(y.decode)y.decode().then(v,v);else v()}
/* ---------- expressão de cada fala ----------
   A chave é a própria fala, por isso o texto fica onde sempre esteve. [ao cumprimentar, a pedir, a agradecer] */
const RFA={tome:['','preocupado','feliz'],berta:['irritado','preocupado','feliz'],osorio:['misterioso','preocupado','feliz'],zaida:['misterioso','preocupado','feliz'],cobre:['surpreendido','preocupado','feliz'],nefer:['irritado','misterioso','surpreendido'],moira:['irritado','preocupado','feliz'],kanu:['misterioso','preocupado','feliz'],teodoro:['preocupado','preocupado','surpreendido'],elvira:['irritado','preocupado','feliz'],bruno:['triste','preocupado','feliz'],nara:['irritado','irritado','surpreendido'],mateus:['triste','preocupado','feliz'],vera:['feliz','triste','triste'],anselmo:['triste','preocupado','feliz'],olga:['feliz','misterioso','feliz'],petro:['triste','preocupado','feliz'],um:['','','']},
RIR=[['surpreendido','triste','misterioso'],['feliz','preocupado'],['','misterioso'],['preocupado','misterioso'],['','preocupado'],['preocupado',''],['surpreendido','misterioso'],['triste','misterioso'],['feliz','misterioso'],['surpreendido','misterioso'],['preocupado','feliz'],['surpreendido','triste','misterioso'],['triste','preocupado','feliz'],['triste',''],['triste','misterioso'],['triste','triste','preocupado'],['feliz','preocupado','preocupado'],['triste','misterioso'],['triste','preocupado'],['','misterioso'],['preocupado','triste'],['misterioso','triste'],['triste','misterioso'],['surpreendido','triste','preocupado'],['feliz','triste','feliz']],
RFX=new Map();for(const k in RFA){const q=QST.find(q=>q.g===k);[GEN[k].ola,q.p,q.f].forEach((t,i)=>RFX.set(t,RFA[k][i]))}IRIS.forEach((L,i)=>L.forEach((t,j)=>RFX.set(t,(RIR[i]||[])[j]||'')));
/* ---------- a conversa ---------- */
let retT=[];const retPara=()=>{for(const t of retT)clearTimeout(t);retT=[]};
/* o boneco de antes dá lugar ao retrato, com a vila atrás e o nome ao lado. As falas, a missão e os botões são os que fala() escreveu */
function retConversa(k){const B=$('popB'),st=B.querySelector('.stage'),no=B.querySelector('.fnom'),of=B.querySelector('.fof');if(!st||!no||!of||!retUrl(k))return;const a=k==='iris'?HD&&HD.vila||vAtual(Hc()):GEN[k].a,f=st.querySelector('img').src,d=document.createElement('div'),t=retTipo(k),igual=retConversa.k===k&&performance.now()-retConversa.t<900;
 d.className='rfala'+(igual||!hiMexe()?'':' entra');d.style.setProperty('--rc',k==='iris'?GUIA.c:GEN[k].c);d.innerHTML=`<img class="rl" src="${f}" alt="">${reHTML(k,'conv','',t)}<div class="rn"></div>`;const n=d.querySelector('.rn');n.append(no,of);n.insertAdjacentHTML('beforeend',`<small class="rv">${VILA[a].n}</small>${t===3?'<em>Tem trabalho para ti</em>':t===5?'<em>Lendário</em>':''}`);st.replaceWith(d);retConversa.k=k;retConversa.t=performance.now();
 /* a cara acompanha as falas, ao ritmo de quem as lê */
 retPara();const e=d.querySelector('.ret'),L=[...B.querySelectorAll('.dito')].map(p=>[RFX.get(p.textContent)||'',p.textContent.length]);let s=igual?0:240;L.forEach(([x,n])=>{retT.push(setTimeout(()=>{if(e.isConnected)retEx(e,x)},s));s+=900+n*42})}
{const f0=fala;fala=function(k){f0(k);fala.k=k;try{retConversa(k)}catch(e){console.warn('retrato',e)}};const c0=closeP;closeP=function(){retPara();c0.apply(this,arguments)}}
/* nos cartões das vilas e dos Mestres */
{const g0=genU;genU=k=>retUrl(k)||g0(k)}
/* ---------- o Mercador ---------- */
let retLoja=0;
{const s0=sheetShop;sheetShop=function(){s0.apply(this,arguments);if(sheet!=='loja'||!retUrl('mercador'))return;const s=$('shB').querySelector('.abas,.seg');if(!s)return;s.insertAdjacentHTML('afterend',`<div class="rloja" style="--rc:#ffc060">${reHTML('mercador','mini0','',2)}<div><b class="fnom">Mercador</b><small class="fof">${lT==='g'?'Aposta':lT==='o'?'Orbes':lT==='t'?'Tributo':lT==='x'?'Expedição':'Itens'}</small></div></div>`);if(retLoja&&performance.now()-retLoja<2600)retEx($('shB').querySelector('.rloja .ret'),"feliz")};
 for(const k of['buy','gam','bOrb'])if(ACT[k]){const a0=ACT[k];ACT[k]=function(){const o=A.gold;const r=a0.apply(ACT,arguments);if(A.gold<o){retLoja=performance.now();retEx($('shB').querySelector('.rloja .ret'),'feliz')}return r}}}

/* ---------- o herói na dungeon ---------- */
const RZA=new Set(['mercenario','bruxa','druida','duelista','sombra']);
function retHeroi(g,p){const e=$('hPt').querySelector('.ret');if(!e)return;const n=performance.now();if(HI.fz&&n>HI.fz)HI.fz=0;retEx(e,g.over&&!g.win||p<.35?'ferido':HI.fz||g.win||g.bossDead?'feliz':HI.bt&&HI.bt.boss?RZA.has(g.H.c)?'ameacador':'irritado':'')}
/* nas vilas, a cara de cada um ao lado do nome */
{const h0=homeUI;homeUI=function(){h0.apply(this,arguments);if(!HD||!HD.vila)return;for(const b of $('labels').children){const k=b.dataset.p.startsWith('n_')?b.dataset.p.slice(2):b.dataset.p==='loja'?'mercador':'',u=k&&retUrl(k);if(u)b.insertAdjacentHTML('afterbegin',`<img class="lr" src="${u}" alt="">`)}placeL()}}
