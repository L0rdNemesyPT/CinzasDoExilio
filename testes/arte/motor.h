/* Forja de ícones: cada peça é um volume (distâncias assinadas), iluminado como numa pintura de estúdio.
   Luz quente de cima à esquerda, contraluz frio à direita, metal que reflete, pedras que refratam, desgaste nas arestas e sujidade nos cantos. */
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct{float x,y,z;}V;
#define I static inline
I V v(float x,float y,float z){V a={x,y,z};return a;}
I V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} I V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);} I V mul(V a,float k){return v(a.x*k,a.y*k,a.z*k);} I V had(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
I float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} I float len(V a){return sqrtf(dot(a,a));} I V nor(V a){return mul(a,1/(len(a)+1e-9f));} I V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
I float cl(float x,float a,float b){return x<a?a:x>b?b:x;} I float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);} I float mi(float a,float b){return a<b?a:b;} I float ma(float a,float b){return a>b?a:b;} I float mx(float a,float b,float t){return a+(b-a)*t;} I V mv3(V a,V b,float t){return add(mul(a,1-t),mul(b,t));}
I float l2(float a,float b){return sqrtf(a*a+b*b);} I float smin(float a,float b,float k){float h=ma(k-fabsf(a-b),0)/k;return mi(a,b)-h*h*k*.25f;} I float smax(float a,float b,float k){return -smin(-a,-b,k);}
I V rx(V p,float a){float c=cosf(a),s=sinf(a);return v(p.x,c*p.y-s*p.z,s*p.y+c*p.z);} I V ry(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);} I V rz(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
I float h3(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u*31u;h=(h^(h>>13))*1274126177u;return((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(V p){int i=floorf(p.x),j=floorf(p.y),k=floorf(p.z);float a=p.x-i,b=p.y-j,c=p.z-k;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
 return mx(mx(mx(h3(i,j,k),h3(i+1,j,k),a),mx(h3(i,j+1,k),h3(i+1,j+1,k),a),b),mx(mx(h3(i,j,k+1),h3(i+1,j,k+1),a),mx(h3(i,j+1,k+1),h3(i+1,j+1,k+1),a),b),c);}
static float fb(V p,int o){float s=0,a=.5f;for(int i=0;i<o;i++){s+=a*ns(p);p=add(mul(p,2.03f),v(7.1f,3.7f,9.2f));a*=.5f;}return s;}
/* formas */
I float sph(V p,float r){return len(p)-r;} I float ell(V p,V r){float a=len(v(p.x/r.x,p.y/r.y,p.z/r.z)),b=len(v(p.x/(r.x*r.x),p.y/(r.y*r.y),p.z/(r.z*r.z)));return b<1e-6f?-mi(r.x,mi(r.y,r.z)):a*(a-1)/b;}
I float box(V p,V b,float r){V q=v(fabsf(p.x)-b.x+r,fabsf(p.y)-b.y+r,fabsf(p.z)-b.z+r);return len(v(ma(q.x,0),ma(q.y,0),ma(q.z,0)))+mi(ma(q.x,ma(q.y,q.z)),0)-r;}
I float cap(V p,V a,V b,float r0,float r1){V d=sub(b,a),q=sub(p,a);float t=cl(dot(q,d)/dot(d,d),0,1);return len(sub(q,mul(d,t)))-mx(r0,r1,t);}
I float cyl(V p,float r,float h,float k){float a=l2(p.x,p.z)-r+k,b=fabsf(p.y)-h+k;return mi(ma(a,b),0)+l2(ma(a,0),ma(b,0))-k;}
I float tor(V p,float R,float r){return l2(l2(p.x,p.z)-R,p.y)-r;} I float torz(V p,float R,float r){return l2(l2(p.x,p.y)-R,p.z)-r;}
I float tubo(V p,const V*q,int n,const float*r){float d=1e9f;for(int i=0;i<n-1;i++)d=smin(d,cap(p,q[i],q[i+1],r[i],r[i+1]),.02f);return d;}
I float pol(float x,float y,const float*q,int n){float d=1e9f,s=1;for(int i=0,j=n-1;i<n;j=i++){float a=q[i*2],b=q[i*2+1],c=q[j*2],e=q[j*2+1],X=c-a,Y=e-b,u=x-a,w=y-b,t=cl((u*X+w*Y)/(X*X+Y*Y),0,1),f=u-X*t,g=w-Y*t;d=mi(d,f*f+g*g);int c1=y>=b,c2=y<e,c3=X*w>Y*u;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s;}return s*sqrtf(d);}
I float ext(float d2,float z,float h,float k){float a=d2+k,b=fabsf(z)-h+k;return mi(ma(a,b),0)+l2(ma(a,0),ma(b,0))-k;}
I V rep(V p,int n){float a=atan2f(p.x,p.z),s=6.28318f/n,k=roundf(a/s)*s,r=l2(p.x,p.z);return v(r*sinf(a-k),p.y,r*cosf(a-k));}
I V repz(V p,int n){float a=atan2f(p.x,p.y),s=6.28318f/n,k=roundf(a/s)*s,r=l2(p.x,p.y);return v(r*sinf(a-k),r*cosf(a-k),p.z);}
/* materiais */
enum{ACO,FERRO,BRONZE,OURO,PRATA,COURO,COURO2,PANO,MADEIRA,OSSO,PEDRA,PAPEL,ESCURO,GEMA,GEMA2,LIQ,LUZ,CORTICA,CERA,FOLHA,PENA,JADE,NMAT};
enum{T0,TMET,TCOU,TPAN,TMAD,TPED,TPAP,TFER};
typedef struct{V c;float me,ro;int t;float em;}Mat;
static Mat MT[NMAT];static void mats(void){Mat m[NMAT]={
 [ACO]={{.40,.42,.46},1,.27,TMET,0},[FERRO]={{.17,.18,.205},1,.40,TFER,0},[BRONZE]={{.37,.205,.10},1,.34,TMET,0},[OURO]={{.74,.40,.125},1,.27,TMET,0},[PRATA]={{.62,.64,.69},1,.22,TMET,0},
 [COURO]={{.105,.052,.030},0,.52,TCOU,0},[COURO2]={{.075,.05,.045},0,.48,TCOU,0},[PANO]={{.20,.02,.026},0,.85,TPAN,0},[MADEIRA]={{.135,.070,.035},0,.6,TMAD,0},[OSSO]={{.50,.41,.28},0,.5,TPED,0},[PEDRA]={{.19,.19,.21},0,.8,TPED,0},[PAPEL]={{.46,.33,.18},0,.85,TPAP,0},
 [ESCURO]={{.012,.01,.014},0,.9,T0,0},[GEMA]={{.9,.06,.08},0,.05,T0,0},[GEMA2]={{.1,.4,.95},0,.05,T0,0},[LIQ]={{.8,.03,.04},0,.2,T0,.5},[LUZ]={{1,.55,.15},0,.5,T0,2.4},[CORTICA]={{.22,.13,.07},0,.85,TPED,0},[CERA]={{.24,.012,.016},0,.35,T0,0},[FOLHA]={{.05,.13,.03},0,.6,TPAN,0},[PENA]={{.35,.33,.30},0,.7,TPAN,0},[JADE]={{.05,.26,.14},0,.18,T0,0}};memcpy(MT,m,sizeof m);}
static float D;static int M;
#pragma omp threadprivate(D,M)
static float Ts;static float VE;static V VEc;static float Em;
static int VEm;
#pragma omp threadprivate(Em,VEm)
static int DET=1;
I void U(float d,int m){if(d<D){D=d;M=m;}}
I void Us(float d,int m,float k){float o=D;if(d<D)M=m;D=smin(o,d,k);}
typedef void(*Cena)(V);static Cena cena,vidro;
I float mp(V p){D=1e9f;M=0;cena(p);return D;} I float mg(V p){D=1e9f;M=0;vidro(p);return D;}
/* rebites, filigrana e runas */
I float espiral(float x,float y,float s){float r=l2(x,y)/s+1e-4f,a=atan2f(y,x);float k=logf(r)*2.6f-a;k=k/6.28318f;k-=roundf(k);return r>1.25f?(r-1.1f)*s*.6f:(fabsf(k)*r*1.6f-.12f*r)*s;}
static const signed char RUN[8][12]={{0,-9,0,9,0,-3,5,-8,0,3,5,-2},{-4,-9,-4,9,-4,-9,4,-3,4,-3,-4,2},{-4,-9,4,9,4,-9,-4,9,0,-9,0,9},{0,-9,0,9,-5,-4,0,-9,5,-4,0,-9},{-4,-9,-4,9,4,-9,4,9,-4,-3,4,3},{-3,-9,4,0,4,0,-3,9,-3,-9,-3,9},{0,-9,5,0,5,0,0,9,0,9,-5,0},{0,-9,0,9,-5,-2,5,-6,-5,5,5,1}};
I float runa(float x,float y,int k,float s){float d=1e9f;for(int i=0;i<3;i++){const signed char*q=RUN[k&7]+i*4;float a=q[0]*s,b=q[1]*s,X=(q[2]-q[0])*s,Y=(q[3]-q[1])*s,u=x-a,w=y-b,t=cl((u*X+w*Y)/(X*X+Y*Y+1e-9f),0,1);d=mi(d,l2(u-X*t,w-Y*t));}return d-s*.75f;}
static V nrm(V p,float e,int g){float(*f)(V)=g?mg:mp;const float k=.5773f;V a=v(k,-k,-k),b=v(-k,-k,k),c=v(-k,k,-k),d=v(k,k,k);return nor(add(add(mul(a,f(add(p,mul(a,e)))),mul(b,f(add(p,mul(b,e))))),add(mul(c,f(add(p,mul(c,e)))),mul(d,f(add(p,mul(d,e)))))));}
/* câmara e luz */
static float Ya,Pi,Ro,Zo;static V Of;static V GLc;static float GLf;
I V aObj(V d){return ry(rx(rz(d,-Ro),-Pi),-Ya);} I V aMun(V d){return rz(rx(ry(d,Ya),Pi),Ro);}
static V KEY,RIM;
static V env(V d,float r){float k=ma(0,dot(d,KEY)),b=mx(90,2.6f,sqrtf(r));V s=mul(v(1.0,.86,.66),powf(k,b)*mx(5.5f,1.25f,sqrtf(r)));
 float w=mx(.05f,.5f,r),t=(d.x-.72f)/w;s=add(s,mul(v(.34,.50,.82),expf(-t*t)*ss(-.6f,.4f,d.y)*mx(1.5f,.55f,r)));
 float t2=(d.x+.62f)/(w*.8f);s=add(s,mul(v(.9,.74,.52),expf(-t2*t2)*ss(-.5f,.6f,d.y)*mx(.8f,.3f,r)));
 float h=.5f+.5f*d.y;s=add(s,mv3(v(.045,.028,.022),v(.075,.085,.12),h));s=add(s,mul(v(.10,.10,.12),(fb(add(mul(d,3.2f),v(5,5,5)),3)-.4f)*(1-r)));return v(ma(s.x,0),ma(s.y,0),ma(s.z,0));}
static float mar(V o,V d,float tm,int g,int n){float t=0;for(int i=0;i<n;i++){float h=g?mg(add(o,mul(d,t))):mp(add(o,mul(d,t)));if(h<.0008f)return t;t+=h*.72f;if(t>tm)break;}return -1;}
static float somb(V o,V d){float t=.02f,r=1;for(int i=0;i<34;i++){float h=mp(add(o,mul(d,t)));if(h<.0006f)return 0;r=mi(r,11*h/t);t+=cl(h*.8f,.012f,.14f);if(t>2.4f)break;}return cl(r,0,1);}
static float oclu(V p,V n){float s=0,k=1;for(int i=1;i<=6;i++){float h=.022f*i*i*.55f+.008f;s+=(h-mp(add(p,mul(n,h))))*k;k*=.72f;}return cl(1-s*2.1f,0,1);}
static V gemaC(V p,V d,V n,V c,float em){/* luz a saltar dentro da pedra */
 V r=d;float e=1/1.62f,co=-dot(n,d),k=1-e*e*(1-co*co);r=add(mul(d,e),mul(n,e*co-sqrtf(ma(k,0))));V o=add(p,mul(n,-.006f));V out=v(0,0,0);float ab=0;V T=v(1,1,1);
 for(int b=0;b<4;b++){float t=0;for(int i=0;i<46;i++){float h=-mp(add(o,mul(r,t)));if(h<.0009f&&t>.01f)break;t+=ma(h*.85f,.0025f);if(t>2)break;}ab+=t;V q=add(o,mul(r,t)),m=nrm(q,.0012f,0);float ci=dot(m,r),kk=1-1.62f*1.62f*(1-ci*ci);float F=kk<0?1:.12f+.88f*powf(1-ma(ci,0),4);
  T=v(expf(-t*(1-c.x)*4.6f),expf(-t*(1-c.y)*4.6f),expf(-t*(1-c.z)*4.6f));if(b==0){out=add(out,v(0,0,0));}
  V A=v(expf(-ab*(1-c.x)*3.1f),expf(-ab*(1-c.y)*3.1f),expf(-ab*(1-c.z)*3.1f));if(kk>=0){V u=nor(add(mul(r,1.62f),mul(m,-(1.62f*ci-sqrtf(kk)))));out=add(out,mul(had(A,env(aMun(u),.12f)),(1-F)*2.3f));}
  float gl=.5f+.5f*sinf(b*2.1f+q.x*9+q.y*7);{V qq=sub(q,Of);float nu=expf(-dot(qq,qq)*3.0f);out=add(out,mul(had(A,c),.055f*gl+em*.30f*nu*(.35f+1.3f*ss(.35f,.7f,fb(add(mul(q,5),v(b,0,3)),3)))));};r=sub(r,mul(m,2*ci));o=add(q,mul(m,-.006f));}
 {float f0=ma(0,-dot(n,d));out=mul(out,.45f+.65f*f0);}return mul(out,.72f);}
static float B1(V q){return fb(mul(q,5),4);}
static float B2(V q){return fb(mul(q,26),3);}
static float B4(V q){return sinf(q.x*150)*sinf(q.y*150)*.5f+ns(mul(q,9));}
static float B5(V q){return fb(v(q.x*16,q.y*2.2f,q.z*16),4);}
static V cor(V p,V d,V n,int m,float*al){Mat q=MT[m];*al=1;V P=mul(p,Ts);float ed,cv;
 {float e=.028f;ed=cl(1+mp(add(p,mul(n,-e)))/e,0,1);cv=cl(1-mp(add(p,mul(n,.05f)))/.05f,0,1);}
 float b=0,a1=0;V c=q.c;float ro=q.ro,me=q.me;
 /* relevo miúdo de cada material */
 #define BU(f,k){float e=.004f;V g=v(f(add(P,v(e,0,0)))-f(add(P,v(-e,0,0))),f(add(P,v(0,e,0)))-f(add(P,v(0,-e,0))),f(add(P,v(0,0,e)))-f(add(P,v(0,0,-e))));n=nor(add(n,mul(sub(g,mul(n,dot(g,n))),-(k)/(2*e))));}
 float g=fb(mul(P,3.1f),4),f=fb(add(mul(P,13),v(3,1,2)),3);
 if(q.t==TMET||q.t==TFER){float k=q.t==TFER?1.6f:1;BU(B1,.010f*k);BU(B2,.0022f*k);float sc=ss(.80f,.86f,ns(v(P.x*46+P.y*9,P.y*5-P.x*3,P.z*30)))+.8f*ss(.82f,.87f,ns(v(P.x*7+P.y*5,P.y*52-P.x*21,P.z*30)));ro+=.18f*(g-.45f)+.12f*sc;c=mul(c,.74f+.55f*g);/* sujidade nos cantos, metal vivo nas arestas */c=mul(c,1-.72f*cv*(.5f+f));float w=ss(.30f,.75f,ed+(f-.45f)*.9f);c=mv3(c,q.t==TFER?v(.42,.42,.44):add(mul(q.c,1.15f),v(.08,.07,.05)),w*.75f);ro-=.06f*w;c=add(c,mul(c,.35f*sc));if(q.t==TFER){float u=ss(.50f,.66f,g+.35f*(f-.45f))*(1-w);c=mv3(c,v(.20,.085,.035),u*.55f);me=mx(1,.35f,u*.6f);ro+=.3f*u;}}
 else if(q.t==TCOU){BU(B2,.011f);BU(B1,.012f);c=mul(c,.55f+.95f*g);c=mul(c,1-.6f*cv);c=mv3(c,add(mul(q.c,2.3f),v(.03,.02,.01)),ss(.25f,.8f,ed+(f-.45f))*.62f);ro+=.2f*(f-.4f);}
 else if(q.t==TPAN){BU(B4,.0035f);c=mul(c,.6f+.8f*g);c=mul(c,1-.5f*cv);c=mv3(c,mul(q.c,1.8f),ed*.35f);}
 else if(q.t==TMAD){BU(B5,.012f);float w=fb(v(P.x*13,P.y*1.7f,P.z*13),4);c=mul(c,.4f+1.35f*w);c=mul(c,1-.6f*cv);c=mv3(c,mul(q.c,2.1f),ss(.3f,.8f,ed+(f-.45f))*.5f);}
 else if(q.t==TPED){BU(B1,.034f);BU(B2,.012f);c=mul(c,.6f+.85f*g);c=mul(c,1-.65f*cv);c=mv3(c,add(mul(q.c,1.6f),v(.04,.04,.04)),ss(.3f,.85f,ed+(f-.45f))*.55f);}
 else if(q.t==TPAP){BU(B1,.02f);BU(B2,.004f);c=mul(c,.62f+.75f*g);c=mv3(c,v(.20,.10,.04),ss(.25f,.75f,ed*.8f+(f-.4f)));c=mul(c,1-.5f*cv);}
 float vei=0;if(VE>0&&(q.t==TMET||q.t==TFER||q.t==TPED||q.t==TCOU||q.t==TPAN||q.t==TMAD)){float a=fabsf(fb(add(mul(P,3.4f),v(11,4,7)),4)-.46f),b=fabsf(fb(add(mul(P,6.5f),v(2,14,7)),3)-.45f);vei=(ss(.020f*VE,.004f,a)+.5f*ss(.012f*VE,.002f,b))*ss(.38f,.55f,fb(add(mul(P,1.9f),v(1,9,3)),3));c=mul(c,1-.6f*ss(.06f,.0f,a));}
 ro=cl(ro,.05f,.95f);V nw=aMun(n),dw=aMun(d);float ao=oclu(p,n),nk=ma(0,dot(nw,KEY)),sh=nk>0?somb(add(p,mul(n,.012f)),aObj(KEY)):0;
 V r=sub(dw,mul(nw,2*dot(dw,nw)));float fr=powf(1-cl(-dot(nw,dw),0,1),5);
 if(m==GEMA||m==GEMA2){V in=gemaC(p,d,n,c,q.em);V rf=mul(env(r,.03f),.07f+.93f*fr);return add(in,rf);}
 V F0=mv3(v(.045,.045,.045),c,me),F=add(F0,mul(sub(v(1,1,1),F0),fr*(1-ro)*.9f));float so=mx(ao,1,.12f)*mx(.42f,1,sh*.6f+.4f*ao);V sp=mul(had(F,env(r,ro)),so*(me>.5f?1.55f:1.0f));
 float wr=ma(0,(dot(nw,RIM)+.15f)/1.15f);V di=mul(v(1.32,1.12,.86),nk*sh*1.55f);di=add(di,mul(v(.24,.36,.62),wr*1.05f*ao));di=add(di,mul(mv3(v(.10,.07,.055),v(.16,.18,.24),.5f+.5f*nw.y),ao*.85f));V o=add(mul(had(c,di),(1-me)*.92f),sp);if(me>.5f)o=add(o,mul(had(c,di),.16f));
 if(m==LIQ){/* fundo escuro, coração aceso, fios de luz a rodopiar */float f0=ma(0,-dot(n,d));float a=atan2f(p.z,p.x);float s1=fb(v(p.x*5+2*fb(mul(p,3),3)*2,p.y*7-a*.6f,p.z*5),4),fi=ss(.50f,.68f,s1),be=ss(.03f,.0f,fabsf(s1-.5f));float co=powf(f0,1.5f);float al=ss(-.85f,-.05f,p.y);V o2=mul(q.c,(.10f+.62f*co*(.5f+.6f*al))*1.35f);o2=add(o2,mul(add(q.c,v(.12,.12,.12)),(.75f*fi+.55f*be)*co*.75f));o2=add(o2,mul(sp,.6f));return o2;}
 if(m==LUZ){float fl=ss(.28f,.68f,fb(add(mul(P,5),v(1,2,3)),4)),f0=ma(0,-dot(n,d));o=add(mul(o,.12f),mul(q.c,(.40f+.95f*fl)*(.45f+.75f*f0)));o=add(o,mul(v(1,.95f,.88f),.20f*fl*fl*f0));}
 if(vei>0){o=add(o,mul(VEc,vei*1.15f));if(vei>.35f)VEm=1;}
 /* a luz da pedra ou do líquido bate no que está à volta */
 if(GLf>0){V g2=sub(Of,p);float dd=dot(g2,g2);o=add(o,mul(had(add(c,v(.05,.05,.05)),GLc),GLf*ma(0,.35f+.65f*dot(n,nor(g2)))/(.12f+dd*5)*ao));}
 return o;}
static float aces(float x){x*=1.0f;return cl((x*(2.51f*x+.03f))/(x*(2.43f*x+.59f)+.14f),0,1);}
static float SX=0,SY=0;static float*GBF=0;static V albP;
#pragma omp threadprivate(albP)

static int px(int S,int i,int j,unsigned char*o,unsigned char*le){Em=0;VEm=0;float x=(2*(i+.5f)/S-1)*1.12f/Zo,y=(1-2*(j+.5f)/S)*1.12f/Zo;x+=SX;y+=SY;V ow=v(SX+(x-SX)*.62f,SY+(y-SY)*.62f,5),tw=v(x,y,0),dw=nor(sub(tw,ow));V O=aObj(ow),d=aObj(dw);float t0=2.6f;O=add(O,mul(d,t0));
 float tg=vidro?mar(O,d,5,1,150):-1,t=mar(O,d,5,0,170);V c=v(0,0,0);float a=0;
 if(tg>=0&&(t<0||tg<t)){V p=add(O,mul(d,tg)),n=nrm(p,.0015f,1);V nw=aMun(n),dq=aMun(d);float fr=.04f+.96f*powf(1-cl(-dot(nw,dq),0,1),4);V r=sub(dq,mul(nw,2*dot(dq,nw)));V rf=mul(env(r,.06f),fr*1.25f+.035f);V d2=nor(add(d,mul(n,-.10f)));float t2=mar(p,d2,4,0,150);V c2=v(0,0,0);float a2=0;if(t2>=0){V q=add(p,mul(d2,t2));V m=nrm(q,.0015f,0);mp(q);int mm=M;c2=cor(q,d2,m,mm,&a2);if(mm==LIQ)Em=.22f;}
  float ba=cl(.16f+fr*.7f,0,1);V tin=v(.09,.12,.13);c=add(add(mul(c2,a2*(1-fr*.6f)),mul(tin,(1-a2)*ba*.6f)),rf);a=ma(a2,cl(ba+(rf.x+rf.y+rf.z)*.5f,0,1));}
 else if(t>=0){V p=add(O,mul(d,t)),n=nrm(p,.0014f,0);mp(p);{int mm=M;if(GBF){float*g=GBF+(j*S+i)*8;V nw=aMun(n);V nl=aMun(nrm(p,.012f,0));g[0]=nl.x;g[1]=nl.y;g[2]=nl.z;g[3]=t;g[4]=mm+1;float oc=oclu(p,n);float nk=ma(0,dot(nw,KEY));g[5]=nk>0?somb(add(p,mul(n,.012f)),aObj(KEY)):0;g[6]=oc;g[7]=fb(mul(p,4.f),4);}c=cor(p,d,n,mm,&a);if(mm==LUZ||VEm)Em=1;else if(mm==GEMA||mm==GEMA2)Em=.16f*MT[mm].em;}}
 {float q=mx(.62f,1.12f,cl(((y-SY)-(x-SX)*.45f)*.42f*Zo+.5f,0,1));c=mul(c,q);float l=dot(c,v(.3,.59,.11));c=mv3(v(l,l,l),c,1.12f);c=v(ma(c.x,0),ma(c.y,0),ma(c.z,0));}
 float R=aces(c.x),G=aces(c.y),B=aces(c.z);o[0]=255*powf(R,.4545f)+.5f;o[1]=255*powf(G,.4545f)+.5f;o[2]=255*powf(B,.4545f)+.5f;o[3]=255*a+.5f;*le=255*Em;return 0;}
