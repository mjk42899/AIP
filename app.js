'use strict';
const byId = id => document.getElementById(id);
const events = [...window.iceEvents, ...window.figureEvents, ...window.sledEvents, ...window.lugeEvents, ...curlingEvents, ...snowSports.events]
  .sort((a,b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name,'ko'));
const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
const date = s => new Date(s+'T00:00:00Z');
const add = (s,n) => new Date(+date(s)+n*86400000).toISOString().slice(0,10);
const monday = s => add(s,-((date(s).getUTCDay()+6)%7));
const shortDate = s => s.slice(5).replace('-','.');
const weekday = s => '일월화수목금토'[date(s).getUTCDay()];
const monthOf = s => s.slice(0,7)+'-01';
const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let view='week', week=monday(today), selected=today, month=monthOf(add(week,5)), sport='전체', sportGroup='전체';
const archivePhotos = {
  '쇼트트랙':['track.jpg','소치 2014 · 쇼트트랙 여자 1,500m','Korea_Shim_Sukhee_Sochi_ST1500m_01.jpg'],
  '스피드스케이팅':['speed-skating.jpg','소치 2013 · 이상화, 종목별 세계선수권','2013_WSDC_Sochi_-_Lee_Sang-Hwa.JPG','54% 29%'],
  '봅슬레이':['bobsleigh.jpg','소치 2014 · 원윤종·서영우, 봅슬레이 2인승','Two-man_bobsleigh%2C_2014_Winter_Olympics%2C_South_Korea_run_3.JPG','26% 46%'],
  '컬링':['curling.jpg','노스베이 2018 · 세계선수권 한국 여자 대표팀','South_Korea_women%27s_national_curling_team_at_WWCC_on_March_2018_%28Draw_11%29_-_7.jpg','50% 46%'],
  '루지':['luge.jpg','밴쿠버 2010 · 줄리아 클러키, 루지 여자 1인승','2010_Winter_Olympics_Julia_Clukey_in_luge.jpg','left 46%'],
  '피겨스케이팅':['figure-lausanne.jpg','로잔 2020 · 유영 쇼트프로그램',"2020-01-11_Women%27s_Single_Figure_Skating_Short_Program_(2020_Winter_Youth_Olympics)_by_Sandro_Halank%E2%80%93723.jpg"],
  '스켈레톤':['skeleton.jpg','평창 2018 · 남자 스켈레톤','Yun_Sungbin_Mens_Skeleton_02.jpg']
};
const snowPhoto = ['yongpyong.jpg','평창 2018 · 용평 알파인 경기장','Yongpyong_Alpine_Center_(Pyeongchang_2018).jpg'];
const sportGroups = ['전체','빙상·슬라이딩','설상'];
const inSportGroup = (name,group) => group==='전체' || Boolean(sports[name].snow)===(group==='설상');

function button(label, action) {
  const b=document.createElement('button'); b.type='button'; b.textContent=label; b.onclick=action; return b;
}
function external(url,label,style='') {
  if(!/^https?:\/\//.test(url||'')) return '';
  return '<a class="'+style+'" target="_blank" rel="noopener" href="'+esc(url)+'">'+label+'</a>';
}
const confirmed = e => e.entryStatus==='confirmed'||Boolean(e.result);
const koreanParticipation = e => confirmed(e) || e.entryStatus==='대표팀 참가 예정';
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
const newestResults = (a,b) => (b.resultDate || b.end).localeCompare(a.resultDate || a.end);
function resultItems(e) {
  const items = e.resultRows || window.fullRankings[e.name] || e.result.split(/\s+(?:·|\|)\s+|,\s+(?=[가-힣]{2,4} \d+위)/);
  const rows = items.map(item => {
    const [heading, ...details] = item.split(' · ');
    const values = details.length ? details : [heading];
    const cells = values.flatMap(value => value.split(/, (?=(?:[가-힣]{2,}(?:[ ·][가-힣]{2,})*|[A-Z]+ [A-Za-z]+) (?:\d+위|실격))/)).map(value => {
      const parts = value.split(/(\d+위|금메달|은메달|동메달|실격)/g);
      const compactRank = /^(?:[가-힣]{2,}(?:[ ·][가-힣]{2,})*|[A-Z]+ [A-Za-z]+) $/.test(parts[0]) && parts.length > 1;
      const formatted = parts.map((part,i)=>i%2 ? '<strong>'+esc(part)+'</strong>' : linkAthletes(part,e.sport));
      if (compactRank) {
        formatted.splice(0,2,'<span class="finish-pair">'+formatted.slice(0,2).join('')+'</span>');
      }
      return '<span class="finish">'+formatted.join('')+'</span>';
    }).join('');
    return '<span class="finish-row">'+(details.length ? '<b class="finish-label">'+esc(heading)+'</b>' : '')+'<span class="finish-values">'+cells+'</span></span>';
  });
  return '<span class="finish-board">'+rows.join('')+'</span>';
}
function raceDetails(e, official) {
  const roster = (e.entryGroups || []).map(([group, names]) =>
    '<div><dt>'+esc(group)+'</dt><dd>'+linkAthletes(names,e.sport)+'</dd></div>').join('');
  const entry = e.entry || (!roster && (e.result ? '한국 선수 기록은 공식 결과에서 볼 수 있어요.' : '한국 선수 출전 명단 확인 전'));
  const rows = (e.sessions || []).map(([day, time, race, timeLabel]) => {
    const dayLabel = shortDate(day)+' ('+weekday(day)+')';
    const clock = time ? '<time datetime="'+esc(day+'T'+time+'+09:00')+'">'+esc(time)+'</time>' : '<span>시간 미확인</span>';
    const qualifier = timeLabel ? '<span class="session-time-label">'+esc(timeLabel)+'</span>' : '';
    return '<tr><td><time datetime="'+esc(day)+'">'+esc(dayLabel)+'</time></td><td>'+clock+qualifier+'</td><td>'+esc(race)+'</td></tr>';
  }).join('');
  const schedule = rows
    ? '<table class="session-table"><thead><tr><th scope="col">날짜</th><th scope="col">시간</th><th scope="col">세부 경기</th></tr></thead><tbody>'+rows+'</tbody></table>'
    : '<p>세부 경기 시간 미확인</p>';
  const links = official+external(e.entrySource,'출전 자료','action')+external(e.scheduleSource,'공식 시간표','action')+
    (e.result ? external(resultUrl(e),'공식 결과','action') : '')+
    (e.detailLinks || []).map(([label,url])=>external(url,esc(label),'action')).join('');

  return '<div class="detail-section"><h3>한국 선수</h3>'+
    (roster ? '<dl class="entry-groups">'+roster+'</dl>' : '')+(entry ? '<p>'+linkAthletes(entry,e.sport)+'</p>' : '')+'</div>'+
    '<div class="detail-section"><h3>세부 일정 <span class="time-zone">한국시간</span></h3>'+schedule+
    (e.sessionNote ? '<p class="session-note">'+esc(e.sessionNote)+'</p>' : '')+'</div>'+
    '<div class="detail-section"><h3>공식 자료</h3><div class="actions detail-links">'+links+'</div></div>';
}
function eventTitle(e) {
  const name = esc(e.name);
  if (e.sport !== '피겨스케이팅') return name;
  let label = '그 외 대회';
  if (e.series.includes('그랑프리')) label = '그랑프리 시리즈';
  if (e.series === '챌린저 시리즈') label = e.series;
  return name+'<span class="figure-series">'+label+'</span>';
}
function raceCard(e,resultView) {
  const card=document.createElement('article'); card.className=resultView?'race result-card':'race';
  const identity=eventTitle(e)+'<span class="external-mark" aria-hidden="true">↗</span>';
  const heading=external(resultView?resultUrl(e):eventUrl(e),identity,'race-title');
  const copy=resultView?resultItems(e):'';
  const official=external(resultView?resultUrl(e):eventUrl(e),resultView?'공식 경기 결과':'공식 대회 보기','action');

  card.innerHTML='<div class="race-main">'+dateRail(e)+sportIcon(e.sport)+'<div class="race-copy">'+heading+'<small>'+esc(e.place)+'</small>'+copy+'</div></div>';
  const info=document.createElement('details');
  const summary=document.createElement('summary');
  summary.innerHTML='<span class="state '+(confirmed(e)?'yes':'')+'">'+esc(status(e))+'</span><span>경기 정보 <i aria-hidden="true">⌄</i></span>';
  const body=document.createElement('div');body.className='details-body';
  if(!resultView) body.innerHTML=raceDetails(e,official);
  info.append(summary,body);
  if(!resultView) card.append(info);
  else {
    const actions=document.createElement('div'); actions.className='actions result-actions';actions.innerHTML=e.resultLinks ? e.resultLinks.map(([label,url])=>external(url,esc(label)+' 결과','action')).join('') : official;card.append(actions);card.insertAdjacentHTML('beforeend',replayList(e));
  }
  return card;
}
function matches(e){return inSportGroup(e.sport,sportGroup)&&(sport==='전체'||e.sport===sport)&&(!byId('korea').checked||koreanParticipation(e));}
const intersects=(e,a,b)=>e.start<=b && e.end>=a;
function watchable(e,a,b) {
  if(intersects(e,a,b)) return true;
  return (e.sessions || []).some(([day])=>day>=a && day<=b);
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
      const list=data.filter(e=>watchable(e,d,d));
      const b=button(Number(d.slice(8)),()=>{selected=d;week=monday(d);setView('day')});
      b.title=list.map(e=>e.name+' · '+e.sport).join('\n');b.setAttribute('aria-label',d+' 대회 '+list.length+'개');
      b.style.gridArea='1 / '+(i+1); b.className=d===selected?'picked':'';row.append(b);
    });
    row.append(...bands);grid.append(row);
  }
}
function setView(nextView) {
  view = nextView;
  if (view !== 'news' && view !== 'guide') byId('scope').value = view === 'results' ? 'all' : view;
  render();
}
function pickSport(name) {
  sport=name;
  if((name==='루지'||name==='컬링') && (view==='week'||view==='weekend') && !events.some(e=>matches(e)&&watchable(e,week,add(week,6)))) {
    setView('all');
    return;
  }
  render();
}
function render(){
  const activeView = ['news','guide','results'].includes(view) ? view : 'week';
  const showNews = activeView === 'news';
  byId('news-panel').hidden = !showNews;
  const showGuide = activeView === 'guide';
  byId('guide-panel').hidden = !showGuide;
  byId('sports-hero').hidden = showNews || showGuide;
  byId('sports-panel').hidden = showNews || showGuide;
  document.querySelectorAll('nav button[data-view]').forEach(button => {
    const active = button.dataset.view === activeView;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const panel = byId(showNews ? 'news-panel' : showGuide ? 'guide-panel' : 'sports-panel');
  if (render.activeView !== activeView) {
    panel.getAnimations().forEach(animation => animation.cancel());
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.animate([{opacity:.65,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:230,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
    render.activeView = activeView;
  }
  if (showNews || showGuide) return;

  const photo=sportGroup==='설상' || sports[sport]?.snow ? snowPhoto : (archivePhotos[sport] || archivePhotos['쇼트트랙']);
  const heroPhoto = document.querySelector('.hero-photo');
  heroPhoto.classList.toggle('figure-photo',sport==='피겨스케이팅');
  heroPhoto.style.backgroundPosition=photo[3]||'';
  heroPhoto.style.backgroundImage='url('+photo[0]+')';document.querySelector('.caption').textContent=photo[1];
  const weekly=view==='week'||view==='weekend', start=view==='weekend'?add(week,5):week,end=add(week,6),results=view==='results';
  byId('herodate').textContent=shortDate(monday(today))+' — '+shortDate(add(monday(today),6));
  byId('title').textContent=results?'경기 결과':'경기 일정';byId('scope').hidden=results;
  byId('sport-groups').replaceChildren(...sportGroups.map(group=>{
    const control=button(group,()=>{
      sportGroup=group;
      sport='전체';
      render();
      byId('sport-groups').children[sportGroups.indexOf(group)].focus();
    });
    control.setAttribute('aria-pressed',String(group===sportGroup));
    return control;
  }));
  const sportOptions=['전체',...Object.keys(sports).filter(name=>inSportGroup(name,sportGroup))];
  byId('sports').replaceChildren(...sportOptions.map(name=>{
    const control=button(name,()=>{
      pickSport(name);
      byId('sports').children[sportOptions.indexOf(name)].focus();
    });
    control.className=name===sport?'selected':'';
    control.setAttribute('aria-pressed',String(name===sport));
    if(name!=='전체') {
      control.insertAdjacentHTML('afterbegin',sportIcon(name,true));
    }
    return control;
  }));
  byId('prev').hidden=byId('next').hidden=!weekly;
  byId('range').textContent=weekly?shortDate(start)+' — '+shortDate(end):view==='day'?shortDate(selected)+' ('+weekday(selected)+')':results?'한국 선수 공식 기록':'2026 / 27 시즌';
  const athleteStrip = byId('schedule-athletes');
  const athleteMarkup = renderAthletes(sport);
  athleteStrip.hidden = !athleteMarkup;
  athleteStrip.innerHTML = athleteMarkup;
  let rows=events.filter(matches);
  if(weekly)rows=rows.filter(e=>watchable(e,start,end));if(view==='day')rows=rows.filter(e=>watchable(e,selected,selected));
  if(results)rows=rows.filter(e=>e.result).sort(newestResults);
  byId('count').textContent=rows.length+'개 일정'+(results?'의 결과':'');
  byId('list').replaceChildren(...rows.map(e=>raceCard(e,results)));
  if(!rows.length){const blank=document.createElement('div');blank.className='empty';blank.textContent='이 조건에 해당하는 대회가 없습니다. ';blank.append(button('시즌 전체 보기',()=>{sport='전체';byId('korea').checked=false;setView('all')}));byId('list').append(blank)}
  calendar();
}
const latest=events.filter(e=>e.result).sort(newestResults);
const featured=latest.filter((e,i)=>latest.findIndex(x=>x.sport===e.sport)===i).slice(0,3);
byId('podium').innerHTML=featured.map(e=>'<article class="recap">'+external(resultUrl(e),sportIcon(e.sport)+'<small class="recap-title">'+eventTitle(e)+' · '+shortDate(e.resultDate || e.end)+'</small><i aria-hidden="true">↗</i>','recap-link')+resultItems(e)+replayList(e)+'</article>').join('');
document.querySelectorAll('nav button[data-view]').forEach(button => {
  button.onclick = () => {
    if (button.dataset.view === 'week' || button.dataset.view === 'results') {
      sport = '전체';
      byId('korea').checked = false;
    }
    const hash = {news:'#news', guide:'#season-guide'}[button.dataset.view] || '';
    if (location.hash !== hash) history.replaceState(history.state, '', location.pathname + location.search + hash);
    setView(button.dataset.view);
    window.scrollTo(0, 0);
  };
});
byId('more').onclick=()=>{sport='전체';setView('results');byId('title').scrollIntoView()};
byId('scope').onchange=e=>setView(e.target.value);byId('korea').onchange=render;
for(const [id,n] of [['prev',-7],['next',7]])byId(id).onclick=()=>{week=add(week,n);selected=week;month=monthOf(add(week,5));render()};
for(const [id,n] of [['pm',-1],['nm',1]])byId(id).onclick=()=>{const d=date(month);d.setUTCMonth(d.getUTCMonth()+n);month=d.toISOString().slice(0,10);calendar()};
byId('credit').onclick=()=>{byId('inside').innerHTML='<h2>사진 출처</h2><p>쇼트트랙·스켈레톤 사진은 코리아넷 / 해외문화홍보원 · 대한체육회. 유영 사진은 Sandro Halank / Wikimedia Commons (CC BY-SA 4.0), 스피드스케이팅은 Sasha Krotov (CC BY 3.0), 봅슬레이는 Sander van Ginkel (CC BY-SA 3.0), 루지는 Kevin Pedraja (CC BY 2.0), 컬링은 tunA0221 / Wikimedia Commons, 평창 용평은 DangTungDuong (CC BY-SA 4.0) 사진입니다. 화면에 맞춰 크기와 구도를 조정했습니다.</p>'+[...Object.values(archivePhotos),snowPhoto].map(p=>external('https://commons.wikimedia.org/wiki/File:'+p[2],p[1],'action')).join(' ')+external('https://creativecommons.org/licenses/by-sa/2.0/','CC BY-SA 2.0','action')+external('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0','action')+external('https://creativecommons.org/licenses/by/3.0/','CC BY 3.0','action')+external('https://creativecommons.org/licenses/by-sa/3.0/','CC BY-SA 3.0','action')+external('https://creativecommons.org/licenses/by/2.0/','CC BY 2.0','action');byId('detail').showModal()};
document.querySelector('.close').onclick=()=>byId('detail').close();
setView({'#news':'news', '#season-guide':'guide'}[location.hash] || view);

setupAthleteProfiles();
