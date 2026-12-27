'use strict';
/* ===== RUÍDO PROCEDURAL =====
   Várias camadas de ruído (fbm) dão ao terreno manchas grandes, desgaste e materiais misturados,
   às paredes sujidade e musgo, e ao ar névoa, fumo ou poeira que se mexe.
   GR.ru (graficos.js): 2 tudo, 1 só terreno e paredes, 0 desligado. */
const ruN=()=>GR.ru;
/* soma de oitavas, cada uma rodada para não se verem alinhamentos */
function fbm(x,y,o){let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*noise(x,y);t+=a;a*=.5;const X=x*1.6-y*1.2+17.3;y=x*1.2+y*1.6+9.1;x=X}return s/t}
/* o mesmo, com o espaço torcido por outro ruído: dá formas orgânicas */
const fbmT=(x,y,o)=>fbm(x+(fbm(x+5.2,y+1.3,2)-.5)*2.6,y+(fbm(x+31.7,y+12.8,2)-.5)*2.6,o);
/* cada sítio: q/f = tom quente e frio das manchas; mt = material que cobre partes do chão [cor, quanto, brilho]; ar = névoa [cor, força, velocidade, altura das faixas]; ab = cor do abismo à volta; mu = o que cresce nas paredes */
const RUB={
 praia:{q:'#e0c080',f:'#6f7f70',mt:['#7f7148',.24],ar:['#cfe0e0',.5,1],ab:'#16323c'},bosque:{q:'#7f8238',f:'#2c4a38',mt:['#5f4a2c',.38],ar:['#a8c8a0',.55,.7],ab:'#12241a'},
 cripta:{q:'#8a7a58',f:'#4a5660',mt:['#4a5230',.36],ar:['#8fa8a8',.62,.5],ab:'#121a20',mu:'#4f5a30'},solar:{q:'#8f5a34',f:'#46303c',mt:['#33211c',.28],ar:['#c8a890',.36,.4],ab:'#1e1216',mu:'#3a2a28'},
 dunas:{q:'#e8b860',f:'#9a6a3c',mt:['#8f6838',.2],ar:['#e8c890',.6,2.4],ab:'#33241a'},minas:{q:'#96703c',f:'#40383a',mt:['#4a3a2c',.36],ar:['#b8a078',.5,.5],ab:'#1c140e'},
 tumulo:{q:'#c8a05a',f:'#7a6a4c',mt:['#c09a58',.44],ar:['#e0c088',.5,.8],ab:'#241a10',mu:'#c8a468'},cidadela:{q:'#d8bc88',f:'#8f8a88',mt:['#cba866',.34],ar:['#f0dcb0',.4,1],ab:'#2a2418',mu:'#b08a50'},
 pantano:{q:'#6a6a30',f:'#2a4030',mt:['#33401e',.42],ar:['#a0c070',.78,.6],ab:'#101a10'},selva:{q:'#6f8a34',f:'#1f4a34',mt:['#54421f',.34],ar:['#a0d8a0',.55,.6],ab:'#0e2218'},
 esgoto:{q:'#6f7040',f:'#36484a',mt:['#4a6428',.42],ar:['#98c860',.7,.5],ab:'#0e1810',mu:'#5a7a28'},templo:{q:'#7a5570',f:'#3c3c66',mt:['#33244a',.34],ar:['#b088e8',.42,.6],ab:'#170f26',mu:'#4a2f70'},
 gelo:{q:'#d4e0e8',f:'#8fb0c8',mt:['#cfdde8',.4],ar:['#e8f4ff',.7,2.6],ab:'#1c2c3c'},fortaleza:{q:'#a8a49c',f:'#66788c',mt:['#c8d4de',.36],ar:['#dcecff',.62,2],ab:'#162030',mu:'#dfe9f0'},
 forja:{q:'#70402c',f:'#2c2a34',mt:['#1c1618',.4],ar:['#ff8a4a',.42,.9],ab:'#2a0f0a'},trono:{q:'#7a5040',f:'#3c3a42',mt:['#29211f',.42],ar:['#d08060',.36,.8],ab:'#240d0a',mu:'#2c2020'},
 vazio:{q:'#66306a',f:'#262a66',mt:['#1c1230',.4],ar:['#a868ff',.66,.8],ab:'#1c0e36'},porto:{q:'#80604a',f:'#3c4650',mt:['#262428',.36],ar:['#b8b0a8',.66,1],ab:'#14181e',mu:'#3a4038'},
 vidro:{q:'#a0a0b0',f:'#5f8aa4',mt:['#c8e4f0',.28],ar:['#d0f0ff',.5,.7],ab:'#142430',mu:'#6a8a98'},ossario:{q:'#ac9464',f:'#605c5c',mt:['#544630',.38],ar:['#c8c0a0',.55,.5],ab:'#1a1610',mu:'#5f5638'},
 catedral:{q:'#7c4c5c',f:'#403c64',mt:['#2c1f30',.3],ar:['#d8b0c8',.46,.5],ab:'#1a0f1c',mu:'#3c2c40'},costaM:{q:'#a89c80',f:'#5f6e78',mt:['#565c50',.4],ar:['#c8d4d8',.8,1.2],ab:'#1a2228'},
 jardim:{q:'#9c9c5c',f:'#50705c',mt:['#5f7a34',.38],ar:['#d8e0b8',.45,.6],ab:'#1a241c'},muralha:{q:'#c8bcac',f:'#8490bc',mt:['#d4d8ec',.3],ar:['#f0f4ff',.7,1.4],ab:'#26304c',mu:'#8890b0'},
 coracao:{q:'#7c2c34',f:'#38204a',mt:['#5c1420',.4],ar:['#ff5068',.5,.9],ab:'#2c0a14'}};
const ruB=b=>RUB[b]||RUB.cripta;
/* ---------- chão ----------
   Os campos largos são calculados numa grelha (6 por casa) e lidos com interpolação: o custo não depende do tamanho do ecrã. */
function ruChao(m){const S=6,N=m.N,W=N*S+1,B=ruB(m.b),r0=m.rooms&&m.rooms[1]||{cx:3,cy:7},sd=(r0.cx*7+r0.cy*13+(m.rooms||[]).length*5)%61,F=[0,1,2,3].map(()=>new Float32Array(W*W)),org=m.bio.fl!=='laje',g1=hex(m.bio.g),g2=hex(m.bio.g2),wa=hex(m.bio.wa),Q=hex(B.q),Z=hex(B.f),M=hex(B.mt[0]),lim=1-B.mt[1];
 for(let j=0;j<W;j++)for(let i=0;i<W;i++){const X=i/S,Y=j/S;if(!m.t[Math.min(N-1,Y|0)*N+Math.min(N-1,X|0)]&&!m.t[Math.max(0,(j-1)/S|0)*N+Math.max(0,(i-1)/S|0)])continue;const k=j*W+i;F[0][k]=fbmT(X*.17+sd,Y*.17+sd*2,4);F[1][k]=fbm(X*.11+sd*3+40,Y*.11+sd,3);F[2][k]=fbmT(X*.3+sd+70,Y*.3+sd*3,4);F[3][k]=fbm(X*.7+sd,Y*.7+90,3)}
 const L=(f,x,y)=>{const a=x*S,b=y*S,i=a|0,j=b|0,u=a-i,v=b-j,k=j*W+i,f0=F[f];return(f0[k]*(1-u)+f0[k+1]*u)*(1-v)+(f0[k+W]*(1-u)+f0[k+W+1]*u)*v},es=v=>clamp((v-.5)*2.3+.5,0,1);
 /* C=[r,g,b] já pintado; e = distância à parede (1 = longe) */
 return(C,x,y,fi,e,par,des)=>{/* o que brilha (lava, runas, ouro) e o desenho das salas ficam limpos */const viv=clamp((Math.max(C[0],C[1],C[2])-Math.min(C[0],C[1],C[2])-(org?92:58))/50,0,1),c0=C[0],c1=C[1],c2=C[2];/* caminhos, poças e juntas: quanto mais longe da cor base, menos se mexe */const lz=(c0+c1+c2)/3+1,DS=G=>{const l=lz/((G[0]+G[1]+G[2])/3+1);return Math.abs(c0-G[0]*l)+Math.abs(c1-G[1]*l)+Math.abs(c2-G[2]*l)},dB=org?Math.min(DS(g1),DS(g2)):0,pro=org?DS(wa)<dB?1:clamp((dB-14)/22,0,1):0,cl=es(L(0,x,y)),tm=es(L(1,x,y)),g=noise(x*9+3,y*9)*.6+noise(x*21,y*21+7)*.4;let k=.7+.62*cl+(g-.5)*(org?.2:.14);
  /* tom quente ou frio */
  const T=tm>.5?Q:Z,a=Math.min(org?.26:.4,Math.abs(tm-.5)*(org?.7:1.1))*(1-pro*.7);C[0]+=(T[0]-C[0])*a;C[1]+=(T[1]-C[1])*a;C[2]+=(T[2]-C[2])*a;
  if(!par){/* material: terra, musgo, areia, neve ou cinza, mais junto às paredes */
   const z=L(2,x,y),p=z+(L(3,x,y)-.5)*.22+(g-.5)*.12+(e<.9?(.9-e)*.16:0)-pro*.2,d=p-(lim*.62+.165);if(d>0){const b=BAY[(((y*24)|0)&3)*4+(((x*24)|0)&3)];if(d*22>b){const q=Math.min(org?.6:.74,.34+d*4),t=.8+.42*g+(fi>.9?.14:0);C[0]+=(M[0]*t-C[0])*q;C[1]+=(M[1]*t-C[1])*q;C[2]+=(M[2]*t-C[2])*q}}else if(d>-.018)k*=.84}
  C[0]*=k;C[1]*=k;C[2]*=k;const s=Math.max(viv,des);if(s>0){C[0]+=(c0-C[0])*s;C[1]+=(c1-C[1])*s;C[2]+=(c2-C[2])*s}}}
/* ---------- paredes: três graus de desgaste, escolhidos pelo ruído do sítio ---------- */
const RUW=new Map();
function ruParede(s,b,n){const c=document.createElement('canvas');c.width=s.w;c.height=s.h;const x=c.getContext('2d');x.drawImage(s.c,0,0);const im=x.getImageData(0,0,s.w,s.h),D=im.data,B=ruB(b),M=hex(B.mu||B.mt[0]),o=n*37+b.length*11,qn=GR.sm===1?3:7;let bs=0;for(let i=s.w*s.h-1;i>=0;i--)if(D[i*4+3]>120){bs=i/s.w|0;break}
 for(let j=0;j<s.h;j++)for(let i=0;i<s.w;i++){const k=(j*s.w+i)*4;if(D[k+3]<120)continue;const f=fbm(i*.055+o,j*.07+o,3),g=noise(i*.31+o,j*.31),h=clamp((bs-j)/Math.max(20,s.h*.6),0,1);let q=.74+.5*f+(g-.5)*.12-(1-h)*.1-(n===2?.05:0);const a=B.mu?(f-.5)*3+(n-1)*.34+(1-h)*.5-.3+(g-.5)*.3:-1;if(a>.36+BAY[(j&3)*4+(i&3)]*.12){const t=.75+.5*g;for(let z=0;z<3;z++)D[k+z]+=(M[z]*t-D[k+z])*.42}for(let z=0;z<3;z++)D[k+z]=Math.floor(clamp(D[k+z]*q,0,255)/qn)*qn}
 x.putImageData(im,0,0);return Object.assign({},s,{c,f:null,u:null})}
function ruWall(m,w){const s=wallS(m,w);if(!ruN())return s;if(w.rn==null)w.rn=clamp(Math.floor((fbm(w.x*.23+3,w.y*.23+8,3)-.5)*7+1.5),0,2);const k=m.b+'|'+w.k+'|'+w.tall+'|'+w.v+'|'+w.rn;let q=RUW.get(k);if(!q){if(performance.now()>budT&&RUW.size>8)return s;if(RUW.size>220)RUW.clear();q=ruParede(s,m.b,w.rn);RUW.set(k,q)}return q}
/* ---------- telas que se repetem sem costura ---------- */
const RUT=new Map(),RTW=384,RTH=192;
/* ruído que fecha sobre si próprio: a grelha dá a volta ao fim de p casas */
function ruFecha(x,y,p,o,s){let r=0,a=.5,t=0;for(let i=0;i<o;i++){const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const h=(a,b)=>NT[(((a%p+p)%p)*31+((b%p+p)%p)*57*7+s*131+i*911)&16383];r+=a*lerp(lerp(h(X,Y),h(X+1,Y),u),lerp(h(X,Y+1),h(X+1,Y+1),u),v);t+=a;a*=.55;x*=2;y*=2;p*=2}return r/t}
function ruTela(b,tp){const k=b+tp;let c=RUT.get(k);if(c)return c;if(RUT.size>8)RUT.clear();c=document.createElement('canvas');c.width=RTW;c.height=RTH;const x=c.getContext('2d'),im=x.createImageData(RTW,RTH),D=im.data,B=ruB(b),C=hex(tp==='a'?B.ab:B.ar[0]);
 for(let j=0;j<RTH;j++)for(let i=0;i<RTW;i++){const X=i/RTW*4,Y=j/RTH*4,w=(ruFecha(X,Y,4,3,tp==='a'?9:tp==='n'?3:5)-.5)*2.2,n=ruFecha(X+w,Y+w*.7,4,5,tp==='a'?2:tp==='n'?1:7),q=(j*RTW+i)*4,d=BAY[(j&3)*4+(i&3)];
  if(tp==='a'){const v=Math.max(0,(n-.36)*2.7),l=Math.min(1.25,v*v),z=Math.floor(l*7+d)/7;D[q]=6+C[0]*z;D[q+1]=4+C[1]*z;D[q+2]=7+C[2]*z;D[q+3]=255}
  else{const v=clamp((n-.5)*3.6,0,1),l=Math.floor(v*v*(3-2*v)*8+d)/8;D[q]=C[0];D[q+1]=C[1];D[q+2]=C[2];D[q+3]=Math.min(1,l)*255}}
 x.putImageData(im,0,0);RUT.set(k,c);return c}
function ruLadri(c,ox,oy){let X=Math.floor(ox)%RTW,Y0=Math.floor(oy)%RTH;if(X>0)X-=RTW;if(Y0>0)Y0-=RTH;for(;X<VW;X+=RTW)for(let Y=Y0;Y<VH;Y+=RTH)ctx.drawImage(c,X,Y)}
/* o escuro à volta do mapa deixa de ser liso */
function ruFundo(b){if(!ruN()){ctx.fillStyle='#060407';ctx.fillRect(0,0,VW,VH);return}ruLadri(ruTela(b,'a'),OX*.55,OY*.55)}
/* névoa em duas alturas; some-se quando o telemóvel está a custo */
function ruNevoa(b,now,k=1){if(ruN()<2||FQ<1)return;const[,f,v]=ruB(b).ar,t=now/1000*v,p=.82+.18*(noise(now/4200,3)*2-1);ctx.globalAlpha=f*.3*k*p;ruLadri(ruTela(b,'n'),OX+t*7,OY+t*1.6);ctx.globalAlpha=f*.2*k;ruLadri(ruTela(b,'m'),OX*1.12-t*4.4,OY*1.12+t*2.6);ctx.globalAlpha=1}
/* ondas nos líquidos: riscos claros que andam com o ruído */
function ruLiq(m,now,vis){const t=now/1000,lv=m.bio.lava,C=['rgba(255,236,150,.75)','rgba(255,190,80,.5)'],W=['rgba(226,248,255,.5)','rgba(200,236,255,.26)'],P=lv&&m.b!=='vazio'&&m.b!=='coracao'?C:W;for(const[x,y]of m.liq||[]){if(!vis(x,y,24))continue;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const X=x+.12+i*.25,Y=y+.12+j*.25,n=noise(X*2.1+t*(lv?.22:.5),Y*2.1-t*(lv?.12:.3))*.65+noise(X*4.7-t*.6,Y*4.7+t*.3)*.35;if(n<.6)continue;ctx.fillStyle=P[n>.67?0:1];ctx.fillRect(Math.round(isoX(X,Y)+OX)-2,Math.round(isoY(X,Y)+OY),n>.67?5:4,1)}}}
/* chama: tremor irregular em vez de um vaivém certinho */
const ruChama=(now,s)=>ruN()?.52+.62*(noise(now/95+s*7.3,s*3.1)*.6+noise(now/310+s,s*9.7)*.4):.75+.2*Math.sin(now/130)+.1*Math.sin(now/57);
