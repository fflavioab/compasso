// Com internet: usa a versão nova. Sem internet ou com rede lenta: usa a que está guardada no aparelho
const V='compasso-29',F=['./','manifest.webmanifest','icons/circulo-t-192.png','icons/circulo-t-512.png','icons/boas-vindas.jpg','fonts/figtree-latin.woff2','fonts/figtree-latin-ext.woff2'];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('compasso-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode!=='navigate'){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return}
  const net=fetch(r,{cache:'no-cache'}).then(async n=>{if(n.ok){const c=await caches.open(V);await c.put('./',n.clone())}return n});e.waitUntil(net.catch(()=>{}));
  const old=()=>caches.match('./');
  e.respondWith(Promise.race([net,new Promise(o=>setTimeout(()=>old().then(m=>m&&o(m)),3000))]).then(n=>n.ok?n:old().then(m=>m||n)).catch(async()=>await old()||Response.error()))});
