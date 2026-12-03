'use strict';
const newsSelect = byId('news-sport');
const newsList = byId('news-list');
const newsPrevious = byId('news-prev');
const newsNext = byId('news-next');
const newsPage = byId('news-page');
const newsStatus = byId('news-status');
const newsPageSize = 9;
let activeNewsPage = 0;
let loadedNews = [];
let refreshingNews = false;
let lastNewsPayload;

for (const name of ['전체 종목', ...Object.keys(sports)]) newsSelect.add(new Option(name,name));

function newsCard(article) {
  const candidate = article.image || article.imageUrl;
  const image = /^https:\/\//i.test(candidate || '') ? '<img src="'+esc(candidate)+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : '';
  return '<article class="news-card">'+external(article.url,
    '<div class="news-art">'+sportIcon(article.sport)+image+'</div>'+
    '<div class="news-copy"><small>'+esc(article.publisher)+' · '+esc(article.date)+'</small>'+
    '<h3>'+esc(article.title)+'</h3></div>','news-link')+'</article>';
}
function renderNews() {
  const category = newsSelect.value;
  const list = loadedNews.filter(article => category==='전체 종목' ||
    (article.sports || [article.sport]).includes(category));
  const pageCount = Math.ceil(list.length / newsPageSize);
  activeNewsPage = Math.min(activeNewsPage,Math.max(0,pageCount-1));
  const start = activeNewsPage * newsPageSize;
  newsList.innerHTML = list.slice(start,start+newsPageSize).map(newsCard).join('') ||
    '<p class="empty">표시할 기사가 없습니다.</p>';
  newsPage.parentElement.hidden = pageCount < 2;
  newsPage.textContent = (activeNewsPage+1)+' / '+pageCount+' 페이지';
  newsPrevious.disabled = activeNewsPage===0;
  newsNext.disabled = activeNewsPage+1>=pageCount;
}
async function reloadNews() {
  if (refreshingNews) return;
  refreshingNews = true;
  try {
    const response = await fetch('news-snapshot.json',{cache:'no-store'});
    if (!response.ok) throw Error('News snapshot unavailable');
    const payload = await response.text();
    if (payload===lastNewsPayload) return;
    const feed = JSON.parse(payload);
    if (!Array.isArray(feed.articles)) throw Error('Invalid news snapshot');
    lastNewsPayload = payload;
    loadedNews = feed.articles;
    const checked = feed.checkedAt ? new Intl.DateTimeFormat('ko-KR',{
      timeZone:'Asia/Seoul',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'
    }).format(feed.checkedAt) : '';
    newsStatus.textContent = (checked ? '최근 확인 '+checked+' · ' : '')+loadedNews.length+'건';
    renderNews();
  } catch {
    newsStatus.textContent = loadedNews.length ? '최근 확인한 기사 표시 중' : '뉴스를 불러오지 못했습니다.';
  } finally {
    refreshingNews = false;
  }
}
newsList.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement) event.target.remove();
},true);
newsSelect.onchange = () => {activeNewsPage=0;renderNews()};
function moveNews(delta) {
  activeNewsPage += delta;
  renderNews();
  if (document.activeElement?.disabled) (delta>0 ? newsPrevious : newsNext).focus({preventScroll:true});
  byId('news-title').scrollIntoView({block:'start'});
}
newsPrevious.onclick = () => moveNews(-1);
newsNext.onclick = () => moveNews(1);
newsStatus.textContent = '최신 기사 확인 중';
reloadNews();
setInterval(()=>{if(!document.hidden)reloadNews()},120000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)reloadNews()});
