'use strict';
/* ===== FILTRO DE LOOT POR ATRIBUTOS =====
   Cada etiqueta junta as chaves de atributos que querem dizer o mesmo para quem joga. */
const FCAT={vida:['Vida','#ff7a7a','life lifeP'],mana:['Mana','#7aa8ff','mana manaP'],es:['Escudo de Energia','#8fd0ff','es esP les'],ar:['Armadura','#c8b48a','ar arP lar pdr'],ev:['Evasão','#a8d88a','ev evP lev defl'],dp:['% de Defesas','#d8c8a0','dP'],
 rf:['Resist. a Fogo','#ff9a5a','resF resA'],rc:['Resist. a Gelo','#8fd8ff','resC resA'],rl:['Resist. a Raio','#ffe45a','resL resA'],rx:['Resist. a Caos','#c88aff','resX'],ms:['Vel. de Movimento','#8cffb0','ms'],as:['Vel. de Ataque','#ffd08a','as wAs'],cs:['Vel. de Feitiço','#b8b0ff','cs'],
 cr:['Crítico','#ffd84a','crit wCr critA critS'],cm:['Dano Crítico','#ffb84a','critM critMA critMS'],ph:['Dano Físico','#e8dcc8','wP wPh nPh qPh addPh physP'],fo:['Dano de Fogo','#ff8a3c','wF nF qF addF fireP gF'],ge:['Dano de Gelo','#7fd4ff','wC nC qC addC coldP gC'],ra:['Dano de Raio','#ffe45a','wL nL qL addL lightP gL'],cx:['Dano de Caos','#b060ff','chaosP gX addX'],
 el:['Dano Elemental','#ffb0d8','atkE eleP'],fe:['Dano de Feitiço','#c8a0ff','spP moreS'],nv:['Nível de habilidades','#5affd8','gem gemM gemB gemS gemF gemC gemL gemX gemP gemT'],gd:['Guardiões','#e8e0c8','minP minN gemN'],sp:['Espírito','#ffb0f0','spirit'],ac:['Precisão','#d8d0b8','acc'],
 rv:['Roubo e Vida por golpe','#ff5a6a','lepL leech loh lok'],rg:['Regeneração','#ff9ab0','regen recL'],at:['Força, Des. ou Int.','#d8b88a','str dex int atr'],pr:['Projéteis','#c8e0a0','prC piC bowP projP proj'],rr:['Raridade','#ffe08a','rar']};
const FKEY={};for(const k in FCAT)for(const s of FCAT[k][2].split(' '))(FKEY[s]=FKEY[s]||[]).push(k);
const newFat=()=>({on:0,k:[],n:1,t:0,el:'desf',cl:0});
/* quantas das etiquetas escolhidas a peça tem (com escalão bom o suficiente) */
function fatHits(it,f){const h=new Set();for(const m of it.m){if(f.t&&!it.u&&AF[m[0]].v.length-m[1]>f.t)continue;for(const[k]of modL(it,m))for(const c of FKEY[k]||[])if(f.k.includes(c))h.add(c)}return h.size}
/* a peça é do género que a classe do herói usa? */
function fatCls(b,c){const q=CLR[c];return b.w?(q.f?b.f===q.f||b.f===CLS[c].w:b.w.g===q.g):b.k?b.k===q.k:b.d?b.d===q.d:true}
const fatVale=(it,b)=>(it.r===1||it.r===2)&&!it.u&&!isFl(b)&&!b.jk;
const fatOn=()=>A.filt.at&&A.filt.at.on&&A.filt.at.k.length>0;
const fatOK=it=>{const f=A.filt.at;return fatHits(it,f)>=Math.min(f.n,f.k.length)&&(!f.cl||fatCls(BASE[it.b],Hc().c))};
/* sugestão para a classe do herói */
function fatSug(c){const q=CLR[c],o=['vida','rf','rc','rl'];if(q.d==='es')o.push('es');if(q.g==='s')o.push('fe','nv','cs','cr');else o.push('ph','as','cm');if(q.g==='b'||c==='sombra'||c==='monge')o.push('cr');if(c==='bruxa')o.push('gd','sp');o.push('ms');return o}
