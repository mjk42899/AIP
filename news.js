'use strict';
const newsSelect = byId('news-sport');
const newsMore = byId('news-more');
const newsStatus = byId('news-status');
const newsPageSize = 24;
let shownNews = newsPageSize;
let loadedNews = window.winterNews;
let refreshingNews = false;

for (const name of ['전체 종목', ...Object.keys(sports)]) newsSelect.add(new Option(name,name));
function renderNews() {
  const category = newsSelect.value;
  const list = loadedNews.filter(article => category==='전체 종목' ||
    (article.sports||[article.sport]).includes(category));
  byId('news-list').innerHTML = list.slice(0,shownNews).map(article =>
    '<article class="news-card">'+sportIcon(article.sport)+'<div>'+
    '<small>'+esc(article.publisher)+' · '+esc(article.date)+'</small>'+
    external(article.url,esc(article.title),'news-link')+'</div></article>'
  ).join('') || '<p class="empty">수집된 기사가 없습니다.</p>';
  newsMore.hidden = list.length<=shownNews;
  newsMore.textContent = '기사 더 보기 ('+Math.min(shownNews,list.length)+' / '+list.length+')';
}
async function reloadNews() {
  if (refreshingNews) return;
  refreshingNews = true;
  try {
    const response = await fetch('./news-snapshot.json',{cache:'no-store'});
    if (!response.ok) throw Error('News API unavailable');
    const feed = await response.json();
    if (feed.articles.length) loadedNews = feed.articles;
    const checked = feed.checkedAt ? new Intl.DateTimeFormat('ko-KR',{
      timeZone:'Asia/Seoul',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'
    }).format(feed.checkedAt) : '';
    newsStatus.textContent = feed.degraded ? (checked?'일부 매체 연결 지연 · '+checked:'뉴스 연결 지연 · 확인된 기사 표시 중')
      : '최근 확인 '+checked+' · '+loadedNews.length+'건';
  } catch {
    newsStatus.textContent = '뉴스 연결 지연 · 확인된 기사 표시 중';
  } finally {
    refreshingNews = false;
    renderNews();
  }
}
newsSelect.onchange = () => {shownNews=newsPageSize;renderNews()};
newsMore.onclick = () => {shownNews+=newsPageSize;renderNews()};
newsStatus.textContent = '최신 기사 확인 중';
renderNews();
reloadNews();
setInterval(()=>{if(!document.hidden)reloadNews()},120000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)reloadNews()});
