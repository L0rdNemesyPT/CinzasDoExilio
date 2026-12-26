'use strict';
/* ===== TOTENS, FEIXES, CHUVAS NOVAS E MARCAS NOS INIMIGOS ===== */
/* ---------- totens (modelos) ---------- */
const TOTM={
 guerra:g=>{g.box(0,0,0,.34,.34,.08,M.stoneD).cyl(0,0,.08,.12,.1,.62,fm('#7a4a28',.2));for(const z of[.2,.42])g.cyl(0,0,z,.135,.135,.05,fm('#b8322a'));g.box(0,0,.66,.24,.3,.2,fm('#8a5a34',.2));for(const s of[-1,1]){g.sph(.13,s*.07,.78,.03,.03,.03,M.gFire);g.push().t(0,s*.15,.8).rx(-s*.9).pyr(0,0,0,.06,.06,.26,M.bone).pop()}g.box(.13,0,.7,.02,.16,.04,M.bone)},
 torreta:g=>{for(let i=0;i<3;i++)g.push().rz(i*2.094).t(.2,0,0).ry(-.5).box(0,0,0,.05,.05,.42,M.woodD).pop();g.cyl(0,0,.34,.1,.1,.08,M.iron).box(.02,0,.42,.44,.09,.09,M.woodD).box(.2,0,.45,.05,.5,.04,M.ironD).box(.02,0,.51,.4,.03,.02,M.iron).box(-.16,0,.4,.1,.16,.14,fm('#b8862a'));g.sph(.24,0,.47,.03,.03,.03,M.gFire)},
 espinho:g=>{for(let i=0;i<6;i++)g.push().rz(i*1.047).t(.13,0,0).ry(.55).pyr(0,0,0,.08,.08,.26,fm('#4a5a24',.2)).pop();g.cyl(0,0,0,.12,.09,.5,fm('#5a4a24',.2));for(let i=0;i<9;i++)g.push().rz(i*1.9).t(.09,0,.1+i*.045).ry(1.1).pyr(0,0,0,.04,.04,.15,M.bone).pop();g.sph(0,0,.6,.16,.16,.14,fm('#7aa032',.2));for(const s of[-1,1])g.sph(.13,s*.06,.63,.03,.03,.03,M.gGreen);g.push().t(0,0,.7).pyr(0,0,0,.1,.1,.2,fm('#94c83c')).pop()},
 _:c=>g=>{g.box(0,0,0,.36,.36,.07,M.stoneD).cyl(0,0,.07,.13,.09,.56,M.stone);g.box(0,0,.3,.22,.22,.05,M.stoneD);for(let i=0;i<4;i++)g.push().rz(i*1.571).box(.115,0,.14,.012,.04,.13,gm(c)).pop();g.push().t(0,0,.68).rz(.785).pyr(0,0,0,.18,.18,.24,gm(c)).pop().push().t(0,0,.68).rz(.785).box(0,0,-.05,.2,.2,.05,M.stoneD).pop()}};
Object.assign(TOTM,{pedra:TOTM._('#ffd8a0'),fogo:TOTM._('#ff8a30'),gelo:TOTM._('#8fe0ff'),raio:TOTM._('#ffe45a'),caos:TOTM._('#b86aff')});
const totS=v=>spr('tot|'+v,TOTM[v]||TOTM.pedra);
/* estandarte de guerra: pano ao vento e círculo no chão */
function drawEstand(z,now){const X=isoX(z.x,z.y)+OX|0,Y=isoY(z.x,z.y)+OY|0,n=Math.min(1,z.t*5),f=clamp((z.dur-z.t)*2,0,1);ctx.globalAlpha=.5*f;anel(X,Y,z.r,'#ff5a4a',2,.3,now/220|0);ctx.globalAlpha=f;const T=Y-(46*n|0);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(X-6,Y-2,14,4);ctx.fillStyle='#2a1a10';ctx.fillRect(X-2,T-6,5,Y-T+6);ctx.fillStyle='#a8763a';ctx.fillRect(X-1,T-5,2,Y-T+5);ctx.fillStyle='#ffd84a';ctx.fillRect(X-2,T-10,4,5);ctx.fillRect(X-1,T-12,2,2);
 for(let i=0;i<22;i++){const w=Math.sin(now/170+i*.35)*(i/9),h=24-(i>15?(i-15)*1.4:0),y=T-2+w|0,s=Math.sin(now/170+i*.35)>0;ctx.fillStyle='#3a0a0c';ctx.fillRect(X+2+i,y-1,1,h+2|0);ctx.fillStyle=s?'#d8382e':'#a8201e';ctx.fillRect(X+2+i,y,1,h|0);if(i>6&&i<15){ctx.fillStyle='#ffd84a';const q=4-Math.abs(i-10.5);ctx.fillRect(X+2+i,y+11-q|0,1,Math.max(1,q*2|0))}}ctx.globalAlpha=1}
function drawTotem(z,now){if(z.k==='estand')return drawEstand(z,now);const X=isoX(z.x,z.y)+OX,Y=isoY(z.x,z.y)+OY,nasce=Math.min(1,z.t*6),fim=z.dur-z.t,c=z.vt==='torreta'?'#ffb84a':z.vt==='guerra'?'#ff9a5a':z.vt==='espinho'?'#8ce04a':LZE[z.el]||'#ffd8a0';ctx.globalAlpha=.55;anel(X,Y,.52+.05*Math.sin(now/200),c,2,.25,now/160|0);ctx.globalAlpha=clamp(fim*2.5,0,1);const s=totS(z.vt),h=(1-nasce)*16,b=z.t-(z.at==null?-9:z.at);if(nasce<1){ctx.save();ctx.beginPath();ctx.rect(X-60,Y-120,120,122);ctx.clip();put(s,z.x,z.y,0,h);ctx.restore()}else put(s,z.x,z.y,b<.12&&z.vt==='guerra'?.12-b:0);ctx.globalAlpha=1;
 if(b<.2){const e=z.el||0;bota(puf(e,0,(1-b*5)*6+1),X+(z.vt==='torreta'?0:0),Y-(z.vt==='torreta'?18:28))}
 /* tempo que falta */
 const w=18,q=clamp(fim/z.dur,0,1);ctx.fillStyle='#120b08';ctx.fillRect(X-w/2-1|0,Y+5|0,w+2,3);ctx.fillStyle=c;ctx.fillRect(X-w/2|0,Y+6|0,Math.max(1,w*q|0),1)}
/* ---------- feixe: sai das mãos e atravessa a linha até à parede ---------- */
FXD.feixe=1.35;FXD.sopro=1;
FX.feixe=function(f,X,Y,k,now){if(f.L==null){let l=0;while(l<f.l&&walk(f.x+Math.cos(f.a)*l,f.y+Math.sin(f.a)*l))l+=.2;f.L=Math.max(.6,l)}const e=f.el,p=PAL[e],q=Math.min(1,k*5),l=f.L*q,B=isoX(f.x+Math.cos(f.a)*l,f.y+Math.sin(f.a)*l)+OX,C=isoY(f.x+Math.cos(f.a)*l,f.y+Math.sin(f.a)*l)+OY-16,A=X,D=Y-18,a=k<.5?1:2-k*2,w=Math.max(1,f.w||1),nx=-(C-D),ny=B-A,L=Math.hypot(nx,ny)||1,s=now/45|0;
 /* clarão no chão */
 ctx.globalAlpha=a*.22;pl(A,Y,B,C+16,7*w,p[2]);ctx.globalAlpha=a;
 if(e===3){for(let i=0;i<3;i++)bolt(A,D,B,C,f.s+i*7+s,a*(i?.7:1),3,i?.8:1.5);bota(puf(3,0,7*w*(1-k*.6)),B,C);fagulhas(B,C+10,k,8,.9,3,f.s,14);ctx.globalAlpha=1;return}
 const n=Math.max(4,L/7|0);for(const[g,c]of[[9,p[4]],[7,p[3]],[5,p[2]],[3,p[1]],[1.6,p[0]]]){ctx.globalAlpha=a*(g>8?.4:g>6?.7:1);let x=A,y=D;for(let i=1;i<=n;i++){const t=i/n,o=Math.sin(t*9+s*.9+f.s)*(g>4?1.8:.8),u=lerp(A,B,t)+nx/L*o,v=lerp(D,C,t)+ny/L*o;pl(x,y,u,v,Math.max(1,Math.round(g*w*(1-k*.45))),c);x=u;y=v}}
 ctx.globalAlpha=a;for(let i=0;i<n;i++){const t=(hash(i,f.s)+k*.8)%1,o=(hash(f.s,i)-.5)*20;ctx.fillStyle=p[i&1];ctx.fillRect(lerp(A,B,t)+nx/L*o|0,lerp(D,C,t)+ny/L*o|0,2,2)}
 if(e===2&&q>=1)for(let i=1;i<=6;i++){const t=i/6.5,c=cri(2,7+hash(i,f.s)*9*Math.sin(Math.min(1,k*2.4)*1.57),(hash(f.s,i)-.5)*5),o=(hash(i,f.s+2)-.5)*14;ctx.drawImage(c,lerp(A,B,t)-c.width/2|0,lerp(Y,C+16,t)+o-c.height|0)}
 bota(puf(e,0,8*w*(1-k*.5)),B,C);bota(puf(e,0,4*(1-k)),A,D);ctx.globalAlpha=1};
/* ---------- chuvas: meteoros, blocos de gelo e espadas em vez de flechas ---------- */
const CHV={meteoros:'pedra',avalancha:'gelo',tempaco:'espada'};
{const ar0=drawZAr;drawZAr=function(g,now){const T=[];for(const z of g.zn)if(z.k==='chuva'&&CHV[z.c.id]){T.push(z);z.k='chuvaN'}ar0(g,now);const f=now/60|0;
 for(const z of T){z.k='chuva';const u=clamp((z.t-z.dur+.34)/.34,0,1);if(u<=0)continue;const X=isoX(z.x,z.y)+OX,Y=isoY(z.x,z.y)+OY,v=1-u,t=CHV[z.c.id],s=z.x*31+z.y*17|0;ctx.globalAlpha=.35*u;chao(X,Y,z.r*.5*u+.1,'#0a0608');ctx.globalAlpha=1;
  if(t==='espada'){const y=Y-v*150;ctx.globalAlpha=.4;pl(X,y-60,X,y-26,2,'#ffe0d4');ctx.globalAlpha=1;pl(X,y-26,X,y,3,'#8a98aa');pl(X-1,y-26,X-1,y-1,1,'#ffffff');pl(X-5,y-27,X+5,y-27,2,'#d8a040');pl(X,y-34,X,y-28,2,'#6a3a24');continue}
  const e=t==='pedra'?1:2,x=X+v*46,y=Y-v*130-5,r=6+hash(s,2)*3;for(let i=7;i>0;i--){ctx.globalAlpha=.9-i*.09;bota(puf(e,Math.min(3,i*.42),r*(1.1-i*.1),i+f),x+i*2.4+(hash(i,f)-.5)*3,y-i*5.6)}ctx.globalAlpha=1;
  if(t==='pedra')bota(fxS('met'+(s&3),17,17,set=>{for(let b=0;b<17;b++)for(let a=0;a<17;a++){const p=(a-8)/7.5,q=(b-8)/7.5,w=Math.atan2(q,p),d=Math.hypot(p,q)/(1-.16*Math.sin(w*3+s));if(d<1)set(a,b,hash(a>>1,b>>1)>.76?'#ffce5a':-p*.6-q*.8>.3?'#8a5a44':-p*.6-q*.8>-.3?'#5a3428':'#34201c')}}),x,y);else{const c=cri(2,16+hash(s,3)*8,(s%3)-1);ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(1,-1);ctx.drawImage(c,-c.width/2|0,-c.height/2|0);ctx.restore()}}}}
/* ---------- marcas por cima dos inimigos: armadura partida, preso e marcado ---------- */
const escP=fxS('escp',11,12,set=>{const L=['..#######..','.#1111122#.','#111112222#','#1111#2222#','#111##2222#','#1111##222#','.#111#222#.','.#11##222#.','..#1#222#..','...#.22#...','....#.#....','...........'];L.forEach((l,y)=>[...l].forEach((c,x)=>c!=='.'&&set(x,y,c==='#'?'#2a1a14':c==='1'?'#ffc09a':'#c8704a')))});
function drawEstado(o,now){if(o.pin>0){const X=isoX(o.x,o.y)+OX,Y=isoY(o.x,o.y)+OY,w=o.sz*20;for(let i=0;i<5;i++){const a=i*1.257+o.id,x=X+Math.cos(a)*w,y=Y+Math.sin(a)*w*.5;pl(x,y+2,x-Math.cos(a)*5,y-9,2,'#8a7a5c');pl(x,y+2,x-Math.cos(a)*5,y-9,1,'#f4ecd4')}}
 const mq=o.mq>G.t;if(!(o.brk>0)&&!mq)return;const X=isoX(o.x,o.y)+OX,Y=isoY(o.x,o.y,eH(o)*(o.rar===2?1.1:1))+OY-11;if(o.brk>0&&(o.rar||o.boss))bota(escP,X-(mq?9:0),Y);if(mq){const x=X+(o.brk>0?8:0),r=5+Math.sin(now/150),c=o.mqC&&o.mqC[0]==='r'?'#ff8a4a':'#7ae06a';ctx.fillStyle=c;for(let i=0;i<4;i++){const a=i*1.571+now/600;pl(x+Math.cos(a)*r,Y+Math.sin(a)*r,x+Math.cos(a)*(r-3),Y+Math.sin(a)*(r-3),2,c)}ctx.fillRect(x-1|0,Y-1|0,2,2)}}
/* luz dos totens e dos feixes */
{const l0=luzFx;luzFx=function(g,now,fk){l0(g,now,fk);for(const z of g.zn)if(z.k==='totem')light(z.x,z.y,.6,z.at!=null&&z.t-z.at<.2?72:46,z.vt==='torreta'?'#ffb84a':z.vt==='espinho'?'#7ae04a':LZE[z.el||0],.8);else if(z.k==='chuva'&&z.c.id==='meteoros'&&z.dur-z.t<.3)light(z.x,z.y,.5,54,'#ff8a30',.8);for(const f of g.fx)if(f.k==='feixe'&&f.L){const k=1-f.t/f.d;for(const t of[.35,.95])light(f.x+Math.cos(f.a)*f.L*t,f.y+Math.sin(f.a)*f.L*t,.5,60,LZE[f.el],k)}}}
/* ---------- lacaios novos ---------- */
Object.assign(EMODEL,{
 petEsqArq:mh({s:.98,sk:M.bone,t:'ossos',cab:'cranio',c:'#4a3a6a',c2:'#3a2c54',ol:'#c86aff',ch:'capuz',cc:'#4a3a6a',alj:'#5a3a7a',w:'curto',wC:ARC('#d8d0b8','#c86aff',2)}),
 petEsqMago:mh({s:1,sk:M.bone,t:'manto',c:'#2f4a72',c2:'#8fd0ff',tr:'#c8e8ff',cab:'cranio',ol:'#8fe6ff',ch:'capuz',cc:'#2f4a72',gema:'#8fe6ff',w:'cajado',wC:ARC('#c8c0a8','#8fe6ff',3)}),
 petGolem:(g,f)=>{mon(g,{s:1.5,fat:1.62,sk:'#b06a5e',t:'nu',barriga:'#cc8a78',c:'#5a2a28',c2:'#6a4a3c',cab:'troll',big:.72,ol:'#c86aff',presa:.012,descalco:1,om:'couro',oc:'#4a3a44',mg:'#4a3a44',w:'',gema:'#c86aff',corc:.3},f)}});
