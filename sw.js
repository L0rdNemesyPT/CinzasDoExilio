/* Guarda o jogo no telemóvel para abrir sem internet.
   A lista entre as marcas é escrita por `node testes/versao.js`: corre-o antes de cada envio. */
/*LISTA*/const FX={
 "index.html": "88d850c918dfa365edac3668c8b7b0bb9c7d52369e6fd34acb142a95e6b6ed44",
 "manifest.webmanifest": "90fc100e136669f09d9bb08daf9384a1d69faa9e1c72e3a11cbb094279b8535b",
 "js/atlas.js": "7202fe96da97c2d05cb257614fb8521a5cef2c492bfdb1e8fd057e2e85f108cf",
 "js/calc.js": "1454400318e603c8cc27be151ba67ef21711a32438e8a93a6fb0b735becec14c",
 "js/data.js": "d0140424eb24ddb71a1d5d949d7fff50ec0944a5a188a73e85d37c6bd41a20fb",
 "js/draw.js": "a62be1c5eb2ec7eb87cbfe6a6d6b677b73795d459e644492a593357c7286a158",
 "js/extra.js": "d611885ea28ced93cd38ede046b279741404145a7058bc043b3108aa0b1a543c",
 "js/instalar.js": "c8d86cf80f70c183d9cf62a7e39900cd6956b488f57cc160f13d0ef2d2b0faee",
 "js/itens.js": "29801bbf0ca238f75aed104bc289768dfd76f610d871fbc87373e2bc4e5b832b",
 "js/leva3.js": "1fddc94426f1c2279b0f4c0d7f671d43a17342b2832cb82a46b01b13124b721c",
 "js/look.js": "bfe553e877300d7474f96a7caea56a2d2102f850f7eb38698976e2392adef434",
 "js/look3.js": "b2e464be1dc6200f65083e13ba1ed85628089719b7bc0bcf3fa4eeeb03a55780",
 "js/models.js": "1cd10a9cc01da1cb335eada108ecd649944faf35d584a3d0924cd94bb5692109",
 "js/render.js": "d08ab6583fd918783f5856af7e0a9e7cb65c2450c3b898975658da4ff40b84b2",
 "js/save.js": "8802efc63f642d1db5355225048fef7dbdbf6ff2864fa84c00270c6df9133c09",
 "js/sim.js": "42bb72fa0d8e3e10caec21dec3182a95d5b571a1c34e9293aff46a340b0bb5f9",
 "js/ui.js": "dcab1b25bd9574c91f0687dced00da7ef7f7856849870b8a19da57c53a4fcb5f",
 "js/ui3.js": "14ef9f8b4d97d2e99fcbb1ccf71b95fc1edc26245c886a7f0a194fa3e2de4ef8",
 "js/uniques.js": "12ec6313a2ab34301286dc9a23343923770628084d6863a2143d9c852cfdd806",
 "icones/icone-192.png": "5195c834837af21d5b88971c79c57d571097fba9d0b24dff19d45df50bdacc3b",
 "icones/icone-512.png": "6ef2569d1dc21da585485350038c897e3ec573420c3c8874e13940ec727b508c",
 "icones/icone-apple-180.png": "40fb947895a8aaaba9bf2d52d8dd03487b6fdc766d3132ae7bd6b9ddb57e383f",
 "icones/icone-mascara-512.png": "22d05de7a216d886d7996271d263e9a14d9692e7b59b16ac4a8c37ead4b13747",
 "icones/itens.png": "25faff68dda33bacbebe3d34f749e43697d81658a43f6431a0cc10d15bdb2202"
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
