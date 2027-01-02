'use strict';
/* ===== EXÉRCITO, BANCADA E DESAFIOS ILUSTRADOS =====
   Só aspeto: cada ecrã continua a ser escrito pela função de sempre e aqui troca-se o boneco pela ilustração, põe-se o cenário e o medalhão.
   As imagens estão em icones/ilus-ecras.bin (testes/arte/ecras_i.py). Sem os retratos ilustrados, ou se o ficheiro não chegar, fica o ecrã de antes. */
const ecOn=()=>GR.hu===1&&arQ===1&&ARM.has('ec_exer')&&!!arUrl('ec_exer');
/* a moldura sobe com o nível: ferro, bronze (4), ouro (7) e ouro aceso (10) */
const trMold=l=>l>=10?3:l>=7?2:l>=4?1:0;
/* ícone de cada desafio. Um desafio novo sem linha aqui mostra o troféu */
const CHI={ct1:'m_catffd84a',rc1:'o_caos2',es3:'m_essff6a6a3',om1:'o_exal3',fr1:'o_frat',vi1:'o_visao',sg1:'b_apagada',sg3:'b_provador',sg9:'b_barqueiro',df1:'h_s_raiva',df2:'b_soberano',df3:'espada6',lv10:'espada1',lv30:'espada4',lv60:'espada6',lv90:'espada7',a1:'w_solar',a2:'w_cidadela',a3:'w_templo',a4:'w_trono',a5:'w_catedral',a6:'w_coracao',k1:'adaga5',k2:'h_cadaver',b1:'h_s_exec',asc:'h_t_altar',asc8:'h_a_trindade',cl:'mheroi',cl6:'mgrupo',
 u10:'muniq',u50:'t_rar',u100:'h_t_ouro',cr:'mbancada',es:'m_essffe45a',jo:'jo_rubi',un:'m_emob8a0ff',fe:'t_fenda',ri:'t_ritual',de:'t_delirio',ab:'t_abismo',m1:'t_mapa',m15:'m_mapffd84a',t16:'m_map6a8aff',pn:'h_prisao',vz:'h_a_presenca',
 cs1:'m_flag',cs10:'w_u_reis',ex:'t_exped',pv:'mportal',ws:'v_espadas',pg1:'v_olho',pg5:'h_a_ursa',pg10:'h_fogodrag',fi1:'h_sentenca',fi4:'h_vulcao',fj1:'m_fjffd04a',fj25:'martelo5',fjS:'m_fjff3a5a',tp5:'mtemplo',tq1:'h_a_hsangue',tq10:'h_t_sang',hq9:'r_iris',hq18:'mvila',
 w10:'boev4',w100:'w_bosque',wt5:'w_torre',wc3:'w_cid0',wu8:'w_u_galeao',we5:'w_esc',wm3:'r_tome',wd20:'w_ref',av1:'marvore',av2:'w_u_saber',ob1:'mtrofeu',pod1:'t_boss',nx1:'w_nexo',me1:'r_helga',fo1:'w_fort',fo2:'h_torreta',ev1:'h_a_vital',ev2:'t_cofre',ev3:'h_almas',ev4:'h_hexa',ev5:'h_a_peste',mk10:'mouro',mk60:'w_merc'};
/* o cenário no topo; `e` é o que já lá estava e passa para cima dele */
function ecFaixa(k,e){const u=arUrl('ec_'+k);if(!u||!e)return;const d=document.createElement('div');d.className='ecb '+k;d.innerHTML=`<img src="${u}" alt=""><i></i>`;e.replaceWith(d);d.append(e)}
function ecTropas(){const B=$('shB'),L=B.querySelectorAll('.trp');Object.keys(TROP).forEach((k,i)=>{const r=L[i],m=r&&r.querySelector('.trh>img'),u=arUrl('tr_'+k);if(!m||!u)return;const d=document.createElement('span');d.className='trf m'+trMold(A.ex.l[k]||1)+(A.ex.n[k]?'':' vaz');d.innerHTML=`<img src="${u}" alt=""><b></b>`;m.replaceWith(d)});ecFaixa('exer',B.querySelector('.sum'))}
function ecDesafios(){const B=$('shB'),N=new Map(CHL.map(c=>[c[1],c]));for(const r of B.querySelectorAll('.row')){const b=r.querySelector(':scope>div>b'),c=b&&N.get(b.textContent);if(!c)continue;const d=!!A.ch[c[0]],v=dsV(c)/c[4],q=d||v>=1?2:v>=.5?1:0,u=arUrl(CHI[c[0]])||arUrl('mtrofeu'),m=arUrl('ec_med'+q);if(!u||!m)continue;r.insertAdjacentHTML('afterbegin',`<span class="med q${q}${!d&&v>=1?' ja':''}"><i style="background-image:url(${u})"></i><b style="background-image:url(${m})"></b></span>`)}ecFaixa('desa',B.querySelector('.dsp'))}
{const e0=sheetExer,c0=sheetCraft,d0=sheetDesa;
 sheetExer=function(){e0.apply(this,arguments);if(sheet==='exer'&&eT==='t'&&ecOn())ecTropas()};
 sheetCraft=function(){c0.apply(this,arguments);if(sheet==='craft'&&!(cI&&findIt(cI))&&ecOn())ecFaixa('craft',$('shB').querySelector('p'))};
 sheetDesa=function(){d0.apply(this,arguments);if(sheet==='desa'&&dsT!=='r'&&ecOn())ecDesafios()}}
