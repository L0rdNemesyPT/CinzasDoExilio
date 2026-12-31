"""Barra de combate e retratos: python3 hud_i.py ../..   escreve icones/ilus-hud.bin e js/ilgk.js
As molduras vêm de figuras.py (H_*), os retratos de retratos.py final (/tmp/ret). ILGP diz onde fica o buraco de cada moldura e quanto mede o canto."""
import sys,os,io,json,numpy as np,cv2;from PIL import Image
import ilustra as il;from ilustra import ss,B
import retratos as R
RZ=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '../..');P={};G={}
def w(n,a,q=84):
    b=io.BytesIO();Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(b,'WEBP',quality=q,method=6,alpha_quality=90);P[n]=b.getvalue()
def reta(o):a=o[...,3:];return np.dstack([(o[...,:3]/np.maximum(a,1/255)).clip(0,1),a])
def peca(n,L):
    """corta à volta da peça, reduz para L de largura e mede o buraco do meio"""
    o=il.peca(n,512);a=o[...,3];s=a>.35;ys=np.where(s.any(1))[0];xs=np.where(s.any(0))[0];x0,x1,y0,y1=xs[0],xs[-1]+1,ys[0],ys[-1]+1;o=o[y0:y1,x0:x1];H,W=o.shape[:2];o=cv2.resize(o,(L,round(L*H/W)),interpolation=cv2.INTER_AREA);return o
def buraco(o):
    a=o[...,3]>.8;H,W=a.shape;n,lb,st,_=cv2.connectedComponentsWithStats((~a).astype(np.uint8),connectivity=4);best=None
    for k in range(1,n):
        x,y,ww,h,ar=st[k]
        if x>0 and y>0 and x+ww<W and y+h<H and(best is None or ar>best[4]):best=st[k]
    x,y,ww,h,_=best;return [round(float(q),4) for q in(x/W,y/H,ww/W,h/H,W/H)]
for n,k,L in(('H_vida','hvida',250),('H_mana','hmana',250),('H_chefe','hchefe',210),('H_raro','hraro',170),('H_arco','harco',330)):
    o=peca(n,L);G[k]=buraco(o);w(k,reta(o))
# 9 fatias: canto = losango inteiro. e = meia diagonal do losango; A-t é o centro dele
for n,k,L,e,A in(('H_casa','hcasa',180,.165*1.414+.02,.80),('H_casae','hcasae',190,.30,.80),('H_barra','hbarra',300,.075*1.414+.025,.95),('H_barrac','hbarrac',320,.085*1.414+.025,.95),('H_mapa','hmapa',300,.14*1.414+.03,.925),('H_cartao','hcartao',300,.075*1.414+.025,.955)):
    o=peca(n,L);h,W=o.shape[:2];q=2*e/(2*(A+e)+(.10 if k=='hbarrac' else 0))*W+(6 if k=='hbarrac' else 1);G[k]=[round(q),W,h];w(k,reta(o))
o=peca('H_faixa',420);w('hfaixa',reta(o));G['hfaixa']=[420,o.shape[0]]
# vidro: sombra em volta por dentro, janela de luz em cima à esquerda, reflexo em baixo
S=180;y,x=np.mgrid[:S,:S]/(S-1)*2-1;r=np.hypot(x,y);d=ss(.80,1.0,r)*.86;L=np.zeros((S,S,4),np.float32);L[...,3]=d*(r<1.0)
a1=np.clip(ss(.80,.70,np.hypot(x*1.0,y*1.0))*ss(.60,.74,np.hypot(x-.13,y-.17)),0,1)*ss(.1,-.75,x*.6+y);j=ss(.26,.0,np.hypot((x+.36)/1.5+(y+.52)*.4,(y+.52)*1.5-(x+.36)*.2))*.55;b=ss(.10,.0,abs(r-.86))*ss(.35,.9,y*.8+x*.45)*.34
k=np.clip(a1*.42+j+b,0,1);A=L[...,3]+k*(1-L[...,3]);C=(k*(1-0*d))[...,None]*np.array([1,.97,.92]);w('hvidro',np.dstack([(C/np.maximum(A,1e-3)[...,None]).clip(0,1),A*ss(1.005,.985,r)]))
# pergaminho escuro do mapa
S=256;f=R.fbm(S,4,3)*.55+R.fbm(S,18,5)*.45;g=R.fbm(S,60,8);c=(np.array([.17,.125,.085])*(.55+.75*f+.18*(g-.5))[...,None]);v=1-np.abs(R.fbm(S,5,12)*2-1);c=c*(1-.35*ss(.93,.99,v))[...,None];w('hpapel',np.dstack([c,np.ones((S,S))]).clip(0,1),70)
# retratos e o pestanejar
E={}
for i,n in enumerate(R.NM):
    if not os.path.exists(f'/tmp/ret/{i}_1.npy'):continue
    a=np.load(f'/tmp/ret/{i}_0.npy');b=np.load(f'/tmp/ret/{i}_1.npy');T=400;a=cv2.resize(a,(T,T),interpolation=cv2.INTER_AREA);b=cv2.resize(b,(T,T),interpolation=cv2.INTER_AREA);w('p_'+n,a,86)
    dd=B(np.abs(a-b).sum(2),2);m=dd>.10;m[:int(T*.12)]=0;m[int(T*.62):]=0;ys=np.where(m.sum(1)>3)[0];xs=np.where(m.sum(0)>3)[0];x0,x1,y0,y1=max(0,xs[0]-8),min(T,xs[-1]+9),max(0,ys[0]-8),min(T,ys[-1]+9);al=np.ones((y1-y0,x1-x0),np.float32);al[:1]=al[-1:]=0;al[:,:1]=al[:,-1:]=0;al=np.clip(B(al,3)*1.6-.5,0,1);w('pf_'+n,np.dstack([b[y0:y1,x0:x1],al]),86);E[n]=[round(q/T*100,2) for q in(x0,y0,x1-x0,y1-y0)]
G['olhos']=E
open(RZ+'/icones/ilus-hud.bin','wb').write(b''.join(P.values()))
open(RZ+'/js/ilgk.js','w').write("'use strict';\n/* gerado por testes/arte/hud_i.py: molduras da barra de combate e retratos, pela ordem em que estão em icones/ilus-hud.bin, e as medidas de cada moldura */\nconst ILGK=\""+' '.join(f'{k} {len(b)}' for k,b in P.items())+'",ILGP='+json.dumps(G,separators=(',',':'))+';\n')
print(sum(map(len,P.values())),{k:len(b) for k,b in P.items() if len(b)>20000},G)
