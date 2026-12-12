const C='hoc-zh-v16',F=['./','index.html','app.js','speech.js','data.js','sentences.js','topics-data.js','topics.js','exam.js','firebase-config.js','auth.js','admin.js','manifest.json','icon.png','bg-xmas-login.jpg','bg-xmas-app.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=e.request.url||'';
 if(e.request.method!=='GET'||u.includes('googleapis.com')||u.includes('firebaseio.com')||u.includes('gstatic.com/firebasejs')||u.includes('translate.google.com')||u.includes('youdao.com')){
  return;
 }
 e.respondWith(
  fetch(e.request).then(r=>{const cl=r.clone();caches.open(C).then(c=>c.put(e.request,cl));return r}).catch(()=>caches.match(e.request))
 );
});
