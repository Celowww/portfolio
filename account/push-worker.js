'use strict';
importScripts('./push-store.js?v=1');
const SHELL_CACHE='revaro-account-shell-v1';
const STATIC_EXT=/\.(?:css|js|svg|png|jpg|jpeg|webp|webmanifest)$/i;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('revaro-account-shell-')&&k!==SHELL_CACHE).map(k=>caches.delete(k)));
  await clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||req.headers.has('authorization'))return;
  const url=new URL(req.url);
  const scopePath=new URL(self.registration.scope).pathname;
  if(url.origin!==self.location.origin||!url.pathname.startsWith(scopePath))return;
  if(req.mode==='navigate'||url.pathname===scopePath||url.pathname.endsWith('.html')){
    event.respondWith((async()=>{
      try{
        const res=await fetch(req);
        if(res.ok&&res.type==='basic'){
          const cache=await caches.open(SHELL_CACHE);
          cache.put(req,res.clone()).catch(()=>{});
        }
        return res;
      }catch(err){
        const cached=await caches.match(req);
        if(cached)return cached;
        throw err;
      }
    })());
    return;
  }
  if(!STATIC_EXT.test(url.pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(SHELL_CACHE);
    const cached=await cache.match(req);
    const fresh=fetch(req).then(res=>{
      if(res.ok&&res.type==='basic')cache.put(req,res.clone()).catch(()=>{});
      return res;
    }).catch(()=>cached);
    return cached||fresh;
  })());
});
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
