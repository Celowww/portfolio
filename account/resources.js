'use strict';
function resourceLimits(){
  const voice=data.voiceQuota||{};
  const q=data.resourceUsage||{},r=data.providerReport||{};
  const dateOf=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)?v.split('-').reverse().join('.'):'—';
  const num=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:3});
  const mb=n=>Number.isFinite(n)?n/1e6:null;
  const stamp=q.at?sampleTime(q.at*1000)+' МСК':'нет замера';
  const stale=!q.at||Date.now()-q.at*1000>3600000;
  const report='Отчёт за '+dateOf(r.date);
  const title=el(content,'div',null,'limit-head');
  el(title,'h2','Общие ресурсы');
  el(title,'span','Cars и AI');
  el(content,'p','Общие квоты считаются один раз. Данные из отчётов провайдеров не обновляются автоматически.','health-intro');
  let list;
  const isDesktop=!matchMedia('(max-width: 767.98px)').matches;
  function group(label,open,url){
    const block=el(content,'details',null,'resources');
    block.open=isDesktop?open:false;
    el(block,'summary',label);
    if(url){
      const a=el(block,'a','Открыть отчёт сервиса','resource-link');
      a.href=url;a.target='_blank';a.rel='noopener noreferrer';
    }
    list=el(block,'div',null,'limit-list');
  }
  function row(label,used,cap,unit,note,old=false){
    const line=el(list,'div',null,'limit-row');
    el(line,'b',label);
    const meter=el(line,'div',null,'limit-budget');
    const known=Number.isFinite(used)&&used>=0&&cap>0;
    el(meter,'b',known?num(used)+' / '+num(cap)+' '+unit:cap?'До '+num(cap)+' '+unit:'Нет счётчика');
    if(known){
      const bar=el(meter,'progress');bar.max=cap;bar.value=used;bar.setAttribute('aria-label',label);
    }
    const ratio=used/cap;
    el(line,'span',note,'limit-source');
    const state=el(line,'div',null,'limit-rate');
    el(state,'b',known?(old?'Архив · ':'')+num(Math.round(ratio*1000)/10)+'%':'Справка','health-state '+(!known?'empty':ratio>=.9?'error':old||ratio>=.7?'warning':'ok'));
    if(known)el(state,'span',old?'На дату отчёта':'Осталось '+num(Math.max(0,cap-used))+' '+unit);
  }
  const last=q.last?sampleTime(q.last*1000)+' МСК':'нет записи';
  const states={succeeded:'Успешно',failed:'Ошибка',running:'Выполняется',starting:'Запускается'};
  el(content,'p',(q.cron===true?'Таймер включён':q.cron===false?'Таймер выключен':'Нет данных о таймере')+' · '+(states[q.state]||'Ждём проверку')+' · '+last+'. Проверка таймера не подтверждает получение данных. Замеры каждой сети указаны выше.',q.state==='failed'||q.cron===false?'down':'health-intro');
  if(voice.cap>0&&voice.used>=voice.cap*.9)el(content,'p','ElevenLabs · на '+sampleTime(voice.at*1000)+' осталось '+num(Math.max(0,voice.cap-voice.used))+' симв.','down');
  group('Supabase · хранилище и трафик',true,'https://supabase.com/dashboard');
  row('Файлы',mb(q.files),1000,'МБ','Все хранилища · '+stamp+(Number.isFinite(q.cuts)?' · монтаж '+num(mb(q.cuts))+' МБ':''),stale);
  row('База данных',mb(q.database),500,'МБ','Размер PostgreSQL · '+stamp+'. Учёт Supabase может отличаться.',stale);
  const sbOld=!r.date||Date.now()>=Date.parse(r.supabaseEnd)||Date.now()-Date.parse(r.date)>86400000;
  const note=report+' · период до '+dateOf(r.supabaseEnd);
  row('Трафик',r.egress,5000,'МБ',note,sbOld);
  row('Из кеша',r.cached,5000,'МБ',note,sbOld);
  group('Supabase · остальные квоты',false);
  for(const [label,key,cap,u] of [['База по отчёту','db',500,'МБ'],['Запись логов','logs',1000,'МБ'],['Чтение логов','queries',100,'ГБ'],['Пользователи','users',50000,'в месяц'],['Внешний вход','third',50000,'в месяц'],['Realtime','connections',200,'подключений'],['Сообщения','messages',2000000,'в месяц'],['Функции','functions',500000,'вызовов']])row(label,r[key],cap,u,note,sbOld);
  group('GitHub · сайты',true,'https://github.com/settings/billing');
  const ghOld=!r.date||Date.now()>=Date.parse(r.githubEnd)||Date.now()-Date.parse(r.date)>86400000;
  row('Actions (архив)',r.actions,12,'USD',data.metricsSource==='supabase'?'Сбор переведён в Supabase. Старые Actions выключены.':report+' · включено до '+dateOf(r.githubEnd)+'. Расход включённого пакета. К оплате эта сумма не предъявлена.',ghOld);
  row('Артефакты',r.artifacts,500,'МБ',report,ghOld);
  row('GitHub Pages',null,100,'ГБ/мес.','Мягкий лимит на сайт. До 10 стандартных сборок в час.');
  if(r.tokenEnd&&data.metricsSource!=='supabase')el(list,'p','Ключ запуска сбора действует до '+dateOf(r.tokenEnd)+'.',Date.parse(r.tokenEnd)-Date.now()<14*86400000?'down':'health-intro');
  group('Монтаж · Render и Gemini',false,'https://dashboard.render.com/');
  row('Render Free',null,750,'ч/мес.','Общий бюджет рабочего пространства. Расход и трафик доступны у Render.');
  if(channel==='cars')row('Клипы Cars',null,45,'МБ','На один файл для монтажа на Mac. В ручной загрузке до четырёх клипов.');
  row('Студия',null,32,'МиБ','Один запрос с файлами. Лимит приложения, не остаток диска.');
  row('Gemini API',null,null,'','Разбор кадров и план сцен. Квоты зависят от проекта и модели.');
  group('Генерация и озвучка',false,'https://aistudio.google.com/usage');
  row('Gemini TTS',null,null,'','Озвучка. Запросы и токены зависят от модели и ключа.');
  row('ElevenLabs',voice.used,voice.cap,'симв.',voice.at?'Резерв озвучки · '+sampleTime(voice.at*1000)+' МСК · сброс '+sampleTime(voice.reset*1000)+' МСК':'Ждём проверку подписки с Mac.',Date.now()-voice.at*1000>25200000);
  row('Google Flow',null,null,'','Veo и Nano Banana · остаток кредитов в аккаунте Google.');
  row('Очередь Mac',null,30,'запусков/ч','Оба канала. Задания выполняются по одному.');
  const links=el(content,'div',null,'resource-links');
  for(const [name,url] of [['ElevenLabs','https://elevenlabs.io/app/subscription'],['Flow','https://flow.google.com/'],['Google Cloud','https://console.cloud.google.com/iam-admin/quotas'],['Meta','https://developers.facebook.com/apps/'],['TikTok','https://developers.tiktok.com/']]){
    const a=el(links,'a',name);a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  }
  group('Внутренние бюджеты · '+(channel==='ai'?'AI':'Cars'),false);
  for(const [key,label] of Object.entries(labels)){
    const info=data.limits?.[key];
    if(!info?.hourCap)continue;
    row(label,info.hourUsed,info.hourCap,'за час','Запросы этого канала · Mac и облако');
    if(info.minuteCap)row('TikTok',info.minuteUsed,info.minuteCap,'за минуту','На момент сбора');
  }
  for(const [key,label] of [['analyticsBudget','YouTube Analytics'],['marketBudget','Конкуренты']]){
    const b=data.limits?.youtube?.[key];
    if(!b||key==='marketBudget'&&channel==='ai')continue;
    row(label,b.used,b.cap,'за сутки',b.hourUsed+' из '+b.hourCap+' за последний час');
  }
  if(!list.childElementCount)el(list,'p','Ждём следующий замер');
  el(content,'p','Лимиты моделей и аккаунтов находятся в разделе «AI-агенты» · «Лимиты». Ниже показаны бюджеты сбора для '+(channel==='ai'?'AI':'Cars')+'.','health-intro');
}
