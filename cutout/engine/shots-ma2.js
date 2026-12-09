// THE TERMINAL: setup + escalation shots.
'use strict';
const maWin = (t, a, b) => bxWin(t, a, b, .2);
function ma_name(c, t, d, T) { // Mehran Nasseri, refugee from Iran
  const cam = bxCam(t, [[0, 540, 1200, 1.3], [d, 560, 1170, 1.8]]);
  maHall(c, cam, t, g => { maBench(g, 900, BX_G); cel(g, box(260, BX_G - 190, 130, 190, 14), { base: '#3a5a8a', shade: '#16284a', light: [-.5, -.8], depth: 6, lw: 5 }); line(g, [[300, BX_G - 190], [300, BX_G - 214], [350, BX_G - 214], [350, BX_G - 190]], '#1a2a4a', 6, 1, false);
    maPer(g, 540, BX_G + 30, .6, Object.assign(bxE('watch', t, 'worry', .8, { ph: 2 }), { handF: [80, -300], handB: [30, -290] }), 'maM', 1); });
  shade(c, .06); const dk = Math.max(0, Math.min(1, (d - t) / .3)); mgStamp(c, Math.min(1, seg(t, .2, .8)) * dk, 0, 'Iran', 'Refugee');
  const s = T.at('Nasseri') - .2; mgLower(c, Math.min(1, seg(t, s, s + .6)) * dk, 'Mehran Nasseri', 'Refugee from Iran', 380);
}
function ma_train(c, t, d, T) { // reportedly stolen at a train station
  const ts = T.at('stolen'), cam = bxCam(t, [[0, 560, 1180, 1.25], [ts - .5, 640, 1190, 1.3], [ts + .5, 900, 1200, 1.25], [ts + 1.3, 620, 1190, 1.35], [d, 580, 1190, 1.5]]);
  const grab = t > ts, tx = grab ? lerp(760, 1800, ease(seg(t, ts, ts + 1.3))) : lerp(1500, 760, ease(seg(t, ts - 1.3, ts - .02)));
  jhFar(c, cam, g => { g.fillStyle = vgrad(g, -400, BX_G, [[0, '#1c2438'], [.6, '#5a6a8a'], [1, '#c8b8a8']]); g.fillRect(-1800, -800, 4800, BX_G + 800); for (let i = 0; i < 12; i++) { fill(g, box(-1600 + i * 300, 700 - hash(i) * 400, 200, 800), 'rgba(30,36,56,.8)'); for (let k = 0; k < 6; k++) fill(g, box(-1580 + i * 300 + (k % 2) * 90, 740 - hash(i) * 400 + Math.floor(k / 2) * 100, 40, 50), hash(i * 7 + k) > .5 ? 'rgba(255,220,140,.7)' : 'rgba(255,255,255,.1)'); } });
  jhMid(c, cam, g => { cel(g, box(-1600, 560, 3600, 760, 20), { base: '#2a5fc0', shade: '#10286a', light: [-.5, -.8], depth: 16, lw: 8 }); fill(g, box(-1600, 800, 3600, 70), '#e8ecf4'); for (let i = 0; i < 12; i++) { cel(g, box(-1500 + i * 300, 640, 200, 220, 18), { base: '#bcd4ea', shade: '#4a6a8a', light: [-.5, -.8], depth: 5, lw: 5 }); if (i % 3 !== 1) { fill(g, oval(-1400 + i * 300, 800, 26, 40), 'rgba(24,28,40,.55)'); fill(g, circle(-1400 + i * 300, 740, 18), 'rgba(24,28,40,.55)'); } }
    fill(g, box(-1600, BX_G - 20, 3600, 560), '#8e8f98'); fill(g, box(-1600, BX_G - 22, 3600, 14), '#e8c84a'); for (let i = 0; i < 20; i++) line(g, [[-1600 + i * 190, BX_G], [-1640 + i * 190, BX_G + 520]], 'rgba(0,0,0,.1)', 3, 1, false);
    maPer(g, 560, BX_G + 50, .6, Object.assign(grab ? bxE('watch', t, 'shock', 1, { ph: 3 }) : bxE('watch', t, 'worry', .8, { ph: 3 }), grab ? { handF: [150, -560], handB: [120, -520], lean: -.08 } : { handF: [130, -330], handB: [30, -290] }), 'maM', 1);
    maPer(g, tx, BX_G + 70, .62, Object.assign(bxE('march', t, 'determined', .9, { wph: t * 4 }), { handF: [100, -330] }), 'maT', grab ? 1 : -1);
    const fx = grab ? tx + 50 : 560 + .6 * 130, fy = grab ? BX_G + 70 - 180 : BX_G + 50 - .6 * 330; cel(g, box(fx - 30, fy - 22, 60, 44, 4), { base: '#2a6ac8', shade: '#0e2c70', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, box(fx - 22, fy - 12, 44, 6), '#f4f4ee'); });
  shade(c, .08); chip(c, maWin(t, ts - .1, d), 'PAPERS STOLEN', '#ff9a80', 330, 104); mgStamp(c, Math.min(1, seg(t, .2, .8)) * Math.max(0, Math.min(1, (d - t) / .3)), 0, 'Paris', 'Train station · 1988');
}
function ma_denied(c, t, d, T) { // no papers, no entry
  const tw = T.at('Without'), cam = bxCam(t, [[0, 600, 1180, 1.25], [d, 640, 1170, 1.45]]);
  const slams = [tw + .35, tw + 1.2, tw + 2.0], cur = slams.filter(s => t > s).length, press = slams.some(s => t > s - .12 && t < s + .08);
  maHall(c, cam, t, g => { cel(g, box(560, BX_G - 330, 720, 330, 10), { base: '#6a707c', shade: '#2a303c', light: [-.5, -.8], depth: 10, lw: 7 }); cel(g, box(540, BX_G - 350, 760, 28, 8), { base: '#aab0ba', shade: '#5a606c', light: [-.5, -.8], depth: 5, lw: 5 }); fill(g, box(600, BX_G - 860, 620, 500), 'rgba(190,220,240,.15)'); line(g, [[600, BX_G - 860], [600, BX_G - 350]], '#8a909c', 8, 1, false); line(g, [[1220, BX_G - 860], [1220, BX_G - 350]], '#8a909c', 8, 1, false);
    cel(g, box(760, BX_G - 372, 180, 30, 4), { base: '#f2eedc', shade: '#aaa48a', light: [-.5, -.8], depth: 3, lw: 3 }); for (let i = 0; i < cur; i++) fill(g, box(790 + i * 10, BX_G - 366 - (i % 2) * 2, 80, 12), 'rgba(200,30,30,.8)');
    maPer(g, 980, BX_G + 20, .64, Object.assign(bxE('watch', t, 'neutral', .8, { ph: 4 }), { handF: [100 - (press ? 0 : 30), press ? -330 : -480] }), 'maP', -1); cel(g, box(1050, BX_G - 460, 60, 60, 8), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 4 });
    maPer(g, 380, BX_G + 30, .6, Object.assign(bxE('watch', t, cur > 1 ? 'sad' : 'worry', 1, { ph: 1 }), { handF: [110, -330], lean: .06 }), 'maM', 1); }, { board: false, crowdNear: 2 });
  shade(c, .06); slams.forEach((s, i) => fxSlam(c, 'DENIED', 540, 330 + (i - 1) * 6, t - s, 110, '#ff4a3a')); chip(c, maWin(t, tw - .1, tw + .3), 'NO PAPERS', '#ffd890', 330, 100);
}
function ma_nowhere(c, t, d, T) { // France could not send him anywhere: every road crossed out
  const tf = T.at('France'), cam = bxCam(t, [[0, 540, 1180, 1.2], [d, 540, 1160, 1.5]]);
  jhFar(c, cam, g => { g.fillStyle = vgrad(g, -400, BX_G, [[0, '#2a3454'], [.6, '#8a7a8a'], [1, '#d8b898']]); g.fillRect(-1800, -800, 4800, BX_G + 800); glow(g, 540, BX_G - 120, 700, '255,200,150', .4); });
  jhMid(c, cam, g => { fill(g, box(-1800, BX_G, 4800, 600), '#5a5a64'); line(g, [[-1800, BX_G + 140], [2800, BX_G + 140]], 'rgba(255,230,140,.7)', 10, 1, false);
    line(g, [[540, BX_G], [540, 700]], '#8a909c', 16, 1, false); const arrow = (x, y, dir, lab, k) => { cel(g, poly([[x - dir * 150, y - 46], [x + dir * 90, y - 46], [x + dir * 150, y], [x + dir * 90, y + 46], [x - dir * 150, y + 46]]), { base: '#e8ecf4', shade: '#7a8294', light: [-.5, -.8], depth: 4, lw: 4 }); bxText(g, lab, x - dir * 20, y + 16, 44, '#1a2030'); const a = ease(seg(t, tf + .1 + k * .35, tf + .45 + k * .35)); g.save(); g.globalAlpha = a; line(g, [[x - 120, y - 40], [x + 120, y + 40]], '#e0301e', 14, 1, false); line(g, [[x - 120, y + 40], [x + 120, y - 40]], '#e0301e', 14, 1, false); g.restore(); };
    arrow(540, 780, 1, 'ENGLAND', 0); arrow(540, 900, -1, 'IRAN', 1); arrow(540, 1020, 1, 'EUROPE', 2); arrow(540, 1140, -1, 'FRANCE', 3);
    maPer(g, 280, BX_G + 40, .6, Object.assign(bxE('watch', t, 'worry', 1, { ph: 1 }), { handF: [60, -300], handB: [20, -290] }), 'maM', 1); cel(g, box(380, BX_G - 130, 100, 130, 12), { base: '#3a5a8a', shade: '#16284a', light: [-.5, -.8], depth: 6, lw: 5 });
    maPer(g, 860, BX_G + 40, .64, Object.assign(bxE('watch', t, 'neutral', .9, { ph: 3 }), { handF: [120, -340 + Math.sin(t * 4) * 10], handB: [100, -330] }), 'maP', -1); });
  shade(c, .06); chip(c, maWin(t, tf, d), 'NOWHERE TO GO', '#ff9a80', 330, 100);
}
function ma_settle(c, t, d, T) { // so he stayed: he puts the suitcase down and sits
  const u = ease(seg(t, .3, d - .3)), x = lerp(260, 540, u), cam = bxCam(t, [[0, 440, 1180, 1.2], [d, 560, 1200, 1.45]]), sit = t > d * .6;
  maHall(c, cam, t, g => { maBoxes(g, 200, BX_G); maBench(g, 540, BX_G); maCart(g, 800, BX_G);
    if (sit) maMeh(g, t, 540, BX_G, 'relief'); else maPer(g, x, BX_G + 30, .6, Object.assign(bxE('march', t, 'neutral', .8, { wph: t * 1.5 }), { handF: [80, -270], handB: [40, -260] }), 'maM', 1); });
  shade(c, .06); chip(c, maWin(t, .4, d), 'HE STAYED', '#ffd890', 330, 120);
}
function ma_sleep(c, t, d, T) { // slept on a red bench in Terminal One, boxes around him
  const cam = bxCam(t, [[0, 700, 1100, 1.2], [d, 580, 1250, 1.7]]);
  maHall(c, cam, t, g => { maBoxes(g, 160, BX_G); maBoxes(g, 820, BX_G); maBench(g, 540, BX_G);
    g.save(); g.translate(740, BX_G - 190); g.rotate(-1.5708); maPer(g, 0, 0, .6, Object.assign(bxE('watch', t, 'relief', .3, { ph: 1 }), { handF: [40, -250], handB: [10, -240] }), 'maM', -1); g.restore(); cel(g, box(420, BX_G - 268, 260, 78, 22), { base: '#5a6a8a', shade: '#262e48', light: [-.5, -.8], depth: 6, lw: 5 }); // blanket/coat
    for (let i = 0; i < 3; i++) { const u = (((t * .4 + i / 3) % 1) + 1) % 1; g.save(); g.globalAlpha = Math.sin(u * 3.14) * .9; bxText(g, 'Z', 380 - u * 50, BX_G - 400 - u * 210, 70 + u * 40, '#cfe0ff'); g.restore(); } }, { night: 1, board: false, crowdNear: 2, crowdFar: 3 });
  shade(c, .06); const dk = Math.max(0, Math.min(1, (d - t) / .3)); mgStamp(c, Math.min(1, seg(t, .2, .8)) * dk, 0, 'Terminal 1', 'The red bench'); chip(c, maWin(t, .3, d), 'RED BENCH', '#ff9a80', 330, 120);
}
function ma_wash(c, t, d, T) { // showered in the staff facilities
  const cam = bxCam(t, [[0, 640, 1180, 1.3], [d, 700, 1150, 1.8]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 300, BX_G, [[0, '#cfe0e4'], [1, '#8aa4ac']]); g.fillRect(-900, 300, 3000, BX_G - 300); for (let y = 400; y < BX_G; y += 110) line(g, [[-900, y], [2100, y]], 'rgba(40,70,80,.18)', 3, 1, false); for (let x = -800; x < 2100; x += 110) line(g, [[x, 300], [x, BX_G]], 'rgba(40,70,80,.18)', 3, 1, false); fill(g, box(-900, BX_G, 3000, 600), '#6a7a80');
    cel(g, box(640, 760, 400, 330, 20), { base: '#e8f0f4', shade: '#7a96a0', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(662, 782, 356, 286), vgrad(g, 782, 1068, [[0, '#dff0f6'], [1, '#9ec0cc']])); cel(g, box(620, 1250, 440, 56, 18), { base: '#f4f6f8', shade: '#9aaab0', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, box(650, 1306, 380, 194, 6), { base: '#cfd8dc', shade: '#6a7c84', light: [-.5, -.8], depth: 6, lw: 5 }); line(g, [[850, 1250], [850, 1190], [900, 1190]], '#8a959c', 14, 1, false);
    for (let i = 0; i < 18; i++) { const u = (((t * 1.6 + i / 18) % 1) + 1) % 1; fill(g, oval(902, 1196 + u * 56, 4, 9), 'rgba(160,210,240,.85)'); }
    for (let i = 0; i < 8; i++) { const u = (((t * .5 + i / 8) % 1) + 1) % 1; fill(g, circle(850 + Math.sin(i * 2 + t) * 40, 1180 - u * 280, 20 + u * 50), 'rgba(255,255,255,' + .2 * (1 - u) + ')'); }
    maPer(g, 700, BX_G + 30, .6, Object.assign(bxE('watch', t, 'relief', .9, { ph: 2 }), { handF: [210, -290 + Math.sin(t * 5) * 14], handB: [150, -300], lean: .12 }), 'maM', 1); cel(g, box(560, 1050, 38, 200, 6), { base: '#f2f2ea', shade: '#aaa896', light: [-.5, -.8], depth: 4, lw: 4 }); });
  shade(c, .06); chip(c, maWin(t, .2, d), 'STAFF SHOWERS', '#cfe8ff', 330, 100);
}
function ma_study(c, t, d, T) { // economics books, then the diary
  const td = T.at('diary'), cam = bxCam(t, [[0, 540, 1190, 1.5], [td - .3, 540, 1190, 1.6], [td + .3, 600, 1210, 2.2], [d, 600, 1220, 2.3]]);
  maHall(c, cam, t, g => { maBench(g, 540, BX_G); maBoxes(g, 160, BX_G); const book = (x, y, w, h, c1, c2) => { cel(g, box(x, y - h, w, h, 3), { base: c1, shade: c2, light: [-.5, -.8], depth: 3, lw: 3 }); fill(g, box(x + 6, y - h + 8, w - 12, 8), 'rgba(255,255,255,.35)'); };
    book(760, BX_G, 160, 38, '#2a5a9a', '#10284a'); book(766, BX_G - 38, 150, 34, '#9a2a2a', '#480e0e'); book(770, BX_G - 72, 140, 30, '#2a7a4a', '#0e3a22'); bxText(g, 'ECONOMICS', 840, BX_G - 82, 20, '#f4f0e0');
    const wr = t > td; maMeh(g, t, 540, BX_G, wr ? 'neutral' : 'awe', { hf: wr ? [190 + Math.sin(t * 7) * 10, -270 + Math.sin(t * 5) * 4] : [180, -400] });
    cel(g, box(wr ? 600 : 650, wr ? BX_G - 350 : BX_G - 470, 120, 90, 4), { base: wr ? '#f4ecd0' : '#2a5a9a', shade: wr ? '#a8a080' : '#10284a', light: [-.5, -.8], depth: 3, lw: 3 }); });
  shade(c, .06); chip(c, maWin(t, .2, td - .1), 'ECONOMICS', '#ffd890', 330, 110); chip(c, maWin(t, td, d), 'THE DIARY', '#ffd890', 330, 110);
}
function ma_lord(c, t, d, T) { // the staff called him Lord Alfred
  const tl = T.at('Lord'), u = ease(seg(t, .1, 1.5)), cam = bxCam(t, [[0, 600, 1190, 1.35], [d, 600, 1190, 1.6]]), sx = lerp(1250, 840, u);
  maHall(c, cam, t, g => { maBench(g, 540, BX_G); maBoxes(g, 160, BX_G); maMeh(g, t, 540, BX_G, 'smile', { hf: [150, -330] });
    maPer(g, sx, BX_G + 30, .62, Object.assign(bxE(u < 1 ? 'march' : 'watch', t, 'smile', .9, { wph: t * 1.5, ph: 2 }), { handF: [130, -360] }), 'maS', -1); cel(g, box(sx - 120, BX_G + 30 - 224, 52, 52, 5), { base: '#f2f0e8', shade: '#a8a490', light: [-.5, -.8], depth: 3, lw: 3 }); fill(g, box(sx - 112, BX_G + 30 - 214, 36, 8), '#7a3a22'); });
  shade(c, .06); fxSlam(c, 'LORD ALFRED', 540, 330, t - tl, 96, '#ffd890');
}
function ma_stare(c, t, d, T) { // travellers stop to stare
  const cam = bxCam(t, [[0, 520, 1200, 1.3], [d, 600, 1200, 1.6]]);
  maHall(c, cam, t, g => { maBench(g, 840, BX_G); maMeh(g, t, 840, BX_G, 'neutral', { hf: [120, -360], face: -1 });
    for (let i = 0; i < 4; i++) { const x = 180 + i * 140, e = ['surprise', 'worry', 'surprise', 'awe'][i]; maPer(g, x, BX_G + 40 + (i % 2) * 22, .6, Object.assign(bxE('watch', t, e, .9, { ph: i }), i % 2 ? { handF: [140, -480] } : { handF: [120, -340] }), 'maW', 1); }
    cel(g, box(560, BX_G - 400, 40, 30, 6), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 3, lw: 3 }); const fl = Math.max(0, Math.sin(t * 6)); glow(g, 580, BX_G - 386, 80 * fl, '255,255,255', .7 * fl); }, { crowdNear: 2 });
  shade(c, .06); chip(c, maWin(t, .2, d), 'TRAVELLERS STARED', '#ffd890', 330, 90);
}
function ma_years(c, t, d, T) { // and the years went by: time-lapse
  const u = seg(t, .1, d - .2), yr = Math.round(1988 + 18 * ease(u)), ph = (u * 18) % 1, night = .5 - .5 * Math.cos(ph * 6.2832), cam = bxCam(t, [[0, 540, 1190, 1.3], [d, 540, 1190, 1.7]]);
  maHall(c, cam, t * 6, g => { maBench(g, 540, BX_G); maBoxes(g, 160, BX_G); maCart(g, 800, BX_G); maMeh(g, t, 540, BX_G, 'neutral', { hf: [150, -330] }); }, { night: night > .5 ? 1 : 0, crowdNear: 6, crowdFar: 14 });
  c.save(); c.fillStyle = `rgba(6,10,36,${.5 * night})`; c.fillRect(0, 0, W, H); c.restore(); shade(c, .06);
  c.save(); c.textAlign = 'center'; c.font = '190px Anton'; c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 24; c.fillText(String(yr), 540, 420); c.restore();
}
SHOT_LIBRARY.ma_hall = { draw: ma_hall, cues: (T, d) => [['wash', 0, .1, 0, d], ['birds', 0, .02, 0, d], ['rise', 0, .06, 0, d], ['hit', T.at('eighteen') + .3, .14]] };
Object.assign(SHOT_LIBRARY, {
  ma_pass: { draw: ma_pass, cues: (T, d) => [['wash', 0, .08, 0, d], ['step', T.at('worker') + .2, .1], ['step', T.at('worker') + .7, .1], ['step', T.at('traveller') + .2, .1], ['step', T.at('traveller') + .7, .1]] },
  ma_door: { draw: ma_door, cues: (T, d) => [['wash', 0, .08, 0, d], ['clunk', .3, .1], ['heart', 0, .12, 0, d]] },
  ma_name: { draw: ma_name, cues: (T, d) => [['wash', 0, .08, 0, d], ['hit', .6, .1]] },
  ma_train: { draw: ma_train, cues: (T, d) => [['wash', 0, .06, 0, d], ['whoosh', T.at('stolen') - .2, .16], ['hit', T.at('stolen'), .2]] },
  ma_denied: { draw: ma_denied, cues: (T, d) => [['wash', 0, .06, 0, d], ['thud', T.at('Without') + .35, .3], ['thud', T.at('Without') + 1.2, .3], ['thud', T.at('Without') + 2.0, .34]] },
  ma_nowhere: { draw: ma_nowhere, cues: (T, d) => [['wash', 0, .06, 0, d], ['hit', T.at('France') + .1, .16], ['hit', T.at('France') + .45, .16], ['hit', T.at('France') + .8, .16], ['hit', T.at('France') + 1.15, .16]] },
  ma_settle: { draw: ma_settle, cues: (T, d) => [['wash', 0, .08, 0, d], ['step', .5, .1], ['clunk', d * .55, .12]] },
  ma_sleep: { draw: ma_sleep, cues: (T, d) => [['wash', 0, .08, 0, d], ['crackle', 0, .02, 0, d], ['rise', 0, .06, 0, d]] },
  ma_wash: { draw: ma_wash, cues: (T, d) => [['pour', 0, .16, 0, d], ['splash', .6, .1]] },
  ma_study: { draw: ma_study, cues: (T, d) => [['wash', 0, .08, 0, d], ['scratch', T.at('diary'), .1, 0, 1.8]] },
  ma_lord: { draw: ma_lord, cues: (T, d) => [['wash', 0, .08, 0, d], ['step', .3, .1], ['hit', T.at('Lord'), .2]] },
  ma_stare: { draw: ma_stare, cues: (T, d) => [['wash', 0, .08, 0, d], ['shimmer', .6, .1], ['shimmer', 1.6, .1]] },
  ma_years: { draw: ma_years, cues: (T, d) => [['whoosh', 0, .1], ['rise', 0, .16, 0, d], ['shimmer', d - .5, .14]] }
});
