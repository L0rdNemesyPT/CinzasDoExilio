'use strict';
/* ===== GERAÇÃO PROCEDURAL DO CENÁRIO =====
   Só aspeto. O mapa (casas, salas, obstáculos, monstros) já vem feito de genMap e não é tocado: aqui lê-se e enfeita-se.
   Não gasta Math.random; tudo sai da forma do mapa, por isso o mesmo mapa fica sempre igual.
   - pgChao: raízes, trepadeiras e fendas que crescem a partir das paredes, e pequenas cenas nas salas (acampamento, ossada, ruína, ritual, roda de cogumelos...);
   - pgPlanta: ervas, canas, cristais e gavinhas gerados por regras, que abanam com o vento e se afastam do herói (sem colisão);
   - pgDeco: rochas, árvores e ossos com tamanho e rotação diferentes.
   GR.pg: 1 ligado, 0 desligado. */
/* pl: plantas [tipo, cor de baixo, cor de cima, altura], qt: quantas, ra: o que cresce das paredes, ce: cenas */
const PVB={praia:{pl:[['lam','#8a7a3a','#d8c878',.36]],qt:.4,ra:'seca',ce:['acamp','batalha','naufrag']},bosque:{pl:[['lam','#2f4a1e','#86a84a',.3],['flor','#2f4a1e','#e8d878',.3],['feto','#2c4a20','#78a048',.3]],qt:.75,ra:'raiz',ce:['roda','acamp','horta']},
 cripta:{pl:[['lam','#3a4428','#7a8450',.2]],qt:.2,ra:'fenda',ce:['ossada','ritual','ruina']},solar:{pl:[['lam','#3a3a24','#80784a',.2]],qt:.14,ra:'hera',ce:['livros','ruina','ritual']},
 dunas:{pl:[['lam','#8a6a34','#d8b868',.3]],qt:.32,ra:'seca',ce:['ossada','acamp','ruina']},minas:{pl:[['cris','#8a6a1a','#ffd86a',.2]],qt:.2,ra:'fenda',ce:['acamp','mina','ossada']},
 tumulo:{pl:[['lam','#7a6230','#c0a058',.2]],qt:.18,ra:'fenda',ce:['ossada','ritual','ruina']},cidadela:{pl:[['lam','#4a5a2a','#98a85a',.22],['flor','#4a5a2a','#f0ecf4',.26]],qt:.22,ra:'hera',ce:['ruina','batalha','livros']},
 pantano:{pl:[['cana','#3a4a20','#7a8a3c',.44],['lam','#38481e','#7c8a3e',.32]],qt:.75,ra:'raiz',ce:['ritual','ossada','roda']},selva:{pl:[['feto','#1f4a22','#6cb04a',.36],['lam','#24501e','#7ab84a',.34],['flor','#24501e','#f07a9a',.32]],qt:.85,ra:'cipo',ce:['ruina','roda','ritual']},
 esgoto:{pl:[['cogu','#a8b088','#a8f060',.2]],qt:.22,ra:'lodo',ce:['ossada','naufrag','ruina']},templo:{pl:[['cris','#5a2a8a','#d8a0ff',.24]],qt:.24,ra:'runa',ce:['ritual','ossada','ruina']},
 gelo:{pl:[['cris','#5a9ac8','#e8f8ff',.26],['lam','#7a8a90','#e4eef4',.24]],qt:.42,ra:'gelo',ce:['acamp','ossada','batalha']},fortaleza:{pl:[['cris','#6aa0c4','#e8f8ff',.2]],qt:.2,ra:'gelo',ce:['batalha','acamp','ruina']},
 forja:{pl:[['cris','#2a1c1e','#8a3a24',.26],['lam','#241a1a','#6a3a26',.22]],qt:.32,ra:'brasa',ce:['ossada','batalha','mina']},trono:{pl:[['cris','#2a2022','#8a4030',.22]],qt:.2,ra:'brasa',ce:['batalha','ossada','ritual']},
 vazio:{pl:[['gav','#2a1840','#a060e8',.36],['cris','#3a1a6a','#b880ff',.26]],qt:.42,ra:'runa',ce:['ritual','ossada']},porto:{pl:[['lam','#3a4a30','#78905a',.22]],qt:.2,ra:'lodo',ce:['naufrag','batalha','acamp']},
 vidro:{pl:[['cris','#7ab0c8','#f0fcff',.24]],qt:.28,ra:'gelo',ce:['ruina','ritual']},ossario:{pl:[['gav','#6a5c40','#d8c8a0',.3]],qt:.24,ra:'fenda',ce:['ossada','ritual','ossada']},catedral:{pl:[['lam','#3c2c40','#8a6a88',.2]],qt:.14,ra:'hera',ce:['livros','ritual','ruina']},
 costaM:{pl:[['lam','#5c6450','#a8ac8a',.32]],qt:.42,ra:'seca',ce:['naufrag','ossada','batalha']},jardim:{pl:[['flor','#3a5a2a','#f0f0e8',.34],['lam','#3a5a2a','#8aa858',.3],['flor','#3a5a2a','#e89ab0',.32]],qt:.75,ra:'hera',ce:['roda','horta','ruina']},
 muralha:{pl:[['cris','#7a88c0','#f0f4ff',.22]],qt:.22,ra:'gelo',ce:['batalha','ruina']},coracao:{pl:[['gav','#4a0c1c','#e04a5a',.4]],qt:.5,ra:'carne',ce:['ossada','ritual']}};
/* o que cresce: [cor escura, cor clara, grossura, casas, ramos, folhas] */
const PVR={raiz:['#2e2216','#7a5c3a',2.6,3.4,.16,0],seca:['#5a4628','#a08450',1.6,2.4,.14,0],cipo:['#1c3a18','#4f8a34',2,4,.2,'#7cc048'],hera:['#24341c','#4a6a30',1.5,3,.24,'#6a9040'],fenda:['#15120f','#a09684',1.7,2.8,.15,0],gelo:['#5c8cae','#f4fcff',1.4,3.2,.2,0],brasa:['#1a0e0c','#e8641e',1.8,2.8,.15,0],runa:['#2a1444','#a060f0',1.5,2.8,.17,0],lodo:['#1f2c16','#5a8030',2.2,2.4,.16,0],carne:['#3a0a16','#c04050',2.5,3.6,.18,0]};
const pgOn=()=>GR.pg===1;
/* sorte própria do mapa: não mexe na do jogo */
function pgSeme(m){let s=m.N*31+(m.b.length*977);for(const r of m.rooms||[])s=Math.imul(s^(r.cx*73+r.cy*151+7),16777619)>>>0;let i=0;return()=>hash(s%100003+(i++),i*7+s%991)}
function pgChao(m,cx,ox,oy){m.pv=[];const P=PVB[m.b];if(!pgOn()||!P||m.th||!(m.rooms||[]).length)return;const N=m.N,at=(x,y)=>x<0||y<0||x>=N||y>=N?0:m.t[y*N+x],r=pgSeme(m),R=m.rooms,cen=(x,y)=>R.some(o=>Math.hypot(o.cx+.5-x,o.cy+.5-y)<2.75),cor=[[1,0],[0,1],[-1,0],[0,-1]];
 const dot=(x,y,w,c,a)=>{cx.globalAlpha=a;cx.fillStyle=c;const q=Math.max(1,Math.round(w));cx.fillRect(Math.round(isoX(x,y)-ox-q/2),Math.round(isoY(x,y)-oy-q/4),q,Math.max(1,Math.round(q*.6)))};
 /* 1. o que cresce das paredes */
 const K=PVR[P.ra],cres=(x,y,a,w,L,f)=>{const p=[];let sd=r()*90;for(let i=0;i<L*13;i++){const q=w*(1-i/(L*13)*.8);if(at(x|0,y|0)!==FL||cen(x,y))break;p.push([x,y,q]);a+=(noise(i*.17,sd)-.5)*.62;x+=Math.cos(a)*.075;y+=Math.sin(a)*.075;if(f<2&&i>7&&r()<K[4]*.42)cres(x,y,a+(r()<.5?-1:1)*(.5+r()*.5),q*.72,L*(.3+r()*.3),f+1)}
  const du=/fenda|brasa|runa|gelo/.test(P.ra);
  for(const[X,Y,q]of p)dot(X+.02,Y+.03,q+1.4,K[0],du?.6:.7);if(P.ra==='fenda')for(const[X,Y,q]of p){dot(X,Y,q,K[0],.75);if(q>.8)dot(X+.05,Y+.05,1,K[1],.35)}else for(const[X,Y,q]of p)dot(X,Y,q*.62,K[1],du?.62:.8);
  if(K[5])p.forEach(([X,Y],i)=>{if(i%4===2)dot(X+(r()-.5)*.22,Y+(r()-.5)*.22,2+r()*1.6,r()<.5?K[5]:K[1],.92)})};
 const E=[];for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(at(x,y)===FL)for(const[a,b]of cor)if(at(x+a,y+b)===WA)E.push([x,y,a,b]);
 for(const[x,y,a,b]of E)if(r()<.12){const u=a?(a>0?.97:.03):r(),v=b?(b>0?.97:.03):r();cres(x+u,y+v,Math.atan2(-b,-a)+(r()-.5)*.9,K[2]*(.8+r()*.5),K[3]*(.5+r()*.6),0)}
 cx.globalAlpha=1;
 /* 2. uma cena por sala, longe do meio e das passagens */
 const Q=[],poe=(k,x,y,v)=>{if(at(x|0,y|0)===FL)Q.push([x+y,k,v==null?r()*3|0:v,x,y])},roda=(k,x,y,n,q)=>{for(let i=0;i<n;i++){const a=i*6.283/n+.2;poe(k,x+Math.cos(a)*q,y+Math.sin(a)*q)}},esp=(L,x,y,n,q)=>{for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r())*q;poe(L[r()*L.length|0],x+Math.cos(a)*d,y+Math.sin(a)*d)}};
 const CE={acamp:(x,y)=>{poe('cinza',x,y);roda('seixo',x,y,6,.36);poe('corda',x+.75,y-.1);poe('garrafa',x-.6,y+.3);poe('tabua',x+.1,y+.75);poe('tabua',x-.72,y-.35)},ossada:(x,y)=>{esp(['ossinho'],x,y,9,.8);esp(['cranio'],x,y,3,.55);poe('espadaP',x+.35,y-.35)},ruina:(x,y)=>{esp(['entulho','entulho','caco'],x,y,8,.9);poe('runaP',x,y);poe('runaP',x+.5,y+.25)},
  ritual:(x,y)=>{roda('cera',x,y,6,.72);poe('cranio',x,y);poe('runaP',x+.25,y+.2);cx.strokeStyle='rgba(120,20,30,.55)';cx.lineWidth=1;for(const q of[.52,.6]){cx.beginPath();cx.ellipse(isoX(x,y)-ox,isoY(x,y)-oy,q*33.9,q*17,0,0,7);cx.stroke()}},roda:(x,y)=>{roda('cogu',x,y,9,.78);esp(['tufo','flor'],x,y,3,.4)},horta:(x,y)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)poe((i+j)&1?'feto':'flor',x+i*.42,y+j*.42)},
  livros:(x,y)=>{esp(['livro','papel'],x,y,8,.75);poe('cera',x+.1,y)},batalha:(x,y)=>{esp(['flecha','flecha','espadaP','ossinho'],x,y,8,.95);poe('cranio',x,y)},naufrag:(x,y)=>{esp(['tabua','tabua','corda'],x,y,6,.8);poe('garrafa',x+.3,y-.2);poe('peixe',x-.35,y+.4)},mina:(x,y)=>{esp(['seixo','entulho','sucata'],x,y,8,.8);poe('tabua',x+.2,y+.5)}};
 for(const o of R){if(o.start)continue;const B=[];for(let y=o.cy-o.h;y<=o.cy+o.h;y++)for(let x=o.cx-o.w;x<=o.cx+o.w;x++){if(cen(x+.5,y+.5))continue;let ok=1;for(let a=-1;a<2&&ok;a++)for(let b=-1;b<2;b++)if(at(x+a,y+b)!==FL){ok=0;break}if(ok)B.push([x+.5,y+.5])}const n=o.boss?2:B.length>14?2:1;for(let i=0;i<n&&B.length;i++){if(!o.boss&&r()>.85)continue;const[x,y]=B.splice(r()*B.length|0,1)[0];CE[P.ce[r()*P.ce.length|0]](x,y)}}
 Q.sort((a,b)=>a[0]-b[0]);for(const[,k,v,x,y]of Q){const s=spr(`mi|${k}|${v}`,g=>MIU[k](g,v));cx.drawImage(s.c,Math.round(isoX(x,y))-s.ax-ox,Math.round(isoY(x,y))-s.ay-oy)}
 /* 3. plantas em manchas, encostadas às paredes, aos objetos e à água */
 const sd=r()*50,ce=(x,y)=>Q.some(q=>Math.hypot(q[3]-x,q[4]-y)<.4);for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){if(at(x,y)!==FL)continue;const L=cor.filter(([a,b])=>{const t=at(x+a,y+b);return t===WA||t===LQ||t===OB});if(!L.length)continue;const z=noise(x*.38+sd,y*.38+sd);if(z<.56-P.qt*.42)continue;const n=1+(r()*(1.5+P.qt*3.4)|0);
  for(let i=0;i<n;i++){const[a,b]=L[r()*L.length|0],e=.14+r()*r()*.5,X=x+(a?(a>0?1-e:e):.08+r()*.84),Y=y+(b?(b>0?1-e:e):.08+r()*.84);if(cen(X,Y)||ce(X,Y))continue;m.pv.push({x:X,y:Y,k:P.pl[Math.min(P.pl.length-1,r()*r()*P.pl.length*1.35|0)],v:r()*5|0,f:r()*6.28})}}}
/* ---------- plantas feitas por regras: v escolhe a forma, q a inclinação (-1, 0, 1) ---------- */
const PVF={
 lam:(g,a,b,h,v,q)=>rep(6+v%3,i=>{const H=h*(.6+.5*hash(i,v+3)),t=hash(v,i)*6.28,w=.026;g.push().t(hash(i,v)*.2-.1,hash(v+9,i)*.2-.1,0).rz(t).ry(.12+.3*hash(i,v+7)).rz(-t).ry(q*.2).box(0,0,0,w,w*1.4,H*.55,a).t(0,0,H*.55).ry(q*.22).rz(t).ry(.2).box(0,0,0,w*.8,w,H*.45,b).pop()}),
 cana:(g,a,b,h,v,q)=>{PVF.lam(g,a,b,h*.7,v,q);rep(3,i=>g.push().t(hash(i,v)*.2-.1,hash(v,i)*.2-.1,0).ry(q*.16+hash(i,v)*.16-.08).cyl(0,0,0,.01,.008,h*(.8+.3*hash(v,i+2)),b).cyl(0,0,h*(.72+.3*hash(v,i+2)),.026,.024,h*.26,fm('#5c3a20')).pop())},
 flor:(g,a,b,h,v,q)=>{const c=fm(b.pg||'#fff');PVF.lam(g,a,b.fo||a,h*.8,v,q);rep(2+v%3,i=>{const H=h*(.75+.4*hash(i,v+1));g.push().t(hash(i,v+4)*.24-.12,hash(v+4,i)*.24-.12,0).ry(q*.2+hash(i,v)*.2-.1).cyl(0,0,0,.008,.008,H,a).sph(0,0,H,.036,.036,.026,c).sph(0,0,H+.016,.014,.014,.014,fm('#f0b040')).pop()})},
 feto:(g,a,b,h,v,q)=>rep(6+v%2,i=>{const t=i*1.03+v;g.push().ry(q*.14).rz(t).ry(.55+.15*hash(i,v)).box(0,0,0,.012,.05,h*.55,a).t(0,0,h*.55).ry(.6).box(0,0,0,.012,.036,h*.42,b).pop()}),
 cris:(g,a,b,h,v)=>rep(3+v%3,i=>{const t=hash(i,v)*6.28,H=h*(i?.45+.45*hash(v,i):1),w=.034+.02*hash(i,v+2);g.push().t(i?Math.cos(t)*.1:0,i?Math.sin(t)*.1:0,0).rz(t).ry(i?.3+.2*hash(i,v+5):.06).cyl(0,0,0,w,w*.9,H*.62,a).cyl(0,0,H*.62,w*.9,.004,H*.38,b).pop()}),
 cogu:(g,a,b,h,v)=>rep(3+v%3,i=>{const H=h*(.5+.6*hash(i,v)),x=hash(i,v+2)*.26-.13,y=hash(v+2,i)*.26-.13;g.cyl(x,y,0,.018,.014,H,a).sph(x,y,H,.055*(.7+.5*hash(v,i)),.055*(.7+.5*hash(v,i)),.034,b)}),
 gav:(g,a,b,h,v,q)=>rep(2+v%3,i=>{const H=h*(.6+.5*hash(i,v)),s=hash(v,i)<.5?-1:1;g.push().t(hash(i,v+4)*.22-.11,hash(v+4,i)*.22-.11,0).rz(hash(i,v+1)*6.28);for(let j=0;j<5;j++)g.ry((.16+j*.09)*s+q*.05).cyl(0,0,0,.034-j*.006,.028-j*.006,H*.26,j<3?a:b).t(0,0,H*.24);g.pop()})};
/* materiais: folha e cristal deixam passar luz, como os outros do mesmo tipo */
function pgPlanta(k,v,q){const[t,a0,b0,h0]=k,a=shd(a0,1.35),b=shd(b0,1.12),h=h0*1.35;return spr(`pv|${t}|${a}|${b}|${v}|${q}`,g=>{const A=/cris/.test(t)?fm(a):laM(a,shd(a,1.25)),B=/cris|cogu/.test(t)?gm(b):t==='flor'?{pg:b}:laM(b,shd(b,.8));PVF[t](g,A,B,h,v,q)})}
function pgPoe(p,now,h){const X=h.x-p.x,Y=h.y-p.y,d=X*X+Y*Y;let q;if(d<.45&&(h.mv||d<.1))q=X-Y>0?-1:1;else{const w=Math.sin(now/900+p.f*.35+p.x*.5)+ptV(now)[0]*.5;q=w>.75?1:w<-.75?-1:0}if(p.k[0]==='cris'||p.k[0]==='cogu'||FQ<1)q=0;put(pgPlanta(p.k,p.v,q),p.x,p.y)}
/* ---------- objetos naturais com tamanho e rotação próprios ---------- */
const PVD=/^(rocha|rochaE|ossos|toco|carvalho|palmeira|pinheiro|pinheiroN|morta|cato|cogumelos|cristal|cristalG|cristalF|cristalS|espinhos|tronco|coral|ouro)$/;
function pgDeco(d){if(!pgOn()||!PVD.test(d.k))return spr(`d|${d.k}|${d.v}`,q=>DECO[d.k](q,d.v));const n=hash(d.x*2+3|0,d.y*2+11|0)*6|0;return n?spr(`d|${d.k}|${d.v}|${n}`,q=>{const s=[1,.9,.96,1.04,1.08,1.12][n];q.push().rz(n*1.05).sc(s);DECO[d.k](q,d.v);q.pop()}):spr(`d|${d.k}|${d.v}`,q=>DECO[d.k](q,d.v))}
