'use strict';

const sportExplainers = {
  '피겨스케이팅': {
    figures: [
      ['axel','악셀은 앞을 보고 뛰어요','앞으로 미끄러지다 한 발로 뛰어오른 뒤, 공중에서 돌아 뒤로 착지해요.'],
      ['jumpEdges','도약을 구별하는 엣지와 토픽','날의 어느 쪽을 타다가 뛰는지, 반대쪽 스케이트 앞니를 찍는지 보면 점프를 구별할 수 있어요.'],
      ['figureScore','점수는 어떻게 더할까요?','기술점(TES)에 구성점(PCS)을 더하고, 넘어짐 같은 감점이 있으면 빼요.'],
    ],
    race:'피겨 싱글은 쇼트와 프리의 점수를 더해 최종 순위를 정해요. 아래 시간과 필수 요소는 2026/27 시니어 싱글 기준이에요. 주니어·페어·아이스댄스에는 각 부문 규정이 있어요.',
    video:['악셀 도약을 영상으로 보기','ISU','https://www.youtube.com/watch?v=kcvWxyBKFFQ'],
    source:['ISU 채점 방식','https://www.isu-skating.com/en/figure-skating/news/how-do-you-score-points-in-figure-skating/'],
  },
  '쇼트트랙': {
    figures: [
      ['pack','같은 트랙에서 자리 싸움','선수들이 한꺼번에 출발해 111.12m 트랙을 돌고, 결승선을 통과한 순서로 순위가 정해져요.'],
      ['pass','안쪽과 바깥쪽 추월','안쪽으로 빈틈을 파고들거나, 속도를 살려 바깥으로 크게 돌아 앞서요.'],
    ],
    race:'500m, 1,000m, 1,500m 같은 개인 종목은 예선부터 결승까지 여러 라운드를 거쳐요. 계주에서는 다음 주자를 밀어 속도를 이어주는 장면을 볼 수 있어요.',
    video:['쇼트트랙 경기 방식 영상','Olympics','https://www.youtube.com/watch?v=GU2rxHNQYTk'],
    source:['ISU 쇼트트랙 규칙','https://www.isu-skating.com/en/short-track/news/short-track-rules-regulations-and-disqualifications/'],
  },
  '스피드스케이팅': {
    figures: [
      ['lanes','400m 트랙의 두 레인','일반 개인 기록 경기에서는 두 선수가 안쪽과 바깥쪽 레인에서 달려요.'],
      ['crossover','맞은편 직선에서 레인 교대','두 레인의 거리 차이를 맞추기 위해 교차 구간에서 안쪽과 바깥쪽을 바꿔요.'],
    ],
    race:'일반 개인 종목은 한 조에서 먼저 들어왔는지보다 전체 선수 중 기록이 얼마나 빠른지가 중요해요. 매스스타트에서는 여러 선수가 한꺼번에 출발해 자리 싸움을 해요.',
    video:['헤이렌베인 세계선수권 하이라이트','ISU','https://www.youtube.com/watch?v=oywHiqORMFo'],
    source:['ISU 스피드스케이팅 규칙','https://www.isu-skating.com/en/news/speed-skating-rules-explained/'],
  },
  '컬링': {
    figures:[
      ['curlingScore','하우스 중심에 가까운 스톤이 득점','파란 스톤 두 개가 가장 가까운 주황 스톤보다 중심에 가까워 파란 팀이 2점을 얻어요.'],
      ['curlingShots','가드를 돌아 하우스 안으로','앞을 막은 스톤이 가드예요. 상대 스톤을 밀어내는 테이크아웃과 빈 곳에 스톤을 놓는 드로우를 구분해 보세요.'],
    ],
    race:'두 팀이 번갈아 스톤을 던져요. 한 엔드가 끝나면 하우스에 닿아 있는 스톤 가운데 상대 팀 스톤보다 중심에 가까운 것마다 1점을 얻어요.',
    video:['한국 대 덴마크 믹스더블 하이라이트','세계컬링연맹','https://www.youtube.com/watch?v=vrbGrLJPuoA'],
    source:['세계컬링연맹 경기 방식','https://worldcurling.org/about/curling/'],
  },
  '봅슬레이': {
    figures: [
      ['bobPush','달리면서 썰매를 밀어요','팀이 함께 달려 썰매에 속도를 붙인 다음, 달리는 썰매에 차례로 올라타요.'],
      ['bobRide','탑승 뒤엔 파일럿이 조종','맨 앞의 파일럿이 코너를 돌아 나갈 주행선을 잡고, 나머지 선수는 몸을 낮춰요.'],
    ],
    race:'여자 모노봅은 한 명, 2인승과 4인승은 팀으로 타요. 같은 트랙을 여러 번 주행한 뒤 기록을 더해 순위를 정하고, 주행 횟수는 대회에 따라 달라요.',
    video:['봅슬레이, 출발부터 주행까지','IBSF','https://www.youtube.com/watch?v=MqVTjByLadY'],
    source:['IOC 봅슬레이·스켈레톤 종목 안내','https://www.olympics.com/ioc/international-bobsleigh-and-skeleton-federation'],
  },
  '스켈레톤': {
    figures: [
      ['skeletonPush','혼자 밀고 달려요','썰매 옆에서 밀며 달린 뒤 속도가 붙으면 몸을 앞으로 던지듯 올라타요.'],
      ['skeletonRide','엎드려서 머리부터','팔을 몸 옆에 붙인 채 머리부터 내려와요. 어깨와 다리의 작은 움직임으로 주행선을 조절해요.'],
    ],
    race:'혼자 썰매를 타고 얼음 트랙을 내려와요. 여러 차례 주행한 시간을 합산하기 때문에 한 번 빠른 기록을 내는 것만큼 매번 안정적으로 내려오는 게 중요해요.',
    video:['선수들이 알려주는 스켈레톤','IBSF','https://www.youtube.com/watch?v=SWub0CTbg3Y'],
    source:['IOC 봅슬레이·스켈레톤 종목 안내','https://www.olympics.com/ioc/international-bobsleigh-and-skeleton-federation'],
  },
  '루지': {
    figures: [
      ['lugeStart','앉은 채 손잡이를 당겨 출발','썰매 위에 앉아 양쪽 손잡이로 몸을 밀어내고, 장갑의 스파이크로 얼음을 짚어 속도를 붙여요.'],
      ['lugeRide','등을 대고 발부터','발이 먼저 내려가요. 몸을 낮게 펴고, 다리 압력과 어깨 움직임으로 썰매를 조절해요.'],
    ],
    race:'1인승과 2인승이 있고, 팀 계주에서는 주자가 결승 지점의 터치패드를 쳐 다음 썰매의 출발문을 열어요. 개인·2인승은 여러 주행의 합계 기록으로 겨뤄요.',
    video:['Professor Luge 입문 영상','FIL','https://www.youtube.com/watch?v=ZPwL-jCdG_g'],
    source:['FIL 인공트랙 규정','https://www.fil-luge.org/cdn/uploads/iro-2026-at-eng-website-15102026.pdf'],
  },
  '스노보드': {
    figures: [
      ['boardPipe','하프파이프는 양쪽 벽을 번갈아 타요','드롭인으로 속도를 붙여 벽 끝인 립을 넘고, 같은 벽의 경사에 착지해요. 다음 벽까지 속도를 이어가는 게 중요해요.'],
      ['bigAir','빅에어는 큰 점프 한 번','큰 점프대에서 뛰어올라 공중 기술을 보여줘요. 회전, 보드를 잡는 동작, 착지를 함께 봐요.'],
      ['parallel','평행대회전은 나란히 레이스','선수 두 명이 나란히 놓인 코스에서 각각의 기문을 통과하며 겨뤄요.'],
    ],
    race:'같은 보드를 타도 경기 방식은 달라요. 빅에어·하프파이프·슬로프스타일은 기술을 점수로 겨뤄요. 알파인은 기문을 빠르게 통과하고, 스노보드크로스는 여러 선수가 한 코스를 함께 내려와요.',
    video:['최가온 하프파이프 금메달 하이라이트','Olympics','https://www.youtube.com/watch?v=81u29LaY4KM'],
    source:['호주올림픽위원회 스노보드 종목 안내','https://www.olympics.com.au/sports/snowboard/'],
  },
  '프리스타일 스키': {
    figures: [
      ['moguls','모글은 요철 사이로 턴','촘촘한 눈 언덕 사이를 돌고 내려오는 중간에 두 번 점프해요.'],
      ['pipe','하프파이프는 양쪽 벽을 오가요','U자 코스에서 왼쪽과 오른쪽 벽을 오르며 공중 기술을 이어가요.'],
    ],
    race:'싱글 모글은 턴 60%, 공중 동작 20%, 속도 20%로 점수를 매겨요. 에어리얼은 점프대 한 곳에서 공중 기술과 착지에 집중해요. 프리스키의 하프파이프·슬로프스타일·빅에어는 서로 다른 코스에서 기술의 난도와 완성도를 겨뤄요.',
    video:['모글, 심판은 어디를 볼까?','FIS','https://www.youtube.com/watch?v=U1yNDjW2wyU'],
    source:['FIS 2026/27 모글 채점','https://www.fis-ski.com/freestyle/news/moguls-aerials-2026-27/more-difficult-grabs-more-precise-landings-what-s-changing-in-moguls-for-2026-27-'],
  },
  '알파인 스키': {
    figures: [
      ['slalom','회전은 기문이 촘촘해요','짧은 간격으로 기문이 이어져서 좌우로 빠르게 방향을 바꿔요.'],
      ['downhill','활강은 길게, 빠르게','기문 간격이 더 넓고 긴 코스에서 속도를 살려 내려와요.'],
    ],
    race:'회전과 대회전은 기문 사이를 도는 기술이 중요하고, 보통 두 차례 기록을 더해요. 활강과 슈퍼대회전은 속도 종목이에요. 슈퍼대회전은 활강에 비해 방향 전환이 더 자주 들어가요.',
    video:['알파인 스키 종목 비교 영상','Olympics','https://www.youtube.com/watch?v=4orKCA_pGg4'],
    source:['IOC 알파인 스키 세부 종목 비교','https://www.olympics.com/ioc/news/the-differences-between-alpine-skiing-disciplines'],
  },
  '크로스컨트리 스키': {
    figures: [
      ['classic','클래식은 나란한 스키 자국','정비된 두 줄의 홈을 따라 스키를 앞뒤로 움직이는 모습이 대표적이에요.'],
      ['skating','프리에서는 스케이팅 주법','스케이트를 타듯 스키를 V자로 벌려 좌우로 밀어요.'],
    ],
    race:'짧은 스프린트는 예선 이후 여러 명이 한 조로 맞붙어요. 거리가 긴 경기는 각자 출발해 기록을 비교하거나, 함께 출발해 결승선 순서로 겨뤄요. 스키애슬론에서는 클래식에 이어 프리 주법으로 달려요.',
    video:['크로스컨트리 경기 방식 영상','Olympics','https://www.youtube.com/watch?v=vujBTIjvoCE'],
    source:['FIS 크로스컨트리 주법과 규칙','https://www.fis-ski.com/inside-fis/news/2024-25/how-yellow-cards-and-reprimands-keep-racers-in-check'],
  },
  '스키점프': {
    figures: [
      ['jumpFlight','도약 뒤 스키를 V자로','도약대 끝에서 몸을 앞으로 내밀고, 공중에서 스키를 V자로 벌려요.'],
      ['telemark','착지 땐 한 발을 앞으로','한쪽 발을 앞에 두고 무릎을 굽히는 텔레마크 착지는 자세 점수에도 영향을 줘요.'],
    ],
    race:'멀리 뛰는 것과 자세가 모두 중요해요. 비행 거리와 자세를 점수로 매기고, 바람과 출발 게이트가 달랐다면 보정 점수도 반영해요.',
    video:['도약부터 착지까지 영상','Olympics','https://www.youtube.com/watch?v=pNZZyO6OYgM'],
    source:['FIS 스키점프 규정','https://www.fis-ski.com/ski-jumping/documents'],
  },
  '노르딕 복합': {
    figures: [
      ['combinedPoints','먼저 점프 점수를 매겨요','군데르센 방식에서는 점프 성적으로 선두와 뒤 선수의 차이를 계산해요.'],
      ['combinedRace','점수 차이만큼 나중에 출발','점프 선두가 먼저 출발하고 뒤 선수들이 시간 차를 두고 쫓아요. 결승선을 가장 먼저 넘으면 우승이에요.'],
    ],
    race:'스키점프와 크로스컨트리를 한 경기로 묶어요. 그림은 군데르센 방식이에요. 콤팩트는 점프 순위에 따라 미리 정한 시간 차로 출발하고, 매스스타트 방식은 크로스컨트리를 먼저 해요.',
    video:['노르딕 복합 두 경기 연결해서 보기','Olympics','https://www.youtube.com/watch?v=_7YvU48kzkU'],
    source:['FIS 노르딕 복합 경기 방식','https://www.fis-ski.com/nordic-combined/news/2025-26/nordic-combined-101-individual-competition-formats'],
  },
  '바이애슬론': {
    figures: [
      ['biathlonLoop','스프린트는 세 바퀴, 사격 두 번','첫 바퀴 뒤에는 엎드려서, 두 번째 바퀴 뒤에는 서서 표적 5개를 맞혀요.'],
      ['penaltyLoop','표적 하나를 놓치면 150m 더','스프린트에서는 놓친 표적 하나마다 벌칙 주로를 한 바퀴 돌아요.'],
    ],
    race:'스키를 타는 시간과 사격에서 잃는 시간이 함께 순위를 바꿔요. 스프린트에선 벌칙 주로를 돌고, 일반 개인전에서는 놓친 표적 하나마다 기록에 1분이 더해져요.',
    video:['사격과 스키가 이어지는 경기 영상','Olympics','https://www.youtube.com/watch?v=CYFxX1B4op4'],
    source:['IBU 경기 방식과 짧은 영상','https://www.biathlonworld.com/discover-biathlon/how-it-works/competition-formats'],
  },
};

function renderSportExplainer(sport) {
  const explainer = sportExplainers[sport];
  const [videoTitle,publisher,videoUrl] = explainer.video;
  const technique = sportTechnique[sport];
  const sources = [explainer.source,...(technique.sources || [])];
  return '<section class="sport-explainer" aria-labelledby="sport-explainer-heading">'+
    '<h4 id="sport-explainer-heading">경기는 이렇게 봐요</h4>'+
    '<div class="explainer-figures">'+explainer.figures.map(([key,title,caption]) =>
      '<figure class="explainer-figure"><canvas width="640" height="320" aria-hidden="true" data-scene="'+key+'"></canvas>'+
      '<figcaption><strong>'+esc(title)+'</strong><p>'+esc(caption)+'</p></figcaption></figure>').join('')+'</div>'+
    '<div class="explainer-race"><h5>경기 방식</h5><p>'+esc(explainer.race)+'</p></div>'+
    (sport==='피겨스케이팅' ? renderSkatingTechnique() : renderSportTechnique(technique.sections))+
    '<div class="explainer-watch"><h5>볼 포인트</h5><dl>'+renderTechniqueRows(technique.watch)+'</dl></div>'+
    '<div class="actions explainer-links">'+external(videoUrl,'<span class="explainer-play" aria-hidden="true">▶</span><span>'+esc(videoTitle)+' <small>'+esc(publisher)+'</small></span>','explainer-video')+
      '</div><div class="actions explainer-sources">'+
      sources.map(([title,url])=>external(url,esc(title),'action')).join('')+'</div></section>';
}

function renderTechniqueRows(rows) {
  return rows.map(([term,description])=>'<div><dt>'+esc(term)+'</dt><dd>'+esc(description)+'</dd></div>').join('');
}

function renderSportTechnique(sections) {
  return '<div class="technique-grid">'+sections.map(([title,rows]) =>
    '<section class="technique-card"><h5>'+esc(title)+'</h5><dl>'+renderTechniqueRows(rows)+'</dl></section>').join('')+'</div>';
}

function renderSkatingTechnique() {
  return '<section class="skating-technique"><h5>쇼트와 프리, 뭐가 달라요?</h5>'+
    '<div class="technique-grid">'+skatingPrograms.map(([name,summary,description])=>
      '<div class="technique-card"><h6>'+esc(name)+'</h6><strong class="program-summary">'+esc(summary)+'</strong><p>'+esc(description)+'</p></div>').join('')+'</div>'+
    '<h5>6가지 점프 구별하기</h5><p>공중에서 몇 바퀴 도는지보다 먼저 도약 방향과 날을 보세요. 안쪽은 엄지발가락 쪽, 바깥쪽은 새끼발가락 쪽 날이에요.</p>'+
    '<div class="technique-grid jump-groups">'+skatingJumps.map(([name,description,rows])=>
      '<section class="technique-card"><h6>'+esc(name)+'</h6><p>'+esc(description)+'</p><dl>'+
      rows.map(([code,jump,edge,cue])=>'<div><dt><span class="jump-code">'+esc(code)+'</span> '+esc(jump)+'</dt>'+
        '<dd><strong class="jump-edge">'+esc(edge)+'</strong> '+esc(cue)+'</dd></div>').join('')+'</dl></section>').join('')+'</div></section>';
}
