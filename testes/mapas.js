/* node testes/mapas.js: gera quase 2000 mapas e confirma que se chega a todas as salas, monstros e objetos */
require('./arena2.js')(`{const Q={};const nota=(k,x)=>{const q=Q[k]||(Q[k]={n:0,ex:[]});q.n++;if(q.ex.length<4)q.ex.push(x)};const H=heroi('bolafogo',['bolafogo','lancaC','terramoto']);A.cur=0;A.heroes=[H];let n=0;
const D=[...DUNG];for(const b in BIO)D.push({id:'x'+b,a:0,n:b,l:70,b,m:['guarda','esqueleto'],boss:'capitao',mec:Object.keys(EVP)});
for(const d of D)for(let s=1;s<=40;s++){SD=s*991+7;G=null;try{startDungeon(H,{...d,l:Math.max(d.l,50)},d.a?null:mkMap(12))}catch(x){nota('EXC '+String(x).slice(0,80),d.b+s);continue}n++;const m=G.map,f=field(G.h.x,G.h.y),ok=(x,y)=>f[(y|0)*m.N+(x|0)]<9999;
if(!walk(G.h.x,G.h.y))nota('nasce em parede',d.b);for(const r of m.rooms){if(!ok(r.cx+.5,r.cy+.5))nota('sala sem caminho',d.b+' '+d.id+' s'+s+(r.boss?' CHEFE':''))}for(const e of G.mobs)if(!ok(e.x,e.y))nota('monstro sem caminho',d.b+' s'+s+' '+e.k+(e.gate?' porta':''));
for(const o of G.ob){let v=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(ok(o.x+a,o.y+b))v=1;if(!v)nota('objeto sem caminho',d.b+' s'+s+' '+o.k)}
let iso=0;for(let i=0;i<m.t.length;i++)if(m.t[i]===FL&&f[i]===9999)iso++;if(iso>0)nota('chao isolado',d.b+' s'+s+' '+iso);
for(let i=0;i<G.ob.length;i++)for(let j=0;j<i;j++)if(Math.hypot(G.ob[i].x-G.ob[j].x,G.ob[i].y-G.ob[j].y)<.6)nota('objetos sobrepostos',d.b+' s'+s+' '+G.ob[i].k+'+'+G.ob[j].k)}
console.log('mapas',n);for(const k in Q)console.log(k,Q[k].n,'|',Q[k].ex.join(' ; '))
}`);
