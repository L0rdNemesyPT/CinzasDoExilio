'use strict';
/* ===== ROCHAS E ÁRVORES NATURAIS =====
   As paredes de rocha e de árvores passam a figuras esculpidas pela placa gráfica (volumes com ruído, vistos pela mesma câmara),
   com normal map e altura como as outras. Ocupam as mesmas casas das de sempre: só muda a imagem. */
const TPW=128,TPH=150,TPX=64,TPY=122;let tpG=null;const TPS=new Map();
/* tipo: 0 rocha, 1 árvore de folha, 2 pinheiro, 3 árvore morta, 4 arbusto; cores [corpo, sombra, por cima]; [camadas, quanto cobre por cima, arestas] */
const TPB={
 rocha:{a:[0],b:[0],c:['#6e6a62','#3f3b37','#4a5230'],o:[.15,.55,.5]},rochaE:{a:[0],b:[0],c:['#5a4a3c','#332822','#3e3a26'],o:[.35,.12,.6]},arenito:{a:[0],b:[0],c:['#96723f','#5a3f26','#a8854e'],o:[1,.4,.35]},basalto:{a:[0],b:[0],c:['#443c40','#241e22','#33282a'],o:[.1,.15,.95]},
 vazio:{a:[0],b:[0],c:['#4a4458','#24202e','#4e3c62'],o:[.2,.25,1]},neve:{a:[0,0,2],b:[0],c:['#626c78','#363e4a','#c4d0dc'],o:[.3,1,.6]},
 arvore:{a:[2,1,3,2,1,0],b:[4,4,0],c:['#36441f','#141c10','#4a5a28'],o:[0,.6,0]},selva:{a:[1,1,3,1,0,1],b:[4,4,0],c:['#36441f','#141c0f','#4c5c28'],o:[0,.8,0]},morta:{a:[3,3,1,3,0,3],b:[4,0,4],c:['#3c4220','#191b10','#4a5226'],o:[0,.6,0]}};
const TPF=`precision highp float;uniform vec3 K[3],Tr,Pd;uniform vec3 Op;uniform float tp,sd,M,es;
float h3(vec3 p){p=fract(p*.1031+sd*.0137);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03+7.)*.27+n3(p*4.1+19.)*.15+n3(p*8.3+3.)*.08;}
float hh(float a){return fract(sin(a*91.345+sd*7.13)*4758.54);}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r1,r2,h);}
float mat;
float pedra(vec3 p){float d=9.;vec3 w=p+vec3(n3(p*1.7+3.),n3(p*1.7+13.),n3(p*1.7+23.))*.34-.17;for(int i=0;i<4;i++){float f=float(i);vec3 q=w;q.xy-=vec2(hh(f)-.5,hh(f+5.)-.5)*(i==0?.12:.92);float hg=(i==0?1.:.38+.5*hh(f+9.));q.xy=ro(hh(f+2.)*6.28)*q.xy;q.xz=ro((hh(f+3.)-.5)*.6)*q.xz;q.z-=hg*.36;vec3 b=vec3(i==0?.50:.24+.18*hh(f+1.),i==0?.46:.22+.16*hh(f+7.),hg*.52);vec3 e=abs(q)-b;float bx=length(max(e,0.))+min(max(e.x,max(e.y,e.z)),0.)-.03;float cx=dot(abs(q)/b,vec3(.5))-0.92;bx=max(bx,cx*.22);d=sm(d,bx,.05);}
 float r=abs(n3(p*3.1+40.)*2.-1.),lay=Op.x*(sin((p.z+n3(p*1.3)*.25)*24.)*.022+sin(p.z*61.)*.007);d+=(fb(p*2.6)-.5)*.26*(1.-.45*Op.z)-(1.-r)*.02+lay;d+=smoothstep(.09,.0,abs(n3(p*1.9+70.)-.5))*.05*Op.z;return d;}
float copa(vec3 p,float z0,float R,float al){float d=9.;for(int i=0;i<7;i++){float f=float(i);vec3 c=vec3((hh(f+11.)-.5)*R*1.7,(hh(f+21.)-.5)*R*1.7,z0+hh(f+31.)*al);d=sm(d,length((p-c)*vec3(1.,1.,1.25))-R*(.48+.34*hh(f+41.)),.07);}
 return d+(n3(p*4.6)-.5)*.30+(n3(p*10.5)-.5)*.17+(n3(p*21.)-.5)*.07;}
float tronco(vec3 p,float H,float r){vec3 q=p;q.x+=sin(p.z*1.6+sd)*.10*p.z*.6;q.y+=cos(p.z*1.3+sd*2.)*.09*p.z*.6;float a=atan(q.y,q.x);float rz=r*(1.25-.55*p.z/H)+.16*exp(-p.z*5.)*(.7+.5*sin(a*4.+sd));float d=max(length(q.xy)-rz,p.z-H);return d*.75+(n3(vec3(q.xy*9.,p.z*3.))-.5)*.05;}
float mapa(vec3 p){p/=es;mat=0.;float d;
 if(tp<.5)d=pedra(p);
 else if(tp<1.5){float t=tronco(p,1.45,.12),c=copa(p,1.12,.62,.95);d=min(t,c);mat=c<t?1.:2.;}
 else if(tp<2.5){float t=tronco(p,.8,.09);float H=2.75,z=p.z;float k=fract((z+n3(p*3.)*.12)*3.1),rr=max(0.,(H-z)*.255)*(.52+.62*(1.-k));float a=atan(p.y,p.x);float c=length(p.xy)-rr*(.86+.2*sin(a*7.+floor((z)*3.1)*2.3))+(n3(p*vec3(9.,9.,7.))-.5)*.18+(n3(p*20.)-.5)*.07;c=max(c*.62,.34-z);d=min(t,c);mat=c<t?1.:2.;}
 else if(tp<3.5){d=tronco(p,1.9,.13);for(int i=0;i<7;i++){float f=float(i),a=hh(f)*6.28,z=.75+f*.19;vec3 A=vec3(-sin(z*1.6+sd)*.1*z*.6,-cos(z*1.3+sd*2.)*.09*z*.6,z),B=A+vec3(cos(a),sin(a),.0)*(.34+.3*hh(f+3.))+vec3(0.,0.,.22+.24*hh(f+6.));d=min(d,cap(p,A,B,.055,.022));vec3 Q=B+vec3(cos(a+1.1),sin(a+1.1),.5)*.28;d=min(d,cap(p,B,Q,.022,.008));Q=B+vec3(cos(a-.9),sin(a-.9),.8)*.24;d=min(d,cap(p,B,Q,.02,.007));}d+=(n3(p*vec3(11.,11.,5.))-.5)*.035;mat=2.;}
 else{float c=copa(p,.06,.40,.20);float r=pedra(p*2.3-vec3(.5,-.3,0.))/2.3;d=min(c,r);mat=c<r?1.:0.;}
 return max(d,-p.z-.04)*es;}
void main(){vec2 s=vec2(gl_FragCoord.x-Pd.x,Tr.y-gl_FragCoord.y-Pd.y);vec3 V=vec3(.61237,.61237,.5),o=vec3((s.x/24.+s.y/12.)*.5,(s.y/12.-s.x/24.)*.5,0.);float t=5.2,d=0.;bool ok=false;for(int i=0;i<110;i++){d=mapa(o+V*t);if(d<.006){ok=true;break;}t-=max(.008,d*.62);if(t<-1.6)break;}
 vec3 p=o+V*t;if(!ok||p.z<-.03){gl_FragColor=vec4(0.);return;}float mt=(mapa(p),mat);float e=.02;vec3 N=normalize(vec3(mapa(p+vec3(e,0,0))-mapa(p-vec3(e,0,0)),mapa(p+vec3(0,e,0))-mapa(p-vec3(0,e,0)),mapa(p+vec3(0,0,e))-mapa(p-vec3(0,0,e))));
 float ao=clamp(mapa(p+N*.12)/.12,0.,1.)*.5+clamp(mapa(p+N*.34)/.34,0.,1.)*.5;vec3 q=p/es;float n=fb(q*5.),fi=n3(q*26.),rg=.86;vec3 c;
 if(mt<.5){c=mix(K[1],K[0],.35+.75*n)*(.82+.3*fi);c*=1.+Op.x*.16*sin((q.z+n3(q*1.3)*.25)*24.);float r=smoothstep(.07,.0,abs(n3(q*3.4+70.)-.5));c*=1.-r*.38;if(tp>3.5||tp<.5){float cb=smoothstep(.52-.3*Op.y,.86-.2*Op.y,N.z*.8+(n-.5)*1.1+.06*q.z)*step(.05,Op.y)*min(1.,Op.y*1.4);c=mix(c,K[2]*(.62+.6*fi+.2*n),cb*.92);if(cb>.5)rg=.93;}}
 else if(mt<1.5){float l=n3(q*15.),l2=n3(q*31.);c=mix(K[1],K[0],smoothstep(.2,.8,l*.65+l2*.45))*(.55+.8*ao);c=mix(c,K[2],smoothstep(.55,.9,l2*.6+N.z*.35)*.55);c*=.85+.35*n3(q*1.7+9.);c=mix(c,c*vec3(1.5,1.05,.6),smoothstep(.6,.75,n3(q*2.1+50.))*.35);rg=.87;}
 else{float b=n3(vec3(q.xy*16.,q.z*3.));c=mix(vec3(.10,.08,.065),vec3(.30,.245,.19),b)*(.8+.4*fi);c=mix(c,K[2]*.8,smoothstep(.55,.8,n3(q*4.)+(-N.x)*.15)*Op.y*.6);rg=.9;}
 float df=max(0.,dot(N,normalize(vec3(.18,.72,.86))));c*=(.30+.88*df)*(.38+.72*ao)*mix(.55,1.,smoothstep(-.02,.42,p.z));
 if(M>.5){float cl=mt>.5&&mt<1.5?13.:14.;gl_FragColor=vec4((128.+127.*N.xy)/255.,(cl*16.+floor(clamp(p.z/.15,0.,15.)))/255.,1.);}else gl_FragColor=vec4(c,1.);}`;
function tpIni(){if(tpG!==null)return tpG;tpG=false;try{const c=document.createElement('canvas');c.width=TPW;c.height=TPH;const g=c.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!g)return false;const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,TNV));g.attachShader(p,sh(g.FRAGMENT_SHADER,TPF));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);const u={};for(const k of['K','Tr','Pd','Op','tp','sd','M','es'])u[k]=g.getUniformLocation(p,k);c.addEventListener('webglcontextlost',e=>{e.preventDefault();tpG=null});tpG={c,g,p,u}}catch(e){console.warn('rochas novas indisponíveis',e&&e.message);tpG=false}return tpG}
/* uma figura: k = tipo de parede, alta ou baixa, variante */
function tpSpr(k,alta,v,cor){const P=TPB[k];if(!P||!tnOn()||!tpIni())return null;const key=k+'|'+(alta?1:0)+'|'+v+'|'+(cor||'');let s=TPS.get(key);if(s)return s;const{c,g,p,u}=tpG,L=alta?P.a:P.b,tp=L[v%L.length],es=alta?tp===0?1.14+hash(v,3)*.24:tp===2?.95+hash(v,3)*.2:.92+hash(v,5)*.18:tp===0?.62+hash(v,3)*.14:.8;const C=[...P.c];if(tp===0&&(k==='arvore'||k==='selva'||k==='morta')){C[0]='#5e5c54';C[1]='#34332e';C[2]=P.c[2]}if(tp===4){C[0]=P.c[0];C[1]=P.c[1]}
 g.useProgram(p);g.viewport(0,0,TPW,TPH);g.uniform3fv(u.K,C.flatMap(z=>hex(z).map(q=>q/255)));g.uniform3f(u.Tr,0,TPH,0);g.uniform3f(u.Pd,TPX,TPY,0);g.uniform3f(u.Op,P.o[0],P.o[1],P.o[2]);g.uniform1f(u.tp,tp);g.uniform1f(u.sd,v*3.7+k.length*1.9+(alta?0:51));g.uniform1f(u.es,es);
 const f=M=>{const e=document.createElement('canvas');e.width=TPW;e.height=TPH;g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(u.M,M);g.drawArrays(g.TRIANGLES,0,3);e.getContext('2d').drawImage(c,0,0);return e};s={c:f(0),n:nmQuer()?f(1):null,ax:TPX,ay:TPY,w:TPW,h:TPH,tp};TPS.set(key,s);return s}
{const r0=ruWall;ruWall=function(m,w){if(tnOn()&&TPB[w.k]){const s=tpSpr(w.k,w.tall,w.tv!=null?w.tv:w.tv=Math.floor(hash(w.x*13|0,w.y*29|0)*8));if(s)return s}return r0(m,w)};
 /* sem regra de esquadria: cada pedra sai um pouco do centro da casa */
 const b0=buildWalls;buildWalls=function(m){b0(m);if(m.th||!tnOn())return;for(const w of m.ws)if(TPB[w.k]){const x=Math.floor(w.x),y=Math.floor(w.y);w.x+=(hash(x*3,y*7)-.5)*.3;w.y+=(hash(x*11,y*5)-.5)*.3}}}
/* ===== RAIOS DE LUZ E POEIRA =====
   Feixes oblíquos presos a sítios do mapa, que respiram devagar. Só ao ar livre e só nos gráficos Altos. */
let tnRA=null;const TNR={bosque:'#c8d8a0',selva:'#c0d890',pantano:'#a8b878',praia:'#e8d8b0',costaM:'#c8d0d0',jardim:'#e8dcb0',dunas:'#f0d090',gelo:'#d0e0f0',minas:'#d8b880',cripta:'#a8b8c8',catedral:'#d0b8d8',tumulo:'#e0c080',cidadela:'#f0dcb0',vidro:'#d0ecff'};
function tnRaios(m,now){const cor=TNR[m.b];if(!cor||!tnOn()||GR.pt<2||FQ<1)return;if(!tnRA||tnRA.k!==cor){const c=document.createElement('canvas');c.width=150;c.height=190;const x=c.getContext('2d'),im=x.createImageData(150,190),D=im.data,C=hex(cor);for(let j=0;j<190;j++)for(let i=0;i<150;i++){const u=i-(118-j*.42),w=9+j*.085,d=Math.abs(u)/w;if(d>=1)continue;const t=j/190,a=Math.pow(1-d,1.4)*Math.min(1,j/34)*(1-Math.pow(t,3.2))*(.72+.28*noise(u*.55+40,3)),q=(j*150+i)*4;D[q]=C[0];D[q+1]=C[1];D[q+2]=C[2];D[q+3]=255*a}x.putImageData(im,0,0);tnRA={k:cor,c}}
 const x0=Math.floor((cam.x-VW/2)/170)-1,y0=Math.floor((cam.y-VH/2)/150)-1;ctx.globalCompositeOperation='lighter';for(let j=y0;j<y0+VH/150+3;j++)for(let i=x0;i<x0+VW/170+3;i++){if(hash(i*7,j*13)>.52)continue;const X=i*170+hash(i,j*3)*120,Y=j*150+hash(i*5,j)*90,a=.05+.095*noise(now/2600+i*3.7,j*5.1);const w=(X/24+Y/12)/2,v=(Y/12-X/24)/2,t=m.t[(v|0)*m.N+(w|0)];if(w<0||v<0||t!==FL)continue;ctx.globalAlpha=a;ctx.drawImage(tnRA.c,Math.round(X+OX-40),Math.round(Y+OY-176))}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
{const n0=ruNevoa;ruNevoa=function(b,now,k){n0(b,now,k);if(G&&mode==='play'&&G.map)tnRaios(G.map,now)}}
