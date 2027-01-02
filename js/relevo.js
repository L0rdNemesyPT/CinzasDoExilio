'use strict';
/* ===== LUZ COM RELEVO: NORMAL MAP E ROUGHNESS MAP =====
   Cada figura, parede e chão tem uma segunda imagem (s.n / ter.n) com, em cada píxel:
     R,G = para onde a superfície está virada (normal x,y); B = rugosidade (4 bits altos) e altura (4 bits baixos, em .15 de casa).
   Uma passagem de WebGL junta a imagem do jogo com essa e calcula a luz de cada tocha, feitiço e herói, píxel a píxel:
   a parte difusa pela normal e o brilho pela rugosidade. Sem WebGL, ou se o telemóvel não aguentar, fica a luz antiga.
   GR.lz (graficos.js): 1 ligada, 0 desligada. */
const NML=24,nvC=document.createElement('canvas'),nvX=nvC.getContext('2d');
/* se este aparelho já mostrou que não aguenta, fica apontado nele (não na save, que é partilhada) */
const nmLe=v=>{try{return localStorage.getItem('cinzas-luz')===v}catch(e){return false}},nmPoe=v=>{try{v?localStorage.setItem('cinzas-luz',v):localStorage.removeItem('cinzas-luz')}catch(e){}};
const vfZ=new Float32Array(12);
let NMA=false,nmG=null,nmM=nmLe('0'),nmP=nmLe('1'),nmT=0,nmV=.016;const nmLs=[];
/* 11 a 13 estão reservados: ver NMF */
const roQ=r=>{const v=Math.round(r*15);return v<11?v:v>14?15:v<13?10:14};
const nmQuer=()=>!nmM&&GR.lz===1;
/* rugosidade do chão de cada sítio: [seco, molhado ou polido, quanto há do segundo] */
const NMR={praia:[.9,.45,.3],bosque:[.92,.6,.25],cripta:[.72,.16,.42],solar:[.5,.22,.4],dunas:[.95,.8,.2],minas:[.85,.4,.3],tumulo:[.75,.4,.3],cidadela:[.38,.14,.5],pantano:[.8,.12,.5],selva:[.88,.4,.35],esgoto:[.6,.08,.55],templo:[.42,.12,.45],gelo:[.7,.14,.45],fortaleza:[.7,.2,.4],forja:[.7,.3,.4],trono:[.6,.18,.4],vazio:[.6,.15,.45],porto:[.7,.16,.5],vidro:[.16,.04,.6],ossario:[.8,.35,.35],catedral:[.32,.08,.55],costaM:[.8,.18,.45],jardim:[.88,.5,.3],muralha:[.4,.14,.5],coracao:[.45,.08,.6]};
/* chão: a altura sai do próprio desenho (juntas fundas, bordos altos), as ondulações do ruído */
function nmChao(m,W,H,x0,y0,HG,WG){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H),D=im.data,org=m.bio.fl!=='laje',amp=org?.02:.034,R=NMR[m.b]||[.7,.3,.3],lim=1-R[2];
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,h=HG[k];if(!(h>=0))continue;const q=k*4,g=(a,b)=>{const I=i+a,J=j+b;if(I<0||J<0||I>=W||J>=H)return h;const v=HG[J*W+I];return v>=0?v:h};
  const sx=(i+x0+.5)/24,sy=(j+y0+.5)/12,X=(sx+sy)/2,Y=(sy-sx)/2;let dx=(g(1,0)-g(-1,0)+(org?0:.5*(g(1,1)-g(-1,1))))/(org?2:3),dy=(g(0,1)-g(0,-1)+(org?0:.5*(g(1,1)-g(1,-1))))/(org?2:3);const nl=1/(h+30);dx*=nl;dy*=nl;
  let nx=-(dx*24+dy*12)*amp*3,ny=-(-dx*24+dy*12)*amp*3,ro;const w=WG[k];
  if(w===3)ro=1;else if(w===2)ro=0;else{const u=org?.34:.1;nx-=(noise(X*1.3+.35,Y*1.3)-noise(X*1.3-.35,Y*1.3))*u*2.2;ny-=(noise(X*1.3,Y*1.3+.35)-noise(X*1.3,Y*1.3-.35))*u*2.2;const f=fbm(X*.45+31,Y*.45+7,3)+(noise(X*5,Y*5)-.5)*.1;ro=lerp(R[0],R[1],clamp((f-(lim*.5+.22))*7,0,1));if(h<46&&!org)ro=Math.min(1,ro+.3);ro=clamp(ro,.07,.93)}
  const l=Math.hypot(nx,ny,1);D[q]=128+127*nx/l;D[q+1]=128+127*ny/l;D[q+2]=roQ(ro)*16;D[q+3]=255}
 x.putImageData(im,0,0);return c}
/* ---------- a passagem de WebGL ---------- */
const NMV='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
/* rugosidade reservada (4 bits): 11 gelo e cristal, 12 pele e cera, 13 folhas e neve deixam passar luz; 15 dá luz própria */
const NMF=`precision highp float;varying vec2 v;uniform sampler2D C,N,B1,B2,X,F;uniform float gx,ga,gf;uniform vec2 S,O,E;uniform vec4 K;uniform float T,r0,rr,gb,gs,gt;uniform vec2 mv;uniform vec4 Z[3];uniform int Q;uniform vec4 P[${NML}];uniform vec3 L[${NML}];
const vec3 V=vec3(.61237,.61237,.5);
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float by(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x,2.),b=mod(q.y,2.),c=floor(q.x*.5),d=floor(q.y*.5);return (4.*(2.*mod(a+b,2.)+b)+2.*mod(c+d,2.)+d)/16.;}
void main(){vec2 p=vec2(v.x,1.-v.y)*S;vec2 u=vec2(v.x,1.-v.y);/* o ar que uma onda de choque empurra */for(int i=0;i<3;i++){vec4 z=Z[i];if(z.w<.05)continue;vec2 e=(p-z.xy)*vec2(1.,2.);float l=length(e),b=(l-z.z)/15.;if(abs(b)<1.)u+=e/max(l,1.)*z.w*(1.-b*b)/S;}vec3 c=texture2D(C,u).rgb;vec4 n=texture2D(N,u);
 if(dot(mv,mv)>.2){/* perto do herói fica quase nítido */vec2 k=mv/S*smoothstep(18.,95.,length(p-E));c=c*.28+(texture2D(C,u+k*.5).rgb+texture2D(C,u-k*.5).rgb)*.21+(texture2D(C,u+k).rgb+texture2D(C,u-k).rgb)*.15;}
 float d=length(p-E),t=clamp((d-r0)/(rr-r0),0.,1.),a=t<K.w?mix(K.x,K.y,t/K.w):mix(K.y,K.z,(t-K.w)/(1.-K.w));
 vec3 o=mix(c,vec3(.031,.016,.055),a);bool on=n.a>.5;float B=floor(n.b*255.+.5),rq=floor(B/16.),ro=rq/15.,z=mod(B,16.)*.15;vec2 q=(n.rg*255.-128.)/127.;
 /* wr: quanto a luz dá a volta à forma, por cor; tr: cor com que a atravessa */
 vec3 wr=vec3(.1),tr=vec3(0.);if(on&&rq>10.5&&rq<13.5){bool g=gs>.5;if(rq<11.5){ro=.14;if(g){wr=vec3(.25,.4,.5);tr=vec3(.75,1.15,1.5);}}else if(rq<12.5){ro=.62;if(g){wr=vec3(.62,.3,.2);tr=vec3(1.7,.62,.42);}}else{ro=.82;if(g){wr=vec3(.4,.45,.25);tr=vec3(1.35,1.6,.55);}}}
 float agua=0.;vec2 s=vec2(p.x-O.x,p.y-O.y+z*29.4);vec2 g=vec2(s.x/24.+s.y/12.,s.y/12.-s.x/24.)*.5;
 if(on&&ro<.03){vec2 w=g*3.2;float e=.18;q=vec2(ns(w+vec2(T*.7+e,-T*.4))-ns(w+vec2(T*.7-e,-T*.4)),ns(w+vec2(-T*.5,T*.6+e))-ns(w+vec2(-T*.5,T*.6-e)))*1.1;ro=.05;agua=1.;}
 vec3 M=normalize(vec3(q,sqrt(max(.02,1.-dot(q,q))))),W=vec3(g,z),sm=vec3(0.),sp=vec3(0.),hz=vec3(0.),st=vec3(0.);float sh=mix(70.,5.,sqrt(ro)),si=mix(3.4,.02,sqrt(ro));bool at=tr.r>0.;
 for(int i=0;i<${NML};i++){if(i>=Q)break;vec3 D=P[i].xyz-W;float k=dot(D,D)/(P[i].w*P[i].w);if(k>=1.)continue;float f=(1.-k)*(1.-k);hz+=L[i]*f;if(!on)continue;vec3 l=normalize(D);float df=dot(M,l);sm+=L[i]*f*max(vec3(0.),(vec3(df)+wr)/(1.+wr));
  if(at){float b=max(0.,dot(V,-normalize(l+M*.35)));st+=L[i]*f*(b*b*1.1+max(0.,-df)*.55);}
  if(df>0.){float e=max(0.,dot(M,normalize(l+V)));sp+=L[i]*f*pow(e,sh)*si;}}
 if(agua>0.){float e=max(0.,dot(M,vec3(.0,.0,1.)));o+=mix(c*1.6,vec3(.62,.74,.8),.5)*((1.-smoothstep(.93,.965,e))*.5+smoothstep(.985,.997,e)*.12)*(1.-a*.7)*ga;}
 if(gx>0.){float m=max(max(sm.r,sm.g),sm.b);sm/=1.+max(0.,m-.75)*.75;m=max(max(hz.r,hz.g),hz.b);hz/=1.+max(0.,m-.8)*.8;m=max(max(sp.r,sp.g),sp.b);sp/=1.+max(0.,m-.6)*.9;}
 float lu=dot(c,vec3(.3,.59,.11));if(on&&rq>14.5)o=mix(o,c,.72)+hz*.05;else{o+=c*sm*1.75*(1.-.5*lu)+c*tr*st*2.7+hz*.23+hz*c*smoothstep(.5,.85,lu)*.75+sp*(.35+.65*c)*(1.-.4*lu);}
 /* o que os efeitos pintaram no chão traz a sua própria luz: não se lava com a do herói; por cima das figuras (z>0) não conta */if(gf>0.&&z<.05){vec4 f=texture2D(F,u);f.rgb*=f.a;float q0=max(max(f.r,f.g),f.b),m=smoothstep(.04,.30,q0)*smoothstep(.22,.62,q0/max(f.a,.01));o=mix(o,o*(1.-f.a*.8)+f.rgb,m*.95);}
 vec3 gl=vec3(0.);if(gb>0.){vec3 e=texture2D(B1,v).rgb,w=texture2D(B2,v).rgb;gl=(e*1.3+w*2.5)*gb;gl=gl/(1.+max(max(gl.r,gl.g),gl.b)*1.25)*(1.-.55*lu);
  /* o que um feitiço pintou já é luz: guarda a sua cor e a sua forma */
  if(gx>0.){vec3 y=abs(texture2D(C,u).rgb-texture2D(X,u).rgb);float m=smoothstep(.06,.34,max(max(y.r,y.g),y.b))*smoothstep(.2,.55,max(max(c.r,c.g),c.b));gl*=.8;o=mix(o,c*(.93-a*.12)+hz*.05,m*.86);gl*=1.-m*.62;}/* onde já há muita luz o brilho quase não soma: senão a luta desaparece num clarão */o+=gl*(1.-.6*smoothstep(.42,.9,dot(o,vec3(.3,.59,.11))));}
 if(!(on&&rq>14.5)){vec3 x=max(o-.66,0.);o=min(o,.66)+x/(1.+x*3.4);}
 if(gt>0.){/* cor de cinema: sombras frias, luzes quentes, menos saturação e uma curva suave */float y=dot(o,vec3(.3,.59,.11));o=mix(vec3(y),o,mix(.70,.96,smoothstep(.35,.85,y)));o=mix(o,o*mix(vec3(.86,.95,1.12),vec3(1.08,1.01,.90),smoothstep(.06,.5,y)),.8*gt);o=mix(o,o*o*(3.-2.*o),.22*gt)*1.10;}
 if(on||gl.r+gl.g+gl.b>.03)o=floor(o*80.+by(p)*.9+.05)/80.;gl_FragColor=vec4(o,1.);}`;
/* o que dá luz: o que está marcado como luz própria (15) e tudo o que os feitiços pintaram por cima (diferença para a imagem X, tirada antes deles) */
const NMX=`precision mediump float;varying vec2 v;uniform sampler2D C,N,X;uniform vec2 S;void main(){vec2 u=vec2(v.x,1.-v.y),h=1./S;vec3 s=vec3(0.);for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec2 q=u+(vec2(float(i),float(j))*2.-1.)*h;vec3 c=texture2D(C,q).rgb,x=texture2D(X,q).rgb,d=c-x;vec4 n=texture2D(N,q);float g=max(max(d.r,d.g),d.b),m=max(max(c.r,c.g),c.b),f=smoothstep(.16,.42,g)*smoothstep(.45,.85,m);if(n.a>.5&&n.b>.94)f=max(f,smoothstep(.35,.8,m)*.62);s+=c*(c*.6+.5)*f;}gl_FragColor=vec4(s*.25,1.);}`;
const NMB=`precision mediump float;varying vec2 v;uniform sampler2D C;uniform vec2 D;void main(){vec3 s=texture2D(C,v).rgb*.227;s+=(texture2D(C,v+D*1.385).rgb+texture2D(C,v-D*1.385).rgb)*.316;s+=(texture2D(C,v+D*3.231).rgb+texture2D(C,v-D*3.231).rgb)*.0703;gl_FragColor=vec4(s,1.);}`;
function nmIni(){if(nmG!==null)return nmG;nmG=false;try{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});if(!g)return false;const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},mk=(f,U)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,NMV));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={p};for(const k of U)u[k]=g.getUniformLocation(p,k);return u};
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  const tx=l=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,l?g.LINEAR:g.NEAREST],[g.TEXTURE_MAG_FILTER,l?g.LINEAR:g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);return t};
  const u=mk(NMF,['C','N','B1','B2','X','gx','ga','F','gf','S','O','E','K','T','r0','rr','gb','gs','gt','mv','Z','Q','P','L']),x=mk(NMX,['C','N','X','S']),bl=mk(NMB,['C','D']);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
  const fb=[0,0,0,0].map(()=>({f:g.createFramebuffer(),t:tx(1),w:0,h:0}));
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();nmG=false;NMA=false});c.addEventListener('webglcontextrestored',()=>{nmG=null});nmG={c,g,u,x,bl,fb,t:[tx(0),tx(0),tx(0),0,0,tx(1)],P:new Float32Array(NML*4),L:new Float32Array(NML*3)}}catch(e){console.warn('luz com relevo indisponível',e&&e.message)}return nmG}
const nmSobe=(i,c)=>{const{g,t}=nmG;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t[i]);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c)};
/* fotografia antes dos feitiços e das chamas: o que aparecer depois é o que brilha */
let nmF=false,nmC=false;/* efeitos do chão (vfx.js), à parte */function nmChaoFx(c){if(!NMA)return;nmSobe(5,c);nmC=true}
function nmPre(){if(!NMA||!GR.bl||nmP)return;nmSobe(2,cv);nmF=true}
/* brilho: 1/3 do tamanho para o halo junto à luz e 1/9 para o largo */
function nmBrilho(){const{g,x,bl,fb}=nmG,w=Math.ceil(VW/3),h=Math.ceil(VH/3),w2=Math.ceil(VW/9),h2=Math.ceil(VH/9);g.activeTexture(g.TEXTURE3);[[w,h],[w,h],[w2,h2],[w2,h2]].forEach(([a,b],i)=>{const f=fb[i];if(f.w===a&&f.h===b)return;f.w=a;f.h=b;g.bindTexture(g.TEXTURE_2D,f.t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,a,b,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,f.f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,f.t,0)});
 const para=i=>{g.bindFramebuffer(g.FRAMEBUFFER,fb[i].f);g.viewport(0,0,fb[i].w,fb[i].h)},pinta=()=>g.drawArrays(g.TRIANGLES,0,3),borra=(de,a,dx,dy)=>{para(a);g.bindTexture(g.TEXTURE_2D,fb[de].t);g.uniform2f(bl.D,dx/fb[de].w,dy/fb[de].h);pinta()};
 g.useProgram(x.p);g.uniform1i(x.C,0);g.uniform1i(x.N,1);g.uniform1i(x.X,2);g.uniform2f(x.S,VW,VH);para(0);pinta();g.useProgram(bl.p);g.uniform1i(bl.C,3);g.activeTexture(g.TEXTURE3);borra(0,1,1,0);borra(1,0,0,1);borra(0,2,1,0);borra(2,3,0,1);borra(3,2,1,0);borra(2,3,0,1);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,fb[0].t);g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,fb[3].t)}
/* começo da imagem: decide se esta sai com relevo e limpa a folha das normais */
function nmComeca(m,dt){NMA=false;nmLs.length=0;nmC=false;if(!nmQuer()||!nmIni())return;/* menos de 27 imagens por segundo durante 4 segundos: volta à luz antiga */if(dt>0&&dt<.3){nmV+=(dt-nmV)*.05;if(nmV>(GR.pb?.05:.037))nmT+=dt;else nmT=Math.max(0,nmT-dt*.5);if(nmT>4){nmT=0;nmV=.016;/* primeiro larga o brilho e a luz que atravessa; só depois a luz toda */if(!nmP&&(GR.bl||GR.ss)){nmP=true;nmPoe('1')}else{nmM=true;nmPoe('0');return}}}if(!m.ter.n)return;
 if(nvC.width!==VW||nvC.height!==VH){nvC.width=VW;nvC.height=VH}else nvX.clearRect(0,0,VW,VH);nvX.imageSmoothingEnabled=false;nvX.drawImage(m.ter.n,m.ter.ox+OX,m.ter.oy+OY);NMA=true}
const nmPos=(s,X,Y)=>{if(s.n)nvX.drawImage(s.n,X,Y)};
/* as luzes da imagem ficam em lista; as mais fortes e perto ganham lugar */
const nmHex=new Map();function nmLight(x,y,z,r,c,a){if(!(a>0))return;const X=isoX(x,y)+OX,Y=isoY(x,y,z)+OY;if(X<-r||Y<-r||X>VW+r||Y>VH+r)return;let h=nmHex.get(c);if(!h){h=hex(c).map(v=>v/255);nmHex.set(c,h)}nmLs.push([x,y,z,r,h,a,r*a/(60+Math.hypot(X-VW/2,Y-VH/2))])}
/* o fim: junta tudo. K = escuro no centro, a meio e na ponta, e onde é o meio */
function nmFim(now,cx,cy,r0,rr,K){if(!NMA)return;NMA=false;const{c,g,u,P,L}=nmG,br=GR.bl&&nmF,n=Math.min(NML,nmLs.length);if(nmLs.length>NML)nmLs.sort((a,b)=>b[6]-a[6]);for(let i=0;i<n;i++){const q=nmLs[i];P[i*4]=q[0];P[i*4+1]=q[1];P[i*4+2]=q[2]+.45;P[i*4+3]=q[3]/27;for(let k=0;k<3;k++)L[i*3+k]=q[4][k]*q[5]}
 if(c.width!==VW||c.height!==VH){c.width=VW;c.height=VH}nmF=false;nmSobe(0,cv);nmSobe(1,nvC);if(br)nmBrilho();g.viewport(0,0,VW,VH);g.useProgram(u.p);g.uniform1i(u.C,0);g.uniform1i(u.N,1);g.uniform1i(u.B1,3);g.uniform1i(u.B2,4);g.uniform1i(u.F,5);g.uniform1f(u.gf,nmC?1:0);nmC=false;g.uniform1f(u.gb,br?vxOn()?.42:1:0);g.uniform1f(u.gs,GR.ss&&!nmP?1:0);g.uniform1f(u.gt,typeof tnOn==='function'&&tnOn()?1:0);g.uniform2f(u.mv,mbVx,mbVy);g.uniform1i(u.X,2);g.uniform1f(u.gx,br&&GR.fx?1:0);/* com as ondas de reflexos.js, estas ficam só de fundo */g.uniform1f(u.ga,GR.ag?.22:1);
 g.uniform2f(u.S,VW,VH);g.uniform2f(u.O,OX,OY);g.uniform2f(u.E,cx,cy);g.uniform4f(u.K,K[0],K[1],K[2],K[3]);g.uniform1f(u.T,now/1000%1000);g.uniform1f(u.r0,r0);g.uniform1f(u.rr,rr);for(let i=0;i<3;i++){const q=vxOn()&&vxDz[i];for(let j=0;j<4;j++)vfZ[i*4+j]=q?q[j]:0}g.uniform4fv(u.Z,vfZ);g.uniform1i(u.Q,n);if(n){g.uniform4fv(u.P,P);g.uniform3fv(u.L,L)}g.drawArrays(g.TRIANGLES,0,3);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='copy';ctx.drawImage(c,0,0);ctx.globalCompositeOperation='source-over'}
