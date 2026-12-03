'use strict';

function drawSportDiagram(canvas, sport) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(2,2);

  const {color:ink,tint} = sports[sport];
  const alt = '#b64d1d';
  const slate = '#485a73';
  const line = '#c6d5e6';
  const snow = '#f8fbff';

  function stroke(d,color = ink,width = 4,dash = []) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(dash);
    ctx.stroke(new Path2D(d));
    ctx.setLineDash([]);
  }
  function fill(d,color = ink) {
    ctx.fillStyle = color;
    ctx.fill(new Path2D(d));
  }
  function dot(x,y,r,color = ink) {
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function text(value,x,y,color = slate) {
    ctx.font = '700 13px "Apple SD Gothic Neo", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(value,x,y);
  }
  function arrow(x,y,dx,dy,color = ink) {
    const angle = Math.atan2(dy,dx);
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    stroke('M-13 0H0m-7-6L0 0l-7 6',color,3);
    ctx.restore();
  }
  function gate(x,y,color = alt) {
    stroke('M'+x+' '+(y+8)+'v-17',color,2);
    fill('M'+x+' '+(y-8)+'h12l-3 4 3 4h-12z',color);
  }
  function rider(x,y,pose,color = ink,scale = 1) {
    const poses = {
      run:[15,-26,'M10-18 0-10l-11 1m11-1 10 6 7 12M0-10l-5 11-13 6M8-17l12 7'],
      high:[5,-34,'M5-25 0-13l-10 6m10-6 12 5 4 7M0-17l-11-8m14 4 13-8'],
      land:[6,-33,'M5-25 1-12l-5 12m5-12 16 1 8-6M3-21l-15-3m17 1 14-5'],
      tuck:[14,-22,'M10-15-5-16l12 8-13 7m16-14 3 9 9 1'],
      sit:[-2,-27,'M-2-19l5 17 18-5 9 3M-1-16l-10 4-5-5'],
      climb:[30,-14,'M23-7 7-2l-19 0m19 0 10 4m8-10-6 6'],
      back:[-24,-9,'M-17-4-3-2l14-5 17 4m-28 1-9-2'],
      face:[25,-10,'M19-5 3-3l-25-1m34-1-5 3-14-1'],
      fly:[17,-11,'M11-6-4 2l-14 9m21-14-13 2-7-4'],
      lunge:[4,-34,'M4-26-1-14l15 0 10 11M-1-14l-11 6-7 9m20-22l-15 2m17-2 16-3'],
      skate:[8,-33,'M6-25 0-13l-15 10m15-10 14 7 8 7M4-19l-12-5-11 5m23 0 11 1 7-5'],
    };
    const [hx,hy,limbs] = poses[pose];
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(scale,scale);
    dot(hx,hy,5,color);
    stroke(limbs,color,4.5);
    ctx.restore();
  }
  function sled(x,y,kind) {
    ctx.save();
    ctx.translate(x,y);
    if (kind==='bob') {
      fill('M-50-2h75q22 0 26 18H-36q-14 0-14-12z');
      stroke('M-33 22H39',ink,3);
    } else {
      stroke('M-36 3h67m-52 0v8m39-8v8M-35 11h64q6 0 8-3',ink,3);
    }
    ctx.restore();
  }
  function arena() {
    fill('M80 41h160a40 40 0 0 1 0 80H80a40 40 0 0 1 0-80z',snow);
    stroke('M80 37h160a44 44 0 0 1 0 88H80a44 44 0 0 1 0-88z',line,3);
  }
  function bank() {
    fill('M0 136Q117 98 320 100v60H0z','#dae6f2');
    stroke('M0 136Q117 98 320 100',line,3);
  }
  function track(x1,y1,x2,y2) {
    stroke('M'+x1+' '+y1+'L'+x2+' '+y2,line,3);
  }

  switch (canvas.dataset.scene) {
    case 'curlingScore':
    case 'curlingShots': {
      const scoring = canvas.dataset.scene === 'curlingScore';
      const center = scoring ? 160 : 248;
      fill('M20 20H300V140H20z',snow);
      stroke('M20 20H300V140H20z',line,2);
      dot(center,80,51,'#adcbe8');
      dot(center,80,38,'#fff');
      dot(center,80,26,'#efb9a1');
      dot(center,80,12,'#fff');
      stroke('M20 80H300',line,1,[3,4]);
      if (scoring) {
        dot(153,76,7);
        dot(174,88,7);
        dot(189,66,7,alt);
        dot(126,93,7,alt);
        text('파란 팀 2점',center,151,ink);
      } else {
        dot(156,80,8,alt);
        stroke('M37 80Q134 16 208 53Q228 63 245 77',ink,3,[5,5]);
        arrow(244,77,1,1);
        text('가드',156,103,alt);
        text('드로우',88,110,ink);
      }
      break;
    }
    case 'axel':
      track(24,117,297,117);
      rider(75,111,'high');
      rider(239,112,'land',alt);
      stroke('M83 87Q158 13 227 77',ink,3,[4,6]);
      arrow(227,77,10,10);
      arrow(107,106,15,0);
      arrow(211,103,-15,0,alt);
      text('앞으로 도약',75,137);
      text('뒤로 착지',239,137);
      break;
    case 'jumpEdges':
      for (const [x,angle,label] of [[63,-18,'안쪽 엣지'],[155,18,'바깥쪽 엣지']]) {
        track(x-32,105,x+32,105);
        ctx.save();
        ctx.translate(x,103);
        ctx.rotate(angle*Math.PI/180);
        fill('M-21-54Q0-62 21-54L12-22H-12z',ink);
        stroke('M0-22V-2',ink,7);
        ctx.restore();
        dot(x,103,3,alt);
        text(label,x,128);
      }
      track(210,105,294,105);
      fill('M217 69h26l21 11 10 10h-35l-20-9z',ink);
      stroke('M222 89l38 10 15-3m-5 4 3 4',ink,4);
      dot(274,104,3,alt);
      text('토픽',252,128);
      break;
    case 'figureScore':
      for (const [x,label,color] of [[68,'기술점',ink],[160,'구성점',alt],[252,'감점',slate]]) {
        dot(x,69,29,color);
        text(label,x,69,'#fff');
      }
      text('+',114,70);
      text('−',206,70);
      stroke('M67 113h186',line,2);
      text('프로그램 점수',160,134);
      break;
    case 'pack':
      arena();
      stroke('M78 56h163a25 25 0 0 1 0 50H79a25 25 0 0 1 0-50',line,2,[3,6]);
      stroke('M190 38v23',slate,3);
      for (const [x,y,r,c] of [[224,103,7,ink],[209,96,6,alt],[193,105,6,slate],[176,98,6,ink],[160,108,6,alt]]) dot(x,y,r,c);
      arrow(123,102,-15,0);
      text('결승선',190,23);
      break;
    case 'pass':
      arena();
      stroke('M59 102Q33 65 79 52h91',ink,4);
      stroke('M64 111Q12 58 75 42h104',alt,4);
      arrow(170,52,15,0);
      arrow(179,42,15,0,alt);
      text('안쪽 추월',128,76,ink);
      text('바깥쪽 추월',138,22,alt);
      break;
    case 'lanes':
    case 'crossover': {
      const cross = canvas.dataset.scene==='crossover';
      arena();
      stroke('M80 51h160a30 30 0 0 1 0 60H80a30 30 0 0 1 0-60z',line,2);
      stroke('M81 63h159a18 18 0 0 1 0 36H81a18 18 0 0 1 0-36z',line,2);
      stroke(cross?'M98 105h25l65 14h32':'M98 105h122',ink,3);
      stroke(cross?'M98 119h25l65-14h32':'M98 119h122',alt,3);
      arrow(225,cross?119:105,15,0,ink);
      arrow(225,cross?105:119,15,0,alt);
      text(cross?'교차 구간':'안쪽 · 바깥쪽 레인',160,78);
      break;
    }
    case 'bobPush':
      bank();
      rider(99,109,'run',slate);
      rider(143,104,'run',alt);
      sled(205,87,'bob');
      arrow(278,82,15,0);
      break;
    case 'bobRide':
      bank();
      sled(161,89,'bob');
      for (const x of [126,149,172,195]) dot(x,80,8,x===195?alt:ink);
      stroke('M196 57v12',alt,2);
      text('파일럿',196,43,alt);
      arrow(258,92,15,0);
      break;
    case 'skeletonPush':
      bank();
      rider(127,110,'run');
      stroke('M146 92l21 6',ink,4);
      sled(197,96,'flat');
      arrow(263,89,15,0);
      break;
    case 'skeletonRide':
    case 'lugeRide': {
      const face = canvas.dataset.scene==='skeletonRide';
      bank();
      rider(157,93,face?'face':'back',ink,1.55);
      sled(157,98,'flat');
      arrow(251,85,15,0);
      text(face?'머리':'발',217,65,alt);
      stroke('M216 76l-11 8',alt,2);
      break;
    }
    case 'lugeStart':
      track(24,118,297,118);
      stroke('M84 111V70h28',slate,4);
      rider(132,100,'sit',ink,1.12);
      sled(145,103,'flat');
      text('출발 손잡이',77,51);
      arrow(204,94,15,0);
      break;
    case 'bigAir':
      fill('M0 111Q61 105 113 61l14 46 43 16 150 5v32H0z','#dbe8f6');
      stroke('M0 111Q61 105 113 61m14 46 43 16 150 5',line,3);
      rider(167,68,'high',ink,.86);
      stroke('M147 69q19 9 41-3',ink,5);
      stroke('M114 56Q173 12 231 106',alt,3,[5,6]);
      arrow(231,108,9,13,alt);
      break;
    case 'parallel':
      for (const [y,color] of [[64,ink],[113,alt]]) {
        track(29,y+10,288,y+10);
        for (const x of [63,124,185,246]) gate(x,y,color);
        stroke('M40 '+y+'q23 26 49 0t61 0t61 0t61 0',color,3);
        arrow(284,y+1,15,0,color);
      }
      break;
    case 'moguls':
      for (const y of [63,91,119]) {
        for (const x of [43,77,113,149,186,221,257]) {
          stroke('M'+x+' '+(y+(x%3)*5)+'q7-9 16 0',line,3);
        }
      }
      stroke('M26 45Q54 32 73 55T119 78T171 87T222 103T280 125',ink,3,[4,6]);
      for (const x of [76,222]) fill('M'+(x-8)+' '+(x===76?66:112)+'l13-5v9z',alt);
      text('첫 점프',66,26,alt);
      text('두 번째 점프',244,74,alt);
      break;
    case 'boardPipe':
      fill('M35 47c25 0 21 65 66 65h118c45 0 41-65 66-65v113H35z','#dce4f5');
      stroke('M35 47c25 0 21 65 66 65h118c45 0 41-65 66-65',line,4);
      stroke('M58 67Q77 114 157 118Q235 121 264 61Q273 38 280 28',ink,3,[5,5]);
      arrow(282,26,11,-11);
      rider(272,35,'high',alt,.64);
      stroke('M261 37q9 4 24-2',alt,4);
      stroke('M284 47h12',slate,2);
      text('립',302,48);
      text('벽을 건너 다음 히트로',155,139);
      break;
    case 'pipe':
      fill('M20 42c21 1 29 74 76 74h128c47 0 55-73 76-74v118H20z','#dce8f4');
      stroke('M20 42c21 1 29 74 76 74h128c47 0 55-73 76-74',line,4);
      stroke('M46 35C31 106 94 125 160 125s129-19 114-90',ink,3,[5,6]);
      arrow(274,31,-4,-15);
      rider(62,59,'high',alt,.72);
      break;
    case 'slalom':
      track(20,120,291,120);
      for (const [x,y] of [[45,51],[90,94],[135,51],[180,94],[225,51],[270,94]]) gate(x,y,y===51?ink:alt);
      stroke('M24 79Q45 48 66 76T111 76T156 76T201 76T246 76T292 76',ink,3);
      arrow(294,75,10,-8);
      break;
    case 'downhill':
      fill('M0 38Q79 51 136 83T320 126v34H0z','#dce8f5');
      stroke('M0 38Q79 51 136 83T320 126',line,4);
      rider(134,76,'tuck',ink,1.35);
      stroke('M112 79l58 16m-63-10 57 16',ink,3);
      stroke('M176 91l71 24',alt,3,[5,6]);
      arrow(251,116,15,5,alt);
      break;
    case 'classic':
    case 'skating': {
      const classic = canvas.dataset.scene==='classic';
      if (classic) {
        for (const y of [66,95]) {track(26,y,291,y);track(26,y+8,291,y+8);}
        stroke('M68 70h88m-16 29h88',ink,5);
        arrow(243,83,15,0);
      } else {
        stroke('M25 82h267',line,2,[3,7]);
        for (const [x,y,angle] of [[82,100,-26],[127,60,26],[174,100,-26],[219,60,26]]) {
          ctx.save();
          ctx.translate(x,y);
          ctx.rotate(angle*Math.PI/180);
          stroke('M-25 0h50',ink,5);
          ctx.restore();
        }
        arrow(276,82,15,0);
      }
      text(classic?'평행하게 밀기':'좌우로 밀기',160,133);
      break;
    }
    case 'jumpFlight':
      fill('M0 54Q46 60 81 90v70H0z','#dae6f2');
      stroke('M0 54Q46 60 81 90',line,4);
      stroke('M85 88Q128 30 228 70',alt,3,[4,6]);
      rider(184,64,'fly',ink,1.2);
      stroke('M137 90l89-24m-89 24 88-9',ink,4);
      arrow(254,80,15,3,alt);
      break;
    case 'telemark':
      track(30,124,294,124);
      rider(155,111,'lunge',ink,1.65);
      stroke('M98 115h63m4 2h71',ink,4);
      text('앞발',218,95,alt);
      stroke('M206 99l-15 13',alt,2);
      break;
    case 'combinedPoints':
      for (const [label,y,width,color] of [['선두',49,170,ink],['2위',82,137,alt],['3위',115,107,slate]]) {
        text(label,45,y);
        stroke('M77 '+y+'h'+width,color,10);
      }
      break;
    case 'combinedRace':
      for (const [label,y,start,color] of [['선두',49,79,ink],['2위',82,109,alt],['3위',115,139,slate]]) {
        text(label,40,y);
        track(74,y,282,y);
        dot(start,y,6,color);
        arrow(start+44,y,15,0,color);
      }
      stroke('M282 35v93',line,2,[3,4]);
      text('먼저 출발',80,24,ink);
      text('결승',282,24);
      break;
    case 'biathlonLoop':
      stroke('M22 90h274',line,3);
      for (const [x,label] of [[95,'엎드려 쏘기'],[223,'서서 쏘기']]) {
        dot(x,90,6);
        for(let i=0;i<5;i++) dot(x-19+i*9.5,59,3,ink);
        text(label,x,117);
      }
      for(const x of [48,162,272]) arrow(x,90,15,0);
      break;
    case 'penaltyLoop':
      track(24,109,296,109);
      stroke('M98 109c-32-66 143-66 112 0',alt,4,[5,6]);
      arrow(216,99,-8,14,alt);
      arrow(273,109,15,0);
      text('벌칙 주로 150m',155,44,alt);
      text('코스로 복귀',245,132);
      break;
  }

  ctx.globalCompositeOperation = 'destination-over';
  ctx.fillStyle = tint;
  ctx.fillRect(0,0,320,160);
}
