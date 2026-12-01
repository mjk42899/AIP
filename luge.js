window.lugeEvents = (() => {
  const fil = 'https://www.fil-luge.org/en/media/';
  const races = [
    ['빈터베르크 월드컵 1차','월드컵','2026-11-28','2026-11-29','독일 빈터베르크','eberspaecher-world-cup-51',{
      entryStatus:'none', entry:'FIL 월드컵 본선과 네이션스컵 결과표에서 한국 선수가 확인되지 않았습니다.',
      entrySource:fil+'eberspaecher-world-cup-51'
    }],
    ['평창 월드컵 2차','월드컵','2026-12-12','2026-12-13','대한민국 평창 · 올림픽슬라이딩센터','eberspaecher-world-cup-52',{
      entryStatus:'대표팀 참가 예정',
      entry:'대한루지경기연맹 발표에 따르면 한국 대표팀은 평창에서 시즌 국제대회에 나설 예정입니다. FIL 대회 페이지에서 개인별 최종 출발 명단은 확인되지 않았습니다.',
      entrySource:'https://www.yna.co.kr/amp/view/AKR20261016144600007',
      scheduleSource:'https://www.fil-luge.org/cdn/uploads/detailed-schedule-eberspaecher-wc-26-27-status12november.pdf',
      sessions: [["2026-12-11", "14:30", "네이션스컵"], ["2026-12-12", "15:04", "남자 2인승"], ["2026-12-12", "17:09", "여자 1인승"], ["2026-12-13", "14:53", "여자 2인승"], ["2026-12-13", "16:45", "남자 1인승"], ["2026-12-13", "19:45", "혼성 경기"]]
    }],
    ['옌칭 월드컵 3차','월드컵','2026-12-19','2026-12-20','중국 옌칭','eberspaecher-world-cup-53'],
    ['옌칭 아시아선수권','아시아선수권','2026-12-19','2026-12-20','중국 옌칭','12th-fil-asian-championships'],
    ['시굴다 월드컵 4차','월드컵','2027-01-09','2027-01-10','라트비아 시굴다','eberspaecher-world-cup-54'],
    ['알텐베르크 월드컵 5차','월드컵','2027-01-16','2027-01-17','독일 알텐베르크','eberspaecher-world-cup-55'],
    ['오버호프 월드컵 6차','월드컵','2027-01-23','2027-01-24','독일 오버호프','eberspaecher-world-cup-super-slide-mode'],
    ['인스브루크 세계선수권','세계선수권','2027-02-05','2027-02-07','오스트리아 인스브루크','54th-fil-world-championships'],
    ['코르티나 월드컵 7차','월드컵','2027-02-13','2027-02-14','이탈리아 코르티나담페초','eberspaecher-world-cup-56'],
    ['라플라뉴 월드컵 8차','월드컵','2027-02-20','2027-02-21','프랑스 라플라뉴','eberspaecher-world-cup-57'],
    ['쾨니히스제 월드컵 9차','월드컵','2027-03-05','2027-03-07','독일 쾨니히스제','eberspaecher-world-cup-58'],
    ['릴레함메르 주니어 월드컵 1·2차','주니어 월드컵','2026-12-11','2026-12-13','노르웨이 릴레함메르','1st-and-2nd-juniors-world-cup'],
    ['빈터베르크 주니어 세계선수권','주니어 세계선수권','2027-02-12','2027-02-14','독일 빈터베르크','42nd-fil-junior-world-championships'],
    ['평창 유스 A 아시아선수권','유스 A 아시아선수권','2027-02-26','2027-02-27','대한민국 평창','2nd-youth-a-asia-championships']
  ];
  return races.map(([name,series,start,end,place,slug,details]) => ({
    sport:'루지', name, series, start, end, place, source:fil+slug, eventUrl:fil+slug,
    entry:'', result:'', ...details
  }));
})();
