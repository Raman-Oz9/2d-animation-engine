// JENSEN v2: redrawn geometry. Counters/tables stand IN FRONT of seated or behind-standing people, hands carry real props.
'use strict';
const jhSteel = { base: '#aeb8bc', shade: '#5c676c', light: [-.5, -.8], depth: 8, lw: 5 };
const jhWood = { base: '#6a4428', shade: '#2a160a', light: [-.5, -.8], depth: 10, lw: 5 };
function jhPlate(g, x, y, s, o = {}) { // plate seen slightly from above; o.tilt rotates, o.dirty adds scraps, o.suds adds foam
  g.save(); g.translate(x, y); g.rotate(o.tilt || 0); g.scale(s, s); fill(g, oval(0, 5, 54, 14), 'rgba(0,0,0,.25)'); cel(g, oval(0, 0, 54, 15), { base: '#f6f4ec', shade: '#b9b4a2', light: [-.5, -.8], depth: 3, lw: 3 }); fill(g, oval(0, -1, 36, 8), '#dedacb');
  if (o.dirty) for (const [dx, dy, r] of [[-14, -2, 7], [10, 0, 9], [0, -4, 5], [20, -3, 4]]) fill(g, oval(dx, dy, r, r * .5), '#7a4a22');
  if (o.suds) for (let i = 0; i < 6; i++) fill(g, circle(-30 + i * 12, -4 - (i % 2) * 5, 6 + (i % 3)), '#fff', .9);
  g.restore(); }
function jhRack(g, x, base, n) { cel(g, box(x - 120, base - 30, 240, 30, 4), { base: '#9aa4a8', shade: '#566064', light: [-.5, -.8], depth: 4, lw: 4 }); for (let i = 0; i < 8; i++) { const px = x - 98 + i * 28; line(g, [[px, base - 30], [px, base - 60]], '#566064', 4, 1, false); if (i < n) { cel(g, oval(px, base - 82, 7, 46), { base: '#f6f4ec', shade: '#b9b4a2', light: [-.5, -.8], depth: 2, lw: 3 }); } } }
function jh_dishes2(c, t, d, T) {
  const td = T.at('dishes'), P = 2.4, ph = (t % P) / P, n = Math.floor(t / P) + 2, top = BX_G - 285, s = .6, fy = BX_G + 10, fx = 540;
  const DX = 395, TX = 540, RX = 690, py = top - 30; // dirty stack, tub, rack x
  let hand, plate = null; const e = x => ease(Math.min(1, Math.max(0, x)));
  if (ph < .22) { const u = e(ph / .22); hand = [lerp(TX, DX, u), lerp(top - 150, py - 20, u)]; plate = u > .8 ? { dirty: 1 } : null; }
  else if (ph < .42) { const u = e((ph - .22) / .2); hand = [lerp(DX, TX - 20, u), lerp(py - 20, top - 190, u) - Math.sin(u * Math.PI) * 50]; plate = { dirty: 1 }; }
  else if (ph < .72) { const u = (ph - .42) / .3; hand = [TX - 20 + Math.sin(u * 14) * 22, top - 180 + Math.abs(Math.sin(u * 14)) * 18]; plate = { suds: 1, dirty: u < .35 ? 1 : 0, tilt: Math.sin(u * 14) * .12 }; }
  else if (ph < .9) { const u = e((ph - .72) / .18); hand = [lerp(TX - 20, RX - 10, u), lerp(top - 150, top - 110, u) - Math.sin(u * Math.PI) * 50]; plate = { tilt: lerp(0, -1.3, u) }; }
  else { const u = e((ph - .9) / .1); hand = [lerp(RX, TX, u), lerp(top - 130, top - 150, u)]; }
  const sponge = [TX + 36 + Math.sin(t * 14) * 14, top - 120 + Math.cos(t * 14) * 10];
  const clampR = v => { const dx = v[0], dy = v[1] + 600, L = Math.hypot(dx, dy), M = 330; return L > M ? [dx * M / L, -600 + dy * M / L] : v; };
  const hf = clampR([(hand[0] - fx) / s, (hand[1] - fy) / s]), hb = clampR([(sponge[0] - fx) / s, (sponge[1] - fy) / s]); hand = [fx + hf[0] * s, fy + hf[1] * s];
  const cam = bxCam(t, [[0, 400, 1190, 1.5], [td + .6, 560, 1190, 1.7], [d, 700, 1180, 1.5]]);
  bxView(c, cam, g => {
    // kitchen back wall: white tile, pass-through window, shelf with pots
    g.fillStyle = vgrad(g, 600, BX_G, [[0, '#e8e6dc'], [1, '#b4b2a4']]); g.fillRect(-900, 500, 3000, BX_G - 500); for (let x = -900; x < 2100; x += 90) line(g, [[x, 500], [x, BX_G]], 'rgba(0,0,0,.1)', 2, 1, false); for (let y = 500; y < BX_G; y += 90) line(g, [[-900, y], [2100, y]], 'rgba(0,0,0,.1)', 2, 1, false);
    cel(g, box(80, 640, 380, 220, 6), { base: '#3a3a3a', shade: '#14141a', light: [-.5, -.8], depth: 6, lw: 6 }); fill(g, box(96, 656, 348, 188), '#c89a52'); for (let i = 0; i < 4; i++) fill(g, circle(150 + i * 90, 760, 30), ['#8a2a22', '#e8d8b0', '#4a6a8a', '#e8d8b0'][i], .8); fill(g, box(96, 656, 348, 80), 'rgba(255,230,160,.25)');
    cel(g, box(700, 640, 340, 18, 3), jhSteel); for (let i = 0; i < 3; i++) { cel(g, smooth([[740 + i * 100, 640], [730 + i * 100, 560], [820 + i * 100, 560], [810 + i * 100, 640]]), { base: '#8a949a', shade: '#444c50', light: [-.5, -.8], depth: 5, lw: 4 }); }
    for (let i = 0; i < 4; i++) { line(g, [[620 + i * 70, 500], [620 + i * 70, 560]], '#444', 3, 1, false); fill(g, oval(620 + i * 70, 580, 16, 26), '#7a6a50'); }
    { jhPer(g, fx, fy, s, Object.assign(bxE('watch', t, ph > .42 && ph < .72 ? 'strain' : 'sad', .9, { ph: 3 }), { lean: .08 }), 'jhTeen', 1); }
    if (plate) jhPlate(g, hand[0], hand[1] + 4, 1, plate);
    if (ph >= .22 && ph < .72) fill(g, circle(sponge[0], sponge[1], 18), '#e8c838');
    g.fillStyle = vgrad(g, BX_G, BX_G + 600, [[0, '#6a6a66'], [1, '#2a2a28']]); g.fillRect(-900, BX_G + 40, 3000, 700);
    // counter (in front of him): top slab, front panel with seams
    cel(g, box(130, top, 880, 24, 3), { base: '#d4dcdf', shade: '#7c888d', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(140, top + 24, 860, BX_G + 40 - top - 24, 4), jhSteel); for (const x of [360, 580, 800]) line(g, [[x, top + 30], [x, BX_G + 30]], 'rgba(0,0,0,.3)', 3, 1, false); for (const x of [200, 440, 690, 920]) fill(g, circle(x, top + 110, 5), '#6a767a');
    // dirty stack (left): plates pile with scraps
    for (let i = 0; i < Math.max(1, 6 - Math.floor(t / P)); i++) jhPlate(g, DX, top - 8 - i * 11, 1, { dirty: 1 }); cel(g, box(DX - 90, top - 6, 24, 6, 2), { base: '#c8c8c8', shade: '#888', light: [-.5, -.8], depth: 2, lw: 2 });
    // tub: tall steel basin with soap, foam heaped on top; plates dip behind its front wall
    cel(g, box(TX - 90, top - 130, 180, 130, 8), { base: '#8fb0c8', shade: '#3a5870', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(TX - 78, top - 104, 156, 84), 'rgba(190,230,250,.55)'); for (let i = 0; i < 9; i++) fill(g, circle(TX - 76 + i * 19, top - 130 - Math.abs(Math.sin(i * 3.1)) * 10, 14 + (i % 3) * 4), '#fff', .95);
    for (let i = 0; i < 6; i++) { const u = (t * .6 + i / 6) % 1; fill(g, circle(TX - 80 + Math.sin(i * 5) * 90, top - 170 - u * 80, 6 + 6 * (1 - u)), 'rgba(255,255,255,' + (.8 * (1 - u)) + ')'); g.save(); g.strokeStyle = 'rgba(180,220,255,' + (.7 * (1 - u)) + ')'; g.lineWidth = 2; g.stroke(circle(TX - 80 + Math.sin(i * 5) * 90, top - 170 - u * 80, 6 + 6 * (1 - u))); g.restore(); }
    jhRack(g, RX + 50, top, Math.min(8, n)); if (ph > .72 && ph < .9) fill(g, circle(RX, top - 60, 36), 'rgba(255,255,255,.25)');
  });
  shade(c, .06); chip(c, bxWin(t, td - .1, d), "DISHWASHER AT DENNY'S", '#ffd890', 330, 78);
}
// ---------------- the jet: proper side-view airliner ----------------
function jhJet(g, x, y, s, bank, t) {
  g.save(); g.translate(x, y); g.rotate(bank); g.scale(s, s);
  // contrails (behind, drawn first)
  for (const [oy, w] of [[84, 14], [40, 8]]) { const gr = g.createLinearGradient(-130, 0, -1500, 0); gr.addColorStop(0, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(-130, oy - w / 2); for (let i = 0; i <= 20; i++) g.lineTo(-130 - i * 70, oy - w / 2 - i * .6 + Math.sin(i * .9 + t * 3) * 3); for (let i = 20; i >= 0; i--) g.lineTo(-130 - i * 70, oy + w / 2 + i * .6 + Math.sin(i * .9 + t * 3) * 3); g.closePath(); g.fill(); }
  // far tailplane + far wing hint
  cel(g, poly([[-262, -8], [-205, -48], [-180, -44], [-222, -4]]), { base: '#c6cad2', shade: '#7a808c', light: [-.5, -.8], depth: 3, lw: 3 });
  // near wing (swept, seen from slightly below)
  cel(g, poly([[130, 24], [-20, 28], [-200, 128], [-160, 134], [-40, 90], [60, 40]]), { base: '#d4d8e0', shade: '#7e8492', light: [-.5, -.8], depth: 8, lw: 5 });
  line(g, [[110, 34], [-130, 122]], 'rgba(60,70,90,.35)', 3, 1, false); line(g, [[40, 34], [-150, 128]], 'rgba(60,70,90,.3)', 3, 1, false); cel(g, poly([[-176, 128], [-196, 160], [-186, 162], [-160, 134]]), { base: '#c43a2e', shade: '#6a1a12', light: [-.5, -.8], depth: 3, lw: 3 });
  // engine under wing: nacelle + intake ring + dark core
  cel(g, smooth([[-30, 70], [10, 62], [78, 66], [96, 86], [78, 108], [10, 112], [-30, 100]]), { base: '#e2e5ea', shade: '#868c9a', light: [-.5, -.8], depth: 8, lw: 5 }); fill(g, oval(92, 87, 13, 22), '#7e8492'); fill(g, oval(94, 87, 9, 17), '#14161c'); for (let i = 0; i < 6; i++) line(g, [[94, 87], [94 + Math.cos(t * 30 + i) * 3, 87 + Math.sin(t * 30 + i * 1.05) * 16]], '#5a6070', 2, 1, false);
  line(g, [[20, 40], [24, 66]], '#8a909c', 8, 1, false); fill(g, oval(-40, 88, 12, 12), 'rgba(255,200,120,.35)');
  // fuselage
  const fus = smooth([[-276, -30], [-196, -38], [96, -40], [186, -34], [250, -16], [286, 2], [264, 20], [196, 32], [96, 38], [-120, 36], [-206, 24], [-282, -6]], true, 1 / 6);
  cel(g, fus, { base: '#f2f4f8', shade: '#8c93a2', light: [-.5, -.8], depth: 14, lw: 6 });
  g.save(); g.clip(fus); fill(g, box(-300, 6, 620, 60), '#9aa2b4', .35); line(g, [[-300, 10], [300, 4]], '#2a5fc0', 12, 1, false); line(g, [[-300, 24], [300, 18]], '#9ad0ff', 4, 1, false); line(g, [[-8, -44], [-8, 44]], 'rgba(90,100,120,.35)', 2, 1, false); line(g, [[150, -44], [150, 44]], 'rgba(90,100,120,.35)', 2, 1, false); g.restore();
  for (let i = 0; i < 17; i++) fill(g, box(-176 + i * 21, -22, 11, 14, 4), '#1c2640'); for (const [wx, wy] of [[198, -24], [222, -22]]) fill(g, poly([[wx, wy], [wx + 20, wy + 2], [wx + 24, wy + 12], [wx + 2, wy + 12]]), '#14203a'); line(g, [[150, -34], [150, 30]], 'rgba(0,0,0,.18)', 2, 1, false); // door seam
  // vertical tail fin with livery
  cel(g, poly([[-282, -32], [-216, -176], [-164, -176], [-170, -38]]), { base: '#f2f4f8', shade: '#8c93a2', light: [-.5, -.8], depth: 8, lw: 5 }); cel(g, poly([[-262, -46], [-226, -150], [-186, -150], [-192, -46]]), { base: '#2a5fc0', shade: '#12306a', light: [-.5, -.8], depth: 4, lw: 3 }); fill(g, circle(-216, -108, 14), '#fff', .95); fill(g, circle(-216, -108, 8), '#2a5fc0');
  cel(g, poly([[-270, 0], [-196, -24], [-176, -16], [-230, 8]]), { base: '#e0e4ec', shade: '#7e8492', light: [-.5, -.8], depth: 4, lw: 4 });
  g.restore();
}
function jhFuji(g, x, base, s) { cel(g, poly([[x - 520 * s, base], [x - 80 * s, base - 380 * s], [x - 36 * s, base - 396 * s], [x + 36 * s, base - 396 * s], [x + 80 * s, base - 380 * s], [x + 520 * s, base]]), { base: '#5a6a9a', shade: '#2a345a', light: [-.5, -.8], depth: 10, lw: 4 }); fill(g, poly([[x - 128 * s, base - 300 * s], [x - 80 * s, base - 380 * s], [x - 36 * s, base - 396 * s], [x + 36 * s, base - 396 * s], [x + 80 * s, base - 380 * s], [x + 134 * s, base - 296 * s], [x + 70 * s, base - 320 * s], [x + 20 * s, base - 290 * s], [x - 30 * s, base - 322 * s], [x - 80 * s, base - 296 * s]]), '#f4f2f6'); }
function jhTower(g, x, base, s) { const h = 640 * s; for (let k = 0; k < 22; k++) { const u = k / 22, w = lerp(130, 8, Math.pow(u, .7)) * s, y = base - u * h, y2 = base - (k + 1) / 22 * h, w2 = lerp(130, 8, Math.pow((k + 1) / 22, .7)) * s; const col = k % 2 ? '#e8e8ee' : '#e0452a'; if (k < 14) { line(g, [[x - w, y], [x + w2, y2]], col, 5 * s, 1, false); line(g, [[x + w, y], [x - w2, y2]], col, 5 * s, 1, false); line(g, [[x - w, y], [x + w, y]], col, 4 * s, 1, false); } }
  line(g, [[x - 130 * s, base], [x - 36 * s, base - h * .62]], '#e0452a', 7 * s, 1, false); line(g, [[x + 130 * s, base], [x + 36 * s, base - h * .62]], '#e0452a', 7 * s, 1, false); cel(g, box(x - 52 * s, base - h * .64, 104 * s, 20 * s, 4), { base: '#e8e8ee', shade: '#8a8a96', light: [-.5, -.8], depth: 3, lw: 3 }); cel(g, box(x - 40 * s, base - h * .86, 80 * s, 16 * s, 4), { base: '#e0452a', shade: '#8a2a18', light: [-.5, -.8], depth: 3, lw: 3 }); line(g, [[x, base - h * .86], [x, base - h * 1.05]], '#e0452a', 5 * s, 1, false); fill(g, circle(x, base - h * 1.05, 6 * s), '#ff4a3a'); }
function jh_japan2(c, t, d, T) {
  const tf = T.at('flew'), tj = T.at('Japan'), p = ease(seg(t, tj - .1, d)), cam = bxCam(t, [[0, 520, 780, 1.1], [tj - .1, 540, 820, 1.05], [d, 620, 1130, .92]]);
  const px = lerp(540, 760, p), py = lerp(800, 1000, p), sc = lerp(1.35, .75, p), bank = lerp(-.04, .18, p) + Math.sin(t * 1.4) * .012;
  bxView(c, cam, g => {
    jhSkyBg(g, t, [[0, '#141c48'], [.45, '#b5586c'], [.85, '#ffc07a'], [1, '#ffe0a8']]); glow(g, 760, 1180, 800, '255,210,150', .6);
    for (const [spd, yy, a, sz] of [[14, 560, .35, 1.2], [26, 880, .5, 1.5], [46, 1120, .7, 2]]) for (let i = 0; i < 8; i++) { const cx = (((i * 420 - t * spd * 6) % 3000) + 3000) % 3000 - 700, cy = yy + hash(i + yy) * 140; fill(g, oval(cx, cy, 190 * sz / 1.5, 38 * sz / 1.5), 'rgba(255,240,235,' + a + ')'); fill(g, oval(cx + 90, cy - 22, 120 * sz / 1.5, 32 * sz / 1.5), 'rgba(255,240,235,' + a + ')'); }
    g.fillStyle = vgrad(g, 1400, 1900, [[0, '#2a3a6a'], [1, '#0c1226']]); g.fillRect(-1500, 1400, 4200, 700); line(g, [[-1500, 1400], [2700, 1400]], 'rgba(255,200,150,.5)', 4, 1, false);
    jhFuji(g, 330, 1400, 1.2);
    for (let i = 0; i < 46; i++) { const x = -300 + i * 52, h = 70 + hash(i * 1.7) * 260; fill(g, box(x, 1400 - h, 46, h), i % 2 ? '#1c2444' : '#161c38'); for (let r = 0; r < h / 28; r++) if (hash(i * 7 + r) > .45) fill(g, box(x + 8 + (r % 3) * 12, 1400 - h + 10 + r * 28, 6, 9), '#ffd890', .85); }
    jhTower(g, 820, 1400, 1.0);
    jhJet(g, px, py, sc, bank, t);
  });
  shade(c, .05); chip(c, bxWin(t, tf - .1, tj - .1), 'HE FLEW OUT', '#ffd890', 330, 110); chip(c, bxWin(t, tj - .1, d), 'TOKYO, JAPAN', '#ff9a9a', 330, 100);
}
// ---------------- meeting room, desk ----------------
function jhMeet(g, t, o = {}) {
  jhRoom(g, t, { wall: ['#6a6256', '#2e2a22'], floor: ['#3a2a1c', '#120c08'], plank: 220 });
  for (let i = 0; i < 6; i++) cel(g, box(-300 + i * 340, 560, 300, 640, 3), { base: '#6e6454', shade: '#3a342a', light: [-.5, -.8], depth: 4, lw: 3 });
  cel(g, box(260, 600, 560, 420, 6), { base: '#4a3a28', shade: '#1c140c', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(276, 616, 528, 388), '#a8d0f0'); // window to day
  for (let i = 0; i < 26; i++) { const x = 276 + i * 22, h = 50 + hash(i * 2.2) * 150; fill(g, box(x, 1004 - h, 20, h), i % 2 ? '#6a7a9a' : '#5a6a8a'); } line(g, [[540, 616], [540, 1004]], '#4a3a28', 8, 1, false); line(g, [[276, 810], [804, 810]], '#4a3a28', 8, 1, false); fill(g, box(276, 616, 528, 120), 'rgba(255,255,255,.2)');
}
function jhConfTable(g, x0, x1, base) { const top = base - 280; cel(g, box(x0, top, x1 - x0, 30, 4), { base: '#8a5a34', shade: '#3a2010', light: [-.5, -.8], depth: 8, lw: 5 }); cel(g, box(x0 + 14, top + 30, x1 - x0 - 28, 280 - 30 + 24, 3), { base: '#5a3a22', shade: '#220e06', light: [-.5, -.8], depth: 10, lw: 5 }); for (let k = 1; k < 4; k++) line(g, [[x0 + 14 + k * (x1 - x0 - 28) / 4, top + 44], [x0 + 14 + k * (x1 - x0 - 28) / 4, top + 290]], 'rgba(0,0,0,.25)', 3, 1, false); line(g, [[x0 + 6, top + 6], [x1 - 6, top + 6]], 'rgba(255,230,190,.35)', 3, 1, false); }
function jhChairBack(g, x, base) { cel(g, box(x - 70, base - 640, 140, 360, 24), { base: '#2a2432', shade: '#0c0a10', light: [-.5, -.8], depth: 8, lw: 5 }); line(g, [[x, base - 280], [x, base - 120]], '#14101a', 12, 1, false); line(g, [[x - 70, base - 100], [x + 70, base - 100]], '#14101a', 10, 1, false); }
function jhCup(g, x, y) { cel(g, box(x - 20, y - 36, 40, 36, 6), { base: '#f2eee2', shade: '#b4ae98', light: [-.5, -.8], depth: 3, lw: 3 }); line(g, [[x + 20, y - 28], [x + 34, y - 22], [x + 20, y - 10]], '#b4ae98', 4, 1, false); for (let i = 0; i < 3; i++) { const u = (performance.now() / 1000 * .4 + i / 3) % 1; fill(g, circle(x + Math.sin(u * 8 + i) * 6, y - 44 - u * 40, 6 + u * 8), '#fff', .4 * (1 - u)); } }
function jh_truth2(c, t, d, T) {
  const tt = T.at('truth'), ta = T.at('anyway'), tb = T.at('told'), base = BX_G + 20, ask = bxWin(t, ta - .2, d, .3, .1);
  const cam = bxCam(t, [[0, 760, 1180, 1.25], [tb + .3, 640, 1200, 1.3], [tt - .1, 420, 1200, 1.6], [ta - .2, 440, 1190, 1.8], [d, 560, 1170, 1.5]]);
  bxView(c, cam, g => { jhMeet(g, t);
    jhChairBack(g, 850, base); jhPer(g, 850, base - 30, .6, Object.assign(emo(sbP('sit', t, { ph: 4 }).pose, t > ta ? 'surprise' : 'neutral', t, .9), { handF: [-60, -250], handB: [40, -240] }), 'jhBoss', -1);
    jhConfTable(g, 430, 1170, base); for (const [dx, a] of [[560, .08], [610, -.05], [1000, .1]]) cel(g, box(dx, base - 296, 70, 16, 2), { base: '#f4f0e2', shade: '#c0b99c', light: [-.5, -.8], depth: 2, lw: 2 }); jhCup(g, 960, base - 280);
    cel(g, box(520, base - 300, 56, 26, 3), { base: '#2a7a3a', shade: '#0e3a18', light: [-.5, -.8], depth: 3, lw: 3 }); for (let i = 0; i < 4; i++) fill(g, box(528 + i * 12, base - 296, 6, 6), '#d8c060');
    jhPer(g, 250, base, .62, Object.assign(bxE('watch', t, t > ta ? 'determined' : 'strain', 1, { ph: 1 }), { handF: [140 + 50 * ask, -430 - 50 * ask], handB: [60, -300], lean: .04 }), 'jhMan', 1); });
  shade(c, .1); chip(c, bxWin(t, tt - .1, ta - .1), 'THE TRUTH', '#ffd890', 330, 130); chip(c, bxWin(t, ta - .1, d), 'PAY ME ANYWAY', '#ffd890', 330, 100);
}
function jh_check2(c, t, d, T) {
  const ti = T.at('invested'), tm = T.at('million'), ts = T.at('survive'), base = BX_G + 20, k = ease(seg(t, ti, tm + .4)), cx = lerp(900, 400, k);
  const cam = bxCam(t, [[0, 780, 1190, 1.4], [ti, 800, 1190, 1.6], [tm + .2, 640, 1190, 1.35], [ts - .2, 400, 1190, 1.6], [d, 380, 1180, 1.8]]);
  bxView(c, cam, g => { jhMeet(g, t);
    jhChairBack(g, 850, base); jhPer(g, 850, base - 30, .6, Object.assign(emo(sbP('sit', t, { ph: 4 }).pose, 'smile', t, 1), { handF: [-120 - 40 * k, -300], handB: [40, -240] }), 'jhBoss', -1);
    jhConfTable(g, 430, 1170, base); jhCup(g, 1030, base - 280);
    g.save(); g.translate(cx, base - 318); g.rotate(-.04); cel(g, box(-110, -44, 220, 88, 6), { base: '#f6f2e0', shade: '#c4bd9a', light: [-.5, -.8], depth: 4, lw: 4 }); line(g, [[-90, -12], [90, -12]], '#9a946e', 2, 1, false); line(g, [[-90, 22], [20, 22]], '#2a2a2a', 3, 1, false); bxText(g, '$5,000,000', 0, 6, 34, '#2a5a2a'); g.restore();
    jhPer(g, 250, base, .62, Object.assign(bxE('watch', t, t > ts ? 'relief' : (t > tm + .1 ? 'surprise' : 'strain'), 1, { ph: 1 }), { handF: [t > tm ? 180 : 100, t > tm ? -330 : -300], handB: [60, -300] }), 'jhMan', 1); });
  shade(c, .08); const v = Math.round(5000000 * ease(seg(t, ti, tm + .1))); chip(c, bxWin(t, ti - .1, d), '$' + v.toLocaleString('en-US'), '#9be07a', 330, 130);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,248,235,${.35 * Math.max(0, 1 - Math.abs(t - ts) / .25)})`; c.fillRect(0, 0, W, H); c.restore();
}
function jh_days2(c, t, d, T) {
  const tt = T.at('thirty'), base = BX_G + 20, glance = ease(seg(t, tt - .2, tt + .5)), top = base - 270, cnt = Math.max(1, 30 - Math.floor(seg(t, tt, d) * 29));
  const cam = bxCam(t, [[0, 420, 1190, 1.6], [tt - .2, 440, 1190, 1.6], [tt + .5, 740, 1050, 1.7], [d, 700, 1070, 1.55]]);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#5a5446', '#262218'], floor: ['#3a2a1c', '#120c08'] }); jhWindow(g, 180, 780, 260, 320, 1);
    cel(g, box(620, 600, 300, 380, 8), { base: '#f4f0e4', shade: '#bcb59c', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(620, 600, 300, 80), '#b8322a'); bxText(g, 'DAYS LEFT', 770, 650, 44, '#fff'); bxText(g, String(cnt), 770, 880, 200, '#2a1a10'); for (let i = 0; i < 12; i++) { const gx = 640 + (i % 4) * 66, gy = 930 + Math.floor(i / 4) * 0; } fill(g, circle(770, 614, 8), '#444');
    jhChairBack(g, 400, base + 10); jhPer(g, 400, base - 20, .62, Object.assign(emo(sbP('sit', t, { ph: 1 }).pose, 'strain', t, 1), { handF: [20, -520 + 30 * Math.sin(t * 2)], handB: [-30, -330], lean: .12 }), 'jhMan', 1);
    cel(g, box(150, top, 560, 28, 4), { base: '#8a5a34', shade: '#3a2010', light: [-.5, -.8], depth: 8, lw: 5 }); cel(g, box(170, top + 28, 520, 290, 4), { base: '#5a3a22', shade: '#220e06', light: [-.5, -.8], depth: 8, lw: 5 }); for (const y of [top + 90, top + 190]) { line(g, [[190, y], [670, y]], 'rgba(0,0,0,.4)', 3, 1, false); fill(g, box(410, y - 50, 40, 10), '#d8b050'); }
    for (let i = 0; i < 5; i++) cel(g, box(520 + (i % 2) * 8, top - 18 - i * 14, 110, 16, 2), { base: '#f4f0e2', shade: '#c0b99c', light: [-.5, -.8], depth: 2, lw: 2 }); cel(g, box(230, top - 40, 70, 40, 4), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 3 }); line(g, [[560, top], [560 + 20, top - 70]], '#5a5a60', 5, 1, false);
    glow(g, 560, top - 90, 260, '255,214,140', .35); });
  shade(c, .1); chip(c, bxWin(t, tt - .1, d), '30 DAYS FROM BANKRUPTCY', '#ff9070', 330, 82);
}
{
  SHOT_LIBRARY.jh_scars = { draw: null, cues: () => [] }; SHOT_LIBRARY.jh_surv = { draw: null, cues: () => [] };
  const old = SHOT_LIBRARY;
  for (const [nm, fn] of [['jh_dishes', jh_dishes2], ['jh_japan', jh_japan2], ['jh_truth', jh_truth2], ['jh_check', jh_check2], ['jh_days', jh_days2]]) old[nm].draw = fn;
  old.jh_dishes.cues = (T, d) => [['wash', 0, .06, 0, d], ['splash', .5, .1], ['clunk', 1.0, .1], ['splash', 1.6, .08], ['clunk', 2.2, .1]];
}
