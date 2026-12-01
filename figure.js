window.figureEvents = (() => {
  const calendar = "https://www.isu-skating.com/en/figure-skating/events/";
  const detail = slug => calendar + "eventdetail/" + slug + "/";
  const ranking = "https://skating.or.kr/%ED%94%BC%EA%B2%A8/?vid=673";
  const zagreb = "https://www.croskate.hr/cscro2026/index.htm";
  const standings = "https://www.isuresults.com/events/gp2026/gpswomen.htm";
  function event(name, series, start, end, place, source, details = {}) {
    return {sport:"피겨스케이팅", name, series, start, end, place, source, eventUrl:source, entry:"", result:"", ...details};
  }
  const grandPrix = [
    ["프랑스 그랑프리","2026-10-23","2026-10-25","프랑스 앙제","fra","isu-gp-grand-prix-de-france-2026","https://www.youtube.com/watch?v=P3mVkgFG5-w","서민규 출전 · 남자 프리 전체 (ISU)","남자 서민규 3위(244.90점) · 여자 김유성 5위(192.57점), 윤서진 12위(132.56점)"],
    ["스케이트 캐나다","2026-10-30","2026-11-01","캐나다 킬로나","can","isu-gp-skate-canada-international-2026","","","여자 신지아 6위(204.52점), 김유재 7위(181.63점) · 남자 김현겸 11위(199.19점)"],
    ["컵 오브 차이나","2026-11-06","2026-11-08","중국 선전","chn","isu-gp-cup-of-china-2026","https://www.youtube.com/watch?v=6092j03x74M","이해인 출전 · 여자 프리 전체 (ISU)","여자 이해인 3위(210.79점) · 남자 서민규 7위(249.14점)"],
    ["스케이트 아메리카","2026-11-13","2026-11-15","미국 에버렛","usa","isu-gp-skate-america-2026","https://www.youtube.com/watch?v=H_ACIowmT-o","김유재·유영·윤아선 출전 · 여자 프리 전체 (ISU)","여자 김유재 4위(204.28점), 유영 7위(193.05점), 윤아선 8위(189.22점)"],
    ["핀란디아 트로피","2026-11-20","2026-11-21","핀란드 헬싱키","fin","isu-gp-finlandia-trophy-2026","https://www.youtube.com/watch?v=3lVqLrXDbd0","김유성·이해인·김서영 출전 · 여자 프리 전체 (ISU)","여자 김유성 4위(204.86점), 이해인 5위(192.63점), 김서영 8위(177.53점)"],
    ["NHK 트로피","2026-11-27","2026-11-29","일본 도쿄","jpn","isu-gp-nhk-trophy-2026","https://programs.sbs.co.kr/programTemplate/amp/clip/pc/22000640529","신지아 여자 프리 · 우승 연기 (SBS)","여자 신지아 1위(220.84점), 유영 3위(199.99점)"]
  ].map(([name,start,end,place,code,slug,videoUrl,videoTitle,result]) => {
    const url = 'https://www.isuresults.com/results/season2627/gp'+code+'2026/index.htm';
    return event(name,"그랑프리",start,end,place,detail(slug),{result,resultSource:url,resultUrl:url,videoUrl,videoTitle});
  });
  const challengers = [
    ["크랜베리 인터내셔널", "2026-08-06", "2026-08-09", "미국 노우드", "isu-cs-cranberry-cup-international-2026", "https://ijs.usfigureskating.org/leaderboard/results/2026/37263/", "여자 김유성 1위(202.70점), 김유재 2위(180.92점)"],
    ["기노시타 그룹컵", "2026-09-04", "2026-09-06", "일본 도쿄", "challenger-series-kinoshita-group-cup", "https://www.jsfresults.com/InterNational/2026-2027/csjpn2026/index.htm", "남자 서민규 4위(251.07점), 김현겸 11위(194.86점) · 여자 김서영 8위(172.99점), 윤서진 10위(155.78점)"],
    ["존 닉스 페어 인터내셔널", "2026-09-11", "2026-09-12", "미국 노우드", "isu-cs-john-nicks-pairs-international-2026", "https://ijs.usfigureskating.org/leaderboard/results/2026/37250/index.htm"],
    ["롬바르디아 트로피", "2026-09-17", "2026-09-20", "이탈리아 베르가모", "isu-cs-lombardia-trophy-2026", "https://www.fisg.it/upload/result/7089/online/index.htm", "여자 신지아 2위(209.26점), 윤아선 4위(188.51점)"],
    ["네벨호른 트로피", "2026-09-24", "2026-09-26", "독일 오버스트도르프", "isu-cs-nebelhorn-trophy-2026", "https://www.deu-event.de/results/Nebelhorn_2026/CSGER2026/index.htm"],
    ["네펠라 메모리얼", "2026-09-24", "2026-09-27", "슬로바키아 브라티슬라바", "isu-cs-34th-nepela-memorial", "https://www.kraso.sk/wp-content/uploads/sutaze/2026_2027/MON26/index.htm"],
    ["트리알레티 트로피", "2026-09-30", "2026-10-03", "조지아 바투미", "isu-cs-trialeti-trophy", "https://results.vistream.com.pl/FS/2627/CSGEO2026/"],
    ["데니스 텐 메모리얼", "2026-10-07", "2026-10-11", "카자흐스탄 알마티", "isu-cs-denis-ten-memorial", "https://www.denistenmemorial.kz/results/", "여자 김유재 2위(209.20점)"],
    ["부다페스트 트로피", "2026-10-15", "2026-10-18", "헝가리 부다페스트", "isu-cs-budapest-trophy", "https://hunskate.hu/external/mukorcsolya/2026_2027/BudTrophy2026/index.htm"],
    ["탈린 트로피", "2026-11-16", "2026-11-22", "에스토니아 탈린", "isu-cs-tallinn-trophy-2026", "https://results.fsresults.info/2026-2027/CSEST2026/", "남자 김현겸 3위(213.24점)"],
    ["바르샤바컵", "2026-11-25", "2026-11-29", "폴란드 바르샤바", "isu-cs-pge-warsaw-cup-2026", "https://pzlf-wyniki.pl/2627/CSPOL2026/"],
    ["아이스챌린지", "2027-02-10", "2027-02-13", "오스트리아 그라츠", "isu-cs-icechallenge", ""]
  ].map(([name,start,end,place,slug,resultUrl,result=""])=>event(name,"챌린저 시리즈",start,end,place,detail(slug),{resultUrl,result,resultSource:resultUrl}));
  return [...grandPrix, ...challengers,
    event("자그레브 골든 스핀","챌린저 시리즈","2026-12-02","2026-12-05","크로아티아 자그레브",zagreb,{
      entry:"11월 28일 공개 명단에 한국 선수 없음",entryStatus:"none", entrySource:zagreb,
      sessions: [["2026-12-04", "21:00", "여자 쇼트"], ["2026-12-05", "21:00", "여자 프리"]],
      sessionNote: "시작 시각은 분 단위."
    }),
    event("아이스 클래식","국제 B급 대회","2026-12-02","2026-12-06","헝가리 부다페스트","https://hunskate.hu/wp-content/uploads/2026/10/INTL_Announcement_IceClassic_2026_final_1008.pdf"),
    event("회장배 랭킹대회","국내 랭킹대회","2026-12-03","2026-12-06","대한민국 서울 · 목동아이스링크",ranking,{
      entryGroups: [["여자 시니어", "신지아 · 유영 · 이해인"], ["남자 시니어", "서민규 · 김현겸 등"]],
      entryStatus:"confirmed",entrySource:ranking,
      sessions: [["2026-12-05", "12:56", "남자 쇼트"], ["2026-12-05", "14:16", "여자 쇼트"], ["2026-12-06", "12:36", "남자 프리"], ["2026-12-06", "14:19", "여자 프리"]],
      sessionNote: "시니어 첫 그룹 시작 시각."
    }),
    event("에듀스포트 트로피","국제 B급 대회","2026-12-07","2026-12-13","루마니아 부쿠레슈티",detail("edusport-throphy-2026")),
    event("그랑프리 파이널","그랑프리 파이널","2026-12-10","2026-12-12","중국 충칭",detail("isu-grand-prix-final-2026"),{
      entry:"여자 싱글 신지아 예비 2순위 · 11월 28일 ISU 최종 순위 기준",entryStatus:"reserve",entrySource:standings
    }),
    event("주니어 그랑프리 파이널","주니어 그랑프리","2026-12-10","2026-12-12","중국 충칭",detail("isu-grand-prix-final-2026"),{
      entry:"주니어 남자 싱글 최하빈",entryStatus:"confirmed",entrySource:"https://isu-skating.com/en/figure-skating/events/eventdetail/isu-grand-prix-final-2026/?tab=entries_15982&type=15750"
    }),
    event("소피아 트로피","국제 B급 대회","2027-01-12","2027-01-17","불가리아 소피아",detail("sofia-trophy-2027")),
    event("바바리안 오픈","국제 B급 대회","2027-01-19","2027-01-24","독일 오버스트도르프",detail("bavarian-open-2027")),
    event("유럽선수권","유럽선수권","2027-01-27","2027-01-31","스위스 로잔",detail("isu-european-championships-2027"),{entry:"유럽 회원국 대상 · 대한민국 대표 출전 대상 외",entryStatus:"ineligible"}),
    event("4대륙선수권","4대륙선수권","2027-02-10","2027-02-14","카자흐스탄 알마티",detail("isu-figure-skating-four-continents-championships")),
    event("세계주니어선수권","세계주니어선수권","2027-02-24","2027-02-28","불가리아 소피아",detail("isu-world-junior-championships-2027")),
    event("세계선수권","세계선수권","2027-03-17","2027-03-21","핀란드 탐페레",detail("isu-world-championships-2027")),
    event("월드 팀 트로피","국가대항전","2027-04-09","2027-04-12","일본 도쿄",detail("isu-world-figure-skating-team-trophy"))
  ];
})();
