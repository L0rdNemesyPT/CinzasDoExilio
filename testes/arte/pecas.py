# Lista de todas as peças: nome|família|forma|pose|materiais|motivos|luz|símbolo
import json
ACO,FERRO,BRONZE,OURO,PRATA,COURO,COURO2,PANO,MADEIRA,OSSO,PEDRA,PAPEL,ESCURO,GEMA,GEMA2,LIQ,LUZ,CORTICA,CERA,FOLHA,PENA,JADE=range(22);VEIA=99
MO=dict(caveira=1,olho=2,asas=3,cornos=4,espinhos=5,fogo=6,gelo=7,serpente=8,coroa=9,corrente=10,penas=11,lua=12,sol=13,coracao=14,hera=15,presas=16,roda=17,tentaculo=18,raio=19,pedra=20,estrela=21,fera=22,mao=23,rosa=24,chave=25,escamas=26,flor=27,papel=28)
def hx(c):return[(int(c[i:i+2],16)/255)**2.2 for i in(1,3,5)]
def mix(a,b,k):return[x+(y-x)*k for x,y in zip(a,b)]
def esc(c,k):return[min(1,max(0,x*k)) for x in c]
def lum(c):return .3*c[0]+.59*c[1]+.11*c[2]
def norm(c,l):# mesma cor com outra claridade
    k=l/max(lum(c),.004);m=max(c)*k;c=esc(c,k);return c
FE=[.17,.18,.205];AC=[.47,.49,.53];BR=[.37,.205,.10];OU=[.74,.40,.125];PR=[.62,.64,.69];NE=[.085,.085,.105];FR=[.24,.17,.12]
CO=[.105,.052,.030];CE=[.045,.030,.027]
L=[]
def p(n,fam,q,pose,mats={},mots=(),luz=None,sim='',seed=0):
    q=list(q)+[0]*(9-len(q))+[seed]
    ms=';'.join(f'{k} {v[0]:.4f} {v[1]:.4f} {v[2]:.4f} {v[3] if len(v)>3 else -1:.2f}' for k,v in mats.items())
    mo=';'.join(f'{MO[m[0]]} {m[1]:.3f} {m[2]:.3f} {m[3]:.3f} {m[4]:.3f} {int(m[5]) if len(m)>5 else 0} {m[6] if len(m)>6 else 0:.3f} {m[7] if len(m)>7 else 0:.3f} {int(m[8]) if len(m)>8 else 0}' for m in mots)
    lz=' '.join(f'{x:.3f}' for x in(luz or[0]*7))
    L.append(f"{n}|{fam}|{' '.join(str(int(x)) for x in q)}|{' '.join(f'{x:.3f}' for x in pose)}|{ms}|{mo}|{lz}|{sim}")
def g(c,e=.8):# pedra preciosa ou luz a partir de uma cor
    c=hx(c) if isinstance(c,str) else c;m=max(c);c=[x/m*.96 for x in c];lo=min(c);c=[max(.04,(x-lo*.40)) for x in c];c=[c[0],c[1]*(.80 if c[1]>.8 and c[0]<.5 and c[2]<.5 else 1),c[2]];return c+[e]
RUB,SAF,ESM,TOP,AME,DIA='#e0182a','#2a62e8','#18b860','#f0a020','#8a2ce0','#c8dcf0'
FOG,GEL,RAI,CAO,VID='#ff5a10','#38a8ff','#ffd030','#8a38ff','#50e060'
# ---------- escalões: metal, remate, couro, pedra, luz ----------
ESCM=[(FR,FR,CO,'#7a6a50',FOG),(FE,FE,CO,'#7a8a90',FOG),(AC,FE,CO,SAF,GEL),(AC,BR,CE,ESM,RAI),([.30,.32,.37],PR,CE,SAF,GEL),([.20,.23,.30],BR,CE,TOP,GEL),([.36,.36,.40],esc(OU,.85),CE,AME,CAO),([.50,.50,.54],OU,CE,RUB,FOG)]
def tm(t,g2=None,lz=None,**k):
    a,r,c,ge,l=ESCM[t];d={ACO:a,FERRO:esc(a,.52) if t>1 else a,OURO:r,BRONZE:mix(r,BR,.5),COURO:esc(c,1+.12*(t%3)),GEMA:g(ge),GEMA2:g(g2 or ge),LUZ:g(lz or l,1)};d.update({globals()[x]:y for x,y in k.items()});return d
DG=(.36,0,-.785);W=lambda z,ro=-.785,ya=.36:(ya,0,ro,z)
N=lambda b,t:f'{b}{t}'
# espadas: lâmina, guarda, pomo, runas, comprimento, largura
for t,q in enumerate([(7,0,0,0,78,95),(1,0,0,0,74,100),(10,3,0,0,80,100),(0,1,0,0,100,92),(0,1,2,0,100,122),(10,5,1,1,100,112),(3,6,1,0,98,128),(1,2,1,1,98,150)]):p(N('espada',t),'espada',q,W([1.27,1.24,1.2,1.13,1.13,1.1,1.08,1.08][t]),tm(t),seed=t)
for t,q in enumerate([(9,7,3,0,44,108),(1,0,0,0,46,92),(0,1,0,0,56,110),(9,3,2,0,60,62),(8,5,1,0,56,108),(10,2,2,1,56,118),(3,6,1,0,56,138),(8,2,1,1,60,140)]):p(N('adaga',t),'espada',q,(.36,0,-.785,[1.75,1.72,1.66,1.55,1.6,1.6,1.58,1.5][t]),tm(t,**({'ACO':NE,'FERRO':esc(NE,.8)} if t==4 else{})),seed=t+3)
for t in range(8):p(N('maca',t),'maca',(t,t>3),W([1.12,1.1,1.1,1.08,1.05,1.12,1.06,1.05][t]),tm(t),seed=t)
for t in range(8):p(N('machadao',t),'machado',(t,t in(2,4,5,7),t>3,t in(5,),),W([1.14,1.1,1.1,1.03,1.05,1.03,.98,1.03][t],-.72),tm(t,**({'ACO':NE,'FERRO':esc(NE,.8)} if t==4 else{})),luz=(0,.52,.2,.2,.5,1,.14) if t>4 else None,seed=t)
for t in range(8):p(N('martelo',t),'martelo',(t,),W(1.08 if t<7 else 1.04,-.72,.42),tm(t,lz=GEL if t==7 else None,g2=SAF if t==7 else None),seed=t)
for t in range(8):p(N('arco',t),'arco',(t,(1,1,1,0,1,2,0,2)[t]),(.35,0,-.60,1.05),tm(t,**({'MADEIRA':[.10,.05,.028]} if t in(3,5) else{'MADEIRA':[.20,.11,.05]} if t==4 else{})),seed=t)
for t in range(8):p(N('besta',t),'besta',(t,),(.32,.30,-.70,[1.2,1.14,1.1,1.0,1.05,1.05,.95,1.0][t]),tm(t),seed=t)
for t in range(8):p(N('varinha',t),'varinha',(t,),W([1.25,1.2,1.2,1.12,1.12,1.18,1.12,1.12][t],-.75,.3),tm(t,g2=[None,None,ESM,GEL,None,None,None,None][t],lz=[VID,VID,None,GEL,CAO,RAI,None,RAI][t]),seed=t)
for t in range(8):p(N('cajado',t),'cajado',(t,),W([1.1,1.08,1.05,.98,1.0,1.06,1.02,1.0][t],-.76,.4),tm(t,g2=[None,None,None,GEL,None,None,None,None][t],lz=[None,VID,VID,GEL,CAO,GEL,RAI,FOG][t]),luz=(0,.74,.15,.4,.5,1,.10) if t>2 else None,seed=t)
for t in range(8):p(N('bordao',t),'bordao',(t,),W([1.12,1.08,1.08,1.02,1.05,1.05,.98,1.02][t],-.80,.3),tm(t,lz=[None,None,None,VID,None,RAI,GEL,FOG][t]),seed=t)
for t in range(8):p(N('lanca',t),'lanca',(t,),W([1.18,1.1,1.05,1.05,1.05,1.03,1.02,.96][t],-.78,.34),tm(t,g2=GEL if t==7 else None),seed=t)
for t in range(8):p(N('talisma',t),'talisma',(t,),(-.36,.05,-.30,[1.12,1.18,1.12,1.14,1.18,1.2,1.12,1.0][t]),tm(t,lz=[VID,VID,VID,FOG,None,RAI,GEL,VID][t],**({'GEMA':g(TOP,1.0)} if t==4 else{})),seed=t)
# armaduras de ferro
for t,q in enumerate([(0,0,0),(1,0,0),(2,1,0),(3,0,0),(4,2,0),(5,4,0),(6,3,0),(2,1,1)]):p(N('elar',t),'elmo',q,(-.50,.12,0,[1.16,1.14,1.14,1.05,1.02,1.0,1.06,.98][t]),tm(t,**({'PANO':[.20,.02,.026]} if t==4 else{})),seed=t)
for t,q in enumerate([(0,0,0,0,1,0),(1,0,0,2,1,0),(1,2,0,1,0,0),(1,3,0,3,0,1),(2,1,3,2,0,0),(4,0,13,1,0,1),(3,2,5,1,1,1),(4,1,9,1,0,1)]):
    m=tm(t);p(N('pear',t),'couraca',q,(-.38,.06,0,1.06 if t<6 else 1.0),m,[('cornos',0,.72,-.05,.36,0)] if t==7 else(),seed=t)
for t,q in enumerate([(2,0,0,0,0),(2,1,0,0,0),(2,1,0,0,0),(2,0,0,0,1),(2,1,21,0,0),(2,1,13,0,0),(2,1,5,0,1),(2,1,20,1,0)]):p(N('luar',t),'luvas',q,(-.12,.10,.08,1.0),tm(t),seed=t)
for t,q in enumerate([(2,0,0,0),(2,1,0,0),(2,1,0,1),(2,3,0,1),(2,2,2,2),(2,1,0,3),(2,2,3,2),(2,1,1,4)]):p(N('boar',t),'botas',q,(0,.20,0,.99),tm(t),seed=t)
# armaduras de couro: cor do couro por escalão
CR=[([.10,.075,.05],[.06,.045,.032],[.11,.10,.075]),(CO,CE,[.13,.09,.05]),([.17,.105,.06],[.085,.05,.03],[.10,.075,.05]),([.085,.068,.030],[.045,.036,.020],[.055,.075,.030]),([.055,.060,.070],[.030,.030,.036],[.045,.06,.085]),([.030,.026,.042],[.020,.018,.028],[.055,.022,.085]),([.035,.070,.035],[.022,.036,.022],[.03,.09,.045]),([.15,.075,.030],[.060,.032,.018],[.30,.20,.09])]
def cm(t,**k):
    d=tm(t);d[COURO],d[COURO2],d[PANO]=CR[t];d[JADE]=[.022,.085,.036];d[PENA]=[[.30,.25,.18],[.30,.25,.18],[.34,.27,.18],[.16,.12,.08],[.10,.12,.15],[.05,.045,.07],[.06,.16,.07],[.36,.22,.10]][t];d[LUZ]=g([FOG,FOG,FOG,VID,GEL,CAO,VID,TOP][t],1);d.update({globals()[x]:y for x,y in k.items()});return d
for t,q in enumerate([(0,1,1),(0,2,0),(1,2,0),(1,3,0),(1,0,1),(2,2,1),(2,4,0),(3,3,0)]):p(N('elev',t),'capuz',q,(-.45,.08,0,1.05),cm(t),seed=t)
for t,q in enumerate([(0,0,1,0),(0,0,0,0),(1,1,1,0),(0,1,0,1),(2,2,0,1),(2,4,0,1),(3,2,2,1),(1,3,0,1)]):p(N('peev',t),'gibao',q,(-.36,.06,0,1.0),cm(t),seed=t)
for t,q in enumerate([(1,3,0,0,0),(1,0,0,0,0),(1,2,0,0,0),(1,1,0,0,0),(1,1,0,0,1),(1,0,12,1,0),(1,1,26,1,0),(1,1,11,2,0)]):p(N('luev',t),'luvas',q,(-.12,.10,.08,1.0),cm(t),seed=t)
for t,q in enumerate([(1,0,4,0),(1,0,0,1),(1,3,0,1),(1,1,0,2),(1,2,2,1),(1,1,3,2),(1,2,0,3),(1,1,1,1)]):p(N('boev',t),'botas',q,(0,.20,0,1.0),cm(t),seed=t)
# armaduras de pano
CP=[([.30,.25,.17],FR),([.20,.014,.030],BR),([.030,.055,.17],BR),([.055,.022,.075],FE),([.020,.030,.085],PR),([.018,.085,.075],BR),([.13,.010,.022],OU),([.028,.022,.036],OU)]
def pm(t,**k):
    d=tm(t);d[PANO]=CP[t][0];d[OURO]=CP[t][1];d[COURO]=[.10,.06,.04];d[COURO2]=esc(mix(CP[t][0],[.02,.02,.025],.55),1);ge=[TOP,RUB,SAF,AME,GEL,ESM,TOP,RUB][t];d[GEMA]=g(ge);d[GEMA2]=g(ge);d[LUZ]=g([TOP,TOP,GEL,CAO,GEL,VID,RAI,FOG][t],1);d.update({globals()[x]:y for x,y in k.items()});return d
for t in range(8):p(N('eles',t),'diadema',(t,),(-.40,.26 if t<6 else .18,0,[1.05,1.05,1.12,1.1,1.05,1.12,1.0,.94][t]),pm(t),seed=t)
for t,q in enumerate([(0,0,0,0),(0,2,1,0),(1,0,1,0),(2,2,0,0),(3,1,1,0),(1,1,2,0),(2,1,1,1),(2,1,2,1)]):p(N('pees',t),'manto',q,(-.34,.06,0,.98),pm(t),[('lua',0,.98,-.18,.30)] if t==7 else(),seed=t)
for t,q in enumerate([(0,3,0),(0,0,0),(0,0,21),(0,0,2),(0,1,21),(0,1,2),(0,1,20),(0,1,13)]):p(N('lues',t),'luvas',q,(-.12,.10,.08,1.0),pm(t),seed=t)
for t,q in enumerate([(0,0,0),(0,0,0),(0,1,13),(0,0,12),(0,1,21),(0,1,2),(0,1,1),(0,1,20)]):p(N('boes',t),'botas',q,(0,.24,0,1.08),pm(t),[] ,seed=t)
# mão esquerda
for t,q in enumerate([(0,0,0,0,0),(1,0,0,0,0),(2,3,0,0,0),(3,1,0,0,0),(4,1,21,0,0),(2,2,0,1,1),(5,1,13,0,1),(6,1,22,1,0)]):p(N('esc',t),'escudo',q,(-.50,.06,.08,[1.2,1.05,1.0,1.0,1.0,1.0,1.05,.97][t]),tm(t,**({'PANO':[.022,.045,.17]} if t==5 else{})),seed=t)
for t in range(8):p(N('alj',t),'aljava',(t,),(-.35,.10,-.38,1.05),tm(t,**{'PANO':[.15,.12,.08],'FOLHA':[[.05,.13,.03],[.05,.13,.03],[.05,.13,.03],[.05,.13,.03],[.04,.12,.05],[.05,.13,.03],[.03,.12,.13],[.05,.13,.03]][t],'PENA':[[.30,.26,.2],[.28,.05,.04],[.10,.16,.05],[.12,.12,.13],[.08,.22,.10],[.30,.14,.05],[.12,.32,.36],[.42,.45,.55]][t]}),seed=t)
for t in range(8):p(N('foc',t),'foco',(t,),(-.35,.16,0,[1.08,1.1,1.1,1.02,1.05,1.1,1.1,1.05][t]),tm(t,g2=[None,DIA,None,GEL,SAF,None,None,None][t],lz=[RAI,None,None,None,CAO,RAI,None,FOG][t],**({'GEMA':g(TOP,1)} if t==2 else{})),luz=(0,.1,.1,.5,.5,1,.08) if t in(3,4) else None,seed=t)
for t,q in enumerate([(0,0,0,0),(1,1,0,0),(2,2,0,0),(3,2,0,0),(2,4,21,4),(1,3,0,1),(3,3,0,1),(3,4,1,3)]):p(N('cin',t),'cinto',q,(-.30,.38,.04,1.12),tm(t),seed=t)
AM=[(0,0,1,TOP,TOP,BR),(1,0,1,ESM,ESM,PR),(2,0,0,SAF,SAF,OU),(3,0,0,TOP,RUB,OU),(4,0,0,GEL,DIA,PR)]
for t,(a,b,c,x,y,m) in enumerate(AM):p(N('amu',t),'amuleto',(a,b,c),(-.26,.05,0,1.0),{**tm(5),OURO:m,PRATA:PR,GEMA:g(x,1),GEMA2:g(y,1),LUZ:g(x,1),JADE:[.05,.30,.15],PANO:[.20,.03,.03]},seed=t)
AN=[(0,4,0,2,RUB,RUB),(1,1,0,0,RUB,SAF),(3,2,0,1,SAF,SAF),(0,3,0,0,TOP,TOP),(5,2,0,0,'#ff6a5a','#ff6a5a'),(2,1,0,1,AME,AME),(1,0,0,0,TOP,TOP),(2,6,0,0,RUB,SAF)]
for t,(a,b,c,m,x,y) in enumerate(AN):p(N('ane',t),'anel',(a,b,c,m),(.52,.42,.10,1.18),{**tm(6),OURO:OU,GEMA:g(x),GEMA2:g(y),LUZ:g(VID if t==7 else FOG,1),**({OSSO:[.55,.12,.08]} if t==4 else{})},seed=t)
# frascos: corpo, rolha, armação, emblema
def fm(c,t,tr=None,c2=None):
    a=hx(c);m=max(a);a=[max(.012,x/m*.86*min(1,.30+m*.75)) for x in a];b=hx(c2) if c2 else mix(a,[1,1,1],.35);r=tr or ESCM[max(1,t)][1];return{LIQ:a+[.9],LUZ:b+[1],GEMA:g(c),GEMA2:g(c2 or c),OURO:r,BRONZE:r,COURO2:CE,CERA:esc(mix(a,[.2,.01,.02],.4),.32),PENA:mix(r,[.6,.6,.6],.5)}
for k,c in(('fv','#d8101a'),('fm','#1a52e8')):
    for t in range(8):
        q=[(0,0,0,0),(1,0,1,0),(3,1,0,0),(4,1,3,0),(7,1,2,0),(2,1,3,28),(6,2,4,0),(5,3,4,13)] if k=='fv' else[(0,0,1,0),(4,0,0,0),(7,1,1,0),(1,1,3,0),(6,1,2,0),(3,1,2,28),(1,2,4,2),(7,3,4,12)]
        p(N(k,t),'frasco',q[t],(.30 if t%2 else -.25,.13,.06 if k=='fv' else -.05,1.06),fm(c,t),luz=(0,-.35,0,*[x*1 for x in hx(c)],.22),seed=t+5)
EL=dict(granito=('#7a5a34',2),jade=('#28b060',7),mercurio=('#5c6c7c',6),diamante=('#d8ecff',6),rubi=('#f02838',5),safira=('#2878f0',1),topazio=('#f0b020',2),ametista=('#9a38e8',3),prata=('#9ab0f0',4),enxofre=('#e8c820',0))
for i,(k,(c,f)) in enumerate(EL.items()):
    for t in range(3):p(f'el_{k}{t}','frasco',(f,(0,1,3)[t],(1,2,4)[t],(0,0,(21,15,24,20,14,7,19,2,12,6)[i])[t]),(.25-.1*(i%5),.13,.04*((i%3)-1),1.08 if t<2 else .98),fm(c,(1,3,7)[t],(FE,BR,OU)[t]),luz=(0,-.3,0,*hx(c),.20),seed=i)
for i,(k,c,c2,f,ce) in enumerate([('rubi',RUB,TOP,0,0),('esm',ESM,TOP,1,1),('saf',SAF,DIA,2,3),('dia',DIA,SAF,3,0),('tempo',AME,TOP,4,2)]):p('jo_'+k,'joia',(f,ce),(-.36,.28,0,1.02),{**tm(7),OURO:OU if k!='dia' else PR,GEMA:g(c,1),GEMA2:g(c2,.9),PENA:PR,PRATA:PR},seed=i)
BASE=[x.split('|')[0] for x in L]
