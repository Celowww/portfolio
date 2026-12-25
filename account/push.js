'use strict';
const pushKey='BE-vaMvZcDCiDZwMTgan9o-kaYPkUrf7zDtaaXvpQePKsC7mlazOz6CAji3ajOwjz-Xl9OvdcbuBgopXVqCxovc';
const defaultPushPrefs={cars:true,ai:true,errors:true,minGain:10,factor:2,quietEnabled:false,quietStart:23,quietEnd:8};
function readPushPrefs(){
  try{
    const parsed=JSON.parse(notes.get('push:prefs')||'null');
    if(!parsed||typeof parsed!=='object')return {...defaultPushPrefs};
    return {
      cars:parsed.cars!==false,
      ai:parsed.ai!==false,
      errors:parsed.errors!==false,
      minGain:[10,30,50,100,250,500].includes(Number(parsed.minGain))?Number(parsed.minGain):10,
      factor:[1.5,2,3].includes(Number(parsed.factor))?Number(parsed.factor):2,
      quietEnabled:Boolean(parsed.quietEnabled),
      quietStart:Number.isInteger(Number(parsed.quietStart))&&Number(parsed.quietStart)>=0&&Number(parsed.quietStart)<=23?Number(parsed.quietStart):23,
      quietEnd:Number.isInteger(Number(parsed.quietEnd))&&Number(parsed.quietEnd)>=0&&Number(parsed.quietEnd)<=23?Number(parsed.quietEnd):8
    };
  }catch{return {...defaultPushPrefs}}
}
function pushRulesForm(parent){
  const prefs=readPushPrefs();
  const wrap=el(parent,'div',null,'push-rules');
  el(wrap,'h3','Правила уведомлений');
  const checks=el(wrap,'div',null,'push-rules-checks');
  function mkCheck(label,checked){
    const row=el(checks,'label',null,'push-check');
    const inp=el(row,'input');inp.type='checkbox';inp.checked=checked;
    el(row,'span',label);
    return inp;
  }
  const carsBox=mkCheck('REVARO Авто',prefs.cars);
  const aiBox=mkCheck('REVARO AI',prefs.ai);
  const errBox=mkCheck('Ошибки сбора',prefs.errors);
  const selects=el(wrap,'div',null,'push-rules-grid');
  function mkSelect(label,opts,val){
    const row=el(selects,'label',null,'push-field');
    el(row,'span',label);
    const sel=el(row,'select');
    for(const [v,text] of opts){
      const o=el(sel,'option',text);o.value=String(v);
    }
    sel.value=String(val);
    return sel;
  }
  const gainSel=mkSelect('Порог прироста за час',[10,30,50,100,250,500].map(v=>[v,v+' просм.']),prefs.minGain);
  const factorSel=mkSelect('Ускорение (множитель)',[[1.5,'1,5×'],[2,'2×'],[3,'3×']],prefs.factor);
  const quietRow=el(wrap,'div',null,'push-quiet');
  const qLabel=el(quietRow,'label',null,'push-check');
  const quietBox=el(qLabel,'input');quietBox.type='checkbox';quietBox.checked=prefs.quietEnabled;
  el(qLabel,'span','Тихие часы (МСК)');
  const hours=Array.from({length:24},(_,h)=>[h,String(h).padStart(2,'0')+':00']);
  const qTimes=el(quietRow,'div',null,'push-quiet-times');
  const qStart=mkSelect('С',hours,prefs.quietStart);
  const qEnd=mkSelect('До',hours,prefs.quietEnd);
  qTimes.append(qStart.parentElement,qEnd.parentElement);
  const syncQuiet=()=>{qTimes.hidden=!quietBox.checked};
  quietBox.onchange=syncQuiet;syncQuiet();
  const actions=el(wrap,'div',null,'push-rules-actions');
  const save=button(actions,'Сохранить правила',async()=>{
    const epoch=generation;
    const next={
      cars:carsBox.checked,
      ai:aiBox.checked,
      errors:errBox.checked,
      minGain:Number(gainSel.value),
      factor:Number(factorSel.value),
      quietEnabled:quietBox.checked,
      quietStart:Number(qStart.value),
      quietEnd:Number(qEnd.value)
    };
    const note=JSON.stringify(next);
    save.disabled=true;
    status.textContent='Сохраняем…';
    try{
      await request('rest/v1/revaro_feedback','POST',{item:'push:prefs',note,updated:new Date().toISOString()});
      if(epoch!==generation)return;
      notes.set('push:prefs',note);
      status.textContent='Сохранено';
    }catch{
      if(epoch===generation)status.textContent='Не удалось сохранить. Повтори.';
    }finally{
      if(epoch===generation)save.disabled=false;
    }
  });
  save.className='primary';
  const status=el(actions,'span','','caption');
  status.role='status';
}
async function pushSettings(){
  const standalonePwa=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
  const box=standalonePwa?el(content,'details',null,'report-fold push-settings'):el(content,'article',null,'push-settings');
  const head=standalonePwa?el(box,'summary','Уведомления на iPhone'):el(box,'h2','Уведомления на iPhone');
  if(standalonePwa)box.open=true;
  el(box,'p','Авто и AI · скачки просмотров, ошибки сбора и завершение заданий. Тексты заданий остаются в кабинете.');
  const info=el(box,'p',null,'caption');
  info.role='status';
  if(!standalonePwa){
    info.textContent='На iPhone с iOS 16.4 или новее открой кабинет в Safari. Нажми «Поделиться», затем «На экран Домой». Запусти REVARO с иконки и вернись сюда.';
    pushRulesForm(box);
    return;
  }
  if(!('serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window)){
    info.textContent='На этом устройстве push недоступны.';
    pushRulesForm(box);
    return;
  }
  const action=button(box,'Проверяем подписку…',toggle);
  action.disabled=true;
  pushRulesForm(box);
  const epoch=generation;
  let manager,sub,enabled;
  function show(){
    enabled=!!sub&&JSON.parse(notes.get('push:iphone')||'null')?.endpoint===sub.endpoint;
    head.textContent=enabled?'Уведомления на iPhone · Включены':'Уведомления на iPhone';
    box.open=!enabled;
    info.textContent=enabled?'Включены для обоих проектов на этом iPhone.':Notification.permission==='denied'?'Разреши уведомления REVARO в настройках iPhone.':'Подключение заменит предыдущий iPhone.';
    action.textContent=enabled?'Отключить уведомления':'Включить уведомления';
    action.disabled=!enabled&&Notification.permission==='denied';
  }
  try{
    await navigator.serviceWorker.register('./push-worker.js',{scope:'./',updateViaCache:'none'});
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

// Only identifiers and event time travel with the notification.
// All titles and measurements come from the authenticated dashboard.
let pushQueue=[],pushView=null,pushSerial=0;
function receivePush(targets){
  if(!Array.isArray(targets))return;
  if(JSON.stringify(pushQueue)===JSON.stringify(targets)&&pushQueue.length)return;
  pushQueue=targets.slice(0,4).filter(t=>t&&(
    t.kind==='settings'||(t.kind==='job'&&typeof t.item==='string'&&t.item.startsWith('job:'))||
    (['rise','error'].includes(t.kind)&&['cars','ai'].includes(t.channel)&&
     Object.hasOwn(labels,t.network)&&Number.isSafeInteger(t.at)&&t.at>0&&t.at<1e10)));
  if(pushQueue.length)openPush();
}
function pushHash(){
  if(!location.hash.startsWith('#push='))return;
  const raw=location.hash.slice(6);
  const clean=new URL(location.href);
  clean.searchParams.delete('notice');
  history.replaceState(null,'',clean.pathname+clean.search);
  try{receivePush(JSON.parse(decodeURIComponent(raw)))}catch{}
}
window.addEventListener('hashchange',pushHash);
let checkingNotice=false;
async function pendingClick(){
  if(document.hidden||window.top!==window.self||checkingNotice)return;
  checkingNotice=true;
  try{
    const url=new URL(location.href),tag=url.searchParams.get('notice');
    const [click,last,seen]=await Promise.all(['clicked','latest','seen'].map(key=>pushRecord(key).catch(()=>null)));
    if(tag){
      url.searchParams.delete('notice');
      history.replaceState(null,'',url.pathname+url.search+url.hash);
    }
    const installed=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
    const fresh=last&&Date.now()-last.time<180000&&last.tag!==seen?.tag;
    // Some Home Screen launches deliver neither the URL nor notificationclick.
    const route=tag&&last?.tag===tag?last:click&&Date.now()-click.time<300000?click:
      installed&&fresh&&last.targets.some(t=>t.kind==='rise')?last:null;
    if(route&&!document.hidden&&!pushQueue.length&&JSON.stringify(pushView?.batch)!==JSON.stringify(route.targets))
      receivePush(route.targets);
    if(token&&data&&!pushView)lastGraph();
  }finally{checkingNotice=false}
}
async function lastGraph(){
  const route=await pushRecord('rise').catch(()=>null);
  if(!route||!token||!data||pushView||active!=='Главная')return;
  $('lastGraph')?.remove();
  const item=route.targets.find(t=>t.kind==='rise');
  if(!item)return;
  const link=button(content,'Последний график из уведомлений · '+labels[item.network],()=>receivePush([item]));
  link.id='lastGraph';
  content.querySelector('h1')?.after(link);
}
window.addEventListener('DOMContentLoaded',()=>{pushHash();pendingClick()});
window.addEventListener('pageshow',pendingClick);
document.addEventListener('visibilitychange',pendingClick);
window.addEventListener('focus',pendingClick);
if('serviceWorker' in navigator){
  navigator.serviceWorker.addEventListener('message',e=>{
    if(e.data?.type==='open-push'){
      receivePush(e.data.targets);
      e.ports?.[0]?.postMessage('received');
      pendingClick();
    }
  });
  navigator.serviceWorker.getRegistration('./').then(r=>r&&navigator.serviceWorker.register('./push-worker.js',{scope:'./',updateViaCache:'none'})).catch(()=>{});
}
async function openPush(index=0){
  if(!token||!data||!pushQueue.length)return;
  if(Date.now()>=expiresAt){renewSession();return}
  const batch=pushQueue,entry=batch[index],serial=++pushSerial,epoch=generation;
  const valid=()=>serial===pushSerial&&epoch===generation&&token;
  let project=entry.channel||channel,section='Аналитика',pane='Уведомления',problem='';
  try{
    if(entry.kind==='job'){
      const records=await request('rest/v1/revaro_feedback?select=note&item=eq.'+encodeURIComponent(entry.item)+'&limit=1');
      if(!valid())return;
      project=JSON.parse(records[0].note).channel==='ai'?'ai':'cars';
      section='AI-агенты';pane='Чаты и задания';
    }else if(entry.kind==='error'){
      section='API и токены';pane='';
    }else if(entry.kind==='rise'){
      pane='Графики';
      const group=channels[project].own[entry.network];
      if(!group||!(Date.parse(group.at)>=entry.at*1000))await refresh();
    }
  }catch{problem='Не удалось загрузить событие. Проверь подключение и повтори.'}
  if(!valid())return;
  pushQueue=[];
  pushView=null;
  setChannel(project);
  if(entry.network)selected=entry.network;
  pushView={entry,batch,index,problem};
  active=section;
  if(pane)panes[section]=pane;
  render();
  if(!problem&&content.querySelector(entry.kind==='rise'?'.push-chart':'.push-detail')){
    pushRecord('clicked',null,batch).catch(()=>{});
    pushRecord('latest').then(last=>{
      if(last&&JSON.stringify(last.targets)===JSON.stringify(batch))
        return pushRecord('seen',{tag:last.tag,time:Date.now()});
    }).catch(()=>{});
  }
  window.scrollTo(0,0);
}
function pushDetail(){
  const view=pushView;
  if(!view)return;
  const {entry:e,batch,index,problem}=view;
  const box=el(content,'article',null,'push-detail');
  const bar=el(box,'div',null,'tools');
  if(batch.length>1){
    batch.forEach((v,i)=>button(bar,(i+1)+' · '+(labels[v.network]||'Задание'),()=>{
      pushQueue=batch;openPush(i);
    },index===i));
  }
  button(bar,'Закрыть',()=>{pushView=null;box.remove()});
  if(problem){
    el(box,'p',problem);
    button(box,'Повторить',()=>{pushQueue=batch;openPush(index)});
    return;
  }
  if(e.kind==='job')return el(box,'b','Задание из уведомления');
  if(e.kind==='settings')return box.remove();
  el(box,'small',(channel==='ai'?'AI':'Авто')+' · '+labels[e.network]+' · '+sampleTime(e.at*1000)+' МСК');
  if(e.kind==='error'){
    el(box,'h2','Ошибка сбора');
    const status=data.cycles?.[e.network];
    el(box,'p',status?.state==='ok'&&status.at>=e.at?'Сбор восстановлен.':'Проверь последнее обновление и доступ к площадке.');
    button(box,'Показать подключение',()=>document.getElementById('health-'+e.network)?.scrollIntoView({block:'center'}));
    return;
  }
  el(box,'h2','Ускорились просмотры');
  const post=data.own[e.network]?.items.find(p=>String(p.id)===e.post);
  if(!post)return el(box,'p','Публикации пока нет в текущем снимке. Обнови данные.');
  el(box,'h3',post.title||'Публикация '+post.id);
  if(post.url){
    const link=el(box,'a','Открыть публикацию');link.href=post.url;link.target='_blank';link.rel='noopener noreferrer';
  }
  const points=[2,1,0].map(h=>{
    const time=e.at*1000-h*3600000;
    return post.hist.filter(p=>Number.isFinite(p.views)&&Math.abs(Date.parse(p.t)-time)<=(h?900000:999))
      .sort((a,b)=>Math.abs(Date.parse(a.t)-time)-Math.abs(Date.parse(b.t)-time)||a.views-b.views)[0];
  });
  if(points.some(p=>!p))return el(box,'p','Для этого события уже нет всех трёх замеров. Сейчас просмотров — '+format(post.views)+'.');
  const [a,b,c]=points.map(p=>p.views),gains=[b-a,c-b];
  el(box,'p','За второй интервал на '+format(gains[1]-gains[0])+' просмотров больше. Всего на момент уведомления — '+format(c)+'.');
  const chart=el(box,'div',null,'push-chart');
  gains.forEach((gain,i)=>{
    const row=el(chart,'div');
    const clock=p=>moscowClock.format(new Date(p.t));
    el(row,'span',clock(points[i])+' – '+clock(points[i+1])+' МСК');
    el(row,'strong',signed(gain));
    const meter=el(row,'progress');
    meter.max=Math.max(...gains,1);meter.value=Math.max(0,gain);
    meter.setAttribute('aria-label',i?'Второй интервал':'Первый интервал');
  });
}
