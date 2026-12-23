'use strict';
self.addEventListener('push',event=>{
  let body='В кабинете есть обновления.';
  try{body=event.data.json().body||body}catch{}
  event.waitUntil(self.registration.showNotification('REVARO',{body,icon:'./app-192.png'}));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const tabs=await clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=tabs.find(t=>t.url.startsWith(self.registration.scope));
    return tab?tab.focus():clients.openWindow(self.registration.scope);
  })());
});
