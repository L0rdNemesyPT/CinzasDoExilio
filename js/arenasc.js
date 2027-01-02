'use strict';
/* ===== ARENAS QUE MUDAM: regras =====
   Ao mudar de fase, o chefe da campanha muda a sala dele. O chão divide-se em partes (cnGr) que se revezam: aviso, perigo, sossego.
   O estado sai todo do relógio do jogo (G.t), por isso dá igual em todos os telemóveis do co-op, e G.cn é do grupo inteiro.
   Desenhos (d): mare fecha-se da borda para o centro · faixas revezam-se às riscas · quartos rodam um a um · manchas abrem ao acaso.
   Há sempre chão livre: o perigo nunca ocupa mais de um terço das faixas e das manchas, um quarto dos quartos, ou tudo menos o centro na maré.
   O desenho no ecrã está em arenascd.js. */
/* chefe: uma arena por fase · [desenho, aspeto, elemento, nome] */
const CNA={
 capitao:[['mare','agua',2,'A água sobe']],matriarca:[['manchas','espinho',0,'As silvas fecham-se']],reiosso:[['faixas','osso',0,'Ossos a romper do chão']],
 conde:[['mare','sombra',4,'As sombras apertam'],['quartos','sangue',4,'O chão cobre-se de sangue']],
 rainhaE:[['manchas','areia',4,'Covas de veneno na areia']],golemE:[['manchas','enxofre',1,'O enxofre abre o chão']],farao:[['faixas','sol',1,'O sol corta a sala']],
 minotauro:[['faixas','brasa',0,'O chão do labirinto racha'],['quartos','sol',1,'O sol roda a pique']],
 bruxa:[['mare','lodo',4,'O lodo transborda']],xamaA:[['manchas','raio',3,'O chão carrega-se']],maeA:[['manchas','teia',4,'As teias cobrem o chão']],
 eclipse:[['quartos','sombra',4,'A sombra roda'],['mare','noite',4,'A noite fecha-se']],
 gigante:[['manchas','gelo',2,'O gelo parte-se']],general:[['faixas','lancas',0,'Lanças a sair das lajes']],dragao:[['manchas','brasa',1,'A forja rebenta pelo chão']],
 soberano:[['mare','fogo',1,'O fogo cerca o trono'],['faixas','brasa',1,'A cinza abre-se em brasa']],
 almirante:[['faixas','fogo',1,'O convés arde às riscas']],vidreira:[['manchas','vidro',3,'O chão vira vidro']],reisgemeos:[['quartos','osso',0,'As covas abrem-se à vez']],
 cardeal:[['faixas','fogo',1,'O incenso pega fogo'],['quartos','sol',1,'O vitral cai sobre a nave']],
 leviata:[['mare','sal',2,'O sal avança']],jardineira:[['manchas','espinho',4,'O jardim cresce']],querubim:[['quartos','raio',3,'O céu cai à vez']],
 primeiro:[['mare','noite',4,'O vazio aperta'],['manchas','vazio',4,'O chão esquece-se de existir']]};
for(const k in CNA)if(FCC[k])FCC[k].fs.forEach((f,i)=>f.a=CNA[k][i]);
/* ritmo: cada parte avisa CNV segundos e fica perigosa CNP; as partes seguem-se de CNS em CNS */
const CNV=1.5,CNP=2.5,CNS=3.3,CNR=7,CNG={mare:2,faixas:3,quartos:4,manchas:3};
function cnAbre(e,a){const r=G.map.bossR,cn=G.cn={d:a[0],v:a[1],el:a[2],n:a[3],cx:r.cx+.5,cy:r.cy+.5,t0:G.t+1.3,dm:e.dm*.5,q:Math.random()*6.28,P:[],fim:0};
 if(cn.d==='faixas')cn.q=Math.random()<.5?0:1.5708;
 if(cn.d==='manchas')for(let i=0,g=0;i<90&&cn.P.length<12;i++){const x=cn.cx+rnd(-r.w,r.w),y=cn.cy+rnd(-r.h,r.h),R=rnd(1.25,1.75);if(!walk(x,y)||cn.P.some(p=>Math.hypot(p[0]-x,p[1]-y)<p[2]+R-.5))continue;cn.P.push([x,y,R,g++%3])}}
/* a que parte pertence este ponto; -1 é chão sempre livre */
function cnGr(cn,x,y){const X=x-cn.cx,Y=y-cn.cy;if(Math.abs(X)>CNR||Math.abs(Y)>CNR)return -1;
 if(cn.d==='mare'){const r=Math.hypot(X,Y);return r>4.2?0:r>3?1:-1}
 if(cn.d==='faixas')return Math.floor((X*Math.cos(cn.q)+Y*Math.sin(cn.q)+39)/1.8)%3;
 if(cn.d==='quartos'){if(X*X+Y*Y<1.7)return -1;return Math.floor((Math.atan2(Y,X)-cn.q+12.5664)/1.5708)%4}
 for(const p of cn.P){const a=x-p[0],b=y-p[1];if(a*a+b*b<p[2]*p[2])return p[3]}return -1}
/* nos quartos o caminho é mais comprido, por isso o aviso também */
const cnV=cn=>cn.d==='quartos'?2.1:CNV;
/* estado de uma parte agora: [0 livre · 1 aviso · 2 perigo, segundos neste estado, segundos até mudar] */
function cnEst(cn,g,t){if(g<0||cn.fim)return[0,0,9];t-=cn.t0;if(t<0)return[0,0,-t];if(cn.d==='mare'&&!g)return t<CNV+.3?[1,t,CNV+.3-t]:[2,t-CNV-.3,99];
 const n=CNG[cn.d],C=cn.d==='mare'?7:Math.max(n*CNS,6.6),u=t-(cn.d==='mare'?3:g*CNS);if(u<0)return[0,0,-u];const v=u%C,V=cnV(cn),F=CNV+CNP;return v<V?[1,v,V-v]:v<F?[2,v-V,F-v]:[0,v-F,C-v]}
/* este ponto magoa, ou vai magoar dentro de s segundos? */
function cnMau(x,y,s){const cn=G.cn;if(!cn||cn.fim)return false;if(!s)s=cn.d==='quartos'||cn.d==='mare'?1.4:.9;const e=cnEst(cn,cnGr(cn,x,y),G.t);return e[0]===2?e[2]>.15:e[0]===1&&e[2]<s}
/* sítio livre mais perto, de preferência do lado do inimigo */
function cnSaida(h){const tg=h.tg&&!h.tg.dead?h.tg:null;let b=null;for(let i=0;i<16;i++){const X=Math.cos(i*.3927),Y=Math.sin(i*.3927);for(let d=.3;d<=7;d+=.3){const x=h.x+X*d,y=h.y+Y*d;if(!walk(x,y))break;if(cnMau(x+X*.2,y+Y*.2,1.4)||G.tg.some(g=>tgIn(g,x,y,.2)))continue;const v=d+(tg?Math.hypot(tg.x-x,tg.y-y)*.12:0);if(!b||v<b.v)b={v,X,Y,d};break}}return b}
/* quem pisa: dano a cada meio segundo; água, lodo, gelo e teias também prendem os pés */
const CNL={agua:1,lodo:1,gelo:1,teia:1,areia:1};
function cnPisa(dt){const cn=G.cn,h=G.h;if(!cn||cn.fim||G.over||G.bossDead)return;h.cnT=(h.cnT||0)-dt;if(h.cnT>0||h.roll)return;if(cnEst(cn,cnGr(cn,h.x,h.y),G.t)[0]!==2)return;h.cnT=.5;if(CNL[cn.v]&&!semEf(2))h.chl=Math.max(h.chl||0,.6*(1-Math.min(80,G.S.g('chlR'))/100));hurtHero(cn.dm*.5,cn.el,{dot:1,area:1})}
/* ao andar para um alvo, não entra no chão perigoso; se ficar 3 segundos sem acertar em ninguém, atravessa */
{const g0=heroGo;heroGo=function(x,y,dt,sp){const h=G.h;if(!G.cn||G.cn.fim||(h.wt||0)>3||cnMau(h.x,h.y))return g0(x,y,dt,sp);const X=h.x,Y=h.y,r=g0(x,y,dt,sp);if(cnMau(h.x,h.y)){h.x=X;h.y=Y;h.mt=0;return 0}return r}}
/* ouve-se o chão quando uma parte começa a avisar */
function cnOuve(cn,dt){if(cn.fim)return;for(let g=0;g<CNG[cn.d];g++){const s=cnEst(cn,g,G.t);if(s[0]===1&&s[1]<dt-1e-9){say('avX');return}}}
