'use strict';
function nearbySample(rows,target,field,tolerance){
  let best,delta=tolerance;
  for(const row of rows){
    const distance=Math.abs(Date.parse(row.t)-target);
    if(Number.isFinite(row[field])&&distance<=delta){best=row;delta=distance}
  }
  return best?.[field];
}
function dailySignals(now){
  const networks=[],leaders=[],flat=[],hours=[],patterns=[],rising=[];
  for(const [key,p] of Object.entries(data.own)){
    const end=Date.parse(p.at);
    if(!p.ok||!Number.isFinite(end)||end>now+60000||now-end>(intervalFor(key)+8)*60000||
       data.cycles?.[key]?.state==='error')continue;
    const day=end-dayMs, tolerance=3600000;
    const subs=nearbySample(p.timeline,end,'subs',0);
    const before=nearbySample(p.timeline,day,'subs',tolerance);
    const groups=new Map(),tags=new Map(),all=[];
    for(const post of p.items){
      if(post.outsidePublicList||!Number.isFinite(post.views)||Date.parse(post.at)!==end)continue;
      const history=post.hist.concat(rows(post.insightSamples));
      const hourAgo=nearbySample(history,end-3600000,'views',600000);
      const twoAgo=nearbySample(history,end-7200000,'views',600000);
      const recent=post.views-hourAgo,previous=hourAgo-twoAgo;
      if(previous>=0&&recent>=Math.max(10,previous*2))rising.push({key,post,recent,previous});
      const start=nearbySample(history,day,'views',tolerance);
      const row={key,post,gain:post.views-start};
      if(row.gain>0)leaders.push(row);
      if(row.gain===0&&post.views>0)flat.push(row);
      const pub=Date.parse(post.published_at);
      if(!Number.isFinite(pub)||pub>end-dayMs||pub<end-30*dayMs)continue;
      const first=nearbySample(history,pub+dayMs,'views',tolerance);
      if(first==null)continue;
      all.push(first);
      const title=String(post.title||'').toLowerCase();
      const names=new Set(title.match(/#[\p{L}\d_]+/gu)||[]);
      if(title.includes('?'))names.add('Вопрос в заголовке');
      if(/(?:^|\s)(?:vs\.?|против|сравнение)(?:\s|$)/i.test(title))names.add('Сравнение');
      for(const tag of names){
        if(!tags.has(tag))tags.set(tag,[]);
        tags.get(tag).push(first);
      }
      const hour=Math.floor(new Date(pub+3*3600000).getUTCHours()/6)*6;
      if(!groups.has(hour))groups.set(hour,[]);
      groups.get(hour).push(first);
    }
    const median=list=>{
      const sorted=[...list].sort((a,b)=>a-b);
      return (sorted[Math.floor(sorted.length/2)]+sorted[Math.floor((sorted.length-1)/2)])/2;
    };
    if(all.length>=6){
      const base=median(all);
      const best=[...tags].filter(([,values])=>values.length>=3&&all.length-values.length>=3)
        .map(([tag,values])=>({key,tag,n:values.length,value:median(values),base}))
        .sort((a,b)=>b.value-a.value)[0];
      if(best?.value>base)patterns.push(best);
    }
    const slots=[];
    for(const [hour,values] of groups){
      if(values.length<3)continue;
      slots.push({key,hour,n:values.length,median:median(values)});
    }
    slots.sort((a,b)=>b.median-a.median);
    if(slots.length>1&&slots[0].median>slots[1].median)hours.push(slots[0]);
    if(subs!=null&&before!=null)networks.push({key,gain:subs-before});
  }
  return {patterns,rising:rising.sort((a,b)=>b.recent-a.recent),leaders:leaders.sort((a,b)=>b.gain-a.gain),flat,networks:networks.sort((a,b)=>b.gain-a.gain),hours};
}
function drawInsights(){
  const {leaders,flat,networks,hours,patterns,rising}=dailySignals(Date.now());
  const panel=el(content,'section',null,'cycles insights');
  el(panel,'h2','Что изменилось за сутки');
  el(panel,'p','Последние свежие замеры и данные примерно за 24 часа до них (±1 час). Для суточного прироста нужны оба замера.','caption');
  const grid=el(panel,'div',null,'insight-grid');
  function card(title,value,detail){
    const box=el(grid,'article',null,'cycle-cell');
    el(box,'b',title);
    el(box,'strong',value);
    el(box,'p',detail);
    return box;
  }
  const fast=rising[0];
  if(fast)card('Набирает темп · '+labels[fast.key],signed(fast.recent)+' за последний час',
    (fast.post.title||'Публикация '+fast.post.id)+' · за предыдущий час '+signed(fast.previous)+' просмотров. Интервалы приблизительные.');
  for(const p of patterns)card('Стоит повторить · '+labels[p.key],p.tag,
    'Медиана просмотров за первые сутки у '+p.n+' публикаций — '+format(p.value)+', по площадке — '+format(p.base)+' за последние 30 дней.');
  const top=leaders[0];
  if(top){
    const name=top.post.title||'Публикация '+top.post.id;
    const box=card('Наибольший прирост · '+labels[top.key],signed(top.gain)+' просмотров',name);
    button(box,'Подготовить продолжение',()=>newScript('Продолжение · '+name,
      'Что ещё зрителю важно узнать по этой теме?\n\nИсходная публикация: '+name+'\n'+(top.post.url||'')));
  }
  if(flat.length)card('Без прироста · '+flat.length,labels[flat[0].key],flat[0].post.title||'Публикация '+flat[0].post.id);
  if(networks.length)card('Изменение числа подписчиков',networks.map(r=>labels[r.key]+' '+signed(r.gain)).join(' · '),
    'Изменение по площадке в целом. Связь с конкретным роликом неизвестна.');
  for(const slot of hours)card('Время для теста · '+labels[slot.key],slot.hour+'–'+(slot.hour+6)+' ч МСК',
    'Лучшая медиана просмотров за первые сутки — '+format(slot.median)+'. В этом интервале '+slot.n+' публикаций за 30 дней. Сравниваются интервалы с тремя и более публикациями.');
  if(!grid.childElementCount)el(panel,'p','Пока нет сопоставимых свежих данных. Проверь время обновления площадок.','caption');
}
