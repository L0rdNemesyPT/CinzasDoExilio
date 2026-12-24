/* Guarda o jogo no telemóvel para abrir sem internet.
   A lista entre as marcas é escrita por `node testes/versao.js`: corre-o antes de cada envio. */
/*LISTA*/const FX={
 "index.html": "47aa626778dc4dfe9545080827acaab5b27076b311f7b3eff9ec1d5103bcd0ed",
 "manifest.webmanifest": "90fc100e136669f09d9bb08daf9384a1d69faa9e1c72e3a11cbb094279b8535b",
 "js/calc.js": "2d0343256f0953b8a78b8caf7f344da727cf97b7602e48c50399ed4561b44b21",
 "js/data.js": "d0140424eb24ddb71a1d5d949d7fff50ec0944a5a188a73e85d37c6bd41a20fb",
 "js/draw.js": "529f06474e786ded34102c0ae362023c421e47768f8b54b38b1e519858f37144",
 "js/extra.js": "eec79d4cdfa9cf0e7b400ceebfa10eb68f5e681603a5d6ab2f6155a525c60f87",
 "js/instalar.js": "c8d86cf80f70c183d9cf62a7e39900cd6956b488f57cc160f13d0ef2d2b0faee",
 "js/look.js": "477641c50cc11b172ab666c41cc5ba1930abb90da6c9764cd1791d666d481af2",
 "js/models.js": "1cd10a9cc01da1cb335eada108ecd649944faf35d584a3d0924cd94bb5692109",
 "js/render.js": "d08ab6583fd918783f5856af7e0a9e7cb65c2450c3b898975658da4ff40b84b2",
 "js/save.js": "eb6151694031ca33794de3d71be020a10c833b523d2dc5c07e9c22ce131a5a1e",
 "js/sim.js": "e99475ba877781567a6368eae76e7ef78d500f9f4bcefd917df4e70545cd5736",
 "js/ui.js": "f8c30c70d18d7bdd4f4157a1eab29ec59b3e257581e2601a8e03803ffca20345",
 "js/uniques.js": "12ec6313a2ab34301286dc9a23343923770628084d6863a2143d9c852cfdd806",
 "icones/icone-192.png": "5195c834837af21d5b88971c79c57d571097fba9d0b24dff19d45df50bdacc3b",
 "icones/icone-512.png": "6ef2569d1dc21da585485350038c897e3ec573420c3c8874e13940ec727b508c",
 "icones/icone-apple-180.png": "40fb947895a8aaaba9bf2d52d8dd03487b6fdc766d3132ae7bd6b9ddb57e383f",
 "icones/icone-mascara-512.png": "22d05de7a216d886d7996271d263e9a14d9692e7b59b16ac4a8c37ead4b13747"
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
