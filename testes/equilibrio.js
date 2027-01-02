const fs=require('fs');global.document={createElement:()=>({getContext:()=>({})})};global.window={};
const src=['render','data','uniques','extra','leva3','gemas','mecanica','habpoe','suppoe','afixos','perigo','finais','fortes','ascend','reforja','filtro','historia','templo','calc','arvore','unpoe','runas','unicos2','segredos','mundo','save','sim','chefes','finaisg','fasesc','arenasc','segredosg','orbesm','craft2','modmob','ia','defesa','eventos','atlarv','mestres','fortaleza','ascendg','habpoeg','unpoeg','cadeia','perchao','suppoeg','equilibrio','mercado'].map(f=>fs.readFileSync(__dirname+'/../js/'+f+'.js','utf8').replace("'use strict';",'')).join('\n');
const dirOfSrc="const dirOf=(dx,dy)=>(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8;";
new Function('process','require',src+'\n'+dirOfSrc+`

const LV=+process.argv[2]||60,NS=+process.argv[3]||3,FI=process.argv[4],SO=(process.argv[5]||'').split(',').filter(Boolean);
hurtHero=function(){};let q0=1;const seed=n=>{let q=n*7919+13;Math.random=()=>{q=q+0x6D2B79F5|0;let t=Math.imul(q^q>>>15,1|q);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const cd={maca:'guerreiro',martelo:'guerreiro',machado:'guerreiro',arco:'arqueira',besta:'mercenario',bordao:'monge',lanca:'cacadora',talisma:'druida',espada:'duelista',adaga:'sombra'};const O={};
const wB=w=>Object.values(BASE).filter(b=>b.sl==='arma'&&b.l<=LV&&(b.f===w||b.w&&(b.w.f===w||b.w.g===w)||b.f===w)).sort((a,b)=>b.l-a.l);
const dun={id:null,n:'T',l:LV,b:'jardim',m:DUNG[21].m,boss:DUNG[21].boss};
for(const id of Object.keys(SK)){const k=SK[id];if(k.hid||k.buff||!k.c&&!k.in||SO.length&&!SO.includes(id))continue;const T=[],B=[],M=[];let info='';
 for(let n=1;n<=NS;n++){seed(n);A=fixSave(newAcc());const w=k.wq?k.wq[0]:null,cl=w?cd[w]||'guerreiro':'feiticeira',H=newHero('T',cl);A.heroes=[H];A.cur=0;H.lv=LV;
  let ba=(w?Object.values(BASE).filter(b=>b.sl==='arma'&&b.l<=LV&&JSON.stringify(b).includes('"'+w+'"')).sort((a,b)=>b.l-a.l)[0]:BASE[H.eq.arma.b]);const it=mkItem(ba.id,LV,0);H.eq={arma:it};H.jw={};H.tree=[];
  H.sk={[id]:gemLv(LV)};H.sks={[id]:5};H.su=Object.keys(SU).filter(s=>!SU[s].ln&&!['tot','arm'].some(z=>SU[s].e[z]));H.sul={};for(const s of H.su)H.sul[s]=2;H.old={[id]:1};H.aur=[];
  const S=stats(H);if(!canUse(S,k)){info='SEM ARMA '+ba.id;break}
  const su=[];while(su.length<4){let m=null;for(const s of H.su){if(su.includes(s)||!supOK(s,id))continue;const d=skCalc(H,S,id,[...su,s]).dps;if(!m||d>m[0])m=[d,s]}if(!m)break;su.push(m[1])}
  H.bar=H.bar.map(()=>null);H.bar[0]={id,su};info=su.join(' ')+' | teor '+Math.round(skCalc(H,S,id,su).dps);
  const teo=skCalc(H,S,id,su).dps;startDungeon(H,dun,null);G.S.life=1e7;G.S.mana=1e6;const Q=G.boss;for(const m of G.mobs)if(m!==Q){m.dead=1;m.hp=0}G.mobs.length=0;G.mobs.push(Q);G.zn.length=0;Q.mhp=Q.hp=1e13;Q.aw=1;Q.gate=0;Q.imo=1;Q.res=[0,0,0,0,0];Q.mods=[];
  {let best=null;for(let r=1.6;r<4&&!best;r+=.5)for(let a=0;a<6.3;a+=.5){const X=Q.x+Math.cos(a)*r,Y=Q.y+Math.sin(a)*r;if(walk(X,Y)&&los(X,Y,Q.x,Q.y)){best=[X,Y];break}}if(best){G.h.x=best[0];G.h.y=best[1]}}
  bossMove=function(e){e.mc=9;e.hold=0};let i=0;const N=30*40;let h0=0;for(;i<N&&!G.done;i++){G.h.hp=G.S.life;G.h.mp=G.S.mana;if(G.h.glo!=null)G.h.glo=100;if(i===150)h0=Q.hp;step(STEP);G.snd.length=0;Q.ch=0;Q.hp=Math.max(Q.hp,1e12)}
  const real=(h0-Q.hp)/((i-150)*STEP);T.push(real/teo);B.push(teo);M.push(real)}
 if(!T.length){O[id]={info};continue}const av=L=>L.reduce((a,b)=>a+b,0)/L.length;O[id]={n:k.n,w:k.wq?k.wq[0]:'',lv:k.lv,r:+av(T).toFixed(2),teo:Math.round(av(B)),real:Math.round(av(M)),info}}
require('fs').writeFileSync(FI,JSON.stringify(O));
`)(process,require);
