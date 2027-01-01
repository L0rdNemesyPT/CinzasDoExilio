/* node testes/combos.js [segundos]: conjuntos ao acaso de habilidades, 5 suportes em cada uma e auras; procura erros, contas partidas e valores impossíveis */
require('./arena.js')(`{
const P=+process.argv[3]||0,all=Object.keys(SK).filter(k=>!SK[k].hid),SS=Object.keys(SU).filter(s=>!SU[s].au),AS=Object.keys(AU);let s0=777+P*991;const R0=()=>{s0=s0*48271%2147483647;return s0/2147483647},pk=L=>L[R0()*L.length|0];
let n=0,mxz=0,mxp=0,mxg=0,lento=[],err={},nun={},tt=Date.now(),mxt=0;
const aus=Object.keys(SU).filter(s=>SU[s].au);
while(Date.now()-tt<(+process.argv[2]||60)*1000){const b0=pk(all),w=(SK[b0].wq||[])[0]||SK[b0].wf||null,ids=[b0];for(let i=0;i<9&&ids.length<7;i++){const q=pk(all);if(!ids.includes(q)&&(!SK[q].wf&&!SK[q].wq||(SK[q].wq||[SK[q].wf]).includes(w)||!w))ids.push(q)}
 const H=heroi(b0,ids);const nA=R0()*4|0;for(let i=0;i<nA;i++){const a=pk(AS);if(!H.aur.includes(a)){H.au[a]=20;H.aur.push(a);H.aus[a]=aus.filter(s=>supAuOK(s,a)).sort(()=>R0()-.5).slice(0,3)}}
 const bar=ids.map(id=>({id,su:SS.filter(s=>supOK(s,id)).sort(()=>R0()-.5).slice(0,5)}));H.su=[...SS];H.sul={};
 const t=Date.now(),sp=step;let pz=0,pp=0,pg=0;step=function(){const r=sp.apply(this,arguments);pz=Math.max(pz,G.zn.length);pp=Math.max(pp,G.pr.length);pg=Math.max(pg,G.gd.length);if(!(G.h.mp>=-1e-6)||!(G.h.hp>=-1e9)||!isFinite(G.h.x)||!isFinite(G.h.y))throw Error('herói '+[G.h.hp,G.h.mp,G.h.x,G.h.y]);for(const e of G.mobs)if(!isFinite(e.hp)||!isFinite(e.x))throw Error('monstro '+e.hp);return r};
 let R;const o={s:15,hp:8,seed:1+(R0()*1e6|0),corpos:R0()<.5,longe:0};try{R=luta(H,bar,o)}catch(x){R={erros:[String(x.stack).slice(0,400)],nan:0,uso:{}}}finally{step=sp}const d=Date.now()-t;n++;
 if(R.erros.length||R.nan)(err[(R.erros[0]||'NaN').slice(0,260)]=err[(R.erros[0]||'NaN').slice(0,260)]||[]).push(JSON.stringify({bar,aur:H.aur,seed:o.seed}).slice(0,500));
 mxz=Math.max(mxz,pz);mxp=Math.max(mxp,pp);mxg=Math.max(mxg,pg);if(d>900)lento.push([d,pz,pp,pg,bar.map(b=>b.id+'('+b.su.join(',')+')').join(' ')]);
 for(const b of bar){const q=nun[b.id]=nun[b.id]||[0,0];q[0]++;if(R.uso[b.id])q[1]++}}
console.log('lutas',n,'zonas',mxz,'proj',mxp,'aliados',mxg);for(const k in err)console.log('ERRO',err[k].length,k,err[k][0]);lento.sort((a,b)=>b[0]-a[0]);console.log('lentas',lento.length,lento.slice(0,4).join('\\n'));console.log('pouco usadas',Object.entries(nun).filter(q=>q[1][1]<q[1][0]*.1).map(q=>q[0]+' '+q[1].join('/')).join(' '));
}`)
