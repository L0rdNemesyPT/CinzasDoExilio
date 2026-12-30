'use strict';
/* Mini motor 3D -> pixel art isométrico (como os gráficos pré-renderizados do Age of Empires I).
   Unidade do mundo = 1 casa. Ecrã: sx=(x-y)*24, sy=(x+y)*12 - z*ZS */
const HW=24,HH=12,ZS=29.4;
const isoX=(x,y)=>(x-y)*HW, isoY=(x,y,z=0)=>(x+y)*HH-z*ZS;
const V=[.61237,.61237,.5];                       // direção para a câmara
const L=(()=>{const a=[.18,.72,.86],l=Math.hypot(...a);return a.map(v=>v/l)})(); // sol
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16);
function hash(a,b){let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const lerp=(a,b,k)=>a+(b-a)*k, clamp=(v,a,b)=>v<a?a:v>b?b:v;

/* ---------- materiais ---------- */
let CR=0,CG=0,CB=0;
const setc=(c,k)=>{CR=c[0]*k;CG=c[1]*k;CB=c[2]*k};
const fr=v=>v-Math.floor(v);
/* rugosidade: aço e ouro brilham, vidro e gelo mais ainda, pano quase nada */
const rug=(f,r)=>{f.ro=r;return f},rugCor=c=>{const a=Math.max(...c),b=Math.min(...c);return c[2]>195&&c[1]>165&&c[2]-c[0]>24?.14:a-b<34&&a>112&&a<222?.3:c[0]>165&&c[1]>112&&c[2]<96&&c[1]<c[0]?.26:.74};
function flat(h,n=.08){const c=hex(h);return ssCor(rug((x,y,z)=>setc(c,1-n/2+n*hash(Math.floor(x*30)+Math.floor(z*30)*57,Math.floor(y*30))),rugCor(c)),c)}
/* o que deixa passar luz: gelo e cristal (11), pele e cera (12) */
const ssCor=(f,c)=>{const[r,g,b]=c;if(f.ro===.14)f.ss=11;else if(f.ro===.74&&r>150&&r-g>22&&r-g<86&&g-b>12&&g-b<70&&b>62)f.ss=12;return f};
function glow(h){const c=hex(h);const f=()=>setc(c,1);f.glow=true;f.ro=1;return f}
function brick(h,bw=.2,bh=.105,mort=.66){const c=hex(h);return(x,y,z,nx,ny,nz)=>{let u,v;
  if(Math.abs(nz)>.7){u=x;v=y+7}else if(Math.abs(nx)>.94){u=y;v=z}else if(Math.abs(ny)>.94){u=x;v=z}else{u=Math.atan2(y,x)*Math.hypot(x,y);v=z}
  const r=Math.floor(v/bh),uu=u/bw+(r&1)*.5+40;
  if(fr(v/bh)<.3||fr(uu)<.17)setc(c,mort);else setc(c,.88+.24*hash(Math.floor(uu),r))}}
function plank(h,w=.1,vert=true){const c=hex(h);return(x,y,z,nx,ny,nz)=>{let u=Math.abs(nx)>Math.abs(ny)?y:x,v=z;
  if(Math.abs(nz)>.7){u=x;v=y}if(!vert){const t=u;u=v;v=t}
  u=u/w+40;const i=Math.floor(u);if(fr(u)<.24)setc(c,.62);else setc(c,.86+.2*hash(i,Math.floor(v*9))+.08*hash(i*7,3))}}
function tiles(h){const c=hex(h);return(x,y,z,nx,ny,nz)=>{const u=(Math.abs(nx)>Math.abs(ny)?y:x),r=Math.floor(z/.075),uu=u/.11+(r&1)*.5+40;
  const f=fr(z/.075);setc(c,(f<.36?.7:1)*(.9+.2*hash(Math.floor(uu),r)))}}
function thatch(h){const c=hex(h);return(x,y,z,nx,ny)=>{const u=Math.abs(nx)>Math.abs(ny)?y:x;setc(c,.74+.36*hash(Math.floor(u*34),Math.floor(z*8)))}}
function rocky(h){const c=hex(h);return rug((x,y,z)=>setc(c,.78+.4*hash(Math.floor(x*11)+90*Math.floor(z*11),Math.floor(y*11))),.62)}
function leaf(h,h2){const c=hex(h),d=hex(h2||h),f=(x,y,z)=>{const n=hash(Math.floor(x*24)+77*Math.floor(z*24),Math.floor(y*24));n>.72?setc(d,1.15):setc(c,.72+.45*n)};f.ss=13;return f}

/* ---------- construtor de modelos ---------- */
class Grp{
  constructor(){this.p=[];this.st=[];this.m=[1,0,0,0,1,0,0,0,1];this.o=[0,0,0]}
  push(){this.st.push([this.m,this.o]);return this}
  pop(){[this.m,this.o]=this.st.pop();return this}
  mul(r){const m=this.m,q=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)q.push(m[i*3]*r[j]+m[i*3+1]*r[3+j]+m[i*3+2]*r[6+j]);this.m=q;return this}
  pt(x,y,z){const m=this.m,o=this.o;return[o[0]+m[0]*x+m[1]*y+m[2]*z,o[1]+m[3]*x+m[4]*y+m[5]*z,o[2]+m[6]*x+m[7]*y+m[8]*z]}
  t(x,y,z){this.o=this.pt(x,y,z);return this}
  rz(a){const c=Math.cos(a),s=Math.sin(a);return this.mul([c,-s,0,s,c,0,0,0,1])}
  ry(a){const c=Math.cos(a),s=Math.sin(a);return this.mul([c,0,s,0,1,0,-s,0,c])}
  rx(a){const c=Math.cos(a),s=Math.sin(a);return this.mul([1,0,0,0,c,-s,0,s,c])}
  sc(s){return this.mul([s,0,0,0,s,0,0,0,s])}
  add(k,x,y,z,bb,mat,ex){const m=this.m,o=this.pt(x,y,z),s2=m[0]*m[0]+m[3]*m[3]+m[6]*m[6];
    const iv=[m[0]/s2,m[3]/s2,m[6]/s2,m[1]/s2,m[4]/s2,m[7]/s2,m[2]/s2,m[5]/s2,m[8]/s2];
    const pr={k,o,iv,m,bb,mat,ex};let a=1e9,b=-1e9,c=1e9,d=-1e9,sa=1e9,sb=-1e9,sc=1e9,sd=-1e9;
    for(let i=0;i<8;i++){const lx=bb[i&1?3:0],ly=bb[i&2?4:1],lz=bb[i&4?5:2];
      const X=o[0]+m[0]*lx+m[1]*ly+m[2]*lz,Y=o[1]+m[3]*lx+m[4]*ly+m[5]*lz,Z=o[2]+m[6]*lx+m[7]*ly+m[8]*lz;
      const u=isoX(X,Y),v=isoY(X,Y,Z);a=Math.min(a,u);b=Math.max(b,u);c=Math.min(c,v);d=Math.max(d,v);
      const q=Math.max(0,Z)/L[2],gx=X-L[0]*q,gy=Y-L[1]*q,gu=isoX(gx,gy),gv=isoY(gx,gy);sa=Math.min(sa,gu);sb=Math.max(sb,gu);sc=Math.min(sc,gv);sd=Math.max(sd,gv)}
    pr.s=[a,b,c,d];pr.sh=[sa,sb,sc,sd];this.p.push(pr);return this}
  box(x,y,z,w,d,h,mat){return this.add(0,x,y,z,[-w/2,-d/2,0,w/2,d/2,h],mat)}
  cyl(x,y,z,r0,r1,h,mat){const r=Math.max(r0,r1);return this.add(1,x,y,z,[-r,-r,0,r,r,h],mat,[r0,(r1-r0)/h,h])}
  sph(x,y,z,a,b,c,mat){return this.add(2,x,y,z,[-a,-b,-c,a,b,c],mat,[a,b,c])}
  cvx(x,y,z,w,d,h,pl,mat){return this.add(3,x,y,z,[-w/2,-d/2,0,w/2,d/2,h],mat,pl.map(p=>{const l=Math.hypot(p[0],p[1],p[2]);return p.map(v=>v/l)}))}
  gable(x,y,z,w,d,h,mat){return this.cvx(x,y,z,w,d,h,[[0,0,-1,0],[1,0,0,w/2],[-1,0,0,w/2],[0,h,d/2,h*d/2],[0,-h,d/2,h*d/2]],mat)}
  gableY(x,y,z,w,d,h,mat){return this.cvx(x,y,z,w,d,h,[[0,0,-1,0],[0,1,0,d/2],[0,-1,0,d/2],[h,0,w/2,h*w/2],[-h,0,w/2,h*w/2]],mat)}
  pyr(x,y,z,w,d,h,mat){return this.cvx(x,y,z,w,d,h,[[0,0,-1,0],[h,0,w/2,h*w/2],[-h,0,w/2,h*w/2],[0,h,d/2,h*d/2],[0,-h,d/2,h*d/2]],mat)}
}
let NX=0,NY=0,NZ=0,LX=0,LY=0,LZ=0;
function hit(p,ox,oy,oz,dx,dy,dz){ // devolve t ou 1e9
  const i=p.iv,q=p.o;ox-=q[0];oy-=q[1];oz-=q[2];
  const x=i[0]*ox+i[1]*oy+i[2]*oz,y=i[3]*ox+i[4]*oy+i[5]*oz,z=i[6]*ox+i[7]*oy+i[8]*oz;
  const a=i[0]*dx+i[1]*dy+i[2]*dz,b=i[3]*dx+i[4]*dy+i[5]*dz,c=i[6]*dx+i[7]*dy+i[8]*dz,B=p.bb;
  // caixa envolvente (também é a forma "box")
  let t0=-1e9,t1=1e9,ax=0,sg=0,u,v;
  if(Math.abs(a)>1e-9){u=(B[0]-x)/a;v=(B[3]-x)/a;const s=u<v?-1:1;if(u>v){const t=u;u=v;v=t}if(u>t0){t0=u;ax=0;sg=s}if(v<t1)t1=v}else if(x<B[0]||x>B[3])return 1e9;
  if(Math.abs(b)>1e-9){u=(B[1]-y)/b;v=(B[4]-y)/b;const s=u<v?-1:1;if(u>v){const t=u;u=v;v=t}if(u>t0){t0=u;ax=1;sg=s}if(v<t1)t1=v}else if(y<B[1]||y>B[4])return 1e9;
  if(Math.abs(c)>1e-9){u=(B[2]-z)/c;v=(B[5]-z)/c;const s=u<v?-1:1;if(u>v){const t=u;u=v;v=t}if(u>t0){t0=u;ax=2;sg=s}if(v<t1)t1=v}else if(z<B[2]||z>B[5])return 1e9;
  if(t0>t1||t1<0)return 1e9;
  let t=1e9,nx=0,ny=0,nz=0;const e=p.ex;
  if(p.k===0){t=t0;if(ax===0)nx=sg;else if(ax===1)ny=sg;else nz=sg}
  else if(p.k===3){let n=-1e9,f=1e9;for(const P of e){const dn=P[0]*a+P[1]*b+P[2]*c,ds=P[3]-(P[0]*x+P[1]*y+P[2]*z);
      if(Math.abs(dn)<1e-9){if(ds<0)return 1e9}else{const q=ds/dn;if(dn<0){if(q>n){n=q;nx=P[0];ny=P[1];nz=P[2]}}else if(q<f)f=q}}if(n>f)return 1e9;t=n}
  else if(p.k===2){const X=x/e[0],Y=y/e[1],Z=z/e[2],A=a/e[0],Bb=b/e[1],C=c/e[2],qa=A*A+Bb*Bb+C*C,qb=X*A+Y*Bb+Z*C,qc=X*X+Y*Y+Z*Z-1,D=qb*qb-qa*qc;if(D<0)return 1e9;
      t=(-qb-Math.sqrt(D))/qa;nx=(x+a*t)/(e[0]*e[0]);ny=(y+b*t)/(e[1]*e[1]);nz=(z+c*t)/(e[2]*e[2])}
  else{const r0=e[0],k=e[1],h=e[2],R=r0+k*z,qa=a*a+b*b-k*k*c*c,qb=x*a+y*b-R*k*c,qc=x*x+y*y-R*R,D=qb*qb-qa*qc;
      if(D>=0&&Math.abs(qa)>1e-9){const s=Math.sqrt(D);let q0=(-qb-s)/qa,q1=(-qb+s)/qa;if(q0>q1){const w=q0;q0=q1;q1=w}
        for(const q of[q0,q1]){const zz=z+c*q;if(zz>=0&&zz<=h&&r0+k*zz>=0){t=q;nx=x+a*q;ny=y+b*q;nz=-k*(r0+k*zz);break}}}
      if(Math.abs(c)>1e-9)for(let s=0;s<2;s++){const zz=s?h:0,q=(zz-z)/c,r=r0+k*zz,X=x+a*q,Y=y+b*q;if(q<t&&X*X+Y*Y<=r*r){t=q;nx=ny=0;nz=s?1:-1}}
      if(t===1e9)return 1e9}
  if(t<1e-4)return 1e9;
  NX=nx;NY=ny;NZ=nz;LX=x+a*t;LY=y+b*t;LZ=z+c*t;return t}

function render(g,o={}){
  let a=1e9,b=-1e9,c=1e9,d=-1e9;const P=g.p,sh=o.shadow!==0,qz=o.q||11;
  for(const p of P){a=Math.min(a,p.s[0]);b=Math.max(b,p.s[1]);c=Math.min(c,p.s[2]);d=Math.max(d,p.s[3]);
    if(sh&&!p.mat.glow){a=Math.min(a,p.sh[0]);b=Math.max(b,p.sh[1]);c=Math.min(c,p.sh[2]);d=Math.max(d,p.sh[3])}}
  const ax=Math.ceil(-a)+2,ay=Math.ceil(-c)+2,W=Math.ceil(b)+ax+2,H=Math.ceil(d)+ay+2;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d'),im=cx.createImageData(W,H),D=im.data;const nm=o.nm?{w:new Float32Array(W*H*3),h:new Float32Array(W*H),q:new Array(W*H),i:cx.createImageData(W,H)}:null;
  /* grelha de 8 em 8 píxeis: cada ponto só testa as peças que lhe passam por perto (e a sombra delas) */
  const GW=(W>>3)+1,GH=(H>>3)+1,none=[],mk=(b,L)=>{const x0=Math.max(0,Math.floor(b[0]-1+ax)>>3),x1=Math.min(GW-1,Math.ceil(b[1]+1+ax)>>3),y0=Math.max(0,Math.floor(b[2]-1+ay)>>3),y1=Math.min(GH-1,Math.ceil(b[3]+1+ay)>>3);return(p,G)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)(G[y*GW+x]||(G[y*GW+x]=[])).push(p)}},GA=new Array(GW*GH),GS=new Array(GW*GH);
  for(const p of P){mk(p.s)(p,GA);if(!p.mat.glow)mk(p.sh)(p,GS)}
  for(let py=0;py<H;py++)for(let px=0;px<W;px++){const PP=GA[(py>>3)*GW+(px>>3)]||none;
    const sx=px+.5-ax,sy=py+.5-ay,A=sx/HW,Bq=sy/HH,gx=(A+Bq)/2,gy=(Bq-A)/2,ox=gx+V[0]*9,oy=gy+V[1]*9,oz=V[2]*9;
    let T=1e9,q=null,nx,ny,nz,lx,ly,lz;
    for(const p of PP){const s=p.s;if(sx<s[0]-1||sx>s[1]+1||sy<s[2]-1||sy>s[3]+1)continue;const t=hit(p,ox,oy,oz,-V[0],-V[1],-V[2]);if(t<T){T=t;q=p;nx=NX;ny=NY;nz=NZ;lx=LX;ly=LY;lz=LZ}}
    const i=(py*W+px)*4;
    if(q&&oz-V[2]*T<-.02)q=null;
    if(!q){if(sh){let s=false;for(const p of GS[(py>>3)*GW+(px>>3)]||none){const e=p.sh;if(sx<e[0]-1||sx>e[1]+1||sy<e[2]-1||sy>e[3]+1)continue;if(hit(p,gx,gy,.002,L[0],L[1],L[2])<1e8){s=true;break}}
        if(s){D[i]=18;D[i+1]=16;D[i+2]=30;D[i+3]=88}}continue}
    q.mat(lx,ly,lz,nx,ny,nz);if(o.en)oVelho(q,lx,ly,lz,nx,ny,nz,ox-V[0]*T,oy-V[1]*T,oz-V[2]*T);let r=CR,gg=CG,bb=CB;if(nm){const k=py*W+px,m=q.m;let a=m[0]*nx+m[1]*ny+m[2]*nz,b=m[3]*nx+m[4]*ny+m[5]*nz,c=m[6]*nx+m[7]*ny+m[8]*nz,l=Math.hypot(a,b,c)||1;nm.w[k*3]=a/l;nm.w[k*3+1]=b/l;nm.w[k*3+2]=c/l;nm.h[k]=r*.3+gg*.59+bb*.11;nm.q[k]=q;const ro=q.mat.ro==null?.72:q.mat.ro;nm.i.data[k*4+2]=(q.mat.glow?15:q.mat.ss||Math.max(1,Math.min(14,roQ(ro))))*16+clamp(Math.round((oz-V[2]*T)/.15),0,15);nm.i.data[k*4+3]=255}
    if(!q.mat.glow){const m=q.m;let wx=m[0]*nx+m[1]*ny+m[2]*nz,wy=m[3]*nx+m[4]*ny+m[5]*nz,wz=m[6]*nx+m[7]*ny+m[8]*nz,l=Math.hypot(wx,wy,wz)||1;wx/=l;wy/=l;wz/=l;
      let nd=wx*L[0]+wy*L[1]+wz*L[2];
      if(nd>0){const X=ox-V[0]*T+wx*.006,Y=oy-V[1]*T+wy*.006,Z=oz-V[2]*T+wz*.006;const j=Math.max(0,Z)/L[2],u=isoX(X-L[0]*j,Y-L[1]*j),v=isoY(X-L[0]*j,Y-L[1]*j);const gu=Math.floor(u+ax)>>3,gv=Math.floor(v+ay)>>3;for(const p of gu<0||gv<0||gu>=GW||gv>=GH?sh?none:P:GS[gv*GW+gu]||none){const e=p.sh;if(p.mat.glow||u<e[0]-1||u>e[1]+1||v<e[2]-1||v>e[3]+1)continue;if(hit(p,X,Y,Z,L[0],L[1],L[2])<1e8){nd=0;break}}}else nd=0;
      const ao=o.ao?aoRaio(PP,ox-V[0]*T,oy-V[1]*T,oz-V[2]*T,wx,wy,wz,o.ao,sh):1,k=(.5*ao+.66*nd*(.45+.55*ao)+.06*wz);r*=k*1.03;gg*=k;bb*=k*(1.08-.14*nd)}
    const by=.25+.5*BAY[(py&3)*4+(px&3)];
    D[i]=Math.floor(r/qz+by)*qz;D[i+1]=Math.floor(gg/qz+by)*qz;D[i+2]=Math.floor(bb/qz+by)*qz;D[i+3]=255}
  if(o.outline){const S=new Uint8Array(W*H);for(let i=0;i<W*H;i++)S[i]=D[i*4+3]===255?1:0;
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(!S[i]&&(S[i-1]||S[i+1]||S[i-W]||S[i+W])){const j=i*4;D[j]=26;D[j+1]=16;D[j+2]=12;D[j+3]=185}}}
  cx.putImageData(im,0,0);const S1={c:cv,ax,ay,w:W,h:H};
  /* normais: a da forma, mexida pelo desenho do material (juntas, tábuas, folhas) */
  if(nm){const Z=nm.i.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!Z[i*4+3])continue;const q=nm.q[i],h=nm.h[i],f=j=>nm.q[j]===q?nm.h[j]:h,k=.8/(h+26);const dx=q.mat.glow?0:(f(i+1)-f(i-1))*k,dy=q.mat.glow?0:(f(i+W)-f(i-W))*k;let a=nm.w[i*3]-dx*.707-dy*.354,b=nm.w[i*3+1]+dx*.707-dy*.354,c=nm.w[i*3+2]+dy*.866;const l=Math.hypot(a,b,c)||1;Z[i*4]=128+127*a/l;Z[i*4+1]=128+127*b/l}
    const nc=document.createElement('canvas');nc.width=W;nc.height=H;nc.getContext('2d').putImageData(nm.i,0,0);S1.n=nc}
  return S1}

/* ---------- ícones pequenos ---------- */
const ICON={
gold:['..kkkk..','.kyyyyk.','kyywwyok','kywyyyok','kyyyyyok','kyyyyook','.koooo k','..kkkk..'],
gem:['..kkkk..','.kcwwck.','kcwccbbk','kkkkkkkk','.kccbbk.','.kcbbbk.','..kbbk..','...kk...'],
crown:['k..kk..k','ykkyykky','yykyykyy','yyyyyyyy','yryccyry','oyyyyyyo','oooooooo','kkkkkkkk'],
heart:['.kk..kk.','krrkkrrk','krwrrrrk','krrrrrdk','.krrrdk.','..krdk..','...kk...','........'],
skull:['.kkkkkk.','kwwwwwwk','kwkwwkwk','kwkwwkwk','kwwkkwwk','.kwwwwk.','.kwkwkk.','..kkkk..'],
swords:['kk....kk','kwk..kwk','.kwkkwk.','..kwwk..','..kwwk..','okwkkwko','.oo..oo.','oo.oo.oo'],
};
const ICOL={k:'#24160d',y:'#f3c63c',o:'#b87a1d',w:'#fff6dc',c:'#6fe0e8',b:'#2f8fc4',r:'#d8402f',d:'#8f2018'};
function iconURL(n){const r=ICON[n],c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');r.forEach((s,j)=>[...s].forEach((h,i)=>{if(ICOL[h]){x.fillStyle=ICOL[h];x.fillRect(i,j,1,1)}}));return c.toDataURL()}
function texURL(base,kind){const n=64,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),b=hex(base);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){let k;
    if(kind==='wood'){const p=Math.floor(j/16);k=j%16===0?.6:j%16===1?1.14:.92+.13*hash(Math.floor(i/9)+p*31,j)+.05*hash(p,9)}
    else k=.93+.08*hash(i>>1,j>>1)+.07*hash(i>>3,j>>3)+(hash(i*3,j*5)>.985?-.12:0);
    x.fillStyle=`rgb(${b.map(v=>Math.min(255,v*k|0))})`;x.fillRect(i,j,1,1)}
  return c.toDataURL()}
