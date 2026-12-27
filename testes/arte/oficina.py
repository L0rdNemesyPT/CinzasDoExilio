# corre a forja e monta folhas de contacto: oficina.py S N C filtro...
import sys,subprocess,os,re
def forja(linhas,S):
    p=subprocess.run(['./forja2',str(S)],input='\n'.join(linhas)+'\n',text=True,capture_output=True);print(p.stderr[-500:],end='')
if __name__=='__main__':
    import importlib;m=importlib.import_module(sys.argv[5] if len(sys.argv)>5 else 'pecas');S,N,C=map(int,sys.argv[1:4]);r=re.compile(sys.argv[4]);Z=[l for l in m.L if r.match(l.split('|')[0])]
    forja(Z,S);subprocess.run(['python3','folha.py',str(S),str(N),str(C),*[l.split('|')[0] for l in Z]])
