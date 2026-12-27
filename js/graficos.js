'use strict';
/* ===== QUALIDADE DOS GRÁFICOS =====
   Fica guardada em cada aparelho e não na save, que é partilhada pela nuvem: o telemóvel fraco pode estar no Baixo e o computador no Alto.
   GR = {q: 0 Baixo, 1 Médio, 2 Alto, 3 à medida; ru: cenário (2 tudo, 1 sem névoa, 0 simples); lz: luz com relevo; fp: 30 imagens por segundo; ao: sombras de contacto (ambient occlusion)} */
const GRK='cinzas-graficos',GRP=[{ru:0,lz:0,fp:1,ao:0},{ru:1,lz:0,fp:0,ao:1},{ru:2,lz:1,fp:0,ao:1}];
const grAuto=()=>{const m=typeof navigator!=='undefined'&&navigator.deviceMemory;return m&&m<=2?0:m&&m<=4?1:2};
function grLe(){let o=null;try{o=JSON.parse(localStorage.getItem(GRK))}catch(e){}if(o&&typeof o==='object'&&[0,1,2].includes(o.ru)){const r={ru:o.ru,lz:o.lz?1:0,fp:o.fp?1:0,ao:o.ao==null?(o.fp&&!o.ru?0:1):o.ao?1:0,av:o.av?1:0};r.q=grQual(r);return r}const q=grAuto();return{q,...GRP[q],av:0}}
const grQual=o=>{const i=GRP.findIndex(p=>p.ru===o.ru&&p.lz===o.lz&&p.fp===o.fp&&p.ao===o.ao);return i<0?3:i};
const GR=grLe(),grGuarda=()=>{GR.q=grQual(GR);try{localStorage.setItem(GRK,JSON.stringify({ru:GR.ru,lz:GR.lz,fp:GR.fp,ao:GR.ao,av:GR.av}))}catch(e){}};
/* muda e volta a desenhar o Esconderijo; as figuras refazem-se porque podem precisar, ou não, dos mapas de luz */
function grPoe(k,v){if(k==='q')Object.assign(GR,GRP[v]||GRP[2]);else GR[k]=v;grGuarda();FQ=GR.fp?.5:1;fqM=.016;if(k==='q'||k==='lz'||k==='ao'){nmT=0;nmV=.016;if(GR.lz&&k!=='ao'){nmPoe(0);nmM=false}SPR.clear();lastOK.clear();RUW.clear()}if(HD&&HD.vila)goHome();HD=null;goHome()}
/* no Baixo só se desenha 30 vezes por segundo: metade do trabalho e da bateria */
const grSalta=ms=>GR.fp===1&&ms<30;
/* se nem assim correr bem, avisa uma única vez por aparelho */
let grM=.016,grT=0;function grLento(dt){if(GR.av||GR.q===0||!(dt>0)||dt>.3)return;grM+=(dt-grM)*.04;if(grM<.045){grT=0;return}if((grT+=dt)>9){grT=0;GR.av=1;grGuarda();toast('O jogo está lento?','Baixa os Gráficos nas Definições, em Ecrã')}}
function grHTML(){const s=(k,L)=>`<div class="seg">${L.map(([v,n])=>`<button class="${GR[k]===v?'on':''}" data-a="gr" data-k="${k}" data-v="${v}">${n}</button>`).join('')}</div>`,p=t=>`<p style="margin:6px 0 0">${t}</p>`;
 return`<h3>Gráficos</h3>${s('q',[[0,'Baixo'],[1,'Médio'],[2,'Alto']])}${p(['Para telemóveis mais fracos. Cenário simples, menos efeitos e menos bateria.','Cenário com mais detalhe, sem névoa e com a luz simples.','Tudo ligado. Gasta mais bateria.','À tua medida, com o que escolheste em baixo.'][GR.q]+' Só muda neste aparelho.')}<h3>Ajustar os gráficos à mão</h3><div class="grj"><span>Luz com relevo</span>${s('lz',[[1,'Ligada'],[0,'Desligada']])}<span>Sombras de contacto</span>${s('ao',[[1,'Ligadas'],[0,'Desligadas']])}<span>Cenário</span>${s('ru',[[2,'Tudo'],[1,'Sem névoa'],[0,'Simples']])}<span>Imagens por segundo</span>${s('fp',[[0,'Normal'],[1,'30, poupa bateria']])}</div>${GR.lz&&nmIni()===false?p('Este aparelho não consegue mostrar a luz com relevo.'):GR.lz&&nmM?p('A luz com relevo desligou-se sozinha porque o jogo estava lento.'):''}`}
