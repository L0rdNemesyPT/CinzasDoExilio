const{execSync}=require('child_process'),fs=require('fs');const P='io.github.l0rdnemesypt.cinzas',A=process.env.ANDROID_HOME+'/platform-tools/adb ';
const sh=c=>{try{return execSync(A+c,{maxBuffer:1e8,timeout:25000,stdio:['ignore','pipe','ignore']}).toString().trim()}catch(e){return'ERRO '+String(e.message).slice(0,200)}},dorme=s=>new Promise(r=>setTimeout(r,s*1000));
const foto=n=>{try{fs.writeFileSync('saida/'+n+'.png',execSync(A+'exec-out screencap -p',{maxBuffer:1e8}))}catch(e){}};
async function pag(){for(let i=0;i<40;i++){const pid=sh(`shell pidof ${P}`).split(' ')[0];if(/^\d+$/.test(pid)){sh(`forward tcp:9222 localabstract:webview_devtools_remote_${pid}`);try{const L=await(await fetch('http://127.0.0.1:9222/json')).json(),t=L.find(x=>x.type==='page');if(t)return t.webSocketDebuggerUrl}catch(e){}}await dorme(1)}throw Error('sem página')}
async function js(x){const u=await pag();return new Promise((ok,no)=>{const w=new WebSocket(u),t=setTimeout(()=>{w.close();no(Error('tempo'))},30000);w.onopen=()=>w.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:`(async()=>{${x}})()`,awaitPromise:true,returnByValue:true}}));w.onmessage=m=>{const d=JSON.parse(m.data);if(d.id!==1)return;clearTimeout(t);w.close();const r=d.result;ok(r.exceptionDetails?'EXC '+JSON.stringify(r.exceptionDetails).slice(0,300):r.result.value)}})}
const espera=async(x,s=90)=>{for(let i=0;i<s;i++){try{if(await js('return !!('+x+')'))return true}catch(e){}await dorme(1)}return false};
const abre=()=>sh(`shell am start -W -n ${P}/.Jogo`),fecha=()=>sh(`shell am force-stop ${P}`),rede=v=>sh(`shell cmd connectivity airplane-mode ${v?'disable':'enable'}`);
const pronto="typeof boot!=='undefined'&&(boot.ok||!document.getElementById('conta').hidden)";
const passo=async(n,f)=>{try{console.log(n,'→',JSON.stringify(await f()))}catch(e){console.log(n,'→ FALHOU',e.message)}};
(async()=>{
 console.log('WebView',sh('shell dumpsys webviewupdate').match(/Current WebView package.*/)?.[0]);
 rede(0);await dorme(4);abre();
 await passo('1. primeira vez sem internet',async()=>[await espera(pronto),await js("return[VER.n,APPI,navigator.onLine,location.href,innerWidth,innerHeight]")]);foto('1-sem-internet');
 rede(1);await dorme(10);fecha();abre();
 await passo('2. com internet',async()=>[await espera(pronto),await js("await navigator.serviceWorker.ready;return[VER.n,APPI,(await caches.keys()).join(),!!navigator.serviceWorker.controller,fsPode,!!window.AudioContext,(await navigator.storage.estimate()).quota>5e8]")]);foto('2-inicio');
 await passo('3. jogar sem conta e criar um herói',async()=>{await js("if(!document.getElementById('conta').hidden)ACT.ctS()");await dorme(2);return js("A.heroes.push(newHero('Teste','guerreiro'));A.cur=0;canSave=true;save(true);goHome();await new Promise(r=>setTimeout(r,2500));return[A.heroes.length,mode]")});foto('3-esconderijo');
 await passo('4. botão Voltar fecha o menu',async()=>{sh('shell input tap 270 750');await dorme(2);await js("closeP();closeS();ACT.baul({})");await dorme(1);foto('4-bau');const a=await js('return sheet');sh('shell input keyevent 4');await dorme(2);const r=[a,await js('return[sheet,history.length]')];sh('shell input keyevent 4');await dorme(2);r.push('na entrada sai: '+!/io.github/.test(sh('shell dumpsys activity activities').match(/topResumedActivity.*/)?.[0]||'?'));abre();await dorme(3);r.push(await js('return document.visibilityState'));return r});
 await passo('6. grava ao sair para o ecrã principal',async()=>{sh('shell input keyevent 3');await dorme(3);fecha();rede(0);await dorme(4);abre();return[await espera(pronto),await js("await new Promise(r=>setTimeout(r,3000));return[navigator.onLine,VER.n,A.heroes.map(h=>h.n),!!navigator.serviceWorker.controller]")]});foto('6-reabre-sem-internet');
 rede(1);await dorme(8);
 await passo('7. procurar atualização',()=>js("const r=await navigator.serviceWorker.getRegistration();await r.update();return[!!r.active,navigator.onLine]"));
 await passo('8. nuvem responde',()=>js("const r=await fetch(NVU+'/rest/v1/',{method:'GET'}).catch(e=>({status:String(e)}));return r.status"));
 sh('shell settings put system accelerometer_rotation 0');sh('shell settings put system user_rotation 1');await dorme(5);foto('7-deitado');

 sh('shell settings put system user_rotation 0');await dorme(4);
 await passo('9. uma dungeon, gráficos baixos',async()=>{await js("grPoe('q',0);return 1");await js("run(DUNG[0],null);return 1");const e=await espera("mode==='play'",120);const L=[e];for(let n=0;n<6;n++){await dorme(10);L.push(await js("return[Math.round(G.t),G.run.kills,G.h.hp>0]").catch(x=>'sem resposta')+' pid '+sh('shell pidof '+P));}foto('9-dungeon');return L});
 console.log('memória',sh(`shell dumpsys meminfo ${P}`).match(/TOTAL PSS.*/)?.[0]);console.log('processo vivo',sh(`shell pidof ${P}`));process.exit()})();
