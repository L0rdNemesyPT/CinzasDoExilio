'use strict';
/* ===== DESENHADOR =====
   Corre em Workers, ao lado do jogo: carrega os mesmos ficheiros que o jogo usa para desenhar e faz as imagens sem prender o ecrã.
   Recebe pedidos de oficina.js, procura primeiro no que ficou guardado neste aparelho (IndexedDB) e só desenha o que faltar.
   O resultado é, píxel a píxel, o que o jogo faria sozinho.
   VD muda quando muda algum ficheiro de desenho (testes/versao.js trata disso) e deita fora o que estava guardado. */
/*VD*/const VD='04a4905094';/*FIMVD*/
const DZL=['render','graficos','oclusao','relevo','models','suave','data','uniques','extra','leva3','gemas','mecanica','habpoe','suppoe','afixos','perigo','finais','fortes','ascend','reforja','filtro','historia','templo','calc','arvore','unpoe','runas','unicos2','segredos','mundo','save','sim','chefes','finaisg','fasesc','arenasc','segredosg','orbesm','craft2','modmob','eventos','atlarv','mestres','fortaleza','ascendg','habpoeg','unpoeg','cadeia','perchao','suppoeg','habil','look','draw','efeitos','som','look3','atlas','itens','cores','golpes','heroi','monstros','cenario','ruido','efeitos2','particulas','rasto','procedural','eventosd','ascendd','habpoed','vila','temploui','animar','reflexos','objetos','corpos'];
/* aqui não há página: umas folhas a fingir guardam os píxeis; tudo o resto da página não faz nada */
(()=>{const nada=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='length'?0:nada(),set:()=>true,apply:()=>nada(),construct:()=>nada()});
 class Folha{constructor(c){this.canvas=c}createImageData(w,h){return{width:w,height:h,data:new Uint8ClampedArray(w*h*4)}}putImageData(im){this.canvas.im=im}
  drawImage(s,x,y){if(!x&&!y&&s&&s.im&&s.width===this.canvas.width&&s.height===this.canvas.height&&!this.canvas.im)this.canvas.im={width:s.width,height:s.height,data:new Uint8ClampedArray(s.im.data)}}
  getImageData(x,y,w,h){return this.canvas.im||this.createImageData(w,h)}}
 const folha=()=>{const c={width:0,height:0,im:null,style:{},toDataURL:()=>'',addEventListener(){}};const f=new Folha(c),p=new Proxy(f,{get:(t,k)=>k in t?t[k]:nada(),set:(t,k,v)=>(t[k]=v,true)});c.getContext=t=>t==='2d'?p:null;return c};
 self.window=self;self.innerWidth=400;self.innerHeight=800;self.devicePixelRatio=1;
 self.document={createElement:t=>t==='canvas'?folha():nada(),getElementById:()=>folha(),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:nada(),documentElement:nada()};
 self.Image=function(){return nada()};if(!('localStorage'in self))self.localStorage={getItem:()=>null,setItem(){},removeItem(){}}})();
/*FICHEIROS: oficina.js põe aqui o conteúdo da lista DZL. Não se usa importScripts porque os pedidos dos Workers prendiam a atualização do jogo (sw.js) */
/* ---------- guardado no aparelho ---------- */
let dzB=null;const dzP=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const dzAbre=()=>dzB||(dzB=new Promise(ok=>{try{const r=indexedDB.open('cinzas-desenhos',1);r.onupgradeneeded=()=>{r.result.createObjectStore('s');r.result.createObjectStore('m')};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();ok(r.result)};r.onerror=r.onblocked=()=>ok(null);setTimeout(()=>ok(null),4000)}catch(e){ok(null)}}));
const DZC=typeof CompressionStream==='function'&&typeof DecompressionStream==='function',DZMAX=60e6;
const dzFlui=async(b,s)=>new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer();
async function dzLe(ids){const db=await dzAbre();if(!db)return ids.map(()=>null);try{const s=db.transaction('s').objectStore('s');return await Promise.all(ids.map(i=>dzP(s.get(i)).catch(()=>null)))}catch(e){return ids.map(()=>null)}}
/* o tamanho e a data ficam à parte, para se poder limpar sem ler as imagens */
async function dzGrava(id,h,b,x){const db=await dzAbre();if(!db)return;try{const c=DZC?await dzFlui(b,new CompressionStream('deflate-raw')):b,t=db.transaction(['s','m'],'readwrite');t.onabort=t.onerror=e=>{e.preventDefault&&e.preventDefault()};t.objectStore('s').put({h,x,z:DZC?1:0,b:c},id);t.objectStore('m').put([Date.now(),c.byteLength],id)}catch(e){}}
async function dzToca(ids){const db=await dzAbre();if(!db||!ids.length)return;try{const m=db.transaction('m','readwrite').objectStore('m');for(const i of ids){const r=m.get(i);r.onsuccess=()=>{const v=r.result;if(v&&Date.now()-v[0]>36e5)m.put([Date.now(),v[1]],i)}}}catch(e){}}
/* deita fora o de versões antigas e, passando o limite, o que não é usado há mais tempo */
async function dzLimpa(){const db=await dzAbre();if(!db)return;try{const m=db.transaction('m').objectStore('m'),[K,Q]=await Promise.all([dzP(m.getAllKeys()),dzP(m.getAll())]);let n=0;const fora=[],L=[];K.forEach((k,i)=>{if(!k.startsWith(VD+'|'))fora.push(k);else{L.push([k,...Q[i]]);n+=Q[i][1]}});L.sort((a,b)=>a[1]-b[1]);while(n>DZMAX&&L.length){const q=L.shift();n-=q[2];fora.push(q[0])}if(!fora.length)return;const t=db.transaction(['s','m'],'readwrite');for(const k of fora){t.objectStore('s').delete(k);t.objectStore('m').delete(k)}}catch(e){}}
/* ---------- fazer ---------- */
const DZF={E:['w0','a1'],R:['i','w1','w2','w3','a0','a2'],M:['w0.5','w1.5','w2.5','w3.5','a0.5','a1.5'],D:['d0','d1','d2']};
/* m[2]: variante do golpe (golpes.js) */
const dzMod=m=>m[0]==='h'?m[2]?(f=>(g,q)=>{glV=m[2];try{f(g,q)}finally{glV=0}})(heroFn(m[1])):heroFn(m[1]):m[0]==='fm'?FORM[m[1]]:m[0]==='B'?BMOD[m[1]]:EMODEL[m[1]];
function dzFaz(j){SPR.clear();RUW.clear();RUT.clear();ANL.length=0;const S=[],x=[];
 if(j.t==='u'){const fn=dzMod(j.m);if(!fn)throw Error('sem modelo '+j.k);for(const f of DZF[j.g])if(f.length>2){if(!anFaz(j.k,fn,j.d,f))x.push(j.k+'|'+f)}else unitSpr(j.k,fn,j.d,f)}
 else if(j.t==='w'){const m={b:j.b,bio:BIO[j.b]},w={k:j.k,tall:j.l,v:j.v},s=wallS(m,w);for(const n of j.n){const q=ruParede(s,j.b,n);S.push(['rw|'+j.b+'|'+j.k+'|'+j.l+'|'+j.v+'|'+n,{c:q.c,ax:s.ax,ay:s.ay,w:s.w,h:s.h}])}}
 else if(j.t==='d')pgDeco(j.o);else if(j.t==='p')for(const q of j.q)pgPlanta(j.k,j.v,q);
 else if(j.t==='o')spr(`ob|${j.k}|${j.s}|${j.r||''}`,q=>OBM[j.k](q,j.s,j.r));
 else if(j.t==='r')for(const q of'anm'){const c=ruTela(j.b,q);S.push(['rt|'+j.b+q,{c,ax:0,ay:0,w:c.width,h:c.height}])}
 else if(j.t==='t'){const m=j.m;m.bio=BIO[m.b];const r=terrain(m);S.push(['ter',{c:r.c,n:r.n,ax:r.ox,ay:r.oy,w:r.c.width,h:r.c.height}])}
 for(const q of SPR)S.push(q);return dzJunta(S,x)}
/* todas as imagens de um pedido num só bloco de memória; h = [nome, ax, ay, w, h, tem normais, início] */
function dzJunta(S,x){let n=0;const h=[];for(const[k,s]of S){const N=s.w*s.h*4;h.push([k,s.ax,s.ay,s.w,s.h,s.n?1:0,n]);n+=N*(s.n?2:1)}const b=new Uint8Array(n);S.forEach(([,s],i)=>{const o=h[i][6];b.set(s.c.im.data,o);if(s.n)b.set(s.n.im.data,o+s.w*s.h*4)});return{h,b:b.buffer,x}}
const DZN={t:1,s:1};
self.onmessage=async e=>{const q=e.data;if(q.limpa){dzLimpa();return}Object.assign(GR,q.gr);nmM=!q.nm;const pre=VD+'|'+q.sig+'|',G=q.L.map((j,i)=>[j,i]).filter(([j])=>!DZN[j.t]),D=G.length?await dzLe(G.map(([j])=>pre+j.id)):[],T=[],V=new Map(G.map(([,i],n)=>[i,D[n]]));
 for(let i=0;i<q.L.length;i++){const j=q.L[i];try{if(j.t==='s'){const d=somCalc(j.k);postMessage({id:j.id,sig:q.sig,som:j.k,b:d.buffer},[d.buffer]);continue}
   const g=V.get(i);let r=null;if(g)try{r={h:g.h,x:g.x,b:g.z?await dzFlui(g.b,new DecompressionStream('deflate-raw')):g.b};T.push(pre+j.id)}catch(e){r=null}
   let novo=0;if(!r){r=dzFaz(j);novo=!DZN[j.t]}if(novo)await dzGrava(pre+j.id,r.h,r.b,r.x);postMessage({id:j.id,sig:q.sig,h:r.h,x:r.x,b:r.b,g:!novo&&g?1:0},[r.b])}catch(er){postMessage({id:j.id,sig:q.sig,erro:String(er&&er.message||er)})}}
 dzToca(T);postMessage({fim:1})};
postMessage({pronto:1});
