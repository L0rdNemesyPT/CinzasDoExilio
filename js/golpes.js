'use strict';
/* ===== GOLPES POR ARMA, ANDAR E CAIR =====
   Poses dos braços e do tronco para humano() (heroi.js) e mon() (monstros.js). Também corre nos Workers.
   Cada golpe tem três tempos: balanço (a0), impacto (a1) e fim do gesto (a2). O dano continua a sair onde saía; aqui só se escolhe a figura.
   glV é a variante pedida ao desenhar: 0 o golpe da arma · 1 o golpe de volta · 2 esmagar · 3 conjurar.
   Braço: [ombro, cotovelo, guinada, arma, rolar]. Ombro 0 = para baixo, -1.57 = para a frente, -3 = por cima. Guinada + = para a esquerda. Arma 0 = ao alto, 1.57 = apontada.
   Tronco: [desce, inclina, roda]. */
let glV=0;
const GLP={
 /* de cima da direita para baixo à esquerda; volta em lâmina deitada */
 espada:[{A:[[-2.6,-.5,-.75,-.55,0],[-1.5,-.15,.05,1.3,.2],[-.75,-.3,.85,2.0,.5]],B:[[-.9,-.7,.3],[-.2,-.7,.2],[.35,-.6,0]],T:[[-.012,-.12,-.5],[-.034,.14,.12],[-.05,.26,.55]]},
  {A:[[-1.25,-.7,1.05,1.3,-.9],[-1.5,-.1,.1,1.55,-1.2],[-1.45,-.15,-1.05,1.5,-1.4]],B:[[-.5,-.9,0],[-.1,-.8,.4],[.3,-.6,.7]],T:[[-.03,.08,.6],[-.034,.1,-.05],[-.03,.06,-.6]]}],
 /* estocadas curtas, uma alta e outra baixa */
 adaga:[{A:[[-.35,-1.75,-.35,1.5,0],[-1.45,-.12,.1,1.55,0],[-1.5,-.02,.2,1.6,0]],B:[[-.9,-1.1,.1],[-.2,-1.0,.2],[.2,-.8,.2]],T:[[-.03,.06,-.55],[-.05,.18,.32],[-.055,.22,.5]]},
  {A:[[-1.0,-1.4,.9,1.2,-1.2],[-1.45,-.2,.15,1.5,-1.4],[-1.3,-.2,-.8,1.4,-1.5]],B:[[-.4,-1.2,0],[-.3,-1.2,.2],[-.2,-1.2,.3]],T:[[-.045,.14,.45],[-.05,.18,0],[-.05,.14,-.45]]}],
 /* duas mãos: por cima da cabeça até ao chão; volta de lado à altura da cintura */
 machadao:[{m2:1,A:[[-2.95,-.35,0,-.95,0],[-1.75,-.1,0,1.0,0],[-.8,-.12,0,2.2,0]],T:[[.004,-.26,-.12],[-.04,.2,.05],[-.075,.52,.14]]},
  {m2:1,A:[[-1.15,-.45,-1.0,1.35,1.0],[-1.45,-.1,0,1.55,1.3],[-1.35,-.15,1.0,1.55,1.4]],T:[[-.03,.05,-.6],[-.05,.16,.05],[-.045,.14,.75]]}],
 /* uma mão, pesada: vem de trás do ombro e puxa o corpo */
 maca:[{A:[[-2.75,-.7,-.5,-.9,0],[-1.7,-.1,0,1.0,0],[-.7,-.2,.45,2.1,.2]],B:[[-.7,-.8,.2],[-.1,-.7,.2],[.45,-.5,0]],T:[[0,-.2,-.42],[-.04,.18,.1],[-.06,.36,.45]]},
  {A:[[-1.2,-.7,1.0,1.1,-.9],[-1.5,-.1,.1,1.5,-1.2],[-1.6,-.2,-1.0,1.2,-1.3]],B:[[-.4,-.9,0],[-.1,-.8,.4],[.3,-.6,.6]],T:[[-.04,.12,.6],[-.04,.12,0],[-.03,.04,-.6]]}],
 /* estocada comprida com o corpo atrás; volta a varrer */
 lanca:[{m2:2,A:[[.25,-1.45,-.1,1.5,0],[-.95,-.6,.05,1.52,0],[-1.4,-.05,.1,1.55,0]],B:[[-1.35,-.15,-.25],[-1.1,-.5,-.35],[-.5,-1.2,-.4]],T:[[-.03,.02,-.6],[-.055,.16,.1],[-.07,.26,.42]]},
  {m2:2,A:[[-1.0,-.5,-1.0,1.5,0],[-1.35,-.2,0,1.6,0],[-1.25,-.25,.95,1.62,0]],B:[[-1.2,-.5,-.9],[-1.2,-.5,-.3],[-1.0,-.6,.5]],T:[[-.03,.04,-.6],[-.05,.14,.05],[-.05,.14,.7]]}],
 /* o bastão gira nas duas mãos: uma ponta e depois a outra */
 bordao:[{m2:1,A:[[-1.55,-.5,-.3,-.9,.1],[-1.35,-.35,0,.75,0],[-1.0,-.35,.3,2.1,0]],T:[[-.02,-.08,-.5],[-.045,.14,.1],[-.055,.22,.55]]},
  {m2:1,A:[[-1.1,-.5,.35,2.3,.2],[-1.35,-.35,0,1.4,1.2],[-1.6,-.4,-.4,-.4,.9]],T:[[-.05,.16,.55],[-.045,.12,0],[-.03,.0,-.55]]}],
 /* ergue o cajado, a joia acende, e aponta com a outra mão */
 cajado:[{A:[[-1.0,-.6,-.15,-.05,0],[-2.3,-.25,-.1,-.1,0],[-1.6,-.2,.1,.75,0]],B:[[-.5,-1.1,.1],[-.9,-1.0,.2],[-1.55,-.1,-.1]],T:[[-.02,.06,-.2],[.006,-.14,-.25],[-.03,.14,.22]]}],
 talisma:[{A:[[-.9,-.9,-.1,.1,0],[-2.5,-.3,-.1,-.15,0],[-1.5,-.2,.1,.9,0]],B:[[-.6,-1.2,0],[-1.9,-.6,.4],[-1.4,-.2,0]],T:[[-.04,.14,-.1],[.008,-.16,0],[-.04,.2,.15]]}],
 /* pulso rápido por cima do ombro */
 varinha:[{A:[[-2.0,-1.0,-.45,-.7,0],[-1.7,-.2,0,.8,0],[-1.45,-.05,.2,1.5,0]],B:[[-.3,-1.0,.1],[-.3,-1.0,.1],[.1,-.8,.1]],T:[[-.015,-.06,-.4],[-.03,.08,.05],[-.035,.14,.35]]}],
 /* puxa a corda até à cara e larga */
 longo:[{A:[[-1.42,-.12,.12,0,0],[-1.5,-.04,.18,0,0],[-1.5,-.04,.2,.06,0]],B:[[-1.25,-.45,-.35],[-.75,-1.75,-.1],[-.25,-1.35,.35]],T:[[-.012,.03,-.22],[-.02,-.05,-.36],[-.014,-.03,-.42]]}],
 /* encosta ao ombro; o coice sobe a arma */
 besta:[{A:[[-1.25,-.35,.1,0,0],[-1.42,-.14,.12,-.03,0],[-1.6,-.3,.1,-.34,0]],B:[[-1.15,-.5,-.45],[-1.3,-.25,-.45],[-1.45,-.35,-.4]],T:[[-.02,.07,-.18],[-.022,.09,-.2],[-.004,-.1,-.3]]}],
 /* mãos nuas e garras: uma de cada vez */
 '':[{A:[[-2.4,-.8,-.7,0,0],[-1.55,-.2,.2,0,0],[-.7,-.4,.8,0,0]],B:[[-.6,-1.2,.2],[-.3,-1.2,.3],[.1,-1.0,.3]],T:[[-.02,-.1,-.5],[-.05,.22,.15],[-.06,.34,.55]]}]};
GLP.machado=GLP.martelo=GLP.clava=GLP.pa=GLP.espadao=GLP.machadao;GLP.tridente=GLP.lanca;GLP.foice=GLP.machadao;GLP.curto=GLP.longo;GLP.garra=GLP[''];
/* esmagar com o que estiver na mão, e conjurar com a mão livre à frente */
const GLE={m2:1,A:[[-3.0,-.3,0,-.7,0],[-1.9,-.1,0,.9,0],[-.6,-.1,0,2.35,0]],T:[[.012,-.3,0],[-.05,.24,0],[-.1,.62,0]]},GLC={A:[[-.55,-.9,-.3,.35,0],[-1.15,-.8,-.55,.1,0],[-.75,-.8,-.4,.35,0]],B:[[-.7,-1.5,.1],[-2.2,-.5,.1],[-1.6,-.05,-.1]],T:[[-.03,.08,.2],[.004,-.12,.1],[-.03,.16,-.3]]};
const GL2=/^(machadao|machado|martelo|clava|pa|espadao|bordao|foice)$/,GLR=/^(longo|curto|besta)$/;
/* só as armas de duas mãos se podem agarrar com as duas; com escudo ou foco a outra mão está ocupada */
/* números a meio (a0.5) são poses verdadeiras entre as duas vizinhas, não uma mistura de peças */
let glF=0;const poN=f=>parseFloat(f.slice(1))||0,glEnt=(L,n)=>{n=Math.min(n,L.length-1);const i=Math.floor(n),k=n-i;return k?L[i].map((v,j)=>v+(L[i+1][j]-v)*k):L[i]};
/* braços em repouso, para onde o gesto volta (a2.5) */
const glRep=w=>w==='bordao'||w==='cajado'||w==='talisma'?[-.4,-.45,0,.05,0]:w==='lanca'||w==='tridente'?[-.35,-.45,0,.08,0]:GLR.test(w)?[-.55,-.6,0,0,0]:[-.2,-.45,0,.42,0];
function glPose(w,f,duas){glF=1;const n=poN(f),W=GLP[w]||GLP.espada;if(f[0]==='a'){const v=glV===2&&!GLR.test(w)?GLE:glV===3&&!GLR.test(w)&&w!=='cajado'&&w!=='talisma'&&w!=='varinha'?GLC:W[glV===1?1:0]||W[0];return{A:glEnt([...v.A,glRep(w)],n),B:duas?v.B&&glEnt([...v.B,[.08,-.3,0]],n):null,T:glEnt([...v.T,[0,.02,0]],n),m2:duas&&v.m2===1}}return null}
/* andar: como cada arma se leva. k = balanço dos braços (seno do passo) */
function glLeva(w,k,duas){return GL2.test(w)&&w!=='bordao'&&duas?{A:[-.75+k*.12,-1.35,.25,-1.0,0],B:[-.62-k*.12,-1.0,-.7]}:w==='bordao'&&duas?{A:[-.35+k*.35,-.7,0,-.55,0]}:w==='lanca'?{A:[-.15-k*.25,-.75,-.05,1.05,0]}:w==='cajado'||w==='talisma'?{A:[-.62-k*.55,-.35,-.08,.06,0]}:GLR.test(w)&&duas?{A:[-.62+k*.25,-.55,.15,.42,0],B:w==='besta'?[-.55+k*.2,-.9,-.5]:[k*.75,-.45,0]}:null}
/* cair: joelhos, tronco e braços moles. n: 0 cede, 1 a meio, 2 no chão */
const GLK=[{A:[-1.5,-.7,-.6],B:[-1.1,-.9,.5],T:[-.05,-.18,-.25]},{A:[-2.1,-.4,-.8],B:[-1.7,-.6,.8],T:[-.09,-.2,-.35]},{A:[-2.4,-.5,-1.0],B:[-.9,-.4,1.1],T:[-.02,-.1,-.3]}];
/* roda os braços para dentro, para as duas mãos ficarem no mesmo cabo */
const glJunta=(a,s)=>[-s*.5*Math.cos(a),-s*.58*Math.abs(Math.sin(a))];
/* como cada monstro anda. r = balanço para os lados · T = tronco · b = braços próprios.
   pesados bamboleiam e enterram o passo; esqueletos vão aos solavancos; mortos-vivos arrastam uma perna de braços estendidos; os outros correm inclinados */
function glAnda(o,n){const q=n*Math.PI/2+.4,s=Math.sin(q),c=Math.cos(q),m=n|0,pes=o.pe==='pedra'||(o.fat||1)>=1.28,osso=o.t==='ossos',morto=!osso&&(o.t==='trapos'||o.t==='faixas')&&o.cab!=='goblin';
 if(pes)return{r:.11*s,T:[-.035*Math.abs(c),.1,o.pe==='pedra'?.1*c:.2*c]};
 if(osso)return{r:.05*(m&1?1:-1),T:[-.02*(m&1),.06+.07*(m>>1),.2*c]};
 if(morto)return{r:.09*s-.03,T:[-.03-.03*Math.max(0,s),.2+.05*c,.13*c],b:o.w?null:{A:[-1.25+.12*s,-.25,.05],B:[-1.05-.12*s,-.35,-.05]}};
 if(o.t==='manto')return{r:.03*s,T:[.012*s,.08,.08*c]};
 return{r:.035*s,T:[-.03*Math.abs(c),.18,.18*c]}}
/* quatro patas: a galope o corpo baloiça; ao atacar recolhe-se e salta */
function glBicho(g,f){const n=poN(f);if(f[0]==='w'){const q=n*Math.PI/2+.4;g.t(0,0,.028*Math.abs(Math.sin(q))).ry(.085*Math.cos(q))}else if(f[0]==='a')g.t([-.05,.07,.12][n|0],0,[-.03,.13,.01][n|0]).ry([.16,-.3,.2][n|0]);return g}
