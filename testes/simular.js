const fs=require('fs');global.document={createElement:()=>({getContext:()=>({})})};global.window={};
const src=['render','data','uniques','extra','leva3','gemas','mecanica','habpoe','afixos','perigo','finais','fortes','ascend','reforja','filtro','historia','templo','calc','arvore','unicos2','mundo','save','sim','chefes','finaisg','modmob','eventos','atlarv','mestres','fortaleza','ascendg','habpoeg','mercado'].map(f=>fs.readFileSync(__dirname+'/../js/'+f+'.js','utf8').replace("'use strict';",'')).join('\n');
const dirOfSrc="const dirOf=(dx,dy)=>(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8;";
new Function('process','require',src+'\n'+dirOfSrc+`
const cls=process.argv[2]||'guerreiro',MAXR=+(process.argv[3]||80),VZ=process.argv[4];
const PLAN={cacadora:['lequelanca','gritofalcao','empalar','estocada','arremesso','mergulho','redemoinho','chuvalancas','lancaraio'],druida:['totespinho','avalancha','luacheia','patada','mordida','vulcao','uivo','raizes','esmagar','bafo','tempsel'],duelista:['bumerangue','desafio','tempaco','cortecruz','passod','laminas','riposta','vendavald','final'],sombra:['nevoa','passosombrio','estilhada','punhalada','facas','armfogo','engodo','armgelo','sentenca'],mercenario:['minas','fogodrag','torreta','rajada','granada','estilhacos','voltagem','cerco','flechaex'],monge:['passogelo','setegolpes','dedo','palma','onda','vento','sino','punho'],bruxa:['prisao','almas','sacrificio','lancaosso','cadaver','contagio','lancaC','oferenda','maldicao'],guerreiro:['totguerra','brado','sismo','pesado','terramoto','rodopio','salto','grito','magma','trovao'],arqueira:['espelhada','marcaq','saraiva','tiro','salva','flecharaio','chuva','flechagelo','flechaex','mortal'],feiticeira:['feixeg','combustao','meteoros','bolafogo','faisca','novagelo','arco','orbe','cometa','maldicao']};
const AP={cacadora:['vento','falcao','trovoada'],druida:['lobo','vital','ursa'],duelista:['ferro','vital','mira'],sombra:['vento','mira','praga'],mercenario:['ferro','vital'],monge:['vento','trovoada'],bruxa:['lacmago','lacarq','guardioes','lacgolem'],guerreiro:['vital','ferro'],arqueira:['vento','trovoada'],feiticeira:['clareza','guardioes','brasa']};
const SP=['brutal','rapid','conc','fogo','multi','crit','raio','letal','perf','vamp','area','gelo','eco','abre','exec','ricoc','efic','tormen'];
const NV={guerreiro:['estampida','fendavulc'],arqueira:['vinhas','gasarr','barragem','tornado'],feiticeira:['incinerar','bolaraio','condutor','fraqueza'],mercenario:['gasgran','perfura'],monge:['cascata','milecos','relampasso','sino'],bruxa:['drena','hexa','desespero'],cacadora:['lancexp','cacada'],druida:['garras','devasta'],duelista:['milcortes','lamraio'],sombra:['armgas','vortice']};PLAN[cls]=[...new Set([...PLAN[cls],...NV[cls]])];
A.heroes=[newHero('Bot',cls)];const H=A.heroes[0];
function manage(){
 for(let i=0;i<3;i++)for(const it of [...A.stash]){if(!fits(H,it)||!A.stash.includes(it))continue;if(cmpItem(H,it).p>.005){const s=bestSlot(H,it),r=eqWith(H.eq,it,s);H.eq=r.eq;A.stash.splice(A.stash.indexOf(it),1);A.stash.push(...r.out)}}
 for(const it of [...A.stash])if(BASE[it.b].jk){const n=freeSock(H);if(n!=null){H.jw[n]=it;A.stash.splice(A.stash.indexOf(it),1)}}
 while(atlFree()>0){let i=0;while(A.at.includes(i))i++;if(i>39)break;A.at.push(i)}
 for(const it of A.stash){A.gold+=sellV(it)}A.stash=[];
 while(ptsFree(H)>0){const p=suggest(H);if(!p||!p.length)break;H.tree.push(...p)}
 const S0=stats(H),un=PLAN[cls].filter(s=>SK[s].lv<=H.lv);
 for(let g=20;g>0;g--)while(A.unc.h[g]>0){const l=Math.min(g,gemLv(H.lv));const mainN=H.bar.filter(Boolean).map(b=>b.id);const c=[...un].sort((a,b)=>(H.sk[a]||0)-(H.sk[b]||0)).find(s=>(H.sk[s]||0)<l&&!faltaSk(S0,SK[s],l));if(!c){A.unc.h[g]=0;break}H.sk[c]=l;A.unc.h[g]--}
 for(let l=20;l>0;l--)while(A.unc.a[l]>0){const c=AP[cls].filter(s=>AU[s].lv<=H.lv).sort((a,b)=>(H.au[a]||0)-(H.au[b]||0)).find(s=>(H.au[s]||0)<l);A.unc.a[l]--;if(c)H.au[c]=l}
 H.aur=[];for(const a of AP[cls])if(H.au[a]){H.aur.push(a);if(stats(H).spU>stats(H).sp)H.aur.pop()}
 /* suportes: o que mais dano der à melhor habilidade; com 10 ou mais, sobe os que estão em uso */
 {const S=stats(H),B=H.bar.filter(b=>b&&!SK[b.id].buff);while(A.unc.s>0){const us=H.su.filter(k=>H.bar.some(b=>b&&b.su.includes(k))&&suUp(suT(H,k)));if(H.su.length>=10&&us.length){const k=us.sort((a,b)=>suT(H,a)-suT(H,b))[0],c=suUp(suT(H,k));if(A.unc.s<c)break;A.unc.s-=c;H.sul[k]=suT(H,k)+1;continue}const L=Object.keys(SU).filter(k=>!H.su.includes(k)&&!SU[k].ln);if(!L.length)break;const v=k=>Math.max(0,...B.filter(b=>supOK(k,b.id)).map(b=>skCalc(H,S,b.id,[k]).dps/Math.max(1,skCalc(H,S,b.id,[]).dps)));A.unc.s--;H.su.push(B.length?L.map(k=>[v(k),k]).sort((a,b)=>b[0]-a[0])[0][1]:SP.find(k=>L.includes(k))||L[0])}}
 for(const k in A.unc.l||{}){if(!H.su.includes(k)&&SU[k])H.su.push(k);delete A.unc.l[k]}
 while((A.unc.q||0)>0){const b=H.bar.find(b=>b&&(H.skq[b.id]||0)<20);if(!b)break;A.unc.q--;H.skq[b.id]=(H.skq[b.id]||0)+5}
 const S=stats(H);const have=(L=>[...L.filter(s=>SK[s].buff).slice(0,2),...L.filter(s=>!SK[s].buff)])(un.filter(s=>H.sk[s]&&canUse(S,SK[s])).sort((a,b)=>skCalc(H,S,b).dps-skCalc(H,S,a).dps)).slice(0,6);H.bar=have.map(id=>({id,su:[]}));while(H.bar.length<6)H.bar.push(null);
 const pool=[...H.su];for(const b of H.bar.filter(b=>b&&!SK[b.id].buff))while(b.su.length<supSlots(H.sk[b.id])){const L=pool.filter(k=>supOK(k,b.id)&&!(SU[k].ln&&b.su.some(q=>SU[q].ln)));if(!L.length)break;const k=L.map(k=>[skCalc(H,S,b.id,[...b.su,k]).dps,k]).sort((x,y)=>y[0]-x[0])[0][1];b.su.push(k);pool.splice(pool.indexOf(k),1)}
 if(H.ap>0&&!H.asc)H.asc=Object.keys(ASC).find(a=>ASC[a].c===cls);for(let i=0;i<12&&ascFree(H)>0;i++)H.ascn.push(i);
}
let i=0,fail=0,tot=0;const t0=Date.now();
for(let r=0;r<MAXR;r++){manage();let def,map=null;const tr=TRIAL.find(t=>!H.prog[t.id]&&H.lv>=t.l+1);
 if(tr)def={...tr,trial:1};else if(i<DUNG.length&&fail<1&&H.lv>=DUNG[i].l-1)def=DUNG[i];else if(i<DUNG.length){def=DUNG[Math.max(0,i-1)];fail=0}
 else{A.maps.sort((a,b)=>b.t-a.t);let mx=Math.max(1,Math.floor((H.lv-46)/2)-fail);map=A.maps.find(m=>m.t<=mx)||A.maps[A.maps.length-1]||mkMap(1);A.maps=A.maps.filter(m=>m!==map);def={id:null,n:MAPN[map.b],l:mapLvl(map.t),b:map.b,m:map.ms,boss:map.boss};if(H.lv>=80&&VZ){def={id:'vz',pin:1,n:'V',l:82,b:'vazio',m:['olho','demonio'],boss:'vazio'};map=null}}
 const p=heroPow(H);startDungeon(H,def,map);let n=0,mn=1,slow=0;const s0=Date.now();while(!G.done&&n<30*1000){step(STEP);n++;if(G.h.hp/G.S.life<mn)mn=G.h.hp/G.S.life;if(!walk(G.h.x,G.h.y)&&!(G.h.act))slow++}
 const R=finish();tot+=R.time;const bossHp=G.boss.dead?0:(G.boss.hp/G.boss.mhp*100|0);
 console.log(String(r).padStart(3),(def.n||'').padEnd(22),'L'+def.l,(R.win?'OK ':'MORTE')+(G.tmo?' TEMPO':''),'lv',H.lv,'t',R.time|0,'k',R.kills+'/'+G.nTot,'dps',p.dps|0,'life',p.S.life+'+'+p.S.es,'arm',(p.S.arR*100|0)+'%','ev',(p.S.evC*100|0)+'%','res',p.S.resC.slice(1).join('/'),'min',mn.toFixed(2),'boss',bossHp,'itens',R.items.length,'g',A.gold,'orb',Object.values(R.orb).reduce((a,b)=>a+b,0),'ms',Date.now()-s0,p.best?p.best.id:'',slow?'FORA'+slow:'');
 if(G.tmo){const h=G.h;console.log('STUCK h',h.x,h.y,walk(h.x,h.y),'goal',G.goal&&[G.goal.x,G.goal.y,!!G.goal.r,!!G.goal.o,G.goal.o&&G.goal.o.k],'tg',h.tg&&[h.tg.k,h.tg.x,h.tg.y,h.tg.hp,walk(h.tg.x,h.tg.y),h.tg.boss],'awk',G.mobs.filter(e=>e.aw).map(e=>[e.k,e.x,e.y,walk(e.x,e.y)]),'act',!!h.act,'kit',h.kit,'tgz',G.tg.length,'flow',h.tg&&!!flow(goField(h.tg.x,h.tg.y),h.x,h.y), G.basic.id, G.bar.map(c=>c.id+':'+h.cd[c.id]))}
 if(R.win){fail=0;if(i<DUNG.length&&def===DUNG[i])i++}else fail++;
}
console.log('MEC',JSON.stringify(A.st),'trib',A.trib,'ess',Object.values(A.ess).reduce((a,b)=>a+b,0),'emo',JSON.stringify(A.emo),'om',JSON.stringify(A.om),'frag',JSON.stringify(A.frag),'joias',Object.keys(H.jw).length,'desafios',CHL.filter(chlOK).length,'atlas',A.at.length);console.log('horas de jogo x1',(tot/3600).toFixed(1),'lv',H.lv,'orbes',JSON.stringify(A.orb),'maps',A.maps.length);
`)(process,require);
