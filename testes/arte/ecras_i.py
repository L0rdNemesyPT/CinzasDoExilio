"""Tropas do Exército e cenários dos ecrãs: python3 ecras_i.py ../..   escreve icones/ilus-ecras.bin e js/ilek.js
tr_<id> = tropa de 560x560 (gente.py, busto2.c; o aríete vem de figuras.h) · ec_<ecrã> = cenário 1080x450 · ec_med<0..2> = medalhão dos desafios (figuras.h). Só ver: python3 ecras_i.py folha"""
import sys,os,io,numpy as np,cv2;from PIL import Image
import ilustra as il,retratos2 as R;from ilustra import ss
import gente
B=R.B;h=R.h
def relevo(alt,lx,ly,x,y,f):
    """luz de um ponto a rasar um relevo (altura em pixéis)"""
    gx=cv2.Sobel(alt,-1,1,0,ksize=3)/4;gy=cv2.Sobel(alt,-1,0,1,ksize=3)/4;dx,dy=lx-x,ly-y;d=np.sqrt(dx*dx+dy*dy+.10);return np.clip((-gx*dx-gy*dy)*f/d+.62,0,2)
def pedra(W,H,sd,n=5.5):
    """parede de blocos: altura e tom"""
    y,x=np.mgrid[:H,:W].astype(np.float32)/H;w=R.fbm(max(W,H),6,sd+9)[:H,:W]-.5;y2=y*n+w*.10;x2=x*n*.52+w*.07;l=np.floor(y2);x2=x2+(l%2)*.5+np.sin(l*7.3)*.12;c=np.floor(x2);u=np.minimum(x2-c,c+1-x2)/.52;v=np.minimum(y2-l,l+1-y2);j=ss(.02,.13,np.minimum(u,v));k=np.modf(np.abs(np.sin(l*12.9+c*78.2)*437.5))[0].astype(np.float32);g=R.fbm(max(W,H),26,sd+5)[:H,:W]
    return B(j*5+g*4.5+k*1.6,.8),(.22+.78*j)*(.70+.42*k)*(.65+.7*g)
def tabuas(W,H,sd,y0,n):
    """tampo ou chão de tábuas a fugir para o fundo"""
    y,x=np.mgrid[:H,:W].astype(np.float32)/H;t=np.clip((y-y0)/(1-y0),1e-3,1);p=1/(.42+.58*t);X=(x-W/H/2)*p;Y=p*3;i=np.floor(X*n);u=np.minimum(X*n-i,i+1-X*n);k=np.modf(np.abs(np.sin(i*37.7)*911.3))[0].astype(np.float32);T=max(W,H);g=R.fbm(T,40,sd+2);m=cv2.remap(g,((X*n*90+i*77)%(T-1)).astype(np.float32),((Y*70+i*131)%(T-1)).astype(np.float32),cv2.INTER_LINEAR)
    return ss(0,.07,u)*4+m*5,ss(0,.05,u)*(.6+.5*k)*(.45+.95*m),t
def terra(W,H,sd,y0):
    y,x=np.mgrid[:H,:W].astype(np.float32)/H;t=np.clip((y-y0)/(1-y0),1e-3,1);p=1/(.30+.70*t);T=max(W,H);g=R.fbm(T,14,sd+2);k=R.fbm(T,60,sd+4);X=(((x-W/H/2)*p*420+T*.5)%(T-1)).astype(np.float32);Y=((p*170)%(T-1)).astype(np.float32);a=cv2.remap(g,X,Y,cv2.INTER_LINEAR);b=cv2.remap(k,X,Y,cv2.INTER_LINEAR);return a*14+b*7,(.45+.8*a)*(.6+.8*b),t
def cena(W,H,sala,cor,luz,L,sd,ne=.05,esc=1.,mur=0,chao=None):
    """sala do jogo ao fundo, desfocada, com um clarão; por cima as peças L = (nome, x, y, tamanho em alturas, brilho, distância 0..1); no fim, pincel"""
    im=R.cenario(sala);a,b=im.shape[:2];e_=max(W/b,H/a);c=cv2.resize(im,(int(np.ceil(b*e_)),int(np.ceil(a*e_))),interpolation=cv2.INTER_CUBIC).clip(0,None);y0=(c.shape[0]-H)//3;x0=(c.shape[1]-W)//2;c=c[y0:y0+H,x0:x0+W];c=B(c,5)*.6+B(c,22)*.4;l=(c@np.array([.3,.59,.11],np.float32))[...,None];co=h(cor);cm=co/co.max();c=(l*.5+c*.5)/(np.percentile(l,97)+1e-4)*.17*(.35+cm*.85)*esc
    y,x=np.mgrid[:H,:W].astype(np.float32);y/=H;x/=H;f=R.fbm(max(W,H),3,sd)[:H,:W];f2=R.fbm(max(W,H),8,sd+3)[:H,:W];lx,ly,lr,lf=luz;br=np.exp(-(((x-lx)/lr)**2+((y-ly)/(lr*.72))**2));c=c*(.40+1.0*f2[...,None])+co*(br*(.3+1.0*f**1.4)*lf)[...,None]
    if mur:a_,t_=pedra(W,H,sd,mur);c=c*.10+(t_*relevo(a_,lx,ly,x,y,.55)*(.06+.62*np.exp(-(((x-lx)/(lr*1.5))**2+((y-ly)/(lr*1.1))**2))))[...,None]*h('#8a8078')*(cm*.55+.45)*esc
    if chao:
        cy,tp,co2=chao;a_,t_,u_=tabuas(W,H,sd,cy,4.) if tp=='t' else terra(W,H,sd,cy);q=(t_*relevo(a_,lx,ly-.35,x,y,.45)*(.10+.85*np.exp(-((x-lx)/(lr*1.5))**2)))[...,None]*h(co2)*(cm*.5+.5)*1.5;q=q*(1+(1.1 if tp=='t' else 0)*np.exp(-((y-cy)/.012)**2))[...,None];mk=ss(cy-.004,cy+.004,y)[...,None];c=c*(1-.55*np.exp(-((cy-y).clip(0)/.05)**2))[...,None]*(1-mk)+q*mk
    for n,X,Y,t,k,d,*q in L:
        T=int(t*H);o=il.peca(n,min(T,680));T=o.shape[0];M=np.zeros((H,W,4),np.float32);px,py=int(X*H-T/2),int(Y*H-T/2);a0,b0=max(0,px),max(0,py);a1,b1=min(W,px+T),min(H,py+T)
        if a1<=a0 or b1<=b0:continue
        if n=='S_tenda':o=o[...,[2,1,0,3]]*np.array([.55,.62,.85,1],np.float32)
        M[b0:b1,a0:a1]=o[b0-py:b1-py,a0-px:a1-px]
        if q and q[0]=='p':sm=B(cv2.warpAffine(M[...,3],np.float32([[1,0,(X-lx)*16],[0,1,11]]),(W,H)),7);c=c*(1-.72*sm)[...,None]
        elif q:
            ys=np.where(M[...,3].max(1)>.4)[0].max()/H;xs=np.where(M[int(ys*H*.98):int(ys*H)+1,:,3].max(0)>.4)[0];xm,xr=(xs.mean()/H,max(.05,np.ptp(xs)/H*.62)) if len(xs) else (X,.1);c=c*(1-.80*np.exp(-(((x-xm)/xr)**2+((y-ys+.012)/.036)**2)**1.4))[...,None]
        if d>0:M=B(M,1+4*d)
        al=M[...,3:];i=(M[...,:3]/np.maximum(al,.01)).clip(0,1)**2.2;li=(i@np.array([.3,.59,.11],np.float32))[...,None];per=(.45+1.15*np.exp(-(((x-lx)/1.15)**2+((y-ly)/1.0)**2)))[...,None];i=(i*(1-d*.75)+li*cm*d*.75)*k*per*(1-.45*d)+co*d*.10*(.4+f[...,None]);c=c*(1-al*(1-.18*d))+i*al*(1-.18*d)
        if d<.35:c=c+co*(B(al[...,0],26)*(1-al[...,0])*.05)[...,None]
    r=np.random.default_rng(sd);z=np.zeros((H,W),np.float32)
    for _ in range(90):X,Y=(lx+(r.random()-.5)*2.4)*H,r.random()*H;cv2.circle(z,(int(X),int(Y)),int(1+2.0*r.random()**3),float(.25+.75*r.random()),-1,cv2.LINE_AA)
    c=c+(z+B(z,4)*2.2)[...,None]*(co*.6+.12)*.55;c=c+co*(ss(.55,1.0,y)*f**2*ne)[...,None];c=c+B(np.clip(c-.6,0,2),14)*.5
    c=np.clip(c*1.25,0,None);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=(np.clip(c,0,1)**(1/2.2)).astype(np.float32);X,alt=R.oleo(c,np.full((H,W),.30,np.float32),sd,.80);X=X*.80+c*.20;gx=cv2.Sobel(B(alt,.7),-1,1,0,ksize=3);gy=cv2.Sobel(B(alt,.7),-1,0,1,ksize=3);X=X*(1+np.clip((-gx-gy)*.06,-.04,.05))[...,None];X=X+(X-B(X,2))*.5;l=(X@np.array([.3,.59,.11],np.float32))[...,None];X=l+(X-l)*.84;X=X*(1-.42*ss(.55,1.25,np.hypot((x-W/H/2)/(W/H)*1.9,(y-.45)*1.25)))[...,None];return np.clip(X,0,1).astype(np.float32)
C={
 'ec_craft':lambda:cena(1080,450,'forja','#d8641e',(.98,.50,.80,.10),[('martelo5',1.46,.27,.40,.62,.10,'p'),('machadao5',1.78,.30,.44,.62,.12,'p'),('espada6',2.12,.30,.46,.62,.15,'p'),('esc5',.24,.34,.44,.62,.12,'p'),('mbancada',.72,.56,.74,.72,0,'c'),('m_fjffd04a',1.98,.72,.26,.62,.0,'c'),('o_exal',1.52,.76,.19,.9,0,'c'),('o_divino',1.74,.78,.19,.9,0,'c'),('o_regio',1.31,.77,.18,.85,0,'c'),('fv5',.30,.72,.26,.75,.0,'c')],11,mur=5.5,chao=(.74,'t','#66492e')),
 'ec_desa':lambda:cena(1080,450,'solar','#c89030',(1.2,.36,.85,.12),[('m_flag',.36,.36,.70,.55,.15,'p'),('m_flag',2.04,.36,.70,.55,.15,'p'),('esc5',.78,.34,.40,.62,.10,'p'),('esc4',1.62,.34,.40,.62,.10,'p'),('mtrofeu',1.20,.50,.76,.78,0,'c'),('F_dragao',.34,.68,.46,.62,.0,'c'),('F_urso',2.06,.68,.44,.62,.0,'c'),('F_caveira',.76,.74,.28,.62,.0,'c'),('F_coroa',1.64,.76,.28,.8,0,'c')],23,mur=5,chao=(.76,'t','#58402a')),
 'ec_exer':lambda:cena(1080,450,'fortaleza','#6a7ea8',(.86,.62,1.15,.16),[('S_castelo',1.66,.36,.74,.62,.80),('S_torre',2.22,.44,.60,.55,.85),('S_torre',1.08,.48,.46,.55,.9),('m_flag',.66,.44,.58,.60,.10,'c'),('S_tenda',.28,.56,.60,.72,.05,'c'),('m_flag',2.0,.54,.62,.62,.05,'c'),('esc5',.52,.80,.26,.62,0,'c'),('S_fogueira',.86,.76,.34,1.0,0,'c'),('H_ariete',1.42,.68,.60,.55,0,'c')],37,.05,chao=(.70,'g','#5c5a44'))}
def ariete(S=720):
    """o aríete com o mesmo tratamento dos retratos"""
    return cv2.resize(cena(S,S,'fortaleza','#a08058',(.40,.34,.62,.22),[('S_castelo',.80,.28,.56,.6,.80),('S_torre',.14,.32,.56,.55,.85),('H_ariete',.50,.54,.92,.50,0,'c')],51,.04,chao=(.70,'g','#6a5a40')),(560,560),interpolation=cv2.INTER_AREA)
if __name__=='__main__':
    D={k:f() for k,f in C.items()};D['tr_ari']=ariete()
    for k in gente.TROPAS:
        f=f'/tmp/ret2/{k}_n.npy'
        if os.path.exists(f):D[k]=np.load(f)
    if sys.argv[1]=='folha':
        im=np.zeros((450*3+560,1680,3),np.float32)
        for i,k in enumerate(C):im[i*450:i*450+450,:1080]=D[k]
        for i,k in enumerate(['tr_ari']+gente.TROPAS):
            if k in D:a=cv2.resize(D[k],(560,560));x,y=((1100,i*570) if i<3 else((i-3)*565,1350));im[y:y+560,x:x+560]=a[:im.shape[0]-y,:1680-x]
        cv2.imwrite('/tmp/ec.png',(im[...,::-1]*255).astype(np.uint8))
    else:
        RZ=os.path.abspath(sys.argv[1]);import gente_i as GI
        P={}
        for i in range(3):o=il.peca(f'H_medal{i}',512);o=cv2.resize(o,(220,220),interpolation=cv2.INTER_AREA);o=np.concatenate([o[...,:3]/np.maximum(o[...,3:],.01),o[...,3:]],2).clip(0,1);b=io.BytesIO();Image.fromarray((o*255+.5).astype(np.uint8)).save(b,'WEBP',quality=82,method=6);P[f'ec_med{i}']=b.getvalue()
        for k,a in D.items():b=io.BytesIO();Image.fromarray((GI.limpa(a).clip(0,1)*255+.5).astype(np.uint8)).save(b,'WEBP',quality=72,method=6);P[k]=b.getvalue()
        open(RZ+'/icones/ilus-ecras.bin','wb').write(b''.join(P.values()));open(RZ+'/js/ilek.js','w').write("'use strict';\n/* gerado por testes/arte/ecras_i.py: tropas do Exército e cenários dos ecrãs, pela ordem em que estão em icones/ilus-ecras.bin */\nconst ILEK=\""+' '.join(f'{k} {len(b)}' for k,b in P.items())+'";\n');print(sum(map(len,P.values())),{k:len(b) for k,b in P.items()})
