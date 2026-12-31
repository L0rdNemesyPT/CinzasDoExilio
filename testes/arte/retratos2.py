"""Retratos pintados: python3 retratos2.py folha <lado> id[:expressão]…   |   python3 retratos2.py final [ids]  -> /tmp/ret2/<id>_<expressão>.npy
1. busto2 esculpe a pessoa e guarda forma, luz e materiais. 2. aqui acende-se a cena e junta-se o fundo. 3. oleo() volta a pintar tudo com pinceladas de quatro tamanhos."""
import sys,os,subprocess,re,io,numpy as np,cv2;from PIL import Image
import ilustra as il;from ilustra import ss
import gente
B=lambda x,s:cv2.GaussianBlur(np.asarray(x,np.float32),(0,0),max(s,.01))
AQ=os.path.dirname(os.path.abspath(__file__));RZ=os.environ.get('JOGO','/home/claude/ens');PXN=16
h=lambda s:(np.array([int(s[i:i+2],16) for i in(1,3,5)])/255.)**2.2
K=np.array([-.62,.62,.52]);K/=np.linalg.norm(K);R=np.array([.90,.30,-.42]);R/=np.linalg.norm(R);V=np.array([0,0,1.])
def fbm(S,f,sd):
    r=np.random.default_rng(sd);o=0;a=.5
    for i in range(5):n=int(f*2**i)+2;o=o+a*cv2.resize(r.random((n,n)).astype(np.float32),(S,S),interpolation=cv2.INTER_CUBIC);a*=.55
    return (o-o.min())/(o.max()-o.min())
def esculpe(id,S,ex=None,jan=None):
    P=gente.G[id];c=dict(P['c'])
    if ex:
        for k,v in(gente.FECHA if ex=='fecha' else gente.EX[ex]).items():c[k]=v if k in('fe','fecha','mw','eo','sq') else c.get(k,0)*(0 if k in('mc','bi','bo') else .4)+v
    j=jan or(0,0,S,S);t=f'{id}_{os.getpid()}';subprocess.run([AQ+'/busto2',str(S),t]+[str(q) for q in P['cam']]+[str(q) for q in j]+[f'{k}={v}' for k,v in c.items()],cwd=AQ,check=True);f=f'{AQ}/cru/busto_{t}.f32';g=np.fromfile(f,np.float32).reshape(S,S,PXN);os.remove(f);return g
_D=None
def cenario(k):
    global _D
    if _D is None:
        s=re.search(r'ILDK="(.*?)"',open(RZ+'/js/ildk.js').read()).group(1).split();b=open(RZ+'/icones/ilus-dung.bin','rb').read();o=0;_D={}
        for i in range(0,len(s),2):_D[s[i]]=(o,int(s[i+1]));o+=int(s[i+1])
        _D['b']=b
    o,n=_D['d_'+k];return (np.asarray(Image.open(io.BytesIO(_D['b'][o:o+n])).convert('RGB'),np.float32)/255)**2.2
SIL=dict(forja=[('mbancada',.74,.10,.62),('S_castelo',-.70,-.30,.80)],bosque=[('S_carvalho',.66,-.18,1.0),('S_pinheiro',-.70,-.22,1.0)],gelo=[('S_pinheiro',.70,-.16,1.0),('S_castelo',-.66,-.28,.85)],porto=[('S_barco',.62,-.12,.95),('S_torre',-.72,-.25,.95)],templo=[('S_obelisco',.70,-.16,1.0),('S_idolo',-.70,-.10,.80)],pantano=[('S_morta',.64,-.20,1.05),('S_morta',-.72,-.12,.90)],selva=[('S_palmeira',.66,-.24,1.1),('S_carvalho',-.70,-.20,1.0)],solar=[('S_castelo',.62,-.22,1.0),('S_viva',-.74,-.10,.85)],esgoto=[('S_grade',.64,-.14,.95),('S_grade',-.72,-.10,.85)],muralha=[('S_castelo',.60,-.24,1.0),('S_torre',-.70,-.22,1.0)],praia=[('S_barco',.60,-.10,.95),('S_palmeira',-.70,-.22,1.0)],cripta=[('S_catedral',.62,-.20,1.05),('S_caixao',-.72,.05,.70)],dunas=[('S_palmeira',.66,-.20,1.05),('S_cacto',-.70,-.05,.75)],minas=[('F_cristais',.68,.00,.75),('F_pedra1',-.72,-.25,.90)],tumulo=[('S_obelisco',.66,-.18,1.1),('S_palmeira',-.74,-.14,.90)],fortaleza=[('S_castelo',.62,-.22,1.05),('S_torre',-.72,-.18,1.0)],vidro=[('S_catedral',.64,-.20,1.0),('F_cristais',-.74,-.02,.75)],ossario=[('S_catedral',.62,-.22,1.05),('S_morta',-.70,-.14,1.0)],costaM=[('S_farol',.66,-.20,1.15),('S_barco',-.74,-.05,.80)],jardim=[('S_viva',.66,-.18,1.05),('S_fonte',-.70,.0,.75)],catedral=[('S_catedral',.62,-.24,1.0)],cidadela=[('S_tenda',.64,-.20,.85),('S_palmeira',-.72,-.26,1.0)])
def fundo(id,S):
    P=gente.G[id];k,cx,cy,cor,f=P['fundo'];q=S/960;im=cenario(k);H,W=im.shape[:2];l=int(H*.72);x0=int((W-l)*cx);y0=int((H-l)*cy);c=cv2.resize(im[y0:y0+l,x0:x0+l],(S,S),interpolation=cv2.INTER_CUBIC).clip(0,None);c=B(c,8*q)*.6+B(c,30*q)*.4
    L=(c@np.array([.3,.59,.11]))[...,None];p=np.percentile(L,97)+1e-4;c=(L*.45+c*.55)/p*.20;co=h(cor);c=c*(.55+co/co.max()*.75)
    y,x=np.mgrid[:S,:S]/S-.5;sd=sum(map(ord,id));n=fbm(S,3,sd);n2=fbm(S,7,sd+5);cl=co*(np.exp(-(((x-.16)/.36)**2+((y+.14)/.34)**2))*(.35+.95*n**1.4)*.42*f)[...,None];c=c*(.45+.9*n2[...,None])*f+cl+co*.018
    for i,(n_,X,Y,t) in enumerate(SIL.get(k,())):# o sítio ao longe, meio perdido na névoa
        X=X*(1 if P['cam'][0]>0 else -1);o=il.peca(n_,int(t*S*.62));T=o.shape[0];M=np.zeros((S,S,4),np.float32);px=int((.5+X*.62)*S-T/2);py=int((.5+Y*.62)*S-T/2);a0,b0=max(0,px),max(0,py);a1,b1=min(S,px+T),min(S,py+T)
        if a1<=a0 or b1<=b0:continue
        M[b0:b1,a0:a1]=o[b0-py:b1-py,a0-px:a1-px];M=B(M,4.6*q);a=M[...,3:];im_=(M[...,:3]/np.maximum(a,.01)).clip(0,1)**2.2;l_=(im_@np.array([.3,.59,.11],np.float32))[...,None];ba=np.clip((y-(Y*.62-t*.05))*2.2,0,1)[...,None];c=c*(1-a*.86*(1-ba*.75))+(im_*.16+l_*co/co.max()*.80)*a*.155*(1-ba*.75)
    for n_,X,Y,t,br in P['props']:
        try:o=il.peca(n_,int(t*S*.62)) if os.path.exists(f'{AQ}/cru/{n_}.gb') else peca_ex(n_,int(t*S*.62))
        except Exception as e:print('?',id,n_,e);continue
        T=o.shape[0];M=np.zeros((S,S,4),np.float32);px=int((.5+X*.62)*S-T/2);py=int((.5+Y*.62)*S-T/2);a0,b0=max(0,px),max(0,py);a1,b1=min(S,px+T),min(S,py+T);M[b0:b1,a0:a1]=o[b0-py:b1-py,a0-px:a1-px];M=B(M,4.2*q);a=M[...,3:];c=c*(1-a*.96)+(M[...,:3]/np.maximum(a,.01)).clip(0,1)**2.2*a*(.30*br)*(.6+co/co.max()*.55)
    r=np.random.default_rng(sd);z=np.zeros((S,S),np.float32)
    for _ in range(34):X,Y=r.random(2)*S;cv2.circle(z,(int(X),int(Y)),int(1+2.2*r.random()**3*q),float(.3+.7*r.random()),-1,cv2.LINE_AA)
    return c+(z+B(z,5*q)*2)[...,None]*h(P['luz'][2])*.16
def peca_ex(n,T):raise KeyError(n)
def acende(id,g):
    """luz de pintura: uma só fonte forte, sombra funda e fria, e um fio de contraluz"""
    P=gente.G[id];S=g.shape[0];q=S/960;al=g[...,:3];N=g[...,3:6];N2=g[...,6:9];m=g[...,12].astype(int);gl=g[...,13];em=g[...,14];a=(m>0).astype(np.float32);w_=B(a,2*q)+1e-4;sh=B(g[...,9]*a,2.2*q)/w_;ao=B(np.where(a>0,g[...,10],1),1.5*q);rs=g[...,11];pele=m==1;q_,f_,co=[h(z) for z in P['luz']]
    q_=q_/q_.max();q_=q_*.42+.58;f_=f_/f_.max();d1=(N*K).sum(2);d2=(N2*K).sum(2);w=.34;df=np.clip(d1,0,1);dw=np.clip((d2+w)/(1+w),0,1)
    sk=.86*np.stack([ss(0,1,dw*.55+df*.45)+.11*ss(0,.45,dw)*(1-ss(.35,.8,dw)),df*.64+dw*.26,df*.72+dw*.14],2);dif=np.where(pele[...,None],sk,np.repeat(df[...,None],3,2));som=np.where(pele[...,None],np.stack([sh**.70,sh,sh**1.15],2),sh[...,None])
    y,x=np.mgrid[:S,:S]/S-.5;cai=np.clip(1.16-1.05*np.hypot(x+.06,(y+.12)*.95),.18,1.1)
    L=dif*som*q_*2.35*cai[...,None]+f_*(.052+.05*N[...,1:2]+.03*N[...,:1])*ao[...,None]
    ri=np.clip((N*R).sum(2),0,1)*(.30+.70*rs)*np.clip(1.22-N[...,2],0,1)**1.7;L=L+ri[...,None]*co*1.75*(.55+.45*cai[...,None])
    H=(K+V)/np.linalg.norm(K+V);nh=np.clip((N*H).sum(2),0,1);rf=2*N[...,2:]*N-V;rk=np.clip((rf*K).sum(2),0,1);c=al*L;met=(gl>=2)
    e=np.clip(.07+.66*ss(.10,1,rk)**1.7*(.25+.75*sh)+.14*ss(-.2,.9,rf[...,1])+.20*ss(.35,.95,rf[...,0])*(.5+.5*rs)+.10*df*sh,0,1.2)*(.30+.70*ao)*cai;c=np.where(met[...,None],al*(e[...,None]*2.15)*(.35+.65*q_)+ri[...,None]*co*.36+(ss(.86,.995,rk)*sh*cai)[...,None]*q_*.42,c)
    vi=(gl>1.2)&(gl<1.9);c=np.where(vi[...,None],al*.3+(ss(.80,.97,rk)*sh)[...,None]*q_*.7+ri[...,None]*co*.8+np.clip(rf[...,1:2],0,1)*.03,c)
    s=np.where(pele,gl*(.20*nh**16+.20*nh**52),np.where(m==3,(.34*nh**12*al.mean(2)*6+.07*nh**40),np.where(met|vi,0,gl*.20*nh**24)))*sh*cai;c=c+s[...,None]*(.3+.7*q_)
    ol=m==2;c=np.where(ol[...,None],al*(np.clip(df*.7+.3,0,1)[...,None]*(.30+.70*sh[...,None])*1.35+.05)*np.clip(ao[...,None]*1.1,.2,1)*cai[...,None]+(ss(.966,.984,nh))[...,None]*1.2,c)
    c=c+al*em[...,None]*np.where(ol,1.3,.95)[...,None]*(.22+.78*np.clip(N[...,2:],0,1)**2);G_=B(al*em[...,None],36*q);c=c+G_*(.05+al)*1.5;c=c*(.34+.66*ao[...,None]**1.25)
    return c.astype(np.float32),a,m
_ST={}
def selo(R_,k):
    """pincelada: elipse comprida com cerdas"""
    q=(R_,k)
    if q not in _ST:
        L=int(np.ceil(R_*2.5));n=2*L+1;y,x=np.mgrid[-L:L+1,-L:L+1].astype(np.float32);an=(k%24)*np.pi/24;u=x*np.cos(an)+y*np.sin(an);w=-x*np.sin(an)+y*np.cos(an);r=np.random.default_rng(k*7+int(R_*10));ce=cv2.GaussianBlur(r.random((1,64)).astype(np.float32),(0,0),1.0)[0];ce=(ce-ce.min())/(ce.max()-ce.min());t=np.interp(w/R_*24+32,np.arange(64),ce);e=(u/(R_*2.35))**2+(w/(R_*.80))**2;al=ss(1.0,.62,e)*(.62+.38*t)*(1-.35*ss(.2,1,u/(R_*2.35))*(1-t));_ST[q]=(al.astype(np.float32),(al*(t-.45)).astype(np.float32),L)
    return _ST[q]
def oleo(c,det,sd,q,jan=None):
    """volta a pintar c: do pincel largo ao fino, a seguir as formas. det 0..1 = onde o pincel fino insiste"""
    H,W=c.shape[:2];l=B(c@np.array([.3,.59,.11],np.float32),2.4*q);gx=cv2.Sobel(l,-1,1,0,ksize=3);gy=cv2.Sobel(l,-1,0,1,ksize=3);s=5.5*q;xx,yy,xy=B(gx*gx,s),B(gy*gy,s),B(gx*gy,s);ang=(.5*np.arctan2(2*xy,xx-yy)+np.pi/2+(fbm(max(H,W),3,sd)[:H,:W]-.5)*.7)%np.pi
    X=B(c,9*q).copy();alt=np.zeros((H,W),np.float32);j=jan or(0,0,W,H);rn=np.random.default_rng(sd)
    for R_,pa,lim in((13,.80,0),(7.5,.78,.012),(4.0,.80,.020),(2.2,.85,.026)):
        r=max(1.2,R_*q);p=max(1.,r*pa);ref=B(c,r*.40);gy_=int(H/p)+1;gx_=int(W/p)+1;J=rn.random((gy_,gx_,4)).astype(np.float32);px=((np.arange(gx_)[None]+J[...,0])*p).ravel();py=((np.arange(gy_)[:,None]+J[...,1])*p).ravel();od=np.argsort(J[...,2].ravel());v=J[...,3].ravel();M=r*2.6
        ok=(px>=j[0]-M)&(px<j[2]+M)&(py>=j[1]-M)&(py<j[3]+M)&(px<W-1)&(py<H-1);D=np.abs(X-ref).sum(2)
        for i in od[ok[od]]:
            x,y=int(px[i]),int(py[i])
            if lim and D[y,x]<lim*(2.4-2.0*det[y,x]):continue
            A,E,L=selo(round(r,2),int(ang[y,x]/np.pi*24)%24+24*int(v[i]*3));x0,y0,x1,y1=max(0,x-L),max(0,y-L),min(W,x+L+1),min(H,y+L+1);A=A[y0-y+L:y1-y+L,x0-x+L:x1-x+L,None]*.86;E=E[y0-y+L:y1-y+L,x0-x+L:x1-x+L];co=ref[y,x]*(1+(v[i]*3%1-.5)*.10*(1-.6*det[y,x]));X[y0:y1,x0:x1]=X[y0:y1,x0:x1]*(1-A)+co*A;alt[y0:y1,x0:x1]=alt[y0:y1,x0:x1]*(1-A[...,0])+E*min(1.,r/5)
    return X,alt
def pinta(id,S,g,jan=None):
    q=S/960;c,a,m=acende(id,g);bg=fundo(id,S);A=B(a,.9*q)[...,None];c=c*A+bg*(1-A);y,x=np.mgrid[:S,:S]/S-.5
    c=c*(1-.74*ss(.12,.54,y))[...,None]+bg*(.10*ss(.2,.5,y))[...,None];ne=fbm(S,4,sum(map(ord,id))+9);c=c+h(gente.G[id]['fundo'][3])*(ss(.10,.50,y)*ne**2*.050)[...,None] # o peito perde-se na névoa
    c=c+B(np.clip(c-.70,0,2),15*q)*.45;c=np.clip(c*1.22,0,None);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=(np.clip(c,0,1)**(1/2.2)).astype(np.float32)
    ro=(m==1)|(m==2);det=np.clip(B(ro.astype(np.float32),5*q)*.55+B((m==2).astype(np.float32),11*q)*1.6+B(((m==5)|(m==10)|(m==4)).astype(np.float32),4*q)*.35,0,1)
    X,alt=oleo(c,det,sum(map(ord,id)),q,jan);f=np.clip(.14+.50*B((m==2).astype(np.float32),7*q)*2.2+.10*det,0,.72)[...,None];X=X*(1-f)+c*f
    # espessura da tinta e grão da tela
    gx=cv2.Sobel(B(alt,.7*q),-1,1,0,ksize=3);gy=cv2.Sobel(B(alt,.7*q),-1,0,1,ksize=3);X=X*(1+np.clip((-gx-gy)*.085,-.05,.07)*(1-.6*det)*(.35+.65*A[...,0]))[...,None];te=np.sin(xg(S)*np.pi*S/960/1.6/q*1.0)*0
    u=X-B(X,2.0*q);X=X+u*.60;l=(X@np.array([.3,.59,.11],np.float32))[...,None];X=l+(X-l)*np.where(A>.5,.80,.72);X=X*(1+(l-.35)*np.array([.12,.02,-.15]));X=X*(1-.58*ss(.36,.74,np.hypot(x,y)))[...,None];return np.clip(X,0,1).astype(np.float32)
def xg(S):return np.zeros((1,1))
def faces(id,S):
    """janela da cara em píxeis, para as expressões"""
    y_,p_,r_,z,cy=gente.G[id]['cam'];cx=.5+(.0+np.sin(y_)*.30)/z/2-.02;hh=.5-(0-cy)/z/2;return tuple(int(np.clip(v,0,1)*S) for v in(cx-.56/z/1.0*.62,hh-.50/z*.62,cx+.56/z*.62,hh+.98/z*.62))
if __name__=='__main__':
    if sys.argv[1]=='final':
        os.makedirs('/tmp/ret2',exist_ok=True);S=720
        for id in sys.argv[2:] or [q for q in gente.G if q not in gente.TROPAS]:
            if os.path.exists(f'/tmp/ret2/{id}_ok'):continue
            g=esculpe(id,S);np.save(f'/tmp/ret2/{id}_n.npy',cv2.resize(pinta(id,S,g),(560,560),interpolation=cv2.INTER_AREA))
            if id!='um' and id not in gente.TROPAS:
                j=faces(id,S)
                for e in ['fecha']+gente.G[id]['ex']:
                    k=esculpe(id,S,e,j);G2=g.copy();G2[j[1]:j[3],j[0]:j[2]]=k[j[1]:j[3],j[0]:j[2]];np.save(f'/tmp/ret2/{id}_{e}.npy',cv2.resize(pinta(id,S,G2,j),(560,560),interpolation=cv2.INTER_AREA))
            open(f'/tmp/ret2/{id}_ok','w').write('')
    else:
        T=int(sys.argv[2]);S=T*3//2;F=[]
        for a in sys.argv[3:]:i,_,e=a.partition(':');F.append(cv2.resize(pinta(i,S,esculpe(i,S,e or None)),(T,T),interpolation=cv2.INTER_AREA))
        C=min(6,len(F))
        while len(F)%C:F.append(F[0]*0)
        cv2.imwrite('/tmp/ret.png',(np.vstack([np.hstack(F[k:k+C]) for k in range(0,len(F),C)])[...,::-1]*255).astype(np.uint8))
