"""Essências Menores e Maiores e Catalisadores: GRAVA=1 python3 versoes2.py   (usa as marcas de versoes.py)"""
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"versoes.py")).read().split("A=[];I=[]")[0])
def menor(im,px):
    N=im.width;S=1 if px else 4;T=N*S;k=int(N*.72);a=im.resize((k,k),0 if px else 3);o=Image.new('RGBA',(N,N),(0,0,0,0));o.alpha_composite(a,((N-k)//2,int(N*.08)))
    L=Image.new('RGBA',(T,T),(0,0,0,0));d=ImageDraw.Draw(L);h=T*.085;x=T/2;y=T*.895;q=lambda k:[(x,y-h*k),(x+h*k,y),(x,y+h*k),(x-h*k,y)];d.polygon(q(1.22),fill=(18,12,12,255));d.polygon(q(.95),fill=(92,54,28,255));d.polygon(q(.66),fill=(206,134,78,255));d.polygon([(x,y-h*.66),(x-h*.66,y),(x,y)],fill=(244,190,140,255));o.alpha_composite(L if S==1 else L.resize((N,N),3));return o
import json
A=[];I=[]
CT=['ff6a5a','c0dcff','b0a890','d8843a','ffd84a','b45aff','6a8aff','7ae08a']
for c in CT:
    p,i=cru('m_cat'+c);A.append(('m_cat'+c,pacote.w(np.array(p.resize((p.width*3,)*2,0)))));I.append(('m_cat'+c,wi(i)))
for c in['ff6a6a','6aa0ff','e8c070','c08aff','ff8a3c','7fd4ff','ffe45a','8cff6a','ffb0d0','b8c8d8','b04aff']:
    p,i=cru('m_ess'+c)
    for v,f in((1,lambda z,x:menor(z,x)),(3,lambda z,x:marca(z,3,x))):A.append((f'm_ess{c}{v}',pacote.w(np.array(f(p,1).resize((p.width*3,)*2,0)))));I.append((f'm_ess{c}{v}',wi(f(i,0))))
F=Image.new('RGB',(15*104,430),(40,32,30))
for L,y in((A,0),(I,215)):
    for j,(n,b) in enumerate(L):im=Image.open(io.BytesIO(b)).convert('RGBA').resize((96,96),3);F.paste(im,(j%15*104+4,y+j//15*105+4),im)
F.save('/tmp/ve2.png')
if os.environ.get('GRAVA'):junta('arte-base.bin','js/artek.js',0,A);junta('ilus-base.bin','js/ilusk.js',0,I);print('gravado',sum(len(b) for _,b in A),sum(len(b) for _,b in I))
