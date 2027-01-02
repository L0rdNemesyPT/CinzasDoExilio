from pecas import *
import pecas,json,math
import numpy as np
pecas.L.clear();J=json.load(open('dados.json'));ST=dict(tm(7));V0=(-.34,.14,0,1)
def m(n,fam,q,pose=V0,c='#ffb040',c2=None,mots=(),luz=True,seed=0,**k):
    d=dict(ST);d.update({GEMA:g(c,1),GEMA2:g(c2 or c,.9),LUZ:g(c,1)});d.update({globals()[x]:y for x,y in k.items()});p(n,fam,q,pose,d,mots,(0,0,.1,*g(c)[:3],.10) if luz else None,seed=seed)
# orbes
m('o_trans','orb2',(0,),c='#4a78ff',FERRO=[.10,.11,.16]);m('o_aum','orb2',(1,),c='#30b8ff',OURO=[.25,.42,.62]);m('o_regio','orb2',(2,),(-.3,.16,0,1),c='#b01030',c2='#ffd24a');m('o_alq','orbe',(23,),(-.42,.16,0,1),c=RUB,c2=ESM,LUZ=g('#ffb030',1));m('o_exal','orbe',(21,),(.28,.22,.06,1),c='#ffb860');m('o_caos','orbe',(20,),(.3,.25,0,1),c='#8a2aff');m('o_anul','orb2',(6,),c='#e8f0ff');m('o_divino','orbe',(22,),(-.22,.12,0,1),c='#2a62e8',PRATA=[.70,.58,.34]);m('o_artif','orb2',(8,),c='#ff9a30');m('o_sucata','orb2',(9,),(-.3,.22,0,1),c='#ff8a30',FERRO=[.22,.17,.14]);m('o_corr','orb2',(10,),c='#ff1830',c2='#ff1830',FERRO=[.12,.03,.035],luz=True);m('o_osso','orb2',(11,),c='#8cff7a');m('o_sorte','orb2',(4,),(-.26,.16,0,1),c='#18a848');m('o_extr','orb2',(5,),(-.3,.26,0,1),c='#38d8ff')
m('o_frat','orb2',(12,),(.26,.16,0,1),c='#ff6a1a',FERRO=[.15,.13,.14]);m('o_visao','orb2',(13,),(-.18,.10,0,1),c='#3af0d0',c2='#28c8b0')
# runas
fam=[]
for k,n,c,f,gr in J['RUNE']:
    if gr=='r':
        if f not in fam:fam.append(f)
        i=fam.index(f);t=int(k[-1]) if k[-1].isdigit() else 1;m('r_'+k,'runa',(t,i*3+1,i),(-.34+.08*(i%3),.13,.10-.06*(i%4),1),c=c,c2=c,PEDRA=mix([.17,.17,.19],norm(hx(c),.14),.35),seed=i)
    elif gr=='c':
        mt_=dict(ncVen='serpente',ncSan='mao',ncVid='coracao',ncMan='tentaculo',ncEle='sol',ncFog='fogo',ncGel='gelo',ncRai='raio',ncCao='caveira',ncEsp='estrela',ncVel='asas',ncCri='olho')[k];m('r_'+k,'selo',(2,MO[mt_],2,1),(-.34,.14,0,1),c=c,c2=c,FERRO=mix([.15,.14,.17],norm(hx(c),.12),.4),JADE=norm(hx(c),.2),PENA=norm(hx(c),.4),seed=len(L))
    elif gr=='i':
        a,sv=dict(idLobo=('fera',0),idUrso=('fera',1),idGato=('presas',0),idVea=('hera',0),idCob=('serpente',0),idCor=('asas',0),idJav=('cornos',0),idRap=('fera',0))[k];m('r_'+k,'selo',(1 if k!='idRap' else 3,MO[a],1,1,sv),(-.34,.14,0,1),c=c,PEDRA=mix([.17,.16,.15],norm(hx(c),.14),.45),FERRO=mix([.2,.2,.2],norm(hx(c),.22),.6),COURO=norm(hx(c),.10),JADE=norm(hx(c),.18),PENA=norm(hx(c),.35),seed=len(L))
    else:
        i=60+len(L);m('r_'+k,'runa',(1 if gr=='a' else 2,i*7%40,i%4,1),(-.30,.13,.06*((i%3)-1),1),c=c,PEDRA=[.075,.07,.085] if gr=='a' else [.20,.17,.13],OSSO=[.35,.28,.18],seed=i)
# gemas, mapas, chave
m('m_gem5affd8','coisa',(6,),(.3,.12,0,1),c='#14d8a0');m('m_gemffb0f0','coisa',(6,),(-.5,.12,.08,1),c='#c038f0',OURO=PR);m('m_gemffd08a','joia',(5,0),(.2,.14,0,1),c='#ffc860');m('m_gemffb84a','joia',(3,1),(-.36,.24,0,1),c='#ffd070',c2=RUB)
for k,c,o in(('c8b890','#e8c878',BR),('6a8aff','#4a78ff',PR),('ffd84a','#ffc020',OU)):m('m_map'+k,'coisa',(7,2),(-.36,.10,.05,1),c=c,BRONZE=o,PEDRA=[.16,.155,.17],seed=len(L))
m('m_key','coisa',(3,),(-.4,.1,-.6,1),c='#a04af0',OURO=[.16,.12,.22]);m('m_prisma','coisa',(4,),(-.35,.2,0,1),c='#dcecff',LUZ=g('#ff4a30',1),GEMA2=g('#4a78ff',1));m('m_gold','coisa',(8,),(.2,.35,0,1),c='#ffc030',luz=False);m('m_flag','coisa',(5,),(-.30,.06,-.06,1),c='#ffb040',PANO=[.022,.045,.17],luz=False)
for i,(k,n,c,_,_) in enumerate(J['ESS']):m('m_ess'+c[1:],'ess',(i,[MO['coracao'],MO['olho'],0,MO['estrela'],MO['fogo'],0,MO['raio'],MO['asas'],MO['olho'],MO['pedra'],MO['tentaculo']][i]),(-.3+.1*(i%5),.14,0,1),c=c,OSSO=[.5,.45,.4],seed=i)
for i,(k,n,c,_,_) in enumerate(J['OMN']):m('m_om'+c[1:],'om',([MO['sol'],MO['olho'],MO['mao'],MO['asas'],MO['caveira'],MO['coracao']][i],i*5+2),(-.34+.1*(i%3),.10,.07*((i%3)-1),1),c=c,PAPEL=mix([.40,.29,.16],norm(hx(c),.3),.3),luz=False,seed=i)
for i,(k,n,c,_,_) in enumerate(J['EMO']):p('m_emo'+c[1:],'frasco',([1,7,4,3][i],[2,1,1,0][i],[2,3,2,1][i],[MO['fogo'],MO['olho'],MO['serpente'],MO['caveira']][i]),(.2-.15*i,.13,0,1),{**fm(c,1,[BR,PR,FE,BR][i]),LUZ:g(c,1)},(),(0,-.35,0,*hx(c),.2),seed=i)
FR=[('caco',(0,0)),('selo',(1,MO['coracao'],1,1)),('caco',(1,MO['olho'])),('selo',(4,MO['caveira'],1,1)),('selo',(0,MO['fogo'],2,1)),('selo',(2,MO['tentaculo'],3,1)),('selo',(3,MO['raio'],0,0)),('selo',(4,MO['fogo'],1,1))]
for i,(k,n,c,_,_) in enumerate(J['FRX']):m('m_frag'+c[1:],FR[i][0],FR[i][1],(-.38+.1*(i%3),.14,.1*((i%3)-1),1),c=c,c2=c,OSSO=[.45,.42,.34],JADE=norm(hx(c),.2),seed=i)
for i,(k,n,c,_,_) in enumerate(J['ART']):m('m_art'+c[1:],'coisa',([9,10,11][i],),(-.35,.14,0,1),c=c,PRATA=PR if i<2 else [.20,.17,.32],seed=i)
for i,(k,n,c,_,_) in enumerate(J['FJM']):
    if i==4:p('m_fj'+c[1:],'frasco',(3,3,3,MO['caveira']),(.2,.13,0,1),{**fm(c,1,[.12,.10,.10]),LUZ:g(c,1)},(),(0,-.35,0,.9,.05,.1,.25),seed=9)
    else:m('m_fj'+c[1:],'coisa',([0,1,0,2][i],1 if i==2 else 0),(-.5 if i!=3 else -.2,.30 if i in(0,2) else .10,0,1),c='#ff6a20' if i in(0,2) else c,JADE=[.09,.20,.32],luz=False,seed=i)
for i,(k,n,c,_,_) in enumerate(J['JOAL']):
    if c:m('m_joa'+c[1:],'joia',([0,1,3][i-1],0),(-.36,.28,0,1),c=['#6a9ac0','#ffb820','#f03ab0'][i-1],c2=['#c0d8f0',RUB,'#ffd84a'][i-1],OURO=[PR,OU,[.60,.36,.30]][i-1],seed=i)
# Tábuas do Atlas: uma por efeito, e a dupla
for i,(k,mo,c) in enumerate((('rar','estrela','#ffd24a'),('pk','presas','#ff6a4a'),('rr','cornos','#ffe45a'),('xp','papel','#6aa0ff'),('ouro','coroa','#ffc020'),('orbe','pedra','#e8b060'),('mapa','chave','#c8b070'),('boss','caveira','#ff8a30'),('fenda','olho','#b050ff'),('ritual','fogo','#ff4040'),('delirio','mao','#d0dcff'),('abismo','tentaculo','#50ff50'),('essencia','gelo','#60d0ff'),('exped','roda','#40a0ff'),('cofre','serpente','#ffc830'))):
    for b in(0,1):m(('t2_' if b else 't_')+k,'coisa',(18,MO[mo],b,0,0,0,0,0,0,i*3),(-.32,.12,(-.05,.05)[b],1),c=c,c2=c,PEDRA=mix([.17,.16,.16],norm(hx(c),.12),.3),JADE=norm(hx(c),.2),PENA=norm(hx(c),.4),seed=i)
# menus
P=(0,0,0)
m('g_tHero','orbe',(29,)) if 0 else None
m('g_tLupa','coisa',(12,),(-.2,.1,0,1),c='#ffb040',c2='#a8d0ff',luz=False);m('g_tVisto','coisa',(13,),(-.2,.1,0,1),c='#ffb040',luz=False,CERA=[.02,.12,.035]);m('g_tLista','coisa',(14,1),(-.32,.16,-.10,1),c='#ffb040',luz=False);m('g_tGrade','coisa',(15,),(-.2,.14,0,1),c='#ff9a30',c2=SAF,luz=False,GEMA=g(RUB,1),JADE=[.03,.25,.08]);m('g_tSoma','coisa',(16,),(-.2,.14,0,1),c=RUB,luz=False);m('g_tCad','coisa',(17,),(-.3,.12,0,1),c='#ffb040',luz=False)
# encaixes: aro e garras (camada de cima), um par por tipo de runa, e o vazio
for i,(c,x) in enumerate((('#ffb040',{}),('#8fe0ff',dict(PEDRA=[.13,.13,.17])),('#ffe9a0',{}),('#ff3048',dict(FERRO=[.16,.05,.07])),('#ffb040',dict(COURO=[.16,.07,.035])),('#ffb040',dict(PEDRA=[.10,.085,.075])))):
    m('so_'+str(i),'coisa',(19,i,0),(0,0,0,1),c=c,luz=False,seed=i,**x)
    if i<5:m('so_g'+str(i),'coisa',(19,i,1),(0,0,0,1),c=c,luz=False,seed=i,**x)
# encaixes das Joias na árvore: por ativar, vazio, Joia, Único e Joia do Tempo (js_g = garras, a camada de cima)
for i,(c,x) in enumerate((('#8a7a6a',{}),('#c8a0ff',{}),('#ffd060',{}),('#ff7a28',{}),('#ff8ae0',dict(ESCURO=[.10,.05,.12])))):
    m('js_'+str(i),'coisa',(20,i,0),(0,0,0,1),c=c,luz=False,seed=i,**x)
    if i>1:m('js_g'+str(i),'coisa',(20,i,1),(0,0,0,1),c=c,luz=False,seed=i,**x)
# o botão do Grupo
m('mgrupo','coisa',(21,),(-.10,.08,0,1),c='#4ac8ff',luz=False)
# medalhões: um por símbolo e cor da árvore
import cv2,os
os.makedirs('simb',exist_ok=True)
def simb(n):
    r=[x for x in J['sg'][n].split('|')];a=np.array([[c=='#' for c in x.ljust(max(map(len,r)),'.')] for x in r],np.uint8);h,w=a.shape;k=48//max(h,w);b=np.kron(a,np.ones((k,k),np.uint8));o=np.zeros((64,64),np.uint8);y,x=(64-b.shape[0])//2,(64-b.shape[1])//2;o[y:y+b.shape[0],x:x+b.shape[1]]=b
    big=cv2.resize(o*255,(256,256),interpolation=cv2.INTER_NEAREST);big=cv2.GaussianBlur(big,(0,0),8);big=(big>118).astype(np.uint8);d=cv2.distanceTransform(1-big,cv2.DIST_L2,5)-cv2.distanceTransform(big,cv2.DIST_L2,5);d=cv2.resize(d,(64,64),interpolation=cv2.INTER_AREA)/128;d.astype(np.float32).tofile(f'simb/{n}.f32')
ME={'comet':'#a090ff','spark':'#ffd860','fire':'#ff6a20','shard':'#50b8ff','bolt':'#ffd030','skull':'#a050ff','snipe':'#ffb040','heart':'#f02838','shield':'#c0ccd8','mana':'#3a78ff','wind':'#70e8b0','swords':'#e0a860','arrow':'#a8d860','slash':'#ff8a50','cry':'#ffb040','curse':'#c060ff','nova':'#60c8ff','spear':'#c8d0d8','paw':'#d8a060','trap':'#e08040','mask':'#b080ff','volcano':'#ff6a20','orb':'#b070ff','quake':'#c8a070','multi':'#a8d860','clava':'#d0b080','bell':'#ffd060','spin':'#e0e0f0','claw':'#d8a060','leap':'#ffb060','wall':'#ff8030','arc':'#ffe060'}
for n,c in ME.items():
    simb(n);d=dict(tm(7));d[LUZ]=[*[x*.8 for x in g(c)[:3]],1];d[GEMA2]=g(c,1);p('s_'+n,'medalha',(0,0),(-.22,.12,0,1),d,(),None,f'simb/{n}.f32')
MAT=[x.split('|')[0] for x in L]
# catalisadores: frasquinho facetado com o símbolo do que reforça
for i,(c,mo) in enumerate((('#ff6a5a','coracao'),('#c0dcff','gelo'),('#b0a890','pedra'),('#d8843a','presas'),('#ffd84a','raio'),('#b45aff','tentaculo'),('#6a8aff','estrela'),('#7ae08a','mao'))):p('m_cat'+c[1:],'frasco',([6,2,0,5,4,7,1,3][i],[3,0,2,1][i%4],[1,4,0,5][i%4],MO[mo]),(.24-.12*(i%4),.16,.10*((i%3)-1),1),{**fm(c,1,[BR,PR,FE,OU][i%4]),LUZ:g(c,1)},(),(0,-.35,0,*hx(c),.2),seed=40+i)
