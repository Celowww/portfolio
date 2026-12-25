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
function velocityView(){
  const now=Date.now();
  const summarizeChannel=src=>{
    let viewsGain=0,subsGain=0,hasViews=false,hasSubs=false,freshCount=0;
    for(const [key,p] of Object.entries(src?.own||{})){
      const end=Date.parse(p.at);
      if(!Number.isFinite(end)||now-end>2*dayMs)continue;
      freshCount++;
      const dayAgo=end-dayMs,tol=3*3600000;
      const vNow=nearbySample(p.timeline,end,'views',tol);
      const vPrev=nearbySample(p.timeline,dayAgo,'views',tol);
      if(vNow!=null&&vPrev!=null){viewsGain+=vNow-vPrev;hasViews=true}
      else{
        for(const post of p.items||[]){
          if(post.outsidePublicList||!Number.isFinite(post.views))continue;
          const prev=nearbySample(post.hist||[],dayAgo,'views',tol);
          if(prev!=null){viewsGain+=post.views-prev;hasViews=true}
        }
      }
      const sNow=nearbySample(p.timeline,end,'subs',tol);
      const sPrev=nearbySample(p.timeline,dayAgo,'subs',tol);
      if(sNow!=null&&sPrev!=null){subsGain+=sNow-sPrev;hasSubs=true}
    }
    return {viewsGain,subsGain,hasViews,hasSubs,freshCount};
  };

  // 1. Авто vs AI · 24 часа
  const cmpHead=el(content,'h2','Авто vs AI · 24 часа');
  void cmpHead;
  const cmp=el(content,'div',null,'channel-compare');
  for(const [key,title] of [['cars','REVARO Авто'],['ai','REVARO AI']]){
    const s=summarizeChannel(channels?.[key]);
    const card=button(cmp,null,()=>{if(channel!==key)setChannel(key)},channel===key);
    card.className='compare-ch-card'+(channel===key?' is-current':'');
    card.setAttribute('aria-label',title);
    el(card,'small',title);
    el(card,'strong',s.hasViews?signed(s.viewsGain):'—',s.hasViews?direction(s.viewsGain):'flat');
    el(card,'span','просмотров за сутки','caption');
    const subsLine=el(card,'span',s.hasSubs?'Подписчики: '+signed(s.subsGain):(s.freshCount?'Мало истории за 24 ч':'Нет свежих замеров'),'compare-sub');
    if(s.hasSubs)subsLine.classList.add(direction(s.subsGain));
  }

  // 2. Разгон сейчас (просмотры/час)
  el(content,'h2','Разгон сейчас');
  const racing=[];
  for(const [key,p] of Object.entries(data.own||{})){
    for(const post of p.items||[]){
      if(post.outsidePublicList||!Number.isFinite(post.views))continue;
      const pts=(post.hist||[]).filter(h=>Number.isFinite(h.views)&&Number.isFinite(Date.parse(h.t)))
        .map(h=>({x:Date.parse(h.t),y:h.views})).sort((a,b)=>a.x-b.x);
      if(pts.length<2)continue;
      const last=pts.at(-1);
      // Prefer a 1–6 hour lookback window, fallback to <= 24h
      let start=[...pts].reverse().find(pt=>last.x-pt.x>=45*60000&&last.x-pt.x<=6*3600000);
      if(!start)start=[...pts].reverse().find(pt=>last.x-pt.x>=45*60000&&last.x-pt.x<=24*3600000);
      if(!start)continue;
      const hours=(last.x-start.x)/3600000;
      const diff=last.y-start.y;
      if(diff<=0||hours<=0)continue;
      const rate=diff/hours;
      // Optional acceleration vs previous window
      const prevStart=[...pts].reverse().find(pt=>start.x-pt.x>=45*60000&&start.x-pt.x<=6*3600000);
      let accel=null;
      if(prevStart){
        const prevRate=(start.y-prevStart.y)/((start.x-prevStart.x)/3600000);
        if(prevRate>0)accel=rate/prevRate;
      }
      racing.push({key,post,rate,diff,hours,accel});
    }
  }
  racing.sort((a,b)=>b.rate-a.rate);
  if(!racing.length){
    el(content,'p','Нужны минимум два свежих замера с интервалом от 45 минут, чтобы посчитать скорость набора просмотров.','caption');
  }else{
    const list=el(content,'div',null,'velocity-list');
    for(const item of racing.slice(0,5)){
      const card=el(list,'article',null,'velocity-row');
      cover(card,item.post,item.key);
      const copy=el(card,'div',null,'velocity-copy');
      el(copy,'small',labels[item.key]+' · '+numberText(item.post.views)+' всего');
      const link=el(copy,/^https:\/\//.test(item.post.url)?'a':'span',readable(item.post.title),'post-name');
      if(link.tagName==='A'){link.href=item.post.url;link.target='_blank';link.rel='noopener noreferrer'}
      const meta=el(copy,'div',null,'velocity-meta');
      const spanHours=item.hours<1.5?'за ~1 ч':'за '+format(Math.round(item.hours*10)/10)+' ч';
      el(meta,'span',signed(item.diff)+' '+spanHours,'caption');
      if(item.accel&&item.accel>=1.4)el(meta,'span',format(Math.round(item.accel*10)/10)+'× темп','accel-badge');
      el(card,'strong','+'+format(Math.round(item.rate))+'/ч','velocity-rate');
    }
  }

  // 3. Окна публикации · МСК (за последние 30 дней)
  el(content,'h2','Окна публикации · МСК');
  const buckets=[[0,'00–06'],[6,'06–12'],[12,'12–18'],[18,'18–24']].map(([h,label])=>({h,label,values:[]}));
  for(const p of Object.values(data.own||{})){
    for(const post of p.items||[]){
      if(post.outsidePublicList)continue;
      const pub=Date.parse(post.published_at);
      if(!Number.isFinite(pub)||pub>now-dayMs||pub<now-30*dayMs)continue;
      const first=nearbySample(post.hist||[],pub+dayMs,'views',3*3600000);
      if(!Number.isFinite(first))continue;
      const hourMsk=new Date(pub+3*3600000).getUTCHours();
      const idx=Math.min(3,Math.floor(hourMsk/6));
      buckets[idx].values.push(first);
    }
  }
  const med=arr=>{
    const s=[...arr].sort((a,b)=>a-b);
    return (s[Math.floor(s.length/2)]+s[Math.floor((s.length-1)/2)])/2;
  };
  const stats=buckets.map(b=>({...b,n:b.values.length,median:b.values.length?med(b.values):0}));
  const maxMed=Math.max(...stats.map(b=>b.median),1);
  if(stats.every(b=>b.n<1)){
    el(content,'p','Накопится после публикаций с замером первых суток за последние 30 дней.','caption');
  }else{
    const winCard=el(content,'section',null,'windows-card');
    for(const b of stats){
      const row=el(winCard,'div',null,'window-row');
      el(row,'span',b.label,'window-label');
      const bar=el(row,'progress');
      bar.max=maxMed;bar.value=b.median;
      bar.setAttribute('aria-label',b.label+' МСК');
      el(row,'b',b.n?format(b.median):'—');
      el(row,'small',b.n?'n='+b.n:'');
    }
    el(winCard,'p','Медиана просмотров за первые 24 часа после выхода (30 дней).','caption');
  }
}

const releaseStopWords=new Set(['это','как','что','для','или','про','без','при','под','над','все','всё','его','её','они','она','оно','уже','ещё','еще','кто','где','чем','тем','тот','эта','эти','the','and','for','with','you','your','this','that','from','not','are','was','how','what']);
function releaseTokens(raw){
  const clean=String(raw||'')
    .toLowerCase()
    .replace(/https?:\/\/\S+/g,' ')
    .replace(/#[\p{L}\d_]+/gu,' ')
    .replace(/[^\p{L}\d\s]+/gu,' ')
    .replace(/\s+/g,' ')
    .trim();
  const tokens=clean.split(' ').filter(t=>t.length>=3&&!releaseStopWords.has(t));
  return {clean,tokens:new Set(tokens)};
}
function releaseMatch(a,b){
  if(a.pub&&b.pub&&Math.abs(a.pub-b.pub)>4*dayMs)return 0;
  if(!a.tokens.size||!b.tokens.size){
    return a.clean.length>=14&&b.clean.length>=14&&a.clean.slice(0,14)===b.clean.slice(0,14)?1:0;
  }
  let shared=0;
  for(const t of a.tokens)if(b.tokens.has(t))shared++;
  if(!shared)return 0;
  const union=a.tokens.size+b.tokens.size-shared;
  const jaccard=shared/union;
  if(jaccard>=0.38)return jaccard;
  if(shared>=2&&shared/Math.min(a.tokens.size,b.tokens.size)>=0.5)return Math.max(jaccard,0.35);
  if(a.clean.length>=14&&b.clean.length>=14&&a.clean.slice(0,14)===b.clean.slice(0,14))return 0.4;
  return 0;
}
function buildReleases(own){
  const entries=[];
  for(const [platform,p] of Object.entries(own||{})){
    for(const post of p.items||[]){
      if(post.outsidePublicList)continue;
      const title=String(post.title||'').trim();
      const pub=Date.parse(post.published_at);
      const {clean,tokens}=releaseTokens(title);
      entries.push({
        platform,post,title:title||('Публикация '+post.id),
        pub:Number.isFinite(pub)?pub:0,clean,tokens,
        views:Number.isFinite(post.views)?post.views:0,
        likes:Number.isFinite(post.likes)?post.likes:0,
        comments:Number.isFinite(post.comments)?post.comments:0,
        shares:Number.isFinite(post.shares)?post.shares:0,
        hasEngage:Number.isFinite(post.likes)||Number.isFinite(post.comments)||Number.isFinite(post.shares)
      });
    }
  }
  entries.sort((a,b)=>(b.pub||0)-(a.pub||0)||(b.views-a.views));
  const groups=[];
  for(const entry of entries){
    let bestGroup=null,bestScore=0;
    for(const g of groups){
      if(g.byPlatform.has(entry.platform))continue;
      let score=0;
      for(const member of g.byPlatform.values()){
        const s=releaseMatch(entry,member);
        if(s>score)score=s;
      }
      if(score>bestScore){bestScore=score;bestGroup=g}
    }
    if(bestGroup){
      bestGroup.byPlatform.set(entry.platform,entry);
      if(entry.pub&&(!bestGroup.pub||entry.pub<bestGroup.pub))bestGroup.pub=entry.pub;
    }else{
      groups.push({byPlatform:new Map([[entry.platform,entry]]),pub:entry.pub});
    }
  }
  return groups.map(g=>{
    const items=[...g.byPlatform.values()].sort((a,b)=>b.views-a.views);
    const totalViews=items.reduce((s,x)=>s+x.views,0);
    const totalEngage=items.reduce((s,x)=>s+x.likes+x.comments+x.shares,0);
    const anyEngage=items.some(x=>x.hasEngage);
    const er=totalViews>0&&anyEngage?Math.round(totalEngage/totalViews*1000)/10:null;
    const coverEntry=items.find(x=>x.post.cover||x.post.localPreview)||items[0];
    const bestTitle=items.find(x=>x.title&&!/^Публикация \d+$/.test(x.title))?.title||items[0].title;
    return {
      items,
      count:items.length,
      pub:g.pub,
      totalViews,
      er,
      maxViews:Math.max(...items.map(x=>x.views),1),
      coverEntry,
      title:bestTitle
    };
  });
}
let releaseSort='new',releaseOnlyCross=false;
function releasesView(){
  const all=buildReleases(data.own);
  if(!all.length){
    el(content,'p','Публикаций пока нет — как только появятся свежие замеры, выпуски сгруппируются автоматически.','caption');
    return;
  }
  const controls=el(content,'div',null,'tools release-tools');
  const sortWrap=el(controls,'div',null,'release-sorts');
  const listWrap=el(content,'div',null,'release-list');
  const sorts=[['new','Новые'],['views','Просмотры'],['er','Лучший ER']];
  const sortBtns=sorts.map(([id,label])=>button(sortWrap,label,()=>{releaseSort=id;draw()},releaseSort===id));
  const crossBtn=button(controls,'Только 2+ площадки',()=>{releaseOnlyCross=!releaseOnlyCross;draw()},releaseOnlyCross);
  function draw(){
    sortBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(sorts[i][0]===releaseSort)));
    crossBtn.setAttribute('aria-pressed',String(releaseOnlyCross));
    listWrap.replaceChildren();
    let list=releaseOnlyCross?all.filter(r=>r.count>=2):[...all];
    if(releaseSort==='views')list.sort((a,b)=>b.totalViews-a.totalViews);
    else if(releaseSort==='er')list.sort((a,b)=>(b.er??-1)-(a.er??-1)||b.totalViews-a.totalViews);
    else list.sort((a,b)=>(b.pub||0)-(a.pub||0)||b.totalViews-a.totalViews);
    if(!list.length){
      el(listWrap,'p','Пока нет выпусков, найденных сразу на 2 и более площадках. Попробуй отключить фильтр.','caption');
      return;
    }
    moreList(listWrap,list,12,(root,rel)=>{
      const card=el(root,'article',null,'release-card');
      const head=el(card,'div',null,'release-head');
      cover(head,rel.coverEntry.post,rel.coverEntry.platform);
      const copy=el(head,'div',null,'release-copy');
      el(copy,'h3',readable(rel.title));
      const meta=el(copy,'div',null,'release-meta');
      if(rel.pub)el(meta,'span',stamp(rel.pub)+' МСК','caption');
      el(meta,'span',rel.count+' / 5 площадок','release-pill');
      if(rel.er!=null)el(meta,'span','ER '+format(rel.er)+'%','release-pill er');
      const sum=el(head,'div',null,'release-total');
      el(sum,'strong',format(rel.totalViews));
      el(sum,'small','просмотров');
      const rowsWrap=el(card,'div',null,'release-platforms');
      rel.items.forEach((item,idx)=>{
        const row=el(rowsWrap,'div',null,'release-plat-row'+(idx===0&&rel.count>1&&item.views>0?' is-leader':''));
        const name=el(row,'div',null,'release-plat-name');
        const icon=el(name,'img');icon.src=item.platform+'.svg';icon.alt='';
        const label=labels[item.platform]||item.platform;
        if(item.post.url&&/^https:\/\//.test(item.post.url)){
          const a=el(name,'a',label);
          a.href=item.post.url;a.target='_blank';a.rel='noopener noreferrer';
        }else el(name,'span',label);
        if(idx===0&&rel.count>1&&item.views>0)el(name,'b','Лидер','leader-badge');
        const bar=el(row,'progress');
        bar.max=rel.maxViews;bar.value=item.views;
        bar.setAttribute('aria-label',label+' просмотры');
        el(row,'strong',format(item.views));
      });
    });
  }
  draw();
}
