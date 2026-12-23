'use strict';
const cadence={youtube:10,tiktok:10,telegram:30,instagram:120,threads:120};
const moscowClock=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit'});
const moscowDay=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit'});
function sampleTime(ms){
  return Number.isFinite(ms)?moscowDay.format(ms)+' · '+moscowClock.format(ms):'Нет замера';
}
function nextCycle(now=Date.now()){
  const period=7200000;
  return (Math.floor((now+10800000)/period)+1)*period-10800000;
}
function sharedTimes(posts,metric){
  let common;
  for(const post of posts){
    const times=new Set((post.hist||[]).filter(h=>Number.isFinite(h[metric])).map(h=>Date.parse(h.t)).filter(Number.isFinite));
    if(!common)common=times;
    else for(const t of common)if(!times.has(t))common.delete(t);
    if(!common.size)break;
  }
  return [...(common||[])].sort((a,b)=>b-a);
}
function freshnessState(key,post){
  if(post.outsidePublicList)return 'Вне публичного списка';
  if(!Number.isFinite(post.views)||!Number.isFinite(Date.parse(post.at)))return 'Нет замера';
  const elapsed=Date.now()-Date.parse(post.at);
  if(elapsed>(cadence[key]+8)*60000)return 'Устарело';
  if(Date.parse(post.at)<Date.parse(data.own[key]?.at))return 'Предыдущий замер';
  return 'Обновлено';
}
function drawCycles(){
  const panel=el(content,'section',null,'cycles');
  const top=el(panel,'div',null,'cycle-top');
  el(top,'h2','Обновление статистики');
  const countdown=el(top,'span',null,'cycle-clock');
  const grid=el(panel,'div',null,'cycle-grid');
  const all=[];
  let complete=true;
  for(const [key,minutes] of Object.entries(cadence)){
    const platform=data.own[key],items=platform?.items||[],result=data.cycles?.[key];
    const posts=items.filter(post=>!post.outsidePublicList);
    const at=Date.parse(platform?.at);
    const count=posts.filter(p=>Date.parse(p.at)===at&&Number.isFinite(p.views)).length;
    const fault=result && !(result.at*1000<at) && ({error:'Ошибка',paused:'Пауза',partial:'Частично',empty:'Нет публикаций'})[result.state];
    const stale=Date.now()-at>(minutes+8)*60000;
    const status=fault||(platform?.ok===false?'Ошибка':!posts.length?'Нет данных':stale?'Устарело':count<posts.length?'Частично':'Обновлено');
    if(!posts.length&&result?.state!=='empty')complete=false;
    all.push(...posts);
    const tile=el(grid,'div',null,'cycle-cell');
    const label=el(tile,'div',null,'cycle-name');
    const icon=el(label,'img');
    icon.src=key+'.svg';icon.alt='';
    el(label,'b',labels[key]);
    el(tile,'strong',posts.length?count+' из '+posts.length:result?.state==='empty'?'0':'—');
    if(items.length>posts.length)el(tile,'span','Вне списка · '+(items.length-posts.length),'outside-list');
    el(tile,'span',status,'cycle-state '+(status==='Обновлено'?'good':status==='Ошибка'?'bad':'late'));
    el(tile,'span',Number.isFinite(at)?sampleTime(at):result?.at?'Проверка '+sampleTime(result.at*1000):'Нет замера');
    el(tile,'span',minutes===120?'Раз в 2 часа':'Каждые '+minutes+' мин');
  }
  const last=complete?sharedTimes(all,'views')[0]:null;
  const bottom=el(panel,'div',null,'cycle-bottom');
  const copy=el(bottom,'div');
  el(copy,'b',last?'Срез доступных публикаций · '+sampleTime(last)+' МСК':'Полного среза пока нет');
  const message=el(copy,'span',null,'cycle-message');
  message.role='status';
  const requestButton=button(bottom,'Собрать сейчас',async()=>{
    const epoch=generation,stamp=Math.floor(Date.now()/1000);
    requestButton.disabled=true;
    message.textContent='Отправляем запрос…';
    try{
      await request('rest/v1/revaro_feedback','POST',{item:'metrics:both',note:String(stamp),updated:new Date().toISOString()});
      if(epoch!==generation)return;
      notes.set('metrics:both',String(stamp));
      tick();
    }catch{
      message.textContent='Не удалось отправить запрос. Повтори позже.';
      requestButton.disabled=false;
    }
  });
  panel.dataset.drawn=String(Date.now());
  function tick(){
    const now=Date.now(),next=nextCycle(now);
    countdown.textContent='Следующий общий сбор в '+moscowClock.format(next)+' МСК · через '+Math.ceil((next-now)/60000)+' мин';
    const sent=Number(notes.get('metrics:both'))||0;
    const accepted=Number(data.lastManual)||0;
    const pending=sent>accepted && now/1000-sent<900;
    const remaining=Math.ceil((accepted+1800-now/1000)/60);
    requestButton.disabled=pending||remaining>0;
    message.textContent=pending?'Запрос для Cars и AI отправлен. Ждём Mac.':
      remaining>0?'Mac принял запрос. Повтор через '+remaining+' мин.':
      sent>accepted?'Mac не подтвердил запрос. Повтори сбор.':'Для Cars и AI · раз в 30 минут с учётом лимитов API';
  }
  tick();
  countdown.update=tick;
}
function metricsAged(){
  const drawn=Number(content.querySelector('.cycles')?.dataset.drawn);
  return Object.entries(cadence).some(([key,minutes])=>{
    const limit=Date.parse(data.own[key]?.at)+(minutes+8)*60000;
    return drawn<=limit && Date.now()>limit;
  });
}
function canPollMetrics(){
  return token && !document.hidden && !$('reload').disabled && content.querySelector('.cycles') &&
    !content.querySelector('.post-list details[open],input:focus,select:focus,textarea:focus') &&
    ![...content.querySelectorAll('input[type=search]')].some(n=>n.value) &&
    content.querySelectorAll('.post-list details').length<=6;
}
let metricsBusy=false;
setInterval(async()=>{
  content.querySelector('.cycle-clock')?.update?.();
  if(metricsBusy||!canPollMetrics())return;
  // Avoid repeatedly downloading a full dashboard between collection windows.
  const slot=Math.floor(Date.now()/600000)*600000;
  const recentRequest=Math.max(data.lastManual||0,Number(notes.get('metrics:both'))||0)*1000;
  if(Date.now()-recentRequest>900000 && Date.parse(data.updated)>=slot && !metricsAged())return;
  metricsBusy=true;
  const epoch=generation;
  try{await refresh(true)}
  catch{if(epoch===generation&&canPollMetrics())$('sync').textContent='Нет связи · сохранены последние данные'}
  finally{metricsBusy=false}
},60000);
