/* P'tit Ange V5 service worker */
const CACHE='pta-v5-shell-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));

self.addEventListener('push',event=>{
  let data={};
  try{data=event.data?event.data.json():{};}catch(e){try{data={body:event.data?event.data.text():''};}catch(_) {}}
  const title=data.title||'P\'tit Ange';
  const options={
    body:data.body||'عندك إشعار جديد',
    icon:data.icon||'/icons/icon-192.png',
    badge:data.badge||'/icons/icon-192.png',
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

/* 📲 كي تضغط على الإشعار: تتحلّ التطبيقة */
self.addEventListener('notificationclick', function(e){
    e.notification.close();
    e.waitUntil(clients.matchAll({ type:'window', includeUncontrolled:true }).then(function(list){
        for(var i = 0; i < list.length; i++){ if('focus' in list[i]) return list[i].focus(); }
        return clients.openWindow('/');
    }));
});
