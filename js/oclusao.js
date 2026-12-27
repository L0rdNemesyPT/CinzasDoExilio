'use strict';
/* ===== AMBIENT OCCLUSION =====
   Escurece onde a luz do ambiente custa a chegar: cantos, juntas, debaixo de coisas e à volta dos pés.
   - figuras, paredes e objetos: raios curtos lançados de cada píxel quando a imagem é feita (render.js chama aoRaio);
   - chão: fica pintado no terreno, conforme a distância às paredes e aos objetos;
   - quem se mexe: uma mancha suave por baixo.
   Quase tudo fica pronto ao entrar na dungeon, por isso custa pouco durante a luta. GR.ao: 1 ligada, 0 desligada. */
const AOK=/^(u|wl|d|ob|oq|hs|cs|pv)\|/,aoOn=()=>GR.ao===1;
/* direções no hemisfério, em volta da normal: 3 quase rasantes e 3 mais altas */
const AOD=[[.92,0,.4],[-.46,.797,.4],[-.46,-.797,.4],[.3,.52,.8],[-.6,0,.8],[.3,-.52,.8]];
/* 1 = todo à vista, 0 = tapado. P: peças por perto; R: alcance em casas; ch: o chão também tapa */
function aoRaio(P,X,Y,Z,nx,ny,nz,R,ch){let ax,ay,az;if(Math.abs(nz)>.9){ax=1;ay=0;az=0}else{const l=Math.hypot(nx,ny);ax=-ny/l;ay=nx/l;az=0}const bx=ny*az-nz*ay,by=nz*ax-nx*az,bz=nx*ay-ny*ax;let o=0;const ox=X+nx*.012,oy=Y+ny*.012,oz=Z+nz*.012;
 for(const q of AOD){const dx=ax*q[0]+bx*q[1]+nx*q[2],dy=ay*q[0]+by*q[1]+ny*q[2],dz=az*q[0]+bz*q[1]+nz*q[2];let m=R;if(ch&&dz<-.05){const t=oz/-dz;if(t>=0&&t<m)m=t}for(const p of P){if(p.mat.glow)continue;const t=hit(p,ox,oy,oz,dx,dy,dz);if(t<m)m=t}o+=1-m/R}
 return Math.pow(1-o/AOD.length,1.4)}
/* chão: devolve quanto fica de luz num ponto; f(x,y) já traz paredes, cantos e objetos somados */
function aoChao(m){const N=m.N,at=(x,y)=>x<0||y<0||x>=N||y>=N?0:m.t[y*N+x],D=new Map();for(const d of m.deco||[]){for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=(Math.floor(d.y)+b)*N+Math.floor(d.x)+a;if(!D.has(k))D.set(k,[]);D.get(k).push(d)}}
 const s=v=>v*v*(3-2*v);return(x,y,tx,ty)=>{let l=1;const u=x-tx,v=y-ty;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){if(!a&&!b||at(tx+a,ty+b)!==WA)continue;const dx=a<0?u:a>0?1-u:0,dy=b<0?v:b>0?1-v:0,d=Math.hypot(dx,dy);if(d<.85)l*=1-(a>0||b>0?.42:.7)*s(1-d/.85)*(a&&b?.6:1)}
  const L=D.get(ty*N+tx);if(L)for(const d of L){const q=Math.hypot(d.x-x,d.y-y);if(q<.8)l*=1-.58*s(1-q/.8)}return l}}
/* mancha de contacto por baixo de quem se mexe e do que aparece depois */
const AOM=new Map();function aoPe(x,y,r,a=1){if(!aoOn())return;const R=Math.max(5,Math.round(r*30));let c=AOM.get(R);if(!c){c=document.createElement('canvas');c.width=R*2;c.height=R;const q=c.getContext('2d'),im=q.createImageData(R*2,R),D=im.data;for(let j=0;j<R;j++)for(let i=0;i<R*2;i++){const d=Math.hypot((i+.5-R)/R,(j+.5-R/2)/(R/2));if(d>=1)continue;const k=(j*R*2+i)*4,v=1-d;D[k]=6;D[k+1]=4;D[k+2]=12;D[k+3]=Math.floor(v*v*(3-2*v)*8+BAY[(j&3)*4+(i&3)])/8*185}q.putImageData(im,0,0);AOM.set(R,c)}
 const X=Math.round(isoX(x,y)+OX)-R,Y=Math.round(isoY(x,y)+OY)-(R>>1);if(X>VW||Y>VH||X+R*2<0||Y+R<0)return;ctx.globalAlpha=a;ctx.drawImage(c,X,Y);ctx.globalAlpha=1}
/* todas as manchas de uma imagem, antes de desenhar as figuras */
function aoTodos(g){if(!aoOn())return;for(const o of g.ob)aoPe(o.x,o.y,.75);for(const d of g.dr)aoPe(d.x,d.y,.24,.8);for(const e of g.mobs)if(!e.dead)aoPe(e.x,e.y,clamp((e.sz||.4)*1.15,.4,1.6));for(const u of g.gd)if(!u.dead&&u.m)aoPe(u.x,u.y,.45);if(!(g.over&&!g.win))aoPe(g.h.x,g.h.y,.52,g.h.z>.1?.5:1)}
