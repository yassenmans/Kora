/* اللعبة بتفتح من الشبكة الأول (عشان التحديثات تظهر فورًا) ولو أوفلاين بتفتح من الكاش، والصور والأصوات بتتخزن */
const APP='hawari-app-v22',IMGS='hawari-img-v1',SND='hawari-snd-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(![APP,IMGS,SND].includes(k))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const snd=u.origin===location.origin&&/\.(mp3|ogg|wav|m4a|webm)$/i.test(u.pathname);
 const img=r.destination==='image'&&/thesportsdb\.com|wikimedia\.org/.test(u.host);
 const app=r.mode==='navigate'&&u.origin===location.origin;
 if(img)e.respondWith(caches.open(IMGS).then(async c=>{const hit=await c.match(r);if(hit)return hit;let res;try{res=await fetch(r.url,{mode:'cors',referrerPolicy:'no-referrer'})}catch(x){res=await fetch(r)}if(res.ok){c.put(r,res.clone());c.keys().then(k=>{if(k.length>400)c.delete(k[0])})}return res}));
 else if(snd)e.respondWith(caches.open(SND).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.status===200)c.put(r,res.clone());return res}));
 else if(app)e.respondWith(caches.open(APP).then(async c=>{try{const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}catch(x){const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;throw x}}))});
