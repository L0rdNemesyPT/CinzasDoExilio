'use strict';
/* ===== OFICINA: ENTRAR DEPRESSA NAS DUNGEONS =====
   Os desenhos (figuras, paredes, objetos, chão) e os sons fazem-se em Workers (desenhador.js), que também os guardam neste aparelho.
   - OF.f: filas por urgência. 0 = falta no ecrã agora; 1 = preciso para entrar; 2 a 6 = o resto, enquanto se joga; 7 = sons.
   - RAW: imagens que já chegaram; só passam a folha quando aparecem no ecrã, por isso chegar muita coisa não prende nada.
   - Enquanto uma pose não chega, a figura mostra outra que já tenha.
   Se os Workers não existirem ou falharem, o jogo desenha tudo sozinho, como antes. */
const OF={ok:0,w:[],f:[[],[],[],[],[],[],[],[]],p:new Map(),feito:new Set(),mal:new Set(),ouve:new Set(),n:0,g:0},RAW=new Map();
const ofOn=()=>OF.ok===1,ofSig=()=>`${GR.bv}${GR.sm}${nmQuer()?1:0}${aoOn()?1:0}${GR.pe?1:0}`;
function ofFolha(w,h,D){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.putImageData(new ImageData(D,w,h),0,0);return c}
const ofDe=r=>{const N=r.w*r.h*4;return{c:ofFolha(r.w,r.h,new Uint8ClampedArray(r.b,r.o,N)),ax:r.ax,ay:r.ay,w:r.w,h:r.h,...(r.n?{n:ofFolha(r.w,r.h,new Uint8ClampedArray(r.b,r.o+N,N))}:{})}};
/* junta desenhador.js e os ficheiros da sua lista num só programa */
async function ofPrograma(){const le=async f=>{const r=await fetch('js/'+f+'.js');if(!r.ok)throw Error(f);return r.text()},d=await le('desenhador'),i=d.indexOf('/*FICHEIROS'),L=d.match(/DZL=\[(.*?)\]/)[1].replace(/'/g,'').split(','),T=await Promise.all(L.map(le));return URL.createObjectURL(new Blob([d.slice(0,i),...T.flatMap(t=>[t,'\n']),d.slice(i)],{type:'text/javascript'}))}
async function ofLiga(){if(OF.ok||typeof Worker==='undefined'||typeof ImageData==='undefined')return;OF.ok=2;let url;try{url=await ofPrograma()}catch(e){OF.ok=-1;return}const m=navigator.deviceMemory||4,n=clamp((navigator.hardwareConcurrency||4)-1,1,m<=2?2:4);let vivos=0;
 /* só a falha de todos os Workers devolve o trabalho ao jogo */
 const morre=o=>{if(o.morto)return;o.morto=1;for(const j of o.L)ofErro(j);o.L=[];if(OF.w.every(q=>q.morto))ofDesliga()};
 for(let i=0;i<n;i++)try{const k=new Worker(url),o={k,L:[],livre:0};k.onmessage=e=>ofChega(o,e.data);k.onerror=e=>{e.preventDefault&&e.preventDefault();morre(o)};OF.w.push(o);vivos++}catch(e){}
 if(!vivos){OF.ok=-1;return}setTimeout(()=>{if(OF.ok===2)ofDesliga()},30000);setTimeout(()=>{const o=OF.w[0];if(o&&!o.morto)o.k.postMessage({limpa:1})},45000)}
function ofDesliga(){OF.ok=-1;for(const o of OF.w){o.morto=1;try{o.k.terminate()}catch(e){}}for(const f of OF.f)f.length=0;OF.p.clear();ofAvisa()}
const ofAvisa=()=>{for(const f of[...OF.ouve])f()};
function ofErro(j){OF.p.delete(j.id);OF.mal.add(j.id);ofAvisa()}
function ofChega(o,d){if(d.pronto){o.livre=1;if(OF.ok===2){OF.ok=1;ofSons()}ofReparte();return}if(d.fim){o.livre=1;for(const j of o.L)if(OF.p.get(j.id)===j)ofErro(j);o.L=[];ofReparte();return}
 const i=o.L.findIndex(j=>j.id===d.id),j=i<0?null:o.L.splice(i,1)[0];if(d.som){OF.p.delete(d.id);SOMR.set(d.som,new Float32Array(d.b));return}
 if(!j||OF.p.get(d.id)!==j)return;/* mudaram os gráficos entretanto: já não serve */if(d.sig!==ofSig()){OF.p.delete(d.id);ofAvisa();return}if(d.erro){ofErro(j);return}
 for(const[k,ax,ay,w,h,n,b]of d.h)if(!SPR.has(k)&&!RUW.has(k.slice(3))&&!RUT.has(k.slice(3)))RAW.set(k,{ax,ay,w,h,n,o:b,b:d.b});for(const x of d.x||[])ANX.add(x);OF.p.delete(d.id);OF.feito.add(d.id);OF.n++;OF.g+=d.g;ofAvisa()}
/* junta pedidos em pequenos lotes; o mais urgente vai sempre primeiro */
function ofReparte(){if(!ofOn())return;const cfg=['ru','lz','ao','bv','sm','an','pg','ag','fx','pe'],gr=Object.fromEntries(cfg.map(k=>[k,GR[k]]));for(const o of OF.w){if(!o.livre||o.morto)continue;const L=[];let p=-1;for(let i=0;i<8&&L.length<4;i++)while(OF.f[i].length&&L.length<4){if(p<0)p=i;if(i!==p&&i>1)break;const j=OF.f[i].shift();if(OF.p.get(j.id)!==j)continue;L.push(j);if(j.t==='t')break}
  if(!L.length)return;o.livre=0;o.L=L.slice();o.k.postMessage({L,gr,nm:nmQuer()?1:0,sig:ofSig()})}}
/* devolve a chave do pedido; quem já o fez ou já o pediu não repete */
function ofPede(j,p){const v=OF.p.get(j.id);if(v){if(p<v.pr){const i=OF.f[v.pr].indexOf(v);if(i>=0){OF.f[v.pr].splice(i,1);v.pr=p;OF.f[p].push(v)}}return j.id}if(OF.feito.has(j.id)||OF.mal.has(j.id))return j.id;j.pr=p;OF.p.set(j.id,j);OF.f[p].push(j);return j.id}
/* espera pelos pedidos dados; f(0 a 1) mostra o avanço. Ao fim de ms segue-se na mesma */
const ofEspera=(ids,f,ms=25000)=>new Promise(ok=>{const T=ids.length,L=new Set(ids),ve=()=>{for(const i of L)if(!OF.p.has(i))L.delete(i);f&&f(T?1-L.size/T:1);if(!L.size||!ofOn()){OF.ouve.delete(ve);clearTimeout(t);ok()}},t=setTimeout(()=>{L.clear();ve()},ms);OF.ouve.add(ve);ofReparte();ve()});
/* quem entra numa dungeon mal abre o jogo espera um instante pelos Workers */
async function ofPronta(){if(OF.ok===0)ofLiga();for(let i=0;i<80&&OF.ok===2;i++)await sleep(50);return ofOn()}
/* ao entrar noutra dungeon, o que sobrou da anterior deixa de interessar */
function ofLimpa(){RAW.clear();OF.feito.clear();OF.mal.clear();for(let i=0;i<7;i++){for(const j of OF.f[i])OF.p.delete(j.id);OF.f[i].length=0}for(const o of OF.w)for(const j of o.L)if(j.t!=='s')OF.p.delete(j.id)}
/* ---------- figuras ---------- */
const OFF={E:['w0','a1'],R:['i','w1','w2','w3','a0','a2'],M:['w0.5','w1.5','w2.5','w3.5','a0.5','a1.5'],D:['d0','d1','d2']},ofG=f=>f[0]==='d'?'D':f.length>2?'M':OFF.E.includes(f)?'E':OFF.R.includes(f)?'R':null;
const ofLeve=H=>({c:H.c,eq:Object.fromEntries(['arma','peito','elmo','mao','luvas','botas'].filter(k=>H.eq[k]).map(k=>[k,{b:H.eq[k].b,u:H.eq[k].u,r:H.eq[k].r}]))});
/* de que modelo é esta figura; null = não se sabe explicar ao Worker, desenha-se aqui */
function ofMod(k){const g=G||OF.G;if(CP){const p=CP.P.find(p=>p.hk===k||p.hk2===k);if(p)return['h',k===p.hk?p.hL:p.hL2]}if(g&&k===g.hk&&g.hL)return['h',g.hL];if(g&&k===g.hk2&&g.hL2)return['h',g.hL2];if(k==='gd')return['e','esqueleto'];if(EMODEL[k])return['e',k];if(k.startsWith('fm')&&FORM[k.slice(2)])return['fm',k.slice(2)];if(k[0]==='B'&&BMOD[k.slice(1)])return['B',k.slice(1)];return null}
/* pede um grupo de poses de uma figura numa direção, se ainda faltar alguma */
function ofFig(k,d,g,p){const m=ofMod(k);if(!m)return null;if(OFF[g].every(f=>{const q=`u|${k}|${d}|${f}`;return SPR.has(q)||RAW.has(q)||ANX.has(k+'|'+f)}))return null;const id=`u|${k}|${d}|${g}`;OF.feito.delete(id);return ofPede({id,t:'u',k,d,g,m},p)}
{const s0=spr;spr=function(key,fn,opt){const s=SPR.get(key);if(s)return s;const r=RAW.get(key);if(!r)return s0(key,fn,opt);RAW.delete(key);const q=ofDe(r);SPR.set(key,q);return q}}
{const r0=ruWall;ruWall=function(m,w){if(RAW.size&&ruN()&&w.rn!=null){const k=m.b+'|'+w.k+'|'+w.tall+'|'+w.v+'|'+w.rn;if(!RUW.has(k)){const r=RAW.get('rw|'+k);if(r){RAW.delete('rw|'+k);const s=wallS(m,w),q=Object.assign({},s,{c:ofDe(r).c,f:null,u:null});RUW.set(k,q);return q}}}return r0(m,w)}}
{const t0=ruTela;ruTela=function(b,tp){const k='rt|'+b+tp,r=RAW.get(k);if(r&&!RUT.has(b+tp)){RAW.delete(k);if(RUT.size>8)RUT.clear();RUT.set(b+tp,ofDe(r).c)}return t0(b,tp)}}
{const u0=uspr;uspr=function(key,fn,dir,f){const k=`u|${key}|${dir}|${f}`;let s=SPR.get(k);if(s){lastOK.set(key,k);return s}
 if(RAW.has(k)){s=spr(k);if(f.length>2){ANL.push(k);if(ANL.length>ANM)SPR.delete(ANL.shift())}lastOK.set(key,k);return s}
 const g=ofG(f);if(!ofOn()||mode!=='play'||!g)return u0(key,fn,dir,f);
 if(f.length>2){if(!ANX.has(key+'|'+f)&&FQ===1&&ofFig(key,dir,'M',4))ofVai();return uspr(key,fn,dir,f.slice(0,2))}
 const id=ofFig(key,dir,g,0);if(!id||OF.mal.has(id))return u0(key,fn,dir,f);ofVai();
 /* enquanto não chega: outra pose na mesma direção, ou a última que se viu */
 for(const q of['i','w0','a1','w1','w2','w3','a0','a2']){const z=`u|${key}|${dir}|${q}`;if(SPR.has(z))return SPR.get(z);if(RAW.has(z))return spr(z)}
 const l=lastOK.get(key);if(l&&SPR.has(l))return SPR.get(l);return u0(key,fn,dir,f)}}
/* os pedidos feitos durante uma imagem seguem todos juntos no fim dela */
let ofV=0;const ofVai=()=>{if(!ofV){ofV=1;Promise.resolve().then(()=>{ofV=0;ofReparte()})}};
/* com poucos Workers, o jogo também desenha figuras enquanto espera, começando pelo fim da fila; para assim que ela acaba */
async function ofAjuda(g,vai){if(OF.w.length>2)return;let t=performance.now();while(vai()&&ofOn()){let i=OF.f[1].length-1;while(i>=0&&OF.f[1][i].t!=='u')i--;if(i<0){await sleep(20);continue}const j=OF.f[1].splice(i,1)[0];if(OF.p.get(j.id)!==j)continue;const m=j.m,fn=j.k===g.hk?g.hfn:m[0]==='h'&&EMODEL[j.k]?EMODEL[j.k]:m[0]==='fm'?FORM[m[1]]:m[0]==='B'?BMOD[m[1]]:m[0]==='e'?EMODEL[m[1]]:g.hfn2;for(const f of OFF[j.g]){unitSpr(j.k,fn,j.d,f);if(performance.now()-t>40){await sleep(0);t=performance.now()}}OF.p.delete(j.id);OF.feito.add(j.id);ofAvisa()}}
/* ---------- entrar ---------- */
/* prepara a dungeon: espera pelo chão, pelo herói e pelo que está à volta dele; o resto chega enquanto se joga */
async function ofEntra(g,H,H2,f){const m=g.map,D=(x,y)=>Math.hypot(x-g.h.x,y-g.h.y),PT=17;OF.G=g;g.hL=ofLeve(H);if(H2)g.hL2=ofLeve(H2);const E=[],e=i=>{if(i)E.push(i)},dirs=[0,1,2,3,4,5,6,7];
 const{see,...mm}=m;delete mm.ws;delete mm.torch;delete mm.liq;delete mm.bio;const jt={id:'ter|'+(OF.nt=(OF.nt||0)+1),t:'t',m:m.bio===BIO[m.b]?mm:null};let tj=null;if(jt.m)try{structuredClone(jt.m);tj=ofPede(jt,1)}catch(q){OF.p.delete(jt.id);OF.f[1]=OF.f[1].filter(z=>z!==jt)}
 if(ruN()&&!RUT.has(m.b+'a'))e(ofPede({id:'rt|'+m.b,t:'r',b:m.b},1));
 for(const d of dirs){e(ofFig(g.hk,d,'E',1));e(ofFig(g.hk,d,'R',1))}
 /* paredes e objetos, do mais perto para o mais longe */
 const W=new Map();for(const w of m.ws){if(ruN()&&w.rn==null)w.rn=clamp(Math.floor((fbm(w.x*.23+3,w.y*.23+8,3)-.5)*7+1.5),0,2);const k=`${m.b}|${w.k}|${w.tall}|${w.v}`;let q=W.get(k);if(!q)W.set(k,q={d:1e9,n:new Set(),w});q.d=Math.min(q.d,D(w.x,w.y));if(ruN())q.n.add(w.rn)}
 for(const[k,q]of[...W].sort((a,b)=>a[1].d-b[1].d)){const n=[...q.n].sort(),i=ofPede({id:'w|'+k+'|'+n.join(''),t:'w',b:m.b,k:q.w.k,l:q.w.tall,v:q.w.v,n},q.d<PT?1:2);if(q.d<PT)e(i)}
 const O=new Map();for(const d of m.deco){const n=pgOn()&&PVD.test(d.k)?hash(d.x*2+3|0,d.y*2+11|0)*6|0:0,k=`d|${d.k}|${d.v}|${n}`,z=D(d.x,d.y),q=O.get(k);if(!q||z<q[1])O.set(k,[d,z])}for(const[k,[d,z]]of[...O].sort((a,b)=>a[1][1]-b[1][1])){const i=ofPede({id:k,t:'d',o:{k:d.k,v:d.v,x:d.x,y:d.y}},z<PT?1:2);if(z<PT)e(i)}
 for(const o of g.ob)if(o.k!=='qst'&&OBM[o.k])for(const s of[0,1])if(typeof(o.vr||'')!=='object')ofPede({id:`ob|${o.k}|${s}|${o.vr||''}`,t:'o',k:o.k,s,r:o.vr},2);
 /* monstros: os da primeira sala já, os outros por ordem de distância */
 const K=new Map();const gds=cpFigs(g);for(const u of[...g.mobs,...gds]){const k=u.boss?'B'+u.bk:u.m||u.k;if(k)K.set(k,Math.min(K.get(k)??1e9,gds.includes(u)?0:D(u.x,u.y)))}const KL=[...K].sort((a,b)=>a[1]-b[1]);
 for(const[k,z]of KL)for(const d of dirs){const i=ofFig(k,d,'E',z<PT?1:3);if(z<PT)e(i)}
 for(const k of new Set(H.bar.map(b=>b&&SK[b.id].fm).filter(Boolean)))for(const c of'ER')for(const d of dirs)ofFig('fm'+k,d,c,3);if(H2)for(const c of'ER')for(const d of dirs)ofFig(g.hk2,d,c,3);
 for(const[k]of KL)for(const d of dirs)ofFig(k,d,'R',5);if(anOn())for(const d of dirs)ofFig(g.hk,d,'M',3);if(GR.pe)for(const[k]of KL)for(const d of dirs)ofFig(k,d,'D',6);
 const T=E.length+(tj?3:0);let a=0,b=0;const mostra=()=>f((a*E.length+b*3)/T);
 /* o chão acaba-se aqui, com as miudezas pintadas por cima, e só então se sabe que plantas há */
 const chao=async()=>{if(tj)await ofEspera([jt.id]);const r=RAW.get('ter');RAW.delete('ter');if(r){const N=r.w*r.h*4;m.pre={c:new Uint8ClampedArray(r.b,r.o,N),n:r.n?new Uint8ClampedArray(r.b,r.o+N,N):null}}m.ter=terrain(m);delete m.pre;b=1;mostra();
  const P=new Map();for(const p of m.pv||[]){const k=JSON.stringify(p.k)+p.v,z=D(p.x,p.y),q=P.get(k);if(!q||z<q[1])P.set(k,[p,z])}const L=[];for(const[k,[p,z]]of P){const i=ofPede({id:'p|'+k,t:'p',k:p.k,v:p.v,q:p.k[0]==='cris'||p.k[0]==='cogu'?[0]:[0,-1,1]},z<PT?1:2);if(z<PT)L.push(i)}await ofEspera(L)};
 let anda=1;ofAjuda(g,()=>anda).catch(()=>{});await Promise.all([chao(),ofEspera(E,v=>{a=v;mostra()})]);anda=0}
/* ---------- sons ---------- */
function ofSons(){for(const n in SONS)if(!sBuf.has(n))ofPede({id:'som|'+n,t:'s',k:n},7);ofReparte()}
somVem=n=>ofOn()&&!sBuf.has(n)&&!SOMR.has(n)&&OF.p.has('som|'+n);
/* mudar os gráficos deita fora o que já não serve */
{const p0=grPoe;grPoe=function(k,v){RAW.clear();OF.feito.clear();return p0(k,v)}}
/* os Workers acordam pouco depois de o Esconderijo aparecer, para não atrasar a abertura */
addEventListener('load',()=>setTimeout(ofLiga,900));
