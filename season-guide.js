'use strict';

const figureCalendar = 'https://www.isu-skating.com/en/figure-skating/';
const domesticCalendar = 'https://result.sports.or.kr/SK/INF001.do';
const shortTrackCalendar = 'https://www.isu-skating.com/en/short-track/';
const speedCalendar = 'https://www.isu-skating.com/en/speed-skating/news/isu-speed-skating-event-calendar-202627/';
const ibsfCalendar = 'https://www.ibsf.org/en/races-and-results';
const slidingWorlds = 'https://www.slidingfestival.no/en/program';
const filCalendar = 'https://www.fil-luge.org/en/news/4-year-calendas-of-fil-for-artificial-track-luge';

const seasonGuides = {
  '피겨스케이팅': {
    intro: '초반에는 챌린저와 그랑프리 일정이 겹칩니다. 겨울에는 국내 선발전과 대륙선수권, 봄에는 세계선수권과 국가대항전이 이어집니다.',
    milestones: [
      ['8~12월 주요 대회', '챌린저 시리즈', '크랜베리 인터내셔널로 시작해 네벨호른 트로피, 자그레브 골든 스핀 등으로 이어집니다. 그랑프리 기간에도 열려 여러 선수의 시즌 초반 프로그램을 볼 수 있습니다.'],
      ['8~10월', '주니어 그랑프리', '주니어 국제 시리즈로, 상위 선수들이 12월 파이널에 진출합니다.'],
      ['10~12월', '시니어 그랑프리와 파이널', '10~11월 앙제부터 도쿄까지 6개 대회가 열립니다. 시니어와 주니어 파이널은 12월 10~12일 충칭에서 열립니다.'],
      ['12월~겨울', '국내 회장배 랭킹대회와 종합선수권', '회장배 랭킹대회는 12월 3~6일 목동에서 열립니다. 겨울 종합선수권은 국내 시즌의 주요 대회로, 세부 일정과 선발 기준은 연맹 공지를 확인하세요.'],
      ['1~2월', '유럽선수권과 사대륙선수권', '유럽선수권은 1월 27~31일 로잔에서 열립니다. 한국 선수의 출전 대상인 사대륙선수권은 2월 10~14일 알마티에서 열립니다.'],
      ['2~3월', '주니어·시니어 세계선수권', '주니어는 2월 24~28일 소피아, 시니어는 3월 17~21일 탐페레에서 세계 타이틀을 겨룹니다.', true],
      ['4월', '월드 팀 트로피', '4월 9~12일 도쿄에서 열리는 국가대항전입니다. 각 종목의 성적을 합산해 팀 순위를 정합니다.'],
    ],
    sources: [['ISU 피겨 일정', figureCalendar], ['ISU 챌린저 일정', 'https://isu-skating.com/en/figure-skating/events/?month=All&type=ISU+Challenger+Series'], ['대한빙상경기연맹 국내 일정', domesticCalendar]],
  },
  '쇼트트랙': {
    intro: '월드투어는 여러 대회의 점수를 쌓는 시즌 시리즈입니다. 3월 세계선수권에서는 종목별 세계 타이틀을 겨룹니다.',
    milestones: [
      ['10~12월', '월드투어 전반 5개 대회', '밴쿠버·몬트리올을 거쳐 서울·상하이·베이징에서 열립니다.'],
      ['11~1월', '주니어 월드컵', '시니어 월드투어와 별도로 열리며 1월 아스타나 대회로 이어집니다.'],
      ['1월', '유럽선수권과 주니어 세계선수권', '유럽선수권은 드레스덴, 주니어 세계선수권은 1월 28~31일 아스타나에서 열립니다.'],
      ['2월', '월드투어 마무리', '그단스크와 틸뷔르흐에서 마지막 두 대회를 치릅니다.'],
      ['3월', '서울 세계선수권', '3월 12~14일 서울에서 개인 종목과 계주 세계선수권이 열립니다.', true],
    ],
    sources: [['ISU 쇼트트랙 일정', shortTrackCalendar]],
  },
  '스피드스케이팅': {
    intro: '11월에 시작하는 월드컵은 총 6개 대회로 진행됩니다. 2월 말에는 베이징 세계선수권이 열립니다.',
    milestones: [
      ['11~12월', '월드컵 전반 4개 대회', '베이징·오비히로에서 출발해 헤이렌베인·스타방에르로 이어집니다. 퀘벡에서는 주니어 월드컵도 열립니다.'],
      ['1월', '유럽선수권과 월드컵 재개', '헤이렌베인 유럽선수권 이후 솔트레이크시티에서 월드컵 5차를 치릅니다.'],
      ['2월 초', '월드컵 최종전', '2월 5~7일 캘거리에서 시니어 월드컵을 마무리합니다.'],
      ['2월 중순', '주니어 세계선수권', '2월 12~14일 이탈리아 바셀가 디 피네에서 열립니다.'],
      ['2월 말', '베이징 세계선수권', '2월 25~28일 베이징에서 시니어 세계 타이틀을 겨룹니다.', true],
    ],
    sources: [['ISU 스피드스케이팅 일정', speedCalendar]],
  },
  '봅슬레이': {
    intro: '대륙컵과 월드컵이 겨울 동안 병행됩니다. 2월에는 월드컵을 마무리하고 릴레함메르 세계선수권으로 향합니다.',
    milestones: [
      ['11월~겨울', '대륙컵', '유럽컵·북아메리카컵·아시안컵이 월드컵과 별도로 열립니다.'],
      ['11~12월', '월드컵 전반', '알텐베르크에서 시작해 인스브루크와 코르티나담페초로 이어집니다.'],
      ['1~2월 초', '월드컵 후반과 최종전', '독일과 스위스 등에서 경기를 치른 뒤 2월 6~7일 시굴다에서 최종전을 치릅니다.'],
      ['2월 하순', '릴레함메르 세계선수권', '2월 20~28일 봅슬레이 경기가 이어집니다. 여자 모노봅·2인승, 남자 2인승·4인승을 볼 수 있습니다.', true],
    ],
    sources: [['IBSF 대회 일정', ibsfCalendar], ['릴레함메르 공식 프로그램', slidingWorlds]],
  },
  '스켈레톤': {
    intro: '봅슬레이와 같은 트랙에서 열리는 대회가 많지만, 스켈레톤 개인전과 혼성 단체전 일정은 따로 확인할 수 있습니다.',
    milestones: [
      ['11월~겨울', '대륙컵', '유럽컵·북아메리카컵·아시안컵이 겨울 동안 열립니다.'],
      ['11~12월', '월드컵 전반', '알텐베르크에서 시작해 인스브루크와 코르티나담페초로 이어집니다.'],
      ['1월', '주니어 세계선수권', '1월 23~24일 알텐베르크에서 열립니다.'],
      ['2월 초', '월드컵 최종전', '2월 5일 시굴다에서 월드컵을 마무리합니다.'],
      ['2월 중순', '릴레함메르 세계선수권', '2월 18~20일 개인전과 혼성 단체전이 열립니다.', true],
    ],
    sources: [['IBSF 대회 일정', ibsfCalendar], ['릴레함메르 공식 프로그램', slidingWorlds]],
  },
  '루지': {
    intro: '11월부터 3월까지 월드컵이 이어집니다. 세계선수권은 월드컵 시리즈 중간인 2월에 열립니다.',
    milestones: [
      ['11~12월', '월드컵 개막과 아시아 경기', '빈터베르크에서 시작해 평창과 옌칭으로 이어집니다. 평창 본 경기는 12월 12~13일입니다.'],
      ['1월', '유럽 월드컵', '시굴다·알텐베르크·오버호프에서 월드컵이 이어집니다.'],
      ['2월 초', '인스브루크 세계선수권', '인스브루크-이글스의 인공 트랙에서 열리며, 주요 경기는 2월 5~7일입니다.', true],
      ['2~3월', '월드컵 재개와 최종전', '세계선수권 뒤 코르티나와 라플라뉴를 거쳐 3월 쾨니히스제에서 시리즈를 마칩니다.'],
    ],
    sources: [['FIL 시즌 일정', filCalendar], ['FIL 세계선수권', 'https://www.fil-luge.org/en/media/54th-fil-world-championships']],
  },
};

const guideSports = byId('guide-sports');
const guideContent = byId('guide-content');

function showSeasonGuide(sport) {
  const guide = seasonGuides[sport];
  for (const b of guideSports.querySelectorAll('button')) {
    b.setAttribute('aria-pressed', String(b.dataset.sport === sport));
  }
  guideContent.innerHTML =
    '<h3>'+esc(sport)+'</h3><p class="guide-intro">'+esc(guide.intro)+'</p>'+
    '<ol class="season-timeline">'+guide.milestones.map(([period,title,description,major])=>
      '<li'+(major?' class="major"':'')+'><span class="guide-period">'+esc(period)+'</span>'+
      '<div><h4>'+esc(title)+'</h4><p>'+esc(description)+'</p></div></li>').join('')+'</ol>'+
    '<div class="actions guide-sources">'+guide.sources.map(([label,url])=>external(url,esc(label),'action')).join('')+'</div>';
}

for (const sport of Object.keys(seasonGuides)) {
  const item = button(sport, () => showSeasonGuide(sport));
  item.dataset.sport = sport;
  guideSports.append(item);
}
showSeasonGuide('피겨스케이팅');
