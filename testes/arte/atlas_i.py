"""Atlas ilustrado: medalhões dos sítios (pintor-atlas.js) e texturas das regiões, que se repetem sem emendas.
python3 atlas_i.py ../..   escreve icones/ilus-atlas.bin e js/ilatk.js.   Só as texturas: python3 atlas_i.py ../.. texturas"""
import sys,os,re,numpy as np,cv2;os.environ.setdefault('JOGO',os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '../..'))
import habil_i as H;from habil_i import ss,h;from arvore_i import onda,web
RZ=H.RZ;S=384;yy,xx=np.mgrid[:S,:S].astype(np.float32)
def Bw(a,s):
    k=int(s*4)+2;p=np.pad(a,[(k,k),(k,k)]+[(0,0)]*(a.ndim-2),mode='wrap');return cv2.GaussianBlur(p.astype(np.float32),(0,0),s)[k:-k,k:-k]
def luz(A,k):
    """luz rasante de cima à esquerda; dá a volta nas margens"""
    gx=(np.roll(A,-1,1)-np.roll(A,1,1))/2;gy=(np.roll(A,-1,0)-np.roll(A,1,0))/2;return np.clip(.5+(gx*.6+gy*.8)*k,0,1.4)
def celas(n,sd,am=.5):
    """distância às duas sementes mais próximas, e qual é"""
    r=np.random.default_rng(sd);g=int(round(n**.5));P=np.array([((i+.5+am*(r.random()-.5)*2)/g*S,(j+.5+am*(r.random()-.5)*2)/g*S) for i in range(g) for j in range(g)],np.float32);d1=np.full((S,S),1e9,np.float32);d2=d1.copy();ix=np.zeros((S,S),int)
    for k,(a,b) in enumerate(P):
        dx=np.abs(xx-a);dx=np.minimum(dx,S-dx);dy=np.abs(yy-b);dy=np.minimum(dy,S-dy);d=np.hypot(dx,dy*1.12);m=d<d1;d2=np.where(m,d1,np.minimum(d2,d));ix=np.where(m,k,ix);d1=np.minimum(d1,d)
    return d1,d2,ix,r.random(len(P)).astype(np.float32)
mix=lambda a,b,t:a*(1-t[...,None])+b*t[...,None]
def torce(A,k,sd):
    a=(onda(S,4,sd)-.5)*k;b=(onda(S,4,sd+1)-.5)*k;return A[(yy+b).astype(int)%S,(xx+a).astype(int)%S]
def matas():
    C=np.zeros((S,S),np.float32);tom=np.zeros((S,S),np.float32);n=onda(S,6,1);f=onda(S,40,2,3)
    for k,(q,rr) in enumerate(((900,9.5),(420,13))):
        d,_,ix,v=celas(q,10+k,.62);c=np.sqrt(np.clip(1-(d/(rr*(.7+.6*v[ix])))**2,0,1))*rr*(.8+.4*v[ix]);m=c>C;C=np.where(m,c,C);tom=np.where(m,v[ix],tom)
    L=luz(C+f*5,.34);c=mix(h('#1d2b18'),h('#5b7434'),np.clip(tom*.6+n*.7-.2,0,1));c=c*(.25+1.15*L)[...,None];return mix(c,h('#0e150d')*1.0,ss(2.2,.0,C))
def areais():
    w=onda(S,3,5);ph=2*np.pi*(yy/S*7+xx/S*2)+(w-.5)*13;s=(np.sin(ph)*.5+.5)**1.6;A=Bw(s*13+onda(S,6,6,2)*12,2.2)+onda(S,70,7,1)*.8;L=luz(A,.62);c=mix(h('#6b4f2c'),h('#c9a262'),np.clip(s*.7+onda(S,5,8)*.6-.15,0,1));return c*(.34+.98*L)[...,None]
def neves():
    a=1-np.abs(torce(onda(S,4,11),40,12)*2-1);b=1-np.abs(onda(S,11,13)*2-1);A=Bw(a**2.2*70+b*9,5)+Bw(onda(S,30,14)*3,1);L=luz(A,.30);ro=mix(h('#262c36'),h('#545e6a'),onda(S,16,15));ne=mix(h("#7f91a4"),h("#d6e0e8"),np.clip(L*.95,0,1));t=ss(.16,.34,L+(onda(S,30,16)-.5)*.35+(a-.70)*.5);return mix(ro*(.35+.9*L)[...,None],ne*(.45+.55*L)[...,None],t)
def queimadas():
    d1,d2,ix,v=celas(150,21,.8);e=torce(d2-d1,7,22);A=np.minimum(e,7)*1.6+v[ix]*4+onda(S,14,23)*9;L=luz(A,.34);c=mix(h('#1d1716'),h('#5a4640'),np.clip(onda(S,7,24)*.8+v[ix]*.3-.1,0,1))*(.35+1.0*L)[...,None];q=ss(.50,.70,onda(S,3,25))*ss(2.6,.2,e);g=Bw(q,5);return c+h('#ff7a24')*(q*.85)[...,None]+h('#c83a10')*(g*.55)[...,None]
def ruinas():
    n=onda(S,5,31);A=onda(S,14,32)*9+onda(S,60,33,2)*3;M=np.zeros((S,S),np.float32);r=np.random.default_rng(34)
    for _ in range(30):
        a,b,w,k=int(r.integers(S)),int(r.integers(S)),int(r.integers(22,58)),int(r.integers(18,46));R=np.zeros((S*2,S*2),np.float32);cv2.rectangle(R,(a,b),(a+w,b+k),1.,int(r.integers(4,7)))
        if r.random()<.6:cv2.line(R,(a+w//2,b),(a+w//2,b+k),1.,4)
        M=np.maximum(M,np.maximum(np.maximum(R[:S,:S],R[S:,:S]),np.maximum(R[:S,S:],R[S:,S:])))
    M=M*ss(.38,.56,onda(S,18,35));tj=((yy//5+((xx+(yy//5)*4)//8))%2);A=A+Bw(M,.8)*13;L=luz(A,.33);c=mix(h('#38362e'),h('#6c6856'),n);c=mix(c,h('#3c4a2c'),ss(.52,.72,onda(S,7,36))*.8);c=mix(c,h('#a09684')*(.86+.14*tj)[...,None],np.clip(M,0,1));s=np.clip(Bw(np.roll(np.roll(M,5,0),4,1),2)-M,0,1);return c*(.34+1.0*L)[...,None]*(1-.55*s)[...,None]
def costa():
    d1,d2,ix,v=celas(1500,41,.8);n=onda(S,4,42);t=ss(.46,.60,n+(onda(S,26,43)-.5)*.3);pe=np.sqrt(np.clip(1-(d1/5.4)**2,0,1))*4;A=np.where(t>.5,pe,onda(S,60,44,2)*6)+onda(S,9,45)*9;L=luz(A,.40);c=mix(mix(h('#4d5234'),h('#7f8054'),onda(S,22,46)),mix(h('#5c5850'),h('#a39c88'),v[ix]),t);po=ss(.70,.78,onda(S,7,47));c=c*(.36+.98*L)[...,None];return mix(c,mix(h('#22383e'),h('#5a7a80'),onda(S,30,48)),po*.9)
def chagas():
    a=1-np.abs(torce(onda(S,5,51),50,52)*2-1);b=1-np.abs(torce(onda(S,12,54),24,55)*2-1);A=Bw(a**3*30+b**3*10,1.8)+onda(S,40,57)*1.6;L=luz(A,.42);c=mix(h('#1f1528'),h('#5c3f72'),np.clip(onda(S,6,58)*.8+a*.3-.15,0,1))*(.32+1.05*L)[...,None];v=ss(.965,.995,b)*ss(.45,.62,onda(S,4,59));return c+h('#c06aff')*(v*.55+Bw(v,5)*.75)[...,None]
def agua(c0,c1,c2,sd,k=1.):
    w=onda(S,5,sd);p=np.sin(2*np.pi*(yy/S*26+xx/S*3)+(w-.5)*22)*.5+.5;n=onda(S,14,sd+1);c=mix(h(c0),h(c1),np.clip(w*.7+n*.5-.1,0,1));return c+h(c2)*(ss(.88,1,p)*ss(.45,.75,n)*.34*k)[...,None]
def gelo():
    d1,d2,_,v=celas(64,171,.7);e=torce(d2-d1,10,72);c=mix(h('#4e6a7c'),h('#a9c4d2'),np.clip(onda(S,6,73)+(onda(S,30,74)-.5)*.5,0,1));return c*(1-.5*ss(2.2,.0,e))[...,None]+(ss(3.4,2.2,e)*ss(1.4,2.2,e)*.16)[...,None]
def lava():
    d1,d2,ix,v=celas(70,81,.8);e=torce(d2-d1,12,82);q=ss(1.5,9,e+(onda(S,8,83)-.5)*7);c=mix(h('#f08a2c'),h('#8a2408'),ss(0,.55,q));c=mix(c,mix(h('#1c0a07'),h('#3a1812'),onda(S,14,84)),ss(.45,.95,q));return mix(c,h('#ffd888'),ss(2.4,.2,e)*ss(.42,.6,onda(S,4,85)))
TX=dict(rt0=matas,rt1=areais,rt2=neves,rt3=queimadas,rt4=ruinas,rt5=costa,rt6=chagas,ra0=lambda:agua('#122a32','#2a5a62','#c8e4e0',61),ra1=lambda:agua('#1a4a50','#3f8a88','#e8fff4',63),ra2=gelo,ra3=lava,ra4=lambda:agua('#1a2a24','#3f5a48','#c0d0b0',65),ra5=lambda:agua('#10222e','#2c5468','#d8ecf0',67),ra6=lambda:agua('#1c0c30','#5a2a86','#e0a8ff',69))
def textura(k):
    c=np.clip(TX[k](),0,1).astype(np.float32);m=c.mean((0,1));l=(c@np.array([.3,.59,.11],np.float32))[...,None];c=l+(c-l)*.86;P=16;p=np.pad(c,((P,P),(P,P),(0,0)),mode='wrap');p=H.kw(p,3)*.5+p*.5;return np.clip(p[P:-P,P:-P],0,1)
# enfeites do terreno, com fundo transparente: nome -> (peça, altura no mapa em píxeis)
EN=dict(carvalho='S_carvalho',pinheiro='S_pinheiro',palmeira='S_palmeira',cacto='S_cacto',morta='S_morta',obelisco='S_obelisco',idolo='S_idolo',barco='S_barco',torre='S_torre',caveira='F_caveira',cristal='F_cristais')
def monte(sd,ne,A,B):
    """monte pintado: crista em bico, luz de um lado e neve no alto"""
    n=128;y,x=np.mgrid[:n,:n].astype(np.float32);r=np.random.default_rng(sd);w=lambda k,s:cv2.resize(np.random.default_rng(s).random((k,k)).astype(np.float32),(n,n),interpolation=cv2.INTER_CUBIC)
    H=np.zeros((n,n),np.float32);lado=np.zeros((n,n),np.float32)
    for cx,h0,l in ((64,104,.60),(34,62,.66),(97,72,.62)):
        cr=cx+(w(7,sd+int(cx))-.5)*26*np.clip((y-(118-h0))/60,0,1);t=(y-(118-h0))/h0;meia=np.clip(t,0,1)*h0*l*(1+.22*(w(11,sd+1)-.5));m=(np.abs(x-cx)<meia)&(y<118+5*(w(9,sd+2)-.5));q=np.where(x<cr,1.,.0);k=m&((H==0)|(cx!=64)&(t<.0));lado=np.where(k,q,lado);H=np.where(k,np.maximum(h0-(y-(118-h0)),1),H)
    a=cv2.GaussianBlur((H>0).astype(np.float32),(0,0),.8);lado=cv2.GaussianBlur(lado,(0,0),.9);g=w(26,sd+3);f=w(9,sd+4);L=.26+.66*lado+(g-.5)*.42+(f-.5)*.25;c=mix(h(A),h(B),np.clip(f*.6+g*.4,0,1))*np.clip(L*1.35,.12,1.5)[...,None]
    if ne:s=ss(52,66,H+(g-.5)*46);c=mix(c,h('#dfe8f0')*np.clip(.42+.62*lado+(g-.5)*.2,0,1)[...,None],s)
    return np.dstack([np.clip(c,0,1),a*np.clip((126-y)/9,0,1)])
MO=dict(monte0=(5,0,'#3a3a2e','#6a6a4c'),monte1=(8,0,'#7a5a34','#b88f58'),monte2=(5,1,'#39424e','#68747f'),monte3=(9,0,'#2a2020','#5a443c'),monte6=(12,0,'#2a1c38','#5a4270'))
def enfeite(n):
    from ilustra import peca
    a=np.asarray(peca(n,128),np.float32);a=a/255 if a.max()>1.5 else a;return a
if __name__=='__main__':
    os.chdir(H.AQ);so=sys.argv[2:];P={};al=RZ+'/icones/ilus-atlas.bin';jt=RZ+'/js/ilatk.js'
    if so:
        v=open(al,'rb').read();q=re.search('ILAK="(.*?)"',open(jt).read()).group(1).split();o=0
        for n,z in zip(q[::2],q[1::2]):P[n]=v[o:o+int(z)];o+=int(z)
    ks=[k for k in so if k[:2]=='w_'] or ([] if so else ['w_'+k for k in re.findall(r"WW\('([A-Za-z0-9_]+)',",open(RZ+'/testes/pintor-atlas.js').read())])
    if ks:
        y,x=np.mgrid[:144,:144]/144-.5+1/288;m=ss(.5,.485,np.hypot(x,y))
        for k,a in H.todas(H.capta(ks),156).items():P[k]=web(np.dstack([a[6:150,6:150]/255.,m]),76)
    if not so or 'texturas' in so:
        for k,n in EN.items():P['e_'+k]=web(cv2.resize(np.clip(enfeite(n),0,1),(84,84),interpolation=cv2.INTER_AREA),78)
        for k,v in MO.items():P['e_'+k]=web(monte(*v),80)
        for k in TX:P[k]=web(textura(k),74)
    open(al,'wb').write(b''.join(P.values()));open(jt,'w').write("'use strict';\n/* gerado por testes/arte/atlas_i.py: medalhões e texturas do Atlas, pela ordem em que estão em icones/ilus-atlas.bin */\nconst ILAK=\""+' '.join(f'{k} {len(b)}' for k,b in P.items())+'";\n');print(len(P),'peças',sum(map(len,P.values()))//1024,'KB')
