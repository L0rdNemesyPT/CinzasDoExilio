"""Orbes Maiores e Perfeitos: GRAVA=1 python3 versoes.py   junta aos pacotes o orbe normal com brilho e losangos (2 de prata, 3 de ouro). Corre depois de faz.sh."""
import os,sys,re,io;os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.argv=['x','/tmp/nada']
import numpy as np;from PIL import Image,ImageDraw,ImageFilter
import pacote,pacote_i;from ilustra import peca,u8
R=os.path.abspath('../..')+'/'
def marca(im,v,px):
    """im RGBA quadrada; v 2 Maior, 3 Perfeito; px = pixel art (sem suavizar)"""
    N=im.width;S=1 if px else 4;T=N*S;c=((214,226,242),(120,136,160),(255,255,255)) if v==2 else ((255,206,84),(150,92,20),(255,246,200))
    a=im.resize((int(N*.88),int(N*.88)),0 if px else 3);o=Image.new('RGBA',(N,N),(0,0,0,0))
    # brilho por trás
    g=Image.new('RGBA',(N,N),c[0]+(0,));al=Image.new('L',(N,N),0);d=ImageDraw.Draw(al);r=N*.36;d.ellipse((N/2-r,N*.46-r,N/2+r,N*.46+r),fill=120 if v==3 else 70);al=al.filter(ImageFilter.GaussianBlur(N*.07));
    if px:al=al.point(lambda q:int(round(q/255*5)/5*255))
    g.putalpha(al);o.alpha_composite(g);o.alpha_composite(a,((N-a.width)//2,0))
    # losangos em baixo: dois de prata ou três de ouro
    L=Image.new('RGBA',(T,T),(0,0,0,0));d=ImageDraw.Draw(L);h=T*.085;n=v;y=T*.895
    for i in range(n):
        x=T/2+(i-(n-1)/2)*h*2.25;q=lambda k,X=x:[(X,y-h*k),(X+h*k,y),(X,y+h*k),(X-h*k,y)]
        d.polygon(q(1.22),fill=(18,12,12,255));d.polygon(q(.95),fill=c[1]+(255,));d.polygon(q(.66),fill=c[0]+(255,));d.polygon([(x,y-h*.66),(x-h*.66,y),(x,y)],fill=c[2]+(255,))
    o.alpha_composite(L if S==1 else L.resize((N,N),3));return o
def junta(bin_,js,lst,novos):
    s=open(R+js).read();Q=re.findall(r'"[^"]*"',s);alvo=Q[lst][1:-1];k=alvo.split()[::2];assert not any(a in k for a,_ in novos)
    open(R+'icones/'+bin_,'ab').write(b''.join(b for _,b in novos));s=s.replace(Q[lst],'"'+alvo.rstrip()+' '+' '.join(f'{a} {len(b)}' for a,b in novos)+'"');open(R+js,'w').write(s)
def cru(n):return Image.fromarray(pacote.png(pacote.limpa(pacote.peca(n)),1),'RGBA'),Image.fromarray(u8(peca(n,168)).astype(np.uint8),'RGBA')
def wi(a):b=io.BytesIO();a.save(b,'WEBP',quality=74,alpha_quality=95,method=6);return b.getvalue()
A=[];I=[]
for n in['o_frat','o_visao']:
    p,i=cru(n);A.append((n,pacote.w(np.array(p.resize((p.width*3,)*2,0)))));I.append((n,wi(i)))
for k in['trans','aum','regio','exal','caos']:
    p,i=cru('o_'+k)
    for v in(2,3):A.append((f'o_{k}{v}',pacote.w(np.array(marca(p,v,1).resize((p.width*3,)*2,0)))));I.append((f'o_{k}{v}',wi(marca(i,v,0))))
F=Image.new('RGB',(12*110,230),(40,32,30))
for L,y in((A,5),(I,118)):
    for j,(n,b) in enumerate(L):im=Image.open(io.BytesIO(b)).convert('RGBA').resize((100,100),3);F.paste(im,(j*110+5,y),im)
F.save('/tmp/ve.png')
if os.environ.get('GRAVA'):junta('arte-base.bin','js/artek.js',0,A);junta('ilus-base.bin','js/ilusk.js',0,I);print('gravado',sum(len(b) for _,b in A),sum(len(b) for _,b in I))
