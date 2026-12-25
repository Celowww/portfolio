'use strict';
const cadence={youtube:5,tiktok:5,telegram:30,instagram:30,threads:30};
const moscowClock=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit'});
const moscowDay=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit'});
function sampleTime(ms){
  return Number.isFinite(ms)?moscowDay.format(ms)+' · '+moscowClock.format(ms):'Нет замера';
}
function nextCycle(now=Date.now()){
  if(data.metricsSource==='supabase')return (Math.floor(now/900000)+1)*900000;
  const period=1800000,offset=data.hourly?480000:0;
  return (Math.floor((now-offset)/period)+1)*period+offset;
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
function subscriberOnly(){
  const tg=data.own.telegram;
  return !tg?.items.some(p=>Number.isFinite(p.views)&&Date.parse(p.at)===Date.parse(tg.at));
}
function intervalFor(key){
  if(data.metricsSource==='supabase')return 15*(data.limits?.[key]?.factor||1);
  return (data.hourly?30:cadence[key])*(data.limits?.[key]?.factor||1);
}
function freshnessState(key,post){
  if(key==='telegram'&&subscriberOnly())return 'Архив';
  if(post.outsidePublicList)return 'Вне публичного списка';
  if(!Number.isFinite(post.views)||!Number.isFinite(Date.parse(post.at)))return 'Нет замера';
  const elapsed=Date.now()-Date.parse(post.at);
  if(elapsed>(intervalFor(key)+8)*60000)return 'Устарело';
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
  for(const key of Object.keys(cadence)){
    const minutes=intervalFor(key);
    const subs=key==='telegram'&&subscriberOnly();
    const platform=data.own[key],items=platform?.items||[],result=data.cycles?.[key];
    const posts=items.filter(post=>!post.outsidePublicList);
    const at=Date.parse(platform?.at);
    const count=posts.filter(p=>Date.parse(p.at)===at&&Number.isFinite(p.views)).length;
    const fault=result && !(result.at*1000<at) && ({error:'Ошибка',paused:'Пауза',partial:'Частично',empty:'Нет публикаций'})[result.state];
    const stale=!Number.isFinite(at)||Date.now()-at>(minutes+8)*60000;
    const status=stale&&platform?.at&&fault!=='Ошибка'?'Устарело':subs && !stale && fault==='Частично'?'Подписчики':fault||(platform?.ok===false?'Ошибка':!posts.length?'Нет данных':stale?'Устарело':count<posts.length?'Частично':'Обновлено');
    if(!subs){
      if(!posts.length&&result?.state!=='empty')complete=false;
      all.push(...posts);
    }
    const tile=el(grid,'div',null,'cycle-cell');
    const label=el(tile,'div',null,'cycle-name');
    const icon=el(label,'img');
    icon.src=key+'.svg';icon.alt='';
    el(label,'b',labels[key]);
    el(tile,'strong',subs?format(platform?.timeline?.at(-1)?.subs):posts.length?count+' из '+posts.length:result?.state==='empty'?'0':'—');
    if(items.length>posts.length)el(tile,'span','Вне списка · '+(items.length-posts.length),'outside-list');
    el(tile,'span',status,'cycle-state '+(status==='Обновлено'?'good':status==='Ошибка'?'bad':'late'));
    el(tile,'span',Number.isFinite(at)?sampleTime(at):result?.at?'Проверка '+sampleTime(result.at*1000):'Нет замера');
    el(tile,'span',data.limits?.[key]?.factor===0?'Пауза API':'Каждые '+minutes+' мин');
  }
  const last=complete?sharedTimes(all,'views')[0]:null;
  const bottom=el(panel,'div',null,'cycle-bottom');
  const copy=el(bottom,'div');
  el(copy,'b',last?'Срез доступных публикаций · '+sampleTime(last)+' МСК':'Полного среза пока нет');
  if(subscriberOnly())el(copy,'span','Просмотры Telegram в срез не входят.','cycle-message');
  const message=el(copy,'span',null,'cycle-message');
  message.role='status';
  const requestButton=button(bottom,'Собрать сейчас',async()=>{
    const epoch=generation,stamp=Math.floor(Date.now()/1000);
    requestButton.disabled=true;
    message.textContent=data.metricsSource==='supabase'?'Запускаем сбор в Supabase…':'Отправляем запрос…';
    try{
      if(data.metricsSource==='supabase'){
        const res=await request('functions/v1/revaro-collect','POST',{});
        if(epoch!==generation)return;
        message.textContent=res?.skipped==='cooldown'?'Недавно уже собирали. Попробуй через пару минут.':'Готово! Обновляем цифры…';
        await refresh();
        return;
      }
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
    const label=data.metricsSource==='supabase'?'Supabase · по плану в ':data.hourly?'Облако · по плану в ':'Mac · общий сбор в ';
    countdown.textContent=label+moscowClock.format(next)+' МСК · через '+Math.ceil((next-now)/60000)+' мин';
    if(data.metricsSource==='supabase'){
      requestButton.disabled=false;
      message.textContent='Все 5 площадок Авто и AI · без Mac и без VPN';
      return;
    }
    const sent=Number(notes.get('metrics:both'))||0;
    const accepted=Number(data.lastManual)||0;
    const pending=sent>accepted && now/1000-sent<900;
    const remaining=Math.ceil((accepted+1800-now/1000)/60);
    requestButton.disabled=pending||remaining>0||!!data.hourly;
    message.textContent=data.hourly?'Ручной сбор доступен на работающем Mac.':pending?'Запрос для Cars и AI отправлен. Ждём Mac.':
      remaining>0?'Mac принял запрос. Повтор через '+remaining+' мин.':
      sent>accepted?'Mac не подтвердил запрос. Повтори сбор.':'Для Cars и AI · раз в 30 минут с учётом лимитов API';
  }
  tick();
  countdown.update=tick;
}
function metricsAged(){
  const drawn=Number(content.querySelector('.cycles')?.dataset.drawn);
  return Object.entries(cadence).some(([key,minutes])=>{
    const limit=Date.parse(data.own[key]?.at)+(intervalFor(key)+8)*60000;
    return drawn<=limit && Date.now()>limit;
  });
}
function canPollMetrics(){
  return token && !document.hidden && !$('reload').disabled && (content.querySelector('.cycles')||content.querySelector('.limit-list')) &&
    !content.querySelector('.post-list details[open],input:focus,select:focus,textarea:focus') &&
    ![...content.querySelectorAll('input[type=search]')].some(n=>n.value) &&
    content.querySelectorAll('.post-list details').length<=6;
}
let metricsBusy=false,lastPoll=0;
setInterval(async()=>{
  content.querySelector('.cycle-clock')?.update?.();
  if(metricsBusy||!canPollMetrics())return;
  // Avoid repeatedly downloading a full dashboard between collection windows.
  const slot=Math.floor(Date.now()/300000)*300000;
  const recentRequest=Math.max(data.lastManual||0,Number(notes.get('metrics:both'))||0)*1000;
  if(Date.now()-recentRequest>900000 && Date.parse(data.updated)>=slot && !metricsAged())return;
  const gap=Date.now()-recentRequest<900000?60000:data.hourly?300000:120000;
  if(Date.now()-lastPoll<gap)return;
  lastPoll=Date.now();
  metricsBusy=true;
  const epoch=generation;
  try{await refresh(true)}
  catch{if(epoch===generation&&canPollMetrics())$('sync').textContent='Нет связи · сохранены последние данные'}
  finally{metricsBusy=false}
},60000);

function drawLimits(){
  const head=el(content,'div',null,'limit-head');
  el(head,'h2','Лимиты сбора');
  el(head,'span',data.metricsSource==='supabase'?'Облако · Supabase (15 мин)':data.hourly?'Резерв · GitHub Actions':'Основной сбор · Mac');
  el(content,'p','Запросы за 24 часа на Mac и в облаке. Полосы показывают расход внутреннего бюджета сборщика.','health-intro');
  const list=el(content,'div',null,'limit-list');
  for(const [key,label] of Object.entries(labels)){
    const r=data.limits?.[key];
    const row=el(list,'div',null,'limit-row');
    const name=el(row,'div',null,'cycle-name');
    const icon=el(name,'img');
    icon.src=key+'.svg';icon.alt='';
    el(name,'b',label);
    if(!r||!Number.isFinite(r.used)||!(r.cap>0)){
      el(row,'span','Ждём счётчики','health-info');
      continue;
    }
    const meter=el(row,'div',null,'limit-budget');
    el(meter,'b',format(r.used)+' / '+format(r.cap));
    const bar=el(meter,'progress');
    bar.setAttribute('aria-label',label+' · внутренний бюджет');
    bar.max=r.cap;bar.value=r.used;
    const info=el(row,'div',null,'limit-source');
    if(key==='instagram'||key==='threads'){
      const m=r.meta;
      el(info,'b',Number.isFinite(r.pressure)?'Meta · '+format(r.pressure)+'%':'Ждём ответ Meta');
      if(m?.at){
        el(info,'span','Вызовы '+format(m.call_count)+'% · CPU '+format(m.total_cputime)+'% · время '+format(m.total_time)+'%');
        el(info,'span',sampleTime(m.at*1000)+' МСК');
      }
    }else if(key==='youtube'){
      el(info,'b','Проект · ≈ '+format(r.pressure)+'%');
      el(info,'span','Оба канала и конкуренты · оценка от 10 000 ед.');
      el(info,'span','Analytics отдельно · '+format(r.analytics));
    }else if(key==='tiktok'){
      el(info,'b','Список видео · 600/мин');
      el(info,'span','Стандартный лимит · Sandbox');
    }else{
      el(info,'b',subscriberOnly()?'Только подписчики':'Подписчики и просмотры');
      el(info,'span',data.telegramOfficial?'Сеанс на Mac':'Последние открытые посты t.me/s · возможны округления');
    }
    const rate=el(row,'div',null,'limit-rate');
    const state=r.factor===0?'Пауза':r.factor>1?'Замедлено':'По плану';
    el(rate,'b',state,'health-state '+(r.factor===1?'ok':r.factor?'warning':'error'));
    el(rate,'span',r.factor?'Каждые '+intervalFor(key)+' мин':r.until>Date.now()/1000?'До '+sampleTime(r.until*1000)+' МСК':'До снижения нагрузки');
  }
  el(content,'p','При нагрузке 30% интервал удваивается, при 50% увеличивается вчетверо, при 70% сбор приостанавливается. Учитываются ответы Meta и оценка YouTube.','health-intro');
}
