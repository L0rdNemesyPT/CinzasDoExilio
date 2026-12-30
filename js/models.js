'use strict';
/* Todos os modelos do jogo: unidades, monstros, torres, edifícios e cenário */
const TEAMS={azul:'#2f5fc0',vermelho:'#c03a2c',verde:'#3c8a3a',roxo:'#7a3fa8',dourado:'#d29a22'};
const M={
 stone:brick('#b3a88f'),stoneD:brick('#857c6d'),marble:brick('#e6dfcf',.26,.15,.8),obsid:brick('#4d4a5c',.2,.12,.55),
 wood:plank('#94683a'),woodH:plank('#8a5f34',.09,false),woodD:plank('#5f3f22'),log:plank('#a5783f',.12),
 thatch:thatch('#c9a352'),rock:rocky('#8d8478'),rockD:rocky('#5f5a58'),goldrock:(()=>{const a=rocky('#8d8478'),g=hex('#f2c234');return(x,y,z,...n)=>{hash(Math.floor(x*13)+31*Math.floor(z*13),Math.floor(y*13)+5)>.62?setc(g,.85+.3*hash(Math.floor(x*30),Math.floor(z*30))):a(x,y,z,...n)}})(),
 iron:flat('#b4bac2',.12),ironD:flat('#5d626c'),gold:flat('#e8b534'),dark:flat('#241a14'),plaster:flat('#e2d3ad',.1),
 skin:flat('#e0a878'),skin2:flat('#b9794a'),leather:flat('#8a5a30'),brown:flat('#5b3a20'),bone:flat('#e8e0c8'),white:flat('#eee8dc'),
 goblin:flat('#7fa33a'),orc:flat('#5c7d3a'),troll:flat('#6f8794',.14),ogre:flat('#b08a5a',.12),mino:flat('#6d4228',.16),wolf:flat('#6d6a6c',.2),bat:flat('#5a3f63',.14),
 dragon:rocky('#b5302a'),dragonB:flat('#e0a24a'),wing:flat('#7a1d22'),purple:flat('#5a3478'),black:flat('#2c2632'),
 horse:flat('#7a4a28',.1),horseW:flat('#d8d0c0',.1),red:flat('#b8352a'),
 gFire:glow('#ff9a2e'),gIce:glow('#8fe6ff'),gBolt:glow('#fff27a'),gGreen:glow('#8cff6a'),gPurp:glow('#c86aff'),gWin:glow('#ffd873'),gRed:glow('#ff4a34'),
 leafA:leaf('#4d7a2c','#7fa83c'),leafB:leaf('#2f5a30','#4c7c3c'),leafS:leaf('#5e7f72','#f4f8fa'),snow:flat('#f0f5f8',.06),leafD:leaf('#5a5a2a','#7c7434'),trunk:flat('#6b4526',.2),cactus:leaf('#4f7f3a','#79a352'),palm:leaf('#6f9a34','#9abf4a'),
 team:null,teamRoof:null};
function setTeam(k){M.team=flat(TEAMS[k]||TEAMS.azul);M.teamRoof=tiles(TEAMS[k]||TEAMS.azul)}
setTeam('azul');
const TMAT={madeira:{w:M.log,t:M.woodH,d:M.woodD},pedra:{w:M.stone,t:M.stone,d:M.stoneD},marmore:{w:M.marble,t:M.marble,d:M.stone},obsidiana:{w:M.obsid,t:M.obsid,d:M.ironD}};
const ARMOR={couro:M.leather,malha:M.ironD,placas:M.iron};

function weapon(g,w){const T=.028;switch(w){
 case'espada':g.box(0,0,0,.06,.04,.38,M.iron).box(0,0,0,.06,.16,.035,M.gold);break;
 case'espadao':g.box(0,0,0,.09,.045,.52,M.iron).box(0,0,0,.07,.22,.04,M.gold);break;
 case'machado':g.cyl(0,0,-.1,T,T,.46,M.brown).box(.07,0,.2,.14,.045,.15,M.iron);break;
 case'machadao':g.cyl(0,0,-.15,.03,.03,.6,M.brown).box(0,0,.25,.32,.05,.18,M.iron);break;
 case'lanca':g.cyl(0,0,-.28,T,T,.72,M.brown).pyr(0,0,.42,.08,.08,.14,M.iron);break;
 case'lancaL':g.cyl(0,0,-.3,.03,.02,1,M.white).box(-.05,0,.5,.16,.03,.12,M.team);break;
 case'maca':g.cyl(0,0,-.05,T,T,.32,M.brown).sph(0,0,.3,.085,.085,.085,M.ironD);break;
 case'clava':g.cyl(0,0,-.05,.035,.075,.46,M.brown);break;
 case'cajado':g.cyl(0,0,-.32,T,T,.72,M.brown).sph(0,0,.44,.07,.07,.07,M.gIce);break;
 case'cajadoG':g.cyl(0,0,-.32,T,T,.72,M.brown).sph(0,0,.44,.07,.07,.07,M.gGreen);break;
 case'picareta':g.cyl(0,0,-.1,T,T,.42,M.brown).box(0,0,.28,.3,.045,.05,M.iron);break;
 case'adaga':g.box(0,0,0,.05,.04,.2,M.iron);break;
 case'curto':case'longo':{const s=w==='longo'?1.3:1;for(const k of[-1,1]){g.push().t(.05,0,0).ry(k*.0).t(0,0,k>0?0:0);g.pop();g.push().t(.07,0,0).ry(k>0?-.35:Math.PI+.35).cyl(0,0,0,.028,.022,.27*s,w==='longo'?M.trunk:M.leather).pop()}break}
 case'besta':g.box(.08,0,-.03,.34,.05,.05,M.brown).box(.2,0,-.01,.04,.32,.04,M.ironD);break;
}}
/* Humanoide virado para +x.  f: 'i' | 'w0'..'w3' | 'a0'..'a2' */
function biped(g,o,f){
  const walk=f[0]==='w'?Math.sin(+f[1]*Math.PI/2+.4)*.62:0,atk=f[0]==='a'?+f[1]/2:-1,hip=o.short?.2:.28;
  g.push();if(o.s)g.sc(o.s);if(o.z)g.t(0,0,o.z);
  const W=o.fat||1;
  if(o.robe)g.cyl(0,0,.01,.17*W,.09*W,hip+.12,o.robe);
  else if(!o.seat)for(const s of[-1,1]){g.push().t(0,s*.06*W,hip).ry(s*walk).cyl(0,0,-hip,.04*W,.05*W,hip,o.leg||M.brown).box(.025,0,-hip,.12*W,.08*W,.06,o.boot||M.dark).pop()}
  else for(const s of[-1,1])g.push().t(.03,s*.12,hip+.02).ry(-.5).cyl(0,0,-.2,.04,.05,.2,o.leg||M.brown).pop();
  g.cyl(0,0,hip-.02,.085*W,.115*W,.27,o.body);
  if(!o.robe)g.cyl(0,0,hip,.096*W,.1*W,.04,M.dark);
  if(o.tab)g.box(.03*W,0,hip-.06,.17*W,.1*W,.25,o.tab);
  if(o.pads)for(const s of[-1,1])g.sph(0,s*.13*W,hip+.24,.07*W,.065*W,.055*W,o.pads);
  if(o.cape)g.push().t(-.1*W,0,hip+.24).ry(.22+Math.abs(walk)*.25).box(0,0,-.36,.035,.22*W,.36,o.cape).pop();
  const hz=hip+.35;
  g.sph(.01,0,hz,.082*(o.hd||1),.078*(o.hd||1),.09*(o.hd||1),o.skin);
  switch(o.hat){
   case'cap':g.cyl(0,0,hz+.01,.095,.07,.07,o.hm||M.iron).sph(0,0,hz+.07,.075,.075,.04,o.hm||M.iron);break;
   case'helm':g.cyl(-.005,0,hz-.06,.1,.09,.15,o.hm||M.iron).box(.07,0,hz-.0,.07,.14,.03,M.dark).box(-.02,0,hz+.08,.17,.035,.08,M.team);break;
   case'hood':g.sph(-.02,0,hz+.02,.105,.1,.11,o.hm);g.sph(.05,0,hz-.01,.06,.06,.07,o.skin);break;
   case'wiz':g.cyl(0,0,hz+.05,.15,.14,.025,o.hm).cyl(-.01,0,hz+.07,.09,.005,.24,o.hm);if(o.beard)g.sph(.07,0,hz-.09,.045,.06,.1,M.white);break;
   case'horns':for(const s of[-1,1])g.push().t(0,s*.07,hz+.03).rx(-s*.7).cyl(0,0,0,.03,.006,.17,M.bone).pop();break;
   case'crown':g.cyl(0,0,hz+.05,.085,.095,.06,M.gold);break;
   case'ears':for(const s of[-1,1])g.push().t(0,s*.07,hz).rx(-s*1.2).cyl(0,0,0,.035,.005,.13,o.skin).pop();break;
   case'hair':g.sph(-.02,0,hz+.03,.09,.085,.08,o.hm||M.brown);break;
  }
  if(o.tusk)for(const s of[-1,1])g.box(.08,s*.035,hz-.05,.03,.025,.05,M.bone);
  if(o.eyes)for(const s of[-1,1])g.sph(.075*(o.hd||1),s*.035,hz+.01,.018,.018,.018,o.eyes);
  if(o.snout)g.sph(.1,0,hz-.03,.06,.05,.045,o.snout);
  // braços
  const sz=hip+.22,rg=['curto','longo','besta'].includes(o.w),spear=o.w==='lanca'||o.w==='lancaL';
  let aA,wA;
  if(rg){aA=atk>=0?-1.5:-.75+walk*.2;wA=0}
  else if(spear){aA=atk>=0?lerp(-.3,-1.3,atk):-.7;wA=atk>=0?1.45:.12}
  else{aA=atk>=0?lerp(-2.6,-1,atk):-.55-walk*.5;wA=atk>=0?lerp(-.6,1.75,atk):.35}
  if(o.w==='cajado'||o.w==='cajadoG'){aA=atk>=0?lerp(-1,-1.7,atk):-.7;wA=atk>=0?lerp(0,.5,atk):.05}
  g.push().t(0,-.135*W,sz).ry(aA).cyl(0,0,-.21,.035*W,.042*W,.21,o.arm||o.body).sph(0,0,-.21,.042*W,.042*W,.042*W,o.skin).t(0,0,-.21).ry(-aA+wA);
  if(rg&&atk>=0)g.rz(0);weapon(g,o.w);g.pop();
  const lA=rg?(atk>=0?-1.35:-.5):o.sh?-.65:-.2+walk*.6;
  g.push().t(0,.135*W,sz).ry(lA).cyl(0,0,-.2,.035*W,.042*W,.2,o.arm||o.body).sph(0,0,-.2,.04*W,.04*W,.04*W,o.skin).pop();
  if(o.sh){g.push().t(.13,.15,hip+.1);const m=o.sh==='madeira'?M.woodD:o.sh==='ferro'?M.iron:M.team;
    if(o.sh==='torre')g.box(0,0,-.17,.045,.24,.4,M.team).box(.02,0,-.02,.04,.07,.1,M.gold);
    else g.ry(Math.PI/2).cyl(0,0,-.02,.14,.14,.04,o.sh==='madeira'?M.leather:M.iron).cyl(0,0,0,.055,.04,.05,m===M.iron?M.gold:M.ironD);
    g.pop()}
  if(o.quiver)g.push().t(-.12,-.03,hip+.06).rx(.3).cyl(0,0,0,.04,.045,.22,M.leather).cyl(0,0,.22,.035,.035,.05,o.quiver).pop();
  g.pop()}
function legs4(g,z,dx,dy,r,m,f,hoof){const w=f[0]==='w'?+f[1]*Math.PI/2+.4:null;for(const a of[-1,1])for(const b of[-1,1])g.push().t(a*dx,b*dy,z).ry(w==null?0:Math.sin(w+(a*b>0?0:Math.PI))*.55).cyl(0,0,-z,r*.75,r,z,m).box(.01,0,-z,r*2.4,r*2,.05,hoof||M.dark).pop()}
function wolf(g,f){g.push().sc(1.05);const u=f[0]==='a'?+f[1]*.05:0;legs4(g,.22,.17,.07,.034,M.wolf,f);g.sph(0,0,.29,.27,.1,.11,M.wolf).sph(.16,0,.32,.13,.115,.13,M.ironD).sph(.32+u,0,.4,.095,.075,.08,M.wolf).box(.42+u,0,.35,.11,.06,.05,M.ironD).push().t(-.24,0,.32).ry(-1.1).cyl(0,0,0,.045,.015,.24,M.ironD).pop();
  for(const s of[-1,1])g.cyl(.3+u,s*.05,.45,.03,.004,.08,M.ironD).sph(.39+u,s*.045,.42,.016,.016,.016,M.gRed);g.pop()}
function horse(g,o,f){const m=o.white?M.horseW:M.horse;legs4(g,.36,.21,.08,.04,m,f);
  g.sph(0,0,.45,.32,.125,.14,m);if(o.bard)g.cyl(-.02,0,.3,.01,.01,.01,m).box(0,0,.34,.5,.27,.15,o.bard==='aco'?M.iron:M.leather);
  g.push().t(.24,0,.48).ry(.55).cyl(0,0,0,.09,.06,.3,m).box(-.07,0,.02,.04,.04,.3,M.dark).pop().push().t(.43,0,.74).ry(1.9).cyl(0,0,-.04,.07,.045,.22,m).pop();
  g.push().t(-.3,0,.5).ry(-2.5).cyl(0,0,0,.045,.02,.28,M.dark).pop();
  biped(g,Object.assign({},o.r,{seat:1,z:.28}),f[0]==='w'?'i':f)}
function bat(g,f){const k=f[0]==='a'?+f[1]:+(f[1]||0),fl=[.7,.1,-.6,.1][k%4];g.push().t(0,0,1);g.sph(0,0,0,.15,.1,.12,M.bat).sph(.13,0,.09,.075,.075,.075,M.bat);
  for(const s of[-1,1]){g.sph(.19,s*.035,.11,.02,.02,.02,M.gRed).cyl(.12,s*.05,.14,.03,.004,.1,M.bat);g.push().t(0,s*.08,.02).rx(s*fl).box(0,s*.17,0,.24,.34,.03,M.wing).box(-.03,s*.4,0,.14,.18,.03,M.wing).pop()}g.pop()}
function ram(g){for(const a of[-1,1])for(const b of[-1,1])g.push().t(a*.24,b*.2,.1).rx(Math.PI/2).cyl(0,0,-.03,.1,.1,.06,M.woodD).pop();
  g.box(0,0,.1,.7,.34,.05,M.woodH);for(const a of[-1,1])for(const b of[-1,1])g.box(a*.3,b*.15,.12,.05,.05,.35,M.woodD);g.gable(0,0,.45,.8,.5,.24,M.leather);
  g.push().t(-.35,0,.3).ry(Math.PI/2).cyl(0,0,0,.07,.07,.85,M.trunk).cyl(0,0,.8,.09,.05,.14,M.iron).pop()}
function golem(g,f){const w=f[0]==='w'?Math.sin(+f[1]*Math.PI/2+.4)*.45:0,a=f[0]==='a'?+f[1]/2:-1;g.push().sc(1.9);
  for(const s of[-1,1])g.push().t(0,s*.1,.26).ry(s*w).box(0,0,-.26,.13,.13,.28,M.rock).pop();
  g.box(0,0,.24,.24,.32,.3,M.rock).box(-.02,0,.44,.3,.4,.14,M.rockD).box(.05,0,.55,.16,.16,.15,M.rock);g.sph(.13,0,.4,.05,.07,.07,M.gFire);
  for(const s of[-1,1]){g.sph(.135,s*.04,.63,.022,.022,.022,M.gFire);g.push().t(0,s*.24,.52).ry(a>=0?lerp(-2.7,-.8,a):-.25+s*w).box(0,0,-.24,.12,.12,.24,M.rockD).box(0,0,-.42,.18,.17,.2,M.rock).pop()}g.pop()}
function dragon(g,f){const k=+(f[1]||0),fl=f[0]==='a'?[.9,.5,.9][k]:[.8,.15,-.45,.15][k%4],op=f[0]==='a';g.push().t(0,0,.75).sc(1.75);
  g.sph(0,0,.2,.3,.15,.15,M.dragon).sph(.02,0,.14,.25,.11,.12,M.dragonB);
  for(const s of[-1,1]){g.push().t(-.12,s*.12,.12).ry(.5).cyl(0,0,-.16,.03,.055,.18,M.dragon).pop().push().t(.15,s*.12,.12).ry(.4).cyl(0,0,-.13,.025,.045,.15,M.dragon).pop();
    g.push().t(.06,s*.1,.3).rx(s*fl).box(.02,s*.2,0,.34,.4,.03,M.wing).box(-.05,s*.5,0,.24,.24,.028,M.wing).box(.17,s*.3,.01,.04,.6,.04,M.dragon).pop()}
  g.push().t(.24,0,.24).ry(.75).cyl(0,0,0,.09,.055,.3,M.dragon).pop();
  g.sph(.5,0,.47,.1,.075,.07,M.dragon).box(.61,0,.44,.15,.08,.05,M.dragon).box(.59,0,op?.36:.4,.13,.07,.03,M.dragonB);if(op)g.sph(.72,0,.42,.08,.06,.05,M.gFire);
  for(const s of[-1,1])g.sph(.56,s*.05,.51,.018,.018,.018,M.gBolt).push().t(.45,s*.05,.5).ry(-1).cyl(0,0,0,.025,.004,.15,M.bone).pop();
  for(let i=0;i<4;i++)g.sph(-.32-i*.13,0,.2-i*.035,.1-i*.018,.08-i*.016,.08-i*.016,M.dragon);g.pyr(-.85,0,.04,.14,.05,.1,M.wing);g.pop()}

const EMODEL={
 goblin:(g,f)=>biped(g,{s:.82,short:1,skin:M.goblin,body:M.leather,arm:M.goblin,leg:M.goblin,hat:'ears',hd:1.25,eyes:M.gBolt,w:'adaga'},f),
 esqueleto:(g,f)=>biped(g,{s:.98,skin:M.bone,body:M.bone,arm:M.bone,leg:M.bone,hat:'cap',hm:M.ironD,eyes:M.gRed,w:'espada',sh:'madeira'},f),
 lobo:(g,f)=>wolf(g,f),
 orc:(g,f)=>biped(g,{s:1.12,fat:1.25,skin:M.orc,body:M.ironD,arm:M.orc,leg:M.brown,pads:M.iron,hat:'horns',tusk:1,eyes:M.gRed,w:'machado'},f),
 harpia:(g,f)=>bat(g,f),
 xama:(g,f)=>biped(g,{s:1.02,skin:M.orc,body:M.purple,robe:M.purple,arm:M.orc,hat:'horns',tusk:1,cape:M.leather,w:'cajadoG'},f),
 troll:(g,f)=>biped(g,{s:1.5,fat:1.5,skin:M.troll,body:M.troll,arm:M.troll,leg:M.brown,snout:M.troll,tusk:1,hd:1.05,w:'clava'},f),
 ariete:g=>ram(g),
 ogre:(g,f)=>biped(g,{s:2.05,fat:1.7,skin:M.ogre,body:M.ogre,arm:M.ogre,leg:M.leather,tab:M.red,pads:M.ironD,hat:'crown',hd:1.1,tusk:1,cape:M.red,w:'clava'},f),
 minotauro:(g,f)=>biped(g,{s:2.05,fat:1.45,skin:M.mino,body:M.mino,arm:M.mino,leg:M.brown,tab:M.leather,hat:'horns',hd:1.2,snout:M.leather,eyes:M.gRed,pads:M.iron,w:'machadao'},f),
 necromante:(g,f)=>biped(g,{s:1.9,skin:M.bone,body:M.black,robe:M.black,arm:M.black,tab:M.purple,hat:'hood',hm:M.black,eyes:M.gGreen,cape:M.purple,w:'cajadoG'},f),
 golem:(g,f)=>golem(g,f),
 dragao:(g,f)=>dragon(g,f)};
const HEROMODEL={
 guerreiro:(g,f)=>biped(g,{s:1.22,fat:1.12,skin:M.skin,body:M.iron,arm:M.iron,leg:M.ironD,pads:M.gold,tab:M.team,cape:M.red,hat:'helm',w:'espadao',sh:'ferro'},f),
 arqueiro:(g,f)=>biped(g,{s:1.16,skin:M.skin,body:M.leafB,arm:M.leather,leg:M.brown,cape:M.leafB,hat:'hood',hm:M.leafB,quiver:M.white,w:'longo'},f),
 mago:(g,f)=>biped(g,{s:1.16,skin:M.skin,body:M.team,robe:M.team,arm:M.team,cape:M.purple,hat:'wiz',hm:M.team,beard:1,w:'cajado'},f)};
const QCOL={normal:M.white,fogo:M.gFire,veneno:M.gGreen};
function soldierModel(k,eq){const A=ARMOR[eq.armadura]||M.leather,hv=eq.armadura==='placas',base={skin:M.skin,body:A,arm:hv?M.iron:M.leather,leg:hv?M.ironD:M.brown,tab:M.team,pads:hv?M.iron:null,hat:eq.armadura==='couro'?'hair':hv?'helm':'cap'};
  if(k==='inf')return(g,f)=>biped(g,{...base,s:1.02,w:eq.arma,sh:eq.escudo},f);
  if(k==='arq')return(g,f)=>biped(g,{...base,s:1,hat:hv?'helm':'hood',hm:M.team,quiver:QCOL[eq.aljava],w:eq.arma},f);
  return(g,f)=>horse(g,{white:eq.montada==='aco',bard:eq.montada==='nenhuma'?0:eq.montada,r:{...base,w:eq.arma==='lanca'?'lancaL':eq.arma,sh:eq.arma==='lanca'?0:'ferro'}},f)}
const VILL=[(g,f)=>biped(g,{s:.95,skin:M.skin,body:M.red,leg:M.brown,hat:'hair'},f),(g,f)=>biped(g,{s:.93,skin:M.skin2,body:M.white,robe:M.leafB,hat:'hair',hm:M.dark},f),(g,f)=>biped(g,{s:.95,skin:M.skin,body:M.leather,leg:M.dark,hat:'cap',hm:M.thatch,w:'picareta'},f),(g,f)=>biped(g,{s:1,skin:M.skin,body:M.iron,tab:M.team,hat:'helm',w:'lanca'},f)];

/* ---------- torres ---------- */
function merlons(g,z,w,m,n=3,h=.11,t=.12){for(let i=0;i<n;i++){const p=-w/2+t/2+i*(w-t)/(n-1);g.box(p,-w/2+t/2,z,t,t,h,m).box(p,w/2-t/2,z,t,t,h,m);if(i&&i<n-1)g.box(-w/2+t/2,p,z,t,t,h,m).box(w/2-t/2,p,z,t,t,h,m)}}
function flag(g,x,y,z,h=.45){g.cyl(x,y,z,.02,.02,h,M.brown).box(x-.0,y+.12,z+h-.17,.03,.23,.16,M.team)}
const DECK=[.82,1.06,1.3];
function towerBase(g,mat,lv,kind){const T=TMAT[mat]||TMAT.pedra,h=DECK[lv-1]-(kind==='low'?.3:0),w=kind==='low'?.8:.66;
  if(kind==='round'){g.cyl(0,0,0,.42,.38,.1,T.d).cyl(0,0,.1,.34,.28,h-.1,T.w).cyl(0,0,h-.08,.3,.4,.1,T.d).cyl(0,0,h+.02,.4,.4,.06,T.w);
    for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;g.box(Math.cos(a)*.35,Math.sin(a)*.35,h+.06,.1,.1,.1,T.w)}}
  else if(mat==='madeira'){const p=w/2-.05;g.box(0,0,0,w+.1,w+.1,.06,M.stoneD);for(const a of[-1,1])for(const b of[-1,1])g.box(a*p,b*p,0,.11,.11,h,M.wood);
    g.box(0,0,.0,w-.14,w-.14,h,M.woodD);for(const z of[.28,.62])if(z<h-.1)g.box(0,0,z,w+.05,w+.05,.05,M.woodH);
    if(lv>1)g.box(0,0,0,w+.06,w+.06,.22,M.stoneD);g.box(0,0,h-.04,w+.16,w+.16,.1,M.woodH)}
  else{g.box(0,0,0,w+.18,w+.18,.1,T.d).box(0,0,.1,w,w,h-.1,T.w);
    if(lv>1)for(const a of[-1,1])for(const b of[-1,1])g.box(a*w/2,b*w/2,0,.13,.13,h-.05,T.d);
    g.box(0,0,h-.05,w+.16,w+.16,.1,T.d)}
  if(kind!=='round'){merlons(g,h+.05,w+.16,mat==='madeira'?M.wood:T.w,3,.1,.13);
    g.box(0,w/2,.1,.18,.05,.3,M.woodD).box(w/2,0,h*.5,.05,.07,.18,M.dark);if(h>.7)g.box(0,w/2,h*.62,.07,.05,.17,M.dark)}
  else g.box(.24,.24,.1,.02,.02,.3,M.woodD).box(.31,.02,h*.5,.06,.08,.18,M.dark).box(.02,.31,h*.55,.08,.06,.18,M.dark);
  if(lv>1&&kind!=='round')g.box(w/2+.03,0,h*.36,.03,.24,.36,M.team).box(w/2+.05,0,h*.36+.14,.02,.09,.09,M.gold);
  if(lv>2){flag(g,-w/2,-w/2,h+.05,.6);if(kind!=='round')g.box(0,w/2+.03,h*.36,.24,.03,.36,M.team).box(0,w/2+.05,h*.36+.14,.09,.02,.09,M.gold)}
  return h+.06}
const TOWERM={
 arq:(g,eq,lv)=>towerBase(g,eq.mat,lv,''),
 bal:(g,eq,lv)=>towerBase(g,eq.mat,lv,'low'),
 cat:(g,eq,lv)=>towerBase(g,eq.mat,lv,'low'),
 mag:(g,eq,lv)=>towerBase(g,eq.mat,lv,'round')};
const deckZ=(k,lv)=>DECK[lv-1]-(k==='bal'||k==='cat'?.3:0)+.06;
/* peça no topo da torre, virada para +x */
const TOPM={
 arq:(g,eq,lv,f)=>biped(g,{s:.98,skin:M.skin,body:lv>2?M.iron:M.leather,leg:M.brown,tab:M.team,hat:lv>1?'cap':'hood',hm:lv>1?M.iron:M.team,quiver:eq.arma==='fogo'?M.gFire:M.white,w:eq.arma==='besta'?'besta':lv>2?'longo':'curto'},f),
 bal:(g,eq,lv,f)=>{const k=f==='a0'?0:.08;g.cyl(0,0,0,.1,.07,.16,M.woodD).box(.02,0,.16,.62,.1,.07,M.woodH);
   for(const s of[-1,1])g.push().t(.2,s*.04,.2).rz(s*(1.15+k*3)).box(.17,0,-.02,.34,.05,.06,M.brown).pop();g.box(.2,0,.15,.07,.18,.12,lv>1?M.iron:M.woodD);
   const b=eq.arma==='arpao'?M.gIce:M.iron;if(f!=='a0')for(const y of eq.arma==='duplo'?[-.05,.05]:[0])g.box(.08,y,.235,.56,.03,.035,M.brown).box(.38,y,.225,.1,.06,.055,b)},
 cat:(g,eq,lv,f)=>{const a=f==='a0'?.35:f==='a1'?-.3:-1.05;g.box(0,.16,0,.62,.06,.09,M.woodH).box(0,-.16,0,.62,.06,.09,M.woodH).box(.1,.16,.05,.06,.06,.34,M.woodD).box(.1,-.16,.05,.06,.06,.34,M.woodD).box(.1,0,.36,.07,.38,.05,lv>1?M.iron:M.woodD);
   g.push().t(.06,0,.12).ry(a).box(0,0,0,.055,.055,.5,M.brown).cyl(0,0,.48,.05,.1,.07,M.woodD);if(f!=='a0')g.sph(-.02,0,.57,.08,.08,.08,eq.arma==='oleo'?M.gFire:eq.arma==='barril'?M.red:M.rock);g.pop()},
 mag:(g,eq,lv)=>{const m=eq.arma==='raio'?M.gBolt:eq.arma==='fogo'?M.gFire:M.gIce,s=.8+lv*.14;g.sc(s);g.pyr(0,0,.32,.2,.2,.24,m).push().t(0,0,.32).rx(Math.PI).pyr(0,0,0,.2,.2,.2,m).pop();
   for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;g.push().t(Math.cos(a)*.18,Math.sin(a)*.18,0).cyl(0,0,0,.035,.015,.2,lv>1?M.gold:M.iron).pop()}}};

/* ---------- edifícios 2x2 (centro na origem) ---------- */
function house(g,x,y,w,d,h,rh,wall,roof,yy){g.box(x,y,0,w+.06,d+.06,.07,M.stoneD).box(x,y,0,w,d,h,wall);yy?g.gableY(x,y,h,w+.16,d+.12,rh,roof):g.gable(x,y,h,w+.12,d+.16,rh,roof)}
const crate=(g,x,y,z=0,s=.16)=>g.box(x,y,z,s,s,s,M.woodH), barrel=(g,x,y,z=0)=>g.cyl(x,y,z,.075,.075,.18,M.wood);
const BMODEL={
 quartel:(g,lv)=>{const w=lv>1?M.stone:M.plaster;g.box(0,0,0,1.86,1.86,.03,flat('#a98a5c',.2));house(g,-.2,-.3,1.3,.85,.55+lv*.06,.42,w,M.teamRoof);
   g.box(-.2,.13,.0,.26,.03,.34,M.woodD);for(const x of[-.65,.25])g.box(x,.13,.25,.12,.03,.16,M.gWin);
   if(lv>1){g.push().t(.62,-.5,0).box(0,0,0,.42,.42,1.05,M.stone);merlons(g,1.05,.46,M.stone,3,.09,.1);g.pop()}if(lv>2){g.box(-.75,.35,0,.36,.36,.85,M.stone);g.pyr(-.75,.35,.85,.46,.46,.34,M.teamRoof);flag(g,.62,-.5,1.05,.6)}
   g.cyl(.5,.55,0,.03,.03,.42,M.brown).sph(.5,.55,.36,.09,.09,.13,M.thatch).box(.5,.55,.28,.32,.04,.04,M.brown);
   g.box(-.15,.68,0,.4,.06,.22,M.woodD);for(let i=0;i<3;i++)g.box(-.28+i*.13,.7,.03,.03,.03,.36,M.iron);flag(g,.85,.85,0,.75)},
 tiro:(g,lv)=>{g.box(0,0,0,1.86,1.86,.03,flat('#9a9a54',.2));house(g,-.45,-.35,.75,.9,.5+lv*.05,.4,lv>1?M.stone:M.log,lv>2?M.teamRoof:M.thatch,1);g.box(-.06,-.3,0,.03,.24,.32,M.woodD);
   for(let i=0;i<(lv>1?3:2);i++){const y=-.55+i*.55;g.box(.62,y,0,.06,.06,.3,M.brown).push().t(.6,y,.38).ry(-Math.PI/2+.0).cyl(0,0,-.03,.19,.19,.06,M.white).pop().push().t(.66,y,.38).ry(Math.PI/2).cyl(0,0,0,.13,.13,.012,M.red).cyl(0,0,.01,.06,.06,.012,M.gold).pop()}
   if(lv>2){for(const a of[-1,1])for(const b of[-1,1])g.box(-.55+a*.18,.55+b*.18,0,.07,.07,.95,M.wood);g.box(-.55,.55,.9,.52,.52,.06,M.woodH);g.pyr(-.55,.55,1.2,.56,.56,.3,M.teamRoof);for(const a of[-1,1])for(const b of[-1,1])g.box(-.55+a*.18,.55+b*.18,.9,.05,.05,.32,M.wood)}
   else{crate(g,-.6,.55);barrel(g,-.35,.6)}flag(g,.85,.85,0,.7)},
 estabulo:(g,lv)=>{g.box(0,0,0,1.86,1.86,.03,flat('#a98d58',.25));house(g,-.1,-.4,1.5,.8,.5+lv*.05,.46,lv>1?M.stone:M.wood,lv>2?M.teamRoof:M.thatch);for(const x of[-.6,-.1,.4])g.box(x,.02,0,.28,.03,.38,M.dark).box(x,.03,0,.3,.03,.16,M.woodD);
   for(let i=0;i<5;i++)g.box(-.8+i*.4,.88,0,.05,.05,.26,M.brown);g.box(0,.88,.17,1.65,.035,.05,M.brown).box(0,.88,.07,1.65,.035,.05,M.brown);
   g.sph(.55,.45,.08,.2,.17,.14,M.thatch).box(-.4,.5,0,.4,.16,.12,M.woodD);if(lv>1)g.cyl(.75,-.65,0,.2,.2,.95,M.stone).cyl(.75,-.65,.95,.27,.01,.4,M.teamRoof);if(lv>2)flag(g,-.8,-.7,.9,.6)},
 mina:(g,lv)=>{g.sph(-.35,-.35,.0,.75,.72,.8,M.rock).sph(.35,-.5,0,.45,.42,.5,M.goldrock).sph(-.6,.35,0,.35,.35,.36,M.goldrock);
   g.push().t(.12,.24,0).box(0,0,0,.42,.16,.44,M.dark).box(-.22,.05,0,.08,.1,.5,M.wood).box(.22,.05,0,.08,.1,.5,M.wood).box(0,.05,.46,.6,.12,.09,M.wood).pop();
   for(let i=0;i<4;i++)g.box(.12,.42+i*.14,0,.36,.05,.025,M.brown);g.box(.03,.62,.02,.03,.6,.025,M.iron).box(.21,.62,.02,.03,.6,.025,M.iron);
   g.box(.12,.62,.05,.28,.26,.17,M.ironD).sph(.12,.62,.2,.12,.11,.07,M.gold);
   if(lv>1){house(g,.68,.4,.42,.5,.34,.24,M.log,M.thatch,1);barrel(g,-.25,.75)}
   if(lv>2){g.box(-.45,.1,.5,.06,.06,.95,M.wood).push().t(-.45,.1,1.4).ry(1.2).box(0,0,-.1,.05,.05,.6,M.wood).pop().box(.05,.1,1.2,.02,.02,.4,M.dark).box(.05,.1,1.05,.16,.16,.14,M.gold);flag(g,-.8,.8,0,.7)}},
};
const rockGold=g=>{g.sph(-.25,-.2,0,.55,.5,.5,M.goldrock).sph(.35,.15,0,.45,.4,.36,M.goldrock).sph(-.3,.45,0,.28,.26,.22,M.goldrock).sph(.45,-.45,0,.25,.25,.22,M.rock)};
/* muralhas: ao longo de y (caminho corre em x); rot=1 roda 90º */
function wallM(g,k,lv,rot,open){if(rot)g.rz(Math.PI/2);const st=k.endsWith('P'),h=(st?.52:.44)+lv*.09;
  if(k[0]==='m'){if(st){g.box(0,0,0,.42,1,h,lv>2?M.marble:lv>1?M.stone:M.stoneD).box(0,0,h-.04,.5,1,.06,M.stoneD);for(let i=0;i<4;i++)g.box(.17,-.38+i*.25,h,.13,.13,.12,M.stone).box(-.17,-.38+i*.25,h,.13,.13,.12,M.stone);if(lv>2)g.box(.24,0,.2,.03,.3,.36,M.team)}
    else{for(let i=0;i<7;i++){const y=-.43+i*.143;g.cyl(0,y,0,.075,.075,h,M.log).cyl(0,y,h,.075,.005,.13,M.wood)}g.box(.08,0,.2,.04,1,.07,M.woodD).box(-.08,0,.2,.04,1,.07,M.woodD);if(lv>1)g.box(.09,0,h-.12,.04,1,.07,M.ironD);if(lv>2)for(let i=0;i<3;i++)g.push().t(.1,-.3+i*.3,.1).ry(.9).cyl(0,0,0,.035,.005,.4,M.brown).pop()}}
  else{const w=st?M.stone:M.log,t=st?M.stoneD:M.woodD;for(const s of[-1,1]){g.box(0,s*.4,0,.4,.2,h+.22,w);st?merl2(g,s*.4,h+.22,w):g.pyr(0,s*.4,h+.22,.44,.24,.16,M.woodD)}
    g.box(0,0,h-.02,.3,.62,.16,t);if(!open)g.box(0,0,0,.09,.62,h,lv>1?M.woodD:M.wood).box(.055,0,h*.28,.03,.62,.05,M.ironD).box(.055,0,h*.7,.03,.62,.05,M.ironD);
    else for(const s of[-1,1])g.push().t(0,s*.29,0).rz(s*1.35).box(0,-s*.14,0,.06,.28,h-.03,M.woodD).pop();
    if(lv>2)flag(g,0,-.4,h+.3,.45)}}
function merl2(g,y,z,m){for(const x of[-.13,.13])g.box(x,y,z,.12,.2,.1,m)}
const TRAPM={
 espinhos:(g,lv)=>{g.box(0,0,0,.86,.86,.03,M.woodD);const m=lv>1?M.iron:M.brown;for(let i=0;i<4;i++)for(let j=0;j<4;j++)g.cyl(-.3+i*.2,-.3+j*.2,.02,.04,.004,.15+lv*.04,m)},
 piche:(g,lv)=>{g.cyl(0,0,0,.44,.42,.02,M.dark).cyl(.08,-.05,.015,.22,.2,.015,flat('#3a2f3c')).sph(-.15,.12,.02,.07,.07,.04,M.black).sph(.18,.1,.02,.05,.05,.03,M.black);if(lv>1)g.cyl(-.33,-.33,0,.08,.08,.18,M.wood);if(lv>2)g.cyl(.33,.33,0,.08,.08,.18,M.wood)},
 barril:g=>{barrel(g,0,.12);barrel(g,.16,-.08);barrel(g,-.16,-.06);g.box(0,.12,.05,.17,.17,.04,M.ironD);g.cyl(0,0,.15,.075,.075,.18,M.red).cyl(0,0,.33,.012,.012,.07,M.white).sph(0,0,.41,.03,.03,.03,M.gFire)}};
/* castelo 4x4 */
function castle(g,lv){const W=M.stone,D=M.stoneD,h=.75+lv*.05,R=1.55;g.box(0,0,0,3.8,3.8,.05,flat('#a89a7c',.15));
  for(const s of[-1,1]){g.box(0,s*R,0,3.1,.32,h,W).box(s*R,0,0,.32,3.1,h,W);for(let i=0;i<9;i++)g.box(-1.2+i*.3,s*R+.1,h,.15,.1,.11,W).box(s*R+.1,-1.2+i*.3,h,.1,.15,.11,W)}
  for(const a of[-1,1])for(const b of[-1,1]){const th=1.15+lv*.1;g.cyl(a*R,b*R,0,.42,.37,th,W).cyl(a*R,b*R,th-.06,.37,.46,.12,D);if(lv>1)g.cyl(a*R,b*R,th+.06,.47,.01,.62,M.teamRoof).cyl(a*R,b*R,th+.6,.015,.015,.25,M.brown).box(a*R,b*R+.1,th+.72,.03,.2,.13,M.team);else for(let i=0;i<8;i++){const q=i*Math.PI/4;g.box(a*R+Math.cos(q)*.38,b*R+Math.sin(q)*.38,th+.06,.12,.12,.12,W)}
    g.box(a*R+.27,b*R+.27,th*.55,.09,.09,.2,M.dark)}
  // torre de menagem
  const k=1.45+lv*.12;g.box(-.15,-.15,0,1.45,1.45,k,W).box(-.15,-.15,k-.05,1.6,1.6,.1,D);g.push().t(-.15,-.15,0);merlons(g,k+.05,1.6,W,6,.13,.15);g.pop();
  for(const p of[-.5,.2]){g.box(p,.58,k*.62,.14,.03,.26,M.gWin).box(.58,p,k*.62,.03,.14,.26,M.gWin)}
  if(lv>2){g.box(-.15,-.15,k,.9,.9,.5,W);g.pyr(-.15,-.15,k+.5,1.06,1.06,.7,M.teamRoof).cyl(-.15,-.15,k+1.15,.02,.02,.35,M.gold).box(-.15,.0,k+1.33,.03,.3,.17,M.team)}else flag(g,-.15,-.15,k,.9);
  g.box(.6,-.15,.5,.03,.4,.7,M.team).box(.62,-.15,.72,.02,.16,.18,M.gold).box(-.15,.6,.5,.4,.03,.7,M.team).box(-.15,.62,.72,.16,.02,.18,M.gold);
  // portões visíveis
  for(const q of[0,1]){g.push();if(q)g.rz(-Math.PI/2);const y=q?R:R;g.box(0,y,0,.95,.5,h+.22,W);for(let i=0;i<4;i++)g.box(-.38+i*.255,y+.2,h+.22,.14,.1,.11,W);
    g.box(0,y+.25,0,.46,.03,.56,M.woodD).box(0,y+.26,.1,.46,.03,.05,M.ironD).box(0,y+.26,.36,.46,.03,.05,M.ironD);g.pop()}}
/* covil dos monstros */
function portal(g){for(let i=0;i<9;i++){const a=i/8*Math.PI;g.push().t(0,Math.cos(a)*.8,Math.sin(a)*1.05).rx(a).box(0,0,-.2,.5,.34,.42,M.rockD).pop()}g.sph(.1,-.95,0,.4,.35,.4,M.rockD).sph(.1,.95,0,.45,.35,.35,M.rockD);
  g.box(0,0,0,.08,1.35,.75,M.gPurp).box(.02,0,.2,.1,.9,.7,glow('#7a2fb8')).box(.05,0,.2,.1,.5,.5,glow('#2c0f4a'));for(const s of[-1,1])g.push().t(.2,s*.5,1.0).rx(-s*.4).cyl(0,0,0,.09,.01,.5,M.bone).pop();
  g.sph(.3,.75,.08,.09,.09,.09,M.bone).sph(.35,-.7,.08,.08,.08,.08,M.bone)}
/* cenário */
const DECO={
 carvalho:(g,v)=>{const s=.85+v*.13;g.sc(s).cyl(0,0,0,.08,.06,.45,M.trunk).sph(0,0,.72,.36,.36,.32,M.leafA).sph(.16,.12,.6,.25,.25,.22,M.leafA).sph(-.15,.1,.9,.24,.24,.2,M.leafA)},
 pinheiro:(g,v)=>{g.sc(.9+v*.13).cyl(0,0,0,.06,.05,.3,M.trunk).cyl(0,0,.22,.34,.12,.38,M.leafB).cyl(0,0,.5,.27,.08,.36,M.leafB).cyl(0,0,.78,.19,.01,.36,M.leafB)},
 pinheiroN:(g,v)=>{g.sc(.9+v*.13).cyl(0,0,0,.06,.05,.3,M.trunk).cyl(0,0,.22,.34,.12,.38,M.leafS).cyl(0,0,.5,.27,.08,.36,M.leafS).cyl(0,0,.78,.19,.01,.36,M.snow)},
 palmeira:(g,v)=>{g.sc(.95+v*.12);g.push().ry(.12).cyl(0,0,0,.06,.045,.95,M.trunk).t(0,0,.95);for(let i=0;i<7;i++)g.push().rz(i*.9+v).ry(1.15).box(0,0,0,.03,.12,.32,M.palm).t(0,0,.3).ry(.75).box(0,0,0,.03,.1,.26,M.palm).pop();g.sph(.05,.05,-.05,.05,.05,.05,M.brown).pop()},
 cato:(g,v)=>{g.sc(.8+v*.12).cyl(0,0,0,.09,.09,.6,M.cactus).sph(0,0,.6,.09,.09,.09,M.cactus);g.box(0,.14,.28,.09,.22,.08,M.cactus).cyl(0,.24,.28,.05,.05,.24,M.cactus);if(v&1)g.box(.12,0,.2,.2,.08,.08,M.cactus).cyl(.22,0,.2,.05,.05,.2,M.cactus)},
 morta:(g,v)=>{g.sc(.95+v*.12).cyl(0,0,0,.09,.05,.55,M.trunk);for(let i=0;i<5;i++)g.push().t(0,0,.35+i*.07).rz(i*2.1+v).ry(.8).cyl(0,0,0,.035,.012,.4,M.trunk).pop();if(v%2)g.sph(0,0,.75,.3,.3,.22,M.leafD)},
 rocha:(g,v)=>{g.sph(0,0,0,.34+v*.03,.3,.3,M.rock).sph(.2,.15,0,.2,.18,.16,M.rock);if(v>1)g.sph(-.2,.1,0,.18,.2,.24,M.rockD)}};
/* reino */
const KMODEL={
 castelo:(g,l)=>castle(g,l),
 forja:(g,l)=>{g.box(0,0,0,1.86,1.86,.03,flat('#8f7f66',.2));house(g,-.25,-.3,1.1,.95,.55+l*.07,.42,M.stone,l>1?tiles('#7c4a34'):M.thatch);g.box(.42,-.55,0,.34,.34,1.2+l*.12,brick('#8f5a42'));g.box(-.25,.18,0,.4,.03,.36,M.dark).sph(-.25,.2,.12,.12,.05,.1,M.gFire);g.box(.25,.6,0,.14,.14,.17,M.trunk).box(.25,.6,.17,.3,.14,.09,M.ironD);crate(g,.7,.3);barrel(g,.7,.6);if(l>1)g.box(-.7,.6,0,.4,.07,.24,M.woodD).box(-.8,.62,.05,.04,.04,.4,M.iron).box(-.65,.62,.05,.04,.04,.4,M.iron);if(l>2)flag(g,-.85,-.75,.95,.6)},
 quartel:(g,l)=>BMODEL.quartel(g,l),
 vigia:(g,l)=>{g.box(0,0,0,1.5,1.5,.05,M.stoneD);const h=1.1+l*.28;g.box(0,0,0,.95,.95,h,M.stone).box(0,0,h-.05,1.15,1.15,.1,M.stoneD);merlons(g,h+.05,1.15,M.stone,4,.13,.15);g.box(0,.48,0,.28,.03,.42,M.woodD);for(let z=.6;z<h-.2;z+=.42)g.box(.48,0,z,.03,.13,.22,M.gWin).box(0,.48,z+.05,.13,.03,.22,M.gWin);if(l>1){for(const a of[-1,1])for(const b of[-1,1])g.box(a*.38,b*.38,h+.05,.08,.08,.45,M.wood);g.pyr(0,0,h+.5,1.15,1.15,.5,M.teamRoof)}flag(g,l>1?0:.4,l>1?0:-.4,h+(l>1?.95:.05),.5)},
 arcana:(g,l)=>{const h=1.2+l*.25;g.cyl(0,0,0,.75,.7,.1,M.stoneD).cyl(0,0,.1,.5,.38,h,M.marble).cyl(0,0,h,.38,.56,.14,M.stoneD).cyl(0,0,h+.14,.5,.46,.28,M.marble).cyl(0,0,h+.42,.6,.01,.75,tiles('#5a3fa0'));for(let i=0;i<8;i++){const a=i*.785+.3;g.box(Math.cos(a)*.48,Math.sin(a)*.48,h+.2,.12,.12,.16,M.gIce)}g.sph(0,0,h+1.22,.09,.09,.09,M.gPurp);g.box(.33,.33,.1,.16,.16,.36,M.woodD);if(l>1)g.cyl(.6,-.35,0,.24,.2,.85,M.marble).cyl(.6,-.35,.85,.28,.01,.42,tiles('#5a3fa0'));if(l>2)g.cyl(-.4,.6,0,.24,.2,1.05,M.marble).cyl(-.4,.6,1.05,.28,.01,.42,tiles('#5a3fa0'))},
 mineiros:(g,l)=>BMODEL.mina(g,l),
 herois:(g,l)=>{g.box(0,0,0,1.8,1.8,.09,M.marble).box(0,0,.09,1.62,1.62,.09,M.marble).box(-.1,-.1,.18,1.1,1.1,.66+l*.06,M.marble);const h=.18+.66+l*.06;for(let i=0;i<4;i++){const p=-.65+i*.43;g.cyl(p,.68,.18,.07,.06,h-.18,M.white).cyl(.68,p,.18,.07,.06,h-.18,M.white)}g.box(0,0,h,1.6,1.6,.1,M.marble).gable(0,0,h+.1,1.6,1.7,.42,l>1?M.teamRoof:tiles('#a8553a'));g.box(-.1,.46,.18,.3,.03,.5,M.woodD);if(l>2)g.sph(.8,0,h+.42,.1,.1,.12,M.gold).sph(-.8,0,h+.42,.1,.1,.12,M.gold);for(const p of[-.45,.45])g.cyl(p,.86,.0,.05,.06,.3,M.gold).sph(p,.86,.36,.05,.05,.08,M.gFire)},
 casa0:g=>{house(g,0,0,.72,.6,.4,.36,M.plaster,M.thatch);g.box(0,.3,0,.15,.03,.28,M.woodD).box(.36,0,.18,.03,.13,.13,M.gWin)},
 casa1:g=>{house(g,0,0,.6,.76,.44,.38,M.plaster,tiles('#a8553a'),1);g.box(.3,0,0,.03,.15,.28,M.woodD).box(-.12,-.2,.5,.12,.12,.42,M.stoneD)},
 poco:g=>g.cyl(0,0,0,.2,.2,.2,M.stone).cyl(0,0,.2,.14,.14,.01,flat('#3a6f9a')).box(-.18,0,0,.04,.04,.55,M.brown).box(.18,0,0,.04,.04,.55,M.brown).gable(0,0,.52,.5,.4,.18,M.thatch),
 banca:g=>{for(const a of[-1,1])for(const b of[-1,1])g.box(a*.28,b*.2,0,.04,.04,.5,M.brown);g.box(0,.05,0,.6,.3,.22,M.woodH).gable(0,0,.5,.7,.56,.16,M.team);g.sph(-.15,.08,.25,.06,.06,.05,M.red).sph(0,.08,.25,.06,.06,.05,M.gold).sph(.15,.08,.25,.06,.06,.05,M.leafA)},
 campo:g=>{g.box(0,0,0,1.8,1.5,.03,flat('#8a6236',.25));for(let i=0;i<6;i++)g.box(0,-.6+i*.24,.02,1.7,.1,.13,i<3?M.thatch:M.leafA)},
 moinho:g=>{g.cyl(0,0,0,.42,.3,1.05,M.plaster).cyl(0,0,0,.44,.42,.12,M.stoneD).cyl(0,0,1.05,.36,.01,.42,M.thatch).box(.27,.27,0,.12,.12,.32,M.woodD)},
 pas:(g,_,f)=>{g.push().t(.0,.4,1.05).rx(-.0);const a=+f.slice(1)*Math.PI/12;for(let i=0;i<4;i++)g.push().ry(a+i*Math.PI/2).box(0,0,0,.05,.03,.62,M.brown).box(.08,0,.16,.14,.02,.44,M.white).pop();g.sph(0,.02,0,.05,.05,.05,M.brown).pop()},
};

/* ---------- cache de sprites ---------- */
const SPR=new Map();
function spr(key,fn,opt){let s=SPR.get(key);if(!s){const g=new Grp();fn(g);const e=NMK.test(key);s=render(g,e&&(nmQuer()||aoOn())?Object.assign({nm:nmQuer()?1:0,ao:aoOn()?key[0]==='u'?.3:key[0]==='p'?.12:.55:0},opt):opt);SPR.set(key,s)}return s}
const NMK=/^(u|wl|d|ob|oq|hs|cs|pv|vv)\|/;/* só o que aparece no terreno leva mapa de normais */
const unitSpr=(key,fn,dir,f)=>spr(`u|${key}|${dir}|${f}`,g=>{g.rz(dir*Math.PI/4);if(f[0]==='d'&&f.length===2)fCai(fn,g,f,key);else fn(g,f)},{outline:true});
const dirOf=(dx,dy)=>(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8;
