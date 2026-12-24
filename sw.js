/* Guarda o jogo no telemóvel para abrir sem internet.
   A lista entre as marcas é escrita por `node testes/versao.js`: corre-o antes de cada envio. */
/*LISTA*/const FX={
 "index.html": "e575a4a5f0fa347b01c038fdd98c0a4f1e3cd26e27af1a09d768cdba24091c42",
 "manifest.webmanifest": "9bc245fe20db1dc34ef86d3ea444dee629ca31a689ab7e5136e0502a4d9745c5",
 "js/afixos.js": "f005b09facb113c02a5d4a1d2bfd944e612dedc163b9f4d45f14bbf31f1e7360",
 "js/atlas.js": "7202fe96da97c2d05cb257614fb8521a5cef2c492bfdb1e8fd057e2e85f108cf",
 "js/calc.js": "5a5d415abc3147da74c5529a16f868185da91c286f99eda01785534e3405dba7",
 "js/cenario.js": "bf03ace360a747e555a5a12f1af420d34a3956227a75a617ea64a043f3250900",
 "js/chefes.js": "3e4917ed04c80bd12e4e9ed7830db6f3d5ca30896bd84e31648b975927e6e4f8",
 "js/data.js": "d0140424eb24ddb71a1d5d949d7fff50ec0944a5a188a73e85d37c6bd41a20fb",
 "js/draw.js": "f853ef560d7c71782d447c5e97fa07422b8cacf99bddf3056d53623a305e5e3e",
 "js/extra.js": "069e61f1a797c97fe46636a35e3a0e36897797935603be2c2bc50e630e75985b",
 "js/filtro.js": "6635570c6dc0ffb2e9c09db65700a61d2ddf867c51980b7f16c2c328aeb4c30e",
 "js/heroi.js": "4bc175cb7268fb50a65979c37285c6bbadf78e548303d233635e5049b2a270f6",
 "js/instalar.js": "fa0ed80c8e4fb2669b371b5cc8625e696b633f538766c17aa634c0c376ff6b48",
 "js/itens.js": "29801bbf0ca238f75aed104bc289768dfd76f610d871fbc87373e2bc4e5b832b",
 "js/leva3.js": "1fddc94426f1c2279b0f4c0d7f671d43a17342b2832cb82a46b01b13124b721c",
 "js/look.js": "8762a878b75fe9608170e5360c683d8058146800a7936cd4011a59e8ec8023ca",
 "js/look3.js": "b2e464be1dc6200f65083e13ba1ed85628089719b7bc0bcf3fa4eeeb03a55780",
 "js/models.js": "1cd10a9cc01da1cb335eada108ecd649944faf35d584a3d0924cd94bb5692109",
 "js/monstros.js": "042c0775fac16e984a0e8f68e717a362058c0bcf0c459df21138329a2b52cc57",
 "js/render.js": "5ffc954ad44b772aaf38ed7b87929c7ccaad241f7c06a2bb928396ef71709854",
 "js/save.js": "6bfc890b630051e1283971417123b4e53f0b61314aa3fc65844f419552779c32",
 "js/sim.js": "46988031723fcbf5ba6b390a2367c753966863229e7202bf127b060100e32626",
 "js/ui.js": "078245502c44c937fa89f3df07319c06b6184442b815dca02cf6289930acd3dc",
 "js/ui3.js": "54426065d6a13db2902ebbbfb0bf5bbb2bc985e35d42ddb3bdf8238335cabae3",
 "js/unicos2.js": "da5dac1641adedab8fd9a2820e8a2f53e411a92649a75974c42d12b4ed4ead3a",
 "js/uniques.js": "12ec6313a2ab34301286dc9a23343923770628084d6863a2143d9c852cfdd806",
 "icones/icone-192.png": "5195c834837af21d5b88971c79c57d571097fba9d0b24dff19d45df50bdacc3b",
 "icones/icone-512.png": "6ef2569d1dc21da585485350038c897e3ec573420c3c8874e13940ec727b508c",
 "icones/icone-apple-180.png": "40fb947895a8aaaba9bf2d52d8dd03487b6fdc766d3132ae7bd6b9ddb57e383f",
 "icones/icone-mascara-512.png": "22d05de7a216d886d7996271d263e9a14d9692e7b59b16ac4a8c37ead4b13747",
 "icones/itens.png": "25faff68dda33bacbebe3d34f749e43697d81658a43f6431a0cc10d15bdb2202",
 "letras/LICENCA.txt": "6b78313d0d45db00c8c0bb990557565a19ad219d3dfc6f77cc1fd48fa893c8fb",
 "letras/texto-500.woff": "fe4e1fb7757dcc57e49d2f5028399a8fdc644da3c87f934754fe3688bb0affb0",
 "letras/texto-600.woff": "7370c7fa4d2baf04dc346a0183247006e122ed94d8e574a7cfd033c9390c9365",
 "letras/titulo-700.woff": "89421835b078e02d4e8f31ade0e9502f77508bd2e44a635a281498261b3ae917"
};/*FIM*/
const V='cinzas-'+VERSAO(),FT='cinzas-letras';
function VERSAO(){let h=5381;for(const c of JSON.stringify(FX))h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)}
const raiz=new URL('./',self.location).href;
/* só aceita a versão nova se todos os ficheiros chegarem inteiros e certos: nunca mistura versões */
async function buscar(f){const r=await fetch(new Request(raiz+f+'?v='+FX[f].slice(0,8),{cache:'reload'}));if(!r.ok)throw new Error(f);
 const b=await r.arrayBuffer(),d=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');if(d!==FX[f])throw new Error('ainda não chegou: '+f);
 return new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||''}})}
self.addEventListener('install',e=>e.waitUntil((async()=>{const L=Object.keys(FX),R=await Promise.all(L.map(buscar)),c=await caches.open(V);await Promise.all(L.map((f,i)=>c.put(raiz+f,R[i])))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('cinzas-')&&k!==V&&k!==FT)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='atualizar')self.skipWaiting()});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith((async()=>{const c=await caches.open(FT),h=await c.match(q.url);if(h)return h;const r=await fetch(q);if(r.ok||r.type==='opaque')c.put(q.url,r.clone());return r})());return}
 if(!u.href.startsWith(raiz))return;let f=u.pathname.slice(new URL(raiz).pathname.length);if(f==='')f='index.html';if(!(f in FX))return;
 e.respondWith((async()=>{const h=await(await caches.open(V)).match(raiz+f);return h||fetch(q)})())});
