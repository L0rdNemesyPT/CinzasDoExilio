'use strict';
/* ===== SONS DO LOOT =====
   Cada material é um objeto a bater no chão: soma de modos que se apagam (metal, madeira, vidro, pedra) mais o ruído do toque,
   e um eco de sala. São nossos, feitos por regras, sem ficheiros. Este ficheiro corre também num Worker, para não prender o jogo.
   LTS: nome → [segundos, força, valor, eco, função]. O valor decide quem se ouve quando cai muita coisa junta. */
const LTR=32000;
function ltFaz(n){const[seg,forca,,eco,f]=LTS[n],N=Math.round(seg*LTR),L=new Float32Array(N),R=new Float32Array(N);let s=7;for(const c of n)s=(s*31+c.charCodeAt(0))|0;
 const r=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},rn=()=>r()*2-1;
 /* um modo: seno que se apaga. pan de -1 a 1, at = ataque em segundos */
 const m=(t0,f,a,d,pan=0,at=0)=>{if(f>LTR*.46||t0>=seg)return;const w=6.283185307*f/LTR,k=Math.exp(-1/(d*LTR)),c=2*k*Math.cos(w),k2=k*k,i0=Math.max(0,Math.round(t0*LTR)),n1=Math.min(N,i0+Math.round(d*8*LTR)),gl=a*Math.sqrt((1-pan)/2),gr=a*Math.sqrt((1+pan)/2),A=at*LTR;let y1=-Math.sin(w)/k,y2=-Math.sin(2*w)/k2;for(let i=i0;i<n1;i++){const y=c*y1-k2*y2;y2=y1;y1=y;const e=A&&i-i0<A?(i-i0)/A:1;L[i]+=y*gl*e;R[i]+=y*gr*e}};
 /* ruído filtrado: fc pode andar de f0 a f1; tipo 0 passa-baixo, 1 passa-banda, 2 passa-alto */
 const u=(t0,dur,a,f0,f1,q,tp=1,at=.002,pan=0)=>{let lo=0,bd=0;const i0=Math.round(t0*LTR),n=Math.round(dur*LTR),gl=a*Math.sqrt((1-pan)/2),gr=a*Math.sqrt((1+pan)/2);for(let i=0;i<n&&i0+i<N;i++){const t=i/LTR,k=Math.min(2*Math.sin(3.14159*f0*Math.pow(f1/f0,i/n)/LTR),Math.sqrt(q*q+3)-q);lo+=k*bd;const h=rn()-lo-q*bd;bd+=k*h;const y=[lo,bd*q,h][tp]*(t<at?t/at:Math.exp(-(t-at)/(dur*.24)));L[i0+i]+=y*gl;R[i0+i]+=y*gr}};
 /* vários modos de uma vez: razões, forças e duração a partir de uma nota; dois a dois ligeiramente desafinados para bater */
 const M=(t0,f,a,RZ,d,pan=0,des=.0016)=>{for(const[k,g,e]of RZ){m(t0,f*k*(1-des),a*g*.6,d*e,pan-.25*(k%1));m(t0,f*k*(1+des),a*g*.5,d*e,pan+.25*(k%1))}};
 /* saltos no chão: cada vez mais juntos e mais fracos */
 const salta=(t0,dt,k,n,g,fn)=>{let t=t0,a=1;for(let i=0;i<n;i++){fn(t,a,i);t+=dt;dt*=k;a*=g}};
 f({m,u,M,r,rn,salta});
 if(eco){/* eco: 6 linhas cruzadas, cada vez mais escuras */const D=[1013,1187,1361,1559,1777,1951].map(x=>new Float32Array(Math.round(x*(eco[2]||1)))),p=D.map(()=>0),lp=D.map(()=>0),g=D.map(d=>Math.pow(.001,d.length/LTR/eco[1]));for(let i=0;i<N;i++){const x=(L[i]+R[i])*.35,y=D.map((d,j)=>d[p[j]]),S=y.reduce((a,b)=>a+b,0)/3;for(let j=0;j<6;j++){lp[j]+=(y[j]-S-lp[j])*.55;D[j][p[j]]=(j%2?x:x*.9)+lp[j]*g[j];if(++p[j]>=D[j].length)p[j]=0}L[i]+=(y[0]-y[2]+y[4])*eco[0];R[i]+=(y[1]-y[3]+y[5])*eco[0]}}
 /* a coluna de um telemóvel mal toca abaixo dos 250 Hz: menos graves, para o resto poder ser mais alto */
 {let a=0,b=0;const k=.047;for(let i=0;i<N;i++){a+=(L[i]-a)*k;b+=(R[i]-b)*k;L[i]-=a*.5;R[i]-=b*.5}}
 /* força igual ao ouvido: mede os 80 ms mais fortes, com menos peso nos graves, e segura os picos */
 let mx=1e-9,e=0,h=0,x0=0;const W=Math.round(.08*LTR),q=[];for(let i=0;i<N;i++){const x=(L[i]+R[i])*.5;h=.91*(h+x-x0);x0=x;const v=h*h+x*x*.03;q.push(v);e+=v;if(i>=W)e-=q[i-W];if(e>mx)mx=e}const G=forca/Math.sqrt(mx/W),fo=Math.round(N*.22);for(let i=0;i<N;i++){const z=i>N-fo?(N-i)/fo:1;L[i]=Math.tanh(L[i]*G)*z;R[i]=Math.tanh(R[i]*G)*z}return[L,R]}
/* razões de cada material [vezes a nota, força, duração] */
const LTM={aco:[[1,.5,1],[2.76,.42,.7],[5.4,.3,.42],[8.93,.16,.24],[1.51,.18,.8]],chapa:[[1,.6,1],[1.47,.5,.8],[2.09,.42,.7],[2.56,.34,.55],[3.39,.28,.45],[4.92,.18,.3],[6.7,.1,.2]],pau:[[1,1,1],[2.57,.5,.6],[4.1,.24,.4]],vidro:[[1,.6,1],[1.58,.4,.7],[2.32,.42,.6],[3.87,.22,.4],[5.1,.1,.3]],
 cristal:[[1,.6,1],[2,.22,.7],[2.98,.26,.6],[4.17,.12,.4],[5.43,.08,.3]],pedra:[[1,.8,1],[1.83,.5,.6],[2.91,.32,.4],[4.3,.18,.3]],bronze:[[.5,.5,1.4],[1,.6,1],[1.183,.42,.9],[1.506,.3,.7],[2,.46,.6],[2.514,.2,.42],[2.662,.18,.4],[3.011,.2,.32],[4.166,.12,.2],[5.433,.07,.14]]};
const LTS={
 /* ---------- peças: o material ---------- */
 lamina:[.95,.13,1,[.16,.7],({M,u,salta,rn})=>salta(0,.15,.6,5,.5,(t,a,i)=>{M(t,[655,702,688,731,716][i],a,LTM.aco,i?.07:.17,rn()*.3);u(t,.03,a*.5,5200,3000,.8,2);if(!i)u(.01,.09,.18,6200,2600,.5,1,.02)})],
 metal:[.8,.15,1,[.14,.6],({M,m,u,salta,rn})=>salta(0,.12,.62,4,.45,(t,a,i)=>{M(t,[228,262,251,277][i],a,LTM.chapa,i?.045:.085,rn()*.3);M(t,[905,1010,960,1080][i],a*.42,LTM.aco,i?.03:.06,-rn()*.3);m(t,84,a*1.1,.045);u(t,.05,a*.7,2600,900,.7,1)})],
 couro:[.42,.12,1,[.1,.4],({m,u})=>{m(0,96,1,.05);u(0,.13,1.5,620,240,.8,0);u(.07,.12,.8,900,420,.7,0);u(.02,.2,.12,3200,1800,.6,1,.03)}],
 pano:[.55,.1,1,[.14,.6],({m,u,M})=>{u(0,.26,.8,700,1500,.7,1,.05);u(.12,.2,.5,1500,600,.8,1,.03);m(.06,88,.4,.05);M(.09,1568,.05,LTM.cristal,.16)}],
 madeira:[.7,.15,1,[.2,.7],({M,m,u,salta})=>salta(0,.17,.6,3,.42,(t,a,i)=>{M(t,[292,337,315][i],a,[[1,1,1],[2.31,.55,.7],[3.9,.3,.45],[6.1,.14,.3]],i?.045:.075);m(t,146,a*.4,.045);u(t,.02,a*.45,1500,900,.8,1)})],
 anel:[.9,.12,1,[.26,1],({M,m,u})=>{for(const[t,f,a,p]of[[0,1318.5,1,-.15],[.11,1760,.5,.25]]){M(t,f,a,[[1,.8,1],[2.76,.2,.5],[5.4,.06,.25]],.13,p);u(t,.006,a*.2,4200,3600,1,2)}m(0,659.3,.3,.09)}],
 vidro:[.75,.11,1,[.15,.6],({M,m,u})=>{M(0,1480,1,LTM.vidro,.075,-.1);M(.085,1655,.6,LTM.vidro,.07,.2);u(0,.01,.6,6000,5000,1,2);for(let i=0;i<4;i++)m(.05+i*.055,430+i*95,.28,.022,0,.006)}],
 joia:[1.2,.12,2.2,[.24,1.1],({M,u})=>{M(0,1760,1,LTM.cristal,.2,-.2);M(.07,2637,.55,LTM.cristal,.22,.3);M(.15,2349,.3,LTM.cristal,.25,0);u(0,.012,.5,6500,5000,1,2)}],
 /* junta-se ao material quando a peça é Rara */
 raro:[1.7,.15,2.6,[.3,1.6],({M,m,u})=>{M(.02,293.7,.8,LTM.bronze,.34,-.15);M(.12,440,.62,LTM.bronze,.4,.2);M(.12,1760,.12,LTM.cristal,.3,.3);m(.02,146.8,.5,.3,0,.01);u(.02,.02,.3,3800,2400,.8,1)}],
 /* ---------- ouro ---------- */
 ouro1:[.5,.08,.4,[.1,.5],({M,rn})=>{for(const[t,f,a]of[[0,3020,1],[.06,3380,.7],[.13,2870,.4]])M(t,f,a,[[1,.5,1],[1.53,.34,.8],[2.33,.18,.5]],.035,rn()*.5)}],
 ouro2:[.8,.1,.8,[.12,.6],({M,m,r,rn})=>{m(0,120,.5,.03);for(let i=0;i<9;i++)M(i*.028+r()*.03+i*i*.004,2500+r()*1500,.9-i*.08,[[1,.5,1],[1.53,.34,.8],[2.33,.18,.5]],.03+r()*.03,rn()*.7)}],
 /* ---------- orbes, pelo valor ---------- */
 orbe1:[.6,.12,1.6,[.18,.7],({M,m,u})=>{M(0,1174.7,1,[[1,.7,1],[2.41,.3,.6],[3.93,.14,.4]],.075);m(0,392,.5,.05);u(0,.01,.4,5000,4000,1,2)}],
 orbe2:[1.5,.16,3.2,[.28,1.3],({M,m,u})=>{M(0,587.3,1,[[1,.6,1],[2,.3,.7],[2.76,.28,.5],[5.4,.1,.25]],.26,-.15);M(.09,880,.75,[[1,.6,1],[2,.25,.7],[2.76,.2,.5]],.3,.2);m(0,146.8,.5,.12);u(0,.015,.4,4200,3000,.9,2)}],
 orbe3:[2.7,.2,5.2,[.36,2.2],({M,m,u})=>{m(0,73.4,1,.28);M(0,440,.95,LTM.bronze,.6,-.1);M(.13,659.3,.7,LTM.bronze,.6,.25);M(.27,1174.7,.42,LTM.cristal,.55,-.3);for(let i=0;i<7;i++)M(.36+i*.07,[2349,2637,3520,2960,3951,3520,4699][i],.075,LTM.cristal,.3,(i%2?.6:-.6));u(.02,.9,.1,1400,5200,.5,1,.35)}],
 orbe4:[4.6,.25,7.5,[.42,3.4,1.25],({M,m,u})=>{m(0,55,1.2,.5);m(0,110,.7,.4);u(0,.12,.6,900,200,.7,0);M(0,293.7,1.05,LTM.bronze,1.05,-.1);M(.3,440,.8,LTM.bronze,1,.25);M(.6,740,.62,LTM.bronze,.95,-.25);M(.9,880,.5,LTM.cristal,1.1,.1);for(const[f,p]of[[293.7,-.5],[370,.5],[440,-.2],[587.3,.3]])for(const d of[-.004,0,.0045])m(.35,f*(1+d),.085,1,p,.7);for(let i=0;i<14;i++)M(.95+i*.085,[1760,2217,2637,2960,3520,2960,4435,3520,5274,4435,2960,3520,5920,5274][i],.06,LTM.cristal,.42,(i%2?.7:-.7));u(.2,1.7,.09,1100,6500,.4,1,.8)}],
 /* ---------- Únicos ---------- */
 unico:[3.5,.21,6.4,[.4,2.8,1.15],({M,m,u})=>{m(0,49,.7,.3);m(0,98,.7,.26);u(0,.16,.9,1300,220,.7,0);u(0,.05,.5,5200,2600,.7,2);M(0,196,.7,LTM.bronze,1,0);M(0,392,.75,LTM.bronze,.95,.1);M(0,655,.3,LTM.aco,.42,.3);M(.2,293.7,.7,LTM.bronze,.85,-.3);M(.4,466.2,.62,LTM.bronze,.8,.3);M(.4,1864.7,.09,LTM.cristal,.6,.4)}],
 unicoB:[5.4,.24,9,[.46,3.8,1.35],({M,m,u})=>{for(const[t,a]of[[0,1],[.95,.85]]){m(t,41.2,.6*a,.4);m(t,82.4,.7*a,.35);u(t,.22,1*a,1100,160,.7,0);u(t,.06,.5*a,5200,2400,.7,2);M(t,293.7,.8*a,LTM.bronze,1.35,0);M(t,440,.7*a,LTM.bronze,1.1,t?.35:-.35)}M(.95,698.5,.6,LTM.bronze,1.05,-.3);M(1.2,880,.5,LTM.bronze,1,.3);for(const[f,p]of[[293.7,-.4],[349.2,.4],[440,-.1],[587.3,.2]])for(const d of[-.005,.005])m(.25,f*(1+d),.12,1.1,p,.8);u(.1,1.4,.12,300,2600,.5,1,.75);for(let i=0;i<6;i++)M(1.45+i*.11,[1397,1760,2349,2794,3520,2794][i],.05,LTM.cristal,.5,(i%2?.6:-.6))}],
 /* ---------- gemas, runas e o resto ---------- */
 gema:[1.4,.12,2.2,[.3,1.4],({M,u})=>{M(0,987.8,.8,LTM.cristal,.2,-.3);M(.05,1480,.6,LTM.cristal,.24,.3);M(.11,2217,.36,LTM.cristal,.28,0);u(.02,.4,.07,2400,6000,.4,1,.12)}],
 gemaL:[3.6,.22,6.2,[.4,2.8],({M,m,u})=>{m(0,65.4,1,.36);M(0,523.3,.9,LTM.cristal,.7,-.2);M(.12,784,.75,LTM.cristal,.75,.3);M(.24,1244.5,.55,LTM.cristal,.8,-.3);M(.36,1568,.42,LTM.cristal,.9,.1);M(.05,261.6,.6,LTM.bronze,.8);for(let i=0;i<9;i++)M(.5+i*.075,[3136,2489,3729,3136,4978,3729,6272,4978,3136][i],.055,LTM.cristal,.36,(i%2?.7:-.7));u(.05,1.3,.09,900,5400,.4,1,.6)}],
 runa:[1.1,.13,2.1,[.22,1.1],({M,m,u,salta})=>{salta(0,.12,.55,3,.4,(t,a)=>{M(t,410,a,LTM.pedra,.028);M(t,1130,a*.5,LTM.pedra,.018);u(t,.04,a*1.3,2600,1100,.8,1);m(t,92,a*.8,.035)});for(const f of[164.8,247.5,330.6])m(.05,f*2,.16,.26,0,.06)}],
 runaN:[2.8,.19,4.6,[.36,2.4,1.2],({M,m,u})=>{M(0,236,1,LTM.pedra,.05);u(0,.09,1.2,1500,260,.8,0);M(0,980,.5,LTM.pedra,.022);u(0,.05,1.2,2600,1000,.8,1);m(0,61.7,1.2,.3);for(const[f,p]of[[123.5,0],[185,-.4],[246.9,.4],[293.7,0],[493.9,-.3],[587.3,.3]])for(const d of[-.006,.006])m(.08,f*(1+d),.26,.62,p,.2);M(.22,493.9,.5,LTM.bronze,.6,.2);u(.1,.9,.12,500,2400,.5,1,.4)}],
 mapa:[1.9,.16,2.8,[.42,1.9,1.35],({M,m,u})=>{M(0,196,1,LTM.pedra,.055);M(0,820,.6,LTM.pedra,.024);u(0,.11,1.3,1300,240,.8,0);u(0,.06,1.5,2400,900,.7,1);m(0,66,1.1,.1);M(.13,233,.4,LTM.pedra,.04,.2);u(.13,.06,.5,1800,600,.8,1);m(.03,294,.2,.4,-.3,.05);m(.03,441,.16,.42,.3,.05);m(.03,588,.07,.4,0,.05);for(let i=0;i<4;i++)u(.2+i*.055,.03,.16/(i+1),2600,1600,.7,1,.002,i%2?.5:-.5)}],
 chave:[2.1,.17,4,[.36,2],({M,m,u})=>{for(const[t,f,a]of[[0,1240,1],[.07,1420,.7],[.13,1310,.6],[.24,1385,.3]]){M(t,f,a,LTM.aco,.12,t?.3:-.2);u(t,.012,a*.5,6000,4000,1,2)}for(const f of[110,155.6,220,221.6])m(.1,f,.32,.5,0,.2)}],
 frag:[1.3,.14,3,[.32,1.6],({M,u,r,rn})=>{for(let i=0;i<7;i++)M(i*.032+r()*.02,[1109,1319,1568,1865,2217,1319,2637][i],.8-i*.09,LTM.vidro,.09+r()*.06,rn()*.6);u(0,.05,.6,5200,2600,.8,2);u(.05,.5,.1,2400,700,.5,1,.1)}],
 essencia:[1.7,.14,3,[.42,2],({m,u,M})=>{u(0,.85,1,420,1500,.22,1,.2,-.3);u(.1,.8,.8,1700,520,.2,1,.22,.3);for(const f of[311.1,466.2,622.3,625])m(.08,f,.13,.34,0,.16);M(.16,1244.5,.12,LTM.cristal,.3)}],
 moeda:[.95,.12,2.1,[.16,.8],({M,m,u,salta,rn})=>salta(0,.16,.68,6,.6,(t,a,i)=>{M(t,1560+(i%2)*70,a,[[1,.6,1],[1.71,.4,.8],[2.62,.26,.6],[3.8,.12,.4]],i?.05:.11,rn()*.3);if(!i)m(t,190,.5,.04);u(t,.01,a*.4,5200,4200,1,2)})]};
if(typeof document==='undefined')self.onmessage=e=>{const[L,R]=ltFaz(e.data);postMessage({n:e.data,L,R},[L.buffer,R.buffer])};
