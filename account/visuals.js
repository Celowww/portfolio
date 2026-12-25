'use strict';
function glyph(name){
  const paths={
    'API и токены':'M7 10V7a5 5 0 0 1 10 0v3 M5 10h14v11H5z M12 14v3',
    'AI-агенты':'M3 17a10 10 0 0 1 18 0H3z M12 14l4-5 M6 13h1 M17 13h1',
    'Главная':'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    'Задания':'M9 5H4v16h16V5h-5 M9 3h6v4H9z M8 14l3 3 5-6',
    'Уведомления':'M5 10a7 7 0 0 1 14 0v5l2 3H3l2-3z M10 21h4',
    'Аналитика':'M3 20h18 M5 16V9h5v7 M14 16V4h5v12',
    'Конкуренты':'M20 11a9 9 0 1 1-8-8 M16 12a4 4 0 1 1-4-4 M12 12l9-9 M17 3v4h4',
    'Идеи и тренды':'M9 18h6 M10 21h4 M9 15C1 9 7 3 12 3s11 6 3 12',
    'Производство':'M3 9h18v11H3z M3 9l-1-5 18-2 1 5z M7 4l3 4 M14 3l3 4 M9 13h6',
    external:'M6 18 18 6 M6 6h12v12',
    eye:'M2 12Q12-3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a8 5 0 0 1 16 0v2',
    reload:'M20 10a8 8 0 1 0-2 8 M20 4v6h-6'
  };
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  for(const [key,value] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.8,'stroke-linejoin':'round','stroke-linecap':'round','aria-hidden':true,class:'icon'}))svg.setAttribute(key,value);
  const path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d',paths[name]);svg.append(path);
  return svg;
}
function glyphMobile(name){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  for(const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.9,'stroke-linejoin':'round','stroke-linecap':'round','aria-hidden':'true',class:'icon m-icon'}))svg.setAttribute(k,v);
  const add=(tag,attrs)=>{const n=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.append(n);return n};
  if(name==='Главная'){
    add('path',{d:'M3.5 10.6 12 3.4l8.5 7.2M5.7 9.5v9.2a1.8 1.8 0 0 0 1.8 1.8h9a1.8 1.8 0 0 0 1.8-1.8V9.5',class:'m-fill'});
    add('path',{d:'M9.6 20.5v-5a1.2 1.2 0 0 1 1.2-1.2h2.4a1.2 1.2 0 0 1 1.2 1.2v5'});
  }else if(name==='Аналитика'){
    add('rect',{x:'3.8',y:'12',width:'3.9',height:'8',rx:'1.4',class:'m-fill'});
    add('rect',{x:'10.05',y:'4.5',width:'3.9',height:'15.5',rx:'1.4',class:'m-fill'});
    add('rect',{x:'16.3',y:'8.5',width:'3.9',height:'11.5',rx:'1.4',class:'m-fill'});
  }else if(name==='Производство'){
    add('rect',{x:'3.2',y:'5.5',width:'17.6',height:'13',rx:'3.2',class:'m-fill'});
    add('path',{d:'M10.1 9.5l5.1 2.5-5.1 2.5z',fill:'currentColor',stroke:'none'});
  }else if(name==='AI-агенты'){
    add('path',{d:'M5.4 17.6 4.2 20.8l3.5-1.2a9 9 0 0 0 4.3 1c4.86 0 8.8-3.45 8.8-7.7S16.86 5.2 12 5.2 3.2 8.65 3.2 12.9c0 1.78.73 3.43 2.2 4.7Z',class:'m-fill'});
    add('path',{d:'M12 8.8l.95 2.4 2.4.95-2.4.95L12 15.5l-.95-2.4-2.4-.95 2.4-.95Z',fill:'currentColor',stroke:'none'});
  }else if(name==='Ещё'){
    for(const cx of [5.8,12,18.2])add('circle',{cx,cy:'12',r:'2',fill:'currentColor',stroke:'none'});
  }else if(name==='Идеи и тренды'){
    add('path',{d:'M9.2 17.6h5.6M10.2 20.6h3.6M8.5 14.3C6.8 13.1 5.8 11.2 5.8 9a6.2 6.2 0 1 1 12.4 0c0 2.2-1 4.1-2.7 5.3-.5.35-.9.9-.95 1.5h-5.1c-.05-.6-.45-1.15-.95-1.5Z',class:'m-fill'});
  }else if(name==='API и токены'){
    add('path',{d:'M7.8 10.2V7.8a4.2 4.2 0 0 1 8.4 0v2.4'});
    add('rect',{x:'4.8',y:'10.2',width:'14.4',height:'10.2',rx:'2.6',class:'m-fill'});
    add('path',{d:'M12 14.2v2.4'});
  }
  return svg;
}
function spark(card,pts){
  if(pts.length<2)return;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 160 42');svg.setAttribute('class','spark');svg.setAttribute('aria-hidden','true');
  const line=document.createElementNS(svg.namespaceURI,'polyline');
  const lo=Math.min(...pts.map(p=>p.y)),hi=Math.max(...pts.map(p=>p.y));
  line.setAttribute('points',pts.map(p=>[2+156*(p.x-pts[0].x)/(pts.at(-1).x-pts[0].x||1),hi===lo?21:39-36*(p.y-lo)/(hi-lo)].join(',')).join(' '));
  svg.append(line);card.append(svg);
}
function scoreboard(rows){
  const table=el(content,'table',null,'scores');
  const head=table.createTHead().insertRow();
  el(head,'th','Критерий');
  const key=el(content,'div',null,'score-key');
  table.before(key);
  rows.forEach((r,i)=>{
    const th=el(head,'th');
    el(th,'span',r.name);
    el(th,'small','№ '+(i+1));
    const item=el(key,'span');
    el(item,'b','№ '+(i+1)+'  ');
    item.append(r.name);
  });
  const body=table.createTBody();
  function row(label,j,w){
    const tr=body.insertRow();
    const name=el(tr,'th',label);name.scope='row';
    el(name,'small',w?'Вес '+w+'%':'Из 100');
    const values=rows.map(r=>w?r.scores[j]:r.total);
    values.forEach(v=>{
      const ok=w?validScore(v):Number.isFinite(v);
      const td=tr.insertCell();
      if(!ok){td.textContent='—';return}
      if(v===Math.max(...values.filter(w?validScore:Number.isFinite)))td.className='best';
      el(td,'b',format(v));
      const bar=el(td,'progress');bar.max=w?10:100;bar.value=v;
      bar.setAttribute('aria-label',label+' · '+rows[td.cellIndex-1].name);
    });
  }
  row('Итог');
  rubric.forEach(([name,w],j)=>row(name,j,w));
}
