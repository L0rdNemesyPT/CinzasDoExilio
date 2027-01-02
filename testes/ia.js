/* node testes/ia.js: põe cada papel dos monstros (js/ia.js) em combate e confirma que as manhas acontecem e fazem o que dizem */
require('./arena2.js')(`{let mal=0;const diz=(n,ok,x='')=>{if(!ok)mal++;console.log((ok?'ok    ':'FALHA ')+n+' '+x)};
const cena=(ks,o={})=>{const H=heroi(o.sk||'bolafogo',['bolafogo','lancaC','terramoto']);if(!o.ativo)H.bar=[null,null,null,null,null,null];SD=o.s||77;G=null;startDungeon(H,{...DUNG[6],l:o.l||60},null);G.ob.length=0;G.mobs.length=0;const r=G.map.rooms.filter(r=>!r.boss).sort((a,b)=>b.w*b.h-a.w*a.h)[0];G.h.x=r.cx+.5;G.h.y=r.cy+.5;r.vis=true;const L=ks.map((k,i)=>{const a=i*2.4+(o.a||0),R=o.r||3.4;let X=G.h.x+Math.cos(a)*R,Y=G.h.y+Math.sin(a)*R;const e=mkMob(k,X,Y,0,r,{lim:1});unstick(e);e.mhp*=1e5;e.hp=e.mhp;return e});return{L,r,H}};
const corre=(s,f,viva=1)=>{for(let i=0;i<s*30&&!G.done;i++){if(viva){G.h.hp=G.S.life;G.h.act=null}step(1/30);G.snd.length=0;if(f&&f(i)===false)break}};
/* cada papel existe e é de uma criatura que existe; nenhuma criatura das dungeons fica sem papel */
diz('todas as criaturas das dungeons têm papel',DUNG.every(d=>d.m.every(k=>IAP[k]))&&Object.keys(IAP).every(k=>MOB[k]));diz('todos os papéis estão no Guia',Object.values(IAP).every(p=>IAD.some(q=>q[2]===p)));
/* quantas vezes acontece cada manha em 40 s contra um herói que só fica parado */
const vezes=(k,key,o)=>{let n=0;for(let s=1;s<=6;s++){const{L,r}=cena([k,k,k,k],{s:s*911,...o});iaGrupo(r,L);for(const e of L)e.oc=0;const u=L.map(()=>null);corre(20,()=>{L.forEach((e,i)=>{const v=e.ia&&e.ia[key];if(v!=null&&u[i]!=null&&v!==u[i])n++;if(v!=null)u[i]=v;if(!walk(e.x,e.y))diz(k+' dentro da parede',false)})})}return n};
for(const[k,q,o]of[['lobo','bote'],['guarda','gua'],['arqueiro','rec',{r:1.6}],['orc','car'],['troll','ped'],['lancador','est'],['cultista','rec',{r:1.6}]]){const n=vezes(k,q,o);diz(MOB[k].n+': '+q,n>0,n+' vezes')}
/* guarda: metade do dano */
{const{L:[e]}=cena(['guarda']);const c=rawC([1e4,0,0,0,0],{crit:0,cm:1}),med=()=>{let s=0;for(let i=0;i<200;i++){const a=e.hp;hurtMob(e,c);s+=a-e.hp}return s};e.stn=9;const a=med();e.gu=5;const b=med();diz('guarda levantada: metade do dano',Math.abs(b/a-.5)<.05,(b/a).toFixed(2));e.stn=1;step(1/30);diz('atordoar parte a guarda',!(e.gu>0))}
/* curandeiro */
{const{L}=cena(['xama','guarda'],{r:2.6});L[1].hp=L[1].mhp*.3;L.forEach(e=>{e.aw=1});const h0=L[1].hp;let cv=0;corre(12,()=>{if(L[0].cv)cv=1;return!(L[1].hp>h0)});diz('o Xamã cura um aliado ferido',cv&&L[1].hp>h0*1.3,(L[1].hp/L[1].mhp).toFixed(2));}
{const{L}=cena(['xama','guarda'],{r:2.6});L[1].hp=L[1].mhp*.3;L.forEach(e=>{e.aw=1});let t=0;corre(12,()=>{if(L[0].cv){L[0].stn=.5;t=1;step(1/30);return false}});diz('atordoar interrompe a cura',t&&!L[0].cv&&L[1].hp<=L[1].mhp*.31)}
/* fanático */
{const{L}=cena(['cultista','guarda'],{r:2.6});L.forEach(e=>{e.aw=1});let p=0;corre(20,()=>{if(L[1].fud>G.t&&L[1].fur>0)p=1});diz('o Cultista fortalece um aliado',p)}
/* saqueador ferido foge e chama */
{const{L,r}=cena(['goblin','goblin','goblin'],{r:2});const[a,b,c]=L;a.aw=1;b.aw=c.aw=0;b.x=a.x+3;c.x=a.x+3;unstick(b);unstick(c);a.hp=a.mhp*.3;let f=0;const wk=()=>b.aw&&c.aw;corre(3,()=>{if(a.fj>0)f=1});diz('o Saqueador ferido foge',f);diz('e acorda quem está perto',wk())}
/* emboscada */
{let n=0,sur=0,esc=0;for(let s=1;s<25;s++){const{L,r}=cena(['esqueleto','esqueleto','esqueleto'],{s:s*71,r:5});iaGrupo(r,L);if(!L[0].oc)continue;n++;esc+=L.every(e=>!e.aw)?1:0;corre(9);sur+=L.every(e=>!e.oc&&e.aw)?1:0}diz('grupos enterrados aparecem sempre',n>3&&n===sur&&esc===n,n+' grupos, '+sur+' saíram')}
/* quem bate primeiro num enterrado fá-lo sair */
{const{L:[e]}=cena(['mumia'],{r:5});e.oc=1;hurtMob(e,rawC([10,0,0,0,0],{crit:0,cm:1}));diz('bater num enterrado fá-lo sair',!e.oc&&e.aw)}
/* matilha sem chefe */
{const{L,r}=cena(['lobo','lobo','lobo','lobo']);iaGrupo(r,L);L.forEach(e=>{e.aw=1});corre(1);L[0].hp=1;L[0].dead=1;let f=0;corre(1.5,()=>{if(L.slice(1).some(e=>e.md))f=1});diz('matilha recua quando perde o chefe',f)}
/* ronda */
{let n=0;for(let s=1;s<14;s++){const{L,r}=cena(['guarda','guarda'],{s:s*313,r:3});iaGrupo(r,L);if(!G.iag[L[0].gr].rd)continue;G.h.x=r.cx+.5;const t=G.h;const fora=G.map.rooms.find(q=>q!==r&&Math.hypot(q.cx-r.cx,q.cy-r.cy)<15&&!los(q.cx+.5,q.cy+.5,r.cx+.5,r.cy+.5));if(!fora)continue;t.x=fora.cx+.5;t.y=fora.cy+.5;const p=L.map(e=>[e.x,e.y]);let m=0;G.goal=null;const hs=heroStep;heroStep=()=>{};corre(12,()=>{L.forEach((e,i)=>{m=Math.max(m,Math.hypot(e.x-p[i][0],e.y-p[i][1]));if(!walk(e.x,e.y))diz('ronda dentro da parede',false)})});heroStep=hs;if(m>1&&!L[0].aw)n++}diz('há grupos que fazem a ronda',n>0,n+'')}
/* investida contra a parede */
{let w=0,c=0;for(let s=1;s<40&&!w;s++){const{L:[e]}=cena(['orc'],{s:s*127,a:s*.7,r:4.5});e.aw=1;corre(8,()=>{if(G.tg.some(g=>g.src===e&&g.dash))c=1;if(c){G.h.roll={t:0,x:1,y:0}}if(e.stn>1)w=1;return!w})}diz('investida que bate na parede atordoa o Bruto',w)}
console.log(mal?mal+' FALHAS':'tudo certo');if(mal)process.exitCode=1}`);
