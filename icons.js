// Each sport is drawn at the scale used in the filters and race cards.
const sports = {
  '쇼트트랙': {
    color:'#174bc2', tint:'#e9efff',
    body:`<circle class="icon-fill" cx="25" cy="10" r="4"/>
      <path class="icon-limb" d="m22 15-9 4 8 5-5 5m-3-10-7 7m15-10 7 6 1 5"/>
      <path d="M12 31h6m13-8 3 2M3 33c8 5 22 4 31-2"/>`,
  },
  '스피드스케이팅': {
    color:'#087365', tint:'#dff4ef',
    body:`<circle class="icon-fill" cx="30" cy="10" r="3.6"/>
      <path class="icon-limb" d="m26 15-13 1-6 9m6-9 7 5 8 1m-3-7-9-4-6 2"/>
      <path d="M3 30h13l3-2m6-2h9l2-2M3 18h4m-4-5h3"/>`,
  },
  '피겨스케이팅': {
    color:'#8534a6', tint:'#f4e9fb',
    body:`<circle class="icon-fill" cx="23" cy="8" r="3.5"/>
      <path class="icon-limb" d="m21 13-4 9-1 10m1-10L8 19l-5-4m17 0-10-4m10 4 9-2 5-6"/>
      <path d="M13 35h7l3-2m6-11v8m-4-4h8"/>`,
  },
  '컬링': {
    color:'#135e79', tint:'#e2f4fa',
    body:`<path d="M16 18v-4q0-3 3-3h8"/>
      <path class="icon-fill" d="M12 19h16q5 0 7 6l1 3q-1 3-5 3H9q-4 0-5-3l1-3q2-6 7-6z"/>
      <path d="M8 35h24M3 14h7m-7 3h4"/>`,
  },
  '봅슬레이': {
    color:'#b84816', tint:'#fff0e4',
    body:`<circle class="icon-fill" cx="11" cy="15" r="3.4"/>
      <circle class="icon-fill" cx="20" cy="15" r="3.4"/>
      <path class="icon-fill" d="M4 20h24a8 8 0 0 1 8 8v2H13a9 9 0 0 1-9-9z"/>
      <path d="M10 34h23M3 15h2m-2 17h3"/>`,
  },
  '루지': {
    color:'#a5224b', tint:'#fde8ef',
    body:`<circle class="icon-fill" cx="8" cy="16" r="3.5"/>
      <path class="icon-limb" d="m11 20 7 6 8-4 8 2"/>
      <path d="M5 27h14m-9 0v5m12-6v6M5 32h26q4 0 5-3"/>`,
  },
  '스켈레톤': {
    color:'#87590a', tint:'#fcf0cd',
    body:`<path class="icon-fill" d="M35 17a5 5 0 0 0-10 0v4h10z"/>
      <path class="icon-limb" d="m27 19-10 1-12-1m19 2-5 4h-6"/>
      <path d="M11 27h21m-17 0v5m12-5v5M9 32h25"/>`,
  },
  '스노보드': {
    color:'#5632a5', tint:'#efe9ff', snow:true,
    body:`<circle class="icon-fill" cx="21" cy="8" r="3.5"/>
      <path class="icon-limb" d="m20 13-2 9-8 6m8-6 8 3 4 5M18 16l-7 2-6-3m14 1 8-2 6-4"/>
      <path class="icon-fill" d="M3 28q2 4 8 4l19-1q5 0 7-4v3q-1 5-8 5l-18 1q-8 0-8-5z"/>`,
  },
  '프리스타일 스키': {
    color:'#aa327d', tint:'#fae5f0', snow:true,
    body:`<circle class="icon-fill" cx="22" cy="7" r="3.6"/>
      <path class="icon-limb" d="m21 12-5 7 8 2 1 6m-9-8-6 3 2 5m6-12L9 13l-4-5m16 4 8 1 5-5"/>
      <path d="m4 25 29 9 3-1m-29 3 24-12 3-3"/>`,
  },
  '알파인 스키': {
    color:'#1460a5', tint:'#e4f3ff', snow:true,
    body:`<path d="M5 8v17m7-17v10"/>
      <path class="icon-fill" d="M5 7h7v7H5z"/>
      <circle class="icon-fill" cx="29" cy="9" r="3.6"/>
      <path class="icon-limb" d="m26 14-9 5 6 6-6 5m7-15 4 6 5 1"/>
      <path d="m14 31 19 4 3-1M11 33l16 4"/>`,
  },
  '크로스컨트리 스키': {
    color:'#317340', tint:'#e3f4e7', snow:true,
    body:`<circle class="icon-fill" cx="24" cy="7" r="3.6"/>
      <path class="icon-limb" d="m21 12-5 9-8 7m8-7 7 1 6 7m-9-14 6 4 6-4m-12-1-8-1-5 5"/>
      <path d="m32 15-5 12M7 18 4 29M3 32h13m4 2h13l3-2"/>`,
  },
  '스키점프': {
    color:'#087383', tint:'#e0f5f8', snow:true,
    body:`<circle class="icon-fill" cx="29" cy="8" r="3.7"/>
      <path class="icon-limb" d="m25 13-11 7-7 5m16-11-10 1-6-3"/>
      <path d="M5 31q14-4 30-14M12 35q13-4 24-12M3 36l6-2"/>`,
  },
  '노르딕 복합': {
    color:'#635864', tint:'#f0e9f0', snow:true,
    body:`<circle class="icon-fill" cx="15" cy="9" r="2.7"/>
      <path class="icon-limb" d="m12 13-6 5-3 2"/>
      <path d="m3 25 13-8m-9 11 12-8m-3 13 5-6"/>
      <circle class="icon-fill" cx="30" cy="15" r="2.7"/>
      <path class="icon-limb" d="m28 19-4 6 5 2 3 5m-8-7-5 6m8-11 5 2 4-2"/>
      <path d="m35 21-3 10m-13 4h16"/>`,
  },
  '바이애슬론': {
    color:'#8a432e', tint:'#f9e9de', snow:true,
    body:`<circle cx="29" cy="11" r="6.6"/>
      <circle class="icon-fill" cx="29" cy="11" r="2.5"/>
      <circle class="icon-fill" cx="15" cy="11" r="3.4"/>
      <path class="icon-limb" d="m13 16-3 8-4 6m4-6 6 1 5 6m-8-12 5 2 4-2"/>
      <path d="m22 19-3 8M4 33h9m2 2h13l3-2"/>`,
  },
};

function sportIcon(name, decorative = false) {
  const sport = sports[name];
  const label = decorative ? 'aria-hidden="true"' : 'role="img" aria-label="'+name+'"';
  return '<span class="sport-icon" style="--ink:'+sport.color+';--wash:'+sport.tint+'" '+label+'>'+
    '<svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">'+sport.body+'</svg></span>';
}
