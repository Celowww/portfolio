'use strict';
let trafficDays=7;
const trafficCodes={youtube:'yt',instagram:'ig',tiktok:'tt',threads:'th',telegram:'tg'};
function trafficRows(events,tg,start){
  const rows=new Map();
  function bucket(key){
    if(!rows.has(key))rows.set(key,{views:0,direct:0,via:0,joins:0,assisted:0});
    return rows.get(key);
  }
  for(const key of [...Object.values(trafficCodes),'site','unknown'])bucket(key);
  for(const item of events){
    const src=item.utm_source?.toLowerCase();
    const key=Object.hasOwn(trafficCodes,src)?trafficCodes[src]:'site';
    const row=bucket(key);
    if(item.event==='pageview')row.views++;
    else if(item.event==='cta_click'){
      if(item.target==='channel:profile')row.direct++;
      if(item.target==='channel:site')row.via++;
    }
  }
  for(const [day,values] of Object.entries(tg?.counts||{})){
    if(day<start)continue;
    for(const [src,count] of Object.entries(values)){
      const key=src.replace(/^web-/,'');
      bucket(key)[src.startsWith('web-')||src==='site'?'assisted':'joins']+=count;
    }
  }
  return rows;
}
async function trafficView(){
  const site=channel==='ai'?'revaro-ai':'revaro',tg=data.traffic?.[site];
  const wrap=el(content,'div',null,'sites-panel');
  const bar=el(wrap,'div',null,'subbar');
  for(const d of [1,7,14,30])button(bar,d===1?'Сегодня':d+' дн.',()=>{trafficDays=d;render()},trafficDays===d);
  button(bar,'Обновить',()=>refresh().catch(()=>{status.textContent='Не удалось обновить данные.'}));
  const status=el(wrap,'p','Загружаю переходы…','caption');
  const start=new Date(Date.now()+10800000-(trafficDays-1)*86400000).toISOString().slice(0,10);
  const items=[];
  let error=false;
  try{
    for(let n=0;n<100;n++){
      const part=await request('rest/v1/site_events?select=event,target,utm_source&site=eq.'+site+'&event=in.(pageview,cta_click)&created_at=gte.'+start+'T00:00:00%2B03:00&order=created_at.asc,id.asc&limit=500&offset='+n*500);
      if(!wrap.isConnected)return;
      items.push(...part);
      if(part.length<500)break;
      if(n===99)error=true;
    }
  }catch{error=true}
  if(!wrap.isConnected)return;
  const rows=trafficRows(items,tg,start);
  const stale=!tg?.at||tg.health!=='ok'||Date.now()-tg.at*1000>1200000;
  status.textContent=(error?'Статистика сайта неполная. ':'')+(tg?.at?
    (stale?'Сбор отстаёт. ':'')+'Telegram обновлён '+date(tg.at*1000)+' · учёт с '+date(tg.since*1000):'Нет отчёта Telegram. Проверь сборщик на Mac.');
  const totals=[...rows.values()].reduce((a,r)=>[a[0]+r.views,a[1]+r.direct+r.via,a[2]+r.joins+r.assisted],[0,0,0]);
  const cards=el(wrap,'div',null,'stats');
  for(const [i,title] of ['Просмотры сайта','Клики в Telegram','Вступления'].entries()){
    const card=el(cards,'div',null,'stat');
    el(card,'span',title);el(card,'strong',format((i===2?!tg?.at:error)?null:totals[i]));
  }
  const names={yt:'YouTube',ig:'Instagram',tt:'TikTok',th:'Threads',tg:'Telegram',site:'Сайт · другие входы',unknown:'Без приглашения или метки'};
  const list=el(wrap,'div',null,'sites-list');
  for(const [key,r] of rows){
    if(key==='unknown'&&!r.joins)continue;
    const box=el(list,'details',null,'panel-card');
    const summary=el(box,'summary',null,'sites-row');
    el(summary,'strong',names[key]);
    const joins=format(tg?.at?r.joins+r.assisted:null);
    el(summary,'span',(key==='unknown'?'':'Сайт '+format(error?null:r.views)+' · Клики '+format(error?null:r.direct+r.via)+' · ')+'Вступления '+joins);
    if(key==='unknown'){el(box,'p','Telegram не передал знакомое приглашение.','caption');continue}
    for(const [label,a,b] of [['Из профиля',r.direct,r.joins],['Через сайт',r.via,r.assisted]]){
      if(label==='Из профиля'&&['site','tg'].includes(key))continue;
      const line=el(box,'div',null,'sites-row');el(line,'strong',label);
      el(line,'span','Клики '+format(error?null:a)+' · Вступления '+format(tg?.at?b:null));
    }
    if(key!=='site'){
      const url='https://'+(site==='revaro'?'cars':'ai')+'.revaromedia.ru/'+key+'/';
      el(box,'p',url+' · сайт','caption');
      if(key!=='tg')el(box,'p',url+'tg/ · Telegram','caption');
    }
  }
  el(wrap,'p','Время московское. Считаем события, включая повторные. Вступления привязаны к приглашению, даже если его переслали. Общая ссылка профиля не определяет ролик. Клики на личный контакт исключены.','caption');
}
