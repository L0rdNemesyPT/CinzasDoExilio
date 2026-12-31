"""Arte da árvore de passivas: medalhões (pintor-arvore.js), molduras em três estados (N_… em figuras.py) e o fundo de pedra.
python3 arvore_i.py ../..   escreve icones/ilus-arvore.bin e js/ilutk.js. Só o fundo ou alguns medalhões: python3 arvore_i.py ../.. fundo v_fogo"""
import sys,os,io,re,numpy as np,cv2;os.environ.setdefault('JOGO',os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '../..'))
import habil_i as H;from habil_i import ss,B,fbm;from PIL import Image
RZ=H.RZ;lum=lambda c:(c@np.array([.3,.59,.11],np.float32))[...,None]
def web(a,q):
    b=io.BytesIO();Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(b,'WEBP',quality=q,alpha_quality=80,method=6);return b.getvalue()
def moldura(n,e,T):
    """uma só forma, três metais: ferro frio, bronze e ouro aceso"""
    o=H.il.peca(f'N_{n}{2 if e==2 else 0}',T);a=o[...,3:];c=o[...,:3]/np.maximum(a,1e-3);L=lum(c)
    if e==0:c=L*np.array([.60,.56,.58])*.78
    elif e==1:c=np.clip(L*np.array([1.12,.76,.46]),0,1)*.96
    else:c=np.clip(L**.85*np.array([1.30,.96,.44])+(L>.75)*.12,0,1);q=ss(.10,.28,(o[...,:3].max(2)-o[...,:3].min(2)))[...,None]
    if n=='peq':# a pedra do meio: apagada, em brasa ou acesa
        y,x=np.mgrid[:T,:T]/T-.5;r=np.hypot(x,y)*2;m=ss(.61,.57,r)[...,None];g=np.clip(1.15-np.hypot(x+.10,y+.12)*2.3,0,1)[...,None]
        k=[np.array([.10,.09,.11]),np.array([.36,.20,.10]),np.array([1.,.66,.20])][e];d=k*(.45+.9*g)+L*[.10,.16,.30][e]+(ss(.24,.05,np.hypot(x+.13,y+.15))*[.12,.22,.55][e])[...,None];c=c*(1-m)+np.clip(d,0,1)*m
    return np.dstack([np.clip(c,0,1),a])
def onda(S,f,sd,o=5):
    """ruído que casa nas margens"""
    r=np.random.default_rng(sd).standard_normal((S,S));F=np.fft.fft2(r);k=np.hypot(np.fft.fftfreq(S)[:,None],np.fft.fftfreq(S)[None])*S;n=np.real(np.fft.ifft2(F/np.maximum(k,f)**1.55*(k>0)));return np.clip((n-n.mean())/n.std()*.18+.5,0,1).astype(np.float32)
def laje(S=320):
    """textura de pedra que se repete: fendas e poros escuros, grãos claros"""
    n=onda(S,5,3);m=onda(S,14,4);q=1-np.abs(onda(S,3,8)*2-1);fe=ss(.955,.995,q)*ss(.35,.6,m);po=ss(.66,.80,m)*.35;cl=ss(.70,.86,n)*.10;a=np.clip(fe*.75+po*.45+(.5-n).clip(0)*.7,0,.8);b=np.where((cl>a)[...,None],np.array([.75,.62,.48]),np.array([.01,.006,.01]));return np.dstack([b,np.maximum(a,cl)])
def fundo(S=1100,R=2050):
    """disco de pedra gravada: anéis, raios e runas, com a névoa de cada atributo no seu lado"""
    y,x=np.mgrid[:S,:S].astype(np.float32);x=(x+.5)/S*2*R-R;y=(y+.5)/S*2*R-R;r=np.hypot(x,y);t=np.arctan2(y,x);n=fbm(3,5,7,S);m=fbm(9,14,6,S);u=fbm(21,3,6,S)
    c=np.array([.060,.046,.050])*(.55+.95*n)[...,None]*(.75+.5*m)[...,None]
    for dx,dy,co in((-90,52,'#c8402c'),(0,-105,'#4a9a48'),(90,52,'#3a6cc8')):
        a=np.arctan2(dy,dx);d=np.cos(t-a);w=ss(-.05,1.,d)*ss(120,620,r)*ss(2050,1300,r)*(.25+1.1*ss(.30,.78,u))*(.6+.8*ss(.3,.8,m));c=c+H.h(co)*(w*.125)[...,None]
    c=c+np.array([.95,.70,.36])*(np.exp(-(r/210)**2)*.10*(.6+.8*n))[...,None]
    px=2*R/S
    def risco(d,w,k):# sulco: escuro no meio, luz na aresta de baixo
        nonlocal c;c=c*(1-k*np.exp(-(d/w)**2))[...,None]
    for q in(230,430,660,900,1260,1590):
        b=ss(16+px,16-px,np.abs(r-q));lz=np.clip(-(x*.5+y*.8)/np.maximum(r,1),-1,1);c=c*(1-.42*b)[...,None]
        for s in(-1,1):e=np.exp(-((r-q-s*16)/(px*.8))**2);c=c+np.array([.42,.33,.23])*(e*(.16+.14*lz*s))[...,None]
    for k in range(12):# raios entre as horas
        a=(k*30+15)*np.pi/180;d=np.abs(-np.sin(a)*x+np.cos(a)*y);on=((np.cos(a)*x+np.sin(a)*y)>0)*ss(430,470,r)*ss(1870,1800,r);c=c*(1-.45*np.exp(-(d/(px*.9))**2)*on)[...,None]+np.array([.42,.33,.23])*(np.exp(-((d-px*1.2)/(px*.7))**2)*on*.05)[...,None]
    im=np.zeros((S,S),np.float32);ct=S/2;rn=np.random.default_rng(4)
    for q in(1838,1938):cv2.circle(im,(int(ct*8),int(ct*8)),int(q/px*8),.8,1,cv2.LINE_AA,3)
    for k in range(96):# runas à volta
        a=k*2*np.pi/96;p0=np.array([np.cos(a),np.sin(a)]);tg=np.array([-p0[1],p0[0]]);C=ct+p0*1888/px;h_=26/px
        for _ in range(3):
            i=rn.integers(0,6);A=[(-.6,-1),(-.6,1),(.6,-1),(.6,1),(0,-1),(0,1)][i];Z=[(.6,0),(0,1),(-.6,0),(0,-1),(.6,1),(-.6,-1)][rn.integers(0,6)];f=lambda v:tuple(int(z*8) for z in C+tg*v[0]*h_*.7+p0*v[1]*h_);cv2.line(im,f(A),f(Z),1.,1,cv2.LINE_AA,3)
    im=im*(.45+.8*ss(.3,.7,u));c=c+np.array([.75,.54,.28])*(im*.50+B(im,3)*.34)[...,None]
    c=c*(ss(2160,1700,r)*.92+.08)[...,None];return np.clip(c,0,1)**.92
MO=[('peq',84),('not',168),('fun',196),('ini',176),('pas',56)]
if __name__=='__main__':
    os.chdir(H.AQ);so=sys.argv[2:];P={};al=RZ+'/icones/ilus-arvore.bin';jt=RZ+'/js/ilutk.js'
    if so:
        v=open(al,'rb').read();q=re.search('"(.*)"',open(jt).read()).group(1).split();o=0
        for n,z in zip(q[::2],q[1::2]):P[n]=v[o:o+int(z)];o+=int(z)
    # os medalhões primeiro: dividir o trabalho depois de o OpenCV ter aberto linhas de execução deixa-o preso
    ks=[k for k in so if k[:2]=='v_'] or (None if so else re.findall(r"VV\('([a-z]{2,})',",open(RZ+'/testes/pintor-arvore.js').read()))
    if ks:
        if not so:ks=['v_'+k for k in ks]+[f'v_k{i}' for i in range(24)]+['v_c_'+k for k in re.findall(r"([a-z]+):\['[a-z]+',jt",open(RZ+'/testes/pintor-arvore.js').read())]
        y,x=np.mgrid[:144,:144]/144-.5+1/288;m=ss(.5,.485,np.hypot(x,y))
        for k,a in H.todas(H.capta(ks),156).items():a=a[6:150,6:150]/255.;P[k]=web(np.dstack([a,m]),76)
    if not so or 'fundo' in so:P['vfundo']=web(fundo(),80);P['vlaje']=web(laje(),70)
    if not so or 'moldura' in so:
        for n,T in MO:
            for e in(0,1,2):P[f'vn_{n}{e}']=web(moldura(n,e,T),84)
    open(al,'wb').write(b''.join(P.values()));open(jt,'w').write("'use strict';\n/* gerado por testes/arte/arvore_i.py: fundo, molduras e medalhões da árvore de passivas, pela ordem em que estão em icones/ilus-arvore.bin */\nconst ILTK=\""+' '.join(f'{k} {len(b)}' for k,b in P.items())+'";\n');print(len(P),'peças',sum(map(len,P.values()))//1024,'KB')
