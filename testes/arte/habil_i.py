"""Ícones ilustrados das habilidades, auras e suportes.
pintor-lista.js diz a composição, pintor-cam.js anota-a, a forja dá as figuras (figuras.py) e aqui junta-se e pinta-se tudo, com a luz do próprio feitiço.
python3 habil_i.py folha <saida.png> <lado> <colunas> [ícones…]   ou   python3 habil_i.py pacote ../.."""
import numpy as np,cv2,sys,os,json,base64,zlib,io;import ilustra as il
from ilustra import ss,B,lum,ACO,FERRO,BRONZE,OURO,PRATA,COURO,COURO2,PANO,MADEIRA,OSSO,PEDRA,PAPEL,ESCURO,GEMA,GEMA2,CERA,JADE,PENA,CORTICA
from PIL import Image
T=512;AQ=os.path.dirname(os.path.abspath(__file__));RZ=os.environ.get('JOGO') or os.path.dirname(os.path.dirname(AQ))
h=lambda s:np.array([int(s[i:i+2],16)/255 for i in(1,3,5)],np.float32)
RP=dict(fogo='#000000 #240904 #7a200a #d2541a #f3a04a #ffe7b4',gelo='#000000 #071a26 #1c4a66 #5a9cba #b4dbe4 #f6fcfb',raio='#000000 #10112e #353d86 #7c88d6 #ced2f4 #fffdf0',caos='#000000 #170a26 #48205f #8d4cab #cd9cda #fbeefa',toxi='#000000 #0c1708 #304e14 #73952e #bfd062 #f8f8cc',sang='#000000 #1c0406 #620d12 #b02a24 #e07a58 #fcdcc0',vent='#000000 #081814 #1d5148 #539a8a #aedcc8 #f4fcf6',ouro='#000000 #190e04 #5c3812 #b0762e #e8bc6c #fff4d4',aco='#000000 #0f141a #38444f #7d8a94 #c4ccce #fafaf4',somb='#000000 #0c0b1c #2e2a58 #645e9e #aca6d2 #f0edf8',osso='#000000 #140f09 #4e3f27 #95805a #d4c194 #fbf4de')
RP={k:np.array([h(c) for c in v.split()]) for k,v in RP.items()};PT=np.array([0,.16,.36,.60,.82,1.])
def rampa(q,r):return np.stack([np.interp(q,PT,RP[r][:,i]) for i in range(3)],2).astype(np.float32)
# ---------- ruído ----------
def fbm(sd,f0,o=5,S=T,g=.5,ax=1.):
    r=np.random.default_rng(sd);s=np.zeros((S,S),np.float32);a=1;t=0
    for k in range(o):
        n=max(2,int(round(f0*2**k)));m=max(2,int(round(f0*2**k*ax)));s+=a*cv2.resize(r.random((m+3,n+3)).astype(np.float32),(S,S),interpolation=cv2.INTER_CUBIC);t+=a;a*=g
        if n>S/3:break
    s/=t;return np.clip((s-s.mean())/(s.std()+1e-6)*.19+.5,0,1)
_f={}
def F(sd,f0,o=5,ax=1.):
    k=(sd%7,f0,o,ax)
    if k not in _f:_f[k]=fbm(*k[:3],ax=ax)
    return _f[k]
YY,XX=np.mgrid[:T,:T].astype(np.float32)
def torce(A,dx,dy):return cv2.remap(A,XX+dx.astype(np.float32),YY+dy.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
def kw(c,r,f=5):return il.kuwa(c.astype(np.float32),np.ones(c.shape[:2],np.float32),r,f).astype(np.float32)
def img(u,ch=4):return np.asarray(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA'),np.float32)/255
# ---------- figuras ----------
ESC=lambda n,s:n[s%len(n)]
def qual(n,a,s,met=1):
    """que figura da forja faz as vezes de cada objeto; s varia de ícone para ícone. (figura, cor a puxar, espelhada)"""
    cor=lambda i:h(a[i]) if len(a)>i and isinstance(a[i],str) else None
    if n[0]=='@':return n[1:],None,0
    L=dict(espada=['W_espada3','W_espada1','W_espada4','W_espada2','W_espada5'],adaga=['W_adaga3','W_adaga1','W_adaga4','W_adaga2'],lanca=['W_lanca1','W_lanca3','W_lanca2','W_lanca5','W_lanca7'],clava=['W_maca2','W_maca6'],martelo=['W_martelo1','W_martelo5','W_martelo2','W_martelo4'],escudo=['W_esc3','W_esc2','W_esc5'],besta=['W_besta3','W_besta1','W_besta4'],arco=['W_arco4','W_arco2','W_arco3'],flecha=['F_flecha','F_flechaf'],pedra=['F_pedra0','F_pedra1','F_pedra2'],cristal=['F_cristal'],caveira=['F_caveira','F_caveiraz'],lobo=['F_lobo'],urso=['F_urso'],pata=['F_pata'],punho=['F_punho','F_manopla'],mao=['F_mao'],sino=['F_sino'],mascara=['F_mascara','F_sorriso'],armadilha=['F_armadilha'],granada=['F_granada'],coracao=['F_coracao'],falcao=['F_falcao'],olho=['F_olho'],corrente=['F_corrente'],osso=['F_ossol'],ampulheta=['F_ampulheta'],gota=['F_gota'])
    if n not in L:return None,None,0
    if n=='gota':
        q=cor(0) if cor(0) is not None else h('#3a8ae8');return 'F_gota_'+('verde' if q[1]>q[0] and q[1]>q[2] else 'azul' if q[2]>q[0]*1.4 else 'negra' if q[2]>q[0]*.8 else 'rubra'),None,0
    c=None
    if n in('cristal','olho','pedra','sino','lobo','urso','coracao'):c=cor({'cristal':2,'pedra':1}.get(n,0))
    if n in('espada','adaga','lanca','clava','martelo','escudo','flecha','caveira','mascara','mao','punho','pata','falcao'):c=cor(0)
    return ESC(L[n],s),c,n=='arco'
_c={}
def cru(n):
    if n not in _c:
        S,c,al,lu,g,m=il.le0(n,AQ+'/cru');ys,xs=np.where(al>.35);_c[n]=(S,c,al,lu,g,m,(xs.min(),ys.min(),xs.max()+1,ys.max()+1))
        if len(_c)>40:_c.pop(next(iter(_c)))
    return _c[n]
il.le0=il.le;_X={}
il.le=lambda n,d='cru':_X[n] if n in _X else il.le0(n,d)
def pinta(c,al,lu,g,m,n='x'):
    _X[n]=(T,c,al,lu,g,m);C,a,l,_=il.pinta(n);del _X[n];return C,a,l
def posta(n,M,cx,esp=0,cheia=0):
    """roda e encolhe a figura para o lugar dela, com as normais a rodar também, para a luz bater sempre do mesmo lado"""
    S,c,al,lu,g,m,b=cru(n);w,hh=b[2]-b[0],b[3]-b[1];W,H=cx[2]-cx[0],cx[3]-cx[1];sx=sy=min(max(W/w,H/hh),np.sqrt(W*H/(w*hh))*1.04) if not cheia else min(W/w,H/hh)
    if cheia==2:sx,sy=W/w,H/hh
    if n=='F_cristal':sx,sy=W/w,H/hh
    e=-1 if esp else 1
    A=np.array([[sx*e,0,(cx[0]+cx[2])/2-e*sx*(b[0]+b[2])/2],[0,sy,(cx[1]+cx[3])/2-sy*(b[1]+b[3])/2],[0,0,1]]);P=np.array([[M[0],M[2],M[4]],[M[1],M[3],M[5]],[0,0,1]])@A
    k=np.sqrt(abs(np.linalg.det(P[:2,:2])));q=[c,al,lu,g];N=max(1,int(1/max(k,.02)+.3))
    def wa(x,near=0):
        if k<.75 and not near:x=B(x,.42/k)
        return cv2.warpAffine(x.astype(np.float32),P[:2],(T,T),flags=cv2.INTER_NEAREST if near else cv2.INTER_LINEAR)
    pm=wa(np.dstack([c*al[...,None],al]));a2=pm[...,3];c2=pm[...,:3]/np.maximum(a2,1e-3)[...,None];gp=np.where(al[...,None]>.3,g,0);w2=np.maximum(wa((al>.3).astype(np.float32)),1e-3)[...,None]
    g2=np.concatenate([wa(gp[...,:4]),wa(gp[...,4:],1)],2);g2[...,:4]/=w2;g2[...,5:7]=(wa(gp[...,5:7])/w2);g2[...,7]=wa(g[...,7])
    R=np.linalg.inv(P[:2,:2]).T;u=g2[...,0]*R[0,0]+(-g2[...,1])*R[0,1];v=g2[...,0]*R[1,0]+(-g2[...,1])*R[1,1];r0=1/k;g2[...,0]=u/r0;g2[...,1]=-v/r0
    g2[...,3]*=1;return c2.clip(0,1),a2,wa(lu)*(a2>.5),g2,m
def tom(C,al,c,f):
    """puxa a figura para a cor que o desenho pedia, sem a deixar viva demais"""
    if c is None:return C
    s=float(c.max()-c.min())/max(float(c.max()),.05)
    if s<.16:return C
    L=lum(C)[...,None];t=c/lum(c);t=np.clip(t,.35,1.9);k=f*min(1,(s-.1)*1.5);return C*(1-k)+L*(t*.8+.2)*k
def lisa(I,met):
    """formas desenhadas à mão: tira-lhes relevo, material e cantos gastos da cor e do contorno"""
    al=I[...,3];c=I[...,:3]*1;q=(c*12).round()/12;gx=np.abs(np.diff(q,axis=1,prepend=q[:,:1])).sum(2);gy=np.abs(np.diff(q,axis=0,prepend=q[:1])).sum(2);bo=((gx>.16)|(gy>.16)|(al<.5));dt=cv2.distanceTransform((~bo).astype(np.uint8),cv2.DIST_L2,5);da=cv2.distanceTransform((al>.5).astype(np.uint8),cv2.DIST_L2,5)
    n=F(3,9);n2=F(5,40,4);n=.5+(n-.5)*.24;n2=.5+(n2-.5)*.24;H=9*np.sqrt(np.clip(1-(1-np.clip(dt/11,0,1))**2,0,1))+15*np.sqrt(np.clip(1-(1-np.clip(da/44,0,1))**2,0,1))+n*16+n2*5;H=B(H,1.3);gx=cv2.Sobel(H,-1,1,0,ksize=3)/8;gy=cv2.Sobel(H,-1,0,1,ksize=3)/8;N=np.dstack([-gx,gy,np.full_like(H,.95)]);N/=np.linalg.norm(N,axis=2,keepdims=True)
    mx=c.max(2);mi=c.min(2);s=(mx-mi)/np.maximum(mx,.02);hsv=cv2.cvtColor(c.astype(np.float32),cv2.COLOR_RGB2HSV)[...,0]
    k=np.full(al.shape,PANO);k[(s<.24)&(mx>.25)]=ACO if met>=.55 else PEDRA;k[(hsv>18)&(hsv<55)&(s>.24)]=MADEIRA;k[(hsv>26)&(hsv<54)&(s>.42)&(mx>.52)]=OURO if met>=.6 else PAPEL;k[(hsv>28)&(hsv<60)&(s<=.42)&(mx>.62)]=OSSO;k[mx<.17]=ESCURO
    ao=np.clip(.62+.38*np.clip(dt/7,0,1)-(B(H,9)-H).clip(0,8)*.03,0,1);g=np.dstack([N,-H*.002,(k+1)*(al>.3),np.ones_like(al),ao,.30+.4*n]).astype(np.float32)
    return c*(.75+.3*n[...,None]),al,np.zeros_like(al),g,np.clip(c,0,1)**2.2
# ---------- energia ----------
def energia(o,sd):
    I=img(o['i']);A=(I[...,0]*I[...,3]).astype(np.float32);rp=o['rp'];w=o.get('w',0);b=o.get('b',2);k=o.get('k',1);cheio_=float((A>.25).mean());fino=cheio_<.16 and w<=6
    n1,n2=F(sd,5),F(sd+3,5);u1,u2=F(sd+1,17),F(sd+4,17);v1,v2=F(sd+2,60,3),F(sd+5,60,3)
    if rp in('fogo','sang') and w>=8 or w>=11 and rp in('ouro','raio') and not fino:# chama: línguas que sobem, com fios escuros por dentro
        a=w*2.6;y=F(sd+6,7,5,.45);D=torce(B(A,3+w*.25),(n1-.5)*a*4.2+(u1-.5)*a*2.6+(v1-.5)*8,(n2-.5)*a*3.2+(u2-.5)*a*2.2+a*.4);fi=1-np.abs(torce(y,(u1-.5)*70,(u2-.5)*40)*2-1);fi=ss(.35,.98,fi);bu=ss(.30,.72,torce(F(sd+2,11,5,.6),(n1-.5)*90,(n2-.5)*50));V=np.clip(D*1.25-.30*(1-bu)*ss(1.1,.2,D),0,1.2)*(.52+.62*fi);V=V*(.74+.5*bu);q=1-np.exp(-V*k*2.05);br=.42
    elif rp in('toxi','caos','somb','vent') and w>=7 or rp in('gelo','osso','aco','ouro','raio') and w>=7:# fumo e névoa: massas que se enrolam
        a=w*2.4;D=torce(B(A,5+w*.3),(n1-.5)*a*4+(u1-.5)*a*2.2,(n2-.5)*a*4+(u2-.5)*a*2.2);f=torce(F(sd+2,6,6),(u1-.5)*110+(n1-.5)*60,(u2-.5)*110);re=1-np.abs(f*2-1);V=D*(.30+.55*ss(.28,.75,f)+.45*ss(.70,.98,re));q=1-np.exp(-V*k*1.9);br=.40
    else:# riscos, raios, cortes: núcleo vivo e fino, com lascas
        j=1.5 if rp=='raio' else 2.0;D=torce(B(A,.8+b*.45) if rp!='raio' else np.clip(B(A,1.0)*.5+B(A,2.6)*.5,0,1)**1.7,(v1-.5)*j*5+(u1-.5)*(w*2+5),(v2-.5)*j*5+(u2-.5)*(w*2+5));g_=torce(F(sd+2,30,4),(u1-.5)*30,(u2-.5)*30);V=D*(.62+.62*ss(.3,.75,g_))*(1.35 if rp=='raio' else 1)
        if rp=='raio':
            z=torce(B(A,1),(u1-.5)*95+(v1-.5)*30,(u2-.5)*95+(v2-.5)*30);V=V+.38*ss(.45,.95,z)*ss(.42,.62,F(sd+1,9))
        q=1-np.exp(-V*k*(2.3 if fino else 1.6));br=.18
    hl=B(A,14)*.30+B(A,38)*.34;hl=hl*(.55+.9*F(sd+4,6));C=rampa(np.clip(q,0,1),rp);H=rampa(np.clip(1-np.exp(-hl*k*(1.0 if fino else .75)),0,.56),rp)
    if br>.3:C=kw(C,4)*(br+.25)+C*(.75-br)
    return C,H,q,A
def fagulhas(o,sd):
    C=np.zeros((T,T),np.float32);r=np.random.default_rng(sd)
    for x,y,m,a in o['L']:
        p=(T/2+x*2.56,T/2+y*2.56);l=m*3.2+r.random()*4;d=(np.cos(a)*l,np.sin(a)*l);cv2.line(C,(int(p[0]*8),int(p[1]*8)),(int((p[0]+d[0])*8),int((p[1]+d[1])*8)),float(.45+.55*r.random()),max(1,int(round(m*.9))),cv2.LINE_AA,3)
    q=np.clip(B(C,.7)*1.25+B(C,5)*.5,0,1);return rampa(q*.95,o['rp'] if isinstance(o['rp'],str) else 'ouro'),q
def fundo(o,sd):
    a,b=h(o['a']),h(o['b']);cx,cy=T/2+o['cx']*2.56,T/2+o['cy']*2.56;d=np.hypot(XX-cx,YY-cy)/(T*.70);n=torce(F(sd,4,6),(F(sd+1,3)-.5)*210,(F(sd+2,3)-.5)*210);n3=1-np.abs(torce(F(sd+3,7,5),(n-.5)*160,(n-.5)*90)*2-1);la,lb=lum(a),lum(b);a=la+(a-la)*.72;q=ss(1.02,.0,d)**1.35*(.22+1.05*ss(.25,.85,n))*o['k'];C=b*.72+a*(q*.62)[...,None]+a*(ss(.80,1,n3)*q*.16)[...,None]
    gr=il.traco(T,35,16,2.2,3)*.008+il.traco(T,-50,9,1.6,5)*.006;return np.clip(kw(C.astype(np.float32),6)*(1+gr[...,None]*2.2),0,1).astype(np.float32)
# ---------- composição ----------
BICHO=('lobo','urso','caveira','mascara','falcao','mao')
def olhinhos(op,j):
    """os olhos acesos do desenho antigo não calham na figura nova, que já traz os seus"""
    o=op[j]
    if o['t']!='e':return False
    P=[q for q in op[:j] if q['t']=='o' and q['n'] in BICHO]
    if not P:return False
    A=img(o['i']);A=A[...,0]*A[...,3];ar=float((A>.3).mean())
    if ar>.016:return False
    ys,xs=np.where(A>.3)
    if not len(ys):return False
    for q in P:
        m,b=q['m'],q['b'];X=[m[0]*x+m[2]*y+m[4] for x in b[::2] for y in b[1::2]];Y=[m[1]*x+m[3]*y+m[5] for x in b[::2] for y in b[1::2]]
        if xs.min()>=min(X)-4 and xs.max()<=max(X)+4 and ys.min()>=min(Y)-4 and ys.max()<=max(Y)+4:return True
    return False
def cena(k,op):
    sd=zlib.crc32(k.encode());O=None;Lz=np.zeros((T,T,3),np.float32);pos=[]
    en=[]
    op=[o for j,o in enumerate(op) if not olhinhos(op,j)]
    for i,o in enumerate(op):
        if o['t']=='e':
            e=energia(o,(sd>>3)+i*5);en.append((i,e));Lz+=B(e[0]*e[2][...,None],16)*.75+e[1]*.6
    en=dict(en);Lt=lum(np.clip(Lz,0,2).astype(np.float32));gx=cv2.Sobel(B(Lt,18),-1,1,0,ksize=5);gy=cv2.Sobel(B(Lt,18),-1,0,1,ksize=5);ln=np.hypot(gx,gy)+1e-4;ld=np.dstack([gx/ln,-gy/ln]);qt=0
    def cola(O,C,al,l,g,rel=1.):
        a=al[...,None];N=g[...,:3];on=(al>.5)
        # sombra que a peça deita no fundo
        s=B(np.roll(np.roll(al,10,0),7,1),9)*.70+B(al,4)*.35;O=O*(1-np.clip(s,0,.86)*rel*.92)[...,None]
        # a luz do feitiço agarra-se às arestas viradas para ela
        ri=np.clip((N[...,:2]*ld).sum(2),0,1)**1.3*ss(.98,.35,N[...,2])+.18*np.clip(1-N[...,2],0,1);C=C*(.90+.25*np.clip(Lt,0,1))[...,None]+(np.clip(Lz,0,1.3)*(ri*1.15*rel)[...,None]);C=C+np.clip(Lz,0,1)*C*.35
        em=C*(l*al)[...,None];O=O*(1-a)+C*a;return O+(B(em,5)*.55+B(em,16)*.6)*(1-np.clip(O,0,1))
    for i,o in enumerate(op):
        t=o['t']
        if t=='f':O=fundo(o,sd>>5)
        elif t=='q':
            r=dict(aro=214,hex=226,astro=236,roda3=206,quadro=206*1.22,espinhos=212)[o['n']];rs=o['rp'] if isinstance(o['rp'],str) else 'ouro'
            z=dict(aro=.80,hex=.80,astro=.60,roda3=.8,quadro=.88,espinhos=.84)[o['n']];X,Y=(XX-T/2)/r,(YY-T/2)/r;d=np.hypot(X,Y) if o['n'] not in('hex','quadro') else np.maximum(np.abs(X)*.866+np.abs(Y)*.5,np.abs(Y)*0+np.abs(X)) if o['n']=='hex' else np.maximum(np.abs(X),np.abs(Y))
            # dentro da moldura: vidro escuro com a cor do elemento; fora, quase preto
            f=torce(F(sd>>5,5,6),(F(sd>>4,4)-.5)*160,(F(sd>>6,4)-.5)*160);de=ss(z+.05,z-.05,d);br=ss(1.0,.0,d/z)**.9;V=rampa(np.clip(br*(.30+.66*ss(.25,.8,f)),0,.72),rs);O=O*(.34+.0*d)[...,None]*(1-de[...,None])+kw(V,5)*de[...,None];Lz+=B(V*de[...,None],20)*.35
            c,a,l,g,m=posta(f"Q_{o['n']}_{rs}",[1,0,0,1,T/2,T/2],[-r,-r,r,r],cheia=2 if o['n'] in('hex',) else 0);C,a,l=pinta(c,a,l,g,m);O=cola(O,C,a,l,g,.8)
        elif t in'os':
            if t=='s':c,a,l,g,m=lisa(img(o['i']),o['met']);C,a,l=pinta(c,a,l,g,m);O=cola(O,C,a,l,g);continue
            s=sd>>7
            if o['n']=='pedra':s=int(o['a'][2]) if len(o['a'])>2 else 3
            fg,co,es=qual(o['n'],o['a'],s)
            if fg is None:continue
            c,a,l,g,m=posta(fg,o['m'],o['b'],es,1 if o['n'][0]=='@' else 0);C,a,l=pinta(c,a,l,g,m,fg)
            if o['n']=='pedra':C=C*.62
            if o['n']=='cristal':C=np.clip(C*1.22,0,1)
            if o['n']=='gota':C=np.clip(C*1.35+.02,0,1)
            C=tom(C,a,co,.95 if o['n'] in('cristal','pedra','olho') else .62);al=o.get('al',1);O=cola(O,C,a*al,l,g)
        elif t=='e':
            C,H,q,A=en[i];O=O*(1-np.clip(q*.72,0,.8)[...,None]);O=O+C;O=O+H*(1-np.clip(O,0,1))*.85
        elif t=='g':C,q=fagulhas(o,sd+i);O=O*(1-q*.6)[...,None]+C
    # acabamento: pincelada, vinheta e a mesma curva de cor em todos
    O=np.clip(O,0,1.6).astype(np.float32);O=np.where(O>.8,.8+(O-.8)*.42,O).clip(0,1);P=kw(O,3);O=O*.62+P*.38;d=np.hypot(XX-T/2,YY-T/2)/(T*.707);O=O*(1-.62*ss(.52,1.06,d))[...,None];L=lum(O)[...,None];O=L+(O-L)*.93;O=O*(1+(L-.3)*np.array([.10,.03,-.10],np.float32));O=O*(1+.009*il.traco(T,40,9,1.2,3)[...,None])
    return np.clip(O,0,1).astype(np.float32)
def reduz(O,n):
    o=cv2.resize(O,(n,n),interpolation=cv2.INTER_AREA);return np.clip(o+(o-B(o,n/150))*.65,0,1)**.85
def capta(ks=None):
    from playwright.sync_api import sync_playwright
    J=RZ+'/testes/'
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox']);g=b.new_page();g.on('pageerror',lambda e:print('ERRO',e));g.set_content('<canvas></canvas>')
        g.add_script_tag(content='\n'.join(open(J+f).read() for f in('pintor.js','pintor-cam.js','pintor-lista.js','pintor-ilus.js','pintor-arvore.js','pintor-atlas.js') if os.path.exists(J+f))+'\nwindow.I=I;window.capta=capta;')
        al=[k for k in g.evaluate('Object.keys(I)') if k[:2] not in('r_','v_','w_')];D={k:g.evaluate('k=>capta(k)',k) for k in(ks or al)};b.close();return D
def _uma(a):cv2.setNumThreads(1);k,op,n=a;return k,(reduz(cena(k,op),n)*255+.5).astype(np.uint8)
def todas(D,n):
    from multiprocessing import Pool
    with Pool(2) as p:return dict(p.imap(_uma,[(k,o,n) for k,o in D.items()],2))
if __name__=='__main__':
    os.chdir(AQ)
    if sys.argv[1]=='folha':
        n,C=int(sys.argv[3]),int(sys.argv[4]);R=todas(capta(sys.argv[5:] or None),n);im=Image.new('RGB',(C*n,-(-len(R)//C)*n))
        for i,(k,a) in enumerate(R.items()):im.paste(Image.fromarray(a),(i%C*n,i//C*n))
        im.save(sys.argv[2]);print(len(R))
    if sys.argv[1]=='pacote':
        # icones/ilus-habil.bin e js/ilushk.js: os nomes levam h_ à frente, para não chocarem com os dos itens
        # com nomes a seguir só pinta esses e aproveita os outros:  python3 habil_i.py pacote ../.. arco cometa
        import re;so=sys.argv[3:];P={};D=capta(so or None);out=b'';ix=[]
        if so:
            v=open(RZ+'/icones/ilus-habil.bin','rb').read();q=re.search('"(.*)"',open(RZ+'/js/ilushk.js').read()).group(1).split();o=0
            for n,z in zip(q[::2],q[1::2]):P[n[2:]]=v[o:o+int(z)];o+=int(z)
        for k,a in todas(D,156).items():b=io.BytesIO();Image.fromarray(a).save(b,'WEBP',quality=77,method=6);P[k]=b.getvalue()
        for k,b in P.items():ix.append(f'h_{k} {len(b)}');out+=b
        open(RZ+'/icones/ilus-habil.bin','wb').write(out);open(RZ+'/js/ilushk.js','w').write("'use strict';\n/* gerado por testes/arte/habil_i.py: ícones ilustrados das habilidades, auras, suportes e salas do Templo, pela ordem em que estão em icones/ilus-habil.bin */\nconst ILHK=\""+' '.join(ix)+'";\n');print(len(ix),'ícones',len(out)//1024,'KB')
