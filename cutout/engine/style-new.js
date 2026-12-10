// NEW STYLES (full redesign, own characters + sets): 'cine' = silhouette cinema, 'cut' = paper-cut shadow theatre.
// Shots register as cine_<name> / cut_<name>; film.js prefers them when ?style= is set.
'use strict';
const NWK = '#05040a';
function nwLimbPath(a, b, w0, w1) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, p = new Path2D();
  p.moveTo(a[0] + nx * w0 / 2, a[1] + ny * w0 / 2); p.lineTo(b[0] + nx * w1 / 2, b[1] + ny * w1 / 2); p.lineTo(b[0] - nx * w1 / 2, b[1] - ny * w1 / 2); p.lineTo(a[0] - nx * w0 / 2, a[1] - ny * w0 / 2); p.closePath();
  p.moveTo(a[0] + w0 / 2, a[1]); p.arc(a[0], a[1], w0 / 2, 0, TAU); p.moveTo(b[0] + w1 / 2, b[1]); p.arc(b[0], b[1], w1 / 2, 0, TAU); return p;
}
function nwElbow(sh, hand, L, dir) { const mx = (sh[0] + hand[0]) / 2, my = (sh[1] + hand[1]) / 2, d = Math.min(Math.hypot(hand[0] - sh[0], hand[1] - sh[1]), 2 * L - 1), h = Math.sqrt(Math.max(0, L * L - d * d / 4)), l = Math.hypot(hand[0] - sh[0], hand[1] - sh[1]) || 1; return [mx + (-(hand[1] - sh[1]) / l) * h * dir, my + ((hand[0] - sh[0]) / l) * h * dir]; }
const nwSky = (g, stops, sun) => { g.fillStyle = vgrad(g, -700, 1750, stops); g.fillRect(-2400, -1200, 6000, 3600); if (sun) { glow(g, sun.x, sun.y, sun.r * 3.4, sun.rgb, .5); glow(g, sun.x, sun.y, sun.r * 1.7, sun.rgb, .75); fill(g, circle(sun.x, sun.y, sun.r), sun.disc); } };
const nwStars = (g, t, n, col = '255,246,220') => { for (let i = 0; i < n; i++) fill(g, circle(-1400 + hash(i) * 3900, -500 + hash(i + 7) * 1250, 1.4 + hash(i + 3) * 2.6), `rgba(${col},${.3 + .6 * Math.abs(Math.sin(t * 1.3 + i))})`); };
function nwRidgePath(y, amp, seed, x0 = -2000, x1 = 3200) { const pts = [[x0, 2500]]; for (let x = x0; x <= x1; x += 80) pts.push([x, y - amp * (noise(x * .0017 + seed) * 1.3 + Math.sin(x * .0042 + seed) * .25)]); pts.push([x1, 2500]); return poly(pts); }
const nwMist = (g, y, h, rgba) => { g.fillStyle = vgrad(g, y - h, y, [[0, rgba.replace(/[\d.]+\)$/, '0)')], [1, rgba]]); g.fillRect(-2400, y - h, 6000, h); };

// ================= CINEMA (silhouette) =================
function cnWoman(g, x, fy, s, o = {}) { // Agnes: long skirt, shawl, hair bun. o.sit, o.hand=[x,y] local, o.head
  g.save(); g.translate(x, fy); g.scale(s, s); const K = NWK, sit = !!o.sit, up = sit ? 175 : 0, hd = o.head || 0;
  if (sit) { // rocking chair
    fill(g, poly([[-150, -250], [250, -250], [250, -215], [-150, -215]]), K); fill(g, nwLimbPath([-140, -240], [-185, -690], 26, 22), K); fill(g, nwLimbPath([-120, -420], [-140, -240], 18, 18), K); fill(g, nwLimbPath([200, -230], [215, -30], 24, 20), K); fill(g, nwLimbPath([-120, -230], [-130, -20], 24, 20), K);
    g.strokeStyle = K; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(-260, 4); g.quadraticCurveTo(40, 44, 330, -4); g.stroke(); fill(g, nwLimbPath([-30, -250], [20, -20], 12, 12), K);
    fill(g, nwLimbPath([0, -290], [220, -290], 70, 56), K); fill(g, nwLimbPath([220, -290], [240, -60], 54, 40), K); // thighs, shins
    fill(g, smooth([[-70, -300], [80, -310], [260, -300], [300, -120], [260, -50], [60, -80], [-70, -90]]), K); fill(g, oval(262, -34, 44, 18), K); }
  else { fill(g, smooth([[-52, -480], [52, -480], [130, -34, 1], [-130, -34, 1]]), K); fill(g, nwLimbPath([-40, -40], [-44, -2], 40, 30), K); fill(g, nwLimbPath([40, -40], [44, -2], 40, 30), K); }
  g.translate(0, up);
  fill(g, smooth([[-62, -700], [0, -722], [62, -700], [60, -480], [-60, -480]]), K); fill(g, poly([[-90, -700], [90, -700], [110, -600], [0, -470], [-110, -600]]), K); // torso + shawl
  fill(g, nwLimbPath([0, -705], [4 + hd * 8, -760], 28, 24), K); g.save(); g.translate(hd * 8, 0); g.rotate(hd * .1);
  fill(g, oval(4, -820, 50, 62), K); fill(g, circle(-44, -846, 30), K); fill(g, oval(36, -806, 14, 8), K); g.restore();
  const hd2 = o.hand || [150, -520], sh = [52, -690], el = nwElbow(sh, hd2, 150, 1); fill(g, nwLimbPath(sh, el, 40, 32), K); fill(g, nwLimbPath(el, hd2, 32, 22), K); fill(g, circle(hd2[0], hd2[1], 16), K);
  const sh2 = [-52, -690], h2 = o.hand2 || [20, -520], e2 = nwElbow(sh2, h2, 150, -1); fill(g, nwLimbPath(sh2, e2, 40, 32), K); fill(g, nwLimbPath(e2, h2, 32, 22), K);
  g.restore();
}
function cnMan(g, x, fy, s, o = {}) { // Harold: flat cap, jacket, behind a counter (bust) or standing. o.hands=[[x,y],[x,y]] local, o.bow
  g.save(); g.translate(x, fy); g.scale(s, s); const K = NWK, bw = o.bow || 0;
  fill(g, smooth([[-110, -420], [-70, -680], [0, -700], [70, -680], [110, -420], [100, 0], [-100, 0]]), K);
  g.save(); g.translate(0, -690); g.rotate(bw * .22); g.translate(0, 690);
  fill(g, nwLimbPath([0, -690], [0, -760], 44, 36), K); fill(g, oval(0, -830, 56, 70), K); fill(g, smooth([[-66, -850], [-40, -905], [30, -915], [70, -870], [120, -862, 1], [66, -846], [-66, -840]]), K); g.restore();
  (o.hands || [[-60, -560], [60, -560]]).forEach((h, i) => { const sh = [i ? 82 : -82, -670], el = nwElbow(sh, h, 190, i ? 1 : -1); fill(g, nwLimbPath(sh, el, 44, 34), K); fill(g, nwLimbPath(el, h, 34, 24), K); fill(g, circle(h[0], h[1], 20), K); });
  g.restore();
}
function cnCottage(g, t, o = {}) { const K = NWK, W2 = '#ffc060';
  fill(g, poly([[-60, 1510], [-60, 1150], [740, 1150], [740, 1510]]), K); fill(g, poly([[-110, 1160], [330, 900], [790, 1160]]), K); fill(g, box(470, 800, 70, 220), K);
  fill(g, poly([[700, 1190], [1200, 1190], [1200, 1230], [700, 1230]]), K); [760, 1120].forEach(px => fill(g, box(px - 12, 1190, 24, 320), K)); fill(g, box(700, 1500, 520, 36), K);
  [[40, 1240], [500, 1240]].forEach(([wx, wy]) => { glow(g, wx + 90, wy + 90, 330, '255,170,70', .5); fill(g, box(wx, wy, 180, 190), W2); g.strokeStyle = K; g.lineWidth = 12; g.beginPath(); g.moveTo(wx + 90, wy); g.lineTo(wx + 90, wy + 190); g.moveTo(wx, wy + 95); g.lineTo(wx + 180, wy + 95); g.stroke(); });
  fill(g, box(280, 1290, 150, 220), K); glow(g, 910, 1260, 380, '255,190,90', .55 + .05 * Math.sin(t * 7)); fill(g, circle(910, 1262, 16), '#fff0b8'); fill(g, nwLimbPath([910, 1232], [910, 1190], 6, 6), K);
}
function cn_porch(c, t, d, T) {
  const cam = bxCam(t, [[0, 560, 1180, .86], [d, 820, 1330, 1.5]]);
  bxView(c, cam, g => { nwSky(g, [[0, '#070a24'], [.55, '#2c1a4e'], [1, '#d8665a']]); nwStars(g, t, 80); fill(g, circle(-300, 300, 140), 'rgba(255,240,200,.9)');
    fill(g, nwRidgePath(1330, 220, 1), '#1a1030'); nwMist(g, 1420, 200, 'rgba(255,140,110,.35)'); fill(g, nwRidgePath(1470, 120, 5), '#0b0716'); fill(g, box(-2400, 1496, 6000, 800), NWK);
    cnCottage(g, t); const rock = Math.sin(t * 1.5) * .02; g.save(); g.translate(920, 1500); g.rotate(rock); g.translate(-920, -1500); cnWoman(g, 900, 1500, .62, { sit: true, hand: [120, -470], hand2: [60, -420], head: .4 }); g.restore();
    cel(g, poly([[1030, 1215], [1066, 1218], [1060, 1256], [1026, 1252]]), { base: '#f6e8c0', ink: null, lw: 0 }); });
  shade(c, .1); chip(c, bxWin(t, .25, d, .25, .25), '40 YEARS', '#ffd890', 330, 110);
}
function cn_letters(c, t, d, T) {
  const n = Math.floor(ease(seg(t, .1, d - .2)) * 24), cam = bxCam(t, [[0, 540, 1000, 1], [d, 540, 1040, 1.12]]);
  bxView(c, cam, g => { nwSky(g, [[0, '#14143c'], [.5, '#8a3a62'], [1, '#ffa868']], { x: 540, y: 820, r: 330, rgb: '255,190,120', disc: '#ffe6b0' }); nwStars(g, t, 30);
    fill(g, nwRidgePath(1280, 160, 9), '#2a1236'); fill(g, nwRidgePath(1400, 90, 3), NWK); fill(g, poly([[-100, 1900], [440, 1440], [660, 1440], [1200, 1900]]), '#150c1c');
    fill(g, box(520, 1010, 30, 480), NWK); fill(g, smooth([[420, 1010], [420, 930], [470, 890], [640, 890], [690, 930], [690, 1010]]), NWK); fill(g, box(650, 905, 12, 60), '#cc3a3a');
    for (let i = 0; i < n; i++) { const dt = seg(t, .1 + i * (d - .5) / 24, .1 + i * (d - .5) / 24 + .35), x = 540 + (hash(i + 3) - .5) * 360, y = lerp(-200, 1470 - (i % 8) * 10 - Math.floor(i / 8) * 18, easeOut(dt)); g.save(); g.translate(x, y); g.rotate((hash(i) - .5) * 1.1); cel(g, box(-34, -22, 68, 44, 3), { base: '#f6ead0', ink: null, lw: 0 }); fill(g, circle(0, 0, 7), '#c83a3a'); g.restore(); } });
  shade(c, .08); chip(c, bxWin(t, .15, d, .25, .25), 'EVERY MONTH', '#ffd890', 330, 108);
}
function cn_photo(c, t, d, T) {
  const td = T.at('dead'), cd = ease(seg(t, td - .1, td + .8)), cam = bxCam(t, [[0, 540, 960, 1], [d, 540, 990, 1.16]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#180c08'], [1, '#050304']]); g.fillRect(-300, -200, 1900, 2400); g.save(); g.globalAlpha = .18; fill(g, poly([[-200, 0], [260, 0], [900, 1500], [300, 1500]]), '#ffc070'); g.restore();
    fill(g, box(250, 480, 580, 740, 10), NWK); g.save(); g.beginPath(); g.ellipse(540, 830, 220, 290, 0, 0, TAU); g.clip(); g.fillStyle = vgrad(g, 540, 1120, [[0, '#ffe8b0'], [1, '#d89a50']]); g.fillRect(300, 520, 480, 640);
    fill(g, oval(540, 880, 70, 88), NWK); fill(g, smooth([[466, 850], [480, 770], [600, 765], [615, 850], [650, 842, 1], [540, 830]]), NWK); fill(g, smooth([[330, 1130], [380, 1010], [540, 985], [700, 1010], [750, 1130]]), NWK); g.restore();
    g.strokeStyle = '#2a1a10'; g.lineWidth = 8; g.beginPath(); g.ellipse(540, 830, 224, 294, 0, 0, TAU); g.stroke(); fill(g, poly([[250, 480], [350, 480], [250, 590]]), '#000'); line(g, [[250, 480], [250, 680]], '#000', 26, 1, false);
    glow(g, 900, 1130, 220, '255,200,110', .6); fill(g, box(868, 1150, 64, 210), '#f4e8c8'); fill(g, ellipse(900, 1128, 12, 30 + 3 * Math.sin(t * 9)), '#ffd070'); fill(g, box(780, 1360, 270, 24), NWK); });
  c.save(); c.globalAlpha = .55 * cd; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore(); shade(c, .08); fxSlam(c, 'DEAD SINCE THE WAR', 540, 330, t - td, 76, '#ff9a8a');
  function ellipse(x, y, rx, ry) { return oval(x, y, rx, ry); }
}
function cn_village(c, t, d, T) {
  const cam = bxCam(t, [[0, 1250, 1120, .86], [d, 380, 1160, 1.0]]);
  bxView(c, cam, g => { nwSky(g, [[0, '#2a2a72'], [.45, '#e8708c'], [1, '#ffd48a']], { x: 560, y: 1230, r: 230, rgb: '255,200,130', disc: '#fff0c0' }); fill(g, nwRidgePath(1300, 200, 11), '#5a2a58'); nwMist(g, 1380, 220, 'rgba(255,170,130,.4)'); fill(g, nwRidgePath(1420, 110, 4), '#2a1230');
    for (let i = 0; i < 7; i++) { const hx = -700 + i * 420 + hash(i) * 60, hw = 260 + hash(i + 2) * 80, hh = 190 + hash(i + 5) * 70; fill(g, poly([[hx, 1560], [hx, 1560 - hh], [hx + hw / 2, 1560 - hh - 110], [hx + hw, 1560 - hh], [hx + hw, 1560]]), NWK); fill(g, box(hx + hw * .68, 1560 - hh - 100, 36, 110), NWK); for (let k = 0; k < 3; k++) fill(g, circle(hx + hw * .68 + 18 + k * 30 + Math.sin(t + k) * 10, 1560 - hh - 150 - k * 70, 28 + k * 12), 'rgba(40,20,50,.35)'); fill(g, box(hx + hw * .3, 1560 - hh * .7, 44, 54), '#ffc060'); }
    fill(g, poly([[1040, 1560], [1040, 1120], [1075, 1120], [1075, 880], [1090, 760], [1105, 880], [1105, 1120], [1140, 1120], [1140, 1560]]), NWK); fill(g, box(-2400, 1556, 6000, 700), NWK);
    for (let i = 0; i < 7; i++) fill(g, poly([[300 + i * 40 + t * 90 % 600 + hash(i) * 200, 600 + hash(i) * 150], [316 + i * 40 + t * 90 % 600 + hash(i) * 200, 590 + hash(i) * 150 + Math.sin(t * 9 + i) * 8], [332 + i * 40 + t * 90 % 600 + hash(i) * 200, 600 + hash(i) * 150]]), NWK); });
  shade(c, .08);
}
function cn_postoffice(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1080, .9], [d, 600, 1230, 1.5]]);
  bxView(c, cam, g => { nwSky(g, [[0, '#2a2a72'], [.5, '#e8708c'], [1, '#ffd48a']]); fill(g, nwRidgePath(1330, 160, 2), '#4a2250'); fill(g, box(-2400, 1556, 6000, 700), NWK);
    fill(g, poly([[130, 1560], [130, 1020], [540, 860], [950, 1020], [950, 1560]]), NWK); fill(g, box(440, 760, 70, 150), NWK);
    fill(g, box(260, 1130, 560, 130, 10), '#2a1a10'); bxText(g, 'POST OFFICE', 540, 1228, 100, '#ffd890'); glow(g, 540, 1190, 380, '255,190,100', .2);
    glow(g, 540, 1420, 520, '255,170,70', .55); fill(g, box(250, 1310, 430, 250), '#ffc060'); g.save(); g.beginPath(); g.rect(250, 1310, 430, 250); g.clip(); fill(g, box(250, 1470, 430, 90), '#c88830'); cnMan(g, 465, 1625, .26, { bow: .5 + Math.sin(t * 1.4) * .1, hands: [[-80, -330], [90, -320]] }); g.restore();
    g.strokeStyle = NWK; g.lineWidth = 14; g.strokeRect(250, 1310, 430, 250); g.beginPath(); g.moveTo(465, 1310); g.lineTo(465, 1560); g.stroke(); fill(g, box(740, 1330, 150, 230), '#120a14'); fill(g, circle(870, 1450, 8), '#ffc060'); });
  shade(c, .08);
}
function cn_telegram(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1000, 1], [d, 540, 960, 1.14]]), tw = ease(seg(t, .3, 1.6));
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#6a3418'], [.5, '#2a1208'], [1, '#050304']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 560, 520, '255,170,90', .55); cnMan(g, 540, 1150, .8, { bow: .6, hands: [[-300, -420], [300, -420]] });
    g.save(); g.translate(540, 1040); g.rotate(-.03 + Math.sin(t * 3) * .004); glow(g, 0, 0, 700, '255,230,150', .5); fill(g, box(-270, -330, 540, 650, 6), '#f4e4a8'); fill(g, box(-270, -330, 540, 80), '#c83a3a'); bxText(g, 'WAR OFFICE TELEGRAM', 0, -272, 48, '#fff0e0');
    ['DEEPLY REGRET', 'TO INFORM YOU', 'THAT YOUR SON', 'THOMAS HALE'].forEach((ln, i) => { const a = ease(seg(t, .5 + i * .4, .9 + i * .4)); g.globalAlpha = a; bxText(g, ln, 0, -170 + i * 90, 52, '#3a2a18'); }); g.globalAlpha = 1; g.restore();
    [-1, 1].forEach(sd => { fill(g, nwLimbPath([540 + sd * 430, 1000], [540 + sd * 262, 730], 60, 40), NWK); fill(g, circle(540 + sd * 262, 730, 26), NWK); }); });
  shade(c, .1);
}
// ================= PAPER THEATRE =================
function cuP(g, path, col, o = {}) {
  const sc = (typeof SCALE === 'number' ? SCALE : 1) * (o.d || 1);
  g.save(); g.shadowColor = `rgba(25,10,4,${.55 * (o.sh === undefined ? 1 : o.sh)})`; g.shadowBlur = 9 * sc; g.shadowOffsetX = 6 * sc; g.shadowOffsetY = 11 * sc; g.fillStyle = col; g.fill(path); g.shadowColor = 'transparent';
  g.save(); g.clip(path); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .3; g.fillStyle = paperTex(g); g.fill(path); g.restore();
  g.strokeStyle = 'rgba(255,246,222,.6)'; g.lineWidth = 2.5; g.stroke(path); g.restore();
}
function cuView(c, cam, fn) { bxView(c, cam, g => fn((p, f) => { g.save(); g.translate((1 - p) * (cam.x - 540) * .9, (1 - p) * (cam.y - 960) * .5); f(g); g.restore(); }, g)); }
function cuStrip(g, y, amp, col, seed, o = {}) { const pts = [[-2400, 2500]]; for (let x = -2400; x <= 3400; x += 70) pts.push([x, y - amp * (noise(x * .0021 + seed) + Math.sin(x * .0055 + seed) * .22)]); pts.push([3400, 2500]); cuP(g, poly(pts), col, o); }
function cuSky(g, cols, t, stars) { cols.forEach((col, i) => cuStrip(g, -200 + i * 320, 60, col, i * 3.1, { sh: .6 })); if (stars) for (let i = 0; i < 46; i++) { const x = -1200 + hash(i) * 3400, y = -300 + hash(i + 7) * 1000; fill(g, circle(x, y, 5 + hash(i + 2) * 6), '#fff3cc'); } }
function cuWoman(g, x, fy, s, o = {}) { // paper Agnes seated in a chair
  g.save(); g.translate(x, fy); g.scale(s, s); const sw = Math.sin((typeof FILM_T === 'number' ? FILM_T : 0) * 1.5) * 3;
  cuP(g, poly([[-150, -250], [250, -250], [250, -205], [-150, -205]]), '#8a5a30'); cuP(g, nwLimbPath([-140, -240], [-185, -690], 40, 34), '#8a5a30'); cuP(g, nwLimbPath([200, -210], [215, -20], 26, 22), '#6a4220'); cuP(g, nwLimbPath([-130, -210], [-135, -20], 26, 22), '#6a4220');
  cuP(g, nwLimbPath([0, -290], [220, -290], 78, 62), '#9a84b4'); cuP(g, nwLimbPath([220, -290], [240, -60], 58, 44), '#9a84b4'); cuP(g, oval(268, -34, 48, 20), '#3a2a22');
  cuP(g, smooth([[-80, -300], [90, -312], [270, -300], [310, -130], [270, -50], [60, -80], [-80, -90]]), '#8a72a8');
  g.translate(0, 175);
  cuP(g, smooth([[-66, -705], [0, -725], [66, -705], [64, -480], [-64, -480]]), '#b49ccf'); cuP(g, poly([[-95, -705], [95, -705], [115, -600], [0, -470], [-115, -600]]), '#6a5a8a');
  cuP(g, nwLimbPath([0, -705], [4, -760], 32, 28), '#e8bf9a'); g.save(); g.translate(0, sw * .3); cuP(g, oval(4, -820, 54, 64), '#f0c8a2'); cuP(g, circle(-44, -852, 32), '#c8c4cc'); cuP(g, smooth([[-52, -830], [-44, -888], [30, -895], [60, -850], [20, -846], [-6, -820]]), '#c8c4cc');
  fill(g, circle(-8, -814, 5), '#2a1a10'); fill(g, circle(34, -814, 5), '#2a1a10'); line(g, [[2, -778], [18, -772], [34, -780]], '#8a3a30', 4, 1, true); fill(g, oval(26, -796, 7, 4), 'rgba(220,120,110,.5)'); g.restore();
  const h = o.hand || [150, -470], sh = [52, -690], el = nwElbow(sh, h, 150, 1); cuP(g, nwLimbPath(sh, el, 44, 36), '#b49ccf'); cuP(g, nwLimbPath(el, h, 34, 26), '#b49ccf'); cuP(g, circle(h[0], h[1], 20), '#f0c8a2');
  g.restore();
}
function cuMan(g, x, fy, s, o = {}) { // paper Harold bust/standing
  g.save(); g.translate(x, fy); g.scale(s, s); const bw = o.bow || 0;
  cuP(g, smooth([[-110, -420], [-70, -680], [0, -700], [70, -680], [110, -420], [100, 0], [-100, 0]]), '#3a4a6a'); cuP(g, poly([[-30, -690], [30, -690], [20, -480], [-20, -480]]), '#f0ead8'); cuP(g, poly([[0, -690], [34, -620], [0, -480], [-34, -620]]), '#a83a3a');
  g.save(); g.translate(0, -690); g.rotate(bw * .22); g.translate(0, 690);
  cuP(g, nwLimbPath([0, -690], [0, -760], 46, 38), '#e8bf9a'); cuP(g, oval(0, -830, 58, 72), '#f0c8a2'); cuP(g, smooth([[-62, -850], [-40, -905], [30, -915], [66, -872], [122, -862, 1], [66, -846], [-62, -842]]), '#6a5a3a');
  g.strokeStyle = '#2a1a10'; g.lineWidth = 5; g.beginPath(); g.arc(-22, -826, 17, 0, TAU); g.arc(26, -826, 17, 0, TAU); g.stroke(); fill(g, circle(-22, -826, 5), '#2a1a10'); fill(g, circle(26, -826, 5), '#2a1a10'); cuP(g, poly([[-24, -780], [30, -780], [26, -766], [-20, -766]]), '#c8c4cc', { sh: .2 }); line(g, [[-16, -756], [0, -750], [18, -756]], '#6a2a20', 4, 1, true); g.restore();
  (o.hands || [[-60, -560], [60, -560]]).forEach((hh, i) => { const sh = [i ? 82 : -82, -670], el = nwElbow(sh, hh, 190, i ? 1 : -1); cuP(g, nwLimbPath(sh, el, 48, 38), '#3a4a6a'); cuP(g, nwLimbPath(el, hh, 38, 28), '#3a4a6a'); cuP(g, circle(hh[0], hh[1], 22), '#f0c8a2'); });
  g.restore();
}
function cuCurtains(c, t) { // fixed foreground proscenium
  const sc = (typeof SCALE === 'number' ? SCALE : 1); c.save(); cuP(c, poly([[0, 0], [1080, 0], [1080, 120], [0, 150]]), '#8a2230', { d: 1.4 });
  for (let i = 0; i < 8; i++) cuP(c, poly([[i * 135, 0], [i * 135 + 135, 0], [i * 135 + 100, 150 + (i % 2) * 24], [i * 135 + 20, 130 + (i % 2) * 24]]), i % 2 ? '#a02a3a' : '#7a1c2a', { sh: .5, d: 1.4 });
  cuP(c, poly([[0, 0], [90, 0], [60, 700], [0, 900]]), '#8a2230', { d: 1.4 }); cuP(c, poly([[1080, 0], [990, 0], [1020, 700], [1080, 900]]), '#8a2230', { d: 1.4 }); c.restore();
}
function cuHouse(g, x, y, w, h, wall, roof, lit) { cuP(g, box(x, y - h, w, h, 4), wall); cuP(g, poly([[x - 20, y - h], [x + w / 2, y - h - w * .42], [x + w + 20, y - h]]), roof); cuP(g, box(x + w * .7, y - h - w * .34, 34, 80), '#8a4a3a', { sh: .5 }); cuP(g, box(x + w * .12, y - h * .66, w * .26, h * .34, 3), lit ? '#ffd870' : '#8ab0c8', { sh: .2 }); cuP(g, box(x + w * .62, y - h * .66, w * .26, h * .34, 3), lit ? '#ffd870' : '#8ab0c8', { sh: .2 }); cuP(g, box(x + w * .42, y - h * .5, w * .16, h * .5, 3), '#6a3a2a', { sh: .3 }); }
function cut_porch(c, t, d, T) {
  const cam = bxCam(t, [[0, 560, 1180, .86], [d, 820, 1330, 1.5]]);
  cuView(c, cam, (L, g) => { L(.3, g => cuSky(g, ['#16224a', '#2a3a74', '#4a5a98', '#8a7aa8', '#e8a888'], t, true)); L(.3, g => cuP(g, circle(-250, 280, 150), '#fff1c4', { sh: .4 }));
    L(.55, g => cuStrip(g, 1290, 200, '#2a3a5a', 2)); L(.8, g => cuStrip(g, 1420, 140, '#2a4a42', 6)); L(1, g => { cuP(g, box(-2400, 1496, 6000, 800), '#3a5a3a');
      cuHouse(g, -20, 1500, 700, 360, '#e8d6a8', '#8a3a30', true); glow(g, 910, 1250, 380, '255,190,90', .55); cuP(g, poly([[700, 1190], [1200, 1190], [1200, 1230], [700, 1230]]), '#8a3a30'); [760, 1120].forEach(px => cuP(g, box(px - 12, 1190, 24, 320), '#e8d6a8')); cuP(g, box(700, 1500, 520, 36), '#8a5a30'); fill(g, circle(910, 1262, 16), '#fff0b8'); });
    L(1, g => cuWoman(g, 900, 1500, .62, { hand: [130, -470] })); L(1.3, g => { for (let i = 0; i < 9; i++) cuP(g, poly([[-300 + i * 340 - 40, 1700], [-300 + i * 340, 1560 - hash(i) * 60], [-300 + i * 340 + 40, 1700]]), '#244a2e'); }); });
  cuCurtains(c, t); shade(c, .08); chip(c, bxWin(t, .25, d, .25, .25), '40 YEARS', '#ffd890', 330, 110);
}
function cut_letters(c, t, d, T) {
  const n = Math.floor(ease(seg(t, .1, d - .2)) * 24), cam = bxCam(t, [[0, 540, 1000, 1], [d, 540, 1040, 1.12]]);
  cuView(c, cam, (L, g) => { L(.3, g => { cuSky(g, ['#2a2a6a', '#5a3a7a', '#a8587a', '#e88a6a', '#f8b878'], t, true); cuP(g, circle(540, 780, 300), '#fff3cf', { sh: .5 }); });
    L(.6, g => cuStrip(g, 1290, 160, '#4a3a6a', 8)); L(1, g => { cuStrip(g, 1400, 90, '#2a4a3a', 3); cuP(g, poly([[-100, 1900], [440, 1440], [660, 1440], [1200, 1900]]), '#9a7a58'); cuP(g, box(520, 1010, 34, 480), '#6a4a2a'); cuP(g, smooth([[420, 1010], [420, 930], [470, 890], [640, 890], [690, 930], [690, 1010]]), '#3a5a9a'); cuP(g, box(650, 905, 12, 60), '#cc3a3a', { sh: .3 }); });
    L(1, g => { for (let i = 0; i < n; i++) { const dt = seg(t, .1 + i * (d - .5) / 24, .1 + i * (d - .5) / 24 + .35), x = 540 + (hash(i + 3) - .5) * 360, y = lerp(-200, 1470 - (i % 8) * 10 - Math.floor(i / 8) * 18, easeOut(dt)); g.save(); g.translate(x, y); g.rotate((hash(i) - .5) * 1.1); cuP(g, box(-34, -22, 68, 44, 3), '#f6ead0', { d: .5 }); fill(g, circle(0, 0, 7), '#c83a3a'); g.restore(); } }); });
  cuCurtains(c, t); shade(c, .08); chip(c, bxWin(t, .15, d, .25, .25), 'EVERY MONTH', '#ffd890', 330, 108);
}
function cut_photo(c, t, d, T) {
  const td = T.at('dead'), cd = ease(seg(t, td - .1, td + .8)), cam = bxCam(t, [[0, 540, 960, 1], [d, 540, 990, 1.16]]);
  cuView(c, cam, (L, g) => { L(.5, g => { g.fillStyle = '#5a3a28'; g.fillRect(-400, -300, 2000, 2600); for (let i = 0; i < 12; i++) cuP(g, box(-300 + i * 150, -300, 70, 2600), i % 2 ? '#6a4630' : '#5a3a28', { sh: .2 }); });
    L(1, g => { cuP(g, box(230, 460, 620, 780, 12), '#4a2a14'); cuP(g, box(280, 510, 520, 680, 8), '#c8a060'); cuP(g, box(310, 540, 460, 620, 6), '#e8d4a0', { sh: .2 });
      cuP(g, oval(540, 900, 78, 96), '#e8b890', { sh: .3 }); cuP(g, smooth([[455, 870], [470, 790], [610, 785], [625, 870], [680, 862, 1], [540, 846]]), '#6a7a4a', { sh: .3 }); cuP(g, smooth([[330, 1150], [380, 1020], [540, 990], [700, 1020], [750, 1150]]), '#6a7a4a', { sh: .3 }); fill(g, circle(515, 900, 6), '#2a1a10'); fill(g, circle(566, 900, 6), '#2a1a10'); line(g, [[520, 950], [540, 954], [562, 948]], '#7a3a30', 5, 1, true);
      cuP(g, poly([[230, 460], [340, 460], [230, 580]]), '#111'); glow(g, 940, 1130, 220, '255,200,110', .6); cuP(g, box(908, 1150, 64, 210), '#f4e8c8'); fill(g, oval(940, 1128, 12, 30 + 3 * Math.sin(t * 9)), '#ffd070'); cuP(g, box(820, 1360, 270, 26), '#6a4a2a'); }); });
  c.save(); c.globalAlpha = .5 * cd; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore(); cuCurtains(c, t); shade(c, .08); fxSlam(c, 'DEAD SINCE THE WAR', 540, 330, t - td, 76, '#ff9a8a');
}
function cut_village(c, t, d, T) {
  const cam = bxCam(t, [[0, 1250, 1120, .86], [d, 380, 1160, 1.0]]);
  cuView(c, cam, (L, g) => { L(.3, g => { cuSky(g, ['#4a4a98', '#a8609a', '#e8708c', '#f8a878', '#ffd08a'], t, false); cuP(g, circle(560, 1200, 230), '#fff0c0', { sh: .3 }); });
    L(.55, g => cuStrip(g, 1290, 190, '#9a5a8a', 11)); L(.8, g => { cuStrip(g, 1400, 120, '#5a8a58', 4); for (let i = 0; i < 4; i++) cuHouse(g, -600 + i * 640, 1480, 200, 150, '#e8d6b8', '#a8584a', false); });
    L(1, g => { cuP(g, box(-2400, 1556, 6000, 700), '#6a9a48'); for (let i = 0; i < 6; i++) cuHouse(g, -700 + i * 440 + hash(i) * 50, 1560, 270, 200, ['#e8d6a8', '#d8b88a', '#f0e0c0'][i % 3], ['#8a3a30', '#5a4a6a', '#8a5a30'][i % 3], i % 2 == 0); cuP(g, poly([[1040, 1560], [1040, 1120], [1075, 1120], [1075, 880], [1090, 760], [1105, 880], [1105, 1120], [1140, 1120], [1140, 1560]]), '#c8b890'); cuP(g, poly([[1040, 1130], [1090, 1030], [1140, 1130]]), '#6a4a5a'); });
    L(1.25, g => { for (let i = 0; i < 9; i++) cuP(g, poly([[-800 + i * 360 - 40, 1750], [-800 + i * 360, 1600 - hash(i) * 70], [-800 + i * 360 + 40, 1750]]), '#2f6a3a'); }); });
  cuCurtains(c, t); shade(c, .06);
}
function cut_postoffice(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1080, .9], [d, 600, 1230, 1.5]]);
  cuView(c, cam, (L, g) => { L(.3, g => cuSky(g, ['#4a4a98', '#a8609a', '#e8708c', '#f8a878', '#ffd08a'], t, false)); L(.6, g => cuStrip(g, 1330, 150, '#9a5a8a', 2)); L(1, g => { cuP(g, box(-2400, 1556, 6000, 700), '#6a9a48');
    cuP(g, box(130, 1020, 820, 540, 6), '#d8b88a'); cuP(g, poly([[100, 1030], [540, 840], [980, 1030]]), '#8a3a30'); cuP(g, box(440, 760, 70, 150), '#8a4a3a', { sh: .5 }); cuP(g, box(260, 1110, 560, 130, 10), '#2a3a5a'); bxText(g, 'POST OFFICE', 540, 1208, 100, '#ffd890');
    glow(g, 540, 1420, 520, '255,170,70', .45); cuP(g, box(250, 1310, 430, 250), '#ffd878', { sh: .3 }); g.save(); g.beginPath(); g.rect(250, 1310, 430, 250); g.clip(); cuP(g, box(250, 1470, 430, 90), '#b88838', { sh: .3 }); cuMan(g, 465, 1625, .26, { bow: .5 + Math.sin(t * 1.4) * .1, hands: [[-80, -330], [90, -320]] }); g.restore();
    g.strokeStyle = '#6a3a1a'; g.lineWidth = 14; g.strokeRect(250, 1310, 430, 250); g.beginPath(); g.moveTo(465, 1310); g.lineTo(465, 1560); g.stroke(); cuP(g, box(740, 1330, 150, 230), '#6a3a2a'); fill(g, circle(870, 1450, 8), '#ffd070'); });
    L(1.25, g => { for (let i = 0; i < 6; i++) cuP(g, poly([[-800 + i * 520 - 40, 1750], [-800 + i * 520, 1610 - hash(i) * 60], [-800 + i * 520 + 40, 1750]]), '#2f6a3a'); }); });
  cuCurtains(c, t); shade(c, .06);
}
function cut_telegram(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1000, 1], [d, 540, 960, 1.14]]);
  cuView(c, cam, (L, g) => { L(.5, g => { g.fillStyle = '#4a2e22'; g.fillRect(-400, -300, 2000, 2600); for (let i = 0; i < 12; i++) cuP(g, box(-300 + i * 150, -300, 70, 2600), i % 2 ? '#5a3828' : '#4a2e22', { sh: .2 }); });
    L(1, g => { cuMan(g, 540, 1150, .8, { bow: .6, hands: [[-300, -420], [300, -420]] }); g.save(); g.translate(540, 1040); g.rotate(-.03 + Math.sin(t * 3) * .004); glow(g, 0, 0, 700, '255,230,150', .4); cuP(g, box(-270, -330, 540, 650, 6), '#f4e4a8'); cuP(g, box(-270, -330, 540, 80), '#c83a3a'); bxText(g, 'WAR OFFICE TELEGRAM', 0, -272, 48, '#fff0e0');
      ['DEEPLY REGRET', 'TO INFORM YOU', 'THAT YOUR SON', 'THOMAS HALE'].forEach((ln, i) => { g.globalAlpha = ease(seg(t, .5 + i * .4, .9 + i * .4)); bxText(g, ln, 0, -170 + i * 90, 52, '#3a2a18'); }); g.globalAlpha = 1; g.restore(); [-1, 1].forEach(sd => { cuP(g, nwLimbPath([540 + sd * 430, 1000], [540 + sd * 262, 730], 64, 44), '#3a4a6a'); cuP(g, circle(540 + sd * 262, 730, 28), '#f0c8a2'); }); }); });
  cuCurtains(c, t); shade(c, .08);
}
['cine', 'cut'].forEach(pre => ['porch', 'letters', 'photo', 'village', 'postoffice', 'telegram'].forEach(n => { const f = pre === 'cine' ? { porch: cn_porch, letters: cn_letters, photo: cn_photo, village: cn_village, postoffice: cn_postoffice, telegram: cn_telegram }[n] : { porch: cut_porch, letters: cut_letters, photo: cut_photo, village: cut_village, postoffice: cut_postoffice, telegram: cut_telegram }[n]; SHOT_LIBRARY[pre + '_lt_' + n] = { draw: f, cues: SHOT_LIBRARY['lt_' + n].cues }; }));
