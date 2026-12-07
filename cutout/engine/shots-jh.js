// JENSEN: shots. Scale book: 1 m = 294 px. adult s=.62 (1.75 m), roommate s=.66, teen s=.60, boy (9 y) s=.47. Subject centred, camera glides to what is named.
'use strict';
const jhBase = OUTFITS.pxD;
Object.assign(OUTFITS, {
  jhMan: Object.assign({}, jhBase, { style: 'suit', coat: ['#2e2e38', '#08080c'], shirtCol: '#111116', tie: null, legs: ['#22222a', '#0c0c10'], boot: ['#0c0c0e', '#020203'], cap: null, hair: ['#2a2a30', '#0c0c10'], skin: ['#dcae82', '#a07048'], glasses: true, beard: null, scarf: null }),
  jhKid: Object.assign({}, jhBase, { style: 'shirt', coat: ['#e6e2d4', '#a8a38c'], legs: ['#2c3450', '#10162a'], boot: ['#2a2018', '#100a06'], cap: null, hair: ['#0e0c0c', '#040404'], skin: ['#e2b684', '#a67e52'], glasses: false, beard: null, scarf: null }),
  jhTeen: Object.assign({}, jhBase, { style: 'shirt', coat: ['#e8e2d0', '#a8a088'], legs: ['#2a2a32', '#101016'], boot: ['#1a1410', '#0a0806'], cap: ['#f6f2e6', '#c8c2ac'], hair: ['#0e0c0c', '#040404'], skin: ['#e2b684', '#a67e52'], glasses: true, beard: null, scarf: null }),
  jhRoom: Object.assign({}, jhBase, { style: 'shirt', coat: ['#6a6e78', '#363a44'], legs: ['#2a2e3a', '#10121a'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#1a1410', '#08060a'], skin: ['#c8966a', '#8a5a3c'], glasses: false, beard: null, scarf: null }),
  jhBoss: Object.assign({}, jhBase, { style: 'suit', coat: ['#2c3446', '#10141e'], shirtCol: '#f2ede2', tie: '#8a2a2a', legs: ['#2c3446', '#10141e'], boot: ['#14100c', '#060404'], cap: null, hair: ['#9a9aa0', '#55555c'], skin: ['#e4b88a', '#a8805a'], glasses: true, beard: null, scarf: null }),
  jhPal: Object.assign({}, jhBase, { style: 'shirt', coat: ['#5a7a9a', '#2c425a'], legs: ['#3a3430', '#1a1614'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#3a2a1c', '#1a1008'], skin: ['#e8c09a', '#b0825c'], glasses: false, beard: null, scarf: null })
});
const jhPer = (g, x, y, s, pose, out, face) => { fill(g, oval(x, y + 6, 70 * s / .62, 10), 'rgba(0,0,0,.4)'); bxPer(g, x, y, s, pose, out, face); };
const jhGround = '#3a322c';
// ---- rooms (world coords, floor at BX_G) ----
function jhRoom(g, t, o = {}) {
  const wall = o.wall || ['#6a5a48', '#3a2e22'], fl = o.floor || ['#4a3a2a', '#1c140e'];
  g.fillStyle = vgrad(g, 600, BX_G, [[0, wall[0]], [1, wall[1]]]); g.fillRect(-900, 500, 3000, BX_G - 500);
  g.fillStyle = vgrad(g, BX_G, BX_G + 500, [[0, fl[0]], [1, fl[1]]]); g.fillRect(-900, BX_G, 3000, 600);
  for (let x = -900; x < 2100; x += o.plank || 140) line(g, [[x, BX_G], [x - 160, BX_G + 500]], 'rgba(0,0,0,.25)', 3, 1, false);
  line(g, [[-900, BX_G], [2100, BX_G]], 'rgba(0,0,0,.45)', 6, 1, false);
}
function jhWindow(g, x, y, w, h, night = 1) { cel(g, box(x - w / 2 - 14, y - 14, w + 28, h + 28, 4), { base: '#5a4630', shade: '#2a1e12', light: [-.5, -.8], depth: 6, lw: 5 }); fill(g, box(x - w / 2, y, w, h), night ? '#10182c' : '#a8c8e8'); line(g, [[x, y], [x, y + h]], '#2a1e12', 6, 1, false); line(g, [[x - w / 2, y + h / 2], [x + w / 2, y + h / 2]], '#2a1e12', 6, 1, false); if (night) for (let i = 0; i < 9; i++) fill(g, circle(x - w / 2 + 14 + hash(i) * (w - 28), y + 14 + hash(i + 3) * (h - 28), 2), '#e0e8ff', .7); }
function jhBars(g, x, y, w, h) { for (let k = 0; k <= 5; k++) line(g, [[x - w / 2 + k * w / 5, y], [x - w / 2 + k * w / 5, y + h]], '#1a1a20', 9, 1, false); line(g, [[x - w / 2, y + h * .5], [x + w / 2, y + h * .5]], '#1a1a20', 7, 1, false); }
function jhSchool(g, t, x, base, o = {}) { g.save(); g.translate(x, base); g.scale(1.5, 1.5); g.translate(-x, -base); jhSchool0(g, t, x, base, o); g.restore(); }
function jhSchool0(g, t, x, base, o = {}) { // stone school, 2 storeys; scaled 1.5x so the door is 2.1 m
  const bars = o.bars || 0, dark = o.dark || 0;
  cel(g, box(x - 450, base - 620, 900, 620, 6), { base: dark ? '#6a625a' : '#c8bca0', shade: '#6a5e4a', light: [-.5, -.8], depth: 12, lw: 6 });
  cel(g, poly([[x - 480, base - 620], [x, base - 820], [x + 480, base - 620]]), { base: '#6a4a3a', shade: '#32201a', light: [-.5, -.8], depth: 10, lw: 6 });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const wx = x - 330 + k * 220, wy = base - 560 + r * 250; if (k === 1 || k === 2) { if (r === 1) continue; } fill(g, box(wx - 50, wy, 100, 150), '#1c2438'); fill(g, box(wx - 50, wy, 100, 150), 'rgba(255,214,140,' + (.5 * (1 - bars)) + ')'); line(g, [[wx, wy], [wx, wy + 150]], '#3a2e22', 5, 1, false); if (bars > .02) { g.save(); g.globalAlpha = bars; for (let b = 0; b < 4; b++) line(g, [[wx - 38 + b * 25, wy - 4], [wx - 38 + b * 25, wy + 154]], '#0a0a0e', 8, 1, false); g.restore(); } }
  cel(g, box(x - 120, base - 360, 240, 360, 8), { base: '#4a3220', shade: '#1e1208', light: [-.5, -.8], depth: 10, lw: 6 }); line(g, [[x, base - 360], [x, base]], '#14100a', 6, 1, false); fill(g, circle(x - 24, base - 170, 9), '#d8b050'); fill(g, circle(x + 24, base - 170, 9), '#d8b050');
  for (let k = 0; k < 4; k++) cel(g, box(x - 170 + k * 112, base - 380, 26, 380, 4), { base: '#e8e0cc', shade: '#9a927c', light: [-.5, -.8], depth: 5, lw: 4 });
  const sw = o.sign || 'PREP', sa = 1 - (o.flip || 0); cel(g, box(x - 210, base - 480, 420, 70, 6), { base: dark ? '#2a1a14' : '#e8dcc0', shade: dark ? '#0a0504' : '#a89c80', light: [-.5, -.8], depth: 5, lw: 5 }); bxText(g, o.sign2 && (o.flip || 0) > .5 ? o.sign2 : sw, x, base - 428, 46, dark ? '#e8d0b0' : '#2a1a10');
  if (dark) { g.save(); g.fillStyle = 'rgba(20,14,26,' + (.45 * dark) + ')'; g.fillRect(x - 500, base - 830, 1000, 830); g.restore(); }
}
function jhBunk(g, x, base) { for (const [ox, oy] of [[0, 0], [0, -230]]) { cel(g, box(x + ox - 190, base + oy - 120, 380, 28, 4), { base: '#7a6a58', shade: '#3a3028', light: [-.5, -.8], depth: 5, lw: 4 }); fill(g, box(x + ox - 186, base + oy - 150, 372, 34), oy ? '#8a9ab0' : '#a09a8c'); } for (const px of [-190, 190]) line(g, [[x + px, base - 380], [x + px, base]], '#3a2c20', 12, 1, false); }
function jhToilets(g, x, base, t) { for (let k = 0; k < 3; k++) { const bx = x - 380 + k * 380; cel(g, box(bx - 130, base - 560, 260, 560, 4), { base: '#7a8a8a', shade: '#3a4646', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, box(bx - 150, base - 580, 40, 580, 4), { base: '#5a6a6a', shade: '#2a3636', light: [-.5, -.8], depth: 4, lw: 4 }); }
  jhToilet(g, x, base); }
function jhToilet(g, x, base, dirt) { cel(g, box(x - 60, base - 330, 120, 150, 10), { base: '#eeeee6', shade: '#aaa89c', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, smooth([[x - 80, base - 180], [x + 80, base - 180], [x + 90, base - 110], [x + 50, base - 40], [x - 50, base - 40], [x - 90, base - 110]]), { base: '#f6f6ee', shade: '#b4b2a4', light: [-.5, -.8], depth: 8, lw: 5 }); fill(g, oval(x, base - 172, 74, 16), '#6a8a8a'); }
function jhSink(g, x, base, t, stack) { cel(g, box(x - 260, base - 300, 520, 300, 8), { base: '#9aa4a8', shade: '#566064', light: [-.5, -.8], depth: 10, lw: 6 }); fill(g, box(x - 220, base - 290, 440, 36), '#aad8e8', .6); line(g, [[x + 120, base - 300], [x + 120, base - 420], [x + 60, base - 420]], '#6a7478', 12, 1, false); for (let i = 0; i < 6; i++) { const u = (t * .9 + i / 6) % 1; fill(g, circle(x - 80 + Math.sin(i * 7) * 120, base - 300 - u * 40, 12 + 8 * (1 - u)), '#fff', .7 * (1 - u)); }
  for (let i = 0; i < stack; i++) cel(g, oval(x - 360, base - 20 - i * 16, 100, 14), { base: '#f4f0e6', shade: '#bcb6a2', light: [-.5, -.8], depth: 3, lw: 3 }); }
function jhBooth(g, x, base, t) { cel(g, box(x - 480, base - 380, 960, 380, 20), { base: '#8a2a22', shade: '#3a0e0c', light: [-.5, -.8], depth: 12, lw: 6 }); cel(g, box(x - 360, base - 260, 720, 36, 6), { base: '#d8d2c0', shade: '#8a8474', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, box(x - 24, base - 224, 48, 224, 4), { base: '#7a7468', shade: '#3a362e', light: [-.5, -.8], depth: 4, lw: 4 });
  for (const cx of [-200, 0, 200]) { cel(g, box(x + cx - 28, base - 316, 56, 56, 6), { base: '#f2eee2', shade: '#b4ae98', light: [-.5, -.8], depth: 4, lw: 4 }); for (let i = 0; i < 3; i++) { const u = (((t * .5 + i / 3 + cx / 200) % 1) + 1) % 1; fill(g, circle(x + cx + Math.sin(u * 6 + i) * 8, base - 330 - u * 70, 8 + u * 12), '#fff', .5 * (1 - u)); } } }
function jhDiner(g, t, o = {}) { jhRoom(g, t, { wall: ['#c8b890', '#7a6a4c'], floor: ['#8a8a84', '#3a3a38'], plank: 120 }); for (let k = 0; k < 3; k++) jhWindow(g, -180 + k * 560, 760, 420, 380, 1); const a = .6 + .4 * Math.sin(t * 9) * (hash(Math.floor(t * 8)) > .2 ? 1 : .3); cel(g, box(80, 560, 920, 120, 14), { base: '#e8c030', shade: '#8a6a10', light: [-.5, -.8], depth: 8, lw: 6 }); bxText(g, "DENNY'S", 540, 650, 96, '#7a1a14'); glow(g, 540, 620, 600, '255,210,90', .35 * a); }
function jhSkyBg(g, t, hue) { g.fillStyle = vgrad(g, -800, BX_G, hue || [[0, '#1a2250'], [.6, '#b0586a'], [1, '#ffc080']]); g.fillRect(-1500, -1500, 4200, BX_G + 1500); }
function jhPlane(g, x, y, ang, s = 1) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); cel(g, smooth([[-200, 0], [-120, -30], [160, -24], [240, 0], [160, 26], [-120, 30]]), { base: '#e8e8ee', shade: '#9a9aa6', light: [-.5, -.8], depth: 8, lw: 5 }); cel(g, poly([[-40, 0], [60, -130], [100, -130], [40, 0]]), { base: '#c8c8d2', shade: '#7a7a86', light: [-.5, -.8], depth: 5, lw: 4 }); cel(g, poly([[-40, 0], [60, 130], [100, 130], [40, 0]]), { base: '#b8b8c4', shade: '#6a6a76', light: [-.5, -.8], depth: 5, lw: 4 }); cel(g, poly([[-190, -10], [-230, -90], [-170, -90], [-130, -10]]), { base: '#d8d8e2', shade: '#8a8a96', light: [-.5, -.8], depth: 4, lw: 4 }); for (let i = 0; i < 6; i++) fill(g, circle(-60 + i * 36, -6, 7), '#2a3a5a'); g.restore(); }
function jhChip(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); cel(g, box(-130, -130, 260, 260, 14), { base: o.dead ? '#3a3a40' : '#2a5a3a', shade: '#0e1e14', light: [-.5, -.8], depth: 10, lw: 7 }); for (let i = 0; i < 9; i++) { line(g, [[-170, -104 + i * 26], [-130, -104 + i * 26]], '#c8c8d0', 8, 1, false); line(g, [[130, -104 + i * 26], [170, -104 + i * 26]], '#c8c8d0', 8, 1, false); line(g, [[-104 + i * 26, -170], [-104 + i * 26, -130]], '#c8c8d0', 8, 1, false); line(g, [[-104 + i * 26, 130], [-104 + i * 26, 170]], '#c8c8d0', 8, 1, false); }
  cel(g, box(-70, -70, 140, 140, 8), { base: o.dead ? '#222226' : '#76c442', shade: o.dead ? '#0a0a0c' : '#3a7a1c', light: [-.5, -.8], depth: 6, lw: 5 }); for (let i = 0; i < 5; i++) { line(g, [[-50, -44 + i * 22], [50, -44 + i * 22]], 'rgba(0,0,0,.35)', 3, 1, false); }
  if (o.crack) { line(g, [[-20, -130], [10, -60], [-24, -10], [20, 50], [-6, 130]], '#0a0a0c', 6, 1, false); line(g, [[10, -60], [60, -40]], '#0a0a0c', 4, 1, false); } g.restore(); }
function jhTable(g, x, base) { cel(g, box(x - 560, base - 300, 1120, 40, 6), { base: '#5a3a24', shade: '#24140a', light: [-.5, -.8], depth: 10, lw: 6 }); for (const k of [-480, 480]) cel(g, box(x + k - 28, base - 262, 56, 262, 4), { base: '#4a2e1a', shade: '#1c1008', light: [-.5, -.8], depth: 4, lw: 4 }); }
function jhChair(g, x, base) { cel(g, box(x - 60, base - 230, 120, 26, 4), { base: '#2a2230', shade: '#0e0a12', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(x - 60, base - 460, 24, 230, 4), { base: '#2a2230', shade: '#0e0a12', light: [-.5, -.8], depth: 4, lw: 4 }); for (const k of [-50, 50]) line(g, [[x + k, base - 204], [x + k, base]], '#14101a', 9, 1, false); }
function jhRefl(g, x, y, w, h, a) { g.save(); g.globalAlpha = a; g.fillStyle = vgrad(g, y, y + h, [[0, 'rgba(255,255,255,.4)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(x, y, w, h); g.restore(); }
const jhC = (c, t, d, K) => bxCam(t, K);
// ---- BEAT hook ----
function jh_kid(c, t, d, T) { // kentucky: boy walks to the big school; camera descends from the roof to him
  const tk = T.at('Kentucky'), hx = lerp(120, 540, ease(seg(t, .2, d - .3))), cam = bxCam(t, [[0, 540, 760, .7], [tk + .2, 540, 1000, .9], [d, 540 + (hx - 540) * .5, 1260, 1.6]]);
  bxWorld(c, cam, t, { mode: 'dawn', noRow: true, lamps: false, mid: g => { jhSchool(g, t, 540, BX_G, { sign: 'BOYS PREP' }); bx_hillfence(g); jhPer(g, hx, BX_G + 40, .47, bxE('march', t, 'awe', .8, { wph: t * 1.2 }), 'jhKid', 1); cel(g, box(hx - 62, BX_G - 120, 48, 70, 6), { base: '#7a5a32', shade: '#3a2410', light: [-.5, -.8], depth: 4, lw: 4 }); } }); shade(c, .06);
  chip(c, bxWin(t, tk - .1, d), 'KENTUCKY', '#ffd890', 330, 120);
}
function bx_hillfence(g) { for (let x = -500; x < 1700; x += 90) { line(g, [[x, BX_G + 30], [x, BX_G - 70]], '#3a2a1c', 8, 1, false); } line(g, [[-500, BX_G - 40], [1700, BX_G - 40]], '#3a2a1c', 7, 1, false); }
function jh_fancy(c, t, d, T) { // the school turns into a reform school
  const tf = T.at('fancy'), tr = T.at('reform'), flip = ease(seg(t, tr - .1, tr + .5)), cam = bxCam(t, [[0, 540, 1280, 1.7], [tf, 540, 1250, 1.55], [tr - .3, 540, 1050, .95], [d, 540, 960, .8]]);
  bxWorld(c, cam, t, { mode: 'dusk', noRow: true, lamps: false, mid: g => { jhSchool(g, t, 540, BX_G, { sign: 'BOYS PREP', sign2: 'REFORM SCHOOL', flip, bars: flip, dark: flip }); jhPer(g, 540, BX_G + 50, .47, bxE('watch', t, flip > .4 ? 'fear' : 'awe', 1, { ph: 2 }), 'jhKid', 1); } }); shade(c, .08);
  chip(c, bxWin(t, tf - .1, tr - .1), 'FANCY?', '#ffd890', 330, 120); chip(c, bxWin(t, tr - .1, d), 'REFORM SCHOOL', '#ff8a70', 330, 100);
}
function jh_clean(c, t, d, T) { // toilets
  const tt = T.at('toilets'), cam = bxCam(t, [[0, 540, 1230, 1.1], [tt - .4, 540, 1330, 1.5], [d, 540, 1360, 1.8]]), b = Math.sin(t * 9);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#7a8a8a', '#3e4a4a'], floor: ['#5a6464', '#242c2c'], plank: 100 }); jhToilets(g, 540, BX_G, t);
    const pose = Object.assign(bxE('tired', t, 'strain', 1, { ph: 3 }), { handF: [120 + b * 26, -300 + Math.abs(b) * 12], lean: .3 }); jhPer(g, 330, BX_G + 30, .47, pose, 'jhKid', 1); line(g, [[330 + .47 * (120 + b * 26), BX_G + 30 + .47 * -300], [330 + .47 * (120 + b * 26) + 36, BX_G - 160]], '#8a6a3a', 6, 1, false); cel(g, oval(330 + .47 * (120 + b * 26) + 36, BX_G - 160, 28, 10), { base: '#c8b070', shade: '#6a5a2a', light: [-.5, -.8], depth: 3, lw: 3 });
    cel(g, box(190, BX_G - 80, 60, 80, 6), { base: '#4a7a9a', shade: '#1c3a50', light: [-.5, -.8], depth: 4, lw: 4 }); for (let i = 0; i < 6; i++) { const u = (t * .7 + i / 6) % 1; fill(g, circle(560 + Math.sin(i * 5) * 30, BX_G - 200 - u * 120, 10 + u * 16), '#bfe', .4 * (1 - u)); } });
  shade(c, .1); chip(c, bxWin(t, tt - .1, d), 'CLEANING TOILETS', '#ffd890', 330, 96);
}
// ---- BEAT setup ----
function jh_name(c, t, d, T) { // adult Jensen, centred on a dark stage with a soft glow
  const tn = T.at('Jensen'), u = ease(seg(t, 0, d)), cam = bxCam(t, [[0, 540, 1240, 1.6], [tn + .3, 540, 1230, 2.1], [d, 540, 1220, 2.4]]);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#16161e', '#06060a'], floor: ['#16161c', '#050508'], plank: 200 }); glow(g, 540, 1000, 700, '120,170,255', .22); glow(g, 540, 700, 500, '118,196,66', .12);
    jhPer(g, 540, BX_G, .62, Object.assign(bxE('watch', t, 'smile', 1, { ph: 1 }), { handF: [60, -420] }), 'jhMan', 1); });
  shade(c, .06); chip(c, bxWin(t, tn - .1, d), 'JENSEN HUANG', '#ffffff', 330, 130); const s = T.at('Huang'); if (t > s) fxSlam(c, 'JENSEN HUANG', 540, 520, t - s, 130, '#76c442');
}
function jh_room(c, t, d, T) { // dorm: big roommate; camera glides to his arm for the scars
  const tr = T.at('roommate'), ts = T.at('scars'), cam = bxCam(t, [[0, 540, 1250, 1.05], [tr, 600, 1250, 1.2], [ts - .3, 760, 1230, 1.5], [ts + .5, 800, 1270, 2.2], [d, 800, 1270, 2.3]]);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#7a6e5c', '#3a3226'], floor: ['#4a3a2a', '#1a120a'] }); jhWindow(g, 240, 760, 300, 300, 1); jhBars(g, 240, 760, 300, 300); jhBunk(g, 160, BX_G); glow(g, 760, 900, 520, '255,210,140', .18);
    jhPer(g, 380, BX_G + 20, .47, bxE('watch', t, 'fear', 1, { ph: 3 }), 'jhKid', 1);
    const rp = Object.assign(bxE('watch', t, 'neutral', .9, { ph: 6 }), { handF: [-60, -430], lean: -.03 }); jhPer(g, 800, BX_G + 30, .66, rp, 'jhRoom', -1);
    const sc = bxWin(t, ts - .1, d, .25, .1); g.save(); g.globalAlpha = sc; for (const [x0, y0, x1, y1] of [[744, 1180, 790, 1226], [748, 1204, 800, 1214], [730, 1226, 774, 1244]]) line(g, [[x0, y0], [x1, y1]], '#f0d0c0', 6, 1, false); g.restore(); });
  shade(c, .1); chip(c, bxWin(t, ts - .1, d), 'KNIFE SCARS', '#ff9070', 330, 110);
}
function jh_dishes(c, t, d, T) {
  const td = T.at('dishes'), cam = bxCam(t, [[0, 520, 1220, 1.2], [td, 540, 1260, 1.5], [d, 560, 1260, 1.7]]), b = Math.sin(t * 7);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#c8c4b0', '#8a8670'], floor: ['#7a7a74', '#2c2c2a'], plank: 90 }); for (let k = 0; k < 6; k++) fill(g, box(-120 + k * 220, 700, 110, 110), '#d8d4c0', .6);
    jhSink(g, 540, BX_G, t, 5); const pose = Object.assign(bxE('tired', t, 'strain', .8, { ph: 3 }), { handF: [100 + b * 20, -290], handB: [70, -280], lean: .22 }); jhPer(g, 450, BX_G + 20, .6, pose, 'jhTeen', 1); });
  shade(c, .06); chip(c, bxWin(t, td - .1, d), "DENNY'S", '#ffd890', 330, 130);
}
function jh_booth(c, t, d, T) { // denny's booth; three founders; camera pushes to the middle
  const tb = T.at('booth'), tn = T.at('Nvidia'), cam = bxCam(t, [[0, 400, 1200, 1.0], [tb, 540, 1230, 1.15], [tn, 540, 1180, 1.5], [d, 540, 1160, 1.6]]);
  bxView(c, cam, g => { jhDiner(g, t); jhBooth(g, 540, BX_G + 80, t);
    const fa = (ph) => Object.assign(emo(sbP('sit', t, { ph }).pose, 'smile', t, .8), { handF: [140, -330 + Math.sin(t * 3 + ph) * 12] });
    jhPer(g, 330, BX_G - 20, .62, fa(1), 'bxFriend', 1); jhPer(g, 540, BX_G - 20, .62, fa(2), 'jhMan', 1); jhPer(g, 750, BX_G - 20, .62, fa(3), 'bxSmith', -1); cel(g, box(60, BX_G - 160, 960, 180, 16), { base: '#9a2e26', shade: '#3a0e0c', light: [-.5, -.8], depth: 10, lw: 6 });
    const hk = bxWin(t, tn - .1, d); g.save(); g.globalAlpha = hk; glow(g, 540, 800, 420, '118,196,66', .5); g.restore(); });
  shade(c, .08); chip(c, bxWin(t, T.at('San') - .1, tn - .2), 'SAN JOSE', '#ffd890', 330, 110); chip(c, bxWin(t, tn - .1, d), 'NVIDIA', '#76c442', 330, 150);
}
// ---- BEAT escalation ----
function jh_days(c, t, d, T) { // thirty days: calendar flips, boss at desk
  const tt = T.at('thirty'), n = Math.max(0, Math.round(lerp(0, 30, 1 - ease(seg(t, tt - .2, d)))));
  const cam = bxCam(t, [[0, 460, 1230, 1.5], [tt, 560, 1180, 1.35], [d, 560, 1150, 1.3]]);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#4a4438', '#201c14'], floor: ['#3a2a1c', '#140e08'] }); jhWindow(g, 260, 780, 300, 300, 1);
    cel(g, box(660, 620, 300, 320, 10), { base: '#f2eee2', shade: '#b4ae98', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(660, 620, 300, 74), '#b8322a'); bxText(g, 'DAYS LEFT', 810, 674, 44, '#fff'); bxText(g, String(Math.max(1, 30 - Math.floor(seg(t, tt, d) * 29))), 810, 880, 190, '#2a1a10');
    cel(g, box(80, BX_G - 280, 460, 30, 5), { base: '#5a3a24', shade: '#24140a', light: [-.5, -.8], depth: 8, lw: 5 }); jhPer(g, 330, BX_G, .62, Object.assign(bxE('watch', t, 'strain', 1, { ph: 1 }), { handF: [70, -520] }), 'jhMan', 1); for (let k = 0; k < 4; k++) cel(g, box(110 + k * 90, BX_G - 330, 60, 50, 4), { base: '#e8e0cc', shade: '#9a927c', light: [-.5, -.8], depth: 3, lw: 3 }); });
  shade(c, .1); chip(c, bxWin(t, tt - .1, d), '30 DAYS FROM BANKRUPTCY', '#ff9070', 330, 82);
}
function jh_chip(c, t, d, T) { // the chip that would not work
  const tc = T.at('chip'), tw = T.at('work'), cam = bxCam(t, [[0, 540, 1150, 1.1], [tc, 540, 1200, 1.9], [tw - .2, 540, 1200, 2.3], [d, 540, 1210, 2.0]]), dead = seg(t, tw - .2, tw + .4);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#16201c', '#060a08'], floor: ['#10181a', '#040608'] }); glow(g, 540, 1200, 500 * (1 - .6 * dead), '118,196,66', .45 * (1 - dead)); jhChip(g, 540, 1200, 1.0, t, { dead: dead > .5, crack: dead > .5 });
    if (dead > .3) for (let i = 0; i < 8; i++) { const u = ((t - tw) * 1.1 + i / 8) % 1; fill(g, circle(540 + Math.sin(i * 3) * 80, 1100 - u * 400, 20 + u * 60), '#5a5a62', .5 * (1 - u)); } });
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,255,255,${.5 * Math.max(0, 1 - Math.abs(t - tw) / .1)})`; c.fillRect(0, 0, W, H); c.restore();
  shade(c, .1); chip(c, bxWin(t, tc - .1, tw - .2), "SEGA'S CONSOLE CHIP", '#ffd890', 330, 84); chip(c, bxWin(t, tw - .1, d), 'IT WOULD NOT WORK', '#ff8a70', 330, 96);
}
function jh_japan(c, t, d, T) { // flew to Japan
  const tf = T.at('flew'), tj = T.at('Japan'), p = ease(seg(t, .2, d - .1)), px = lerp(120, 940, p), py = lerp(1000, 760, p) - Math.sin(p * Math.PI) * 60, cam = bxCam(t, [[0, 400, 1000, 1.1], [tj, 640, 900, 1.2], [d, 780, 850, 1.3]]);
  bxView(c, cam, g => { jhSkyBg(g, t); glow(g, 860, 1180, 900, '255,200,140', .5); for (let i = 0; i < 7; i++) { const cx = ((i * 380 + t * 24) % 2400) - 600, cy = 500 + hash(i) * 700; fill(g, oval(cx, cy, 150, 36), 'rgba(255,255,255,.5)'); fill(g, oval(cx + 70, cy - 16, 100, 30), 'rgba(255,255,255,.5)'); }
    g.fillStyle = vgrad(g, 1240, 1900, [[0, '#1a2a4a'], [1, '#0a1020']]); g.fillRect(-1500, 1240, 4200, 700); g.save(); g.globalAlpha = .9; for (let i = 0; i < 36; i++) { const x = 700 + hash(i) * 700, h = 60 + hash(i + 3) * 200; fill(g, box(x, 1240 - h, 40, h), '#1a2036'); if (hash(i + 5) > .5) fill(g, box(x + 10, 1240 - h + 14, 8, 10), '#ffd890'); } g.restore();
    line(g, [[120, 1000], [px - 200, py]], 'rgba(255,255,255,.35)', 6, 1, false); jhPlane(g, px, py, lerp(-.12, .06, p), 1.2); });
  shade(c, .06); chip(c, bxWin(t, tf - .1, tj - .1), 'HE FLEW OUT', '#ffd890', 330, 110); chip(c, bxWin(t, tj - .1, d), 'JAPAN', '#ff9a9a', 330, 150);
}
function jh_truth(c, t, d, T) { // the meeting: Jensen stands, boss seated; camera glides between them
  const tt = T.at('truth'), ta = T.at('anyway'), cam = bxCam(t, [[0, 780, 1240, 1.2], [tt - .3, 700, 1240, 1.3], [tt + .2, 380, 1240, 1.7], [ta - .2, 380, 1230, 1.85], [d, 440, 1220, 1.6]]);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#5a5448', '#2a261e'], floor: ['#2a2218', '#0e0a06'], plank: 200 }); jhWindow(g, 540, 700, 420, 340, 0); jhTable(g, 780, BX_G + 20); jhChair(g, 920, BX_G + 24);
    jhPer(g, 920, BX_G + 24, .6, Object.assign(bxE('watch', t, t > ta ? 'surprise' : 'neutral', .9, { ph: 4 }), { handF: [60, -300], lean: .02 }), 'jhBoss', -1);
    const ask = bxWin(t, ta - .2, d, .3, .1); jhPer(g, 330, BX_G + 20, .62, Object.assign(bxE('watch', t, t > ta ? 'determined' : 'strain', 1, { ph: 1 }), { handF: [100 + 40 * ask, -440 - 40 * ask] }), 'jhMan', 1);
    cel(g, box(560, BX_G - 336, 80, 56, 4), { base: '#e8e0cc', shade: '#9a927c', light: [-.5, -.8], depth: 3, lw: 3 }); });
  shade(c, .1); chip(c, bxWin(t, tt - .1, ta - .1), 'THE TRUTH', '#ffd890', 330, 130); chip(c, bxWin(t, ta - .1, d), 'PAY ME ANYWAY', '#ffd890', 330, 100);
}
// ---- BEAT tense ----
function jh_fear(c, t, d, T) {
  const td = T.at('die'), u = ease(seg(t, 0, d));
  bxBack(c, t, 'dark'); sbCU(c, t, { x: 540, y: lerp(900, 880, u), s: lerp(3.1, 3.7, u), mode: 'arms', outfit: 'jhMan', face: 1, emo: t > td - .3 ? 'fear' : 'strain', k: 1, tilt: Math.sin(t * 20) * .004 * u, po: { ph: 2 }, fx: p => { p.head.sweat = 1; } });
  c.save(); c.fillStyle = `rgba(0,0,0,${.5 * ease(seg(t, td - .1, d))})`; c.fillRect(0, 0, W, H); c.restore(); shade(c, .12); chip(c, bxWin(t, T.at('expected') - .1, d), 'HE EXPECTED IT TO END', '#ff9070', 330, 84);
}
// ---- BEAT reveal ----
function jh_check(c, t, d, T) { // boss agrees; five million counts up
  const ti = T.at('invested'), tm = T.at('million'), cam = bxCam(t, [[0, 700, 1230, 1.4], [ti, 800, 1240, 1.6], [tm, 700, 1230, 1.5], [d, 400, 1230, 1.7]]), k = ease(seg(t, ti, tm + .3));
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#5a5448', '#2a261e'], floor: ['#2a2218', '#0e0a06'], plank: 200 }); jhTable(g, 780, BX_G + 20); jhChair(g, 920, BX_G + 24);
    jhPer(g, 920, BX_G + 24, .6, Object.assign(bxE('watch', t, 'smile', 1, { ph: 4 }), { handF: [-80 - 70 * k, -300] }), 'jhBoss', -1);
    cel(g, box(520 + 120 * (1 - k), BX_G - 346, 200, 84, 6), { base: '#f6f2e0', shade: '#c4bd9a', light: [-.5, -.8], depth: 5, lw: 4 }); bxText(g, '$5,000,000', 620 + 120 * (1 - k), BX_G - 286, 38, '#2a5a2a');
    jhPer(g, 330, BX_G + 20, .62, Object.assign(bxE('watch', t, t > tm + .1 ? 'relief' : 'surprise', 1, { ph: 1 }), { handF: [70, -300] }), 'jhMan', 1); });
  shade(c, .08); const v = Math.round(5000000 * ease(seg(t, ti, tm + .1))); chip(c, bxWin(t, ti - .1, d), '$' + v.toLocaleString('en-US'), '#9be07a', 330, 130);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,248,235,${.35 * Math.max(0, 1 - Math.abs(t - T.at('survive')) / .25)})`; c.fillRect(0, 0, W, H); c.restore();
}
// ---- BEAT end ----
function jh_city(c, t, d, T) { // trillions: nighttime city, light rays, giant counter
  const tt = T.at('trillions'), u = ease(seg(t, 0, d)), cam = bxCam(t, [[0, 540, 1400, 1.2], [tt, 540, 1200, 1.0], [d, 540, 1050, .85]]);
  bxWorld(c, cam, t, { mode: 'night', noRow: true, lampX: [100, 1000], mid: g => { for (let i = 0; i < 12; i++) { const x = -300 + i * 160, h = 380 + hash(i) * 520 + 320 * ease(seg(t, tt - .5 + i * .05, tt + 1.4)); fill(g, box(x, BX_G - h, 130, h), '#10182c'); for (let r = 0; r < h / 50; r++) if (hash(i * 9 + r) > .4) fill(g, box(x + 16 + (r % 3) * 36, BX_G - h + 20 + r * 50, 14, 20), '#ffd890', .8); } cel(g, box(380, BX_G - 90, 320, 90, 8), { base: '#16161c', shade: '#06060a', light: [-.5, -.8], depth: 6, lw: 5 }); } }); shade(c, .06);
  c.save(); fxRays(c, t, 540, -80, .35); c.restore(); chip(c, bxWin(t, tt - .2, d), 'TRILLIONS', '#76c442', 330, 150); if (t > tt) fxSlam(c, 'WORTH TRILLIONS', 540, 560, t - tt, 96, '#76c442');
}
function jh_stage(c, t, d, T) { // black leather jacket walks onto the stage
  const ts = T.at('stage'), tj = T.at('jacket'), hx = lerp(260, 540, ease(seg(t, .1, ts + .6))), cam = bxCam(t, [[0, 540, 1290, 1.4], [ts, 540, 1250, 1.7], [tj - .2, 540, 1210, 1.9], [d, 540, 1200, 2.05]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 300, 1900, [[0, '#06060a'], [1, '#10141c']]); g.fillRect(-900, 300, 3000, 1900);
    cel(g, box(70, 640, 940, 520, 14), { base: '#0a1a10', shade: '#020a04', light: [-.5, -.8], depth: 10, lw: 6 }); fill(g, box(90, 660, 900, 480), '#0e2a16'); glow(g, 540, 900, 700, '118,196,66', .55); bxText(g, 'NVIDIA', 540, 940, 150, '#76c442'); line(g, [[200, 1040], [880, 1040]], '#76c442', 5, .6, false);
    cel(g, box(-900, BX_G, 3000, 40, 4), { base: '#1c1c24', shade: '#08080c', light: [-.5, -.8], depth: 4, lw: 4 }); for (let i = 0; i < 26; i++) { const x = -300 + i * 70, y = BX_G + 90 + (i % 3) * 22; fill(g, oval(x, y, 38, 56), '#06060a'); fill(g, circle(x, y - 70, 24), '#06060a'); }
    const cone = g.createLinearGradient(540, 200, 540, BX_G); cone.addColorStop(0, 'rgba(255,250,235,.38)'); cone.addColorStop(1, 'rgba(255,250,235,.05)'); g.fillStyle = cone; g.beginPath(); g.moveTo(480, 200); g.lineTo(600, 200); g.lineTo(820, BX_G); g.lineTo(260, BX_G); g.fill();
    jhPer(g, hx, BX_G, .62, Object.assign(bxE('march', t, 'smile', 1, { wph: t * 1.3 }), t > ts + .8 ? { handF: [90, -460] } : {}), 'jhMan', 1); });
  shade(c, .05); chip(c, bxWin(t, tj - .1, d), 'THE SAME BLACK LEATHER JACKET', '#ffffff', 330, 74);
}
function jh_final(c, t, d, T) { // close on a calm face, end card
  const u = ease(seg(t, 0, d)), tf = T.at('saved');
  bxBack(c, t, 'lamp'); sbCU(c, t, { x: 540, y: lerp(900, 840, u), s: lerp(3.0, 2.6, u), mode: 'arms', outfit: 'jhMan', face: 1, emo: 'smile', k: 1, po: { ph: 3 } }); fxRays(c, t, 800, -80, .3); shade(c, .06);
  c.save(); const q = ease(seg(t, tf - .3, tf + .6)); c.fillStyle = vgrad(c, 1100, 1920, [[0, 'rgba(10,10,14,0)'], [.5, `rgba(10,10,14,${.75 * q})`], [1, `rgba(10,10,14,${.75 * q})`]]); c.fillRect(0, 1100, W, 820); c.restore(); endCard(c, t, d, T);
}
{
  const amb = (d, g = .08) => ['wash', 0, g, 0, d], hrt = (d, g = .1) => ['heart', 0, g, 0, d], S = (draw, cues) => ({ draw, cues });
  Object.assign(SHOT_LIBRARY, {
    jh_kid: S(jh_kid, (T, d) => [amb(d, .08), ['step', .4, .1], ['step', .85, .1], ['step', 1.3, .1], ['birds', 0, .04, 0, d]]),
    jh_fancy: S(jh_fancy, (T, d) => [amb(d, .08), ['shimmer', T.at('fancy'), .1], ['thunder', T.at('reform'), .24], ['hit', T.at('reform'), .2]]),
    jh_clean: S(jh_clean, (T, d) => [amb(d, .06), ['scratch', .2, .1, 0, d - .3], ['drip', .6, .08], ['splash', T.at('toilets'), .1]]),
    jh_name: S(jh_name, (T, d) => [amb(d, .08), ['rise', 0, .06, 0, d], ['hit', T.at('Huang'), .22]]),
    jh_room: S(jh_room, (T, d) => [amb(d, .06), hrt(d, .12), ['hit', T.at('scars'), .16]]),
    jh_dishes: S(jh_dishes, (T, d) => [amb(d, .06), ['splash', .3, .1], ['clunk', .8, .1], ['splash', 1.4, .08], ['clunk', 1.9, .1], ['drip', 2.2, .06]]),
    jh_booth: S(jh_booth, (T, d) => [amb(d, .07), ['clunk', .6, .08], ['shimmer', T.at('Nvidia'), .16], ['hit', T.at('Nvidia'), .2]]),
    jh_days: S(jh_days, (T, d) => [amb(d, .06), hrt(d, .12), ['rise', 0, .06, 0, d], ['hit', T.at('thirty'), .2]]),
    jh_chip: S(jh_chip, (T, d) => [amb(d, .06), ['crackle', T.at('work') - .2, .1, 0, 1], ['crash', T.at('work'), .3], ['hit', T.at('work'), .2]]),
    jh_japan: S(jh_japan, (T, d) => [amb(d, .07), ['whoosh', .1, .12], ['rise', 0, .06, 0, d]]),
    jh_truth: S(jh_truth, (T, d) => [amb(d, .06), hrt(d, .14), ['clunk', T.at('anyway'), .12]]),
    jh_fear: S(jh_fear, (T, d) => [amb(d, .05), hrt(d, .2), ['rise', 0, .08, 0, d]]),
    jh_check: S(jh_check, (T, d) => [amb(d, .08), ['clunk', T.at('invested'), .14], ['shimmer', T.at('survive'), .16]]),
    jh_city: S(jh_city, (T, d) => [amb(d, .09), ['rise', 0, .08, 0, d], ['hit', T.at('trillions'), .24], ['thunder', T.at('trillions'), .14]]),
    jh_stage: S(jh_stage, (T, d) => [amb(d, .08), ['step', .4, .1], ['step', .9, .1], ['step', 1.4, .1], ['shimmer', T.at('jacket'), .12]]),
    jh_final: S(jh_final, (T, d) => [amb(d, .1), ['rise', 0, .08, 0, d], ['shimmer', T.at('saved'), .16], ['birds', 0, .04, 0, d]])
  });
  SHOT_LIBRARY.jh_final.endCard = true;
}
