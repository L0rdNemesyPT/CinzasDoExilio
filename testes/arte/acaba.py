# acabamento: exposição certa em todas, pintura, halo da luz própria e sombra; devolve BGRA premultiplicado
import numpy as np,cv2
MOLD=('f0','f1','f2','f3','f4','f5','pedra')
def acaba(n,S,N):
    a=np.fromfile(f'cru/{n}.rgba',np.uint8).reshape(S,S,4);le=np.fromfile(f'cru/{n}.luz',np.uint8).reshape(S,S).astype(np.float32)/255
    al=a[...,3].astype(np.float32)/255;c=a[...,2::-1].copy()
    mk=al>.6;L=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY)
    if n not in MOLD:
        p=np.percentile(L[mk&(le<.5)],97) if (mk&(le<.5)).any() else 200;k=1+(np.clip(200/max(p,1),.88,1.22)-1)*(1-le[...,None])
        c=c.astype(np.float32)/255;c=1-(1-np.clip(c*k,0,1.3)/1.3*1.0);c=np.clip(c*1.3,0,1)
        c=np.where(c>.8,.8+(c-.8)*.75,c);c=(np.clip(c,0,1)*255).astype(np.uint8)
        h=cv2.cvtColor(c,cv2.COLOR_BGR2HSV).astype(np.float32);h[...,1]*=.86+.14*le;c=cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2BGR);c=cv2.bilateralFilter(c,5,22,3)   # junta o grão em manchas, como tinta
    # contraste local: volumes mais marcados
    f=c.astype(np.float32);bl=cv2.GaussianBlur(f*al[...,None],(0,0),S/28)/(cv2.GaussianBlur(al,(0,0),S/28)[...,None]+1e-3);f=np.clip(f+(f-bl)*.28,0,255)
    f=cv2.addWeighted(f,1.35,cv2.GaussianBlur(f,(0,0),S/320*1.1),-.35,0).clip(0,255)
    pm=np.concatenate([f*al[...,None],al[...,None]*255],2);pm=cv2.resize(pm,(N,N),interpolation=cv2.INTER_AREA)
    em=cv2.resize((c.astype(np.float32)*(le*al)[...,None]),(N,N),interpolation=cv2.INTER_AREA)
    if n in MOLD:
        g=cv2.GaussianBlur(em,(0,0),N/40)*.8;o=pm.copy();o[...,:3]+=g;o[...,3]=np.maximum(o[...,3],g.max(2));return o.clip(0,255)
    A=pm[...,3:]/255
    sh=cv2.GaussianBlur(np.roll(np.roll(pm[...,3],int(N*.025),0),int(N*.018),1),(0,0),N/42)[...,None]*.80
    o=np.concatenate([np.zeros((N,N,3),np.float32),sh],2);o=pm+o*(1-A)
    sat=em/(em.max(2,keepdims=True)+1e-3)*em.max(2,keepdims=True)
    g=cv2.GaussianBlur(sat,(0,0),N/60)*.55+cv2.GaussianBlur(sat,(0,0),N/22)*.75+cv2.GaussianBlur(sat,(0,0),N/9)*.55
    lm=cv2.resize(le*al,(N,N),interpolation=cv2.INTER_AREA)[...,None];g=g*(1-.88*np.clip(lm*1.3,0,1));o[...,:3]=o[...,:3]+g*(1-o[...,:3]/300);o[...,3]=np.maximum(o[...,3],np.minimum(255,g.max(2)));return o.clip(0,255)
