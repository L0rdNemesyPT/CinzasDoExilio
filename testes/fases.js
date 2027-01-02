/* node testes/fases.js: fases, falas, Vida e apresentação dos chefes da campanha (js/fasesc.js) */
require('./arena2.js')(`{let mal=0;const diz=(n,ok,x='')=>{if(!ok)mal++;console.log((ok?'ok    ':'FALHA ')+n+' '+x)};const D=DUNG.filter(d=>/^d\\d/.test(d.id));
diz('todas as dungeons da campanha têm chefe com fases e falas',D.length===24&&D.every(d=>FCC[d.boss]&&FCC[d.boss].e&&FCC[d.boss].m&&FCC[d.boss].f.every(f=>f.n&&f.t&&SIG[f.g])));
diz('os finais de ato têm 3 fases e os outros 2',D.every((d,i)=>FCC[d.boss].f.length===(i%4===3?2:1)));
diz('cada golpe novo é só de um chefe',new Set(D.flatMap(d=>FCC[d.boss].f.map(f=>f.g))).size===D.reduce((a,d)=>a+FCC[d.boss].f.length,0));
const abre=(d,map,x)=>{const H=heroi('pesado',['pesado']);SD=4242;G=null;startDungeon(H,{...d,...x},map||null);G.ob.length=0;const e=G.boss;G.mobs=G.mobs.filter(q=>q.boss);G.h.x=e.x+2;G.h.y=e.y;unstick(G.h);return e};
let er=[];for(const d of D){const e=abre(d),F=FCC[d.boss],h0=hurtHero,hs=heroStep;hurtHero=()=>{};let bans=[],lb=null,fases=0,fn=0,cast=new Set(),saltou=0;e.aw=1;/* acordado por outro, sem passar por wake */
 for(let i=0;i<30*60&&!G.bossDead;i++){G.h.hp=G.S.life;G.h.act=null;step(1/30);if(G.ban&&G.ban!==lb){lb=G.ban;bans.push(lb.s+'|'+(lb.f||''))}if(G.cast)cast.add(G.cast.s);if((e.fsN||0)>fn){if(e.fsN-fn>1)saltou=1;fn=e.fsN;cast.clear();e.t9=G.t}
  if(i%30===0&&!(e.imu>0)&&!(e.t9&&G.t-e.t9<7))hurtMob(e,rawC([e.mhp*.9,0,0,0,0],{crit:0,cm:1}));if(e.t9&&G.t-e.t9>6.9&&!e['v'+fn]){e['v'+fn]=1;if(!cast.has(SIG[F.f[fn-1].g][0]))er.push(d.id+' fase '+fn+' sem o golpe novo: '+[...cast])}}
 if(G.ban&&G.ban!==lb)bans.push(G.ban.s+'|'+(G.ban.f||''));hurtHero=h0;if(fn!==F.f.length)er.push(d.id+' fases '+fn);if(saltou)er.push(d.id+' saltou');if(!G.bossDead)er.push(d.id+' não morre');const quer=[e.bn+'|'+F.e,...F.f.map(f=>f.n+'|'+f.t),e.bn+' '+fcDer(e)+'|'+F.m];for(const q of quer)if(bans.filter(b=>b===q).length!==1)er.push(d.id+' falta ou repete: '+q)}
diz('cada chefe muda de fase, usa logo o golpe novo e fala uma vez de cada',!er.length,er.join(' ; '));
{const a=abre(D[5]);const v=a.mhp;const m=abre(D[5],{t:5,m:[],r:0,b:'minas'});diz('no Atlas os chefes ficam sem estas fases',!m.fsq&&!fcDe({...D[5]},{}));diz('na campanha têm mais Vida a partir do segundo',fcVida(1)===1&&fcVida(9)===1.75&&v>0)}
{const e=abre({...D[3],pin:0,id:'x1'});diz('fora da campanha fica tudo igual',!e.fsq)}
diz('falas curtas que cabem no ecrã',Object.values(FCC).every(F=>[F.e,F.m,...F.f.map(f=>f.t)].every(s=>s.length<=64)),Math.max(...Object.values(FCC).flatMap(F=>[F.e,F.m,...F.f.map(f=>f.t)].map(s=>s.length)))+' letras a maior');
console.log(mal?mal+' falhas':'tudo certo')}`)
