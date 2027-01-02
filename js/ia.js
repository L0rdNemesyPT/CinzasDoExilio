'use strict';
/* ===== COMO LUTAM OS MONSTROS =====
   Cada criatura tem um papel (IAP) e cada grupo uma memória comum (G.iag[e.gr]: sala, chefe, ronda).
   sim.js chama daqui: iaGrupo ao criar um grupo, iaDorme enquanto não deram por ti, iaAge antes de cada decisão, iaRumo ao andar.
   Tudo corre dentro do passo e só usa G, para dar igual em todos os telemóveis do co-op. Os chefes não passam por aqui.
   Campos do monstro: gr grupo · oc escondido · gu guarda levantada · cv a lançar · fj a afastar-se (fd para onde, fv com que pressa) · pz parado a preparar · ia intervalos */
const IAP={lobo:'matilha',sabujo:'matilha',aranha:'matilha',diabrete:'matilha',sangueS:'matilha',guarda:'escudo',templario:'escudo',runico:'escudo',caranguejo:'escudo',
 arqueiro:'atira',runicoA:'atira',magoG:'atira',magoL:'atira',vidrado:'atira',olho:'atira',serafim:'atira',sapo:'atira',exilada:'atira',xama:'cura',cultista:'pacto',
 harpia:'voa',espetro:'voa',gargula:'voa',orc:'carga',demonio:'carga',coveiro:'carga',troll:'pedra',golemP:'pedra',petreo:'pedra',
 esqueleto:'cova',mumia:'cova',afogado:'cova',escorpiao:'cova',planta:'cova',goblin:'ladrao',lancador:'lanca',exilado:'rival'};
/* quem salta para o lado quando vê o golpe vir */
const IAE=new Set(['goblin','lobo','diabrete','exilado','exilada','runico','harpia','sabujo']);
/* o que o Guia diz de cada papel */
const IAD=[['Matilhas','#ffb84a','matilha','Abrem para os lados, cercam-te e saltam-te em cima. Se matares primeiro quem manda, os outros recuam um instante.'],['Escudeiros','#c8d0da','escudo','Levantam a guarda e sofrem metade do dano. Ficam à frente de quem dispara. Atordoa-os e a guarda cai.'],['Atiradores','#8fd0ff','atira','Afastam-se quando chegas perto e escondem-se atrás das paredes quando estão feridos.'],['Curandeiros','#8cff6a','cura','Param para curar o aliado mais ferido. Atordoar ou congelar interrompe.'],['Fanáticos','#c57aff','pacto','Lançam um pacto que deixa um aliado mais rápido e mais forte. Também se interrompe.'],['Voadores','#a8c8ff','voa','Batem e fogem, e voltam por outro lado.'],['Brutos','#ff8a5a','carga','Correm a direito contra ti. Se baterem numa parede, ficam atordoados.'],['Gigantes','#d0b890','pedra','Atiram pedras a quem fica longe.'],['Enterrados','#c8b070','cova','Alguns grupos esperam debaixo do chão. Um montinho de terra a mexer-se denuncia-os.'],['Saqueadores','#ffe45a','ladrao','Feridos, fogem para chamar quem estiver por perto.'],['Lanceiros','#e0e0c0','lanca','Mantêm-te à distância da lança e dão uma estocada comprida.'],['Exilados Rivais','#ffd95a','rival','Rolam para fora dos golpes e bebem um frasco quando estão mal.']];
const iaPode=e=>!e.boss&&!e.imo&&!e.gate&&!e.fg&&!(G.over&&!G.win),iaG=e=>G.iag&&G.iag[e.gr]||null;
/* intervalo de cada manha: a primeira vez vem cedo. Só olha; marca-se com iaM quando sai mesmo */
const iaQ=(e,k,v)=>{const q=e.ia||(e.ia={});if(q[k]==null)q[k]=G.t+v*rnd(0,.16);return q[k]<=G.t},iaM=(e,k,v)=>{e.ia[k]=G.t+v*rnd(.85,1.2)};
const iaLonge=e=>!!(MOB[e.k].pj||IAP[e.k]==='cura'||IAP[e.k]==='pacto');
/* ---------- criar um grupo ---------- */
/* às vezes os da frente trazem atrás quem dispara, cura ou lança pactos (só criaturas desta dungeon) */
function iaMistura(k,ks,n,i){if(G.L<6||n<4||i<n-2||MOB[k].big||MOB[k].pj)return k;if(i===n-2||!G.iaK)G.iaK=Math.random()<.4?pick(ks.filter(q=>q!==k&&iaLonge(MOB[q]&&{k:q})).concat(k)):k;return G.iaK}
function iaGrupo(r,L){if(!L.length)return;const A0=G.iag||(G.iag=[null]),g={r,l:L.find(e=>e.rar===2)||L[0],x:0,y:0,t:0,sv:0},id=A0.push(g)-1,pp=IAP[L[0].k];for(const e of L)e.gr=id;
 if(pp==='cova'&&G.L>=3&&g.l.rar<2&&!r.boss&&Math.random()<.5){for(const e of L)if(IAP[e.k]==='cova')e.oc=1}else if(!L[0].big&&!r.boss&&Math.random()<.45)g.rd=1}
/* ---------- antes de te verem ---------- */
function iaSurge(e){if(!e.oc)return;e.oc=0;e.aw=1;e.pz=.45;e.cd=Math.max(e.cd,.6);fxp({k:'pedras',x:e.x,y:e.y,r:.7,d:.45});burst(e.x,e.y,'#8a7450',5,.2)}
function iaDorme(e,h,d,dt){
 if(e.oc){if(!e.ocT&&d<6.8&&los(e.x,e.y,h.x,h.y))e.ocT=G.t;if(e.ocT&&(d<2.5||G.t-e.ocT>2.4)){ftx(e.x,e.y,'Emboscada!','#ffb84a',1);say('boom');wake(e)}return true}
 const g=iaG(e);if(!g||!g.rd||d>17||e.pin>0)return false;
 if(g.t<G.t){g.t=G.t+rnd(4,8);const[x,y]=spot(g.r,.7);g.x=x;g.y=y;g.ok=losW(g.l.x,g.l.y,x,y)}
 if(g.ok){const X=g.x+Math.cos(e.id*2.4)*.8-e.x,Y=g.y+Math.sin(e.id*2.4)*.8-e.y,l=Math.hypot(X,Y);if(l>.45)mv(e,X/l,Y/l,Math.min(1.1,e.sp*.45)*dt)}
 return false}
/* acordou um, acorda o grupo; e quem estava debaixo do chão sai */
function iaAcorda(e){if(e.gr)for(const q of G.mobs)if(q.gr===e.gr&&!q.dead)q.aw=1;for(const q of G.mobs)if(q.oc&&q.aw&&!q.dead)iaSurge(q)}
/* ---------- manhas ---------- */
const iaFoge=(e,X,Y,t,v)=>{const b=goodDir(e.x,e.y,X,Y,Math.min(3,e.sp*v*t+.4));if(b.v<.6)return false;e.fj=t;e.fd=b;e.fv=v;return true};
const iaLinha=(e,a,len,w,dl,m,o)=>G.tg.push(Object.assign({k:'l',x:e.x,y:e.y,a,len,w,t:0,dl,dm:e.dm*m,el:e.el,src:e},o));
/* alguém a disparar ou a bater em e? (X,Y de onde vem) */
function iaVem(e,h){for(const p of G.pr){if(p.foe||p.hs&&p.hs.has(e))continue;const X=e.x-p.x,Y=e.y-p.y,l=Math.hypot(X,Y);if(l<2.2&&l>.3&&(X*p.dx+Y*p.dy)/l>.9)return[p.dx,p.dy,1]}if(h.act&&h.tg===e&&h.act.t!=null){const X=e.x-h.x,Y=e.y-h.y,l=Math.hypot(X,Y)||1;if(l<2.2)return[X/l,Y/l,0]}return null}
/* devolve true quando a manha ocupa este passo */
function iaAge(e,h,d,dt,v){if(e.oc)iaSurge(e);if(!iaPode(e))return false;const pp=IAP[e.k],g=iaG(e),k=e.pin>0,hp=e.hp/e.mhp,ux=(h.x-e.x)/(d||1),uy=(h.y-e.y)/(d||1);
 if(e.gu>0){e.gu-=dt;if(e.gu<=0)e.cd=Math.min(e.cd,.1)}
 if(e.pz>0){e.pz-=dt;return true}
 if(e.cv){const c=e.cv;c.t-=dt;if(c.al.dead||Math.hypot(c.al.x-e.x,c.al.y-e.y)>7.5){e.cv=null;return false}e.dir=dirOf(c.al.x-e.x,c.al.y-e.y);e.atk=clamp(c.t/c.d,0,1);if(c.t<=0){e.cv=null;e.atk=0;iaLanca(e,c)}return true}
 if(e.fj>0&&!k){e.fj-=dt;const b=e.fd;if(mv(e,b.X,b.Y,e.sp*e.fv*v*dt)<.002)e.fj=0;if(e.fj<=0){if(e.fm){e.fm();e.fm=null}else e.dir=dirOf(h.x-e.x,h.y-e.y)}return true}
 if(d>9||!pp)return false;
 /* salta para o lado do golpe */
 if(!k&&G.L>=3&&IAE.has(e.k)&&iaQ(e,'esq',6.5)){const q=iaVem(e,h);if(q){iaM(e,'esq',Math.random()<.5?6.5:1.5);if(e.ia.esq>G.t+2){const s=Math.random()<.5?1:-1;if(q[2]?iaFoge(e,-q[1]*s,q[0]*s,.2,Math.max(2.2,6/e.sp)):iaFoge(e,q[0],q[1],.22,Math.max(2,5.5/e.sp)))return true}}}
 /* perdeu-se quem mandava */
 if(pp==='matilha'&&g&&g.l.dead&&g.l!==e&&!e.md){e.md=1;if(!k&&iaFoge(e,-ux,-uy,rnd(.7,1.2),1)){if(!g.rc){g.rc=1;ftx(e.x,e.y,'A matilha recua','#d8c8a0',1)}return true}}
 if(e.cd>.05&&e.vt&&!(e.atkT>0)){e.vt=0;if(!k){const s=Math.random()<.5?1:-1;if(iaFoge(e,-ux*.5-uy*s,-uy*.5+ux*s,rnd(.45,.8),1.15))return true}}
 const ve=()=>los(e.x,e.y,h.x,h.y);
 switch(pp){
  case'matilha':if(!k&&G.L>=4&&d>1.9&&d<3.8&&iaQ(e,'bote',7)&&losW(e.x,e.y,h.x,h.y)){iaM(e,'bote',7);e.fj=Math.min(.34,(d-.9)/7.5);e.fd={X:ux,Y:uy};e.fv=7.5/e.sp;e.fm=()=>{e.cd=0};fxp({k:'onda',x:e.x,y:e.y,r:.45,c:'#e8d8b0',d:.22});return true}break;
  case'escudo':if(!(e.gu>0)&&d<5.5&&iaQ(e,'gua',8)&&ve()){iaM(e,'gua',8);e.gu=1.8;fxp({k:'onda',x:e.x,y:e.y,r:.55,c:'#c8d8e8',d:.25})}break;
  case'atira':case'cura':case'pacto':
   if(!k&&d<2.4&&iaQ(e,'rec',4.5)){iaM(e,'rec',4.5);if(iaFoge(e,-ux,-uy,.75,1.3))return true}
   if(!k&&hp<.5&&!e.ab&&d<7){e.ab=1;const c=iaAbrigo(e,h);if(c){const X=c[0]-e.x,Y=c[1]-e.y,l=Math.hypot(X,Y)||1;e.fj=Math.min(2,l/(e.sp*1.3));e.fd={X:X/l,Y:Y/l};e.fv=1.3;e.fm=()=>{e.pz=.9};return true}}
   if(pp==='cura'&&iaQ(e,'mag',6)){let b=null;for(const q of near(e.x,e.y,6))if(q!==e&&!q.boss&&!q.imo&&q.aw&&q.hp<q.mhp*.7&&(!b||q.hp/q.mhp<b.hp/b.mhp))b=q;if(b){iaM(e,'mag',6);e.cv={k:'cura',al:b,t:1,d:1};return true}}
   if(pp==='pacto'&&iaQ(e,'mag',8)){const L=near(e.x,e.y,5.5).filter(q=>q!==e&&!q.boss&&!q.imo&&q.aw&&!(q.fud>G.t)&&!iaLonge(q));if(L.length){iaM(e,'mag',8);e.cv={k:'pacto',al:pick(L),t:.9,d:.9};return true}}
   /* disparam juntos */
   if(g&&d<=e.r&&e.cd<.55&&ve()){if(e.cd<=0)g.sv=G.t+.12;else if(g.sv>G.t)e.cd=0}break;
  case'voa':if(d<=e.r&&e.cd<=0)e.vt=1;break;
  case'carga':if(!k&&G.L>=4&&d>2.6&&d<6.2&&iaQ(e,'car',8.5)&&losW(e.x,e.y,h.x,h.y)){iaM(e,'car',8.5);const len=Math.min(7,d+1.6);e.dir=dirOf(ux,uy);e.pz=1.05;e.atkT=.9;e.cd=Math.max(e.cd,1.3);iaLinha(e,Math.atan2(uy,ux),len,.55,.9,1.5,{dash:1,fn:g=>{if(e.dead||Math.hypot(e.x-g.x,e.y-g.y)>len-.7)return;e.stn=1.3;ftx(e.x,e.y,'Contra a parede!','#ffe34a',1);fxp({k:'pedras',x:e.x,y:e.y,r:1,d:.45})}});return true}break;
  case'pedra':if(d>2.8&&d<7.5&&iaQ(e,'ped',7.5)&&ve()){iaM(e,'ped',7.5);e.dir=dirOf(ux,uy);e.pz=.8;e.atkT=.8;e.cd=Math.max(e.cd,1);cirM(h.x,h.y,1.15*(e.ar||1),1.15,e.dm*1.15,0,e);return true}break;
  case'lanca':if(G.L>=4&&d>1.3&&d<3.1&&iaQ(e,'est',7)&&ve()){iaM(e,'est',7);e.dir=dirOf(ux,uy);e.pz=.75;e.atkT=.7;e.cd=Math.max(e.cd,.9);iaLinha(e,Math.atan2(uy,ux),3.3,.32,.65,1.35);return true}break;
  case'ladrao':if(!k&&hp<.4&&!e.md){e.md=1;if(iaFoge(e,-ux,-uy,1.3,1.25)){ftx(e.x,e.y,'Chama ajuda!','#ffe45a',1);e.fm=()=>{e.fur=5;e.fud=G.t+5;let n=0;for(const q of G.mobs)if(!q.aw&&!q.dead&&!q.boss&&!q.imo&&Math.hypot(q.x-e.x,q.y-e.y)<7&&n++<6)wake(q);fxp({k:'onda',x:e.x,y:e.y,r:n?4:1.2,c:'#ffe45a',d:.5})};return true}}break;
  case'rival':if(hp<.35&&!e.fr){e.fr=1;e.hp=Math.min(e.mhp,e.hp+e.mhp*.25);e.pz=.4;say('frasco');ftx(e.x,e.y,'Bebeu um frasco','#ff7a6a',1);fxp({k:'cura',x:e.x,y:e.y,c:'#ff7a6a',d:.6});return true}}
 return false}
function iaLanca(e,c){const q=c.al;fxp({k:'onda',x:e.x,y:e.y,r:.7,c:c.k==='cura'?'#8cff6a':'#c57aff',d:.3});if(c.k==='cura'){const v=Math.min(q.mhp-q.hp,q.mhp*(q.rar===2?.1:.22));q.hp+=v;fxp({k:'cura',x:q.x,y:q.y,c:'#8cff6a',d:.6});ftx(q.x,q.y,'Curado','#8cff6a')}else{q.fud=G.t+5;q.fur=5;fxp({k:'onda',x:q.x,y:q.y,r:.9,c:'#c57aff',d:.4});ftx(q.x,q.y,'Pacto','#c57aff')}say('magia')}
/* um canto perto onde o herói não o vê */
function iaAbrigo(e,h){const a0=Math.random()*6.28;for(const r of[1.6,2.6,3.6])for(let i=0;i<8;i++){const x=e.x+Math.cos(a0+i*.785)*r,y=e.y+Math.sin(a0+i*.785)*r;if(walk(x,y)&&!los(x,y,h.x,h.y)&&losW(e.x,e.y,x,y))return[x,y]}return null}
/* ---------- por onde andam ---------- */
/* mexe no rumo já escolhido; devolve [vx,vy]. d: distância, direto: vê-te e não há paredes no meio */
function iaRumo(e,h,d,vx,vy,direto){if(!iaPode(e)||!direto||!(vx||vy))return[vx,vy];const pp=IAP[e.k];
 /* cercar: os pares por um lado, os ímpares pelo outro */
 if((pp==='matilha'||pp==='ladrao'||pp==='voa')&&d>1.5&&d<5.5){const s=(e.id&1?1:-1)*Math.min(.9,(d-1.3)*.45)*(e.id%3?1:.35);return[vx-vy*s,vy+vx*s]}
 /* escudeiros: até 4 s à frente de quem dispara */
 if(pp==='escudo'&&d>2.6&&e.gr){if(e.prT==null)e.prT=G.t+4;if(e.prT>G.t){const a=G.mobs.find(q=>q.gr===e.gr&&q!==e&&!q.dead&&iaLonge(q));if(a){const X=a.x+(h.x-a.x)*.35-e.x,Y=a.y+(h.y-a.y)*.35-e.y,l=Math.hypot(X,Y);if(l<.35)return[0,0];return[X/l,Y/l]}}}
 return[vx,vy]}
/* pressa: com a guarda levantada anda-se devagar */
const iaPressa=e=>e.gu>0?.55:1;
/* dano que passa pela guarda */
function iaGuarda(e,c){if(!(e.gu>0))return 1;if(c.id&&(e.mst||0)<G.t){e.mst=G.t+.5;ftx(e.x,e.y,'Bloqueou','#c8d8e8')}return .5}
/* atordoado ou congelado: larga o que estava a fazer */
function iaLarga(e){if(e.cv){e.cv=null;e.atk=0;ftx(e.x,e.y,'Interrompido','#ffe34a',1)}if(e.gu>0){e.gu=0;ftx(e.x,e.y,'Guarda partida','#ffe34a')}e.fj=0;e.fm=null}
/* ---------- à vista (só desenho) ---------- */
function iaMonte(o,now){const j=o.ocT?Math.round(Math.sin(now/40+o.id)*1.6):0,s=spr('iamonte|'+o.id%3,g=>{const v=o.id%3,E=om('#5a4528','n'),F=om('#7a6038','n'),K=om('#a8946a','n');g.sph(0,0,-.05,.36,.3,.16,E).sph(.1,-.06,-.02,.24,.2,.17,F).sph(-.12,.08,-.03,.2,.18,.13,F);for(let i=0;i<8;i++)g.sph(Math.cos(i*.8+v)*.36,Math.sin(i*.8+v)*.3,0,.05,.05,.04,i&1?E:F);g.push().t(.06,-.02,.1).ry(.5+v*.3).cyl(0,0,0,.022,.016,.16,K).sph(0,0,.16,.03,.03,.022,K).pop();g.push().t(-.1,.06,.07).rx(.6).cyl(0,0,0,.018,.014,.12,K).pop()});
 ctx.drawImage(s.c,Math.round(isoX(o.x,o.y)+OX)-s.ax+j,Math.round(isoY(o.x,o.y)+OY)-s.ay-(o.ocT?1:0));if(o.ocT||hash(o.id,now/300|0)>.7){ctx.fillStyle='#b89a68';for(let i=0;i<(o.ocT?4:1);i++)ctx.fillRect(isoX(o.x,o.y)+OX-9+(hash(now/90|0,o.id+i)*18|0)|0,isoY(o.x,o.y)+OY-6-(hash(o.id+i,now/90|0)*6|0)|0,1,1)}}
/* chapa curva à frente de quem tem a guarda levantada; q: ângulo no ecrã */
function iaChapa(X,Y,q,f,now,R0,c1,c2){const x=X+Math.cos(q)*3,y=Y-11+Math.sin(q)*2;ctx.lineCap='round';for(const[R,w,c,u,al]of[[R0,4,'#1a1e26',1,.8],[R0,2.4,c1,.95,.95],[R0+.4,1,c2,.62,.6+.35*Math.sin(now/90)]]){ctx.globalAlpha=al*f;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(x,y,R,R*1.02,0,q-u,q+u);ctx.stroke()}ctx.globalAlpha=1;ctx.lineWidth=1;ctx.lineCap='butt'}
function iaVe(o,now){const X=isoX(o.x,o.y)+OX,Y=isoY(o.x,o.y)+OY;
 if(o.gu>0){const h=o.tg&&!o.tg.dead?o.tg:G.h;iaChapa(X,Y,Math.atan2(isoY(h.x,h.y)-isoY(o.x,o.y),isoX(h.x,h.y)-isoX(o.x,o.y)),Math.min(1,o.gu*3),now,13,'#8a98a8','#f0f6ff')}
 if(o.cv){const c=o.cv,k=1-c.t/c.d,q=c.k==='cura'?['#8cff6a','#2e6a24']:['#c57aff','#4a1a74'],U=isoX(c.al.x,c.al.y)+OX,V=isoY(c.al.x,c.al.y)+OY,y0=Y-isoZ0(o)-5|0;for(let i=0;i<12;i++){const p=(i/12+now/1100)%1,x=lerp(X,U,p)|0,y=(lerp(Y,V,p)-11-Math.sin(p*3.14)*13)|0;ctx.globalAlpha=.3+.3*k;ctx.fillStyle=q[1];ctx.fillRect(x-1,y-1,4,4);ctx.globalAlpha=.6+.4*k;ctx.fillStyle=q[0];ctx.fillRect(x,y,2,2)}ctx.globalAlpha=1;ctx.fillStyle='#0e0a0c';ctx.fillRect(X-9|0,y0-1,18,4);ctx.fillStyle=q[1];ctx.fillRect(X-8|0,y0,16,2);ctx.fillStyle=q[0];ctx.fillRect(X-8|0,y0,Math.round(16*k),2)}}
const isoZ0=o=>isoY(0,0)-isoY(0,0,eH(o));
