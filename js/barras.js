'use strict';
/* ===== BARRAS DENTRO DA DUNGEON =====
   hud() corre a cada fotograma: hTx/hSt/hHt só mexem na página quando o valor muda. cfg.hud: 1 completa, 0 simples. */
const HV=new Map(),hSe=(k,v,f)=>{if(HV.get(k)!==v){HV.set(k,v);f(v)}};
const hTx=(id,v)=>hSe('t'+id,v,()=>$(id).textContent=v),hHt=(id,v)=>hSe('h'+id,v,()=>$(id).innerHTML=v),hSt=(id,p,v)=>hSe(p+id,v,()=>$(id).style[p]=v),hCl=(id,v)=>hSe('c'+id,v,()=>$(id).className=v),hHi=(id,v)=>hSe('x'+id,v,()=>$(id).hidden=v);
const pct=v=>clamp(v*100,0,100).toFixed(1)+'%',mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
/* efeitos ativos: [nome, cor, segundos]; os elixires já se veem nas barras deles */
const BUFN={cry:['Grito','#ffd84a'],rip:['Riposta','#ffd84a'],ofe:['Oferenda','#ff4a6a'],dano:['Ira','#ff7a5a'],vel:['Pressa','#8cff6a'],vida:['Vida','#ff8a9a'],exp:['Saber','#8fd0ff']};
function efeitos(g){const h=g.h,L=[];for(const k in BUFN)if(h.buf[k]>0)L.push([BUFN[k][0],BUFN[k][1],h.buf[k]]);for(const t of g.tm){const i=t.id;if(t.t>1e8||i.startsWith('e_'))continue;const s=i.slice(2),n=i.startsWith('h_')?RMOD[s]?RMOD[s].n:'':i.startsWith('s_')&&SHR[s]?SHR[s].n.replace(/^Santuário (d[aeo] )?/,'S. '):i==='fr'?'Frenesi'+(t.n?' ×'+t.n:''):i==='fv'?'Frasco de Vida':i==='fm'?'Frasco de Mana':'';if(n)L.push([n,TMC(i),t.t])}const D=h.deb;if(D)for(const k in D)if(D[k].t>0&&DEBN[k])L.push([DEBN[k][0],DEBN[k][1],D[k].t]);if(h.brkT>g.t)L.push(['Sem Armadura','#ffb090',h.brkT-g.t]);if(g.fog>0)L.push(['Delírio','#e0e8f8',g.fog]);return L.sort((a,b)=>b[2]-a[2])}
/* cargas de um frasco: quanto tem, quanto leva e quantos goles dá */
function frasco(S,it,v,ex){const c=icalc(it),u=c.cost*(1-S.g(ex?'elC':'flC')/100);return{p:v/c.mx,n:Math.floor(v/u+1e-6),m:Math.max(1,Math.floor(c.mx/u+1e-6)),q:u/c.mx}}
const cgUsa=g=>{const s=new Set();for(const c of g.bar){const k=c.k;if(k.cg)s.add(k.cg[0]);if(k.gs)s.add(k.gs[0]);if(k.cgn)s.add(k.cgn[0]);if(c.cgk)s.add('f');if(c.cgc)s.add('p');if(c.cgs)s.add('r')}return s};
function hudSk(){HV.clear();$('sks').innerHTML=[0,1,2,3].map(i=>{const b=Hc().bar[i];return`<div class="sk" id="sk${i}">${b?`<img src="${skUrl(SK[b.id].ic)}" alt="${SK[b.id].n}"><i id="ski${i}"></i><b id="skb${i}"></b><u id="sku${i}"></u>`:''}</div>`}).join('');$('bot').className='bot op'+(A.cfg.hud===0?' hs':'')}
function hud(){const g=G,h=g.h,S=g.S,H=g.H,R=g.run,cf=A.cfg.hud!==0,esc1=S.es>=2;
 hSt('gLi','height',pct(h.hp/S.life));hSt('gMa','height',pct(h.mp/S.mana));hSt('gEs','height',esc1?pct(h.es/S.es):'0');hHi('gEs',!esc1);
 /* rasto claro da Vida acabada de perder */
 {const p=clamp(h.hp/S.life,0,1);g.hudV=g.hudV==null||p>=g.hudV?p:Math.max(p,g.hudV-.012);hSt('gLo','height',pct(g.hudV))}
 hTx('tLi',big(Math.max(0,h.hp)));hTx('tMa',big(Math.max(0,h.mp)));hTx('tLm','de '+big(S.life));hTx('tMm','de '+big(S.mana));hHi('tEs',!esc1);if(esc1)hTx('tEs','+'+big(Math.max(0,h.es)));hCl('gLb','gl'+(h.hp<S.life*.3&&!g.over?' mal':''));
 /* frascos */
 for(const[id,s,q,n]of[['V','fvida','v','Vida'],['M','fmana','m','Mana']]){const it=H.eq[s],f=it&&frasco(S,it,h.fl[q]),on=h['f'+q]>0;hSt('f'+id,'width',f?pct(f.p):'0%');hSe('q'+id,f?f.q.toFixed(4):'1',v=>$('bf'+id).style.setProperty('--q',(v*100)+'%'));hTx('n'+id,f?`${n} ${f.n}/${f.m}`:'Sem frasco');hCl('bf'+id,'fl'+(q==='m'?' m':'')+(on?' lit':f&&!f.n?' vaz':''))}
 const el2=H.eq.elixir1||H.eq.elixir2;for(const[id,s,q]of[['X','elixir1','x'],['Y','elixir2','y']]){const it=H.eq[s];hHi('bf'+id,!el2);if(!el2)continue;if(!it){hSt('f'+id,'width','0%');hTx('n'+id,'Vazio');hCl('bf'+id,'fl e vaz');continue}const u=uOf(it),k='e_'+(it.u||BASE[it.b].ek),a=g.tm.find(t=>t.id===k),sm=S.g('fxMage'),f=frasco(S,it,h.fl[q],1),nm=EX[BASE[it.b].ek][0];hSt('f'+id,'width',sm?'100%':pct(f.p));hSe('q'+id,f.q.toFixed(4),v=>$('bf'+id).style.setProperty('--q',(v*100)+'%'));hSe('k'+id,u?u.c[1]:BASE[it.b].ec,v=>$('bf'+id).style.setProperty('--c',v));hTx('n'+id,sm?nm+' sempre':a?`${nm} ${Math.ceil(a.t)} s`:`${nm} ${f.n}/${f.m}`);hCl('bf'+id,'fl e'+(sm||a?' lit':f.n?'':' vaz'))}
 /* habilidades: recarga em segundos, custo e porque não sai */
 for(let i=0;i<4;i++){const b=H.bar[i];if(!b||!$('ski'+i))continue;const cd=h.cd[b.id]||0,c=g.bar.find(q=>q.id===b.id),sem=c&&cd<=0&&h.mp<c.mana;hSt('ski'+i,'height',!c||sem?'100%':cd>0?pct(cd/c.cd):'0%');hTx('skb'+i,!c?'✕':cd>0?cd<1?nf(Math.max(.1,cd)):String(Math.ceil(cd)):'');hTx('sku'+i,c&&c.mana?String(Math.round(c.mana)):'');hCl('sk'+i,'sk'+(h.act&&h.act.c.id===b.id?' lit':'')+(sem?' sem':''))}
 /* cargas: só as que a barra ou as passivas usam, ou as que já tem */
 {const u=g.cgU||(g.cgU=cgUsa(g));const L=Object.keys(CGN).filter(t=>u.has(t)||h.cg[t]>0);hHt('cgs',L.map(t=>{const m=cgMx(t);return`<span style="--c:${CGN[t].c}" title="${CGN[t].n}">${L.length<2?`<b>${CGN[t].n}</b>`:''}${m>6?`<i class="on"></i><b>${h.cg[t]}/${m}</b>`:Array.from({length:m},(_,i)=>`<i${i<h.cg[t]?' class="on"':''}></i>`).join('')}</span>`}).join(''))}
 /* experiência */
 const mx=H.lv>=MAXL,N=XPN(H.lv),p=mx?1:H.xp/N,gan=mx||R.up?mx?0:p:Math.min(p,R.xp/N);hSt('xpI','width',pct(p));hSt('xpG','width',pct(gan));hSt('xpG','left',pct(p-gan));
 hTx('xpt',mx?'Nível 100':'Nível '+H.lv+' · '+nf(Math.floor(p*1000)/10)+'%');const vel=g.t>15?R.xp/g.t:0,fal=N-H.xp,min=vel?fal/vel/60:0;hTx('xpF',mx?'Nível máximo':'Faltam '+big(fal)+(min?min<1?' · <1 min':min<90?` · ~${Math.ceil(min)} min`:min<6000?` · ~${Math.round(min/60)} h`:'':''));hTx('xpR','+'+big(R.xp)+(R.up?` · ${R.up>1?R.up+' níveis':'1 nível'}`:''));
 if(cf)hHt('efe',efeitos(g).slice(0,5).map(e=>`<span style="--c:${e[1]}">${e[0]} <b>${Math.ceil(e[2])}</b></span>`).join(''));
 /* topo */
 const rs=g.map.rooms.filter(r=>!r.start),v=rs.filter(r=>r.vis||r.boss&&g.bossDead).length,lm=g.def.lim,ar=g.arena,tr=g.def.siege?g.gd.filter(u=>u.k==='tropa'&&!u.dead).length:0;
 hTx('hP',`Nível ${g.L} · ${ar&&ar.st&&!ar.ok?(ar.k==='tempo'?'Faltam '+Math.ceil(ar.t)+' s':ar.wv?'Vagas: '+ar.wv:'Última vaga'):g.def.siege?'Tropas: '+tr:lm&&!g.over?'Faltam '+Math.max(0,Math.ceil(lm-g.t))+' s':'Salas '+v+'/'+rs.length} · ${mmss(g.t)}`);
 hHi('hR',!cf);if(cf)hTx('hR',`${R.kills} ${R.kills===1?'morto':'mortos'} · ${(e=>e.t?`${e.f}/${e.t} ${e.t===1?'evento':'eventos'}`:big(R.gold+R.soldG)+' ouro')(evConta())}`);
 /* chefe ou monstro Raro */
 const B=g.mobs.filter(e=>e.boss&&e.aw&&!e.dead),t=B[0]||(h.tg&&!h.tg.dead&&h.tg.rar===2?h.tg:null),t2=B[1];hHi('boss',!t);
 if(t){const q=t.hp/t.mhp;hTx('bN',t.boss?t.bn:t.qn||t.nm||MOB[t.k].n);hSt('bN','color',t.boss?'#ffd9b0':'#ffe45a');hSt('bH','width',pct(q));hTx('bV',cf?`${big(Math.max(0,t.hp))} de ${big(t.mhp)} · ${Math.ceil(q*100)}%`:'');hHi('bF',!t.boss);hHt('bM',[t.el?`<span style="color:${ELC[t.el]}">Dano de ${ELN[t.el]}</span>`:'',t.boss&&q<.45?'<span style="color:#ff6a4a">Enfurecido</span>':'',t.pos?`<span style="color:${AZM[t.pos].c}">Possuído: ${AZM[t.pos].n}</span>`:'',t.imu>0?'<span style="color:#fff0b0">Imune</span>':'',...t.mods.map(q=>`<span style="color:${RMOD[q].c}">${RMOD[q].n}</span>`),t.stn>0?'<span style="color:#ffe34a">Atordoado</span>':'',t.frz>0?'<span style="color:#9ae0ff">Congelado</span>':''].filter(Boolean).join(' · '));hHi('b2',!t2);if(t2){hTx('b2N',t2.bn);hSt('b2H','width',pct(t2.hp/t2.mhp));hTx('b2V',cf?Math.ceil(t2.hp/t2.mhp*100)+'%':'')}}
 const L=R.log.filter(q=>g.t-q.t<7),k=L.map(q=>q.s+q.t).join();if(k!==logN){logN=k;$('log').innerHTML=L.map(q=>`<div style="color:${q.c}">${esc(q.s)}</div>`).join('')}
 const b=$('ban');b.hidden=!g.ban;if(g.ban)b.textContent=g.ban.s;drawMini($('mini'))}
