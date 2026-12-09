// GIMLI GLIDER: shots part 1 (hook, setup, escalation). Scale book 1 m = 294 px for puppets; 767 shown by the 3D layer.
'use strict';
const glB = Object.assign({}, OUTFITS.pxD);
Object.assign(OUTFITS, {
  glP: Object.assign({}, glB, { style: 'suit', coat: ['#f4f6fa', '#aab2c2'], shirtCol: '#f4f6fa', tie: ['#1a2030', '#0a0e18'], legs: ['#1c2438', '#0a1020'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#5a4a3a', '#2a2018'], skin: ['#efc5a2', '#b98862'], glasses: false, beard: 'moustache', woman: false }),
  glQ: Object.assign({}, glB, { style: 'suit', coat: ['#f4f6fa', '#aab2c2'], shirtCol: '#f4f6fa', tie: ['#1a2030', '#0a0e18'], legs: ['#1c2438', '#0a1020'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#2a1a12', '#0e0806'], skin: ['#e8bc96', '#b08058'], glasses: true, beard: null, woman: false }),
  glT: Object.assign({}, glB, { style: 'shirt', coat: ['#e8e0d0', '#a8a090'], legs: ['#2a3a5a', '#10182a'], boot: ['#3a2a1a', '#1a1008'], cap: ['#c8202a', '#6a1016'], hair: ['#6a4a2a', '#2a1a0c'], skin: ['#e8bc96', '#b08058'], glasses: false, beard: null, woman: false }),
  glM: Object.assign({}, glB, { style: 'shirt', coat: ['#2a5a8a', '#10284a'], legs: ['#3a3a44', '#16161c'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#3a2a1a', '#150e08'], skin: ['#e8bc96', '#b08058'], glasses: false, beard: 'moustache', woman: false }),
  glW: Object.assign({}, glB, { style: 'shirt', coat: ['#e8b040', '#9a6a10'], legs: ['#5a6a8a', '#2a3248'], boot: ['#e8e0d0', '#9a9486'], cap: null, hair: ['#8a5a2a', '#3a2410'], skin: ['#efc5a2', '#b98862'], glasses: false, beard: null, woman: true, long: true }),
  glK: Object.assign({}, glB, { style: 'shirt', coat: ['#d8482a', '#7a1a10'], legs: ['#3a5a9a', '#16284a'], boot: ['#f4f0e6', '#a8a496'], cap: null, hair: ['#c8a050', '#6a4a1a'], skin: ['#efc5a2', '#b98862'], glasses: false, beard: null, woman: false }),
  glG: Object.assign({}, glB, { style: 'shirt', coat: ['#6aa05a', '#2a5a22'], legs: ['#8a7a5a', '#3a3020'], boot: ['#3a2a1a', '#1a1008'], cap: ['#f4f0e6', '#a8a496'], hair: ['#8a8a8a', '#505050'], skin: ['#e0b08a', '#a87a56'], glasses: true, beard: null, woman: false }),
  glX: Object.assign({}, glB, { style: 'shirt', coat: ['#8a4aa0', '#40165a'], legs: ['#2a2a34', '#0e0e14'], boot: ['#f4f0e6', '#a8a496'], cap: null, hair: ['#1a1410', '#0a0806'], skin: ['#c8946a', '#8a5e3c'], glasses: false, beard: null, woman: true, long: true })
});
const glPer = (g, x, y, s, pose, out, face, sh) => { if (sh !== false) fill(g, oval(x, y + 6, 70 * s / .62, 10), 'rgba(0,0,0,.3)'); bxPer(g, x, y, s, pose, out, face); };
const glWin = (t, a, b) => bxWin(t, a, b, .2);
const glDusk = { top: '#0e1a46', mid: '#6a5a9a', bot: '#f4a870', sun: 1500 };
// ---- cockpit cutaway (side view, facing right): the two pilots, panel, windscreen ----
function glCockpit(c, cam, t, o = {}) { // o.dark 0..1 panel dead; o.alarm; o.px/o.qx extra
  const dark = o.dark || 0, sky = o.sky !== false;
  bxView(c, cam, g => {
    g.fillStyle = vgrad(g, 300, 1700, [[0, '#0a0e1c'], [1, '#05070e']]); g.fillRect(-900, 200, 3000, 1800);
    if (sky) { g.save(); g.beginPath(); g.moveTo(980, 520); g.lineTo(1500, 760); g.lineTo(1500, 1160); g.lineTo(940, 1160); g.closePath(); g.clip(); g.fillStyle = vgrad(g, 500, 1200, [[0, '#14246a'], [.6, '#8a6aa4'], [1, '#f4a870']]); g.fillRect(900, 500, 700, 700); glow(g, 1380, 1100, 300, '255,190,120', .5); for (let i = 0; i < 4; i++) fill(g, oval(1100 + ((i * 220 + t * -60) % 500 + 500) % 500, 960 + i * 50, 120, 16), 'rgba(255,230,230,.35)'); g.restore(); }
    // windscreen frame
    line(g, [[980, 520], [1500, 760]], '#2a3040', 34, 1, false); line(g, [[940, 1160], [1500, 1160]], '#2a3040', 28, 1, false); line(g, [[1240, 640], [1210, 1160]], '#2a3040', 22, 1, false);
    // glare shield + panel
    cel(g, poly([[820, 1160], [1500, 1160], [1500, 1260], [760, 1260]]), { base: '#1c2230', shade: '#0a0e18', light: [-.5, -.8], depth: 8, lw: 6 });
    cel(g, poly([[1100, 1260], [1500, 1260], [1500, 1500], [1060, 1500]]), { base: '#222a3a', shade: '#0c1020', light: [-.5, -.8], depth: 10, lw: 6 });
    for (let k = 0; k < 4; k++) { const sx = 1130 + k * 90, on = k < 2 ? 1 - dark : 1 - dark * .9; cel(g, box(sx, 1290, 78, 96, 6), { base: '#0a1218', shade: '#04080c', light: [-.5, -.8], depth: 4, lw: 4 }); if (on > .05) { fill(g, box(sx + 8, 1300, 62, 76), `rgba(70,220,150,${.35 * on})`); for (let j = 0; j < 4; j++) line(g, [[sx + 12, 1312 + j * 16], [sx + 12 + 30 + 14 * Math.sin(t * 2 + j + k), 1312 + j * 16]], `rgba(150,255,200,${.8 * on})`, 3, 1, false); } }
    const al = o.alarm || 0; for (let k = 0; k < 6; k++) { const lit = al > 0 && (k < 2 ? (Math.sin(t * 14 + k) > -.2) : Math.sin(t * 7 + k) > .3); fill(g, circle(1140 + k * 56, 1440, 14), lit ? '#ff3a2a' : '#3a1a1a'); if (lit) glow(g, 1140 + k * 56, 1440, 70, '255,60,40', .55 * al); }
    // pedestal + throttle levers
    cel(g, poly([[640, 1500], [1060, 1500], [1000, 1380], [700, 1380]]), { base: '#2a3242', shade: '#10141e', light: [-.5, -.8], depth: 8, lw: 5 }); line(g, [[800, 1380], [830, 1250]], '#8a92a0', 14, 1, false); line(g, [[880, 1380], [910, 1250]], '#8a92a0', 14, 1, false); fill(g, circle(830, 1246, 18), '#c8202a'); fill(g, circle(910, 1246, 18), '#c8202a');
    // seats and floor
    cel(g, box(-200, 1500, 1800, 300, 4), { base: '#14182a', shade: '#080a14', light: [-.5, -.8], depth: 6, lw: 5 });
    for (const sx of [680, 440]) { cel(g, box(sx - 110, 1280, 70, 260, 14), { base: '#2a3040', shade: '#10141e', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, box(sx - 120, 1360, 270, 40, 10), { base: '#2a3040', shade: '#10141e', light: [-.5, -.8], depth: 6, lw: 5 }); }
    // pilots: captain (front), first officer (behind, slightly higher)
    const eP = o.ep || 'worry', eQ = o.eq || 'worry';
    glPer(g, 440, 1420, .62, Object.assign(emo(sbP('sit', t, { ph: 3 }).pose, eQ, t, .9), { handF: [200, -250 + Math.sin(t * 2) * 8], handB: [160, -290] }), 'glQ', 1, false);
    glPer(g, 680, 1420, .62, Object.assign(emo(sbP('sit', t, { ph: 1 }).pose, eP, t, .9), { handF: o.hf || [210 + Math.sin(t * 1.5) * 8, -280], handB: [170, -250] }), 'glP', 1, false);
    // yoke
    line(g, [[700, 1330], [790, 1180]], '#6a7282', 12, 1, false); cel(g, oval(796, 1176, 18, 46), { base: '#2a3040', shade: '#0e121c', light: [-.5, -.8], depth: 4, lw: 4 });
    if (dark > 0) { g.save(); g.fillStyle = `rgba(4,6,12,${.45 * dark})`; g.fillRect(-900, 200, 3000, 1800); g.restore(); }
  });
}
// ---- hook ----
function gl_cruise(c, t, d, T) { // the 767, high and quiet, orbited in 3D
  const u = ease(seg(t, 0, d)), cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 1000, 1.0]]);
  vvSky(c, cam, t, Object.assign({ cs: 220, cy: 1350 }, glDusk)); vvClouds(c, cam, t, 600, .3, 1500, 7);
  const ok = v3Plane(c, { type: 767, az: lerp(-1.2, -.25, u), el: lerp(.12, .05, u), dist: lerp(215, 190, u), fov: 34, look: [0, .5, 0], bank: Math.sin(t * 1.1) * .03, pitch: .02 + Math.sin(t * .8) * .008, x: 0, y: -20, s: 1 });
  if (!ok) vvJet(c, 560, 900, 1.0, 0, {});
  vvClouds(c, cam, t, 1500, .22, 2300, 12); shade(c, .05);
  mgStamp(c, glWin(t, .1, d), t, 'AIR CANADA 143', 'BOEING 767');
  chip(c, glWin(t, .25, d), '41,000 FT', '#ffd890', 330, 108);
}
function gl_dead(c, t, d, T) { // 'silent': cockpit lights go out, engine panel goes red then dark
  const ts = T.at('silent'), dk = ease(seg(t, ts - .1, ts + .6)), al = seg(t, ts - .6, ts - .2) * (1 - seg(t, ts + 1.4, ts + 2.2) * .6);
  const cam = bxCam(t, [[0, 880, 1180, .95], [ts, 880, 1180, 1.0], [d, 800, 1250, 1.3]]);
  glCockpit(c, cam, t, { dark: dk * .8, alarm: al, ep: dk > .3 ? 'fear' : 'worry', eq: dk > .3 ? 'shock' : 'worry' }); shade(c, .08);
  fxSlam(c, 'SILENCE', 540, 330, t - ts, 124, '#ffd890');
}
function gl_cabin(c, t, d, T) { // 69 people: a cutaway of the cabin, the count ticks up
  const cam = bxCam(t, [[0, 0, 1180, 1.0], [d, 1080, 1180, 1.0]]), n = Math.round(69 * ease(seg(t, .15, d - .1)));
  bxView(c, cam, g => {
    g.fillStyle = vgrad(g, 600, 1600, [[0, '#d8dee8'], [1, '#aab2c2']]); g.fillRect(-300, 700, 2000, 800); fill(g, box(-300, 1530, 2000, 120), '#6a7282'); fill(g, box(-300, 700, 2000, 40), '#f4f6fa');
    for (let i = 0; i < 7; i++) { const wx = -140 + i * 280; cel(g, box(wx, 860, 110, 150, 50), { base: '#cfd6e2', shade: '#8a92a2', light: [-.5, -.8], depth: 3, lw: 4 }); fill(g, box(wx + 12, 872, 86, 126), '#2a3a6a'); glow(g, wx + 55, 940, 90, '255,190,130', .25); }
    const outs = ['glM', 'glW', 'glK', 'glG', 'glX', 'glT', 'glM'], emos = ['worry', 'neutral', 'smile', 'worry', 'sad', 'neutral', 'worry'];
    for (let i = 0; i < 7; i++) { const x = -60 + i * 280; cel(g, box(x - 60, 1180, 56, 300, 12), { base: '#2a4a8a', shade: '#10224a', light: [-.5, -.8], depth: 5, lw: 5 }); cel(g, box(x - 70, 1360, 250, 34, 8), { base: '#2a4a8a', shade: '#10224a', light: [-.5, -.8], depth: 5, lw: 5 }); glPer(g, x + 70, 1380, .6, Object.assign(emo(sbP('sit', t, { ph: i }).pose, emos[i], t, .8), { handF: [90, -170] }), outs[i], 1, false); }
  }); shade(c, .06);
  chip(c, glWin(t, .15, d), n + ' ON BOARD', '#ffd890', 330, 108);
}
function glMapBg(c, t, tint) { c.fillStyle = vgrad(c, 0, 1920, [[0, '#0a1424'], [1, '#101e34']]); c.fillRect(0, 0, W, H); c.save(); c.strokeStyle = 'rgba(120,170,220,.09)'; c.lineWidth = 2; for (let x = 0; x < W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore(); }
function gl_toofar(c, t, d, T) { // 'nearest': the glide range ring is tiny next to the distance to any airport
  const u = ease(seg(t, .1, d - .2)); glMapBg(c, t);
  const px = 330, py = 900, R = lerp(40, 190, ease(seg(t, .2, 1.0))), ax = 800, ay = 1000, pu = .5 + .5 * Math.sin(t * 6);
  c.save(); c.setLineDash([16, 14]); c.strokeStyle = 'rgba(255,208,140,.9)'; c.lineWidth = 6; c.beginPath(); c.arc(px, py, R, 0, 6.2832); c.stroke(); c.restore(); fill(c, circle(px, py, R), 'rgba(255,208,140,.1)');
  const k = seg(t, .6, d - .4); c.save(); c.setLineDash([10, 16]); c.strokeStyle = `rgba(255,90,70,${.9 * k})`; c.lineWidth = 5; c.beginPath(); c.moveTo(px + R, py + 20); c.lineTo(lerp(px + R, ax - 40, k), lerp(py + 20, ay - 8, k)); c.stroke(); c.restore();
  cel(c, circle(ax, ay, 26), { base: '#8ad0ff', shade: '#2a6a9a', light: [-.5, -.8], depth: 6, lw: 5 }); glow(c, ax, ay, 90 + 20 * pu, '138,208,255', .3); bxText(c, 'NEAREST AIRPORT', ax, ay + 80, 40, '#bfe4ff');
  c.save(); c.translate(px, py); c.rotate(.3); fill(c, poly([[-46, 0], [-14, -10], [30, -8], [54, 0], [30, 8], [-14, 10]]), '#f4f6fa'); fill(c, poly([[-4, -6], [-22, -60], [-8, -60], [12, -6]]), '#dfe3ea'); fill(c, poly([[-4, 6], [-22, 60], [-8, 60], [12, 6]]), '#dfe3ea'); fill(c, poly([[-46, 0], [-58, -22], [-46, -22], [-34, -4]]), '#c8202a'); c.restore();
  bxText(c, 'GLIDE RANGE', px, py - R - 28, 40, '#ffd890'); chip(c, glWin(t, .3, d), 'TOO FAR', '#ff8a7a', 330, 128); shade(c, .06);
}
// ---- setup ----
function gl_route(c, t, d, T) { // 23 July 1983: Montreal, Ottawa, Edmonton
  const u = ease(seg(t, .25, d - .3)); glMapBg(c, t);
  const M = [[820, 1010], [740, 960], [180, 700]], pts = [M[0], M[1], M[2]];
  c.save(); c.fillStyle = 'rgba(40,80,120,.35)'; c.strokeStyle = 'rgba(120,170,220,.5)'; c.lineWidth = 4; c.beginPath(); [[40, 760], [120, 560], [330, 520], [520, 470], [700, 600], [920, 760], [1040, 900], [960, 1100], [800, 1160], [640, 1120], [520, 1020], [340, 960], [180, 1000], [60, 920]].forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); c.stroke(); c.restore();
  const seg1 = seg(u, 0, .22), seg2 = seg(u, .22, 1); c.save(); c.setLineDash([14, 14]); c.lineDashOffset = -t * 30; c.strokeStyle = '#ffd890'; c.lineWidth = 6; c.beginPath(); c.moveTo(M[0][0], M[0][1]); c.lineTo(lerp(M[0][0], M[1][0], seg1), lerp(M[0][1], M[1][1], seg1)); if (seg2 > 0) c.lineTo(lerp(M[1][0], M[2][0], seg2), lerp(M[1][1], M[2][1], seg2)); c.stroke(); c.restore();
  [['MONTREAL', 0, 36, 48], ['OTTAWA', 1, -40, -34], ['EDMONTON', 2, 40, 48]].forEach(([n, i, dx, dy]) => { cel(c, circle(M[i][0], M[i][1], 16), { base: '#ffd890', shade: '#9a6a20', light: [-.5, -.8], depth: 4, lw: 4 }); bxText(c, n, M[i][0], M[i][1] + dy + (dy < 0 ? 0 : 20), 34, '#f4ecd8'); });
  const cx = seg2 > 0 ? lerp(M[1][0], M[2][0], seg2) : lerp(M[0][0], M[1][0], seg1), cy = seg2 > 0 ? lerp(M[1][1], M[2][1], seg2) : lerp(M[0][1], M[1][1], seg1);
  c.save(); c.translate(cx, cy); c.rotate(Math.PI + .38); fill(c, poly([[-30, 0], [-8, -7], [20, -5], [34, 0], [20, 5], [-8, 7]]), '#f4f6fa'); fill(c, poly([[-2, -4], [-14, -40], [-4, -40], [8, -4]]), '#dfe3ea'); fill(c, poly([[-2, 4], [-14, 40], [-4, 40], [8, 4]]), '#dfe3ea'); c.restore();
  mgStamp(c, glWin(t, .05, d), t, 'JULY 23, 1983', 'AIR CANADA 143'); chip(c, glWin(t, .3, d), 'MONTREAL → EDMONTON', '#ffd890', 330, 70); shade(c, .05);
}
function gl_metric(c, t, d, T) { // Canada had just gone metric: pounds vs kilograms
  const tm = T.at('metric'), tp = tm + .5, tk = tm + 1.2; glMapBg(c, t);
  const sw = ease(seg(t, tp - .1, tp + .5)), sk = ease(seg(t, tk - .1, tk + .5)), tilt = lerp(-.12, .1, sw) + lerp(0, -.2, sk);
  c.save(); c.translate(540, 1000); fill(c, box(-14, -60, 28, 460), '#8a92a2'); fill(c, box(-190, 396, 380, 36), '#5a6272');
  c.save(); c.translate(0, -60); c.rotate(tilt); cel(c, box(-420, -14, 840, 28, 8), { base: '#c8d0dc', shade: '#6a7282', light: [-.5, -.8], depth: 6, lw: 5 });
  [[-380, 'LB', '#ff8a7a', '#8a2a22', sw], [380, 'KG', '#8ad0ff', '#1a5a8a', sk]].forEach(([x, lab, c1, c2, a]) => { line(c, [[x, 0], [x - 90, 180]], '#8a92a2', 5, 1, false); line(c, [[x, 0], [x + 90, 180]], '#8a92a2', 5, 1, false); c.save(); c.translate(x, 0); c.rotate(-tilt); cel(c, poly([[-120, 180], [120, 180], [90, 220], [-90, 220]]), { base: c1, shade: c2, light: [-.5, -.8], depth: 8, lw: 6 }); bxText(c, lab, 0, 150, 96, '#f4f6fa'); c.restore(); });
  c.restore(); c.restore();
  const wob = 1 + .04 * Math.sin(t * 9) * (1 - ease(seg(t, tk + .3, tk + 1)));
  fxSlam(c, 'METRIC', 540, 330, t - tm, 128, '#ffd890'); chip(c, glWin(t, tk, d), 'POUNDS ≠ KILOGRAMS', '#ff8a7a', 520, 64); shade(c, .05);
}
function gl_calc(c, t, d, T) { // the fuel sheet: the wrong unit, circled
  const tc = T.at('calculated'), tl = T.at('kilograms'), k = ease(seg(t, tc - .1, tc + .4)), cam = bxCam(t, [[0, 540, 960, 1.0], [d, 540, 1000, 1.14]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#1a1f2c'], [1, '#0a0d16']]); g.fillRect(-400, -200, 1900, 2400);
    g.save(); g.translate(540, 980); g.rotate(-.03); cel(g, box(-340, -520, 680, 1040, 10), { base: '#e8dcc0', shade: '#9a8c6a', light: [-.5, -.8], depth: 14, lw: 7 }); fill(g, box(-120, -560, 240, 70), '#4a4a52'); bxText(g, 'FUEL LOAD', 0, -380, 74, '#2a1a10');
    for (let i = 0; i < 6; i++) line(g, [[-280, -300 + i * 80], [280, -300 + i * 80]], 'rgba(60,50,30,.25)', 3, 1, false);
    bxText(g, 'LITRES  ×  DENSITY', 0, -270, 46, '#3a2a18'); const wr = seg(t, T.at('pounds') - .1, T.at('pounds') + .7);
    g.save(); g.beginPath(); g.rect(-300, -200, 600 * wr, 200); g.clip(); bxText(g, 'LB  /  LITRE', 0, -120, 80, '#1a2a6a'); g.restore();
    const ck = ease(seg(t, tl + .2, tl + .7)); if (ck > 0) { g.save(); g.strokeStyle = '#d8202a'; g.lineWidth = 12; g.globalAlpha = ck; g.beginPath(); g.ellipse(0, -140, 290 * ck, 70, -.03, 0, 6.2832); g.stroke(); g.restore(); bxText(g, 'KG?', 0, 20, 150, `rgba(216,32,42,${ck})`); }
    g.restore(); });
  chip(c, glWin(t, tc, d), 'WRONG UNIT', '#ff8a7a', 330, 110); shade(c, .06);
}
function gl_depart(c, t, d, T) { // Montreal: the 767 lifts off with half a tank
  const u = ease(seg(t, 0, d)), cam = bxCam(t, [[0, 540, 1000, 1]]);
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#2a4a8a'], [.55, '#d8a898'], [1, '#f8d8a8']]); c.fillRect(0, 0, W, H); vvClouds(c, cam, t, 200, .3, 1000, 5);
  const gy = lerp(1340, 1900, u); fill(c, box(0, gy, W, 1920 - gy + 20), '#4a5a3a'); fill(c, box(0, gy, W, 24), '#aab08a'); fill(c, box(0, gy + 24, W, 80), '#3a3a42'); for (let i = 0; i < 10; i++) fill(c, box(((i * 240 - t * 900) % 2400 + 2400) % 2400 - 200, gy + 60, 120, 8), '#f4f0e0');
  const ok = v3Plane(c, { type: 767, az: .12, el: .02, dist: lerp(200, 185, u), fov: 34, look: [0, 0, 0], pitch: lerp(.02, .13, ease(seg(t, .3, 1.1))), gear: 1 - ease(seg(t, .9, 1.7)), x: lerp(40, 100, u), y: lerp(330, -120, ease(seg(t, .5, d))) });
  if (!ok) vvJet(c, 560, lerp(1100, 700, u), 1.0, 0, {}); shade(c, .05); mgStamp(c, glWin(t, .1, d), t, 'MONTREAL', 'JULY 23, 1983');
}
function gl_tank(c, t, d, T) { // 'less': two fuel gauges, the needles stop under half
  const tl = T.at('less'), u = ease(seg(t, .15, .9)); glMapBg(c, t);
  [[300, 'LEFT TANK'], [780, 'RIGHT TANK']].forEach(([x, nm], i) => { cel(c, circle(x, 1000, 200), { base: '#d8d4c0', shade: '#8a8676', light: [-.5, -.8], depth: 12, lw: 9 }); fill(c, circle(x, 1000, 170), '#0e1618'); for (let k = 0; k <= 10; k++) { const a = Math.PI * (1.0 + k / 10); line(c, [[x + Math.cos(a) * 130, 1000 + Math.sin(a) * 130], [x + Math.cos(a) * 160, 1000 + Math.sin(a) * 160]], k < 5 ? '#ff6a5a' : '#d8d4c0', k % 5 ? 4 : 8, 1, false); }
    const val = lerp(1, .38 + i * .03, u), a = Math.PI * (1.0 + val) + 0; c.save(); line(c, [[x, 1000], [x + Math.cos(a) * 140 + 0, 1000 + Math.sin(a) * 140]], '#ffd890', 10, 1, false); fill(c, circle(x, 1000, 18), '#ffd890'); c.restore(); bxText(c, nm, x, 1290, 44, '#bfe4ff'); });
  const pu = .5 + .5 * Math.sin(t * 8); fill(c, box(60, 1330, 960, 24), 'rgba(255,255,255,.1)'); fill(c, box(60, 1330, 480 * ease(seg(t, .15, .9)) * 1 + 0, 24), `rgba(255,90,70,${.7 + .3 * pu})`);
  chip(c, glWin(t, tl - .2, d), 'LESS THAN HALF', '#ff8a7a', 330, 118); shade(c, .05);
}
// ---- escalation ----
function gl_glide(c, t, d, T) { // 'Over': the engines are dead, the 767 glides
  const u = ease(seg(t, 0, d)), te = T.at('died'), cam = bxCam(t, [[0, 540, 1000, 1]]);
  vvSky(c, cam, t, Object.assign({ cs: 120, cy: 1300 }, glDusk)); vvClouds(c, cam, t, 400, .3, 1500, 7);
  const ok = v3Plane(c, { type: 767, az: lerp(.25, 1.0, u), el: lerp(.02, -.08, u), dist: lerp(215, 195, u), fov: 34, look: [0, 0, 0], bank: .02, pitch: -.05, gear: 0, x: 0, y: -10 });
  if (!ok) vvJet(c, 560, 900, 1.0, 0, {}); vvClouds(c, cam, t, 1100, .2, 2300, 12); shade(c, .06);
  mgStamp(c, glWin(t, .1, d), t, 'OVER ONTARIO', '41,000 FT'); fxSlam(c, 'ENGINES DEAD', 540, 330, t - te, 96, '#ff8a7a');
}
function gl_pearson(c, t, d, T) { // 'Captain': Pearson, glider pilot
  const tg = T.at('glider'), cam = bxCam(t, [[0, 800, 1240, 1.2], [d, 700, 1290, 1.7]]);
  glCockpit(c, cam, t, { dark: .5, ep: 'determined', eq: 'worry', hf: [215, -300 + Math.sin(t * 2) * 6] }); shade(c, .07);
  mgLower(c, glWin(t, .15, d), 'CAPT. BOB PEARSON', 'GLIDER PILOT', 380);
  const k = glWin(t, tg - .1, d); if (k > 0) { c.save(); c.globalAlpha = k; c.translate(870, 700 + Math.sin(t * 2) * 8); c.rotate(-.08); cel(c, smooth([[-150, 0], [-60, -12], [130, -6], [160, 0], [100, 8], [-60, 10]]), { base: '#f4f6fa', shade: '#aab2c2', light: [-.5, -.8], depth: 6, lw: 5 }); fill(c, poly([[-30, -6], [-10, -6], [-10, -80], [-26, -80]]), '#dfe3ea'); line(c, [[-10, -4], [-10, 90]], '#aab2c2', 10, 1, false); fill(c, poly([[-150, 0], [-168, -30], [-140, -30], [-120, 0]]), '#c8202a'); c.restore(); }
}
function gl_quintal(c, t, d, T) { // 'co-pilot': Maurice Quintal
  const cam = bxCam(t, [[0, 560, 1260, 1.3], [d, 440, 1300, 1.8]]);
  glCockpit(c, cam, t, { dark: .5, ep: 'worry', eq: 'determined' }); shade(c, .07); mgLower(c, glWin(t, .15, d), 'FO MAURICE QUINTAL', 'CO-PILOT', 380);
}
function glHangar(g, x, base, s) { cel(g, smooth([[x - 420 * s, base], [x - 420 * s, base - 260 * s], [x, base - 420 * s], [x + 420 * s, base - 260 * s], [x + 420 * s, base]], true, 1 / 8), { base: '#a89878', shade: '#5a4a32', light: [-.5, -.8], depth: 14, lw: 6 }); fill(g, box(x - 260 * s, base - 240 * s, 520 * s, 240 * s), '#3a3024'); }
function gl_remember(c, t, d, T) { // 'remembered': the old RCAF station, in sepia
  const cam = bxCam(t, [[0, 440, 1150, 1.0], [d, 640, 1150, 1.2]]);
  c.save(); bxView(c, cam, g => { g.fillStyle = vgrad(g, 400, 1500, [[0, '#d8c8a0'], [1, '#a8986a']]); g.fillRect(-800, 300, 3200, 1300); fill(g, box(-800, 1380, 3200, 300), '#8a7a52'); fill(g, box(-800, 1480, 3200, 90), '#5a5040'); for (let i = 0; i < 14; i++) fill(g, box(-700 + i * 220, 1520, 110, 8), '#e8dcb8');
    glHangar(g, 120, 1380, 1); glHangar(g, 1500, 1380, .8); cel(g, box(840, 960, 70, 420, 4), { base: '#8a7a5a', shade: '#4a4028', light: [-.5, -.8], depth: 8, lw: 5 }); cel(g, box(800, 900, 150, 80, 6), { base: '#a89878', shade: '#5a4a32', light: [-.5, -.8], depth: 6, lw: 5 }); fill(g, box(812, 916, 126, 40), '#2a3a4a');
    g.save(); g.translate(700 + t * 20, 1372); g.scale(1.4, 1.4); fill(g, oval(0, 8, 150, 12), 'rgba(0,0,0,.3)'); line(g, [[-30, 8], [-30, -14]], '#4a4030', 8, 1, false); line(g, [[40, 8], [40, -14]], '#4a4030', 8, 1, false); cel(g, circle(-30, 12, 16), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, circle(40, 12, 16), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 4 });
    cel(g, poly([[-150, -34], [-170, -80], [-140, -84], [-100, -34]]), { base: '#e8e0c8', shade: '#9a9070', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, smooth([[-160, -28], [-110, -46], [30, -56], [120, -40], [150, -20], [110, 2], [20, 8], [-110, -6]], true, 1 / 6), { base: '#e8e0c8', shade: '#9a9070', light: [-.5, -.8], depth: 8, lw: 5 });
    fill(g, poly([[-10, -52], [50, -50], [44, -78], [-6, -76]]), '#3a4a5a'); cel(g, poly([[-70, -44], [90, -44], [100, -56], [-60, -56]]), { base: '#d8d0b0', shade: '#8a8264', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, circle(-24, -16, 14), '#c82a2a'); fill(g, circle(-24, -16, 7), '#2a4a9a'); fill(g, oval(153, -20, 8, 38), 'rgba(80,70,50,.45)'); g.restore(); });
  c.fillStyle = 'rgba(120,90,40,.28)'; c.globalCompositeOperation = 'multiply'; c.fillRect(0, 0, W, H); c.restore(); fxVig(c, .6);
  mgStamp(c, glWin(t, .1, d), t, 'RCAF STATION GIMLI', 'OLD AIR FORCE BASE'); shade(c, .04);
}
function glRunwayTop(c, t, o = {}) { // top view: the strip with cars
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#5a8a3a'], [1, '#3a6a2a']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) fill(c, circle(hash(i) * W, hash(i + 5) * H, 20 + hash(i + 2) * 30), 'rgba(40,90,30,.25)');
  fill(c, box(300, -100, 380, 2200), '#3a3a42'); fill(c, box(300, -100, 14, 2200), '#e8e0c8'); fill(c, box(666, -100, 14, 2200), '#e8e0c8'); for (let y = -200; y < 2100; y += 160) fill(c, box(484, ((y + t * 300) % 2400) - 100, 14, 80), '#e8e0c8');
}
function gl_track(c, t, d, T) { // 'But': it had become a racetrack, seen from above
  const k = ease(seg(t, 0, d)); glRunwayTop(c, t);
  const cars = [['#d8202a', 0, 520, 1, 460], ['#2a6ac8', 1, 590, .8, 380], ['#f0c020', 2, 560, 1.15, 560], ['#f4f4f4', 3, 450, .9, 300]];
  cars.forEach(([col, i, x, sp, ph]) => { const y = ((t * 520 * sp + i * 540) % 2400) - 200; c.save(); c.translate(x - 20 + (i % 2) * 70, 1920 - y); cel(c, box(-30, -64, 60, 128, 22), { base: col, shade: '#222', light: [-.5, -.8], depth: 8, lw: 5 }); fill(c, box(-20, -22, 40, 40), '#1a2a3a'); fill(c, box(-30, -6, 60, 4), 'rgba(255,255,255,.7)'); c.restore(); });
  for (let i = 0; i < 6; i++) { const x = i < 3 ? 130 + i * 44 : 820 + (i - 3) * 50, y = 500 + hash(i) * 1100; cel(c, box(x, y, 120, 70, 8), { base: ['#f4f0e0', '#e8b040', '#9ab8d8'][i % 3], shade: '#555', light: [-.5, -.8], depth: 6, lw: 4 }); }
  chip(c, glWin(t, .2, d), 'A RACETRACK', '#ffd890', 330, 116); mgStamp(c, glWin(t, .05, d), t, 'GIMLI, MANITOBA', 'MOTORSPORTS DAY'); shade(c, .06);
}
function glAirSide(g, t, o = {}) { // ground-level backdrop: prairie sky, treeline, runway edge
  g.fillStyle = vgrad(g, -800, BX_G, [[0, '#2a5aa8'], [.6, '#9ac8e8'], [1, '#f4e8c8']]); g.fillRect(-1600, -800, 5000, BX_G + 800); glow(g, 1500, 900, 600, '255,230,170', .4);
  for (let i = 0; i < 7; i++) fill(g, oval(-600 + i * 520 + (t * 12 % 520), 560 + hash(i) * 400, 260, 38), 'rgba(255,255,255,.55)');
  for (let x = -1600; x < 3000; x += 90) fill(g, poly([[x, 1330], [x + 45, 1180 - hash(x) * 80], [x + 90, 1330]]), '#2a5a32');
  fill(g, box(-1600, 1320, 5000, 220), '#5a9a42'); fill(g, box(-1600, 1470, 5000, 60), '#3a3a42'); fill(g, box(-1600, 1470, 5000, 6), '#e8e0c8');
}
function glCamper(g, x, base, col, s = 1) { g.save(); g.translate(x, base); g.scale(s, s); cel(g, box(-170, -230, 340, 230, 18), { base: col, shade: '#222', light: [-.5, -.8], depth: 10, lw: 6 }); fill(g, box(-140, -190, 90, 70, 6), '#2a3a5a'); fill(g, box(-30, -190, 90, 70, 6), '#2a3a5a'); fill(g, box(-170, -90, 340, 14), 'rgba(0,0,0,.25)'); for (const wx of [-100, 100]) cel(g, circle(wx, 0, 40), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 5, lw: 5 }); g.restore(); }
function glCar(g, x, base, col, s = 1, dir = 1) { g.save(); g.translate(x, base); g.scale(s * dir, s); cel(g, smooth([[-170, 0], [-170, -60], [-100, -86], [-40, -136], [70, -136], [110, -88], [170, -70], [170, 0]], true, 1 / 8), { base: col, shade: '#222', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, poly([[-30, -122], [60, -122], [90, -88], [-70, -88]]), '#1a2a3a'); for (const wx of [-100, 100]) cel(g, circle(wx, 0, 34), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 5, lw: 5 }); g.restore(); }
function gl_crowd(c, t, d, T) { // 'Families': kids, picnics, campers right beside the runway
  const cam = bxCam(t, [[0, 280, 1180, 1.05], [d, 880, 1200, 1.05]]);
  bxView(c, cam, g => { glAirSide(g, t); glCamper(g, 100, 1400, '#e8e0d0', 1.1); glCamper(g, 1400, 1400, '#6aa0c8', 1); glCar(g, 640, 1410, '#d8202a', 1.1); glCar(g, 1820, 1410, '#f0c020', 1, -1);
    cel(g, box(380, 1330, 260, 20, 4), { base: '#c8202a', shade: '#6a1016', light: [-.5, -.8], depth: 4, lw: 4 });
    const P = [[330, 'glM', 'smile', 'watch'], [470, 'glW', 'joy', 'watch'], [820, 'glG', 'neutral', 'watch'], [1020, 'glK', 'joy', 'march'], [1180, 'glX', 'smile', 'watch'], [1560, 'glT', 'neutral', 'watch']];
    P.forEach(([x, o, e, m], i) => glPer(g, x, 1470 + (i % 2) * 18, o === 'glK' ? .36 : .62, bxE(m, t, e, .9, { ph: i, wph: t * 1.2 + i }), o, i % 2 ? -1 : 1)); });
  shade(c, .04); chip(c, glWin(t, .25, d), 'FAMILIES', '#ffd890', 330, 120); mgStamp(c, glWin(t, .05, d), t, 'BESIDE THE RUNWAY', 'CARS · CAMPERS · KIDS');
}
Object.assign(SHOT_LIBRARY, {
  gl_cruise: { draw: gl_cruise, cues: (T, d) => [['wash', 0, .08, 0, d], ['rise', 0, .08, 0, d]] },
  gl_dead: { draw: gl_dead, cues: (T, d) => [['wash', 0, .06, 0, d], ['hit', T.at('silent'), .3], ['heart', T.at('silent') + .3, .14, 0, d - T.at('silent')]] },
  gl_cabin: { draw: gl_cabin, cues: (T, d) => [['wash', 0, .05, 0, d], ['heart', 0, .12, 0, d]] },
  gl_toofar: { draw: gl_toofar, cues: (T, d) => [['wash', 0, .05, 0, d], ['hit', .5, .16], ['rise', 0, .08, 0, d]] },
  gl_route: { draw: gl_route, cues: (T, d) => [['wash', 0, .06, 0, d], ['shimmer', .3, .1]] },
  gl_metric: { draw: gl_metric, cues: (T, d) => [['wash', 0, .05, 0, d], ['hit', T.at('metric'), .2], ['clunk', T.at('metric') + .6, .12], ['clunk', T.at('metric') + 1.3, .12]] },
  gl_calc: { draw: gl_calc, cues: (T, d) => [['wash', 0, .05, 0, d], ['scratch', T.at('calculated'), .08, 0, .9], ['hit', T.at('kilograms') + .3, .16]] },
  gl_depart: { draw: gl_depart, cues: (T, d) => [['wash', 0, .06, 0, d], ['whoosh', .3, .12], ['clunk', 1.0, .1]] },
  gl_tank: { draw: gl_tank, cues: (T, d) => [['wash', 0, .05, 0, d], ['heart', 0, .14, 0, d], ['hit', T.at('less'), .16]] },
  gl_glide: { draw: gl_glide, cues: (T, d) => [['wash', 0, .1, 0, d], ['hit', T.at('died'), .22]] },
  gl_pearson: { draw: gl_pearson, cues: (T, d) => [['wash', 0, .06, 0, d], ['heart', 0, .1, 0, d], ['shimmer', T.at('glider'), .12]] },
  gl_quintal: { draw: gl_quintal, cues: (T, d) => [['wash', 0, .06, 0, d], ['heart', 0, .1, 0, d]] },
  gl_remember: { draw: gl_remember, cues: (T, d) => [['wash', 0, .08, 0, d], ['shimmer', .2, .12], ['crackle', 0, .05, 0, d]] },
  gl_track: { draw: gl_track, cues: (T, d) => [['wash', 0, .06, 0, d], ['whoosh', .2, .14], ['whoosh', 1.1, .12], ['hit', .3, .14]] },
  gl_crowd: { draw: gl_crowd, cues: (T, d) => [['wash', 0, .06, 0, d], ['birds', 0, .05, 0, d], ['rise', 0, .08, 0, d]] }
});
