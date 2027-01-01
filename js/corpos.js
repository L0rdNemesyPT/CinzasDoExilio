'use strict';
/* ===== HERÓIS, MONSTROS E ANIMAIS: MATERIAIS E POSES =====
   oFig gasta a cor de cada peça das figuras (pele, metal, tecido, couro, osso, pelo) com manchas presas ao corpo, por isso não tremem ao andar.
   Só com GR.pe ligado; desligado, as figuras usam as cores lisas de sempre. Também corre nos Workers. */
const FTP=new WeakMap();
function fTipo(m){if(m.tf)return m.tf==='i'&&fAmar(m)?'o':m.tf;let t=FTP.get(m);if(t)return t;t=oTipo(m);if(t==='n'&&m.ss===12)t='k';else if(t==='m')t=m===M.wood||m===M.woodD||m===M.woodH?'m':'l';else if(t==='t')t='k';else if(t==='p'){m(.02,.03,.04,0,0,1);const l=CR*.3+CG*.59+CB*.11;t=l>165?'b':m.ro===.62?'p':'l'}FTP.set(m,t);return t}
const FAM=new WeakMap(),fAmar=m=>{let a=FAM.get(m);if(a==null){m(.02,.03,.04,0,0,1);a=CR>CB*1.55&&CR>90;FAM.set(m,a)}return a};
function oFig(p,lx,ly,lz,nx,ny,nz,X,Y,Z){const t=fTipo(p.mat),m=p.m;
 if(t==='g'){const W0=m[0]*nx+m[1]*ny+m[2]*nz,W1=m[3]*nx+m[4]*ny+m[5]*nz,W2=m[6]*nx+m[7]*ny+m[8]*nz,v=(W0*V[0]+W1*V[1]+W2*V[2])/(Math.hypot(W0,W1,W2)||1);oMul(.7+.36*v*v);if(v>.85)oMix(255,252,240,(v-.85)*1.6);return}
 const S=Math.hypot(m[0],m[3],m[6])||1,B=p.bb,sd=p.sf==null?p.sf=((B[3]*37.1+B[4]*91.7+B[5]*53.3)*S*7+(p.k*3.7))%29:p.sf,u=lx*S,v=ly*S,w=lz*S,a=noise(u*11+v*7+sd+20,w*11-v*6+sd*2+20),b=noise(u*27+v*19+40,w*27+v*11+sd+40);
 if(t==='i'){oCin(.18);oMul(.62+.54*a);if(noise((u+v)*44+30,w*8+sd+9)>.8)oMul(1.36);if(a<.32)oMix(34,30,30,.42);else if(b>.72)oMix(104,64,40,.34)}
 else if(t==='o'){oMix(150,112,52,.34);oMul(.7+.44*a);if(a<.3)oMix(46,38,24,.3);else if(b>.8)oMul(1.35)}
 else if(t==='t'||t==='h'){oCin(.2);oMul(t==='h'?.72+.34*a:.66+.5*noise((u+v*.8)*21+sd+30,w*3+20));if(b>.82)oMul(.8)}
 else if(t==='l'||t==='m'){oCin(.14);oMul(.68+.5*a);if(b<.2)oMul(.66);else if(b>.82)oMul(1.24)}
 else if(t==='b'){oMul(.66+.46*a);if(a<.42)oMix(104,82,52,.34);if(Math.abs(b-.5)<.035)oMul(.7)}
 else if(t==='p'){oCin(.2);oMul(.58+.72*a);if(Math.abs(b-.5)<.04)oMul(.6)}
 else if(t==='f'){oCin(.24);oMul(.84);}
 else if(t==='c'){oMul(.82+.36*a)}
 else if(t!=='n'){/* pele: manchas, poros e veias */oCin(.15);oMul(.76+.4*a);if(b>.8)oMix(92,52,44,.24);else if(Math.abs(a-.5)<.016)oMul(.76)}
 if(Z<.34)oMix(34,29,25,(1-Z/.34)*(.1+.28*b));const y=CR*.3+CG*.59+CB*.11;if(y>116)oMul((116+(y-116)*.42)/y);oMul(1.16)}
/* as figuras pedem este acabamento */
{const s0=spr;spr=function(k,fn,opt){return GR.pe&&(k[0]==='u'&&k[1]==='|'||k[0]==='R'&&k[1]==='|')?s0(k,fn,Object.assign({fg:1},opt)):s0(k,fn,opt)}}
/* caídos: a mesma figura a tombar em três tempos (d0, d1, d2), qualquer que seja o modelo. Os bípedes caem para trás, os de quatro patas de lado,
   aranhas e afins de patas para o ar; o que voava acaba no chão. mede: primeiro vê onde fica, depois assenta */
const FCAI=[.42,1.02,1.5],FCLD=/lobo|urso|sabujo|veado|matriarca|sapo|cav$|dragao|leviata|serpe/i,FCVR=/aranha|escorpiao|caranguejo|rainhaE|maeA/;
/* uns caem de costas e outros de joelhos para a frente; decide-se pelo nome, para sair igual nos Workers */
const FCFR=k=>{let h=7;for(let i=0;i<k.length;i++)h=h*31+k.charCodeAt(i)|0;return(h>>>3)%5<2};
const fCai=(fn,g,f,key='')=>{const n=+f[1],lado=FCLD.test(key),vira=FCVR.test(key),gira=q=>{if(vira)q.rx([.7,1.9,2.9][n]);else if(lado)q.rx([.35,.95,1.42][n]);else q.ry(FCAI[n]*(FCFR(key)?.97:-1));fn(q,lado||vira?n===0?'a0':'i':'q'+n)},q=new Grp();gira(q);let z=1e9,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of q.p)for(let i=0;i<8;i++){const m=p.m,b=p.bb,a=b[i&1?3:0],c=b[i&2?4:1],d=b[i&4?5:2],X=p.o[0]+m[0]*a+m[1]*c+m[2]*d,Y=p.o[1]+m[3]*a+m[4]*c+m[5]*d;z=Math.min(z,p.o[2]+m[6]*a+m[7]*c+m[8]*d);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
 const k=[.25,.7,1][n];g.t(-(x0+x1)/2*k,-(y0+y1)/2*k,-z*(z>0?k:1));gira(g)};
