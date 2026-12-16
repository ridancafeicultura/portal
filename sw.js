// RIDAN · Portal do Produtor: avisos no celular
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch{d={body:e.data&&e.data.text()}}
 e.waitUntil(self.registration.showNotification(d.title||'RIDAN Cafeicultura',{body:d.body||'',icon:'/icon-192.png',badge:'/badge.png',lang:'pt-BR',data:{url:d.url||'/'},vibrate:[80,40,80]}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'/';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.split('#')[0].split('?')[0]===u.split('?')[0]&&'focus' in c)return c.focus()}return self.clients.openWindow(u)}))});
