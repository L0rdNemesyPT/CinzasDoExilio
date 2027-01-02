/* node testes/atributos.js: gera milhares de peças, gasta todas as moedas nelas e confirma limites, escalões, valores e textos dos prefixos e sufixos */
require('./arena.js')(`{
const nv=AF.filter(a=>a.nw&&!a.old),Bs=Object.values(BASE);console.log('atributos',AF.length,'ativos',nv.length,'bases',Bs.length,'des',AF.filter(a=>a.des).length,'bs',AF.filter(a=>a.bs).length);
/* 1 estatico */
for(const a of AF){if(a.old)continue;const il=a.il||IL,p=(...x)=>console.log('ESTATICO',a.i,a.n,a.k,[...a.sl].join(' ').slice(0,40),...x);
 for(const k of a.ks||[a.k]){if(!ST[k])p('sem texto',k)}
 let pv=null;a.v.forEach((v,i)=>{if(!v)return;if(i&&a.nw&&il[i]<=il[i-1])p('nivel fora de ordem',il);if(pv&&a.nw){const X=a.vx[i],Y=a.vx[i-1];X.forEach((x,j)=>{if(x[0]>x[1]&&!a.r)p('min>max',i);if(!(x[0]>=Y[j][0]))p('escalao pior',i,Y[j]+'',x+'')})}pv=v});
 const B=Bs.filter(b=>affOK(a,b));if(!B.length)p('nao sai em peca nenhuma');
 for(const s of a.sl){if(a.nw){const t=s.split(':')[0];if(!Bs.some(b=>slotKey(b)===t||b.w&&b.f===t))p('peca desconhecida',s);else if(!B.some(b=>a.sl.has(s)&&(slotKey(b)===s||b.d&&slotKey(b)+':'+b.d===s||b.w&&b.f===s)))p('sem base para',s)}}}
/* sobreposicao: mesmo atributo duas vezes na mesma peca */
for(const b of Bs){const L=nv.filter(a=>affOK(a,b)&&!a.bs&&!a.des),c={};for(const a of L){const q=a.t+a.ks.join('+');(c[q]=c[q]||[]).push(a.i)}for(const q in c)if(c[q].length>1)console.log('REPETIDO',b.id,b.n,q,c[q]+'');const np=new Set(L.filter(a=>a.t==='p').map(grp)).size,ns=new Set(L.filter(a=>a.t==='s').map(grp)).size;if(!isFl(b)&&(np<3||ns<3))console.log('POUCOS',b.id,b.n,np,ns)}
/* 2 geracao */
const inv=(it,om)=>{const b=BASE[it.b],E=[];const g=it.m.map(m=>grp(AF[m[0]]));if(new Set(g).size!==g.length)E.push('grupo repetido '+g);const P=it.m.filter(m=>AF[m[0]].t==='p').length,Q=it.m.length-P,mx=it.r===0?0:it.r===1?1:b.jk?2:3;if(P>mx||Q>mx)E.push('demais p'+P+' s'+Q+' r'+it.r);
 for(const m of it.m){const a=AF[m[0]],t=m[1];if(!affOK(a,b))E.push('nao cabe '+a.n+' '+a.k);if(!a.v[t])E.push('escalao vazio');if(afIL(a)[t]>it.il&&!(m[4]))E.push('nivel '+afIL(a)[t]+'>'+it.il+' '+a.k);const X=a.vx?a.vx[t]:[a.v[t]];
  const ok=(v,x)=>typeof v==='number'&&isFinite(v)&&v>=x[0]-.0501&&v<=x[1]+.0501;if(a.r){if(!m[3]||!ok(m[3][0],X[0])||!ok(m[3][1],X[1]))E.push('fora '+a.k+m[3]+' '+X)}else{if(!ok(m[2],X[0]))E.push('fora '+a.k+' '+m[2]+' '+X[0]);for(let i=1;i<(a.ks||[]).length;i++)if(!m[3]||!ok(m[3][i-1],X[i]))E.push('fora2 '+a.k+m[3])}
  const T=modIt(it,m);if(/\\{|undefined|NaN|null/.test(T))E.push('texto '+T)}return E};
const er={},cnt={};let n=0;const rep=(w,E,it)=>{for(const e of E){const q=w+' '+e.replace(/[\\d.,]+/g,'#');if(!er[q])er[q]=[0,e,it.b,JSON.stringify(it.m),it.il];er[q][0]++}};
for(let q=0;q<60000;q++){const b=Bs[ri(0,Bs.length-1)],il=ri(b.l||1,100);for(const r of[1,2]){const it=mkItem(b.id,il,r,r&&ri(0,3)===0?ri(2,5):0);n++;rep('gera',inv(it),it);if(it.r===2&&it.m.length<(b.jk?3:4))rep('gera',['raro so com '+it.m.length+' il'+(il<12?'<12':'>=12')+' '+slotKey(b)],it);if(it.r===1&&!it.m.length)rep('gera',['magico sem nada '+slotKey(b)],it);for(const m of it.m)cnt[m[0]]=(cnt[m[0]]||0)+1}}
/* 3 moedas */
const O=Object.keys(ORB),Es=Object.keys(ESK),Fj=Object.keys(FJM);let usos={};
for(let q=0;q<25000;q++){const b=Bs[ri(0,Bs.length-1)],it=mkItem(b.id,ri(b.l||1,90),ri(0,2));for(let k=0;k<25;k++){const a0=JSON.stringify(it),w=ri(0,9);let o,res;if(w<7){o=pick(O);if(o==='corr'&&ri(0,6))continue;const pr=it.m.filter(m=>m[4]).map(m=>JSON.stringify(m));res=craft(it,o,ri(0,3)===0);if(it.oe)osEscolhe(it,ri(0,it.oe.length-1));if(pr.some(s=>!it.m.some(m=>JSON.stringify(m)===s)))rep(o,['mexeu num preso'],it)}else if(w<8){o='ess:'+pick(Es);res=useEss(it,o.slice(4))}else{o='fj:'+pick(Fj);res=typeof(res=fjFaz(it,o.slice(3),ri(0,Math.max(0,it.m.length-1))))==='string'?res:0}
  const er1=typeof res==='string'||res&&typeof res==='number';if(!er1){usos[o]=(usos[o]||0)+1;if(JSON.stringify(it)===a0&&o!=='divino')rep(o,['gastou e nao mudou nada '+slotKey(b)],it)}rep(o,inv(it),it);const j=JSON.stringify(it);if(!it.co&&JSON.stringify(JSON.parse(j))!==j)rep(o,['save'],it)}}
console.log('gerados',n,'usos',JSON.stringify(usos));for(const q in er)console.log('ERRO',er[q][0],q,'| ex',er[q].slice(1).join(' | ').slice(0,300));
console.log('nunca sairam',nv.filter(a=>!cnt[a.i]&&!a.bs&&!a.des).map(a=>a.i+a.n+'('+a.k+') '+[...a.sl]).join(' ; '));
}`)
