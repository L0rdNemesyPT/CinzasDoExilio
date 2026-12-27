'use strict';
/* ===== MOTION BLUR =====
   Só desfoca o que se mexe mesmo depressa: projéteis, investidas, saltos e monstros que arrancam. A andar, tudo fica nítido.
   - figuras: cópias transparentes entre a posição da imagem anterior e a de agora;
   - projéteis: um risco de luz entre as duas posições;
   - câmara: quando dispara atrás de uma investida, a passagem de WebGL (relevo.js) arrasta a imagem nessa direção.
   Junta-se aos fantasmas coloridos das investidas (drawRasto), não os substitui. GR.mb: 1 ligado, 0 desligado. */
const MBV=6.2,mbM=new WeakMap(),mbOn=()=>GR.mb===1&&FQ===1;let mbDt=0,mbC=null,mbVx=0,mbVy=0;
/* chamado no início de cada imagem */
function mbComeca(dt){mbDt=paused?0:dt;mbVx=mbVy=0;const o=mbC;mbC=[cam.x,cam.y,G];if(!mbOn()||!o||o[2]!==G||!(dt>0)||dt>.09)return;const x=(cam.x-o[0])/dt,y=(cam.y-o[1])/dt,v=Math.hypot(x,y);if(v>1600)return;const k=clamp((v-205)/260,0,1);if(k>0){mbVx=x/v*k*4.5;mbVy=y/v*k*4.5}}
/* devolve de onde vinha, se vier depressa; um salto de sítio (teletransporte) não conta */
function mbDe(o,z=0){const q=mbM.get(o),n=[o.x,o.y,z];mbM.set(o,n);if(!q||!(mbDt>0)||mbDt>.09)return null;const d=Math.hypot(o.x-q[0],o.y-q[1]);return d>MBV*mbDt&&d<2.2&&d>.09?q:null}
/* a figura, com o rasto por trás */
function mbPoe(s,o,z=0){if(mbOn()){const q=mbDe(o,z);if(q){const a=ctx.globalAlpha,nm=NMA,d=Math.hypot(o.x-q[0],o.y-q[1]),n=clamp(Math.ceil(d/.14),2,5);NMA=false;for(let i=0;i<n;i++){const t=i/n;ctx.globalAlpha=a*(.1+.22*t);put(s,lerp(q[0],o.x,t)-(o.x-q[0])*.6*(1-t),lerp(q[1],o.y,t)-(o.y-q[1])*.6*(1-t),lerp(q[2],z,t))}NMA=nm;ctx.globalAlpha=a}}put(s,o.x,o.y,z)}
/* projétil: risco que afina para trás */
function mbPr(p){if(!mbOn())return;const q=mbDe(p,p.z||0);if(!q)return;const e=PEL[p.k]||0,c=e?PAL[e]:null,X=isoX(p.x,p.y)+OX,Y=isoY(p.x,p.y,p.z||0)+OY,x=isoX(q[0],q[1])+OX,y=isoY(q[0],q[1],q[2])+OY,dx=x-X,dy=y-Y;if(X<-60||Y<-60||X>VW+60||Y>VH+60)return;for(const[l,w,a,k]of[[2.1,1,.2,2],[1.5,2,.22,1],[.9,3,.2,1]]){ctx.globalAlpha=a;pl(X,Y,X+dx*l,Y+dy*l,w,c?c[k]:p.foe?'#ffb8a0':'#fff4d8')}ctx.globalAlpha=1}
