'use strict';
/* ===== LUZ COM RELEVO: NORMAL MAP E ROUGHNESS MAP =====
   Cada figura, parede e chão tem uma segunda imagem (s.n / ter.n) com, em cada píxel:
     R,G = para onde a superfície está virada (normal x,y); B = rugosidade (4 bits altos) e altura (4 bits baixos, em .15 de casa).
   Uma passagem de WebGL junta a imagem do jogo com essa e calcula a luz de cada tocha, feitiço e herói, píxel a píxel:
   a parte difusa pela normal e o brilho pela rugosidade. Sem WebGL, ou se o telemóvel não aguentar, fica a luz antiga.
   GR.lz (graficos.js): 1 ligada, 0 desligada. */
const NML=24,nvC=document.createElement('canvas'),nvX=nvC.getContext('2d');
/* se este aparelho já mostrou que não aguenta, fica apontado nele (não na save, que é partilhada) */
const nmLe=()=>{try{return localStorage.getItem('cinzas-luz')==='0'}catch(e){return false}},nmPoe=v=>{try{v?localStorage.setItem('cinzas-luz','0'):localStorage.removeItem('cinzas-luz')}catch(e){}};
let NMA=false,nmG=null,nmM=nmLe(),nmT=0,nmV=.016;const nmLs=[];
const nmQuer=()=>!nmM&&GR.lz===1;
/* rugosidade do chão de cada sítio: [seco, molhado ou polido, quanto há do segundo] */
const NMR={praia:[.9,.45,.3],bosque:[.92,.6,.25],cripta:[.72,.16,.42],solar:[.5,.22,.4],dunas:[.95,.8,.2],minas:[.85,.4,.3],tumulo:[.75,.4,.3],cidadela:[.38,.14,.5],pantano:[.8,.12,.5],selva:[.88,.4,.35],esgoto:[.6,.08,.55],templo:[.42,.12,.45],gelo:[.7,.14,.45],fortaleza:[.7,.2,.4],forja:[.7,.3,.4],trono:[.6,.18,.4],vazio:[.6,.15,.45],porto:[.7,.16,.5],vidro:[.16,.04,.6],ossario:[.8,.35,.35],catedral:[.32,.08,.55],costaM:[.8,.18,.45],jardim:[.88,.5,.3],muralha:[.4,.14,.5],coracao:[.45,.08,.6]};
/* chão: a altura sai do próprio desenho (juntas fundas, bordos altos), as ondulações do ruído */
function nmChao(m,W,H,x0,y0,HG,WG){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H),D=im.data,org=m.bio.fl!=='laje',amp=org?.02:.034,R=NMR[m.b]||[.7,.3,.3],lim=1-R[2];
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,h=HG[k];if(!(h>=0))continue;const q=k*4,g=(a,b)=>{const I=i+a,J=j+b;if(I<0||J<0||I>=W||J>=H)return h;const v=HG[J*W+I];return v>=0?v:h};
  const sx=(i+x0+.5)/24,sy=(j+y0+.5)/12,X=(sx+sy)/2,Y=(sy-sx)/2;let dx=(g(1,0)-g(-1,0)+(org?0:.5*(g(1,1)-g(-1,1))))/(org?2:3),dy=(g(0,1)-g(0,-1)+(org?0:.5*(g(1,1)-g(1,-1))))/(org?2:3);const nl=1/(h+30);dx*=nl;dy*=nl;
  let nx=-(dx*24+dy*12)*amp*3,ny=-(-dx*24+dy*12)*amp*3,ro;const w=WG[k];
  if(w===2)ro=m.bio.lava&&m.b!=='vazio'?.4:0;else{const u=org?.34:.1;nx-=(noise(X*1.3+.35,Y*1.3)-noise(X*1.3-.35,Y*1.3))*u*2.2;ny-=(noise(X*1.3,Y*1.3+.35)-noise(X*1.3,Y*1.3-.35))*u*2.2;const f=fbm(X*.45+31,Y*.45+7,3)+(noise(X*5,Y*5)-.5)*.1;ro=lerp(R[0],R[1],clamp((f-(lim*.5+.22))*7,0,1));if(h<46&&!org)ro=Math.min(1,ro+.3);ro=clamp(ro,.07,.93)}
  const l=Math.hypot(nx,ny,1);D[q]=128+127*nx/l;D[q+1]=128+127*ny/l;D[q+2]=Math.round(ro*15)*16;D[q+3]=255}
 x.putImageData(im,0,0);return c}
/* ---------- a passagem de WebGL ---------- */
const NMV='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const NMF=`precision highp float;varying vec2 v;uniform sampler2D C,N;uniform vec2 S,O,E;uniform vec4 K;uniform float T,r0,rr;uniform int Q;uniform vec4 P[${NML}];uniform vec3 L[${NML}];
const vec3 V=vec3(.61237,.61237,.5);
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float by(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x,2.),b=mod(q.y,2.),c=floor(q.x*.5),d=floor(q.y*.5);return (4.*(2.*mod(a+b,2.)+b)+2.*mod(c+d,2.)+d)/16.;}
void main(){vec2 p=vec2(v.x,1.-v.y)*S;vec2 u=vec2(v.x,1.-v.y);vec3 c=texture2D(C,u).rgb;vec4 n=texture2D(N,u);
 float d=length(p-E),t=clamp((d-r0)/(rr-r0),0.,1.),a=t<K.w?mix(K.x,K.y,t/K.w):mix(K.y,K.z,(t-K.w)/(1.-K.w));
 vec3 o=mix(c,vec3(.031,.016,.055),a);bool on=n.a>.5;float B=floor(n.b*255.+.5),ro=floor(B/16.)/15.,z=mod(B,16.)*.15;vec2 q=(n.rg*255.-128.)/127.;
 float agua=0.;vec2 s=vec2(p.x-O.x,p.y-O.y+z*29.4);vec2 g=vec2(s.x/24.+s.y/12.,s.y/12.-s.x/24.)*.5;
 if(on&&ro<.03){vec2 w=g*3.2;float e=.18;q=vec2(ns(w+vec2(T*.7+e,-T*.4))-ns(w+vec2(T*.7-e,-T*.4)),ns(w+vec2(-T*.5,T*.6+e))-ns(w+vec2(-T*.5,T*.6-e)))*1.1;ro=.05;agua=1.;}
 vec3 M=normalize(vec3(q,sqrt(max(.02,1.-dot(q,q))))),W=vec3(g,z),sm=vec3(0.),sp=vec3(0.),hz=vec3(0.);float sh=mix(70.,5.,sqrt(ro)),si=mix(3.4,.02,sqrt(ro));
 for(int i=0;i<${NML};i++){if(i>=Q)break;vec3 D=P[i].xyz-W;float k=dot(D,D)/(P[i].w*P[i].w);if(k>=1.)continue;float f=(1.-k)*(1.-k);hz+=L[i]*f;if(!on)continue;vec3 l=normalize(D);float df=dot(M,l);sm+=L[i]*f*max(0.,df*.9+.1);if(df>0.){float e=max(0.,dot(M,normalize(l+V)));sp+=L[i]*f*pow(e,sh)*si;}}
 if(agua>0.){float e=max(0.,dot(M,vec3(.0,.0,1.)));o+=mix(c*1.6,vec3(.62,.74,.8),.5)*((1.-smoothstep(.93,.965,e))*.5+smoothstep(.985,.997,e)*.12)*(1.-a*.7);}
 float lu=dot(c,vec3(.3,.59,.11));if(on&&ro>.97)o=mix(o,c,.72)+hz*.05;else{o+=c*sm*1.75*(1.-.5*lu)+hz*.23+hz*c*smoothstep(.5,.85,lu)*.75+sp*(.35+.65*c)*(1.-.4*lu);vec3 x=max(o-.74,0.);o=min(o,.74)+x/(1.+x*2.6);}
 if(on)o=floor(o*80.+by(p)*.9+.05)/80.;gl_FragColor=vec4(o,1.);}`;
function nmIni(){if(nmG!==null)return nmG;nmG=false;try{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});if(!g)return false;const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,NMV));g.attachShader(p,sh(g.FRAGMENT_SHADER,NMF));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));g.useProgram(p);
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
  const tx=i=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);return t};const u={};for(const k of['C','N','S','O','E','K','T','r0','rr','Q','P','L'])u[k]=g.getUniformLocation(p,k);g.uniform1i(u.C,0);g.uniform1i(u.N,1);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();nmG=false;NMA=false});c.addEventListener('webglcontextrestored',()=>{nmG=null});nmG={c,g,u,t:[tx(0),tx(1)],P:new Float32Array(NML*4),L:new Float32Array(NML*3)}}catch(e){console.warn('luz com relevo indisponível',e&&e.message)}return nmG}
/* começo da imagem: decide se esta sai com relevo e limpa a folha das normais */
function nmComeca(m,dt){NMA=false;nmLs.length=0;if(!nmQuer()||!nmIni())return;/* menos de 27 imagens por segundo durante 4 segundos: volta à luz antiga */if(dt>0&&dt<.3){nmV+=(dt-nmV)*.05;if(nmV>.037)nmT+=dt;else nmT=Math.max(0,nmT-dt*.5);if(nmT>4){nmM=true;nmPoe(1);return}}if(!m.ter.n)return;
 if(nvC.width!==VW||nvC.height!==VH){nvC.width=VW;nvC.height=VH}else nvX.clearRect(0,0,VW,VH);nvX.imageSmoothingEnabled=false;nvX.drawImage(m.ter.n,m.ter.ox+OX,m.ter.oy+OY);NMA=true}
const nmPos=(s,X,Y)=>{if(s.n)nvX.drawImage(s.n,X,Y)};
/* as luzes da imagem ficam em lista; as mais fortes e perto ganham lugar */
const nmHex=new Map();function nmLight(x,y,z,r,c,a){if(!(a>0))return;const X=isoX(x,y)+OX,Y=isoY(x,y,z)+OY;if(X<-r||Y<-r||X>VW+r||Y>VH+r)return;let h=nmHex.get(c);if(!h){h=hex(c).map(v=>v/255);nmHex.set(c,h)}nmLs.push([x,y,z,r,h,a,r*a/(60+Math.hypot(X-VW/2,Y-VH/2))])}
/* o fim: junta tudo. K = escuro no centro, a meio e na ponta, e onde é o meio */
function nmFim(now,cx,cy,r0,rr,K){if(!NMA)return;NMA=false;const{c,g,u,t,P,L}=nmG,n=Math.min(NML,nmLs.length);if(nmLs.length>NML)nmLs.sort((a,b)=>b[6]-a[6]);for(let i=0;i<n;i++){const q=nmLs[i];P[i*4]=q[0];P[i*4+1]=q[1];P[i*4+2]=q[2]+.45;P[i*4+3]=q[3]/27;for(let k=0;k<3;k++)L[i*3+k]=q[4][k]*q[5]}
 if(c.width!==VW||c.height!==VH){c.width=VW;c.height=VH}g.viewport(0,0,VW,VH);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t[0]);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,cv);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,t[1]);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,nvC);
 g.uniform2f(u.S,VW,VH);g.uniform2f(u.O,OX,OY);g.uniform2f(u.E,cx,cy);g.uniform4f(u.K,K[0],K[1],K[2],K[3]);g.uniform1f(u.T,now/1000%1000);g.uniform1f(u.r0,r0);g.uniform1f(u.rr,rr);g.uniform1i(u.Q,n);if(n){g.uniform4fv(u.P,P);g.uniform3fv(u.L,L)}g.drawArrays(g.TRIANGLES,0,3);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='copy';ctx.drawImage(c,0,0);ctx.globalCompositeOperation='source-over'}
