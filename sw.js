/* تسريع التحميل: اللعبة بتفتح من الكاش وبتتحدث في الخلفية، والصور بتتخزن */
const APP='hawari-app-v5',IMGS='hawari-img-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const snd=u.origin===location.origin&&/\.(mp3|ogg|wav|m4a|webm)$/i.test(u.pathname);
 const img=r.destination==='image'&&/thesportsdb\.com|wikimedia\.org/.test(u.host);
 const app=r.mode==='navigate'&&u.origin===location.origin;
 if(img)e.respondWith(caches.open(IMGS).then(async c=>{const hit=await c.match(r);if(hit)return hit;let res;try{res=await fetch(r.url,{mode:'cors',referrerPolicy:'no-referrer'})}catch(x){res=await fetch(r)}if(res.ok){c.put(r,res.clone());c.keys().then(k=>{if(k.length>400)c.delete(k[0])})}return res}));
 else if(snd)e.respondWith(caches.open(IMGS).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}));
 else if(app)e.respondWith(caches.open(APP).then(async c=>{const hit=await c.match(r),net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
