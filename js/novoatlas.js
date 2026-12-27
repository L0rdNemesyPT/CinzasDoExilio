'use strict';
/* ===== NOVO ATLAS =====
   Recomeça só o mapa (sítios vencidos, caminhos, Torres e a semente). Fica tudo o que já se ganhou:
   missões das regiões e os seus bónus, Esconderijos, Sítios Únicos já vencidos, Nexos contados, Mestres, Fortaleza e árvore. */
const naN=()=>A.wd?Object.keys(A.wd.f).length:0,naTab=()=>A.wd?Object.values(A.wd.tw).reduce((a,t)=>a+t.length,0):0;
const naBtn=(c='btn')=>naN()?`<button class="${c}" data-a="naP">Novo Atlas</button>`:'';
function naFaz(){
 if(!naN()||G&&!G.done)return false;
 for(const k in A.wd.f)miR(wDe(k).r);/* fixa o que já conta para as missões antes de o mapa desaparecer */
 if(foAb()&&!A.st.wt)A.st.wt=1;/* saves antigos: a Fortaleza abria por haver uma Torre no mapa */
 const w=A.wd,nx=(A.wd.nx||0)+nxN(),ids=new Set(A.tab.map(t=>t.id));
 for(const L of Object.values(w.tw))for(const t of L){const q={r:t.r||t.e.length,e:t.e,id:t.id,u:TBU};if(!q.id||ids.has(q.id))q.id=newId();ids.add(q.id);A.tab.push(q)}
 let s;do s=1+Math.floor(Math.random()*9e7);while(s===w.s);
 A.wd={s,f:{},tw:{},mi:w.mi||{},es:w.es||{},un:w.un||{},ab:{},u:'0,0',v:0,nx,na:(w.na||0)+1};
 WV.sel=null;WV.pd=null;WV.go=null;WV.s=s;WV.ch.clear();WV.x=WV.y=WV.z=0;wVer++;return true}
/* os Nexos limpos nos mapas anteriores continuam a contar para o Mestre Doriano */
{const v0=meVence;meVence=function(n,R){const g=v0(n,R);if(n.tp==='nexo'&&A.wd.nx)mePasso('sab',Math.min(3,Math.max(A.me.q.sab,A.wd.nx+nxN())),g);return g}}
GATL.push(['Novo Atlas','#9ae8b0','Quando o mapa estiver grande demais, começa outro. O botão está no Refúgio e por baixo do mapa. Só perdes o mapa: pontos, missões, Fortaleza, Esconderijos e itens ficam contigo.']);
Object.assign(ACT,{
 naP(){if(!naN())return;const n=naN(),t=naTab(),q=A.heroes.length>1?' O Atlas é o mesmo para todos os teus heróis.':'';sfx('clique');pop('natl',`<b class="ptt">Novo Atlas</b><p style="margin:4px 0 8px">O mapa recomeça no Refúgio, com um mundo diferente.${q}</p><h3>Perdes</h3><p>O mapa atual, com ${n} ${n>1?'sítios vencidos':'sítio vencido'}, as Torres e os caminhos abertos.</p><h3>Ficas com</h3><p>Heróis, itens, ouro, orbes e Pedras-Guia. Pontos e árvore do Atlas, Mestres, Fortaleza, missões, bónus das regiões, Desafios e Esconderijos.${t?` ${t>1?`As ${t} Tábuas presas às Torres voltam`:'A Tábua presa a uma Torre volta'} para ti.`:''}</p><p>Podes usar logo as tuas Pedras-Guia mais altas. Não dá para voltar atrás.</p><button class="btn red wide" style="color:#ff9a8a;box-shadow:inset 0 0 0 1px #a8483c" data-a="naS">Começar um Atlas novo</button><button class="btn wide" data-a="closeP">Ficar com este</button>`)},
 naS(){if(popK!=='natl'||!naFaz())return;closeP();dT='m';S1('up',()=>{sheetDung();toast('Atlas novo','O mundo recomeça no Refúgio')})}});
