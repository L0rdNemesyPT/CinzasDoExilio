'use strict';
/* ===== BARRA DE COMBATE ILUSTRADA =====
   Só aspeto: lê o que hud() (barras.js) já calculou e o estado do jogo, e nunca muda nada na luta. Quem a desliga (GR.hu 0, nível Baixo ou ícones em pixel art) fica com a barra de antes, que continua inteira por baixo.
   As molduras estão em icones/ilus-hud.bin (testes/arte/hud_i.py) e os retratos em retratos.js; ILGP diz onde fica o buraco de cada moldura. A classe .hil no <html> liga os estilos do fim do index.html.
   hud() corre 9 vezes por segundo; o líquido das esferas mexe-se em hiAnima, até 30 vezes por segundo. */
const hiTem=()=>arQ===1&&!!ARX[1].b[6]&&ARM.has('hvida'),hiOn=()=>GR.hu===1&&hiTem();
const hiMexe=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches;
const HI={on:null,u:'',e:0,q:{},b:0};
/* imagens para desenhar em canvas; guarda pelo endereço, que muda quando se trocam os ícones */
const HIM=new Map();function hiImg(n){const u=arUrl(n);if(!u)return null;let i=HIM.get(n);if(!i||i.u!==u){i=new Image();i.u=u;i.src=u;HIM.set(n,i)}return i.complete&&i.naturalWidth?i:null}
/* liga ou desliga os estilos, e dá-lhes os endereços das molduras */
function hiLiga(){const on=hiOn(),u=on?arUrl('hvida'):'';if(HI.on===on&&HI.u===u)return on;HI.on=on;HI.u=u;const r=document.documentElement;r.classList.toggle('hil',on);HV.clear();HI.q={};
 if(on){for(const k of['hcasa','hcasae','hbarra','hbarrac','hmapa','hcartao','hfaixa','harco0','harco1','harco2','harco3','harco4','harco5','hraro','hchefe','hpapel'])r.style.setProperty('--'+k,`url(${arUrl(k)})`);for(const k of['hcasa','hcasae','hbarra','hbarrac','hmapa','hcartao'])r.style.setProperty('--s'+k,ILGP[k][0]);hiMonta()}
 const m=$('mini');m.width=on?248:124;m.height=on?168:84;return on}
/* põe a moldura n à volta de uma caixa com D de lado, com o buraco certo sobre ela */
function hiAro(e,n,D,fo=1){const[x,y,w,h,a]=ILGP[n],W=D/w*fo,H=W/a;e.src=arUrl(n);Object.assign(e.style,{width:W+'px',height:H+'px',left:(D/2-(x+w/2)*W)+'px',top:(D/2-(y+h/2)*H)+'px'})}
const HID=68;
function hiMonta(){for(const[b,n,k]of[[$('gLb'),'hvida','v'],[$('gMa').parentNode,'hmana','m']]){let c=b.querySelector('canvas');if(!c){b.insertAdjacentHTML('afterbegin',`<canvas class="liq" width="136" height="136"></canvas><img class="vid" alt=""><img class="aro" alt="">`);c=b.querySelector('canvas')}HI[k]=c;b.querySelector('.vid').src=arUrl('hvidro');hiAro(b.querySelector('.aro'),n,HID,1.05)}
 for(const i of['V','M','X','Y']){const b=$('bf'+i);if(!b.querySelector('.fk'))b.insertAdjacentHTML('beforeend','<div class="fk"><img alt=""><img alt=""></div><b class="fn"></b>')}
 if(!$('efi')){const e=document.createElement('button');e.id='efi';e.dataset.a='efV';e.setAttribute('aria-label','Efeitos ativos');$('efe').after(e)}
 if(!$('dng')){const e=document.createElement('div');e.id='dng';e.className='op';$('boss').before(e)}
 if(!$('bMd')){const e=document.createElement('div');e.id='bMd';e.innerHTML='<span class="cw"><img class="cf" alt=""></span><canvas class="cr" width="96" height="96"></canvas><img class="mo" alt="">';$('boss').prepend(e);$('bM').insertAdjacentHTML('beforebegin','<div id="bEf"></div>');$('bH').insertAdjacentHTML('beforebegin','<em id="bLg"></em>')}
 if(!$('hPt')){const e=document.createElement('div');e.id='hPt';$('hN').parentNode.prepend(e);$('hR').insertAdjacentHTML('afterend','<small id="hX"></small>')}}
/* ---------- líquido das esferas ---------- */
const HLQ={v:{c:['#ff7a55','#c81e18','#4a0606','#ffd0b0'],l:0,p:0,s:0},m:{c:['#7ab8ff','#1c56c8','#071642','#d0ecff'],l:0,p:0,s:0}};
function hiLiq(k,alvo,now,dt,x){const Q=HLQ[k],cv=HI[k];if(!cv)return;const c=cv.getContext('2d'),R=68,t=now/1000,d=alvo-Q.l;Q.l+=d*Math.min(1,dt*7);if(Math.abs(alvo-Q.p)>.004)Q.s=Math.min(1,Q.s+Math.abs(alvo-Q.p)*3);Q.p=alvo;Q.s=Math.max(0,Q.s-dt*.7);
 const am=1.3+Q.s*7,Y=Q.l>=.999&&Q.s<.02?-6:136-Q.l*132,on=X=>Y+Math.sin(X*.045+t*2.1)*am+Math.sin(X*.093-t*3.3)*am*.45;
 c.clearRect(0,0,136,136);c.save();c.beginPath();c.arc(R,R,67,0,7);c.clip();c.fillStyle='#0b0709';c.fillRect(0,0,136,136);
 if(x.v>Q.l+.004){c.fillStyle='rgba(255,206,160,.55)';const y2=136-x.v*132;c.fillRect(0,y2,136,Math.max(0,Y-y2+4))}
 const liq=()=>{c.beginPath();c.moveTo(0,137);for(let X=0;X<=136;X+=8)c.lineTo(X,on(X));c.lineTo(136,137);c.closePath()};
 let g=c.createLinearGradient(0,Math.max(0,Y),0,136);g.addColorStop(0,Q.c[1]);g.addColorStop(1,Q.c[2]);liq();c.fillStyle=g;c.fill();c.save();c.clip();
 /* fios de luz a rodar lá dentro */
 c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=t*(.35+.13*i)*(i%2?-1:1)+i*1.7,X=R+Math.cos(a)*(16+i*7),Z=R+18+Math.sin(a*1.3)*22,r=34+8*Math.sin(t*.8+i);g=c.createRadialGradient(X,Z,1,X,Z,r);g.addColorStop(0,Q.c[0]+'66');g.addColorStop(1,Q.c[0]+'00');c.fillStyle=g;c.fillRect(X-r,Z-r,r*2,r*2)}
 c.strokeStyle=Q.c[0]+'50';c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();for(let j=0;j<=10;j++){const a=t*.7+i*2.1+j*.32,r=12+j*4.6;c[j?'lineTo':'moveTo'](R+Math.cos(a)*r,R+10+Math.sin(a)*r*.8)}c.stroke()}
 for(let i=0;i<7;i++){const f=(t*(.16+.05*(i%3))+i*.37)%1,y=136-f*(136-Y),X=R+Math.sin(i*2.3+t*.6)*44;c.fillStyle=Q.c[3]+'80';c.beginPath();c.arc(X,y,1.2+(i%3)*.8,0,7);c.fill()}c.restore();
 if(Y>0){c.strokeStyle=Q.c[3];c.globalAlpha=.75;c.lineWidth=2;c.beginPath();for(let X=0;X<=136;X+=8)c[X?'lineTo':'moveTo'](X,on(X));c.stroke();c.globalAlpha=1}
 if(x.mal){c.fillStyle=`rgba(255,60,30,${.12+.12*Math.sin(t*7)})`;c.fillRect(0,0,136,136)}if(x.sem){c.fillStyle='rgba(4,8,20,.42)';c.fillRect(0,0,136,136)}
 /* Escudo de Energia: arco claro encostado ao vidro, dos dois lados, de baixo para cima */
 if(x.es>0){const a=Math.PI*Math.min(1,x.es);c.lineCap='round';for(const[w,s]of[[12,'rgba(120,205,255,.34)'],[5,'#c8f0ff']]){c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.arc(R,R,58,Math.PI/2-a,Math.PI/2+a);c.stroke()}}
 c.restore()}
function hiAnima(now){if(!HI.on||!G||mode!=='play'||now-HI.b<(GR.fp||GR.pb?62:32))return;const dt=Math.min(.1,(now-HI.b)/1000),h=G.h,S=G.S;HI.b=now;
 hiLiq('v',clamp(h.hp/S.life,0,1),now,dt,{v:G.hudV||0,es:S.es>=2?h.es/S.es:0,mal:h.hp<S.life*.3&&!G.over});hiLiq('m',clamp(h.mp/S.mana,0,1),now,dt,{v:0,es:0,sem:G.bar.length&&G.bar.every(c=>c.mana>h.mp)})}
/* ---------- estados ---------- */
/* nome que efeitos() dá -> [ícone, 1 se é mau] */
const EFI={'Grito':['h_grito'],'Riposta':['h_riposta'],'Oferenda':['h_oferenda'],'Ira':['h_s_raiva'],'Pressa':['h_vento'],'Vida':['h_a_vital'],'Saber':['livro'],'Matança':['h_s_degola'],'Frasco de Vida':['h_s_ln2'],'Frasco de Mana':['h_a_clareza'],'Fúria':['h_a_presenca'],'Guarda':['h_a_ferro'],'Estandarte':['h_estandarte'],
 'A arder':['h_combustao',1],'Envenenado':['h_s_veneno',1],'A sangrar':['h_s_hemor',1],'Em choque':['h_s_choq',1],'Arrefecido':['h_a_coldh',1],'Sem Armadura':['h_s_quebra',1],'Delírio':['h_a_veu',1],
 Veloz:['h_s_rapid'],Vigoroso:['h_a_vital'],Blindado:['h_a_ferro'],'Incendiário':['h_a_brasa'],'Gélido':['h_a_ggelo'],Trovejante:['h_a_trovoada'],Regenerador:['h_s_auVid'],'Vampírico':['h_s_vamp'],Explosivo:['h_s_expl'],'Aura de Fúria':['h_a_odio'],
 'S. Meteórico':['h_meteoros'],'S. Gelado':['h_novagelo'],'S. Tempestade':['h_tempsel'],'S. Sombrio':['h_nevoa'],'S. Aceleração':['h_a_vento'],'S. Divino':['h_a_guardioes'],'S. Procura':['h_t_ouro'],'S. Maciço':['h_s_gigan'],'S. Reposição':['h_t_sang'],'S. Saber':['livro'],'S. Resistência':['h_a_lacarq'],'S. Diamante':['h_s_crit']};
/* modificadores dos Raros, roubados por ti ou à vista: um ícone por cada um (chaves de RMOD) */
{const M={fogo:'h_s_fogo',gelo:'h_s_gelo',raio:'h_s_raio',caosE:'h_s_caosI',crit:'h_s_crit',prec:'h_a_mira',proj:'h_s_multi',area:'h_s_area',arde:'h_combustao',arref:'h_a_coldh',eletr:'h_s_choq',empal:'h_empalar',ven:'h_s_veneno',san:'h_s_hemor',parte:'h_s_quebra',ator:'h_s_atord',enr:'h_s_raiva',enrS:'h_a_presenca',rapido:'h_s_rapid',lentR:'h_passod',alma:'h_almas',fumo:'h_nevoa',vigor:'h_a_vital',emp:'h_s_brutal',rF:'jo_rubi',rC:'jo_saf',rL:'el_topazio1',rX:'el_ametista1',esc:'h_a_lacarq',regen:'h_s_auVid',blind:'h_a_ferro',evas:'h_a_vento',critR:'jo_dia',semA:'boar5',resA:'elar5',magma:'h_magma',prox:'h_s_perto',minF:'h_a_guardioes',aPre:'h_vento',furia:'h_a_odio',aEsc:'esc5',aRes:'h_s_auDef',inv:'h_a_gmorte',bolha:'h_tempaco',peso:'h_correntes',rec50:'h_maldicao',vamp:'h_s_vamp',cura:'h_vinhas',sifM:'h_s_sifao',sifF:'fv5',trF:'h_incinerar',trC:'h_passogelo',trL:'h_relampasso',libF:'h_bolafogo',libC:'h_novagelo',libL:'h_arco',exE:'h_estilhacos',muro:'h_chamas',pris:'h_prisao',temp:'h_tempsel',mir:'h_estalo',bomb:'h_granada',cadav:'h_cadaver',plant:'h_totespinho',pedraV:'h_avalancha',crist:'h_estilhada',podL:'h_a_lacgolem',revM:'h_a_lacmago',expl:'h_s_expl',expC:'h_cometa',expR:'h_bolaraio',chF:'h_vulcao',chC:'h_projglac',chL:'h_condutor',abis:'h_meteoros',alq2:'h_s_geSel',ralo:'h_a_praga'};for(const k in RMOD)if(M[k])EFI[RMOD[k].n]=[M[k]]}
const efiDe=n=>EFI[n]||EFI[n.replace(/ ×.*/,'')]||['h_a_mira'],EFM=new Map();
const efH=(n,c,m)=>`<span class="ef${m?' mau':''}" style="--c:${c}"><img src="${arUrl(efiDe(n)[0])||''}" alt="${n}"><i></i><b></b></span>`;
function hiEf(e,L,k){/* L = [nome, cor, valor, é contagem e não segundos] */const s=L.map(q=>q[0].replace(/ ×.*/,'')).join('|');if(HI.q[k]!==s){HI.q[k]=s;e.innerHTML=L.map(q=>efH(q[0],q[1],efiDe(q[0])[1])).join('');e.hidden=!L.length}
 L.forEach((q,i)=>{const d=e.children[i],id=k+q[0].replace(/ ×.*/,'');if(!d)return;const m=Math.max(q[2],(EFM.get(id)||{v:0,t:0}).t>performance.now()-1500?EFM.get(id).v:0);EFM.set(id,{v:m,t:performance.now()});const v=q[2]==null?'':String(Math.ceil(q[2])),p=q[3]||q[2]==null?1:q[2]/(m||1);if(d.v!==v){d.v=v;d.children[2].textContent=v}const P=Math.round((1-p)*20)/20;if(d.p!==P){d.p=P;d.style.setProperty('--p',P)}d.classList.toggle('fim',!q[3]&&q[2]!=null&&q[2]<2.5&&m>3)})}
const EFC={'Fúria':1,'Guarda':1};
const efLista=g=>efeitos(g).map(e=>[e[0],e[1],e[2],EFC[e[0]]]).sort((a,b)=>(efiDe(b[0])[1]||0)-(efiDe(a[0])[1]||0));
ACT.efV=()=>{if(!G)return;const L=efLista(G);if(L.length)toast('Efeitos ativos',L.map(q=>`<span style="color:${q[1]}">${q[0]}</span> ${Math.ceil(q[2])}${q[3]?'':' s'}`).join(' · '))};
/* ---------- chefe ---------- */
const bEst=(t,g)=>[t.stn>0&&['Atordoado','#ffe34a',t.stn,'h_s_atord'],!(t.stn>0)&&!t.sA&&t.sb>=(t.boss?.7:.385)&&['Quase atordoado','#ffb84a',Math.min(99,Math.round(t.sb/(t.boss?1:.55)*100)),'h_s_atord',1],t.frz>0&&['Congelado','#9ae0ff',t.frz,'h_s_cong'],t.ign>0&&['A arder','#ff8a3c',t.ign],t.psn&&t.psn.length&&['Envenenado','#8cff5a',t.psn.length,0,1],(t.bld>0||t.bld&&t.bld.length)&&['A sangrar','#ff5a4a',t.bld.length||t.bld,0,!!t.bld.length],t.shk>0&&['Em choque','#ffe45a',t.shk],t.chl>0&&!(t.frz>0)&&['Arrefecido','#9ee2ff',t.chl],t.exT>g.t&&['Exposto','#ffb0ec',t.exT-g.t,'h_s_expos'],t.cur>0&&['Amaldiçoado','#c57aff',t.cur,'h_maldicao'],t.dec>t.mhp*.01&&['Decomposto','#c57aff',null,'h_s_cgpS'],t.imu>0&&['Imune','#fff0b0',t.imu<1e6?t.imu:null,'h_a_guardioes']].filter(Boolean);
Object.assign(EFI,{'Atordoado':['h_s_atord'],'Congelado':['h_s_cong'],'Exposto':['h_s_expos'],'Amaldiçoado':['h_maldicao'],'Decomposto':['h_a_praga'],'Imune':['h_a_guardioes']});
function hiBoss(g){const B=g.mobs.filter(e=>e.boss&&e.aw&&!e.dead),h=g.h,t=B[0]||(h.tg&&!h.tg.dead&&h.tg.rar===2?h.tg:null),e=$('boss');if(!t){HI.bt=null;return}
 const q=t.hp/t.mhp,F=t.boss&&BOSS[t.bk]&&BOSS[t.bk].fs;
 if(HI.bt!==t){HI.bt=t;HI.bq=q;HI.lg=q;HI.fs=t.fsN||0;HI.q.bEf='';e.classList.toggle('rar',!t.boss);const M=$('bMd'),cf=M.querySelector('.cf'),cr=M.querySelector('.cr'),mo=M.querySelector('.mo'),u=t.boss&&arUrl('b_'+t.bk);hiAro(mo,t.boss?'hchefe':'hraro',t.boss?50:42,1.04);cf.hidden=!u;cr.hidden=!!u;if(u)cf.src=u;else{const s=uspr(t.boss?'B'+t.bk:t.k,t.boss?BMOD[t.bk]:EMODEL[t.k],1,'i'),x=cr.getContext('2d'),z=96/Math.max(20,s.w*.62);x.clearRect(0,0,96,96);x.imageSmoothingEnabled=false;x.drawImage(s.c,48-s.ax*z,6,s.w*z,s.h*z)}
  /* marcas das fases */$('bF').hidden=true;let m=$('bFs');if(!m){m=document.createElement('div');m.id='bFs';$('bF').after(m)}m.innerHTML=(F?F.map(f=>f.p):t.boss?[.45]:[]).map(p=>`<u style="left:${p*100}%"></u>`).join('');
  if(t.boss){e.classList.remove('entra');void e.offsetWidth;e.classList.add('entra')}}
 HI.lg=HI.lg<q?q:Math.max(q,HI.lg-.02);hSt('bLg','width',pct(HI.lg));
 /* mudou de fase ou enfureceu */
 if(t.boss&&((t.fsN||0)>HI.fs||!F&&HI.bq>=.45&&q<.45)){HI.fs=t.fsN||0;e.classList.remove('fase');void e.offsetWidth;e.classList.add('fase')}HI.bq=q;e.classList.toggle('furia',!!t.boss&&q<.45);
 hiEf($('bEf'),bEst(t,g).slice(0,7).map(s=>[s[0],s[1],s[2],s[4]]),'bEf')}
/* ---------- minimapa ---------- */
const HMI={bau:'mbau',cofre:'t_cofre',fenda:'t_fenda',essencia:'t_essencia',ritual:'t_ritual',delirio:'t_delirio',abismo:'t_abismo',exped:'t_exped',azmeri:'h_a_lobo',circulo:'h_t_altar',colmeia:'h_a_praga',verisio:'w_nexo',vaal:'w_corr',santuario:'h_t_ars',qst:'g_tVisto'};
const hmIc=o=>HMI[o.k]||'g_tVisto';
function hiMini(c){const g=G,m=g.map,N=m.N,x=c.getContext('2d'),W=c.width,H=c.height,s=W/38,hx=g.h.x,hy=g.h.y,P=(a,b)=>[W/2+(a-hx-(b-hy))*s,H/2+(a-hx+b-hy)*s*.5];x.globalCompositeOperation='source-over';x.globalAlpha=1;const pa=hiImg('hpapel');if(pa){const a=((-(hx-hy)*s)%256+256)%256,b=((-(hx+hy)*s*.5)%256+256)%256;for(const i of[a-256,a])for(const j of[b-256,b])x.drawImage(pa,i,j)}else{x.fillStyle='#1c140e';x.fillRect(0,0,W,H)}
 const L=[],y0=Math.max(0,hy-24|0),y1=Math.min(N,hy+24),x0=Math.max(0,hx-24|0),x1=Math.min(N,hx+24);for(let y=y0;y<y1;y++)for(let q=x0;q<x1;q++){const t=m.t[y*N+q];if(!t||t===WA||!m.see[y*N+q])continue;const p=P(q+.5,y+.5);if(p[0]<-12||p[1]<-10||p[0]>W+12||p[1]>H+10)continue;L.push(p[0],p[1],t===LQ?1:0,(q*7+y*13)%5)}
 const lo=(e,f)=>{x.beginPath();for(let i=0;i<L.length;i+=4){if(f&&!f(i))continue;const X=L[i],Y=L[i+1],a=s*(1+e),b=s*.5*(1+e);x.moveTo(X-a,Y);x.lineTo(X,Y-b);x.lineTo(X+a,Y);x.lineTo(X,Y+b);x.closePath()}};
 /* clarão do que já se viu, traço a tinta, e o chão em pergaminho claro */
 x.fillStyle='rgba(150,112,64,.20)';lo(1.5);x.fill();x.fillStyle='#120a06';lo(.62);x.fill();x.fillStyle='#8f7348';lo(.08);x.fill();x.fillStyle='#9c7f51';lo(.02,i=>L[i+3]<1);x.fill();x.fillStyle=m.bio.wa||'#3a6a8a';x.globalAlpha=.75;lo(.02,i=>L[i+2]);x.fill();x.globalAlpha=1;
 const ic=(n,a,b,r,c1)=>{const p=P(a,b),i=hiImg(n);if(p[0]<-r||p[1]<-r||p[0]>W+r||p[1]>H+r)return;x.fillStyle='rgba(14,8,6,.88)';x.strokeStyle=c1;x.lineWidth=2;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill();if(i){x.save();x.clip();x.drawImage(i,p[0]-r*1.12,p[1]-r*1.12,r*2.24,r*2.24);x.restore()}x.beginPath();x.arc(p[0],p[1],r,0,7);x.stroke()};
 const dot=(a,b,c1,r)=>{const p=P(a,b);x.fillStyle='#120806';x.beginPath();x.arc(p[0],p[1],r+1.6,0,7);x.fill();x.fillStyle=c1;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill()};
 for(const u of g.gd)if(u.mhp&&!u.dead)dot(u.x,u.y,'#7ab8ff',2);for(const e of g.mobs)if(!e.dead&&!e.boss&&(e.aw||m.see[(e.y|0)*N+(e.x|0)]))dot(e.x,e.y,e.rar===2?'#ffd84a':e.rar?'#6a9aff':'#e0402c',e.rar===2?4.4:e.rar?3:2.2);
 for(const o of g.ob)if(!o.st&&m.see[(o.y|0)*N+(o.x|0)])ic(hmIc(o),o.x,o.y,o.k==='bau'?9:11,o.k==='bau'?'#c89a4a':o.cor||'#e8c070');
 for(const e of g.mobs)if(e.boss&&!e.dead&&(e.aw||m.see[(e.y|0)*N+(e.x|0)]))ic(arUrl('b_'+e.bk)?'s_skull':'s_skull',e.x,e.y,13,'#ff4a2a');
 /* o herói: seta de ouro virada para onde olha */
 {const a=g.h.fa==null?null:g.h.fa,X=W/2,Y=H/2;if(HI.hx!=null){const dx=hx-HI.hx,dy=hy-HI.hy;if(Math.hypot(dx,dy)>.04){const w=Math.atan2((dx+dy)*.5,dx-dy);let d=(w-(HI.ha||0)+9.4248)%6.2832-3.1416;HI.ha=(HI.ha||0)+d*.5;HI.hx=hx;HI.hy=hy}}else{HI.hx=hx;HI.hy=hy}x.save();x.translate(X,Y);x.rotate((HI.ha||0)+1.5708);x.beginPath();x.moveTo(0,-11);x.lineTo(7.5,8);x.lineTo(0,3.5);x.lineTo(-7.5,8);x.closePath();x.lineWidth=4;x.strokeStyle='#120806';x.lineJoin='round';x.stroke();x.fillStyle='#ffe08a';x.fill();x.restore()}
 const v=x.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,W*.62);v.addColorStop(0,'rgba(10,5,3,0)');v.addColorStop(1,'rgba(10,5,3,.78)');x.fillStyle=v;x.fillRect(0,0,W,H)}
{const m0=drawMini;drawMini=function(c){return HI.on?cpTodos(()=>hiMini(c)):m0(c)}}
/* ---------- a barra ---------- */
const hiAnda=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
function hiHud(){const g=G,h=g.h,S=g.S,H=g.H,cf=A.cfg.hud!==0,Q=HI.q;
 /* habilidades */
 for(let i=0;i<NSL;i++){const e=$('sk'+i),b=H.bar[i];if(!e||!b||!$('ski'+i))continue;const v=HV.get('heightski'+i)||'0%',c=g.bar.find(q=>q.id===b.id),k=parseFloat(v)/100,cd=h.cd[b.id]||0,sem=e.classList.contains('sem'),st=!c?'no':sem?'sem':k>0?'cd':'ok';hSe('kk'+i,sem||!c?'1':k.toFixed(3),q=>e.style.setProperty('--k',q));
  if(e.dataset.e!==st){if(st==='ok'&&e.dataset.e==='cd'&&(Q['cm'+i]||0)>1.2&&hiMexe())hiAnda(e,'pronta');if(st==='cd')Q['cm'+i]=cd;e.dataset.e=st}
  if(Q['es'+i]!==b.id&&c){Q['es'+i]=b.id;e.classList.toggle('esp',!!(c.k.gl||c.k.cmb||c.cd>=8))}}
 /* frascos: a garrafa que levas, que se vai esvaziando */
 for(const[id,s]of[['V','fvida'],['M','fmana'],['X','elixir1'],['Y','elixir2']]){const b=$('bf'+id),it=H.eq[s],k=b.querySelector('.fk'),u=it?itUrl(it):'';if(Q['f'+id]!==u){Q['f'+id]=u;k.hidden=!u;for(const m of k.children)if(u)m.src=u}const p=parseFloat(HV.get('widthf'+id)||'0')/100;hSe('fc'+id,(p>=.995?0:30+(1-p)*62).toFixed(1),v=>k.children[1].style.clipPath=`inset(${v}% 0 0 0)`);const t=HV.get('tn'+id)||'',m=t.match(/(\d+\/\d+|\d+ s)$/);hSe('fn'+id,!it?'':m?m[1]:'',v=>b.querySelector('.fn').textContent=v)}
 hiEf($('efi'),cf?efLista(g).slice(0,8):[],'efi');
 /* topo: retrato e as mesmas informações, em linhas curtas para não chegarem aos botões */
 hSe('hpt',reTem(H.c)||heroFace(H),v=>$('hPt').innerHTML=reTem(H.c)?reHTML(H.c,'mini0'):`<img class="bn" src="${v}" alt=""><i></i>`);{const T=[...(HV.get('thP')||'').split(' · '),...(cf?(HV.get('thR')||'').split(' · '):[])].filter(Boolean),w=innerWidth<350?20:innerWidth<375?21:23,L=[];for(const t of T){const l=L[L.length-1];if(l&&(l+' · '+t).length<=w)L[L.length-1]=l+' · '+t;else L.push(t)}hSe('hx',L.slice(0,4).join('\n'),v=>$('hX').textContent=v)}
 hiBoss(g);
 /* perigo, golpes, cura e nível */
 const p=clamp(h.hp/S.life,0,1),d=$('dng');hSe('dg',g.over?0:p<.35?+(.25+(.35-p)*2).toFixed(2):0,v=>{d.style.setProperty('--d',v);d.classList.toggle('on',v>0)});if(Q.hp!=null&&Q.g===g){if(Q.hp-p>.07&&hiMexe()){hiAnda($('gLb'),'dor');hiAnda(d,'dor')}else if(p-Q.hp>.09&&hiMexe())hiAnda($('gLb'),'cura');if(H.lv>Q.lv&&hiMexe()){hiAnda($('hPt'),'nv');hiAnda($('bot').querySelector('.xpw'),'nv')}}if(H.lv>Q.lv)HI.fz=performance.now()+3500;Q.hp=p;Q.lv=H.lv;Q.g=g;retHeroi(g,p);
 hSe('bn',g.ban?g.ban.s:'',v=>{const b=$('ban');if(!v)return;b.classList.toggle('mau',!!(HI.bt&&HI.bt.boss&&v===HI.bt.bn));if(hiMexe())hiAnda(b,'surge')})}
{const h0=hud;hud=function(){const on=hiLiga();h0.apply(this,arguments);if(on&&G)try{hiHud()}catch(e){if(!HI.er){HI.er=1;console.warn('barra ilustrada',e)}}}}
{const s0=hudSk;hudSk=function(){s0.apply(this,arguments);HI.q={};HI.bt=null;HI.hx=null}}
{const d0=drawT;drawT=function(){d0.apply(this,arguments);if(HI.on)hiAnima(performance.now())}}
/* ---------- dentro do cenário ---------- */
/* junta os números que saem quase ao mesmo tempo do mesmo sítio. Só muda o que se vê: t.s fica como está */
function hiNum(L){if(!GR.hu)return L;const V=[];for(const t of L){if(t.d||typeof t.s!=='number'){V.push(t);continue}if(t.jt==null){let b=null;for(const o of V)if(typeof o.s==='number'&&o.jt===0&&o.c===t.c&&!o.big===!t.big&&o.t-t.t<.34&&Math.hypot(o.x-t.x,o.y-t.y)<1.1)b=o;if(b){t.jt=1;b.sm=(b.sm||b.s)+t.s;b.jn=(b.jn||1)+1}else t.jt=0}if(!t.jt)V.push(t)}return V}
/* contorno de luz à volta do herói, para não se perder nos efeitos */
const HAR=new WeakMap();function hiLuzH(s,o){if(!GR.hu||o.roll)return;let c=HAR.get(s.c);if(!c){c=document.createElement('canvas');c.width=s.w+4;c.height=s.h+4;const x=c.getContext('2d');for(const[a,b]of[[0,2],[4,2],[2,0],[2,4],[1,1],[3,1],[1,3],[3,3]])x.drawImage(s.c,a,b);x.globalCompositeOperation='source-in';x.fillStyle='#ffe2a0';x.fillRect(0,0,c.width,c.height);HAR.set(s.c,c)}const a=ctx.globalAlpha;ctx.globalAlpha=.42;ctx.drawImage(c,Math.round(isoX(o.x,o.y))-s.ax+OX-2,Math.round(isoY(o.x,o.y,o.z||0))-s.ay+OY-2);ctx.globalAlpha=a}
/* símbolo pequeno por cima do que ainda está por abrir */
function hiSinais(g,now,vis){if(!HI.on)return;for(const o of g.ob){if(o.st||!vis(o.x,o.y)||!g.map.see[(o.y|0)*g.map.N+(o.x|0)])continue;const i=hiImg(hmIc(o));if(!i)continue;const d=Math.hypot(o.x-g.h.x,o.y-g.h.y);if(d<1.1)continue;TQ.push([{im:i,c:o.k==='bau'?'#c89a4a':o.cor||'#e8c070',a:d>9?.7:.95},isoX(o.x,o.y)+OX,isoY(o.x,o.y,o.k==='bau'?1.0:1.75)+OY+Math.sin(now/520+o.x)*1.6,'',o.k==='bau'?9:11])}}
function hiSinal(c,s,x,y,r){const e=c.globalAlpha;c.globalAlpha=s.a;c.fillStyle='rgba(14,8,6,.85)';c.strokeStyle='#120806';c.lineWidth=r*.42;c.beginPath();c.moveTo(x,y+r*1.62);c.lineTo(x-r*.45,y+r*.8);c.lineTo(x+r*.45,y+r*.8);c.closePath();c.fillStyle=s.c;c.fill();c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.fillStyle='#160d0a';c.fill();c.save();c.clip();c.drawImage(s.im,x-r*1.1,y-r*1.1,r*2.2,r*2.2);c.restore();c.lineWidth=r*.18;c.strokeStyle=s.c;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.globalAlpha=e}
/* ---------- retratos (o sistema está em retratos.js) ---------- */
{const f0=heroFace;heroFace=function(H){return reTem(H.c)||f0(H)};const c0=clsImg;clsImg=function(k){return reTem(k)||c0(k)}}
/* trocou-se de ícones: a barra vai atrás */
{const a0=arUsa;arUsa=function(){a0.apply(this,arguments);if(HI.on===null)return;hiLiga();if(typeof mode!=='undefined'&&mode==='home'&&boot.ok)homeUI()}}
/* as imagens chegaram com o Esconderijo já aberto: põe o retrato */
{const a0=arHab;arHab=function(){a0.apply(this,arguments);if(typeof mode!=='undefined'&&mode==='home'&&boot.ok&&hiOn()!==HI.on)homeUI()}}
{const h0=homeUI;homeUI=function(){hiLiga();h0.apply(this,arguments);const p=$('who').querySelector('.por'),H=Hc();if(p&&H&&HI.on)p.innerHTML=reHTML(H.c,'mini0')}}
ACT.retr=()=>{const H=Hc();if(!reTem(H.c))return;pop('retr',`${reHTML(H.c,'gr')}<b class="ptt" style="text-align:center;padding:0;display:block">${esc(H.n)}</b><p style="text-align:center;margin:2px 0 0">Nv. ${H.lv} · ${H.asc?ASC[H.asc].n:CLS[H.c].n}</p><p style="text-align:center">${CLS[H.c].d}</p>`)};
{const s0=sheetNew;sheetNew=function(){s0.apply(this,arguments);if(HI.on&&sheet==='new'){const g=$('shB').querySelector('.sg.fr');if(g)g.insertAdjacentHTML('beforebegin',reHTML(nC,'gr novo'))}}}
/* ---------- abrir e fechar ---------- */
{const c0=closeS;closeS=function(){const v=HI.on&&hiMexe()&&sheet&&!$('sheet').hidden;c0.apply(this,arguments);if(v&&$('sheet').hidden){let e=$('shF');if(!e){e=document.createElement('div');e.id='shF';document.body.append(e)}hiAnda(e,'on')}}}
/* no ecrã do Herói: o retrato ao lado do nome; toca-se para o ver grande. A figura com o equipamento vestido continua no meio */
{const s0=open;open=function(k,t,h,o){if(k==='heroi'&&HI.on){const c=Hc().c,r=reTem(c);if(r)h=h.replace('<div class="hid"><div>',()=>`<div class="hid"><button class="hrt" data-a="retr" aria-label="Ver o retrato">${reHTML(c,'mini0')}</button><div>`)}return s0.call(this,k,t,h,o)}}
