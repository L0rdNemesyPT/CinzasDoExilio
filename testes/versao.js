/* Escreve em sw.js a lista de ficheiros do jogo com o respetivo resumo SHA-256.
   Corre antes de cada envio: é isto que avisa os telemóveis de que há versão nova. */
const fs=require('fs'),p=require('path'),h=require('crypto'),R=p.join(__dirname,'..');
const L=['index.html','manifest.webmanifest',...['js','icones','letras'].flatMap(d=>fs.readdirSync(p.join(R,d)).sort().map(f=>d+'/'+f))];
const FX=Object.fromEntries(L.map(f=>[f,h.createHash('sha256').update(fs.readFileSync(p.join(R,f))).digest('hex')]));
const a=fs.readFileSync(p.join(R,'sw.js'),'utf8'),n=a.replace(/\/\*LISTA\*\/[\s\S]*?\/\*FIM\*\//,()=>'/*LISTA*/const FX='+JSON.stringify(FX,null,1)+';/*FIM*/');
if(process.argv[2]==='ver'){console.log(a===n?'sw.js em dia':'sw.js DESATUALIZADO: corre node testes/versao.js');process.exit(a===n?0:1)}
fs.writeFileSync(p.join(R,'sw.js'),n);console.log('sw.js atualizado,',L.length,'ficheiros');
