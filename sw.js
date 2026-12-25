/* P'tit Ange V5 service worker */
/* نخبّيو صفحة «ما فمّاش أنترنت» برك. حتّى معطى و حتّى نسخة من التطبيقة ما تتخبّاش هوني → ما يطلع حتّى شي قديم */
const CACHE='pta-offline-v2';
self.addEventListener('install',event=>{ self.skipWaiting(); event.waitUntil(caches.open(CACHE).then(c=>c.add(new Request('/offline.html',{cache:'reload'}))).catch(()=>{})); });
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^pta-(offline|v5-shell)/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))).catch(()=>{}).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.mode!=='navigate') return;
  event.respondWith(fetch(event.request).catch(()=>caches.open(CACHE).then(c=>c.match('/offline.html')).then(r=>r||Response.error())));
});

self.addEventListener('push',event=>{
  let data={};
  try{data=event.data?event.data.json():{};}catch(e){try{data={body:event.data?event.data.text():''};}catch(_) {}}
  const title=data.title||'P\'tit Ange';
  const options={
    body:data.body||'عندك إشعار جديد',
    icon:data.icon||'/icon-192.png',
    badge:data.badge||'/icon-192.png',
    tag:data.tag||'pta-v5-notification',
    renotify:true,
    data:data.data||{}
  };
  event.waitUntil(self.registration.showNotification(title,options));
});

self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list){ if('focus' in c) return c.focus(); }
    if(clients.openWindow) return clients.openWindow('/');
  }));
});
