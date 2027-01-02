'use strict';
/* ===== OS FINAIS: golpes e mudanças de fase (usa as ferramentas de chefes.js) ===== */
Object.assign(SIG,{
 /* Orvath */
 martelada:['Três Marteladas',K=>{const{e,h}=K,n=K.rg?4:3;for(let i=0;i<n;i++)K.w(i*.95,()=>{const x=h.x,y=h.y,q=rnd(0,1.57);K.mira();e.atkT=.8;K.C(x,y,1.75,.9,1.8,{fn:()=>{K.P(x,y,.95,4.5,.45);raiosDe(K,x,y,4,q,4.6,.34,.6,1.3)}})});return n*.95+.6}],
 fornalha:['Boca da Fornalha',K=>{const{e,a}=K;K.A(e.x,e.y,2,6.2,1.25,1.9);K.w(1.05,()=>{const q=K.mira();for(let i=0;i<4;i++)K.S(e.x,e.y,q+i*1.571,.44,5.6,.9,1.7,{fn:()=>K.P(e.x+cs(q+i*1.571)*3,e.y+sn(q+i*1.571)*3,.95,4)})});if(K.rg)K.w(2,()=>{const q=K.a+.785;for(let i=0;i<4;i++)K.S(e.x,e.y,q+i*1.571,.44,5.6,.8,1.7)});return K.rg?2.9:2.1}],
 lingotes:['Rio de Lingotes',K=>{const{h}=K,v=Math.random()<.5?0:1.571,s=Math.random()<.5?1:-1,x=h.x,y=h.y;for(let i=0;i<6;i++)K.L(x-cs(v)*5-sn(v)*(i-2.5)*1.25*s,y-sn(v)*5+cs(v)*(i-2.5)*1.25*s,v,10,.5,.85+i*.3,1.6,{fn:i%2?null:g=>K.P(g.x+cs(v)*5,g.y+sn(v)*5,.8,3)});return 2.4}],
 /* Nhalia */
 relogio:['Os Ponteiros',K=>{const{e,a}=K,s=Math.random()<.5?1:-1,n=K.rg?13:10;for(let i=0;i<n;i++){const q=a+.9*s+i*.42*s;K.L(e.x,e.y,q,6.6,.36,.8+i*.17,1.6);if(i%2===0)K.L(e.x,e.y,q+3.1416,4.2,.42,.8+i*.17,1.6)}return .8+n*.17}],
 ondaC:['Quatro Marés',K=>{const{e}=K,R=[[0,1.5],[1.5,2.9],[2.9,4.3],[4.3,5.8]],f=Math.random()<.5;(f?R:[...R].reverse()).forEach(([r0,r],i)=>r0?K.A(e.x,e.y,r0,r,.85+i*.42,1.7):K.C(e.x,e.y,r,.85+i*.42,1.7));if(K.rg)K.w(1.5,()=>K.segue(3,.35,1,.75,1.3));return K.rg?2.9:2.2}],
 paraT:['Parar o Mar',K=>{const{h}=K;for(let i=0;i<(K.rg?3:2);i++)K.w(i*1.45,()=>{const[x,y]=K.perto(2.1);K.A(x,y,1.35,8,1.3,2);fxp({k:'onda',x,y,r:1.35,c:'#e8fbff',d:1})});return(K.rg?3:2)*1.45+.2}],
 /* o Juiz */
 balanca:['Os Dois Pratos',K=>{const{e,a}=K,n=K.rg?4:3;for(let i=0;i<n;i++)K.S(e.x,e.y,a+1.571+i*3.1416,1.5,6.5,1.05+i*.62,1.8);return .9+n*.6}],
 sentencaF:['Sentença',K=>{const{e,h}=K,n=K.rg?6:4;for(let i=0;i<n;i++)K.w(i*.42,()=>K.C(h.x,h.y,1,.72,1.35));K.w(n*.42,()=>{const x=h.x,y=h.y;for(let i=0;i<4;i++)K.L(x+cs(i*.785)*-4.6,y+sn(i*.785)*-4.6,i*.785,9.2,.36,1+(i&1)*.35,1.7)});return n*.42+1.2}],
 veredito:['Veredito',K=>{const{e,a}=K,n=K.rg?10:8;raios(K,n,a,6.8,.4,.95,1.7);K.w(.62,()=>raios(K,n,a+3.1416/n,6.8,.4,.95,1.7));K.w(1.3,()=>{K.vai(...K.perto(1.8));K.C(e.x,e.y,2.1,.8,1.8)});return 2.4}],
 /* a Primeira Cinza */
 passosC:['Passos na Cinza',K=>K.corre(K.rg?5:4,{cd:.66,dl:.56,m:1.55,fn:g=>K.P(K.e.x,K.e.y,1,4,.45)})],
 cinzeiro:['Cinzeiro',K=>{const{e,h}=K,q=rnd(0,6.28);for(let r=1;r<4;r++)for(let i=0;i<r*4;i++){const a=q+i*6.283/(r*4)+r*.35;K.C(h.x+cs(a)*r*1.45,h.y+sn(a)*r*1.45,.7,.85+(3-r)*.32,1.55)}K.C(h.x,h.y,1,1.95,1.9,{fn:g=>K.P(g.x,g.y,1.2,5)});return 2.1}],
 fimTudo:['O Que Resta',K=>{const{e,a}=K;K.A(e.x,e.y,1.7,3.4,.95,1.8);K.w(.75,()=>{K.C(e.x,e.y,1.7,.95,1.8);K.A(e.x,e.y,3.4,5.4,.95,1.8)});K.w(1.6,()=>raios(K,6,K.mira(),6.6,.42,.85,1.7));K.w(2.2,()=>raios(K,6,K.a+.5236,6.6,.42,.85,1.7));return 3.1}]});
/* raios a partir de um ponto qualquer */
const raiosDe=(K,x,y,n,a0,len,w,dl,m)=>{for(let i=0;i<n;i++)K.L(x,y,a0+i*6.283/n,len,w,dl,m)};
for(const[k,s]of Object.entries({forjaF:'martelada fornalha lingotes',mareF:'relogio ondaC paraT',juizF:'balanca sentencaF veredito',cinzaF:'martelada fornalha passosC'}))BOSS[k].sig=s.split(' ');
/* ---------- fases ----------
   Ao chegar à Vida marcada, o chefe pára, fica imune um instante, muda de elemento e de golpes. Nenhum golpe salta uma fase. */
const fsDe=e=>e.fsq||BOSS[e.bk]&&BOSS[e.bk].fs,fsProx=e=>{const F=fsDe(e);return F&&F[e.fsN||0]};
function fsMorte(e){const f=fsProx(e);if(!f)return false;e.hp=e.mhp*f.p;return true}
function faseStep(e,dt){fcEntra(e);if(G.cn)cnOuve(G.cn,dt);if(e.imu>0&&!e.mods.length&&!e.pos)e.imu-=dt;const f=fsProx(e);if(!f||e.hp>e.mhp*f.p)return;e.fsN=(e.fsN||0)+1;e.hp=e.mhp*f.p;e.el=f.el;e.sigs=f.sig;if(f.s)e.bn=f.s;e.sn=0;e.lsg=0;e.imu=2.2;G.tg=G.tg.filter(g=>g.src!==e);G.hz=[];G.pr=G.pr.filter(p=>p.foe!==e);e.vol=e.esp=null;e.stn=e.frz=0;e.psn=[];e.ign=e.bld=0;
 if(!e.q)e.q=[];e.q.length=0;if(f.a)cnAbre(e,f.a);if(f.el)e.res[f.el]=Math.max(e.res[f.el],50);G.ban=f.n?{t:0,s:f.n,f:f.t,b:1}:{t:0,s:f.t,b:1};G.shake=.6;say('trompa');fxp({k:'onda',x:e.x,y:e.y,r:5.5,c:ELC[f.el],d:.9});fxp({k:'expl',el:f.el,x:e.x,y:e.y,r:3,d:.6});
 const K=mkK(e);K.C(e.x,e.y,2.4,1.5,1.7);K.A(e.x,e.y,2.4,5.6,2.15,1.7);e.hold=2.3;e.mc=2.6;for(const o of['a','b']){const h=G.h;h.fl[o==='a'?'v':'m']=Math.min(60,(h.fl[o==='a'?'v':'m']||0)+20)}}
