'use strict';
/* ===== ARTE DA TERCEIRA LEVA ===== */
const weaponC=weapon;
weapon=function(g,w){if(w==='talisma'&&(!WTINT||WTINT.on)){const e=WTINT&&WTINT.u?WTINT.g:M.gGreen;g.cyl(0,0,-.22,.03,.024,.58,M.trunk).sph(0,0,.4,.1,.085,.1,M.bone).sph(.07,.035,.41,.022,.022,.022,e).sph(.07,-.035,.41,.022,.022,.022,e);for(const s of[-1,1])g.push().t(0,s*.06,.46).rx(-s*.6).cyl(0,0,0,.026,.005,.17,M.iron).pop().push().t(-.02,s*.05,.28).rx(-s*.5).box(0,0,-.16,.01,.05,.15,M.red).pop();return}
 if(w==='pa'){g.cyl(0,0,-.3,.026,.026,.75,M.brown).box(0,0,.42,.04,.2,.26,M.iron);return}
 weaponC(g,w)};
/* ---------- bichos ---------- */
function bear(g,f,m=fm('#6a4a30',.2),s=1){g.push().sc(s);const u=f[0]==='a'?+f[1]*.07:0,up=f[0]==='a'&&+f[1]<2?-.35:0;g.push().ry(up);legs4(g,.26,.2,.12,.062,m,f);g.sph(0,0,.4,.33,.19,.2,m).sph(.14,0,.46,.2,.18,.19,m).sph(.36+u,0,.5,.13,.12,.12,m).box(.47+u,0,.44,.11,.09,.07,fm('#a88a64')).sph(.53+u,0,.5,.025,.03,.022,M.dark);for(const y of[-1,1])g.sph(.31+u,y*.09,.6,.04,.035,.04,m).sph(.44+u,y*.05,.53,.017,.017,.017,M.gFire);g.pop().pop()}
function tintWolf(g,f,a,b,s=1){const i=M.wolf,d=M.ironD;M.wolf=a;M.ironD=b;g.push().sc(s);wolf(g,f);g.pop();M.wolf=i;M.ironD=d}
function falcon(g,f,s=1){const fl=[.7,.15,-.5,.15][(+f[1]||0)%4],m=fm('#8a6236',.15),w=fm('#5a3f24',.15);g.push().sc(s).t(0,0,1.05);g.push().ry(.25).sph(0,0,0,.17,.075,.075,m).sph(.03,0,-.03,.13,.06,.05,M.white).pop().sph(.17,0,.06,.06,.055,.055,m).push().t(.22,0,.05).ry(1.9).cyl(0,0,0,.022,.003,.07,M.gold).pop().box(-.22,0,.0,.16,.1,.02,w);for(const y of[-1,1])g.sph(.2,y*.035,.08,.014,.014,.014,M.gBolt).push().t(.02,y*.05,.03).rx(y*fl).box(0,y*.16,0,.17,.28,.025,w).box(-.03,y*.36,0,.12,.18,.022,m).pop();g.pop()}
function serpe(g,f){const a=M.dragon,b=M.dragonB,w=M.wing;M.dragon=rm('#3f8a5a');M.dragonB=fm('#c8d88a');M.wing=fm('#2a5a44');g.push().sc(.72);dragon(g,f);g.pop();M.dragon=a;M.dragonB=b;M.wing=w}
const FORM={urso:(g,f)=>bear(g,f,fm('#7a5434',.2),1.45),lobo:(g,f)=>tintWolf(g,f,fm('#8a94a0',.2),fm('#5a626c'),1.3),serpe};
const wgd=(o,m,z,s)=>(g,f)=>{biped(g,o,f);g.push().sc(o.s||1);wings(g,m,f,z||.6,s||1);g.pop()};
Object.assign(EMODEL,{
 sabujo:(g,f)=>{tintWolf(g,f,fm('#3a2a28',.2),M.basalt,1.05);for(let i=0;i<4;i++)g.push().t(.16-i*.13,0,.4).ry(-.4).cyl(0,0,0,.035,.004,.13,M.gFire).pop()},
 templario:bp({s:1.12,fat:1.15,skin:M.dark,body:fm('#5a5254'),arm:fm('#5a5254'),leg:M.ironD,pads:fm('#8a4a2a'),tab:fm('#b8502a',.2),cape:fm('#4a2018',.25),hat:'helm',eyes:M.gFire,w:'lanca',sh:'torre'}),
 vidrado:(g,f)=>ghost(g,f,fm('#a8d8e8',.12),M.gBolt,1.05),
 coveiro:bp({s:1.5,fat:1.45,skin:fm('#8a9a80',.15),body:fm('#5a4a3a',.2),arm:fm('#8a9a80',.15),leg:M.dark,cape:M.rag,hat:'hood',hm:fm('#4a3e30'),eyes:M.gGreen,w:'pa'}),
 gargula:wgd({s:1.05,fat:1.15,skin:M.stoneD,body:M.stoneD,arm:M.stoneD,leg:M.stoneD,boot:M.stoneD,hat:'horns',eyes:M.gRed,w:''},M.stoneD,.55,1),
 serafim:wgd({s:1.08,skin:fm('#e8d8c8'),body:M.white,robe:M.white,arm:M.white,tab:M.gold,hat:'crown',eyes:M.gFire,w:'cajado'},fm('#d8c8b0',.1),.6,1.15),
 petreo:bp({s:1.45,fat:1.55,skin:M.stone,body:M.stone,arm:M.stone,leg:M.stoneD,boot:M.stoneD,pads:M.leafB,hat:'hair',hm:M.leafA,eyes:M.gGreen,w:'clava'}),
 sangueS:bp({s:1.02,fat:.9,skin:fm('#b83a48',.15),body:fm('#7a1a2a',.2),arm:fm('#b83a48',.15),leg:fm('#7a1a2a',.2),hd:1.2,hat:'ears',eyes:M.gWin,w:'foice'}),
 runico:bp({s:1.12,fat:1.1,skin:M.bone,body:fm('#4a6a7a'),arm:M.bone,leg:M.leather,pads:fm('#8ab0c0'),tab:gm('#5ab8ff'),hat:'horns',eyes:gm('#5ab8ff'),w:'machado',sh:'madeira'}),
 runicoA:bp({s:1.05,skin:M.bone,body:fm('#4a6a7a'),arm:M.bone,leg:M.leather,tab:gm('#5ab8ff'),hat:'hood',hm:fm('#3a4a58'),eyes:gm('#5ab8ff'),quiver:M.white,w:'longo'}),
 portao:g=>{g.push().rz(0);for(const y of[-1.55,1.55])g.box(0,y,0,.55,.5,1.5,M.stone).box(0,y,1.5,.65,.6,.12,M.stoneD);g.box(0,0,0,.22,2.7,1.15,M.woodD);for(let i=-3;i<=3;i++)g.box(.12,i*.36,0,.04,.06,1.15,M.wood);for(const z of[.2,.62,1])g.box(.14,0,z,.05,2.66,.08,M.ironD);g.box(0,0,1.15,.5,3,.28,M.stone).box(.18,0,.5,.06,.24,.24,M.gold);g.pop()},
 torreI:g=>{g.box(0,0,0,.82,.82,1.5,M.stone).box(0,0,0,.92,.92,.16,M.stoneD).box(0,0,1.45,1,1,.12,M.stoneD);for(const a of[-1,1])for(const b of[-1,1])g.box(a*.4,b*.4,1.57,.2,.2,.18,M.stone);g.box(.42,0,.75,.03,.12,.3,M.dark).box(.42,.0,1.1,.04,.3,.34,M.crimson);g.push().t(0,0,1.52).sc(.8);biped(g,{s:1,skin:M.skin2,body:M.crimson,arm:M.leather,hat:'cap',w:'longo'},'i');g.pop()},
 petLobo:(g,f)=>tintWolf(g,f,fm('#a8b0b8',.2),fm('#6a727a')),petFalcao:(g,f)=>falcon(g,f,1.15),petUrso:(g,f)=>bear(g,f,fm('#5a3e28',.2),1.35),
 dec:(g,f)=>biped(g,{s:1.12,skin:M.black,body:fm('#2a2440'),arm:fm('#2a2440'),leg:M.black,cape:fm('#3a2a6a'),hat:'hood',hm:fm('#2a2440'),eyes:M.gPurp,w:'adaga'},f)});
const TB={skin:M.skin,tab:fm('#2f5fc0'),leg:M.brown};
Object.assign(EMODEL,{tr_inf:bp({...TB,s:1.02,fat:1.08,body:M.iron,arm:M.iron,leg:M.ironD,hat:'cap',w:'espada',sh:'torre'}),tr_lan:bp({...TB,s:1.02,body:M.ironD,arm:M.leather,hat:'cap',hm:M.ironD,w:'lanca'}),tr_arq:bp({...TB,s:1,body:M.leather,arm:M.leather,hat:'hood',hm:fm('#2f5fc0'),quiver:M.white,w:'longo'}),
 tr_cav:(g,f)=>horse(g,{bard:'aco',r:{...TB,body:M.iron,arm:M.iron,pads:M.gold,hat:'helm',w:'lancaL',sh:'ferro'}},f),tr_cur:bp({...TB,s:1,body:M.white,robe:M.white,arm:M.white,tab:fm('#3a9a6a'),hat:'hood',hm:M.white,w:'cajadoG'}),tr_ari:(g,f)=>{ram(g)}});
/* ---------- chefes ---------- */
Object.assign(BMOD,{
 almirante:bp({s:1.95,fat:1.25,skin:fm('#a89a90'),body:fm('#4a4a52'),arm:fm('#4a4a52'),leg:M.dark,pads:M.gold,tab:fm('#8a3a1a'),cape:fm('#6a2a18',.3),hat:'cap',hm:fm('#2a2a30'),eyes:M.gFire,w:'espadao'}),
 vidreira:(g,f)=>{biped(g,{s:1.95,fat:.95,skin:fm('#d8ecf4',.05),body:fm('#8ac8dc',.12),robe:fm('#8ac8dc',.12),arm:fm('#d8ecf4',.05),tab:gm('#e8fcff'),cape:fm('#5a8aa0'),hat:'crown',eyes:M.gBolt,w:'varinha'},f);g.push().sc(1.95);for(let i=0;i<5;i++)g.push().t(-.12,(i-2)*.09,.52).rx(-(i-2)*.35).ry(-.35).cyl(0,0,0,.035,.003,.34-Math.abs(i-2)*.05,gm('#b8f0ff')).pop();g.pop()},
 reisgemeos:(g,f)=>{biped(g,{s:2.15,fat:1.6,skin:M.bone,body:fm('#7a6a4a'),arm:M.bone,leg:M.bone,tab:M.crimson,pads:M.gold,cape:M.crimson,hat:'crown',eyes:M.gRed,w:'machadao'},f);g.push().sc(2.15).sph(-.02,.2,.62,.075,.075,.085,M.bone).cyl(-.02,.2,.68,.08,.09,.05,M.gold).sph(.05,.23,.63,.017,.017,.017,M.gGreen).sph(.05,.17,.63,.017,.017,.017,M.gGreen);g.pop()},
 cardeal:bp({s:2,fat:1.2,skin:fm('#d8c0b0'),body:fm('#a01a3a',.12),robe:fm('#a01a3a',.12),arm:fm('#a01a3a',.12),tab:M.gold,pads:M.gold,cape:M.white,hat:'wiz',hm:fm('#c0244a'),beard:1,eyes:M.gFire,w:'cajadoG'}),
 leviata:(g,f)=>{const a=M.dragon,b=M.dragonB,w=M.wing;M.dragon=rm('#7a8a88');M.dragonB=M.bone;M.wing=fm('#a8b8b0',.2);g.push().sc(1.15);dragon(g,f);g.pop();M.dragon=a;M.dragonB=b;M.wing=w},
 jardineira:(g,f)=>{biped(g,{s:2.05,fat:1.1,skin:M.stone,body:M.stone,robe:M.stoneD,arm:M.stone,tab:M.leafA,cape:M.leafB,hat:'hair',hm:M.leafB,eyes:M.gGreen,w:'foice'},f);g.push().sc(2.05);for(let i=0;i<5;i++)g.sph(-.02+Math.cos(i*1.25)*.08,Math.sin(i*1.25)*.09,.73,.035,.035,.03,[M.mush,M.gWin,M.white][i%3]);g.pop()},
 querubim:(g,f)=>{biped(g,{s:2.1,fat:1.2,skin:M.steel,body:M.iron,arm:M.iron,leg:M.steel,pads:M.gold,tab:M.gold,hat:'helm',eyes:M.gBolt,w:'lancaL'},f);g.push().sc(2.1);wings(g,M.steel,f,.66,1.25);wings(g,M.iron,f,.45,.85);g.t(0,0,.88);for(let i=0;i<10;i++){const q=i*.628;g.sph(Math.cos(q)*.12,Math.sin(q)*.12,0,.02,.02,.016,M.gWin)}g.pop()},
 primeiro:(g,f)=>{biped(g,{s:2.35,fat:1.25,skin:fm('#c8a898'),body:fm('#5a1a28',.2),arm:fm('#c8a898'),leg:M.dark,pads:fm('#8a2a3a'),tab:fm('#2a1018'),cape:fm('#8a1a2a',.2),hat:'hair',hm:M.white,eyes:M.gRed,w:'espadao'},f);g.push().sc(2.35).sph(.09,0,.45,.045,.055,.06,M.gRed);for(const s of[-1,1])g.push().t(0,s*.05,.72).rx(-s*.35).cyl(0,0,0,.02,.004,.16,M.gRed).pop();g.pop()},
 barao:bp({s:1.9,fat:1.5,skin:M.skin,body:M.iron,arm:M.iron,leg:M.ironD,pads:M.gold,tab:fm('#a87a1a'),cape:fm('#6a4a1a'),hat:'cap',hm:M.gold,w:'maca',sh:'torre'}),
 condessa:bp({s:1.85,fat:.95,skin:fm('#e8d0c8'),body:fm('#8a1f4a'),robe:fm('#8a1f4a'),arm:fm('#8a1f4a'),tab:M.white,pads:M.white,cape:fm('#3a1024'),hat:'crown',eyes:M.gIce,w:'espada'}),
 marechal:bp({s:2.05,fat:1.3,skin:M.dark,body:fm('#3a3036'),arm:fm('#3a3036'),leg:M.dark,pads:M.gFire,tab:fm('#a03a1a'),cape:fm('#a03a1a'),hat:'helm',eyes:M.gFire,w:'martelo'}),
 usurpador:(g,f)=>{biped(g,{s:2.25,fat:1.25,skin:fm('#c8b0a0'),body:fm('#4a2a6a'),arm:M.gold,leg:M.dark,pads:M.gold,tab:fm('#7a4aa8'),cape:fm('#5a2a7a'),hat:'crown',eyes:M.gBolt,w:'espadao',sh:'torre'},f);g.push().sc(2.25);for(let i=0;i<5;i++)g.push().rz((i-2)*.5).t(.07,0,.74).cyl(0,0,0,.018,.003,.12,M.gold).pop();g.pop()},
 carcereiro:bp({s:1.75,fat:1.5,skin:fm('#9a8a7a'),body:M.leather,arm:fm('#9a8a7a'),leg:M.dark,tab:M.ironD,pads:M.ironD,hat:'hood',hm:M.black,eyes:M.gRed,w:'clava'})});
OBM.exped=(g,o)=>{g.cyl(0,0,0,.5,.46,.05,M.earth);if(!o){for(const[x,y]of[[-.2,-.15],[.18,-.2],[0,.22]])g.cyl(x,y,.05,.06,.06,.24,M.red).cyl(x,y,.29,.012,.012,.08,M.white).sph(x,y,.4,.03,.03,.03,M.gFire);g.box(-.05,.02,.05,.08,.24,.55,M.stone).box(0,.02,.2,.01,.05,.26,gm('#5ab8ff'))}else g.cyl(0,0,.03,.4,.3,.03,M.dark)};
HMOD.quartel=g=>{g.gable(-.1,0,0,1,1.1,.75,fm('#2f5fc0',.12)).box(.42,0,0,.02,.34,.46,M.dark);g.push().t(.55,.62,0);for(const y of[-.22,.22])g.box(0,y,0,.06,.06,.5,M.woodD);g.box(0,0,.42,.05,.5,.05,M.wood);for(const y of[-.14,0,.14])g.push().t(.05,y,.05).ry(-.12).cyl(0,0,0,.016,.016,.62,M.brown).pyr(0,0,.62,.05,.05,.12,M.iron).pop();g.pop();g.cyl(.55,-.62,0,.03,.03,1.35,M.woodD).box(.55,-.45,.85,.03,.34,.42,fm('#2f5fc0')).box(.57,-.45,.98,.01,.14,.14,M.gold)};
HST.exer={k:'quartel',p:[0,6.3],n:'Exército'};
MISC.art=c=>g=>{const f=fm(c,.1),e=gm(c);g.sc(2.5).rz(.785).t(0,0,.2).ry(1.4).cyl(0,0,-.03,.19,.19,.05,f).cyl(0,0,.02,.15,.15,.012,fm('#3a2e24')).box(0,0,.03,.05,.2,.012,e).box(0,0,.03,.2,.05,.012,e)};
const artUrl=k=>url('ar'+k,MISC.art(ART[k].c)),flagUrl=()=>url('flagB',g=>{g.sc(1.9).rz(.5).cyl(0,-.12,0,.02,.02,.55,M.woodD).box(0,.06,.24,.02,.34,.28,fm('#2f5fc0')).box(.015,.06,.32,.01,.12,.12,M.gold).sph(0,-.12,.57,.035,.035,.035,M.gold)});
/* ---------- ícones ---------- */
Object.assign(SG,{spear:'.........###|........####|.......#####|.......####.|......####..|.....##.....|....##......|...##.......|..##........|.##.........|##..........|#...........',
 paw:'..##....##..|..##....##..|##..#..#..##|##........##|....####....|...######...|..########..|.##########.|.##########.|.####..####.|..##....##..|............',
 claw:'#...#...#...|##..##..##..|.##..##..##.|.###.###.###|..##..##..##|..##..##..##|..##..##..##|..##..##..##|.##..##..##.|.##..##..##.|##..##..##..|#...#...#...',
 twist:'############|.##########.|...#####....|..#######...|....######..|......####..|....#####...|...####.....|....####....|.....###....|......##....|......#.....',
 volcano:'..#..#...#..|...#..#.#...|.#...##...#.|....####....|....####....|...##..##...|...######...|..########..|..###.####..|.####.#####.|.###########|############',
 swords:'##........##|###......###|.###....###.|..###..###..|...######...|....####....|....####....|.#.######.#.|.####..####.|..##....##..|.####..####.|##..#..#..##',
 trap:'............|#..#..#..#..|##.##.##.##.|############|#..........#|#...####...#|#...####...#|#..........#|############|##.##.##.##.|#..#..#..#..|............',
 mask:'............|###......###|############|############|#...####...#|#....##....#|##..####..##|############|.##########.|..###..###..|...##..##...|............',
 tExer:'##..........|############|############|############|############|############|##..........|##..........|##..........|##..........|##..........|##..........'});
