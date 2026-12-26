'use strict';
/* ===== HABILIDADES À MANEIRA DO POE2: DESENHO ===== */
/* língua de fogo (ou de outro elemento) que sai do herói e se abre pelo caminho */
FX.sopro=function(f,X,Y,k,now){const a=Math.cos(f.a),b=Math.sin(f.a),e=f.el||1;for(let i=0;i<7;i++){const t=clamp(k*1.25+i*.085,0,1);if(t>=1&&i)continue;const l=.35+t*f.r,o=(hash(i,f.s)-.5)*.75*t,x=isoX(f.x+a*l-b*o,f.y+b*l+a*o)+OX,y=isoY(f.x+a*l-b*o,f.y+b*l+a*o)+OY-16+t*7-hash(i,3+f.s)*5*t;ctx.globalAlpha=Math.max(0,(1-k)*(1-t*.45));bota(puf(e,Math.min(3,t*3.1),4+t*9,i+(now/50|0)),x,y)}ctx.globalAlpha=1};
{const l0=luzFx;luzFx=function(g,now,fk){l0(g,now,fk);for(const f of g.fx)if(f.k==='sopro'&&f.s%3===0)light(f.x+Math.cos(f.a)*f.r*.6,f.y+Math.sin(f.a)*f.r*.6,.5,70,LZE[f.el||1],(1-f.t/f.d)*.8)}}
/* lâminas a girar à volta do herói */
function laminasAr(z,X,Y,now){const al=Math.min(1,z.t*4,(z.dur-z.t)*3);if(al<=0)return;for(let i=0;i<9;i++){const R=z.r*(.5+.5*hash(i,2)),a=now/(150+i*9)+i*.698,q=Math.cos(a),s=Math.sin(a),x=X+(q-s)*R*16,y=Y+(q+s)*R*8-14-hash(i,5)*12,t=a+1.2,u=Math.cos(t)-Math.sin(t),v=(Math.cos(t)+Math.sin(t))*.5;ctx.globalAlpha=al*.3;pl(x-u*9,y-v*9,x-u*3,y-v*3,2,'#8a78d8');ctx.globalAlpha=al;pl(x-u*2,y-v*2,x+u*5,y+v*5,2,'#e4e8f8');pl(x,y,x+u*6,y+v*6,1,'#ffffff');pl(x-u*2,y-v*2,x-u*4,y-v*4,2,'#5a3a7a')}ctx.globalAlpha=1}
