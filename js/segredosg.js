'use strict';
/* ===== CHEFES SECRETOS: golpes, fases, arenas e quando aparecem ===== */
Object.assign(SIG,{
 /* Neferis */
 riscar:['Riscar o Nome',K=>{const{h}=K,x=h.x,y=h.y;for(const[q,dl]of[[.785,1],[2.356,1],[0,1.7]])K.L(x-cs(q)*4,y-sn(q)*4,q,8,.45,dl,1.6);if(K.rg)K.w(1.3,()=>K.C(h.x,h.y,1.6,1,1.8));return 1.8}],
 linho:['Faixas de Linho',K=>{const{e,h,a}=K;for(const o of[-.55,0,.55])K.L(e.x,e.y,a+o,6.5,.3,.95,.8,{fn:(g,ok)=>{if(ok)puxa(e,h,1.4)}});K.w(1.05,()=>{K.A(e.x,e.y,1.7,4,1.15,1.8)});return 2.2}],
 glifos:['Coluna de Glifos',K=>{const{e,a}=K;for(const o of[-.62,0,.62])for(let j=0;j<5;j++)K.C(e.x+cs(a+o)*(1.3+j*1.25),e.y+sn(a+o)*(1.3+j*1.25),.66,.9+Math.abs(j-(o?4:0))*.24,1.5);return 1.9}],
 apagar:['Apagar',K=>{const{e,a}=K;for(let j=0;j<(K.rg?3:2);j++)for(const o of[0,3.1416])K.S(e.x,e.y,a+o+j*1.571,.72,6.5,1.1+j*.85,1.8);return K.rg?2.9:2.1}],
 /* Tomé */
 golada:['Primeira Golada',K=>{const{e,a}=K;K.S(e.x,e.y,a,.62,5.2,1,1.7,{fn:()=>{for(const d of[1.8,3.4])K.P(e.x+cs(a)*d,e.y+sn(a)*d,1,4)}});K.w(.9,()=>K.C(K.h.x,K.h.y,1.5,1,1.6));return 1.9}],
 tacas:['Taças Partidas',K=>{for(let i=0;i<(K.rg?5:4);i++){const[x,y]=i?K.perto(3):[K.h.x,K.h.y];K.C(x,y,1,.95+i*.28,1.5,{fn:()=>{K.tiros(x,y,5,.45,i*.5);K.P(x,y,.85,3)}})}return 1.9}],
 brinde:['Brinde',K=>{const{h}=K,x=h.x,y=h.y;K.C(x,y,1.3,1,1.6,{fn:()=>K.P(x,y,1.1,3)});K.A(x,y,1.3,2.6,1.55,1.6);K.A(x,y,2.6,3.9,2.1,1.6);return 2.1}],
 ceia:['Última Ceia',K=>{const{h,a}=K;faixas(K,h.x,h.y,a+1.571,10,.58,1.7,[[-2.5,1],[-1.25,1.7],[0,1],[1.25,1.7],[2.5,1]]);K.w(1.7,()=>K.cria('guarda',1,K.e.x,K.e.y));return 2}],
 /* o Barqueiro */
 remada:['Remada',K=>{const{e,a}=K,s=Math.random()<.5?1:-1;K.S(e.x,e.y,a-.85*s,.85,4.9,1,1.8);K.S(e.x,e.y,a+.85*s,.85,4.9,1.65,1.8);if(K.rg)K.C(e.x,e.y,2.2,2.3,1.9);return K.rg?2.4:1.8}],
 lanterna:['Lanterna',K=>{const{e}=K;for(let i=0;i<(K.rg?6:5);i++)K.w(i*.42,()=>K.L(e.x,e.y,K.mira(),7.5,.42,.85,1.4));return(K.rg?6:5)*.42+.5}],
 fundao:['Corrente Funda',K=>{const{e,a}=K;let v=Math.floor(Math.random()*5)-2;for(let j=0;j<4;j++){for(let i=-3;i<=3;i++)if(Math.abs(i-v)>.6)K.C(e.x+cs(a)*(1.5+j*1.45)-sn(a)*i*1.35,e.y+sn(a)*(1.5+j*1.45)+cs(a)*i*1.35,.74,1.05+j*.42,1.6);v=clamp(v+(Math.random()<.5?1:-1),-2,2)}return 2.5}],
 travessia:['A Travessia',K=>{const{e,h}=K;K.segue(4,.4,1,.9,1.3);K.w(1.9,()=>{K.A(e.x,e.y,2.1,5.8,1.3,1.9);K.C(e.x,e.y,2.1,2.1,2)});return 3.9}]});
for(const[k,s]of Object.entries({apagada:'riscar linho',provador:'golada tacas',barqueiro:'remada lanterna'}))BOSS[k].sig=s.split(' ');
Object.assign(FCC,{
 apagada:{e:'“Viste-o cair. Agora vê a mim, se conseguires.”',f:[fcF('O nome apaga-se','“Diz comigo: nunca existi.”','glifos',null,.66),fcF('Nem sombra','“Apago-te também. É um favor.”','apagar',null,.33)],m:'“Ne… feris. Era isso. Obrigada.”'},
 provador:{e:'“O jantar arrefeceu. Serve-te primeiro, faz favor.”',f:[fcF('Segunda rodada','“Este sabe a ferro. Gosto.”','brinde',null,.66),fcF('O fundo do copo','“Por ele bebi tudo. Tudo!”','ceia',null,.33)],m:'“Este… não… estava… envenenado.”'},
 barqueiro:{e:'“Já pagaste a ida. Falta a volta.”',f:[fcF('O barco larga','“Senta-te ao meio. Não olhes para a água.”','fundao',null,.66),fcF('O outro lado','“Ninguém volta. Eu sei, sou eu que remo.”','travessia',null,.33)],m:'“Então… hoje volta alguém.”'}});
Object.assign(CNA,{apagada:[['faixas','areia',4,'As riscas de areia engolem'],['quartos','noite',4,'A sala apaga-se aos quartos']],provador:[['manchas','lodo',4,'O vinho derramado corrói o chão'],['mare','sangue',4,'O vinho sobe até à mesa']],barqueiro:[['mare','agua',2,'A maré volta à Costa'],['quartos','noite',2,'O escuro roda com o remo']]});
for(const k in SGD){let S=BOSS[k].sig;FCC[k].fs=FCC[k].f.map((f,i)=>{S=[S[0],f.g,...S.slice(1)];return{p:f.p,el:BOSS[k].el,n:f.n,t:f.t,sig:S,a:CNA[k][i]}})}
FCG.apagada=1;
/* aparece? no co-op, o grupo inteiro tem de vir como a pista pede */
function sgVem(){const d=G.def,k=!G.mp&&d.df&&sgDe(d);if(!k)return null;const L=typeof CP!=='undefined'&&CP?CP.P.map(p=>p.H):[G.H];return L.every(SGC[k])?k:null}
/* caiu um chefe: ou se levanta o secreto, ou foi o secreto que caiu. Chamado por killMob */
function sgMorre(e){if(BOSS[e.bk].sx){sgPremio(e);return}if(G.sgF||e.bk!==G.def.boss)return;const k=sgVem();if(!k)return;G.sgF=1;if(G.cn)G.cn.fim=G.t;G.tg=[];G.hz=[];G.pr=G.pr.filter(p=>!p.foe);const n0=G.mobs.length;spawnBoss(G.map.bossR,k);const b=G.boss;for(const q of G.mobs.slice(n0))if(q!==b)q.dead=1;
 /* surge a três passos do corpo, do lado oposto ao herói, para o loot não o tapar */{const h=G.h;let m=null;for(let i=0;i<12;i++){const q=i*.5236,x=e.x+Math.cos(q)*3,y=e.y+Math.sin(q)*3;if(!walk(x,y)||!losW(e.x,e.y,x,y))continue;const v=Math.hypot(x-h.x,y-h.y);if(!m||v>m[2])m=[x,y,v]}b.x=m?m[0]:e.x;b.y=m?m[1]:e.y}unstick(b);b.aw=1;b.mc=2.6;b.imu=2.4;b.dm*=1.12;G.aprT=-9;const r=G.map.bossR;r.vis=true;const h=G.h;for(const q of['v','m'])h.fl[q]=Math.min(60,(h.fl[q]||0)+30);fxp({k:'onda',x:b.x,y:b.y,r:6,c:ELC[b.el],d:1.1});fxp({k:'expl',el:b.el,x:b.x,y:b.y,r:3,d:.7});G.shake=.7}
/* prémio: a primeira vez dá sempre um Único dele; depois, 4 em cada 10 */
function sgPremio(e){const k=e.bk,n=sgN(k),U=SGU(k);cnt('sg_'+k);if(!n||Math.random()<.4){const f=U.filter(u=>!A.uq[u.id]);drop(e.x,e.y,{k:'item',it:mkUniq(pick(f.length?f:U),G.L)})}for(const o of['exal','caos'])drop(e.x,e.y,{k:'orb',o})}
/* Guia: a pista enquanto não o venceres; depois, como se chama e o que é preciso */
const sgTxt=()=>'<p>Três dungeons da campanha escondem um segundo chefe. Só se mostra no Difícil, e só a quem chega como ele quer. No co-op conta para o grupo todo.</p>'+Object.keys(SGD).map(k=>{const s=SGD[k],n=sgN(k),d=DUNG.find(q=>q.id===s.d);return`<div class="gm"><b style="color:${n?'#9ae8b0':'#ffb070'}">${n?BOSS[k].n:'???'} <small>${n?`${d.n} · vencido ${n} ${n===1?'vez':'vezes'}`:'Ato '+d.a}</small></b><span>${n?s.c+'.':s.p}</span></div>`}).join('');
