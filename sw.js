/* الشبكة أول، والنسخة المحفوظة إذا ماكو نت */
const V='ist-45573f47a7',F=['./','index.html','app.js','cur.js','bank.js','map.js','tube.js','reels.js','net.js','config.js','manifest.webmanifest','font-ar.woff2','font-la.woff2','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ist-')&&x!==V&&x!=='ist-blob'&&x!=='ist-wz').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.includes('/_blob/'))return e.respondWith(caches.open('ist-blob').then(c=>c.match(q.url)).then(r=>r||new Response('',{status:404})));
 const hit=()=>caches.open(V).then(c=>c.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?c.match('index.html'):undefined)));
 e.respondWith(new Promise(ok=>{let d=0;const t=setTimeout(()=>hit().then(r=>{if(r&&!d){d=1;ok(r)}}),3500);fetch(q).then(r=>{clearTimeout(t);if(r.ok&&r.type==='basic'){const k=r.clone();caches.open(V).then(c=>c.put(q,k))}if(!d){d=1;ok(r)}}).catch(()=>{clearTimeout(t);hit().then(r=>{if(!d){d=1;ok(r||Response.error())}})})}))});
