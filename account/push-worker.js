'use strict';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',event=>{
  let payload;
  try{payload=event.data.json()}catch{}
  const body=typeof payload?.body==='string'&&payload.body||'В кабинете есть обновления.';
  const basic={body,icon:'./app-192.png'};
  event.waitUntil((async()=>{
    if(Array.isArray(payload?.targets)&&payload.targets.length){
      try{
        await self.registration.showNotification('REVARO',{...basic,data:JSON.stringify(payload.targets)});
        return;
      }catch{}
    }
    await self.registration.showNotification('REVARO',basic);
  })());
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    let targets=event.notification.data;
    if(typeof targets==='string'){
      try{targets=JSON.parse(targets)}catch{targets=null}
    }
    if(!Array.isArray(targets)||!targets.length)targets=[{kind:'settings'}];
    const url=new URL(self.registration.scope);
    url.hash='push='+encodeURIComponent(JSON.stringify(targets));
    // A suspended home-screen app can miss postMessage during startup.
    const save=caches.open('revaro-click-v1').then(cache=>cache.put(
      new URL('pending-click',self.registration.scope).href,
      new Response(JSON.stringify({targets,time:Date.now()}))
    )).catch(()=>{});
    const tabs=await clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=tabs.find(t=>t.url.startsWith(self.registration.scope));
    if(tab){
      try{
        await tab.focus();
        await save;
        const channel=new MessageChannel();
        const received=new Promise(resolve=>{
          channel.port1.onmessage=()=>resolve(true);
          setTimeout(()=>resolve(false),1200);
        });
        tab.postMessage({type:'open-push',targets},[channel.port2]);
        if(!await received){
          const destination=new URL(tab.url);
          destination.hash=url.hash;
          if(!await tab.navigate(destination.href))throw Error('Missing client');
        }
        return;
      }catch{}
    }
    await Promise.all([save,clients.openWindow(url.href)]);
  })());
});
