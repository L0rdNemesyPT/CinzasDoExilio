'use strict';
/* ===== SIMULAÇÃO DA DUNGEON (o herói joga sozinho) ===== */
let G=null;const STEP=1/30;
const FL=1,WA=2,LQ=3,OB=4;
/* ---------- gerar mapa ---------- */
function genMap(def,seed,trial){const R=rng(seed),r=()=>R(),C=13,K=5,N=C*K,t=new Uint8Array(N*N),bio=BIO[def.b],org=bio.fl==='org',ii=(a,b)=>Math.floor(a+r()*(b-a+1));
 const cells={},rooms=[],key=(x,y)=>x+','+y;let path;const want=trial?5:def.a===1&&def.l<4?6:ii(7,8);
 for(let tr=0;tr<300;tr++){let x=ii(0,K-1),y=ii(0,K-1);const p=[[x,y]],s=new Set([key(x,y)]);while(p.length<want){const o=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>[x+d[0],y+d[1]]).filter(q=>q[0]>=0&&q[1]>=0&&q[0]<K&&q[1]<K&&!s.has(key(...q)));if(!o.length)break;[x,y]=o[ii(0,o.length-1)];s.add(key(x,y));p.push([x,y])}if(p.length===want){path=p;break}}
 const mk=(c,main)=>{const boss=main===want-1,o={cx:c[0]*C+6+(boss?0:ii(-1,1)),cy:c[1]*C+6+(boss?0:ii(-1,1)),w:boss?5:main===0?3:ii(3,4),h:boss?5:main===0?3:ii(3,4),main,boss,start:main===0,vis:false,i:rooms.length};rooms.push(o);cells[key(...c)]=o;return o};
 const lk=[];path.forEach((c,i)=>{const o=mk(c,i);if(i)lk.push([rooms[i-1],o])});
 if(!trial){let nS=ii(2,4),g=0;while(nS>0&&g++<200){const a=path[ii(1,path.length-2)],d=[[1,0],[-1,0],[0,1],[0,-1]][ii(0,3)],q=[a[0]+d[0],a[1]+d[1]];if(q[0]<0||q[1]<0||q[0]>=K||q[1]>=K||cells[key(...q)])continue;const o=mk(q,-1);lk.push([cells[key(...a)],o]);nS--}}
 const set=(x,y)=>{if(x>0&&y>0&&x<N-1&&y<N-1)t[y*N+x]=FL};
 for(const o of rooms){if(org||o.boss&&r()<.3)for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const d=Math.hypot(x/(o.w+.6),y/(o.h+.6))+(noise0(o.cx+x,o.cy+y,seed)-.5)*.35;if(d<=1&&Math.abs(x)<7&&Math.abs(y)<7)set(o.cx+x,o.cy+y)}else for(let y=-o.h;y<=o.h;y++)for(let x=-o.w;x<=o.w;x++)set(o.cx+x,o.cy+y);for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)set(o.cx+x,o.cy+y)}
 for(const[a,b]of lk){let x=a.cx,y=a.cy;const w=1,put=()=>{for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)set(x+i,y+j)},hz=r()<.5;const go=h=>{if(h)while(x!==b.cx){x+=Math.sign(b.cx-x);put()}else while(y!==b.cy){y+=Math.sign(b.cy-y);put()}};
  if(Math.abs(a.cx-b.cx)>Math.abs(a.cy-b.cy)){const m=Math.round((a.cx+b.cx)/2);while(x!==m){x+=Math.sign(m-x);put()}go(0);go(1)}else{const m=Math.round((a.cy+b.cy)/2);while(y!==m){y+=Math.sign(m-y);put()}go(1);go(0)}}
 const at=(x,y)=>x<0||y<0||x>=N||y>=N?0:t[y*N+x],free8=(x,y,q=1)=>{for(let a=-q;a<=q;a++)for(let b=-q;b<=q;b++)if(at(x+a,y+b)!==FL)return false;return true};
 const deco=[];
 for(const o of rooms){ // poças e objetos, nunca a tapar passagens
  if(!o.start&&!o.boss&&r()<.45){const x=o.cx+ii(-2,1),y=o.cy+ii(-2,1);let ok=true;for(let a=-1;a<3;a++)for(let b=-1;b<3;b++)if(at(x+a,y+b)!==FL)ok=false;if(ok&&!(x<=o.cx&&x+1>=o.cx&&y<=o.cy&&y+1>=o.cy))for(let a=0;a<2;a++)for(let b=0;b<2;b++)t[(y+b)*N+x+a]=LQ}
  for(let i=0;i<(o.boss?9:7);i++){const x=o.cx+ii(-o.w,o.w),y=o.cy+ii(-o.h,o.h);if(Math.abs(x-o.cx)+Math.abs(y-o.cy)<3||!free8(x,y))continue;t[y*N+x]=OB;deco.push({x:x+.5,y:y+.5,k:bio.deco[ii(0,bio.deco.length-1)],v:ii(0,2)})}}
 /* chão sem ligação ao início vira obstáculo: nada nasce nem cai onde o herói não chega */
 {const ok=new Uint8Array(N*N),Q=[rooms[0].cy*N+rooms[0].cx];ok[Q[0]]=1;while(Q.length){const i=Q.pop();for(const j of[i-1,i+1,i-N,i+N])if(!ok[j]&&t[j]===FL){ok[j]=1;Q.push(j)}}for(let i=0;i<N*N;i++)if(t[i]===FL&&!ok[i])t[i]=0}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!at(x,y)){let n=false;for(let a=-1;a<2&&!n;a++)for(let b=-1;b<2;b++)if([FL,LQ,OB].includes(at(x+a,y+b))){n=true;break}if(n)t[y*N+x]=WA}
 return{N,t,rooms,deco,bio,b:def.b,start:rooms[0],bossR:rooms[want-1],see:new Uint8Array(N*N)}}
const noise0=(x,y,s)=>{const f=(a,b)=>hash(a+s%997,b-s%991),i=Math.floor(x/2),j=Math.floor(y/2),u=x/2-i,v=y/2-j;return lerp(lerp(f(i,j),f(i+1,j),u),lerp(f(i,j+1),f(i+1,j+1),u),v)};
/* ---------- navegação ---------- */
const walk=(x,y)=>{const m=G.map;x|=0;y|=0;return x>=0&&y>=0&&x<m.N&&y<m.N&&m.t[y*m.N+x]===FL};
function los(ax,ay,bx,by){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/.12);for(let i=1;i<n;i++){const k=i/n,x=lerp(ax,bx,k)|0,y=lerp(ay,by,k)|0,t=G.map.t[y*G.map.N+x];if(t===WA||t===0)return false}return true}
function losW(ax,ay,bx,by){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/.22),nx=-(by-ay)/(d||1)*.24,ny=(bx-ax)/(d||1)*.24;for(let i=1;i<=n;i++){const k=i/n,x=lerp(ax,bx,k),y=lerp(ay,by,k);if(!walk(x+nx,y+ny)||!walk(x-nx,y-ny))return false}return true}
const BQ=new Int32Array(65*65*2);
function field(tx,ty,max=999){const m=G.map,N=m.N,f=new Int16Array(N*N).fill(9999);tx|=0;ty|=0;if(!walk(tx,ty)){let b=null;for(let a=-2;a<3;a++)for(let c=-2;c<3;c++)if(walk(tx+a,ty+c)&&(!b||a*a+c*c<b[2]))b=[tx+a,ty+c,a*a+c*c];if(!b)return f;tx=b[0];ty=b[1]}let h=0,q=0;f[ty*N+tx]=0;BQ[q++]=ty*N+tx;
 while(h<q){const i=BQ[h++],x=i%N,y=i/N|0,d=f[i]+1;if(d>max)continue;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const j=(y+b)*N+x+a;if(m.t[j]!==FL||f[j]<=d)continue;if(a&&b&&(m.t[y*N+x+a]!==FL||m.t[(y+b)*N+x]!==FL))continue;f[j]=d;BQ[q++]=j}}return f}
function flow(f,x,y){const N=G.map.N,cx=x|0,cy=y|0;let b=f[cy*N+cx],bx=0,by=0;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){if(!a&&!c)continue;const j=(cy+c)*N+cx+a;if(f[j]>=b)continue;if(a&&c&&(f[cy*N+cx+a]===9999||f[(cy+c)*N+cx]===9999))continue;b=f[j];bx=a;by=c}if(!bx&&!by)return null;const X=cx+bx+.5-x,Y=cy+by+.5-y,l=Math.hypot(X,Y)||1;return[X/l,Y/l]}
function mv(u,dx,dy,s){const ox=u.x,oy=u.y,q=.2,nx=u.x+dx*s,ny=u.y+dy*s;if(walk(nx+Math.sign(dx)*q,u.y)||!walk(u.x,u.y))u.x=nx;if(walk(u.x,ny+Math.sign(dy)*q)||!walk(u.x,u.y))u.y=ny;const m=Math.hypot(u.x-ox,u.y-oy);if(m>.0005){u.dir=dirOf(dx,dy);u.mv=(u.mv||0)+m;u.mt=.12}return m}
function unstick(u){if(walk(u.x,u.y))return;const cx=u.x|0,cy=u.y|0;let b=null;for(let r=1;r<6&&!b;r++)for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)if(walk(cx+a,cy+c)){const d=a*a+c*c;if(!b||d<b[2])b=[cx+a+.5,cy+c+.5,d]}if(b){u.x=b[0];u.y=b[1]}}
/* ---------- começar ---------- */
function startDungeon(H,def,map){const at=map?atlSum():{},o={hp:1,dm:1,sp:1,pk:1,rr:1,res:0,mres:0,boss:1,reg:1,rar:0};if(map){for(const[k,v]of map.m){if(k==='res')o.res=v;else if(k==='mres')o.mres=v;else if(k==='reg')o.reg=1-v/100;else o[k]=1+v/100}o.rar=mapBonus(map)+(at.rar||0);o.pk*=1+(at.pk||0)/100;o.rr*=1+(at.rr||0)/100}
 const S=stats(H);if(o.res)S.resC=S.res.map(v=>Math.min(75,v-o.res));const seed=Math.random()*1e9|0;
 G={at,co:[],fog:0,def,mp:map,L:def.l,H,S,o,map:genMap(def,seed,def.trial),t:0,tm:[],dty:0,mobs:[],pr:[],zn:[],tg:[],fx:[],tx:[],dr:[],ob:[],gd:[],bl:[],bch:new Map(),id:1,shake:0,over:0,win:false,snd:[],run:{xp:0,gold:0,items:[],orb:{},gem:{h:0,a:0,s:0},rune:{},cur:{},maps:0,sold:0,soldG:0,kills:0,up:0,log:[]},hf:null,hfT:0,hfK:'',nm:0,endT:0,nTot:0};
 const m=G.map,s=m.start;G.h={x:s.cx+.5,y:s.cy+.5,hp:S.life,mp:S.mana,es:S.es,dir:1,mv:0,act:null,cd:{},roll:null,rcd:0,kt:0,buf:{},fl:{v:60,m:60,x:60,y:60},flu:null,leech:0,sinceHit:9,atk:0};
 loadBar();const ks=def.m;
 for(const r of m.rooms){if(r.start){r.vis=true;continue}if(r.boss){spawnBoss(r);continue}
  const n=Math.round((def.trial?2.6:def.l<4?1.6:2.3)*o.pk+Math.random()*.7);for(let i=0;i<n;i++)spawnPack(r,ks);
  if(!def.trial){const u=Math.random();if(r.main<0||u<.3)addOb('bau',r);else if(u<.42)addOb('santuario',r)}}
 if(!def.trial&&!def.pin){const rs=m.rooms.filter(r=>!r.start&&!r.boss),mp=map?1.35:1;for(const[k,l,p]of[['fenda',5,.32],['cofre',8,.3],['essencia',6,.28],['ritual',12,.24],['delirio',18,.2],['abismo',22,.22]])if(def.l>=l&&Math.random()<p*mp*(1+(at[k]||0)/100))addOb(k,pick(rs));if(def.l>=8&&Math.random()<.22*mp){const r=pick(rs),[x,y]=spot(r);mkMob(pick(['exilado','exilada']),x,y,2,r)}}
 for(let i=0;i<S.minN;i++)G.gd.push({x:G.h.x+rnd(-1,1),y:G.h.y+rnd(-1,1),dir:1,mv:0,atk:0,cd:0,i});for(const g of G.gd)unstick(g);
 G.nTot=G.mobs.length;reveal();return G}
function loadBar(){const H=G.H,S=G.S;G.bar=[];for(const b of H.bar)if(b&&H.sk[b.id]&&canUse(S,SK[b.id]))G.bar.push(skCalc(H,S,b.id,b.su));G.basic=skCalc(H,S,'b'+S.wg);const mn=G.bar.filter(c=>!c.k.buff);G.rngd=(mn.length?mn:[G.basic]).slice().sort((a,b)=>b.dps-a.dps)[0].k.rng>=4}
function spot(r,sp=1){const m=G.map;for(let i=0;i<60;i++){const x=r.cx+.5+rnd(-r.w,r.w)*sp,y=r.cy+.5+rnd(-r.h,r.h)*sp;if(walk(x,y))return[x,y]}return[r.cx+.5,r.cy+.5]}
function addOb(k,r){const m=G.map;for(let i=0;i<40;i++){const[x,y]=spot(r);const X=(x|0)+.5,Y=(y|0)+.5;if(!walk(X,Y)||Math.hypot(X-r.cx-.5,Y-r.cy-.5)<1.5||G.ob.some(o=>Math.hypot(o.x-X,o.y-Y)<2))continue;G.ob.push({k,x:X,y:Y,r,st:0,sk:pick(['dano','vel','vida','exp'])});return}}
function mkMob(k,x,y,rar,room,o={}){const b=MOB[k],L=G.L,e={id:G.id++,k,x,y,rar,room,b,mods:[],aw:!!o.aw,dir:ri(0,7),mv:Math.random()*4,atk:0,cd:rnd(0,1),wd:0,sb:0,r:b.r||(b.big?1.35:1.05),el:b.el||0,sp:b.sp*G.o.sp,dm:MDM(L)*b.dm*G.o.dm*[1,1.18,1.45][rar],mhp:MHP(L)*b.hp*G.o.hp*[1,2.1,6][rar],arm:b.arm||0,res:[0,0,0,0,0].map((_,i)=>i?Math.min(40,L*.35)*(i<4?1:.6)+G.o.mres:0),big:b.big};
 if(b.el)e.res[b.el]+=25;if(rar===2){const ks=Object.keys(RMOD).sort(()=>Math.random()-.5).slice(0,L<10?1:L<30?2:3);e.mods=ks;for(const q of ks){if(q==='rapido')e.sp*=1.4;if(q==='vigor')e.mhp*=1.6;if(q==='blind')e.arm=Math.min(.7,e.arm+.35);if(q==='fogo'||q==='gelo'||q==='raio'){const i={fogo:1,gelo:2,raio:3}[q];e.el=i;e.dm*=1.15;e.res[i]+=40}}}
 e.res=e.res.map(v=>Math.min(75,v));e.hp=e.mhp;e.sz=(b.big?.55:.38)*(rar===2?1.25:1);G.mobs.push(e);return e}
function spawnPack(r,ks){const k=pick(ks),b=MOB[k],[x,y]=spot(r,.8),u=Math.random(),rar=u<.09*G.o.rr*(1+G.L/80)?2:u<.3?1:0,n=b.big?ri(1,2):Math.round(ri(4,6)*(G.L<4?.7:1));
 for(let i=0;i<n;i++){let X=x+rnd(-1.3,1.3),Y=y+rnd(-1.3,1.3);if(!walk(X,Y)){X=x;Y=y}mkMob(k,X,Y,rar===2?(i===0?2:0):rar,r)}}
function spawnBoss(r){const def=G.def,id=def.boss||'guardiao',b=BOSS[id],L=G.L,B=G.o.boss;const e=mkMob(b.ad,r.cx+.5,r.cy+.5,0,r);Object.assign(e,{boss:1,bk:id,bn:b.n,el:b.el,mvs:b.mv,ad:b.ad,sp:b.sp,sz:.85,r:1.7,mhp:MHP(L)*(def.pin?75:def.trial?26:20+Math.min(20,L*.45))*G.o.hp*B,dm:MDM(L)*1.35*G.o.dm*B*(def.pin?1.3:1),arm:.2,mc:2.5,rar:3,mods:[]});e.hp=e.mhp;if(b.el)e.res[b.el]=Math.min(75,50+G.o.mres);G.boss=e;if(!def.trial){const n=ri(2,4);for(let i=0;i<n;i++){const[x,y]=spot(r);mkMob(b.ad,x,y,0,r)}}}
/* ---------- texto e efeitos ---------- */
const ftx=(x,y,s,c,big)=>{if(G.tx.length<40)G.tx.push({x:x+rnd(-.2,.2),y,s,c,t:0,big})},fxp=o=>{if(G.fx.length<160)G.fx.push(Object.assign({t:0,d:.5,z:0},o))},say=n=>{if(G.snd.length<12)G.snd.push(n)};
const burst=(x,y,c,n=6,z=.5)=>{for(let i=0;i<n;i++)fxp({k:'p',x,y,z,vx:rnd(-2,2),vy:rnd(-2,2),vz:rnd(1,3.5),c,d:rnd(.3,.6)})};
/* ---------- dano nos monstros ---------- */
function hurtMob(e,c,mul=1,o={}){if(e.dead)return 0;const H=G.h;let cr=Math.random()*100<c.crit,m=mul*(cr?c.cm:1);if(c.dbl&&Math.random()*100<c.dbl)m*=2;if(c.exec&&e.hp<e.mhp*.35)m*=1+c.exec/100;if(c.full&&e.hp>=e.mhp*.999)m*=1+c.full/100;if(e.shk>0)m*=1+e.shkV;if(H.buf.cry>0)m*=1.25;if(H.buf.dano>0)m*=1.4;if(H.hp<G.S.life*.5)m*=1+G.S.g('fxLow')/100;const cu=e.cur>0;if(cu)m*=1.2;if(c.gd&&H.buf.ofe>0)m*=1.5;
 let T=0;const p=[];for(let i=0;i<5;i++){let v=c.d[i]*m*rnd(.82,1.18);if(!v){p.push(0);continue}v*=i===0?1-e.arm:1-Math.max(-30,e.res[i]-(i<4?c.pen:0)-(cu?20:0))/100;p.push(v);T+=v}
 const bs=e.boss?.35:e.rar===2?.6:1,sz=e.mhp;
 if(p[1]&&Math.random()*100<c.ign+p[1]/sz*90){const v=p[1]*.38*c.ail*c.dot;if(!(e.ign>0)||v>e.ignV)e.ignV=v;e.ign=3}
 if(p[2]){e.chl=2.2;e.chV=Math.min(.45,.2+p[2]/sz*.5)*Math.min(1.4,c.ail);if(!(e.frz>0)&&!(e.fim>0)&&Math.random()<p[2]/sz*1.1*c.ail*bs){e.frz=e.boss?.7:1.5;e.fim=e.boss?8:3.5;fxp({k:'onda',x:e.x,y:e.y,r:.8,c:'#c8f0ff',d:.35})}}
 if(p[3]&&Math.random()<.12+p[3]/sz*1.2){e.shk=4;e.shkV=Math.max(e.shkV&&e.shk>0?e.shkV:0,Math.min(.6,(.12+p[3]/sz*.3)*c.shock*Math.min(1.5,c.ail)))}
 const pc=Math.max(0,c.pois);if(pc&&(p[0]+p[4])>0&&Math.random()*100<pc){e.psn=(e.psn||[]).filter(q=>q.t>0);if(e.psn.length<12)e.psn.push({t:3,v:(p[0]+p[4])*.3*c.dot*c.ail})}
 if(c.bleed&&p[0]&&Math.random()*100<c.bleed){const v=p[0]*.3*c.dot*c.ail;if(!(e.bld>0)||v>e.bldV)e.bldV=v;e.bld=4}
 e.sb+=T/sz*c.stun*(e.boss?.5:e.rar===2?.7:1);if(e.sb>=(e.boss?1:.55)&&!(e.stn>0)){e.sb=0;e.stn=e.boss?1.6:1.1;if(e.boss)ftx(e.x,e.y,'ATORDOADO','#ffe34a',1)}
 e.hp-=T;e.hit=.1;const gs=G.S.g;if(c.id&&!o.tr){if(gs('fxHitArc')&&(G.trT||0)<G.t&&Math.random()*100<gs('fxHitArc')){G.trT=G.t+.22;const v=rawC([0,0,0,c.hit*.55,0],{noEx:0,crit:c.crit,cm:c.cm});let n=0;for(const q of near(e.x,e.y,3.4,1)){if(q===e)continue;if(n++>2)break;fxp({k:'raio',x:e.x,y:e.y,z:.5,X:q.x,Y:q.y,Z:.5,s:Math.random(),d:.2});hurtMob(q,v)}if(!e.dead){fxp({k:'raio',x:e.x,y:e.y,z:3,X:e.x,Y:e.y,Z:.4,s:Math.random(),d:.2});hurtMob(e,v)}}if(cr&&gs('fxCritNova')&&(G.tnT||0)<G.t&&Math.random()*100<gs('fxCritNova')){G.tnT=G.t+.4;const v=rawC([0,0,c.hit*.6,0,0]);fxp({k:'gelo',x:e.x,y:e.y,r:2,d:.45});fxp({k:'onda',x:e.x,y:e.y,r:2,c:'#a8ecff',d:.3});for(const q of near(e.x,e.y,2))hurtMob(q,v)}}if(e.dead)return T;if(gs('fxCull')&&e.hp>0&&e.hp<e.mhp*gs('fxCull')/(e.boss?200:100)){e.hp=0;ftx(e.x,e.y,'Executado','#ff6a5a')}if(!e.aw)wake(e);if(c.leech)H.leech=Math.min(G.S.life*.5,H.leech+Math.min(T,e.mhp)*c.leech/100);
 if(A.cfg.sg&&T>0&&(e.gb||0)<G.t){e.gb=G.t+.09;const w=T/sz;bleed(e.x,e.y,e.boss?.9:e.big?.7:.45,blOf(e),cr||w>.35?5:w>.08||e.boss?3:1,Math.atan2(e.y-H.y,e.x-H.x),cr?1.25:1)}
 if(A.cfg.num&&(cr||Math.random()<.55||e.boss))ftx(e.x,e.y,Math.max(1,Math.round(T)),cr?'#ffd84a':ELC[p.indexOf(Math.max(...p))],cr);
 if(e.hp<=0)killMob(e,c);return T}
/* ---------- sangue: cada criatura tem o seu; as manchas ficam no chão até ao fim ---------- */
const BLC={r:['#9c1a14','#6a0e0c','#c8362a'],v:['#6a9a24','#3f6414','#a4d048'],o:['#c8bc9c','#8e8468','#ece4cc'],p:['#8a8478','#5c574e','#b4aea0'],x:['#7a34b0','#4a1a74','#b46cf0'],a:['#8fc0d0','#5a8a9c','#d0f0f8'],n:['#4a1814','#2c0c0c','#c8502a']};
const BLK={esqueleto:'o',arqueiro:'o',mumia:'o',reiosso:'o',farao:'o',abismoB:'o',golemP:'p',golemE:'p',guardiao:'p',aranha:'v',escorpiao:'v',planta:'v',rainhaE:'v',maeA:'v',espetro:'a',delirioB:'a',caranguejo:'a',olho:'x',vazio:'x',fendaB:'x',demonio:'n',diabrete:'n',dragao:'n',soberano:'n'};
const blOf=e=>BLK[e.boss?e.bk:e.k]||'r',stain=(x,y,r,k,g)=>{if(A.cfg.sg&&G.bl.length<90)G.bl.push({x,y,r:r*(A.cfg.sg>1?1.35:1),k,g:g?0:-1,s:Math.random()*999|0})};
/* gotas que voam para longe de quem bate e pintam o chão onde caem */
function bleed(x,y,z,k,n,a,v=1){if(!A.cfg.sg)return;if(A.cfg.sg>1)n=Math.ceil(n*1.8);for(let i=0;i<n&&G.fx.length<120;i++){const q=a==null?Math.random()*6.28:a+rnd(-.75,.75),s=rnd(.5,2.6)*v;fxp({k:'p',b:k,s:Math.random()<.3?3:2,x,y,z:z+rnd(-.12,.12),vx:Math.cos(q)*s,vy:Math.sin(q)*s,vz:rnd(.8,3),c:BLC[k][Math.random()*3|0],d:1.4})}}
function dotMob(e,v){if(e.bld>0&&(e.gt||0)<G.t){e.gt=G.t+.22;stain(e.x+rnd(-.2,.2),e.y+rnd(-.2,.2),.09,blOf(e))}e.hp-=v;if(e.hp<=0)killMob(e)}
function wake(e){e.aw=1;for(const q of G.mobs)if(!q.aw&&!q.dead&&(Math.hypot(q.x-e.x,q.y-e.y)<3.2||e.boss&&q.room===e.room))q.aw=1;if(e.boss&&!e.sn){e.sn=1;say('trompa');G.ban={t:0,s:e.bn,b:1}}}
const near=(x,y,r,f)=>{const o=[];for(const e of G.mobs)if(!e.dead&&Math.hypot(e.x-x,e.y-y)<=r+e.sz*.6)o.push(e);return f?o.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)):o};
const rawC=(d,o={})=>Object.assign({d,crit:0,cm:1.6,dbl:0,pen:0,ign:0,ail:1,dot:1,shock:1,pois:0,bleed:0,stun:0,leech:0,noEx:1},o);
const FLK=[['fvida','v'],['fmana','m'],['elixir1','x'],['elixir2','y']];
function xpF(lv,L){const s=3+lv/16,d=Math.max(0,Math.abs(lv-L)-s);return d?Math.pow((lv+5)/(lv+5+Math.pow(d,2.5)),1.5):1}
function killMob(e,c){if(e.dead)return;e.dead=1;cnt('k');if(e.boss)cnt('b');G.co.push({x:e.x,y:e.y,t:G.t});if(G.co.length>24)G.co.shift();if(G.fog>0)G.fogK=(G.fogK||0)+1;const H=G.H,h=G.h,R=G.run,g=G.S.g;G.nm++;R.kills++;H.kills++;const w=e.boss?(G.def.pin?70:30):[1,1.9,6][e.rar],x=Math.max(1,Math.round(XPM(G.L)*w*xpF(H.lv,G.L)*(h.buf.exp>0?1.5:1)*(1+(g('xpP')+(G.at.xp||0))/100)*(e.add?.25:1)));R.xp+=x;
 const up=gainXp(H,x);if(up){R.up+=up;say('up');G.ban={t:0,s:'Nível '+H.lv,b:0};fxp({k:'onda',x:h.x,y:h.y,r:3,c:'#ffd95a',d:.8});refresh();h.hp=G.S.life;h.mp=G.S.mana}
 if(e.rar===2&&g('fxHead')){for(const q of e.mods)addTmp('h_'+q,g('fxHead'),HEAD[q]);if(e.mods.length)ftx(h.x,h.y,'Poder roubado: '+e.mods.map(q=>RMOD[q].n).join(', '),'#ffd84a',1)}if(g('fxFrenzy')){const a=G.tm.find(q=>q.id==='fr'),n=Math.min(g('fxFrenzy'),(a?a.n:0)+1);addTmp('fr',6,a&&a.n===n?a.st:{dmgP:4*n,as:3*n,cs:3*n});G.tm.find(q=>q.id==='fr').n=n}
 h.hp=Math.min(G.S.life,h.hp+g('lok'));h.mp=Math.min(G.S.mana,h.mp+g('mok'));const q=[2,4,10,30][e.rar]*(1+g('chgR')/100);for(const[s,z]of FLK){const i=H.eq[s];if(i)h.fl[z]=Math.min(60,h.fl[z]+q*icalc(i).chg)}
 fxp({k:'corpo',x:e.x,y:e.y,m:e.boss?e.bk:e.k,boss:e.boss,dir:e.dir,rar:e.rar,d:.7});if(A.cfg.sg){const q=blOf(e);bleed(e.x,e.y,.4,q,e.boss?26:e.big?11:6,null,e.boss?1.5:1);stain(e.x,e.y,e.boss?1.15:e.big?.62:e.rar===2?.5:.36,q,1)}else burst(e.x,e.y,'#b8a88c',e.boss?20:5);
 const ex=(d,r,col)=>{for(const q of near(e.x,e.y,r))if(!q.dead)hurtMob(q,rawC(d));fxp({k:'expl',x:e.x,y:e.y,r,d:.4,c:col})};
 if(!c||!c.noEx){const pw=e.mhp*(e.boss?0:e.rar===2?.04:.11);if(H.aur.includes('brasa'))ex([0,pw*(1+g('fireP')/200),0,0,0],1.5);if(H.aur.includes('trovoada')){const v=near(e.x,e.y,3,1).slice(0,3);for(const q of v){fxp({k:'raio',x:e.x,y:e.y,z:.5,X:q.x,Y:q.y,Z:.5,s:Math.random(),d:.2});hurtMob(q,rawC([0,0,0,pw*(1+g('lightP')/200),0]))}}if(g('fxExpl')&&Math.random()*100<g('fxExpl'))ex([e.mhp*(e.boss?0:.1),0,0,0,0],1.7)}
 if(e.mods.includes('expl'))G.tg.push({k:'c',x:e.x,y:e.y,r:1.9,t:0,dl:1.1,dm:e.dm*1.5,el:1});
 dropLoot(e);if(e.boss)bossDown(e)}
/* efeitos com duração: frascos, elixires, poderes roubados */
function addTmp(id,t,st){const e=G.tm.find(q=>q.id===id);if(e){e.t=Math.max(e.t,t);if(e.st!==st){e.st=st;G.dty=1}}else{G.tm.push({id,t,st});G.dty=1}}
const HEAD={rapido:{ms:20,as:12,cs:12},vigor:{lifeP:15,regenP:1},blind:{arP:60,dr:6},fogo:{gF:18},gelo:{gC:18},raio:{gL:18},regen:{regenP:3},vamp:{leech:1.5},expl:{fxExpl:35},furia:{dmgP:40}};
function refresh(){const H=G.H,o=G.S;G.dty=0;G.S=stats(H,null,G.tm);if(G.o.res)G.S.resC=G.S.res.map(v=>Math.min(75,v-G.o.res));loadBar()}
function bossDown(e){say('vitoria');G.shake=.8;G.bossDead=1;for(const q of G.mobs)if(q.add&&!q.dead){q.dead=1;fxp({k:'corpo',x:q.x,y:q.y,m:q.k,dir:q.dir,rar:0,d:.6})}G.tg=[];G.pr=G.pr.filter(p=>!p.foe);G.ban={t:0,s:e.bn+' derrotado',b:1}}
/* ---------- loot ---------- */
function drop(x,y,o){for(let i=0;i<14;i++){const a=Math.random()*6.28,r=rnd(.2,1.1),X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(walk(X,Y)){o.x=X;o.y=Y;break}}if(o.x==null){const u={x,y};unstick(u);o.x=u.x;o.y=u.y}o.t=0;G.dr.push(o)}
function dropLoot(e,src){const L=G.L,q=src?3:[1,2,5.5,0][e.rar],rar=G.S.g('rar')+G.o.rar+(e.rar===2||src?60:0),x=e.x,y=e.y,c=G.H.c,P=p=>Math.random()<p*(e.add?.15:1);const orb=()=>{const ks=Object.keys(ORB);return wpick(ks,k=>ORB[k].w*(L<8&&!['trans','aum','sucata','alq'].includes(k)?.12:1))};
 const it=o=>{const i=rollItem(L,Object.assign({c,rar},o));drop(x,y,{k:'item',it:i})},gem=()=>{const r=Math.random();drop(x,y,{k:'gem',g:r<.5?'h':r<.72?'a':'s',l:gemLv(L)})};
 if(e.boss){for(let i=0,n=ri(4,6)+(G.at.boss||0);i<n;i++)it({rar:rar+120});it({r:2});for(let i=0;i<ri(2,4);i++)drop(x,y,{k:'orb',o:orb()});gem();if(P(.5))gem();drop(x,y,{k:'gold',n:Math.round((20+L*7)*rnd(.8,1.3))});
  const di=DUNG.findIndex(d=>d.id===G.def.id),_=0;const UL=di>=0?UQ.filter(u=>u.src===di):UQ.filter(u=>uWild(u)&&u.il<=L&&u.il>L-34);if(UL.length&&P(((G.def.trial?.08:.15)+rar/2500)*(1+(G.at.uni||0)/100)))drop(x,y,{k:'item',it:mkUniq(uPick(UL),L)});if(G.def.pin){const pb=G.def.pk;drop(x,y,{k:'item',it:mkUniq(uPick(UQ.filter(u=>pb==='vazio'?u.vz||uWild(u)&&u.il>=70:u.pb===pb)),L)});for(let i=0;i<4;i++)drop(x,y,{k:'orb',o:pick(['exal','divino','caos','exal'])})}
  if(L>=47){const T=G.mp?G.mp.t:0;drop(x,y,{k:'map',m:mkMap(T+(P(.55+(G.at.sobe||0)/100)?1:0)||1)});if(P(.35*(1+(G.at.mapa||0)/100)))drop(x,y,{k:'map',m:mkMap(Math.max(1,T))})}if(G.mp&&G.mp.t>=11&&P(.4*(1+(G.at.key||0)/100)))drop(x,y,{k:'key'});return}
 if(P(.3*q))drop(x,y,{k:'gold',n:Math.round((2+L*.9)*rnd(.7,1.4)*(q>3?3:1))});let n=.085*q*(1+G.o.rar/250);while(n>0){if(Math.random()<n)it();n--}if(P(.05*q*(1+(G.at.orbe||0)/100)))drop(x,y,{k:'orb',o:orb()});if(e.k==='exilado'||e.k==='exilada'){for(let i=0;i<3;i++)it({rar:rar+150});it({r:2})}if(L>=10&&P(.004*q))drop(x,y,{k:'cur',c:'ess',id:pick(Object.keys(ESS))});if(P(.012*q))gem();if(P(.009*q))drop(x,y,{k:'rune',r:pick(Object.keys(RUNE))});if(L>=47&&P(.012*q*(1+(G.at.mapa||0)/100)))drop(x,y,{k:'map',m:mkMap(Math.max(1,(G.mp?G.mp.t:0)-ri(0,1)))})}
const logL=(s,c)=>{G.run.log.push({s,c,t:G.t});if(G.run.log.length>5)G.run.log.shift()};
const STMAX=200;
function takeItem(it,R,log){const f=A.filt,H=Hc();let a=f['r'+it.r];const b=BASE[it.b];if(b.jk&&it.r<3){a='guarda';if(it.r===0){it.r=1;addAff(it);addAff(it)}}else if(it.r<3&&it.il<f.min&&!isFl(b))a='vende';
 if(it.u&&!A.uq[it.u]){A.uq[it.u]=1;a='guarda';if(G&&R===G.run){G.ban={t:0,s:itName(it),b:1};say('vitoria');R.nu=(R.nu||0)+1}}else if(isFl(b)&&it.r<3)a=fits(H,it)&&cmpItem(H,it).p>.01?'guarda':'vende';else if(!b.jk&&f.up&&a!=='guarda'&&fits(H,it)){const c=cmpItem(H,it);if(c.p>.02)a='guarda'}
 if(a==='guarda'&&A.stash.length>=STMAX)a='vende';
 if(a==='guarda'){it.nw=1;A.stash.push(it);R.items.push(it);log&&log(itName(it),RC[it.r])}else if(a==='desf'){const o=salvage(it);for(const k in o){A.orb[k]=(A.orb[k]||0)+o[k];R.orb[k]=(R.orb[k]||0)+o[k]}}else if(a==='vende'){const g=sellV(it);A.gold+=g;R.soldG+=g;R.sold++}}
function pickup(d){const R=G.run;if(d.k==='cur'){const o=A[d.c],n=d.n||1,q=CUR[d.c][d.id];o[d.id]=(o[d.id]||0)+n;R.cur[d.c+':'+d.id]=(R.cur[d.c+':'+d.id]||0)+n;logL((n>1?n+'× ':'')+q.n,q.c);say('gema')}else if(d.k==='gold'){const n=Math.round(d.n*(1+((G.at.ouro||0)+G.S.g('goldP')+G.S.g('fxGold'))/100));A.gold+=n;R.gold+=n;say('ouro')}else if(d.k==='orb'){A.orb[d.o]=(A.orb[d.o]||0)+1;R.orb[d.o]=(R.orb[d.o]||0)+1;logL(ORB[d.o].n,ORB[d.o].c);say('gema')}
 else if(d.k==='gem'){if(d.g==='s')A.unc.s++;else A.unc[d.g][d.l]=(A.unc[d.g][d.l]||0)+1;R.gem[d.g]++;logL(d.g==='s'?'Gema de Suporte':(d.g==='h'?'Gema de Habilidade':'Gema de Aura')+' Nv. '+d.l,'#5affd8');say('gema')}
 else if(d.k==='rune'){A.rune[d.r]=(A.rune[d.r]||0)+1;R.rune[d.r]=(R.rune[d.r]||0)+1;logL(RUNE[d.r].n,RUNE[d.r].c);say('gema')}else if(d.k==='map'){A.maps.push(d.m);if(A.maps.length>60){A.maps.sort((a,b)=>b.t-a.t||b.r-a.r);A.maps.length=60}R.maps++;logL('Mapa de Nível '+d.m.t,'#e8c890')}else if(d.k==='key'){A.key++;logL('Fragmento do Vazio','#c57aff')}
 else takeItem(d.it,R,logL)}
/* ---------- habilidades do herói ---------- */
function shoot(c,x,y,a,o={}){G.pr.push(Object.assign({x,y,z:.55,dx:Math.cos(a),dy:Math.sin(a),v:c.k.pj==='faisca'?7.5:11.5,l:1.15*(c.k.rng+2)/(c.k.pj==='faisca'?7.5:11.5),c,mul:1,pc:c.pierce,ch:c.chain,hs:new Set(),k:c.k.pj||(c.k.conv?['','fogo','gelo','raio','caos'][c.k.conv.findIndex(v=>v)+1]+'S':'seta')},o))}
function arcL(x,y,e,c,n,mul,z=.5){let px=x,py=y;const hs=new Set();while(e&&n-->0){fxp({k:'raio',x:px,y:py,z,X:e.x,Y:e.y,Z:.5,s:Math.random(),d:.22});hs.add(e);px=e.x;py=e.y;hurtMob(e,c,mul);mul*=.92;e=near(px,py,3.6,1).find(q=>!hs.has(q))}}
function cast(c,tx,ty,tg,mul=1){const h=G.h,k=c.k,a=Math.atan2(ty-h.y,tx-h.x);
 switch(k.k){
 case'arc':{let n=0;for(const e of near(h.x,h.y,k.rng+.25))if(Math.abs(angd(Math.atan2(e.y-h.y,e.x-h.x),a))<k.arc||Math.hypot(e.x-h.x,e.y-h.y)<.5){hurtMob(e,c,mul);n++;if(k.raios&&n===1)arcL(e.x,e.y,near(e.x,e.y,3.6,1).find(q=>q!==e),c,k.raios,.55*mul)}fxp({k:'corte',x:h.x,y:h.y,a,r:k.rng,w:k.arc,c:k.ic?k.ic[1]:'#e8e0d0',d:.18});say('golpe');break}
 case'slam':{const X=h.x+Math.cos(a)*Math.min(1.1,Math.hypot(tx-h.x,ty-h.y)),Y=h.y+Math.sin(a)*Math.min(1.1,Math.hypot(tx-h.x,ty-h.y));for(const e of near(X,Y,c.r))hurtMob(e,c,mul);fxp({k:k.conv?'expl':'pedras',x:X,y:Y,r:c.r,d:.45});G.shake=Math.max(G.shake,.18);say('boom');if(k.after)G.zn.push({k:'fenda',x:X,y:Y,r:c.r*1.15,t:0,dur:1,burst:k.after*mul,c});if(k.bolas)for(let i=0;i<k.bolas;i++)shoot(c,X,Y,a+(i-(k.bolas-1)/2)*.75,{mul:.45*mul,k:'fogo',l:.4,v:8,ex:.9});break}
 case'spin':break;
 case'leap':case'dash':{for(const e of near(h.x,h.y,c.r))hurtMob(e,c,mul);fxp({k:'pedras',x:h.x,y:h.y,r:c.r,d:.45});G.shake=Math.max(G.shake,.25);say('boom');break}
 case'corpse':{const L=G.co.filter(q=>G.t-q.t<7&&Math.hypot(q.x-tx,q.y-ty)<c.r+1).slice(-3);for(const q of L){q.t=-99;for(const e of near(q.x,q.y,c.r))hurtMob(e,c,mul);fxp({k:'expl',x:q.x,y:q.y,r:c.r,d:.4});burst(q.x,q.y,'#e8e0c8',6)}G.co=G.co.filter(q=>q.t>0);G.shake=Math.max(G.shake,.15);say('boom');break}
 case'cry':if(k.ofe){h.buf.ofe=k.dur;fxp({k:'onda',x:h.x,y:h.y,r:3.4,c:'#ff4a6a',d:.5});say('trompa');break}h.buf.cry=k.dur;fxp({k:'onda',x:h.x,y:h.y,r:3.4,c:'#ffd84a',d:.5});say('trompa');break;
 case'proj':{const n=c.n,sp=k.spr?k.spr*(1+(n-k.n0)*.08):n>1?.16*(n-1):0;for(let i=0;i<n;i++)shoot(c,h.x+Math.cos(a)*.3,h.y+Math.sin(a)*.3,a+(n>1?(i/(n-1)-.5)*sp:0)+(k.pj==='faisca'?rnd(-.12,.12):0),{mul});say(k.tp==='b'?'flecha':'magia');break}
 case'rain':for(let i=0;i<k.n0;i++){const q=Math.random()*6.28,r=Math.sqrt(Math.random())*c.area*(i?1:.15);G.zn.push({k:'chuva',x:tx+Math.cos(q)*r,y:ty+Math.sin(q)*r,r:c.r,t:0,dur:.3+i*.09,burst:mul,c})}say('flecha');break;
 case'nova':for(const e of near(h.x,h.y,c.r))hurtMob(e,c,mul);fxp({k:'onda',x:h.x,y:h.y,r:c.r,c:'#a8ecff',d:.4});fxp({k:'gelo',x:h.x,y:h.y,r:c.r,d:.5});say('hab');break;
 case'arcl':if(tg&&!tg.dead)arcL(h.x,h.y,tg,c,c.ch+1,mul,.9);say('raio');break;
 case'comet':G.zn.push({k:'cometa',vis:k.vis,x0:h.x,y0:h.y,x:tx,y:ty,r:c.r,t:0,dur:k.vis?.5:.75,burst:mul,c});say('hab');break;
 case'zone':G.zn.push({k:k.vis||'fogo',x:tx,y:ty,r:c.r,t:0,dur:k.dur,tk:.6,nx:0,mul:mul*.62,c});say('hab');break;
 case'orb':G.zn.push({k:'orbe',vis:k.vis,x:tx,y:ty,r:c.r,t:0,dur:k.dur,tk:.4,nx:.1,mul,c});say('hab');break;
 case'curse':for(const e of near(tx,ty,c.r+.5))e.cur=k.dur;fxp({k:'onda',x:tx,y:ty,r:c.r,c:'#c57aff',d:.6});say('magia');break}}
const angd=(a,b)=>{let d=(a-b)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;return d};
function projHit(p,e){const c=p.c,k=c.k;hurtMob(e,c,p.mul);p.hs.add(e);const ex=p.ex||c.ex;if(ex&&!(p.boom&&!p.ex)){p.boom=1;const fire=k.el===1||k.conv&&k.conv[0]||p.ex;for(const q of near(e.x,e.y,ex))if(q!==e)hurtMob(q,c,p.mul*.75);fxp(fire?{k:'expl',x:e.x,y:e.y,r:ex,d:.35}:{k:'gelo',x:e.x,y:e.y,r:ex,d:.5});if(!fire)fxp({k:'onda',x:e.x,y:e.y,r:ex,c:'#a8ecff',d:.3});say('boom')}
 if(k.raios&&!p.arc){p.arc=1;arcL(e.x,e.y,near(e.x,e.y,3.4,1).find(q=>q!==e),c,k.raios,.5*p.mul)}
 if(c.cloud&&!p.cl){p.cl=1;G.zn.push({k:'nuvem',x:e.x,y:e.y,r:c.cloud,t:0,dur:3.5,tk:.7,nx:.2,mul:.3,c})}
 if(p.pc>0){p.pc--;return}if(p.ch>0){const n=near(e.x,e.y,4.2,1).find(q=>!p.hs.has(q)&&los(e.x,e.y,q.x,q.y));if(n){p.ch--;const a=Math.atan2(n.y-e.y,n.x-e.x);p.dx=Math.cos(a);p.dy=Math.sin(a);p.l=.7;return}}p.l=0}
/* ---------- dano no herói ---------- */
function hurtHero(dm,el,o={}){const h=G.h,S=G.S,g=S.g;if(G.over||h.roll&&!o.dot)return;let v=dm*rnd(.85,1.15)*(G.fog>0?1.2:1);
 if(!o.dot){if(S.dodge&&Math.random()*100<S.dodge||Math.random()<S.evC*(o.area?.5:1)){ftx(h.x,h.y,'Evitou','#b8ffb0');return}if(S.block&&Math.random()*100<S.block){if(g('fxBlockLife'))h.hp=Math.min(S.life,h.hp+S.life*g('fxBlockLife')/100);ftx(h.x,h.y,'Bloqueio','#c8d8ff');fxp({k:'corte',x:h.x,y:h.y,a:0,r:.7,w:3,c:'#dfe8ff',d:.12});return}}
 if(el===0){const p=Math.min(60,g('physT'))/100,a=v*(1-p);v=a*(1-Math.min(.8,S.ar/(S.ar+4.2*a)))+v*p*(1-S.resC[3]/100)}else v*=1-S.resC[el]/100;v*=(1-S.dr/100)*(h.buf.cry>0?.82:1);
 h.sinceHit=0;if(h.es>0&&(el!==4||g('fxFull'))){const a=Math.min(h.es,v);h.es-=a;v-=a}if(g('fxMoM')&&h.mp>0){const a=Math.min(h.mp,v*Math.min(60,g('fxMoM'))/100);h.mp-=a;v-=a}h.hp-=v;if(!o.dot&&v>S.life*.02)bleed(h.x,h.y,.5,'r',v>S.life*.15?6:2,o.src?Math.atan2(h.y-o.src.y,h.x-o.src.x):null);if(!o.dot){h.hit=.12;G.shake=Math.max(G.shake,Math.min(.35,v/S.life));if(o.src&&!o.src.dead&&g('thorns'))hurtMob(o.src,rawC([g('thorns'),0,0,0,0]));if(v>S.life*.08)ftx(h.x,h.y,Math.round(v),'#ff5a4a',v>S.life*.25)}
 if(el===2&&!o.dot&&!g('fxNoFrz')&&v>S.life*.1)h.chl=1.5;
 if(h.hp<=0){if(A.omOn.morte&&A.om.morte>0&&!h.rev){h.rev=1;A.om.morte--;if(!A.om.morte)A.omOn.morte=0;h.hp=S.life*.5;h.es=S.es;h.roll={t:0,x:0,y:0};ftx(h.x,h.y,'REGRESSO','#8cffb0',1);fxp({k:'onda',x:h.x,y:h.y,r:4,c:'#8cffb0',d:.8});return}if(g('fxSave')&&!h.saved){h.saved=1;h.hp=S.life*g('fxSave')/100;ftx(h.x,h.y,'SALVO','#ffe48a',1);fxp({k:'onda',x:h.x,y:h.y,r:3,c:'#ffe48a',d:.6});return}h.hp=0;G.over=1;G.win=false;G.endT=1.8;G.H.deaths++;say('derrota');bleed(h.x,h.y,.5,'r',14);stain(h.x,h.y,.6,'r',1);fxp({k:'corpo',x:h.x,y:h.y,hero:1,dir:h.dir,d:1.8})}}
/* ---------- decisões do herói ---------- */
function goField(x,y){const k=(x|0)+','+(y|0);if(G.hfK!==k){G.hfK=k;G.hf=field(x,y)}return G.hf}
function heroGo(x,y,dt,sp=1){const h=G.h,v=3.1*G.S.ms*sp*(h.buf.vel>0?1.35:1)*(h.chl>0?.8:1)*dt;if(losW(h.x,h.y,x,y)){const d=Math.hypot(x-h.x,y-h.y);if(d<.05)return 0;return mv(h,(x-h.x)/d,(y-h.y)/d,Math.min(v,d))}const f=flow(goField(x,y),h.x,h.y);if(f)return mv(h,f[0],f[1],v);const d=Math.hypot(x-h.x,y-h.y)||1;return mv(h,(x-h.x)/d,(y-h.y)/d,v)}
function choose(tg){const h=G.h,d=Math.hypot(tg.x-h.x,tg.y-h.y)-tg.sz*.6,life=G.S.g('fxLife'),free=G.S.g('fxFree');let best=null,bv=0;const nT=(r)=>near(tg.x,tg.y,r).length,nH=r=>near(h.x,h.y,r).length;
 for(const c of G.bar){const k=c.k;if(h.cd[c.id]>0)continue;if(!free&&(life?h.hp<c.mana+G.S.life*.25:h.mp<c.mana))continue;let v=0;
  if(k.k==='cry'){if(k.ofe?(h.buf.ofe>0||!G.gd.length):h.buf.cry>0)continue;if(nH(5)<3&&!(tg.rar>=2))continue;v=1e12}
  else if(k.k==='curse'){if(d>k.rng||tg.cur>0||!(tg.rar>=2||nT(c.r)>=5))continue;v=1e11}
  else{if(k.k==='nova'||k.k==='spin'){if(d>c.r*.85)continue}else if(d>k.rng)continue;if(k.tp!=='m'&&!los(h.x,h.y,tg.x,tg.y))continue;let n=1;
   switch(k.k){case'arc':n=Math.max(1,near(h.x,h.y,k.rng+.2).length*(k.arc>1.3?.8:.6));break;case'slam':n=nT(c.r)*(1+(k.after||0)*.8)+(k.bolas?1:0);break;case'spin':n=nH(c.r)*k.hits;break;case'leap':if(d<1.8&&nT(c.r)<3)continue;if(!losW(h.x,h.y,tg.x,tg.y)&&!walk(tg.x,tg.y))continue;n=nT(c.r)*1.5;break;case'dash':if(!losW(h.x,h.y,tg.x,tg.y)||d<1.4)continue;n=nT(c.r)*1.6;break;
    case'proj':{const m=nT(2.4);n=1+Math.min(m-1,(c.n-1)*.7+c.pierce*.35+c.chain*.7+(k.raios?k.raios*.4:0));if(c.ex)n+=(nT(c.ex)-1)*.75;if(k.spr&&d<2)n=Math.max(n,Math.min(c.n*.6,3));if(c.cloud)n*=1.2;break}
    case'rain':n=nT(c.area)*2.2;break;case'corpse':{const q=G.co.filter(q=>G.t-q.t<7&&Math.hypot(q.x-tg.x,q.y-tg.y)<c.r+1).length;if(!q)continue;n=nT(c.r)*Math.min(3,q)*.8;break}case'nova':n=nH(c.r);break;case'arcl':n=Math.min(c.ch+1,nT(3.6))*.9;break;case'comet':n=nT(c.r)*(tg.rar>=2||nT(c.r)>3?1:.3);break;case'zone':if(G.zn.some(z=>z.c&&z.c.id===c.id&&Math.hypot(z.x-tg.x,z.y-tg.y)<1.5))continue;n=nT(c.r)*4;break;case'orb':n=Math.min(4,nT(c.r))*6;break}
   v=c.hit*(1+c.crit/100*(c.cm-1))*n/c.time;const need=near(tg.x,tg.y,3).reduce((a,e)=>a+e.hp,0);v=Math.min(v,need*1.2/c.time+1);v*=1-Math.min(.35,c.mana/Math.max(1,h.mp)*.35)}
  if(v>bv){bv=v;best=c}}
 if(!best){const c=G.basic;if(d<=c.k.rng&&(c.k.tp==='m'||los(h.x,h.y,tg.x,tg.y)))best=c}return best}
function begin(c,tg){const h=G.h,k=c.k,tm=c.time/(h.buf.vel>0?1.25:1);if(G.S.g('fxFree'));else if(G.S.g('fxLife'))h.hp=Math.max(1,h.hp-c.mana);else h.mp-=c.mana;if(c.cd)h.cd[c.id]=c.cd;h.dir=dirOf(tg.x-h.x,tg.y-h.y);h.act={c,t:0,d:tm,tg,tx:tg.x,ty:tg.y,x0:h.x,y0:h.y,dn:0,n:0};if(k.k==='leap'){const a=Math.atan2(h.y-tg.y,h.x-tg.x);let X=tg.x+Math.cos(a)*.6,Y=tg.y+Math.sin(a)*.6;if(!walk(X,Y)){X=tg.x;Y=tg.y}h.act.X=X;h.act.Y=Y}}
function heroAct(dt){const h=G.h,a=h.act,c=a.c,k=c.k;a.t+=dt;const p=a.t/a.d;h.atk=clamp(1-p,0,1);
 if(k.k==='spin'){h.dir=Math.floor(a.t*22)%8;const e=near(h.x,h.y,5,1)[0];if(e&&Math.hypot(e.x-h.x,e.y-h.y)>.8){const d=h.dir;heroGo(e.x,e.y,dt,.75);h.dir=d}if(p>=(a.n+.6)/k.hits&&a.n<k.hits){a.n++;for(const e of near(h.x,h.y,c.r))hurtMob(e,c);fxp({k:'corte',x:h.x,y:h.y,a:a.t*22,r:c.r,w:3,c:k.ic[1],d:.16});say('golpe')}}
 else if(k.k==='leap'){const q=clamp(p/.7,0,1);h.x=lerp(a.x0,a.X,q);h.y=lerp(a.y0,a.Y,q);h.z=Math.sin(q*3.14)*1.3;if(q>=1&&!a.dn){a.dn=1;h.z=0;unstick(h);cast(c,a.X,a.Y,a.tg)}}
 else if(k.k==='dash'){if(!a.dn){const d=Math.hypot(a.tg.x-h.x,a.tg.y-h.y);if(d<1||a.t>.9){a.dn=1;a.t=a.d*.8;cast(c,h.x,h.y,a.tg)}else{a.t=Math.min(a.t,a.d*.75)+dt*.01;a.z=(a.z||0)+dt;mv(h,(a.tg.x-h.x)/d,(a.tg.y-h.y)/d,13*dt);if(a.z>.8){a.dn=1;a.t=a.d;cast(c,h.x,h.y,a.tg)}}}}
 else if(p>=.5&&!a.dn){a.dn=1;let tx=a.tx,ty=a.ty;if(!a.tg.dead){tx=a.tg.x;ty=a.tg.y}cast(c,tx,ty,a.tg);if(c.echo&&Math.random()*100<c.echo)G.zn.push({k:'eco',t:0,dur:.15,fn:()=>cast(c,tx,ty,a.tg,.9)})}
 if(a.t>=a.d){h.act=null;h.atk=0;h.z=0}}
function danger(){const h=G.h;let b=null;for(const g of G.tg){if(g.t<.22)continue;let in_=false,ax=0,ay=0;if(g.k==='c'){const d=Math.hypot(h.x-g.x,h.y-g.y);if(d<g.r+.35){in_=true;ax=(h.x-g.x)/(d||1);ay=(h.y-g.y)/(d||1);if(d<.15){const q=Math.random()*6.28;ax=Math.cos(q);ay=Math.sin(q)}}}else{const X=h.x-g.x,Y=h.y-g.y,u=X*Math.cos(g.a)+Y*Math.sin(g.a),v=-X*Math.sin(g.a)+Y*Math.cos(g.a);if(u>-.3&&u<g.len+.3&&Math.abs(v)<g.w+.35){in_=true;const s=v<0?-1:1;ax=-Math.sin(g.a)*s;ay=Math.cos(g.a)*s}}if(in_&&(!b||g.dl-g.t<b.l))b={l:g.dl-g.t,ax,ay,g}}return b}
function goodDir(x,y,ax,ay,D){let b=null;for(let i=0;i<9;i++){const s=(i&1?1:-1)*Math.ceil(i/2)*.4,c=Math.cos(s),q=Math.sin(s),X=ax*c-ay*q,Y=ax*q+ay*c;let d=0;while(d<D&&walk(x+X*(d+.3),y+Y*(d+.3)))d+=.3;const v=d-Math.abs(s)*.5;if(!b||v>b.v)b={v,X,Y}}return b}
function heroStep(dt){const h=G.h,S=G.S,g=S.g,cf=A.cfg;
 for(const k in h.cd)h.cd[k]-=dt;for(const k in h.buf)h.buf[k]-=dt;h.rcd-=dt;h.kt-=dt;h.hit-=dt;h.mt-=dt;h.chl-=dt;h.sinceHit+=dt;
 const rg=G.o.reg*(h.buf.vida>0?4:1);h.hp=Math.min(S.life,h.hp+S.regen*rg*dt);h.mp=Math.min(S.mana,h.mp+S.manaR*rg*dt);if(h.leech>0){const v=Math.min(h.leech,S.life*.16*dt);h.leech-=v;h.hp=Math.min(S.life,h.hp+v)}if(h.sinceHit>2.6)h.es=Math.min(S.es,h.es+S.es*.2*dt);
 for(const[s,q]of[['fvida','v'],['fmana','m']]){const it=G.H.eq[s];if(!it)continue;const f=q==='v'?h.hp/S.life<cf.hp/100:h.mp/S.mana<cf.mp/100;const kk='f'+q;if(h[kk]>0){h[kk]-=dt;const v=h[kk+'V']*dt;if(q==='v')h.hp=Math.min(S.life,h.hp+v);else h.mp=Math.min(S.mana,h.mp+v)}else if(f&&h.fl[q]>=icalc(it).cost){const c=icalc(it),R=c.heal*(1+g('flask')/100)*(q==='m'?1+S.mana/900:1),n=Math.min(1,.23+(c.lo.f_ins||0)/100);h.fl[q]-=c.cost;h[kk]=2;h[kk+'V']=R*(1-n)/2;if(q==='v')h.hp=Math.min(S.life,h.hp+R*n);else h.mp=Math.min(S.mana,h.mp+R*n);if(c.has)addTmp('f'+q,c.dur,c.us);if(c.lo.f_full)h.ffull=2;fxp({k:'cura',x:h.x,y:h.y,c:q==='v'?'#ff7a6a':'#7ab8ff',d:.6})}}
 if(h.ffull>0){h.ffull-=dt;if(h.ffull<=0){h.hp=S.life;fxp({k:'onda',x:h.x,y:h.y,r:1.6,c:'#ff6a5a',d:.5})}}
 if(!g('fxMage')&&h.tg&&!h.tg.dead&&(h.tg.rar>=2||(h.xT=(h.xT||0)-dt)<=0&&(h.xT=.4,near(h.x,h.y,5).length>=4)))for(const[s,q]of[['elixir1','x'],['elixir2','y']]){const it=G.H.eq[s];if(!it)continue;const c=icalc(it),id='e_'+(it.u||BASE[it.b].ek);if(h.fl[q]>=c.cost&&!G.tm.some(t=>t.id===id)){h.fl[q]-=c.cost;addTmp(id,c.dur,c.us);const cl=uOf(it)?uOf(it).c[1]:BASE[it.b].ec;fxp({k:'cura',x:h.x,y:h.y,c:cl,d:.7});fxp({k:'onda',x:h.x,y:h.y,r:1.1,c:cl,d:.4});say('gema')}}
 if(g('fxTrail')&&h.mt>0&&(h.trl=(h.trl||0)-dt)<=0){h.trl=.35;G.zn.push({k:'fogo',x:h.x,y:h.y,r:.75,t:0,dur:2.2,tk:.55,nx:.1,mul:1,c:rawC([0,WD(G.H.lv)*.4*(1+(g('fireP')+g('eleP')+g('dmgP')+g('areaP'))/100),0,0,0],{ign:5,noEx:0})})}
 if(h.roll){const r=h.roll;r.t+=dt;mv(h,r.x,r.y,8.2*dt);if(r.t>=.32){h.roll=null;unstick(h)}return}
 const dg=danger();if(dg&&dg.l<.75&&h.rcd<=0&&!(h.act&&h.act.c.k.k==='leap')){const b=goodDir(h.x,h.y,dg.ax,dg.ay,2.6);h.roll={t:0,x:b.X,y:b.Y};h.rcd=3;h.act=null;h.atk=0;h.z=0;return}
 if(h.act){h.wt=(h.wt||0)+dt;heroAct(dt);return}
 if(dg&&dg.g.dm>S.life*.12){const b=goodDir(h.x,h.y,dg.ax,dg.ay,2);mv(h,b.X,b.Y,3.1*S.ms*dt);return}
 // alvo
 let tg=null,bd=1e9,far=null,fd=1e9;for(const e of G.mobs){if(e.dead||!e.aw)continue;const d=Math.hypot(e.x-h.x,e.y-h.y);if(d<9.5&&los(h.x,h.y,e.x,e.y)){const w=d-(e===h.tg?1.2:0)-(e.rar===2?.6:0);if(w<bd){bd=w;tg=e}}else if(d<fd){fd=d;far=e}}h.tg=tg;
 if(tg){const d=Math.hypot(tg.x-h.x,tg.y-h.y);
  if(G.rngd){const cl=near(h.x,h.y,2.2,1)[0];if(h.kit>0){h.kit-=dt;const b=h.kd;if(mv(h,b.X,b.Y,3.1*S.ms*dt)>.01)return;h.kit=0}else if(cl&&h.kt<=0&&!(cl.frz>0)){h.kt=1.7;const a=Math.atan2(h.y-cl.y,h.x-cl.x),b=goodDir(h.x,h.y,Math.cos(a),Math.sin(a),2.4);if(b.v>1){h.kit=.42;h.kd=b;return}}}
  /* se os golpes não chegam ao alvo (uma esquina pelo meio), aproxima-se à força */
  if(h.wtg!==tg||tg.hp<h.whp-.5){h.wtg=tg;h.whp=tg.hp;h.wt=0}else h.wt+=dt;if(h.wt>4&&h.wt<7&&d>1.1&&!(tg.frz>0)){heroGo(tg.x,tg.y,dt);return}if(h.wt>=7)h.wt=0;
  const c=choose(tg);if(c){begin(c,tg);return}
  const main=G.bar.filter(c=>!c.k.buff&&!(c.cd>0));const want=G.rngd?5.2:1.2;if(d>want*.8||!los(h.x,h.y,tg.x,tg.y))heroGo(tg.x,tg.y,dt);else heroGo(tg.x,tg.y,dt);return}
 if(far&&fd<14){heroGo(far.x,far.y,dt);return}
 // explorar
 if(!G.goal||G.goal.dn()){G.goal=null;const f=field(h.x,h.y),N=G.map.N,D=(x,y)=>f[(y|0)*N+(x|0)];let b=null,bv=1e9;const rs=G.map.rooms.filter(r=>!r.vis&&!r.boss&&(cf.expl||r.main>=0));
  for(const o of G.ob)if(!o.st&&(o.r.vis||cf.expl)&&(cf.expl||D(o.x,o.y)<9)){const v=D(o.x,o.y)-4;if(v<bv){bv=v;b={x:o.x,y:o.y,o,dn:()=>o.st>0}}}
  for(const r of rs){const v=D(r.cx+.5,r.cy+.5)+(r.main>=0?r.main*.4+2:0);if(v<bv){bv=v;b={x:r.cx+.5,y:r.cy+.5,r,dn:()=>r.vis}}}
  if(!b&&!G.bossDead){const r=G.map.bossR;b={x:r.cx+.5,y:r.cy+.5,dn:()=>G.bossDead};if(G.boss&&!G.boss.aw&&Math.hypot(h.x-r.cx,h.y-r.cy)<4)wake(G.boss)}
  if(!b){const e=G.dr[0];if(e)b={x:e.x,y:e.y,dn:()=>!G.dr.includes(e)};else if(!G.over){G.over=1;G.win=true;G.endT=1}}G.goal=b}
 if(G.goal){const q=G.goal,d=Math.hypot(q.x-h.x,q.y-h.y);if(q.r&&d<2.2)q.r.vis=true;if(q.o&&d<1.05)useOb(q.o);else{const m=heroGo(q.x,q.y,dt);if(m<.004){h.stk=(h.stk||0)+dt;if(h.stk>1.5){h.stk=0;unstick(h);G.hfK='';if(q.r)q.r.vis=true;if(q.o&&d<2.5)useOb(q.o);const a=Math.random()*6.28;mv(h,Math.cos(a),Math.sin(a),.5)}}else h.stk=0}}}
function useOb(o){if(o.st)return;o.st=1;o.tt=G.t;const n={dano:'Santuário da Ira',vel:'Santuário da Pressa',vida:'Santuário da Vida',exp:'Santuário do Saber'};
 if(o.k==='bau'){say('gema');dropLoot({x:o.x,y:o.y,rar:0},1);burst(o.x,o.y,'#ffd95a',10,.4)}else if(o.k==='santuario'){G.h.buf[o.sk]=18;ftx(o.x,o.y,n[o.sk],'#ffe48a',1);fxp({k:'onda',x:o.x,y:o.y,r:2.5,c:'#ffe48a',d:.7});say('up')}
 else if(o.k==='essencia'){ftx(o.x,o.y,'Essência libertada','#8fe0ff',1);say('trompa');burst(o.x,o.y,'#a8e8ff',14,.6);const e=mkMob(pick(G.def.m),o.x,o.y,2,o.r,{aw:1});e.amb=o;o.wv=0}
 else if(o.k==='ritual'){ftx(o.x,o.y,'Ritual','#ff5a5a',1);say('trompa');o.wv=3}else if(o.k==='abismo'){ftx(o.x,o.y,'O Abismo abre-se','#8cff8a',1);say('trompa');o.wv=3;o.ox=o.x;o.oy=o.y}
 else if(o.k==='delirio'){ftx(o.x,o.y,'Delírio','#e8f0ff',1);say('trompa');G.fog=35+(G.at.delT||0);G.fogK=0;G.fogN=2;G.fogO=o}
 else if(o.k==='cofre'){ftx(o.x,o.y,'Emboscada!','#ff8a5a',1);say('trompa');amb(o,8,1);o.w=1}else if(o.k==='fenda'){ftx(o.x,o.y,'Fenda aberta!','#c57aff',1);say('trompa');o.f=9+(G.at.fendaT||0);o.nx=0;fxp({k:'onda',x:o.x,y:o.y,r:5,c:'#c57aff',d:.9})}}
function amb(o,n,m){for(let i=0;i<n;i++){const a=i/n*6.28,X=o.x+Math.cos(a)*rnd(1.8,2.8),Y=o.y+Math.sin(a)*rnd(1.8,2.8);if(!walk(X,Y))continue;const e=mkMob(pick(G.def.m),X,Y,Math.random()<.06?2:Math.random()<.3?1:0,o.r,{aw:1});e.amb=o;fxp({k:'onda',x:X,y:Y,r:.7,c:m===2?'#c57aff':'#ff8a5a',d:.35})}}
/* prémios das mecânicas */
function mechDone(o){const L=G.L,k=o.k,F=(n,x=o)=>{if(L>=50&&!G.def.pin)drop(x.x,x.y,{k:'cur',c:'frag',id:k,n:n+(G.at[k+'F']||0)})};
 if(k==='essencia'){const n=1+(Math.random()<.35?1:0)+(L>55?1:0);for(let i=0;i<n;i++)drop(o.x,o.y,{k:'cur',c:'ess',id:pick(Object.keys(ESS))});say('gema');return}
 cnt(k);if(k==='fenda')F(ri(1,3));
 if(k==='ritual'){const n=Math.round((12+L*.8)*(1+(G.at.tri||0)/100)*rnd(.85,1.2));A.trib+=n;G.run.trib=(G.run.trib||0)+n;ftx(o.x,o.y,'+'+n+' de Tributo','#ff8a7a',1);logL('+'+n+' de Tributo','#ff8a7a');F(ri(1,3));dropLoot({x:o.x,y:o.y,rar:0},1);if(Math.random()<.12)drop(o.x,o.y,{k:'cur',c:'om',id:pick(Object.keys(OMN))});say('gema')}
 if(k==='abismo'){const n=1+(G.at.osso||0);for(let i=0;i<n;i++)drop(o.x,o.y,{k:'orb',o:'osso'});F(ri(1,3));dropLoot({x:o.x,y:o.y,rar:0},1);say('gema')}
 if(k==='delirio'){const n=clamp(1+Math.floor((G.fogK||0)/12),1,4)+(G.at.emo||0),h=G.h;for(let i=0;i<n;i++)drop(h.x,h.y,{k:'cur',c:'emo',id:pick(Object.keys(EMO))});F(ri(1,3),h);dropLoot({x:h.x,y:h.y,rar:0},1);say('gema')}}
/* ---------- monstros ---------- */
function mobShoot(e,a,k,dm){G.pr.push({x:e.x+Math.cos(a)*.3,y:e.y+Math.sin(a)*.3,z:e.b.fly||e.boss?.8:.55,dx:Math.cos(a),dy:Math.sin(a),v:5.6,l:1.9,foe:e,dm,el:e.el,k:k||'bola'})}
const PJE=['seta','bola','gelo','raio','caos'];
function bossMove(e){const h=G.h,rage=e.hp<e.mhp*.45;let k=pick(e.mvs);if(k===e.lm)k=pick(e.mvs);e.lm=k;const a=Math.atan2(h.y-e.y,h.x-e.x),D=e.dm,T=(o)=>G.tg.push(Object.assign({t:0,el:e.el,src:e},o));e.dir=dirOf(h.x-e.x,h.y-e.y);e.mc=(rage?2.2:3.1)+rnd(0,.7);e.hold=1;e.atkT=1;
 if(k==='smash')T({k:'c',x:h.x,y:h.y,r:2,dl:1,dm:D*2.4});else if(k==='nova'){T({k:'c',x:e.x,y:e.y,r:rage?4.3:3.6,dl:1.35,dm:D*2.1});e.hold=1.35}else if(k==='leque'){const n=rage?11:7;e.vol={t:.45,n,a}}else if(k==='chama')T({k:'l',x:e.x,y:e.y,a,len:7.5,w:.95,dl:1.05,dm:D*2.2});
 else if(k==='carga'){const len=Math.min(8,Math.hypot(h.x-e.x,h.y-e.y)+1.2);T({k:'l',x:e.x,y:e.y,a,len,w:.8,dl:.85,dm:D*2.1,dash:1});e.hold=.9}else if(k==='chuva'){const n=rage?10:7;for(let i=0;i<n;i++){const q=Math.random()*6.28,r=i?rnd(.8,4.2):0;T({k:'c',x:h.x+Math.cos(q)*r,y:h.y+Math.sin(q)*r,r:1.25,dl:.95+i*.13,dm:D*1.6})}}
 else{const n=rage?5:3;let c=G.mobs.filter(q=>q.add&&!q.dead).length;for(let i=0;i<n&&c<8;i++,c++){const q=Math.random()*6.28,X=e.x+Math.cos(q)*2,Y=e.y+Math.sin(q)*2;if(walk(X,Y)){const m=mkMob(e.ad,X,Y,0,e.room,{aw:1});m.add=1;m.mhp*=.6;m.hp=m.mhp;fxp({k:'onda',x:X,y:Y,r:.8,c:'#c57aff',d:.4})}}}}
function mobStep(e,dt){const h=G.h;e.hit-=dt;e.mt-=dt;
 if(e.ign>0){e.ign-=dt;dotMob(e,e.ignV*(1-Math.min(.75,e.res[1]/100))*dt)}if(e.dead)return;if(e.bld>0){e.bld-=dt;dotMob(e,e.bldV*dt)}if(e.dead)return;if(e.psn&&e.psn.length){let v=0;for(const p of e.psn){p.t-=dt;v+=p.v}if(e.psn[0].t<=0)e.psn.shift();dotMob(e,v*(1-Math.min(.75,e.res[4]/100))*dt)}if(e.dead)return;
 for(const k of['chl','shk','cur','fim'])if(e[k]>0)e[k]-=dt;if(e.mods.includes('regen')&&e.hp<e.mhp)e.hp+=e.mhp*.012*dt;
 if(e.frz>0){e.frz-=dt;return}if(e.stn>0){e.stn-=dt;e.wd=0;e.atk=0;return}
 const d=Math.hypot(h.x-e.x,h.y-e.y);if(!e.aw){if(d<(e.boss?5.2:6.8)&&los(e.x,e.y,h.x,h.y))wake(e);return}if(G.over&&!G.win)return;
 const sl=e.chl>0?1-e.chV:1,fur=e.fur>0?1.3:1;if(e.fur>0)e.fur-=dt;if(e.mods.includes('furia')&&(e.ft=(e.ft||0)-dt)<=0){e.ft=1;for(const q of near(e.x,e.y,4))q.fur=1.3}
 e.cd-=dt*sl*fur;if(e.atkT>0){e.atkT-=dt;e.atk=clamp(e.atkT,0,1)}
 if(e.boss){e.mc-=dt*sl;if(e.vol){e.vol.t-=dt;if(e.vol.t<=0){const v=e.vol;e.vol=null;for(let i=0;i<v.n;i++)mobShoot(e,v.a+(i/(v.n-1)-.5)*1.5,PJE[e.el],e.dm*.85);say('magia')}}if(e.hold>0){e.hold-=dt;return}if(e.mc<=0&&d<9){bossMove(e);return}}
 if(e.wd>0){e.wd-=dt*sl;e.atk=clamp(e.wd/e.wd0,0,1);if(e.wd<=0){e.atk=0;const dm=e.dm*(e.boss?1:1);if(e.b.pj&&!e.boss)mobShoot(e,Math.atan2(h.y-e.y,h.x-e.x)+rnd(-.06,.06),e.b.pj==='bola'&&e.el>1?PJE[e.el]:e.b.pj,dm);else if(d<=e.r+.55){hurtHero(dm,e.el,{src:e});if(e.mods.includes('vamp'))e.hp=Math.min(e.mhp,e.hp+e.mhp*.05)}}return}
 const rn=e.b.pj&&!e.boss;if(d<=e.r&&e.cd<=0&&(!rn||los(e.x,e.y,h.x,h.y))){e.cd=e.b.at*rnd(.9,1.2);e.dir=dirOf(h.x-e.x,h.y-e.y);if(!e.boss&&(e.big||e.rar===2)&&Math.random()<.3){G.tg.push({k:'c',x:h.x,y:h.y,r:1.5,t:0,dl:.95,dm:e.dm*1.7,el:e.el,src:e});e.wd=.95;e.wd0=.95;e.wd=.9;e.atkT=.9;e.cd+=.6;e.noHit=1;e.wd=0;return}e.wd=e.wd0=.38;return}
 let vx=0,vy=0;if(d>e.r*(rn?.85:.8)||rn&&!los(e.x,e.y,h.x,h.y)){if(d<7&&losW(e.x,e.y,h.x,h.y)){vx=(h.x-e.x)/d;vy=(h.y-e.y)/d}else{const f=flow(G.mf,e.x,e.y);if(f){vx=f[0];vy=f[1]}}}else e.dir=dirOf(h.x-e.x,h.y-e.y);
 for(const q of G.mobs){if(q===e||q.dead||!q.aw)continue;const X=e.x-q.x,Y=e.y-q.y,r=(e.sz+q.sz)*.95;if(X>r||X<-r||Y>r||Y<-r)continue;const l=Math.hypot(X,Y);if(l<r&&l>.001){vx+=X/l*(1-l/r)*1.6;vy+=Y/l*(1-l/r)*1.6}}
 const l=Math.hypot(vx,vy);if(l>.12){const dd=e.dir;mv(e,vx/l,vy/l,Math.min(1,l)*e.sp*sl*fur*dt);if(d<=e.r)e.dir=dd}}
/* ---------- passo ---------- */
function reveal(){const h=G.h,m=G.map,N=m.N,cx=h.x|0,cy=h.y|0;for(let y=Math.max(0,cy-7);y<=Math.min(N-1,cy+7);y++)for(let x=Math.max(0,cx-7);x<=Math.min(N-1,cx+7);x++)if((x-cx)**2+(y-cy)**2<50)m.see[y*N+x]=1}
function step(dt){G.t+=dt;if(G.fog>0&&!G.over){G.fog-=dt;G.fogN-=dt;if(G.fogN<=0&&G.fog>4){G.fogN=4.5;amb({x:G.h.x,y:G.h.y,r:G.fogO.r},4,2)}if(G.fog<=0||G.bossDead){G.fog=0;mechDone(G.fogO)}}if(G.tm.length){for(const t of G.tm)t.t-=dt;if(G.tm.some(t=>t.t<=0)){G.tm=G.tm.filter(t=>t.t>0);G.dty=1}}if(G.dty&&!G.over&&(G.rfT=(G.rfT||0)-dt)<=0){G.rfT=.2;refresh()}if(G.shake>0)G.shake-=dt;if(G.ban){G.ban.t+=dt;if(G.ban.t>2.4)G.ban=null}const h=G.h;
 if(!G.over)heroStep(dt);if(!G)return;
 G.hfT-=dt;const k=(h.x|0)+','+(h.y|0);if(!G.mf||G.hfT<=0&&k!==G.mk){G.mk=k;G.hfT=.25;G.mf=field(h.x,h.y,22);reveal()}
 for(const e of G.mobs)if(!e.dead)mobStep(e,dt);if(G.mobs.some(e=>e.dead))G.mobs=G.mobs.filter(e=>!e.dead);
 // guardiões
 for(const g of G.gd){g.cd-=dt;g.mt-=dt;if(g.atk>0)g.atk=Math.max(0,g.atk-dt*2);let t=null,b=7;for(const e of G.mobs)if(e.aw){const q=Math.hypot(e.x-g.x,e.y-g.y);if(q<b&&Math.hypot(e.x-h.x,e.y-h.y)<8){b=q;t=e}}if(t&&b<1.1+t.sz){g.dir=dirOf(t.x-g.x,t.y-g.y);if(g.cd<=0){g.cd=h.buf.ofe>0?.6:.95;g.atk=1;hurtMob(t,rawC([G.S.minD,0,0,0,0],{crit:8,noEx:0,gd:1}))}}else{const X=t?t.x:h.x+Math.cos(g.i*2.1)*1.3,Y=t?t.y:h.y+Math.sin(g.i*2.1)*1.3,q=Math.hypot(X-g.x,Y-g.y);if(Math.hypot(h.x-g.x,h.y-g.y)>9){g.x=h.x;g.y=h.y;fxp({k:'onda',x:g.x,y:g.y,r:.7,c:'#c8ffd8',d:.3})}else if(q>.35){if(losW(g.x,g.y,X,Y))mv(g,(X-g.x)/q,(Y-g.y)/q,Math.min(q,3.7*dt));else{const f=flow(G.mf,g.x,g.y);if(f)mv(g,f[0],f[1],3.7*dt)}}}}
 // projéteis
 for(const p of G.pr){p.l-=dt;p.x+=p.dx*p.v*dt;p.y+=p.dy*p.v*dt;const t=G.map.t[(p.y|0)*G.map.N+(p.x|0)];if(t===WA||t===0||t===undefined){if(p.c&&(p.ex||p.c.ex)&&!p.boom){p.boom=1;const r=p.ex||p.c.ex;for(const q of near(p.x,p.y,r))hurtMob(q,p.c,p.mul*.75);fxp({k:p.c.k.el===1||p.ex||p.c.k.conv&&p.c.k.conv[0]?'expl':'gelo',x:p.x-p.dx*.2,y:p.y-p.dy*.2,r,d:.35})}p.l=0;continue}
  if(p.foe){if(Math.hypot(p.x-h.x,p.y-h.y)<.42&&!h.roll){p.l=0;hurtHero(p.dm,p.el,{src:null})}}else for(const e of G.mobs)if(!e.dead&&!p.hs.has(e)&&Math.hypot(e.x-p.x,e.y-p.y)<.32+e.sz*.45){projHit(p,e);if(p.l<=0)break}}
 G.pr=G.pr.filter(p=>p.l>0);
 // zonas
 for(const z of G.zn){z.t+=dt;if(z.tk&&z.t>=z.nx){z.nx+=z.tk;if(z.vis==='si'){fxp({k:'onda',x:z.x,y:z.y,r:z.r,c:'#ffe48a',d:.35});for(const e of near(z.x,z.y,z.r))hurtMob(e,z.c,z.mul)}else if(z.k==='orbe'){const v=near(z.x,z.y,z.r+1,1).slice(0,3);for(const e of v){fxp({k:'raio',x:z.x,y:z.y,z:.9,X:e.x,Y:e.y,Z:.5,s:Math.random(),d:.16});hurtMob(e,z.c,z.mul)}}else for(const e of near(z.x,z.y,z.r))hurtMob(e,z.c,z.mul)}
  if(z.t>=z.dur&&z.burst){for(const e of near(z.x,z.y,z.r))hurtMob(e,z.c,z.burst);if(z.k==='fenda'){fxp({k:'pedras',x:z.x,y:z.y,r:z.r,d:.5});say('boom')}else if(z.vis==='gr'){fxp({k:'expl',x:z.x,y:z.y,r:z.r,d:.45});G.shake=Math.max(G.shake,.25);say('boom')}else if(z.k==='cometa'){fxp({k:'gelo',x:z.x,y:z.y,r:z.r,d:.7});fxp({k:'onda',x:z.x,y:z.y,r:z.r,c:'#d8f6ff',d:.45});G.shake=.4;say('boom')}else fxp({k:'chuvaH',x:z.x,y:z.y,r:z.r,d:.25})}if(z.fn&&z.t>=z.dur&&!G.over)z.fn()}
 G.zn=G.zn.filter(z=>z.t<z.dur);
 // avisos dos inimigos
 for(const g of G.tg){g.t+=dt;if(g.src&&g.src.dead){g.t=99;g.dm=0}if(g.t>=g.dl){if(g.dm){let i=false;if(g.k==='c'){i=Math.hypot(h.x-g.x,h.y-g.y)<g.r+.1;fxp({k:g.el===2?'gelo':g.el===1?'expl':'pedras',x:g.x,y:g.y,r:g.r,d:.4,c:ELC[g.el]})}else{const X=h.x-g.x,Y=h.y-g.y,u=X*Math.cos(g.a)+Y*Math.sin(g.a),v=-X*Math.sin(g.a)+Y*Math.cos(g.a);i=u>-.2&&u<g.len&&Math.abs(v)<g.w+.1;if(g.dash&&g.src&&!g.src.dead){let q=0;while(q<g.len&&walk(g.x+Math.cos(g.a)*(q+.3),g.y+Math.sin(g.a)*(q+.3)))q+=.2;g.src.x=g.x+Math.cos(g.a)*q;g.src.y=g.y+Math.sin(g.a)*q;unstick(g.src)}for(let q=.6;q<g.len;q+=1)fxp({k:g.dash?'pedras':'expl',x:g.x+Math.cos(g.a)*q,y:g.y+Math.sin(g.a)*q,r:.9,d:.35,c:ELC[g.el]})}G.shake=Math.max(G.shake,.22);say('boom');if(i)hurtHero(g.dm,g.el,{area:1,src:g.src})}g.t=99}}
 G.tg=G.tg.filter(g=>g.t<99);
 // objetos especiais
 for(const o of G.ob){if(o.f>0){o.f-=dt;o.nx-=dt;if(o.nx<=0&&o.f>1){o.nx=1.5;amb(o,5,2)}if(o.f<=0)o.fe=1}if(o.w===1&&!G.mobs.some(e=>e.amb===o)){o.w=2;dropLoot({x:o.x,y:o.y,rar:0},1);dropLoot({x:o.x,y:o.y,rar:0},1);say('gema')}if(o.wv!=null&&!G.mobs.some(e=>e.amb===o)){if(o.wv>0){o.wv--;if(o.k==='abismo'){const[x,y]=spot(o.r);o.x=x;o.y=y;fxp({k:'pedras',x,y,r:1.6,d:.6})}amb(o,o.k==='ritual'?7:6,o.k==='ritual'?1:2);if(!G.mobs.some(e=>e.amb===o))o.wv=0}else{o.wv=null;mechDone(o)}}if(o.fe===1&&!G.mobs.some(e=>e.amb===o)){o.fe=2;mechDone(o);drop(o.x,o.y,{k:'orb',o:wpick(Object.keys(ORB),k=>Math.sqrt(ORB[k].w))});dropLoot({x:o.x,y:o.y,rar:0},1)}}
 // loot: vem ter contigo quando a zona está calma
 const calm=!h.tg||G.over&&G.win;for(const d of G.dr){d.t+=dt;const q=Math.hypot(d.x-h.x,d.y-h.y);if(d.fly||d.t>.7&&(q<1.6||calm&&q<8)&&!(G.over&&!G.win)){d.fly=1;const v=Math.min(q,(6+d.t*4)*dt);if(q<.35){d.got=1;pickup(d)}else{d.x+=(h.x-d.x)/q*v;d.y+=(h.y-d.y)/q*v}}}
 if(G.dr.some(d=>d.got))G.dr=G.dr.filter(d=>!d.got);
 for(const f of G.fx){f.t+=dt;if(f.k==='p'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vz-=9*dt;if(f.z<0){f.z=0;f.vx=f.vy=0;if(f.b){stain(f.x,f.y,f.s>2?.1:.06,f.b);f.t=f.d}}}}G.fx=G.fx.filter(f=>f.t<f.d);for(const t of G.tx)t.t+=dt;G.tx=G.tx.filter(t=>t.t<.85);
 if(G.over){G.endT-=dt;if(G.win&&G.dr.length&&G.endT<=0){for(const d of G.dr)pickup(d);G.dr=[]}if(G.endT<=0)G.done=1}
 if(G.t>900&&!G.over){G.over=1;G.win=false;G.endT=.5;G.tmo=1}}
/* prémios de fim de dungeon */
function finish(){const H=G.H,d=G.def,R=G.run;R.win=G.win;R.time=G.t;H.t+=G.t;R.first=false;R.gift=[];
 if(G.win){if(!H.prog[d.id]&&d.id){R.first=true;if(d.a){H.bp++;R.gift.push('+1 Ponto Passivo');const i=DUNG.findIndex(x=>x.id===d.id);if(i%2){A.unc.s++;R.gift.push('Gema de Suporte')}else{const l=gemLv(d.l+3);A.unc.h[l]=(A.unc.h[l]||0)+1;R.gift.push('Gema de Habilidade Nv. '+l)}if(i%4===1){H.spq+=10;R.gift.push('+10 de Espírito');const l=gemLv(d.l+2);A.unc.a[l]=(A.unc.a[l]||0)+1;R.gift.push('Gema de Aura Nv. '+l)}if(i%4===3){H.pen=Math.min(40,(H.pen||0)+10);H.bp++;R.gift.push('+1 Ponto Passivo');R.gift.push('Novo ato: -10% às Resistências')}if(i===15){A.maps.push(mkMap(1),mkMap(1),mkMap(1));R.gift.push('3 Mapas de Nível 1')}}
   if(d.trial){H.ap+=2;R.gift.push('+2 Pontos de Ascendência')}}if(d.id)H.prog[d.id]=(H.prog[d.id]||0)+1;if(G.mp){H.maps=(H.maps||0)+1;cnt('m');A.best=Math.max(A.best||0,G.mp.t);const f0=atlPts();A.mt[G.mp.t]=1;A.mb[G.mp.b]=1;const n=atlPts()-f0;if(n)R.gift.push('+'+n+(n>1?' Pontos':' Ponto')+' do Atlas')}if(d.pin&&d.pk){if(!A.pk[d.pk])R.gift.push('+2 Pontos do Atlas');A.pk[d.pk]=(A.pk[d.pk]||0)+1}}
 A.shop=null;A.rit=null;return R}
