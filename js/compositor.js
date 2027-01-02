'use strict';
/* ===== COMPOSITOR =====
   Corre num Worker: recebe o nome de um tema, escreve-o, toca-o com instrumentos calculados aqui e devolve a gravação
   (dois canais) pronta a repetir sem costura. */
const SR=32000,TAU=6.283185307,ru=()=>Math.random()*2-1;
/* ---------- temas ----------
   esc: escala em meios-tons · ac: acordes (grau) de A e B · mA/mB: melodia "grau:tempos" (' sobe uma oitava, , desce)
   forma: A, A com contracanto, B, A cheio (16 compassos) */
const EOL=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],HAR=[0,2,3,5,7,8,11],FRD=[0,1,4,5,7,8,10],FRI=[0,1,3,5,7,8,10];
const TEMA={
 casa:{bpm:72,r:50,esc:DOR,aA:[1,4,1,7],aB:[3,7,4,5],mA:"5:1.5 4:.5 3:1 1:1 4:1.5 6:.5 5:2 5:1 3:1 2:.5 3:.5 1:1 2:3 r:1",mB:"3':1.5 2':.5 1':1 7:1 2':2 7:2 1':1 6:1 4:1 6:1 5:4",pad:'cordas',arp:'harpa',pA:'1 5 8 10 8 5 3 5',lead:['flauta','flauta','cello','flauta'],bx:'baixo',bt:[0,0,0,0],amb:'fogo',rev:.34},
 a1:{bpm:84,r:45,esc:EOL,aA:[1,6,3,7],aB:[4,1,6,5],mA:"1':1 5:2 4:1 3:1.5 4:.5 1:2 5:1 7:1 5:1 3:1 2:3 r:1",mB:"4:1 6:1 1':2 5:2 3:2 1':1 7:1 6:2 5:3 r:1",pad:'cordas',arp:'harpa',pA:'1 3 5 8 5 3 5 3',lead:['cello','cello','flauta','trompa'],bx:'baixo',bt:[0,1,1,2],P1:'T.....t.T...t...',P2:'T..t..t.T..tt.t.',amb:'vento',rev:.34},
 a2:{bpm:92,r:52,esc:FRD,aA:[1,2,1,7],aB:[4,1,2,1],mA:"1:.5 2:.5 3:1 4:.5 3:.5 2:1 2:1.5 4:.5 6:1 4:1 5:1 6:.5 5:.5 4:.5 3:.5 2:.5 1:.5 4:1 2:1 7,:2",mB:"1':1.5 7:.5 6:1 4:1 5:2 3:2 6:1 5:.5 4:.5 2:2 1:3 r:1",pad:'drone',arp:'alaude',pA:'1 5 8 5 9 8 5 3',lead:['flauta','alaudeL','flauta','flauta'],bx:'baixo',bt:[1,1,2,2],P1:'F..f..F.f...f.f.',P2:'F.sf.sFsf.sf.sfs',amb:'vento',rev:.3},
 a3:{bpm:78,r:49,esc:DOR,aA:[1,1,4,7],aB:[3,7,1,5],mA:"1:2 3:1 2:1 5:3 r:1 6:1.5 5:.5 4:2 2:2 7,:2",mB:"5:1 7:1 5:2 4:2 2:2 3:1 2:1 1:2 2:3 r:1",pad:'cordas',arp:'marimba',pA:'1 . 5 8 . 5 10 .',lead:['flauta','cello','flauta','cello'],bx:'pulso',bt:[1,1,1,2],P1:'t.s...s.t..s..s.',P2:'T.s.t.s.T.st..ss',amb:'gotas',rev:.38},
 a4:{bpm:66,r:54,esc:EOL,aA:[1,3,6,5],aB:[4,1,6,7],mA:"5:2 1':2 7:2 5:2 6:1 5:1 3:2 2:4",mB:"1':1 2':1 1':1 6:1 5:4 3':2 1':2 2':4",pad:'coro',arp:'celesta',pA:'8 5 10 8 12 10 8 5',lead:['cello','flauta','trompa','cello'],bx:'baixo',bt:[0,0,1,1],P1:'T.........t.....',P2:'T.........t.....',amb:'vento',rev:.44},
 a5:{bpm:92,r:50,esc:HAR,aA:[1,6,4,5],aB:[4,1,6,5],mA:"1:1 2:.5 3:.5 5:2 6:1.5 5:.5 3:2 4:1 6:1 1':1 6:1 5:1 7:1 2':2",mB:"6:1.5 1':.5 4:2 5:1 3:1 1:2 3:1 5:1 6:1 1':1 7:2 5:2",pad:'cordas',arp:'ostin',pA:'1 1 5 1 3 1 5 3',lead:['trompa','cello','flauta','trompa'],bx:'baixo',bt:[1,2,1,2],P1:'T..t..t.T...t.t.',P2:'T.ttT.t.T.ttx.tt',amb:'fogo',rev:.32},
 a6:{bpm:62,r:48,esc:EOL,aA:[1,6,4,1],aB:[6,7,3,5],mA:"3:2 2:1 1:1 1':3 7:1 6:2 4:2 5:4",mB:"6:1 1':1 3':2 2':2 7:2 7:1 5:1 3:2 2:4",pad:'coro',arp:'celesta',pA:'1 5 8 10 12 10 8 5',lead:['cello','trompa','flauta','trompa'],bx:'orgao',bt:[0,1,1,1],P1:'T...........t...',P2:'T...........t...',amb:'vento',rev:.46},
 boss:{bpm:138,r:40,esc:FRI,aA:[1,1,2,1],aB:[6,7,1,2],mA:"1':3 2':1 5:4 6:2 4:2 3:2 1:2",mB:"1':3 3':1 2':4 5:2 3:2 4:2 2:2",pad:'cordas',arp:'ostin',pA:'1 1 8 1 9 1 8 5',lead:['trompa','trompa','coroL','trompa'],bx:'baixo',bt:[1,2,2,3],P1:'T..tT.t.T..tT.tt',P2:'T.ttT.t.T.ttx.tt',P3:'T.ttx.ttT.ttx.xt',rev:.26,f2:2},
 /* chefes dos atos III e IV */
 boss2:{luta:1,bpm:126,r:43,esc:HAR,aA:[1,4,1,5],aB:[6,4,2,5],mA:"1:1 3:1 5:2 4:1.5 3:.5 2:2 1':2 7:1 5:1 5:4",mB:"6:2 1':2 4':3 3':1 2':2 1':2 7:4",pad:'drone',arp:'ostin',pA:'1 5 1 6 1 5 1 7',lead:['cello','trompa','flauta','cello'],bx:'pulso',bt:[1,2,2,3],P1:'F..fF...F..fF.f.',P2:'F.ffF.f.F.fFx.ff',P3:'F.fFx.fFF.fFx.xf',rev:.3,f2:2},
 /* chefes dos atos V e VI */
 boss3:{luta:1,bpm:152,r:42,esc:FRI,aA:[1,2,1,7],aB:[4,1,2,1],mA:"5:2 6:1 5:1 4:2 2:2 1':1 7:1 6:2 5:4",mB:"1':2 2':2 1':4 6:2 5:2 4:1 3:1 2:2",pad:'cordas',arp:'ostin',pA:'1 8 1 1 9 1 8 1',lead:['coroL','trompa','cello','trompa'],bx:'orgao',bt:[1,2,2,3],P1:'T.t.T.t.T.t.T.tt',P2:'T.tTx.t.T.tTx.tt',P3:'TttTxttxTttTxtxx',rev:.28,f2:2},
 /* finais de ato */
 ato:{luta:1,bpm:132,r:45,esc:HAR,aA:[1,6,7,1],aB:[4,1,2,5],mA:"1':3 2':1 3':2 1':2 2':3 7:1 1':4",mB:"4':3 3':1 1':4 2':2 4':2 7:2 2':2",pad:'coro',arp:'ostin',pA:'1 3 5 8 5 3 5 8',lead:['trompa','coroL','cello','trompa'],bx:'baixo',bt:[1,2,2,3],P1:'T..tT..tT..tT.tt',P2:'T.ttT.t.T.ttx.tt',P3:'TtttxtttTtttxtxt',rev:.34,f2:2},
 /* chefes secretos: lento, com sinos, e a percussão só entra a meio */
 segredo:{luta:1,bpm:104,r:45,esc:FRD,aA:[1,2,1,2],aB:[6,4,2,1],mA:"5:3 4:1 3:2 2:2 1:3 2:1 1:4",mB:"1':2 2':1 1':1 6:4 5:2 4:2 2:4",pad:'coro',arp:'celesta',pA:'1 8 5 9 1 8 6 5',lead:['flauta','cello','coroL','trompa'],bx:'pulso',bt:[0,1,1,3],P1:'F.....f.F...f...',P2:'F..f..f.F.f.x...',P3:'F.ffx.f.F.ffx.xf',rev:.48,f2:2},
 final:{bpm:146,r:48,esc:HAR,aA:[1,6,4,5],aB:[1,6,4,5],mA:"1':4 6:2 1':2 4':3 3':1 2':4",mB:"5:2 3:2 3':4 1':2 6:2 7:4",pad:'coro',arp:'ostin',pA:'1 5 8 5 3 5 8 5',lead:['trompa','coroL','trompa','coroL'],bx:'orgao',bt:[2,2,3,3],P1:'T..tT.t.T..tT.tt',P2:'T.ttT.t.T.ttx.tt',P3:'TtttxtttTtttxtxt',rev:.3,f2:2}};
const mz=n=>440*Math.pow(2,(n-69)/12);
const nota=(T,g,o=0)=>{const i=((g-1)%7+7)%7;return T.r+T.esc[i]+12*(Math.floor((g-1)/7)+o)};
const lerMel=s=>s.split(' ').map(q=>{const[a,b]=q.split(':');return[a[0]==='r'?null:+a[0]+(a[1]==="'"?7:a[1]===','?-7:0),+b]});

/* ---------- instrumentos: cada nota é calculada uma vez e guardada ---------- */
const env=(i,n,a,r)=>i<a?i/a:i>n-r?Math.max(0,(n-i)/r):1;
/* serra sem serrilha (polyBLEP); vb = vibrato em semitons/100 */
function serra(o,f,c,vb=0,vf=5.2,am=1){let p=Math.random(),k=f*Math.pow(2,c/1200)/SR,d=k,L=o.length;for(let i=0;i<L;i++){if(vb&&(i&31)===0)d=k*(1+vb*.000578*Math.min(1,i/14000)*Math.sin(TAU*vf*i/SR));p+=d;if(p>=1)p-=1;let v=2*p-1;if(p<d){const t=p/d;v-=t+t-t*t-1}else if(p>1-d){const t=(p-1)/d;v-=t*t+t+t+1}o[i]+=v*am}}
function baixa(o,fa,fb,q=.8){/* passa-baixo de 12 dB, com o corte a deslizar de fa para fb */let a=0,b=0;const L=o.length,r=1/q;for(let i=0;i<L;i++){const f=2*Math.sin(Math.PI*Math.min(.24,(fb?fa+(fb-fa)*Math.min(1,i/5200):fa)/SR));b+=f*a;const h=o[i]-b-r*a;a+=f*h;o[i]=b}return o}
function banda(x,f,q,am,o){let a=0,b=0;const k=2*Math.sin(Math.PI*f/SR),r=1/q;for(let i=0;i<x.length;i++){b+=k*a;const h=x[i]-b-r*a;a+=k*h;o[i]+=a*r*am}}
const N=s=>new Float32Array(Math.max(8,Math.round(s*SR))),sen=(o,f,am,d=0,vb=0)=>{let p=0;const k=TAU*f/SR;for(let i=0;i<o.length;i++){p+=vb&&i>2000?k*(1+vb*.000578*Math.min(1,i/14000)*Math.sin(TAU*5.4*i/SR)):k;o[i]+=Math.sin(p)*am*(d?Math.exp(-i/(d*SR)):1)}return o},molda=(o,a,r,g=1)=>{const n=o.length,A=a*SR,R=r*SR;for(let i=0;i<n;i++)o[i]*=env(i,n,A,R)*g;return o};
function corda(m,br,su){const f=mz(m),L=SR*1.9|0,d=new Float32Array(L),per=SR/f-.5,n=Math.max(2,Math.floor(per)),fr=per-n,q=new Float32Array(n+1);let y=0,av=0;for(let i=0;i<=n;i++){y+=(ru()-y)*br;q[i]=y;av+=y/(n+1)}for(let i=0;i<=n;i++)q[i]-=av;let j=0,mx=.001,z=0;for(let i=0;i<L;i++){const a=q[j],b=q[(j+1)%(n+1)];const v=(a*(1-fr)+z*fr);z=a;d[i]=v;q[j]=(a+b)*.5*su;j=(j+1)%(n+1);if(v>mx)mx=v}for(let i=0;i<L;i++)d[i]*=(i>L-2500?(L-i)/2500:1)/mx;return d}
const INS={
 harpa:m=>[corda(m,.72,.999),.56],alaude:m=>[corda(m,.95,.995),.6],
 marimba:m=>{const f=mz(m),o=N(.62);sen(o,f,1,.13);sen(o,f*3.93,.28,.025);return[molda(o,.002,.05),.56]},
 celesta:m=>{const f=mz(m+12),o=N(1.9);sen(o,f,1,.42);sen(o,f*2,.33,.24);sen(o,f*4.02,.14,.1);return[molda(o,.003,.2),.21]},
 ostin:(m,d)=>{const o=N(d*.5+.09);serra(o,mz(m),-7);serra(o,mz(m),6);baixa(o,3400,1900,1);return[molda(o,.01,.08),.165]},
 cordas:(m,d)=>{const o=N(d+.7);serra(o,mz(m),-9);serra(o,mz(m),0);serra(o,mz(m),8);baixa(o,1900,0,.7);return[molda(o,Math.min(.65,d*.35),.75),.052]},
 coro:(m,d)=>{const x=N(d+.8),o=N(d+.8);serra(x,mz(m),-8,10,4.7);serra(x,mz(m),7,12,5);banda(x,560,4,1,o);banda(x,980,6,.7,o);banda(x,2500,8,.16,o);return[molda(o,Math.min(.7,d*.35),.85),.15]},
 drone:(m,d)=>{const o=N(d+.7);serra(o,mz(m),-5);serra(o,mz(m),5);baixa(o,430,0,1.3);return[molda(o,.45,.75),.085]},
 cello:(m,d)=>{const x=N(d*.95+.2);serra(x,mz(m),-4,13);serra(x,mz(m),4,13);baixa(x,2300,0,.8);const o=x.slice();banda(x,520,1.4,.9,o);return[molda(o,.08,.2),.13]},
 trompa:(m,d)=>{const o=N(d*.92+.18);serra(o,mz(m),-5);serra(o,mz(m),5);baixa(o,500,2300,.9);sen(o,mz(m-12),.7);return[molda(o,.05,.18),.16]},
 flauta:(m,d)=>{const o=N(d*.94+.14),f=mz(m);sen(o,f,1,0,16);sen(o,f*2,.16,0,16);sen(o,f*3,.05);const r=N(d*.94+.14);for(let i=0;i<r.length;i++)r[i]=ru();banda(r,Math.min(6000,f*2),3,.16,o);return[molda(o,.06,.14),.17]},
 baixo:(m,d)=>{const o=N(d*.9+.12);sen(o,mz(m),1);sen(o,mz(m)*2,.24);const x=N(d*.9+.12);serra(x,mz(m),0);baixa(x,800,0,.8);for(let i=0;i<o.length;i++)o[i]+=x[i]*.5;return[molda(o,.025,.13),.135]},
 orgao:(m,d)=>{const o=N(d+.35),f=mz(m);sen(o,f,1);sen(o,f*2,.6);sen(o,f*3,.28);sen(o,f*4,.24);return[molda(o,.08,.36),.12]},
 T:()=>tambor(112,46,.5,.46,1100,.34),t:()=>tambor(165,92,.24,.26,900,.16),F:()=>tambor(128,72,.32,.42,1300,.3),f:()=>tambor(250,205,.12,.17,2900,.26),x:()=>tambor(195,120,.2,.3,9000,.5,1),
 s:()=>{const o=N(.07);let y=0;for(let i=0;i<o.length;i++){const w=ru();y+=(w-y)*.6;o[i]=(w-y)*Math.exp(-i/(.018*SR))}return[o,.13]}};
function tambor(f0,f1,d,a,nf,na,alto){const o=N(d+.12);let p=0,y=0;const k=TAU*nf/SR;for(let i=0;i<o.length;i++){const t=i/SR,f=f0*Math.pow(f1/f0,Math.min(1,t/(d*.4)));p+=TAU*f/SR;const w=ru();y+=(w-y)*Math.min(1,k);o[i]=Math.sin(p)*a*Math.exp(-t/(d*.22))+(alto?w-y*.4:y)*na*Math.exp(-t/(alto?.05:.016))}return[o,1]}
const REV={cordas:.7,coro:1.3,celesta:1.3,flauta:1.2,baixo:.2,ostin:.55,T:.6,t:.6,F:.5,f:.5,x:.6,s:.25};
function grava(id){const T=TEMA[id],bt=60/T.bpm,bar=bt*4,f2=T.f2||1,LEN=16*f2*bar,n=Math.round(LEN*SR),L=new Float32Array(n),R=new Float32Array(n),E=new Float32Array(n),NC=new Map();
 const toca=(ins,m,t,d,v,p=0)=>{const k=ins+m+'|'+d.toFixed(2);let q=NC.get(k);if(!q){q=INS[ins](m,d);NC.set(k,q)}const[x,g]=q,a=g*v,l=a*Math.min(1,1-p),r=a*Math.min(1,1+p),e=a*(REV[ins]==null?1:REV[ins])*T.rev;let j=Math.round(t*SR)%n;if(j<0)j+=n;for(let i=0;i<x.length;i++){const y=x[i];L[j]+=y*l;R[j]+=y*r;E[j]+=y*e;if(++j===n)j=0}};
 const I=(ins,m,t,d,v,p)=>{if(ins==='alaude'){toca('alaude',m,t,0,v*.86,p);toca('alaude',m,t+.013,0,v*.36,-(p||0))}else if(ins==='alaudeL'){const c=Math.max(1,Math.round(d/.16));for(let i=0;i<c;i++)toca('alaude',m,t+i*d/c,0,v*(i?.6:1.05),.12)}else if(ins==='coroL')toca('coro',m,t,d,v*1.9,p||.05);else if(ins==='pulso')for(let i=0;i<4;i++)toca('baixo',m+(i===3?7:0),t+i*d/4,d/4*.7,v*(i?.7:1));else toca(ins,m,t,/harpa|marimba|celesta|^.$/.test(ins)?0:d,v,p)};
 const PN={cello:-.14,trompa:.16,flauta:.1,t:.25,s:-.3,f:.2};
 const mA=lerMel(T.mA),mB=lerMel(T.mB),pA=T.pA.split(' '),hu=x=>x+(Math.random()-.5)*.012;
 for(let rep=0;rep<f2;rep++)for(let S=0;S<4;S++){const B=S===2,ch=B?T.aB:T.aA,t0=(rep*16+S*4)*bar+.02,luta=id==='boss'||id==='final'||!!T.luta;
  for(let b=0;b<4;b++){const g=ch[b],t=t0+b*bar,mai=S===3||f2>1&&S>1;
   const A=[g,g+2,g+4].map(q=>{let x=nota(T,q,1);while(x>T.r+21)x-=12;while(x<T.r+9)x+=12;return x});(T.pad==='drone'?[nota(T,1,0),nota(T,5,0),...A.slice(0,2)]:A).forEach((x,i)=>I(T.pad,x,t,bar,(S===0&&!rep?.72:.9)+(mai?.15:0),(i-1)*.4));
   const gb=nota(T,g,0)-(T.r>=48?12:0);if(T.bx==='baixo'){I('baixo',gb,t,bar*.5,.9);I('baixo',nota(T,g+(b&1?4:0),0)-(T.r>=48?12:0),t+bar*.5,bar*.5,.75)}else I(T.bx,gb,t,bar,.9);
   if(!(S===0&&rep===0&&b<2&&!luta))pA.forEach((q,i)=>{if(q==='.')return;const up=T.arp==='celesta'?1:T.r<48?1:0,k=+q,v=(i%4===0?1:.72)*(S&1?1:.85);I(T.arp,nota(T,g+((k-1)%7)+(k>7?7:0),up),hu(t+i*bt*.5),bt*.5,v,i&1?.35:-.35)});
   const nv=T.bt[S],P=nv?T['P'+nv]||T.P2:null;if(P)[...P].forEach((c,i)=>{if(c!=='.')I(c,0,hu(t+i*bt/4),0,(i%4===0?1:.8)*(luta?1:.72),PN[c]||0)});if(P&&b===3&&luta)for(let i=0;i<4;i++)I('t',0,t+bar-bt+i*bt/4,0,.6+i*.16,.2)}
  let t=t0;const ins=T.lead[S],oi=ins==='flauta'?(T.r<48?2:1):ins==='alaudeL'?0:T.r<48?1:0,mel=B?mB:mA;for(const[g,d]of mel){if(g!=null)I(ins,nota(T,g,oi),t+.01,d*bt,.95,PN[ins]||0);t+=d*bt}
  if(S&1){t=t0;const J=T.pad==='coro'?'coroL':'cordas';for(const[g,d]of mel){if(g!=null&&d>=1)I(J,nota(T,g-2,Math.min(1,oi)),t,d*bt,S===3?1.25:.95,-.3);t+=d*bt}}}
 /* ambiente: vento, lume ou gotas */
 if(T.amb==='vento'){let a=0,b=0;for(let i=0;i<n;i++){const u=i/n,k=2*Math.sin(Math.PI*(470+270*Math.sin(TAU*3*u)+90*Math.sin(TAU*7*u))/SR);b+=k*a;a+=k*(ru()-b-.55*a);const v=a*.024*(1+.5*Math.sin(TAU*2*u));L[i]+=v*(1+.3*Math.sin(TAU*u));R[i]+=v*(1-.3*Math.sin(TAU*u))}}
 else if(T.amb)for(let t=.2;t<LEN-.3;t+=T.amb==='fogo'?.05+Math.random()*.42:.5+Math.random()*2.2){const p=Math.random()*1.2-.6,j=t*SR|0;if(T.amb==='gotas'){const f=900+Math.random()*900;let q=0;for(let i=0;i<3600;i++){q+=TAU*f*(1+Math.min(.5,i/3200))/SR;const v=Math.sin(q)*.05*Math.exp(-i/800),x=(j+i)%n;L[x]+=v*(1-p);R[x]+=v*(1+p);E[x]+=v*.6}}else{const f=.25+Math.random()*.5,am=.02+Math.random()*.06,m=250+Math.random()*700;let y=0;for(let i=0;i<m;i++){y+=(ru()-y)*f;const v=y*am*(1-i/m),x=(j+i)%n;L[x]+=v*(1-p);R[x]+=v*(1+p)}}}
 /* reverberação: 4 ecos amortecidos e 2 difusores por canal; aquece com o fim da peça para a volta não se notar */
 for(const[O,C]of[[L,[1116,1188,1277,1356,556,441]],[R,[1139,1211,1300,1379,579,464]]]){const B=C.map(c=>new Float32Array(Math.round(c*SR/32000*1.25))),ix=[0,0,0,0,0,0],lp=[0,0,0,0];for(let i=-3*SR;i<n;i++){const x=E[i<0?i+n:i]*.32;let s=0;for(let k=0;k<4;k++){const b=B[k],j=ix[k],y=b[j];lp[k]+=(y-lp[k])*.62;b[j]=x+lp[k]*.86;s+=y;if(++ix[k]===b.length)ix[k]=0}for(let k=4;k<6;k++){const b=B[k],j=ix[k],y=b[j],z=s+y*.5;b[j]=z;s=y-z*.5;if(++ix[k]===b.length)ix[k]=0}if(i>=0)O[i]+=s}}
 /* brilho: tira o ronco do fundo e levanta os agudos, para se ouvir bem nas colunas do telemóvel */
 for(const O of[L,R]){let a=0,b=0;for(let i=-2000;i<n;i++){const j=i<0?i+n:i,v=O[j];a+=(v-a)*.0115;b+=(v-b)*.26;if(i>=0)O[j]=v-a*.8+(v-b)*1.1}}
 let sq=0,pk=.001;for(const O of[L,R])for(let i=0;i<n;i++){const v=O[i];sq+=v*v;const a=v<0?-v:v;if(a>pk)pk=a}const rms=Math.sqrt(sq/n/2),k=Math.min(.115/rms,.92/pk);for(const O of[L,R])for(let i=0;i<n;i++)O[i]*=k;return{L,R,sr:SR,rms:rms*k,pk:pk*k}}
if(typeof self!=='undefined'&&typeof window==='undefined')self.onmessage=e=>{const id=e.data,t=Date.now();try{const o=grava(id);self.postMessage({id,L:o.L,R:o.R,sr:o.sr,ms:Date.now()-t},[o.L.buffer,o.R.buffer])}catch(q){self.postMessage({id,er:String(q)})}};
