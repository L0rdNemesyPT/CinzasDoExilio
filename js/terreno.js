'use strict';
/* ===== TERRENO: RELEVO, MISTURA DE MATERIAIS E O MUNDO À VOLTA =====
   O chão é calculado uma vez, ao entrar, pela placa gráfica: um campo de alturas com vários materiais (terra, lama, pedra, relva,
   folhas, calçada) que se misturam pela altura de cada um, e dele saem a cor, a sombra, o normal map e a rugosidade.
   Fora das salas o terreno continua: sobe para trás, desce para a frente e perde-se no escuro.
   É só imagem: a grelha m.t, as colisões, os caminhos e os monstros não mudam. Sem WebGL fica o chão de sempre. */
const TNK='cinzas-terreno',TNO=9,TNS=4;let tnG=null,tnQ=(()=>{try{return localStorage.getItem(TNK)!=='0'}catch(e){return true}})();
const tnOn=()=>tnQ&&GR.ru>0;
/* o que há em cada sítio: verde, lama, pedra solta, folhas, calçada, gretas, neve/areia por cima, quanto sobe à volta; cores [terra, terra2, planta, pedra, folha] */
const TNB={
 praia:{v:.25,l:.35,p:.5,f:.1,c:.35,g:.1,a:.7,h:1.5,q:['#8a7a5c','#6a5e48','#5a6038','#77736a','#6a5636']},bosque:{v:.8,l:.4,p:.4,f:.75,c:.55,g:.15,a:0,h:1.3,q:['#4a3c2a','#33291d','#3e4a26','#6a6a62','#6e4a26']},
 dunas:{v:.06,l:0,p:.45,f:0,c:.4,g:.5,a:.95,h:2.2,q:['#94703f','#7a5632','#6a6236','#8a6a48','#7a5a34']},minas:{v:.05,l:.35,p:.9,f:0,c:.3,g:.5,a:.1,h:2.6,q:['#4e4136','#383028','#3a3e28','#6c6258','#4a3a2a']},
 pantano:{v:.65,l:.95,p:.2,f:.5,c:.25,g:0,a:0,h:.7,q:['#3a3222','#28241a','#39431f','#54564a','#4e3e20']},selva:{v:.9,l:.45,p:.35,f:.7,c:.5,g:.1,a:0,h:1.5,q:['#46382a','#30281c','#36481f','#5e625a','#5a4a22']},
 gelo:{v:.02,l:.1,p:.5,f:0,c:.35,g:.4,a:1,h:2.2,q:['#5c6470','#444c58','#4a5a4c','#6e7884','#5a5048']},forja:{v:0,l:.05,p:.9,f:0,c:.3,g:.95,a:.25,h:2.4,q:['#3a302e','#272022','#3a3428','#544a4a','#4a2a1c']},
 vazio:{v:.05,l:.3,p:.8,f:0,c:.35,g:.9,a:0,h:1.8,q:['#332c44','#221c30','#3a2c4c','#524a68','#3c2a52']},costaM:{v:.25,l:.55,p:.8,f:0,c:.35,g:.2,a:.35,h:1.8,q:['#5e5a50','#45433e','#4a4e34','#716f6a','#4c4234']},
 jardim:{v:.8,l:.2,p:.35,f:.6,c:.9,g:.1,a:0,h:.8,q:['#4e4632','#3a3426','#46502a','#7e7a70','#6e5a2c']},coracao:{v:0,l:.7,p:.5,f:0,c:.2,g:.8,a:0,h:1.6,q:['#45202a','#2e141e','#4a1c30','#5a3a44','#5a1a20']}};
const TNL={v:.12,l:.35,p:.7,f:.15,c:1,g:.4,a:.1,h:1.2,q:['#3c3834','#2a2826','#3c4228','#5c5a56','#4a3a28']};
const tnB=m=>{const b=TNB[m.b];if(b)return b;const g=hex(m.bio.g),s=hex(m.bio.s),k=(a,l)=>'#'+a.map(v=>Math.round(clamp(v*l,8,150)).toString(16).padStart(2,'0')).join('');return{...TNL,...(m.bio.fl==='laje'?{}:{c:.4}),q:[k(g,.55),k(s,.8),hx2(ruB(m.b).mt[0]),k(g,.72),k(g,.5)]}};
const hx2=c=>c.length===4?'#'+[1,2,3].map(i=>c[i]+c[i]).join(''):c;
const TNV='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
const TNF=`precision highp float;varying vec2 v;uniform sampler2D D,E,C,Nn;uniform vec2 S,O,OO,OS;uniform vec4 B;uniform float M,sd,La,Lv,rz;uniform float U[8];uniform vec3 K[5];uniform vec3 Wa;
float h1(vec2 p){p=mod(p,289.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
const mat2 R=mat2(1.6,1.2,-1.2,1.6);
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=R*p+17.3;a*=.5;}return s/.9375;}
float f2(vec2 p){return (ns(p)*.65+ns(R*p+9.)*.35);}
float rg(vec2 p){return 1.-abs(ns(p)*2.-1.);}
/* pedras: célula mais próxima, borda e quem é */
vec3 vo(vec2 p,float j){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=vec2(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),o=h2(i+g)*j+(1.-j)*.5,r=g+o-f;float d=dot(r,r);if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}return vec3(sqrt(a),sqrt(b)-sqrt(a),h1(id+3.1));}
vec4 cp(vec2 w){vec2 u=(w-B.xy)/B.zw;return texture2D(D,u)*16.-8.;}
vec4 cq(vec2 w){return texture2D(E,(w-B.xy)/B.zw);}
/* altura grande, só fora das salas */
float HG(vec2 w){vec4 q=cq(w);float d=max(0.,cp(w).x-.75);if(d<=0.)return 0.;float k=smoothstep(0.,3.2,d),n=fb(w*.42+sd);return (q.x*2.-1.)*k*U[7]*(.45+1.1*n)+k*(n-.5)*.7;}
/* cor (xyz) e altura (w) do chão em w; ro = rugosidade */
float gR;vec3 gC;float gW;
float solo(vec2 w,bool full){vec4 q=cp(w);float fo=smoothstep(.1,1.4,q.x),bd=smoothstep(1.3,.1,-q.x);vec2 p=w+sd*3.;vec2 wr=vec2(f2(p*.9+4.),f2(p*.9+44.))-.5;
 float m1=fb(p*.23+wr*.3),m2=fb(p*.31+70.+wr*.4),m3=fb(p*.5+140.),n=fb(p*2.6),fi=ns(p*13.);
 /* terra batida */
 float h=.32*m1+.22*n+.07*fi;vec3 c=mix(K[1],K[0],clamp(m3*1.5-.25+(n-.5)*.9,0.,1.))*(.8+.42*n+.12*(fi-.5));gR=.93;
 float gr=rg(p*.62+wr*1.6);gr=smoothstep(.955,.995,gr)*smoothstep(.45,.65,m2+U[5]*.25)*U[5];h-=gr*.22;c*=1.-gr*.62;
 /* cascalho */
 float mk=clamp(U[2]*1.15*smoothstep(.40,.64,m2+bd*.2+fo*.12)+.12*U[2],0.,1.);vec3 g1=vo(p*4.6+wr*2.,.9),g2=vo(p*2.05+wr,.85);
 float s1=step(1.-mk*.75,g1.z)*smoothstep(.0,.17,g1.y)*smoothstep(.62,.30,g1.x),s2=step(1.-mk*.42,g2.z)*smoothstep(.0,.14,g2.y)*smoothstep(.62,.34,g2.x);
 vec3 st=K[3]*(.62+.5*g1.z)*(.78+.4*n);if(s1>.02){float t=.16*s1;h+=t;c=mix(c,st*(.9+.25*s1),smoothstep(.12,.4,s1));gR=mix(gR,.8,s1);}
 if(s2>.02){st=K[3]*(.6+.62*fract(g2.z*7.3))*(.72+.5*n)*(.94+.12*fi);h+=.34*s2*(.8+.3*ns(p*5.));c=mix(c,st,smoothstep(.08,.3,s2));gR=mix(gR,.72,s2);}
 /* caminho: calçada gasta, com partes já engolidas pela terra */
 float pw=q.z+(f2(p*1.1)-.5)*.75,ps=smoothstep(.95,.35,pw)*(1.-fo);if(ps>0.){vec3 a=vo(p*vec2(1.55,1.55)+wr*.7,.62);float viva=smoothstep(.36,.52,m3+U[4]*.32-smoothstep(.2,.9,pw)*.3+(a.z-.5)*.28),s=smoothstep(.05,.17,a.y)*viva*step(.12,a.z)*U[4]/max(.001,U[4]);
  float pi=ps*.6;h=mix(h,.3*m1+.1*n+.14,pi);c=mix(c,mix(K[1],K[0],.62)*(.84+.34*n),pi*.75);
  if(U[4]>.02&&s*ps>.02){float t=s*ps;vec3 k=K[3]*(.74+.42*a.z)*(.76+.44*n)*(.92+.16*fi);float cr=smoothstep(.96,.99,rg(p*1.7+a.z*9.));h+=t*(.3+.1*(a.z-.5)+.05*n)-cr*t*.1;c=mix(c,k*(1.-cr*.45),smoothstep(.15,.6,t));gR=mix(gR,.62,t);}}
 /* areia, neve ou cinza que o vento encosta */
 float ar=U[6]*smoothstep(.30,.62,m1*.75+.3*m3+U[6]*.22-ps*.12)*(1.-.75*s2);if(ar>0.){float on=sin((p.x*1.1-p.y*.55+f2(p*.7)*2.6)*5.5);vec3 k=mix(K[0]*1.12,vec3(.60,.66,.72),step(.99,U[6]));c=mix(c,k*(.9+.13*n+.05*on),ar*.86);h=mix(h,.34+.3*m1+.028*on+.05*n,ar*.8);gR=mix(gR,.95,ar);}
 /* relva rasteira e musgo: lâminas inclinadas, só onde a terra é boa */
 float vg=U[0]*smoothstep(.34,.60,m3*.55+m2*.5+bd*.16+fo*.18-ps*.45+(n-.5)*.35);if(vg>.02){vec2 e=vec2(p.x-p.y,p.x+p.y);float b=ns(vec2(e.x*9.,e.y*2.6)+wr*3.)*.6+ns(vec2(e.x*17.+e.y*3.,e.y*5.))*.4,t=smoothstep(.34,.62,vg*.75+b*.42);vec3 k=K[2]*(.42+1.15*b)*(.75+.55*m1);k=mix(k,k*vec3(1.35,1.12,.62),smoothstep(.5,.75,fb(p*.7+300.)));c=mix(c,k,t*.94);h+=t*(.08+.2*b);gR=mix(gR,.9,t);}
 /* folhas mortas */
 float fl=U[3]*smoothstep(.42,.66,m1*.6+bd*.25+fo*.2+m2*.25);if(fl>.02){vec3 a=vo(p*5.4+wr*4.,.95);float ang=a.z*6.28;float t=step(1.-fl*.7,fract(a.z*5.1))*smoothstep(.36,.22,a.x);c=mix(c,K[4]*(.5+.95*fract(a.z*11.))*(.8+.4*fi),t*.9);h+=t*.05;}
 /* lama e poças: ocupam o que é baixo */
 float lm=U[1]*smoothstep(.56,.34,h*.55+m1*.62-U[1]*.09+fo*.05);gW=0.;if(lm>.02){float t=smoothstep(.12,.5,lm);c=mix(c,K[1]*(.56+.3*n),t*.86);h=mix(h,.16+.09*n,t*.75);gR=mix(gR,.34,t);float po=smoothstep(.45,.62,lm+(.42-m1)*1.1)*step(q.x,.4);if(po>0.){c=mix(c,K[1]*.42+vec3(.012,.018,.022),po*.85);h=mix(h,.13,po);gR=mix(gR,.09,po);gW=po;}}
 gC=c;return h;}
void main(){vec2 s=vec2(v.x*.5+.5,1.-(v.y*.5+.5))*S+O;/* pixel da imagem -> casa, à procura do relevo que o tapa */
 vec2 w=vec2(s.x/24.+s.y/12.,s.y/12.-s.x/24.)*.5;vec2 b0=w;float z=0.;
 {vec2 dir=vec2(1.)*29.4/24.;float hm=3.4;bool ok=false;for(int i=0;i<34;i++){float k=hm*(1.-float(i)/22.);vec2 t=b0+dir*k;float g=HG(t);if(g>=k&&!ok){w=t;z=g;ok=true;}}if(!ok){w=b0;z=0.;}else{float a=z;for(int i=0;i<4;i++){vec2 t=b0+dir*a;a=mix(a,HG(t),.6);}w=b0+dir*a;z=a;}}
 vec4 q=cp(w);float dO=q.x;vec4 em=cq(w);float vis=smoothstep(TNOf,TNOf*.35,dO+(ns(w*.8+sd)-.5)*1.6);if(vis<=.003){gl_FragColor=vec4(0.);return;}
 float e=.035;float hx=solo(w+vec2(e,0.),false),hy=solo(w+vec2(0.,e),false),hb=solo(w-vec2(e*3.,e*3.),false),hc=solo(w+vec2(e*3.,e*3.),false),h=solo(w,true);vec3 c=gC;float ro=gR,po=gW;
 float ex=.22;vec2 gg=vec2(HG(w+vec2(ex,0.))-HG(w-vec2(ex,0.)),HG(w+vec2(0.,ex))-HG(w-vec2(0.,ex)))/(2.*ex);
 vec2 gd=vec2(hx-h,hy-h)/e;float k=1.;vec2 u=(s-OO)/OS;bool dn=u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.;vec4 ol=dn?texture2D(C,u):vec4(0.),on=dn?texture2D(Nn,u):vec4(0.);float rq=floor(floor(on.b*255.+.5)/16.);
 /* salas de pedra: fica o desenho do chão de sempre, com desgaste, terra nas juntas e lajes partidas */
 if(La>.5&&ol.a>.5){float inn=smoothstep(.15,-.25,dO);vec3 oc=ol.rgb;float l=dot(oc,vec3(.3,.59,.11));vec2 px=1./OS;float lx=dot(texture2D(C,u+vec2(px.x*1.5,0.)).rgb,vec3(.3,.59,.11))-dot(texture2D(C,u-vec2(px.x*1.5,0.)).rgb,vec3(.3,.59,.11)),ly=dot(texture2D(C,u+vec2(0.,px.y*1.5)).rgb,vec3(.3,.59,.11))-dot(texture2D(C,u-vec2(0.,px.y*1.5)).rgb,vec3(.3,.59,.11));
  float m=fb(w*.42+sd+20.),n=fb(w*3.1+sd),sj=smoothstep(.50,.68,m+(n-.5)*.34+smoothstep(1.2,.0,-dO)*.16);vec3 a=vo(w*1.1+sd,.95);float cr=smoothstep(.045,.0,a.y)*smoothstep(.42,.6,fb(w*.35+sd+55.));vec3 g=vec3(l);
  vec3 k2=mix(g,oc,.72)*(.74+.42*n)*(.86+.22*a.z)*(1.-cr*.6);float t=sj*.82;c=mix(k2,c,t*inn+(1.-inn));vec2 dl=vec2(lx/1.5+ly*2./1.5,-lx/1.5+ly*2./1.5)*1.6;gd=mix(gd,dl+vec2(n-.5)*.4,inn*(1.-t));ro=mix(ro,mix(rq/15.,.75,.25),inn*(1.-t));}
 /* água e lava: margem irregular, fundo à vista onde é baixa */
 float li=q.y,ag=0.;if(li<.6){float r=li+(fb(w*1.7+sd)-.5)*.42;float hu=smoothstep(.55,.0,r);if(Lv>.5){c=mix(c,c*.45,hu*.8);c+=vec3(.5,.16,.03)*smoothstep(.28,-.02,r)*step(0.,r);if(r<0.&&ol.a>.5){c=ol.rgb;ag=2.;}}else{c*=1.-hu*.45;ro=mix(ro,.2,hu*.8);if(r<0.){float dp=smoothstep(0.,-.75,r);vec3 wa=mix(vec3(dot(Wa,vec3(.33))),Wa,.62)*.62;c=mix(c*.72+wa*.12,wa*(.62+.3*fb(w*.9)),.35+.62*dp);c+=vec3(.16,.18,.17)*smoothstep(-.07,-.01,r)*.7;ag=1.;gd*=.3*(1.-dp);}}}
 if(dn&&rq>14.5&&La<.5&&ag<.5&&U[5]>.6&&ol.a>.5){float l=max(max(ol.r,ol.g),ol.b);if(l>.7){c=ol.rgb*.95;ag=2.;}}
 vec3 N=normalize(vec3(-gd*.62-gg*.9,1.));
 if(M>.5){float r=ag>1.5?1.:ag>.5?0.:clamp(ro,.075,.68+.2);float rn=floor(r*15.+.5);if(ag<.5){if(rn>10.5)rn=rn>13.5?14.:10.;}else rn=ag>1.5?15.:0.;gl_FragColor=vis>.35?vec4(vec3((128.+127.*N.xy)/255.,(rn*16.)/255.),1.):vec4(0.);return;}
 /* sombra do próprio relevo e luz rasante vinda de trás, à esquerda */
 if(ag<1.5){float cv=clamp((h-(hb+hc)*.5)*2.6,-.5,.4),li2=dot(N,normalize(vec3(.08,.74,.62)));c*=(.60+.72*max(0.,li2))*(1.+cv*.9);if(po>0.)c+=vec3(.05,.06,.07)*po;}
 /* contacto com as paredes, e o escuro que cresce para fora */
 float pa=smoothstep(.0,.75,-dO);if(ag<1.5)c*=mix(.52,1.,dO>0.?0.:pa);if(dO<=0.)c*=1.+.42*smoothstep(-.1,-1.1,dO)*(1.-smoothstep(.35,.7,dot(c,vec3(.34))));if(dO>0.)c*=mix(.72,.26,smoothstep(.3,TNOf*.75,dO))*(.85+.3*em.x);
 c=pow(max(c,0.),vec3(1.02));gl_FragColor=vec4(c*vis,vis);}`.replace(/TNOf/g,TNO.toFixed(1));
function tnIni(){if(tnG!==null)return tnG;tnG=false;try{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!g)return false;const f=g.getShaderPrecisionFormat(g.FRAGMENT_SHADER,g.HIGH_FLOAT);if(!f||f.precision<20)return false;
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,TNV));g.attachShader(p,sh(g.FRAGMENT_SHADER,TNF));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  const u={};for(const k of['D','E','C','Nn','S','O','OO','OS','B','M','sd','La','Lv','U','K','Wa'])u[k]=g.getUniformLocation(p,k);c.addEventListener('webglcontextlost',e=>{e.preventDefault();tnG=null});tnG={c,g,p,u,max:Math.min(2048,g.getParameter(g.MAX_VIEWPORT_DIMS)[0],g.getParameter(g.MAX_TEXTURE_SIZE))}}catch(e){console.warn('terreno novo indisponível',e&&e.message);tnG=false}return tnG}
/* distância exata a um conjunto, em casas (Felzenszwalb, linha a linha e coluna a coluna) */
function tnDist(M,W,H){const I=1e9,F=new Float32Array(W*H);for(let i=0;i<W*H;i++)F[i]=M[i]?0:I;const n=Math.max(W,H),f=new Float32Array(n),d=new Float32Array(n),v=new Int32Array(n),z=new Float32Array(n+1);const un=L=>{let k=0;v[0]=0;z[0]=-I;z[1]=I;for(let q=1;q<L;q++){let s=((f[q]+q*q)-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);while(s<=z[k]&&k>0){k--;s=((f[q]+q*q)-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k])}k++;v[k]=q;z[k]=s;z[k+1]=I}k=0;for(let q=0;q<L;q++){while(z[k+1]<q)k++;d[q]=(q-v[k])*(q-v[k])+f[v[k]]}};
 for(let x=0;x<W;x++){for(let y=0;y<H;y++)f[y]=F[y*W+x];un(H);for(let y=0;y<H;y++)F[y*W+x]=d[y]}for(let y=0;y<H;y++){for(let x=0;x<W;x++)f[x]=F[y*W+x];un(W);for(let x=0;x<W;x++)F[y*W+x]=Math.sqrt(d[x])/TNS}return F}
/* campos do mapa: distância à parede, à água, ao caminho; e para que lado cai o terreno lá fora */
function tnCampos(m){const N=m.N;let a=N,b=N,c=0,d=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(m.t[y*N+x]){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}const pad=TNO+3;a-=pad;b-=pad;c+=pad+1;d+=pad+1;const W=(c-a)*TNS,H=(d-b)*TNS,at=(i,j)=>{const x=a+Math.floor(i/TNS),y=b+Math.floor(j/TNS);return x<0||y<0||x>=N||y>=N?0:m.t[y*N+x]};
 const cam=new Uint8Array(W*H),no=new Uint8Array(W*H),li=new Uint8Array(W*H),nl=new Uint8Array(W*H),pt=new Uint8Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const t=at(i,j),k=j*W+i,w=t===FL||t===LQ||t===OB;cam[k]=w?1:0;no[k]=w?0:1;li[k]=t===LQ?1:0;nl[k]=t===LQ?0:1}
 /* o caminho liga as salas pela ordem, em curva */
 const Rm=(m.rooms||[]).filter(r=>r&&r.cx!=null),pe=(x,y)=>{const i=Math.floor((x-a)*TNS),j=Math.floor((y-b)*TNS);if(i>=0&&j>=0&&i<W&&j<H)pt[j*W+i]=1};for(let r=1;r<Rm.length;r++){const p=Rm[r-1],q=Rm[r],L=Math.hypot(q.cx-p.cx,q.cy-p.cy);if(L>34)continue;for(let k=0;k<=L*6;k++){const t=k/(L*6),o=Math.sin(t*3.1416)*(noise(p.cx*3.1+t*L*.33,q.cy*2.7)-.5)*3.4;pe(lerp(p.cx,q.cx,t)+.5+(q.cy-p.cy)/L*o,lerp(p.cy,q.cy,t)+.5-(q.cx-p.cx)/L*o)}}
 const dO=tnDist(cam,W,H),dI=tnDist(no,W,H),lO=tnDist(li,W,H),lI=tnDist(nl,W,H),dP=tnDist(pt,W,H),T=new Uint8Array(W*H*4),E=new Uint8Array(W*H*4),B=v=>Math.round(clamp((v+8)/16,0,1)*255);
 const df=(i,j)=>dO[clamp(j,0,H-1)*W+clamp(i,0,W-1)];const lado=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,gx=df(i+3,j)-df(i-3,j),gy=df(i,j+3)-df(i,j-3),l=Math.hypot(gx,gy)||1;lado[k]=-(gx+gy)/l/1.414}
 /* alisa: senão as cumeadas ficam com vincos */
 for(let p=0;p<2;p++){const r=8;for(let j=0;j<H;j++){let s=0;for(let i=-r;i<=r;i++)s+=lado[j*W+clamp(i,0,W-1)];const o=new Float32Array(W);for(let i=0;i<W;i++){o[i]=s/(2*r+1);s+=lado[j*W+Math.min(W-1,i+r+1)]-lado[j*W+Math.max(0,i-r)]}for(let i=0;i<W;i++)lado[j*W+i]=o[i]}for(let i=0;i<W;i++){let s=0;for(let j=-r;j<=r;j++)s+=lado[clamp(j,0,H-1)*W+i];const o=new Float32Array(H);for(let j=0;j<H;j++){o[j]=s/(2*r+1);s+=lado[Math.min(H-1,j+r+1)*W+i]-lado[Math.max(0,j-r)*W+i]}for(let j=0;j<H;j++)lado[j*W+i]=o[j]}}
 for(let k=0;k<W*H;k++){T[k*4]=B(cam[k]?-dI[k]+.125:dO[k]-.125);T[k*4+1]=B(li[k]?-lI[k]+.125:Math.min(8,lO[k]-.125));T[k*4+2]=B(Math.min(8,dP[k]));T[k*4+3]=255;E[k*4]=clamp(lado[k]*.5+.5,0,1)*255;E[k*4+3]=255}
 return{W,H,T,E,x:a,y:b,w:c-a,h:d-b,dO,lado,at:(x,y)=>{const i=Math.floor((x-a)*TNS),j=Math.floor((y-b)*TNS);return i<0||j<0||i>=W||j>=H?null:j*W+i}}}
/* tempo máximo de pintura (ms). Num aparelho lento fica o terreno clássico, com um aviso; nas Definições pode voltar a ligar-se */
let tnLim=4500;const tnLento=()=>{tnQ=false;try{localStorage.setItem(TNK,'0')}catch(e){}RUW.clear();setTimeout(()=>toast('Terreno clássico','O natural era pesado para este aparelho. Podes ligá-lo nas Definições, em Ecrã'),1500)};
/* pinta cor e normais numa tela maior do que a de sempre */
function tnFaz(m,te){const q=tnIni();if(!q)return te;const{c,g,p,u,max}=q,F=tnCampos(m),P=tnB(m);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let j=0;j<F.H;j+=2)for(let i=0;i<F.W;i+=2)if(F.dO[j*F.W+i]<TNO-1){const X=isoX(F.x+i/TNS,F.y+j/TNS),Y=isoY(F.x+i/TNS,F.y+j/TNS);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
 x0=Math.floor(x0)-8;y0=Math.floor(y0)-60;x1=Math.ceil(x1)+8;y1=Math.ceil(y1)+30;const W=x1-x0,H=y1-y0,tela=()=>{const e=document.createElement('canvas');e.width=W;e.height=H;return e},co=tela(),cx=co.getContext('2d'),no=te.n?tela():null,nx=no&&no.getContext('2d');
 g.useProgram(p);const tx=(i,d,w,h,l)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(w)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,d);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,d);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,l?g.LINEAR:g.NEAREST],[g.TEXTURE_MAG_FILTER,l?g.LINEAR:g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);return t};
 const T=[tx(0,F.T,F.W,F.H,1),tx(1,F.E,F.W,F.H,1),tx(2,te.c,0,0,0),te.n?tx(3,te.n,0,0,0):tx(3,new Uint8Array([128,128,176,255]),1,1,0)];g.uniform1i(u.D,0);g.uniform1i(u.E,1);g.uniform1i(u.C,2);g.uniform1i(u.Nn,3);g.uniform4f(u.B,F.x,F.y,F.w,F.h);g.uniform2f(u.OO,te.ox,te.oy);g.uniform2f(u.OS,te.c.width,te.c.height);
 const r0=m.rooms&&m.rooms[1]||{cx:3,cy:7};g.uniform1f(u.sd,(r0.cx*7+r0.cy*13)%31+(m.b.length*3.7)%11);g.uniform1f(u.La,m.bio.fl==='laje'?1:0);g.uniform1f(u.Lv,m.bio.lava?1:0);g.uniform1fv(u.U,[P.v,P.l,P.p,P.f,P.c,P.g,P.a,P.h]);g.uniform3fv(u.K,P.q.flatMap(z=>hex(z).map(v=>v/255)));g.uniform3fv(u.Wa,hex(m.bio.wa).map(v=>v/255));
 /* aos quadrados, para a placa não ficar presa; se o primeiro pedaço mostrar que ia demorar demais, desiste já */
 const Lq=Math.min(max,512),q0=performance.now();let fe=0;for(let Y=0;Y<H;Y+=Lq)for(let X=0;X<W;X+=Lq){const w=Math.min(Lq,W-X),h=Math.min(Lq,H-Y);if(fe){const t=performance.now()-q0;if(t/fe*W*H>tnLim&&t>250){for(const t of T)g.deleteTexture(t);tnLento();return te}}fe+=w*h;if(c.width!==w||c.height!==h){c.width=w;c.height=h}g.viewport(0,0,w,h);g.uniform2f(u.S,w,h);g.uniform2f(u.O,x0+X,y0+Y);for(const k of no?[0,1]:[0]){g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(u.M,k);g.drawArrays(g.TRIANGLES,0,3);(k?nx:cx).drawImage(c,X,Y);if(fe===w*h&&!k)cx.getImageData(0,0,1,1)}}tnFaz.gl=performance.now()-q0;
 for(const t of T)g.deleteTexture(t);return tnVeste(m,F,P,{c:co,cx,ox:x0,oy:y0,n:no,nx})}
/* o que cresce e o que ficou por ali, com tamanhos e lados diferentes; dentro das salas só coisas rasteiras */
function tnVeste(m,F,P,r){const{cx,nx,ox,oy}=r,N=m.N,C=CEN[m.b]||{},Q=[],poe=(s,x,y,k,f,a=1)=>{const X=isoX(x,y)-ox,Y=isoY(x,y)-oy;for(const[c,i]of[[cx,s.c],[nx,s.n]]){if(!c||!i)continue;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=c===cx?a:1;c.translate(Math.round(X),Math.round(Y));c.scale(f*k,k);c.drawImage(i,-s.ax,-s.ay);c.restore()}};
 const an=(x,y)=>{for(let k=0;k<3.4;k+=.5){const a=Math.floor(x-k),b=Math.floor(y-k);for(const[i,j]of[[a,b],[a-1,b],[a,b-1]])if(i>=0&&j>=0&&i<N&&j<N){const t=m.t[j*N+i];if(t&&t!==WA)return true}}return false};
 for(let y=F.y;y<F.y+F.h;y++)for(let x=F.x;x<F.x+F.w;x++)for(let i=0;i<2;i++){const X=x+hash(x*7+i*31,y*13+5),Y=y+hash(x*11+3,y*5+i*17),k=F.at(X,Y);if(k==null)continue;const d=F.dO[k];if(d<1.35||d>TNO*.8)continue;const ds=noise(X*.35+9,Y*.35+4),h=hash(x*17+i,y*29+i*3);if(h>.16+ds*.42)continue;Q.push([X+Y,X,Y,d,hash(x*3+i,y*19),hash(x*23,y*3+i)])}
 Q.sort((a,b)=>a[0]-b[0]);const wd=m.bio.wall,arv=/arvore|selva|morta/.test(wd);
 for(const[,X,Y,d,a,b]of Q){const tapa=an(X,Y),f=b>.5?1:-1,e=.75+a*.55;let s;if(tapa||!arv&&a<.35){/* areia e neve soltas não pousam no vazio */const cl=(C.mi||[]).filter(k=>!/areiaM|neveM|cinza|corda|peixe/.test(k)&&(!/ossinho|cranio|caco|estrela|papel|moeda|flecha/.test(k)||hash(X*31|0,Y*37|0)<.12)),mi=cl.length?cl[Math.floor(b*cl.length)]:'seixo';s=spr(`mi|${mi}|${Math.floor(a*3)}`,g=>MIU[mi](g,Math.floor(a*3)));poe(s,X,Y,1+a*.5,f);continue}
  s=tpSpr(TPB[wd]?wd:'rocha',arv||a>.62,Math.floor(b*8));if(s){if(arv||m.bio.fl!=='laje'||a>.55)poe(s,X,Y,e,f)}else if(m.bio.fl!=='laje')poe(wallS(m,{k:wd,tall:arv||a>.6?1:0,v:Math.floor(b*6)}),X,Y,e,f)}
 /* o rasteiro das salas volta, com outra variação */
 const mi=C.mi;if(mi)for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(m.t[y*N+x]!==FL)continue;const lg=m.t[y*N+x-1]===WA||m.t[(y-1)*N+x]===WA;for(let i=0;i<2;i++){if(hash(x*17+i*5,y*23+3)>C.dn*(lg?1.7:.6))continue;const X=x+.15+hash(x,y*7+i)*.7,Y=y+.15+hash(x*7+i,y)*.7,v=Math.floor(hash(x*9,y*5+i)*3),k=mi[Math.floor(hash(x*3+i,y*31)*mi.length)];poe(spr(`mi|${k}|${v}`,g=>MIU[k](g,v)),X,Y,.75+hash(x*5,y*3+i)*.6,hash(x,y+i)>.5?1:-1)}}
 try{pgChao(m,cx,ox,oy)}catch(e){}
 /* tudo o que está fora escurece com a distância e acaba em nada */
 const mk=document.createElement('canvas');mk.width=F.W;mk.height=F.H;const kx=mk.getContext('2d'),im=kx.createImageData(F.W,F.H);const pinta=(op,fn)=>{for(let i=0;i<F.W*F.H;i++)im.data[i*4+3]=255*fn(F.dO[i],i);for(let i=0;i<F.W*F.H;i++){im.data[i*4]=im.data[i*4+1]=5;im.data[i*4+2]=8}kx.putImageData(im,0,0);cx.save();cx.imageSmoothingEnabled=true;cx.globalCompositeOperation=op;cx.setTransform(HW/TNS,HH/TNS,-HW/TNS,HH/TNS,isoX(F.x,F.y)-ox,isoY(F.x,F.y)-oy);cx.drawImage(mk,0,0);cx.restore()};
 const es=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};pinta('source-atop',d=>(.16+es(1.2,TNO*.7,d)*.72)*es(.2,1.2,d));pinta('destination-in',d=>1-es(TNO*.45,TNO*.92,d));
 return r}
{const t0=terrain;terrain=function(m){const r=t0(m);if(m.th||!tnOn())return r;try{const t=performance.now(),n=tnFaz(m,r);if(n!==r&&m.ws)for(const w of m.ws)ruWall(m,w);tnFaz.ms=performance.now()-t;return n}catch(e){console.warn('terreno',e);return r}}}
/* opção nas Definições, só neste aparelho; o terreno clássico continua inteiro */
{const h0=grHTML;grHTML=function(){const t=h0(),k='<span>Cenário</span>',c=GR.ru>0&&tnIni();return t.replace(k,()=>`<span>Terreno</span><div class="seg"><button class="${tnQ?'on':''}" data-a="gr" data-k="te" data-v="1">Natural</button><button class="${tnQ?'':'on'}" data-a="gr" data-k="te" data-v="0">Clássico</button></div>`+k)+(tnQ&&!c?`<p style="margin:6px 0 0">${GR.ru?'Este aparelho não consegue mostrar o terreno natural.':'Com o Cenário em Simples, o terreno é sempre o clássico.'}</p>`:'')};
 const p0=grPoe;grPoe=function(k,v){if(k!=='te')return p0(k,v);tnQ=!!+v;try{localStorage.setItem(TNK,tnQ?'1':'0')}catch(e){}RUW.clear();if(HD&&HD.vila)goHome();HD=null;goHome()}}
