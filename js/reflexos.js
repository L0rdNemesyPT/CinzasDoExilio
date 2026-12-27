'use strict';
/* ===== ÁGUA, LAVA E SOMBRAS DAS TOCHAS =====
   Só desenho. As luzes que contam são as da imagem anterior: tochas, herói, feitiços, explosões e fogueiras.
   - GR.ag: água e lava com ondas, reflexo de quem está à beira e brilho das luzes;
   - GR.st: cada figura faz sombra para o lado contrário ao das luzes mais fortes. */
const agOn=()=>GR.ag===1,sbOn=()=>GR.st===1;let LZA=[],LZN=[],lzG=null;
{const l0=light;light=function(x,y,z,r,c,a=1){if((GR.ag||GR.st)&&a>.05&&LZN.length<60)LZN.push([x,y,z,r,c,a]);return l0(x,y,z,r,c,a)}}
/* começo de cada imagem; as luzes de outro sítio não contam */
function lzRoda(m){LZA=lzG===m?LZN:[];LZN=[];lzG=m}
/* a mesma figura que vai ser desenhada */
function figDe(g,o,now){if(o===g.h)return o.form?uspr('fm'+o.form,FORM[o.form],o.dir,frameOf(o)):o.w2&&g.hk2?uspr(g.hk2,g.hfn2,o.dir,frameOf(o)):uspr(g.hk,g.hfn,o.dir,frameOf(o));if(o.b)return uspr(o.boss?'B'+o.bk:o.k,o.boss?BMOD[o.bk]:EMODEL[o.k],o.dir,o.b.fly&&!o.boss?voaF(now/120+o.id):o.frz>0||o.stn>0?'i':frameOf(o));return o.m?uspr(o.m,EMODEL[o.m],o.dir,o.pk==='falcao'?voaF(now/110):frameOf(o)):uspr('gd',EMODEL.esqueleto,o.dir,frameOf(o))}
/* ---------- sombras ---------- */
let sbQ=0;
/* silhueta escura, mais fraca na cabeça. Multiplicar a imagem por ela própria apaga a sombra do sol que já traz */
function sbSil(s){if(s.k)return s.k;if(sbQ<=0)return null;sbQ--;const c=document.createElement('canvas');c.width=s.w;c.height=s.h;const x=c.getContext('2d');x.drawImage(s.c,0,0);x.globalCompositeOperation='destination-in';x.drawImage(s.c,0,0);x.drawImage(s.c,0,0);x.drawImage(s.c,0,0);const l=x.createLinearGradient(0,s.ay,0,0);l.addColorStop(0,'rgba(5,3,12,1)');l.addColorStop(1,'rgba(5,3,12,.45)');x.globalCompositeOperation='source-in';x.fillStyle=l;x.fillRect(0,0,s.w,s.h);return s.k=c}
const sbTapa=(m,x,y,a,b)=>{for(const t of[.3,.55,.8])if(m.t[Math.floor(lerp(a[1],y,t))*m.N+Math.floor(lerp(a[0],x,t))]===WA)return true;return false};
function sbUm(m,s,x,y,z=0,f=1){if(!s)return;const X=isoX(x,y)+OX,Y=isoY(x,y)+OY;if(X<-40||Y<-30||X>VW+40||Y>VH+60)return;let A=null,B=null,c=0;
 for(const l of LZA){const d=Math.hypot(x-l[0],y-l[1]),R=l[3]/27*1.75;if(d>=R||d<.22)continue;const q=Math.min(1,l[5]*1.7)*(1-d/R)*Math.min(1,(d-.22)*3);if(q<.05||A&&B&&q<=c)continue;if(sbTapa(m,x,y,l))continue;const e=[q,l,d];if(!A||q>A[0]){c=Math.max(c,B?B[0]:0);B=A;A=e}else if(!B||q>B[0]){c=Math.max(c,B?B[0]:0);B=e}else c=Math.max(c,q)}
 if(!A)return;const k=sbSil(s);if(!k)return;for(const e of[A,B]){if(!e)continue;const al=clamp((e[0]-c*.35)*1.6,0,.72)*f;if(al<.03)continue;const l=e[1],d=e[2],dx=(x-l[0])/d,dy=(y-l[1])/d,n=clamp(.35+d*.42,.45,1.45)/29.4,u=(-dy-dx)*24/33.94,v=(dx-dy)*12/33.94,g=u<0?-1:1,h=z*29.4*n;
  ctx.globalAlpha=al;ctx.setTransform(u*g,v*g,-(dx-dy)*24*n,-(dx+dy)*12*n,Math.round(X)+(dx-dy)*24*h/29.4,Math.round(Y)+(dx+dy)*12*h/29.4);ctx.drawImage(k,-s.ax,-s.ay)}
 ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1}
function sbTodos(g,now){lzRoda(g.map);if(!sbOn()||!LZA.length)return;sbQ=5;let n=0;for(const e of g.mobs)if(!e.dead&&n<70){const X=isoX(e.x,e.y)+OX,Y=isoY(e.x,e.y)+OY;if(X<-40||Y<-30||X>VW+40||Y>VH+60)continue;n++;sbUm(g.map,figDe(g,e,now),e.x,e.y)}for(const u of g.gd)if(!u.dead)sbUm(g.map,figDe(g,u,now),u.x,u.y,0,u.k==='dec'?.6:1);if(!(g.over&&!g.win))sbUm(g.map,figDe(g,g.h,now),g.h.x,g.h.y,g.h.z||0)}
/* ---------- água e lava ---------- */
const AGN=16,AGW=new WeakMap();
/* ondas de uma casa: 16 imagens que se repetem sem salto, com a mesma margem do chão pintado */
function agCasa(m,x,y){let M=AGW.get(m);if(!M)AGW.set(m,M=new Map());const q=x+','+y;let c=M.get(q);if(c)return c;c=document.createElement('canvas');c.width=48*AGN;c.height=24;const X=c.getContext('2d'),im=X.createImageData(48*AGN,24),D=im.data,N=m.N,at=(a,b)=>m.t[b*N+a]===LQ,n0=at(x-1,y),n1=at(x+1,y),n2=at(x,y-1),n3=at(x,y+1),lv=m.bio.lava,wa=hex(m.bio.wa),fr=lv&&wa[2]>wa[0],cl=lv?fr?wa.map(v=>Math.min(255,v*1.5+60)):[255,232,140]:[222,244,255],mh=fr&&lv?wa:[232,112,34],RL=[lv&&!fr?[58,18,14]:mh.map(v=>v*.26),lv&&!fr?[138,34,18]:mh.map(v=>v*.5),mh.map(v=>v*.82),lv&&!fr?[248,160,52]:mh.map(v=>Math.min(255,v*1.15+22)),lv&&!fr?[255,222,120]:cl],es=lv?fr?wa.map(v=>v*.22):[74,14,8]:wa.map(v=>v*.35);
 for(let py=0;py<24;py++){const hw=py<12?(py+1)*2:(24-py)*2;for(let px=24-hw;px<24+hw;px++){const a=(px-23.5)/24,b=(py+.5)/12,u=clamp((a+b)/2,0,.999),v=clamp((b-a)/2,0,.999),wx=x+u,wy=y+v;let e=1;if(!n0)e=Math.min(e,u);if(!n1)e=Math.min(e,1-u);if(!n2)e=Math.min(e,v);if(!n3)e=Math.min(e,1-v);const z=e+noise(wx*4,wy*4)*.18;if(z<.27)continue;const bd=clamp((z-.27)*6,0,1);
  for(let f=0;f<AGN;f++){const t=f/AGN*6.2832,s=Math.sin(t),k=Math.cos(t),r=1-Math.abs(2*noise(wx*2.3+k*.33+20,wy*2.3+s*.33)-1),o=1-Math.abs(2*noise(wx*3.1-s*.36+60,wy*3.1+k*.36+9)-1),i=(py*48*AGN+f*48+px)*4,by=BAY[(py&3)*4+(px&3)];
   let l=r*.6+o*.4;if(lv){/* crosta escura a boiar, com o brilho a passar pelas fendas */const w=noise(wx*2.2+k*.42+5,wy*2.2+s*.42+70)*.58+noise(wx*5-s*.5+31,wy*5+k*.5+12)*.42+(by-.5)*.05,q=w+(l-.75)*.42,c=RL[q<.36?0:q<.43?1:q<.52?2:q<.62?3:4];D[i]=c[0];D[i+1]=c[1];D[i+2]=c[2];D[i+3]=(fr?205:240)*bd}
   else if(l>.82){D[i]=cl[0];D[i+1]=cl[1];D[i+2]=cl[2];D[i+3]=Math.floor(clamp((l-.82)*7,0,1)*3+by)/3*165*bd}else if(l<.56){D[i]=es[0];D[i+1]=es[1];D[i+2]=es[2];D[i+3]=Math.floor(clamp((.56-l)*4,0,1)*3+by)/3*125*bd}}}}
 X.putImageData(im,0,0);M.set(q,c);return c}
/* reflexo: a figura ao contrário, às fatias, a ondular */
function agVira(s,x,y,now,al){const X=Math.round(isoX(x,y))-s.ax+OX,Y=Math.round(isoY(x,y))+OY,h=Math.min(s.ay,64);ctx.globalAlpha=al;for(let j=0;j<h;j+=2){const o=Math.round(Math.sin(now/310+j*.42+y*3)*(.5+j*.035));ctx.globalAlpha=al*(1-j/h*.45);ctx.drawImage(s.c,0,s.ay-j-2,s.w,2,X+o,Y+j,s.w,2)}ctx.globalAlpha=1}
const agPerto=(m,x,y)=>{const N=m.N;for(const[a,b]of[[.35,.35],[.8,.8],[1.2,1.2],[.9,.3],[.3,.9]])if(m.t[Math.floor(y+b)*N+Math.floor(x+a)]===LQ)return true;return false};
function agLiq(m,now,vis,g){const L=[];for(const c of m.liq||[])if(vis(c[0]+.5,c[1]+.5,26))L.push(c);if(!L.length)return;const lv=m.bio.lava;let nv=1;const M=AGW.get(m);
 ctx.save();ctx.beginPath();for(const[x,y]of L){const N=m.N,at=(a,b)=>m.t[b*N+a]===LQ,i=.15,x0=x+(at(x-1,y)?0:i),x1=x+1-(at(x+1,y)?0:i),y0=y+(at(x,y-1)?0:i),y1=y+1-(at(x,y+1)?0:i);[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].forEach((p,j)=>ctx[j?'lineTo':'moveTo'](isoX(...p)+OX,isoY(...p)+OY));ctx.closePath()}ctx.clip();
 /* quem está à beira */
 const al=lv?.2:.85,R=[];for(const w of m.ws)if(vis(w.x,w.y,40)&&agPerto(m,w.x,w.y))R.push([w.x+w.y,ruWall(m,w),w.x,w.y]);for(const d of m.deco)if(vis(d.x,d.y,40)&&agPerto(m,d.x,d.y))R.push([d.x+d.y,pgDeco(d),d.x,d.y]);if(g){for(const o of[...g.mobs,...g.gd])if(!o.dead&&vis(o.x,o.y,40)&&agPerto(m,o.x,o.y))R.push([o.x+o.y,figDe(g,o,now),o.x,o.y]);if(!(g.over&&!g.win)&&agPerto(m,g.h.x,g.h.y))R.push([g.h.x+g.h.y,figDe(g,g.h,now),g.h.x,g.h.y])}
 R.sort((a,b)=>a[0]-b[0]);for(const r of R.slice(-14))if(r[1])agVira(r[1],r[2],r[3],now,al);
 ctx.restore();
 const f=Math.floor(now/(lv?170:115))%AGN;for(const[x,y]of L){if(!(M&&M.has(x+','+y))&&nv--<=0)continue;ctx.drawImage(agCasa(m,x,y),f*48,0,48,24,Math.round(isoX(x,y))-24+OX,Math.round(isoY(x,y))+OY,48,24)}
 /* brilho das luzes: o sítio da água onde a luz bate e volta para a câmara */
 if(!lv){const t=Math.floor(now/95);for(const l of LZA){/* a luz que acompanha o herói brilha menos, para não tapar o reflexo dele */const pr=g&&Math.abs(l[0]-g.h.x)+Math.abs(l[1]-g.h.y)<.3?.3:1,z=l[2]+.35,sx=l[0]+z*1.1,sy=l[1]+z*1.1,R=1.2+l[3]/30;for(const[x,y]of L){const d=Math.hypot(x+.5-sx,y+.5-sy);if(d>R+1)continue;for(let i=0;i<7;i++){const px=x+.16+hash(x*7+i,t+y)*.68,py=y+.16+hash(y*5+i,t+x*3)*.68,a=(px-sx-py+sy)*1.5,b=(px-sx+py-sy)*.62,q=1-Math.hypot(a,b)/R;if(q<=0)continue;ctx.globalAlpha=clamp(q*q*l[5]*.95*pr,0,.85);ctx.fillStyle=l[4];const w=2+Math.floor(hash(i,t+x)*4);ctx.fillRect(Math.round(isoX(px,py)+OX-w/2),Math.round(isoY(px,py)+OY),w,1);if(q>.62&&pr===1){ctx.fillStyle='#fff2d0';ctx.fillRect(Math.round(isoX(px,py)+OX-w/2)+1,Math.round(isoY(px,py)+OY),Math.max(1,w-2),1)}}}}ctx.globalAlpha=1}}
