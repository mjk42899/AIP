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
    intro: '시즌 초엔 챌린저와 그랑프리를 함께 볼 수 있어요. 겨울엔 국내 선발전과 대륙선수권, 봄엔 세계선수권과 국가대항전이 기다려요.',
    milestones: [
      ['8~12월 주요 대회', '챌린저 시리즈', '크랜베리 인터내셔널에서 시작해 네벨호른 트로피, 자그레브 골든 스핀으로 이어져요. 그랑프리와 겹치는 주에도 여러 선수의 새 프로그램을 볼 수 있어요.'],
      ['8~10월', '주니어 그랑프리', '주니어 선수들이 시즌 초반부터 점수를 쌓아 12월 파이널 자리를 노려요.'],
      ['10~12월', '시니어 그랑프리와 파이널', '10~11월 앙제에서 도쿄까지 6개 대회가 이어져요. 시니어와 주니어 파이널 경기는 12월 10~12일 충칭에서 볼 수 있어요.'],
      ['12월~겨울', '국내 회장배 랭킹대회와 종합선수권', '회장배 랭킹대회는 12월 3~6일 목동에서 만날 수 있어요. 겨울 종합선수권 일정과 선발 기준은 연맹 공지에 나와요.'],
      ['1~2월', '유럽선수권과 사대륙선수권', '유럽선수권은 1월 27~31일 로잔에서 열려요. 한국 선수가 출전할 수 있는 사대륙선수권은 2월 10~14일 알마티에서 열려요.'],
      ['2~3월', '주니어·시니어 세계선수권', '주니어는 2월 24~28일 소피아에서, 시니어는 3월 17~21일 탐페레에서 세계 챔피언 자리를 겨뤄요.', true],
      ['4월', '월드 팀 트로피', '4월 9~12일 도쿄에서 열리는 국가대항전이에요. 각 종목의 성적을 모아 팀 순위를 정해요.'],
    ],
    sources: [['ISU 피겨 일정', figureCalendar], ['ISU 챌린저 일정', 'https://isu-skating.com/en/figure-skating/events/?month=All&type=ISU+Challenger+Series'], ['대한빙상경기연맹 국내 일정', domesticCalendar]],
  },
  '쇼트트랙': {
    intro: '월드투어를 따라가며 시즌 순위가 어떻게 바뀌는지 볼 수 있어요. 3월엔 서울에서 세계 챔피언을 가려요.',
    milestones: [
      ['10~12월', '월드투어 전반 5개 대회', '밴쿠버와 몬트리올을 거쳐 서울, 상하이, 베이징으로 이어져요.'],
      ['11~1월', '주니어 월드컵', '주니어 월드컵은 자체 일정으로 열려요. 1월에는 아스타나로 가요.'],
      ['1월', '유럽선수권과 주니어 세계선수권', '유럽선수권은 드레스덴에서, 주니어 세계선수권은 1월 28~31일 아스타나에서 열려요.'],
      ['2월', '월드투어 마무리', '그단스크와 틸뷔르흐에서 마지막 두 경기가 열려요.'],
      ['3월', '서울 세계선수권', '3월 12~14일 서울에서 개인전과 계주 세계선수권을 볼 수 있어요.', true],
    ],
    sources: [['ISU 쇼트트랙 일정', shortTrackCalendar]],
  },
  '스피드스케이팅': {
    intro: '11월부터 월드컵 6개 대회가 이어져요. 2월 말엔 다시 베이징에서, 이번에는 세계선수권으로 만나요.',
    milestones: [
      ['11~12월', '월드컵 전반 4개 대회', '베이징과 오비히로를 시작으로 헤이렌베인, 스타방에르까지 이어져요. 퀘벡에선 주니어 월드컵도 볼 수 있어요.'],
      ['1월', '유럽선수권과 월드컵 재개', '헤이렌베인 유럽선수권이 끝나면 솔트레이크시티에서 월드컵 5차가 열려요.'],
      ['2월 초', '월드컵 최종전', '2월 5~7일 캘거리에서 시니어 월드컵 시즌이 마무리돼요.'],
      ['2월 중순', '주니어 세계선수권', '2월 12~14일 이탈리아 바셀가 디 피네에서 주니어 선수들을 만날 수 있어요.'],
      ['2월 말', '베이징 세계선수권', '2월 25~28일 베이징에서 시니어 세계 챔피언이 정해져요.', true],
    ],
    sources: [['ISU 스피드스케이팅 일정', speedCalendar]],
  },
  '봅슬레이': {
    intro: '겨울 내내 대륙컵과 월드컵을 함께 볼 수 있어요. 2월 월드컵 최종전 뒤에는 릴레함메르 세계선수권이 열려요.',
    milestones: [
      ['11월~겨울', '대륙컵', '유럽컵, 북아메리카컵, 아시안컵은 각각의 일정으로 열려요.'],
      ['11~12월', '월드컵 전반', '알텐베르크에서 출발해 인스브루크와 코르티나담페초로 이어져요.'],
      ['1~2월 초', '월드컵 후반과 최종전', '독일과 스위스 등을 거쳐 2월 6~7일 시굴다에서 월드컵을 마무리해요.'],
      ['2월 하순', '릴레함메르 세계선수권', '2월 20~28일에 여자 모노봅·2인승과 남자 2인승·4인승 경기를 볼 수 있어요.', true],
    ],
    sources: [['IBSF 대회 일정', ibsfCalendar], ['릴레함메르 공식 프로그램', slidingWorlds]],
  },
  '스켈레톤': {
    intro: '봅슬레이와 같은 트랙을 쓰는 대회가 많아요. 스켈레톤 개인전과 혼성 단체전 시간을 따로 챙겨두면 편해요.',
    milestones: [
      ['11월~겨울', '대륙컵', '겨울 내내 유럽컵, 북아메리카컵, 아시안컵이 이어져요.'],
      ['11~12월', '월드컵 전반', '알텐베르크에서 출발해 인스브루크와 코르티나담페초로 이어져요.'],
      ['1월', '주니어 세계선수권', '1월 23~24일 알텐베르크에서 주니어 선수들이 세계 타이틀에 도전해요.'],
      ['2월 초', '월드컵 최종전', '2월 5일 시굴다에서 시즌 마지막 월드컵이 열려요.'],
      ['2월 중순', '릴레함메르 세계선수권', '2월 18~20일에는 개인전과 혼성 단체전을 볼 수 있어요.', true],
    ],
    sources: [['IBSF 대회 일정', ibsfCalendar], ['릴레함메르 공식 프로그램', slidingWorlds]],
  },
  '루지': {
    intro: '11월부터 3월까지 월드컵이 이어져요. 한창 시즌이 무르익는 2월엔 세계선수권도 열려요.',
    milestones: [
      ['11~12월', '월드컵 개막과 아시아 경기', '빈터베르크에서 출발해 평창과 옌칭으로 가요. 평창 월드컵 본 경기는 12월 12~13일에 볼 수 있어요.'],
      ['1월', '유럽 월드컵', '시굴다, 알텐베르크, 오버호프에서 월드컵이 이어져요.'],
      ['2월 초', '인스브루크 세계선수권', '2월 5~7일, 인스브루크-이글스 인공 트랙에서 주요 경기가 열려요.', true],
      ['2~3월', '월드컵 재개와 최종전', '세계선수권이 끝나면 코르티나와 라플라뉴를 거쳐 3월 쾨니히스제에서 시즌을 마무리해요.'],
    ],
    sources: [['FIL 시즌 일정', filCalendar], ['FIL 세계선수권', 'https://www.fil-luge.org/en/media/54th-fil-world-championships']],
  },
  '컬링': {
    intro:'남녀 4인조와 믹스더블의 세계선수권 일정이 서로 달라요. 1월 로흐야 믹스더블부터 봄 세계선수권까지 이어져요.',
    milestones:[
      ['11~12월','세계선수권 예선과 주니어 B','11월에는 남녀 세계선수권 예선이, 12월에는 로흐야에서 주니어 B 대회가 열려요.'],
      ['1월','세계 믹스더블 컬링 선수권','1월 4~10일 핀란드 로흐야에서 열려요. 한국 대표팀의 조별리그 경기 시간을 일정에서 확인할 수 있어요.',true],
      ['2~3월','주니어·휠체어 세계선수권','2월에는 애버딘에서 주니어, 로흐야에서 휠체어 단체전이 열려요. 휠체어 믹스더블은 3월에 이어져요.'],
      ['3~4월','남녀 4인조 세계선수권','여자 대회는 3월 13~21일, 남자 대회는 3월 26일~4월 4일 열려요. 한국은 두 대회 모두 출전권을 확보했어요.',true],
      ['4월','세계 혼성 4인조 선수권','4월 3~10일 캐나다 펜틱턴에서 혼성 4인조 세계 챔피언을 가려요.'],
    ],
    sources:[['세계컬링연맹 시즌 일정',curlingCalendar],['공식 스코어','https://livescores.worldcurling.org/'],['공식 중계·다시보기',curlingChannel]],
  },
  ...snowSports.guides,
};

const guideSports = byId('guide-sports');
const guideContent = byId('guide-content');

function showSeasonGuide(sport) {
  const guide = seasonGuides[sport];
  for (const b of guideSports.querySelectorAll('button')) {
    b.setAttribute('aria-pressed', String(b.dataset.sport === sport));
  }
  const levels = competitionLevels[sport];
  const levelRows = levels.rows.map(([title,description]) =>
    '<div><dt>'+esc(title)+'</dt><dd>'+esc(description)+'</dd></div>').join('');
  const links = sources => sources.map(([label,url]) => external(url,esc(label),'action')).join('');
  guideContent.innerHTML =
    '<h3>'+esc(sport)+'</h3><p class="guide-intro">'+esc(guide.intro)+'</p>'+
    renderAthletes(sport)+renderSportExplainer(sport)+
    '<div class="guide-columns">'+
      '<section aria-labelledby="guide-levels-heading">'+
        '<h4 id="guide-levels-heading">국제대회는 뭐가 다를까요?</h4>'+
        '<dl class="competition-levels">'+levelRows+'</dl>'+
        (levels.note ? '<p class="guide-level-note">'+esc(levels.note)+'</p>' : '')+
        '<div class="actions guide-sources">'+links(levels.sources)+'</div>'+
      '</section>'+
      '<section aria-labelledby="guide-timeline-heading">'+
        '<h4 id="guide-timeline-heading">이번 시즌 흐름</h4>'+
        '<ol class="season-timeline">'+guide.milestones.map(([period,title,description,major])=>
          '<li'+(major?' class="major"':'')+'><span class="guide-period">'+esc(period)+'</span>'+
          '<div><h5>'+esc(title)+'</h5><p>'+esc(description)+'</p></div></li>').join('')+'</ol>'+
        '<div class="actions guide-sources">'+links(guide.sources)+'</div>'+
      '</section>'+
    '</div>';
  for (const canvas of guideContent.querySelectorAll('canvas[data-scene]')) {
    drawSportDiagram(canvas,sport);
  }
}

for (const sport of Object.keys(seasonGuides)) {
  const item = button(sport, () => showSeasonGuide(sport));
  item.dataset.sport = sport;
  item.insertAdjacentHTML('afterbegin', sportIcon(sport,true));
  guideSports.append(item);
}
showSeasonGuide('피겨스케이팅');
