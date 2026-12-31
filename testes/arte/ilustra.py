# Acabamento ilustrado: pega na forma, na luz e no material que a forja calculou e pinta por cima como numa ilustração a óleo.
# Metais por paleta envelhecida (não por reflexo), gumes gastos, sujidade nos cantos, pinceladas que seguem a forma, luz única de cima à esquerda.
import numpy as np,cv2,os,zlib
ACO,FERRO,BRONZE,OURO,PRATA,COURO,COURO2,PANO,MADEIRA,OSSO,PEDRA,PAPEL,ESCURO,GEMA,GEMA2,LIQ,LUZ,CORTICA,CERA,FOLHA,PENA,JADE=range(22)
MET=[ACO,FERRO,BRONZE,OURO,PRATA];VID=[GEMA,GEMA2,LIQ]
K=np.array([-.52,.74,.62]);K/=np.linalg.norm(K)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
B=lambda x,s:cv2.GaussianBlur(np.asarray(x,np.float32),(0,0),s)
lum=lambda c:c@np.array([.3,.59,.11],np.float32)
hx=lambda s:[[int(q[i:i+2],16)/255 for i in(1,3,5)] for q in s.split()]
RAMPA={ACO:hx('#08090d #1c1f26 #434852 #868b92 #e2e1d8'),FERRO:hx('#080709 #1b191b #393536 #6b645d #bdb19e'),BRONZE:hx('#0b0604 #2d170c #5f3619 #9c6132 #e0b27a'),OURO:hx('#0e0703 #3a210a #80551a #c8953a #fbe39a'),PRATA:hx('#0a0b0f #272b34 #596069 #a0a6ad #f1f1ec')}
PB=[0,.16,.40,.70,1.0]
def rampa(L,q):return np.stack([np.interp(L,PB,[p[i] for p in q]) for i in range(3)],2).astype(np.float32)
def le(n,d='cru'):
    S=int(round(os.path.getsize(f'{d}/{n}.luz')**.5));f=lambda e,t,*q:np.fromfile(f'{d}/{n}.{e}',t).reshape(*q);a=f('rgba',np.uint8,S,S,4)
    return S,(a[...,:3]/255).astype(np.float32),(a[...,3]/255).astype(np.float32),(f('luz',np.uint8,S,S)/255).astype(np.float32),f('gb',np.float32,S,S,8).copy(),f('mat',np.float32,-1,3)
_K={}
def seto(r):
    if r in _K:return _K[r]
    o=[];q=2*r+1;yy,xx=np.mgrid[-r:r+1,-r:r+1]
    for i in range(8):
        a=i*np.pi/4;an=(np.arctan2(yy,xx)-a+np.pi)%(2*np.pi)-np.pi;ke=((np.abs(an)<np.pi/8+.14)&(xx*xx+yy*yy<=r*r)).astype(np.float32);ke[r,r]=1;ke*=np.exp(-(xx*xx+yy*yy)/(r*r*1.1));o.append((ke/ke.sum()).astype(np.float32))
    _K[r]=o;return o
def kuwa(c,al,r,f=5):
    im=np.dstack([c*al[...,None],al]).astype(np.float32);i2=(c*c*al[...,None]).astype(np.float32);num=den=0
    for ke in seto(r):
        me=cv2.filter2D(im,-1,ke);w=me[...,3:]+1e-3;mu=me[...,:3]/w;va=(cv2.filter2D(i2,-1,ke)/w-mu*mu).clip(0).sum(2,keepdims=True);p=1/(1+(va*700)**f);num=num+mu*p;den=den+p
    return num/den
_T={}
def traco(S,ang,sx,sy,sd):
    q=(S,ang,sx,sy,sd)
    if q not in _T:
        r=np.random.default_rng(sd).random((S*2,S*2)).astype(np.float32);r=cv2.GaussianBlur(r,(0,0),sigmaX=sx,sigmaY=sy);M=cv2.getRotationMatrix2D((S,S),ang,1);r=cv2.warpAffine(r,M,(S*2,S*2),borderMode=cv2.BORDER_REFLECT)[S//2:S//2+S,S//2:S//2+S];_T[q]=(r-r.mean())/r.std()
    return _T[q]
def dentro(x,al,s):
    w=B(al,s)+1e-3;return B(x*(al[...,None] if x.ndim==3 else al),s)/(w[...,None] if x.ndim==3 else w)
def curva(N,al,s):
    n=dentro(N,al,s);n/=np.linalg.norm(n,axis=2,keepdims=True)+1e-6;e=np.where(al>.5,1,0);gx=cv2.Sobel(n[...,0],-1,1,0,ksize=3);gy=cv2.Sobel(n[...,1],-1,0,1,ksize=3);m=cv2.erode(e.astype(np.uint8),np.ones((3,3)));return (gx-gy)*m*s/4
def vidro(H,gl,S,q):
    # vidro soprado: bordo claro e fino, janela de luz à esquerda, luz que atravessa e se junta em baixo à direita, bolhas
    R=cv2.morphologyEx(gl.astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(61*q)|1,)*2));dt=cv2.distanceTransform(R,cv2.DIST_L2,5);mx=dt.max()+1e-3
    ds=B(dt,3*q);gx=cv2.Sobel(ds,-1,1,0,ksize=3);gy=cv2.Sobel(ds,-1,0,1,ksize=3);l=np.hypot(gx,gy)+1e-3;nx,ny=-gx/l,-gy/l
    esq=ss(.15,.9,-nx*.86-ny*.42);dirt=ss(.2,.95,nx*.75+ny*.6);esq=B(esq,7*q);dirt=B(dirt,9*q);bo=ss(4.5*q,1.0*q,dt)*ss(0,1.2*q,dt)
    ja=np.exp(-((dt/mx-.24)/.055)**2)*ss(.45,.95,-nx*.9-ny*.35)*(mx>22*q);ja2=np.exp(-((dt/mx-.13)/.03)**2)*ss(.7,1,nx*.8-ny*.5)*(mx>22*q)
    li=lum(H.astype(np.float32));H=(li[...,None]+(H-li[...,None])*.86)*np.array([.80,.76,.84]);sa=(H.max(2)-H.min(2));ca=H/np.maximum(H.max(2,keepdims=True),.05);w=ss(.05,.2,sa)
    fundo=ss(.05,.75,dt/mx);H=H*(.45+.85*fundo)[...,None]+ca*(w*np.exp(-((dt/mx-.42)/.24)**2)*dirt*.42)[...,None]
    H=H+(1-w)[...,None]*np.array([.030,.040,.042])
    H=H+(bo*(.16+.42*esq+.20*dirt))[...,None]*np.array([.80,.92,.95])+(ja*.62+ja2*.22)[...,None]*np.array([1,.97,.90])
    rn=np.random.default_rng(int(gl.sum())%999);ys,xs=np.where((w>.6)&(dt>.25*mx)&gl)
    for i in range(9 if len(ys) else 0):
        j=rn.integers(len(ys));b=(1.5+3.2*rn.random()**2)*q;cv2.circle(H:=np.ascontiguousarray(H,np.float32),(int(xs[j]),int(ys[j])),int(round(b)),[float(z) for z in np.clip(H[ys[j],xs[j]]*1.7+.05,0,1)],1,cv2.LINE_AA);cv2.circle(H,(int(xs[j]-b*.4),int(ys[j]-b*.4)),0,(.95,.93,.88),1,cv2.LINE_AA)
    return H
def pinta(n,d='cru',sat=1.):
    S,c,al,luz,g,m=le(n,d);sd=zlib.crc32(n.encode())%997;q=S/448
    k=g[...,4].astype(int)-1;gl=(k<0)&(al>.02);k[k<0]=LIQ;k[(al<.3)&~gl]=-1;met=np.isin(k,MET);vid=np.isin(k,VID);emi=k==LUZ
    N=dentro(g[...,:3],al,.9*q);N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-6;v=np.array([0,0,1.]);R=2*N[...,2:]*N-v;nd=(N*K).sum(2);sp=(R*K).sum(2);sh=dentro(g[...,5],al,1.6*q);ao=np.clip(g[...,6],0,1);nz=g[...,7]
    c1=curva(g[...,:3],al,1.3*q);c2=curva(g[...,:3],al,5*q);yy,xx=np.mgrid[:S,:S]/S-.5
    gr=traco(S,40,9*q,1.0*q,3);gr2=traco(S,-52,5*q,.8*q,5);po=traco(S,0,1.3*q,1.3*q,7);mc=traco(S,0,14*q,14*q,9+sd%5)
    # a luz cai de cima à esquerda e morre em baixo à direita: é isso que dá volume de pintura
    qda=np.clip(1.06-yy*.62-xx*.34,.42,1.35);luz_=(.20+.88*ss(-.25,.95,nd)*(.28+.72*sh))*qda*(.30+.70*ao**1.3)
    L0=lum(c);C=np.zeros_like(c)
    # --- metais: tom pela luz, cor pela paleta gasta; o reflexo do render só entra como apontamento
    for i in MET:
        e=k==i
        if not e.any():continue
        t=.70*luz_+.40*L0*(.5+.5*ao)+.30*ss(.60,.97,sp)*(.4+.6*sh)*(.55+.45*ss(-.6,.9,po+mc*.8))+.08*mc+.02*po
        t=t-.20*ss(.0,.16,-c2)-.13*ss(.52,.66,nz+.02*mc)*(1 if i in(FERRO,ACO) else .6)
        t=np.clip((t-.08)*1.02,0,1);X=rampa(t,RAMPA[i]);mt=np.clip(m[e].mean(0) if m.ndim==3 else m[i],.004,1)**(1/2.2);mt=mt/max(lum(mt.astype(np.float32)),.05);r0=np.array(RAMPA[i][2]);r0=r0/lum(r0.astype(np.float32));vi=float(np.clip((mt.max()-mt.min())/mt.max(),0,1));verde=mt[1]>mt[0]*1.15 or mt[2]>mt[0]*1.35;tin=np.clip(mt/r0,.45,1.9)**(.50+.35*(vi>.4) if i in(ACO,FERRO,PRATA) else .9 if verde else .28);X=X*tin
        # ferrugem e verdete nos recantos
        fr=ss(.50,.72,nz+.10*mc)*ss(.55,.15,t)*(.55 if i in(FERRO,ACO) else .35 if i==BRONZE else .12)
        X=X*(1-fr[...,None])+(np.array([.30,.155,.08]) if i in(FERRO,ACO) else np.array([.13,.21,.17]))*(.35+.9*t[...,None])*fr[...,None];C[e]=X[e]
    # --- couro, pano, madeira, osso, pedra: a cor da peça, menos viva, com mais grão
    e=(~met)&(~vid)&(~emi)&(k>=0)
    if e.any():
        A=np.clip(m if m.ndim==3 else m[np.clip(k,0,21)],0,1)**(1/2.2);A=A*.55+c/np.maximum(L0,.05)[...,None]*lum(A.astype(np.float32))[...,None]*.45;la=lum(A.astype(np.float32))[...,None];A=la+(A-la)*np.where(np.isin(k,[PANO,FOLHA,PENA]),1.02,.80)[...,None]*sat;A=np.clip(A*np.where(k==PANO,1.02,1.20)[...,None]+.015,0,1);sv=A.max(2,keepdims=True)-A.min(2,keepdims=True);A=np.where((k==PANO)[...,None],la+(A-la)*np.minimum(1,.40/np.maximum(sv,.01)+.18),A).clip(0,1)
        t=luz_*1.18+.42*(L0-dentro(L0,al,6*q))+.07*mc+.05*po;t=t-.22*ss(.0,.14,-c2);X=A*np.clip(t,.03,1.7)[...,None];X=X*np.array([1.05,1.0,.92])**(t[...,None]*1.4-.5);C[e]=X[e]
    # --- pedras e líquidos: fundo escuro, coração aceso
    if vid.any():
        H=np.clip(c,0,1)**1.28;lh=lum(H)[...,None];H=lh+(H-lh)*.80;H=H*np.array([1,1,.90])+H[...,2:]*np.array([.05,.13,0])*(H[...,2:]>H[...,:1]);ff=np.clip(.35+.95*np.clip(N[...,2:],0,1)**1.2,0,1.2);H=H*np.where(gl[...,None],1,ff)*(.66+.5*qda[...,None])*1.12;H=H*(.62+.75*ss(-.35,.45,-c2+nz*.5))[...,None];ge=((~gl)&vid)[...,None];fe=ss(.09,.0,np.abs(traco(S,25,16*q,3.2*q,21)))*ss(-.2,.9,mc);nu=.74+.30*ss(-1.3,1.3,traco(S,-35,20*q,9*q,23))+.025*traco(S,60,9*q,2*q,27);bd=ss(.0,.16,-c1);H=np.where(ge,lum(H)[...,None]*.20+H*.76,H);H=np.where(ge,H*nu[...,None]*(1-.42*bd[...,None])+(fe*.14)[...,None]*H/np.maximum(H.max(2,keepdims=True),.08),H);H=np.where(ge&(H.min(2,keepdims=True)>.45),H*np.array([.66,.68,.72])+.06*H.max(2,keepdims=True),H);H=H+(ss(.90,.985,sp)*.75*(~gl))[...,None]*np.array([1,.97,.9]);H=vidro(H,gl,S,q) if gl.sum()>400*q*q else H;C[vid]=H[vid]
    if emi.any():
        H=np.clip(c,0,1);lh=lum(H)[...,None];mxc=H.max(2,keepdims=True)+1e-3;cor=H/mxc;di=cv2.distanceTransform(emi.astype(np.uint8),cv2.DIST_L2,5);mi_=B(di,3*q)+.6;co=ss(.25,1.25,di/mi_/1.6)[...,None];cor=cor**1.15;H=cor*(.62+.34*ss(.2,.9,lh)*co)+co*.30*ss(.1,.8,lh+co*.3)*np.array([1,.96,.88]);H=lum(H)[...,None]+(H-lum(H)[...,None])*.90;C[emi]=H[emi]
    C=np.where((k>=0)[...,None],C,0).clip(0,1.3).astype(np.float32)
    # --- pinceladas
    P=kuwa(C,al,max(2,round(6*q)));P=kuwa(P,al,max(2,round(3*q)));fi=np.where(vid|emi,.45,.80)[...,None];C=C*(1-fi)+P*fi;C=C*(1+.012*gr[...,None]*np.where(vid|emi,.2,1)[...,None])
    # --- gume gasto e risco de luz; sulcos fundos
    solid=(~vid)&(~emi)&(k>=0);w=ss(.05,.24,c1+.02*po)*ss(-.15,.55,nd)*(.45+.55*ss(-.6,.6,po*.7+mc))*(.4+.6*sh)*solid*(1-.62*ss(.10,.34,c2));topo=np.where(met[...,None],np.clip(rampa(np.full((1,1),.97),RAMPA[ACO])[0,0]*.35+C*1.2+.16,0,1),np.clip(C*1.65+np.array([.07,.055,.03]),0,1));C=C*(1-.78*w[...,None])+topo*.78*w[...,None]
    f=(ss(.05,.26,-c1)*.75+ss(.75,.30,ao)*.45)*solid;C=C*(1-.62*np.clip(f,0,1)[...,None])
    dz=g[...,3].copy();dz[al<.5]=99;deg=np.zeros((S,S),np.float32)
    for x,y in((2,0),(0,2),(-2,0),(0,-2)):
        deg=np.maximum(deg,ss(.035,.10,dz-np.roll(np.roll(dz,x,1),y,0))*(al>.5))
    C=C*(1-.55*B(deg,1.0*q)*solid)[...,None]
    # contraluz frio, discreto, no lado da sombra
    ri=ss(.45,.98,(N*np.array([.86,-.05,-.28])).sum(2)+.18)*solid*(.4+.6*ao);C=C+ri[...,None]*np.array([.075,.105,.155])
    # --- cor final: sombras frias e castanhas, luzes quentes
    L=lum(C.astype(np.float32))[...,None];C=C*(1+(L-.35)*np.array([.16,.05,-.16]))
    mk=(al>.6)&solid;p=np.percentile(L[mk],96) if mk.sum()>50 else .75;me=np.median(L[mk]) if mk.sum()>50 else .3
    ga=np.clip(.87/max(p,.05),.90,1.65)*(1.30 if n in('mouro','m_ouro') else 1);C=C*np.where(vid|emi,1,ga)[...,None];ex=np.clip(np.log(.31)/np.log(np.clip(me*ga,.03,.9)),.70,1.02);C=np.where((vid|emi)[...,None],C,np.clip(C,0,2)**ex)
    C=np.where(C>.78,.78+(C-.78)*.55,C).clip(0,1);return C.astype(np.float32),al,luz*(emi|(luz>.9)),S
def peca(n,T=160,d='cru',folga=1.):
    """RGBA premultiplicado em 0..1, T x T, com sombra e halo contidos"""
    C,al,l,S=pinta(n,d);C=np.where(l[...,None]>.5,C,np.clip(C**.84*1.07,0,1)).astype(np.float32)# mais claro, para se ler nas casas pequenas
    pm=np.dstack([C*al[...,None],al]).astype(np.float32);em=(C*(l*al)[...,None]).astype(np.float32);M=S
    if n[:2]=='s_':# só o medalhão, sem restos soltos à volta
        _,lb,st,_c=cv2.connectedComponentsWithStats((al>.5).astype(np.uint8));z=1+st[1:,4].argmax();x0,y0,_w,h_=st[z][:4];yy,xx=np.mgrid[:S,:S];ry=h_/2;cx,cy=x0+ry,y0+ry
        e=ss(ry-3,ry-7,np.hypot(xx-cx,yy-cy)).astype(np.float32);k_=S*.94/h_;M=np.float32([[k_,0,S/2-cx*k_],[0,k_,S/2-cy*k_]]);W=lambda x:cv2.warpAffine(np.ascontiguousarray(x,np.float32),M,(S,S),flags=cv2.INTER_AREA);pm=W(pm*e[...,None]);em=W(em*e[...,None]);l=W(l*al*e);al=W(al*e);l=l/np.maximum(al,.01)
    r=lambda x:cv2.resize(x,(T,T),interpolation=cv2.INTER_AREA);o=r(pm);e=r(em);f=o-B(o,T/150);o=np.clip(o+f*.55,0,None);o[...,3]=r(al);o[...,:3]=np.minimum(o[...,:3],o[...,3:])
    a=o[...,3];ct=np.clip(B(a,T/95)*1.5,0,1)*.80;sb=B(np.roll(np.roll(a,round(T*.028),0),round(T*.020),1),T/34)*.62;fu=np.maximum(ct,sb);F=np.dstack([np.full((T,T,3),0,np.float32),fu]);F[...,:3]=np.array([.018,.014,.018])*fu[...,None]
    o=o+F*(1-o[...,3:]);h=B(e,T/60)*.75+B(e,T/16)*.62;o[...,:3]=o[...,:3]+h*(1-o[...,:3])*(1-.85*np.clip(r(l*al)[...,None]*1.3,0,1));o[...,3]=np.maximum(o[...,3],np.clip(h.max(2)*1.1,0,1));o[...,:3]=np.minimum(o[...,:3],o[...,3:]);return o.clip(0,1)
def u8(o):
    a=o[...,3:];return np.dstack([(o[...,:3]/np.maximum(a,1/255)).clip(0,1),a])*255+.5

TOM={'f0':(.62,.60,.60),'f1':(.46,.55,.98),'f2':(1.10,.88,.36),'f4':(.98,.52,.24)}
def moldura(n,T=168):
    """molduras e pedra: sem sombra nem halo por fora; cada raridade tem o seu metal"""
    C,al,l,S=pinta(n);C=C.copy()
    if n in TOM:
        s_=(C.max(2)-C.min(2))/(C.max(2)+1e-3);L=lum(C)[...,None];ge=ss(.60,.72,s_)[...,None];C=C*ge+np.clip(L*np.array(TOM[n]),0,1)*(1-ge)
    if n=='pedra':C=C*np.array([.34,.31,.33]);al=np.ones_like(al)
    o=cv2.resize(np.dstack([C*al[...,None],al]).astype(np.float32),(T,T),interpolation=cv2.INTER_AREA)
    if n!='pedra':# sombra para dentro da casa, para a moldura ficar por cima da peça
        a=o[...,3];f=np.clip(B(np.roll(np.roll(a,3,0),2,1),3)*1.1,0,1)*.7;o[...,3]=a+f*(1-a)
    return o.clip(0,1)
