/* Pixel art dos ícones de habilidades: os mesmos desenhos de pintor-lista.js, feitos numa grelha de 56x56.
   Troca só a forma de pintar cada camada (fundo, objeto, energia):
   - objeto: cada píxel fica com uma cor lisa do desenho e um de 5 tons, com contorno escuro de 1 píxel;
   - energia: poucos degraus de cor, do escuro ao branco, sem desfoque;
   - fundo: fumo em degraus com pontilhado, para o desenho saltar à vista. */
const P=56,PQ=5,BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),by=(x,y)=>BY[(y&3)*4+(x&3)];
/* que pontos da folha de 256 caem em cada píxel */
const PX=(()=>{const o=new Int32Array(P*P*PQ*PQ);let n=0;for(let y=0;y<P;y++)for(let x=0;x<P;x++)for(let j=0;j<PQ;j++)for(let i=0;i<PQ;i++)o[n++]=((y+(j+.5)/PQ)*S/P|0)*S+((x+(i+.5)/PQ)*S/P|0);return o})();
const pcl=(v,a,b)=>v<a?a:v>b?b:v,ce=(a,f)=>{const o=new Float32Array(P*P),m=PQ*PQ;for(let c=0;c<P*P;c++){let s=0,x=0;for(let k=c*m;k<c*m+m;k++){const v=a[PX[k]];s+=v;if(v>x)x=v}o[c]=f?s/m*(1-f)+x*f:s/m}return o};
/* tom: as sombras puxam ao azul e as luzes ao amarelo, sem perder a cor de base */
const tomPx=(c,i)=>{const k=[.40,.63,.90,1.16,1.40][i],f=[[.86,.84,1.22],[.94,.93,1.10],[1,1,1],[1.03,1.01,.95],[1.05,1.03,.90]][i],m=Math.max(...c);return c.map((v,j)=>{let q=v*k*f[j];if(i>2)q+=(.10*(i-2))*(1-m*.4);return pcl(q,0,1)})};
Pic.prototype.fundo=function(a,b,cx=0,cy=0,k=1){this.q=new Float32Array(P*P*3);a=hx(a);b=hx(b);const X=128+cx*1.28,Y=128+cy*1.28;for(let y=0;y<P;y++)for(let x=0;x<P;x++){const u=(x+.5)*S/P,v=(y+.5)*S/P,d=Math.min(1,Math.hypot(u-X,v-Y)/178),n=nz(u+this.sd+nz(u|0,(v+40)|0)*70|0,v+this.sd*3+nz((u+90)|0,v|0)*70|0),q=Math.max(0,1-d*1.05)**1.5*(.35+n*1.35)*k,t=Math.floor(pcl(q,0,1)*5+(by(x,y)-.5)*.38+.5)/5,i=(y*P+x)*3;for(let j=0;j<3;j++)this.q[i+j]=b[j]*.85+a[j]*pcl(t,0,1)*.92}return this};
Pic.prototype.sol=function(f,{alt=1,met=.5,som=1,lin=1}={}){const x=cv();f(x);const D=x.getImageData(0,0,S,S).data,A=new Float32Array(NN),L=new Float32Array(NN);for(let i=0;i<NN;i++){A[i]=D[i*4+3]/255;L[i]=(D[i*4]*.3+D[i*4+1]*.6+D[i*4+2]*.1)/255*A[i]}
 const h1=box(A,3),h2=box(A,9),h3=box(A,20),l1=box(L,1),H=new Float32Array(NN),B=new Float32Array(NN),Z=new Float32Array(NN);for(let i=0;i<NN;i++)H[i]=(h1[i]*7+h2[i]*15+h3[i]*13)*alt+l1[i]*3;
 for(let y=0;y<S;y++)for(let q=0;q<S;q++){const i=y*S+q;if(A[i]<.01)continue;const l=H[y*S+Math.max(0,q-1)]-H[y*S+Math.min(S-1,q+1)],u=H[Math.max(0,y-1)*S+q]-H[Math.min(S-1,y+1)*S+q],iz=1/Math.sqrt(l*l+u*u+1),nx=l*iz,ny=u*iz;B[i]=Math.max(0,nx*-.5+ny*-.62+iz*.6);Z[i]=Math.max(0,nx*-.36+ny*-.46+iz*.81)**(met>.6?22:13)*met}
 const m=PQ*PQ,cob=new Float32Array(P*P),C=new Array(P*P),T_=new Float32Array(P*P),sp=new Float32Array(P*P);
 for(let c=0;c<P*P;c++){const M=new Map();let n=0,t=0,z=0;for(let k=c*m;k<c*m+m;k++){const i=PX[k];if(A[i]<.5)continue;n++;t+=B[i];z+=Z[i];const r=D[i*4],g=D[i*4+1],b=D[i*4+2],w=(r>>4)<<8|(g>>4)<<4|b>>4,e=M.get(w);if(e){e[0]++;e[1]+=r;e[2]+=g;e[3]+=b}else M.set(w,[1,r,g,b])}cob[c]=n/m;if(!n)continue;let e=null;for(const v of M.values())if(!e||v[0]>e[0])e=v;C[c]=[e[1]/e[0]/255,e[2]/e[0]/255,e[3]/e[0]/255];T_[c]=t/n;sp[c]=z/n}
 const g=(a,x,y)=>x<0||y<0||x>=P||y>=P?0:a[y*P+x],on=new Uint8Array(P*P);
 for(let y=0;y<P;y++)for(let q=0;q<P;q++){const c=y*P+q,v=cob[c];on[c]=v>.46||v>.18&&[[1,0],[0,1],[1,1],[1,-1]].some(([a,b])=>g(cob,q+a,y+b)<v&&g(cob,q-a,y-b)<v)?1:0}
 if(som)for(let y=0;y<P;y++)for(let q=0;q<P;q++){const c=y*P+q;if(!on[c]&&(g(on,q-1,y-1)||g(on,q-1,y-2)))for(let j=0;j<3;j++)this.q[c*3+j]*=.5}
 if(lin)for(let y=0;y<P;y++)for(let q=0;q<P;q++){const c=y*P+q;if(!on[c]&&(g(on,q-1,y)||g(on,q+1,y)||g(on,q,y-1)||g(on,q,y+1)))for(let j=0;j<3;j++)this.q[c*3+j]=this.q[c*3+j]*.16+[.035,.022,.05][j]}
 for(let c=0;c<P*P;c++){if(!on[c])continue;const t=T_[c],up=!g(on,c%P,(c/P|0)-1);let i=t<.30?0:t<.50?1:t<.74?2:3;if(sp[c]>.26||up&&t>.45)i=Math.min(4,i+1);const v=tomPx(C[c]||[.5,.5,.5],i);for(let j=0;j<3;j++)this.q[c*3+j]=v[j]}
 return this};
Pic.prototype.ene=function(f,rp,{w=0,b=2,k=1,det=.5,gl=.55,fx=1.6}={}){const x=cv();x.strokeStyle=x.fillStyle='#fff';f(x);const D=x.getImageData(0,0,S,S).data;let A=new Float32Array(NN);for(let i=0;i<NN;i++)A[i]=D[i*4]/255*D[i*4+3]/255;if(b)A=box(A,b);
 if(w){const W=new Float32Array(NN),s=this.sd;for(let y=0;y<S;y++)for(let q=0;q<S;q++){const X=q+(nz(q*fx+s|0,y*fx|0)-.48)*w*2.6,Y=y+(nz(q*fx+90|0,y*fx+s+50|0)-.48)*w*2.6;if(X<0||Y<0||X>=S-1||Y>=S-1)continue;const a=X|0,c=Y|0,u=X-a,v=Y-c,i=c*S+a;W[y*S+q]=(A[i]*(1-u)+A[i+1]*u)*(1-v)+(A[i+S]*(1-u)+A[i+S+1]*u)*v}A=W}
 const G=ce(box(A,14)),G2=ce(box(A,34,1)),V_=new Float32Array(NN);for(let i=0;i<NN;i++)V_[i]=A[i]*(1-det+det*2*nz((i%S)*2+this.sd,(i/S|0)*2));const V=ce(V_,.45);rp=typeof rp==='string'?R[rp]:rp;
 for(let c=0;c<P*P;c++){const q=1-Math.exp(-(V[c]+G[c]*gl*.8+G2[c]*gl*.35)*k*1.4);if(q<.05)continue;const X=c%P,Y=c/P|0,n=Math.floor(q*8+(by(X,Y)-.5)*(q<.5?.42:.12)+.5)/8;if(n<=0)continue;const t=Math.min(255,n*255|0)*3,al=n>.55?1:n>.36?.8:n*.9;for(let j=0;j<3;j++){const o=this.q[c*3+j];this.q[c*3+j]=Math.min(1.15,o*(1-al)+rp[t+j]*(al<1?1:1)+(al<.8?o*.25*al:0))}}
 return this};
Pic.prototype.fim=function(){const c=document.createElement('canvas');c.width=c.height=P;const x=c.getContext('2d'),D=x.createImageData(P,P);for(let y=0;y<P;y++)for(let q=0;q<P;q++){const i=y*P+q,d=Math.hypot(q+.5-P/2,y+.5-P/2)/(P*.707),v=1-Math.floor(Math.max(0,d-.62)/.38*4+by(q,y)*.45)/4*.45;for(let j=0;j<3;j++){const t=pcl(this.q[i*3+j]*v,0,1);D.data[i*4+j]=Math.round(t**.92*31)/31*255}D.data[i*4+3]=255}x.putImageData(D,0,0);return c};
