# folha de contacto: folha.py COLUNAS nomes... -> folha.png
import sys,numpy as np;from PIL import Image;from pixel import peca,png
C=int(sys.argv[1]);L=sys.argv[2:];N=126;o=np.full(((len(L)+C-1)//C*N,C*N,3),(26,21,22),np.uint8)
for i,n in enumerate(L):
    p=png(peca(n),2);y,x=i//C*N+7,i%C*N+7;b=o[y:y+112,x:x+112];a=p[...,3:]/255.;b[:]=(b*(1-a)+p[...,:3]*a).astype(np.uint8)
Image.fromarray(o).save('folha.png')
