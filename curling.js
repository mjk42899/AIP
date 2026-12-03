'use strict';

const curlingCalendar = 'https://worldcurling.org/2026/09/2026-2027-calendar/';
const curlingChannel = 'https://worldcurling.org/curlingchannel/';
const curlingMixedDoubles = 'https://worldcurling.org/events/worldmixeddoubles/';
const seoulCurlingCup = 'https://sites.google.com/view/seoulcurlingcup/';

const curlingEvents = [
  {
    name:'서울국제컬링컵', series:'국제대회', place:'의정부 · 의정부컬링장',
    start:'2026-11-19', end:'2026-11-22', source:seoulCurlingCup,
    entryStatus:'confirmed', entry:'한국 남녀 4인조 참가',
    scheduleSource:'https://home.curlingzone.com/event.php?eventid=9824&view=Watch',
    sessions:[
      ['2026-11-22','13:00','여자 준결승 · 한국(김지윤 팀) 대 일본(이치야마 팀)'],
      ['2026-11-22','18:00','여자 결승 · 한국(김지윤 팀) 대 노르웨이(비에른스타 팀)'],
    ],
    result:'여자 4인조 · 김지윤 팀 1위',
    resultRows:['여자 4인조 · 김지윤 팀 1위 (결승 4–1)'],
    resultUrl:'https://home.curlingzone.com/event.php?eventid=9824&showall=1&view=Scores',
    videoUrl:'https://www.youtube.com/watch?v=G4VZ-tENmJc', videoTitle:'서울국제컬링컵 여자 결승 다시보기',
  },
  {
    name:'세계 주니어 B 컬링 선수권 · 남자', series:'세계선수권 예선', place:'핀란드 · 로흐야',
    start:'2026-12-08', end:'2026-12-14', source:'https://worldcurling.org/events/worldjuniorb/',
    entryStatus:'none', entrySource:'https://worldcurling.org/2026/12/wjbcc2026-men-preview/',
    scheduleSource:'https://livescores.worldcurling.org/wjbcc/aspnet/summary?EventID=1',
    sessions:[
      ['2026-12-08','17:00','조별리그 첫 경기'],
      ['2026-12-13','23:00','8강'],
      ['2026-12-14','17:00','준결승 및 본선 진출 결정전'],
      ['2026-12-14','23:00','최종 세션'],
    ],
  },
  {
    name:'세계 주니어 B 컬링 선수권 · 여자', series:'세계선수권 예선', place:'핀란드 · 로흐야',
    start:'2026-12-16', end:'2026-12-21', source:'https://worldcurling.org/events/worldjuniorb/',
  },
  {
    name:'세계 믹스더블 컬링 선수권', series:'세계선수권', place:'핀란드 · 로흐야',
    start:'2027-01-04', end:'2027-01-10', source:curlingMixedDoubles,
    entryStatus:'confirmed', entry:'대한민국 대표팀 · 공식 대진 확인',
    entrySource:'https://worldcurling.org/2026/10/wmdqe2627-recap/', scheduleSource:curlingMixedDoubles,
    sessions:[
      ['2027-01-05','03:00','조별리그 · 한국 대 이탈리아'],
      ['2027-01-05','19:30','조별리그 · 한국 대 라트비아'],
      ['2027-01-06','02:30','조별리그 · 한국 대 헝가리'],
      ['2027-01-06','21:00','조별리그 · 한국 대 미국'],
      ['2027-01-07','16:00','조별리그 · 한국 대 네덜란드'],
      ['2027-01-07','23:00','조별리그 · 한국 대 스코틀랜드'],
      ['2027-01-08','17:00','조별리그 · 한국 대 독일'],
      ['2027-01-09','01:00','조별리그 · 한국 대 에스토니아'],
      ['2027-01-09','19:30','조별리그 · 한국 대 일본'],
      ['2027-01-10','02:00','플레이오프 · 진출 시'],
      ['2027-01-10','16:00','준결승 · 진출 시'],
      ['2027-01-10','22:00','메달 결정전 · 진출 시'],
    ],
    detailLinks:[['공식 중계 안내',curlingChannel]],
  },
  {
    name:'세계 주니어 컬링 선수권', series:'세계선수권', place:'스코틀랜드 · 애버딘',
    start:'2027-02-06', end:'2027-02-14', source:'https://worldcurling.org/events/worldjuniors/',
  },
  {
    name:'세계 휠체어 컬링 선수권', series:'세계선수권', place:'핀란드 · 로흐야',
    start:'2027-02-20', end:'2027-02-27', source:'https://worldcurling.org/events/worldwheelchair/',
    entryStatus:'대표팀 참가 예정', entry:'대한민국 본선 출전권 확보',
    entrySource:'https://worldcurling.org/2026/11/wwhbcc2026-recap/',
  },
  {
    name:'세계 휠체어 믹스더블 컬링 선수권', series:'세계선수권', place:'핀란드 · 로흐야',
    start:'2027-03-01', end:'2027-03-08', source:'https://worldcurling.org/events/worldwheelchairmixeddoubles/',
  },
  {
    name:'세계 여자 컬링 선수권', series:'세계선수권', place:'개최지 미정',
    start:'2027-03-13', end:'2027-03-21', source:'https://worldcurling.org/events/worldwomens/',
    entryStatus:'대표팀 참가 예정', entry:'대한민국 본선 출전권 확보',
    entrySource:'https://worldcurling.org/2026/11/wcqw2026-recap/',
    detailLinks:[['공식 중계 안내',curlingChannel]],
  },
  {
    name:'세계 남자 컬링 선수권', series:'세계선수권', place:'캐나다 · 세인트존',
    start:'2027-03-26', end:'2027-04-04', source:'https://worldcurling.org/events/worldmens/',
    entryStatus:'대표팀 참가 예정', entry:'대한민국 본선 출전권 확보',
    entrySource:'https://worldcurling.org/2026/11/wcqm2026-preview/',
    detailLinks:[['공식 중계 안내',curlingChannel]],
  },
  {
    name:'세계 혼성 4인조 컬링 선수권', series:'세계선수권', place:'캐나다 · 펜틱턴',
    start:'2027-04-03', end:'2027-04-10', source:'https://worldcurling.org/events/worldmixed/',
  },
].map(event => ({sport:'컬링', ...event}));
