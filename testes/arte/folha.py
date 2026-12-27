import sys,numpy as np,cv2;from acaba import acaba
S=int(sys.argv[1]);N=int(sys.argv[2]);L=sys.argv[4:];C=int(sys.argv[3]);R=(len(L)+C-1)//C;o=np.zeros((R*N,C*N,3),np.float32)+np.array([26,21,22])
for i,n in enumerate(L):
    p=acaba(n,S,N);y,x=i//C*N,i%C*N;b=o[y:y+N,x:x+N];o[y:y+N,x:x+N]=b*(1-p[...,3:]/255)+p[...,:3]
cv2.imwrite('folha.png',o.clip(0,255).astype(np.uint8))
