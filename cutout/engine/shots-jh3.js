// JENSEN v3: parallax-layered interiors (far wall / mid action / blurred foreground) and long continuous camera glides.
'use strict';
function jhLayer(c, cam, p, fn) { const x = lerp(540, cam.x, p), y = lerp(1200, cam.y, p), z = 1 + (cam.z - 1) * p; c.save(); c.translate(540, 960); c.rotate(cam.r || 0); c.scale(z, z); c.translate(-x, -y); fn(c); c.restore(); }
function jhFar(c, cam, fn) { jhLayer(c, cam, .72, fn); }
function jhMid(c, cam, fn) { jhLayer(c, cam, 1, fn); }
function jhFore(c, cam, fn) { jhLayer(c, cam, 1.45, g => { g.save(); g.filter = 'blur(7px)'; fn(g); g.restore(); }); }
function jhWall(g, a, b) { g.fillStyle = vgrad(g, 300, BX_G + 200, [[0, a], [1, b]]); g.fillRect(-1600, 200, 4200, BX_G + 300); }
function jhFloor(g, a, b, plank = 150, top = 0) { g.fillStyle = vgrad(g, BX_G, BX_G + 600, [[0, a], [1, b]]); g.fillRect(-1600, BX_G, 4200, 800); for (let x = -1600; x < 2600; x += plank) line(g, [[x, BX_G], [x - 220, BX_G + 600]], 'rgba(0,0,0,.22)', 3, 1, false); line(g, [[-1600, BX_G], [2600, BX_G]], 'rgba(0,0,0,.5)', 7, 1, false); fill(g, box(-1600, BX_G - 70, 4200, 70), 'rgba(0,0,0,.2)'); }
function jhSkirt(g) { fill(g, box(-1600, BX_G - 44, 4200, 44), 'rgba(40,24,12,.55)'); }
// ---------- DISHES: a boy at a steel counter, plate in hand, soap, sponge, rack ----------
function jh_dishes3(c, t, d, T) {
  const P = 1.7, ph = (t % P) / P, n = Math.floor(t / P) + 1, top = BX_G - 265, s = .62, fx = 540, fy = BX_G + 10, DX = 385, BXc = 540, RX = 705, e = x => ease(Math.min(1, Math.max(0, x)));
  let hand, plate = null, wash = 0;
  if (ph < .18) { const u = e(ph / .18); hand = [lerp(RX, DX, u), lerp(top - 70, top + 4, u)]; }
  else if (ph < .36) { const u = e((ph - .18) / .18); hand = [lerp(DX, BXc, u), lerp(top + 4, top - 80, u) - Math.sin(u * Math.PI) * 36]; plate = { dirty: 1, tilt: lerp(0, .1, u) }; }
  else if (ph < .72) { const u = (ph - .36) / .36; wash = 1; const dip = .5 + .5 * Math.sin(u * 15); hand = [BXc + Math.sin(u * 15) * 24, top - 62 + dip * 56]; plate = { suds: 1, dirty: u < .45 ? 1 : 0, tilt: Math.sin(u * 15) * .14 }; }
  else if (ph < .9) { const u = e((ph - .72) / .18); hand = [lerp(BXc, RX, u), lerp(top - 40, top - 52, u) - Math.sin(u * Math.PI) * 70]; plate = { tilt: lerp(0, -1.45, u) }; }
  else { const u = e((ph - .9) / .1); hand = [lerp(RX, RX, u), lerp(top - 52, top - 70, u)]; }
  const sp = wash ? [hand[0] + 40 + Math.cos(t * 15) * 16, hand[1] + 10 + Math.sin(t * 15) * 8] : [BXc + 120, top - 40 + Math.sin(t * 2) * 4];
  const clampR = v => { const dx = v[0], dy = v[1] + 620, L = Math.hypot(dx, dy), M = 330; return L > M ? [dx * M / L, -620 + dy * M / L] : v; };
  const hf = clampR([(hand[0] - fx) / s, (hand[1] - fy) / s]), hb = clampR([(sp[0] - fx) / s, (sp[1] - fy) / s]); hand = [fx + hf[0] * s, fy + hf[1] * s]; const sponge = [fx + hb[0] * s, fy + hb[1] * s];
  const cam = bxCam(t, [[0, 400, 1170, 1.55], [.9, 520, 1160, 1.7], [1.9, 640, 1160, 1.7], [d, 720, 1150, 1.6]]);
  jhFar(c, cam, g => { jhWall(g, '#ece9de', '#b6b4a6'); for (let x = -1600; x < 2600; x += 100) line(g, [[x, 300], [x, BX_G + 200]], 'rgba(0,0,0,.09)', 2, 1, false); for (let y = 300; y < BX_G + 200; y += 100) line(g, [[-1600, y], [2600, y]], 'rgba(0,0,0,.09)', 2, 1, false);
    cel(g, box(60, 640, 400, 240, 6), { base: '#3a3a3a', shade: '#14141a', light: [-.5, -.8], depth: 6, lw: 6 }); fill(g, box(76, 656, 368, 208), '#d8a85a'); fill(g, box(76, 656, 368, 80), 'rgba(255,236,170,.3)'); for (let i = 0; i < 4; i++) { fill(g, circle(140 + i * 90, 770, 34), ['#8a2a22', '#efe3c2', '#4a6a8a', '#efe3c2'][i], .85); fill(g, circle(140 + i * 90, 770, 20), 'rgba(255,255,255,.35)'); } // order window with plates waiting
    cel(g, box(700, 640, 380, 20, 3), jhSteel); for (let i = 0; i < 3; i++) { cel(g, smooth([[740 + i * 110, 640], [728 + i * 110, 560], [830 + i * 110, 560], [818 + i * 110, 640]]), { base: '#8a949a', shade: '#444c50', light: [-.5, -.8], depth: 5, lw: 4 }); line(g, [[730 + i * 110, 600], [828 + i * 110, 600]], 'rgba(255,255,255,.3)', 3, 1, false); }
    for (let i = 0; i < 5; i++) { line(g, [[660 + i * 80, 300], [660 + i * 80, 540]], '#555', 3, 1, false); cel(g, oval(660 + i * 80, 574, 22, 38), { base: '#a09478', shade: '#5a5038', light: [-.5, -.8], depth: 4, lw: 4 }); }
    cel(g, box(1120, 520, 150, 320, 6), { base: '#cfd6d8', shade: '#7c888c', light: [-.5, -.8], depth: 8, lw: 5 }); line(g, [[1195, 520], [1195, 840]], '#7c888c', 4, 1, false); });
  jhMid(c, cam, g => {
    jhFloor(g, '#6c6c68', '#2a2a28', 110);
    jhPer(g, fx, fy, s, Object.assign(bxE('watch', t, wash ? 'strain' : 'sad', .9, { ph: 3 }), { handF: hf, handB: hb, lean: .1 }), 'jhTeen', 1);
    if (plate) jhPlate(g, hand[0], hand[1] + 2, .78, plate); if (wash) { cel(g, box(sponge[0] - 22, sponge[1] - 12, 44, 24, 8), { base: '#e8c838', shade: '#a08818', light: [-.5, -.8], depth: 3, lw: 3 }); fill(g, box(sponge[0] - 22, sponge[1] + 4, 44, 8), '#3a8a3a'); }
    cel(g, box(130, top, 960, 56, 4), { base: '#d6dee1', shade: '#7c888d', light: [-.5, -.8], depth: 5, lw: 5 }); // counter top (seen from above)
    cel(g, oval(BXc, top + 28, 150, 22), { base: '#6a7a82', shade: '#323c42', light: [-.5, -.8], depth: 4, lw: 5 }); fill(g, oval(BXc, top + 30, 138, 16), '#8cc4e0'); fill(g, oval(BXc - 20, top + 28, 80, 7), 'rgba(255,255,255,.35)');
    for (let i = 0; i < 12; i++) fill(g, circle(BXc - 126 + i * 23, top + 18 - Math.abs(Math.sin(i * 2.7)) * 6, 13 + (i % 3) * 3), '#fff', .97);
    line(g, [[BXc + 150, top + 10], [BXc + 150, top - 150], [BXc + 100, top - 150]], '#7c888d', 12, 1, false); line(g, [[BXc + 100, top - 150], [BXc + 100, top - 120]], '#aeb8bc', 8, 1, false);
    if (plate) jhPlate(g, hand[0], hand[1] + 2, .78, plate);
    for (let i = 0; i < 12; i++) fill(g, circle(BXc - 116 + i * 21, top + 40 - Math.abs(Math.sin(i * 1.9)) * 4, 12 + (i % 3) * 3), '#fff', .98);
    for (let i = 0; i < Math.max(1, 7 - Math.floor(t / P)); i++) jhPlate(g, DX, top + 30 - i * 9, .78, { dirty: 1 }); jhRack(g, RX + 70, top + 46, Math.min(8, n + 1));
    cel(g, box(140, top + 56, 940, BX_G + 50 - top - 56, 4), jhSteel); for (const x of [380, 620, 860]) line(g, [[x, top + 62], [x, BX_G + 40]], 'rgba(0,0,0,.28)', 3, 1, false); for (const x of [250, 500, 740, 980]) fill(g, circle(x, top + 130, 6), '#6a767a'); fill(g, box(140, top + 56, 940, 14), 'rgba(255,255,255,.25)');
    for (let i = 0; i < 6; i++) { const u = (t * .6 + i / 6) % 1; fill(g, circle(BXc - 70 + Math.sin(i * 5) * 90, top - 8 - u * 90, 8 + 8 * u), 'rgba(255,255,255,' + (.35 * (1 - u)) + ')'); }
  });
  jhFore(c, cam, g => { line(g, [[-80, 300], [-80, 800]], '#2a2a2a', 6, 1, false); cel(g, oval(-80, 860, 90, 120), { base: '#6a6a70', shade: '#2a2a30', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, box(1180, 320, 40, 400, 6), { base: '#20242a', shade: '#08090c', light: [-.5, -.8], depth: 6, lw: 5 }); });
  shade(c, .06); chip(c, bxWin(t, T.at('dishes') - .1, d), "DISHWASHER AT DENNY'S", '#ffd890', 330, 78);
}
// ---------- the other interiors: layered ----------
function jh_clean3(c, t, d, T) {
  const tt = T.at('toilets') || 1.5, sc = Math.sin(t * 10), cam = bxCam(t, [[0, 360, 1260, 1.3], [1.0, 520, 1300, 1.7], [d, 590, 1330, 2.0]]);
  const hx = 520 + sc * 20, hy = BX_G - 250 + Math.abs(sc) * 12, kx = 420, ky = BX_G + 30, hf = [(hx - kx) / .47, (hy - ky) / .47];
  jhFar(c, cam, g => { jhWall(g, '#8a9a96', '#4a5a56'); for (let x = -1600; x < 2600; x += 120) line(g, [[x, 300], [x, BX_G + 200]], 'rgba(0,0,0,.12)', 2, 1, false); for (let y = 300; y < BX_G + 200; y += 120) line(g, [[-1600, y], [2600, y]], 'rgba(0,0,0,.12)', 2, 1, false); cel(g, box(700, 680, 280, 200, 6), { base: '#4a3a2a', shade: '#1c1208', light: [-.5, -.8], depth: 6, lw: 5 }); fill(g, box(714, 694, 252, 172), '#7fa4c4'); line(g, [[840, 694], [840, 866]], '#4a3a2a', 6, 1, false); });
  jhMid(c, cam, g => { jhFloor(g, '#566464', '#222a2a', 100); for (let k = 0; k < 3; k++) { const bx = 140 + k * 460; cel(g, box(bx - 12, 640, 24, BX_G - 640 + 20, 3), { base: '#5a6a6a', shade: '#2a3636', light: [-.5, -.8], depth: 4, lw: 4 }); }
    cel(g, box(150, 760, 330, BX_G - 760 - 40, 3), { base: '#7a8a8a', shade: '#3e4a4a', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, box(600, 760, 330, BX_G - 760 - 40, 3), { base: '#7a8a8a', shade: '#3e4a4a', light: [-.5, -.8], depth: 6, lw: 5 });
    g.save(); g.translate(560, BX_G - 6); g.scale(.62, .62); g.translate(-560, -(BX_G - 6)); jhToilet(g, 560, BX_G - 6); g.restore(); jhPer(g, kx, ky, .47, Object.assign(bxE('watch', t, 'strain', 1, { ph: 3 }), { handF: hf, handB: [60, -300], lean: .26 }), 'jhKid', 1);
    line(g, [[hx, hy], [hx + 56, hy + 118]], '#8a6a3a', 7, 1, false); cel(g, oval(hx + 58, hy + 126, 24, 12), { base: '#c8b070', shade: '#6a5a2a', light: [-.5, -.8], depth: 3, lw: 3 }); cel(g, box(300, BX_G - 82, 62, 82, 6), { base: '#4a7a9a', shade: '#1c3a50', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, oval(331, BX_G - 80, 28, 7), '#7a98b0');
    for (let i = 0; i < 6; i++) { const u = (t * .7 + i / 6) % 1; fill(g, circle(560 + Math.sin(i * 5) * 30, BX_G - 190 - u * 110, 8 + u * 16), '#bfe', .35 * (1 - u)); } });
  jhFore(c, cam, g => { cel(g, box(-240, 260, 150, 1500, 6), { base: '#2a3636', shade: '#0e1616', light: [-.5, -.8], depth: 6, lw: 5 }); });
  shade(c, .1); chip(c, bxWin(t, tt - .1, d), 'CLEANING TOILETS', '#ffd890', 330, 96);
}
function jh_room3(c, t, d, T) {
  const base = BX_G + 20, cam = bxCam(t, [[0, 380, 1250, 1.3], [d * .5, 620, 1250, 1.35], [d, 800, 1235, 1.95]]);
  jhFar(c, cam, g => { jhWall(g, '#7a6e5c', '#3a3226'); for (let i = 0; i < 7; i++) line(g, [[-1200 + i * 420, 300], [-1200 + i * 420 + 40, BX_G + 100]], 'rgba(0,0,0,.14)', 6, 1, false); jhWindow(g, 260, 780, 300, 320, 1); jhBars(g, 260, 780, 300, 320); cel(g, box(900, 600, 150, 200, 3), { base: '#d8d0b8', shade: '#8a8268', light: [-.5, -.8], depth: 3, lw: 3 }); line(g, [[920, 640], [1030, 640]], '#6a6248', 4, 1, false); line(g, [[920, 680], [1010, 680]], '#6a6248', 4, 1, false); });
  jhMid(c, cam, g => { jhFloor(g, '#4a3a2a', '#1a120a', 150); jhSkirt(g); jhBunk(g, 150, BX_G); glow(g, 820, 900, 560, '255,210,140', .16);
    jhPer(g, 390, base, .47, Object.assign(bxE('watch', t, 'fear', 1, { ph: 3 }), { handB: [30, -330] }), 'jhKid', 1);
    jhPer(g, 830, base, .66, Object.assign(bxE('watch', t, 'neutral', .9, { ph: 6 }), { lean: -.03 }), 'jhRoom', -1); });
  jhFore(c, cam, g => { cel(g, box(-220, 300, 110, 1500, 6), { base: '#3a2c20', shade: '#120c06', light: [-.5, -.8], depth: 6, lw: 5 }); });
  shade(c, .1); chip(c, bxWin(t, .2, d), 'HIS ROOMMATE: 17', '#ffd890', 330, 96);
}
function jh_scars(c, t, d, T) { // insert shot: the forearm, camera glides up it
  const cam = bxCam(t, [[0, 540, 1620, 1.0], [d * .6, 540, 1250, 1.1], [d, 540, 1000, 1.15]]);
  const skin = { base: '#cf9a6c', shade: '#86563a', light: [-.5, -.8], depth: 16, lw: 7 };
  jhFar(c, cam, g => { g.fillStyle = vgrad(g, 300, 2000, [[0, '#2a2218'], [1, '#0a0806']]); g.fillRect(-1600, 0, 4200, 2400); glow(g, 540, 1200, 900, '255,200,140', .25); for (let i = 0; i < 12; i++) fill(g, circle(100 + hash(i) * 880, 400 + hash(i + 4) * 1400, 3 + hash(i + 9) * 4), '#ffe8c0', .3); });
  jhMid(c, cam, g => {
    g.save(); g.translate(540, 1300); g.rotate(.2); g.translate(-540, -1300);
    const arm = smooth([[455, 1850], [420, 1600], [378, 1250], [360, 950], [372, 780], [716, 780], [728, 950], [694, 1250], [662, 1600], [636, 1850]], true, 1 / 6);
    cel(g, arm, skin); fill(g, box(420, 800, 40, 1000), 'rgba(255,230,190,.2)'); fill(g, box(640, 800, 30, 1000), 'rgba(40,16,8,.18)');
    for (let i = 0; i < 90; i++) { const hx = 420 + hash(i) * 240, hy = 820 + hash(i + 1) * 1000; line(g, [[hx, hy], [hx + 8, hy - 5]], 'rgba(60,34,20,.4)', 2, 1, false); }
    const sc = bxWin(t, .1, d, .3, .1);
    g.save(); g.globalAlpha = sc; for (const [x0, y0, x1, y1] of [[430, 1000, 640, 1090], [450, 1130, 650, 1160], [430, 1230, 630, 1350], [460, 1400, 650, 1440], [440, 1520, 620, 1640]]) { const pts = []; for (let k = 0; k <= 10; k++) { const u = k / 10; pts.push([lerp(x0, x1, u) + Math.sin(u * 25 + y0) * 4, lerp(y0, y1, u) + Math.cos(u * 19 + x0) * 4]); } line(g, pts, '#5a1814', 17, 1, true); line(g, pts.map(p => [p[0], p[1] - 3]), '#c05a4a', 9, 1, true); line(g, pts.map(p => [p[0], p[1] - 5]), '#f4cdb8', 4, .9, true); for (let k = 1; k < 9; k++) { const mx = lerp(x0, x1, k / 9), my = lerp(y0, y1, k / 9); line(g, [[mx - 8, my - 18], [mx + 8, my + 16]], '#5a1814', 4, 1, false); } } g.restore();
    const fist = smooth([[420, 1820], [400, 1900], [370, 2010], [400, 2120], [470, 2190], [610, 2190], [690, 2120], [720, 2010], [680, 1900], [660, 1820]], true, 1 / 6); cel(g, fist, skin); for (let k = 0; k < 4; k++) { line(g, [[424 + k * 72, 1990], [434 + k * 72, 2120]], '#6a3e28', 5, 1, true); fill(g, circle(446 + k * 72, 1990, 26), '#d8a878', .6); } cel(g, oval(700, 1930, 34, 70, .4), { base: '#cf9a6c', shade: '#86563a', light: [-.5, -.8], depth: 6, lw: 5 });
    line(g, [[520, 880], [500, 1500]], 'rgba(90,50,30,.28)', 6, 1, true); line(g, [[620, 900], [600, 1480]], 'rgba(255,230,190,.18)', 10, 1, true); fill(g, oval(430, 1700, 20, 40, .1), 'rgba(110,60,90,.22)');
    cel(g, smooth([[340, 700], [760, 700], [770, 830], [740, 880], [360, 880], [330, 830]]), { base: '#6a6e78', shade: '#363a44', light: [-.5, -.8], depth: 12, lw: 6 }); for (let i = 0; i < 6; i++) line(g, [[372 + i * 62, 720], [366 + i * 62, 860]], 'rgba(0,0,0,.28)', 4, 1, true); line(g, [[350, 872], [750, 872]], 'rgba(0,0,0,.35)', 5, 1, false); g.restore(); });
  shade(c, .1); chip(c, bxWin(t, .15, d), 'KNIFE SCARS', '#ff9070', 330, 130);
}
function jh_surv(c, t, d, T) { // he survived: the boy breathes out
  const base = BX_G + 20, cam = bxCam(t, [[0, 360, 1250, 1.8], [d, 440, 1240, 2.1]]), k = ease(seg(t, .2, d));
  jhFar(c, cam, g => { jhWall(g, '#7a6e5c', '#3a3226'); for (let i = 0; i < 7; i++) line(g, [[-1200 + i * 420, 300], [-1200 + i * 420 + 40, BX_G + 100]], 'rgba(0,0,0,.14)', 6, 1, false); jhWindow(g, 260, 780, 300, 320, 0); });
  jhMid(c, cam, g => { jhFloor(g, '#4a3a2a', '#1a120a', 150); jhSkirt(g); jhBunk(g, 150, BX_G); jhPer(g, 400, base, .47, Object.assign(bxE('watch', t, k > .4 ? 'relief' : 'fear', 1, { ph: 3 }), { handB: [30, -330], lean: -.02 }), 'jhKid', 1); for (let i = 0; i < 4; i++) { const u = (((t * .8 + i / 4) % 1) + 1) % 1; fill(g, circle(470 + u * 70, 1060 - u * 20, 8 + u * 22), '#fff', .3 * (1 - u) * k); } });
  jhFore(c, cam, g => { cel(g, box(-220, 300, 110, 1500, 6), { base: '#3a2c20', shade: '#120c06', light: [-.5, -.8], depth: 6, lw: 5 }); });
  shade(c, .08); chip(c, bxWin(t, .1, d), 'HE SURVIVED', '#ffd890', 330, 110);
}
function jh_booth3(c, t, d, T) {
  const tb = T.at('booth'), tn = T.at('Nvidia'), base = BX_G + 80, cam = bxCam(t, [[0, 540, 740, 1.25], [1.0, 540, 1120, 1.5], [tn - .6, 540, 1160, 1.8], [tn, 540, 1160, 2.1], [d, 540, 1150, 2.25]]);
  jhFar(c, cam, g => { jhWall(g, '#cdbf98', '#7a6a4c'); for (let k = 0; k < 3; k++) jhWindow(g, -180 + k * 560, 840, 420, 380, 1); const a = .65 + .35 * Math.sin(t * 9) * (hash(Math.floor(t * 8)) > .2 ? 1 : .35); cel(g, box(80, 520, 920, 130, 14), { base: '#e8c030', shade: '#8a6a10', light: [-.5, -.8], depth: 8, lw: 6 }); bxText(g, "DENNY'S", 540, 616, 100, '#7a1a14'); glow(g, 540, 590, 620, '255,210,90', .38 * a); for (let k = 0; k < 6; k++) fill(g, box(-100 + k * 220, 660, 8, 60), '#8a8474'); });
  jhMid(c, cam, g => { jhFloor(g, '#8a8a84', '#3a3a38', 120);
    cel(g, box(60, base - 540, 960, 200, 24), { base: '#8a2a22', shade: '#3a0e0c', light: [-.5, -.8], depth: 12, lw: 6 }); // booth back
    const fa = ph => Object.assign(emo(sbP('sit', t, { ph }).pose, 'smile', t, .8), { handF: [140, -330 + Math.sin(t * 3 + ph) * 12] });
    jhPer(g, 330, base - 70, .62, fa(1), 'bxFriend', 1); jhPer(g, 540, base - 70, .62, fa(2), 'jhMan', 1); jhPer(g, 750, base - 70, .62, fa(3), 'jhPal', -1);
    cel(g, box(150, base - 290, 780, 34, 6), { base: '#d8d2c0', shade: '#8a8474', light: [-.5, -.8], depth: 6, lw: 5 }); for (const cx of [-220, 0, 220]) { cel(g, box(540 + cx - 26, base - 328, 52, 40, 8), { base: '#f2eee2', shade: '#b4ae98', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, oval(540 + cx, base - 328, 24, 6), '#4a2c1a'); for (let i = 0; i < 3; i++) { const u = (((t * .5 + i / 3 + cx / 200) % 1) + 1) % 1; fill(g, circle(540 + cx + Math.sin(u * 6 + i) * 6, base - 340 - u * 70, 7 + u * 11), '#fff', .45 * (1 - u)); } }
    cel(g, box(110, base - 250, 860, 250, 16), { base: '#9a2e26', shade: '#3a0e0c', light: [-.5, -.8], depth: 10, lw: 6 }); line(g, [[110, base - 190], [970, base - 190]], 'rgba(0,0,0,.28)', 3, 1, false);
    const hk = bxWin(t, tn - .1, d); g.save(); g.globalAlpha = hk; glow(g, 540, 860, 460, '118,196,66', .5); g.restore(); });
  jhFore(c, cam, g => { cel(g, box(-180, 1180, 70, 220, 10), { base: '#c8322a', shade: '#5a100c', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, box(1180, 1210, 60, 190, 10), { base: '#e8c030', shade: '#8a6a10', light: [-.5, -.8], depth: 6, lw: 5 }); });
  shade(c, .08); chip(c, bxWin(t, tn - .1, d), 'NVIDIA', '#76c442', 330, 150);
}
function jh_days3(c, t, d, T) {
  const tt = T.at('thirty'), base = BX_G + 20, top = base - 270, cnt = Math.max(1, 30 - Math.floor(seg(t, tt, d) * 29)), cam = bxCam(t, [[0, 330, 1190, 1.6], [tt - .1, 470, 1170, 1.55], [tt + .7, 600, 1090, 1.4], [d, 610, 1100, 1.35]]);
  jhFar(c, cam, g => { jhWall(g, '#5a5446', '#262218'); for (let i = 0; i < 8; i++) fill(g, box(-1400 + i * 420, 300, 12, BX_G, 0), 'rgba(0,0,0,.1)'); jhWindow(g, 150, 760, 280, 340, 1);
    cel(g, box(620, 580, 320, 420, 8), { base: '#f4f0e4', shade: '#bcb59c', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(620, 580, 320, 84), '#b8322a'); bxText(g, 'DAYS LEFT', 780, 636, 46, '#fff'); bxText(g, String(cnt), 780, 880, 210, '#2a1a10'); fill(g, circle(780, 596, 9), '#444'); for (let i = 0; i < Math.min(6, 29 - cnt + 1); i++) line(g, [[650 + (i % 3) * 100, 940 + Math.floor(i / 3) * 24], [690 + (i % 3) * 100, 960 + Math.floor(i / 3) * 24]], '#b8322a', 5, 1, false); });
  jhMid(c, cam, g => { jhFloor(g, '#3a2a1c', '#120c08', 190);
    jhChairBack(g, 400, base + 10); jhPer(g, 400, base - 30, .62, Object.assign(emo(sbP('sit', t, { ph: 1 }).pose, 'strain', t, 1), { handF: [30, -520 + 24 * Math.sin(t * 2)], handB: [-30, -340], lean: .12 }), 'jhMan', 1);
    cel(g, box(130, top, 600, 30, 4), { base: '#8a5a34', shade: '#3a2010', light: [-.5, -.8], depth: 8, lw: 5 }); cel(g, box(150, top + 30, 560, base - top - 30 + 20, 4), { base: '#5a3a22', shade: '#220e06', light: [-.5, -.8], depth: 10, lw: 5 }); for (const y of [top + 100, top + 200]) { line(g, [[170, y], [690, y]], 'rgba(0,0,0,.4)', 3, 1, false); fill(g, box(400, y - 48, 40, 10), '#d8b050'); }
    for (let i = 0; i < 5; i++) cel(g, box(540 + (i % 2) * 8, top - 18 - i * 14, 120, 16, 2), { base: '#f4f0e2', shade: '#c0b99c', light: [-.5, -.8], depth: 2, lw: 2 }); cel(g, box(190, top - 42, 76, 42, 4), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 3 }); line(g, [[620, top], [650, top - 80]], '#5a5a60', 5, 1, false); glow(g, 640, top - 100, 280, '255,214,140', .35); });
  jhFore(c, cam, g => { cel(g, oval(-120, 1500, 120, 300), { base: '#2a4a2a', shade: '#0a1a0a', light: [-.5, -.8], depth: 6, lw: 5 }); });
  shade(c, .1);
}
function jhMeet3(c, cam, t, boss, ask, extra) {
  const base = BX_G + 20;
  jhFar(c, cam, g => { jhWall(g, '#6a6256', '#2e2a22'); for (let i = 0; i < 8; i++) cel(g, box(-1000 + i * 340, 540, 300, 680, 3), { base: '#6e6454', shade: '#3a342a', light: [-.5, -.8], depth: 4, lw: 3 }); cel(g, box(260, 600, 600, 440, 6), { base: '#4a3a28', shade: '#1c140c', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(276, 616, 568, 408), '#aed2f0'); fill(g, box(276, 616, 568, 120), 'rgba(255,255,255,.25)'); for (let i = 0; i < 27; i++) { const x = 276 + i * 21, h = 60 + hash(i * 2.2) * 170; fill(g, box(x, 1024 - h, 19, h), i % 2 ? '#6a7a9a' : '#5a6a8a'); } fill(g, box(560, 700, 6, 330), '#e0452a'); line(g, [[570, 1024], [570, 700]], '#e0452a', 5, 1, false); line(g, [[560, 1024], [560, 700]], '#4a3a28', 8, 1, false); line(g, [[276, 820], [844, 820]], '#4a3a28', 8, 1, false); });
  jhMid(c, cam, g => { jhFloor(g, '#3a2a1c', '#120c08', 220); jhSkirt(g);
    jhChairBack(g, 880, base); jhPer(g, 880, base - 30, .6, Object.assign(emo(sbP('sit', t, { ph: 4 }).pose, boss.e, t, .9), { handF: boss.hf, handB: [40, -240] }), 'jhBoss', -1);
    jhConfTable(g, 450, 1210, base); for (const [dx] of [[600], [655], [1060]]) cel(g, box(dx, base - 296, 70, 16, 2), { base: '#f4f0e2', shade: '#c0b99c', light: [-.5, -.8], depth: 2, lw: 2 }); jhCup(g, 1130, base - 280);
    extra && extra(g, base);
    jhPer(g, 250, base, .62, Object.assign(bxE('watch', t, ask.e, 1, { ph: 1 }), { handF: ask.hf, handB: ask.hb || [60, -300], lean: .04 }), 'jhMan', 1); });
  jhFore(c, cam, g => { cel(g, oval(-120, 1520, 110, 260), { base: '#2a4a2a', shade: '#0a1a0a', light: [-.5, -.8], depth: 6, lw: 5 }); });
}
function jh_truth3(c, t, d, T) {
  const tt = T.at('truth'), ta = T.at('anyway'), tb = T.at('told'), ask = bxWin(t, ta - .2, d, .3, .1), base = BX_G + 20;
  const cam = bxCam(t, [[0, 860, 1180, 1.25], [tb + .3, 700, 1190, 1.3], [tt + .1, 420, 1200, 1.7], [ta - .2, 440, 1190, 1.85], [d, 520, 1180, 1.6]]);
  jhMeet3(c, cam, t, { e: t > ta ? 'surprise' : 'neutral', hf: [-60, -250] }, { e: t > ta ? 'determined' : 'strain', hf: [150 + 50 * ask, -430 - 50 * ask] }, (g, b) => { cel(g, box(560, b - 306, 62, 28, 3), { base: '#2a7a3a', shade: '#0e3a18', light: [-.5, -.8], depth: 3, lw: 3 }); for (let i = 0; i < 5; i++) fill(g, box(568 + i * 10, b - 301, 5, 6), '#d8c060'); });
  shade(c, .1); chip(c, bxWin(t, tt - .1, ta - .1), 'THE TRUTH', '#ffd890', 330, 130); chip(c, bxWin(t, ta - .1, d), 'PAY ME ANYWAY', '#ffd890', 330, 100);
}
function jh_check3(c, t, d, T) {
  const ti = T.at('invested'), tm = T.at('million'), ts = T.at('survive'), k = ease(seg(t, ti, tm + .4)), cx = lerp(1000, 520, k), base = BX_G + 20;
  const cam = bxCam(t, [[0, 880, 1190, 1.4], [ti, 860, 1190, 1.55], [tm + .2, 680, 1190, 1.4], [ts - .3, 430, 1190, 1.65], [d, 380, 1180, 1.85]]);
  jhMeet3(c, cam, t, { e: 'smile', hf: [-130 - 40 * k, -300] }, { e: t > ts ? 'relief' : (t > tm + .1 ? 'surprise' : 'strain'), hf: [t > tm ? 190 : 100, t > tm ? -340 : -300] }, (g, b) => { g.save(); g.translate(cx, b - 322); g.rotate(-.04); cel(g, box(-112, -46, 224, 92, 6), { base: '#f6f2e0', shade: '#c4bd9a', light: [-.5, -.8], depth: 4, lw: 4 }); line(g, [[-92, -14], [92, -14]], '#9a946e', 2, 1, false); line(g, [[-92, 26], [20, 26]], '#2a2a2a', 3, 1, false); bxText(g, '$5,000,000', 0, 8, 34, '#2a5a2a'); g.restore(); });
  shade(c, .08); const v = Math.round(5000000 * ease(seg(t, ti, tm + .1))); chip(c, bxWin(t, ti - .1, d), '$' + v.toLocaleString('en-US'), '#9be07a', 330, 130);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,248,235,${.35 * Math.max(0, 1 - Math.abs(t - ts) / .25)})`; c.fillRect(0, 0, W, H); c.restore();
}
function jh_city3(c, t, d, T) { // night skyline; camera rises up the tower while a green growth line draws itself
  const tt = T.at('trillions'), grow = ease(seg(t, .3, d - .4)), cam = bxCam(t, [[0, 540, 1420, 1.0], [tt, 540, 1000, .95], [d, 560, 420, .9]]);
  jhFar(c, cam, g => { g.fillStyle = vgrad(g, -900, BX_G, [[0, '#04061a'], [.55, '#10163a'], [1, '#2a2a5a']]); g.fillRect(-1600, -1400, 4200, BX_G + 1500); for (let i = 0; i < 90; i++) fill(g, circle(-300 + hash(i) * 1700, -800 + hash(i + 3) * 2100, 1 + hash(i + 8) * 2.4), '#fff', .3 + .5 * hash(i + 5) * (.6 + .4 * Math.sin(t * 2 + i)));
    for (let i = 0; i < 26; i++) { const x = -300 + i * 80, h = 260 + hash(i * 3.1) * 520; fill(g, box(x, BX_G - h, 76, h), '#161c3c'); for (let r = 0; r < h / 34; r++) for (let q = 0; q < 3; q++) if (hash(i * 31 + r * 3 + q) > .5) fill(g, box(x + 10 + q * 22, BX_G - h + 12 + r * 34, 10, 14), '#ffd890', .5); } });
  jhMid(c, cam, g => {
    for (const [x, w, h, col] of [[40, 220, 1000, '#1a2248'], [760, 260, 1300, '#1c2650'], [-180, 200, 800, '#161e40'], [1020, 200, 900, '#161e40']]) { cel(g, box(x, BX_G - h, w, h, 4), { base: col, shade: '#080a1c', light: [-.5, -.8], depth: 10, lw: 5 }); for (let r = 0; r < h / 44; r++) for (let q = 0; q < w / 36; q++) if (hash(x + r * 13 + q) > .42) fill(g, box(x + 10 + q * 36, BX_G - h + 14 + r * 44, 20, 24), hash(x + r + q * 5) > .8 ? '#9be07a' : '#ffd890', .8); }
    cel(g, box(380, BX_G - 2000, 340, 2000, 6), { base: '#1c2a52', shade: '#080c20', light: [-.5, -.8], depth: 14, lw: 6 }); for (let r = 0; r < 45; r++) { fill(g, box(392, BX_G - 1990 + r * 44, 316, 4), 'rgba(160,220,255,.12)'); for (let q = 0; q < 8; q++) if (hash(r * 9 + q) > .35) fill(g, box(396 + q * 39, BX_G - 1980 + r * 44, 30, 28), hash(r + q * 7) > .86 ? '#9be07a' : '#ffe2a0', .85); }
    glow(g, 550, BX_G - 2000, 700, '118,196,66', .55); fill(g, box(520, BX_G - 2120, 60, 120), '#76c442'); fill(g, circle(550, BX_G - 2130, 12), '#ff4a3a', .6 + .4 * Math.sin(t * 4));
    g.fillStyle = vgrad(g, BX_G, BX_G + 500, [[0, '#14182c'], [1, '#05060e']]); g.fillRect(-1600, BX_G, 4200, 700); for (let i = 0; i < 8; i++) { const u = (((t * .35 + i / 8) % 1) + 1) % 1, x = -200 + u * 1500, y = BX_G + 90 + (i % 3) * 36; fill(g, box(x, y, 90, 6), i % 2 ? '#ff5a4a' : '#fff4c0', .9); glow(g, x + (i % 2 ? 10 : 80), y + 3, 70, i % 2 ? '255,90,70' : '255,240,190', .5); }
    const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40; if (u > grow) break; pts.push([90 + u * 900, 1420 - Math.pow(u, 1.7) * 1150 + Math.sin(u * 28) * 22 * (1 - u)]); }
    if (pts.length > 2) { g.save(); g.beginPath(); g.moveTo(pts[0][0], 1500); for (const p of pts) g.lineTo(p[0], p[1]); g.lineTo(pts[pts.length - 1][0], 1500); g.closePath(); const ar = g.createLinearGradient(0, 300, 0, 1500); ar.addColorStop(0, 'rgba(118,196,66,.35)'); ar.addColorStop(1, 'rgba(118,196,66,0)'); g.fillStyle = ar; g.fill(); g.restore(); line(g, pts, 'rgba(118,196,66,.4)', 26, 1, true); line(g, pts, '#b8f080', 9, 1, true); const e = pts[pts.length - 1]; fill(g, circle(e[0], e[1], 18), '#fff'); glow(g, e[0], e[1], 160, '150,230,90', .7); }
  });
  jhFore(c, cam, g => { for (let i = 0; i < 9; i++) fill(g, circle(-100 + hash(i) * 1300, 300 + ((hash(i + 3) * 1600 - t * 40 * (1 + i % 3) + 4000) % 1600), 14 + hash(i + 6) * 36), i % 2 ? '#ffe2a0' : '#9be07a', .22); });
  shade(c, .06); chip(c, bxWin(t, tt - .2, d), 'TRILLIONS', '#76c442', 330, 150); if (t > tt) fxSlam(c, 'WORTH TRILLIONS', 540, 560, t - tt, 96, '#76c442');
}

{
  for (const [nm, fn] of [['jh_city', jh_city3], ['jh_scars', jh_scars], ['jh_surv', jh_surv], ['jh_dishes', jh_dishes3], ['jh_clean', jh_clean3], ['jh_room', jh_room3], ['jh_booth', jh_booth3], ['jh_days', jh_days3], ['jh_truth', jh_truth3], ['jh_check', jh_check3]]) SHOT_LIBRARY[nm].draw = fn;
  SHOT_LIBRARY.jh_scars.cues = (T, d) => [['wash', 0, .06, 0, d], ['scratch', .1, .12, 0, .6], ['hit', .15, .2]]; SHOT_LIBRARY.jh_surv.cues = (T, d) => [['wash', 0, .06, 0, d], ['heart', 0, .1, 0, d]];
  SHOT_LIBRARY.jh_dishes.cues = (T, d) => [['wash', 0, .06, 0, d], ['splash', .6, .1], ['clunk', 1.0, .1], ['splash', 1.9, .08], ['clunk', 2.3, .1]];
}
