/* Como arena.js, mas os inimigos também batem (o.livre). Usada por testes/unicos.js */
const fs=require('fs');global.document={createElement:()=>({getContext:()=>({})})};global.window={};
const DIR=process.env.DIR||__dirname+'/..';const lst=fs.readFileSync(DIR+'/testes/simular.js','utf8').match(/const src=\[(.*?)\]/)[1].replace(/'/g,'').split(',');
const src=lst.map(f=>fs.readFileSync(DIR+'/js/'+f+'.js','utf8').replace("'use strict';",'')).join('\n');
const dirOfSrc="const dirOf=(dx,dy)=>(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8;";
module.exports=body=>new Function('process','require',src+'\n'+dirOfSrc+`
let SD=1;const RR=()=>{SD=SD*16807%2147483647;return SD/2147483647};Math.random=RR;
const WB={maca:'maca6',martelo:'martelo6',machadao:'machadao6',espada:'espada6',arco:'arco6',besta:'besta6',bordao:'bordao6',lanca:'lanca6',adaga:'adaga6',talisma:'talisma6',cajado:'cajado6'};
const CLW={arco:'arqueira',besta:'mercenario',bordao:'monge',lanca:'cacadora',talisma:'druida',espada:'duelista',adaga:'sombra',maca:'guerreiro',cajado:'feiticeira'};
let NID=1;const itm=b=>({id:'t'+NID++,b,r:1,il:80,m:[],q:0});
function heroi(id,ids){const k=SK[id],w=(k.wq||[])[0]||k.wf||(k.tp==='b'?'arco':k.tp==='m'?'maca':'cajado');const H=newHero('T',CLW[w]||'guerreiro');H.lv=90;A.heroes=[H];H.eq.arma=itm(WB[w]);delete H.eq.mao;if(k.sh){H.eq.arma=itm('maca6');H.eq.mao=itm('esc6')}H.aur=[];H.old={};for(const i of ids||[id]){H.sk[i]=20;H.old[i]=1}return H}
const zMV=new Set(['leap','dash','corpse','curse','marca']);const oDe=id=>{const k=SK[id];return zMV.has(k.k)?{longe:1,corpos:1,s:k.k==='curse'?26:16}:k.buff?{s:26}:{}};
/* corre a luta; devolve assinatura e totais */
function luta(H,bar,o={}){SD=o.seed||12345;H.bar=bar;G=null;startDungeon(H,{...DUNG[6],l:o.L||70},null);G.mobs.length=0;G.ob.length=0;const h=G.h,S0=SD;
 const r=G.map.rooms.filter(r=>!r.boss).sort((a,b)=>b.w*b.h-a.w*a.h)[0];h.x=r.cx+.5;h.y=r.cy+.5;G.gates=[];
 const c0=G.bar[0]||G.basic,hit=Math.max(50,c0.hit||WD(90)*2),D={},uso={},R={dano:0,golpes:0,mortes:0,erros:[],nan:0,usos:0,dot:0};const N=o.n||7;
 const novo=i=>{const a=i*.9+.3,q=(o.longe?[2.6,4.4,3.4]:[1.5,2.2,2.9])[i%3],e=mkMob('guarda',h.x+Math.cos(a)*q,h.y+Math.sin(a)*q,o.rar||i<2?2:0,r,{aw:1,lim:1});unstick(e);e.X=e.x;e.Y=e.y;if(o.livre){e.dm=G.S.life*(o.livre||.02);e.mods=['ven','san','arde','eletr','arref'].slice(i%5,i%5+1).concat(o.mm||[])}else{e.sp=0;e.dm=0;e.cd=1e9;e.mods=[]}e.res=[0,0,0,0,0];e.mhp=e.hp=hit*(o.hp||5)*(i<2?3:1);e.i=i;return e};
 let M=[];for(let i=0;i<N;i++)M.push(novo(i));
 const hm=hurtMob,dm=dotMob,bg=begin;const fim=()=>{hurtMob=hm;dotMob=dm;begin=bg};
 hurtMob=function(e,c,mul,x){const v=hm.apply(this,arguments);if(v!==v||mul!==mul)R.nan++;R.dano+=v||0;R.golpes++;const id=c.id||'_';D[id]=(D[id]||0)+(v||0);return v};
 dotMob=function(e,v){if(v!==v)R.nan++;R.dot+=v||0;return dm.apply(this,arguments)};begin=function(c,t){uso[c.id]=(uso[c.id]||0)+1;R.usos++;return bg.apply(this,arguments)};
 let sig=0;const mix=v=>{if(v!==v){R.nan++;v=-1}sig=(sig*31+Math.round((v||0)*1000))%2147483647};
 const cry=o.rico!==0;
 try{for(let n=0,T=(o.s||12)*30;n<T;n++){
  if(!o.basico)G.basic={...G.basic,k:{...G.basic.k,rng:-1}};
  G.over=0;G.goal={x:h.x,y:h.y,dn:()=>false};
  if(cry&&n%60===0){if(n%180!==120)for(const t of'pfr')maisCg(t,3);h.cmb=Math.max(h.cmb||0,o.cmb||8);h.cmT=8;h.inf=h.inf||{};h.infT=h.infT||{};for(const e of[1,2,3]){h.inf[e]=Math.max(h.inf[e]||0,1);h.infT[e]=20}maisGloria(12);h.elT=h.elT||{};if(n%120===0){h.elT[1]=G.t+3;h.elT[2]=G.t+3}}
  if(cry&&n%45===0&&!o.semEst){const a=M;if(a[2]&&!a[2].dead){a[2].frz=1.5}if(a[3]&&!a[3].dead){a[3].shk=2;a[3].shkV=.2}if(a[4]&&!a[4].dead){a[4].ign=2;a[4].ignV=1}if(a[0]&&!a[0].dead){a[0].brk=2;a[0].bld=2;a[0].bldV=1}if(a[1]&&!a[1].dead){a[1].psn=a[1].psn||[];a[1].psn.push({t:3,v:1},{t:3,v:1});if(n%90===0&&!o.semCur&&!(c0.k&&c0.k.k==='curse')){a[1].cur=2;a[1].cuk='ruina'}}}
  const q=(n/90|0)%3;if(!o.livre)h.hp=q===1?G.S.life*.4:G.S.life;if(!o.livre){if(h.mp<G.S.mana*.4)h.mp=G.S.mana*.9;h.sinceHit=0;h.es=0}else{h.hp=Math.max(h.hp,G.S.life*.03);G.over=0;if(n%150>90)h.sinceHit=9;if(n%200===0)hurtHero(G.S.life*.9,2,{})}
  if(o.corpos&&n%20===0)for(const e of M.slice(2,5))G.co.push({x:e.x,y:e.y,t:G.t,k:0});if(o.longe&&!h.act&&n%10===0){h.x=r.cx+.5;h.y=r.cy+.5;h.wt=0;for(const e of M)if(!e.dead&&Math.hypot(e.x-e.X,e.y-e.Y)>.5){e.x=e.X;e.y=e.Y}}step(1/30);if(h.hp<1)h.hp=1;if(o.livre){mix(h.es);for(const z in h.fl)mix(h.fl[z]);mix(h.chl);for(const z in h.deb||{})mix(h.deb[z].t);for(const z in h.inf||{})mix(h.inf[z]);mix(h.stn);mix(h.grd)}
  for(let i=0;i<N;i++)if(M[i].dead){if(M[i].tr==null){M[i].tr=n+12;R.mortes++}else if(n>=M[i].tr){M[i]=novo(i)}}
  if(G.mobs.length>60)G.mobs=G.mobs.filter(e=>!e.dead);
  mix(R.dano);mix(R.dot);mix(h.hp);mix(h.mp);mix(h.cg.p*7+h.cg.f*3+h.cg.r);mix(h.rag);mix(G.zn.length+G.pr.length*.01);for(const k in h.buf)mix(Math.max(0,h.buf[k]));mix(h.pot);for(const e of M){mix(e.cur>0?e.cur:0);mix(e.cuE);mix(e.cuB);mix(e.cuS);mix(e.cu2>0?1:0);mix(e.mq>G.t?1:0);mix(e.mqX);mix(e.exT>G.t?1:0);mix(e.pin>0?1:0);mix(e.wit)}for(const k in h.gl||{})mix(h.gl[k]);
 }}catch(x){R.erros.push(String(x&&x.stack||x).split('\\n').slice(0,4).join(' | '))}finally{fim()}
 R.sig=sig;R.D=D;R.uso=uso;R.c=G.bar[0];return R}
`+body)(process,require);
