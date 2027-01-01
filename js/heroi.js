'use strict';
/* ===== HERÓI: corpo articulado, vestido peça a peça com o que tem equipado =====
   As cores vêm dos mesmos escalões dos ícones (itens.js), para a peça no boneco condizer com a do Baú. */
const HMT=new Map(),hmc=(k,f,t)=>{let m=HMT.get(k);if(!m){HMT.set(k,m=f());m.tf=t}return m};
/* ---------- esqueleto: pés presos ao chão, joelho calculado (IK) e tronco que acompanha o golpe ---------- */
/* anca à altura h, tornozelo em (x,z): ângulo da coxa e do joelho */
const ikP=(h,x,z,A,B)=>{const X=x,Y=z-h,d=clamp(Math.hypot(X,Y),.03,A+B-.002),t=Math.atan2(-X,-Y),b=Math.acos(clamp((A*A+d*d-B*B)/(2*A*d),-1,1)),k=Math.PI-Math.acos(clamp((A*A+B*B-d*d)/(2*A*B),-1,1));return[t-b,k]};
/* onde está o pé s (±1) na pose f: [x, altura, inclinação]. A andar, meia volta no chão a empurrar para trás e meia no ar */
const pePos=(f,s,A,r)=>{const n=poN(f),I=L=>glEnt(L.map(v=>[v]),n)[0];if(f[0]==='w'){const q=n*Math.PI/2+.4+(s>0?0:Math.PI),c=Math.cos(q),z=Math.max(0,-Math.sin(q));return[A*c,z*A*.55,z>0?(c<0?.75*z:-.2*z):c<-.5?.22:0]}if(f[0]==='q')return s>0?[[.05,.1,.16][n],[0,.03,.05][n],[0,-.2,-.5][n]]:[[-.08,-.12,-.05][n],[0,0,.02][n],[.2,.5,-.2][n]];if(f[0]==='a'){const x=r?[.05,.06,.06]:[.05,A*.95,A*1.1],y=r?[-.07,-.08,-.08]:[-.09,-A*.75,-A*.95];return s>0?[I(x),0,0]:[I(y),0,I([.1,.3,.3])]}return[s*.024+.004,0,0]};
/* quanto a anca desce, e o tronco: [desce, inclina, roda] */
const troPos=(f,r)=>{const n=poN(f);if(f[0]==='w'){const c=Math.cos(n*Math.PI/2+.4);return[-.026*Math.abs(c),.1,.14*c]}if(f[0]==='a')return r?[-.01,[.02,-.05,-.02][n],[-.16,-.22,-.12][n]]:[[-.012,-.03,-.044][n],[-.12,.1,.24][n],[-.36,.1,.34][n]];return[0,.02,0]};
/* metal polido: faixa de luz por cima, sombra por baixo; pano: pregas verticais; malha: anéis */
const mm=h=>hmc('m'+h,()=>{const c=hex(h);return(x,y,z,nx,ny,nz)=>{const l=Math.hypot(nx,ny,nz)||1,u=nz/l,s=(nx+ny*.35)/l;setc(c,.8+.2*u+(s>.72&&u>.1?.34:0)+.05*hash(Math.floor(x*40),Math.floor(z*40)))}},'i');
const pf=h=>hmc('p'+h,()=>{const c=hex(h);return(x,y,z,nx,ny)=>{const a=Math.abs(nx)+Math.abs(ny)>.2?Math.atan2(y,x)*4.5:y*30;setc(c,.86+.17*Math.sin(a+z*3)+.05*hash(Math.floor(z*30),Math.floor(a)))}},'t');
const ml=h=>hmc('l'+h,()=>{const c=hex(h);return(x,y,z)=>setc(c,(Math.floor(z*52)+Math.floor((Math.atan2(y,x)+4)*7))&1?.74:1.1)},'h');
const shd=(h,k)=>'#'+hex(h).map(v=>Math.max(0,Math.min(255,v*k|0)).toString(16).padStart(2,'0')).join('');
/* disco virado para +x, com o centro na origem */
const disc=(g,x,r,e,m,r2)=>g.push().t(x,0,0).ry(Math.PI/2).cyl(0,0,0,r,r2==null?r:r2,e,m).pop();
/* chapa com contorno convexo no plano YZ */
const plate=(g,x,e,P,m)=>{const Y=P.map(p=>p[0]),Z=P.map(p=>p[1]),y0=Math.min(...Y),y1=Math.max(...Y),z0=Math.min(...Z),z1=Math.max(...Z),w=2*Math.max(-y0,y1),pl=[[1,0,0,e/2],[-1,0,0,e/2]];P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=q[1]-p[1],b=-(q[0]-p[0]);pl.push([0,a,b,a*p[0]+b*(p[1]-z0)])});return g.add(3,x,0,z0,[-e/2,-w/2,0,e/2,w/2,z1-z0],m,pl.map(p=>{const l=Math.hypot(p[0],p[1],p[2]);return p.map(v=>v/l)}))};

function armaH(g,w,C,atk){const m=mm(C.m),d=mm(shd(C.m,.62)),a=mm(C.a),h=fm(C.h),wd=fm(C.u?shd(C.m,.55):'#6b4526'),gl=gm(C.g),t=C.t,u=C.u;
 const fio=(L,W)=>{g.box(0,0,.05,.026,W,L,m).push().t(0,0,.05+L).pyr(0,0,0,.026,W,W*1.5,m).pop();g.box(.012,0,.06,.012,W*.28,L*.86,u||t>5?gl:d)};
 const punho=(W)=>{g.cyl(0,0,-.07,.018,.018,.1,h).sph(0,0,-.085,.028,.028,.026,a).box(0,0,.03,.045,W,.028,a);if(t>1)for(const s of[-1,1])g.sph(0,s*W/2,t>4?.06:.045,.022,.022,t>4?.036:.022,a);if(t>3)g.sph(.02,0,.045,.018,.022,.022,gl)};
 switch(w){
 case'espada':fio(.36+t*.014,.07+t*.004);punho(.17+t*.008);break;
 case'adaga':fio(.19+t*.008,.062);punho(.13);break;
 case'machadao':case'machado':g.cyl(0,0,-.24,.021,.021,.68,wd).sph(0,0,-.24,.03,.03,.03,a).cyl(0,0,.17,.028,.028,.04,a).cyl(0,0,.43,.03,.012,.07+t*.008,a);for(const s of t<2?[1]:[-1,1]){plate(g.push().t(0,0,.32).rx(s>0?0:Math.PI),0,.034,[[.01,-.05],[.13,-.13],[.19,-.06],[.2,.06],[.13,.13],[.01,.05]],m);plate(g,.002,.036,[[.165,-.085],[.2,-.05],[.21,.05],[.165,.085]],u||t>5?gl:mm(shd(C.m,1.3)));g.pop()}if(t<2)g.box(0,-.04,.29,.05,.05,.06,d);break;
 case'martelo':g.cyl(0,0,-.24,.022,.022,.6,wd).sph(0,0,-.24,.03,.03,.03,a).box(0,0,.28,.14,.27,.15,m).box(0,0,.27,.15,.06,.17,a);for(const s of[-1,1])g.box(0,s*.145,.265,.165,.035,.18,d);if(t>2)g.pyr(0,0,.44,.06,.06,.09,a);if(t>3)g.sph(.075,0,.355,.02,.032,.032,gl);break;
 case'maca':g.cyl(0,0,-.09,.02,.02,.36,wd).sph(0,0,-.1,.026,.026,.026,a).cyl(0,0,.24,.034,.026,.03,a).sph(0,0,.33,.058,.058,.075,d);for(let i=0;i<(t<2?4:6);i++)g.push().rz(i*(t<2?1.571:1.047)).box(.062,0,.27,.055,.022,.12,m).pop();g.cyl(0,0,.4,.024,.006,.07,u||t>4?gl:a);break;
 case'lanca':g.cyl(0,0,-.42,.018,.018,.92,wd).cyl(0,0,-.44,.012,.024,.06,a).cyl(0,0,.44,.028,.022,.05,a);plate(g,0,.026,[[-.03,.49],[.03,.49],[.06,.56],[0,.76+t*.012],[-.06,.56]],m);g.box(.006,0,.52,.022,.014,.14,u||t>4?gl:d);for(let i=0;i<3;i++)g.push().t(0,0,.45).rz(i*2.1).ry(2.5).cyl(0,0,0,.016,.006,.12,h).pop();break;
 case'bordao':{const c=mm(t<2?'#8a5c34':C.m);g.cyl(0,0,-.56,.022,.022,1.2,t<2?wd:fm(shd(C.m,.7))).cyl(0,0,-.07,.028,.028,.15,h);for(const s of[-1,1])g.push().t(0,0,.04).rx(s>0?0:Math.PI).cyl(0,0,.42,.032,.036,.16,c).cyl(0,0,.4,.04,.04,.025,a).sph(0,0,.6,.04,.04,.04,u||t>4?gl:a).pop();break}
 case'varinha':g.cyl(0,0,-.05,.022,.013,.26,wd).cyl(0,0,-.05,.026,.026,.07,h).cyl(0,0,.18,.014,.034,.04,a).sph(0,0,.26,.042,.042,.052,gl);if(t>3)for(let i=0;i<3;i++)g.push().t(0,0,.2).rz(i*2.09).ry(.7).cyl(0,0,0,.013,.003,.12,a).pop();break;
 case'cajado':g.cyl(0,0,-.5,.021,.024,.98,wd).cyl(0,0,-.5,.028,.028,.05,a).cyl(0,0,-.06,.029,.029,.12,h).cyl(0,0,.44,.026,.045,.06,a).sph(0,0,.585,.062,.062,.07,gl);for(let i=0;i<(t<3?2:4);i++)g.push().t(0,0,.5).rz(i*(t<3?Math.PI:1.571)).t(.06,0,0).ry(.35).cyl(0,0,0,.018,.014,.08,a).t(0,0,.08).ry(-.9).cyl(0,0,0,.014,.003,.09+t*.006,a).pop();break;
 case'talisma':g.cyl(0,0,-.3,.022,.026,.66,wd).cyl(0,0,-.05,.03,.03,.1,h).cyl(0,0,.32,.05,.05,.03,a).sph(0,0,.42,.07,.065,.08,mm(t<3?'#e0d4b0':C.m));for(const s of[-1,1])g.sph(.058,s*.028,.43,.02,.018,.02,gl).push().t(0,s*.05,.46).rx(-s*.7).cyl(0,0,0,.018,.004,.13+t*.008,M.bone).pop().push().t(0,s*.03,.31).rx(-s*2.6).box(0,0,0,.012,.04,.13,h).pop();break;
 case'longo':{const n=.27+t*.006;for(const s of[-1,1]){g.push().t(.075,0,0).rx(s>0?0:Math.PI).cyl(0,0,.02,.026,.024,.1,m).t(0,0,.11).ry(-.42).cyl(0,0,0,.024,.019,.13,wd).t(0,0,.12).ry(-.3).cyl(0,0,0,.02,.013,.13,m).t(0,0,.12).ry(1.15).cyl(0,0,0,.013,.004,.06+t*.006,a).pop()}g.cyl(.075,0,-.05,.031,.031,.1,h);for(const s of[-1,1])g.cyl(.075,0,s*.075-.012,.034,.034,.024,a);if(t>3)g.sph(.11,0,0,.018,.018,.026,gl);
  if(atk>=0){for(const s of[-1,1])g.push().t(-.1,0,0).rx(s>0?0:Math.PI).ry(.37).cyl(0,0,0,.007,.007,.34,M.white).pop();if(atk<.6)g.push().t(-.1,0,0).ry(Math.PI/2).cyl(0,0,0,.009,.009,.3,M.white).cyl(0,0,.29,.022,.002,.06,m).pop()}else g.cyl(-.055,0,-.32,.006,.006,.64,M.white);break}
 case'besta':g.box(.06,0,-.035,.4,.045,.05,wd).box(-.13,0,-.06,.09,.05,.09,wd).box(.05,0,.012,.3,.02,.02,a).box(.25,0,-.03,.03,.05,.07,a);for(const s of[-1,1]){g.push().t(.24,s*.02,.005).rz(s*.32).box(0,s*.09,-.016,.032,.18,.036,m).t(0,s*.18,0).sph(0,0,0,.02,.02,.026,a).pop();g.push().t(.0,0,.02).rz(s*.9).box(.13,0,0,.26,.007,.007,M.white).pop()}g.push().t(.02,0,.035).ry(Math.PI/2).cyl(0,0,0,.009,.009,.28,M.white).cyl(0,0,.27,.02,.002,.06,u||t>4?gl:m).pop();break}}

function escudoH(g,t,C){const m=mm(C.m),r=mm(C.a),d=C.u?mm(shd(C.m,.7)):fm(C.h),gl=gm(C.g);
 if(t<2){disc(g,-.02,.165,.03,mm(t?C.m:'#6a6e76'));disc(g,-.012,.14,.032,plank('#8a5c34',.06));disc(g,.015,.05,.035,r,.02);for(let i=0;i<6;i++)g.sph(.014,Math.cos(i*1.047)*.152,Math.sin(i*1.047)*.152,.012,.012,.012,r);return}
 const K=t<4?[[0,-.25],[.13,-.09],[.155,.08],[.13,.19],[-.13,.19],[-.155,.08],[-.13,-.09]]:t<6?[[-.1,-.27],[.1,-.27],[.155,-.2],[.155,.2],[.09,.26],[-.09,.26],[-.155,.2],[-.155,-.2]]:[[0,-.29],[.11,-.17],[.17,.02],[.16,.2],[0,.27],[-.16,.2],[-.17,.02],[-.11,-.17]],q=k=>K.map(p=>[p[0]*k,p[1]*k]);
 plate(g,0,.04,K,r);plate(g,.012,.04,q(.86),m);plate(g,.02,.04,q(.6),d);
 if(t<4)g.box(.03,0,-.13,.03,.03,.26,r).box(.03,0,.03,.03,.17,.03,r);else if(t<6){g.box(.03,0,-.22,.03,.035,.42,r);disc(g,.03,.065,.03,m,.03);g.sph(.06,0,0,.022,.028,.028,gl)}else{for(let i=0;i<8;i++)g.push().t(.04,0,.02).rx(i*.785).pyr(0,0,.03,.022,.035,.11,r).pop();g.sph(.045,0,.02,.036,.05,.05,gl)}
 if(C.u)g.sph(.05,0,.02,.03,.04,.04,gl)}

/* f: 'i' | 'w0'..'w3' | 'a0'..'a2', virado para +x como o biped */
function humano(g,o,f){const walk=f[0]==='w'?Math.sin(poN(f)*Math.PI/2+.4)*.6:0,atk=f[0]==='a'?poN(f)/2:-1,W=o.fat,hip=.342,E=o.p,B=o.b,L=o.l,X=o.h,rgA=o.w==='longo'||o.w==='besta'||o.w==='cajado'||o.w==='varinha',GP=glPose(o.w||'',f,!(o.esc||o.foco)),GK=f[0]==='q'?GLK[+f[1]]:null,[hp,inc,rod]=GP?GP.T:GK?GK.T:troPos(f,rgA);
 g.push().sc(o.s).t(0,0,hp);const pano=E&&E.d==='es',ar=E&&E.d==='ar',ev=E&&E.d==='ev',pt=E?E.t:-1,sk=o.skin,cl=o.cor,am=E?(ar?mm(E.m):ev?fm(E.m):pf(E.m)):fm('#8a7658'),an=E?(ar?mm(E.n):fm(E.n)):fm('#5f4e38'),aa=E?mm(E.a):fm('#5b3a20'),perna=ar&&pt>1?mm(shd(E.m,.72)):fm(ev?shd(E.m,.6):'#4a3626');
 /* pernas */
 for(const s of[-1,1]){const[fx,fz,fp]=pePos(f,s,pano?.07:.15,rgA),L1=.172,L2=.152,[a,k]=ikP(hip,fx,fz+.045-hp,L1,L2);g.push().t(0,s*.06*W,hip).ry(a).rz(s*.08).cyl(0,0,-L1,.038*W,.056*W,L1,perna).sph(.006,0,-.06,.05*W,.05*W,.075,perna).t(0,0,-L1+.002);if(ar)g.sph(.022,0,0,.038,.04,.036,pt>3?aa:mm(E.m));g.ry(k).cyl(0,0,-L2,.031*W,.041*W,L2,B?(B.d==='ar'?mm(B.m):fm(B.m)):perna).sph(-.013*W,0,-.05,.033*W,.036*W,.055,B?(B.d==='ar'?mm(B.m):fm(B.m)):perna).cyl(0,0,-.04,.05*W,.054*W,.034,B?(B.d==='ar'?mm(B.a):fm(B.n)):fm('#3a281c'));if(B&&B.t>3)g.sph(.045,0,-.07,.014,.022,.034,mm(B.a));g.t(0,0,-L2).ry(-k-a+fp).box(.026,0,-.03,.12*W,.068*W,.046,B?(B.d==='ar'?mm(B.n):fm(shd(B.m,.72))):fm('#33241a')).sph(.085*W,0,-.004,.034,.036*W,.024,B?(B.d==='ar'?mm(B.a):fm(shd(B.m,.85))):fm('#3f2c1e'));g.pop()}
 g.push().t(0,0,hip).ry(inc).rz(rod).t(0,0,-hip);
 /* saia: túnica comprida, abas de couro ou escarcelas */
 if(pano){g.cyl(0,0,.055,.178*W,.1*W,hip,am).cyl(0,0,.045,.184*W,.18*W,.03,aa);plate(g.push().t(.142*W,0,.06).ry(-.27),0,.02,[[-.05,0],[.05,0],[.042,.27],[-.042,.27]],an);g.box(.012,0,0,.012,.012,.27,aa);g.pop()}
 else{const n=ar?mm(shd(E.m,.86)):an;for(const s of[-1,1])g.push().t(.02,s*.075*W,hip+.05).rx(s*.2).ry(-.1).box(0,0,-.13,.13*W,.03,.13,n).box(0,s*.004,-.13,.135*W,.03,.022,aa).pop();g.push().t(-.075*W,0,hip+.05).ry(.16).box(0,0,-.15,.026,.17*W,.15,n).pop();g.push().t(.085*W,0,hip+.05).ry(-.14).box(0,0,-.2,.022,.09*W,.2,cl).box(.004,0,-.2,.022,.094*W,.022,aa).pop()}
 /* tronco */
 g.cyl(0,0,hip,.082*W,.09*W,.1,ar?ml(shd(E.m,.7)):an).cyl(0,0,hip+.08,.088*W,.122*W,.14,am).sph(0,0,hip+.215,.112*W,.132*W,.05,am);
 g.cyl(0,0,hip+.012,.1*W,.098*W,.04,fm('#3a261a')).box(.095*W,0,hip+.006,.022,.05,.052,aa);
 if(ar){g.sph(.045*W,0,hip+.165,.075*W,.112*W,.085,am).box(.115*W,0,hip+.1,.018,.014,.13,aa);if(pt>2)g.cyl(0,0,hip+.235,.085,.066,.045,aa)}
 else if(ev){g.push().t(.085*W,0,hip+.15).rx(.7).box(0,0,-.13,.03,.03,.26,fm('#3a261a')).pop();g.sph(.1*W,.03,hip+.12,.016,.018,.018,aa);if(pt>1)g.cyl(0,0,hip+.23,.1,.075,.045,fm(E.n))}
 else if(pano){plate(g,.1*W,.03,[[-.03,hip+.06],[.03,hip+.06],[.06,hip+.23],[-.06,hip+.23]],an);g.cyl(0,0,hip+.225,.1,.078,.04,aa)}
 else g.push().t(.09*W,0,hip+.17).box(0,0,0,.02,.07,.06,sk).pop();
 if(E&&(pt>3||E.u))g.sph(.128*W,0,hip+.185,.02,.028,.03,gm(E.g));
 /* ombros */
 for(const s of[-1,1]){g.push().t(0,s*.135*W,hip+.225).rx(-s*.25);if(ar){g.sph(0,s*.012,.0,.075*W,.07*W,.06,am);if(pt>1)g.sph(0,s*.03,-.03,.066*W,.062*W,.045,mm(E.n));if(pt>3)g.cyl(0,s*.02,.035,.035,.018,.03,aa);if(pt>5)for(const i of[-1,0,1])g.push().t(i*.035,s*.03,.045).rx(-s*.5).cyl(0,0,0,.016,.003,.1,aa).pop()}
  else if(ev&&pt>0){g.sph(0,s*.008,0,.066*W,.06*W,.048,an);if(pt>4)g.push().t(0,s*.03,.03).rx(-s*.8).cyl(0,0,0,.022,.003,.1,aa).pop()}
  else if(pano){g.sph(0,0,0,.062*W,.058*W,.05,am);if(pt>4)g.push().t(0,s*.02,.03).rx(-s*1.1).pyr(0,0,0,.09,.04,.11,aa).pop()}
  else g.sph(0,0,0,.052*W,.05*W,.045,am);g.pop()}
 /* capa em três panos, com avesso escuro e bainha */
 if(o.capa){const sw=Math.abs(walk)*.35+(atk>=0?.18:0),c=pf(o.capa),i=fm(shd(o.capa,.55)),z=[.13,.13,.13];g.push().t(-.092*W,0,hip+.25).ry(.2+sw*.6);let w=.2;for(let k=0;k<3;k++){g.box(0,0,-z[k],.026,w*W,z[k]+.01,c).box(.016,0,-z[k],.012,w*W*.94,z[k],i);w+=.035;g.t(0,0,-z[k]).ry(k?-.1:.05+sw*.3)}g.box(0,0,-.005,.032,w*W*.95,.022,mm(o.capaA));g.pop();for(const s of[-1,1])g.sph(.03,s*.1*W,hip+.265,.022,.024,.022,mm(o.capaA))}
 /* cabeça */
 const hz=hip+.375;g.push().t(0,0,hz-.1).sc(.88).t(0,0,-hz+.1);const cap=X&&X.d==='ar',cz=X&&X.d==='ev'||o.capuz;g.cyl(0,0,hz-.115,.038,.036,.06,sk).sph(.004,0,hz,.076,.07,.084,sk).sph(.02,0,hz-.045,.056,.05,.042,sk).sph(.082,0,hz-.012,.014,.012,.016,sk);
 const olh=X&&(cap&&X.t>1||X.d==='ev'&&X.t>4)?gm(X.g):null;if(!(cap&&X.t>1))for(const s of[-1,1])g.sph(.069,s*.029,hz+.008,.012,.014,.013,olh||fm('#1c1218'));
 const hr=o.cab;
 if(hr&&!cz&&!(cap&&X.t>1)){if(!cap)g.sph(-.012,0,hz+.032,.084,.08,.07,hr);g.sph(-.045,0,hz,.052,.076,.075,hr);if(!cap)for(const s of[-1,1])g.sph(.045,s*.04,hz+.064,.036,.04,.026,hr);
  if(o.pent==='rabo')g.sph(-.095,0,hz+.045,.032,.03,.03,mm('#d8a83a')).push().t(-.105,0,hz+.03).ry(.35+Math.abs(walk)*.5).cyl(0,0,-.2,.012,.034,.2,hr).pop();
  if(o.pent==='longo'){g.push().t(-.055,0,hz+.02).ry(.12+Math.abs(walk)*.2).cvx(0,0,-.26,.07,.17,.26,[[1,0,0,.035],[-1,0,0,.035],[0,1,.1,.085],[0,-1,.1,.085],[0,0,-1,0],[0,0,1,.26]],hr).pop();for(const s of[-1,1])g.cyl(.022,s*.066,hz-.11,.014,.024,.13,hr)}
  if(o.pent==='tranca')for(let i=0;i<5;i++)g.sph(-.075-i*.008,.045,hz-.01-i*.045,.026,.026,.03,i===4?mm('#d8a83a'):hr);
  if(o.pent==='crista')for(let i=0;i<4;i++)g.sph(.045-i*.04,0,hz+.09-i*.008,.028,.02,.034,hr)}
 if(o.barba&&!(cap&&X.t>1)){g.sph(.045,0,hz-.062,.042,.05,.045,o.barba);if(o.barbaG)g.push().t(.05,0,hz-.07).ry(-.15).cyl(0,0,-.13,.008,.044,.13,o.barba).pop()}
 if(o.masc&&!cap)g.sph(.03,0,hz-.036,.062,.066,.045,o.masc);
 if(o.fita&&!X)g.cyl(0,0,hz+.02,.081,.074,.026,o.fita).sph(.004,0,hz+.03,.074,.071,.058,sk).push().t(-.08,.02,hz+.03).ry(.6).box(0,0,-.13,.01,.03,.13,o.fita).pop();
 if(o.galhos&&!cap)for(const s of[-1,1])g.push().t(-.01,s*.05,hz+.075).rx(-s*.55).cyl(0,0,0,.014,.01,.14,M.trunk).t(0,0,.07).rx(s*.9).cyl(0,0,0,.01,.003,.09,M.trunk).pop();
 if(X){const m=cap?mm(X.m):fm(X.m),n=cap?mm(X.n):fm(X.n),a=mm(X.a),t=X.t;
  if(cap){if(t<2)g.sph(-.004,0,hz+.03,.09,.086,.078,m).cyl(-.002,0,hz+.012,.094,.092,.024,a).box(.088,0,hz-.03,.016,.018,.06,a);
   else{g.cyl(-.004,0,hz-.075,.082,.092,.12,m).sph(-.004,0,hz+.045,.092,.09,.07,m).box(.066,0,hz-.004,.06,.13,.026,fm('#120c10')).box(.09,0,hz-.07,.022,.02,.11,a).cyl(-.004,0,hz+.03,.097,.096,.018,a);for(const s of[-1,1])g.sph(.09,s*.032,hz+.009,.012,.014,.009,gm(X.g));
    if(t===2||t===3||t===5||t===7)for(let i=0;i<5;i++)g.sph(.055-i*.04,0,hz+.115+(i===1||i===2?.022:0)-(i===4?.03:0),.03,.017,.045,fm(X.h));
    if(t>3)for(const s of[-1,1])g.push().t(-.01,s*.078,hz+.055).rx(-s*1.15).cyl(0,0,0,.028,.02,.075,M.bone).t(0,0,.07).rx(s*.95).cyl(0,0,0,.02,.003,.11+t*.006,M.bone).pop()}}
  else if(X.d==='ev'){g.sph(-.022,0,hz+.012,.098,.094,.105,m).sph(.045,0,hz-.004,.058,.06,.07,fm('#1a1218')).push().t(-.07,0,hz+.07).ry(-1.1).cyl(0,0,0,.05,.004,.12,m).pop();if(t<5)g.sph(.055,0,hz-.022,.045,.045,.048,sk);for(const s of[-1,1])g.sph(.099,s*.026,hz+.006,.009,.013,.01,t>4?gm(X.g):fm('#1c1218'));g.push().t(.012,0,hz+.012).ry(1.35).cyl(0,0,.035,.088,.076,.016,a).pop();if(t>2)g.sph(.07,0,hz+.09,.018,.02,.022,gm(X.g));if(t>5)for(const s of[-1,1])g.push().t(-.02,s*.06,hz+.08).rx(-s*.6).ry(-.3).cyl(0,0,0,.018,.004,.15,M.bone).pop();g.cyl(0,0,hz-.125,.11,.075,.05,n)}
  else{g.cyl(-.002,0,hz+.03,.087,.092,t<3?.024:.04,a);const N=t<3?1:t<6?5:7;for(let i=0;i<N;i++){const q=(i-(N-1)/2)*(N>5?.5:.6);g.push().rz(q).t(.086,0,hz+(t<3?.045:.06)).ry(.12).pyr(0,0,0,.022,.036,t<3?.05:.1-Math.abs(q)*.02+(t>5?.03:0),a).pop()}g.sph(.09,0,hz+.046,.016,.022,.024,gm(X.g));if(t>4)for(const s of[-1,1])g.sph(.066,s*.058,hz+.05,.014,.014,.018,gm(X.g))}}
 else if(o.capuz)g.sph(-.022,0,hz+.012,.096,.092,.103,o.capuz).sph(.042,0,hz-.004,.058,.06,.07,fm('#1a1218')).sph(.052,0,hz-.02,.046,.046,.05,o.masc||sk).push().t(-.07,0,hz+.07).ry(-1.1).cyl(0,0,0,.05,.004,.11,o.capuz).pop().sph(.096,.026,hz+.006,.01,.013,.01,gm('#c8b8ff')).sph(.096,-.026,hz+.006,.01,.013,.01,gm('#c8b8ff'));
 g.pop();if(o.cls)classeH(g,o,f,hip,W,walk,atk);
 /* braços: manga, cotovelo, luva com punho, mão */
 const w=o.w,rg=w==='longo'||w==='besta',sz=hip+.215,mg=ar&&pt>0?ml(shd(E.m,.72)):E&&!o.nu?(pano?am:fm(shd(E.m,.78))):sk;
 const braco=(s,a,cot,mao,yw=0,rx=s*(a<-1?0:.12))=>{g.push().t(0,s*.139*W,sz).rx(rx).rz(yw).ry(a).cyl(0,0,-.115,.034*W,.044*W,.115,mg).t(0,0,-.115).sph(0,0,0,.036*W,.036*W,.034,ar&&pt>2?aa:mg).ry(cot);if(L){const l=L.d==='ar'?mm(L.m):fm(L.m);g.cyl(0,0,-.11,.032*W,.046*W,.1,l).cyl(0,0,-.03,.05*W,.053*W,.026,L.d==='es'?fm(L.a):mm(L.a));if(L.t>3)g.sph(.03,0,-.07,.018,.02,.026,gm(L.g));g.sph(0,0,-.125,.038*W,.036*W,.036*W,L.d==='ar'?mm(L.n):fm(shd(L.m,.8)))}else{g.cyl(0,0,-.105,pano?.05*W:.029*W,.037*W,.105,pano?mg:sk);g.sph(0,0,-.125,.03*W,.028*W,.032*W,sk)}for(let i=0;i<3;i++)g.push().t(.012,(i-1)*.018*W,-.14).ry(-.55).cyl(0,0,-.03,.007,.01,.034,L?(L.d==='ar'?mm(L.n):fm(shd(L.m,.8))):sk).pop();g.t(0,0,-.125).ry(-a-cot);mao&&mao();g.pop()};
 let aA,wA,c=-.45;if(rg){aA=atk>=0?-1.35:-.55+walk*.2;c=atk>=0?-.2:-.6;wA=0}else if(w==='lanca'){aA=atk>=0?lerp(.1,-1.2,atk):-.35-walk*.2;wA=atk>=0?1.45:.08}else if(w==='cajado'||w==='talisma'||w==='bordao'){aA=atk>=0?lerp(-.7,-1.5,atk):-.4;wA=atk>=0?lerp(-.1,.6,atk):.05}else{aA=atk>=0?lerp(-2.5,-.75,atk):-.2-walk*.5;wA=atk>=0?lerp(-.6,1.75,atk):.42;if(atk>=0)c=-.25}
 const duas=!(o.esc||o.foco),GN=GP||GK||(f[0]==='w'?glLeva(w||'',walk/.6,duas):null),GA=GN&&GN.A,GB=GN&&GN.B&&duas?GN.B:null,j2=GP&&GP.m2||f[0]==='w'&&GN&&GL2.test(w)&&w!=='bordao';let yA=0,rA,wr=0;if(GA){aA=GA[0];c=GA[1];yA=GA[2];if(GA.length>3){wA=GA[3];wr=GA[4]}else wA=lerp(.6,1.9,poN(f)/2);if(j2){const J=glJunta(aA,-1);rA=J[0];yA+=J[1]}}
 braco(-1,aA,c,w?()=>{g.t(.01,0,0).rx(wr).ry(wA);armaH(g,w,o.wC,atk)}:null,yA,rA);
 const S=o.esc,JB=GP&&GP.m2?[aA,c,yA-glJunta(aA,-1)[1]+glJunta(aA,1)[1],glJunta(aA,1)[0]]:GB?[GB[0],GB[1],GB[2]]:null;braco(1,JB?JB[0]:rg?(atk>=0?-1.2:-.3):S||o.foco?-.45:.08+walk*.6,JB?JB[1]:rg&&atk>=0?-.3:S||o.foco?-.75:-.3,o.foco?()=>{const F=o.foco;g.t(.03,0,.09).sph(0,0,0,.05,.05,.05,gm(F.g)).cyl(0,0,-.07,.018,.04,.03,mm(F.a));for(let i=0;i<3;i++)g.push().rz(i*2.09+.5).t(.06,0,-.03).ry(-.25).cyl(0,0,0,.013,.003,.1,mm(F.a)).pop()}:null,JB?JB[2]:0,JB&&JB[3]!=null?JB[3]:undefined);
 if(S){g.push().t(.135,.185*W,hip+.13).rz(.42);escudoH(g,S.t,S);g.pop()}
 if(o.alj){const A=o.alj;g.push().t(-.14*W,-.02,hip+.05).rx(.42).cyl(0,0,-.02,.04,.05,.24,fm(A.h)).cyl(0,0,.2,.053,.053,.025,mm(A.a)).cyl(0,0,-.03,.03,.043,.03,mm(A.a));for(const[x,y]of[[-.018,-.02],[.018,-.012],[0,.022]])g.cyl(x,y,.2,.006,.006,.09,M.white).box(x,y,.265,.03,.012,.05,A.u||A.t>4?gm(A.g):fm(A.t%2?'#d8dce0':'#c04a3a'));g.pop()}
 g.pop().pop()}

/* o que distingue cada classe de longe, seja qual for o equipamento */
function classeH(g,o,f,hip,W,walk,atk){const z=hip+.23,sw=Math.abs(walk)*.5+(atk>=0?.25:0),pel=(c,n,r,l,a0=1.6)=>{const A=fm(c,.3),B=fm(shd(c,.68),.3);for(let i=0;i<n;i++)g.push().t(-.03,0,z+.02).rz(a0+i*(6.283-2*a0)/(n-1)).t(r*W,0,0).ry(2.15+.25*hash(i,3)).cyl(0,0,-.03,.034,.004,l*(.8+.4*hash(i,7)),i&1?A:B).pop()};
 switch(o.cls){
 case'guerreiro':pel('#54463a',13,.1,.13);g.sph(-.05*W,0,z+.03,.075*W,.13*W,.045,fm('#4a3d32',.3));for(const s of[-1,1])g.sph(.1*W,s*.05,hip+.01,.018,.022,.024,M.bone);break;
 case'arqueira':g.push().t(-.05,0,z+.035).ry(-.3).cyl(0,0,-.03,.1*W,.07,.05,fm('#33452c')).sph(-.03,0,-.01,.06,.075,.05,fm('#3f5636')).pop();for(let i=0;i<5;i++)g.push().t(-.09*W,(i-2)*.038,z).ry(.22+sw*.5).box(0,0,-.2-.05*(i%2),.014,.04,.21+.05*(i%2),fm(i&1?'#3b4f30':'#2f4028',.2)).pop();break;
 case'feiticeira':{const p=pf('#26345e');for(const s of[-1,1])g.push().t(-.045,s*.055,z+.02).rx(-s*.35).ry(-.2).cvx(0,0,0,.02,.1,.15,[[1,0,0,.01],[-1,0,0,.01],[0,1,.2,.05],[0,-1,.2,.05],[0,0,-1,0],[0,0,1,.15]],p).pop();for(let i=0;i<3;i++){const a=i*2.09+.6;g.push().t(Math.cos(a)*.2,Math.sin(a)*.22,hip+.1+i*.07).rz(a).pyr(0,0,0,.022,.022,.06,gm('#8fd0ff')).pop()}break}
 case'mercenario':{const c=fm('#4a3626',.2);for(const s of[-1,1])g.push().t(-.07*W,s*.05*W,hip+.06).ry(.18+sw*.6).rx(s*.08).box(0,0,-.27,.022,.095*W,.28,c).pop();g.push().t(.1*W,0,hip+.16).rx(-.75).box(0,0,-.15,.02,.035,.3,fm('#33241a'));for(let i=0;i<4;i++)g.cyl(.018,0,-.12+i*.065,.012,.012,.04,mm('#a8803a'));g.pop();g.cyl(0,0,z+.02,.085*W,.06,.05,fm('#7a4a24',.2));break}
 case'monge':{const b=fm('#5a2e18',.25);for(let i=0;i<13;i++){const a=(i-6)*.42;g.sph(.03+Math.cos(a)*.1*W,Math.sin(a)*.115*W,z-.005-.09*Math.max(0,Math.cos(a)),.02,.02,.02,i===6?M.gold:b)}for(const s of[0,1])g.push().t(-.03,.09*W,hip+.02).ry(.3*s+sw*.7-.1).rx(.15).box(0,0,-.22-.04*s,.012,.04,.24,o.cor).pop();break}
 case'bruxa':for(let i=0;i<9;i++)g.push().t(-.02,0,z+.03).rz(.9+i*.56).ry(.72).box(.012,0,-.17-.06*hash(i,2),.012,.075,.18+.06*hash(i,2),fm(i&1?'#2c2030':'#3e2a42',.2)).pop();g.push().t(.0,.15*W,z+.05).rz(.5).sph(0,0,0,.034,.03,.032,M.bone).cyl(0,0,-.01,.001,.001,.001,M.bone).push().t(.03,0,-.004).ry(1.7).cyl(0,0,0,.014,.002,.06,M.bone).pop().pop();break;
 case'cacadora':for(let i=0;i<9;i++)g.push().rz(i*.698).t(.085*W,0,hip+.03).ry(-.18).box(0,0,-.11-.05*hash(i,1),.018,.055,.13+.05*hash(i,1),fm(i&1?'#6a4c30':'#4e3722',.3)).pop();for(let i=0;i<4;i++)g.push().t(-.05,-.05+i*.034,z+.02).rx((i-1.5)*.35).ry(-.7).box(0,0,.02,.006,.026,.17,fm(['#7a2a20','#d8ccb0','#2a5a50','#d8ccb0'][i])).pop();for(let i=0;i<5;i++)g.push().t(.095*W,(i-2)*.03,z-.03-.01*(2-Math.abs(i-2))).ry(2.9).cyl(0,0,0,.009,.001,.045,M.bone).pop();break;
 case'druida':pel('#4a4a34',11,.1,.15);for(let i=0;i<9;i++)g.sph(-.05+hash(i,1)*.07,(hash(i,2)-.5)*.3*W,z+.035,.04,.045,.024,i%3?M.leafD:fm('#4a5a30',.3));break;
 case'duelista':g.push().t(-.03,.13*W,z+.02).rx(.18).ry(.12+sw*.6);for(let i=0;i<4;i++)g.push().t(-.055+i*.03,.01*i,0).box(0,0,-.27+.02*i,.032,.02,.28-.02*i,pf(i&1?'#7a2028':'#64181f')).pop();g.pop();g.sph(-.01,.14*W,z+.03,.05,.045,.03,mm('#a8803a'));break;
 case'sombra':for(const s of[0,1]){g.push().t(-.06,.02-.05*s,z+.05).ry(.35+sw*(1.2+.4*s));for(let i=0;i<4;i++)g.box(0,0,-.085,.014,.045-.006*i,.09,fm(i&1?'#2a2a44':'#363658',.2)).t(0,0,-.08).ry(.12-sw*.25);g.pop()}g.cyl(0,0,z+.025,.09*W,.066,.055,fm('#363658',.2));for(const s of[-1,1])g.push().t(.03,s*.1*W,hip+.02).ry(.5).box(0,0,-.12,.014,.022,.12,mm('#6a7080')).pop();break}}

/* ficha de aparência de cada classe */
const HCL={
 guerreiro:{s:1.2,fat:1.12,sk:'#e0a878',cor:'#a02a30',cab:'#5b3a20',barba:'#5b3a20'},
 arqueira:{s:1.12,fat:.92,sk:'#ecb88a',cor:'#3f7a3c',cab:'#c8642a',pent:'rabo'},
 feiticeira:{s:1.12,fat:.92,sk:'#f0c8a0',cor:'#2f4a9a',cab:'#2a2030',pent:'longo'},
 mercenario:{s:1.17,fat:1.06,sk:'#d89a6a',cor:'#a8702a',cab:'#3a3a40',barba:'#3a3a40'},
 monge:{s:1.14,fat:.98,sk:'#b9794a',cor:'#e08a2a',fita:'#e08a2a',barba:'#2a1c16',nu:1},
 bruxa:{s:1.12,fat:.92,sk:'#dcc8c8',cor:'#5a2470',cab:'#e4e0ec',pent:'longo'},
 cacadora:{s:1.14,fat:.94,sk:'#b9794a',cor:'#2a8a6a',cab:'#2a1c18',pent:'tranca',nu:1},
 druida:{s:1.2,fat:1.12,sk:'#d8a27a',cor:'#6a7a3a',cab:'#a89a80',barba:'#a89a80',barbaG:1,galhos:1,capa:'#6a4a2a'},
 duelista:{s:1.14,fat:1,sk:'#e0a878',cor:'#b8323a',cab:'#d0a04a',pent:'rabo',capa:'#b8323a'},
 sombra:{s:1.12,fat:.93,sk:'#d8b8a0',cor:'#3a3a6a',capuz:'#2c2c44',masc:'#4a4a78',cab:'#1c1c28'}};
heroFn=function(H){const k=lookOf(H);let f=LKC.get(k);if(f)return f;const e=H.eq,D=HCL[H.c],P=s=>{const it=e[s];if(!it)return null;const b=BASE[it.b],un=uOf(it);return{...corI(it.b,un,b.d?arCol(b,un):icoCol(b,un)),d:b.d,t:b.t||0,k:b.k,f:b.f}},w=P('arma'),p=P('peito'),m=P('mao');
 const o={cls:H.c,s:D.s,fat:D.fat,skin:fm(D.sk),cor:pf(D.cor),p,b:P('botas'),l:P('luvas'),h:P('elmo'),nu:D.nu&&!(p&&p.d==='ar'),cab:D.cab?fm(D.cab,.22):0,pent:D.pent,barba:D.barba?fm(D.barba,.22):0,barbaG:D.barbaG,masc:D.masc?fm(D.masc):0,capuz:D.capuz?fm(D.capuz):0,fita:D.fita?fm(D.fita):0,galhos:D.galhos,capa:p&&p.u?p.g:p&&p.t>1?D.cor:D.capa,capaA:p?p.a:'#8a6a3a'};
 if(w){o.w={arco:'longo'}[w.f]||w.f;o.wC=w}if(m){if(m.k==='escudo')o.esc=m;else if(m.k==='aljava')o.alj=m;else if(m.k==='foco')o.foco=m}
 f=(g,fr)=>humano(g,o,fr);LKC.set(k,f);return f};
/* retrato: o mesmo modelo desenhado 3 vezes maior, com o mesmo pixel dos ícones */
const RT=3.3;function retrato(H,d=1){const k='R|'+lookOf(H)+'|'+d;let s=SPR.get(k);if(!s){const g=new Grp();g.sc(RT).rz(d*Math.PI/4);heroFn(H)(g,'i');s=render(g,{outline:true,shadow:0,q:5});SPR.set(k,s)}return s}
