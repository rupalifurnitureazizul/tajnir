// তাজ নীড় — অফলাইনে খোলার জন্য। নতুন সংস্করণ সবসময় ইন্টারনেট থেকে আগে আনে।
const C='tajnir-v1.42';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const lib=/(^|\.)gstatic\.com$|fonts\.googleapis\.com$|cdnjs\.cloudflare\.com$/.test(u.hostname)&&!u.pathname.includes('/v1/');
  if(u.origin!==location.origin&&!lib)return;
  if(lib){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;})));return;}
  const key=r.mode==='navigate'?'./':r;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp));}return res;}).catch(()=>caches.match(key).then(m=>m||caches.match('./'))));
});
