"""Retratos pintados dos heróis. python3 retratos.py folha <lado> [n…]"""
import sys,os,subprocess,numpy as np,cv2
import ilustra as il;from ilustra import ss,B
AQ=os.path.dirname(os.path.abspath(__file__))
NM=['guerreiro','arqueira','feiticeira','mercenario','monge','bruxa','cacadora','druida','duelista','sombra']
POS=[(.40,.03,.03),(-.42,.02,-.04),(.38,.05,.05),(-.36,-.02,.03),(.36,.06,0),(-.34,.10,-.07),(.44,-.02,.05),(-.36,.06,0),(-.46,-.03,-.06),(.34,.12,0)]
# fundo: cor escura, cor do clarão, e o contraluz de cada um
FD=[('#160a08','#a8431c','#ff8a4a'),('#0a120c','#4e7a3c','#a8e08a'),('#090d1a','#2f5fa8','#8ac8ff'),('#120d0a','#8a5a26','#ffc27a'),('#08120f','#2f7a6a','#8affe0'),('#100818','#6a2f8a','#d08aff'),('#130d08','#a8622a','#ffc080'),('#0c1008','#5f7a2a','#d0e88a'),('#160808','#8a2a24','#ff9a7a'),('#070810','#2a3a7a','#8aa8ff')]
h=lambda s:(np.array([int(s[i:i+2],16) for i in(1,3,5)])/255.)**2.2
K=np.array([-.62,.62,.52]);K/=np.linalg.norm(K);R=np.array([.90,.30,-.42]);R/=np.linalg.norm(R);V=np.array([0,0,1.])
def fbm(S,f,sd):
    r=np.random.default_rng(sd);o=0;a=.5
    for i in range(5):n=int(f*2**i)+2;o=o+a*cv2.resize(r.random((n,n)).astype(np.float32),(S,S),interpolation=cv2.INTER_CUBIC);a*=.55
    return (o-o.min())/(o.max()-o.min())
def pinta(i,S=960,fecha=0):
    subprocess.run([AQ+'/busto',str(S),str(i)]+[str(q) for q in POS[i]]+['1']*fecha,cwd=AQ,check=True);g=np.fromfile(f'{AQ}/cru/busto_{i}.f32',np.float32).reshape(S,S,16);q=S/960
    al=g[...,:3];N=g[...,3:6];N2=g[...,6:9];sh=B(g[...,9],2*q);ao=B(np.where(g[...,12]>0,g[...,10],1),1.5*q);rs=g[...,11];m=g[...,12].astype(int);gl=g[...,13];em=g[...,14];a=(m>0).astype(np.float32)
    pele=m==1;d1=(N*K).sum(2);d2=(N2*K).sum(2);am,cl,co=[h(x) for x in FD[i]]
    quente=np.array([1.16,1.0,.82]);frio=np.array([.40,.50,.74])
    # pele: a luz entra e sai avermelhada na passagem para a sombra
    w=.38;df=np.clip(d1,0,1);dw=np.clip((d2+w)/(1+w),0,1);sk=.92*np.stack([ss(.0,1,dw*.55+df*.45)*1.0+.10*ss(.0,.45,dw)*(1-ss(.35,.8,dw)),df*.62+dw*.30,df*.72+dw*.16],2)
    dif=np.where(pele[...,None],sk,np.repeat(df[...,None],3,2));som=np.where(pele[...,None],np.stack([sh**.72,sh,sh**1.12],2),sh[...,None])
    L=dif*som*quente*2.05+frio*(.05+.075*N[...,1:2])*ao[...,None]*1.0
    ri=np.clip((N*R).sum(2),0,1)*(.35+.65*rs)*np.clip(1.25-N[...,2],0,1)**1.6;L=L+ri[...,None]*co*1.9
    H=(K+V)/np.linalg.norm(K+V);nh=np.clip((N*H).sum(2),0,1);rf=2*N[...,2:]*N-V;rk=np.clip((rf*K).sum(2),0,1)
    c=al*L
    met=gl>=2
    # metal: reflexo pela paleta
    e=np.clip(.10+.62*ss(.05,1,rk)**1.5*(.35+.65*sh)+.18*ss(-.2,.9,rf[...,1])+.22*ss(.35,.95,rf[...,0])*(.5+.5*rs)+.10*df*sh,0,1.3)*(.35+.65*ao);c=np.where(met[...,None],al*(e[...,None]*2.1)*np.array([1.08,1,.92])+ri[...,None]*co*.45+(ss(.80,.99,rk)*sh)[...,None]*np.array([1,.88,.68])*.45,c)
    s=np.where(pele,gl*(.32*nh**22+.34*nh**70),np.where(m==3,.42*nh**14*al.mean(2)*6+.10*nh**40,np.where(met,0,gl*.25*nh**26)))*sh;c=c+s[...,None]*np.array([1,.90,.78])*1.0
    c=np.where((m==2)[...,None],al*(np.clip(df*.7+.3,0,1)[...,None]*(.35+.65*sh[...,None])*2.1+.22)*np.clip(ao[...,None]*1.2,.25,1)+(ss(.965,.985,nh))[...,None]*1.5,c)
    c=c+al*em[...,None]*1.15*(.25+.75*np.clip(N[...,2:],0,1)**2)
    # luz das pedras à volta
    G=cv2.GaussianBlur((al*em[...,None]).astype(np.float32),(0,0),34*q);c=c+G*(.06+al)*1.6
    # sulcos
    c=c*(.42+.58*ao[...,None]**1.2)
    # fundo: fumo e clarão atrás do ombro
    y,x=np.mgrid[:S,:S]/S-.5;f1=fbm(S,3,10+i);f2=fbm(S,7,30+i);r=np.hypot(x-.10,(y+.10)*.92);bg=am*(.5+.7*f2[...,None])+cl*(np.exp(-(r/.34)**2)*(.35+1.0*f1**1.6)*.26)[...,None]+cl*(ss(.55,.9,f1)*.05)[...,None]
    fr=np.random.default_rng(7+i);z=np.zeros((S,S),np.float32)
    for _ in range(46):X,Y=fr.random(2)*S;cv2.circle(z,(int(X),int(Y)),int(1+2.4*fr.random()**3*q),float(.3+.7*fr.random()),-1,cv2.LINE_AA)
    bg=bg+(z+B(z,5*q)*2.2)[...,None]*co*.30
    A=B(a,.8*q)[...,None];c=c*A+bg*(1-A)
    c=c*(1-.55*ss(.18,.62,y+ .04))[...,None]                       # o peito perde-se no escuro
    c=c+cv2.GaussianBlur(np.clip(c-.75,0,2).astype(np.float32),(0,0),16*q)*.55
    c=np.clip(c*1.05,0,None);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=np.clip(c,0,1)**(1/2.2)
    # pincel: manchas grandes fora do rosto, finas nos olhos e na boca
    c=c.astype(np.float32);um=np.ones((S,S),np.float32);p1=il.kuwa(c,um,max(2,round(7*q)));p2=il.kuwa(c,um,max(2,round(3*q)));det=B(((m==2)|(pele&(np.abs(y+.10)<.16))).astype(np.float32),9*q)[...,None];c=(p1*.75+c*.25)*(1-det)+(p2*.62+c*.38)*det
    t=il.traco(S,38,11*q,1.1*q,3)*.5+il.traco(S,-50,6*q,.9*q,5)*.5;c=c*(1+.020*t[...,None]*(1-.7*np.maximum(det,B(pele.astype(np.float32),3*q)[...,None])));u=c-cv2.GaussianBlur(c,(0,0),2.2*q);c=c+u*.55
    l=(c@np.array([.3,.59,.11],np.float32))[...,None];c=l+(c-l)*np.where(A>.5,.80,.62);c=c*(1+(l-.35)*np.array([.10,.02,-.12]));c=c*(1-.62*ss(.36,.72,np.hypot(x,y)))[...,None]
    return np.clip(c,0,1)
if __name__=='__main__' and sys.argv[1]=='final':
    os.makedirs('/tmp/ret',exist_ok=True)
    for i in [int(k) for k in sys.argv[2:]] or range(10):
        for f in(0,1):np.save(f'/tmp/ret/{i}_{f}.npy',cv2.resize(pinta(i,840,f),(420,420),interpolation=cv2.INTER_AREA).astype(np.float32))
elif __name__=='__main__':
    T=int(sys.argv[2]);X=[int(k) for k in sys.argv[3:]] or range(10);F=[cv2.resize(pinta(i,T*3//2),(T,T),interpolation=cv2.INTER_AREA) for i in X];C=5 if len(F)>4 else len(F)
    while len(F)%C:F.append(F[0]*0)
    cv2.imwrite('/tmp/ret.png',(np.vstack([np.hstack(F[k:k+C]) for k in range(0,len(F),C)])[...,::-1]*255).astype(np.uint8))
