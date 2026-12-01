'use strict';
const byId = id => document.getElementById(id);
const stage = byId('stage'), loading = byId('loading'), page = byId('page');
const prev = byId('prev'), next = byId('next'), stepLabel = byId('step'), full = byId('full');
let slides = [], slide = 0, step = 0, revision = 0, visible;
const cache = new Map();

async function loadFrames(index) {
  if (!cache.has(index)) {
    const {source, sizes} = slides[index];
    const pending = fetch(source+'?v=uhd').then(async response => {
      if (!response.ok) throw Error('슬라이드를 불러오지 못했습니다.');
      const data = await response.arrayBuffer();
      if (sizes.reduce((sum, size) => sum + size, 0) !== data.byteLength) {
        throw Error('슬라이드 파일을 읽을 수 없습니다.');
      }
      let offset = 0;
      return sizes.map(size => {
        const frame = new Blob([data.slice(offset, offset + size)], {type:'image/webp'});
        offset += size;
        return URL.createObjectURL(frame);
      });
    }).catch(error => {cache.delete(index); throw error;});
    cache.set(index, pending);
  }
  return cache.get(index);
}

function currentHash() {
  const [slideNumber, stepNumber] = location.hash.slice(1).split('/');
  const index = Math.min(slides.length, Math.max(1, Number.parseInt(slideNumber, 10) || 1)) - 1;
  return [index, Math.min(slides[index].sizes.length - 1, Math.max(0, Number.parseInt(stepNumber, 10) || 0))];
}

async function show(index, frame) {
  slide = index;
  step = frame;
  const ticket = ++revision;
  const {title, sizes} = slides[slide];
  page.value = String(slide);
  stepLabel.textContent = sizes.length > 1 ? '단계 '+step+'/'+(sizes.length-1) : '';
  prev.disabled = slide === 0 && step === 0;
  next.disabled = slide === slides.length-1 && step === sizes.length-1;

  try {
    const frames = await loadFrames(index);
    if (ticket !== revision) return;
    const image = new Image();
    image.alt = '슬라이드 '+(index+1)+' / '+slides.length+' · '+title;
    image.src = frames[frame];
    await image.decode();
    if (ticket !== revision) return;

    loading.hidden = true;
    const old = visible;
    for (const img of stage.querySelectorAll('img')) if (img !== old) img.remove();
    if (old) {
      old.setAttribute('aria-hidden','true');
      image.classList.add('enter');
      setTimeout(() => old.remove(), 315);
    }
    stage.append(image);
    visible = image;
    if (index+1 < slides.length) void loadFrames(index+1).catch(() => {});
  } catch {
    if (ticket !== revision) return;
    if (visible) {visible.remove(); visible = undefined;}
    loading.textContent = '슬라이드를 불러오지 못했어요. 페이지를 새로고침해 주세요.';
    loading.hidden = false;
  }
}

function go(index, frame = 0) {
  if (index < 0 || index >= slides.length) return;
  const hash = '#'+(index+1)+(frame ? '/'+frame : '');
  history.replaceState(null, '', hash);
  void show(index,frame);
}

function forward() {
  if (!slides.length) return;
  if (step < slides[slide].sizes.length-1) go(slide,step+1);
  else go(slide+1);
}

function back() {
  if (!slides.length) return;
  if (step) go(slide,step-1);
  else if (slide) go(slide-1,slides[slide-1].sizes.length-1);
}

prev.addEventListener('click',back);
next.addEventListener('click',forward);
stage.addEventListener('click',forward);
page.addEventListener('change',()=>go(Number(page.value)));
addEventListener('hashchange',()=>{if(slides.length)void show(...currentHash());});
addEventListener('keydown',event=>{
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest?.('button,select')) return;
  const commands={ArrowRight:forward,PageDown:forward,' ':forward,ArrowLeft:back,PageUp:back,Home:()=>go(0),End:()=>go(slides.length-1)};
  if (commands[event.key]) {event.preventDefault();commands[event.key]();}
});
function setTheater(active) {
  stage.classList.toggle('theater',active);
  document.body.classList.toggle('theater-open',active);
  full.setAttribute('aria-pressed',String(active || document.fullscreenElement === stage));
  if (active) stage.focus();
}

full.addEventListener('click',async ()=>{
  if (document.fullscreenEnabled && stage.requestFullscreen) {
    try {
      await stage.requestFullscreen();
      return;
    } catch {}
  }
  setTheater(true);
});

document.addEventListener('fullscreenchange',()=>{
  const active = document.fullscreenElement === stage;
  full.setAttribute('aria-pressed',String(active));
  if (active) stage.focus();
});
addEventListener('keydown',event=>{
  if (event.key === 'Escape' && stage.classList.contains('theater')) {
    setTheater(false);
    full.focus();
  }
});

fetch('deck.json?v=uhd').then(response=>{
  if (!response.ok) throw Error();
  return response.json();
}).then(data=>{
  slides = data;
  page.replaceChildren(...slides.map((entry,index)=>{
    const opt = new Option(String(index+1).padStart(2,'0')+' / '+slides.length,index);
    opt.title = entry.title;
    return opt;
  }));
  page.disabled = false;
  return show(...currentHash());
}).catch(()=>{loading.textContent='발표 자료를 불러오지 못했어요. 페이지를 새로고침해 주세요.';});
