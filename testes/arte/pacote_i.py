# junta as peças ilustradas nos dois pacotes que o jogo lê (icones/ilus-*.bin) e escreve js/ilusk.js
import numpy as np,io,sys,re;from ilustra import peca,moldura,u8
from pacote import MENU,F,COMO
from PIL import Image;from multiprocessing import Pool
T=168
def w(a,q):
    b=io.BytesIO();Image.fromarray(a.astype(np.uint8),'RGBA').save(b,'WEBP',quality=q,alpha_quality=70,method=6);return b.getvalue()
def nove(a,c=48,m=24):
    N=len(a);r=lambda x:np.concatenate([x[:c],x[c+6:c+6+m],x[N-c:]]);return r(r(a).swapaxes(0,1)).swapaxes(0,1).copy()
def uma(n):
    if n in F:a=u8(moldura(n,T));return [(COMO.get(n,n),w(a,86)),('c'+COMO.get(n,n)[1],w(nove(a),86))]
    if n=='pedra':return [(n,w(u8(moldura(n,T)),80))]
    # símbolos pequenos e runas não precisam de tanto
    return [(n,w(u8(peca(n,112 if n[:2]=='s_' else T)),Q))]
Q=72
def faz(L,arq,E):
    out,ix=b'',[]
    with Pool(2) as p:
        for z in p.imap(uma,L,4):
            for n,b in z:ix.append((n,len(b)));out+=b
    open(f'{E}/icones/{arq}','wb').write(out);print(arq,len(L),len(out));return ix
if __name__=='__main__':
    E=sys.argv[1] if len(sys.argv)>1 else '../..';le=lambda f:open(f+'.lista').read().split()
    A=faz(MENU+F+['pedra']+le('pecas')+le('materiais'),'ilus-base.bin',E);U=faz(le('unicos'),'ilus-unicos.bin',E);j=lambda I:'"'+' '.join(f'{n} {s}' for n,s in I)+'"'
    open(f'{E}/js/ilusk.js','w').write("'use strict';\n/* gerado por testes/arte/pacote_i.py: nome e tamanho de cada ilustração, pela ordem em que estão em icones/ilus-base.bin e icones/ilus-unicos.bin */\nconst ILUK=["+j(A)+','+j(U)+'];\n')
