'use strict';
/* ===== O QUE SE OUVE QUANDO CAI LOOT =====
   Repara no que acabou de cair para o teu herói (G.dr) e toca o som certo (somloot.js). Não mexe na luta: só olha.
   Quando cai muita coisa junta ouve-se o mais valioso, e o que o Filtro vende, desmancha ou deixa fica calado.
   Volume próprio: A.cfg.vl, de 0 a 3. Quem nunca lhe mexeu tem Médio, ou nada se tinha os efeitos desligados. */
const VOLL=[0,.34,.68,1.15],ltVol=()=>A.cfg.vl==null?A.cfg.vs?2:0:A.cfg.vl;
let ltS0=null,ltW=null,ltF=0,ltP=0,ltQ=[],ltG=null,ltV=new WeakSet(),ltFim=0;const ltB=new Map();
const LTO=['unico','raro','orbe2','orbe1','metal','lamina','mapa','gema','ouro1','runa','orbe3','anel','unicoB','orbe4'];
/* saída própria, com um limitador para nunca estalar */
{const u0=unlock;unlock=function(){const v=A.cfg.vs;if(ltVol()&&!A.cfg.vm&&!v)A.cfg.vs=1;try{u0()}finally{A.cfg.vs=v}if(AC&&!ltS0){ltS0=AC.createGain();const c=AC.createDynamicsCompressor();c.threshold.value=-9;c.ratio.value=8;c.attack.value=.003;c.release.value=.2;ltS0.connect(c).connect(AC.destination)}volumes()};
 const v0=volumes;volumes=function(){v0();if(AC&&ltS0)ltS0.gain.setTargetAtTime(VOLL[ltVol()]||0,AC.currentTime,.02)}}
function ltGuardaBuf(n,L,R){const b=AC.createBuffer(2,L.length,LTR);b.getChannelData(0).set(L);b.getChannelData(1).set(R);ltB.set(n,b)}
/* prepara os sons um a um, ao lado do jogo; sem Worker, faz-se um de cada vez no Esconderijo */
function ltPrep(){if(ltP||!AC||!ltVol())return;const n=[...LTO,...Object.keys(LTS)].find(k=>!ltB.has(k));if(!n)return;
 if(!ltW&&!ltF)try{ltW=new Worker('js/somloot.js');ltW.onmessage=e=>{ltP=0;ltGuardaBuf(e.data.n,e.data.L,e.data.R);ltPrep()};ltW.onerror=()=>{ltF=1;ltP=0;ltW=null}}catch(e){ltF=1}
 if(ltW){ltP=1;ltW.postMessage(n)}else if(mode==='home')ltGuardaBuf(n,...ltFaz(n))}
{const m0=musTick;musTick=function(now){m0(now);ltPrep()}}
function ltToca(n,{rate=1,g=1,pan=0,em=0}={}){if(!AC||!ltS0||!ltVol()||AC.state!=='running')return false;const b=ltB.get(n);if(!b)return false;const t=AC.currentTime+em,s=AC.createBufferSource(),v=AC.createGain();s.buffer=b;s.playbackRate.value=rate;v.gain.value=g;s.connect(v);if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(pan,-.7,.7);v.connect(p).connect(ltS0)}else v.connect(ltS0);s.start(t);
 /* os sons grandes baixam a luta e a música por um instante */
 if(LTS[n][2]>=5){const d=LTS[n][2]>=7?1.5:.8;for(const[q,x]of[[gS,VOLS[A.cfg.vs]*.8],[gM,VOLM[A.cfg.vm]*.62]]){q.gain.setTargetAtTime(x*.4,t,.04);q.gain.setTargetAtTime(x,t+d,.35)}}return true}
/* ---------- que som tem cada coisa ---------- */
function ltPeca(it){const b=BASE[it.b],w=b.w;if(b.jk)return'joia';if(isFl(b))return'vidro';if(w)return{arco:'madeira',besta:'madeira',varinha:'madeira',cajado:'madeira',bordao:'madeira',talisma:'madeira',maca:'metal',martelo:'metal',machadao:'metal'}[b.f]||'lamina';
 if(b.sl==='anel'||b.sl==='amuleto')return'anel';if(b.sl==='cinto'||b.k==='aljava')return'couro';if(b.k==='foco')return'vidro';return{ar:'metal',ev:'couro',es:'pano'}[b.d]||'couro'}
const LTOR={divino:'orbe4',anul:'orbe3',corr:'orbe3',sorte:'orbe3',extr:'orbe3',exal:'orbe2',caos:'orbe2',regio:'orbe2',artif:'orbe2',osso:'orbe2'};
/* Únicos que só vêm de um chefe ou sítio */
const ltChefe=u=>{const q=UQM[u];return!!(q&&(q.sx||q.pb||q.tp||q.fo||q.un||q.vz))};
/* o que o Filtro vai fazer à peça quando a apanhares, sem lhe mexer: as mesmas regras de takeItem */
function ltFica(it){const f=A.filt,H=Hc(),b=BASE[it.b];if(b.jk&&it.r<3)return true;if(it.u&&!A.uq[it.u])return true;let a=srQuer(it)?'guarda':f['r'+it.r];if(it.r<3&&it.il<f.min&&!isFl(b))a='vende';else if(fatOn()&&fatVale(it,b))a=fatOK(it)?'guarda':f.at.el;
 if(isFl(b)&&it.r<3)return fits(H,it)&&cmpItem(H,it).p>.01;return a==='guarda'||!!(f.up&&fits(H,it)&&gMax(H,it)>.02)}
/* lista de [som, valor, opções] */
function ltSons(d){const R=(k,o)=>[[k,LTS[k][2],o||{}]];
 if(d.k==='gold')return R(d.n>(20+G.L*7)*.6?'ouro2':'ouro1');if(d.k==='orb')return R(LTOR[d.o]||'orbe1');if(d.k==='gem')return R(d.g==='l'?'gemaL':d.g==='q'||d.g==='j'?'orbe2':'gema');
 if(d.k==='rune')return R('anc'.includes(RUNE[d.r].g)?'runaN':'runa');if(d.k==='map')return R('mapa',{rate:1.14-.022*clamp(d.m.t,1,15)});if(d.k==='key')return R('chave');
 if(d.k==='cur')return R({frag:'frag',art:'moeda',fj:'moeda'}[d.c]||'essencia');
 if(d.k!=='item')return[];const it=d.it;if(it.r<3&&!ltFica(it))return[];const p=ltPeca(it),j={rate:.94+Math.random()*.12};if(it.r===3){const k=ltChefe(it.u)?'unicoB':'unico';return[[k,LTS[k][2],{}]]}
 return it.r===2?[[p,2.6,{...j,g:.8}],['raro',2.6,{}]]:[[p,it.r?1.2:1,{...j,g:it.r?.9:.75}]]}
/* a cada imagem: o que é novo no chão */
function ltVe(){if(!G||mode!=='play'||!G.dr)return;if(ltG!==G){ltG=G;ltV=new WeakSet();ltQ=[];ltFim=0}const N=[];for(const d of G.dr)if(!ltV.has(d)){ltV.add(d);N.push(d)}if(!AC||!ltVol()||AC.state!=='running')return;
 const now=AC.currentTime;if(N.length){const h=G.h,X=h?isoX(h.x,h.y):0;for(const d of N.slice(0,60)){const s=ltSons(d);if(s.length)ltQ.push({t:now,v:s[0][1],s,p:h?(isoX(d.x,d.y)-X)/260:0})}}
 if(!ltQ.length||now<ltFim)return;/* espera um instante: o loot do mesmo monstro cai junto */if(now-ltQ[0].t<.05)return;
 ltQ.sort((a,b)=>b.v-a.v);const q=ltQ[0],ou=ltQ.find(x=>x!==q&&x.v<1);let ok=false;for(const[k,,o]of q.s)ok=ltToca(k,{...o,pan:q.v>=5?q.p*.4:q.p})||ok;
 /* ainda a preparar: usa os sons de sempre */if(!ok&&q.v>=2.6)sfx(q.v>=6?'unico':'raro');
 if(ou&&q.v>=1)ltToca(ou.s[0][0],{g:.55,em:.09,pan:ou.p});
 /* dos restantes só esperam vez os que valem muito, sem repetir o mesmo som */const V=new Set([q.s[0][0]]);ltQ=ltQ.filter(x=>x!==q&&x.v>=5&&now-x.t<4&&!V.has(x.s[0][0])&&V.add(x.s[0][0])).slice(0,3);ltFim=now+(q.v>=7?1.5:q.v>=5?.85:q.v>=2.5?.28:.12)}
{const d0=drawGame;drawGame=function(now,dt){d0(now,dt);ltVe()};
 /* os toques antigos de Raro e Único ao cair saem: agora é este ficheiro que os dá */
 const p0=drop;drop=function(x,y,o){const n=G.snd.length;p0(x,y,o);if(o.k==='item'&&G.snd.length>n)G.snd.length=n}}
/* ---------- Definições ---------- */
const LTN=[['Peças',[['lamina','Espadas, lanças e adagas'],['metal','Armaduras de ferro, maças e machados'],['madeira','Arcos, cajados e varinhas'],['couro','Couro, cintos e aljavas'],['pano','Mantos e sedas'],['anel','Anéis e amuletos'],['vidro','Frascos e focos'],['joia','Joias']]],['Raridade',[['raro','Peça Rara'],['unico','Único'],['unicoB','Único de chefe']]],['Orbes',[['orbe1','Orbes comuns'],['orbe2','Orbes bons, como o Exaltado'],['orbe3','Orbes raros, como o da Corrupção'],['orbe4','Orbe Divino']]],['Gemas, runas e mapas',[['gema','Gemas'],['gemaL','Gema de Linhagem'],['runa','Runas'],['runaN','Runas Antigas, Nobres e Núcleos'],['mapa','Pedras-Guia'],['chave','Fragmento do Vazio']]],['Outros',[['ouro1','Ouro'],['ouro2','Muito ouro'],['frag','Fragmentos'],['essencia','Essências, Presságios e Emoções'],['moeda','Artefactos e materiais']]]];
function sheetSons(){open('sons','Sons do loot',`<p>Toca para ouvir. Quando cai muita coisa junta, ouves o mais valioso. O que o teu Filtro vende ou desmancha não faz som.</p>${LTN.map(([t,L])=>`<h3>${t}</h3>${L.map(([k,n])=>`<button class="row lts" data-a="ltO" data-k="${k}"><div><b>${n}</b></div><em>Ouvir</em></button>`).join('')}`).join('')}`,{back:'cfg'})}
{const s0=sheetCfg;sheetCfg=function(){s0.apply(this,arguments);if(sheet!=='cfg')return;const h=[...$('shB').querySelectorAll('h3')].find(e=>e.textContent==='Efeitos de som');if(!h||!h.nextElementSibling)return;const v=ltVol();h.nextElementSibling.insertAdjacentHTML('afterend',`<h3>Sons do loot</h3><div class="seg">${[[0,'Desligados'],[1,'Baixos'],[2,'Médios'],[3,'Altos']].map(([k,n])=>`<button class="${v===k?'on':''}" data-a="cset" data-k="vl" data-v="${k}">${n}</button>`).join('')}</div><button class="btn wide" style="margin-top:8px" data-a="ltS">Ouvir os sons do loot</button>`)};
 const c0=ACT.cset;ACT.cset=function(d){c0.call(ACT,d);if(d.k==='vl'){unlock();ltPrep();ltToca('orbe2')}};
 Object.assign(ACT,{ltS(){unlock();ltPrep();S1('clique',sheetSons)},ltO(d){unlock();if(!ltVol())return toast('Os sons do loot estão desligados','Liga-os nas Definições');const k=d.k;if(ltB.has(k)||!AC){}else ltGuardaBuf(k,...ltFaz(k));const f=()=>{if(k==='raro')ltToca('lamina',{g:.8});ltToca(k)};if(AC&&AC.state!=='running')AC.resume().then(f).catch(()=>{});else f()}})}
