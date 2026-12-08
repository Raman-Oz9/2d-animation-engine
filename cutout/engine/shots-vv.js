// VESNA: shots. Scale book: 1 m = 294 px. Vesna s=.60 (1.65 m), Honke s=.64. DC-9: ~36 m long = 650 units drawn, shown at constant size per shot.
'use strict';
Object.assign(OUTFITS, {
  vvV: Object.assign({}, OUTFITS.pxD, { style: 'suit', coat: ['#2d5aa6', '#14306a'], shirtCol: '#f4f0e6', tie: null, legs: ['#2d5aa6', '#14306a'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#3a2418', '#150c08'], skin: ['#efc5a2', '#b98862'], glasses: false, beard: null, scarf: ['#d8483a', '#7a1a12'], woman: true, long: true, ponytail: false }),
  vvH: Object.assign({}, OUTFITS.pxD, { style: 'shirt', coat: ['#6e5c42', '#3a2e1e'], legs: ['#3a3a34', '#18181a'], boot: ['#1c1610', '#0a0806'], cap: ['#4a3a2a', '#24180e'], hair: ['#8a8a8a', '#505050'], skin: ['#e0b08a', '#a87a56'], glasses: false, beard: null, scarf: ['#8a8a8a', '#505050'] })
});
const vvPer = (g, x, y, s, pose, out, face) => { fill(g, oval(x, y + 6, 70 * s / .62, 10), 'rgba(0,0,0,.35)'); bxPer(g, x, y, s, pose, out, face); };
const vvSteel = { base: '#c8d0d6', shade: '#6a757c', light: [-.5, -.8], depth: 5, lw: 4 };
// ---- DC-9, side view, nose right. parts: {nose,mid,tail}: [dx,dy,rot] offsets; only: draw a single piece ----
function vvJag(x0, seed) { const a = []; for (let i = 0; i <= 18; i++) a.push([x0 + (hash(i * 3.1 + seed) - .5) * 34, -320 + i * 36]); return a; }
function vvFull(g, o) {
  // far engine + far tailplane
  cel(g, smooth([[-130, -50], [-150, -64], [-250, -62], [-262, -48], [-250, -34], [-150, -34]]), { base: '#aeb4be', shade: '#6a707c', light: [-.5, -.8], depth: 4, lw: 3 });
  cel(g, poly([[-332, -206], [-250, -226], [-238, -214], [-318, -196]]), { base: '#c6cad2', shade: '#7a808c', light: [-.5, -.8], depth: 3, lw: 3 });
  // near wing (low, swept)
  cel(g, poly([[110, 34], [-10, 36], [-176, 104], [-140, 108], [-30, 72], [60, 46]]), { base: '#d4d8e0', shade: '#7e8492', light: [-.5, -.8], depth: 8, lw: 5 });
  line(g, [[96, 40], [-140, 100]], 'rgba(60,70,90,.35)', 3, 1, false); cel(g, poly([[-150, 98], [-182, 112], [-172, 114], [-138, 106]]), { base: '#c43a2e', shade: '#6a1a12', light: [-.5, -.8], depth: 3, lw: 3 });
  // fuselage
  const fus = smooth([[-348, -22], [-300, -40], [-120, -46], [120, -46], [226, -38], [290, -14], [304, 6], [272, 28], [200, 40], [100, 44], [-120, 44], [-250, 34], [-334, 10]], true, 1 / 6);
  cel(g, fus, { base: '#f4f6fa', shade: '#8c93a2', light: [-.5, -.8], depth: 14, lw: 6 });
  g.save(); g.clip(fus); fill(g, box(-360, 18, 700, 40), '#aab2c2', .5); line(g, [[-360, 12], [330, 8]], '#2a5fc0', 14, 1, false); line(g, [[-360, 27], [330, 23]], '#9ad0ff', 4, 1, false);
  for (let i = 0; i < 19; i++) fill(g, box(-232 + i * 23, -24, 12, 16, 4), '#1c2640'); fill(g, poly([[238, -30], [262, -28], [276, -14], [244, -14]]), '#14203a'); fill(g, poly([[210, -34], [234, -32], [240, -16], [214, -16]]), '#1a2848'); line(g, [[150, -44], [150, 40]], 'rgba(0,0,0,.2)', 2, 1, false); line(g, [[176, -40], [176, 12]], 'rgba(60,70,90,.55)', 3, 1, false); line(g, [[200, -40], [200, 12]], 'rgba(60,70,90,.55)', 3, 1, false); line(g, [[176, -40], [200, -40]], 'rgba(60,70,90,.55)', 3, 1, false); line(g, [[176, 12], [200, 12]], 'rgba(60,70,90,.55)', 3, 1, false);
  fill(g, box(-360, -46, 700, 16), 'rgba(255,255,255,.35)'); g.restore();
  // rear engine on the near side of the tail + pylon
  cel(g, poly([[-130, -4], [-170, -10], [-170, 12], [-130, 14]]), { base: '#c8ccd4', shade: '#7a808c', light: [-.5, -.8], depth: 3, lw: 3 });
  cel(g, smooth([[-124, 0], [-142, -18], [-248, -18], [-262, 0], [-248, 22], [-142, 22], [-124, 14]]), { base: '#e6e9ee', shade: '#868c9a', light: [-.5, -.8], depth: 8, lw: 5 }); fill(g, oval(-130, 2, 10, 17), '#7e8492'); fill(g, oval(-132, 2, 6, 12), '#14161c'); line(g, [[-246, 6], [-258, 4]], '#6a707c', 6, 1, false);
  // T-tail
  cel(g, poly([[-246, -42], [-326, -214], [-270, -218], [-196, -44]]), { base: '#f4f6fa', shade: '#8c93a2', light: [-.5, -.8], depth: 8, lw: 5 }); cel(g, poly([[-262, -78], [-310, -190], [-282, -194], [-226, -80]]), { base: '#2a5fc0', shade: '#12306a', light: [-.5, -.8], depth: 4, lw: 3 }); line(g, [[-300, -160], [-244, -150]], '#ffffff', 8, 1, false);
  cel(g, poly([[-372, -208], [-252, -230], [-236, -216], [-352, -196]]), { base: '#e4e8ee', shade: '#7e8492', light: [-.5, -.8], depth: 4, lw: 4 });
}
function vvJet(g, x, y, s, bank, o = {}) {
  g.save(); g.translate(x, y); g.rotate(bank); g.scale(s, s);
  const P = o.parts;
  if (!P && !o.only) vvFull(g, o);
  else {
    const R = { nose: { cx: 210, cy: 0, edge: x2 => [[300, -330], [300, 330], ...vvJag(120, 1).reverse()] }, mid: { cx: 0, cy: 0 }, tail: { cx: -240, cy: 0 } };
    const e1 = vvJag(120, 1), e2 = vvJag(-135, 5);
    const clip = { nose: [...[[420, -330]], ...e1, [420, 330]], mid: [...e1, ...e2.slice().reverse()], tail: [...[[-480, -330]], ...e2, [-480, 330]] };
    for (const nm of ['mid', 'nose', 'tail']) { if (o.only && o.only !== nm) continue; const p = (P && P[nm]) || [0, 0, 0]; g.save(); g.translate(R[nm].cx + p[0], R[nm].cy + p[1]); g.rotate(p[2]); g.translate(-R[nm].cx, -R[nm].cy);
      g.beginPath(); const c0 = clip[nm]; g.moveTo(c0[0][0], c0[0][1]); for (const q of c0) g.lineTo(q[0], q[1]); g.closePath(); g.save(); g.clip(); vvFull(g, o); g.restore();
      // torn metal edge
      const edges = nm === 'nose' ? [e1] : nm === 'tail' ? [e2] : [e1, e2]; for (const E of edges) { const ys = E.filter(q => q[1] > -60 && q[1] < 60); g.strokeStyle = 'rgba(30,30,38,.8)'; g.lineWidth = 6; g.beginPath(); ys.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); }
      g.restore(); }
  }
  g.restore();
}
function vvFire(g, x, y, r, t, a = 1) { for (let i = 0; i < 4; i++) { const k = 1 - i * .2, w = Math.sin(t * 20 + i * 2) * .08; glow(g, x + (i - 1.5) * 6, y - i * r * .08, r * k * (1 + w), i < 2 ? '255,150,50' : '255,230,150', (.7 - i * .12) * a); } }
// ---- sky / clouds ----
function vvSky(c, cam, t, o = {}) {
  const top = o.top || '#0e1a3e', mid = o.mid || '#5a5a98', bot = o.bot || '#f0a878', sc = (sp, w) => ((((-t * sp) % w) + w) % w);
  jhLayer(c, cam, .35, g => { g.fillStyle = vgrad(g, -1400, 2200, [[0, top], [.55, mid], [1, bot]]); g.fillRect(-2600, -2600, 6400, 5400); glow(g, 540, o.sun || 1500, 900, '255,200,140', .5); for (let i = 0; i < 40; i++) fill(g, circle(-900 + hash(i) * 2800, -800 + hash(i + 9) * 1200, 1.2 + hash(i + 3) * 1.8), '#fff', .6 * (o.stars === undefined ? 1 : o.stars)); });
  jhLayer(c, cam, .6, g => { for (let i = 0; i < 10; i++) { const cx = ((i * 420 + sc(o.cs || 60, 4200)) % 4200) - 1300, cy = (o.cy || 1100) + hash(i) * 600; fill(g, oval(cx, cy, 300, 46), 'rgba(255,230,230,.33)'); fill(g, oval(cx + 120, cy - 26, 190, 38), 'rgba(255,240,236,.3)'); } });
}
function vvClouds(c, cam, t, sp, a, y0, blur) { jhLayer(c, cam, 1.4, g => { g.save(); if (blur) g.filter = 'blur(' + blur + 'px)'; for (let i = 0; i < 7; i++) { const w = 6300, cx = ((((i * 900 + t * sp) % w) + w) % w) - 1500, cy = y0 + hash(i + 4) * 1500; fill(g, oval(cx, cy, 420, 60), 'rgba(255,255,255,' + a + ')'); fill(g, oval(cx + 150, cy - 30, 260, 50), 'rgba(255,255,255,' + a + ')'); } g.restore(); }); }
// ================= BEAT hook =================
function vv_sky(c, t, d, T) { // the tail section tumbling out of the sky; camera drops with it
  const tp = T.at('parachute'), tl = T.at('lived'), fall = t * 520, cam = bxCam(t, [[0, 540, 1000, .9], [tp - .2, 540, 1150, 1.0], [d, 540, 1500, 1.1]]);
  vvSky(c, cam, t, { top: '#0a1230', mid: '#3a4a88', bot: '#d89878', cs: 0, cy: 1600 });
  vvClouds(c, cam, t, 0, .0, 0);
  jhLayer(c, cam, 1.0, g => { const ty = 1050 + fall * .25, rot = .9 + Math.sin(t * 1.6) * .12 + t * .35; g.save(); g.translate(540 + Math.sin(t * 1.3) * 40, ty); g.rotate(rot); g.scale(1.9, 1.9); vvJet(g, 240, 0, 1.0, 0, { only: 'tail' }); g.restore();
    for (let i = 0; i < 16; i++) { const u = (t * .8 + i / 16) % 1; line(g, [[120 + i * 55, ty - 500 - u * 600], [120 + i * 55, ty - 400 - u * 600]], 'rgba(255,255,255,.35)', 4, 1, false); } });
  jhLayer(c, cam, 1.5, g => { g.save(); g.filter = 'blur(6px)'; for (let i = 0; i < 6; i++) { const u = (t * .9 + i / 6) % 1; fill(g, oval(100 + i * 180, 2200 - u * 2200, 200, 30), 'rgba(255,255,255,.3)'); } g.restore(); });
  shade(c, .06); const m = Math.round(10160 * ease(seg(t, 0, d)));
  chip(c, bxWin(t, tp - .1, tl - .1, .2, .2), 'NO PARACHUTE', '#ff9a80', 330, 104); mgStamp(c, Math.min(1, seg(t, .2, .8)) * Math.max(0, Math.min(1, (d - t) / .3)), 0, '1972', 'Czechoslovakia');
  c.save(); c.textAlign = 'right'; c.font = '64px Anton'; c.fillStyle = 'rgba(255,255,255,.9)'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 14; c.fillText(m.toLocaleString('en-US') + ' m', 1030, 1680); c.restore();
}
function vvTerminal(g, t) { // dusk apron: far sky, runway, terminal strip
  g.fillStyle = vgrad(g, -400, BX_G, [[0, '#1c2656'], [.55, '#c26a6a'], [1, '#ffc588']]); g.fillRect(-1800, -800, 4800, BX_G + 800); glow(g, 760, BX_G - 80, 700, '255,190,120', .55);
  g.fillStyle = vgrad(g, BX_G - 240, BX_G, [[0, '#2a2a44'], [1, '#1a1a2c']]); g.fillRect(-1800, BX_G - 240, 4800, 240); for (let i = 0; i < 40; i++) { fill(g, box(-1700 + i * 110, BX_G - 200 + (i % 3) * 30, 70, 120 + (i % 4) * 30), i % 2 ? '#262640' : '#1e1e36'); }
  g.fillStyle = '#3a3a44'; g.fillRect(-1800, BX_G, 4800, 700); for (let i = 0; i < 18; i++) line(g, [[-1800 + i * 240, BX_G + 120], [-1560 + i * 240, BX_G + 120]], 'rgba(255,224,120,.55)', 10, 1, false); line(g, [[-1800, BX_G], [3000, BX_G]], 'rgba(0,0,0,.4)', 6, 1, false);
}
// true-scale DC-9 forward fuselage (3.4 m diameter, door sill 1.8 m, 294 px/m): used wherever a person stands beside the aircraft
function vvFuseBig(g, base, o = {}) {
  const top = base - 1440, bot = base - 440, fus = smooth([[-900, top + 60], [-700, top], [1300, top], [1760, top + 80], [2060, top + 330], [2120, top + 560], [1960, bot - 40], [1600, bot], [-700, bot], [-900, bot - 60]], true, 1 / 7);
  cel(g, fus, { base: '#f4f6fa', shade: '#8c93a2', light: [-.5, -.8], depth: 40, lw: 8 }); g.save(); g.clip(fus);
  fill(g, box(-1000, bot - 220, 3300, 260), '#aab2c2', .55); fill(g, box(-1000, top + 560, 3300, 80), '#2a5fc0'); fill(g, box(-1000, top + 660, 3300, 14), '#9ad0ff'); fill(g, box(-1000, top, 3300, 60), 'rgba(255,255,255,.4)');
  for (let x = -520; x < 1000; x += 210) { cel(g, box(x, top + 330, 96, 126, 44), { base: '#cfd6e2', shade: '#8a92a2', light: [-.5, -.8], depth: 3, lw: 4 }); fill(g, box(x + 10, top + 342, 76, 102), '#1c2640'); fill(g, box(x + 16, top + 348, 22, 90), 'rgba(255,255,255,.18)'); }
  for (const x of [1560, 1700]) fill(g, poly([[x, top + 250], [x + 110, top + 262], [x + 130, top + 400], [x + 14, top + 396]]), '#14203a');
  const dx = 1180, dTop = base - 1090, dBot = base - 530; cel(g, box(dx, dTop, 270, dBot - dTop, 14), { base: o.open ? '#2a2a34' : '#e6eaf0', shade: '#8a92a2', light: [-.5, -.8], depth: 5, lw: 6 });
  if (o.open) { fill(g, box(dx + 14, dTop + 14, 242, dBot - dTop - 28), '#ffd890', .35); glow(g, dx + 135, (dTop + dBot) / 2, 200, '255,210,140', .5); } else { fill(g, box(dx + 90, dTop + 90, 90, 150), '#1c2640'); line(g, [[dx + 36, dBot - 160], [dx + 70, dBot - 160]], '#5a6070', 10, 1, false); }
  g.restore();
  // nose gear
  line(g, [[1880, bot - 20], [1880, base - 110]], '#aab0ba', 22, 1, false); for (const wx of [1840, 1930]) cel(g, oval(wx, base - 102, 100, 102), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 8, lw: 6 }), fill(g, oval(wx, base - 102, 44, 44), '#aab0ba');
}
function vvStairs(g, base, x0, x1, rise) { // airstairs from the apron up to the door sill
  const n = 18, sw = (x1 - x0) / n, sh = rise / n; cel(g, poly([[x0, base], [x1, base - rise], [x1 + 40, base - rise], [x1 + 40, base], ]), { base: '#9aa2ae', shade: '#4a525e', light: [-.5, -.8], depth: 8, lw: 6 });
  for (let i = 0; i < n; i++) { const sx = x0 + i * sw, sy = base - (i + 1) * sh; cel(g, box(sx, sy, sw + 4, 10, 2), { base: '#d4d8e0', shade: '#7a828e', light: [-.5, -.8], depth: 2, lw: 3 }); }
  line(g, [[x0, base - 300], [x1 + 40, base - rise - 290]], '#b8bec8', 12, 1, false); line(g, [[x0 + 40, base - 300], [x0 + 40, base]], '#8a92a0', 10, 1, false); line(g, [[x1, base - rise - 290], [x1, base - rise]], '#8a92a0', 10, 1, false);
  for (const wx of [x0 + 120, x1 - 30]) cel(g, oval(wx, base - 28, 30, 30), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 4 });
}
function vv_plane(c, t, d, T) { // 'supposed': the airliner towers over her; camera tilts up its side
  const cam = bxCam(t, [[0, 420, 1500, 1.0], [d, 900, 1000, .72]]), b = BX_G + 60;
  jhFar(c, cam, g => vvTerminal(g, t));
  jhMid(c, cam, g => { fill(g, box(-1800, b, 4800, 700), '#3a3a44'); vvFuseBig(g, b, { open: 0 }); vvStairs(g, b, 380, 1150, 530); fill(g, oval(500, b + 14, 900, 24), 'rgba(0,0,0,.3)');
    vvPer(g, 210, b + 20, .6, Object.assign(bxE('watch', t, 'surprise', .9, { ph: 2 }), { handF: [90, -430], handB: [40, -260] }), 'vvV', 1); cel(g, box(150, b - 130, 30, 66, 5), { base: '#6a3a22', shade: '#2e1608', light: [-.5, -.8], depth: 3, lw: 3 }); });
  shade(c, .08); chip(c, bxWin(t, .15, d, .25), 'NOT HER FLIGHT', '#ffd890', 330, 104);
}
// ================= BEAT setup =================
function vv_name(c, t, d, T) { // Vesna centred, camera pushes in
  const cam = bxCam(t, [[0, 540, 1240, 1.45], [d, 540, 1210, 1.9]]);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#32426a', '#121a34'], floor: ['#22263a', '#0a0c18'], plank: 220 }); for (let k = 0; k < 2; k++) { const wx = 160 + k * 760; cel(g, box(wx - 150, 560, 300, 520, 4), { base: '#4a5a80', shade: '#1a2240', light: [-.5, -.8], depth: 5, lw: 5 }); fill(g, box(wx - 134, 576, 268, 488), vgrad(g, 576, 1064, [[0, '#2a3a78'], [1, '#e89a6a']])); line(g, [[wx, 576], [wx, 1064]], '#1a2240', 6, 1, false); line(g, [[wx - 134, 820], [wx + 134, 820]], '#1a2240', 6, 1, false); } glow(g, 540, 980, 600, '255,190,140', .18);
    vvPer(g, 540, BX_G, .6, Object.assign(bxE('watch', t, 'smile', 1, { ph: 1 }), { handF: [70, -400] }), 'vvV', 1); }); shade(c, .06);
  mgStamp(c, Math.min(1, seg(t, .2, .8)) * Math.max(0, Math.min(1, (d - t) / .3)), 0, 'Yugoslavia', 'Belgrade · 1972');
  const s = .6; if (t > s) mgLower(c, Math.min(1, seg(t, s, s + .6)) * Math.max(0, Math.min(1, (d - t) / .3)), 'Vesna Vulović', 'Flight attendant · JAT', 380);
}
function vv_roster(c, t, d, T) { // two Vesnas on the crew board; the cards swap; she is confused
  const tm = T.at('mixed'), sw = ease(seg(t, tm + .2, tm + 1.0)), cam = bxCam(t, [[0, 560, 1180, 1.25], [tm + .4, 700, 1150, 1.25], [d, 720, 1140, 1.3]]);
  bxView(c, cam, g => { jhRoom(g, t, { wall: ['#7a7a68', '#3a3a30'], floor: ['#4a4a44', '#1a1a18'], plank: 180 });
    cel(g, box(640, 600, 560, 620, 8), { base: '#2a3a2a', shade: '#0a140a', light: [-.5, -.8], depth: 8, lw: 7 }); bxText(g, 'CREW ROSTER', 920, 664, 54, '#e8e4cf');
    const card = (x, y, lab, fl, col) => { cel(g, box(x - 120, y, 240, 120, 6), { base: col || '#f2eedc', shade: '#aaa48a', light: [-.5, -.8], depth: 4, lw: 4 }); bxText(g, lab, x, y + 56, 56, '#2a2a2a'); bxText(g, fl, x, y + 102, 30, '#7a3a2a'); };
    card(780, 720, 'VESNA', 'FLIGHT 367', null); card(1060, 720, 'VESNA', 'DAY OFF', null);
    const ax = lerp(780, 1060, sw); g.save(); g.globalAlpha = .55 + .45 * sw; cel(g, box(ax - 120, 910, 240, 120, 6), { base: '#ffd890', shade: '#a8803a', light: [-.5, -.8], depth: 4, lw: 4 }); bxText(g, 'VESNA', ax, 966, 56, '#2a2a2a'); bxText(g, sw > .5 ? 'FLIGHT 367' : 'DAY OFF', ax, 1012, 30, '#7a3a2a'); g.restore();
    line(g, [[780, 850], [1060, 850]], 'rgba(255,216,144,.9)', 8, 1, false); line(g, [[1040, 830], [1064, 850], [1040, 870]], 'rgba(255,216,144,.9)', 8, 1, false); line(g, [[800, 870], [776, 850], [800, 830]], 'rgba(255,216,144,.9)', 8, 1, false);
    vvPer(g, 440, BX_G, .6, Object.assign(bxE('watch', t, sw > .6 ? 'worry' : 'surprise', 1, { ph: 2 }), { handF: [120, -430] }), 'vvV', 1); }); shade(c, .06);
  chip(c, bxWin(t, tm - .1, d, .2), 'TWO VESNAS', '#ffd890', 250, 110);
}
function vv_board(c, t, d, T) { // 'put' ... 'wrong flight': Vesna climbs the airstairs into the DC-9 (true scale)
  const u = ease(seg(t, .1, d - .2)), b = BX_G + 60, x0 = 380, x1 = 1150, px = lerp(300, 1130, u), stepY = Math.max(0, Math.min(1, (px - x0) / (x1 - x0))) * 530, cam = bxCam(t, [[0, 560, 1400, 1.0], [d, 1020, 1020, 1.0]]);
  jhFar(c, cam, g => vvTerminal(g, t));
  jhMid(c, cam, g => { fill(g, box(-1800, b, 4800, 700), '#3a3a44'); vvFuseBig(g, b, { open: 1 }); vvStairs(g, b, x0, x1, 530);
    vvPer(g, px, b - stepY + 8, .6, Object.assign(bxE('march', t, 'worry', .9, { wph: t * 1.5 }), { handB: [60, -280], handF: [110, -330] }), 'vvV', 1); cel(g, box(px - 52, b - stepY - 118, 30, 66, 5), { base: '#6a3a22', shade: '#2e1608', light: [-.5, -.8], depth: 3, lw: 3 }); });
  shade(c, .08); chip(c, bxWin(t, .55, d, .25), 'THE WRONG FLIGHT', '#ff9a80', 330, 100);
}
