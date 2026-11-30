'use strict';
const byId = id => document.getElementById(id);
const events = [...window.iceEvents, ...window.figureEvents, ...window.sledEvents, ...window.lugeEvents]
  .sort((a,b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name,'ko'));
const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
const date = s => new Date(s+'T00:00:00Z');
const add = (s,n) => new Date(+date(s)+n*86400000).toISOString().slice(0,10);
const monday = s => add(s,-((date(s).getUTCDay()+6)%7));
const shortDate = s => s.slice(5).replace('-','.');
const weekday = s => '일월화수목금토'[date(s).getUTCDay()];
const monthOf = s => s.slice(0,7)+'-01';
const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let view='week', week=monday(today), selected=today, month=monthOf(add(week,5)), sport='전체';
const archivePhotos = {
  '쇼트트랙':['track.jpg','소치 2014 · 쇼트트랙 여자 1,500m','Korea_Shim_Sukhee_Sochi_ST1500m_01.jpg'],
  '피겨스케이팅':['young-you.jpg','몬트리올 2024 · 유영 프리스케이팅','Young_You_2024_Worlds_Free_Skate_0.jpg'],
  '스켈레톤':['skeleton.jpg','평창 2018 · 남자 스켈레톤','Yun_Sungbin_Mens_Skeleton_02.jpg']
};
function button(label, action) {
  const b=document.createElement('button'); b.type='button'; b.textContent=label; b.onclick=action; return b;
}
function external(url,label,style='') {
  if(!/^https?:\/\//.test(url||'')) return '';
  return '<a class="'+style+'" target="_blank" rel="noopener" href="'+esc(url)+'">'+label+'</a>';
}
const confirmed = e => e.entryStatus==='confirmed'||Boolean(e.result);
function status(e) {
  if(e.result) return '결과 확인';
  const names={confirmed:'한국 출전 확인',reserve:'예비 명단',ineligible:'출전 대상 외',none:'한국 미등록','대표팀 참가 예정':'한국 참가 예정'};
  return names[e.entryStatus] || (e.entry?'출전 정보':'출전 미확인');
}
function rangeText(e) {
  return shortDate(e.start)+(e.start===e.end?'':' – '+shortDate(e.end));
}
function dateRail(e) {
  const sameMonth=e.start.slice(0,7)===e.end.slice(0,7);
  const label=sameMonth?Number(e.start.slice(5,7))+'월':e.start.slice(0,4);
  const span=sameMonth?e.start.slice(8)+(e.start===e.end?'':'–'+e.end.slice(8)):shortDate(e.start)+'–'+shortDate(e.end);
  return '<div class="date-rail"><small>'+label+'</small><b class="'+(sameMonth?'':'cross')+'">'+span+'</b><small>'+weekday(e.start)+(e.start===e.end?'':' – '+weekday(e.end))+'</small></div>';
}
function eventUrl(e) {return e.eventUrl||e.source;}
function resultUrl(e) {return e.resultUrl||e.resultSource||eventUrl(e);}
function replay(video) {
  const url = new URL(video.url);
  const id = url.hostname.endsWith('youtube.com') ? url.searchParams.get('v') : null;
  const image = video.image || (id ? 'https://i.ytimg.com/vi/'+encodeURIComponent(id)+'/hqdefault.jpg' : '');
  const thumb = image ? '<img loading="lazy" alt="" src="'+esc(image)+'">' : '';
  return external(video.url, '<span class="poster">'+thumb+'<b aria-hidden="true">▶</b></span><span>'+esc(video.label)+'</span>', 'replay');
}
function replayList(e) {
  const collection = window.raceVideos[e.sport + '/' + e.name];
  const videos = collection || (e.videoUrl ? [{url:e.videoUrl,label:e.videoTitle||'경기 영상',image:e.videoImage}] : []);
  return videos.length ? '<div class="replays">'+videos.map(replay).join('')+'</div>' : '';
}
function resultItems(e) {
  const items = window.resultHighlights[e.name] || e.result.split(/\s+(?:·|\|)\s+/);
  return '<ul class="score">'+items.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul>';
}
function raceCard(e,resultView) {
  const card=document.createElement('article'); card.className=resultView?'race result-card':'race';
  const identity=esc(e.name)+'<span class="external-mark" aria-hidden="true">↗</span>';
  const heading=external(resultView?resultUrl(e):eventUrl(e),identity,'race-title');
  const copy=resultView?resultItems(e):'';
  const names=e.entry && !resultView?'<p class="entry">'+esc(e.entry.split('。')[0])+'</p>':'';
  const official=external(resultView?resultUrl(e):eventUrl(e),resultView?'공식 경기 결과':'공식 대회 보기','action');

  card.innerHTML='<div class="race-main">'+dateRail(e)+sportIcon(e.sport)+'<div class="race-copy">'+heading+'<small>'+esc(e.place)+'</small>'+copy+'</div></div>';
  const info=document.createElement('details');
  const summary=document.createElement('summary');
  summary.innerHTML='<span class="state '+(confirmed(e)?'yes':'')+'">'+esc(status(e))+'</span><span>경기 정보 <i aria-hidden="true">⌄</i></span>';
  const body=document.createElement('div');body.className='details-body';
  body.innerHTML=names+(e.times?'<p><b>한국시간</b><br>'+esc(e.times)+'</p>':'')+(!e.entry&&!e.result?'<p>한국 선수 출전 여부는 공식 명단 확인 전입니다.</p>':'')+'<div class="actions">'+official+external(e.entrySource,'출전 근거','action')+external(e.scheduleSource,'공식 시간표','action')+'</div>';
  info.append(summary,body);
  if(!resultView) card.append(info);
  else {
    const actions=document.createElement('div'); actions.className='actions result-actions';actions.innerHTML=official;card.append(actions);card.insertAdjacentHTML('beforeend',replayList(e));
  }
  return card;
}
function matches(e){return (sport==='전체'||e.sport===sport)&&(!byId('korea').checked||confirmed(e));}
const intersects=(e,a,b)=>e.start<=b && e.end>=a;
function watchable(e,a,b) {
  if(intersects(e,a,b)) return true;
  return Array.from(String(e.times||'').matchAll(/(\d{1,2})\/(\d{1,2})\s+\d{1,2}:\d{2}/g)).some(([,m,d])=>{
    const s=e.start.slice(0,4)+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0');return s>=a&&s<=b;
  });
}
function calendar() {
  const grid=byId('grid'); grid.replaceChildren();
  byId('month').textContent=month.slice(0,4)+'. '+month.slice(5,7);
  const labels=document.createElement('div');labels.className='cal-week weekdays';
  for(const w of '일월화수목금토'){const item=document.createElement('span');item.textContent=w;labels.append(item)} grid.append(labels);
  const data=events.filter(matches), last=new Date(Date.UTC(+month.slice(0,4),+month.slice(5,7),0)).toISOString().slice(0,10);
  for(let first=add(month,-date(month).getUTCDay());first<=last;first=add(first,7)){
    const days=Array.from({length:7},(_,i)=>add(first,i));
    const row=document.createElement('div');row.className='cal-week';
    const bounds=[];
    const bands=[];
    for(const e of data.filter(e=>intersects(e,days[0],days[6])&&intersects(e,month,last))){
      const start=days.findIndex(d=>d>=e.start&&d>=month);
      let stop=6;while(days[stop]>e.end || days[stop]>last)stop--;
      let lane=bounds.findIndex(end=>end<start);if(lane===-1)lane=bounds.length;
      bounds[lane]=stop;
      const band=document.createElement('span');band.className='band';
      band.style.cssText='grid-column:'+(start+1)+' / '+(stop+2)+';grid-row:'+(lane+2)+';background:'+sports[e.sport].color+';border-radius:'+(days[start]===e.start?'5px':'0')+' '+(days[stop]===e.end?'5px 5px':'0 0')+' '+(days[start]===e.start?'5px':'0');
      bands.push(band);
    }
    days.forEach((d,i)=>{
      if(d<month||d>last) return;
      const list=data.filter(e=>intersects(e,d,d));
      const b=button(Number(d.slice(8)),()=>{selected=d;week=monday(d);setView('day')});
      b.title=list.map(e=>e.name+' · '+e.sport).join('\n');b.setAttribute('aria-label',d+' 대회 '+list.length+'개');
      b.style.gridArea='1 / '+(i+1); b.className=d===selected?'picked':'';row.append(b);
    });
    row.append(...bands);grid.append(row);
  }
}
function setView(v){view=v;byId('scope').value=v==='results'?'all':v;render()}
function pickSport(name) {
  sport=name;
  if(name==='루지' && (view==='week'||view==='weekend') && !events.some(e=>matches(e)&&watchable(e,week,add(week,6)))) {
    setView('all');
    return;
  }
  render();
}
function render(){
  const photo=archivePhotos[sport]||archivePhotos['쇼트트랙'];
  const heroPhoto = document.querySelector('.hero-photo');
  heroPhoto.classList.toggle('figure-photo',sport==='피겨스케이팅');
  heroPhoto.style.backgroundImage='url('+photo[0]+')';document.querySelector('.caption').textContent=photo[1];
  const weekly=view==='week'||view==='weekend', start=view==='weekend'?add(week,5):week,end=add(week,6),results=view==='results';
  byId('herodate').textContent=shortDate(monday(today))+' — '+shortDate(add(monday(today),6));
  byId('title').textContent=results?'경기 결과':'경기 일정';byId('scope').hidden=results;
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',(b.dataset.view==='results')===results));
  byId('sports').replaceChildren(...['전체',...Object.keys(sports)].map(s=>{
    const b=button(s,()=>pickSport(s));b.className=s===sport?'selected':'';b.setAttribute('aria-pressed',s===sport);
    b.setAttribute('aria-label',s);b.title=s;if(s!=='전체')b.innerHTML=sportIcon(s);return b;
  }));
  byId('prev').hidden=byId('next').hidden=!weekly;
  byId('range').textContent=weekly?shortDate(start)+' — '+shortDate(end):view==='day'?shortDate(selected)+' ('+weekday(selected)+')':results?'한국 선수 공식 기록':'2026 / 27 시즌';
  let rows=events.filter(matches);
  if(weekly)rows=rows.filter(e=>watchable(e,start,end));if(view==='day')rows=rows.filter(e=>intersects(e,selected,selected));
  if(results)rows=rows.filter(e=>e.result).sort((a,b)=>b.end.localeCompare(a.end));
  byId('count').textContent=rows.length+'개 일정'+(results?'의 결과':'');
  byId('list').replaceChildren(...rows.map(e=>raceCard(e,results)));
  if(!rows.length){const blank=document.createElement('div');blank.className='empty';blank.textContent='이 조건에 해당하는 대회가 없습니다. ';blank.append(button('시즌 전체 보기',()=>{sport='전체';byId('korea').checked=false;setView('all')}));byId('list').append(blank)}
  calendar();
}
const latest=events.filter(e=>e.result).sort((a,b)=>b.end.localeCompare(a.end));
const featured=latest.filter((e,i)=>latest.findIndex(x=>x.sport===e.sport)===i).slice(0,3);
byId('podium').innerHTML=featured.map(e=>'<article class="recap">'+external(resultUrl(e),sportIcon(e.sport)+'<span><small>'+esc(e.name)+' · '+shortDate(e.end)+'</small>'+resultItems(e)+'</span><i aria-hidden="true">↗</i>','recap-link')+replayList(e)+'</article>').join('');
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{sport='전체';byId('korea').checked=false;setView(b.dataset.view)});
byId('more').onclick=()=>{sport='전체';setView('results');byId('title').scrollIntoView()};
byId('scope').onchange=e=>setView(e.target.value);byId('korea').onchange=render;
for(const [id,n] of [['prev',-7],['next',7]])byId(id).onclick=()=>{week=add(week,n);selected=week;month=monthOf(add(week,5));render()};
for(const [id,n] of [['pm',-1],['nm',1]])byId(id).onclick=()=>{const d=date(month);d.setUTCMonth(d.getUTCMonth()+n);month=d.toISOString().slice(0,10);calendar()};
byId('credit').onclick=()=>{byId('inside').innerHTML='<h2>사진 출처</h2><p>쇼트트랙·스켈레톤 사진은 코리아넷 / 해외문화홍보원 · 대한체육회. 유영 사진은 FloweringDagwood (CC BY 3.0), 크기를 조정했습니다.</p>'+Object.values(archivePhotos).map(p=>external('https://commons.wikimedia.org/wiki/File:'+p[2],p[1],'action')).join(' ')+external('https://creativecommons.org/licenses/by-sa/2.0/','CC BY-SA 2.0','action')+external('https://creativecommons.org/licenses/by/3.0/','CC BY 3.0','action');byId('detail').showModal()};
byId('news-list').innerHTML = window.winterNews.map(article =>
  '<article class="news-card">'+sportIcon(article.sport)+'<div>'+
  '<small>'+esc(article.publisher)+' · '+esc(article.date)+'</small>'+
  external(article.url,esc(article.title),'news-link')+'</div></article>'
).join('');
document.querySelector('.close').onclick=()=>byId('detail').close();render();
