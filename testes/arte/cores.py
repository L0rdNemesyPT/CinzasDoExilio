# lê as peças já pintadas e escreve js/cores.js: as cores que o herói usa ao vestir cada peça, iguais às do ícone
import numpy as np,sys;from ilustra import *;from multiprocessing import Pool
import pecas;P0=list(pecas.L);import unicos
FAM={x.split('|')[0]:x.split('|')[1] for x in P0+list(unicos.L)}
ARM_={'espada','maca','machado','martelo','besta','lanca'};PAU={'arco','cajado','bordao','varinha','talisma'};VEST={'elmo','couraca','capuz','gibao','diadema','manto','luvas','botas','escudo','aljava','foco'}
def cor(n):
    f=FAM[n];C,al,l,S=pinta(n);_,_,_,_,g,_m=le(n);k=g[...,4].astype(int)-1;k[al<.6]=-1;tot=(k>=0).sum()
    def md(ks,mi=.004):
        e=np.isin(k,ks)
        if e.sum()<mi*tot:return None
        c=C[e];v_=lum(c)[:,None];s_=(c.max(1)-c.min(1))[:,None];c=v_+(c-v_)*np.minimum(1,.45/np.maximum(s_,.01)) if ks[0] not in(LUZ,GEMA) else c;L=lum(c);q=c[(L>=np.percentile(L,45))&(L<=np.percentile(L,92))].mean(0);return q
    def dom(ks):
        a=[(np.sum(k==i),i) for i in ks];a.sort(reverse=True);return [i for s,i in a if s>.02*tot]
    M=[ACO,FERRO,PRATA,BRONZE,OSSO,PEDRA,JADE,GEMA,GEMA2] if f in ARM_ else [MADEIRA,OSSO,ACO,FERRO,JADE,PEDRA] if f in PAU else [ACO,FERRO,PRATA,COURO,COURO2,PANO,MADEIRA,OSSO,PEDRA,BRONZE,JADE,FOLHA,OURO]
    d=dom(M)
    if not d:return n,None
    m=md([d[0]]);q=md([d[1]]) if len(d)>1 else None
    a=md([OURO]);a=a if a is not None else md([BRONZE,PRATA]);ge=md([LUZ],.002);ge=ge if ge is not None else md([GEMA,GEMA2],.002)
    h=lambda c,b:'-' if c is None else '%02x%02x%02x'%tuple(int(255*z) for z in np.clip(c*b,0,1))
    return n,' '.join([h(m,1.12),h(q,1.12),h(a,1.1),h(ge,1.15)])
if __name__=='__main__':
    L=[n for n,f in FAM.items() if f in ARM_|PAU|VEST]
    with Pool(2) as p:R=[x for x in p.map(cor,L,8) if x[1]]
    open(sys.argv[1]+'/js/cores.js','w').write("""'use strict';
/* ===== CORES DO EQUIPAMENTO NO HERÓI =====
   gerado por testes/arte/cores.py a partir dos ícones pintados: material principal, segundo material, remate e pedra ou luz ('-' = fica a cor do escalão).
   Assim a peça que se vê no inventário é a mesma que o herói traz vestida. */
const CORI={"""+','.join(f"{n}:'{c}'" for n,c in R)+"""};
function corI(b,un,C){const q=CORI[un?'u_'+un.id:b];if(!q)return C;const[m,n,a,g]=q.split(' '),o={...C},p=(k,v)=>{if(v!=='-')o[k]='#'+v};p('m',m);if('n'in o)o.n=n!=='-'?'#'+n:o.m;p('a',a);p('g',g);return o}
""");print(len(R))
