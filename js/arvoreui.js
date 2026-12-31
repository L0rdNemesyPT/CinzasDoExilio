'use strict';
/* ===== ÁRVORE DE PASSIVAS ILUSTRADA =====
   Só o aspeto. Usa o quarto pacote ilustrado (icones/ilus-arvore.bin, js/ilutk.js): fundo de pedra gravada, molduras em três estados e um medalhão por tipo de bónus.
   Cada Fundamental e cada classe têm o seu. Com os ícones em Pixel art, ou enquanto o pacote não chega, vale o desenho de passui.js.
   As contas, os toques e os textos são os de passui.js: aqui só se troca drawTree e os ícones das listas. */
/* bónus -> medalhão; vale o primeiro que servir, pela ordem dos bónus do nó */
const PSVM=[[/^(fire|ign)|k_fogo/,'fogo'],[/^(cold|frz)/,'gelo'],[/^(light|shk|shockE)/,'raio'],[/^chaos/,'caos'],[/^pois/,'veneno'],[/^(dot|bleed)/,'sangra'],[/^critM/,'critm'],[/^crit/,'olho'],[/^proj$/,'flechas'],[/^proj/,'flecha'],[/^(pierce|pen)/,'penetra'],[/^tot/,'totem'],[/^(min|pet)/,'lacaio'],[/^(regen|cbHeal)/,'regen'],[/^leech/,'presas'],[/^life|fxLife/,'coracao'],[/^arP/,'armadura'],[/^block/,'escudo'],[/^dr$/,'pedra'],[/^(stunT|res)|k_noEv/,'elmo'],[/^(evP|fxDodge)/,'vento'],[/^ms/,'botas'],[/^(esP|esR)|fxFull/,'barreira'],[/^cs/,'voz'],[/^(spP|moreS)/,'livro'],[/^mana/,'mana'],[/^(stun|brk)/,'quebra'],[/^(area|aoe)/,'onda'],[/^spirit/,'espirito'],[/^cdr/,'tempo'],[/^cb/,'combo'],[/^gsG/,'gatilho'],[/^(cg|fxCg)/,'cargas'],[/^supM/,'gemas'],[/^(ele|ail)/,'triade'],[/^melee/,'punho'],[/^phys/,'martelo'],[/^as$/,'rapido'],[/^(atk|moreA)/,'espadas'],[/^str$/,'for'],[/^dex$/,'des'],[/^int$/,'int'],[/./,'dano']];
const psvDe=m=>{const K=Object.keys(m).filter(k=>!/^(str|dex|int)$/.test(k)),k=K[0]||Object.keys(m)[0]||'dmgP';return'v_'+PSVM.find(q=>q[0].test(k))[1]};
const PSVF=TREE.filter(n=>n.t===2).map(n=>n.i),PSVN=[],PSVC={};for(const k in TSTART)PSVC[TSTART[k]]=k;
const psvNo=n=>PSVN[n.i]||(PSVN[n.i]=n.t===2?'v_k'+PSVF.indexOf(n.i):n.t===3?'v_c_'+PSVC[n.i]:psvDe(n.m));
const psvTem=()=>arQ===1&&!!ARX[1].b[3];
/* ---------- imagens para a tela ---------- */
const PSVI=new Map();let psvOk=0;
/* abre tudo de uma vez; até estar pronto desenha-se a árvore antiga */
function psvAbre(){if(psvOk||!psvTem())return psvOk===2;psvOk=1;const L=[...ARX[1].m].filter(([,v])=>v[0]===3).map(([k,[,o,n]])=>{const i=new Image(),u=URL.createObjectURL(ARX[1].b[3].slice(o,o+n,'image/webp'));i.src=u;return i.decode().then(()=>{PSVI.set(k,i);URL.revokeObjectURL(u)})});
 Promise.all(L).then(()=>{psvOk=2;if(sheet==='pass'&&$('tree'))drawTree()}).catch(()=>{psvOk=0;PSVI.clear();psvMal=1});return false}
let psvMal=0,psvQ=0;
/* cada peça fica guardada em poucos tamanhos, para o desenho ser rápido e nítido a qualquer distância */
const PSVS=new Map(),psvT=px=>{let t=12;while(t<px&&t<224)t=Math.ceil(t*1.42);return t};
function psvPeca(mo,md,e,px){const T=psvT(px),k=mo+md+e+'|'+T;let c=PSVS.get(k);if(c)return c;if(PSVS.size>420)PSVS.clear();c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');x.imageSmoothingQuality='high';
 const F={not:.70,fun:.71,ini:.82,peq:.66}[mo]||0,de=(i,s,y=x)=>{/* reduz aos poucos, para não serrilhar */let q=i,w=i.width;while(w>s*2.2){const z=document.createElement('canvas');z.width=z.height=w=Math.ceil(w/2);const v=z.getContext('2d');v.imageSmoothingQuality='high';v.drawImage(q,0,0,w,w);q=z}y.drawImage(q,(T-s)/2,(T-s)/2,s,s)};
 const med=()=>{const m=PSVI.get(md);if(!m)return;const s=T*F;x.save();x.beginPath();if(mo==='fun')for(let i=0;i<8;i++){const a=i*.7854+.3927,r=s*.54;x[i?'lineTo':'moveTo'](T/2+Math.cos(a)*r,T/2+Math.sin(a)*r)}else x.arc(T/2,T/2,s/2,0,7);x.closePath();x.fillStyle='#070506';x.fill();x.clip();de(m,s*(mo==='fun'?1.10:1.04));
  if(e<2){x.globalCompositeOperation='saturation';x.fillStyle=`rgba(128,128,128,${e?.35:.62})`;x.fillRect(0,0,T,T);x.globalCompositeOperation='source-over';x.fillStyle=`rgba(8,5,8,${e?.20:.40})`;x.fillRect(0,0,T,T)}x.restore()};
 const fr=PSVI.get('vn_'+mo+e);if(mo==='peq'){de(fr,T);if(md)med()}else{if(md)med();de(fr,T)}PSVS.set(k,c);return c}
/* ---------- clarão ao ativar: corre pelos nós acabados de ligar ---------- */
let psvU=null,psvP=null;const PSVD=760;
function psvNovos(H){const t=psvU,s=new Set(H.tree);psvU={h:H.id,s};if(!t||t.h!==H.id||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const N=H.tree.filter(i=>!t.s.has(i));if(!N.length||N.length>40||t.s.size+N.length!==s.size)return;const v=Math.min(70,500/N.length);psvP={h:H.id,m:new Map(N.map((n,k)=>[n,k*v])),t:performance.now(),f:N.length*v+PSVD};const q=psvP,f=()=>{if(psvP!==q)return;if(sheet!=='pass'||!$('tree')||performance.now()-q.t>q.f)psvP=null;if(sheet==='pass'&&$('tree')){drawTree();if(psvP)requestAnimationFrame(f)}};requestAnimationFrame(f)}
/* ---------- desenho ---------- */
{const d0=drawTree;drawTree=function(){const c=$('tree');if(!c)return;if(!psvTem()||psvMal||!psvAbre())return d0();
 /* ao arrastar chegam vários toques por imagem: desenha-se uma vez em cada uma */if(typeof event!=='undefined'&&event&&(event.type==='pointermove'||event.type==='wheel')){if(!psvQ)psvQ=requestAnimationFrame(()=>{psvQ=0;const k=$('tree');if(k&&sheet==='pass')psvTem()?psvDesenha(k):d0()});return}psvDesenha(c)}}
function psvDesenha(c){const H=Hc(),d=Math.min(2,devicePixelRatio||1),W=c.clientWidth,h=c.clientHeight;if(c.width!==(W*d|0))c.width=W*d|0;if(c.height!==(h*d|0))c.height=h*d|0;psvNovos(H);
 const x=c.getContext('2d'),z=TV.z,tw=H.tw,own=new Set(H.tree),al=twOwn(H,TWM),mg=90,X0=TV.x-W/2/z-mg,X1=TV.x+W/2/z+mg,Y0=TV.y-h/2/z-mg,Y1=TV.y+h/2/z+mg,fora=n=>n.x<X0||n.x>X1||n.y<Y0||n.y>Y1,TC=['#ffc24a','#ff7a4a','#5ab4ff'],hit=trHit,agora=performance.now();own.add(TSTART[H.c]);
 x.setTransform(d,0,0,d,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#050304';x.fillRect(0,0,W,h);x.translate(W/2-TV.x*z,h/2-TV.y*z);x.scale(z,z);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.lineCap='round';x.lineJoin='round';
 x.drawImage(PSVI.get('vfundo'),-2050,-2050,4100,4100);
 if(z>.3){const p=psvDesenha.p||(psvDesenha.p=x.createPattern(PSVI.get('vlaje'),'repeat'));x.save();x.globalAlpha=Math.min(.62,(z-.3)*1.6);x.fillStyle=p;x.beginPath();x.arc(0,0,1960,0,7);x.clip();x.fillRect(X0,Y0,X1-X0,Y1-Y0);x.restore();
  /* arestas vivas dos anéis: de longe chegam as do fundo */x.globalAlpha=Math.min(1,(z-.3)*2.5);x.lineWidth=1.6;for(const r of[230,430,660,900,1260,1590]){x.strokeStyle='#5c483699';x.beginPath();x.arc(0,0,r+16,0,7);x.stroke();x.strokeStyle='#2c211b';x.beginPath();x.arc(0,0,r-16,0,7);x.stroke()}x.globalAlpha=1}
 /* ligações: juntam-se por tipo e cada tipo pinta-se em poucas passagens */
 const path=TV.sel!=null&&!own.has(TV.sel)?new Set(treePath(H,TV.sel,TWM)||[]):new Set(),P=plano(H),pl=new Set(P.L),mt=new Set(P.M),G={off:[],o0:[],o1:[],o2:[],p:[],q:[]};
 for(const n of TREE)for(const j of n.e)if(j>n.i){const m=TREE[j];if(fora(n)&&fora(m)&&Math.hypot(n.x-m.x,n.y-m.y)<150)continue;const a=own.has(n.i)&&own.has(j),em=s=>(s.has(n.i)||own.has(n.i))&&(s.has(j)||own.has(j))&&(s.has(n.i)||s.has(j));(a?G['o'+(tw[n.i]||tw[j]||0)]:em(path)?G.p:em(pl)?G.q:G.off).push(n,m)}
 const traca=L=>{x.beginPath();for(let i=0;i<L.length;i+=2){const n=L[i],m=L[i+1];x.moveTo(n.x,n.y);const r1=Math.hypot(n.x,n.y),r2=Math.hypot(m.x,m.y);if(Math.abs(r1-r2)<2&&r1>200){const a1=Math.atan2(n.y,n.x);let da=Math.atan2(m.y,m.x)-a1;while(da>3.1416)da-=6.2832;while(da<-3.1416)da+=6.2832;x.arc(0,0,r1,a1,a1+da,da<0)}else x.lineTo(m.x,m.y)}},
  risco=(w,c)=>{x.lineWidth=w;x.strokeStyle=c;x.stroke()},perto=z>.34;
 if(G.off.length){x.globalAlpha=hit?.5:1;traca(G.off);if(perto){risco(11,'#040203');risco(7,'#3a2e27');risco(3.4,'#17100e');x.save();x.translate(-.9,-1.1);traca(G.off);x.restore();risco(1.1,'#7a634c')}else risco(Math.max(5,1.1/z),'#54443a');x.globalAlpha=1}
 for(const k of[0,1,2]){const L=G['o'+k];if(!L.length)continue;traca(L);x.globalCompositeOperation='lighter';for(const[w,q,a]of[[36,10,.045],[28,7.6,.055],[21,5.6,.075],[15,4,.12]]){x.globalAlpha=a;risco(Math.max(w,q/z),TC[k])};x.globalAlpha=1;x.globalCompositeOperation='source-over';if(perto)risco(11,'#1a0f05');risco(Math.max(6.4,2/z),TC[k]);if(perto)risco(2.2,'#fff3cf')}
 if(G.q.length){const q=Math.max(1,.35/z);x.setLineDash([13*q,11*q]);traca(G.q);if(perto)risco(9,'#04060c');risco(Math.max(5,1.8/z),'#7ab8ff');x.setLineDash([])}
 if(G.p.length){traca(G.p);x.globalAlpha=.22;risco(Math.max(18,5/z),'#fff');x.globalAlpha=1;if(perto)risco(9,'#100c08');risco(Math.max(5,1.8/z),'#fff')}
 /* luz que corre pelas ligações acabadas de fazer */
 const luz=i=>{if(!psvP||psvP.h!==H.id||!psvP.m.has(i))return-1;const t=(agora-psvP.t-psvP.m.get(i))/PSVD;return t<0?0:t>1?-1:t};
 if(psvP)for(const L of[G.o0,G.o1,G.o2])for(let i=0;i<L.length;i+=2){const t=Math.max(luz(L[i].i),luz(L[i+1].i));if(t>0){x.globalCompositeOperation='lighter';x.globalAlpha=(1-t)*.9;traca([L[i],L[i+1]]);risco(10,'#ffe9b0');x.globalAlpha=1;x.globalCompositeOperation='source-over'}}
 const sr=TV.sel!=null&&TREE[TV.sel].t===4&&H.jw[TV.sel]&&BASE[H.jw[TV.sel].b].ra?TREE[TV.sel]:null;if(sr){x.fillStyle='rgba(255,138,224,.1)';x.strokeStyle='#ff8ae0';x.lineWidth=4;x.beginPath();x.arc(sr.x,sr.y,RAIO,0,7);x.fill();x.stroke()}
 /* nós: primeiro os pequenos, para as molduras grandes ficarem por cima */
 const Rt=n=>n.t===2?Math.max(39,7.5/z):n.t===1?Math.max(29,5.4/z):n.t===3?Math.max(35,5/z):n.t===4?27:n.n==='Passagem'?Math.max(10,1.1/z):Math.max(15,1.5/z),txt=[];
 for(const gr of[0,1])for(const n of TREE){if((n.t==null?0:1)!==gr||fora(n))continue;const o=own.has(n.i),q=!o&&n.t!==3&&n.e.some(j=>al.has(j)),R=Rt(n),ac=hit&&hit.has(n.i),ap=hit&&!ac&&n.t!==3?o?.55:.32:1;x.globalAlpha=ap;
  if(ac){const r=R+Math.min(30,11/z),g=x.createRadialGradient(n.x,n.y,R*.7,n.x,n.y,r);g.addColorStop(0,'#fff0b0aa');g.addColorStop(1,'#ffdc7000');x.fillStyle=g;x.beginPath();x.arc(n.x,n.y,r,0,7);x.fill();x.strokeStyle='#fff3b0';x.lineWidth=Math.min(7,2.4/z);x.beginPath();x.arc(n.x,n.y,R+Math.min(14,5/z),0,7);x.stroke()}
  if(n.t===4){const jw=H.jw[n.i],js=jsDes(x,n,o,jw,z);if(js){if(tw[n.i]||q){x.strokeStyle=tw[n.i]?TC[tw[n.i]]:'#d9b36a';x.lineWidth=tw[n.i]?5:3;x.beginPath();x.moveTo(n.x,n.y-js-5);x.lineTo(n.x+js+5,n.y);x.lineTo(n.x,n.y+js+5);x.lineTo(n.x-js-5,n.y);x.closePath();x.stroke()}}else{const r=R*1.1;x.fillStyle=jw?BASE[jw.b].jc:o?'#3a2a4a':'#191214';x.strokeStyle=o?'#ffe08a':q?'#d9b36a':'#b89ae0';x.lineWidth=4;x.beginPath();x.moveTo(n.x,n.y-r);x.lineTo(n.x+r,n.y);x.lineTo(n.x,n.y+r);x.lineTo(n.x-r,n.y);x.closePath();x.fill();x.stroke()}}
  else{const e=o?2:q?1:0,mo=n.t===2?'fun':n.t===1?'not':n.t===3?'ini':n.n==='Passagem'?'pas':'peq',px=R*2.2*z*d,md=mo==='pas'||mo==='peq'&&px<34?'':psvNo(n);
   if(o&&(n.t||z>.5)){x.globalCompositeOperation='lighter';const r=R*(n.t?1.9:2.1),c1=tw[n.i]?TC[tw[n.i]]:'#ffb040',g=x.createRadialGradient(n.x,n.y,R*.5,n.x,n.y,r);g.addColorStop(0,c1+(n.t?'66':'44'));g.addColorStop(1,c1+'00');x.fillStyle=g;x.beginPath();x.arc(n.x,n.y,r,0,7);x.fill();x.globalCompositeOperation='source-over'}
   if(px<9){x.fillStyle=o?TC[tw[n.i]||0]:q?'#b98448':'#5d5049';x.beginPath();x.arc(n.x,n.y,R*.8,0,7);x.fill()}else x.drawImage(psvPeca(mo,md,e,px),n.x-R*1.1,n.y-R*1.1,R*2.2,R*2.2);
   if(tw[n.i]){x.strokeStyle=TC[tw[n.i]];x.lineWidth=Math.max(3.5,1.6/z);x.beginPath();x.arc(n.x,n.y,R*(n.t===2?1.0:.96),0,7);x.stroke()}}
  const t=luz(n.i);if(t>0){x.globalCompositeOperation='lighter';x.globalAlpha=(1-t)**1.6;const r=R*(1+t*1.7);x.strokeStyle='#ffe2a0';x.lineWidth=R*.32*(1-t)+1;x.beginPath();x.arc(n.x,n.y,r,0,7);x.stroke();const g=x.createRadialGradient(n.x,n.y,0,n.x,n.y,R*1.5);g.addColorStop(0,'#fff2c8cc');g.addColorStop(1,'#ffb04000');x.fillStyle=g;x.beginPath();x.arc(n.x,n.y,R*1.5,0,7);x.fill();x.globalCompositeOperation='source-over'}x.globalAlpha=ap;
  if(mt.has(n.i)){x.strokeStyle='#7ab8ff';x.lineWidth=Math.max(4,1.4/z);x.beginPath();x.arc(n.x,n.y,R+8,0,7);x.stroke()}if(TV.sel===n.i){x.strokeStyle='#fff';x.lineWidth=Math.min(8,3/Math.min(1,z));x.beginPath();x.arc(n.x,n.y,R+12,0,7);x.stroke()}x.globalAlpha=1;
  const nt=n.t===1||n.t===2;if(n.t===3&&(z>.4||o)||nt&&(z>.75||ac&&z>.4||TV.sel===n.i&&z>.4)||n.t===4&&z>.95)txt.push([n,o,ac,R])}
 for(const[n,o,ac,R]of txt){const f=n.t===1?15:n.t===4?14:18,s=z<.6?f*.6/z:f,dy=TV.sel===n.i||mt.has(n.i)?10:0;x.font='600 '+s+'px "Cinzas Texto"';x.textAlign='center';x.lineWidth=4*Math.max(1,s/18);x.strokeStyle='#0b0709';const jn=n.t===4?o&&!H.jw[n.i]?'Vazio':'Joia':n.n;x.strokeText(jn,n.x,n.y+R+s+4+dy);x.fillStyle=o?'#ffe08a':ac?'#fff':'#cdb98e';x.fillText(jn,n.x,n.y+R+s+4+dy)}}
/* ---------- os mesmos medalhões nas listas, no painel e na Ascendência ---------- */
const psvImg=(md,mo,e)=>`<span class="avi ${mo} e${e}"><img src="${arUrl(md)}" alt=""><img src="${arUrl('vn_'+mo+e)}" alt=""></span>`;
/* ícone de um nó grande: medalhão com a moldura do estado dele, ou o símbolo de antes */
function nIco(n){if(!psvTem())return`<img src="${glyph(nGl(n),TNC[nGl(n)])}" alt="">`;const H=Hc(),o=H.tree.includes(n.i);return psvImg(psvNo(n),n.t===2?'fun':'not',o?2:1)}
/* quando o pacote chega ou se troca de ícones, a árvore aberta muda logo */
{const u0=arUsa;arUsa=function(c){u0(c);if(typeof sheet!=='undefined'&&sheet==='pass'&&mode==='home'&&!popK)refr()}}
