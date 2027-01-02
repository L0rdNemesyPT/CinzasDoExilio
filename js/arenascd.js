'use strict';
/* ===== ARENAS QUE MUDAM: desenho =====
   Cada parte do chão é pintada uma vez, às fatias, enquanto o chefe muda de fase (cdPinta), e depois só se copia para o ecrã.
   Três camadas por parte: o chão (a), a orla que avisa (b) e o que brilha (c). Com os gráficos no Baixo pinta-se a metade da resolução,
   sem brilho, sem faíscas e sem luz: a orla e o chão ficam sempre, porque são o aviso. */
/* aspeto: p desenho do chão · c [escuro, meio, claro] · o orla · l luz (se der luz) · f para onde sobem as faíscas */
const CDV={
 agua:{p:'liq',c:['0b2b44','1d6a8c','a8ecff'],o:'bff4ff'},lodo:{p:'liq',c:['1a2410','4a6a1e','c4e070'],o:'d8ff7a',f:1},areia:{p:'liq',c:['4a3418','8a6a34','d8f07a'],o:'d8ff7a',f:1},
 sangue:{p:'liq',c:['2a040a','7a0e1a','ff6a5a'],o:'ff8a7a'},fogo:{p:'liq',c:['4a1004','d8500e','ffe07a'],o:'ffd070',l:'#ff7a20',f:1},
 enxofre:{p:'fis',c:['2e2408','c8780e','fff27a'],o:'fff08a',l:'#ffb020',f:1},brasa:{p:'fis',c:['26100a','d84a10','ffd070'],o:'ffc070',l:'#ff6a20',f:1},
 gelo:{p:'fis',c:['12304a','7ac8ec','f4ffff'],o:'e8ffff',l:'#70c8ff'},raio:{p:'fis',c:['241c50','a890ff','fffbd0'],o:'fff8a0',l:'#b0a0ff',f:1},vazio:{p:'fis',c:['0a0418','6a2ab0','f0b0ff'],o:'e0a0ff',l:'#a040ff',f:1},
 sombra:{p:'nev',c:['07030f','2e1a4a','a07ad8'],o:'c8a0ff'},noite:{p:'nev',c:['03030a','1a1a44','8a9aff'],o:'aab4ff'},
 sol:{p:'luz',c:['7a3a04','f0961c','ffe08a'],o:'fff6c0',l:'#ffb040',f:1},
 osso:{p:'pon',c:['1e1610','a89878','f4ead0'],o:'f4e6c0'},espinho:{p:'pon',c:['0e1c0c','3a6a2a','b8e070'],o:'d0ff8a'},lancas:{p:'pon',c:['141418','7a8494','f0f8ff'],o:'f0f4ff'},vidro:{p:'pon',c:['18283a','70b8d8','f8ffff'],o:'e0fbff',l:'#90d8ff'},sal:{p:'pon',c:['30343c','b8c4cc','ffffff'],o:'f4ffff'},
 teia:{p:'tei',c:['101010','8a8a94','f0f0f8'],o:'f0f0ff'}};
const cdHx=s=>[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)];
/* ruído suave de 64×64 que se repete */
let cdRu=null;const cdN=(x,y)=>{if(!cdRu){cdRu=new Float32Array(4096);for(let i=0;i<4096;i++)cdRu[i]=hash(i&63,i>>6)}const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=i&63,b=i+1&63,c=(j&63)<<6,d=(j+1&63)<<6;return(cdRu[c+a]*(1-u)+cdRu[c+b]*u)*(1-v)+(cdRu[d+a]*(1-u)+cdRu[d+b]*u)*v};
const cdF=(x,y)=>cdN(x,y)*.6+cdN(x*2.3+7,y*2.3+3)*.28+cdN(x*5.1,y*5.1+9)*.12;
function cdNovo(cn){const W=CNR*4*HW,H=CNR*4*HH,e=GR.ru?1:2,n=cn.d==='manchas'||cn.d==='faixas'?3:CNG[cn.d],cv=()=>{const c=document.createElement('canvas');c.width=W/e;c.height=H/e;return c};
 const D={W,H,e,n,y:0,ok:0,L:[],pr:[]};for(let g=0;g<n;g++){const q={};for(const k of['a','b','c']){q[k]=cv();q[k+'x']=q[k].getContext('2d')}D.L.push(q)}return D}
/* pinta as linhas que couberem em ms milésimos de segundo */
function cdPinta(cn,ms){const D=cn.cd,t0=performance.now(),e=D.e,w=D.W/e|0,h=D.H/e|0,V=CDV[cn.v],C=V.c.map(cdHx),O=cdHx(V.o),B=10;
 while(D.y<h&&performance.now()-t0<ms){const nl=Math.min(B,h-D.y),I=D.L.map(()=>[0,1,2].map(()=>new ImageData(w,nl))),us=new Uint8Array(D.n);
  for(let j=0;j<nl;j++)for(let i=0;i<w;i++){const sx=(i*e-D.W/2)/HW,sy=((D.y+j)*e-D.H/2)/HH,x=cn.cx+(sx+sy)/2,y=cn.cy+(sy-sx)/2;if(!walk(x,y))continue;
   const n1=cdN(x*1.7+3,y*1.7),n2=cdN(x*1.7+31,y*1.7+17),X=x+(n1-.5)*.5,Y=y+(n2-.5)*.5,g=cnGr(cn,X,Y);if(g<0)continue;us[g]=1;
   const k=(j*w+i)*4,d=.16,bo=cnGr(cn,X+d,Y)!==g||cnGr(cn,X-d,Y)!==g||cnGr(cn,X,Y+d)!==g||cnGr(cn,X,Y-d)!==g;let t=0,al=0,br=0;
   if(V.p==='liq'){const f=cdF(x*.9,y*.9),r=Math.sin(f*26+(x+y)*1.1);t=.3+f*.55+(r>.86?.75:r>.6?.18:0);al=.8;br=r>.86?1:0}
   else if(V.p==='fis'){const f=Math.abs(cdF(x*1.15+2,y*1.15)-.5),q=Math.abs(cdN(x*2.1+40,y*2.1)-.5),m=Math.min(f*1.5,q);t=m<.018?1.9:m<.04?1.3:m<.07?.75:.12+n1*.2;al=m<.07?1:.62;br=m<.04?1:0}
   else if(V.p==='nev'){const f=cdF(x*.7,y*.7);t=f>.62?1.25:f>.5?.7:.1;al=.84;br=f>.66?1:0}
   else if(V.p==='luz'){const r=.5+.5*Math.sin((x-y)*2.1+n1*1.2+Math.sin((x-y)*.8)*1.5);t=1+r*.55+(n2-.5)*.2;al=.42+r*.2}
   else if(V.p==='tei'){t=.35+n1*.3;al=.6}
   else{t=.1+n2*.35;al=.7}
   if(V.p!=='luz')t+=(hash(i*e>>1,(D.y+j)*e>>1)-.5)*.22;t=clamp(t,0,2);const a=C[t|0],b=C[Math.min(2,(t|0)+1)],u=t%1,R=I[g];
   for(let z=0;z<3;z++)R[0].data[k+z]=a[z]+(b[z]-a[z])*u;R[0].data[k+3]=al*255;
   if(bo){for(let z=0;z<3;z++)R[1].data[k+z]=O[z];R[1].data[k+3]=235}
   if(br&&V.l){for(let z=0;z<3;z++)R[2].data[k+z]=C[2][z];R[2].data[k+3]=150}}
  for(let g=0;g<D.n;g++)if(us[g]){D.L[g].ax.putImageData(I[g][0],0,D.y);D.L[g].bx.putImageData(I[g][1],0,D.y);D.L[g].cx.putImageData(I[g][2],0,D.y)}D.y+=nl}
 if(D.y<h)return;D.ok=1;for(const q of D.L)for(const k of['a','b','c'])q[k+'x'].setTransform(1/e,0,0,1/e,0,0);cdPontas(cn,D,V);
 /* sítios para as faíscas e a luz */for(let i=0;i<400&&D.pr.length<60;i++){const x=cn.cx+(hash(i,5)-.5)*12,y=cn.cy+(hash(i,11)-.5)*12,g=walk(x,y)?cnGr(cn,x,y):-1;if(g>=0)D.pr.push([x,y,g,hash(i,23)])}}
/* o que se ergue do chão: pontas, lanças e teias, de trás para a frente */
function cdPontas(cn,D,V){if(V.p!=='pon'&&V.p!=='tei')return;const P=[];if(V.p==='pon')for(let a=-CNR;a<CNR;a+=.5)for(let b=-CNR;b<CNR;b+=.5){const r=hash(a*2+90,b*2+40);if(r<.35)continue;const x=cn.cx+a+r*.35,y=cn.cy+b+hash(b*2+7,a*2)*.35,g=walk(x,y)?cnGr(cn,x,y):-1;if(g>=0&&cnGr(cn,x+.2,y+.2)===g&&cnGr(cn,x-.2,y-.2)===g)P.push([x+y,x,y,g,r])}
 else for(let a=-CNR+1;a<CNR;a+=1.9)for(let b=-CNR+1;b<CNR;b+=1.9){const r=hash(a*5+9|0,b*5|0),x=cn.cx+a+r*.6,y=cn.cy+b+r*.5,g=walk(x,y)?cnGr(cn,x,y):-1;if(g>=0)P.push([x+y,x,y,g,r])}
 P.sort((p,q)=>p[0]-q[0]);const px=(x,y)=>[(x-cn.cx-(y-cn.cy))*HW+D.W/2,(x-cn.cx+y-cn.cy)*HH+D.H/2],[c0,c1,c2]=V.c.map(s=>'#'+s);
 for(const[,x,y,g,r]of P){const c=D.L[g].ax,[X,Y]=px(x,y);
  if(V.p==='tei'){c.strokeStyle=c1;c.lineWidth=1.4;const R=20+r*10;for(let i=0;i<8;i++){const q=i*.785+r;c.beginPath();c.moveTo(X,Y);c.lineTo(X+Math.cos(q)*R,Y+Math.sin(q)*R*.5);c.stroke()}c.strokeStyle=c2;for(const k of[.35,.65,.92]){c.beginPath();for(let i=0;i<9;i++){const q=i*.785+r,m=k*(i&1?.94:1);c.lineTo(X+Math.cos(q)*R*m,Y+Math.sin(q)*R*.5*m)}c.stroke()}c.globalAlpha=1;continue}
  const lan=cn.v==='lancas',cur=cn.v==='espinho',H=lan?20+r*6:cur?9+r*9:8+r*12,w=lan?1.6:cur?2:3.2,inc=lan?0:(r-.67)*(cur?16:10);
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(X+2,Y+1,w*1.7,w*.9,0,0,6.3);c.fill();
  c.fillStyle=c0;c.beginPath();c.moveTo(X-w-1,Y+1);c.lineTo(X+inc,Y-H-2);c.lineTo(X+w+1,Y+1);c.fill();c.fillStyle=c1;c.beginPath();c.moveTo(X-w,Y);c.lineTo(X+inc,Y-H);c.lineTo(X+w,Y);c.fill();c.fillStyle=c2;c.beginPath();c.moveTo(X-w,Y);c.lineTo(X+inc,Y-H);c.lineTo(X-w*.1,Y);c.fill();
  if(lan){c.fillStyle=c2;c.beginPath();c.moveTo(X-3,Y-H+5);c.lineTo(X,Y-H-4);c.lineTo(X+3,Y-H+5);c.fill()}}}
/* no ecrã, por baixo dos avisos dos golpes */
function cdDesenha(g,now){const cn=g.cn;if(!cn)return;const fim=cn.fim?g.t-cn.fim:0;if(fim>1.2){g.cn=null;return}if(!cn.cd)cn.cd=cdNovo(cn);const D=cn.cd;if(!D.ok)cdPinta(cn,GR.ru?7:5);
 const x0=isoX(cn.cx,cn.cy)+OX-D.W/2|0,y0=isoY(cn.cx,cn.cy)+OY-D.H/2|0,V=CDV[cn.v];cn.al=cn.al||[];
 for(let i=0;i<D.n;i++){const E=cnEst(cn,i,g.t),L=D.L[i];/* ao acabar a luta, desvanece */let a=E[0]===2?1:E[0]===1?.2+.14*Math.sin(E[1]*9):0;if(fim)a=(cn.al[i]||0)*(1-fim/1.2);else{const s=E[0]===2?E[1]<.16?.35+E[1]*4:1:0;if(E[0]===2)a=Math.min(1,s);else if(!E[0]&&E[1]<.5&&E[1]>0&&g.t>cn.t0+2)a=1-E[1]*2;cn.al[i]=a}if(a<=.01)continue;
  ctx.globalAlpha=a;ctx.drawImage(L.a,x0,y0,D.W,D.H);ctx.globalAlpha=fim?a:E[0]===1?.55+.4*Math.sin(E[1]*9):E[0]===2?.75:a*.6;ctx.drawImage(L.b,x0,y0,D.W,D.H);
  if(GR.fx&&V.l&&a>.5){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*(.45+.25*Math.sin(now/260+i));ctx.drawImage(L.c,x0,y0,D.W,D.H);ctx.globalCompositeOperation='source-over'}
  ctx.globalAlpha=1}
 if(GR.fx&&V.f&&!fim){for(const[x,y,i,r]of D.pr){if(cnEst(cn,i,g.t)[0]!==2)continue;const t=(now/(900+r*600)+r)%1,X=isoX(x,y)+OX+Math.sin(now/300+r*20)*3,Y=isoY(x,y)+OY-t*(16+r*12);ctx.globalAlpha=1-t;ctx.fillStyle='#'+V.c[t<.5?2:1];ctx.fillRect(X|0,Y|0,t<.4?2:1,2)}ctx.globalAlpha=1}}
{const h0=drawHz;drawHz=function(g,now){if(g.cn)cdDesenha(g,now);h0(g,now)}}
{const l0=luzFx;luzFx=function(g,now,fk){l0(g,now,fk);const cn=g.cn;if(!cn||cn.fim||!cn.cd||!cn.cd.ok||!GR.fx)return;const c=CDV[cn.v].l;if(!c)return;let n=0;for(const[x,y,i]of cn.cd.pr)if(cnEst(cn,i,g.t)[0]===2&&n++<7)light(x,y,.2,64,c,cn.v==='sol'?.16:.45)}}
