/* Em vez de pintar, anota o que cada ícone leva: fundo, objetos (com a posição), formas lisas, energia e moldura.
   Quem pinta é testes/arte/habil_i.py, com as figuras da forja. Entra depois de pintor.js e antes de pintor-lista.js. */
const CT=512,CK=CT/256;
let ESC_=1;const cvG=()=>{const c=document.createElement('canvas');c.width=c.height=CT;const x=c.getContext('2d',{willReadFrequently:true});const z=1.28*CK*ESC_;x.setTransform(z,0,0,z,CT/2,CT/2);x.lineCap=x.lineJoin='round';return x};
const cheio=x=>{const D=x.getImageData(0,0,CT,CT).data;for(let i=3;i<D.length;i+=64)if(D[i]>40)return 1;return 0};
/* caixa que cada objeto ocupa no seu próprio desenho */
const CX={},OO={...O};let ALVO=null;
const caixa=(n,a)=>{const q=n+(n==='cristal'?'|'+a[0]+'|'+a[1]:n==='pedra'?'|'+a[0]:'');if(CX[q])return CX[q];const c=document.createElement('canvas');c.width=c.height=400;const x=c.getContext('2d',{willReadFrequently:true});x.lineCap=x.lineJoin='round';x.translate(200,200);OO[n](x,...a);const D=x.getImageData(0,0,400,400).data;let x0=400,x1=0,y0=400,y1=0;for(let j=0;j<400;j++)for(let i=0;i<400;i++)if(D[(j*400+i)*4+3]>90){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}return CX[q]=[x0-200,y0-200,x1-199,y1-199]};
for(const n of Object.keys(O)){if(n==='seta')continue;O[n]=(x,...a)=>{if(!ALVO||ALVO.x!==x)return OO[n](x,...a);const m=x.getTransform();ALVO.obj(n,[m.a,m.b,m.c,m.d,m.e,m.f],a)}}
/* figura sem desenho antigo: só existe no conjunto ilustrado. FIG(x,'F_dragao',altura) */
const FIG=(x,n,h=170)=>{const m=x.getTransform();ALVO.obj('@'+n,[m.a,m.b,m.c,m.d,m.e,m.f],[],[-h/2,-h/2,h/2,h/2])};
class PicC{constructor(seed,rim){this.r=rn(seed);this.sd=seed*37&255;this.op=[];this.rim=rim;this.seed=seed}
 fundo(a,b,cx=0,cy=0,k=1){this.op.push({t:'f',a,b,cx,cy,k});return this}
 quadro(n,rp){/* o desenho cresce com a moldura */ESC_={hex:1.13,aro:1.06}[n]||1;this.op.push({t:'q',n,rp});return this}
 sol(f,o={}){const T_=this,op=this.op;let x=cvG();const fecha=()=>{if(cheio(x))op.push({t:'s',i:x.canvas.toDataURL('image/png'),met:o.met??.5})};ALVO={get x(){return x},obj(n,m,a,b){/* o que já estava desenhado fica por baixo; continua-se na mesma folha, limpa */fecha();x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,CT,CT);x.restore();op.push({t:'o',n,m,a,b:b||caixa(n,a),al:x.globalAlpha})}};try{f(x)}finally{fecha();ALVO=null}return this}
 ene(f,rp,o={}){const x=cvG();x.strokeStyle=x.fillStyle='#fff';f(x);this.op.push({t:'e',i:x.canvas.toDataURL('image/png'),rp:typeof rp==='string'?rp:'ouro',...o});return this}
 fagulha(rp,n=26,cx=0,cy=0,r=90,m=2.2){const L=[];for(let i=0;i<n;i++){const a=this.r()*6.28,d=r*(.3+.7*this.r());L.push([(cx+Math.cos(a)*d)*ESC_,(cy+Math.sin(a)*d)*ESC_,m*(.3+this.r()*.9),a])}this.op.push({t:'g',L,rp});return this}
 fim(){return this.op}}
const capta=k=>{ESC_=1;const[b,f]=I[k],[A,B,C]=BG[b],p=new PicC([...k].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0,C);p.fundo(A,B);f(p);return p.op};
