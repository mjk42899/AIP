'use strict';

function athleteButton(sport, index, content, className) {
  return '<button type="button" class="'+className+'" aria-haspopup="dialog" data-athlete-sport="'+
    esc(sport)+'" data-athlete-index="'+index+'">'+content+'</button>';
}

function linkAthletes(value, sport) {
  const athletes = athleteProfiles[sport];
  if (!athletes?.length) return esc(value);
  const names = athletes.map(athlete => athlete.name).join('|');
  return String(value ?? '').split(new RegExp('('+names+')','u')).map((part,index) =>
    index % 2 ? athleteButton(sport,athletes.findIndex(athlete => athlete.name===part),esc(part),'athlete-link') : esc(part)
  ).join('');
}

function athletePhoto(athlete, decorative = false) {
  return '<img src="'+esc(athlete.image)+'" alt="'+(decorative ? '' : esc(athlete.name+' 선수'))+
    '" loading="lazy" decoding="async">';
}

function renderAthletes(sport) {
  const athletes = athleteProfiles[sport];
  if (!athletes?.length) return '';
  return '<section class="athlete-strip" aria-label="'+esc(sport)+' 한국 주요 선수"><h4>한국 주요 선수</h4>'+
    '<div class="athlete-cards">'+athletes.map((athlete,index) =>
      athleteButton(sport,index,athletePhoto(athlete,true)+'<span><b>'+esc(athlete.name)+'</b><small>'+
        esc(athlete.event)+'</small></span>','athlete-card')
    ).join('')+'</div></section>';
}

function setupAthleteProfiles() {
  const dialog = byId('detail');
  document.addEventListener('click', event => {
    const trigger = event.target.closest('button[data-athlete-sport]');
    if (!trigger) return;
    const sport = trigger.dataset.athleteSport;
    const athlete = athleteProfiles[sport]?.[Number(trigger.dataset.athleteIndex)];
    if (!athlete) return;
    const [,licenseType,licenseVersion] = new URL(athlete.license).pathname.split('/').filter(Boolean);
    const licenseLabel = licenseType==='zero' ? 'CC0' : 'CC '+licenseType.toUpperCase()+' '+licenseVersion;
    dialog.classList.add('athlete-dialog');
    dialog.setAttribute('aria-labelledby','athlete-name');
    byId('inside').innerHTML = '<div class="athlete-profile"><div class="athlete-photo">'+athletePhoto(athlete)+
      '</div><div class="athlete-bio"><p class="athlete-discipline">'+esc(sport)+' · '+esc(athlete.event)+'</p>'+
      '<h2 id="athlete-name">'+esc(athlete.name)+'</h2><p class="athlete-record">'+esc(athlete.record)+'</p>'+
      '<p>'+esc(athlete.bio)+'</p><div class="athlete-sources">'+external(athlete.source,'공식 기록','action')+
      external(athlete.photoSource,'사진 · '+esc(athlete.credit),'photo-credit')+
      external(athlete.license,licenseLabel,'photo-credit')+
      '<span class="photo-credit">크기·화면 구도 조정</span></div></div></div>';
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    dialog.classList.remove('athlete-dialog');
    dialog.removeAttribute('aria-labelledby');
  });
}
