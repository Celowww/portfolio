'use strict';
const pushKey='BE-vaMvZcDCiDZwMTgan9o-kaYPkUrf7zDtaaXvpQePKsC7mlazOz6CAji3ajOwjz-Xl9OvdcbuBgopXVqCxovc';
async function pushSettings(){
  const box=el(content,'article',null,'push-settings');
  el(box,'h2','Уведомления на iPhone');
  el(box,'p','Авто и AI · скачки просмотров, ошибки сбора и завершение заданий. Тексты заданий остаются в кабинете.');
  const info=el(box,'p',null,'caption');
  info.role='status';
  if(!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches){
    info.textContent='На iPhone с iOS 16.4 или новее открой кабинет в Safari. Нажми «Поделиться», затем «На экран Домой». Запусти REVARO с иконки и вернись сюда.';
    return;
  }
  if(!('serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window)){
    info.textContent='На этом устройстве push недоступны.';return;
  }
  const action=button(box,'Проверяем подписку…',toggle);
  action.disabled=true;
  const epoch=generation;
  let manager,sub,enabled;
  function show(){
    enabled=!!sub&&JSON.parse(notes.get('push:iphone')||'null')?.endpoint===sub.endpoint;
    info.textContent=enabled?'Включены для обоих проектов на этом iPhone.':Notification.permission==='denied'?'Разреши уведомления REVARO в настройках iPhone.':'Подключение заменит предыдущий iPhone.';
    action.textContent=enabled?'Отключить уведомления':'Включить уведомления';
    action.disabled=!enabled&&Notification.permission==='denied';
  }
  try{
    await navigator.serviceWorker.register('./push-worker.js',{scope:'./'});
    manager=(await navigator.serviceWorker.ready).pushManager;
    sub=await manager.getSubscription();show();
  }catch{info.textContent='Не удалось проверить подписку. Открой раздел заново.';action.hidden=true}
  async function toggle(){
    if(epoch!==generation||!token)return;
    action.disabled=true;
    try{
      if(!enabled&&!sub){
        const bytes=Uint8Array.from(atob(pushKey.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0));
        sub=await manager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});
      }
      if(epoch!==generation||!token)return;
      const note=enabled?'':JSON.stringify(sub.toJSON());
      await request('rest/v1/revaro_feedback','POST',{item:'push:iphone',note,updated:new Date().toISOString()});
      if(epoch!==generation)return;
      notes.set('push:iphone',note);
      if(enabled){await sub.unsubscribe();sub=null}
      show();
    }catch{
      info.textContent=Notification.permission==='denied'?'Разреши уведомления REVARO в настройках iPhone.':'Не удалось сохранить подписку. Проверь сеть и повтори.';
      action.disabled=false;
    }
  }
}
