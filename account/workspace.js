'use strict';
let panes={},taskSeed=null;
const draftScripts=new Map();

const scriptKey=project=>'revaro.owner.script.v1.'+project;
function restoreScript(project){
  if(!draftScripts.has(project)){
    try{
      const saved=JSON.parse(sessionStorage.getItem(scriptKey(project)));
      if(typeof saved?.title==='string'&&typeof saved.body==='string')draftScripts.set(project,saved);
    }catch{}
  }
  return draftScripts.get(project);
}
function clearScripts(){
  for(const key of ['cars','ai']){
    try{sessionStorage.removeItem(scriptKey(key))}catch{}
  }
}
function navigate(name,pane){
  pushView=null;pushSerial++;
  active=name;
  if(pane)panes[name]=pane;
  window.scrollTo(0,0);
  render();
}
function subnav(entries,unread=0){
  const bar=el(content,'div',null,'subnav');
  bar.setAttribute('role','group');
  bar.setAttribute('aria-label',active);
  const current=Object.hasOwn(entries,panes[active])?panes[active]:Object.keys(entries)[0];
  const shortSub={'Уведомления':'События'};
  for(const name of Object.keys(entries)){
    const tab=button(bar,null,()=>navigate(active,name),current===name);
    tab.setAttribute('aria-label',name);
    if(shortSub[name]){
      el(tab,'span',name,'wide-sub');
      el(tab,'span',shortSub[name],'short-sub');
    }else el(tab,'span',name);
    if(name==='Уведомления'&&unread)el(tab,'b',unread>99?'99+':unread,'unread');
  }
  entries[current]();
}
function prepareTask(kind,text){
  taskSeed={kind,text};
  navigate('AI-агенты','Чаты и задания');
}
function newScript(title,body){
  const existing=restoreScript(channel);
  if(existing&&(existing.title||existing.body)&&!confirm('Заменить текущий черновик сценария выбранной темой?'))return;
  draftScripts.set(channel,{title,body});
  navigate('Производство','Сценарий');
}
function scriptEditor(){
  const script=restoreScript(channel)||{title:'',body:''};
  draftScripts.set(channel,script);
  const box=el(content,'article',null,'script-editor');
  el(box,'small',channel==='ai'?'REVARO AI':'REVARO Авто');
  el(box,'h2','Черновик ролика');
  const title=el(el(box,'label','Тема'),'input');
  title.placeholder='О чём будет ролик?';
  title.value=script.title;
  const body=el(el(box,'label','Сценарий и кадры'),'textarea');
  body.placeholder='С чего начнём? Что покажем в кадре? Чем закончим?';
  body.value=script.body;
  const hint=el(box,'p',null,'caption');
  const bar=el(box,'div',null,'tools');
  const text=()=>[title.value.trim(),body.value.trim()].filter(Boolean).join('\n\n');
  const send=button(bar,'Обсудить с агентом',()=>prepareTask('story',text()));
  const save=button(bar,'Скачать текст',()=>{
    const a=el(box,'a');
    a.download='REVARO-'+channel+'.txt';
    a.href=URL.createObjectURL(new Blob([text()],{type:'text/plain;charset=utf-8'}));
    a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  });
  const update=()=>{
    script.title=title.value;script.body=body.value;
    save.disabled=!text();send.disabled=!text()||text().length>650;
    try{
      if(text())sessionStorage.setItem(scriptKey(channel),JSON.stringify(script));
      else sessionStorage.removeItem(scriptKey(channel));
      hint.textContent=text()?'Сохранено в этой вкладке до выхода или её закрытия.':'Черновик сохраняется при вводе.';
    }catch{hint.textContent='Автосохранение недоступно. Скачай текст перед перезагрузкой.'}
    if(text().length>650)hint.textContent+=' Для отправки агенту сократи текст до 650 символов.';
  };
  title.oninput=body.oninput=update;update();
  button(box,'Выбрать тему из подборки',()=>navigate('Идеи и тренды','Подборка')).className='chart-link';
}
function rankedPosts(){
  const posts=[];
  for(const [network,platform] of Object.entries(data.own)){
    for(const post of platform.items){
      const samples=seriesOfAll(post.hist);
      const end=samples.at(-1);
      const start=end&&samples.find(x=>Date.parse(end.t)-Date.parse(x.t)<=7*dayMs);
      const gain=start&&start!==end?end.views-start.views:null;
      if(post.title&&Number.isFinite(post.views))posts.push({network,post,gain,start,end});
    }
  }
  return posts.sort((a,b)=>(b.gain??-Infinity)-(a.gain??-Infinity)||b.post.views-a.post.views);
}
function seriesOfAll(hist){
  return hist.filter(x=>Number.isFinite(x.views)&&Number.isFinite(Date.parse(x.t))).sort((a,b)=>Date.parse(a.t)-Date.parse(b.t));
}
function proof(row){
  return labels[row.network]+' · '+(row.gain==null?format(row.post.views)+' просмотров':
    signed(row.gain)+' просмотров · '+stamp(Date.parse(row.start.t))+' – '+stamp(Date.parse(row.end.t)));
}
function signals(){
  el(content,'p','Публикации по приросту просмотров за последние семь дней до последнего замера. Без истории показано общее число просмотров.');
  const posts=rankedPosts();
  if(!posts.length)return el(content,'p','Для сравнения пока нет публикаций с просмотрами.');
  moreList(content,posts,6,(root,row)=>{
    const card=el(root,'article');
    el(card,'small',proof(row));el(card,'h3',readable(row.post.title));
    if(row.post.url){const a=el(card,'a','Открыть публикацию');a.href=row.post.url;a.target='_blank';a.rel='noopener noreferrer'}
  });
}
function recommendations(){
  const picks=[];
  if(channel==='cars'){
    const refs=new Map();
    for(const c of data.channels||[])for(const v of c.items||[]){
      if(c.median>0&&Number.isFinite(v.views))refs.set(v.id,{ratio:v.views/c.median,name:c.name});
    }
    const ideas=(data.ideas||[]).map(i=>({...i,match:refs.get(i.ref)}))
      .sort((a,b)=>(b.match?.ratio||0)-(a.match?.ratio||0));
    for(const i of ideas.slice(0,5)){
      const why=i.match?i.match.name+' · просмотры примера составили '+format(i.match.ratio)+'× от медианы канала':'Из банка тем · '+readable(i.cat);
      picks.push({title:i.title,why,body:[i.test,i.fact&&'Проверить — '+i.fact].filter(Boolean).join('\n'),ref:i.ref});
    }
  }
  const seen=new Set(),sources=[];
  for(const r of rankedPosts()){
    const topic=cleanText(r.post.title).split('\n')[0].slice(0,105);
    if(!topic||seen.has(topic.toLowerCase()))continue;
    seen.add(topic.toLowerCase());
    sources.push({topic,why:proof(r),url:r.post.url});
  }
  const angles=[
    ['Новый пример','Повторить приём на другой задаче. Сначала показать результат, потом объяснить, что изменилось.'],
    ['Частая ошибка','Начать с неудачной попытки. Найти причину, исправить её и показать разницу.'],
    ['Два способа','Решить одну задачу двумя способами. Сравнить время и результат.'],
    ['За кадром','Показать весь путь от исходника до результата. Выделить ключевой шаг.'],
    ['Проверка на скорость','Поставить таймер на минуту. Показать, что получилось и что осталось доделать.']
  ];
  for(let i=0;sources.length&&picks.length<5;i++){
    const source=sources[i%sources.length];
    const [angle,body]=angles[i];
    picks.push({...source,title:angle+' · '+source.topic,body});
  }
  const head=el(content,'div',null,'pitch-head');
  el(head,'h2',picks.length?'Что снять дальше':'Новая подборка');
  el(head,'p',channel==='cars'&&data.ideas?.length?'Выше темы, чей пример набрал больше просмотров относительно медианы своего канала.':'Варианты продолжения твоих публикаций по приросту просмотров. Если замер один, учитываем общее число просмотров.');
  const prompt='Предложи пять разных тем для коротких роликов. Для каждой дай первый кадр, причину выбора и что проверить. Не выдавай гипотезы за факты.\n';
  const context=picks.map(i=>i.title.slice(0,48)+' · '+i.why.slice(0,42)).join('\n');
  button(head,'Разобрать с агентом',()=>prepareTask('brief',(prompt+context).slice(0,650)));
  if(!picks.length)return el(content,'p','Пока нет данных для подбора. Можно предложить свою тему агенту.');
  const grid=el(content,'div',null,'pitches');
  picks.forEach((item,i)=>{
    const card=el(grid,'article');
    el(card,'small','0'+(i+1)+'   /   '+item.why);
    el(card,'h3',readable(item.title));
    el(card,'p',item.body);
    const bar=el(card,'div',null,'tools');
    button(bar,'В сценарий',()=>newScript(item.title,item.body));
    if(item.ref)videoLink(bar,item.ref,'Пример');
    if(item.url){const a=el(bar,'a','Публикация');a.href=item.url;a.target='_blank';a.rel='noopener noreferrer'}
  });
}

function discussMetrics(platform){
  const summary=platform.timeline.at(-1);
  const recent=platform.items.filter(p=>Number.isFinite(p.views)).sort((a,b)=>b.views-a.views).slice(0,5);
  const facts=recent.map(p=>cleanText(p.title).slice(0,44)+' · '+format(p.views)+' просмотров');
  const prompt=['Разбери показатели '+labels[selected]+' на '+when(platform.at)+'. Дай три рекомендации. Учитывай неполноту выборки.',
    'Подписчики · '+numberText(summary?.subs),'Просмотры канала · '+numberText(summary?.views),...facts];
  prepareTask('brief',prompt.join('\n').slice(0,650));
}
