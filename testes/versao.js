/* Escreve em sw.js a lista de ficheiros do jogo com o respetivo resumo SHA-256.
   Corre antes de cada envio: é isto que avisa os telemóveis de que há versão nova.
   Os ícones ilustrados vão à parte, em FE: só os recebe quem os usa. */
const fs=require('fs'),p=require('path'),h=require('crypto'),R=p.join(__dirname,'..');
const L=['index.html','manifest.webmanifest',...['js','icones','letras'].flatMap(d=>fs.readdirSync(p.join(R,d)).sort().map(f=>d+'/'+f))],LE=L.filter(f=>/icones\/ilus-/.test(f));for(const f of LE)L.splice(L.indexOf(f),1);
/* marca dos desenhos guardados nos telemóveis: só muda quando muda um ficheiro que desenha */
const dz=p.join(R,'js','desenhador.js'),dt=fs.readFileSync(dz,'utf8').replace(/\/\*VD\*\/.*?\/\*FIMVD\*\//,'/*VD*//*FIMVD*/'),lz=dt.match(/DZL=\[(.*?)\]/)[1].replace(/'/g,'').split(','),
 vd=lz.reduce((s,f)=>s.update(fs.readFileSync(p.join(R,'js',f+'.js'))),h.createHash('sha256').update(dt)).digest('hex').slice(0,10),dn=dt.replace('/*VD*//*FIMVD*/',()=>`/*VD*/const VD='${vd}';/*FIMVD*/`);
if(process.argv[2]!=='ver')fs.writeFileSync(dz,dn);else if(fs.readFileSync(dz,'utf8')!==dn){console.log('desenhador.js DESATUALIZADO: corre node testes/versao.js');process.exit(1)}
const soma=L=>Object.fromEntries(L.map(f=>[f,h.createHash('sha256').update(fs.readFileSync(p.join(R,f))).digest('hex')])),FX=soma(L),FE=soma(LE);
const a=fs.readFileSync(p.join(R,'sw.js'),'utf8'),n=a.replace(/\/\*LISTA\*\/[\s\S]*?\/\*FIM\*\//,()=>'/*LISTA*/const FX='+JSON.stringify(FX,null,1)+',FE='+JSON.stringify(FE,null,1)+';/*FIM*/');
if(process.argv[2]==='ver'){console.log(a===n?'sw.js em dia':'sw.js DESATUALIZADO: corre node testes/versao.js');process.exit(a===n?0:1)}
fs.writeFileSync(p.join(R,'sw.js'),n);console.log('sw.js atualizado,',L.length,'ficheiros');
