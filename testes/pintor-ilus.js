/* Ícones que no conjunto ilustrado levam uma figura própria (testes/arte/figuras.py) em vez das formas do pixel art. Só corre com pintor-cam.js. */
const ILU=(k,f,b)=>{I[k]=[b||I[k][0],f]},fig=(n,a=0,b=0,r=0,h=170,e=1)=>x=>T(x,a,b,r,[e,1],x=>FIG(x,n,h)),solf=(p,...L)=>p.sol(x=>L.forEach(f=>f(x)),{met:1});
const rasto=(p,rp,n=6,k=.7)=>p.ene(x=>{for(let i=0;i<n;i++)li(x,[[-104,-46+i*20],[4,-30+i*14]],5)},rp,{b:4,k,w:4});
ILU('grito',p=>{p.ene(x=>{for(let i=0;i<4;i++){x.beginPath();x.arc(-14,6,58+i*19,-.85,.85);x.lineWidth=11-i*2;x.globalAlpha=1-i*.17;x.stroke()}x.globalAlpha=1},'ouro',{w:5});solf(p,fig('W_elar3',-34,2,0,150,-1));p.fagulha('ouro',14,30,0,80)});
for(const[k,rp,n]of[['vento','vent','F_corre'],['passod','ouro','F_corre'],['passogelo','gelo','F_correi'],['passosombrio','somb','F_correi']])ILU(k,p=>{if(k==='passosombrio')p.ene(x=>{for(let i=0;i<9;i++)E.bola(x,-90+i*14,20+Math.sin(i*1.7)*34,40-i*2,.6)},'somb',{w:20});rasto(p,rp);p.ene(x=>{for(const[a,q]of[[-46,.35],[-22,.6]]){x.globalAlpha=q;E.bola(x,a+10,0,46,.7)}x.globalAlpha=1},rp,{w:12,k:.6});solf(p,fig(n,12,2,.06,184));if(k==='passogelo')p.sol(x=>{for(let i=0;i<6;i++)T(x,-80+i*30,96,(i%3-1)*.3,1,x=>O.cristal(x,34+(i%2)*16,8,'#a8e4ff'))},{met:1});p.ene(x=>{x.beginPath();x.ellipse(6,92,60,9,0,0,7);x.lineWidth=5;x.stroke()},rp,{w:5,b:2,k:.8});p.fagulha(rp,18,-20,10,90)});
ILU('oferenda',p=>{p.ene(x=>{E.bola(x,0,-24,80,.7);E.espiral(x,90,1.1,5)},'sang',{w:14});solf(p,fig('F_calice',0,14,0,164));p.ene(x=>{E.chama(x,0,-50,56,22)},'sang',{w:9});p.fagulha('sang',18,0,-30,80)});
ILU('uivo',p=>{p.ene(x=>{E.bola(x,30,-34,66,1)},'aco',{b:2,w:4,k:.8,det:.3});p.sol(x=>el(x,32,-36,46,46,'#cfd6da'),{met:.2});solf(p,fig('F_lobo',-10,18,.62,176,-1));p.ene(x=>{for(let i=0;i<3;i++){x.beginPath();x.arc(52,-44,18+i*15,-1.3,.2);x.lineWidth=4;x.stroke()}},'aco',{b:1});p.fagulha('aco',16,0,-30,96)});
ILU('bafo',p=>{p.ene(x=>{for(let i=0;i<16;i++){const t=i/15;E.bola(x,2+t*92,2+t*44,12+t*40,.6)}},'fogo',{w:20,det:.7});solf(p,fig('F_dragao',-26,2,.12,170));p.ene(x=>{for(let i=0;i<9;i++){const t=i/8;E.bola(x,44+t*50,14+t*26,9+t*20,.6)}},'fogo',{w:12});p.fagulha('fogo',22,60,40,60)});
ILU('fogodrag',p=>{p.ene(x=>{for(let i=-3;i<4;i++){const a=-.785+i*.2;E.cauda(x,-10+Math.cos(a)*112,10+Math.sin(a)*112,-20,20,30,.9)}},'fogo',{w:18});solf(p,fig('F_dragao',-30,28,-.62,176));p.fagulha('fogo',26,40,-40,80)});
ILU('tempsel',p=>{p.ene(x=>{for(const[a,b,r]of[[-62,-50,40],[-20,-66,46],[28,-62,44],[66,-46,38],[0,-42,46],[-38,-36,34],[42,-34,34]])E.bola(x,a,b,r,.8)},'aco',{w:16,k:.8,b:3});p.ene(x=>{E.raio(x,p,-46,-20,-66,92,7,15,4);E.raio(x,p,4,-14,14,98,9,17,4);E.raio(x,p,46,-20,72,88,6,14,3);E.bola(x,0,-24,46,.5);E.bola(x,14,92,30,.8)},'raio',{b:1});p.ene(x=>{for(let i=0;i<14;i++){const a=-90+i*14;li(x,[[a+8,-6+((i*31)%5)*16],[a,16+((i*31)%5)*16]],1.8)}},'vent',{b:1,k:.6})});
ILU('sentenca',p=>{p.ene(x=>{E.bola(x,0,-10,96,.8);E.corte(x,98,-2.9,-.24,.26,0,10)},'somb',{w:12});solf(p,fig('W_elev5',0,-12,0,170));p.sol(x=>el(x,-28,-12,25,41,'#06040a',.12),{met:.1});p.ene(x=>{for(const s of[-1,1])T(x,-29+s*11,-20,s*.3,1,x=>el(x,0,0,7,3))},'somb',{b:1,k:1.6});p.sol(x=>{for(const s of[-1,1])T(x,s*22,62,s*-.72,.74,O.adaga)},{met:1})});
ILU('dedo',p=>{p.ene(x=>{E.raio(x,p,-10,-30,96,-96,7,14,5);E.raio(x,p,-10,-30,100,-20,4,12,2);E.raio(x,p,-10,-30,10,-104,4,12,2);E.bola(x,-6,-34,46,.9)},'raio',{b:1});solf(p,fig('F_garra',-34,38,.62,176));p.ene(x=>{E.bola(x,2,-24,22,1)},'raio',{b:1});p.fagulha('raio',18,20,-30,80)});
ILU('luacheia',p=>{p.ene(x=>E.bola(x,0,-14,104,.9),'gelo',{w:8});p.sol(x=>{el(x,0,-14,70,70,'#d4dade');for(const[a,b,r]of[[-22,-34,12],[18,-20,9],[30,-44,6]])el(x,a,b,r,r,'#a4b0bc')},{met:.3});solf(p,fig('F_lobo',4,34,.70,136,-1));p.fagulha('aco',20,0,-20,100)});
const tote=(p,rp,ex)=>{chao(p,'#3c3028');p.ene(x=>{E.anel(x,76,5,.26,74);E.bola(x,0,60,80,.7)},rp,{w:7});ex&&ex();solf(p,fig('F_totem',0,-6,0,186))};
ILU('totguerra',p=>{tote(p,'fogo');p.ene(x=>{for(const s of[-1,1])E.chama(x,s*48,-60,40,12)},'fogo',{w:8});p.fagulha('fogo',18)});
ILU('totespinho',p=>{tote(p,'toxi',()=>p.sol(x=>{for(let i=0;i<11;i++){const a=-HP+(i-5)*.34;T(x,0,-30,a+HP,1,x=>po(x,[[-7,-26],[7,-26],[0,-92]],i%2?'#c8c49a':'#a4a878'))}},{met:.2}));p.fagulha('toxi',18)});
ILU('estandarte',p=>{chao(p,'#5a3a2a');p.ene(x=>{E.anel(x,88,7,.3,66);E.bola(x,0,40,80,.5)},'fogo',{w:8});solf(p,fig('m_flag',0,-10,0,184));p.fagulha('fogo',16)});
ILU('estampida',p=>{chao(p);p.ene(x=>{for(let i=-3;i<4;i++)li(x,[[-104,i*20-20],[0,i*13-10]],3+2*(3-Math.abs(i)))},'ouro',{b:4,k:.7});fenda(p,'fogo',[[10,54,-90,90],[10,54,-50,104],[10,54,60,100],[10,54,100,70]],7);solf(p,fig('W_boar5',12,-16,.12,150));estilh(p,16,60,98,'#9a7c58',20)});
/* auras */
ILU('a_odio',p=>{aura(p,'sang');p.ene(x=>E.bola(x,0,0,70,.7),'sang',{w:12,k:.7});solf(p,fig('F_demonio',0,0,0,178))});
ILU('a_presenca',p=>{aura(p,'caos');p.ene(x=>E.bola(x,0,0,74,.8),'caos',{w:14,k:.8});solf(p,fig('F_sombra',0,0,0,178))});
ILU('a_praga',p=>{aura(p,'toxi');p.ene(x=>E.bola(x,0,0,86,.8),'toxi',{w:18});solf(p,fig('F_corvo',0,2,0,178))});
ILU('a_lacmago',p=>{aura(p,'gelo');p.ene(x=>E.bola(x,0,0,76,.6),'gelo',{w:12});solf(p,fig('W_elev4',0,-2,0,164),fig('F_caveiraz',-9,4,0,76));p.sol(x=>{for(const s of[-1,1])T(x,s*52,76,s*.5,1,x=>O.cristal(x,48,9,'#8ad4ff'))},{met:1})});
ILU('a_lacgolem',p=>{aura(p,'sang');p.ene(x=>E.bola(x,0,0,76,.7),'fogo',{w:12,k:.7});solf(p,fig('F_golem',0,4,0,172))});
ILU('a_arquimago',p=>{aura(p,'gelo');p.sol(x=>{T(x,0,2,.62,[-1,1],x=>FIG(x,'W_cajado7',190));T(x,0,2,.62,1,x=>FIG(x,'W_cajado3',190))},{met:1});p.ene(x=>{E.raio(x,p,-54,-66,54,-66,5,14,3);E.bola(x,0,0,34,.8)},'raio',{b:1})});
ILU('a_guardioes',p=>{aura(p,'osso');p.ene(x=>E.bola(x,0,0,80,.6),'vent',{w:12,k:.6});solf(p,fig('F_caveiraz',-46,16,-.1,104),fig('F_caveiraz',46,16,.1,104),fig('F_caveiraz',0,-4,0,150))});
/* suportes */
s('caca','ouro','ouro',mult(en('ouro',x=>E.bola(x,0,0,60,.5),{w:10,k:.6}),so(fig('F_veado',0,0,0,150))));
s('totm','terra','ouro',mult(en('fogo',x=>E.bola(x,0,20,50,.6),{w:9,k:.7}),so(fig('F_totem',0,0,0,146))));
s('toRap','terra','ouro',mult(en('ouro',x=>E.risco(x,[[[-70,-30],[-24,-30]],[[-76,0],[-26,0]],[[-70,30],[-24,30]]],6),{b:2}),so(fig('F_totem',16,0,0,136))));
s('toPar','terra','ouro',mult(en('fogo',x=>E.bola(x,0,30,60,.5),{w:9,k:.6}),so(x=>{fig('F_totem',-30,-4,0,118)(x);fig('F_totem',30,6,0,118)(x)})));
s('gigan','terra','ouro',mult(en('ouro',x=>E.anel(x,60,6,.34,44)),so(fig('W_boar3',0,-4,0,124))));
s('veneno','toxi','toxi',mult(en('toxi',x=>E.bola(x,0,0,62,.7),{w:12}),so(fig('W_fm3x',0,0,0,140))));
s('raiva','sang','fogo',mult(en('fogo',x=>{E.chama(x,-34,30,90,18);E.chama(x,34,30,90,18);E.chama(x,0,0,86,24)},{w:13}),so(fig('F_urso',0,8,0,126))));
lin('ln2','sang','sang',mult(en('sang',x=>E.bola(x,0,-20,50,.8),{w:10}),so(fig('F_calice',0,2,0,124))));
lin('ln3','ouro','ouro',mult(en('ouro',x=>E.bola(x,0,0,54,.6),{w:9}),so(fig('F_coroa',0,2,0,112))));
lin('ln16','sang','fogo',mult(en('sang',x=>E.bola(x,0,0,54,.6),{w:9}),so(fig('W_elar6',0,0,0,124))));
lin('ln18','toxi','toxi',mult(en('toxi',x=>E.bola(x,0,0,54,.8),{w:10}),so(fig('F_aranha',0,0,0,122))));
lin('ln31','ouro','ouro',mult(en('gelo',x=>E.bola(x,0,0,54,.7),{w:9}),so(fig('F_coroa',0,2,0,112))));
lin('ln32','sang','sang',mult(en('sang',x=>{E.bola(x,0,-10,50,.8);E.espiral(x,54,1,4)},{w:8}),so(fig('F_calice',0,4,.12,116))));
/* salas do Templo */
const TI=(k,b,rp,f)=>{I['t_'+k]=sala(b,rp,f)};
TI('sang','sang','sang',mult(so(fig('F_calice',0,10,0,150)),en('sang',x=>E.chama(x,0,-46,44,18),{w:8})));
TI('reli','ouro','ouro',mult(en('ouro',x=>E.bola(x,0,0,64,.6),{w:9}),so(fig('F_coroa',0,4,0,134))));
TI('alq','toxi','toxi',mult(en('toxi',x=>E.bola(x,0,0,70,.7),{w:12}),so(fig('W_fm3x',0,0,0,152))));
TI('altar','sang','sang',mult(so(fig('F_caveiraz',0,22,0,122)),so(fig('F_coroa',0,-44,0,86)),en('sang',x=>E.bola(x,0,60,50,.4),{w:9,k:.6})));
ILU('relampasso',p=>{rasto(p,'raio');p.ene(x=>{for(const a of[-40,0])E.bola(x,a,6,44,.6)},'raio',{w:12,k:.6});p.sol(x=>{x.globalAlpha=.55;T(x,-40,4,.06,1,x=>FIG(x,'F_correi',150));x.globalAlpha=.8;T(x,-14,2,.06,1,x=>FIG(x,'F_correi',164));x.globalAlpha=1;T(x,18,0,.06,1,x=>FIG(x,'F_correi',178))},{met:1});p.ene(x=>{E.raio(x,p,-80,-70,60,-40,5,16,4);E.raio(x,p,-70,60,80,80,4,14,3)},'raio',{b:1});p.fagulha('raio',18)});
s('caFir','terra','ouro',mult(en('ouro',x=>{E.anel(x,60,6,.34,52);E.bola(x,0,20,54,.5)},{w:6}),so(fig('W_boar5',0,-2,0,128))));
ILU('meteoros',p=>{chao(p,'#3a1c14');p.ene(x=>{E.bola(x,4,66,70,.8);E.anel(x,70,6,.24,72)},'fogo',{w:12});for(const[a,b,q,n]of[[-50,-40,.62,3],[50,-46,.52,6],[4,24,1.05,9]]){p.ene(x=>{E.cauda(x,a,b,a+64*q+16,b-110*q-16,40*q+6,1)},'fogo',{w:12});p.sol(x=>T(x,a,b,.4,q*1.1,x=>O.pedra(x,1,'#6a4034',n)),{met:.4});p.ene(x=>E.bola(x,a-6,b+16*q,20*q,.8),'fogo',{w:8,k:.8})}p.fagulha('fogo',26)});
/* ataques básicos: corpo a corpo, à distância e feitiço */
ILU('bm',p=>{p.ene(x=>E.corte(x,92,-2.7,.1,.34,-4,14),'aco',{w:5});solf(p,fig('W_espada2',2,2,.72,190));p.fagulha('aco',14)},'aco');
ILU('bb',p=>{p.ene(x=>{li(x,[[-96,96],[30,-30]],12);li(x,[[-96,66],[0,-30]],4);li(x,[[-66,96],[30,0]],4)},'osso',{b:4,k:.6});p.sol(x=>T(x,4,-4,.785,1.12,O.flecha),{met:1});p.fagulha('osso',12,30,-30,60)},'osso');
ILU('bs',p=>{p.ene(x=>{E.cauda(x,26,-26,-90,90,46,.9);E.bola(x,30,-30,44,1);E.espiral(x,40,1,4)},'somb',{w:12});p.ene(x=>E.bola(x,34,-34,22,1),'somb',{b:1});p.fagulha('somb',26,20,-20,80)},'somb');
