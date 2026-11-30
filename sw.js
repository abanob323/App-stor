const V='elbob-v17',FILES=['./','index.html','style.css','app.js','config.js','manifest.json','offline.html','firebase-config.js','icons/icon.svg','icons/icon-192.png','icons/icon-512.png'];
// فقط ملفات الموقع + سكريبتات/خطوط ثابتة. أي طلب آخر (Firestore, Auth...) لا يمر على الـ SW نهائياً.
const CDN=/^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/)/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>0)))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin&&!CDN.test(r.url))return;
 // روابط التفعيل فيها توكن: لا تُخزَّن أبداً
 if(/[?&](approve|ok)=/.test(u.search)){e.respondWith(fetch(r).catch(()=>caches.match('offline.html')));return}
 // الصفحة نفسها: الشبكة أولاً (عشان التحديثات تظهر) ثم النسخة المخزنة
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})
   .catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html')).then(h=>h||caches.match('offline.html'))));
  return}
 // باقي الملفات: من الكاش فوراً وتتحدث في الخلفية
 e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{
  const n=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>h||Response.error());
  return h||n})));
});
