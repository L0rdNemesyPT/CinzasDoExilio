'use strict';
/* ===== BEVEL E SMOOTH SHADING =====
   Segundo modo de desenhar as figuras, as paredes e os objetos (render.js fica como está e continua a ser usado com tudo desligado).
   - GR.bv, Bevel: junto a uma aresta a superfície dobra-se para a face vizinha, por isso a aresta apanha luz em vez de ser um corte seco;
   - GR.sm, Smooth Shading: peças do mesmo corpo partilham a curvatura, a sombra tem margem suave, o grão do material amacia e há mais tons.
   Só muda a cor e a normal de cada píxel: os modelos, os contornos, os tamanhos e as sombras no chão são os mesmos. */
/* raio da aresta: cresce com o tamanho da peça, sem comer peças pequenas */
const bvRaio=(d,s,f)=>Math.min(.045/s+.1*d,.1/s,f*d),svOn=()=>GR.bv===1||GR.sm===1;
/* dobra a normal local (NX,NY,NZ) perto das arestas da peça p; devolve quanto dobrou */
function bevel(p,x,y,z,wl){const m=p.m,B=p.bb,s=Math.hypot(m[0],m[3],m[6])||1;let l=Math.hypot(NX,NY,NZ)||1;NX/=l;NY/=l;NZ/=l;let q=0;/* arestas com menos de meio píxel não contam, senão ficavam pontinhos claros */const w=(d,r)=>{const k=1-d/r;return k*k*(1.6-.6*k)*clamp((r*s-.014)/.026,0,1)};
 if(p.k===0){const r=bvRaio(Math.min(B[3]-B[0],B[4]-B[1],B[5]-B[2]),s,.36);if(!(r>0))return 0;const n=[NX,NY,NZ],P=[x,y,z];for(let a=0;a<3;a++){if(Math.abs(n[a])>.5)continue;const u=P[a]-B[a],v=B[a+3]-P[a],d=Math.min(u,v);if(d>=r)continue;if(wl&&a<2){const g=v<u?B[a+3]:B[a],o=p.o,k=a?[m[1],m[4]]:[m[0],m[3]];if(Math.abs(Math.abs(o[0]+k[0]*g)-.5)<.03&&Math.abs(k[0])>.5*s||Math.abs(Math.abs(o[1]+k[1]*g)-.5)<.03&&Math.abs(k[1])>.5*s)continue}const f=w(d,r)*(v<u?1:-1);if(a===0)NX+=f;else if(a===1)NY+=f;else NZ+=f;q=Math.max(q,Math.abs(f))}}
 else if(p.k===1){const e=p.ex,R=e[0]+e[1]*z,h=e[2],r=bvRaio(Math.min(1.1*Math.max(e[0],e[0]+e[1]*h),h),s,.36);if(!(r>.004))return 0;if(Math.abs(NZ)>.98&&Math.hypot(x,y)>1e-6&&(z<1e-4||z>h-1e-4)){const d=Math.hypot(x,y),k=R-d;if(k<r){const f=w(Math.max(0,k),r);NX+=x/d*f;NY+=y/d*f;q=f}}else{const u=z,v=h-z,d=Math.min(u,v);if(d<r){const f=w(d,r)*(v<u?1:-1);NZ+=f*.8;q=Math.abs(f)}}}
 else if(p.k===3){const r=bvRaio(Math.min(B[3]-B[0],B[4]-B[1],B[5]-B[2]),s,.3);if(!(r>0))return 0;const a=NX,b=NY,c=NZ;for(const P of p.ex){if(P[0]*a+P[1]*b+P[2]*c>.99)continue;const d=P[3]-(P[0]*x+P[1]*y+P[2]*z);if(d<r){const f=w(Math.max(0,d),r);NX+=P[0]*f;NY+=P[1]*f;NZ+=P[2]*f;q=Math.max(q,f)}}}
 return q}
/* os bicos das caixas no contorno também se arredondam (só onde as duas faces vizinhas estão de costas para a câmara) */
function bico(p,x,y,z,nx,ny,nz){if(p.k||p.mat.tp)return false;const m=p.m,B=p.bb,s=Math.hypot(m[0],m[3],m[6])||1,r=bvRaio(Math.min(B[3]-B[0],B[4]-B[1],B[5]-B[2]),s,.3);if(!(r>0))return false;const n=[nx,ny,nz],P=[x,y,z];let q=0,c=0;for(let a=0;a<3;a++){if(Math.abs(n[a])>.5)continue;const u=P[a]-B[a],v=B[a+3]-P[a],d=Math.min(u,v),g=v<u?1:-1;if(d>=r)return false;if((m[a]*V[0]+m[a+3]*V[1]+m[a+6]*V[2])*g>.04*s)return false;q+=(r-d)*(r-d);c++}return c===2&&q>r*r}
function renderS(g,o={}){const BV=GR.bv===1,SM=GR.sm===1,wl=!!o.wl;
 let a=1e9,b=-1e9,c=1e9,d=-1e9;const P=g.p,sh=o.shadow!==0,q0=o.q||11,qz=SM?Math.max(3,Math.round(q0*.45)):q0;
 for(const p of P){a=Math.min(a,p.s[0]);b=Math.max(b,p.s[1]);c=Math.min(c,p.s[2]);d=Math.max(d,p.s[3]);if(sh&&!p.mat.glow){a=Math.min(a,p.sh[0]);b=Math.max(b,p.sh[1]);c=Math.min(c,p.sh[2]);d=Math.max(d,p.sh[3])}}
 const ax=Math.ceil(-a)+2,ay=Math.ceil(-c)+2,W=Math.ceil(b)+ax+2,H=Math.ceil(d)+ay+2,cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d'),im=cx.createImageData(W,H),D=im.data,n0=W*H;
 const ni=o.nm?cx.createImageData(W,H):null,N=new Float32Array(n0*3),A=new Float32Array(n0*3),Z=new Float32Array(n0),S=new Float32Array(n0),O=new Float32Array(n0),E=new Float32Array(n0),Q=new Array(n0);
 const GW=(W>>3)+1,GH=(H>>3)+1,none=[],mk=b=>{const x0=Math.max(0,Math.floor(b[0]-1+ax)>>3),x1=Math.min(GW-1,Math.ceil(b[1]+1+ax)>>3),y0=Math.max(0,Math.floor(b[2]-1+ay)>>3),y1=Math.min(GH-1,Math.ceil(b[3]+1+ay)>>3);return(p,G)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)(G[y*GW+x]||(G[y*GW+x]=[])).push(p)}},GA=new Array(GW*GH),GS=new Array(GW*GH);
 for(const p of P){mk(p.s)(p,GA);if(!p.mat.glow)mk(p.sh)(p,GS)}
 /* 1.ª volta: o que se vê em cada píxel */
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const PP=GA[(py>>3)*GW+(px>>3)]||none,sx=px+.5-ax,sy=py+.5-ay,Aq=sx/HW,Bq=sy/HH,gx=(Aq+Bq)/2,gy=(Bq-Aq)/2,ox=gx+V[0]*9,oy=gy+V[1]*9,oz=V[2]*9;let T=1e9,q=null,nx,ny,nz,lx,ly,lz;
  for(const p of PP){const s=p.s;if(sx<s[0]-1||sx>s[1]+1||sy<s[2]-1||sy>s[3]+1)continue;const t=hit(p,ox,oy,oz,-V[0],-V[1],-V[2]);if(t<T){if(BV&&!wl&&bico(p,LX,LY,LZ,NX,NY,NZ))continue;T=t;q=p;nx=NX;ny=NY;nz=NZ;lx=LX;ly=LY;lz=LZ}}
  const k=py*W+px,i=k*4;if(q&&oz-V[2]*T<-.02)q=null;
  if(!q){if(sh)for(const p of GS[(py>>3)*GW+(px>>3)]||none){const e=p.sh;if(sx<e[0]-1||sx>e[1]+1||sy<e[2]-1||sy>e[3]+1)continue;if(hit(p,gx,gy,.002,L[0],L[1],L[2])<1e8){D[i]=18;D[i+1]=16;D[i+2]=30;D[i+3]=88;break}}continue}
  Q[k]=q;Z[k]=T;q.mat(lx,ly,lz,nx,ny,nz);let r=CR,gg=CG,bb=CB;
  /* o grão do material: média com os pontos vizinhos da mesma face */
  if(SM&&!q.mat.glow){const s=Math.hypot(q.m[0],q.m[3],q.m[6])||1,e=.017/s,X=Math.abs(nx),Y=Math.abs(ny),Zz=Math.abs(nz),u=X>Y&&X>Zz?1:0,v=Zz>X&&Zz>Y?1:0;for(const[f,h]of[[1,1],[-1,1],[1,-1],[-1,-1]]){q.mat(lx+(u?0:f*e),ly+(u?f*e:v?h*e:0),lz+(v?0:h*e),nx,ny,nz);r+=CR;gg+=CG;bb+=CB}r/=5;gg/=5;bb/=5}
  if(o.fg){CR=r;CG=gg;CB=bb;oFig(q,lx,ly,lz,nx,ny,nz,ox-V[0]*T,oy-V[1]*T,oz-V[2]*T);r=CR;gg=CG;bb=CB}
  if(o.en){CR=r;CG=gg;CB=bb;oVelho(q,lx,ly,lz,nx,ny,nz,ox-V[0]*T,oy-V[1]*T,oz-V[2]*T);r=CR;gg=CG;bb=CB}
  A[k*3]=r;A[k*3+1]=gg;A[k*3+2]=bb;const m=q.m,W3=()=>{const a=m[0]*NX+m[1]*NY+m[2]*NZ,b=m[3]*NX+m[4]*NY+m[5]*NZ,c=m[6]*NX+m[7]*NY+m[8]*NZ,l=Math.hypot(a,b,c)||1;return[a/l,b/l,c/l]};
  NX=nx;NY=ny;NZ=nz;const w0=W3();let w1=w0;if(BV&&!q.mat.glow){NX=nx;NY=ny;NZ=nz;E[k]=bevel(q,lx,ly,lz,wl);if(E[k])w1=W3()}N[k*3]=w1[0];N[k*3+1]=w1[1];N[k*3+2]=w1[2];
  if(q.mat.glow)continue;const X0=ox-V[0]*T,Y0=oy-V[1]*T,Z0=oz-V[2]*T,nd=w0[0]*L[0]+w0[1]*L[1]+w0[2]*L[2];let s=nd>0?1:0;
  if(s){const X=X0+w0[0]*.006,Y=Y0+w0[1]*.006,Zq=Z0+w0[2]*.006,j=Math.max(0,Zq)/L[2],u=isoX(X-L[0]*j,Y-L[1]*j),v=isoY(X-L[0]*j,Y-L[1]*j),gu=Math.floor(u+ax)>>3,gv=Math.floor(v+ay)>>3;for(const p of gu<0||gv<0||gu>=GW||gv>=GH?sh?none:P:GS[gv*GW+gu]||none){const e=p.sh;if(p.mat.glow||u<e[0]-1||u>e[1]+1||v<e[2]-1||v>e[3]+1)continue;if(hit(p,X,Y,Zq,L[0],L[1],L[2])<1e8){s=0;break}}}
  S[k]=s;O[k]=o.ao?aoRaio(PP,X0,Y0,Z0,w0[0],w0[1],w0[2],o.ao,sh):1}
 /* 2.ª volta: curvatura, sombra e cantos partilhados com os vizinhos da mesma superfície */
 let N1=N,S1=S,O1=O;if(SM){N1=new Float32Array(n0*3);S1=new Float32Array(n0);O1=new Float32Array(n0);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x,q=Q[k];if(!q)continue;if(q.mat.glow){N1[k*3]=N[k*3];N1[k*3+1]=N[k*3+1];N1[k*3+2]=N[k*3+2];continue}const a=N[k*3],b=N[k*3+1],c=N[k*3+2];let X=a*2,Y=b*2,Zq=c*2,s=S[k]*2,o1=O[k]*2,w=2;
   for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j)continue;const u=x+i,v=y+j;if(u<0||v<0||u>=W||v>=H)continue;const f=v*W+u,p=Q[f];if(!p||p.mat.glow)continue;const e=N[f*3]*a+N[f*3+1]*b+N[f*3+2]*c;if(e<.25||Math.abs(Z[f]-Z[k])>.11||p!==q&&p.mat!==q.mat&&e<.8)continue;const g=i&&j?.7:1;X+=N[f*3]*g;Y+=N[f*3+1]*g;Zq+=N[f*3+2]*g;s+=S[f]*g;o1+=O[f]*g;w+=g}
   const l=Math.hypot(X,Y,Zq)||1;N1[k*3]=X/l;N1[k*3+1]=Y/l;N1[k*3+2]=Zq/l;S1[k]=s/w;O1[k]=o1/w}}
 /* 3.ª volta: luz e cor */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x,q=Q[k];if(!q)continue;let r=A[k*3],gg=A[k*3+1],bb=A[k*3+2];const i=k*4,wx=N1[k*3],wy=N1[k*3+1],wz=N1[k*3+2];
  if(!q.mat.glow){let nd=wx*L[0]+wy*L[1]+wz*L[2];if(SM)nd=nd<-.18?0:(nd+.18)/1.18;else nd=Math.max(0,nd);nd*=S1[k];const ao=O1[k],e=E[k];/* a aresta arredondada apanha um fio de luz, se estiver virada para cima e à vista do sol */const f=(.5*ao+.66*nd*(.45+.55*ao)+.06*wz)*(1+e*(.1+.34*Math.max(0,wz)*(.35+.65*S1[k])*ao));r*=f*1.03;gg*=f;bb*=f*(1.08-.14*nd);if(o.fg){/* mais contraste: sombra fria e funda, luz quente; e um fio de luz fria em cima do contorno */const c=.8+.42*nd;r*=c;gg*=c*.99;bb*=c*(1.06-.1*nd);if(y&&!Q[k-W]&&wz>-.2||x&&!Q[k-1]&&wx+wy<.6){r=r*1.2+14;gg=gg*1.21+17;bb=bb*1.25+24}}}
  const by=SM?.32+.36*BAY[(y&3)*4+(x&3)]:.25+.5*BAY[(y&3)*4+(x&3)];D[i]=Math.floor(r/qz+by)*qz;D[i+1]=Math.floor(gg/qz+by)*qz;D[i+2]=Math.floor(bb/qz+by)*qz;D[i+3]=255}
 if(o.outline){const M=new Uint8Array(n0);for(let i=0;i<n0;i++)M[i]=D[i*4+3]===255?1:0;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(!M[i]&&(M[i-1]||M[i+1]||M[i-W]||M[i+W])){const j=i*4;if(o.fg){/* contorno da cor da própria figura, escurecida: sem risco preto de desenho animado */const e=(M[i-1]?i-1:M[i+1]?i+1:M[i+W]?i+W:i-W)*4;D[j]=D[e]*.1+5;D[j+1]=D[e+1]*.09+4;D[j+2]=D[e+2]*.11+8;D[j+3]=225}else{D[j]=26;D[j+1]=16;D[j+2]=12;D[j+3]=185}}}}
 cx.putImageData(im,0,0);const R={c:cv,ax,ay,w:W,h:H};
 if(ni){const T=ni.data,h0=new Float32Array(n0),kk=SM?.5:.8;for(let k=0;k<n0;k++)h0[k]=A[k*3]*.3+A[k*3+1]*.59+A[k*3+2]*.11;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,q=Q[i];if(!q)continue;const h=h0[i],f=j=>Q[j]===q?h0[j]:h,u=kk/(h+26),dx=q.mat.glow?0:(f(i+1)-f(i-1))*u,dy=q.mat.glow?0:(f(i+W)-f(i-W))*u;let a=N1[i*3]-dx*.707-dy*.354,b=N1[i*3+1]+dx*.707-dy*.354,c=N1[i*3+2]+dy*.866;const l=Math.hypot(a,b,c)||1,ro=q.mat.ro==null?.72:q.mat.ro;T[i*4]=128+127*a/l;T[i*4+1]=128+127*b/l;T[i*4+2]=(q.mat.glow?15:q.mat.ss||Math.max(1,Math.min(14,roQ(ro))))*16+clamp(Math.round((V[2]*9-V[2]*Z[i])/.15),0,15);T[i*4+3]=255}
  const nc=document.createElement('canvas');nc.width=W;nc.height=H;nc.getContext('2d').putImageData(ni,0,0);R.n=nc}
 return R}
{const r0=render;render=function(g,o){return svOn()||o&&o.fg?renderS(g,o):r0(g,o)}}
/* as paredes encostam umas às outras: as arestas da junção não se arredondam */
{const s0=spr;spr=function(key,fn,opt){return key.startsWith('wl|')&&svOn()?s0(key,fn,Object.assign({wl:1},opt)):s0(key,fn,opt)}}
/* chão: cada píxel junta-se aos vizinhos de cor parecida (as juntas, os desenhos e as poças ficam nítidos) e a cor ganha mais tons */
function svChao(D,W,H){const L=new Uint8Array(W*H),C=new Uint8ClampedArray(D);for(let k=0,i=0;k<W*H;k++,i+=4)L[k]=(D[i]*77+D[i+1]*151+D[i+2]*28)>>8;const Q=[-1,1,-W,W,-W-1,-W+1,W-1,W+1];
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=y*W+x,i=k*4;if(!C[i+3])continue;const h=L[k],m=9+h*.09;let r=C[i]*2,g=C[i+1]*2,b=C[i+2]*2,w=2;for(let j=0;j<8;j++){const f=k+Q[j],e=f*4;if(!C[e+3])continue;const d=h>L[f]?h-L[f]:L[f]-h;if(d>=m||Math.abs(C[e]-C[i])+Math.abs(C[e+2]-C[i+2])>m*3)continue;const z=(1-d/m)*(j<4?1:.7);r+=C[e]*z;g+=C[e+1]*z;b+=C[e+2]*z;w+=z}
  const o=.3+.4*BAY[(y&3)*4+(x&3)];D[i]=Math.floor(r/w/4+o)*4;D[i+1]=Math.floor(g/w/4+o)*4;D[i+2]=Math.floor(b/w/4+o)*4}}
