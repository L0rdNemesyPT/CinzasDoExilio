'use strict';
/* ===== ÚNICOS REVISTOS =====
   1) Cada linha que também existe nos Raros fica, pelo menos, ao nível dos dois melhores escalões que essa peça podia ter ao nível do Único.
   2) Os que continuavam fracos ganham linhas novas ou mais fortes (UP). Nada desce.
   Os Únicos já guardados nos saves sobem na mesma proporção em que tinham saído (upUniq). */
const UP={
 v27:[['dP',110,140],['addPh',20,28],['life',70,90],['crit',28,36],['dr',-8,-8]],v47:[['life',14,22],['resC',10,15],['ms',20,24]],v73:[['addPh',4,6],['as',7,10],['chain',1,1],['gemB',1,1]],
 v42:[['dP',110,150],['addL',95,135],['as',13,16],['life',90,115],['critM',20,30]],v50:[['dP',90,125],['life',90,115],['dex',24,30],['resL',24,30]],k1:[['life',100,125],['as',12,16],['dP',120,160],['addPh',28,40]],
 v23:[['spP',60,85],['minP',50,70],['mana',40,55],['cs',14,18]],u3:[['spP',50,70],['minP',40,60],['cs',10,14]],v71:[['minP',80,110],['spirit',25,35],['spP',45,65],['life',70,90],['manaR',50,60]],
 v56:[['life',70,95],['spP',30,42],['resX',12,16]],v24:[['spP',90,120],['gF',32,40],['cs',22,28]],v29:[['life',95,120],['minP',45,60],['spirit',35,45]],v19:[['spP',30,42],['mana',24,34],['cs',9,12]],
 v55:[['life',75,95],['resF',22,28],['str',20,28],['chgR',40,60]],v60:[['minP',65,90],['life',70,95],['spirit',30,40]],v69:[['life',80,100],['resL',22,28],['stunT',90,120]],p7:[['lifeP',8,12],['resF',34,42],['physT',22,30]],
 u23:[['life',110,135],['resX',16,22]],u5:[['life',26,38],['regen',4,6]],k2:[['life',100,130],['resA',12,16]],g2:[['life',90,115],['addPh',22,32]],v48:[['life',34,46],['ev',30,45]],v61:[['life',16,24],['resA',5,8]],q5:[['life',120,150],['resF',26,34]],
 v20:[['spP',90,120],['cs',18,24],['gX',12,16]],v45:[['life',55,75],['addPh',12,18],['gemM',1,1]],v52:[['life',110,140],['resA',12,16]],u9:[['life',75,95],['resF',22,28]],v3:[['wP',120,150],['wAs',12,16],['coldP',30,45]],v66:[['life',28,40],['resF',18,24]],v65:[['life',45,60],['resA',8,11]],
 p5:[['life',150,180],['stunT',200,250]],u12:[['life',55,75],['addX',12,18]],v8:[['wP',85,115],['wAs',8,12]],v13:[['critM',18,26],['wP',30,45]],v34:[['resC',24,32],['thorns',250,350]],v63:[['life',0,95]],u24:[['life',90,120],['atr',14,18]],v14:[['wP',85,115],['lightP',30,45]]};
{const FA={wF:'nF',wC:'nC',wL:'nL',wPh:'nPh',addPh:'qPh',addF:'qF',addC:'qC',addL:'qL'};
for(const u of UQ){const b=BASE[u.b];u.m0=u.m;const M=u.m.map(m=>[...m]);for(const x of UP[u.id]||[]){const o=M.find(m=>m[0]===x[0]);if(o){if(x[1]>o[1])o[1]=x[1];if(x[2]>o[2])o[2]=x[2]}else M.push([...x])}
 if(!isFl(b)&&!b.jk)for(const m of M){if(m[1]<0||m[1]===m[2]&&m[0].startsWith('fx'))continue;const k=FA[m[0]]||m[0],a=AF.find(a=>a.nw&&a.k===k&&a.ks.length===1&&affOK(a,b));if(!a)continue;const t=afTop(a,u.il+2);if(t<0)continue;const lo=a.vx[Math.max(0,t-1)],hi=a.vx[t];let x,y;if(a.r){const K=DK(FA[m[0]][0]==='n'?b.l:Math.min(80,u.il))/(FA[m[0]][0]==='n'&&b.w.two?1.45:1);x=Math.round((lo[0][0]+lo[1][0])/2*K);y=Math.round((hi[0][1]+hi[1][1])/2*K)}else{x=lo[0][0];y=hi[0][1]}
  if(u.id==='v63'&&m[1]===0)continue;m[1]=Math.max(m[1],x);m[2]=Math.max(m[2],y)}
 for(const x of(typeof NVLN!=='undefined'&&NVLN[u.id])||[])M.push([...x]);u.m=M}}
/* sobe um Único guardado para os valores novos, mantendo a sorte com que saiu */
function upUniq(it){if(!it||!it.u)return;if(it.u==='j8')for(const m of it.m)if(m[0]==='esR')m[0]='esZ';upU2(it);if(!it.v3){it.v3=1;const rd=(k,v)=>FL1.has(k)?Math.round(v*10)/10:Math.round(v);for(const n of NVLN[it.u]||[])if(!uMau(n)&&!it.m.some(m=>m[0]===n[0]))it.m.push([n[0],0,rd(n[0],(n[1]+n[2])/2)])}}
function upU2(it){if(it.v2)return;const u=UQM[it.u];if(!u)return;it.v2=1;const rd=(k,v)=>FL1.has(k)||v%1&&Math.abs(v)<3?Math.round(v*10)/10:Math.round(v);
 for(const n of u.m){const o=u.m0.find(q=>q[0]===n[0]),m=it.m.find(q=>q[0]===n[0]);if(!o){if((NVLN[it.u]||[]).some(x=>x[0]===n[0]))continue;if(!m)it.m.push([n[0],0,rd(n[0],(n[1]+n[2])/2)]);continue}if(!m||o[1]===n[1]&&o[2]===n[2])continue;const q=o[2]===o[1]?.5:(m[2]-o[1])/(o[2]-o[1]);m[2]=Math.max(m[2],rd(n[0],n[1]+(n[2]-n[1])*Math.min(1.6,q)))}}
