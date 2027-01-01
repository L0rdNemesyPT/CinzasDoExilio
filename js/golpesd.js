'use strict';
/* ===== GOLPES, RITMO E MORTES NO JOGO =====
   Só desenho: lê o que a simulação já decidiu e escolhe a figura. As poses estão em golpes.js.
   1. glVar: que variante do golpe se vê, conforme a habilidade e alternando de lado a cada golpe. Precisa de GR.an e GR.pe.
   2. anF: o balanço demora, o golpe é rápido e acerta quando sai o dano; nos monstros o dano sai no fim do balanço e o gesto acaba depois.
   3. pzCorpo: cada elemento mata à sua maneira. Com GR.pe desligado fica o corpo a desvanecer, como antes. */
const glOn=()=>anOn()&&GR.pe===1,GLA=new WeakMap();let glN2=0;
const glDist=H=>{const a=H&&H.eq.arma,f=a&&BASE[a.b]&&BASE[a.b].f;return f==='arco'||f==='besta'?2:f==='cajado'||f==='varinha'||f==='talisma'?1:0};
/* golpes que caem de cima, seja qual for a arma */
const glCai=k=>k.k==='slam'||k.k==='leap'||k.k==='erup'&&k.tp!=='s';
function glVar(h){const a=h.act;if(!a||!a.c)return h.glv||0;const w=glDist(G.H),k=a.c.k;if(w===2)return h.glv=0;if(k.tp==='s'||k.buff||k.k==='curse'||k.k==='totem')return h.glv=w?0:3;if(glCai(k))return h.glv=2;if(w)return h.glv=0;let n=GLA.get(a);if(n==null)GLA.set(a,n=glN2++);return h.glv=n+(k.k==='flick'?a.n|0:0)&1}
const GLFN=new Map(),glFn=(key,fn,v)=>{const k=key+'~'+v;let f=GLFN.get(k);if(!f){if(GLFN.size>40)GLFN.clear();GLFN.set(k,f=(g,q)=>{glV=v;try{fn(g,q)}finally{glV=0}})}return f};
{const u0=uspr;uspr=function(key,fn,dir,f){if(f[0]!=='a'||!G||mode!=='play'||key!==G.hk&&key!==G.hk2||!glOn())return u0(key,fn,dir,f);const v=glVar(G.h);if(!v)return u0(key,fn,dir,f);
 const k=key+'~'+v,b=f.slice(0,2),q=`u|${k}|${dir}|${b}`,gf=glFn(key,fn,v);if(SPR.has(q)||RAW.has(q))return u0(k,gf,dir,f);
 /* ainda não há: pede-se e, entretanto, mostra-se o golpe normal */
 if(ofOn()){let n=0;for(const g of'ER')if(ofFig(k,dir,g,3))n=1;if(n)ofVai()}else if(performance.now()<budT)return u0(k,gf,dir,b);return u0(key,fn,dir,f)}}
{const m0=ofMod;ofMod=function(k){const i=k.indexOf('~');if(i<0)return m0(k);const m=m0(k.slice(0,i));return m&&m[0]==='h'?['h',m[1],+k.slice(i+1)]:null}}
/* ao entrar, encomenda já os golpes de que este herói precisa */
{const e0=ofEntra;ofEntra=async function(g,H){const r=await e0.apply(this,arguments);if(glOn()&&ofOn()){const V=new Set(),w=glDist(H);if(!w){V.add(1);for(const b of H.bar){const k=b&&SK[b.id];if(k&&!k.fm)V.add(k.tp==='s'||k.buff||k.k==='curse'?3:glCai(k)?2:1)}}for(const v of V)for(const q of'ER')for(let d=0;d<8;d++)ofFig(g.hk+'~'+v,d,q,4);ofReparte()}return r}}
/* ---------- ritmo ---------- */
const GLT=[.24,.34,.45,.56,.86],GLW=[.5,.66,.8,.92,2],glQ=(p,L)=>{let i=0;while(i<5&&p>=L[i])i++;return i},glNome=k=>'a'+(k>>1)+(k&1?'.5':''),GLB=new WeakMap();
/* fim do gesto de um monstro, depois de o golpe sair: 0 a 1, ou -1 */
const glFim=(o,now)=>{const t=GLB.get(o);if(t==null||o.stn>0||o.frz>0||o.dead)return-1;const q=(now-t)/190;return q<1?q:-1};
anF=u=>{if(u.wd>0&&u.wd0){const now=performance.now();GLB.set(u,now);return glNome(Math.min(4,glQ(1-u.atk,GLW)))}if(u.atk>0)return glNome(glQ(1-u.atk,GLT));const q=glFim(u,performance.now());return q>=0?q<.6?'a2':'a2.5':u.mt>0?anW(u.mv*3.6):'i'};
/* ---------- mortes ---------- */
const glMt=new WeakMap();
/* de que morreu: o elemento do golpe, ou o que lhe estava a fazer dano aos poucos */
function glCausa(e,c){const h=G.h,el=e.frz>0?2:c&&c.k?elC(c):e.ign>0?1:e.psn&&e.psn.length?4:c&&c.d?c.d.indexOf(Math.max(...c.d)):0;return{el:Math.max(0,el),a:Math.atan2(e.y-h.y,e.x-h.x),forte:!e.boss&&!e.big&&(c&&c.k&&(glCai(c.k)||c.ex>0||c.k.k==='leap')||(e.hp||0)<-(e.mhp||1)*.6),id:e.id||0}}
{const k0=killMob;killMob=function(e,c){let m=null;if(GR.pe&&!e.dead)try{m=glCausa(e,c)}catch(x){}const r=k0.apply(this,arguments);if(m&&e.dead)for(let i=G.fx.length-1;i>=0;i--){const f=G.fx[i];if(f.k==='corpo'&&f.x===e.x&&f.y===e.y&&!glMt.has(f)){glMt.set(f,m);break}}return r}}
/* a figura pintada de uma cor, guardada enquanto o corpo existir */
function glTinta(c,s,cor,id){const k=id+cor;let m=c.tt||(c.tt=new Map()),q=m.get(s);if(q&&q.k===k)return q.s;const t=document.createElement('canvas');t.width=s.w;t.height=s.h;const x=t.getContext('2d');x.drawImage(s.c,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=cor;x.fillRect(0,0,s.w,s.h);q={k,s:{c:t,ax:s.ax,ay:s.ay,w:s.w,h:s.h}};m.set(s,q);return q.s}
/* parte a figura em cacos: cada um salta, cai no chão e fica */
function glCacos(c,s,t,o){const n=o.n,W=s.w/n,H=s.ay/n,T=t/1000,X0=isoX(c.x,c.y)+OX-s.ax,Y0=isoY(c.x,c.y)+OY-s.ay;if(X0<-150||Y0<-150||X0>VW+80||Y0>VH+80)return;ctx.imageSmoothingEnabled=false;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const h1=hash(i*7+c.sd,j*13+3),h2=hash(i*5+1,j*11+c.sd),u=(i+.5)/n-.5,alt=s.ay-(j+.5)*H,at=o.at?(1-j/n)*0+h2*o.at:0,q=Math.max(0,T-at),vx=u*o.vx+(h1-.5)*o.es+o.dx,vz=o.vz*(.4+h2),tq=o.vz?(vz+Math.sqrt(vz*vz+2*o.g*alt))/o.g:Math.sqrt(2*alt/o.g),p=Math.min(q,tq),z=vz*p-o.g*p*p/2,r=(h1-.5)*o.gi*p,x=X0+(i+.5)*W+vx*p,y=Y0+(j+.5)*H-z+(q>=tq?(h2-.5)*7:0)+o.dy*p;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(r);ctx.drawImage(s.c,i*W,j*H,W+.6,H+.6,-W/2,-H/2,W+.6,H+.6);ctx.restore()}}
const GLOS=/^B?(esq|reiosso|reisgemeos|runico|arqueiro|golem|gargula|petreo|furiaE)/,GLFA=/^B?(espetro|vidrado|dec$|olho|vazio)/;
function glCorpo(c,now){const m=c.mt,t=now-c.t,el=m.el,q=clamp((c.v-t)/700,0,1);if(t>c.v)return;const E=ELC[el]||'#fff',S=(f)=>{const s=uspr(c.key,c.fn,c.dir,f);return SPR.has(`u|${c.key}|${c.dir}|${f}`)?s:null},pe=S('a0')||uspr(c.key,c.fn,c.dir,'i'),a0=ctx.globalAlpha,nm=NMA,v=pzDir(0),dx=Math.cos(m.a),dy=Math.sin(m.a),X=dx-dy,Y=(dx+dy)*.5,B=c.big>1;NMA=false;ctx.globalAlpha=a0*q;
 const vez=(k,at,f)=>{if(t>=at&&!(c.fg&k)){c.fg|=k;if(ptOn())f()}},po=(n,o)=>ptJ(c.x,c.y,.3,B?n*3:n,o.v||1.4,Object.assign({d:.9,g:2,a:.4,up:2,s:2},o));
 try{
  if(el===2){/* gelo: fica estátua, racha e estilhaça */const s=glTinta(c,pe,'rgba(150,222,255,.62)','g');if(t<230){put(s,c.x,c.y,0,0);if(t>120)for(let i=0;i<4;i++){const x=isoX(c.x,c.y)+OX+(hash(i,c.sd)-.5)*s.ax,y=isoY(c.x,c.y)+OY-s.ay*(.25+.5*hash(c.sd,i));pl(x,y,x+(hash(i,9)-.5)*14,y+6+hash(i,4)*9,1,'#f4fdff')}return}vez(1,230,()=>{po(12,{c:['#dff6ff','#9adcff','#ffffff'],up:2.8,l:1});po(5,{c:'#c8ecff',k:'fumo',s:4,g:0,up:.5,d:1.1})});return glCacos(c,s,t-230,{n:B?7:5,vx:70,es:60,dx:X*26,dy:Y*18,vz:90,g:420,gi:14})}
  if(GLFA.test(c.key)){/* o que não tem corpo sobe e desfaz-se */const k=clamp(t/900,0,1);vez(1,60,()=>po(10,{c:[E,'#ffffff','#c8a8ff'],g:-1.2,up:1,l:1,d:1.5}));ctx.globalAlpha=a0*(1-k)*.85;pzT(glTinta(c,pe,'rgba(190,170,255,.45)','f'),c.x,c.y,k*.9,Math.sin(t/60)*3*k,0,1-.45*k,0,0,1+.7*k);return}
  if(el===3&&t<330){/* raio: sacode-se com o choque antes de cair */vez(1,0,()=>po(9,{c:['#fff6a0','#ffffff','#ffe24a'],l:1,g:1,up:2.4}));const f=t/33|0;pzT(f&1?glTinta(c,pe,'rgba(255,246,170,.78)','r'):pe,c.x,c.y,0,(f*7%5-2)*1.3,-Math.abs(f*5%4-1),1+.06*(f%3-1),0,(f%2-.5)*.16,1);return}
  if(GLOS.test(c.key)&&el!==4){/* osso e pedra desconjuntam-se */const s=el===1?glTinta(c,pe,'rgba(40,20,12,.55)','q'):pe;if(t<90)return put(s,c.x,c.y,0,0);vez(1,90,()=>po(9,{c:PTP[G&&G.map.b]||'#a8a090',k:'fumo',s:3,g:.6,up:.6,v:.9}));const f=m.forte?1:.35;return glCacos(c,s,t-90,{n:B?7:5,vx:46*f+14,es:34*f+8,dx:X*70*f,dy:Y*46*f,vz:80*f,g:430,gi:11*f+2,at:.16})}
  if(el===4){/* caos: derrete */const k=clamp(t/850,0,1),e=k*k;vez(1,80,()=>po(10,{c:['#8cff5a','#c080ff','#4a8a2a'],g:-.7,up:.8,a:1,d:1.6}));vez(2,500,()=>po(6,{c:'#5a7a3a',k:'fumo',s:4,g:-.2,up:.4}));pzT(glTinta(c,pe,'rgba(86,132,44,.6)','c'),c.x,c.y,0,Math.sin(t/70)*1.2*(1-k),0,1+.55*e,0,0,1-.86*e);return}
  /* os outros caem: empurrados pelo golpe e, se foi forte, atirados pelo ar */
  const d=el===3?t-330:t,L=m.forte?1.05:.3,TV=m.forte?330:200,p=clamp(d/TV,0,1),sl=B?2.1:1,i=m.forte?(p<.45?0:p<1?1:2):d<95*sl?0:d<205*sl?1:2,z=m.forte?Math.sin(p*3.1416)*.75:i===2?.06*Math.sin(clamp((d-205*sl)/110,0,1)*3.1416)*c.big:0,e=1-(1-p)**2,x=c.x+dx*L*e*c.lv,y=c.y+dy*L*e*c.lv;let s=S('d'+i);
  vez(4,m.forte?TV:205*sl,()=>{const cq={c:PTP[G&&G.map.b]||'#a8a090',d:.7,g:1,up:.6,a:2.2,s:2,k:'fumo'};ptJ(x,y,.04,B?20:m.forte?8:4,B?2.2:.9,cq);for(const[r,C,gv,b]of PZM)if(r.test(c.key)){ptJ(x,y,.2,B?22:7,1.3,{c:C,d:1.2,g:gv,a:gv<0?1:.3,up:gv<0?1:2.6,s:2,l:gv<0?1:0,b:b?.4:0});break}});
  let g=s||pe;if(el===1){/* fogo: vai ficando em carvão e as brasas sobem */const k=clamp(t/700,0,1);g=glTinta(c,g,`rgba(${26+(1-k)*150|0},${14+(1-k)*60|0},10,${(.25+.55*(Math.round(k*6)/6)).toFixed(2)})`,'b');if(ptOn()&&t<c.v-500&&mbDt>0&&hash(now/40|0,c.sd)<.45)ptN({x:x+(hash(now|0,1)-.5)*.6,y:y+(hash(1,now|0)-.5)*.6,z:.1,vz:.9,w:.2,a:.3,d:.9,s:1,c:hash(now|0,3)>.5?'#ffb84a':'#ff6a2a',l:1,k:'vaga'})}
  if(q>=.5&&el!==1)NMA=nm;if(s)put(g,x,y,z);else{const A=[.5,1.1,1.45][i]*(c.dir>1&&c.dir<6?-1:1);pzT(g,x,y,z,0,0,Math.cos(A),Math.sin(A)*.8,-Math.sin(A),Math.cos(A)*.8)}
 }finally{NMA=nm;ctx.globalAlpha=a0}}
{const c0=caidos,p0=pzCorpo;caidos=function(g,now){const n=PZC.length,L=c0(g,now);if(L)for(const c of L)if(c.sd==null){c.sd=(c.x*31+c.y*17|0)%97;c.fg=0;let f=null;for(const q of g.fx)if(q.k==='corpo'&&q.x===c.x&&q.y===c.y&&glMt.has(q)){f=q;break}c.mt=f?glMt.get(f):null;/* não atravessa paredes */c.lv=1;if(c.mt){const a=c.mt.a,l=c.mt.forte?1.05:.3;while(c.lv>0&&!walk(c.x+Math.cos(a)*l*c.lv,c.y+Math.sin(a)*l*c.lv))c.lv=c.lv>.3?c.lv-.25:0}}return L};
 pzCorpo=function(c,now){if(!c.mt||!glOn())return p0(c,now);glCorpo(c,now)}}
