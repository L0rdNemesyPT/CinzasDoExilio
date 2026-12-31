/* Medalhões da árvore de passivas (v_…). Só há em ilustrado: python3 testes/arte/arvore_i.py ../..
   Um por tipo de bónus nos notáveis (v_<tipo>), um próprio em cada Fundamental (v_k<n>) e o emblema de cada classe (v_c_<classe>). O desenho fica dentro de um círculo de raio 88. */
const VV=(k,b,f)=>{I['v_'+k]=[b,f]},hal=(rp,r=84,k=.8,w=14)=>p=>p.ene(x=>E.bola(x,0,0,r,.8),rp,{w,k}),fg=(...L)=>p=>solf(p,...L),jt=(...L)=>p=>L.forEach(f=>f(p)),es=(rp,n=16)=>p=>p.fagulha(rp,n,0,0,84),et=(rp,f,o={})=>p=>p.ene(x=>f(x,p),rp,o);
const cham=(x,L)=>L.forEach(([a,b,h,w])=>E.chama(x,a,b,h,w)),setaR=(r,h=170,a=0,b=0)=>x=>T(x,a,b,r,1,x=>FIG(x,'F_flecha',h));
VV('fogo','fogo',jt(et('fogo',x=>cham(x,[[0,66,140,42],[-34,62,92,24],[34,62,100,24]]),{w:16}),es('fogo',26)));
VV('gelo','gelo',jt(hal('gelo'),fg(fig('F_cristais',0,8,0,164)),es('gelo')));
VV('raio','raio',jt(hal('raio',70,.6),et('raio',(x,p)=>{E.raio(x,p,-10,-92,14,88,10,20,6);E.raio(x,p,10,-20,76,40,5,14,2);E.raio(x,p,-6,0,-74,44,5,14,2)},{b:1})));
VV('caos','caos',jt(et('caos',x=>E.espiral(x,80,1.3,9,1,3),{w:9}),fg(fig('F_caveiraz',0,4,0,104))));
VV('veneno','toxi',jt(hal('toxi'),fg(fig('W_fm3x',0,0,0,156)),es('toxi')));
VV('sangra','sang',jt(et('sang',x=>{for(const a of[-26,0,26])T(x,a,0,.5,1,x=>pa(x,'M-3 -80Q12 0 -2 80Q-14 0 -3 -80Z'))},{w:4,b:1}),p=>p.sol(x=>{T(x,-26,40,0,.34,x=>O.gota(x,'#d01c30'));T(x,26,30,0,.46,x=>O.gota(x,'#d01c30'))},{met:1})));
VV('olho','ouro',jt(hal('ouro',70,.7),fg(fig('F_olho',0,0,0,160))));
VV('critm','sang',jt(hal('sang'),fg(fig('F_caveira',0,14,0,132),fig('W_adaga3',6,-14,Math.PI+.1,140)),et('ouro',x=>E.bola(x,2,-22,20,1),{b:1})));
VV('flecha','ouro',jt(et('ouro',x=>E.cauda(x,50,-50,-80,80,30,.9),{w:8}),fg(setaR(.785,196))));
VV('flechas','verde',jt(hal('toxi',70,.5),p=>p.sol(x=>{for(const a of[-.42,.42,0])T(x,0,70,a,1,x=>T(x,0,-76,0,1,x=>FIG(x,'F_flecha',158)))},{met:1})));
VV('espadas','aco',jt(hal('aco',76,.6),fg(fig('W_espada3',0,4,-.72,176),fig('W_espada4',0,4,.72,176)),et('ouro',x=>E.bola(x,0,2,18,1),{b:1})));
VV('punho','terra',jt(hal('fogo',80,.7),fg(fig('F_manopla',0,8,0,164))));
VV('martelo','terra',jt(et('ouro',x=>E.corte(x,84,-2.7,0,.34),{w:6}),fg(fig('W_martelo4',0,4,.5,182))));
VV('rapido','aco',jt(et('vent',x=>{for(const y of[-34,-12,12,34])li(x,[[-88,y+18],[10,y*.5]],5)},{b:3}),fg(fig('W_adaga1',14,-8,.95,150))));
VV('livro','somb',jt(hal('somb'),fg(fig('livro',0,2,.12,150)),es('somb',20)));
VV('voz','somb',jt(et('somb',x=>{for(const r of[40,60,80]){x.beginPath();x.arc(-24,0,r,-.8,.8);x.lineWidth=8;x.stroke()}},{w:5}),fg(fig('F_sorriso',-22,2,0,144))));
VV('barreira','gelo',jt(et('gelo',x=>{E.anel(x,78,8);E.bola(x,0,0,78,.7)},{w:8}),fg(fig('W_foc3',0,2,0,150))));
VV('mana','gelo',jt(hal('gelo',80,.6),fg(fig('W_fm3',0,0,0,160))));
VV('coracao','sang',jt(hal('sang'),fg(fig('F_coracao',0,0,0,164))));
VV('regen','toxi',jt(et('toxi',x=>E.espiral(x,80,1.2,8,1,2),{w:8}),fg(fig('F_coracao',0,0,0,132)),et('toxi',x=>{for(let i=0;i<7;i++)E.bola(x,Math.cos(i*.9)*62,Math.sin(i*.9)*62,10,1)},{b:1})));
VV('presas','sang',jt(hal('sang',84,.8),fg(fig('F_morcego',0,0,0,184)),es('sang')));
VV('armadura','aco',jt(hal('aco',70,.5),fg(fig('W_pear4',0,4,0,168))));
VV('escudo','aco',jt(hal('ouro',76,.6),fg(fig('W_esc3',0,2,0,172))));
VV('pedra','terra',jt(hal('fogo',76,.6),fg(fig('F_golem',0,2,0,172))));
VV('elmo','aco',jt(hal('ouro',76,.5),fg(fig('W_elar7',0,2,0,166))));
VV('vento','vent',jt(et('vent',x=>{for(const[y,a,w]of[[-40,30,7],[-10,50,10],[22,36,8]]){x.beginPath();x.moveTo(-88,y+10);x.bezierCurveTo(-40,y-14,0,y+16,a,y-4);x.lineWidth=w;x.stroke()}},{w:5,b:3}),fg(fig('F_corre',6,2,.06,170))));
VV('botas','vent',jt(hal('vent',76,.6),fg(fig('W_boar5',0,2,0,160)),et('vent',x=>{x.beginPath();x.ellipse(0,74,60,10,0,0,7);x.lineWidth=5;x.stroke()},{w:4})));
VV('onda','terra',jt(et('fogo',x=>{for(const[r,w]of[[34,9],[58,7],[82,5]]){x.beginPath();x.ellipse(0,36,r,r*.42,0,0,7);x.lineWidth=w;x.stroke()}E.bola(x,0,30,40,.9)},{w:8}),fg(fig('W_martelo1',0,-22,Math.PI,128))));
VV('quebra','terra',jt(hal('ouro',70,.6),fg(fig('W_esc2',0,4,0,160)),p=>p.sol(x=>po(x,[[-4,-80],[14,-30],[-8,-2],[16,34],[0,84],[-12,36],[-28,4],[-14,-32]],'#120a08')),et('ouro',x=>E.bola(x,-4,-4,26,1),{b:1})));
VV('lacaio','osso',jt(hal('vent',84,.6),fg(fig('F_caveiraz',-38,18,-.1,92),fig('F_caveiraz',38,18,.1,92),fig('F_caveiraz',0,-8,0,126))));
VV('totem','terra',jt(hal('fogo',80,.7),fg(fig('F_totem',0,0,0,176))));
VV('espirito','somb',jt(et('vent',x=>{E.bola(x,0,0,80,.6);E.espiral(x,80,1,4)},{w:12}),fg(fig('F_veado',0,6,0,170))));
VV('tempo','ouro',jt(hal('somb',80,.7),fg(fig('F_ampulheta',0,0,.1,162))));
VV('combo','raio',p=>{const L=[[0,-46,'fogo'],[-44,30,'gelo'],[44,30,'raio']];p.ene(x=>{E.raio(x,p,0,-46,-44,30,6,10,2);E.raio(x,p,-44,30,44,30,6,10,2);E.raio(x,p,44,30,0,-46,6,10,2)},'ouro',{b:1});for(const[a,b,r]of L)p.ene(x=>E.bola(x,a,b,34,1),r,{w:9})});
VV('gatilho','ouro',jt(hal('raio',70,.7),fg(fig('Q_roda3_ouro',0,0,0,176)),et('raio',(x,p)=>{for(let i=0;i<6;i++)E.raio(x,p,0,0,Math.cos(i*1.05)*50,Math.sin(i*1.05)*50,5,9,1);E.bola(x,0,0,26,1)},{b:1})));
VV('cargas','ouro',p=>{hal('fogo',70,.5)(p);p.sol(x=>{for(const[a,b,c]of[[-36,20,'#6ac84a'],[36,20,'#4a86e8'],[0,-34,'#f08030']])T(x,a,b+38,0,1,x=>O.cristal(x,80,20,c))},{met:1});p.ene(x=>{for(const[a,b]of[[-36,20],[36,20],[0,-34]])E.bola(x,a,b,16,.7)},'ouro',{b:1})});
VV('gemas','gelo',jt(hal('caos',80,.7),fg(fig('Q_hex_ouro',0,0,0,180)),p=>p.sol(x=>T(x,0,48,0,1,x=>O.cristal(x,96,26,'#7ad4ff')),{met:1}),et('gelo',x=>E.bola(x,0,0,30,.7),{b:2})));
VV('triade','fogo',p=>{p.ene(x=>cham(x,[[0,14,92,28]]),'fogo',{w:11});p.sol(x=>{for(const r of[-.5,0,.5])T(x,-40+r*22,66,r,1,x=>O.cristal(x,64-Math.abs(r)*20,12,'#8ad8ff'))},{met:1});p.ene(x=>{E.raio(x,p,50,0,36,76,7,12,3);E.bola(x,44,38,24,.6)},'raio',{b:1})});
VV('penetra','caos',jt(et('caos',x=>{x.beginPath();x.arc(6,0,54,-1.3,1.3);x.lineWidth=12;x.stroke()},{w:4}),fg(setaR(HP,180,-4,0)),et('caos',x=>E.bola(x,66,0,24,1),{b:1})));
VV('dano','fogo',jt(et('fogo',x=>cham(x,[[0,50,120,34]]),{w:13}),fg(fig('W_espada5',0,0,.4,184))));
VV('for','sang',jt(hal('sang',70,.6),fg(fig('W_machadao3',0,0,.45,176))));VV('des','verde',jt(hal('toxi',70,.5),fg(fig('W_arco4',0,0,.4,180))));VV('int','gelo',jt(hal('somb',70,.7),fg(fig('W_cajado3',0,0,.4,184))));
/* Fundamentais, pela ordem em que aparecem na árvore */
const VK=[
 jt(et('fogo',x=>{E.bola(x,0,0,86,.9);cham(x,[[-46,60,120,24],[46,60,120,24],[0,30,120,34]])},{w:16}),fg(fig('F_demonio',0,4,0,148))),
 jt(et('sang',x=>E.espiral(x,84,1.2,8,1,3),{w:10}),fg(fig('F_calice',0,4,0,160)),et('sang',x=>E.chama(x,0,-48,44,18),{w:8})),
 jt(hal('aco',84,.6),fg(fig('W_pear4',0,16,0,140),fig('W_elar7',0,-46,0,76))),
 jt(hal('ouro',84,.7),fg(fig('F_manopla',-6,20,.3,140),fig('W_espada3',28,-18,.5,170))),
 jt(et('vent',x=>E.espiral(x,86,1.3,8,1,3),{w:8}),fg(fig('F_corre',0,0,-.3,168))),
 jt(et('vent',x=>{E.cauda(x,60,-20,-70,30,26,.9);E.cauda(x,60,16,-70,66,26,.9)},{w:8}),fg(setaR(1.2,186,0,-20),setaR(1.2,186,0,26))),
 jt(hal('toxi',88,.9,18),fg(fig('F_serpente',0,2,0,170)),es('toxi',22)),
 jt(et('caos',x=>{E.anel(x,80,9);E.bola(x,0,0,80,.8)},{w:10}),fg(fig('W_esc4',0,0,0,140)),et('caos',x=>E.bola(x,0,0,30,1),{w:5})),
 jt(et('ouro',x=>{E.anel(x,80,4);for(let i=0;i<4;i++)T(x,0,0,i*HP,1,x=>li(x,[[0,-94],[0,-60]],6));E.bola(x,0,0,60,.8)},{w:3}),fg(fig('F_olho',0,0,0,150))),
 jt(et('caos',x=>E.bola(x,0,0,88,.9),{w:16}),fg(fig('F_caveiraz',0,12,0,140),fig('F_coroa',0,-52,0,92))),
 jt(et('gelo',x=>{E.espiral(x,86,1.2,8,1,3);E.bola(x,0,-6,60,.9)},{w:8}),fg(fig('F_caveira',0,2,0,128)),et('gelo',x=>E.bola(x,0,-30,34,1),{w:6})),
 jt(hal('ouro',84,.6),fg(fig('F_golem',0,0,0,156)),et('ouro',x=>E.anel(x,80,6),{w:3})),
 jt(hal('fogo',84,.8),fg(fig('F_manopla',0,18,0,140)),p=>p.sol(x=>{for(const a of[-44,0,44])T(x,a,-36+Math.abs(a)*.3,0,1,x=>O.cristal(x,46,11,'#ff8a3a'))},{met:1})),
 jt(et('ouro',x=>{li(x,[[-84,84],[84,-84]],14);E.bola(x,0,0,54,.8)},{w:4,b:3}),fg(fig('W_espada7',0,0,.785,196))),
 jt(et('fogo',x=>cham(x,[[-44,70,110,22],[44,70,110,22]]),{w:12}),fg(fig('F_totem',0,-2,0,178))),
 jt(et('vent',x=>{for(const s of[-1,1])for(let i=0;i<4;i++)T(x,s*20,20,s*(.7+i*.28),1,x=>pa(x,'M-6 0Q-10 -44 0 -86Q10 -44 6 0Z'))},{w:4,b:1}),fg(fig('F_coracao',0,8,0,126))),
 jt(et('ouro',x=>{E.anel(x,76,5);E.anel(x,48,4)},{w:2}),fg(fig('W_besta3',0,0,.785,176)),et('ouro',x=>E.bola(x,46,-46,24,1),{b:1})),
 jt(et('sang',x=>{for(const a of[-34,0,34])T(x,a,0,.3,1,x=>pa(x,'M-5 -88Q16 0 -4 88Q-20 0 -5 -88Z'))},{w:4,b:1,k:1.1}),fg(fig('F_garra',0,14,0,150))),
 jt(et('raio',(x,p)=>{for(let i=0;i<8;i++)E.raio(x,p,0,-10,Math.cos(i*.785)*88,Math.sin(i*.785)*88,5,14,2)},{b:1}),fg(fig('F_caveira',0,0,0,130)),et('raio',x=>E.bola(x,0,-34,36,1),{w:5})),
 jt(hal('vent',86,.8),fg(fig('F_maosso',-46,24,-.4,124),fig('F_maosso',46,24,.4,124),fig('F_caveiraz',0,-4,0,116),fig('F_coroa',0,-56,0,76))),
 p=>{p.ene(x=>{E.corte(x,84,-2.4,-.4,.4)},'fogo',{w:9});p.ene(x=>E.corte(x,84,-.3,1.7,.4),'gelo',{w:9});p.ene(x=>E.corte(x,84,1.8,3.8,.4),'raio',{w:7});solf(p,fig('F_correi',0,0,0,130))},
 jt(et('ouro',x=>E.espiral(x,86,1,6,1,2),{w:6}),fg(fig('F_calice',0,8,0,150)),et('raio',x=>{E.bola(x,0,-44,30,1);E.chama(x,0,-40,50,18)},{w:8})),
 jt(hal('caos',84,.7),fg(fig('Q_hex_ouro',0,0,0,184)),p=>p.sol(x=>{for(const[a,b,c]of[[0,-6,'#ff7a5a'],[-30,44,'#6ad86a'],[30,44,'#5a9aff']])T(x,a,b,0,1,x=>O.cristal(x,50,15,c))},{met:1})),
 jt(et('gelo',x=>{E.anel(x,80,10);E.anel(x,62,4);E.bola(x,0,0,80,.8)},{w:7}),fg(fig('W_esc4',0,0,0,136)),et('gelo',x=>E.espiral(x,56,1,5),{b:2}))];
VK.forEach((f,i)=>VV('k'+i,['fogo','sang','aco','ouro','vent','verde','toxi','caos','ouro','caos','gelo','terra','fogo','ouro','terra','vent','ouro','sang','raio','osso','raio','ouro','caos','gelo'][i],f));
/* classes */
const VC={guerreiro:['sang',jt(hal('sang',84,.7),fg(fig('W_martelo4',0,0,-.6,180),fig('W_esc3',6,12,0,118)))],arqueira:['verde',jt(hal('toxi',84,.6),fg(fig('W_arco4',0,0,.5,184),setaR(.95,170)))],feiticeira:['gelo',jt(hal('gelo',84,.8),fg(fig('W_cajado3',0,0,.35,190)),et('raio',x=>E.bola(x,28,-56,28,.8),{w:6}))],mercenario:['ouro',jt(hal('ouro',84,.6),fg(fig('W_besta3',0,0,.4,180)))],monge:['vent',jt(et('vent',x=>E.espiral(x,86,1.2,7),{w:7}),fg(fig('F_punho',0,8,0,160)))],bruxa:['caos',jt(hal('caos',86,.9),fg(fig('F_caveiraz',0,0,0,156)))],duelista:['sang',jt(hal('fogo',84,.6),fg(fig('W_espada3',0,4,-.72,180),fig('W_espada1',0,4,.72,180)))],cacadora:['vent',jt(hal('vent',84,.6),fg(fig('W_lanca3',0,0,.6,194),fig('F_falcao',0,10,0,120)))],sombra:['somb',jt(hal('somb',86,.9),fg(fig('F_mascara',0,-4,0,146),fig('W_adaga3',-22,40,.8,110),fig('W_adaga3',22,40,-.8,110)))],druida:['terra',jt(hal('toxi',84,.6),fg(fig('F_urso',0,4,0,172)))]};
for(const k in VC)VV('c_'+k,...VC[k]);
