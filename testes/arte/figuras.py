# figuras dos ícones das habilidades (figuras.h). nome|fig|Q|Ya Pi Ro Zo|cores|...
A,F,B,O,P,C,C2,PN,M,OS,PE,PA,ES,G,G2,LQ,LZ,CT,CE,FO,PNA,JA=range(22)
def g(h,e=-1):
    h=h.lstrip('#');return [((int(h[i:i+2],16)/255)**2.2) for i in(0,2,4)]+[e]
L=[]
def f(n,q,v,v2=0,cam=(0,.08,0),cor={},z=1):
    c=';'.join(f'{m} '+' '.join(f'{x:.4f}' for x in g(*(h if isinstance(h,tuple) else (h,)))) for m,h in cor.items())
    L.append(f'{n}|fig|{q} {v}|{cam[0]} {cam[1]} {cam[2]} {z}|{c}|||')
f('F_caveira',0,2,cam=(-.38,.10,.06),cor={OS:'#c9b893'});f('F_caveiraz',0,1,cam=(.0,.06,0),cor={OS:'#c9b893',LZ:('#ff7a20',1.6)})
f('F_lobo',1,0,cam=(-.62,.06,.05),cor={PNA:'#6f7680',LZ:('#ffc23a',1.8),CE:'#7a2228'});f('F_urso',2,0,cam=(-.50,.05,.04),cor={PNA:'#6b472c',LZ:('#ffa02a',1.6),CE:'#7a2228'})
f('F_pata',3,0,cam=(-.35,.05,.25),cor={PNA:'#63422a',OS:'#d8c8a0'});f('F_mao',4,0,cam=(.15,.05,-.06),cor={CT:'#b98a68',C:'#4a3024'});f('F_garra',4,2,cam=(-.35,.10,.10),cor={CT:'#8f9478',C:'#3a2a2a'});f('F_maosso',4,1,cam=(.2,.05,-.1),cor={OS:'#c4b48e'})
f('F_punho',5,0,cam=(-.42,.12,.10),cor={CT:'#b98a68',C:'#7a2a20'});f('F_manopla',5,1,cam=(-.42,.12,.10),cor={})
f('F_falcao',6,0,cam=(-.18,.05,.06),cor={PNA:'#5e3e26',LZ:('#ffb52a',1.2)});f('F_coracao',7,0,cam=(-.15,.0,.05),cor={CE:'#8a1a1e',C:'#6a1c20',C2:'#2c3450'})
f('F_sino',8,0,cam=(-.35,-.10,.12));f('F_mascara',9,0,cam=(-.45,.05,.08),cor={LZ:('#a88aff',1.5)});f('F_corvo',9,1,cam=(-.70,.05,.04),cor={LZ:('#9af05a',1.5),C:'#3c3028',C2:'#241c18'});f('F_sorriso',9,2,cam=(.40,.05,-.08),cor={LZ:('#ff5a5a',1.4)})
f('F_armadilha',10,0,cam=(-.30,.28,.04));f('F_granada',11,0,cam=(-.35,.18,.10),cor={LZ:('#ffb040',2.4)});f('F_olho',12,0,cam=(-.20,.0,0),cor={G2:('#3a90e0',.6),C:'#5a3a34'})
for i,n in enumerate(('F_flecha','F_flechaf','F_flechal')):f(n,13,i,cam=(.5,.0,0))
f('F_ossol',14,0,cam=(.2,0,0),cor={OS:'#cdbf9a'})
for i in range(3):f(f'F_pedra{i}',15,i+1,cam=(.4*i,.35,.2*i),cor={PE:'#6d665e'})
f('F_cristal',16,0,cam=(.25,.08,0),cor={G2:('#7fc8ee',.35)});f('F_cristais',16,1,cam=(.15,.14,0),cor={G2:('#7fc8ee',.35)})
f('F_corrente',17,0,cam=(.3,.05,.0));f('F_dragao',18,0,cam=(-.38,.08,0),cor={JA:'#3d5a3c',LZ:('#ffb52a',1.8),CE:'#8a2a2a'});f('F_veado',19,0,cam=(-.42,.03,0),cor={PNA:'#6e4c30',LZ:('#8affc0',1.2)})
f('F_serpente',20,0,cam=(-.25,.05,0),cor={JA:'#4a6a2c',LZ:('#ffd23a',1.6),CE:'#a02a2a'});f('F_aranha',21,0,cam=(.0,.10,.12),cor={C2:'#2c2430',LZ:('#a03aff',1.4)});f('F_calice',22,0,cam=(.1,.22,.05),cor={LQ:('#a01018',.5),G:'#b01828'})
f('F_totem',23,0,cam=(-.40,.08,0),cor={LZ:('#ff9a2a',1.8),M:'#6a4a30'});f('F_morcego',24,0,cam=(-.15,.0,.05),cor={C2:'#3a2c34',C:'#5a2f3a',LZ:('#ff4a3a',1.6)});f('F_ampulheta',25,0,cam=(.3,.10,.10))

f('F_corre',26,0,cam=(-.22,.05,0),cor={PN:'#4a3a2e',LZ:('#ffd08a',1.4),C:'#4a3626',C2:'#2e2620'});f('F_correi',26,1,cam=(-.22,.05,0),cor={PN:'#38364a',LZ:('#c0b0ff',1.6),C:'#3a3440',C2:'#26222c'})
for n,c in dict(azul='#4aa4ea',verde='#6aa82a',rubra='#d0202c',negra='#5a2a8a').items():f('F_gota_'+n,27,0,cam=(0,0,0),cor={LQ:(c,.9)})
f('F_demonio',28,0,cam=(-.34,.04,.05),cor={CE:'#6e1c1a',C2:'#2a2020',LZ:('#ffc23a',2.0)});f('F_sombra',28,0,cam=(.34,.04,-.05),cor={CE:'#3a2c52',C2:'#1c1826',LZ:('#d89aff',2.0)});f('F_golem',29,0,cam=(-.40,.06,.03),cor={PE:'#6a5248',LZ:('#ff7a2a',2.0)});f('F_coroa',36,0,cam=(.15,.22,0),cor={G:'#a81828'})
# marcos do Atlas
f('S_torre',50,0,cam=(-.35,.12,0),cor={PE:'#7a7264',C2:'#3a2c30',LZ:('#ffc860',2)})
f('S_castelo',51,0,cam=(-.50,.16,0),cor={PE:'#7c776e',C2:'#3c3040',LZ:('#ffc860',2)});f('S_casteloc',51,1,cam=(-.50,.16,0),cor={PE:'#4c4240',F:'#2a2222',LZ:('#ff8a3a',2.4)});f('S_castelos',51,1,cam=(-.50,.16,0),cor={PE:'#5a3036',F:'#2a1218',LZ:('#ff4a5a',2.4)})
f('S_carvalho',52,0,cam=(-.3,.08,0),cor={FO:'#4a6a2a',M:'#5a4028'});f('S_morta',52,1,cam=(-.3,.08,0),cor={M:'#4a4038'});f('S_viva',52,2,cam=(-.3,.08,0),cor={M:'#5a4a30',LZ:('#6ad87a',1.4)})
f('S_pinheiro',53,0,cam=(-.3,.10,0),cor={FO:'#2c4a3a',CE:'#d8e4ec',M:'#4a3426'});f('S_palmeira',54,0,cam=(-.25,.10,0),cor={FO:'#4a7a34',M:'#7a5a38',PA:'#c8a86a'});f('S_cacto',55,0,cam=(-.3,.08,0),cor={FO:'#4a7040',PA:'#c09a58',PN:'#c83a5a'})
f('S_obelisco',56,0,cam=(-.55,.16,0),cor={PA:'#b89a62',LZ:('#6ad0ff',1.8)});f('S_caixao',57,0,cam=(-.40,.14,0),cor={PE:'#7e786c',LZ:('#7affc0',1.8)});f('S_picareta',58,0,cam=(-.15,.08,0),cor={})
f('S_fonte',59,0,cam=(0,.42,0),cor={PE:'#a89878',LQ:('#2a7aa0',.5),LZ:('#a8e4ff',.9)});f('S_ancora',60,0,cam=(-.35,.05,.10),cor={});f('S_barco',61,0,cam=(-.42,.10,0),cor={PN:'#b8ab90',M:'#5a3c26',LZ:('#ffc860',2)})
f('S_idolo',62,0,cam=(-.42,.08,0),cor={PE:'#6a7058',LZ:('#ffb03a',2),PNA:'#b8402a'});f('S_grade',63,0,cam=(-.25,.05,0),cor={PE:'#666a5c',LQ:('#5a9a1a',.8)});f('S_trono',64,0,cam=(-.45,.12,0),cor={PN:'#7a1a20',LZ:('#ff6a2a',2)})
f('S_lampiao',65,0,cam=(-.3,.12,.05),cor={LZ:('#ffb84a',2.6),CE:'#c8b890'});f('S_catedral',66,0,cam=(-.38,.10,0),cor={PE:'#847a78',C2:'#383040',LZ:('#ffb060',2)});f('S_espelho',67,0,cam=(-.30,.04,.04),cor={G2:('#8ab8ff',.4)})
f('S_farol',68,0,cam=(-.3,.10,0),cor={PN:'#8a3028',PA:'#c8c0ac',LZ:('#ffe08a',2.8),PE:'#5c5a54'});f('S_tenda',69,0,cam=(-.32,.14,0),cor={PN:'#8a2c2a',PA:'#c0a878',LZ:('#ffc05a',2.4)});f('S_fogueira',70,0,cam=(0,.28,0),cor={LZ:('#ff8a2a',2.0),PE:'#6a645c'})
f('S_asas',71,0,cam=(0,.04,0),cor={PNA:'#cfd2d8'});f('S_rosa',72,0,cam=(0,.04,0),cor={PN:'#a01a30',FO:'#3a6a30'})
# molduras, uma por elemento (a luz das runas)
LUZES=dict(fogo='#ff8a2a',gelo='#7fd0f0',raio='#b8b4ff',caos='#b06ae0',toxi='#9ad048',sang='#e04038',vent='#6fd8b4',ouro='#f0c050',aco='#c8d8e8',somb='#8478d8',osso='#e8d8a8')
# molduras da árvore de passivas em três estados: por alcançar, ao alcance, ativa
for t,n in enumerate(('peq','not','fun','ini','pas')):
    f(f'N_{n}0',40,t,cam=(0,0,0),cor={F:'#1f1c1e',B:'#3a3432',O:'#454042',G:'#1c1518',LZ:('#4a4448',0)})
    f(f'N_{n}1',40,t,cam=(0,0,0),cor={F:'#2e2824',B:'#8a5a30',O:'#a8743c',G:('#6a3a1c',.1),LZ:('#c08040',.4)})
    f(f'N_{n}2',40,t,cam=(0,0,0),cor={F:'#4a3418',B:'#d09a3c',O:'#e8b84a',G:('#ff9a24',1.6),LZ:('#ffd45a',2.2)})
# lidas da figura para as armas viradas para cima (sem inclinação), tiradas das peças do jogo
for q,n in((30,'aro'),(31,'hex'),(32,'astro'),(33,'roda3'),(34,'quadro'),(35,'espinhos')):
    for e,c in LUZES.items():f(f'Q_{n}_{e}',q,0,cam=(0,.0,0),cor={LZ:(c,1.7),PE:'#5a544c'})
import pecas
P={l.split('|')[0]:l.split('|') for l in pecas.L}
def pe(n,cam=None,q=None,novo=None):
    a=list(P[n]);y,pi,ro,z=map(float,a[3].split());y,pi,ro=cam if cam else (y*.6,pi,0);a[3]=f'{y} {pi} {ro} 1'
    if q:
        w=a[2].split();
        for i,v in q.items():w[i]=str(v)
        a[2]=' '.join(w)
    a[0]=novo or 'W_'+n;L.append('|'.join(a))
for i in range(1,8):pe(f'espada{i}');pe(f'adaga{i}');pe(f'lanca{i}')
for i in range(8):pe(f'maca{i}');pe(f'martelo{i}');pe(f'besta{i}',(.12,.25,0))
for i in range(8):pe(f'arco{i}',(.25,0,0),{1:0});pe(f'esc{i}',(-.30,.05,0))
for n in('machadao','cajado','varinha','bordao','talisma'):
    for i in(1,3,5,7):pe(f'{n}{i}')

# molduras da barra de combate: H_*
for i,n in enumerate(('H_vida','H_mana')):f(n,80,i,cam=(0,.0,0),cor={G2:('#3a90ff',.8)})
for i,n in enumerate(('H_casa','H_casae')):f(n,81,i,cam=(0,0,0),cor={G:('#d02a2a',.5)})
for i,n in enumerate(('H_chefe','H_raro')):f(n,82,i,cam=(0,0,0),cor={LZ:('#ff5a2a',1.8)})
for i,n in enumerate(('H_barra','H_barrac','H_mapa','H_cartao')):f(n,83,i,cam=(0,0,0),cor={G:('#d02a2a',.5)})
for i in range(6):f(f'H_arco{i}',84,i,cam=(0,0,0),cor={G:('#d02a2a' if i in(0,3) else '#d08a2a' if i==2 else '#8a2ad0',.5),G2:('#3a90ff',.8),LZ:('#7ab8ff',1.8)})
f('H_faixa',85,0,cam=(0,0,0),cor={G:('#e08a2a',.6)})
f('H_ariete',86,0,cam=(-.72,.24,0),cor={PN:'#22407a',LZ:('#ff8a30',1.4)})
for i in range(3):f(f'H_medal{i}',87,i,cam=(0,0,0),cor={G:('#d02a2a',.6)})
for n in('elev1','elev4','elev5','elev6','elar3','elar6','elar7','eles3','eles6','luar3','luar5','luev3','boar3','boar5','boev3','foc3','foc5','fv3','fv6','fm3','el_enxofre1','el_mercurio1','pear4','pees4','cin3'):
    if n in P:pe(n,tuple(map(float,P[n][3].split()[:3])))

if 'W_fm3' in [l.split('|')[0] for l in L]:
    a=[l for l in L if l.startswith('W_fm3|')][0].split('|');a[0]='W_fm3x';a[3]=a[3].replace(' 1',' 1');v=[c for c in a[4].split(';') if c.split()[0] not in('15','13','14')];a[4]=';'.join(['15 0.22 0.55 0.03 0.9','13 0.2 0.6 0.05 .5','14 0.2 0.6 0.05 .5']+v);a[6]='0.000 -0.350 0.000 0.2 0.6 0.05 0.22';L.append('|'.join(a))
