# junta as peças em pixel art nos dois pacotes que o jogo lê; cada píxel sai com 3x3, para o ecrã as reduzir sem deformar
import numpy as np,io,sys;from pixel import peca,png
from PIL import Image
E=sys.argv[1] if len(sys.argv)>1 else '../..'
MENU='mheroi mbau mportal mgemas marvore mroda mtrofeu mvila mtemplo mbancada mexer muniq mvolta mouro livro'.split();F=['f0','f1','f2','f4'];COMO={'f4':'f3'}# as quatro raridades: a moldura mais trabalhada é a dos Únicos
def w(a):
    b=io.BytesIO();Image.fromarray(a,'RGBA').save(b,'WEBP',lossless=True,quality=100,method=6);return b.getvalue()
def limpa(o):o=o.copy();o[o[...,3]<=0]=0;return o
def nove(a,c=16,m=8):
    N=len(a);i=(N-m)//2;r=lambda x:np.concatenate([x[:c],x[c+2:c+2+m],x[N-c:]]);return r(r(a).swapaxes(0,1)).swapaxes(0,1).copy()
def faz(L,arq):
    out,ix=b'',[]
    for n in L:
        o=limpa(peca(n));b=w(png(o,3));ix.append([COMO.get(n,n),len(b)]);out+=b
        if n in F:x=w(png(nove(o),3));ix.append(['c'+COMO.get(n,n)[1],len(x)]);out+=x
    open(f'{E}/icones/{arq}','wb').write(out);print(arq,len(L),len(out));return ix
if __name__=='__main__':
    le=lambda f:open(f+'.lista').read().split()
    A=faz(MENU+F+['pedra']+le('pecas')+le('materiais'),'arte-base.bin');B=faz(le('unicos'),'arte-unicos.bin');j=lambda I:'"'+' '.join(f'{n} {s}' for n,s in I)+'"'
    open(f'{E}/js/artek.js','w').write("'use strict';\n/* gerado por testes/arte/pacote.py: nome e tamanho de cada ilustração, pela ordem em que estão em icones/arte-base.bin e icones/arte-unicos.bin */\nconst ARTK=["+j(A)+','+j(B)+'];\n')
