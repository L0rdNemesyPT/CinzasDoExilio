/* node testes/saves.js: estraga cada campo de uma save, um de cada vez, e confirma que o jogo abre sempre; e que uma save boa não muda nada */
require('./arena2.js')(`{let n=0,mal=0,mex=0;const H=heroi('bolafogo',['bolafogo','lancaC','terramoto']);A.cur=0;A.heroes=[H];A.stash=[itm('pear6'),itm('elar6')];A.tab=[{n:'x',c:'#fff',e:[]}];
const b0=JSON.stringify(fixSave(JSON.parse(JSON.stringify(A)))),b1=JSON.stringify(fixSave(JSON.parse(b0)));if(b0!==b1)mex++;
const base=JSON.parse(b0),V=[null,0,'x',[],{},true,-1],anda=(o,cam)=>{if(!o||typeof o!=='object')return;for(const k of Object.keys(o)){const v=o[k];for(const x of V){o[k]=x;n++;try{const r=fixSave(JSON.parse(JSON.stringify(base)));if(r.heroes[0])stats(r.heroes[0])}catch(e){mal++;if(mal<9)console.log('REBENTA',cam+'.'+k,JSON.stringify(x),e.message)}}o[k]=v;if(cam.split('.').length<6)anda(v,cam+'.'+k)}};anda(base,'');
console.log('campos estragados',n,'rebentam',mal,'| save boa mudou',mex);if(mal||mex)process.exitCode=1}`);
