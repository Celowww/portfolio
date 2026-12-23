'use strict';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',event=>{
  let payload={};
  try{payload=event.data.json()}catch{}
  event.waitUntil(self.registration.showNotification('REVARO',{
    body:payload.body||'В кабинете есть обновления.',icon:'./app-192.png',
    data:payload.targets||[{kind:'settings'}]
  }));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const targets=event.notification.data||[{kind:'settings'}];
    const url=new URL(self.registration.scope);
    url.hash='push='+encodeURIComponent(JSON.stringify(targets));
    const tabs=await clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=tabs.find(t=>t.url.startsWith(self.registration.scope));
    if(!tab)return clients.openWindow(url.href);
    await tab.focus();
    tab.postMessage({type:'open-push',targets});
  })());
});
