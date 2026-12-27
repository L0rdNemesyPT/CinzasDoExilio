'use strict';
/* ===== INSTALAR NO TELEMÓVEL, ABRIR SEM INTERNET E ATUALIZAR ===== */
let instEv=null,instOK=false,instAj=false,swNovo=null,swRec=false;
const instApp=()=>navigator.standalone===true||['standalone','fullscreen','minimal-ui'].some(m=>matchMedia('(display-mode: '+m+')').matches);
/* como a página abriu: depois de ligar o ecrã inteiro no navegador, display-mode deixa de servir para saber isto */
const APPI=instApp(),FSM=matchMedia('(display-mode: fullscreen)').matches,fsPode=!!document.fullscreenEnabled&&!window.claude,fsOn=()=>!!document.fullscreenElement,fsPede=()=>document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});
const instIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
/* na versão do Claude não há instalação: a página vive dentro da aplicação dele */
const instPode=!window.claude&&'serviceWorker'in navigator&&window.isSecureContext;
const instRe=()=>{if(sheet==='cfg'&&!popK){const y=$('shB').scrollTop;sheetCfg();$('shB').scrollTop=y}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;instRe()});
addEventListener('appinstalled',()=>{instEv=null;instOK=true;instAj=false;toast('Jogo instalado','Procura o ícone Cinzas no teu telemóvel');instRe()});
/* ecrã inteiro: a aplicação instalada abre assim; as instaladas antes desta versão pedem-no ao primeiro toque */
function ecraHTML(){if(APPI&&FSM)return'';if(!fsPode)return APPI&&instIOS?'<h3>Ecrã inteiro</h3><p>O jogo já ocupa o ecrã todo. O iPhone não deixa esconder a hora e a bateria.</p>':'';
 if(APPI){const v=A.cfg.fs!==0;return`<h3>Ecrã inteiro</h3><div class="seg"><button class="${v?'on':''}" data-a="fs" data-v="1">Ligado</button><button class="${v?'':'on'}" data-a="fs" data-v="0">Desligado</button></div>`}
 return`<h3>Ecrã inteiro</h3><button class="btn wide" style="margin-top:2px" data-a="fs" data-v="${fsOn()?0:1}">${fsOn()?'Sair do ecrã inteiro':'Ver em ecrã inteiro'}</button>`}
if(fsPode){document.addEventListener('fullscreenchange',()=>instRe());if(APPI&&!FSM)addEventListener('click',e=>{if(A.cfg.fs!==0&&!fsOn()&&!e.target.closest('[data-a="fs"]'))fsPede()},true)}
/* versão, procura de atualizações e novidades */
let swR=null,verT='',verB=false;
function verHTML(){return`<h3>Versão do jogo</h3><p style="margin:0 0 8px"><b style="color:var(--tx,#e8dcc4)">Versão ${VER.n}</b> · ${VER.d}</p>${swNovo?'<button class="btn gold big wide" data-a="atual">Atualizar para a versão nova</button>':instPode?`<button class="btn wide" data-a="procura"${verB?' disabled':''}>${verB?'A procurar…':'Procurar atualização'}</button>`:''}${verT?`<p style="margin:8px 0 0">${verT}</p>`:''}<button class="btn wide" style="margin-top:8px" data-a="novid">Novidades</button>`}
function instHTML(){return verHTML()+instHTML0()}
function instHTML0(){if(!instPode)return'';const nv='';
 if(APPI)return'<h3>Aplicação</h3><p>Estás a jogar na versão instalada. Também abre sem internet.</p>'+nv;
 const pas=L=>'<ol class="inst">'+L.map(t=>'<li>'+t+'</li>').join('')+'</ol>';
 let b='<h3>Instalar no telemóvel</h3>'+(instOK?'<p>O jogo já está instalado. Abre-o pelo ícone <b>Cinzas</b>.</p>':'<p>Fica com ícone próprio, abre em ecrã inteiro e funciona sem internet.</p><button class="btn gold big wide" style="margin-top:2px" data-a="inst">Instalar o jogo</button>');
 if(instAj&&!instOK)b+=instIOS?pas(['Abre esta página no <b>Safari</b>.','Toca no botão <b>Partilhar</b> do Safari e escolhe <b>Adicionar ao ecrã principal</b>.','Abre o jogo pelo ícone e entra na tua conta. O teu jogo vem da nuvem.'])
  :pas(['Abre esta página no <b>Chrome</b>. Dentro de outra aplicação não dá para instalar.','Toca no menu <b>⋮</b>, no canto de cima.','Escolhe <b>Instalar aplicação</b> ou <b>Adicionar ao ecrã principal</b>.'])+'<p>O teu save continua lá, porque a aplicação usa os dados do mesmo navegador.</p>';
 return b+nv}
Object.assign(ACT,{novid(){pop('novid',`<h3 style="margin-top:0">Novidades</h3>${VER.nv.map(([n,L])=>`<h4 style="margin:12px 0 4px;color:#ffe08a">Versão ${n}</h4><ul class="nvl">${L.map(t=>`<li>${t}</li>`).join('')}</ul>`).join('')}`)},
 async procura(){sfx('clique');if(verB)return;if(!navigator.onLine){verT='Estás sem internet. Liga-te e tenta outra vez.';return instRe()}verB=true;verT='';instRe();const t0=Date.now();let ok=false;
  try{const r=swR||await navigator.serviceWorker.getRegistration();if(r){await r.update();ok=true;for(let i=0;i<120&&!swNovo&&(r.installing||r.waiting);i++){if(r.waiting){novoSW(r.waiting);break}await new Promise(f=>setTimeout(f,500))}}}catch(e){}
  if(Date.now()-t0<600)await new Promise(f=>setTimeout(f,600));verB=false;verT=swNovo?'Há uma versão nova. O teu jogo é gravado antes de atualizar.':ok?'Já tens a versão mais recente.':'Não deu para procurar. Verifica a internet e tenta outra vez.';instRe()},
 fs(d){sfx('clique');if(APPI){A.cfg.fs=+d.v;save()}if(+d.v)fsPede().then(instRe);else if(fsOn())document.exitFullscreen().catch(()=>{});instRe()},async inst(){sfx('clique');save();if(!instEv){instAj=!instAj;instRe();return}const e=instEv;instEv=null;e.prompt();const r=await e.userChoice.catch(()=>null);if(!r||r.outcome!=='accepted')instRe()},
 atual(){sfx('clique');if(!swNovo)return;save();swRec=true;swNovo.postMessage('atualizar')}});
let novoSW=()=>{};
if(instPode){
 const novo=novoSW=w=>{if(!w||!navigator.serviceWorker.controller)return;swNovo=w;/* acabou de abrir e está no Esconderijo: atualiza já; senão espera por ele */
  if(performance.now()<15000&&(nvFim?nvVazio():boot.ok&&mode==='home'&&!sheet&&!popK&&!starting&&A.heroes.length))ACT.atual();else{if(mode==='home')toast('Há uma versão nova','Atualiza em Definições, no separador Jogo');instRe()}};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!swRec)return;swRec=false;/* se entretanto começou uma dungeon, recarrega só de volta ao Esconderijo */const f=()=>{if(mode==='home'&&!starting)location.reload();else setTimeout(f,700)};f()});
 navigator.serviceWorker.register('sw.js').then(r=>{swR=r;if(r.waiting)novo(r.waiting);/* pede logo a procura: com a página ocupada, o navegador podia deixá-la para muito depois */setTimeout(()=>r.update().catch(()=>{}),900);r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed')novo(w)})});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{});
 /* pede ao navegador para não apagar o save quando faltar espaço */
 if(navigator.storage&&navigator.storage.persist)addEventListener('pointerup',()=>navigator.storage.persist().catch(()=>{}),{once:true});
 /* na aplicação instalada, o botão Voltar do telemóvel fecha o menu em vez de sair do jogo */
 if(APPI){let g=false;addEventListener('click',()=>{if(!g){g=true;history.pushState({j:1},'')}},true);
  addEventListener('popstate',()=>{g=false;if(popK)ACT.closeP();else if(sheet==='sair')ACT.ficar();else if(sheet)ACT.close();else if(mode==='play')ACT.sair();else toast('Carrega outra vez para sair')})}}
