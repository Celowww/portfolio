'use strict';
importScripts('./push-store.js?v=1');
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',event=>{
  let payload;
  try{payload=event.data.json()}catch{}
  const body=typeof payload?.body==='string'&&payload.body||'В кабинете есть обновления.';
  const basic={body,icon:'./app-192.png'};
  event.waitUntil((async()=>{
    if(Array.isArray(payload?.targets)&&payload.targets.length){
      const tag='revaro-'+crypto.randomUUID();
      const destination=new URL(self.registration.scope);
      destination.searchParams.set('notice',tag);
      destination.hash='push='+encodeURIComponent(JSON.stringify(payload.targets));
      basic.navigate=destination.href;
      const route={targets:payload.targets,time:Date.now(),tag};
      const saved=pushRecord('latest',route).catch(()=>{});
      if(payload.targets.some(t=>t?.kind==='rise'))await pushRecord('rise',route).catch(()=>{});
      await saved;
      try{
        await self.registration.showNotification('REVARO',{...basic,tag,data:JSON.stringify(payload.targets)});
        return;
      }catch{basic.tag=tag}
    }
    await self.registration.showNotification('REVARO',basic);
  })());
});
self.addEventListener('notificationclick',event=>{
  const {data,tag}=event.notification;
  event.notification.close();
  event.waitUntil((async()=>{
    let targets=data;
    if(typeof targets==='string'){
      try{targets=JSON.parse(targets)}catch{targets=null}
    }
    if(!Array.isArray(targets)||!targets.length){
      const last=await pushRecord('latest').catch(()=>null);
      const rise=await pushRecord('rise').catch(()=>null);
      targets=[last,rise].find(route=>route&&tag===route.tag)?.targets;
    }
    if(!Array.isArray(targets)||!targets.length)targets=[{kind:'settings'}];
    await pushRecord('clicked',{targets,time:Date.now()}).catch(()=>{});
    const url=new URL(self.registration.scope);
    if(tag)url.searchParams.set('notice',tag);
    url.hash='push='+encodeURIComponent(JSON.stringify(targets));
    const tabs=await clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=tabs.find(t=>t.url.startsWith(self.registration.scope));
    if(tab){
      try{
        await tab.focus();
        const channel=new MessageChannel();
        const received=new Promise(resolve=>{
          channel.port1.onmessage=()=>resolve(true);
          setTimeout(()=>resolve(false),1200);
        });
        tab.postMessage({type:'open-push',targets},[channel.port2]);
        if(!await received){
          const destination=new URL(tab.url);
          destination.search=url.search;
          destination.hash=url.hash;
          if(!await tab.navigate(destination.href))throw Error('Missing client');
        }
        return;
      }catch{}
    }
    await clients.openWindow(url.href);
  })());
});
