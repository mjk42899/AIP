// The same pictograms identify filters, cards, and calendar lanes.
const sports = {
  '쇼트트랙': { color:'#174bc2', tint:'#e9efff', body:'<circle cx="25" cy="7" r="3"/><path d="m23 12-8 3-7 7m8-7 6 4-10 5-4 6m11-11 6 4 5 1M4 31l8-1m13-3 7-1"/>' },
  '스피드스케이팅': { color:'#087365', tint:'#dff4ef', body:'<circle cx="27" cy="8" r="3"/><path d="m23 12-10 2-7-2m10 2 7 5-8 4-6 5m10-11-6 3-7-1M4 30h9m9-11 5 5 5 1m-6 3h7"/>' },
  '피겨스케이팅': { color:'#8534a6', tint:'#f4e9fb', body:'<circle cx="19" cy="6" r="3"/><path d="m17 12-7-3-5 2m12 1 6-1 6-6m-12 8-2 6-8-2-4-5m12 7 4 5 1 5m-5 2h8q4 0 5-3"/>' },
  '봅슬레이': { color:'#b84816', tint:'#fff0e4', body:'<circle cx="11" cy="12" r="2.7"/><circle cx="20" cy="13" r="2.7"/><path d="m6 19 5-3 4 4 5-3 4 4M3 19l22 3 5-2 2 2-2 4-8 1-15-4zm3 8 17 4 6-2"/>' },
  '루지': { color:'#a5224b', tint:'#fde8ef', body:'<circle cx="8" cy="14" r="3"/><path d="m11 16 7 4 12-1M4 22l18 4 9-2m-25 3 17 3 9-3"/>' },
  '스켈레톤': { color:'#87590a', tint:'#fcf0cd', body:'<circle cx="27" cy="14" r="3"/><path d="m23 17-9 1-6-4-5 1m17 3 5 3h5M4 20l10 2h10M4 25l14 2h9l5-3"/>' }
};
function sportIcon(name) {
  const sport = sports[name];
  return '<span class="sport-icon" style="--ink:'+sport.color+';--wash:'+sport.tint+'" role="img" aria-label="'+name+'" title="'+name+'"><svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+sport.body+'</svg></span>';
}
