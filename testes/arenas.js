/* node testes/arenas.js: arenas que mudam (js/arenasc.js): chão livre, caminho até lá, tempo que o herói passa no perigo */
require('./arena2.js')(`{let mal=0;const diz=(n,ok,x='')=>{if(!ok)mal++;console.log((ok?'ok    ':'FALHA ')+n+' '+x)};const D=DUNG.filter(d=>/^d\\d/.test(d.id));
diz('cada fase da campanha tem a sua arena',D.every(d=>CNA[d.boss]&&CNA[d.boss].length===FCC[d.boss].f.length&&FCC[d.boss].fs.every(f=>f.a&&f.a.length===4)));
let pior=1,longe=0,dentro=0,tot=0,semA=[],dur=[],fora=0;const linhas=[];
for(const d of D)CNA[d.boss].forEach((a,ai)=>{let pL=1,pD=0,nd=0,nt=0;for(let sd=0;sd<3;sd++){const H=heroi(sd%2?'tiro':'pesado',[sd%2?'tiro':'pesado']);SD=sd*991+ai*77+5;G=null;startDungeon(H,{...d},null);const e=G.boss,r=G.map.bossR;G.mobs=[e];G.h.x=r.cx+1.5;G.h.y=r.cy+1.5;unstick(G.h);e.aw=1;e.mhp=1e13;e.fsN=ai;e.hp=e.mhp*e.fsq[ai].p*.999;G.S.dodge=0;const S=[];for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++)if(walk(r.cx+x+.5,r.cy+y+.5))S.push([r.cx+x+.5,r.cy+y+.5]);
 for(let i=0;i<30*40;i++){G.h.hp=G.S.life;G.over=0;e.hp=Math.max(e.hp,e.mhp*(ai+1<e.fsq.length?e.fsq[ai+1].p+.02:.1));step(1/30);if(!G.cn){if(i>3)semA.push(d.id);continue}
  if(i%10===0){const L=S.filter(q=>cnEst(G.cn,cnGr(G.cn,...q),G.t)[0]===0);pL=Math.min(pL,L.length/S.length);let m=9;for(const q of L)m=Math.min(m,Math.hypot(q[0]-G.h.x,q[1]-G.h.y));if(Math.hypot(G.h.x-G.cn.cx,G.h.y-G.cn.cy)<6.5)pD=Math.max(pD,m)}
  nt++;if(cnEst(G.cn,cnGr(G.cn,G.h.x,G.h.y),G.t)[0]===2)nd++}}
 pior=Math.min(pior,pL);longe=Math.max(longe,pD);dentro+=nd;tot+=nt;linhas.push([d.id,d.boss,a[0],a[1],'livre no pior momento '+(pL*100).toFixed(0)+'%','sítio livre a '+pD.toFixed(1),'tempo no perigo '+(nd/nt*100).toFixed(1)+'%'].join(' | '))});
console.log(linhas.join('\\n'));
diz('a arena abre sempre',!semA.length,[...new Set(semA)].join());diz('nunca há menos de um quinto da sala livre',pior>=.2,(pior*100).toFixed(0)+'%');diz('o sítio livre está sempre perto',longe<6.2,longe.toFixed(1));diz('o herói passa pouco tempo no perigo',dentro/tot<.12,(dentro/tot*100).toFixed(1)+'%');
{const H=heroi('pesado',['pesado']);G=null;startDungeon(H,{...D[5]},{t:5,m:[],r:0,b:'minas'});for(let i=0;i<900;i++)step(1/30);diz('no Atlas não há arenas',!G.cn)}
console.log(mal?mal+' falhas':'tudo certo')}`)
