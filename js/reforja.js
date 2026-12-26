'use strict';
/* ===== REFORJA: ATRIBUTOS PRESOS =====
   Os cofres dos castelos dão materiais. Cada um troca um atributo escolhido de uma peça Rara por outro ao acaso, que fica preso:
   m[4]=1 diz que nenhum orbe o pode tirar nem mudar. O Frasco de Sangue dá sufixos que só existem assim (bs). */
const JOA=['anel','amuleto','cinto','joia'],FJM={
 ferro:{n:'Ferro de Cerco',s:'Ferro',c:'#e0604a',d:'Armas e aljavas: troca o atributo que escolheres por outro ao acaso, que fica preso',f:b=>b.sl==='arma'||b.k==='aljava',p:'armas e aljavas'},
 placa:{n:'Escama de Cerco',s:'Escama',c:'#7ab0d8',d:'Armaduras, escudos e focos: troca o atributo que escolheres por outro ao acaso, que fica preso',f:b=>b.sl!=='arma'&&b.k!=='aljava'&&!JOA.includes(b.sl),p:'armaduras, escudos e focos'},
 ouro:{n:'Ouro de Cofre',s:'Ouro',c:'#ffd04a',d:'Anéis, amuletos, cintos e joias: troca o atributo que escolheres por outro ao acaso, que fica preso',f:b=>JOA.includes(b.sl),p:'anéis, amuletos, cintos e joias'},
 cinzel:{n:'Cinzel de Mestre',s:'Cinzel',c:'#d8d0e8',d:'Qualquer peça: sobe um escalão ao atributo que escolheres e prende-o',f:()=>1,p:'tudo'},
 sangue:{n:'Frasco de Sangue Antigo',s:'Sangue',c:'#ff3a5a',d:'Troca o sufixo que escolheres por um Forjado em Sangue, que não sai de mais lado nenhum',f:b=>!b.jk,p:'tudo menos joias'}};
CUR.fj=FJM;
{const n0=AF.length,s=(n,ks,sl,tb)=>afx(n,'s',ks,sl,tb,{g:'sg',w:10});
s('do Sangue Vivo','lifeP dr','peito','1:4-5/2-3 60:6-7/3-4 78:8-10/4-5');s('da Coroa Rubra','spirit cdr','elmo','1:15-20/4-5 60:21-28/6-7 78:29-38/8-10');s('das Mãos Rubras','as critM','luvas','1:5-6/8-12 60:7-9/13-19 78:10-12/20-28');
s('da Pegada Rubra','ms fxDodge','botas','1:4-5/2-3 60:6-7/4-5 78:8-10/6-7');s('da Jura','resA lifeP','escudo foco','1:7-9/3-4 60:10-13/5-6 78:14-17/7-8');s('da Cinta Rubra','lifeP resX','cinto','1:3-4/8-12 60:5-6/13-18 78:7-9/19-26');
s('do Coração Aberto','dmgP lifeP','amuleto','1:12-16/2-3 60:17-24/4-5 78:25-34/6-7');s('da Aliança Rubra','dmgP resA','anel','1:8-11/4-5 60:12-17/6-8 78:18-24/9-12');s('da Ponta Rubra','projP critA','aljava','1:14-19/8-11 60:20-28/12-17 78:29-38/18-25');
s('da Sede Antiga','dmgP lok','espada maca machadao martelo lanca bordao adaga talisma arco besta','1:16-22/8-14 60:23-32/15-28 78:33-45/29-45');s('do Verbo Rubro','dmgP cdr','varinha cajado','1:16-22/3-4 60:23-32/5-7 78:33-45/8-10');
for(let i=n0;i<AF.length;i++)AF[i].bs=1}
const soltos=it=>it.m.filter(m=>!m[4]),presos=it=>it.m.filter(m=>m[4]);
/* subir de escalão: o seguinte que exista na tabela */
const fjSobe=m=>{const a=AF[m[0]];for(let i=m[1]+1;i<a.v.length;i++)if(a.v[i])return i;return-1};
const fjPode=(it,k,m)=>!m[4]&&(k==='cinzel'?fjSobe(m)>=0:k==='sangue'?AF[m[0]].t==='s':true);
function fjErr(it,k){const b=BASE[it.b],M=FJM[k];if(!M)return'Material desconhecido.';if(isFl(b))return'Não funciona em frascos.';if(it.u)return'Não funciona em Únicos.';if(it.co)return'Este item está corrompido.';if(it.r!==2)return'Precisa de uma peça Rara.';if(!M.f(b))return'Só serve em '+M.p+'.';
 if(k==='sangue'&&it.m.some(m=>AF[m[0]].bs))return'Já tem um atributo Forjado em Sangue.';if(!it.m.some(m=>fjPode(it,k,m)))return k==='cinzel'?'Nenhum atributo pode subir mais.':k==='sangue'?'Não tem sufixos soltos.':'Todos os atributos estão presos.';return 0}
/* devolve o atributo novo, ou um texto se não der */
function fjFaz(it,k,i){const e=fjErr(it,k);if(e)return e;const m=it.m[i];if(!m||!fjPode(it,k,m))return'Escolhe outro atributo.';const a=AF[m[0]];let n;
 if(k==='cinzel'){const t=fjSobe(m);n=[m[0],t,...rollAf(a,t)]}
 else{it.m.splice(i,1);const g=grp(a),ok=k==='sangue'?addAff(it,'s',q=>q.bs):addAff(it,a.t,q=>!q.des&&!q.bs&&grp(q)!==g)||addAff(it,null,q=>!q.des&&!q.bs&&grp(q)!==g);if(!ok){it.m.splice(i,0,m);return'Não há outro atributo que caiba nesta peça.'}n=it.m.pop();it.m.splice(i,0,n)}
 if(n[3]===undefined)n[3]=null;n[4]=1;it.m[i]=n;return n}
/* de onde vêm */
const fjGanha=(R,k,n=1)=>{A.fj[k]=(A.fj[k]||0)+n;R.gift.push(`+${n} ${FJM[k].n}`)};
const fjCofre=s=>s>=8?4:s>=4?3:2;
function fjFim(d,R,nova){if(!R.win)return;const T=['ferro','placa','ouro'],q={};
 if(d.siege){for(let i=0;i<fjCofre(d.siege);i++){const k=pick(T);q[k]=(q[k]||0)+1}if(nova||Math.random()<.2+d.siege*.03)q.cinzel=1}
 else if(d.fo)q[pick(T)]=1;else if(d.pin&&Math.random()<.6)q.sangue=1;
 for(const k in q)fjGanha(R,k,q[k])}
function fixFj(r){const o={};if(r.fj&&typeof r.fj==='object')for(const k in FJM){const n=Math.floor(+r.fj[k]||0);if(n>0)o[k]=n}r.fj=o}
CHL.push(['fj1','Primeira Marca','Prende um atributo na Reforja',()=>A.st.fj||0,1,{o:['caos',3]}],['fj25','Ferreiro de Cerco','Prende 25 atributos na Reforja',()=>A.st.fj||0,25,{o:['divino',4]}],['fjS','Forjado em Sangue','Usa 5 Frascos de Sangue Antigo',()=>A.st.fjs||0,5,{o:['divino',6]}]);
