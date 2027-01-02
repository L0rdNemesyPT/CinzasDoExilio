from pecas import *
import pecas,json,re
pecas.L.clear();BASEL=[]
UQ=json.load(open('dados.json'))['uq']
# id: motivo principal, motivo dos lados, v = veios de energia
T='''u1 presas tentaculo;u2 fera penas;u3 mao -;u4 rosa asas;u5 coracao espinhos;u6 serpente espinhos;u7 coracao fogo v;u8 coroa -;u9 sol cornos;u10 tentaculo - v;u11 raio - v;u12 olho espinhos;u13 sol lua;u14 gelo cornos;u15 raio asas;u16 fogo escamas v;u17 fogo - v;u18 corrente espinhos;u19 lua asas;u20 rosa asas;u21 tentaculo olho v;u22 olho tentaculo v;u23 mao coracao v;u24 - -
v1 espinhos -;v2 olho -;v3 gelo flor;v4 estrela lua v;v5 raio asas;v6 coroa tentaculo;v7 caveira asas;v8 coracao -;v9 sol asas;v10 pedra -;v11 presas - v;v12 coracao flor;v13 penas asas;v14 raio - v;v15 gelo -;v16 presas fogo;v17 fera fogo;v18 caveira cornos v;v19 hera -;v20 mao -;v21 tentaculo - v;v22 raio estrela;v23 mao caveira;v24 fogo -;v25 estrela asas;v26 asas rosa;v27 caveira cornos v;v28 presas -;v29 fera -;v30 olho coroa;v31 pedra lua;v32 coroa sol;v33 - -;v34 fogo - v;v35 raio - v;v36 hera fera;v37 pedra corrente;v38 olho -;v39 estrela flor;v40 espinhos - v;v41 caveira coroa;v42 raio - v;v43 gelo -;v44 mao flor;v45 pedra -;v46 roda -;v47 penas -;v48 fogo - v;v49 hera -;v50 rosa asas;v51 tentaculo - v;v52 fera presas;v53 serpente - v;v54 caveira corrente;v55 coracao -;v56 lua -;v57 rosa -;v58 presas hera;v59 olho fogo;v60 caveira -;v61 pedra -;v62 olho gelo;v63 coroa -;v64 presas -;v65 raio -;v66 fogo -;v67 - -;v68 sol asas;v69 chave pedra;v70 estrela -;v71 caveira -;v72 fera -;v73 penas -;v74 serpente - v
fr1 coracao;fr2 fogo;fr3 caveira;fr4 flor;fr5 lua;fr6 tentaculo;fr7 gelo
e1 sol;e2 gelo;e3 coroa;e4 fera;e5 rosa;e6 hera;e7 olho;e8 raio;e9 fogo;e10 estrela;e11 hera;e12 mao
j1 sol;j2 serpente;j3 olho;j4 gelo;j5 coroa;j6 rosa;j7 caveira;j8 asas;j9 presas;j10 hera;j11 fogo;j12 estrela
p1 olho tentaculo v;p2 olho -;p3 caveira hera;p4 presas -;p5 olho gelo;p6 estrela -;p7 caveira tentaculo v;p8 caveira -
w1 presas tentaculo;w2 fera penas;w3 raio asas v;w4 caveira -;w5 papel -;w6 coracao lua v;w7 fera -;w8 fera olho;w9 hera coracao;w10 rosa asas
q1 roda chave;q2 gelo -;q3 coroa asas;q4 coroa flor;q5 escamas tentaculo;q6 flor hera;q7 asas -;q8 papel -;q9 coracao espinhos v
g1 estrela penas;g2 chave -;g3 fera -;g4 coroa asas;k1 chave corrente;k2 chave -
n1 coroa -;n2 lua sol;n3 olho sol;n4 coracao gelo;n5 papel -;n6 caveira presas;n7 rosa tentaculo;n8 roda -
pg1 coroa fogo v;pg2 olho tentaculo;pg3 caveira asas v;pg4 fogo - v;pg5 coracao fogo v
f1 fogo roda v;f2 fogo - v;f3 gelo -;f4 gelo tentaculo;f5 olho asas;f6 raio -;f7 fogo coracao;f8 caveira corrente v;f9 fogo caveira v;fo1 roda raio v;fo2 roda -;fo3 roda -
r1 coroa flor;r2 coracao espinhos;r3 caveira -;r4 fogo - v;b1 tentaculo -;b2 pedra -;b3 caveira raio;b4 flor -;b5 serpente -;b6 estrela lua v
x1 fogo -;x2 raio hera v;x3 coroa coracao v;x4 caveira espinhos;x5 pedra -;x6 coracao espinhos v;x7 roda -;x8 penas -;x9 caveira penas;x10 presas asas;x11 fogo asas v;x12 rosa -;x13 fera -
m1 roda -;m2 gelo -;m3 caveira cornos v;m4 rosa -;m5 papel -
y1 fera penas;y2 hera tentaculo;y3 fera -;y4 presas cornos;y5 olho tentaculo v;y6 presas -;y7 fogo - v;y8 fogo - v;y9 pedra -;y10 caveira -;y11 mao -;y12 fogo - v;y13 asas -
z1 tentaculo -;z2 fogo -;z3 penas -;z4 lua -;z5 papel -;z6 raio -;z7 serpente -;z8 roda -;z9 caveira -;z10 coracao -;z11 raio -;z12 gelo -;z13 papel -;z14 fera -
sg1 olho lua;sg2 lua serpente;sg3 serpente -;sg4 rosa -;sg5 tentaculo lua v;sg6 caveira -'''
D={}
for e in re.split(r'[;\n]',T):
    a=e.split();D[a[0]]=(a[1:]+['-','-','-'])[:3]
FAM=dict(espada='espada',adaga='adaga',maca='maca',machadao='machadao',martelo='martelo',arco='arco',besta='besta',varinha='varinha',cajado='cajado',bordao='bordao',lanca='lanca',talisma='talisma')
def cor(c,l,k=1):# metal ou pano nesta cor
    a=hx(c);return norm(mix([lum(a)]*3,a,k),l)
cont={}
def nxt(k,n):
    cont[k]=cont.get(k,-1)+1;return cont[k]%n
for u in UQ:
    i,nome,b,(c1,c2),_,_=u;b0=re.match(r'(el_|jo_)?[a-z]+',b).group(0);t=int(b[-1]) if b[-1].isdigit() else 0;m1,m2,v=D[i];M1=MO.get(m1,0);ve=v=='v' or m2=='v'
    if m2=='v':m2='-'
    h1,h2=hx(c1),hx(c2);l1=lum(h1);sat1=(max(h1)-min(h1))/max(max(h1),.01);warm=h1[0]>h1[2]*1.25
    s=sum(ord(x)*(j+3) for j,x in enumerate(i+nome))
    met=mix(norm(h1,max(.09,min(.5,.10+l1*.7))),[.42,.44,.48],.22);dk=esc(met,.42)
    tr=[OU,PR,BR,mix(OU,norm(h2,.42),.55),[.12,.11,.13]][(s//3)%5]
    if abs(lum(tr)-lum(met))<.09:tr=OU if lum(met)<.3 or not warm else [.10,.09,.11]
    leather=mix(norm(h1,max(.028,min(.12,l1*.35+.02))),CO,.3)
    d={ACO:met,FERRO:dk,OURO:tr,BRONZE:mix(tr,[.1,.08,.07],.35),PRATA:mix(PR,norm(h2,.55),.25),COURO:leather,COURO2:esc(leather,.45),PANO:norm(h1,max(.022,min(.42,l1*.62))),MADEIRA:mix(norm(h1,max(.03,min(.22,l1*.45))),[.10,.055,.03],.45),PEDRA:mix(norm(h1,max(.06,min(.4,l1*.7))),[.14,.14,.15],.3),GEMA:g(c2,1),GEMA2:g(c1 if sat1>.45 and l1>.05 else c2,.9),LUZ:g(c2,1),PENA:mix(norm(h1,max(.05,min(.55,l1))),[.35,.33,.3],.2),JADE:mix(norm(h1,max(.03,min(.3,l1*.6))),norm(h2,.2),.25),FOLHA:[.05,.14,.035]}
    if ve:d[VEIA]=[*(g(c2)[:3]),1.0]
    gl=(0,.3,.2,*g(c2)[:3],.06);sd=s%97
    def mt(n,x,y,z,sz,sim=0,a=0,bb=0,se=None):return(n,x,y,z,sz,sim,a,bb,(s//7)%3 if se is None else se)
    def lado(L_):return [mt(m2,*L_)] if m2!='-' else []
    A=lambda *P:([mt(m1,*P)] if m1!='-' else [])
    n='u_'+i
    if b0 in('espada','adaga'):
        k=nxt(b0,99);bl=[6,4,8,3,10,5,0,2,9,1][(k*3+(b0=='adaga')*2+(m1=='gelo')*0)%10];
        if m1 in('gelo',) or i=='v4':bl=5
        q=(bl,[1,2,5,6,3,4][(k*5+t)%6],[1,2,0,3][k%4],1 if m1 in('raio','estrela','papel') and not ve else 0,94 if b0=='espada' else 58,[118,132,108,140][k%4]);mo=A(0,-.40,.10,.17 if b0=='espada' else .15)
        if m2=='asas':mo+=[mt('asas',.02,-.40,0,.30 if b0=='espada' else .24)]
        elif m2!='-':mo+=[mt(m2,0,-.93,.03,.13)]
        p(n,'espada',q,(.36,0,-.785,1),d,mo,gl,seed=sd)
    elif b0=='maca':
        k=nxt(b0,9);q=([3,1,4,2,6,5,7,0][k%8],1);mo=A(0,1.12,0,.22) if m1 in('coroa','sol','raio') else A(0,.66,.36,.20);mo+=lado((.0,.62,0,.42)) if m2 in('asas','tentaculo') else lado((0,1.05,0,.2));p(n,'maca',q,(.36,0,-.785,1),d,mo,gl,seed=sd)
    elif b0=='machadao':
        k=nxt(b0,9);q=([4,7,6,2][k%4],1 if k%4!=2 else 0,1,0);mo=A(0,.52,.13,.19)+lado((0,.98,0,.34));p(n,'machado',q,(.36,0,-.72,1),d,mo,gl,seed=sd)
    elif b0=='martelo':
        k=nxt(b0,9);q=([5,4,3,7,2,6,1,4,5][k],);mo=A(0,.62,.30,.23)+lado((0,1.0,0,.22));p(n,'martelo',q,(.42,0,-.72,1),d,mo,gl,seed=sd)
    elif b0=='arco':
        k=nxt(b0,9);q=([3,7,6,2,5,4,6,1,3][k],(k%3));d[MADEIRA]=mix(met,[.1,.06,.03],.4) if k%2 else d[MADEIRA];mo=A(.12,0,.12,.17)+[mt(x,.10,.52,.05,.19) for x in[m2 if m2!='-' else m1] if x!='-']+[mt(x,.10,-.52,.05,.19,0,3.1416) for x in[m2 if m2!='-' else m1] if x!='-'];p(n,'arco',q,(.35,0,-.60,1),d,mo,gl,seed=sd)
    elif b0=='besta':
        k=nxt(b0,9);q=([1,6,7,4,2][k%5],);mo=A(0,.36,.17,.18)+lado((0,-.35,.13,.15));p(n,'besta',q,(.32,.30,-.70,1),d,mo,gl,seed=sd)
    elif b0=='varinha':
        k=nxt(b0,9);q=([0,1,2,5,1,2,0,5,2][k],);mo=A(0,.92,0,.32)+lado((0,.44,.05,.14));p(n,'varinha',q,(.3,0,-.75,1),d,mo,gl,seed=sd)
    elif b0=='cajado':
        k=nxt(b0,9);q=([7,1,3,6,0,2,4,5,3][k],);mo=A(0,1.02,.03,.34)+lado((0,.36,.10,.20));p(n,'cajado',q,(.4,0,-.76,1),d,mo,gl,seed=sd)
    elif b0=='bordao':
        k=nxt(b0,9);q=([1,2,5,3,6,7][k%6],);mo=A(0,.90,.06,.26)+[mt(m1,0,-.90,.06,.26,0,3.1416)]+lado((0,.42,.06,.18));p(n,'bordao',q,(.3,0,-.80,1),d,mo,gl,seed=sd)
    elif b0=='lanca':
        k=nxt(b0,9);q=([2,6,7,5][k%4],);mo=A(0,.36,.10,.19)+lado((0,.30,0,.34));p(n,'lanca',q,(.34,0,-.78,1),d,mo,gl,seed=sd)
    elif b0=='talisma':
        k=nxt(b0,9);q=([3,6,7,0][k%4],);d[COURO]=mix(leather,[.2,.11,.05],.4);mo=A(0,-.02,.13,.20)+lado((0,.95,0,.2)) if k!=0 else[];p(n,'talisma',q,(-.36,.05,-.3,1),d,mo,gl,seed=sd)
    elif b0=='elar':
        k=nxt(b0,9);q=([4,5,6,2,3,1,5,4,6][k],[4,1,0,3,2,0,3,4,1][k],1 if m2=='cornos' or m1=='cornos' else(2 if i=='y3' else 0));cr=m1=='coroa';mo=([mt('coroa',0,.66,0,.62)] if cr else A(0,.36,.55,.17))+(lado((.46,.28,.04,.34,0 if m2!='asas' else 0)) if m2 not in('cornos','asas','-') else[])
        if m2=='asas':mo+=[mt('asas',0,.18,-.08,.72)]
        p(n,'elmo',q,(-.45,.12,0,1),d,mo,gl,seed=sd)
    elif b0=='elev':
        k=nxt(b0,9);q=([0,3,2,2,1,2,0,2,1][k],[2,5,5,1,3,4,2,0,5][k],k%2);mo=A(0,-.47,.60,.20)+([mt('asas',0,.45,-.1,.66)] if m2=='asas' or m1=='asas' else lado((.40,.34,.18,.20)));p(n,'capuz',q,(-.42,.08,0,1),d,mo,gl,seed=sd)
    elif b0=='eles':
        k=nxt(b0,9);q=([6,3,5,7,2,4,6][k%7],);d[FERRO]=met;d[PRATA]=mix(met,PR,.4);mo=A(0,.24 if q[0] not in(6,7) else .02,.70,.27)+lado((.46,.12,.44,.22,1)) if m1!='coroa' else [mt('coroa',0,.22,0,.86)]+lado((0,-.03,.72,.17));p(n,'diadema',q,(-.40,.20,0,1),d,mo,gl,seed=sd)
    elif b0=='pear':
        k=nxt(b0,11);q=([4,3,2,0,1,4,3,2,4,3,2][k],[2,0,1,3,2,1,2,0,2,1,0][k],0,[1,3,2,1,3,1,2,1,3,1,2][k],k%2,k%3!=1);mo=A(0,.24,.44,.24)+(lado((.66,.62,.12,.20,1)) if m2 not in('coroa',) else[mt('coroa',0,.80,0,.34)]);p(n,'couraca',q,(-.36,.06,0,1),d,mo,(0,.24,.5,*g(c2)[:3],.10),seed=sd)
    elif b0=='peev':
        k=nxt(b0,9);q=([2,1,3,0,2,1][k%6],[3,2,1,4,1,0][k%6],[0,2,2,0,2,1][k%6],k%2);mo=A(0,.18,.38,.20)+lado((.56,.60,.12,.18,1));p(n,'gibao',q,(-.34,.06,0,1),d,mo,gl,seed=sd)
    elif b0=='pees':
        k=nxt(b0,11);q=([2,0,1,3,2,1,0,2,1,3][k%10],[1,0,2,1,2,1,1,0,1,2][k%10],[1,0,2,1,2,1,2,1,2,1][k%10],[1,0,0,0,1,0,0,1,1,0][k%10]);mo=A(0,.24,.35,.19)+lado((.56,.58,.14,.18,1));p(n,'manto',q,(-.34,.06,0,1),d,mo,gl,seed=sd)
    elif b0 in('luar','luev','lues'):
        k=nxt(b0,9);q=(dict(luar=2,luev=1,lues=0)[b0],[1,2,3,1,0,1,3,1,2][k],M1,[1,0,2,0,1,2,0,1,0][k] if b0!='lues' else 2*(m1=='mao'),k%3==1);p(n,'luvas',q,(-.12,.10,.08,1),d,[],gl,seed=sd)
    elif b0 in('boar','boev','boes'):
        k=nxt(b0,9);q2=1 if 'asas' in(m1,) else M1;q=(dict(boar=2,boev=1,boes=0)[b0],[1,2,3,0][k%4] if b0!='boes' else k%2,q2,[3,4,2,1,0][k%5]);mo=[mt('asas',.40,.28,.0,.32),] if m2=='asas' and b0!='boes' else[];p(n,'botas',q,(0,.20,0,1),d,mo,gl,seed=sd)
    elif b0=='esc':
        k=nxt(b0,11);q=([2,5,3,6,1,4,6,0,3,4,5][k],[1,3,1,3,0,4,1,0,1,3,1][k],M1,k%2,(k%3==0) and not ve);q=(1,0,M1,0,0) if i=='m1' else (5,3,M1,0,1) if i=='q1' else q;mo=[mt('asas',0,.2,.10,.80)] if m2=='asas' else[mt('cornos',0,.62,.12,.42)] if m2=='cornos' else lado((0,-.45,.28,.17));p(n,'escudo',q,(-.45,.06,.06,1),d,mo,gl,seed=sd)
    elif b0=='alj':
        k=nxt(b0,9);d[FOLHA]=d[COURO];p(n,'aljava',([3,1,6,4,2][k%5],M1),(-.35,.10,-.38,1),d,[],gl,seed=sd)
    elif b0=='foc':
        k=nxt(b0,9)
        if i=='m5':p(n,'foco',(8,),(-.55,.22,-.12,1),d,[],gl,seed=sd)
        elif i=='n5':p(n,'coisa',(14,),(-.32,.16,-.16,1),{**d,PAPEL:[.46,.33,.18]},[('papel',0,0,.1,.01)],gl,seed=sd)
        elif i=='u11':p(n,'foco',(0,),(-.35,.10,.06,1),d,[],gl,seed=sd)
        else:p(n,'foco',(6,M1),(-.35,.14,0,1),d,[],gl,seed=sd)
    elif b0=='cin':
        k=nxt(b0,14);q=([1,2,3,0][k%4],4,M1 or 20,[4,3,0,2,5,1][k%6] if i!='v53' else 2)
        if i=='v54':q=(0,0,0,0)
        if i=='g1':q=(1,4,M1,5)
        p(n,'cinto',q,(-.30,.36,.04,1),d,([mt(m1,0,-.45,.62,.2)] if i=='v54' else lado((-.44,-.08,.42,.16))),gl,seed=sd)
    elif b0=='amu':
        k=nxt(b0,99);q=(0,M1,1 if k%3==0 else 0,s%3);p(n,'amuleto',q,(-.20+.08*(k%4),.05,0,1),d,lado((0,-.90,.05,.17)),gl,seed=sd)
    elif b0=='ane':
        k=nxt(b0,99);met2=[1,0,2][k%3];d[PRATA]=mix(met,PR,.3);q=([4,2,1,3,5,0][k%6],5 if M1 else [0,2][k%2],M1,met2)
        if i=='u24':q=(3,0,0,0)
        if i=='v67':q=(0,3,0,2)
        if i in('v65','z11','z12'):q=(q[0],7 if i!='z12' else 5,M1,met2)
        if i=='v62':q=(5,7,0,1)
        if i=='y9':q=(3,6,0,0)
        p(n,'anel',q,(.52,.36,.08,1),d,[],(0,.6,.2,*g(c2)[:3],.08),seed=sd)
    elif b0 in('fv','fm') or b0.startswith('el_'):
        k=nxt('fr',99);q=([7,4,0,1,6,2,5,3][k%8],[2,1,3,0][k%4],[3,2,4,1,2][k%5],M1);f=fm(c1,1,tr,c2);f[PENA]=d[PENA];f[JADE]=d[JADE];f[ACO]=met;f[FERRO]=dk;f[PRATA]=d[PRATA];f[LUZ]=g(c2,1);p(n,'frasco',q,(.28-.14*(k%5),.13,.05*((k%3)-1),1),f,[],(0,-.35,0,*hx(c1),.2),seed=sd)
    elif b0.startswith('jo_'):
        k=nxt('jo',99);q=([5,4,3,1,0,2,0,1,2,5,4,3][k],[0,2,1,3,0,1,2,0,3,0,1,2][k]);d[GEMA]=g(c1 if i not in('j11',) else c2,1);d[GEMA2]=g(c2,.9);p(n,'joia',q,(-.36,.26,0,1),d,([mt(m1,0,-.62,.28,.26)] if q[0]==5 else [mt(m1,0,.86,.06,.24)]),gl,seed=sd)
    else:print('sem familia',i,b)
UN=[x.split('|')[0] for x in L]
