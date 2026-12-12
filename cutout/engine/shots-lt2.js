// LETTERS FROM A DEAD SON: shots part 2.
'use strict';
function ltHouse(g, t, mode, o = {}) { ltSky(g, mode, t); ltGround(g, mode); ltCottage(g, 0, t, Object.assign({ mode }, o)); }
function ltSeasonBox(g, x, y, w, h, u) { // a window onto the years: spring -> summer -> autumn -> winter
  const S = [['#9ac8f0', '#7ab058'], ['#4a8ad0', '#4a9a38'], ['#e8b890', '#c8883a'], ['#c8d0dc', '#e8eef4']], k = Math.floor(u * 4) % 4, f = u * 4 % 1, A = S[k], B = S[(k + 1) % 4]; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const mix = (a, b, q) => { const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], q))).join(',')})`; };
  fill(g, box(x, y, w, h * .62), mix(A[0], B[0], f)); fill(g, box(x, y + h * .62, w, h * .38), mix(A[1], B[1], f)); for (let i = 0; i < 14; i++) { const px = x + hash(i) * w, py = y + ((hash(i + 5) * h + u * 4000 * (1 + hash(i))) % h); fill(g, circle(px, py, k === 3 ? 4 : 5), k === 2 ? '#c8602a' : k === 3 ? '#fff' : 'rgba(255,255,255,0)'); } g.restore(); }
function ltFrame(g, x, y, w, h) { cel(g, box(x - 14, y - 14, w + 28, h + 28, 6), { base: '#f2ece0', shade: '#a89c84', light: [-.5, -.8], depth: 8, lw: 7 }); }
function lt_cheer(c, t, d, T) { // 'Cheerful. Warm.': the lines of the letter
  const cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 960, 1.2]]), n = Math.min(5, t * 2.2);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#3a2a1c'], [1, '#1c120a']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 900, 780, '255,206,130', .4);
    ltPaper(g, 540, 960, 700, 900, -.02, { lines: ['Dear Mum,', '', 'All is well. The food is grand,', 'the lads are great company.', 'I am warm and I am safe.', '', 'Do not worry about me.', 'Love always, Thomas'], n: n * 1.6, fs: 42 });
    const sm = ease(seg(t, 1.0, 1.5)); if (sm > 0) { g.save(); g.globalAlpha = sm; g.translate(760, 1280); fill(g, circle(0, 0, 44), '#f0c040'); fill(g, circle(-14, -10, 5), '#2a1a0a'); fill(g, circle(14, -10, 5), '#2a1a0a'); g.strokeStyle = '#2a1a0a'; g.lineWidth = 5; g.beginPath(); g.arc(0, 4, 22, .2, Math.PI - .2); g.stroke(); g.restore(); } });
  shade(c, .06); chip(c, ltWin(t, .2, d), 'CHEERFUL. WARM.', '#ffd890', 330, 96);
}
function lt_flower(c, t, d, T) { // a pressed flower folded inside, sealed
  const cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 990, 1.12]]), a = ease(seg(t, .15, .8)), fold = ease(seg(t, .9, 1.6)), env = ease(seg(t, 1.4, 2.0));
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#3a2a1c'], [1, '#1c120a']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 960, 700, '255,206,130', .4);
    g.save(); g.globalAlpha = 1 - env; g.translate(540, 960); g.scale(1, lerp(1, .5, fold)); ltPaper(g, 0, 0, 640, 760, 0, { lines: ['Thomas'], n: 1, fs: 44 }); g.restore();
    g.save(); g.globalAlpha = a * (1 - env); ltFlower(g, 540, lerp(700, 940, a), lerp(1.5, 1.2, fold), lerp(-.2, .1, a)); g.restore();
    if (env > 0) { g.save(); g.globalAlpha = env; ltEnvelope(g, 540, 960, lerp(1.4, 1.7, env), 0, { lines: ['Mrs. Agnes Hale', 'Rose Cottage'] }); g.restore(); } });
  shade(c, .06); chip(c, ltWin(t, .2, d), 'A PRESSED FLOWER', '#ffb0d0', 330, 96);
}
function ltBunting(g, x0, x1, y, t) { for (let i = 0; i < 12; i++) { const x = lerp(x0, x1, i / 12), sag = Math.sin(i / 12 * Math.PI) * 60; fill(g, poly([[x, y + sag], [x + 40, y + sag + (Math.sin(t * 3 + i) * 4)], [x + 20, y + sag + 52]]), ['#c8202a', '#f4f0e6', '#2a4a9a'][i % 3]); } line(g, (() => { const a = []; for (let i = 0; i <= 12; i++) a.push([lerp(x0, x1, i / 12), y + Math.sin(i / 12 * Math.PI) * 60]); return a; })(), '#2a2a30', 4, 1, false); }
function lt_peace(c, t, d, T) { // the war ended: bells, bunting, the village cheers
  const cam = bxCam(t, [[0, 700, 1200, .95], [d, 560, 1250, 1.2]]);
  bxView(c, cam, g => { ltSky(g, 'day', t); ltGround(g, 'day'); ltPostOutside(g, 200, t, { lit: true }); ltBunting(g, -300, 1300, ltFL - 900, t); cel(g, box(1260, ltFL - 900, 120, 900, 4), { base: '#cdbf9a', shade: '#6a5a3a', light: [-.5, -.8], depth: 6, lw: 5 });
    [[380, 'ltM', 0], [560, 'ltW', 1], [740, 'ltA1', 2], [920, 'ltH1', 3], [1100, 'ltSol', 4]].forEach(([x, o, i]) => glPer(g, x, ltFL + 40 + (i % 2) * 14, ltS, Object.assign(bxE('watch', t, 'joy', .95, { ph: i, wph: t * 2 + i }), { handF: [50, -560 - Math.sin(t * 6 + i) * 40], handB: [-20, -540 + Math.sin(t * 6 + i) * 30] }), o, i % 2 ? -1 : 1));
    for (let i = 0; i < 24; i++) { const px = (hash(i) * 1600 + t * 30 * (hash(i + 2) - .3)) % 1600, py = ((hash(i + 1) * 900 + t * 120) % 900) + 200; fill(g, box(px, py, 10, 6), ['#c8202a', '#f4f0e6', '#2a4a9a', '#f0c040'][i % 4]); } });
  shade(c, .04); const th = T.at('ended'); fxSlam(c, 'PEACE', 540, 330, t - th, 140, '#ffd890');
}
function lt_return(c, t, d, T) { // other sons came home
  const cam = bxCam(t, [[0, 900, 1220, 1.0], [d, 640, 1230, 1.1]]);
  bxView(c, cam, g => { ltSky(g, 'day', t); ltGround(g, 'day'); fill(g, box(-900, ltFL - 60, 2800, 60), '#8a8478'); cel(g, box(-900, ltFL - 420, 700, 380, 4), { base: '#7a4a3a', shade: '#2a1410', light: [-.5, -.8], depth: 8, lw: 6 }); cel(g, box(-600, ltFL - 480, 1500, 40, 4), { base: '#3a3a44', shade: '#14141a', light: [-.5, -.8], depth: 6, lw: 5 }); for (const px of [-500, 100, 700]) line(g, [[px, ltFL - 440], [px, ltFL - 60]], '#3a3a44', 14, 1, false); g.save(); g.font = '60px Anton'; g.fillStyle = '#f4ecd6'; g.textAlign = 'center'; fill(g, box(250, ltFL - 640, 400, 110), '#1c2a3a'); g.fillStyle = '#ffd890'; g.fillText('WELCOME HOME', 450, ltFL - 563); g.restore(); line(g, [[250, ltFL - 530], [250, ltFL - 480]], '#3a3a44', 6, 1, false); line(g, [[650, ltFL - 530], [650, ltFL - 480]], '#3a3a44', 6, 1, false);
    const u = ease(seg(t, .2, d - .3)); [[0, 'ltSol', 'ltW'], [1, 'ltSol', 'ltA2'], [2, 'ltSol', 'ltM']].forEach(([i, s, w]) => { const wx = 320 + i * 330, sx = lerp(wx + 700, wx + 80, u); glPer(g, wx, ltFL - 20, ltS, Object.assign(bxE('watch', t, 'joy', .95, { ph: i, wph: t * 2 }), { handF: [70, -420], handB: [40, -410] }), w, 1); glPer(g, sx, ltFL - 20, ltS, Object.assign(bxE('march', t, 'joy', .95, { ph: i + 1, wph: t * 2 + i }), { handF: [70, -330], handB: [40, -320] }), s, -1); cel(g, box(sx + 40, ltFL - 150, 90, 130, 14), { base: '#5a5a3a', shade: '#22221a', light: [-.5, -.8], depth: 5, lw: 4 }); }); });
  shade(c, .04); chip(c, ltWin(t, .15, d), 'OTHER SONS CAME HOME', '#9be07a', 330, 74);
}
function lt_wait(c, t, d, T) { // Agnes keeps her porch light on and watches the road
  const cam = bxCam(t, [[0, 1160, 1250, 1.2], [d, 1330, 1290, 1.8]]);
  bxView(c, cam, g => { ltHouse(g, t, 'dusk', { light: true }); glSit(g, t, 1330, ltFL - 40, ltS, 'ltA2', 1, { h: 200, back: 360, d: 210, arm: true, col: ['#7a5a38', '#2a1a0c'], emo: 'sad', k: .7, ph: 1, hf: [110, -318], hb: [96, -304] }); cel(g, box(1330 + 80, ltFL - 40 - 190, 20, 20, 6), { base: '#f4f0e6', shade: '#c8bfa8', depth: 3, lw: 3 }); });
  shade(c, .06); chip(c, ltWin(t, .25, d), 'PORCH LIGHT ON', '#ffd890', 330, 96);
}
function lt_months(c, t, d, T) { // Harold writes, year after year; the window cycles the seasons
  const u = ease(seg(t, 0, d)), yr = Math.round(lerp(1946, 1985, u)), old = u > .5, cam = bxCam(t, [[0, 640, 1250, 1.5], [d, 640, 1260, 1.7]]);
  bxView(c, cam, g => { ltPostIn(g, t, { dim: true }); cel(g, box(1180, ltFL - 920, 300, 400, 6), { base: '#f2ece0', shade: '#a89c84', light: [-.5, -.8], depth: 7, lw: 7 }); ltSeasonBox(g, 1196, ltFL - 904, 268, 368, u * 3.3); line(g, [[1330, ltFL - 904], [1330, ltFL - 536]], '#f2ece0', 8, 1, false);
    const DT = ltFL - 230; cel(g, box(600, DT, 560, 30, 5), { base: '#8a6a44', shade: '#3a2410', light: [-.5, -.8], depth: 6, lw: 6 }); for (const lx of [630, 1130]) line(g, [[lx, DT + 30], [lx, ltFL]], '#5a3e24', 16, 1, false); glow(g, 1008, DT - 150, 420, '255,205,130', .4); cel(g, poly([[950, DT - 130], [1064, DT - 130], [1090, DT - 190], [924, DT - 190]]), { base: '#2a4a3a', shade: '#0e1e16', light: [-.5, -.8], depth: 4, lw: 4 });
    glSit(g, t, 400, ltFL, ltS, old ? 'ltH2' : 'ltH1', 1, { h: 215, back: 360, d: 210, col: ['#7a5a38', '#2a1a0c'], emo: old ? 'sad' : 'worry', ph: 1, k: .8, hf: [200, -392 + Math.sin(t * 8) * 5], hb: [180, -380], lean: .14 + .1 * u });
    const k = Math.floor(u * 14); for (let i = 0; i < k; i++) ltEnvelope(g, 780 + (i % 4) * 24, DT - 26 - Math.floor(i / 4) * 16, .22, (hash(i) - .5) * .5, { lines: [] }); });
  shade(c, .08); chip(c, ltWin(t, .1, d), 'YEAR ' + yr, '#ffd890', 330, 120);
}
function lt_heavy(c, t, d, T) { // each lie heavier than the last: the postal scale tips under the letters
  const th = T.at('heavier'), tip = lerp(-.05, .24, ease(seg(t, .2, d - .1))), cam = bxCam(t, [[0, 540, 960, 1.0], [d, 540, 980, 1.08]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#2a2018'], [1, '#14100c']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 900, 760, '255,200,120', .3); g.save(); g.translate(540, 1500); g.scale(3.2, 3.2); ltScale(g, 0, 0, t, tip); g.restore();
    const lp = Math.sin(tip) * 130 * 3.2; for (let i = 0; i < 9; i++) ltEnvelope(g, 540 + 130 * 3.2 * Math.cos(tip) + (i % 3 - 1) * 70, 1500 - 150 * 3.2 + Math.sin(tip) * 130 * 3.2 + 110 - Math.floor(i / 3) * 40, .32, (hash(i) - .5) * .7, { lines: [] }); fill(g, oval(540 - 130 * 3.2 * Math.cos(tip), 1500 - 150 * 3.2 - Math.sin(tip) * 130 * 3.2 + 250, 90, 10), 'rgba(0,0,0,0)'); });
  shade(c, .08); fxSlam(c, 'HEAVIER', 540, 330, t - th, 120, '#ff9a8a'); chip(c, ltWin(t, .1, d), 'EACH LIE', '#ffd890', 520, 70);
}
function ltBedroom(g, t, o = {}) { const FL = ltFL; g.fillStyle = vgrad(g, 200, FL, [[0, '#2a2a3a'], [1, '#1a1a26']]); g.fillRect(-900, 200, 3000, FL - 200); g.fillStyle = vgrad(g, FL, FL + 500, [[0, '#4a3420'], [1, '#2a1c10']]); g.fillRect(-900, FL, 3000, 600); for (let i = 0; i < 40; i++) line(g, [[-900 + i * 80, 200], [-900 + i * 80, FL]], 'rgba(255,255,255,.03)', 3, 1, false);
  cel(g, box(1200, FL - 780, 320, 460, 8), { base: '#f2ece0', shade: '#a89c84', light: [-.5, -.8], depth: 8, lw: 7 }); fill(g, box(1226, FL - 754, 268, 408), '#070a18'); const on = o.porch !== false; fill(g, circle(1330, FL - 560, on ? 16 : 10), on ? '#ffd890' : '#2a2a34'); if (on) glow(g, 1330, FL - 560, 220, '255,205,130', .6); line(g, [[1360, FL - 754], [1360, FL - 346]], '#f2ece0', 8, 1, false);
  cel(g, box(-60, FL - 360, 150, 360, 6), { base: '#6a4a2c', shade: '#241608', light: [-.5, -.8], depth: 8, lw: 6 }); const lo = o.lamp !== false; cel(g, poly([[-10, FL - 520], [60, FL - 520], [90, FL - 440], [-40, FL - 440]]), { base: lo ? '#f0d890' : '#8a8268', shade: '#a89050', light: [-.5, -.8], depth: 4, lw: 4 }); if (lo) glow(g, 25, FL - 470, 460, '255,205,130', .55); cel(g, box(-6, FL - 440, 62, 80, 4), { base: '#c8a040', shade: '#6a4a10', light: [-.5, -.8], depth: 3, lw: 3 }); }
function lt_died(c, t, d, T) { // when Agnes died: the bedside lamp and the porch light go out
  const td = T.at('died'), off = ease(seg(t, td - .05, td + .25)), cam = bxCam(t, [[0, 600, 1260, 1.4], [d, 520, 1280, 1.7]]);
  bxView(c, cam, g => { ltBedroom(g, t, { lamp: off < .5, porch: off < .5 }); const top = bedDraw(g, 240, ltFL, ltS, 1500); pillowDraw(g, 240 + 500 * ltS - 3, top, ltS, 200); const hx = 240 + 500 * ltS + 290 * ltS; glLie(g, t, hx, top, ltS, 'ltA3', 1, { emo: off > .5 ? 'neutral' : 'sad', k: .5, ph: 2, hf: [30, -300], hb: [18, -280] }); blanketDraw(g, hx - 90, hx + 480, top, ltS, ['#9a6a8a', '#4a2a4a'], 108); fill(g, box(-900, 200, 3000, 1500), `rgba(4,6,16,${.45 * off})`); });
  shade(c, .1); chip(c, ltWin(t, td - .2, d), 'AGNES DIED', '#c8d0e0', 330, 110);
}
function lt_walk(c, t, d, T) { // old Harold walks to her door
  const u = ease(seg(t, 0, d)), x = lerp(120, 940, u), cam = bxCam(t, [[0, x + 100, 1230, 1.15], [d, x + 360, 1260, 1.5]]);
  bxView(c, cam, g => { ltHouse(g, t, 'grey', { light: false, lit: 0 }); const pose = Object.assign(bxE('march', t, 'sad', .9, { ph: 1, wph: t * 1.4 }), { lean: .22, handF: [90, -300], handB: [20, -330] }); glPer(g, x, ltFL + 70, ltS, pose, 'ltH3', 1); line(g, [[x + 56, ltFL + 70 - 190], [x + 80, ltFL + 70 + 6]], '#4a3420', 8, 1, false); for (let i = 0; i < 40; i++) fill(g, circle((hash(i) * 2400 + t * 40) % 2400 - 300, ((hash(i + 3) * 1400 + t * 120) % 1400) + 100, 3), 'rgba(255,255,255,.7)'); });
  shade(c, .08); mgStamp(c, ltWin(t, .1, d), t, 'WINTER', 'THE DAY AFTER');
}
function lt_kitchen(c, t, d, T) { // Harold stands in her empty kitchen, an empty chair, a cold cup
  const tcf = T.at('confess'), u = ease(seg(t, .15, 1.0)), x = lerp(260, 820, u), cam = bxCam(t, [[0, 700, 1240, 1.0], [d, 840, 1260, 1.35]]);
  bxView(c, cam, g => { ltKitchen(g, t, {}); cel(g, box(1540, ltFL - 130, 14, 130, 2), { base: '#6a4a2c', shade: '#2a1a0c', light: [-.5, -.8], depth: 3, lw: 3 }); cel(g, box(1280, ltFL - 150, 130, 20, 5), { base: '#8a5a34', shade: '#3a2010', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(1290, ltFL - 150, 22, 190 * 0 + 150, 4), { base: '#8a5a34', shade: '#3a2010', light: [-.5, -.8], depth: 4, lw: 4 });
    seatDraw(g, 1380, ltFL, ltS, 1, { h: 205, back: 330, d: 200, col: ['#8a5a34', '#3a2010'] }); cel(g, box(1580, ltFL - 232, 70, 52, 8), { base: '#f4f0e6', shade: '#b8b0a0', light: [-.5, -.8], depth: 4, lw: 4 }); line(g, [[1600, ltFL - 232], [1600, ltFL - 270]], 'rgba(255,255,255,.35)', 5, 1, false);
    glPer(g, x, ltFL + 20, ltS, Object.assign(bxE('march', t, 'sad', .9, { ph: 1, wph: u < 1 ? t * 1.4 : 0 }), { lean: .2, handF: [60, -300], handB: [30, -330] }), 'ltH3', 1); });
  shade(c, .06); chip(c, ltWin(t, tcf - .3, d), 'TO CONFESS', '#ffd890', 330, 108);
}
function lt_drawer2(c, t, d, T) { // 'In her drawer lay a letter': the drawer opens
  const tl = T.at('lay'), op = ease(seg(t, .2, 1.0)), cam = bxCam(t, [[0, 540, 960, 1.0], [d, 540, 1000, 1.25]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#4a3624'], [1, '#1c120a']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 900, 760, '255,205,130', .3); cel(g, box(60, 560, 960, 1100, 10), { base: '#8a5a34', shade: '#3a2010', light: [-.5, -.8], depth: 14, lw: 9 });
    const dy = 760 + op * 150; cel(g, box(120, 640, 840, 150, 10), { base: '#9a6a3c', shade: '#4a2e14', light: [-.5, -.8], depth: 8, lw: 7 }); fill(g, circle(540, 720, 20), '#d8b040'); // top drawer stays
    fill(g, box(160, 860, 760, 330 * op + 4), '#120a04'); cel(g, box(120, 860 + 330 * op, 840, 170, 10), { base: '#9a6a3c', shade: '#4a2e14', light: [-.5, -.8], depth: 8, lw: 7 }); fill(g, circle(540, 940 + 330 * op, 20), '#d8b040');
    if (op > .3) { const a = ease(seg(op, .3, 1)); g.save(); g.globalAlpha = a; for (let i = 0; i < 3; i++) ltEnvelope(g, 360 + i * 20, 1000 + 20 * i, .5, -.2 + i * .08, { col: '#ece0c4', lines: [] }); ltPaper(g, 640, 1040, 330, 250, .12, { col: '#e6d8b4', worn: true, lines: ['WAR OFFICE', 'We regret to inform you'], fs: 26, n: 2 }); g.restore(); }
    cel(g, smooth([[880, 1500], [900, 1330], [960, 1210], [1060, 1200], [1100, 1330], [1090, 1500]], true, 1 / 6), { base: '#e8c4a8', shade: '#b08a6c', light: [-.5, -.8], depth: 8, lw: 6 }); });
  shade(c, .08); chip(c, ltWin(t, tl - .2, d), 'IN HER DRAWER', '#ffd890', 330, 108);
}
function lt_letter2(c, t, d, T) { // 'Opened. Worn soft from reading.'
  const cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 960, 1.18]]), to = T.at('Opened'), n = Math.min(5, t * 2.4 + 1);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#2a2018'], [1, '#14100c']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 900, 760, '255,200,120', .35);
    ltPaper(g, 540, 980, 740, 980, -.015, { col: '#e6d8b4', worn: true, lines: ['WAR OFFICE', '', 'Dear Mrs. Hale,', 'We regret to inform you that', 'your son, Thomas Hale,', 'has been killed in action.', '', 'With deepest sympathy'], n: n * 1.4, fs: 40 }); for (let i = 0; i < 5; i++) { fill(g, oval(300 + hash(i) * 440, 740 + hash(i + 2) * 700, 22 + hash(i) * 16, 26 + hash(i) * 12), 'rgba(80,70,50,.2)'); } for (let i = 0; i < 3; i++) fill(g, circle(380 + i * 130 + hash(i) * 40, 880 + i * 80, 9), 'rgba(80,100,130,.25)'); });
  shade(c, .08); fxSlam(c, 'OPENED', 540, 330, t - to, 124, '#ffd890');
}
function lt_dated(c, t, d, T) { // 'Dated nineteen forty-five': the date, then Harold's face
  const td = T.at('Dated'), k = ease(seg(t, .8, 1.4)), cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 1000, 1.0]]);
  c.save(); bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#2a2018'], [1, '#14100c']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 900, 760, '255,200,120', .3); g.save(); g.translate(540, 860); g.scale(lerp(1.05, 1.5, ease(seg(t, 0, 1.0))), lerp(1.05, 1.5, ease(seg(t, 0, 1.0)))); ltPaper(g, 0, 0, 700, 560, 0, { col: '#e6d8b4', worn: true, lines: ['', 'London,', '14th March, 1945'], fs: 52, n: 3 }); g.restore(); g.save(); g.globalAlpha = ease(seg(t, .5, 1.0)); g.strokeStyle = '#c8202a'; g.lineWidth = 12; g.beginPath(); g.ellipse(540, 1000, 330 * ease(seg(t, .5, 1.0)), 80, 0, 0, 6.28); g.stroke(); g.restore(); }); c.restore();
  if (k > 0) { c.save(); c.globalAlpha = k; c.fillStyle = vgrad(c, 0, 1920, [[0, '#4a4a56'], [1, '#1c1c24']]); c.fillRect(0, 0, W, H); bxPer(c, 540, 2200, 2.1, bxE('watch', t, 'cry', .9, { ph: 1, wph: 0 }), 'ltH3', 1); c.restore(); }
  shade(c, .1); chip(c, ltWin(t, td, d), '1945', '#ffd890', 330, 150);
}
function lt_known(c, t, d, T) { // flashback, 1945: Agnes reads the letter at the kitchen table, folds it, and says nothing
  const cam = bxCam(t, [[0, 1600, 1260, 1.5], [d, 1700, 1270, 1.8]]), a = ease(seg(t, .3, 1.2)), fold = ease(seg(t, 1.0, 1.6)), te = Math.max(0, t - .8);
  c.save(); bxView(c, cam, g => { ltKitchen(g, t, { night: true }); g.save(); const DT = ltFL - 220; seatDraw(g, 1560, ltFL, ltS, 1, { h: 205, back: 340, d: 200, col: ['#8a5a34', '#3a2010'] }); glSit(g, t, 1560, ltFL, ltS, 'ltA1', 1, { noSeat: true, h: 205, emo: t > 1 ? 'cry' : 'sad', k: .9, ph: 4, lean: .1, hf: [180, -380], hb: [160, -370] });
    cel(g, box(1500, DT, 500, 30, 6), { base: '#f4ecd6', shade: '#cdbf9a', light: [-.5, -.8], depth: 5, lw: 5 }); ltPaper(g, 1760, DT - 18, 200 * (1 - .35 * fold), 130 * (1 - .2 * fold), -.04, { col: '#e6d8b4', lines: [] }); g.restore(); });
  c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(170,140,90,1)'; c.fillRect(0, 0, W, H); c.restore(); fxVig(c, .5); shade(c, .06); mgStamp(c, ltWin(t, .1, d), t, '1945', 'SHE ALREADY KNEW');
}
function lt_reply(c, t, d, T) { // she writes back to Thomas, every month
  const cam = bxCam(t, [[0, 1700, 1240, 1.2], [d, 1780, 1250, 1.5]]), n = Math.min(4, t * 1.8);
  bxView(c, cam, g => { ltKitchen(g, t, { night: true }); const DT = ltFL - 220; seatDraw(g, 1560, ltFL, ltS, 1, { h: 205, back: 340, d: 200, col: ['#8a5a34', '#3a2010'] }); glSit(g, t, 1560, ltFL, ltS, t > d * .55 ? 'ltA2' : 'ltA1', 1, { noSeat: true, h: 205, emo: 'smile', k: .8, ph: 4, lean: .16, hf: [200 + Math.sin(t * 7) * 5, -392], hb: [180, -380] });
    cel(g, box(1500, DT, 520, 30, 6), { base: '#f4ecd6', shade: '#cdbf9a', light: [-.5, -.8], depth: 5, lw: 5 }); ltPaper(g, 1810, DT - 62, 320, 120, -.03, { lines: ['Dear Thomas,', 'I got your letter. I am so proud.'], n: n, fs: 24 }); cel(g, box(1950, DT - 110, 14, 110, 3), { base: '#c8a040', shade: '#6a4a10', light: [-.5, -.8], depth: 3, lw: 3 }); glow(g, 1957, DT - 130, 360, '255,205,130', .5); });
  shade(c, .08); chip(c, ltWin(t, .2, d), 'SHE WROTE BACK', '#ffd890', 330, 110);
}
function lt_deliver(c, t, d, T) { // Harold hands her Thomas's letter, she hands him her reply: both know
  const cam = bxCam(t, [[0, 740, 1250, 1.5], [d, 760, 1260, 1.9]]), u = ease(seg(t, .3, 1.4)), v = ease(seg(t, 1.4, 2.0));
  bxView(c, cam, g => { ltPostIn(g, t, {}); glPer(g, 1000, ltFL, ltS, Object.assign(bxE('watch', t, 'sad', .9, { ph: 1, wph: 0 }), { handF: [-90, -340], handB: [-60, -330] }), 'ltH2', -1); ltCounter(g, 640, 900); glPer(g, 520, ltFL + 10, ltS, Object.assign(bxE('watch', t, 'smile', .9, { ph: 2, wph: 0 }), { handF: [90, -340], handB: [60, -330] }), 'ltA2', 1);
    ltEnvelope(g, lerp(930, 640, u), ltFL - 400, .24, lerp(.1, -.1, u), { lines: [] }); ltEnvelope(g, lerp(580, 900, v), ltFL - 360, .22, .08, { lines: [], col: '#e8f0f4' }); });
  shade(c, .06); chip(c, ltWin(t, .2, d), 'BOTH KNEW', '#ffd890', 330, 110);
}
function lt_final(c, t, d, T) { // two old friends on the porch, the light on
  const cam = bxCam(t, [[0, 1250, 1290, 1.6], [d, 1100, 1220, 1.0]]), tf = T.at("choose");
  bxView(c, cam, g => { ltHouse(g, t, 'night', { light: true }); glSit(g, t, 1180, ltFL - 40, ltS, 'ltH3', 1, { h: 200, back: 340, d: 200, col: ['#7a5a38', '#2a1a0c'], emo: 'smile', k: .8, ph: 1, hf: [120, -318], hb: [104, -304] }); glSit(g, t, 1400, ltFL - 40, ltS, 'ltA3', 1, { h: 200, back: 340, d: 210, arm: true, col: ['#7a5a38', '#2a1a0c'], emo: 'smile', k: .8, ph: 2, hf: [120, -318], hb: [104, -304] });
    ltFlower(g, 1520, ltFL - 190 - 40, .5, .1); glow(g, 1520, ltFL - 240, 110, '255,180,220', .3); });
  const q = ease(seg(t, tf - .4, tf + .5)); c.save(); c.fillStyle = vgrad(c, 1000, 1920, [[0, 'rgba(8,8,14,0)'], [.5, `rgba(8,8,14,${.7 * q})`], [1, `rgba(8,8,14,${.7 * q})`]]); c.fillRect(0, 1000, W, 920); c.restore(); shade(c, .08); endCard(c, t, d, T);
}
Object.assign(SHOT_LIBRARY, {
  lt_cheer: { draw: lt_cheer, cues: (T, d) => [['wash', 0, .06, 0, d], ['scratch', .3, .08, 0, 1.4]] },
  lt_flower: { draw: lt_flower, cues: (T, d) => [['wash', 0, .06, 0, d], ['shimmer', .3, .12], ['clunk', 1.2, .08], ['hit', 1.7, .1]] },
  lt_peace: { draw: lt_peace, cues: (T, d) => [['wash', 0, .08, 0, d], ['shimmer', .2, .12], ['shimmer', .6, .1], ['birds', 0, .08, 0, d]] },
  lt_return: { draw: lt_return, cues: (T, d) => [['wash', 0, .08, 0, d], ['step', .3, .08], ['step', .8, .08], ['shimmer', 1.2, .1]] },
  lt_wait: { draw: lt_wait, cues: (T, d) => [['wash', 0, .08, 0, d], ['heart', 0, .1, 0, d]] },
  lt_months: { draw: lt_months, cues: (T, d) => [['wash', 0, .08, 0, d], ['scratch', .2, .1, 0, d - .3], ['rise', 0, .08, 0, d]] },
  lt_heavy: { draw: lt_heavy, cues: (T, d) => [['wash', 0, .06, 0, d], ['hit', T.at('heavier'), .24], ['rise', 0, .08, 0, d]] },
  lt_died: { draw: lt_died, cues: (T, d) => [['wash', 0, .06, 0, d], ['hit', T.at('died'), .18], ['clunk', T.at('died'), .1]] },
  lt_walk: { draw: lt_walk, cues: (T, d) => [['wash', 0, .1, 0, d], ['step', .3, .08], ['step', .8, .08], ['step', 1.3, .08]] },
  lt_kitchen: { draw: lt_kitchen, cues: (T, d) => [['wash', 0, .06, 0, d], ['step', .3, .08], ['step', .8, .08], ['creak', 1.2, .08]] },
  lt_drawer2: { draw: lt_drawer2, cues: (T, d) => [['wash', 0, .06, 0, d], ['creak', .2, .12], ['shimmer', 1.0, .1]] },
  lt_letter2: { draw: lt_letter2, cues: (T, d) => [['wash', 0, .06, 0, d], ['hit', T.at('Opened'), .16], ['heart', 0, .12, 0, d]] },
  lt_dated: { draw: lt_dated, cues: (T, d) => [['wash', 0, .06, 0, d], ['hit', T.at('Dated'), .22], ['heart', 0, .14, 0, d]] },
  lt_known: { draw: lt_known, cues: (T, d) => [['wash', 0, .08, 0, d], ['crackle', 0, .05, 0, d], ['shimmer', .3, .1]] },
  lt_reply: { draw: lt_reply, cues: (T, d) => [['wash', 0, .08, 0, d], ['scratch', .2, .1, 0, d - .3]] },
  lt_deliver: { draw: lt_deliver, cues: (T, d) => [['wash', 0, .08, 0, d], ['step', .5, .08], ['shimmer', 1.5, .14]] },
  lt_final: { draw: lt_final, cues: (T, d) => [['wash', 0, .1, 0, d], ['shimmer', T.at("choose"), .16], ['birds', 0, .05, 0, d]] }
});
SHOT_LIBRARY.lt_final.endCard = true;
