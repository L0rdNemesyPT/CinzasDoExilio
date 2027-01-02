'use strict';
/* ===== CONTA E GRAVAÇÃO NA NUVEM (Supabase) =====
   Conta só com nome e password. O jogo grava sempre no aparelho e, logo a seguir, na nuvem. A gravação da nuvem prevalece:
   só fica a do aparelho se for a continuação direta dela (por exemplo, depois de jogar sem internet).
   A base de dados está em nuvem/base.sql. A chave aqui em baixo é pública: só deixa chamar as funções cinzas_*. */
const NVU=window.NVURL||'https://yojjspcliwqzlwvijcbx.supabase.co',NVK='sb_publishable_iyYC9eggd1lYU0mX4vszzw_ogFLzg4-',NVC='cinzas_conta',NVA='cinzas_antes';
const nvUsa=!window.claude,NVP=Math.random().toString(36).slice(2)+Date.now().toString(36);
let CT=null,nvEst='',nvEm=0,nvT=0,nvVai=false,nvMais=false,nvModo='criar',nvFim=null,nvEsp=0;
/* CT: {n nome, t sessão, r revisão da nuvem em que este aparelho está, e instante da última gravação confirmada} */
const nvLer=()=>{try{const c=JSON.parse(localStorage.getItem(NVC));CT=c&&typeof c==='object'&&typeof c.n==='string'?c:null}catch(e){CT=null}};
const nvGuarda=()=>{try{CT?localStorage.setItem(NVC,JSON.stringify(CT)):localStorage.removeItem(NVC)}catch(e){}};
const nvSessao=()=>!!(CT&&CT.t),nvSujo=()=>!!A.heroes.length&&(A.ts||0)>(CT&&CT.e||0);
async function nvRpc(f,d,ms=15000,kp){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const b=JSON.stringify(d),r=await fetch(NVU+'/rest/v1/rpc/cinzas_'+f,{method:'POST',headers:{'Content-Type':'application/json',apikey:NVK},body:b,signal:c.signal,cache:'no-store',keepalive:!!kp&&b.length<60000});if(!r.ok)throw new Error('http '+r.status);const j=await r.json();if(!j||typeof j!=='object')throw new Error('resposta');return j}finally{clearTimeout(t)}}
const nvInfo=()=>({h:A.heroes.map(h=>[h.n,h.c,h.lv])}),nvHora=t=>new Date(t).toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'});
const nvErr={nome:'O nome tem de ter 3 a 16 letras ou números.',nome_usado:'Já existe uma conta com esse nome. Escolhe outro ou entra na tua conta.',pass:'A password tem de ter pelo menos 6 letras ou números.',errado:'Nome ou password errados.',espera:'Demasiadas tentativas. Espera uns minutos e tenta outra vez.',save:'Não foi possível guardar este jogo na nuvem.',rede:'Sem ligação à nuvem. Vê se tens internet e tenta outra vez.'};
/* ---------- enviar ---------- */
/* chamado por save(): depressa depois de uma mudança importante, de vez em quando durante as dungeons */
function nvAgenda(leve){if(!nvSessao())return;if(document.hidden)return nvEnvia(1);const q=leve?Math.max(0,45000-(Date.now()-nvEm)):Math.max(2000,8000-(Date.now()-nvEm)),em=Date.now()+q;if(nvT&&nvEsp<=em)return;clearTimeout(nvT);nvEsp=em;nvT=setTimeout(nvEnvia,q)}
async function nvEnvia(kp){clearTimeout(nvT);nvT=0;if(!nvSessao()||!canSave||!A.heroes.length)return false;if(nvVai){nvMais=true;return false}nvVai=true;nvEm=Date.now();const ts=A.ts,tk=CT.t;let ok=false;
 try{const s=await saveCode(),r=await nvRpc('guardar',{p_token:tk,p_rev:CT.r,p_save:s,p_ts:ts,p_info:nvInfo(),p_pag:NVP},20000,kp===1);
  if(CT&&CT.t===tk){if(r.ok){CT.r=r.rev;CT.e=ts;nvGuarda();nvEst='';ok=true}else if(r.erro==='conflito'){await nvAplica(r,1);ok=true}else if(r.erro==='sessao')nvExpira();else nvEst=r.erro||'erro'}}
 catch(e){nvEst='rede';if(!nvT){nvEsp=Date.now()+30000;nvT=setTimeout(nvEnvia,30000)}}
 nvVai=false;nvRe();if(nvMais){nvMais=false;if(nvSujo())nvAgenda()}return ok}
/* guarda à parte o jogo que vai ser trocado, para nunca se perder nada de vez */
async function nvAntes(){if(!A.heroes.length)return;try{localStorage.setItem(NVA,await saveCode())}catch(e){}}
/* passa a usar o jogo da nuvem */
async function nvAplica(r,aviso){if(!r.save)return false;const o=await readCode(r.save);if(nvSujo())await nvAntes();A=o;A.ts=+r.ts||Date.now();ts0=A.ts;CT.r=r.rev;CT.e=A.ts;nvGuarda();canSave=!!A.heroes.length;idbPut(JSON.stringify(A));try{localStorage.setItem(SKEY,JSON.stringify(A))}catch(e){}
 if(boot.ok){TV.h=null;cI=null;repT=0;if(G){G.done=1;G.shown=1}letra();nvCasa();if(aviso)toast('Jogo atualizado','Havia uma gravação mais recente na nuvem')}return true}
/* goHome() grava; aqui não há nada de novo para enviar */
function nvCasa(){const c=canSave;canSave=false;goHome();closeS();canSave=c}
function nvExpira(){if(CT){CT.t=null;nvGuarda()}if(!boot.ok)return;const f=()=>{if(mode==='play')return setTimeout(f,3000);if(!nvSessao()&&!nvFim){toast('Entra outra vez','A tua sessão terminou neste aparelho');nvMenu('entrar')}};f()}
/* ao voltar ao jogo: se outro aparelho gravou entretanto, usa a gravação dele */
async function nvVer(){if(!nvSessao()||nvVai||nvFim||!boot.ok)return;const tk=CT.t;try{const r=await nvRpc('ler',{p_token:tk,p_rev:CT.r},10000);if(!CT||CT.t!==tk||nvVai)return;nvEst='';if(r.erro==='sessao')nvExpira();else if(r.ok&&r.save&&r.rev!==CT.r)await nvAplica(r,1);else if(nvSujo())nvAgenda()}catch(e){nvEst='rede'}nvRe()}
if(nvUsa){document.addEventListener('visibilitychange',()=>{if(!document.hidden)nvVer()});addEventListener('online',()=>nvVer())}
/* ---------- arranque ---------- */
async function nvArranque(){nvLer();if(!nvSessao()){$('load').hidden=true;await nvMenu();return}
 $('ldT').textContent='A ler o teu jogo na nuvem…';const tk=CT.t;try{const suj=nvSujo(),r=await nvRpc('ler',{p_token:tk,p_rev:-1},8000);
  if(r.erro==='sessao'){CT.t=null;nvGuarda();$('load').hidden=true;await nvMenu('entrar');return}
  if(r.ok){CT.n=r.nome||CT.n;nvEst='';if(r.save&&!(suj&&r.rev===CT.r))await nvAplica(r);else{CT.r=r.rev;nvGuarda()}}}catch(e){nvEst='rede';if(!A.heroes.length){$('load').hidden=true;await nvMenu('entrar')}}}
/* ---------- menu inicial ---------- */
const nvLista=L=>L.map(h=>`<span>${esc(h[0])} <i>${CLS[h[1]]?CLS[h[1]].n:''} Nv. ${h[2]|0}</i></span>`).join('');
/* o jogo deste aparelho pode ir para uma conta nova? não, se for de outra conta */
const nvLivre=()=>A.heroes.length&&!(CT&&CT.n);
function nvMenu(m){nvModo=m||(CT&&CT.n?'entrar':'criar');return new Promise(ok=>{nvFim=()=>{nvFim=null;$('conta').hidden=true;$('conta').innerHTML='';ok()};nvDes()})}
function nvDes(msg,rede){const c=nvModo==='criar',v=(k)=>$(k)?$(k).value:'',n0=v('ctN')||(!c&&CT&&CT.n)||'',p0=v('ctP');$('conta').hidden=false;
 $('conta').innerHTML=`<form id="ctF" autocomplete="on"><h1>Cinzas<br>do Exílio</h1>
 <div class="seg"><button type="button" class="${c?'on':''}" data-a="ctM" data-v="criar">Criar conta</button><button type="button" class="${c?'':'on'}" data-a="ctM" data-v="entrar">Entrar</button></div>
 ${c&&nvLivre()?`<div class="msg fr ctH"><b>Os teus personagens vão contigo</b><div>${nvLista(nvInfo().h)}</div>Cria a conta e ficam guardados na nuvem.</div>`:`<p>${c&&A.heroes.length&&CT&&CT.n?'Os personagens deste aparelho são da conta <b>'+esc(CT.n)+'</b>. Uma conta nova começa do zero. Para continuares com eles, escolhe Entrar.':c?'Só precisas de um nome e de uma password. O teu jogo fica guardado na nuvem.':'Entra para continuares o teu jogo neste aparelho.'}</p>`}
 <label for="ctN">Nome</label><input type="text" id="ctN" name="username" maxlength="16" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false">
 <label for="ctP">Password</label><div class="ctP"><input type="password" id="ctP" name="password" maxlength="72" autocomplete="${c?'new-password':'current-password'}"><button type="button" class="btn" data-a="ctO">Ver</button></div>
 ${c?'<p class="ctA">Aponta a password. Como não pedimos email, não dá para a recuperar.</p>':''}
 <div id="ctE" role="alert">${msg?esc(msg):''}</div><button class="btn gold big wide" id="ctB">${c?'Criar conta':'Entrar'}</button>
 ${rede?'<button type="button" class="btn wide" data-a="ctS">Jogar só neste aparelho</button><p class="ctA">Da próxima vez que abrires o jogo, voltamos a tentar a nuvem.</p>':boot.ok&&A.heroes.length?'<button type="button" class="btn wide" data-a="ctS">Agora não</button>':''}</form>`;
 $('ctN').value=n0;$('ctP').value=p0;$('ctF').onsubmit=e=>{e.preventDefault();unlock();nvSubmete()}}
let nvOcup=false;
/* menu aberto e ainda por preencher: dá para atualizar o jogo sem estragar nada */
const nvVazio=()=>!nvOcup&&!!$('ctN')&&!$('ctP').value&&(!$('ctN').value||!!CT&&$('ctN').value===CT.n);
async function nvSubmete(){if(nvOcup)return;const n=$('ctN').value.trim().replace(/\s+/g,' '),p=$('ctP').value,c=nvModo==='criar',er=t=>{$('ctE').textContent=t};
 if(c&&!/^[\p{L}\p{N}_ .-]{3,16}$/u.test(n))return er(nvErr.nome);if(c&&p.length<6)return er(nvErr.pass);if(!n||!p)return er('Escreve o nome e a password.');
 nvOcup=true;er('');$('ctB').disabled=true;$('ctB').textContent=c?'A criar…':'A entrar…';const fim=(t,rede)=>{nvOcup=false;if(t!=null)nvDes(t,rede)};
 try{if(c){const lv=nvLivre(),ts=A.ts||Date.now(),r=await nvRpc('criar',{p_nome:n,p_pass:p,p_save:lv?await saveCode():null,p_ts:ts,p_info:nvInfo(),p_pag:NVP},25000);if(!r.ok)return fim(nvErr[r.erro]||nvErr.rede);
   if(!lv&&A.heroes.length){await nvAntes();nvLimpa()}CT={n:r.nome,t:r.token,r:r.rev,e:lv?ts:0};nvGuarda();nvEst='';fim();nvPronto(lv?'Conta criada':'Bem-vindo, '+esc(r.nome),lv?'Os teus personagens já estão na nuvem':'O teu jogo fica guardado na nuvem')}
  else{const r=await nvRpc('entrar',{p_nome:n,p_pass:p},25000);if(!r.ok)return fim(nvErr[r.erro]||nvErr.rede);const meu=CT&&CT.n===r.nome;
   if(r.save){const fica=meu&&nvSujo()&&CT.r===r.rev;if(!fica&&nvLivre()&&!await nvConfirma(r)){nvRpc('sair',{p_token:r.token}).catch(()=>{});return fim('')}
    if(fica){CT.t=r.token;nvGuarda();canSave=true;nvAgenda()}else{if(!meu)await nvAntes();const v=CT;CT={n:r.nome,t:r.token,r:r.rev,e:0};try{await nvAplica(r)}catch(e){CT=v;return fim('A gravação da nuvem não abriu. Atualiza o jogo e tenta outra vez.')}}}
   else{if(!nvLivre()&&!meu&&A.heroes.length){await nvAntes();nvLimpa()}CT={n:r.nome,t:r.token,r:0,e:0};nvGuarda();canSave=!!A.heroes.length;if(canSave)nvAgenda()}
   nvEst='';fim();nvPronto('Bem-vindo, '+esc(r.nome),A.heroes.length?'O teu jogo está pronto':'Cria o teu primeiro herói')}}
 catch(e){nvEst='rede';fim(nvErr.rede,!(CT&&CT.n)||A.heroes.length>0)}}
/* a conta já tem jogo e este aparelho também: o da nuvem prevalece, mas avisa antes */
function nvConfirma(r){return new Promise(ok=>{const i=r.info&&Array.isArray(r.info.h)?r.info.h:[];$('conta').innerHTML=`<div class="ctC"><h2>A tua conta já tem um jogo</h2><h3>Na nuvem</h3><div class="msg fr ctH"><div>${nvLista(i)}</div></div><h3>Neste aparelho</h3><div class="msg fr ctH"><div>${nvLista(nvInfo().h)}</div></div><p>O jogo da nuvem fica no lugar do que está neste aparelho. Se preferires guardar este, cria uma conta nova.</p><button class="btn gold big wide" data-a="ctX" data-v="1">Usar o jogo da nuvem</button><button class="btn wide" data-a="ctX">Voltar</button></div>`;nvEscolha=ok})}
let nvEscolha=null;
function nvPronto(a,b){const f=nvFim;if(boot.ok){TV.h=null;cI=null;nvCasa();if(!A.heroes.length)sheetNew(1)}if(f)f();setTimeout(()=>toast(a,b),300)}
function nvLimpa(){A=newAcc();ts0=0;canSave=false;try{localStorage.removeItem(SKEY);localStorage.removeItem(SKA)}catch(e){}idbPut('null')}
/* ---------- definições ---------- */
const nvEstado=()=>nvEst==='rede'?'Sem ligação à nuvem. O jogo está guardado neste aparelho e segue para a nuvem quando a ligação voltar.':nvEst?'A nuvem não aceitou a última gravação. O jogo está guardado neste aparelho.':CT&&CT.e?'Guardado na nuvem e neste aparelho às '+nvHora(CT.e)+'.':'Ainda sem jogo guardado na nuvem.';
function nvHTML(){if(!nvUsa)return'';if(!nvSessao())return'<h3>Conta</h3><p>Estás a jogar só neste aparelho. Com uma conta, o teu jogo fica guardado na nuvem.</p><button class="btn gold wide" data-a="ctA">Criar conta ou entrar</button>';
 return`<h3>Conta</h3><p>Estás na conta <b style="color:#ffe9b8">${esc(CT.n)}</b>. <span id="ctS">${nvEstado()}</span></p><div class="acts"><button class="btn" data-a="ctG">Guardar agora</button><button class="btn" data-a="ctW">Mudar password</button><button class="btn" data-a="ctL">Sair da conta</button></div>`}
const nvRe=()=>{const e=$('ctS');if(e&&nvSessao())e.textContent=nvEstado()};
Object.assign(ACT,{ctM(d){if(nvOcup)return;sfx('clique');nvModo=d.v;nvDes()},ctO(){const i=$('ctP'),v=i.type==='password';i.type=v?'text':'password';document.querySelector('[data-a=ctO]').textContent=v?'Tapar':'Ver'},ctX(d){sfx('clique');const f=nvEscolha;nvEscolha=null;if(f)f(!!d.v)},
 ctS(){if(nvOcup)return;sfx('clique');canSave=!!A.heroes.length;const f=nvFim;if(f)f()},ctA(){sfx('clique');save();nvMenu()},
 async ctG(){sfx('clique');save();$('ctS').textContent='A guardar…';clearTimeout(nvT);nvT=0;const ok=await nvEnvia();nvRe();toast(ok?'Guardado na nuvem':'Sem ligação à nuvem',ok?'':'Ficou guardado neste aparelho')},
 ctW(){sfx('clique');pop('ctw','<b style="font-size:calc(21px*var(--z));color:#fbeccb">Mudar password</b><form id="cwF"><label for="cwA">Password atual</label><input type="password" id="cwA" autocomplete="current-password" maxlength="72"><label for="cwN">Password nova</label><input type="password" id="cwN" autocomplete="new-password" maxlength="72"><p class="ctA">Os outros aparelhos vão ter de entrar outra vez.</p><div id="cwE" role="alert"></div><button class="btn gold wide">Mudar</button></form>');
  $('cwF').onsubmit=async e=>{e.preventDefault();const a=$('cwA').value,n=$('cwN').value,er=t=>{if($('cwE'))$('cwE').textContent=t};if(n.length<6)return er(nvErr.pass);er('A mudar…');try{const r=await nvRpc('password',{p_token:CT.t,p_antiga:a,p_nova:n});if(r.ok){closeP();toast('Password mudada')}else if(r.erro==='sessao'){closeP();nvExpira()}else er(r.erro==='errado'?'A password atual não está certa.':nvErr[r.erro]||nvErr.rede)}catch(x){er(nvErr.rede)}}},
 async ctL(){sfx('clique');save();$('ctS').textContent='A guardar antes de sair…';for(let i=0;nvVai&&i<80;i++)await new Promise(r=>setTimeout(r,250));clearTimeout(nvT);nvT=0;if(nvSujo()&&!await nvEnvia()){nvRe();return toast('Não dá para sair agora','O teu jogo ainda não chegou à nuvem')}
  if(!CT)return;const t=CT.t;CT=null;nvGuarda();nvLimpa();try{localStorage.removeItem(NVA)}catch(e){}nvRpc('sair',{p_token:t}).catch(()=>{});closeS();nvMenu('entrar')}});
