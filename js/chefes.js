'use strict';
/* ===== GOLPES PRÓPRIOS DOS CHEFES =====
   Cada chefe tem dois golpes só dele, com nome e aviso no chão, além dos comuns (BOSS[k].mv).
   Avisos (G.tg): c círculo · l faixa · a anel (dentro de r0 não acerta) · s leque (ângulo a, abertura hw).
   Poças (G.hz) ficam no chão e queimam quem lá está. Num golpe, K traz tudo o que é preciso. */
const angD=(a,b)=>{let d=(a-b)%6.28318;if(d>3.14159)d-=6.28318;if(d<-3.14159)d+=6.28318;return Math.abs(d)};
/* o ponto x,y (com folga p) está dentro do aviso g? */
function tgIn(g,x,y,p=0){const X=x-g.x,Y=y-g.y;if(g.k==='c')return X*X+Y*Y<(g.r+p)*(g.r+p);if(g.k==='l'){const c=Math.cos(g.a),s=Math.sin(g.a),u=X*c+Y*s;return u>-.2-p&&u<g.len+p&&Math.abs(Y*c-X*s)<g.w+p}const d=Math.hypot(X,Y);if(g.k==='a')return d>g.r0-p&&d<g.r+p;return d<g.r+p&&(d<.25+p||angD(Math.atan2(Y,X),g.a)<g.hw+p/Math.max(.6,d))}
/* saída mais curta para fora de todos os avisos e poças */
function saida(h){let b=null;const L=G.tg.filter(g=>g.t>=.22&&g.dl-g.t<1.15);for(let i=0;i<16;i++){const a=i*.3927,X=Math.cos(a),Y=Math.sin(a);for(let d=.5;d<=4.5;d+=.5){const x=h.x+X*d,y=h.y+Y*d;if(!walk(x,y))break;let v=d;for(const g of L)if(tgIn(g,x,y,.32))v+=g.dl-g.t<.8?7:3;for(const z of G.hz)if(Math.hypot(x-z.x,y-z.y)<z.r+.25)v+=2;if(G.cn&&cnMau(x,y))v+=2.5;if(!b||v<b.v)b={v,X,Y,d}}}return b}
function poca(x,y,r,dur,dps,el){if(!walk(x,y))return;if(G.hz.length>=14)G.hz.shift();G.hz.push({x,y,r,dur,dps,el,t:0,nx:.35})}
function hzStep(dt){const h=G.h;for(const z of G.hz){z.t+=dt;z.nx-=dt;if(z.nx<=0){z.nx=.5;if(!G.over&&Math.hypot(h.x-z.x,h.y-z.y)<z.r+.05)hurtHero(z.dps*.5,z.el,{dot:1,area:1})}}if(G.hz.length)G.hz=G.hz.filter(z=>z.t<z.dur&&!G.bossDead)}
function puxa(e,h,m=1.3){for(let i=0;i<40;i++){const d=Math.hypot(e.x-h.x,e.y-h.y);if(d<=m)break;const X=h.x+(e.x-h.x)/d*.15,Y=h.y+(e.y-h.y)/d*.15;if(!walk(X,Y))break;h.x=X;h.y=Y}h.roll=null;unstick(h)}
/* som do aviso, conforme a forma; quando saem muitos ao mesmo tempo ouve-se só o primeiro */
const AVS={c:'avC',l:'avL',a:'avA',s:'avS'};function avisa(e,k){if((e.avT||-9)>G.t-.32||!AVS[k])return;e.avT=G.t;say(AVS[k])}
/* ferramentas de um golpe */
function mkK(e){const h=G.h,D=e.dm,rg=e.hp<e.mhp*.45,put=(o,dl,m,x)=>{const g=Object.assign({t:0,dl,dm:D*m,el:e.el,src:e,sg:1},o,x);G.tg.push(g);avisa(e,o.k);return g},K={e,h,D,rg,a:Math.atan2(h.y-e.y,h.x-e.x),
 C:(x,y,r,dl,m,o)=>put({k:'c',x,y,r},dl,m,o),L:(x,y,a,len,w,dl,m,o)=>put({k:'l',x,y,a,len,w},dl,m,o),A:(x,y,r0,r,dl,m,o)=>put({k:'a',x,y,r0,r},dl,m,o),S:(x,y,a,hw,r,dl,m,o)=>put({k:'s',x,y,a,hw,r},dl,m,o),
 w:(t,f)=>e.q.push({t,f}),P:(x,y,r=1,dur=4,m=.55)=>poca(x,y,r,dur,D*m,e.el),mira:()=>{K.a=Math.atan2(h.y-e.y,h.x-e.x);e.dir=dirOf(h.x-e.x,h.y-e.y);return K.a},
 vai:(x,y)=>{fxp({k:'onda',x:e.x,y:e.y,r:.9,c:ELC[e.el],d:.35});if(walk(x,y)){e.x=x;e.y=y}unstick(e);fxp({k:'onda',x:e.x,y:e.y,r:1.1,c:ELC[e.el],d:.35})},
 tiros:(x,y,n,m=.7,a0=0)=>{for(let i=0;i<n;i++){const a=a0+i*6.283/n;G.pr.push({x:x+Math.cos(a)*.2,y:y+Math.sin(a)*.2,z:.5,dx:Math.cos(a),dy:Math.sin(a),v:4.6,l:1.5,foe:e,dm:D*m,el:e.el,k:PJE[e.el]})}},
 cria:(k,n,x,y)=>{let c=G.mobs.filter(q=>q.add&&!q.dead).length;for(let i=0;i<n&&c<8;i++,c++){const q=rnd(0,6.28),X=x+Math.cos(q)*.6,Y=y+Math.sin(q)*.6;if(!walk(X,Y))continue;const m=mkMob(k,X,Y,0,e.room,{aw:1});m.add=1;m.mhp*=.55;m.hp=m.mhp;fxp({k:'onda',x:X,y:Y,r:.8,c:'#c57aff',d:.4})}},
 /* n golpes seguidos: corre atrás do herói */
 corre:(n,o={})=>{const cd=o.cd||.78;for(let i=0;i<n;i++)K.w(i*cd,()=>{const a=K.mira(),len=Math.min(7.5,Math.hypot(h.x-e.x,h.y-e.y)+1.1);e.atkT=.8;K.L(e.x,e.y,a,len,o.lw||.7,o.dl||.62,o.m||1.7,{dash:1,fn:o.fn})});return n*cd+.35},
 segue:(n,cd,r,dl,m,o)=>{for(let i=0;i<n;i++)K.w(i*cd,()=>K.C(h.x,h.y,r,dl,m,o));return n*cd+dl*.6},
 perto:(r)=>{for(let i=0;i<20;i++){const q=rnd(0,6.28),d=Math.sqrt(Math.random())*r,x=h.x+Math.cos(q)*d,y=h.y+Math.sin(q)*d;if(walk(x,y))return[x,y]}return[h.x,h.y]}};return K}
const cs=Math.cos,sn=Math.sin;
/* faixas paralelas ao ângulo a, centradas em x,y: L = [[desvio, atraso]…] */
const faixas=(K,x,y,a,len,w,m,L)=>{for(const[o,dl]of L)K.L(x-cs(a)*len/2-sn(a)*o,y-sn(a)*len/2+cs(a)*o,a,len,w,dl,m)};
const raios=(K,n,a0,len,w,dl,m,o)=>{for(let i=0;i<n;i++)K.L(K.e.x,K.e.y,a0+i*6.283/n,len,w,dl,m,o)};
const SIG={
 mare:['Maré Morta',K=>{const{e,a}=K;for(let i=0;i<(K.rg?4:3);i++){const d=1.3+i*1.6;K.L(e.x+cs(a)*d-sn(a)*-5,e.y+sn(a)*d+cs(a)*-5,a+1.571,10,.68,.95+i*.42,1.7)}return 1.9}],
 ancora:['Âncora',K=>{const{e,h}=K;K.L(e.x,e.y,K.a,7,.42,.85,1.1,{fn:(g,ok)=>{if(ok)puxa(e,h);K.C(e.x,e.y,2.3,1,1.8)}});return 1.9}],
 cacada:['Caçada',K=>K.corre(K.rg?4:3)],
 uivo:['Uivo da Alcateia',K=>{const{e}=K;K.A(e.x,e.y,1.6,4.7,1.2,1.7);for(const q of near(e.x,e.y,9))if(q!==e)q.fur=5;K.cria(e.ad,K.rg?3:2,e.x,e.y);return 1.3}],
 cemiterio:['Cemitério',K=>{const{e,a}=K;for(const o of K.rg?[-.9,-.45,0,.45,.9]:[-.55,0,.55])for(let j=0;j<5;j++)K.C(e.x+cs(a+o)*(1.2+j*1.25),e.y+sn(a+o)*(1.2+j*1.25),.72,.75+j*.2,1.6);return 1.5}],
 muralhaO:['Muralha de Ossos',K=>{const{e}=K;K.A(e.x,e.y,1.9,5.2,1.35,1.9);K.C(e.x,e.y,1.9,2.25,1.9);return 2.2}],
 sombra:['Passo de Sombra',K=>{const{e,h}=K,n=K.rg?4:3;for(let i=0;i<n;i++)K.w(i*.85,()=>{const q=rnd(0,6.28);K.vai(h.x+cs(q)*1.4,h.y+sn(q)*1.4);e.atkT=.7;K.S(e.x,e.y,K.mira(),.8,2.7,.62,1.6)});return n*.85}],
 sangue:['Chuva de Sangue',K=>K.segue(K.rg?7:5,.34,1.05,.8,1.3,{fn:g=>K.P(g.x,g.y,.75,2.2,.3)})],
 ferrao:['Ferroadas',K=>{const{e}=K,n=K.rg?5:3;for(let i=0;i<n;i++)K.w(i*.38,()=>{const a=K.mira();e.atkT=.5;K.L(e.x,e.y,a,6.5,.36,.58,1.4,{fn:g=>K.P(g.x+cs(a)*3.4,g.y+sn(a)*3.4,.9,3.5)})});return n*.38+.5}],
 areiaF:['Debaixo da Areia',K=>{const{h}=K,x=h.x,y=h.y;K.C(x,y,1.9,1.15,2.1,{fn:()=>K.vai(x,y)});for(let i=0;i<7;i++)K.C(x+cs(i*.898)*2.9,y+sn(i*.898)*2.9,.95,1.8,1.5);return 1.9}],
 terramoto:['Terramoto',K=>{const{e}=K;K.C(e.x,e.y,1.7,.85,1.9);K.A(e.x,e.y,1.7,3.3,1.35,1.8);K.A(e.x,e.y,3.3,5.1,1.85,1.7);return 1.9}],
 enxofre:['Chaminés de Enxofre',K=>{for(let i=0;i<(K.rg?8:5);i++){const[x,y]=i?K.perto(3.6):[K.h.x,K.h.y];K.C(x,y,1.05,.95+i*.08,1.5,{fn:()=>K.P(x,y,1,5)})}return 1.3}],
 olhoSol:['Olho do Sol',K=>{const s=Math.random()<.5?1:-1;for(let i=0;i<3;i++)raios(K,K.rg?5:4,K.a+.4+i*.42*s,6.5,.42,.95+i*.5,1.6);return 2}],
 tempestade:['Tempestade de Areia',K=>{const{e,a}=K,s=Math.random()<.5?1:-1,n=K.rg?18:13;for(let i=0;i<n;i++){const q=a+i*.72*s,d=.9+i*.27;K.C(e.x+cs(q)*d,e.y+sn(q)*d,.95,.7+i*.1,1.5)}return 1.7}],
 cega:['Investida Cega',K=>K.corre(3,{lw:.8,cd:.95,dl:.7,fn:g=>K.C(K.e.x,K.e.y,1.8,.55,1.5)})],
 labirinto:['Labirinto',K=>{const{h}=K,L=[-1.9,0,1.9].map((o,i)=>[o+rnd(-.25,.25),1.15+(i===1?0:.2)]);faixas(K,h.x,h.y,0,9,.4,1.7,L);faixas(K,h.x,h.y,1.571,9,.4,1.7,L.map(q=>[q[0],q[1]+.35]));return 1.6}],
 caldeirao:['Caldeirão Virado',K=>{const{h}=K,x=h.x,y=h.y;K.C(x,y,2.2,1.15,1.7,{fn:()=>{K.P(x,y,2.05,6,.5);K.cria('sapo',K.rg?2:1,x,y)}});return 1.2}],
 bolhas:['Bolhas do Lodo',K=>{const{e,a}=K;for(let i=0;i<(K.rg?10:7);i++){const q=a+(i%2?1:-1)*(i>>1)*.34,d=2+(i%3)*1.2;K.C(e.x+cs(q)*d,e.y+sn(q)*d,.95,.8+i*.12,1.4,{fn:g=>K.P(g.x,g.y,.8,3.5)})}return 1.6}],
 totens:['Quatro Totens',K=>{const{h}=K,x=h.x,y=h.y,r=2.5;for(let i=0;i<4;i++){const q=i*1.571+.785,X=x+cs(q)*r,Y=y+sn(q)*r;K.C(X,Y,.7,1,1.5);K.L(X,Y,q+2.356,r*1.414,.36,1,1.6);if(i<2)K.L(X,Y,q+3.1416,r*2,.4,1.75,1.8)}return 1.7}],
 cadeia:['Cadeia de Raios',K=>K.segue(K.rg?9:6,.27,.95,.68,1.35)],
 teia:['Teia',K=>{const{e,a}=K;raios(K,8,a,6,.3,.95,1.5);K.A(e.x,e.y,2.5,3.2,.95,1.4);K.w(.55,()=>{raios(K,8,a+.393,6,.3,1.15,1.5);K.A(e.x,e.y,4.1,4.9,1.15,1.4)});return 1.9}],
 ninhada:['Ninhada',K=>{const{h}=K;for(let i=0;i<(K.rg?6:4);i++){const[x,y]=K.perto(3);K.C(x,y,.95,1.1+i*.1,1.4,{fn:()=>K.cria('aranha',1,x,y)})}return 1.2}],
 eclipseT:['Eclipse Total',K=>{const{e}=K,f=Math.random()<.5;K[f?'C':'A'](e.x,e.y,...(f?[2.6,1.35,2]:[2.6,7,1.35,2]));K[f?'A':'C'](e.x,e.y,...(f?[2.6,7,2.25,2]:[2.6,2.25,2]));return 2.2}],
 estrelas:['Sete Estrelas',K=>{const{h}=K,x=h.x,y=h.y,q=rnd(0,6);for(let i=0;i<7;i++)K.C(x+cs(q+i*.898)*2.3,y+sn(q+i*.898)*2.3,.9,.85+i*.12,1.5);K.C(x,y,1.45,2,2);return 1.8}],
 avalanche:['Avalanche',K=>{const{e,a,h}=K,x=(e.x+h.x)/2,y=(e.y+h.y)/2;faixas(K,x,y,a,10,.7,1.8,[-3,-1.5,0,1.5,3].map((o,i)=>[o,i%2?1.95:1.15]));return 1.9}],
 glacial:['Passada Glacial',K=>{const{e,a}=K;K.S(e.x,e.y,a,1.05,4.8,1,1.9);K.S(e.x,e.y,a+3.1416,1.05,4.8,1.65,1.9);if(K.rg)K.S(e.x,e.y,a,1.05,4.8,2.3,1.9);return K.rg?2.3:1.7}],
 cavalaria:['Carga de Cavalaria',K=>{const{h,a}=K;faixas(K,h.x,h.y,a+1.571,10,.5,1.6,[-2,-.67,.67,2].map((o,i)=>[o,.9+i*.32]));return 1.7}],
 bandeira:['Erguer o Estandarte',K=>{const{e}=K;K.C(e.x,e.y,1.7,.9,1.7);raios(K,4,.785,6,.42,1.45,1.6);K.cria(e.ad,K.rg?3:2,e.x,e.y);return 1.5}],
 sopro:['Sopro em Varrimento',K=>{const{e,a}=K,s=Math.random()<.5?1:-1;for(let i=0;i<4;i++){const q=a+(i-1.5)*.62*s;K.S(e.x,e.y,q,.31,6.2,.95+i*.3,1.7,{fn:()=>K.P(e.x+cs(q)*3.2,e.y+sn(q)*3.2,1,3.5)})}return 2}],
 rasante:['Voo Rasante',K=>{const{e,a}=K,x=e.x,y=e.y;K.L(x,y,a,8,1,1.05,2.1,{dash:1,fn:()=>{for(let i=0;i<4;i++)K.P(x+cs(a)*(1.2+i*1.7),y+sn(a)*(1.2+i*1.7),.9,4)}});return 1.2}],
 fimMundo:['Fim do Mundo',K=>{const{e}=K,R=[[0,1.7],[1.7,3.3],[3.3,5.2]],p=(i,dl)=>i?K.A(e.x,e.y,R[i][0],R[i][1],dl,1.7):K.C(e.x,e.y,1.7,dl,1.7);[0,1,2].forEach((i,j)=>p(i,.9+j*.45));K.w(1.45,()=>[2,1,0].forEach((i,j)=>p(i,.8+j*.45)));return 2.9}],
 rasto:['Rasto de Cinza',K=>K.corre(K.rg?3:2,{lw:.85,cd:.95,dl:.72,m:1.9,fn:g=>{for(let d=1;d<g.len;d+=1.6)K.P(g.x+cs(g.a)*d,g.y+sn(g.a)*d,.8,3.5)}})],
 julgamento:['Julgamento',K=>{const{e,a}=K;K.S(e.x,e.y,a,1.5,5.6,1.15,1.9);K.S(e.x,e.y,a+3.1416,1.5,5.6,1.95,1.9);return 1.95}],
 lancas:['Círculo de Lanças',K=>{const{e}=K;K.A(e.x,e.y,1.8,4.4,1.2,1.8);return 1.3}],
 horizonte:['Horizonte de Eventos',K=>{const{e,h}=K;for(let i=0;i<14;i++)K.w(i*.07,()=>{const d=Math.hypot(e.x-h.x,e.y-h.y);if(d>1.2&&!h.roll){const X=h.x+(e.x-h.x)/d*.16,Y=h.y+(e.y-h.y)/d*.16;if(walk(X,Y)){h.x=X;h.y=Y}}if(i%4===0)fxp({k:'onda',x:e.x,y:e.y,r:3.2,c:'#b060ff',d:.4})});K.C(e.x,e.y,3,2,2.4);return 2}],
 fendas:['Fendas',K=>{for(let i=0;i<(K.rg?8:6);i++){const[x,y]=K.perto(1.8),a=rnd(0,3.14);K.L(x-cs(a)*4,y-sn(a)*4,a,8,.36,.9+i*.13,1.6)}return 1.7}],
 bordada:['Bordada',K=>{const{h,a}=K;for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){const u=(j-1)*1.7,v=i*1.6+(j%2)*.8-.4;K.C(h.x+cs(a)*u-sn(a)*v,h.y+sn(a)*u+cs(a)*v,.8,.85+j*.45,1.6)}return 1.8}],
 polvora:['Barris de Pólvora',K=>{for(let i=0;i<(K.rg?6:4);i++){const[x,y]=i?K.perto(3.2):[K.h.x,K.h.y];K.C(x,y,1.35,1+i*.22,1.7,{fn:()=>K.P(x,y,1.1,4)})}return 1.7}],
 estilhaco:['Estilhaço',K=>{for(let i=0;i<(K.rg?4:3);i++){const[x,y]=i?K.perto(3.2):[K.h.x,K.h.y];K.C(x,y,1.05,.95+i*.25,1.5,{fn:()=>K.tiros(x,y,6,.6,i*.4)})}return 1.6}],
 espelhos:['Sala de Espelhos',K=>{const{h}=K,f=(q,n)=>{for(let i=0;i<n;i++){const b=q+i*6.283/n;K.L(h.x+cs(b)*3.8,h.y+sn(b)*3.8,b+3.1416,7.6,.33,.95,1.5)}};f(rnd(0,6),3);K.w(.75,()=>f(rnd(0,6),K.rg?5:3));return 1.8}],
 machados:['Dois Machados',K=>{const{e,a}=K,s=Math.random()<.5?1:-1;K.S(e.x,e.y,a-.8*s,.82,4.2,.9,1.7);K.S(e.x,e.y,a+.8*s,.82,4.2,1.4,1.7);K.C(e.x,e.y,2,2,1.9);return 2}],
 cova:['Cova Aberta',K=>{for(let i=0;i<3;i++){const[x,y]=i?K.perto(3):[K.h.x,K.h.y];K.C(x,y,1.25,1.1+i*.2,1.6,{fn:()=>K.cria('esqueleto',K.rg?2:1,x,y)})}return 1.5}],
 cruz2:['Cruz Ardente',K=>{const{h}=K,x=h.x,y=h.y;for(let j=0;j<2;j++)for(let i=0;i<2;i++){const q=i*1.571+j*.785;K.L(x-cs(q)*3.8,y-sn(q)*3.8,q,7.6,.48,1+j*.7,1.7)}return 1.75}],
 excomunhao:['Excomunhão',K=>K.segue(K.rg?6:4,.5,1.45,.85,1.6,{fn:g=>K.P(g.x,g.y,1,2,.35)})],
 engolir:['Engolir',K=>{const{e,h}=K;K.S(e.x,e.y,K.a,.55,6.2,.95,.7,{fn:(g,ok)=>{if(ok)puxa(e,h,1.1);K.C(e.x,e.y,2.4,1,2.1)}});return 2}],
 mareSeca:['Maré Seca',K=>{const{e,a}=K;for(let i=0;i<4;i++){const d=5.6-i*1.5;K.L(e.x+cs(a)*d+sn(a)*5,e.y+sn(a)*d-cs(a)*5,a+1.571,10,.6,.9+i*.42,1.7)}return 2.1}],
 raizes:['Raízes',K=>{const{e,a}=K,n=K.rg?7:5;for(let i=0;i<n;i++)for(let j=0;j<4;j++){const q=a+i*6.283/n+j*.16;K.C(e.x+cs(q)*(1.3+j*1.2),e.y+sn(q)*(1.3+j*1.2),.68,.75+j*.27,1.5)}return 1.6}],
 olhar:['Olhar de Pedra',K=>{const{e,a}=K;K.S(e.x,e.y,a,.62,7,1.35,2.5);if(K.rg)K.w(.9,()=>K.S(e.x,e.y,K.mira(),.62,7,1.3,2.3));return K.rg?2.2:1.4}],
 asasL:['Asas de Lâmina',K=>{const{e,a}=K;for(const s of[-1,1]){K.S(e.x,e.y,a+s*1.571,.8,5,.95,1.7);K.S(e.x,e.y,a+(s>0?0:3.1416),.8,5,1.6,1.7)}return 1.7}],
 queda:['Queda do Céu',K=>{const{h}=K,x=h.x,y=h.y;K.C(x,y,1.8,1.1,2.1,{fn:()=>K.vai(x,y)});for(let i=0;i<4;i++)K.L(x,y,i*1.571+.785,5,.42,1.65,1.6);return 1.7}],
 ecos:['Ecos do Exílio',K=>{const{h}=K,n=K.rg?10:7;for(let i=0;i<n;i++)K.w(i*.26,()=>K.C(h.x,h.y,1,1.15,1.5));return n*.26+.4}],
 batida:['Batida do Coração',K=>{const{e}=K;for(let i=0;i<4;i++)i%2?K.A(e.x,e.y,2.3,5.2,1+i*.62,1.6):K.C(e.x,e.y,2.3,1+i*.62,1.6);return 2.9}],
 rasgoes:['Rasgões',K=>{for(let i=0;i<5;i++){const[x,y]=K.perto(1.6),a=rnd(0,3.14);K.L(x-cs(a)*4,y-sn(a)*4,a,8,.42,.9+i*.16,1.7)}K.cria(K.e.ad,2,K.e.x,K.e.y);return 1.7}],
 circuloS:['Círculo de Sangue',K=>{const{e}=K;K.A(e.x,e.y,3.6,6.8,1,1.7);K.A(e.x,e.y,1.9,3.6,1.55,1.8);K.C(e.x,e.y,1.9,2.1,2);return 2.1}],
 espelhoP:['Espelho Partido',K=>{const{e}=K;for(let j=0;j<3;j++)K.w(j*.7,()=>{const q=rnd(0,6);for(let i=0;i<3;i++)K.S(e.x,e.y,q+i*2.094,.42,5.6,.9,1.6)});return 2.4}],
 reflexos:['Mil Reflexos',K=>{const{e,h}=K;for(let i=0;i<4;i++)K.w(i*.7,()=>{const[x,y]=K.perto(2.4);K.vai(x,y);K.C(e.x,e.y,1.75,.65,1.6,{fn:()=>K.tiros(e.x,e.y,5,.5,i)})});return 2.9}],
 poco:['Poço Sem Fundo',K=>{const{h}=K,x=h.x,y=h.y;K.C(x,y,2.1,1.1,2,{fn:()=>K.P(x,y,2,5)});for(let i=0;i<5;i++)K.C(x+cs(i*1.257)*3.2,y+sn(i*1.257)*3.2,.95,1.7,1.6);return 1.8}],
 escudos:['Linha de Escudos',K=>{const{e,a,h}=K;faixas(K,(e.x+h.x)/2,(e.y+h.y)/2,a,10,.62,1.7,[-2.6,-1.3,0,1.3,2.6].map((o,i)=>[o,1+Math.abs(i-2)*.35]));return 1.8}],
 valsa:['Valsa de Lâminas',K=>{const{e,h}=K;for(let i=0;i<4;i++)K.w(i*.7,()=>{const q=i*1.571+K.a;K.vai(h.x+cs(q)*1.6,h.y+sn(q)*1.6);e.atkT=.6;K.S(e.x,e.y,K.mira(),1.1,2.6,.58,1.5)});return 2.9}],
 bombas:['Bombardeio',K=>{const{h}=K;for(let j=0;j<4;j++)for(let i=0;i<4;i++)K.C(h.x+(i-1.5)*1.7,h.y+(j-1.5)*1.7,.78,.85+j*.35,1.6);return 2}],
 decreto:['Decreto Real',K=>{const{h}=K;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)K.C(h.x+i*1.4,h.y+j*1.4,.74,(i+j)&1?1.1:1.95,1.7);return 1.95}],
 grilhetas:['Grilhetas',K=>{const{e,h}=K;for(const o of[-.4,0,.4])K.L(e.x,e.y,K.a+o,6.5,.3,.85,1,{fn:(g,ok)=>{if(ok)puxa(e,h)}});K.w(.9,()=>K.C(e.x,e.y,2.2,1,1.9));return 2}],
 ronda:['Ronda',K=>{const{e,a}=K,s=Math.random()<.5?1:-1;for(let i=0;i<5;i++)K.S(e.x,e.y,a+i*1.05*s,.52,4.8,.9+i*.32,1.6);return 2.3}]};
for(const[k,s]of Object.entries({capitao:'mare ancora',matriarca:'cacada uivo',reiosso:'cemiterio muralhaO',conde:'sombra sangue',rainhaE:'ferrao areiaF',golemE:'terramoto enxofre',farao:'olhoSol tempestade',minotauro:'cega labirinto',bruxa:'caldeirao bolhas',xamaA:'totens cadeia',maeA:'teia ninhada',eclipse:'eclipseT estrelas',gigante:'avalanche glacial',general:'cavalaria bandeira',dragao:'sopro rasante',soberano:'fimMundo rasto',guardiao:'julgamento lancas',vazio:'horizonte fendas',almirante:'bordada polvora',vidreira:'estilhaco espelhos',reisgemeos:'machados cova',cardeal:'cruz2 excomunhao',leviata:'engolir mareSeca',jardineira:'raizes olhar',querubim:'asasL queda',primeiro:'ecos batida',fendaB:'rasgoes fendas',ritualB:'circuloS raizes',delirioB:'espelhoP reflexos',abismoB:'poco cemiterio',barao:'escudos cavalaria',condessa:'valsa espelhos',marechal:'bombas polvora',usurpador:'decreto cruz2',carcereiro:'grilhetas ronda'}))if(BOSS[k])BOSS[k].sig=s.split(' ');
/* o primeiro golpe é sempre próprio; depois, mais ou menos metade */
function sigMove(e){const L=e.sigs||BOSS[e.bk]&&BOSS[e.bk].sig;if(!L||e.sn&&(e.lsg||0)<1&&Math.random()<.5)return false;const id=L[(e.sn=(e.sn||0)+1)%L.length],[n,f]=SIG[id];e.lsg=0;if(!e.q)e.q=[];e.q.length=0;const K=mkK(e);K.mira();G.cast={s:n,e,t:0};say('trompa');e.atkT=1;const d=f(K);e.hold=d;e.mc=d+(K.rg?1.35:2.1)+rnd(0,.6);return true}
function sigStep(e,dt){for(const q of e.q)q.t-=dt;for(let i=0;i<e.q.length;i++)if(e.q[i].t<=0){const q=e.q.splice(i--,1)[0];q.f()}}
/* efeito do golpe quando rebenta, em anel ou leque */
function tgFx(g){const kk=g.el===2?'gelo':g.el===1?'expl':'pedras',c=ELC[g.el],raio=(x,y)=>{if(g.el===3)fxp({k:'raio',x,y,z:4.2,X:x,Y:y,Z:0,s:Math.random(),d:.22})};if(g.k==='c'){fxp({k:kk,x:g.x,y:g.y,r:g.r,d:.4,c});raio(g.x,g.y);return}
 if(g.k==='a'){const m=(g.r0+Math.min(g.r,5.4))/2,n=Math.min(12,Math.round(m*3.2));for(let i=0;i<n;i++){const q=i*6.283/n,x=g.x+cs(q)*m,y=g.y+sn(q)*m;if(walk(x,y)){fxp({k:kk,x,y,r:.95,d:.4,c});if(i%3===0)raio(x,y)}}fxp({k:'onda',x:g.x,y:g.y,r:Math.min(g.r,5.4),c,d:.35});return}
 const n=Math.max(1,Math.round(g.hw*2));for(let d=1;d<g.r;d+=1.3)for(let i=0;i<=n;i++){const q=g.a+(n?(i/n*2-1)*g.hw*.8:0),x=g.x+cs(q)*d,y=g.y+sn(q)*d;if(walk(x,y)&&(d>1.5||!(i&1)))fxp({k:kk,x,y,r:.8,d:.38,c})}}
/* ---------- desenho dos avisos e das poças ---------- */
const TGC=['255,170,110','255,120,40','120,205,255','255,225,90','200,110,255'];
function drawHz(g,now){for(const z of g.hz){if(vxHz(z))continue;const c=TGC[z.el]||TGC[0],k=Math.min(1,z.t*4,(z.dur-z.t)*2);if(k<=0)continue;ring(z.x,z.y,z.r*k,`rgba(${c},.55)`,'rgba(20,8,10,.34)');ring(z.x,z.y,z.r*k*.86,null,`rgba(${c},.2)`);for(let i=0;i<9;i++){const a=hash(i,3)*6.28,r=Math.sqrt(hash(i,7))*z.r*.85*k,t=(now/700+hash(i,9))%1,X=isoX(z.x+cs(a)*r,z.y+sn(a)*r)+OX,Y=isoY(z.x+cs(a)*r,z.y+sn(a)*r)+OY-t*(z.el===1?11:7);ctx.fillStyle=t<.4?'rgba(255,250,225,.85)':`rgba(${c},${1-t})`;ctx.fillRect(X|0,Y|0,t<.5?3:2,2)}}}
function tgPath(g,q){const P=(x,y)=>[isoX(x,y)+OX,isoY(x,y)+OY];ctx.beginPath();if(g.k==='c'){const[X,Y]=P(g.x,g.y);ctx.ellipse(X,Y,Math.max(.1,g.r*q*33.94),Math.max(.1,g.r*q*16.97),0,0,6.2832);return}
 if(g.k==='l'){const c=cs(g.a),s=sn(g.a),l=g.len*q;[[0,-g.w],[l,-g.w],[l,g.w],[0,g.w]].forEach((p,i)=>{const[X,Y]=P(g.x+c*p[0]-s*p[1],g.y+s*p[0]+c*p[1]);i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.closePath();return}
 if(g.k==='a'){const[X,Y]=P(g.x,g.y),r=g.r0+(g.r-g.r0)*q;ctx.ellipse(X,Y,r*33.94,r*16.97,0,0,6.2832);ctx.closePath();ctx.moveTo(X+g.r0*33.94,Y);ctx.ellipse(X,Y,g.r0*33.94,g.r0*16.97,0,0,6.2832,true);return}
 const[X,Y]=P(g.x,g.y);ctx.moveTo(X,Y);for(let i=0;i<=12;i++){const a=g.a-g.hw+g.hw*2*i/12,[u,v]=P(g.x+cs(a)*g.r*q,g.y+sn(a)*g.r*q);ctx.lineTo(u,v)}ctx.closePath()}
function drawTg(g,now){for(const t of g.tg){const q=clamp(t.t/t.dl,0,1),c=t.sg?TGC[t.el]||TGC[0]:'255,60,30',fim=t.dl-t.t<.2,ap=Math.min(1,t.t*6);tgPath(t,1);ctx.fillStyle=`rgba(150,14,14,${.2*ap})`;ctx.fill('evenodd');ctx.strokeStyle='rgba(20,4,6,.6)';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle=fim?'rgba(255,240,210,1)':`rgba(255,74,48,${.95*ap})`;ctx.lineWidth=1;ctx.stroke();if(q>.02){tgPath(t,q);ctx.fillStyle=fim?'rgba(255,150,90,.42)':`rgba(${c},.26)`;ctx.fill('evenodd')}}}
function drawCast(g){const c=g.cast;if(!c||c.t>1.7||c.e.dead)return;txt(c.s,isoX(c.e.x,c.e.y)+OX,isoY(c.e.x,c.e.y,2.75)+OY,`rgba(255,214,150,${Math.min(1,(1.7-c.t)*4)})`,17,'rgba(48,8,8,.82)')}
