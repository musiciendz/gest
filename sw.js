/* P'tit Ange V5 service worker */
/* الإدارة و الفريق و التلفاز: ما يتخبّى كان صفحة «ما فمّاش أنترنت».
   تليفون الوليّ (كي يدخل بحسابو): آخر نسخة كاملة من التطبيقة تتخبّى، و ما تخدم كان كي ما فمّاش أنترنت. متّصل = النسخة الجديدة ديما من السيرفر. */
const CACHE='pta-offline-v2', APP='pta-app-v1', KID='pta-kid-v1';
let PAR=null, KEEPING=null;
const CDN=/^https:\/\/(www\.gstatic\.com\/firebasejs|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
const isPar=()=>caches.open(APP).then(c=>c.match('/__par')).then(r=>PAR=!!r).catch(()=>PAR=false);
isPar();
self.addEventListener('install',event=>{ self.skipWaiting(); event.waitUntil(caches.open(CACHE).then(c=>c.add(new Request('/offline.html',{cache:'reload'}))).catch(()=>{})); });
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^pta-(offline|v5-shell)/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))).catch(()=>{}).then(()=>self.clients.claim())));

async function put(c,u){
  if(await c.match(u)) return true;
  const x=/^https?:/.test(u)&&!u.startsWith(self.location.origin);
  const r=await fetch(u,x?{mode:'cors',credentials:'omit'}:{});
  if(!r.ok||r.status!==200) return false;
  await c.put(u,r); return true;
}
/* النسخة تتخبّى كان كي توصل كاملة (الصفحة + كلّ أجزائها). ناقص جزء = تقعد القديمة. */
function keep(res){ return KEEPING=(KEEPING||Promise.resolve()).then(()=>keep1(res)).catch(()=>{}); }
async function keep1(res){
  const c=await caches.open(APP), tag=res.headers.get('etag')||'', old=await c.match('/__shell');
  if(old&&tag&&old.headers.get('x-tag')===tag) return;
  const t=await res.text(); if(t.indexOf('__paHz')<0&&t.indexOf('/js/')<0||!/<\/html>\s*$/i.test(t)) return;
  const js=[...new Set([...t.matchAll(/ src="(\/js\/[0-9a-f]{12}\.js)"/g)].map(m=>m[1]))];
  const fb=[...new Set([...t.matchAll(/<script src="(https:\/\/www\.gstatic\.com\/firebasejs\/[^"]+)"/g)].map(m=>m[1]))];
  for(const u of js.concat(fb)) if(!await put(c,u)) return;
  await c.put('/__shell',new Response(t,{headers:{'content-type':'text/html; charset=utf-8','x-tag':tag}}));
  for(const k of await c.keys()){ const p=new URL(k.url).pathname; if(p.startsWith('/js/')&&k.url.startsWith(self.location.origin)&&!js.includes(p)) await c.delete(k); }
}
async function nav(event){
  const u=new URL(event.request.url), par=await isPar();
  const app=par&&u.origin===self.location.origin&&(u.pathname==='/'||u.pathname==='/index.html')&&!/[?&]tv\b/.test(u.search);
  const shell=()=>app?caches.open(APP).then(c=>c.match('/__shell')).catch(()=>null):Promise.resolve(null);
  const net=fetch(event.request);
  if(app) event.waitUntil(net.then(r=>r.status===200?keep(r.clone()):0).catch(()=>{}));
  let tm; const late=new Promise(ok=>{ if(app) tm=setTimeout(()=>shell().then(r=>{ if(r) ok(r); }),8000); });   /* خطّ ميّت: 8 ثواني */
  try{ return await Promise.race([net,late]); }
  catch(e){ return (await shell())||(await caches.open(CACHE).then(c=>c.match('/offline.html')).catch(()=>null))||Response.error(); }
  finally{ clearTimeout(tm); }
}
async function part(req){
  const find=async()=>(await caches.open(APP).then(c=>c.match(req.url)))||(await caches.has(KID)?await caches.open(KID).then(c=>c.match(req.url)):null);
  let tm; const late=new Promise(ok=>{ tm=setTimeout(()=>find().then(r=>{ if(r) ok(r); }).catch(()=>{}),6000); });
  try{ return await Promise.race([fetch(req),late]); }
  catch(e){ const r=await find().catch(()=>null); if(r) return r; throw e; }
  finally{ clearTimeout(tm); }
}
self.addEventListener('fetch',event=>{
  const q=event.request;
  if(q.mode==='navigate') return event.respondWith(nav(event));
  if(PAR!==true||q.method!=='GET'||q.headers.has('range')) return;
  const own=q.url.startsWith(self.location.origin+'/');
  if(own?/\/js\/[0-9a-f]{12}\.js$/.test(q.url)||/\.(woff2|webp|png|jpg|js|css)(\?|$)/.test(q.url):CDN.test(q.url)||q.destination==='image') event.respondWith(part(q));
});
self.addEventListener('message',event=>{
  const d=event.data||{};
  if(d.t==='out'){ PAR=false; return; }
  if(d.t!=='par') return;
  PAR=true;
  event.waitUntil((async()=>{
    const c=await caches.open(APP);
    if(!await c.match('/__shell')){ const r=await fetch('/'); if(r.status===200) await keep(r); }
    for(const u of d.a||[]) try{ await put(c,u); }catch(e){}
    if((d.f||[]).length){ await caches.delete(KID); const k=await caches.open(KID); for(const u of d.f) try{ await put(k,u); }catch(e){} }
  })().catch(()=>{}));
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
