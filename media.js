window.raceVideos = {};
function addRaceVideos(sport, event, clips) {
  window.raceVideos[sport+'/'+event] = clips.map(([label,url,image]) => ({label,url,image}));
}
const ytClip = id => 'https://www.youtube.com/watch?v='+id;
addRaceVideos('봅슬레이','알텐베르크 월드컵 1차',[
  ['남자 2인승 · 1차 주행 (IBSF)',ytClip('Wzjf9oxv-cc')],
  ['남자 2인승 · 2차 주행 (IBSF)',ytClip('VWqJ8C8pcqU')],
  ['남자 4인승 · 1차 주행 (IBSF)',ytClip('t2LDoWKw04k')],
  ['남자 4인승 · 2차 주행 (IBSF)',ytClip('BKbnHv_5MFI')]
]);
addRaceVideos('스켈레톤','알텐베르크 월드컵 1차',[
  ['남자 · 1차 주행 (IBSF)',ytClip('KgCVFDPXgG0')],
  ['남자 · 2차 주행 (IBSF)',ytClip('OBLZa6ntiQE')],
  ['여자 · 1차 주행 (IBSF)',ytClip('tjfzTDLtZbM')],
  ['여자 · 2차 주행 (IBSF)',ytClip('LOQoh_jsszg')]
]);
window.winterNews = [
  {sport:'쇼트트랙',publisher:'SBS 스포츠',date:'2026.11.28',title:'최민정, 상하이 1,000m 제패하며 4연속 우승',url:'https://m.programs.sbs.co.kr/programTemplate/amp/news/mobile/S20000002582'},
  {sport:'피겨스케이팅',publisher:'SBS 스포츠',date:'2026.11.28',title:'신지아, 프리에서 역전해 첫 시니어 그랑프리 금메달',url:'https://programs.sbs.co.kr/programTemplate/amp/news/pc/S20000002584'},
  ...['봅슬레이','스켈레톤'].map(sport=>({sport,publisher:'일간스포츠',date:'2026.11.26',title:sport==='봅슬레이'?'한국 봅슬레이, 알텐베르크에서 월드컵 시즌 시작':'한국 스켈레톤 대표팀, 새 코치진과 월드컵 출격',url:'https://v.isplus.com/article/view/isp202611260072'})),
  {sport:'스피드스케이팅',publisher:'연합뉴스',date:'2026.11.21',title:'김민선, 월드컵 2차 500m 첫 레이스 17위',url:'https://www.yna.co.kr/amp/view/AKR20261121041200007'},
  {sport:'루지',publisher:'연합뉴스',date:'2026.10.16',title:'루지 대표팀, 평창 월드컵 앞두고 해외 전지훈련',url:'https://www.yna.co.kr/amp/view/AKR20261016144600007'}
];
const sbsFigureReplays = {
  '프랑스 그랑프리': [['남자 쇼트','7V19vEKd8g0'],['남자 프리','Zlkh7i38XpQ'],['여자 쇼트','Jg3Fqnu5QEE'],['여자 프리','KkEx8vyJiWU']],
  '스케이트 캐나다': [['남자 쇼트','8xuM_X4OFao'],['남자 프리','XRFY8dYsgyg'],['여자 쇼트','stAI1G8ctvY'],['여자 프리','BGUWMAvBuqg']],
  '컵 오브 차이나': [['남자 쇼트','BRWTwD3QZ3g'],['남자 프리','39lbOD1n5R4'],['여자 쇼트','2yA0CXpUhwc'],['여자 프리','MpFe-DRDsBI']],
  '스케이트 아메리카': [['여자 쇼트','JyrhrmTmcPk'],['여자 프리','CPryZFc54JU']],
  '핀란디아 트로피': [['여자 쇼트','1Nga3pl8Lx4'],['여자 프리','SjGAa4C1hH0']],
  'NHK 트로피': [['쇼트 · 신지아','JqYwoVabuYY'],['쇼트 · 유영','Ju8vczjcOfE'],['프리 · 신지아','U6UrS09vGXA'],['프리 · 유영','O4VigphFzBs']]
};
for(const [name,clips] of Object.entries(sbsFigureReplays)){
  addRaceVideos('피겨스케이팅',name,clips.map(([label,id])=>[label+' (스브스 피겨)',ytClip(id)]));
}
