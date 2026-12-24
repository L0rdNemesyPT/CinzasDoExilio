'use strict';
/* ===== INSTALAR NO TELEMÓVEL, ABRIR SEM INTERNET E ATUALIZAR ===== */
let instEv=null,instOK=false,instAj=false,swNovo=null,swRec=false;
const instApp=()=>navigator.standalone===true||['standalone','fullscreen','minimal-ui'].some(m=>matchMedia('(display-mode: '+m+')').matches);
const instIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
/* na versão do Claude não há instalação: a página vive dentro da aplicação dele */
const instPode=!window.claude&&'serviceWorker'in navigator&&window.isSecureContext;
const instRe=()=>{if(sheet==='cfg'&&!popK){const y=$('shB').scrollTop;sheetCfg();$('shB').scrollTop=y}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;instRe()});
addEventListener('appinstalled',()=>{instEv=null;instOK=true;instAj=false;toast('Jogo instalado','Procura o ícone Cinzas no teu telemóvel');instRe()});
function instHTML(){if(!instPode)return'';const nv=swNovo?'<div class="acts"><button class="btn gold" data-a="atual">Atualizar para a versão nova</button></div>':'';
 if(instApp())return'<h3>Aplicação</h3><p>Estás a jogar na versão instalada. Também abre sem internet.</p>'+nv;
 const pas=L=>'<ol class="inst">'+L.map(t=>'<li>'+t+'</li>').join('')+'</ol>';
 let b='<h3>Instalar no telemóvel</h3>'+(instOK?'<p>O jogo já está instalado. Abre-o pelo ícone <b>Cinzas</b>.</p>':'<p>Fica com ícone próprio, abre sem as barras do navegador e funciona sem internet.</p><button class="btn gold big wide" style="margin-top:2px" data-a="inst">Instalar o jogo</button>');
 if(instAj&&!instOK)b+=instIOS?pas(['Abre esta página no <b>Safari</b>.','Toca em <b>Copiar código</b>, mais abaixo: no iPhone, a aplicação começa sem o teu save.','Toca no botão <b>Partilhar</b> do Safari e escolhe <b>Adicionar ao ecrã principal</b>.','Abre o jogo pelo ícone, cria um herói qualquer e cola o código em <b>Usar um código</b>.'])
  :pas(['Abre esta página no <b>Chrome</b>. Dentro de outra aplicação não dá para instalar.','Toca no menu <b>⋮</b>, no canto de cima.','Escolhe <b>Instalar aplicação</b> ou <b>Adicionar ao ecrã principal</b>.'])+'<p>O teu save continua lá, porque a aplicação usa os dados do mesmo navegador.</p>';
 return b+nv}
Object.assign(ACT,{async inst(){sfx('clique');save();if(!instEv){instAj=!instAj;instRe();return}const e=instEv;instEv=null;e.prompt();const r=await e.userChoice.catch(()=>null);if(!r||r.outcome!=='accepted')instRe()},
 atual(){sfx('clique');if(!swNovo)return;save();swRec=true;swNovo.postMessage('atualizar')}});
if(instPode){
 const novo=w=>{if(!w||!navigator.serviceWorker.controller)return;swNovo=w;/* acabou de abrir e está no Esconderijo: atualiza já; senão espera por ele */
  if(performance.now()<15000&&mode==='home'&&!sheet&&!popK&&!starting&&A.heroes.length)ACT.atual();else{if(mode==='home')toast('Há uma versão nova','Atualiza nas Definições');instRe()}};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(swRec){swRec=false;location.reload()}});
 navigator.serviceWorker.register('sw.js').then(r=>{if(r.waiting)novo(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed')novo(w)})});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{});
 /* pede ao navegador para não apagar o save quando faltar espaço */
 if(navigator.storage&&navigator.storage.persist)addEventListener('pointerup',()=>navigator.storage.persist().catch(()=>{}),{once:true});
 /* na aplicação instalada, o botão Voltar do telemóvel fecha o menu em vez de sair do jogo */
 if(instApp()){let g=false;addEventListener('click',()=>{if(!g){g=true;history.pushState({j:1},'')}},true);
  addEventListener('popstate',()=>{g=false;if(popK)ACT.closeP();else if(sheet==='sair')ACT.ficar();else if(sheet)ACT.close();else if(mode==='play')ACT.sair();else toast('Carrega outra vez para sair')})}}
