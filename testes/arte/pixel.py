# Pixel art a sério: cada píxel escolhe um material e um tom de uma rampa curta; contorno escuro por fora e linhas onde as peças se separam.
import numpy as np,cv2,os
K=np.array([-.52,.74,.62]);K/=np.linalg.norm(K);P=56
ACO,FERRO,BRONZE,OURO,PRATA,COURO,COURO2,PANO,MADEIRA,OSSO,PEDRA,PAPEL,ESCURO,GEMA,GEMA2,LIQ,LUZ,CORTICA,CERA,FOLHA,PENA,JADE=range(22)
MET=[ACO,FERRO,BRONZE,OURO,PRATA];VID=[GEMA,GEMA2,LIQ,LUZ]
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
hsv=lambda c:cv2.cvtColor(np.asarray(c,np.float32).reshape(-1,1,3).clip(0,1),cv2.COLOR_RGB2HSV).reshape(-1,3)
rgb=lambda c:cv2.cvtColor(np.asarray(c,np.float32).reshape(-1,1,3),cv2.COLOR_HSV2RGB).reshape(-1,3)
def le(n,d='cru'):
    S=int(round(os.path.getsize(f'{d}/{n}.luz')**.5));f=lambda e,t,*q:np.fromfile(f'{d}/{n}.{e}',t).reshape(*q);a=f('rgba',np.uint8,S,S,4)
    return S,a[...,:3]/255.,a[...,3]/255.,f('luz',np.uint8,S,S)/255.,f('gb',np.float32,S,S,8),f('mat',np.float32,-1,3)
def rampa(c,met):
    """7 tons de uma cor: as sombras fogem para o azul, as luzes para o amarelo"""
    h,s,v=hsv([c])[0];out=[]
    V=[.13,.24,.38,.55,.74,.93,1.12] if met else [.20,.33,.48,.66,.84,1.02,1.18]
    for i,q in enumerate(V):
        z=(i-3)/3;H=h
        if s>.06:
            alvo=250 if z<0 else 52;d=((alvo-h+180)%360)-180;H=(h+np.clip(d,-1,1)*min(abs(d),abs(z)*(16 if z<0 else 13)))%360
        S_=np.clip(s*(1.18 if z<0 else 1-.34*z),0,1);
        if s<=.06 or met and s<.2:H,S_=(228,.20*(-z)+.10) if z<0 else (215 if z<.5 else 48,.07)
        out.append(rgb([[H,S_,np.clip(v*q,0,1)]])[0])
    return np.array(out)
def pix(n,d='cru',P=P,full=False):
    S,c,al,luz,g,m=le(n,d);q=S//P;cel=lambda x:x.reshape(P,q,P,q,*x.shape[2:]).swapaxes(1,2).reshape(P,P,q*q,*x.shape[2:])
    k=g[...,4].astype(int)-1;k[(k<0)]=LIQ;k[al<.4]=-1
    # luz de cada ponto, em campos suaves para os tons ficarem em manchas limpas
    M_=(al>.5).astype(np.float32);bl=lambda x,s:cv2.GaussianBlur((x*(M_[...,None] if x.ndim==3 else M_)).astype(np.float32),(0,0),s)/((cv2.GaussianBlur(M_,(0,0),s)+1e-3)[...,None] if x.ndim==3 else cv2.GaussianBlur(M_,(0,0),s)+1e-3)
    N=bl(g[...,:3],q*.35);N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-6;sh=bl(g[...,5],q*.5);ao=bl(g[...,6],q*.4);v=np.array([0,0,1.]);r=2*N[...,2:]*N-v;nd=(N*K).sum(2);sp=(r*K).sum(2)
    kc=cel(k);cob=(kc>=0).mean(2);cnt=np.stack([(kc==i).sum(2) for i in range(22)],2).astype(np.float32);
    # metal fino e luz ganham no desempate, para não se perderem rebites, fios e runas
    pes=np.ones(22);pes[[LUZ,GEMA,GEMA2]]=1.7;pes[[OURO,PRATA]]=1.25;pes[ESCURO]=.8;id_=(cnt*pes).argmax(2)
    def viz(a,y,x):
        r=np.zeros_like(a);H,W_=a.shape[:2];r[max(y,0):H+min(y,0),max(x,0):W_+min(x,0)]=a[max(-y,0):H+min(-y,0),max(-x,0):W_+min(-x,0)];return r
    fino=(cob>.16)&(((viz(cob,1,0)<cob)&(viz(cob,-1,0)<cob))|((viz(cob,0,1)<cob)&(viz(cob,0,-1)<cob))|((viz(cob,1,1)<cob)&(viz(cob,-1,-1)<cob))|((viz(cob,1,-1)<cob)&(viz(cob,-1,1)<cob)))&(np.maximum.reduce([viz(cob,a,b) for a in(-1,0,1) for b in(-1,0,1) if a or b])<.62)
    A=(cob>.46)|fino;w=(kc==id_[...,None])&(kc>=0);W=w.sum(2)+1e-6;med=lambda x:(cel(x)*(w[...,None] if x.ndim==3 else w)).sum(2)/(W[...,None] if x.ndim==3 else W)
    nd,sp,sh,ao,z,nz=[med(x) for x in(nd,sp,sh,ao,np.where(g[...,3]>0,g[...,3],0),g[...,7])];Nc=med(N);co=med(c)
    yy,xx=np.mgrid[:P,:P]/P-.5
    t=.21+nd*.66*(.30+.70*sh)+.24*ao-.06-yy*.20-xx*.06;mt=np.isin(id_,MET)
    t=np.where(mt,.21+.42*np.clip(nd,0,1)*(.4+.6*sh)+.44*ss(.52,.97,sp)+.17*ss(-.75,-.45,sp)*ss(-.05,-.35,sp)+.12*ao-yy*.16,t)
    t+=(nz-.45)*np.where(mt,.10,.26)+np.where(id_==OURO,.09,0)
    ix=np.clip(np.floor(t*7),0,6).astype(int)
    # linhas: onde muda o material ou há um degrau, escurece o lado de trás; aresta virada à luz sobe um tom
    lin=np.zeros((P,P),bool);cla=np.zeros((P,P),bool)
    # gume: o bordo de metal virado para cima apanha sempre luz
    gu=mt&A&~viz(A,1,0)&(nd>.05)
    for y,x in((0,1),(1,0),(0,-1),(-1,0)):
        B=viz(A,y,x);zi=viz(z,y,x);ki=viz(id_,y,x);Ni=viz(Nc,y,x);dg=A&B&(z-zi>.085);lin|=dg&~fino;ag=1-(Nc*Ni).sum(2)
        cla|=A&B&(ki==id_)&(ag>.16)&(nd>viz(nd,y,x)+.10)&((y,x) in((0,-1),(-1,0)))
        lin|=A&B&(ki!=id_)&(z>=zi-.01)&(z-zi>.02)&~np.isin(id_,VID)&~np.isin(ki,[LUZ])
    ix=np.where(gu&~lin,np.minimum(ix+2,6),ix);ix=np.where(cla&~lin,np.minimum(ix+1,6),ix)
    out=np.zeros((P,P,3),np.float32)
    for i in np.unique(id_[A]):
        e=A&(id_==i)
        if i in VID:
            h=hsv(co[e]);h[:,2]=np.clip(h[:,2]*1.12,0,1);h[:,2]=np.floor(h[:,2]*6+.5)/6;h[:,1]=np.floor(np.clip(h[:,1]*1.05,0,1)*5+.5)/5;b=np.median(h[h[:,1]>.2][:,0]) if (h[:,1]>.2).any() else 0;dh=((h[:,0]-b+180)%360)-180;h[:,0]=(b+np.round(np.clip(dh,-40,40)/12)*12)%360;out[e]=rgb(h)
        else:
            C=np.clip(m[i],0,1)**(1/2.2);
            h=hsv([C])[0];met=i in MET
            # mais claro e com mais cor do que o material real, para se ler nas casas escuras
            h[2]=np.clip(h[2]*.94+.17,0,.86) if met else np.clip(h[2]*1.18+.10,0,.92);h[2]+=.08*(i==OURO);h[1]=np.clip(h[1]*(1.12 if met else 1.22),0,.92);C=rgb([h])[0]
            if i==OURO and 22<h[0]<52:C=rgb([[max(h[0],40),max(h[1],.70),max(h[2],.90)]])[0]
            out[e]=rampa(C,i in MET)[ix[e]]
    out=np.where(lin[...,None],out*.42+np.array([.02,.012,.035]),out)
    # contorno: 1 píxel à volta, com um resto da cor vizinha; ao lado do que brilha fica da cor da luz
    V4=((0,1),(1,0),(0,-1),(-1,0));f=np.zeros((P,P),bool);cv=np.zeros((P,P,3));n_=np.zeros((P,P));br=np.zeros((P,P),bool)
    for y,x in V4:
        a=viz(A,y,x)&~A;f|=a;cv+=viz(out,y,x)*a[...,None];n_+=a;br|=a&(viz(id_,y,x)==LUZ)
    cv/=np.maximum(n_,1)[...,None];out=np.where(f[...,None],np.where(br[...,None],cv*.42,cv*.14+np.array([.03,.018,.035])),out);a=(A|f).astype(np.float32)
    # halo em dois degraus à volta da luz
    le_=(cel(luz).mean(2)>.55)&A;H=np.zeros((P,P));hc=cv2.GaussianBlur((out*le_[...,None]).astype(np.float32),(0,0),2.0);hs=cv2.GaussianBlur(le_.astype(np.float32),(0,0),2.0);H=np.where(hs>.16,.42,np.where(hs>.06,.2,0))*(a<.5);out=np.where((a<.5)[...,None],hc/np.maximum(hs,1e-3)[...,None],out);a=np.maximum(a,H)
    return np.dstack([out.clip(0,1),a])
TOM={'f0':(.62,.62,.66),'f1':(.50,.66,1.12),'f2':(1.0,.90,.62),'f3':(.86,.52,1.18),'f4':(1.12,.66,.34),'f5':(1.02,.28,.22)}
def peca(n,d='cru'):
    o=pix(n,d)
    if n[:2]=='s_':o[...,3]=np.where(o[...,3]<.9,0,o[...,3])
    if n=='pedra':o[...,:3]*=np.array([.30,.27,.29]);o[...,3]=1
    if n in TOM:
        c=o[...,:3];s=(c.max(2)-c.min(2))/(c.max(2)+1e-3);L=(c@np.array([.3,.59,.11]))[...,None];ge=(s>.62)[...,None];o[...,:3]=np.where(ge,c,np.clip(L*np.array(TOM[n])*.92,0,1))
    return o
def png(o,k):return cv2.resize((o*255+.5).astype(np.uint8),None,fx=k,fy=k,interpolation=cv2.INTER_NEAREST)
