'use strict';
/* ===== ANIMAÇÕES MAIS FLUIDAS =====
   Só desenho: a simulação continua a dar os mesmos passos.
   1. Posições intermédias: entre duas posições do modelo (w0 e w1, a1 e a2...) monta-se uma terceira, juntando peça a peça.
      Serve para qualquer figura sem mexer nos modelos. Se as duas não tiverem as mesmas peças, fica a posição inteira.
   2. O jogo dá 30 passos por segundo e o ecrã mostra 60 imagens: as figuras e os projéteis desenham-se entre um passo e o seguinte.
   GR.an: 1 ligado, 0 desligado. */
const anOn=()=>GR.an===1,ANM=600,ANL=[],ANX=new Set();let anT=0;
/* passo k (em meios) de uma volta de quatro posições */
const anW=v=>{const k=Math.floor(v*2)%8;return'w'+(k>>1)+(k&1?'.5':'')};
let anF=u=>{if(u.atk>0){const k=clamp(Math.floor((1-u.atk)*6),0,5);return'a'+(k>>1)+(k&1?'.5':'')}return u.mt>0?anW(u.mv*3.6):'i'};
const anSeg=f=>f[0]==='w'?'w'+(+f[1]+1)%4:f[1]==='2'?'i':'a'+(+f[1]+1);
/* peças a meio caminho entre as de A e as de B; falso se não casarem */
function anMistura(g,A,B){const P=A.p,Q=B.p,n=P.length;if(n!==Q.length)return false;for(let i=0;i<n;i++)if(P[i].k!==Q[i].k||P[i].k===3&&P[i].ex.length!==Q[i].ex.length)return false;
 const me=(a,b)=>a.map((v,i)=>(v+b[i])/2);for(let i=0;i<n;i++){const a=P[i],b=Q[i],s=(Math.hypot(a.m[0],a.m[3],a.m[6])+Math.hypot(b.m[0],b.m[3],b.m[6]))/2,m=me(a.m,b.m);let x=[m[0],m[3],m[6]],y=[m[1],m[4],m[7]];const l=Math.hypot(...x);if(l<s*.25)return false;x=x.map(v=>v/l);const d=x[0]*y[0]+x[1]*y[1]+x[2]*y[2];y=y.map((v,j)=>v-x[j]*d);const k=Math.hypot(...y);if(k<s*.25)return false;y=y.map(v=>v/k);const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
  g.m=[x[0]*s,y[0]*s,z[0]*s,x[1]*s,y[1]*s,z[1]*s,x[2]*s,y[2]*s,z[2]*s];g.o=me(a.o,b.o);g.add(a.k,0,0,0,me(a.bb,b.bb),a.mat,a.ex&&(a.k===3?a.ex.map((p,j)=>me(p,b.ex[j])):me(a.ex,b.ex)))}
 return true}
/* faz uma posição intermédia; devolve null se a figura não deixar */
function anFaz(key,fn,dir,f){const x=key+'|'+f,k=`u|${key}|${dir}|${f}`,s0=SPR.get(k);if(s0)return s0;if(ANX.has(x))return null;const um=q=>{const g=new Grp();g.rz(dir*Math.PI/4);fn(g,q);return g};let g=new Grp();glF=0;const A=um(f);if(glF)g=A;else if(!anMistura(g,um(f.slice(0,2)),um(anSeg(f)))){ANX.add(x);return null}
 const s=spr(k,q=>{q.p=g.p},{outline:true});ANL.push(k);if(ANL.length>ANM)SPR.delete(ANL.shift());return s}
{const u0=uspr;uspr=function(key,fn,dir,f){if(f.length<3)return u0(key,fn,dir,f);const s=SPR.get(`u|${key}|${dir}|${f}`);if(s)return s;const i=f.slice(0,2),t=performance.now();
 /* as que faltam fazem-se aos poucos: quanto mais lento o aparelho, mais espaçadas */
 if(t>anT&&FQ===1&&!ANX.has(key+'|'+f)&&SPR.has(`u|${key}|${dir}|${i}`)){const q=anFaz(key,fn,dir,f);anT=performance.now()+(performance.now()-t)*14;if(q)return q}
 return u0(key,fn,dir,i)}}
/* ---------- entre um passo e o seguinte ---------- */
const anP=new WeakMap();let anN=0;const anTodos=g=>[g.h,...g.mobs,...g.gd,...g.pr];
{const s0=step;step=function(dt){if(anOn()&&G){anN++;for(const o of anTodos(G)){const p=anP.get(o);if(p){p[0]=o.x;p[1]=o.y;p[2]=o.z;p[3]=anN}else anP.set(o,[o.x,o.y,o.z,anN])}}return s0.apply(this,arguments)}}
{const d0=drawGame;drawGame=function(now,dt){if(!anOn()||!G||G.done||paused&&!acc)return d0(now,dt);const k=clamp(acc/STEP,0,1),V=[];try{for(const o of anTodos(G)){const p=anP.get(o);if(!p||p[3]!==anN||o.dead)continue;const a=o.x-p[0],b=o.y-p[1];/* saltos de sítio não se arrastam */if(Math.abs(a)+Math.abs(b)>1.4||!(a||b||o.z!==p[2]))continue;V.push([o,o.x,o.y,o.z]);o.x=p[0]+a*k;o.y=p[1]+b*k;if(typeof o.z==='number'&&typeof p[2]==='number')o.z=lerp(p[2],o.z,k)}return d0(now,dt)}finally{for(const v of V){v[0].x=v[1];v[0].y=v[2];if(v[0].z!==v[3])v[0].z=v[3]}}}}
