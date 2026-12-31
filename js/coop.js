'use strict';
/* ===== CO-OP: MOTOR =====
   Até 4 heróis na mesma dungeon. Ninguém transmite a luta: cada telemóvel recebe os heróis do grupo e a mesma semente,
   e corre a mesma dungeon passo a passo. Para dar sempre igual em todos:
   - dentro do passo, Math.random é um sorteio com semente, e as contas que mudam entre browsers (seno, potências, sort) são feitas aqui;
   - o passo nunca lê o jogo de quem está a ver: cada herói traz o seu (P[k].A). Só o que o teu herói apanha passa para o teu jogo, já fora do passo.
   O motor (sim.js) só conhece um herói de cada vez: G.h, G.S, G.H e o resto da lista CPF trocam-se conforme de quem é a vez.
   Sozinho, nada disto corre: CP é null. */
let CP=null,CPX=null;
const CPMAX=4,CPC=['#8cffb0','#7ab8ff','#ffb84a','#ff8ae0'];
const CPF=['h','S','H','tm','en','dty','rfT','bar','meta','basic','rngd','hf','hfK','goal','wi','trg','dgn','mf','mk','hfT','pr','zn','gd','gdv','dr','run','uqT','uqD','trT','tnT','curT'];
/* mais Vida por cada jogador a mais: Normal, Mágico, Raro, chefe */
const CPV=[.5,.6,.8,.8],cpVida=r=>CP&&CP.n>1?1+CPV[r]*(CP.n-1):1;
/* ---------- contas iguais em qualquer telemóvel ---------- */
const CPMT=(()=>{const P1=1.57079632673412561417,P2=6.07710050650619224932e-11,ab=Math.abs,fl=Math.floor,rt=Math.sqrt;
 const ks=(x,y)=>{const z=x*x,v=z*x,r=8.33333333332248946124e-3+z*(-1.98412698298579493134e-4+z*(2.75573137070700676789e-6+z*(-2.50507602534068634195e-8+z*1.58969099521155010221e-10)));return x-((z*(.5*y-v*r)-y)-v*-1.66666666666666324348e-1)};
 const kc=(x,y)=>{const z=x*x,r=z*(4.16666666666666019037e-2+z*(-1.38888888888741095749e-3+z*(2.48015872894767294178e-5+z*(-2.75573143513906633035e-7+z*(2.08757232129817482790e-9+z*-1.13596475577881948265e-11))))),h=.5*z,w=1-h;return w+((1-w-h)+(z*r-x*y))};
 const re=x=>{const n=fl(x/1.5707963267948966+.5),a=x-n*P1,b=n*P2,y=a-b;return[n&3,y,a-y-b]};
 const sin=x=>{if(!(ab(x)<1e9))return NaN;const[n,y,t]=re(+x);return n===0?ks(y,t):n===1?kc(y,t):n===2?-ks(y,t):-kc(y,t)},cos=x=>{if(!(ab(x)<1e9))return NaN;const[n,y,t]=re(+x);return n===0?kc(y,t):n===1?-ks(y,t):n===2?-kc(y,t):ks(y,t)};
 const at=x=>{const s=x<0?-1:1;x=ab(x);if(x>1e18)return s*1.5707963267948966;let b=0;if(x>2.414213562373095){b=1.5707963267948966;x=-1/x}else if(x>.4142135623730951){b=.7853981633974483;x=(x-1)/(x+1)}
  const z=x*x;return s*(b+x*(1+z*(-.33333333333329318+z*(.19999999998764832+z*(-.14285714272503466+z*(.11111110405462356+z*(-.090908871334365066+z*(.076918762050448300+z*(-.066610731373875312+z*(.058335701337905735+z*(-.049768779946159324+z*(.036531572744216916+z*-.016285820115365782))))))))))))};
 const atan2=(y,x)=>{if(x!==x||y!==y)return NaN;if(!y)return x<0||1/x<0?1/y<0?-Math.PI:Math.PI:y;if(!x)return y>0?1.5707963267948966:-1.5707963267948966;const a=at(y/x);return x>0?a:y>0?a+Math.PI:a-Math.PI};
 const exp=x=>{if(x>709)return Infinity;if(x<-745)return 0;const n=fl(x*1.4426950408889634+.5),r=x-n*.6931471803691238-n*1.9082149292705877e-10;let t=1,s=1;for(let i=1;i<18;i++){t*=r/i;s+=t}let k=ab(n),p=2,m=1;while(k){if(k&1)m*=p;p*=p;k>>=1}return n<0?s/m:s*m};
 const log=x=>{if(!(x>0))return x===0?-Infinity:NaN;if(x===Infinity)return x;let n=0;while(x>1.4142135623730951){x*=.5;n++}while(x<.7071067811865476){x*=2;n--}const f=(x-1)/(x+1),z=f*f;let s=0;for(let i=23;i>0;i-=2)s=s*z+1/i;return n*.6931471803691238+(2*f*s+n*1.9082149292705877e-10)};
 const pow=(a,b)=>{a=+a;b=+b;if(!b)return 1;if(b===fl(b)&&ab(b)<65){let k=ab(b),p=a,m=1;while(k){if(k&1)m*=p;p*=p;k=fl(k/2)}return b<0?1/m:m}if(b===.5)return rt(a);if(a===0)return b>0?0:Infinity;return a<0?NaN:exp(b*log(a))};
 const hypot=(...v)=>{let s=0;for(const q of v)s+=q*q;return rt(s)};
 return{sin,cos,atan2,exp,log,pow,hypot,cbrt:x=>x<0?-pow(-x,1/3):pow(x,1/3)}})();
/* ordenar: junção estável; com f ao acaso, o número de sorteios também tem de ser igual em todo o lado */
function cpOrdena(f){const a=this,n=a.length;f=f||((x,y)=>{x=String(x);y=String(y);return x<y?-1:x>y?1:0});if(n<12){for(let i=1;i<n;i++){const v=a[i];let j=i-1;while(j>=0&&f(a[j],v)>0){a[j+1]=a[j];j--}a[j+1]=v}return a}
 let s=Array.from(a),d=new Array(n);for(let w=1;w<n;w*=2){for(let i=0;i<n;i+=2*w){let l=i,r=Math.min(i+w,n),m=r,e=Math.min(i+2*w,n),k=i;while(l<m&&r<e)d[k++]=f(s[l],s[r])>0?s[r++]:s[l++];while(l<m)d[k++]=s[l++];while(r<e)d[k++]=s[r++]}[s,d]=[d,s]}for(let i=0;i<n;i++)a[i]=s[i];return a}
/* entra e sai do mundo do grupo; pode ser chamado dentro de si próprio */
const CPN={};let cpDentro=0;for(const k in CPMT)CPN[k]=Math[k];
function cpMundo(f){if(cpDentro)return f();const R=A,rn=Math.random,so=Array.prototype.sort,c=CP;cpDentro=1;Object.assign(Math,CPMT);
 Math.random=()=>{c.s=c.s+0x6D2B79F5|0;let t=Math.imul(c.s^c.s>>>15,1|c.s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};Object.defineProperty(Array.prototype,'sort',{value:cpOrdena,writable:true,configurable:true});
 if(c.P[c.k])A=c.P[c.k].A;
 try{return f()}finally{A=R;Object.assign(Math,CPN);Math.random=rn;Object.defineProperty(Array.prototype,'sort',{value:so,writable:true,configurable:true});cpDentro=0}}
/* ---------- de quem é a vez ---------- */
function cpVai(k){const c=CP;if(c.k===k)return;const a=c.P[c.k].g,b=c.P[k].g;for(const f of CPF)a[f]=G[f];for(const f of CPF)G[f]=b[f];c.k=k;if(cpDentro)A=c.P[k].A}
/* guarda o que está em G no herói atual, para se poder mexer nas listas de todos */
const cpPoe=()=>{const a=CP.P[CP.k].g;for(const f of CPF)a[f]=G[f]},cpTira=()=>{const b=CP.P[CP.k].g;for(const f of CPF)G[f]=b[f]};
const cpViva=k=>!CP.P[k].ca,cpVivos=()=>CP.P.filter(p=>!p.ca).map(p=>p.i),cpLider=()=>{const p=CP.P.find(p=>!p.ca);return p?p.i:0},cpH=k=>k===CP.k?G.h:CP.P[k].g.h;
function cpEm(k,f){const a=CP.k;cpVai(k);try{return f()}finally{cpQueda();cpVai(a)}}
/* caiu: fica no chão enquanto houver alguém de pé; se caírem todos, perdeu-se a dungeon */
function cpQueda(){const p=CP.P[CP.k];if(!G.over||G.win||G.h.hp>0||p.ca||G.tmo)return;p.ca=G.t;p.nc=(p.nc||0)+1;p.lv=0;G.h.act=null;G.h.tg=null;for(let i=G.fx.length-1;i>=0;i--)if(G.fx[i].hero){if(G.fx[i].ck==null)G.fx[i].ck=CP.k;break}for(const e of G.mobs)if(e.ch===CP.k){e.ch=null;e.tg=null}
 if(CP.P.some(q=>!q.ca)){G.over=0}}
/* as vidas do mapa são do grupo e só se gastam quando já não há ninguém de pé para levantar os outros */
{const v0=voltaVida;voltaVida=function(h){if(!CP||!cpDentro)return v0(h);if(CP.P.some(p=>p.i!==CP.k&&!p.ca)||!v0(h))return false;const p=CP.P[CP.k];p.nc=(p.nc||0)+1;for(const e of G.mobs){e.ch=null;e.tg=null}return true}}
/* ---------- preparar ---------- */
/* o que cada jogador leva para o grupo: o herói e o que a dungeon precisa de saber do seu jogo */
const CPN0=['heroes','stash','maps','shop','mk','exo','rit','ch','unc','bt','ts','st','gm'];
function cpPacote(){const a={};for(const k in A)if(!CPN0.includes(k))a[k]=A[k];return JSON.stringify({v:VER.n,h:Hc(),a})}
function cpAbre(t,i){const p=typeof t==='string'?JSON.parse(t):t;if(!p||p.v!==VER.n||!p.h)throw new Error('versão');const B=fixSave({...p.a,heroes:[p.h],stash:[],maps:[],cur:0});if(!B.heroes.length)throw new Error('herói');B.cur=0;B.st={};B.cfg={...B.cfg,num:1,sg:1,rep:0,sp:1};const H=B.heroes[0];H.n=String(H.n||'').slice(0,14);fixAur(H);return{A:B,H}}
/* pk: pacotes por ordem; eu: qual é o meu; s: semente */
function cpMonta(def,map,pk,nomes,eu,s){CP={n:pk.length,P:[],k:0,eu,s:s|0,i:0,q:[],dono:0,xp:0,def0:def};
 try{return cpMundo(()=>{CP.P=pk.map((t,i)=>({i,n:nomes[i],g:{},ca:0,...cpAbre(t,i)}));A=CP.P[0].A;for(const p of CP.P)p.kl0=p.H.kills||0;for(const p of CP.P)p.A0=JSON.parse(JSON.stringify({...p.A,heroes:[],stash:[],maps:[]}));cpS0(CP.P[0].H,def,map);cpPoe();const s=G.map.start,tm0=(def.tm||[]).map((st,i)=>({id:'b_'+i,t:1e9,st}));
  for(const p of CP.P.slice(1)){A=p.A;const S=stats(p.H,null,tm0.map(t=>({...t})));if(G.o.res)S.resC=S.res.map((v,i)=>Math.min(S.mx[i],v-G.o.res));
   cpPoe();CP.k=p.i;p.g=Object.assign({},p.g);for(const f of CPF)G[f]=undefined;Object.assign(G,{S,H:p.H,tm:tm0.map(t=>({...t})),en:{},dty:0,hf:null,hfT:0,hfK:'',pr:[],zn:[],gd:[],dr:[],run:novoRun()});
   const h=G.h=novoH(S,s),a=p.i*2.1;h.x+=Math.cos(a)*.9;h.y+=Math.sin(a)*.9;unstick(h);loadBar();poeAliados();cpPoe()}
  for(const p of CP.P)p.px={k:'amigo',cp:p.i,dir:1,mv:0,mt:0,atk:0};cpVai(eu);return G})}catch(e){CP=null;throw e}}
const cpS0=startDungeon;startDungeon=function(H,def,map){if(!CPX){CP=null;return cpS0(H,def,map)}const x=CPX;cpMonta(def,map,x.pk,x.nomes,x.eu,x.s);CP.t0=x.t0;CP.meu=H;CP.H0=[H.kills||0,H.deaths||0];return G};
/* ---------- regras do grupo ---------- */
{const m0=mkMob;mkMob=function(k,x,y,rar,room,o){const e=m0(k,x,y,rar,room,o),f=cpVida(rar);if(f!==1){e.mhp*=f;e.hp=e.mhp}return e};
 const b0=spawnBoss;spawnBoss=function(r,ou){b0(r,ou);const f=cpVida(3);if(f!==1){G.boss.mhp*=f;G.boss.hp=G.boss.mhp}};
 /* cada um tem o seu loot: o monstro larga uma vez por jogador, com a Raridade e a classe dele; o resto copia-se para todos */
 const l0=dropLoot;dropLoot=function(e,src){if(!CP||CP.dono)return l0(e,src);CP.dono=1;try{for(const p of CP.P)cpEm(p.i,()=>l0(e,src))}finally{CP.dono=0}};
 const d0=drop;drop=function(x,y,o){d0(x,y,o);if(!CP||CP.dono||CP.P.length<2)return;const t=JSON.stringify(o);for(const p of CP.P)if(p.i!==CP.k)p.g.dr.push(JSON.parse(t))};
 const p0=pickup;pickup=function(d){if(!CP||!cpDentro)return p0(d);if(CP.k===CP.eu)CP.q.push(d)};
 /* todos ganham o XP inteiro, como se o tivessem morto sozinhos, e metade das cargas dos frascos */
 const k0=killMob;killMob=function(e,c){if(!CP||e.dead)return k0(e,c);const r=k0(e,c);if(!e.dead)return r;for(const p of CP.P)if(p.i!==CP.k&&!p.ca)cpEm(p.i,()=>{const H=G.H,h=G.h,g=G.S.g,w=e.boss?(G.def.pin?70:30):[1,1.9,6][e.rar],x=Math.max(1,Math.round(XPM(G.L)*(G.def.rg==='saber'?3:1)*(1+pgXp(G.def.pg||0)/100)*w*xpF(H.lv,G.L)*(h.buf.exp>0?1.5:1)*(1+(g('xpP')+(G.at.xp||0))/100)*(e.add?.25:1)));G.run.xp+=x;const up=gainXp(H,x);if(up){G.run.up+=up;fxp({k:'onda',x:h.x,y:h.y,r:3,c:'#ffd95a',d:.8});refresh();h.hp=G.S.life;h.mp=G.S.mana}
   const q=[1,2,5,15][e.rar]*(1+g('chgR')/100);for(const[s,z]of FLK){const i=H.eq[s];if(i){const c=icalc(i);h.fl[z]=Math.min(c.mx,h.fl[z]+q*c.chg)}}});return r}}
/* ---------- o passo ---------- */
/* quem é que este inimigo persegue: o herói de pé mais perto; um chefe a meio de um golpe não muda de ideias */
function cpAlvo(e){if(e.ch!=null&&cpViva(e.ch)&&((e.cT||0)>G.t||e.wd>0||e.boss&&(e.q&&e.q.length||e.vol||e.esp||e.hold>0)))return;e.cT=G.t+.5;let b=null,bd=1e9;for(const p of CP.P){if(p.ca)continue;const h=cpH(p.i),d=Math.hypot(h.x-e.x,h.y-e.y)-(p.i===e.ch?1.2:0);if(d<bd){bd=d;b=p.i}}if(b!==e.ch){e.ch=b;e.tg=null;e.tgT=0}}
/* andam juntos: quem vai à frente espera pelos que ficaram para trás, os outros seguem-no */
function cpHeroi(k,L,dt){const h=G.h,w0=G.wi;let f=null;if(k!==L){const o=cpH(L),d=Math.hypot(o.x-h.x,o.y-h.y),a=k*2.1;if(d>15&&!h.act){h.x=o.x+Math.cos(a)*.8;h.y=o.y+Math.sin(a)*.8;unstick(h);h.chm=null;h.act=null;fxp({k:'onda',x:h.x,y:h.y,r:.8,c:CPC[k],d:.4})}f={x:o.x+Math.cos(a)*.7,y:o.y+Math.sin(a)*.7};if(!walk(f.x,f.y))f={x:o.x,y:o.y};if(d>9)h.chm=null}
 else if(!w0)for(const p of CP.P)if(!p.ca&&p.i!==k){const o=cpH(p.i),d=Math.hypot(o.x-h.x,o.y-h.y);if(d>8.5&&(!f||d>f.d))f={x:o.x,y:o.y,d}}
 if(f)G.wi=f;heroStep(dt);if(f&&G.wi===f)G.wi=w0}
function cpPasso(dt){const c=CP,S0=c.P;if(anOn()){anN++;const T=o=>{const p=anP.get(o);if(p){p[0]=o.x;p[1]=o.y;p[2]=o.z;p[3]=anN}else anP.set(o,[o.x,o.y,o.z,anN])};for(const p of S0){const g=p.i===c.k?G:p.g,h=g.h;T(h);const q=anP.get(p.px);if(q){q[0]=h.x;q[1]=h.y;q[2]=h.z;q[3]=anN}else anP.set(p.px,[h.x,h.y,h.z,anN]);for(const o of g.gd)T(o);for(const o of g.pr)T(o)}for(const o of G.mobs)T(o)}
 cpMundo(()=>{G.t+=dt;let L=cpLider();cpVai(L);vigia(dt);pTempo(dt);pAviso(dt);cpQueda();
  for(const p of S0)if(!p.ca)cpEm(p.i,()=>{pEfeitos(dt);if(!G.over)cpHeroi(p.i,L,dt);pCampo(dt)});
  /* dois heróis nunca ficam um em cima do outro */
  {const V=cpVivos();for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=cpH(V[i]),b=cpH(V[j]);let X=b.x-a.x,Y=b.y-a.y,l=Math.hypot(X,Y);if(l>=.55||a.act||b.act)continue;if(l<.01){X=Math.cos(j);Y=Math.sin(j);l=1}const s=(.55-Math.min(l,.55))*2.5*dt+.004;for(const[u,q]of[[a,-1],[b,1]]){const x=u.x+X/l*s*q,y=u.y+Y/l*s*q;if(walk(x,y)){u.x=x;u.y=y}}}}
  for(const e of G.mobs)if(!e.dead)cpAlvo(e);for(const p of S0)if(!p.ca)cpEm(p.i,()=>{for(const e of G.mobs)if(!e.dead&&e.ch===p.i)mobStep(e,dt)});pLimpa();
  /* um tiro inimigo acerta em quem estiver no caminho, não só em quem ele visava */
  cpPoe();for(const p of S0){const V=[];for(const t of p.g.pr){if(!t.foe){V.push(t);continue}let b=p.i,bd=1e9;for(const q of S0){if(q.ca)continue;const h=q.g.h,d=Math.hypot(h.x-t.x,h.y-t.y);if(d<bd-.01){bd=d;b=q.i}}if(b===p.i||t.cpm===G.t)V.push(t);else{t.cpm=G.t;S0[b].g.pr.push(t)}}p.g.pr=V}cpTira();
  for(const p of S0)cpEm(p.i,()=>{if(!p.ca)pAliados(dt);pProj(dt);pZonas(dt)});
  /* avisos no chão: contam para todos os que estiverem lá dentro */
  {const T=G.tg,O=[],bd=G.bossDead,de=g=>{const k=g.src&&g.src.ch;return k!=null&&cpViva(k)?k:cpLider()};G.tg=[];const Q=S0.map(()=>[]);for(const g of T)Q[de(g)].push(g);for(const p of S0){if(!Q[p.i].length)continue;G.tg=Q[p.i];cpEm(p.i,()=>pAvisos(dt,g=>{for(const q of S0)if(q.i!==p.i&&!q.ca)cpEm(q.i,()=>{const h=G.h;if(tgIn(g,h.x,h.y,g.k==='l'?0:.1)&&!(g.sg&&G.t-(h.sgT||-9)<.38)){if(g.sg)h.sgT=G.t;hurtHero(g.dm,g.el,{area:1,src:g.src})}})}));O.push(...G.tg);G.tg=[]}G.tg=G.bossDead&&!bd?[]:O.concat(G.tg)}
  if(G.hz.length){const Z=G.hz.filter(z=>z.nx-dt<=0),l=cpLider();cpEm(l,()=>hzStep(dt));for(const p of S0)if(p.i!==l&&!p.ca)cpEm(p.i,()=>{for(const z of Z)if(!G.over&&Math.hypot(G.h.x-z.x,G.h.y-z.y)<z.r+.05)hurtHero(z.dps*.5,z.el,{dot:1,area:1})})}
  if(G.cast)G.cast.t+=dt;L=cpLider();cpEm(L,()=>{if(G.arena)arenaStep(dt);evStep(dt)});for(const p of S0)if(!p.ca)cpEm(p.i,()=>{heroDeb(dt);if(p.i!==L&&G.tm.length)santStep(dt)});cpEm(L,()=>pObj(dt));
  for(const p of S0)if(!p.ca)cpEm(p.i,()=>pLoot(dt));pFx(dt);cpVolta(dt);
  if(G.over&&G.win&&G.endT-dt<=0)for(const p of S0)cpEm(p.i,()=>{for(const d of G.dr)pickup(d);G.dr=[]});pFim(dt);
  /* quem ia à frente caiu: o seguinte fica com o que ele estava a seguir */
  L=cpLider();if(c.L!=null&&c.L!==L){cpPoe();S0[L].g.wi=S0[c.L].g.wi;S0[c.L].g.wi=null;S0[L].g.goal=null;cpTira()}c.L=L;cpVai(c.eu)});
 cpMeu()}
/* quem caiu levanta-se quando os outros limpam o sítio */
function cpVolta(dt){const C=CP.P.filter(p=>p.ca);if(!C.length||G.over)return;const V=cpVivos().map(cpH);if(!V.length)return;const per=G.mobs.some(e=>!e.dead&&e.aw&&!e.gate&&V.some(h=>Math.hypot(h.x-e.x,h.y-e.y)<11));for(const p of C){p.lv=per?0:p.lv+dt;if(p.lv<2)continue;const o=V[0];cpEm(p.i,()=>{const h=G.h,S=G.S;Object.assign(h,{hp:S.life*.5,mp:S.mana*.5,es:S.es,x:o.x+.6,y:o.y+.3,act:null,roll:null,stn:0,atk:0,z:0,deb:null,hpA:null,tg:null,chm:null,sinceHit:9});unstick(h);G.hfK='';G.mk='';p.ca=0;p.lv=0;fxp({k:'onda',x:h.x,y:h.y,r:2.6,c:'#8cffb0',d:.8});ftl(h.x,h.y,[[p.n+' levantou-se','#8cffb0']]);say('up')})}}
/* fora do passo: o que o meu herói apanhou e o XP que ganhou passam para o meu jogo a sério */
function cpMeu(){const c=CP;if(!c.meu)return;const x=G.run.xp-c.xp;if(x>0){c.xp=G.run.xp;gainXp(c.meu,x)}if(c.q.length){const q=c.q;c.q=[];for(const d of q){if(d.it)d.it.id=newId();pickup(d)}}}
/* corre os passos que faltam até à hora do grupo; quem se atrasou apanha os outros */
function cpCorre(){const c=CP,al=(cpAgora()-c.t0)/1000/STEP,t0=performance.now(),max=al-c.i>90?60:22;let n=0;while(c.i<al&&!G.done){cpPasso(STEP);c.i++;if(++n>=4&&performance.now()-t0>max)break}c.atr=Math.max(0,al-c.i);acc=clamp((al-c.i)*STEP,0,STEP)}
/* ---------- fim ---------- */
/* junta ao meu jogo o que os eventos deram (Tributo, Cristais, missões...): o grupo ganhou, todos ganham. Os Presságios gastos são só os meus */
const CPS=['heroes','stash','maps','cfg','filt','cur','ts','tab','uq','om','omOn','wd','fo','bt','pg','pgm','best'];
function cpDif(d,a,b,s){for(const k in b){if(s&&s.includes(k))continue;const v=b[k],o=a?a[k]:undefined;if(typeof v==='number'){const n=v-(typeof o==='number'?o:0);if(n&&Number.isFinite(n))d[k]=(typeof d[k]==='number'?d[k]:0)+n}else if(v&&typeof v==='object'&&!Array.isArray(v)){if(!d[k]||typeof d[k]!=='object')d[k]={};cpDif(d[k],o&&typeof o==='object'?o:{},v)}}}
function cpFecha(){const c=CP;if(!c||c.fim)return;c.fim=1;cpVai(c.eu);G.st0=Object.assign({},A.st);const eu=c.P[c.eu],H=c.meu;for(const p of c.P)cpDif(A,p.A0,p.A,CPS);for(const k in eu.A.om)if(eu.A.om[k]<(eu.A0.om[k]||0))A.om[k]=Math.max(0,(A.om[k]||0)-(eu.A0.om[k]-eu.A.om[k]));for(const k in A.omOn)if(A.omOn[k]&&!(A.om[k]>0))A.omOn[k]=0;
 for(const t of G.run.tab||[])dTab({...t,id:newId()});H.kills=(H.kills||0)+(eu.H.kills||0)-(eu.kl0||0);H.deaths=(H.deaths||0)+(eu.nc||0);const g2=[];for(const p of c.P)for(const t of(p.i===c.eu?G.run:p.g.run).gift2||[])if(!g2.includes(t))g2.push(t);G.run.gift2=g2;G.H=H;
 /* a dungeon só conta para quem já lá podia entrar */
 if(c.eu)G.def=cpDefDe(G.def,G.mp,H)}

/* o que conta para mim, quando quem abriu foi outro: a dungeon da campanha se já a tinha aberta; no Atlas, um sítio que já podia abrir com esta Pedra-Guia */
function cpDefDe(def,map,H){const d={...def};d.tbs=[];d.fo=null;d.tpl=null;if(d.id){const i=DUNG.findIndex(q=>q.id===d.id);if(i<0||!unl(H,i))d.id=null}
 if(d.pin&&!H.prog.d16)d.pin=d.pk=null;if(map){const t=map.t;let n=null;if(H.prog.d16&&t<=(A.best||0)+1){wIni();const u=wDe(A.wd.u),L=[...wAb()].map(wDe).filter(q=>q.min<=t&&(q.tp==='n'||q.tp===def.tp)),v=q=>(q.tp===def.tp?0:200)+(q.b===def.b?0:100)+Math.hypot(q.x-u.x,q.y-u.y);n=L.sort((a,b)=>v(a)-v(b))[0]||null}d.no=n?n.k:null;if(!n)G.mp=null;else G.run.cpNo=n.n}
 if(d.pg)d.pg=Math.min(d.pg,(A.pgm||0)+1);return d}
