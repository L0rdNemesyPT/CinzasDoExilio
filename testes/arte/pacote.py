# acaba cada peça e junta-as em dois pacotes: arte-base.bin (o que se vê logo) e arte-unicos.bin (os Únicos)
import numpy as np,io,os,sys,json;from acaba import acaba,MOLD
from PIL import Image
E=sys.argv[1] if len(sys.argv)>1 else '../..'
MENU='mheroi mbau mportal mgemas marvore mroda mtrofeu mvila mtemplo mbancada mexer muniq mvolta mouro livro'.split()
F=['f%d'%i for i in range(6)]
def rgba(o):
    a=np.maximum(o[...,3:],1e-3)/255;return np.concatenate([np.where(o[...,3:]>0,np.clip(o[...,2::-1]/a,0,255),0),o[...,3:]],2).astype(np.uint8)
def nove(a,K=46,M=8):
    N=len(a);r=lambda x:np.concatenate([x[:K],x[56:56+M],x[N-K:]]);return r(r(a).swapaxes(0,1)).swapaxes(0,1).copy()
def w(a,q=78):
    b=io.BytesIO();Image.fromarray(a,'RGBA').save(b,'WEBP',quality=q,method=6,alpha_quality=80);return b.getvalue()
def faz(L,arq):
    out,ix=b'',[]
    for n in L:
        S=int(round(os.path.getsize(f'cru/{n}.luz')**.5));m=n in MOLD
        a=rgba(acaba(n,S,160 if m or n in MENU else 144));b=w(a,88 if m else 78);ix.append([n,len(b)]);out+=b
        if n in F:
            c=nove(a);x=w(c,90);ix.append(['c'+n[1],len(x)]);out+=x
    open(f'{E}/icones/{arq}','wb').write(out);print(arq,len(L),len(out));return ix
le=lambda f:open(f+'.lista').read().split()
A=faz(MENU+F+['pedra']+le('pecas')+le('materiais'),'arte-base.bin');B=faz(le('unicos'),'arte-unicos.bin')
j=lambda I:'"'+' '.join(f'{n} {s}' for n,s in I)+'"'
open(f'{E}/js/artek.js','w').write("'use strict';\n/* gerado por testes/arte/pacote.py: nome e tamanho de cada ilustração, pela ordem em que estão em icones/arte-base.bin e icones/arte-unicos.bin */\nconst ARTK=["+j(A)+','+j(B)+'];\n')
