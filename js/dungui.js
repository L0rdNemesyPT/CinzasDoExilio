'use strict';
/* ===== IMAGENS DAS DUNGEONS =====
   Só o aspeto. Cenário verdadeiro de cada sítio com o chefe em cima, do pacote icones/ilus-dung.bin (js/ildk.js).
   Com os ícones em Pixel art, ou enquanto o pacote não chega, vale a miniatura de look.js. */
const DTP=4;let dtE=null;const DTF=new Set(),dtTem=()=>arQ===1&&!!ARX[1].b[DTP];
/* ao trocar de conjunto, as imagens guardadas do outro deixam de servir */
function dtMuda(){const s=dtTem();if(s===dtE)return;dtE=s;for(const k of[...ICN.keys()])if(k.startsWith('th'))ICN.delete(k)}
const dtImg=n=>{const u=arUrl(n);if(!u)return Promise.reject(n);const i=new Image();i.src=u;return i.decode().then(()=>i)};
async function dtFaz(b,bs,k){const[f,c]=await Promise.all([dtImg('d_'+b),dtImg('b_'+bs)]),t=document.createElement('canvas');t.width=f.width;t.height=f.height;const x=t.getContext('2d'),p=ILDP[bs],e=Math.min(1.34,(t.height-14)/c.height),X=320-p[0]*e,Y=Math.min(t.height-4-c.height*e,248-p[1]*e);x.imageSmoothingQuality='high';x.drawImage(f,0,0);
 /* um pouco de sombra à volta, para o chefe se destacar */const g=x.createRadialGradient(320,170,60,320,170,360);g.addColorStop(0,'rgba(255,220,170,.07)');g.addColorStop(.35,'rgba(6,3,8,0)');g.addColorStop(1,'rgba(6,3,8,.50)');x.fillStyle=g;x.fillRect(0,0,t.width,t.height);x.drawImage(c,X,Math.max(4,Y),c.width*e,c.height*e);
 const o=await new Promise(r=>t.toBlob(r,'image/webp',.86));if(!o||!dtTem())return;const u=URL.createObjectURL(o);ICN.set(k,u);document.querySelectorAll(`img[src$="#${k}"]`).forEach(i=>{i.src=u})}
{const t0=thumb;thumb=function(b,bs){dtMuda();if(!dtTem()||!ARM.has('d_'+b))return t0(b,bs);bs=bs||'';const k='th'+b+bs,u=ICN.get(k);if(u)return u;const f=arUrl('d_'+b);if(!bs||!ARM.has('b_'+bs)){ICN.set(k,f);return f}if(!DTF.has(k)){DTF.add(k);dtFaz(b,bs,k).catch(()=>{}).then(()=>DTF.delete(k))}return f+'#'+k}}
