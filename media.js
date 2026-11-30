window.raceVideos = {};
function addRaceVideos(sport, event, clips) {
  window.raceVideos[sport+'/'+event] = clips.map(([label,url,image]) => ({label,url,image}));
}
const sbsClip = id => 'https://programs.sbs.co.kr/sports/isu2026/clip/90136/'+id;
const ytClip = id => 'https://www.youtube.com/watch?v='+id;
addRaceVideos('피겨스케이팅','NHK 트로피',[
  ['쇼트 · 신지아 (SBS)',sbsClip('22000640511')],
  ['쇼트 · 유영 (SBS)',sbsClip('22000640509')],
  ['프리 · 신지아 (SBS)',sbsClip('22000640529'),'https://img2.sbs.co.kr/img/seditor/VD/2026/11/28/mGA1795871934656-640-0.jpg'],
  ['프리 · 유영 (SBS)',sbsClip('22000640530'),'https://img2.sbs.co.kr/img/seditor/VD/2026/11/28/UQ11795867409437-640-0.jpg']
]);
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
window.resultHighlights = {
  'NHK 트로피':['신지아, 시니어 그랑프리 첫 금메달! (220.84점)','유영도 동메달! (199.99점)'],
  '쇼트트랙 월드투어 4차':['최민정, 여자 1,000m 금메달!','월드투어 1,000m 4개 대회 연속 우승']
};
window.winterNews = [
  {sport:'쇼트트랙',publisher:'SBS 스포츠',date:'2026.11.28',title:'최민정, 상하이 1,000m 제패하며 4연속 우승',url:'https://m.programs.sbs.co.kr/programTemplate/amp/news/mobile/S20000002582'},
  {sport:'피겨스케이팅',publisher:'SBS 스포츠',date:'2026.11.28',title:'신지아, 프리에서 역전해 첫 시니어 그랑프리 금메달',url:'https://programs.sbs.co.kr/programTemplate/amp/news/pc/S20000002584'},
  ...['봅슬레이','스켈레톤'].map(sport=>({sport,publisher:'일간스포츠',date:'2026.11.26',title:sport==='봅슬레이'?'한국 봅슬레이, 알텐베르크에서 월드컵 시즌 시작':'한국 스켈레톤 대표팀, 새 코치진과 월드컵 출격',url:'https://v.isplus.com/article/view/isp202611260072'})),
  {sport:'스피드스케이팅',publisher:'연합뉴스',date:'2026.11.21',title:'김민선, 월드컵 2차 500m 첫 레이스 17위',url:'https://www.yna.co.kr/amp/view/AKR20261121041200007'},
  {sport:'루지',publisher:'연합뉴스',date:'2026.10.16',title:'루지 대표팀, 평창 월드컵 앞두고 해외 전지훈련',url:'https://www.yna.co.kr/amp/view/AKR20261016144600007'}
];
const seniorGrandPrixVideos = [
  ['프랑스 그랑프리','남자 쇼트 · 2그룹','xDiLyjtnenA','남자 프리','P3mVkgFG5-w'],
  ['컵 오브 차이나','여자 쇼트','LrEzBtKn2k4','여자 프리','6092j03x74M'],
  ['스케이트 아메리카','여자 쇼트','MUMbtiqbsog','여자 프리','H_ACIowmT-o'],
  ['핀란디아 트로피','여자 쇼트','UTsHtoFos6k','여자 프리','3lVqLrXDbd0']
];
for (const [competition,shortLabel,shortId,freeLabel,freeId] of seniorGrandPrixVideos) {
  addRaceVideos('피겨스케이팅',competition,[
    [shortLabel+' (ISU)',ytClip(shortId)],
    [freeLabel+' (ISU)',ytClip(freeId)]
  ]);
}
addRaceVideos('피겨스케이팅','스케이트 캐나다',[
  ['여자 쇼트 · 1그룹 (ISU)',ytClip('xE4C97U55bw')],
  ['여자 쇼트 · 2그룹 (ISU)',ytClip('z_Z0xUYR8L8')],
  ['여자 프리 (ISU)',ytClip('8tTr4SA3UIo')]
]);
