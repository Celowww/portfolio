'use strict';
const base = 'https://yzmmgttnmxmwmgezhmwl.supabase.co/';
const apikey = 'sb_publishable_r7W_TTnkfHTghoEUozq3Bw_uHYTqUry';
const $ = id => document.getElementById(id);
const login = $('login');
const content = $('content');
const labels = {youtube:'YouTube', instagram:'Instagram', threads:'Threads', tiktok:'TikTok', telegram:'Telegram'};
const format = value => value == null ? '—' : Number(value).toLocaleString('ru-RU',{maximumFractionDigits:1});
const date = value => value ? new Date(value).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'}) : '—';
const notes = new Map();
const pair = [null,null];
let channel='cars', channels, scene;
const views=new Map();
function tabTitle(section){
  document.title='REVARO '+(channel==='ai'?'AI':'CARS')+' · '+section;
}
function setChannel(next){
  if(channel===next)return;
  pushView=null;
  if(data){
    views.set(channel,{active,panes,selected,days,postOrder,postPeriod,comparisonKey,pair:[...pair]});
    const state=views.get(next);
    panes=state?.panes||{};
    active=active==='API и токены'?active:state?.active||'Главная';
    selected=state?.selected||'youtube';
    days=state?.days??'today';
    postOrder=state?.postOrder||'views';
    postPeriod=state?.postPeriod||'0';
    comparisonKey=state?.comparisonKey||'views';
    pair.splice(0,2,...(state?.pair||[null,null]));
  }
  channel=next;
  taskSeed=null;
  const ai=channel==='ai';
  document.body.dataset.channel=channel;
  document.querySelector('link[rel=icon]').href=ai?'ai-tab.png?v=2':'auto-tab.png?v=2';
  if(!data)tabTitle('Вход');
  $('channelTitle').textContent=ai?'AI':'Авто';
  $('features').textContent=ai?'Аналитика, идеи и сценарии':'Аналитика, идеи и производство';
  for(const tab of $('channels').children)tab.setAttribute('aria-pressed',String(tab.dataset.key===channel));
  readKey='revaro.owner.activity.v1'+(ai?'.ai':'');
  readAt=0;
  try{readAt=Number(localStorage.getItem(readKey))||0}catch{}
  if(data){
    data=channels[channel];
    window.scrollTo(0,0);
    render();
  }
}
for(const tab of $('channels').children)tab.onclick=()=>setChannel(tab.dataset.key);

let token, data, expiry, selected = 'youtube', active = 'Главная', selectedReport, selectedPlan;
let generation=0, expiresAt=0;
const standalone=window.top===window.self;
login.hidden=$('entry').hidden=!standalone;
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return;
  if(token&&Date.now()>=expiresAt-60000)renewSession();
  else if(!token&&standalone&&savedRefresh()&&!renewing&&!entering)enter(true);
});

function el(parent, tag, text, cls) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (cls) node.className = cls;
  parent.append(node);
  return node;
}
function button(parent, text, action, pressed) {
  const node = el(parent,'button',text);
  node.onclick = action;
  if (pressed != null) node.setAttribute('aria-pressed',String(pressed));
  return node;
}
function select(items, value, change) {
  const control = el(content,'select');
  for (const [id,label] of items) el(control,'option',label).value = id;
  control.value = value;
  control.onchange = () => change(control.value);
}
function details(label,parent=content) {
  const box = el(parent,'details');
  el(box,'summary',label);
  return box;
}
function stats(parent, values) {
  const grid = el(parent,'div',null,'stats');
  for (const [name,value] of Object.entries(values)) {
    const card = el(grid,'div',null,'stat');
    el(card,'span',name);
    el(card,'strong',value==null?'Нет данных':format(value));
  }
}
async function request(path, method='GET', body, retried=false) {
  const headers = {apikey, 'Content-Type':'application/json'};
  if (token) headers.Authorization = 'Bearer '+token;
  const isWrite = path.startsWith('rest/') && !path.startsWith('rest/v1/rpc/') && body;
  if (isWrite) headers.Prefer = 'resolution=merge-duplicates,return=minimal';
  const epoch=generation;
  const response = await fetch(base+path, {
    method, headers, body:JSON.stringify(body), cache:'no-store', credentials:'omit', redirect:'error',
    signal:AbortSignal.timeout(25000)
  });
  if (!response.ok) {
    if ([401,403].includes(response.status) && token && epoch===generation){
      if(!retried && !path.startsWith('auth/') && savedRefresh()){
        let rotated=null,netErr=false;
        try{rotated=await rotate(epoch)}catch{if(savedRefresh())netErr=true}
        if(epoch===generation && rotated){
          applySession(rotated);
          return request(path,method,body,true);
        }
        if(netErr)throw Error('Не удалось продлить вход. Проверь подключение.');
      }
      if(epoch===generation){
        forgetDevice();closeSession();
        $('error').textContent='Доступ закрыт. Войди снова.';
      }
    }
    throw Error(response.status===429 ? 'Слишком много попыток. Попробуй позже.' : 'Проверь данные для входа и подключение.');
  }
  if (response.status===204 || isWrite) return null;
  return response.json();
}
let sheetEscHandler;
function closeSheet(){
  document.getElementById('moreSheet')?.remove();
  document.querySelectorAll('.sheet-backdrop').forEach(n=>n.remove());
  document.body.classList.remove('sheet-open','modal-open');
  document.querySelector('.m-more')?.setAttribute('aria-expanded','false');
  if(sheetEscHandler){document.removeEventListener('keydown',sheetEscHandler);sheetEscHandler=null}
}
function openMoreSheet(){
  if(document.getElementById('moreSheet')){closeSheet();return}
  closeSheet();
  const backdrop=el(document.body,'div',null,'sheet-backdrop');
  backdrop.onclick=closeSheet;
  const sheet=el(document.body,'div',null,'more-sheet');
  sheet.id='moreSheet';
  sheet.setAttribute('role','dialog');
  sheet.setAttribute('aria-modal','true');
  sheet.setAttribute('aria-label','Другие разделы');
  sheet.tabIndex=-1;
  el(sheet,'div',null,'sheet-grab');
  const head=el(sheet,'div',null,'sheet-head');
  el(head,'b','Ещё');
  const close=button(head,'Готово',closeSheet);
  close.className='sheet-done';
  const items=[
    ['Идеи и тренды','Подборка, конкуренты и темы'],
    ['API и токены','Сбор, лимиты, квоты и доступы']
  ];
  for(const [name,desc] of items){
    const row=button(sheet,null,()=>{closeSheet();navigate(name)},active===name);
    row.className='sheet-row';
    row.append(glyphMobile(name));
    const copy=el(row,'span',null,'sheet-copy');
    el(copy,'b',name);
    el(copy,'small',desc);
  }
  sheetEscHandler=e=>{if(e.key==='Escape')closeSheet()};
  document.addEventListener('keydown',sheetEscHandler);
  document.body.classList.add('sheet-open');
  document.querySelector('.m-more')?.setAttribute('aria-expanded','true');
  sheet.focus({preventScroll:true});
}
function showSkeleton(){
  content.replaceChildren();
  const sk=el(content,'div',null,'skeleton-wrap');
  sk.setAttribute('aria-busy','true');
  el(sk,'div',null,'skeleton-card skeleton-title');
  el(sk,'div',null,'skeleton-card skeleton-banner');
  el(sk,'div',null,'skeleton-card');
  el(sk,'div',null,'skeleton-card');
}
function closeSession() { clearInterval(jobTimer); clearInterval(usageTimer); document.onvisibilitychange=null; clearVideos();
  closeSheet();
  document.body.classList.remove('modal-open');
  clearTimeout(expiry);
  scene?.stop(); scene=null;
  pushView=null;
  channels=token=data=null;
  views.clear();panes={};draftScripts.clear();taskSeed=null;selectedPlan=selectedReport=undefined;
  days='today';postOrder='views';postPeriod='0';comparisonKey='views';
  notes.clear();
  $('tabs').replaceChildren();
  $('sync').textContent = '';
  content.replaceChildren();
  $('workspace').hidden = $('exit').hidden = true;
  document.documentElement.classList.remove('has-session');
  login.reset();
  generation++;
  login.hidden=$('entry').hidden=!standalone;
  const submit=login.querySelector('button');
  submit.disabled=false;
  submit.textContent='Войти';
  $('reload').disabled=false;
  $('sync').title='';
  $('error').textContent='';
  selected='youtube'; active='Главная'; pair.fill(null);
  tabTitle('Вход');
}
$('exit').onclick = () => {
  pushQueue=[];forgetDevice();
  clearScripts();
  request('auth/v1/logout?scope=local','POST').catch(()=>{});
  closeSession();
};
const deviceKey='revaro.owner.refresh.v1';
const cacheKey='revaro.owner.snapshot.v1';
const CACHE_TTL=7*86400000;
let showingCache=false,cacheSavedAt=0;
function savedRefresh(){try{return localStorage.getItem(deviceKey)}catch{return null}}
function clearSnapshotCache(){showingCache=false;cacheSavedAt=0;try{localStorage.removeItem(cacheKey)}catch{}}
function readSnapshotCache(){
  try{
    const raw=localStorage.getItem(cacheKey);
    if(!raw)return null;
    const parsed=JSON.parse(raw);
    if(parsed?.v!==1||!parsed.channels?.cars||!parsed.channels?.ai||!Number.isFinite(parsed.savedAt))return null;
    if(Date.now()-parsed.savedAt>CACHE_TTL)return null;
    return parsed;
  }catch{return null}
}
function writeSnapshotCache(channelsObj){
  if(!savedRefresh()||!channelsObj?.cars||!channelsObj?.ai)return;
  try{
    localStorage.setItem(cacheKey,JSON.stringify({v:1,savedAt:Date.now(),channels:channelsObj}));
  }catch{}
}
function forgetDevice(){try{localStorage.removeItem(deviceKey)}catch{};clearSnapshotCache()}
function rememberDevice(value){
  if(!value)throw Error('Не удалось запомнить вход.');
  localStorage.setItem(deviceKey,value);
}
function applySession(session){
  if(!session?.access_token||!(session.expires_in>0))throw Error('Войди снова.');
  token=session.access_token;
  const duration=Math.min(3600,session.expires_in)*1000;
  expiresAt=Date.now()+duration;
  clearTimeout(expiry);
  expiry=setTimeout(renewSession,Math.max(duration/2,duration-60000));
}
async function rotate(epoch){
  const run=async()=>{
    if(epoch!==generation)return;
    const previous=savedRefresh();
    if(!previous)throw Error('Войди снова.');
    const result=await fetch(base+'auth/v1/token?grant_type=refresh_token',{
      method:'POST',headers:{apikey,'Content-Type':'application/json'},
      body:JSON.stringify({refresh_token:previous}),cache:'no-store',credentials:'omit',
      redirect:'error',signal:AbortSignal.timeout(20000)
    });
    if(savedRefresh()!==previous)return;
    if(!result.ok){
      if([400,401,403].includes(result.status))forgetDevice();
      throw Error('Не удалось восстановить вход. Проверь подключение или войди снова.');
    }
    const session=await result.json();
    if(savedRefresh()!==previous)return;
    rememberDevice(session.refresh_token);
    return session;
  };
  return navigator.locks? navigator.locks.request(deviceKey,run):run();
}
let renewing=false;
async function renewSession(){
  if(!token||renewing)return;
  if(!savedRefresh()){
    if(Date.now()>=expiresAt)closeSession();
    else expiry=setTimeout(renewSession,expiresAt-Date.now());
    return;
  }
  renewing=true;
  const epoch=generation;
  try{
    const session=await rotate(epoch);
    if(epoch!==generation)return;
    applySession(session);
    if(pushQueue.length)openPush();
  }catch{
    if(epoch===generation){
      if(savedRefresh()&&Date.now()<expiresAt)expiry=setTimeout(renewSession,Math.min(15000,expiresAt-Date.now()));
      else {closeSession();$('error').textContent='Не удалось продлить вход. Проверь подключение.'}
    }
  }finally{renewing=false}
}
window.addEventListener('storage',e=>{
  if(e.key===deviceKey&&!e.newValue){pushQueue=[];closeSession()}
});
window.addEventListener('pagehide',()=>{if(!savedRefresh())closeSession()});
window.addEventListener('pageshow',event=>{if(event.persisted&&standalone&&savedRefresh()&&!token&&!entering)enter(true)});
window.addEventListener('online',()=>{if(standalone&&savedRefresh()&&!token&&!renewing&&!entering)enter(true)});
$('remember').defaultChecked=!!navigator.standalone||matchMedia('(display-mode: standalone)').matches;

function rows(list){
  return Array.isArray(list)?list.filter(x=>x&&typeof x==='object'&&!Array.isArray(x)):[];
}
function publicationLink(raw){
  try{
    const url=new URL(raw);
    const hosts=['youtube.com','youtu.be','instagram.com','threads.net','threads.com','t.me','tiktok.com'];
    if(url.protocol==='https:'&&!url.username&&!url.password&&!url.port&&hosts.some(h=>url.hostname===h||url.hostname.endsWith('.'+h)))return url.href;
  }catch{}
  return '';
}
function platforms(source,cycles){
  const own={};
  for(const key of Object.keys(labels)){
    const check=cycles?.[key];
    const row=source?.[key]||(check?.state==='empty'&&Number.isFinite(check.at)?
      {ok:true,at:new Date(check.at*1000).toISOString(),items:[],timeline:[]}:null);
    if(!row||typeof row!=='object'||Array.isArray(row))continue;
    own[key]={...row,timeline:rows(row.timeline),items:rows(row.items).map(p=>({
      ...p,url:publicationLink(p.url),hist:rows(p.hist)
    }))};
    if(key==='youtube' && row.ok!==false && Number.isInteger(row.posts) && row.posts>0){
      const latest=Date.parse(row.at);
      const current=own[key].items.filter(p=>Date.parse(p.at)===latest && Number.isFinite(p.views));
      if(current.length===row.posts){
        for(const post of own[key].items)post.outsidePublicList=Date.parse(post.at)<latest;
      }
    }
  }
  return own;
}
function overlayMetrics(legacy, live){
  const merged={};
  for(const key of Object.keys(labels)){
    const row=live?.[key];
    if(!row||typeof row!=='object')continue;
    const oldItems=new Map(rows(legacy?.[key]?.items).map(p=>[String(p.id),p]));
    merged[key]={...row,items:rows(row.items).map(p=>{
      const old=oldItems.get(String(p.id));
      return {...p,cover:p.cover||old?.cover||null,localPreview:old?.localPreview||p.localPreview,previewAt:old?.previewAt||p.previewAt,insightSamples:old?.insightSamples};
    })};
  }
  return merged;
}
async function refresh(background=false) {
  const current = token,revision=generation;
  const [snapshot, feedback, dbMetrics] = await Promise.all([
    request('storage/v1/object/authenticated/revaro-owner/dashboard.json'),
    request('rest/v1/revaro_feedback?select=item,note&item=not.like.job:*&order=updated.desc&limit=1000'),
    request('rest/v1/rpc/revaro_metrics_snapshot','POST',{p_days:14}).catch(()=>null)
  ]);
  if (!current || token!==current||revision!==generation) return;
  if(Date.now()>=expiresAt)return closeSession();
  if(!snapshot||typeof snapshot!=='object'||Array.isArray(snapshot))throw Error('Не удалось прочитать данные.');
  if(background&&!canPollMetrics())return;
  const {aiOwn,cloudStudio,battle,tokenHealth,cycles,lastManual,metricLimits,macLedger,aiHourly,telegramOfficial,...cars}=snapshot;
  const useDb=Boolean(dbMetrics && dbMetrics.source==='supabase' && Object.keys(dbMetrics.own||{}).length);
  const carsOwn=useDb?overlayMetrics(cars.own,dbMetrics.own):cars.own;
  const aiSource=useDb?overlayMetrics(aiOwn,dbMetrics.aiOwn):aiOwn;
  const effCycles=useDb?dbMetrics.cycles:cycles;
  const effLimits=useDb?dbMetrics.limits:metricLimits;
  const carsUpdated=useDb?(dbMetrics.updated||cars.updated):cars.updated;
  const aiUpdated=useDb?(dbMetrics.aiUpdated||Object.values(aiSource||{}).map(p=>p?.at).filter(Boolean).sort().at(-1)):Object.values(aiOwn||{}).map(p=>p?.at).filter(Boolean).sort().at(-1);
  if(background && JSON.stringify(data.traffic)===JSON.stringify(snapshot.traffic) && data.resourceUsage?.at===snapshot.resourceUsage?.at && !metricsAged() && data.updated===(channel==='cars'?carsUpdated:aiUpdated)
      && JSON.stringify(data.cycles)===JSON.stringify(effCycles?.[channel]) && data.lastManual===lastManual
      && notes.get('metrics:both')===feedback.find(r=>r.item==='metrics:both')?.note)return;
  const ai=platforms(aiSource,effCycles?.ai);
  const cloudSamplesFor=(src,fallback)=>useDb?Object.fromEntries(Object.entries(src||{}).map(([k,v])=>[k,v?.at]).filter(([,v])=>v)):fallback;
  const sbHourly=useDb?{at:dbMetrics.at,failed:Object.entries(effCycles?.cars||{}).filter(([,v])=>v?.state==='error').map(([k])=>k)}:cars.hourly;
  const sbAiHourly=useDb?{at:dbMetrics.at,failed:Object.entries(effCycles?.ai||{}).filter(([,v])=>v?.state==='error').map(([k])=>k)}:aiHourly;
  channels={
    cars:{...cars,metricsSource:useDb?'supabase':'legacy',hourly:sbHourly,updated:carsUpdated,cloudSamples:cloudSamplesFor(carsOwn,snapshot.cloudSamples?.cars),limits:effLimits?.cars,telegramOfficial,cycles:effCycles?.cars,lastManual,health:tokenHealth?.revaro,own:platforms(carsOwn,effCycles?.cars)},
    ai:{traffic:snapshot.traffic,voiceQuota:snapshot.voiceQuota,providerReport:snapshot.providerReport,resourceUsage:snapshot.resourceUsage,metricsSource:useDb?'supabase':'legacy',cloudSamples:cloudSamplesFor(aiSource,snapshot.cloudSamples?.ai),limits:effLimits?.ai,hourly:sbAiHourly,telegramOfficial,cycles:effCycles?.ai,lastManual,health:tokenHealth?.['revaro-ai'],own:ai,models:snapshot.models,usage:snapshot.usage,updated:aiUpdated}
  };
  showingCache=false;cacheSavedAt=0;
  document.getElementById('cacheBanner')?.remove();
  writeSnapshotCache(channels);
  data=channels[channel];
  for(const project of Object.keys(channels))restoreScript(project);
  notes.clear();
  for (const row of feedback) notes.set(row.item,row.note);
  render();
}
login.onsubmit=event=>{event.preventDefault();enter(false)};
let entering=false;
async function enter(restoring){
  const submit = login.querySelector('button');
  if(!standalone||token||entering||(!restoring&&submit.disabled))return;
  entering=true;
  const epoch=++generation;
  if(restoring){
    document.documentElement.classList.add('has-session');
    login.hidden = $('entry').hidden = true;
    $('workspace').hidden = $('exit').hidden = false;
    $('reload').disabled = true;
    $('error').textContent = '';
    const cached=readSnapshotCache();
    if(cached){
      channels=cached.channels;
      data=channels[channel];
      showingCache=true;
      cacheSavedAt=cached.savedAt;
      render();
      $('sync').textContent='Из кэша · '+sampleTime(cacheSavedAt)+' МСК · обновляем…';
    }else{
      $('sync').textContent = '';
      showSkeleton();
    }
  }else{
    submit.disabled = true;
    submit.textContent = 'Входим…';
    $('error').textContent = '';
  }
  try {
    const session = restoring?await rotate(epoch):await request('auth/v1/token?grant_type=password','POST',{
      email:$('email').value.trim(), password:$('password').value
    });
    if(epoch!==generation)return;
    applySession(session);
    $('password').value='';
    await refresh();
    if (!data||epoch!==generation) return;
    if(!restoring){
      if($('remember').checked){
        rememberDevice(session.refresh_token);
        document.documentElement.classList.add('has-session');
      }else{
        forgetDevice();
        document.documentElement.classList.remove('has-session');
      }
    }
    login.hidden = $('entry').hidden = true;
    $('workspace').hidden = $('exit').hidden = false;
    $('reload').disabled = false;
    animateAI();
    if(pushQueue.length)openPush();
    $('error').textContent = '';
  } catch (error) {
    if(epoch!==generation)return;
    if(restoring && savedRefresh()){
      token=null;
      document.documentElement.classList.add('has-session');
      login.hidden = $('entry').hidden = true;
      $('workspace').hidden = $('exit').hidden = false;
      $('reload').disabled = false;
      if(showingCache && data){
        $('sync').textContent='Нет связи · кэш от '+sampleTime(cacheSavedAt)+' МСК';
        document.getElementById('cacheBanner')?.remove();
        const banner=document.createElement('div');
        banner.id='cacheBanner';
        banner.className='cache-banner';
        el(banner,'span','Показаны сохранённые данные. Нет подключения для обновления.');
        button(banner,'Повторить',()=>enter(true)).className='primary';
        content.prepend(banner);
        return;
      }
      $('sync').textContent = 'Нет связи';
      content.replaceChildren();
      const box=el(content,'article',null,'reconnect-card');
      el(box,'h2','Не удалось открыть кабинет');
      el(box,'p',error instanceof TypeError ? 'Проверь интернет и попробуй ещё раз.' : error.message);
      button(box,'Повторить',()=>enter(true)).className='primary';
      return;
    }
    closeSession();
    $('error').textContent = error instanceof TypeError ? 'Сервис недоступен. Проверь подключение.' : error.message;
  } finally {
    entering=false;
    if(epoch===generation){$('password').value = '';submit.disabled=false;submit.textContent='Войти';}
  }
};
$('reload').onclick = async () => {
  if(!token){
    if(standalone&&savedRefresh()&&!entering)return enter(true);
    return;
  }
  const epoch=generation;
  $('reload').disabled = true;
  $('sync').textContent='Обновляем данные…';
  try { await refresh(); } catch { if(epoch===generation)$('sync').textContent = 'Не удалось обновить данные'; }
  finally { $('reload').disabled = false; }
};

function note(box,item) {
  const label = el(box,'label','Замечание для агента');
  const field = el(label,'textarea');
  field.value = notes.get(item) || '';
  field.maxLength = 1000;
  const save = button(box,'Сохранить',async () => {
    save.disabled = true;
    field.disabled = true;
    const value = field.value.trim();
    try {
      await request('rest/v1/revaro_feedback','POST',{item,note:value,updated:new Date().toISOString()});
      notes.set(item,value);
      save.textContent = 'Сохранено';
    } catch { save.textContent = 'Повторить сохранение'; }
    finally { save.disabled = false; field.disabled = false; }
  });
  field.oninput = () => { save.textContent='Сохранить'; };
}
let postOrder='views', postPeriod='0';
function sortedPosts(items,now=Date.now()){
  const time=p=>Date.parse(p.published_at);
  const score=p=>postOrder==='new'||postOrder==='old'?time(p):p[postOrder];
  return items.filter(p=>postPeriod==='0'||(time(p)>=now-Number(postPeriod)*86400000&&time(p)<=now))
    .sort((a,b)=>{
      const x=score(a),y=score(b);
      if(!Number.isFinite(x)||!Number.isFinite(y))return Number.isFinite(y)-Number.isFinite(x);
      return (postOrder==='old'?x-y:y-x)||(time(b)-time(a))||0;
    });
}
function profileBanner(){
  const [compact,dotted]=channel==='ai'?['revaroai','revaro.ai']:['revarocars','revaro.cars'];
  const profiles={
    youtube:['https://www.youtube.com/@',compact],
    instagram:['https://www.instagram.com/',dotted],
    telegram:['https://t.me/',compact],
    tiktok:['https://www.tiktok.com/@',dotted],
    threads:['https://www.threads.com/@',dotted]
  };
  const [baseUrl,name]=profiles[selected];
  const banner=el(content,'a',null,'profile-banner '+selected);
  banner.href=baseUrl+name;
  banner.target='_blank';
  banner.rel='noopener noreferrer';
  banner.setAttribute('aria-label','Открыть '+labels[selected]+' · @'+name+' в новой вкладке');
  const portrait=el(banner,'span',null,'portrait');
  const avatar=el(portrait,'img');
  avatar.src=channel==='ai'?'ai.jpg':'auto.jpg';
  avatar.alt='';
  const badge=el(portrait,'img',null,'network-icon');
  badge.src=selected+'.svg';
  badge.alt='';
  const copy=el(banner,'span',null,'profile-copy');
  el(copy,'b',channel==='ai'?'REVARO AI':'REVARO Cars');
  el(copy,'span','@'+name,'account-handle');
  const open=el(banner,'span',null,'profile-open');
  el(open,'span','Профиль');

}
const expandedReports=new Set();
function reportPanel(title,draw){
  const key=channel+active+title;
  const panel=details(title);
  panel.className='report-fold';
  panel.open=expandedReports.has(key);
  panel.ontoggle=()=>panel.open?expandedReports.add(key):expandedReports.delete(key);
  draw();
  const report=panel.nextElementSibling;
  if(report){
    panel.append(report);
    const faults=report.querySelectorAll('.cycle-state.bad').length;
    if(faults)el(panel.firstChild,'span','Ошибки · '+faults,'down');
  }
}
function overview() {
  const bar=el(content,'div',null,'tools platforms');
  bar.role='group';
  bar.setAttribute('aria-label','Площадка');
  for(const [id,label] of Object.entries(labels)){
    if(!data.own[id])continue;
    const tab=button(bar,null,()=>{
      pushView=null;selected=id;render();
      content.querySelector('.platforms [aria-pressed=true]')?.focus({preventScroll:true});
    },selected===id);
    tab.setAttribute('aria-label',label);
    const icon=el(tab,'img');
    icon.src=id+'.svg';icon.alt='';
    el(tab,'span',label);
  }
  const reports=()=>{
    if(active==='Главная')reportPanel('Сводка за сутки',drawInsights);
    reportPanel('Состояние сбора',drawCycles);
  };
  if(!data.own[selected])selected=Object.keys(labels).find(k=>data.own[k])||'youtube';
  const platform = data.own[selected];
  if(!platform){bar.remove();reports();return el(content,'p','Публикаций пока нет. Они появятся после первого сбора.')}
  profileBanner();
  if(!platform.items.length && data.cycles?.[selected]?.state==='empty'){
    reports();
    el(content,'p','Проверено '+sampleTime(Date.parse(platform.at))+' МСК. Площадка не вернула доступных публикаций.','caption');
    return;
  }
  if(active==='Аналитика'&&channel==='ai'&&selected==='youtube')el(content,'p','Счётчик YouTube включает историю канала до запуска REVARO AI. В списке только публичные видео.','caption');
  if(selected==='telegram'&&subscriberOnly())el(content,'p','Обновляются только подписчики. У публикаций сохранены предыдущие просмотры.','caption');
  else if(platform.feedOk===false)el(content,'p','Telegram не вернул свежие публикации.','down');
  trends(platform);
  reports();

  const freshness=el(content,'p','Последний замер · '+when(platform.at),'caption freshness-note');
  if(data.hourly?.failed?.includes(selected)){
    el(content,'p','Облачный сбор для '+labels[selected]+' не удался. Показан последний доступный замер.','down');
  }else if(data.metricsSource==='supabase'){
    freshness.textContent+=' · Supabase (каждые 15 мин)';
  }else if(data.hourly?.at){
    freshness.textContent+=' · Облако '+when(data.hourly.at);
  }
  if(Date.now()-Date.parse(data.metricsSource==='supabase'?data.updated:data.hourly?.at)>3*3600000)
    el(content,'p',data.metricsSource==='supabase'?'Последний облачный сбор Supabase · '+when(data.updated)+'. Проверь расписание pg_cron.':'Последний облачный сбор · '+when(data.hourly.at)+'. Проверь расписание GitHub Actions.','down');
  if(active==='Аналитика'){
    button(content,'Обсудить показатели с агентом',()=>discussMetrics(platform)).className='chart-link';
    return;
  }
  const heading=el(content,'h2');
  const filterFold=el(content,'details',null,'filter-fold');
  filterFold.open=!matchMedia('(max-width: 767.98px)').matches;
  const filterSummary=el(filterFold,'summary','Поиск и фильтры');
  const filterBadge=el(filterSummary,'span',null,'filter-badge');
  const query=searchField(filterFold,'Найти публикацию');
  const filters=el(filterFold,'div',null,'post-filters');
  const periodLabels={'0':'За всё время','1':'За 24 часа','7':'За 7 дней','30':'За 30 дней','90':'За 90 дней'};
  const orderLabels={new:'Сначала новые',old:'Сначала старые',views:'Больше просмотров',likes:'Больше лайков',comments:'Больше комментариев'};
  const syncFilterBadge=()=>{
    const activeFilters=[];
    if(query.value.trim())activeFilters.push('«'+query.value.trim().slice(0,16)+'»');
    if(postPeriod!=='0')activeFilters.push(periodLabels[postPeriod]);
    if(postOrder!=='views')activeFilters.push(orderLabels[postOrder]);
    filterBadge.textContent=activeFilters.join(' · ');
    filterBadge.hidden=!activeFilters.length;
  };
  query.oninput=()=>{syncFilterBadge();drawPosts()};
  function filter(title,options,value,change){
    const select=el(el(filters,'label',title),'select');
    for(const [id,label] of options)el(select,'option',label).value=id;
    select.value=value;
    select.onchange=()=>{change(select.value);syncFilterBadge();drawPosts()};
  }
  filter('Дата выхода',Object.entries(periodLabels),postPeriod,v=>postPeriod=v);
  filter('Сортировка',Object.entries(orderLabels),postOrder,v=>postOrder=v);
  syncFilterBadge();
  const list=el(content,'div',null,'post-list');
  function drawPosts(){
    const posts=sortedPosts(platform.items).filter(p=>findText(query.value,p.title,p.id));
    list.replaceChildren();
    heading.textContent='Публикации · '+posts.length;
    if(postPeriod!=='0'&&platform.items.some(p=>!Number.isFinite(Date.parse(p.published_at))))
      el(list,'p','Публикации без даты видны за всё время.');
    if(!posts.length)el(list,'p',!platform.items.length?'Для этой площадки нет данных по публикациям.':'По этим условиям ничего не найдено.');
    moreList(list,posts,6,(root,post)=>{
      const box=details('',root),head=box.querySelector('summary');
      cover(head,post,selected);
      const body=el(head,'span',null,'post-copy');
      el(body,'b',readable(post.title),'post-name');
      el(body,'span','Просмотры · '+numberText(post.views),'post-total');
      const change=changeOf(seriesOf(post.hist||[],'views'));
      if(change)el(body,'span',change.diff?signed(change.diff)+' за период':'Без изменений',direction(change.diff));
      else el(body,'span','Мало замеров за период','flat');
      const fresh=freshnessState(selected,post);
      if(fresh!=='Обновлено')el(body,'span',fresh+' · '+sampleTime(Date.parse(post.at))+' МСК','sample-label late');
      el(head,'span','⌄','chevron');
      el(box,'p','Дата выхода · '+when(post.published_at),'caption');
      el(box,'p','Замер · '+when(post.at),'caption');
      if(change)el(box,'p',change.range+' · '+format(change.start.y)+' → '+format(change.end.y));
      box.ontoggle=()=>{if(box.open&&!box.querySelector('.plot'))postChart(box,post)};
      stats(box,{'Отметки нравится':post.likes,'Комментарии':post.comments,'Пересылки':post.shares,'Сохранения':post.saves,'Средний просмотр, с':post.avd_sec,'Просмотрено, %':post.avp_pct});
      if (/^https:\/\//.test(post.url)) {const link=el(box,'a','Открыть публикацию');link.href=post.url;link.target='_blank';link.rel='noopener noreferrer'}
    });
  }
  drawPosts();
}
function projectName(title) {
  return cleanText(title).replace(/^Shot list:\s*/i,'').replace(/\s*\(v\d+ .+$/,'');
}
function director() {
  const plans = data.plans||[];
  const reports = data.reports||[];
  const bar = el(content,'div',null,'tools');
  const showReports = selectedPlan === null || !plans.length;
  button(bar,'Сцены ролика',()=>{selectedPlan=plans[0]?.id;render()},!showReports);
  button(bar,'Проверки ИИ',()=>{selectedPlan=null;render()},showReports);
  if(!plans.length&&!reports.length)return el(content,'p','Пока нет планов и проверок. Они появятся после синхронизации с Mac.');
  if(!showReports)el(content,'p','Открой сцену, чтобы оставить замечание. Агент получит его при синхронизации с Mac.');
  if (showReports) {
    const report = reports.find(r=>r.id===selectedReport) || reports[0];
    if (!report) return el(content,'p','Проверок пока нет.');
    const modes = {review:'Монтаж',asset:'Исходник',plan:'Сценарий',reference:'Пример'};
    el(content,'h3','Что проверяли');
    select(reports.map(r=>[r.id,modes[r.mode]+' · '+projectName(r.title)+(r.mode==='asset'?' · '+(r.rows[0]?.['В кадре']||'').slice(0,55):'')]),report.id,id=>{selectedReport=id;render()});
    el(content,'p',projectName(report.title));
    report.rows.forEach((row,i)=>{
      const box = details((i+1)+'. '+(row.end ? row.start+'–'+row.end+' с · ':'')+(row['Вердикт']||row['Проблема']||row['Задача']||row['Реплика']||'Разбор'));
      for (const [key,value] of Object.entries(row)) {
        if (typeof value !== 'string'||!value) continue;
        el(box,'h3',key);
        el(box,'p',cleanText(value));
      }
      note(box,'report:'+report.id+':'+i);
    });
  } else {
    const plan = plans.find(p=>p.id===selectedPlan) || plans[0];
    el(content,'h3','Ролик');
    select(plans.map(p=>[p.id,projectName(p.title)]),plan.id,id=>{selectedPlan=id;render()});
    el(content,'h3',projectName(plan.title));
    el(content,'p','Сцен в плане · '+plan.scenes.length+'   /   С замечаниями · '+plan.scenes.filter(s=>notes.get('scene:'+plan.id+':'+s.key)).length,'summary-line');
    if(!plan.scenes.length)return el(content,'p','Сцен в плане пока нет.');
    const timeline=el(content,'div',null,'timeline');
    plan.scenes.forEach((scene,i)=>sceneCard(plan,scene,i,timeline));
  }
}
function render() { clearInterval(jobTimer); clearInterval(usageTimer); document.onvisibilitychange=null; clearVideos();
  closeSheet();
  document.body.classList.remove('modal-open');
  if(!data.own[selected])selected=Object.keys(labels).find(k=>data.own[k])||'youtube';
  const scoped=active==='Главная'||active==='Аналитика';
  const latest=Date.parse(scoped?data.own[selected]?.at:data.updated);
  $('sync').textContent=Number.isFinite(latest)?(scoped?labels[selected]:'Последний замер')+' · '+sampleTime(latest)+' МСК':'Ждём первый замер';
  $('sync').title=data.hourly?.at?'Последний сбор в облаке '+when(data.hourly.at):'';
  scene?.stop();scene=null;
  tabTitle(active);
  const unread=activity().filter(e=>e.end.x>readAt).length;
  const sections={
    'Главная':overview,
    'Аналитика':()=>subnav({'Графики':overview,'Темп':velocityView,'Ролики':releasesView,'Итоги недели':weeklyView,'Переходы':trafficView,'Сайты':sitesView,'Сравнение':compare,'Уведомления':notifications},unread),
    'Идеи и тренды':()=>subnav(channel==='cars'?
      {'Подборка':recommendations,'Конкуренты':competitors,'Банк тем':topics}:
      {'Подборка':recommendations,'Динамика тем':signals}),
    'Производство':()=>subnav(channel==='cars'?
      {'Сценарий':scriptEditor,'Монтаж':()=>jobs(true),'Режиссёр':director}:
      {'Сценарий':scriptEditor,'Раскадровка':()=>jobs(true)}),
    'API и токены':showHealth,
    'AI-агенты':()=>subnav({'Чаты и задания':()=>jobs(false),'Лимиты':usage})
  };
  $('tabs').replaceChildren();
  const secondary=new Set(['Идеи и тренды','API и токены']);
  for(const name of Object.keys(sections)){
    const tab=button($('tabs'),null,()=>navigate(name),active===name);
    const dIcon=glyph(name);dIcon.classList.add('d-icon');tab.append(dIcon);
    if(!secondary.has(name))tab.append(glyphMobile(name));
    else tab.dataset.secondary='true';
    const compact={'Аналитика':'Анализ','Идеи и тренды':'Идеи','Производство':'Студия','API и токены':'API','AI-агенты':'Агенты'};
    tab.setAttribute('aria-label',name);
    el(tab,'span',name,'wide-label');
    el(tab,'span',compact[name]||name,'short-label');
    if(name==='Аналитика'&&unread)el(tab,'b',unread>99?'99+':unread,'unread');
  }
  const more=button($('tabs'),null,openMoreSheet,secondary.has(active));
  more.className='m-more';
  more.setAttribute('aria-label','Ещё разделы');
  more.setAttribute('aria-haspopup','dialog');
  more.setAttribute('aria-expanded','false');
  more.append(glyphMobile('Ещё'));
  content.replaceChildren();
  el(content,'h1',active);
  if(active==='Главная'&&!pushView)lastGraph();
  content.dataset.section=active;
  try{pushDetail();sections[active]();animateAI()}catch(error){
    el(content,'p','Не удалось показать раздел. Обнови данные или выбери другую вкладку.','down').role='alert';
    console.error(error);
  }
}

$('reload').replaceChildren(glyph('reload'));
el($('reload'),'span','Обновить','reload-label');
$('reload').setAttribute('aria-label','Обновить данные');

function animateAI(){
  if(channel!=='ai'||$('workspace').hidden||matchMedia('(prefers-reduced-motion: reduce), (max-width: 700px)').matches)return;
  const parts=new Map();
  const names=['Grid','Type','Stats','Signal'];
  content.querySelectorAll(':scope > h1,.profile-banner,.growth .figure,:scope > .video-pair > article').forEach((node,i)=>{
    parts.set(node,{name:names[i%4],delay:i*40,color:i%2?'#e4afff':'#9daaff'});
  });
  scene=createSwarm(parts);
  scene.start();
}

function showHealth(){
  const hints={
    Sandbox:'Sandbox', Testing:'Testing · доступ может истечь через 7 дней. Проверь Audience в Google Cloud.',
    unknown_mode:'Проверь Audience в Google Cloud. В режиме Testing доступ может истечь через 7 дней.',
    manual:'Проверь срок в Meta и при необходимости перевыпусти вручную.',
    estimated:'Расчёт по дате выдачи', renew:'Требуется обновление на Mac.',
    expired:'Срок истёк. Подключи аккаунт заново.', identity:'Проверь привязку профиля на Mac.',
    network:'Проверь сеть на Mac и повтори проверку.', auth:'Повтори авторизацию.',
    api:'Повтори проверку API на Mac.', config:'Проверь настройки бота на Mac.',
    changed:'Файл изменился. Повтори проверку на Mac.'
  };
  const names={ok:'В норме',warning:'Внимание',error:'Ошибка',empty:'Нет данных'};
  const now=Date.now()/1000;
  const isPhone=matchMedia('(max-width: 767.98px)').matches;
  const summaryBar=el(content,'div',null,'health-summary');
  const intro=el(content,'p',(channel==='ai'?'REVARO AI':'REVARO Cars')+' · Проверка и продление выполняются на Mac.','health-intro');

  // Pre-compute token statuses so we know whether to auto-open on mobile
  const tokenRows=Object.entries(labels).map(([key,label])=>{
    const row=data.health?.[key];
    const valid=row?.last_checked_at>0 && ['ok','warning','error'].includes(row.status);
    const stale=valid && now-row.last_checked_at>3*86400;
    const left=valid && row.expires_at ? (row.expires_at-now)/86400 : null;
    let state=valid?row.status:'empty';
    if(left!==null && left<=0)state='error';
    else if(state==='ok' && (stale || (left!==null && left<14)))state='warning';
    return {key,label,row,valid,stale,left,state};
  });
  const tokenIssues=tokenRows.filter(t=>t.state==='warning'||t.state==='error').length;
  const tokenOk=tokenRows.filter(t=>t.state==='ok').length;

  // Build collapsible wrappers on phone for heavy sections
  const tokenErrors=tokenRows.some(t=>t.state==='error');
  const foldSection=(title,alertText,alertCls,shouldOpen,draw)=>{
    const panel=el(content,'details',null,'report-fold health-fold');
    panel.open=!isPhone||shouldOpen;
    const head=el(panel,'summary',title);
    if(alertText)el(head,'span',alertText,alertCls||'down');
    const tempNodes=[];
    const before=content.children.length;
    draw();
    while(content.children.length>before)tempNodes.push(content.lastElementChild),content.removeChild(content.lastElementChild);
    for(const n of tempNodes.reverse())panel.append(n);
    return panel;
  };

  // 1. Состояние сбора
  const cyclesPanel=foldSection('Состояние сбора','','',false,drawCycles);
  const cycleBad=cyclesPanel.querySelectorAll('.cycle-state.bad').length;
  const cycleLate=cyclesPanel.querySelectorAll('.cycle-state.late').length;
  const cycleGood=cyclesPanel.querySelectorAll('.cycle-state.good').length;
  if(isPhone&&(cycleBad||cycleLate))cyclesPanel.open=true;
  if(cycleBad)el(cyclesPanel.firstChild,'span','Ошибки · '+cycleBad,'down');
  else if(cycleLate)el(cyclesPanel.firstChild,'span','Внимание · '+cycleLate,'late-pill');

  // Top 1-line summary pills
  const sPill=el(summaryBar,'span',cycleBad?'Сбор: ошибки ('+cycleBad+')':cycleLate?'Сбор: '+cycleGood+'/'+Object.keys(labels).length+' ок':'Сбор: '+cycleGood+'/'+Object.keys(labels).length+' ок','health-pill '+(cycleBad?'error':cycleLate?'warning':'ok'));
  const tPill=el(summaryBar,'span',tokenIssues?'Токены: внимание ('+tokenIssues+')':tokenOk===tokenRows.length?'Токены: '+tokenOk+' ок':'Токены: '+tokenOk+'/'+tokenRows.length,'health-pill '+(tokenErrors?'error':tokenIssues?'warning':tokenOk?'ok':'empty'));
  sPill.title='Состояние облачного сбора';tPill.title='Доступ и продление';
  void intro;

  // 2. Доступ и продление
  foldSection('Доступ и продление',tokenIssues?(tokenErrors?'Ошибки · '+tokenIssues:'Внимание · '+tokenIssues):'',tokenErrors?'down':'late-pill',tokenIssues>0,()=>{
    const list=el(content,'div',null,'health-list');
    for(const {key,label,row,valid,stale,left,state} of tokenRows){
      const line=el(list,'div',null,'health-row');
      line.id='health-'+key;
      el(line,'strong',label);
      el(line,'span',names[state],'health-state '+state);
      const details=el(line,'div');
      let term=key==='telegram'?'Бессрочный':row?.auto_refresh?'Автообновление':'Срок неизвестен';
      if(left!==null)term=left<=0?'Срок истёк':(left<1?'Меньше суток':Math.floor(left)+' дн.')+(key==='tiktok'?' до повторного входа':'');
      el(details,'span',valid?term:'Ждём проверку на Mac');
      const latest=Date.parse(data.own[key]?.at);
      const sample=Date.parse(data.cloudSamples?.[key]);
      const latestText=Number.isFinite(latest)?sampleTime(latest):'';
      const sampleText=Number.isFinite(sample)?sampleTime(sample):'';
      if(latestText&&sampleText&&latestText===sampleText){
        el(details,'div','Замер · '+latestText+' МСК','health-info');
      }else{
        el(details,'div',latestText?'Последний замер · '+latestText+' МСК':'Пока нет замеров','health-info');
        el(details,'div',sampleText?'В облаке · '+sampleText+' МСК':'Облачный замер пока не подтверждён','health-info');
      }
      if(valid){
        const hint=row.note==='code 190'?
          (key==='threads'?'Код 190 · перевыпусти в инкогнито, не выходя из второго аккаунта.':'Код 190 · перевыпусти в Meta.'):hints[row.note];
        const info=[left!==null && row.auto_refresh && left>0?'Автообновление':'',hint,stale?'Данные устарели':'',
          left!==null && left<14 && key==='tiktok'?'Повтори авторизацию TikTok.':''].filter(Boolean);
        if(info.length)el(details,'div',info.join(' · '),'health-info');
      }
      el(line,'div',valid?'Проверено '+date(row.last_checked_at*1000):'—','health-time');
    }
  });

  // 3. Лимиты сбора
  const throttled=Object.values(data.limits||{}).some(r=>r&&r.factor!==undefined&&r.factor!==1);
  foldSection('Лимиты сбора',throttled?'Замедлено':'','late-pill',throttled,drawLimits);

  // 4. Общие ресурсы (already uses collapsible <details class="resources">)
  resourceLimits();
}

// Deferred script: start restoring before images and the pageshow event.
if(standalone&&savedRefresh()&&!token)enter(true);
