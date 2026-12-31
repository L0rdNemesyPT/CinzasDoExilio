"""Pacote dos retratos: python3 gente_i.py ../..   lê /tmp/ret2 (retratos2.py final) e escreve icones/ilus-gente.bin e js/ilpk.js
r_<id> = retrato de 400x400 · x_<id>_<expressão> = só o pedaço da cara que muda · ILPP[id][expressão] = onde encaixa, em % do retrato"""
import sys,os,io,json,glob,numpy as np,cv2;from PIL import Image
from retratos2 import B,faces
import gente
RZ=os.path.abspath(sys.argv[1]);P={};G={}
def w(n,a,q):
    b=io.BytesIO();Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(b,'WEBP',quality=q,method=6,alpha_quality=55);P[n]=b.getvalue()
def limpa(a):
    """tira o grão que não se vê e que pesa: onde há pouca luz ou pouca forma"""
    l=a@np.array([.3,.59,.11],np.float32);v=B((l-B(l,3))**2,5)**.5;k=np.clip((v-.010)/.030,0,1)*np.clip(l/.16,.15,1);k=B(k,3)[...,None];return cv2.bilateralFilter(a.astype(np.float32),5,.07,2.2)*(1-k*.75)+a*k*.75
for id in [q for q in gente.G if q not in gente.TROPAS]:
    f=f'/tmp/ret2/{id}_n.npy'
    if not os.path.exists(f):continue
    a=np.load(f);T=a.shape[0];w('r_'+id,limpa(a),72);G[id]={}
    for e in ['fecha']+gente.G[id]['ex']:
        f=f'/tmp/ret2/{id}_{e}.npy'
        if not os.path.exists(f):continue
        b=np.load(f);d=B(np.abs(a-b).sum(2),2.5);jx=[int(q) for q in faces(id,T)];fo=np.zeros((T,T),bool);fo[jx[1]+8:jx[3]-8,jx[0]+8:jx[2]-8]=1;m=fo&(d>(.10 if e=='fecha' else .085));m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5)))>0;n_,lb,st,_c=cv2.connectedComponentsWithStats(cv2.dilate(m.astype(np.uint8),np.ones((15,15))));m=m&np.isin(lb,[k for k in range(1,n_) if st[k][4]>1400]);ys=np.where(m.sum(1)>2)[0];xs=np.where(m.sum(0)>2)[0]
        if not len(ys):continue
        x0,x1,y0,y1=max(0,xs[0]-9),min(T,xs[-1]+10),max(0,ys[0]-9),min(T,ys[-1]+10);al=np.clip(B(cv2.dilate(m[y0:y1,x0:x1].astype(np.uint8),np.ones((9,9))).astype(np.float32),3.5)*1.25,0,1);ed=np.zeros_like(al);ed[5:-5,5:-5]=1;ed*=fo[y0:y1,x0:x1];al=al*B(ed,2.2);w(f'x_{id}_{e}',np.dstack([limpa(b)[y0:y1,x0:x1],al]),62);G[id][e]=[round(float(q)/T*100,2) for q in(x0,y0,x1-x0,y1-y0)]
open(RZ+'/icones/ilus-gente.bin','wb').write(b''.join(P.values()))
open(RZ+'/js/ilpk.js','w').write("'use strict';\n/* gerado por testes/arte/gente_i.py: retratos e expressões, pela ordem em que estão em icones/ilus-gente.bin, e onde encaixa cada expressão */\nconst ILPK=\""+' '.join(f'{k} {len(b)}' for k,b in P.items())+'",ILPP='+json.dumps(G,separators=(',',':'))+';\n')
print(sum(map(len,P.values())),len(P),len(G))
