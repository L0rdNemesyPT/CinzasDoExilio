'use strict';
/* ===== MÚSICA E SONS =====
   Nada vem de ficheiros: os temas são compostos e tocados por compositor.js, gravados de uma vez para a
   memória, e durante o jogo só se repete essa gravação. Os sons curtos (SONS) são calculados
   ao arrancar o áudio. Volumes: A.cfg.vm (música) e A.cfg.vs (efeitos), de 0 a 3. */
const SRM=32000,VOLM=[0,.3,.58,1],VOLS=[0,.32,.62,1];
let AC=null,gM=null,gS=null,vivos=0;const sBuf=new Map(),lastS={};
function unlock(){if(!A.cfg.vm&&!A.cfg.vs)return;if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)();const c=AC.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.attack.value=.004;c.release.value=.16;c.connect(AC.destination);gM=AC.createGain();gS=AC.createGain();gM.connect(c);gS.connect(c);volumes()}catch(e){AC=null}if(AC&&AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{})}
function volumes(){if(!AC)return;const t=AC.currentTime;gM.gain.setTargetAtTime(VOLM[A.cfg.vm]*.62,t,.08);gS.gain.setTargetAtTime(VOLS[A.cfg.vs]*.8,t,.02)}
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend().catch(()=>{});else AC.resume().catch(()=>{})});
/* ---------- sons curtos, amostra a amostra ---------- */
const TAU=6.283185,ru=()=>Math.random()*2-1;
const pb=()=>{let y=0;return(x,f)=>y+=(x-y)*Math.min(1,TAU*f/SRM)},fx2=()=>{let a=0,b=0;return(x,f,q)=>{const k=2*Math.sin(Math.min(1.2,Math.PI*f/SRM));a+=k*b;const h=x-a-q*b;b+=k*h;return b}},osc=()=>{let p=0;return f=>Math.sin(p+=TAU*f/SRM)},sino=(t,L)=>{let s=0;for(const[f,a,d]of L)s+=Math.sin(TAU*f*t)*a*Math.exp(-t/d);return s},env=(t,a,d)=>t<a?t/a:Math.exp(-(t-a)/d),lerpX=(a,b,k)=>a*Math.pow(b/a,Math.min(1,k));
const SONS={
 /* avisos dos chefes, um por forma: círculo desce, faixa corta, anel sobe, leque abana; chão é a sala a mudar */
 avC:[.5,.3,()=>{const o=osc();return t=>o(lerpX(520,210,t/.3))*env(t,.03,.13)+sino(t,[[1040,.16,.07]])}],
 avL:[.42,.26,()=>{const f=fx2();return t=>f(ru(),1400+5200*t,.22)*env(t,.05,.09)*1.3+Math.sin(TAU*(700+1500*t)*t)*env(t,.02,.08)*.35}],
 avA:[.62,.28,()=>{const o=osc(),q=osc();return t=>(o(lerpX(190,560,t/.4))+.5*q(lerpX(285,840,t/.4)))*env(t,.16,.13)}],
 avS:[.5,.28,()=>{const o=osc(),l=pb();return t=>o(330+70*Math.sin(TAU*13*t))*env(t,.02,.14)*.8+l(ru(),900)*env(t,.08,.1)*.6}],
 avX:[.9,.4,()=>{const l=pb(),o=osc();return t=>(l(ru(),170+90*Math.sin(TAU*9*t))*3+o(52+6*Math.sin(TAU*7*t))*.7)*env(t,.18,.26)}],
 golpe:[.24,.34,()=>{const f=fx2();return t=>f(ru(),650+2100*Math.sin(Math.min(1,t/.19)*3.14),.5)*Math.sin(Math.min(1,t/.22)*3.14)}],
 acerto:[.17,.5,()=>{const o=osc(),l=pb();return t=>o(lerpX(190,58,t/.09))*Math.exp(-t/.045)+l(ru(),2600)*Math.exp(-t/.016)*.9}],
 critico:[.42,.5,()=>{const o=osc(),l=pb();return t=>o(lerpX(240,52,t/.12))*Math.exp(-t/.07)+l(ru(),5200)*Math.exp(-t/.02)+sino(t,[[1870,.16,.13],[2790,.12,.1],[4130,.07,.07]])}],
 flecha:[.26,.42,()=>{const f=fx2();return t=>(Math.sin(TAU*172*t+2.2*Math.sin(TAU*344*t)*Math.exp(-t/.03))*Math.exp(-t/.05))*.55+f(ru(),2600-6000*t,.6)*Math.sin(Math.min(1,t/.2)*3.14)*.34}],
 magia:[.42,.26,()=>{const f=fx2();return t=>sino(t,[[620+500*t,.4,.16],[932+700*t,.26,.14],[1240,.15,.1]])+f(ru(),1500+2600*t,.4)*env(t,.05,.11)*.4}],
 fogo:[.62,.5,()=>{const l=pb(),m=pb();let c=0;return t=>{if(Math.random()<.004)c=1;c*=.985;return l(ru(),380+1500*Math.sin(Math.min(1,t/.4)*3.14))*env(t,.05,.2)*2.2+m(ru(),4200)*c*Math.exp(-t/.3)*.5}}],
 gelo:[.75,.3,()=>{const L=[0,.03,.06,.1,.15,.21].map((d,i)=>[d,2100+i*430+Math.random()*320,.05+Math.random()*.13]),f=pb();return t=>{let s=(ru()-f(ru(),3000))*Math.exp(-t/.05)*.24;for(const[d,h,r]of L)if(t>d)s+=Math.sin(TAU*h*(t-d))*Math.exp(-(t-d)/r)*.27;return s}}],
 raio:[.46,.42,()=>{let g=1,n=0;const f=fx2();return t=>{if(--n<0){n=60+Math.random()*420;g=Math.random()<.45?.12:1}return(f(ru(),2700,.35)*1.1+(((t*96)%1)*2-1)*.3)*g*Math.exp(-t/.14)}}],
 caos:[.68,.34,()=>{const l=pb();return t=>l(Math.sin(TAU*(128-46*t)*t+(5.2-5*t)*Math.sin(TAU*181*t))+ru()*.24,1500-900*t)*env(t,.04,.22)*1.5}],
 hab:[.6,.32,()=>{const f=fx2();return t=>f(ru(),380+1900*t,.35)*env(t,.14,.14)*.9+sino(t,[[196,.35,.24],[294,.24,.22],[588,.12,.2]])*Math.min(1,t/.05)}],
 boom:[1,.72,()=>{const l=pb(),m=pb(),o=osc();return t=>Math.tanh((l(ru(),lerpX(2600,120,t/.45))*2.6*Math.exp(-t/.2)+m(ru(),300)*2*Math.exp(-t/.34)+o(lerpX(112,30,t/.4))*Math.exp(-t/.26))*1.3)}],
 bomgelo:[.95,.5,()=>{const b=SONS.gelo[2](),l=pb(),o=osc();return t=>b(t)*1.7+l(ru(),1500*Math.exp(-t*6)+90)*Math.exp(-t/.13)*1.8+o(lerpX(130,44,t/.2))*Math.exp(-t/.12)*.7}],
 morte:[.26,.36,()=>{const l=pb();return t=>l(ru(),lerpX(1500,190,t/.16))*env(t,.006,.06)*2.4*(1+.5*Math.sin(TAU*37*t))}],
 dor:[.3,.5,()=>{const f=fx2(),o=osc();return t=>f((((t*(150-190*t))%1)*2-1),760,.4)*env(t,.012,.07)*.5+o(lerpX(130,48,t/.13))*Math.exp(-t/.08)}],
 bloqueio:[.4,.36,()=>{const l=pb();return t=>sino(t,[[940,.4,.08],[1530,.34,.12],[2480,.26,.09],[3890,.14,.05]])+l(ru(),4200)*Math.exp(-t/.012)}],
 ouro:[.4,.2,()=>t=>{let s=0;for(const[d,f]of[[0,2950],[.055,3560],[.12,3140]])if(t>d)s+=sino(t-d,[[f,.5,.05],[f*1.52,.32,.04],[f*2.31,.14,.03]]);return s}],
 gema:[.85,.2,()=>t=>{let s=0;[784,988,1175].forEach((f,i)=>{const d=i*.065;if(t>d)s+=sino(t-d,[[f,.5,.2],[f*2,.2,.12],[f*3.01,.09,.07]])});return s}],
 raro:[1.1,.24,()=>t=>{let s=0;[659,988].forEach((f,i)=>{const d=i*.1;if(t>d)s+=sino(t-d,[[f,.55,.34],[f*2.76,.15,.16],[f*5.4,.06,.08]])});return s}],
 unico:[2.4,.3,()=>t=>{let s=0;[392,494,587,784,1175].forEach((f,i)=>{const d=i*.07;if(t>d)s+=sino(t-d,[[f,.34,.8],[f*2,.14,.5],[f*3.01,.06,.3]])});return s+Math.sin(TAU*98*t)*Math.exp(-t/.7)*.4}],
 trompa:[1,.36,()=>{const l=pb(),m=pb();return t=>{const v=1+.004*Math.sin(TAU*5*t);let s=0;for(const f of[98,98.7,146.8])s+=((t*f*v)%1)*2-1;return m(l(s*.4,300+1100*Math.sin(Math.min(1,t/.7)*3.14)),2200)*Math.min(1,t/.09)*(t>.62?Math.exp(-(t-.62)/.12):1)}}],
 forja:[.8,.32,()=>{const l=pb();return t=>sino(t,[[1210,.42,.24],[2160,.3,.18],[2970,.3,.13],[4420,.18,.09],[5890,.1,.05]])+l(ru(),6000)*Math.exp(-t/.008)}],
 clique:[.07,.26,()=>t=>sino(t,[[880,.7,.012],[1710,.35,.008]])],
 folha:[.2,.2,()=>{const f=fx2();return t=>f(ru(),2100+3000*t/.18,.55)*Math.sin(Math.min(1,t/.18)*3.14)}],
 frasco:[.42,.3,()=>{let p=0;return t=>{const k=Math.floor(t/.085),u=t%.085;p+=TAU*(330+k*95+1500*u)/SRM;return Math.sin(p)*Math.exp(-u/.028)*.8}}],
 erro:[.26,.28,()=>{const l=pb();return t=>l(((t*(t<.11?165:124))%1)<.5?.7:-.7,900)*(t<.1||t>.12?1:0)*Math.min(1,(.25-t)*20)}],
 up:[1.6,.34,()=>{const l=pb();return t=>{let s=0,b=0;[392,494,587,784].forEach((f,i)=>{const d=i*.09;if(t>d){const u=t-d;s+=sino(u,[[f,.32,.42],[f*2,.14,.25]]);b+=(((u*f*.5)%1)*2-1)*Math.exp(-u/.4)*Math.min(1,u/.02)*.16}});return s+l(b,1800)}}],
 vitoria:[3.2,.42,()=>{const l=pb();return t=>{let s=0,b=0;for(const[d,L]of[[0,[196,294,392]],[.2,[196,294,392]],[.4,[262,330,523]],[.8,[294,370,440,587]],[1.25,[392,494,587,784]]])if(t>d&&(t<d+.42||d>1)){const u=t-d,e=Math.min(1,u/.02)*(d>1?Math.exp(-u/.75):Math.exp(-u/.22));for(const f of L){b+=(((u*f)%1)*2-1)*e*.13;s+=Math.sin(TAU*f*2*u)*e*.05}}return l(b,2100)*1.3+s}}],
 derrota:[3.4,.42,()=>{const l=pb();return t=>{let s=0;for(const[d,f]of[[0,146.8],[.75,138.6],[1.5,110]])if(t>d)s+=sino(t-d,[[f,.42,1],[f*2.01,.24,.6],[f*2.98,.14,.35],[f*1.19,.2,.7]]);return s+l(ru(),200)*Math.exp(-t/.9)*.5}}]};
const SOMG={golpe:.09,acerto:.07,critico:.1,morte:.1,boom:.14,bomgelo:.16,ouro:.12,raio:.12,fogo:.12,dor:.25,bloqueio:.15,trompa:.4,avC:.5,avL:.5,avA:.5,avS:.5,avX:1.2};
/* as amostras de um som; desenhador.js também as calcula, para não prender o jogo */
function somCalc(n){const[d,,f]=SONS[n],L=Math.round(d*SRM),D=new Float32Array(L),g=f();let mx=.001;for(let i=0;i<L;i++){let v=g(i/SRM);if(!isFinite(v))v=0;D[i]=v;const a=Math.abs(v);if(a>mx)mx=a}const fo=Math.min(L,400),q=.95/mx;for(let i=0;i<L;i++)D[i]*=q*(i>L-fo?(L-i)/fo:1);return D}
const SOMR=new Map();function somBuf(n){let b=sBuf.get(n);if(!b){const D=SOMR.get(n)||somCalc(n);b=AC.createBuffer(1,D.length,SRM);b.getChannelData(0).set(D);sBuf.set(n,b);SOMR.delete(n)}return b}
function sfx(n){if(!AC||!A.cfg.vs||!SONS[n]||AC.state!=='running'||vivos>16||somVem(n))return;const t=AC.currentTime;if(t-(lastS[n]||-9)<(SOMG[n]||.05))return;lastS[n]=t;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=somBuf(n);s.playbackRate.value=/^(up|vitoria|derrota|unico|raro|gema)$/.test(n)?1:.92+Math.random()*.16;g.gain.value=SONS[n][1];s.connect(g).connect(gS);vivos++;s.onended=()=>{vivos--};s.start(t)}
/* prepara os sons um a um, para o primeiro golpe não prender */
let prepN=0;/* ainda a ser calculado ao lado: fica calado em vez de prender */let somVem=()=>false;function somPrep(){if(AC&&A.cfg.vs&&prepN<999){const L=Object.keys(SONS);if(prepN>=L.length){prepN=999;return}if(somVem(L[prepN]))return;somBuf(L[prepN++])}}
/* ---------- temas: escritos e tocados em compositor.js, que trabalha à parte para não prender o jogo ---------- */
const TEMAS='casa a1 a2 a3 a4 a5 a6 boss boss2 boss3 ato final segredo'.split(' ');let WK=null,wkF=0;const wkP=new Map();
function gravaTema(id){return new Promise((ok,no)=>{if(wkF)return no();if(!WK)try{WK=new Worker('js/compositor.js');WK.onmessage=e=>{const{id,L,R,sr,ms}=e.data,q=wkP.get(id);wkP.delete(id);if(!q)return;if(!L)return q[1]();const b=AC.createBuffer(2,L.length,sr);b.getChannelData(0).set(L);b.getChannelData(1).set(R);b.ms=ms;q[0](b)};WK.onerror=()=>{wkF=1;for(const q of wkP.values())q[1]();wkP.clear()}}catch(e){wkF=1;return no()}wkP.set(id,[ok,no]);WK.postMessage(id)})}
/* ---------- quem toca o quê ---------- */
const MB=new Map();let mFila=Promise.resolve(),mAt=null,mNo=null,mT=0;
function musPede(id){if(!AC||!A.cfg.vm||!TEMAS.includes(id))return null;let p=MB.get(id);if(p){MB.delete(id);MB.set(id,p);return p}p={b:null};MB.set(id,p);while(MB.size>4){const k=[...MB.keys()].find(q=>q!==mAt&&q!==id);if(!k)break;MB.delete(k)}mFila=mFila.then(async()=>{if(MB.get(id)!==p)return;try{p.b=await gravaTema(id)}catch(e){p.er=1}});return p}
/* chefes de topo, o Soberano, o Primeiro e os mapas altos: o tema final. Os outros finais de ato têm o deles, e os chefes normais mudam de dois em dois atos; no Atlas vai pelo sítio */
const temaChefe=(d,e)=>{if(e&&BOSS[e.bk]&&BOSS[e.bk].sx)return'segredo';if(d.pin||d.id==='d16'||d.id==='d24'||G.mp&&G.mp.t>=11)return'final';const i=DUNG.findIndex(q=>q.id===d.id),a=i>=0?d.a:(DUNG.find(q=>q.b===G.map.b)||{a:1}).a;return i>=0&&i%4===3?'ato':a<3?'boss':a<5?'boss2':'boss3'};
const temaDe=()=>{if(mode!=='play'||!G)return'casa';if(G.over&&!G.win)return'';const d=G.def,e=G.boss;if(e&&e.aw&&!e.dead&&!G.bossDead)return temaChefe(d,e);return temaBio(G.map.b)};
const temaBio=b=>{const d=DUNG.find(q=>q.b===b);return'a'+(d?d.a:6)};
function musPara(t=1.1){if(!mNo)return;const n=mNo,c=AC.currentTime;mNo=null;mAt=null;n.g.gain.cancelScheduledValues(c);n.g.gain.setTargetAtTime(0,c,t/3);n.s.stop(c+t*1.7)}
function musTick(now){if(now-mT<250)return;mT=now;somPrep();if(!AC||AC.state!=='running')return;if(!A.cfg.vm){musPara(.3);return}const id=temaDe();if(!id){musPara(1.6);return}if(id===mAt)return;const p=musPede(id);if(!p||!p.b){if(mode==='play'&&mAt==='casa')musPara(1.4);return}const forte=!/^(casa|a\d)$/.test(id);musPara(forte?.5:1.6);const s=AC.createBufferSource(),g=AC.createGain(),c=AC.currentTime;s.buffer=p.b;s.loop=true;s.connect(g).connect(gM);g.gain.setValueAtTime(0,c);g.gain.linearRampToValueAtTime(1,c+(forte?.25:1.8));s.start(c);mNo={s,g};mAt=id;if(mode==='play'&&!forte)musPede(temaChefe(G.def,null))}
