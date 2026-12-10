// SCREENPRINT POSTER style ('pk'): bold flat geometric shapes, 4-colour inks, misregistered prints, halftone shading, concentric light rings, iris wipes.
// Front-facing iconic figures (no walk cycles), 2.5D parallax layers, composition does the storytelling.
'use strict';
const PK = { paper: '#f1e6cf' };
function pkS(g, path, col, o = {}) { // flat ink shape with a slightly misregistered shadow plate
  g.save(); if (o.mr !== 0) { g.translate(o.mr || 7, (o.mr || 7) * .8); g.fillStyle = o.mc || 'rgba(0,0,0,.28)'; g.fill(path); g.translate(-(o.mr || 7), -(o.mr || 7) * .8); } g.fillStyle = col; g.fill(path); if (o.ht) pkHalf(g, path, o.ht, o.bb, o.dir || 0, o.hr || 7, o.sp || 17); g.restore();
}
function pkHalf(g, path, col, bb, dir, maxR, sp) { // halftone dots, bigger toward `dir` (radians) across bounding box [x,y,w,h]
  g.save(); g.clip(path); g.fillStyle = col; const [x, y, w, h] = bb, cx = x + w / 2, cy = y + h / 2, ux = Math.cos(dir), uy = Math.sin(dir), L = Math.abs(ux * w) + Math.abs(uy * h);
  for (let j = 0, yy = y; yy < y + h; yy += sp * .87, j++) for (let xx = x + (j % 2) * sp / 2; xx < x + w; xx += sp) { const k = clamp(((xx - cx) * ux + (yy - cy) * uy) / L + .5); const r = maxR * k * k; if (r > .8) { g.beginPath(); g.arc(xx, yy, r, 0, TAU); g.fill(); } }
  g.restore();
}
const pkC = (x, y, r) => circle(x, y, r);
function pkRings(g, x, y, r0, n, col, a0 = .3) { for (let i = n; i >= 1; i--) fill(g, pkC(x, y, r0 * (1 + i * .42)), col, a0 * (1 - i / (n + 1)) + .04); }
function pkBands(g, cols, y0, step) { cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(-2400, y0 + i * step, 6000, step + 2 - (i == cols.length - 1 ? 0 : 0)); }); g.fillStyle = cols[cols.length - 1]; g.fillRect(-2400, y0 + cols.length * step, 6000, 2400); }
function pkHill(g, y, amp, col, seed, o = {}) { const pts = [[-2400, 2600]]; for (let x = -2400; x <= 3400; x += 60) pts.push([x, y - amp * (.5 + .5 * Math.sin(x * .0042 + seed) * .8 + noise(x * .002 + seed) * .5)]); pts.push([3400, 2600]); pkS(g, poly(pts), col, { mr: 0, ...o }); }
function pkStars(g, t, n) { for (let i = 0; i < n; i++) { const x = -1200 + hash(i) * 3300, y = -300 + hash(i + 7) * 950, r = 5 + hash(i + 3) * 9 * (.7 + .3 * Math.sin(t * 2 + i)); fill(g, poly([[x, y - r * 1.6], [x + r * .5, y], [x, y + r * 1.6], [x - r * .5, y]]), '#f6e8c0'); fill(g, poly([[x - r * 1.6, y], [x, y - r * .5], [x + r * 1.6, y], [x, y + r * .5]]), '#f6e8c0'); } }
function pkIris(c, t, col, cx, cy, dur = .5) { const u = ease(seg(t, 0, dur)); if (u >= 1) return; c.save(); c.fillStyle = col; const p = new Path2D(); p.rect(-10, -10, W + 20, H + 20); p.moveTo(cx + 2000 * u, cy); p.arc(cx, cy, 2000 * u, 0, TAU); c.fill(p, 'evenodd'); c.restore(); }
function pkLimb(g, pts, w, col) { g.save(); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0] + 6, p[1] + 5) : g.moveTo(p[0] + 6, p[1] + 5)); g.stroke(); g.strokeStyle = col; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); }
function pkFace(g, x, y, r, o) { // bold simple face: dot eyes, brows, mouth; o.e emotion, o.look [dx,dy], o.blink
  const e = o.e || 'neutral', lk = o.look || [0, 0], by = e === 'sad' || e === 'worry' ? 1 : e === 'smile' ? -.3 : 0, ink = '#1a1020';
  [-1, 1].forEach(s => { const ex = x + s * r * .38, ey = y - r * .05; if (o.blink) { line(g, [[ex - 13, ey], [ex + 13, ey]], ink, 6, 1, false); } else { fill(g, pkC(ex, ey, r * .13), '#fff'); fill(g, pkC(ex + lk[0] * 6, ey + lk[1] * 6, r * .09), ink); fill(g, pkC(ex + lk[0] * 6 + 3, ey + lk[1] * 6 - 4, r * .025), '#fff'); }
    const tilt = (e === 'sad' || e === 'worry') ? -s * .35 : e === 'angry' ? s * .35 : 0; g.save(); g.translate(ex, ey - r * .26); g.rotate(tilt); line(g, [[-r * .15, 0], [r * .15, 0]], ink, 6, 1, false); g.restore(); fill(g, pkC(x + s * r * .55, y + r * .22, r * .12), 'rgba(255,90,90,.35)'); });
  const my = y + r * .45; if (e === 'smile') line(g, [[x - r * .22, my - 4], [x, my + 10], [x + r * .22, my - 4]], '#7a1e2a', 6, 1, true); else if (e === 'sad' || e === 'worry') line(g, [[x - r * .18, my + 8], [x, my - 4], [x + r * .18, my + 8]], '#7a1e2a', 6, 1, true); else line(g, [[x - r * .14, my], [x + r * .14, my]], '#7a1e2a', 6, 1, false);
}
function pkFig(g, x, y, s, o) { // y = floor. Iconic front-facing figure. o: kind woman|man, sit, cloth, cloth2, skin, hair, hat, glasses, e, hands [[x,y],[x,y]] (local), tilt
  g.save(); g.translate(x, y); g.scale(s, s); const sk = o.skin || '#f2b98f', cl = o.cloth || '#ff6a4a', c2 = o.cloth2 || '#e84a7a', hr = o.hairCol || '#e8e4ea', t = o.t || 0, br = Math.sin(t * 1.8) * 4, tilt = o.tilt || 0;
  if (o.sit) { pkS(g, poly([[-170, -250], [190, -250], [190, -200], [-170, -200]]), '#8a4a28'); pkS(g, smooth([[-170, -230], [-190, -640], [-130, -650], [-110, -240]]), '#8a4a28'); line(g, [[-150, -210], [-170, 0]], '#5a2e18', 22, 1, false); line(g, [[170, -210], [190, 0]], '#5a2e18', 22, 1, false); }
  const by = o.sit ? 0 : 0; pkS(g, o.woman ? smooth([[-85, -430 + by], [85, -430 + by], [150, -90 + by, 1], [-150, -90 + by, 1]]) : smooth([[-95, -430], [95, -430], [120, -80, 1], [-120, -80, 1]]), c2, { ht: 'rgba(0,0,0,.22)', bb: [-150, -430, 300, 340], dir: 0 });
  if (o.sit) { pkS(g, smooth([[-110, -240], [230, -240], [250, -120], [230, -60], [-110, -90]]), c2); line(g, [[210, -60], [230, 0]], '#2a1a14', 40, 1, false); line(g, [[-30, -60], [-30, 0]], '#2a1a14', 40, 1, false); }
  pkS(g, smooth([[-80, -400 + br * .3], [80, -400 + br * .3], [90, -250], [-90, -250]]), o.cloth || '#ff6a4a', { mr: 5 }); if (o.woman) pkS(g, poly([[-120, -400], [120, -400], [60, -250], [0, -150], [-60, -250]]), c2, { mr: 4 }); else { pkS(g, poly([[-26, -400], [26, -400], [0, -330]]), '#f1e6cf', { mr: 0 }); fill(g, poly([[0, -340], [18, -310], [0, -250], [-18, -310]]), '#c8384a'); }
  g.save(); g.translate(0, -400 + br * .4); g.rotate(tilt); pkS(g, pkC(0, -100, 100), sk, { ht: 'rgba(190,100,70,.35)', bb: [-100, -200, 200, 200], dir: .6, hr: 7 });
  if (o.hair === 'bun') { fill(g, smooth([[-104, -100], [-92, -190], [0, -212], [96, -188], [104, -100], [60, -150], [0, -160], [-60, -150]]), hr); pkS(g, pkC(-70, -205, 42), hr, { mr: 4 }); }
  if (o.hair === 'cap') { pkS(g, smooth([[-108, -118], [-92, -204], [0, -226], [92, -204], [108, -118], [0, -150]]), o.hat || '#3a5a7a'); pkS(g, poly([[-108, -126], [150, -122], [160, -108], [-108, -108]]), o.hat || '#3a5a7a', { mr: 4 }); }
  pkFace(g, 0, -100, 100, o); if (o.glasses) { g.strokeStyle = '#2a1a20'; g.lineWidth = 7; [-1, 1].forEach(sd => { g.beginPath(); g.arc(sd * 38, -105, 30, 0, TAU); g.stroke(); }); line(g, [[-8, -108], [8, -108]], '#2a1a20', 6, 1, false); }
  g.restore();
  const H = o.hands || [[-190, -200], [190, -200]]; [-1, 1].forEach((sd, i) => { const h = H[i], sh = [sd * 92, -360], el = [(sh[0] + h[0]) / 2 + sd * 40, (sh[1] + h[1]) / 2 + 40]; pkLimb(g, [sh, el, h], 54, o.cloth || '#ff6a4a'); pkS(g, pkC(h[0], h[1], 31), sk, { mr: 4 }); });
  g.restore();
}
function pkView(c, cam, fn) { cuView(c, cam, fn); }
const pkEnv = (g, x, y, w, h, col, ang = .3) => { };
function pkEnvelope(g, x, y, rot, s = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); pkS(g, box(-44, -30, 88, 60, 4), '#f6ead0', { mr: 4 }); g.strokeStyle = 'rgba(160,110,80,.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-44, -30); g.lineTo(0, 4); g.lineTo(44, -30); g.stroke(); fill(g, pkC(0, 4, 8), '#d8384a'); g.restore(); }
// ---- shots ----
function pk_porch(c, t, d, T) {
  const cam = bxCam(t, [[0, 560, 1160, .85], [d, 830, 1320, 1.5]]);
  cuView(c, cam, (L, g) => {
    L(.25, g => { pkBands(g, ['#0f1034', '#181a52', '#26246e', '#42307e', '#7a3a86', '#c24a78'], -380, 260); pkStars(g, t, 55); pkRings(g, 280, 560, 300, 4, '#f6e8c0', .3); pkS(g, pkC(280, 560, 300), '#f6e8c0', { mr: 0, ht: 'rgba(200,170,120,.55)', bb: [-20, 260, 600, 600], dir: .5, hr: 9, sp: 20 }); });
    L(.55, g => { pkHill(g, 1240, 230, '#2a1c5e', 2, { mr: 0 }); });
    L(.8, g => { pkHill(g, 1420, 150, '#150f3e', 6, { mr: 0 }); });
    L(1, g => { g.fillStyle = '#0a0a26'; g.fillRect(-2400, 1496, 6000, 900);
      pkS(g, box(-80, 1040, 700, 460), '#1a1c4e', { mr: 10 }); pkS(g, poly([[-130, 1050], [270, 780], [670, 1050]]), '#d8384a', { mr: 10 }); pkS(g, box(420, 700, 70, 200), '#1a1c4e');
      [[20, 1160], [400, 1160]].forEach(([wx, wy]) => { pkRings(g, wx + 80, wy + 80, 120, 3, '#ffc83a', .35); pkS(g, box(wx, wy, 160, 200), '#ffc83a', { mr: 0, ht: 'rgba(230,120,40,.5)', bb: [wx, wy, 160, 200], dir: 1.4, hr: 6, sp: 16 }); line(g, [[wx + 80, wy], [wx + 80, wy + 200]], '#1a1c4e', 10, 1, false); line(g, [[wx, wy + 100], [wx + 160, wy + 100]], '#1a1c4e', 10, 1, false); });
      pkS(g, box(250, 1250, 130, 250), '#0e1030'); pkS(g, poly([[640, 1090], [1250, 1090], [1250, 1130], [640, 1130]]), '#d8384a', { mr: 8 }); [700, 1160].forEach(px => pkS(g, box(px - 12, 1100, 24, 400), '#1a1c4e', { mr: 6 })); pkS(g, box(640, 1496, 620, 34), '#2a2a6a', { mr: 6 });
      pkRings(g, 930, 1190, 70, 5, '#ffc83a', .4); fill(g, pkC(930, 1190, 34), '#fff0b8'); line(g, [[930, 1130], [930, 1156]], '#0e1030', 6, 1, false);
      pkFig(g, 900, 1500, .6, { woman: true, sit: true, cloth: '#ff6a4a', cloth2: '#e84a7a', hair: 'bun', glasses: true, e: 'smile', t, tilt: .06 + Math.sin(t * 1.4) * .02, look: [0, .6], hands: [[120, -330], [60, -300]] });
      pkS(g, box(985, 1210, 76, 54, 4), '#f6ead0', { mr: 5 }); });
  });
  pkIris(c, t, '#d8384a', 540, 1000); chip(c, bxWin(t, .3, d, .25, .25), '40 YEARS', '#ffc83a', 330, 110);
}
function pk_letters(c, t, d, T) {
  const n = Math.floor(ease(seg(t, .1, d - .2)) * 24), cam = bxCam(t, [[0, 540, 1010, 1], [d, 540, 1060, 1.14]]);
  cuView(c, cam, (L, g) => {
    L(.25, g => { pkBands(g, ['#2a1a5a', '#5a2a7a', '#a8387a', '#e8584a', '#ff9a4a', '#ffc86a'], -300, 270); pkRings(g, 540, 780, 340, 5, '#ffe08a', .35); pkS(g, pkC(540, 780, 340), '#ffe6a0', { mr: 0, ht: 'rgba(255,140,60,.5)', bb: [200, 440, 680, 680], dir: 1.3, hr: 10, sp: 22 }); });
    L(.6, g => pkHill(g, 1300, 180, '#4a1e5a', 8, { mr: 0 })); L(.85, g => pkHill(g, 1420, 100, '#240f3a', 3, { mr: 0 }));
    L(1, g => { g.fillStyle = '#140a28'; g.fillRect(-2400, 1440, 6000, 900); pkS(g, poly([[-100, 1900], [450, 1440], [640, 1440], [1200, 1900]]), '#c0804a', { mr: 0, ht: 'rgba(90,40,20,.5)', bb: [-100, 1440, 1300, 460], dir: 1.57, hr: 8 });
      pkS(g, box(520, 1010, 40, 470), '#2a1a44'); pkS(g, smooth([[400, 1010], [400, 920], [470, 870], [640, 870], [710, 920], [710, 1010]]), '#3a58c8', { mr: 9, ht: 'rgba(10,20,80,.5)', bb: [400, 870, 310, 140], dir: .3, hr: 6 }); pkS(g, box(690, 890, 14, 70), '#e8384a', { mr: 3 }); });
    L(1.05, g => { for (let i = 0; i < n; i++) { const t0 = .1 + i * (d - .5) / 24, u = clamp((t - t0) / .4); if (t < t0) continue; const x = 540 + (hash(i + 3) - .5) * 400, y = lerp(-250, 1450 - (i % 8) * 12 - Math.floor(i / 8) * 22, easeOut(u)); pkEnvelope(g, x, y, (hash(i) - .5) * 1.2 + (1 - u) * 2.5); } });
  });
  pkIris(c, t, '#ffc86a', 540, 780); chip(c, bxWin(t, .15, d, .25, .25), 'EVERY MONTH', '#ffe08a', 330, 108);
}
function pk_photo(c, t, d, T) {
  const td = T.at('dead'), cd = ease(seg(t, td - .1, td + .8)), cam = bxCam(t, [[0, 540, 960, 1], [d, 540, 990, 1.16]]);
  cuView(c, cam, (L, g) => {
    L(.5, g => { g.fillStyle = '#3a0f24'; g.fillRect(-400, -300, 2000, 2600); for (let i = 0; i < 9; i++) pkRings(g, 540, 860, 330 + i * 80, 0, '#000', 0); for (let i = 5; i >= 1; i--) fill(g, pkC(540, 860, 360 + i * 120), i % 2 ? '#4a1530' : '#3a0f24'); });
    L(1, g => { pkRings(g, 540, 860, 380, 4, '#ffc08a', .25); pkS(g, pkC(540, 860, 380), '#f6e2b8', { mr: 12 }); g.save(); g.clip(pkC(540, 860, 360));
      fill(g, pkC(540, 900, 100), '#f2b98f'); fill(g, smooth([[420, 880], [440, 760], [640, 755], [660, 880], [760, 870, 1], [540, 850]]), '#5a6a3a'); fill(g, smooth([[240, 1250], [300, 1050], [540, 1000], [780, 1050], [840, 1250]]), '#5a6a3a'); fill(g, pkC(502, 905, 10), '#1a1020'); fill(g, pkC(580, 905, 10), '#1a1020'); line(g, [[510, 960], [540, 972], [572, 958]], '#7a1e2a', 7, 1, true); fill(g, pkC(470, 945, 20), 'rgba(255,90,90,.3)'); fill(g, pkC(610, 945, 20), 'rgba(255,90,90,.3)');
      pkHalf(g, pkC(540, 860, 360), 'rgba(80,30,40,.55)', [180, 500, 720, 720], 0, 13, 20); g.restore();
      g.strokeStyle = '#1a0a12'; g.lineWidth = 16; g.beginPath(); g.arc(540, 860, 372, 0, TAU); g.stroke(); line(g, [[120, 540], [420, 440]], '#0a0a0a', 70, 1, false); line(g, [[100, 600], [300, 520]], '#0a0a0a', 40, 1, false);
      pkRings(g, 930, 1290, 60, 5, '#ffc83a', .45); pkS(g, box(900, 1310, 62, 200), '#f6ead0'); pkS(g, poly([[931, 1236], [952, 1290], [931, 1312], [910, 1290]]), '#ff9a2a', { mr: 0 }); fill(g, poly([[931, 1260], [942, 1292], [931, 1304], [920, 1292]]), '#ffe08a'); });
  });
  c.save(); c.globalAlpha = .5 * cd; c.fillStyle = '#1a0510'; c.fillRect(0, 0, W, H); c.restore(); pkIris(c, t, '#3a0f24', 540, 860); fxSlam(c, 'DEAD SINCE THE WAR', 540, 330, t - td, 76, '#ff9a8a');
}
function pk_village(c, t, d, T) {
  const cam = bxCam(t, [[0, 1250, 1130, .86], [d, 380, 1170, 1.0]]);
  cuView(c, cam, (L, g) => {
    L(.25, g => { pkBands(g, ['#4a3a98', '#8a48a0', '#e0588a', '#ff8a70', '#ffb878', '#ffd890'], -300, 260); pkRings(g, 560, 1180, 250, 5, '#fff0c0', .35); pkS(g, pkC(560, 1180, 250), '#fff2c8', { mr: 0, ht: 'rgba(255,150,90,.55)', bb: [300, 930, 520, 520], dir: 1.5, hr: 9 }); });
    L(.5, g => pkHill(g, 1290, 210, '#a8508a', 11, { mr: 0 })); L(.75, g => pkHill(g, 1400, 130, '#6a3a82', 4, { mr: 0 }));
    L(1, g => { g.fillStyle = '#2a1646'; g.fillRect(-2400, 1540, 6000, 900);
      for (let i = 0; i < 8; i++) { const hx = -760 + i * 430 + hash(i) * 70, hw = 260 + hash(i + 2) * 90, hh = 180 + hash(i + 5) * 80, cols = [['#ffd0a0', '#d8384a'], ['#ffb870', '#6a3a9a'], ['#f6e2b8', '#e8584a']][i % 3]; pkS(g, box(hx, 1560 - hh, hw, hh), cols[0], { mr: 9 }); pkS(g, poly([[hx - 24, 1560 - hh], [hx + hw / 2, 1560 - hh - hw * .4], [hx + hw + 24, 1560 - hh]]), cols[1], { mr: 9 }); pkS(g, box(hx + hw * .66, 1560 - hh - 110, 34, 100), cols[1], { mr: 4 }); pkS(g, box(hx + hw * .18, 1560 - hh * .7, 50, 60), '#ffc83a', { mr: 0 }); pkS(g, box(hx + hw * .6, 1560 - hh * .7, 50, 60), i % 2 ? '#ffc83a' : '#3a2a6a', { mr: 0 }); for (let k = 0; k < 3; k++) fill(g, pkC(hx + hw * .66 + 17 + Math.sin(t * 1.2 + k + i) * 16 + k * 18, 1560 - hh - 150 - k * 68, 24 + k * 11), 'rgba(255,240,235,.45)'); }
      pkS(g, poly([[1060, 1560], [1060, 1130], [1100, 1130], [1100, 880], [1120, 740], [1140, 880], [1140, 1130], [1180, 1130], [1180, 1560]]), '#f6e2b8', { mr: 8 }); pkS(g, poly([[1050, 1140], [1120, 1030], [1190, 1140]]), '#6a3a9a', { mr: 6 }); });
    L(1.1, g => { for (let i = 0; i < 7; i++) { const x = 200 + (t * 100 + i * 80) % 900 + hash(i) * 150, y = 600 + hash(i) * 200 + Math.sin(t * 5 + i) * 10; line(g, [[x - 22, y + 4 * Math.sin(t * 9 + i)], [x, y + 12], [x + 22, y + 4 * Math.sin(t * 9 + i)]], '#2a1646', 6, 1, true); } });
  });
  pkIris(c, t, '#ff8a70', 560, 1180);
}
function pk_postoffice(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1090, .9], [d, 600, 1240, 1.5]]);
  cuView(c, cam, (L, g) => {
    L(.3, g => { pkBands(g, ['#4a3a98', '#8a48a0', '#e0588a', '#ff8a70', '#ffb878', '#ffd890'], -300, 260); });
    L(.6, g => pkHill(g, 1340, 170, '#a8508a', 2, { mr: 0 }));
    L(1, g => { g.fillStyle = '#2a1646'; g.fillRect(-2400, 1556, 6000, 900); pkS(g, box(110, 1020, 860, 540), '#f6e2b8', { mr: 12 }); pkS(g, poly([[70, 1030], [540, 820], [1010, 1030]]), '#d8384a', { mr: 12 }); pkS(g, box(440, 740, 70, 160), '#6a3a9a', { mr: 5 }); pkS(g, box(250, 1100, 580, 130, 10), '#2a2a6a', { mr: 8 }); bxText(g, 'POST OFFICE', 540, 1198, 100, '#ffc83a');
      pkRings(g, 465, 1430, 190, 4, '#ffc83a', .4); pkS(g, box(240, 1300, 450, 270), '#ffc83a', { mr: 0, ht: 'rgba(230,120,40,.45)', bb: [240, 1300, 450, 270], dir: 1.4, hr: 7 }); g.save(); g.beginPath(); g.rect(240, 1300, 450, 270); g.clip(); pkFig(g, 465, 1640, .42, { cloth: '#3a58c8', cloth2: '#3a58c8', hair: 'cap', hat: '#6a3a9a', glasses: true, e: 'neutral', t, tilt: Math.sin(t * 1.4) * .04, look: [0, .8], hands: [[-120, -160], [120, -160]] }); g.restore(); pkS(g, box(240, 1500, 450, 70), '#7a3a2a', { mr: 0 });
      g.strokeStyle = '#2a1646'; g.lineWidth = 14; g.strokeRect(240, 1300, 450, 270); line(g, [[465, 1300], [465, 1570]], '#2a1646', 12, 1, false); pkS(g, box(750, 1320, 150, 240), '#6a3a9a', { mr: 8 }); fill(g, pkC(878, 1440, 9), '#ffc83a'); });
  });
  pkIris(c, t, '#ffb878', 465, 1430);
}
function pk_telegram(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1000, 1], [d, 540, 960, 1.14]]), sd = ease(seg(t, .3, 2.2));
  cuView(c, cam, (L, g) => {
    L(.4, g => { g.fillStyle = '#0f2e36'; g.fillRect(-400, -300, 2000, 2600); for (let i = 7; i >= 1; i--) fill(g, pkC(540, 560, 90 + i * 150), i % 2 ? '#14404a' : '#0f2e36'); });
    L(1, g => { pkRings(g, 540, 520, 210, 4, '#ffc83a', .22); pkFig(g, 540, 1180, 1.25, { cloth: '#3a58c8', cloth2: '#3a58c8', hair: 'cap', hat: '#6a3a9a', glasses: true, e: 'sad', t, tilt: .06 * sd, look: [0, .9], hands: [[-300, -250], [300, -250]] });
      g.save(); g.translate(540, 1110); g.rotate(-.025 + Math.sin(t * 3) * .004); pkRings(g, 0, 0, 380, 3, '#ffe08a', .3); pkS(g, box(-280, -320, 560, 660, 6), '#f4e4a8', { mr: 12 }); pkS(g, box(-280, -320, 560, 90), '#d8384a', { mr: 0 }); bxText(g, 'WAR OFFICE TELEGRAM', 0, -256, 48, '#fff0e0');
      ['DEEPLY REGRET', 'TO INFORM YOU', 'THAT YOUR SON', 'THOMAS HALE'].forEach((ln, i) => { g.globalAlpha = ease(seg(t, .5 + i * .4, .9 + i * .4)); bxText(g, ln, 0, -150 + i * 100, 54, '#2a1a30'); }); g.globalAlpha = 1; g.restore();
      [-1, 1].forEach(s => { pkS(g, pkC(540 + s * 285, 860, 36), '#f2b98f', { mr: 4 }); }); });
  });
  pkIris(c, t, '#d8384a', 540, 1000);
}
['porch', 'letters', 'photo', 'village', 'postoffice', 'telegram'].forEach(n => { SHOT_LIBRARY['pk_lt_' + n] = { draw: { porch: pk_porch, letters: pk_letters, photo: pk_photo, village: pk_village, postoffice: pk_postoffice, telegram: pk_telegram }[n], cues: SHOT_LIBRARY['lt_' + n].cues }; });
