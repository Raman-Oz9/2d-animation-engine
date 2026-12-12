// FLAT VECTOR EDITORIAL scenes for "The Letters From a Dead Son" (first 6 shots).
'use strict';
const FA = { woman: true, skin: '#e2b08e', top: '#8c3a46', sleeve: '#8c3a46', skirt: '#7a2f3d', pants: '#5b434c', shawl: '#43587a', hairFront: '#d3d0d8', hairBack: '#bdb9c4', bun: true, glasses: true, wrinkle: true, shoe: '#2a1d22', tl: 114, build: 1 };
const FH = { skin: '#d8a784', top: '#33415e', sleeve: '#33415e', pants: '#272c3f', shirt: '#efe7d6', tie: '#a3303a', vee: true, hairFront: '#2c2622', cap: '#4f4a3a', shoe: '#17131a', glasses: true, build: 1.04, coatLen: 36, tl: 122, wrinkle: true };
const FHn = Object.assign({}, FH, { cap: null, hairFront: '#2c2622' });
let FV_NOISE = null;
function fvGain() { if (FV_NOISE) return FV_NOISE; const n = document.createElement('canvas'); n.width = n.height = 256; const x = n.getContext('2d'), im = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = 118 + Math.floor(hash(i * 1.37) * 40); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); return FV_NOISE = n; }
function fvGrade(c, t, o = {}) {
  const cv = c.canvas; c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'screen'; c.globalAlpha = o.bloom === undefined ? .3 : o.bloom; c.filter = `blur(${Math.round(26 * SCALE)}px) brightness(1.25) saturate(1.2)`; c.drawImage(cv, 0, 0); c.filter = 'none';
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.restore();
  c.save(); c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  let gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, o.top || 'rgba(20,40,90,.20)'); gr.addColorStop(.55, 'rgba(0,0,0,0)'); gr.addColorStop(1, o.bot || 'rgba(255,150,70,.10)'); c.globalCompositeOperation = 'soft-light'; c.fillStyle = gr; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'overlay'; c.globalAlpha = .07; c.fillStyle = c.createPattern(fvGain(), 'repeat'); c.translate(Math.floor(t * 24 % 4) * 37, Math.floor(t * 24 % 3) * 51); c.fillRect(-100, -100, W + 200, H + 200); c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const v = c.createRadialGradient(540, 930, 520, 540, 960, 1250); v.addColorStop(0, 'rgba(6,4,14,0)'); v.addColorStop(1, `rgba(6,4,14,${o.vig === undefined ? .5 : o.vig})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore();
}
// ---- world kit ----
function fvSky(g, stops, sx, sy, sr, t, o = {}) {
  g.fillStyle = vgrad(g, -700, 1700, stops); g.fillRect(-2600, -1400, 6400, 3800);
  glow(g, sx, sy, sr * 7, o.glow || '255,170,110', .42); glow(g, sx, sy, sr * 3, o.glow2 || '255,205,150', .55);
  const sg = g.createRadialGradient(sx, sy, 0, sx, sy, sr); sg.addColorStop(0, '#fff6dc'); sg.addColorStop(1, o.disc || '#ffd89a'); g.fillStyle = sg; g.beginPath(); g.arc(sx, sy, sr, 0, 6.3); g.fill();
}
function fvRGBA(h, a) { const p = i => parseInt(h.slice(i, i + 2), 16); return `rgba(${p(1)},${p(3)},${p(5)},${a})`; }
function fvCloud(g, x, y, w, h, lit, shd, t = 0) {   // cloud bank: smooth lumpy top, tapered ends, lit crown over a shaded belly
  const n = 9, top = [], bot = []; for (let i = 0; i <= n; i++) { const u = i / n, e = Math.sin(u * Math.PI), nz = .62 + .38 * hash(i * 2.3 + x * .013); top.push([x + (u - .5) * w, y - e * h * nz]); bot.push([x + (u - .5) * w, y + e * h * .16]); }
  const pts = top.concat(bot.reverse().slice(1, -1)), path = fvSm(pts), gr = g.createLinearGradient(0, y - h, 0, y + h * .2); gr.addColorStop(0, fvRGBA(lit, .96)); gr.addColorStop(.55, fvRGBA(lit, .92)); gr.addColorStop(1, fvRGBA(shd, .92));
  g.fillStyle = gr; g.fill(path); g.save(); g.clip(path); g.globalAlpha = .5; g.fillStyle = shd; g.beginPath(); g.ellipse(x + w * .08, y + h * .3, w * .46, h * .55, 0, 0, 6.3); g.fill(); g.restore();
}
function fvRidge(g, y, amp, c1, c2, seed, o = {}) {
  const p = new Path2D(); p.moveTo(-2700, 2600); for (let x = -2700; x <= 3700; x += 40) p.lineTo(x, y - amp * (.5 + .5 * (Math.sin(x * .0021 + seed) * .55 + Math.sin(x * .0057 + seed * 2.3) * .3 + Math.sin(x * .013 + seed * 4) * .15)));
  p.lineTo(3700, 2600); p.closePath(); g.fillStyle = vgrad(g, y - amp, y + 260, [[0, c1], [1, c2]]); g.fill(p); if (o.rim) { g.save(); g.clip(p); g.strokeStyle = o.rim; g.lineWidth = 3; g.stroke(p); g.restore(); }
}
function fvTree(g, x, y, s, c1, c2, sway = 0, trunk = '#3a2a2e') {
  g.save(); g.translate(x, y); g.scale(s, s); fvLimb(g, [0, 0], [sway * .15, -190], 28, 15, trunk, { hi: .12 });
  const blobs = [[0, -270, 108], [-84, -214, 78], [84, -222, 82], [-34, -330, 74], [46, -318, 70]];
  g.fillStyle = c1; blobs.forEach(([a, b, r]) => { g.beginPath(); g.arc(a + sway * .5, b, r, 0, 6.3); g.fill(); });
  g.fillStyle = c2; blobs.forEach(([a, b, r]) => { g.beginPath(); g.arc(a + sway * .5 - r * .16, b - r * .2, r * .8, 0, 6.3); g.fill(); });
  g.fillStyle = fvMix(c2, '#fff4d0', .25); blobs.forEach(([a, b, r], i) => { g.beginPath(); g.arc(a + sway * .5 - r * .3, b - r * .42, r * .38, 0, 6.3); g.fill(); }); g.restore();
}
function fvHouse(g, x, y, w, h, wall, roof, lit, t, o = {}) {
  const side = o.side || 70; fvPoly(g, [[x, y], [x, y - h], [x + w, y - h], [x + w, y]], wall, { hi: .14, lo: .28 });
    fvPoly(g, [[x - 34, y - h + 8], [x + w / 2, y - h - w * .34], [x + w + 34, y - h + 8]], roof, { hi: .2, lo: .35 });
  if (o.chim !== false) fvPoly(g, [[x + w * .66, y - h - w * .2], [x + w * .66, y - h - w * .46], [x + w * .78, y - h - w * .46], [x + w * .78, y - h - w * .16]], fvMix(wall, '#000', .25), { hi: .1 });
  [.18, .62].forEach((k, i) => { const wx = x + w * k, wy = y - h * .72, ww = w * .2, wh = h * .38; if (lit) glow(g, wx + ww / 2, wy + wh / 2, 220, '255,176,80', .55);
    g.fillStyle = lit ? vgrad(g, wy, wy + wh, [[0, '#ffe39a'], [1, '#f5a84a']]) : '#26324c'; g.fillRect(wx, wy, ww, wh); g.fillStyle = fvMix(wall, '#000', .45); g.fillRect(wx + ww / 2 - 2, wy, 4, wh); g.fillRect(wx, wy + wh / 2 - 2, ww, 4); g.fillRect(wx - 4, wy + wh, ww + 8, 6); });
  fvPoly(g, [[x + w * .42, y], [x + w * .42, y - h * .5], [x + w * .54, y - h * .5], [x + w * .54, y]], fvMix(roof, '#000', .15), { hi: .1 });
}
function fvMotes(g, t, n, x0, y0, w, h, col = '255,226,170', r = 3) { for (let i = 0; i < n; i++) { const x = x0 + ((hash(i * 2.1) * w + t * (8 + hash(i) * 16)) % w), y = y0 + hash(i * 5.3) * h + Math.sin(t * .8 + i) * 16, a = .35 + .35 * Math.sin(t * 1.3 + i * 2); glow(g, x, y, r * 5, col, a * .35); g.fillStyle = `rgba(${col},${a})`; g.beginPath(); g.arc(x, y, r * (.5 + hash(i) * .7), 0, 6.3); g.fill(); } }
function fvShafts(g, sx, sy, t, n, rgb, a) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const ang = Math.PI * (.05 + .9 * i / n) + Math.sin(t * .3 + i) * .02, w = .05 + hash(i) * .04, gr = g.createLinearGradient(sx, sy, sx + Math.cos(ang) * 2400, sy + Math.sin(ang) * 2400); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(ang - w) * 2800, sy + Math.sin(ang - w) * 2800); g.lineTo(sx + Math.cos(ang + w) * 2800, sy + Math.sin(ang + w) * 2800); g.fill(); } g.restore(); }
function fvGrassFG(g, y, t, col, n = 0) { const p = new Path2D(); p.moveTo(-900, 2200); for (let x = -900; x <= 2200; x += 30) p.lineTo(x, y + 40 - 60 * (.5 + .5 * Math.sin(x * .0043 + 1.3) * Math.sin(x * .0021)) - 34 * Math.sin(x * .011 + 2)); p.lineTo(2200, 2200); p.closePath(); g.fillStyle = vgrad(g, y - 40, y + 260, [[0, col], [1, '#04060e']]); g.fill(p); }
function fvChair(g, J, o = {}) {
  const hx = J.H[0], hy = J.H[1] + 12, wood = o.wood || '#6b4630', dk = fvMix(wood, '#000', .3);
  fvLimb(g, [hx - 30, hy], [hx - 62, hy - 190], 14, 12, dk, { norim: true }); fvLimb(g, [hx - 8, hy + 14], [hx - 16, 6], 12, 10, dk, { norim: true });
  fvFill(g, [[hx - 64, hy - 160], [hx - 40, hy - 170], [hx - 30, hy - 30], [hx - 56, hy - 28]], fvMix(wood, '#fff', .08), { hi: .1 });
  fvFill(g, [[hx - 50, hy - 2], [hx + 56, hy - 4], [hx + 62, hy + 10], [hx - 50, hy + 14]], wood, { hi: .16 }); fvLimb(g, [hx + 54, hy + 8], [hx + 58, 6], 12, 10, wood, {});
  if (o.rock !== false) { g.strokeStyle = wood; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.ellipse(hx, -40, 92, 46, 0, .5, 2.64); g.stroke(); }
}
function fvLetter(g, x, y, rot, s = 1, open = true) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); fvPoly(g, [[-30, -20], [30, -20], [30, 20], [-30, 20]], '#f3ead3', { hi: .1, lo: .22 }); g.strokeStyle = 'rgba(80,60,40,.55)'; g.lineWidth = 2; if (open) { for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-22, -9 + i * 7); g.lineTo(18 - (i % 2) * 8, -9 + i * 7); g.stroke(); } } else { g.beginPath(); g.moveTo(-30, -20); g.lineTo(0, 4); g.lineTo(30, -20); g.stroke(); fvPoly(g, [[10, 8], [24, 8], [24, 16], [10, 16]], '#b33a3a', { flat: true }); } g.restore(); }
const fvEase = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
function fvGait(t, ta, ramp = .45, f = 1.25) { let cyc = 0; const dt = 1 / 60; for (let u = 0; u < t; u += dt) cyc += f * (u < ta ? 1 : Math.max(0, 1 - (u - ta) / ramp)) * dt; return { ph: cyc, sp: t < ta ? 1 : Math.max(0, 1 - (t - ta) / ramp) }; }
const FVSTEP = 2 * 46 / .6;
// ---- shots ----
function fvMailbox(g, x, y, h, flagUp, t = 0) {
  fvLimb(g, [x, y], [x, y - h], 26, 20, '#4a3430', { hi: .14 });
  fvFill(g, [[x - 74, y - h + 14], [x - 74, y - h - 50], [x - 52, y - h - 92], [x - 6, y - h - 108], [x + 52, y - h - 92], [x + 76, y - h - 50], [x + 76, y - h + 14], [x, y - h + 24]], '#3d6a96', { hi: .3 });
  fvFill(g, [[x + 50, y - h - 90], [x + 74, y - h - 50], [x + 74, y - h + 8], [x + 50, y - h + 14]], '#2c4f74', { flat: true });
  g.save(); g.translate(x + 84, y - h - 64); g.rotate(flagUp ? -1.45 : 0); fvPoly(g, [[-5, 0], [5, 0], [5, 58], [-5, 58]], '#c9402e', { hi: .2 }); fvPoly(g, [[5, 44], [34, 44], [34, 62], [5, 62]], '#c9402e', { hi: .2 }); g.restore();
}
function fvArmchair(g, J, col) {
  const x = J.H[0], y = J.H[1], dk = fvMix(col, '#000', .32);
  fvFill(g, [[x - 118, y + 76], [x - 120, y - 120], [x - 96, y - 200], [x - 40, y - 230], [x + 6, y - 200], [x + 14, y - 110], [x + 4, y + 70]], dk, { hi: .12, lo: .3 });
  fvFill(g, [[x - 112, y + 80], [x - 116, y - 112], [x - 94, y - 188], [x - 44, y - 214], [x - 8, y - 190], [x - 2, y - 100], [x - 6, y + 74]], col, { hi: .24 });
  fvFill(g, [[x - 100, y + 30], [x + 76, y + 24], [x + 96, y + 52], [x + 88, y + 100], [x - 100, y + 104]], col, { hi: .26 }); fvFill(g, [[x - 20, y - 20], [x + 66, y - 30], [x + 76, y + 14], [x - 20, y + 24]], dk, { flat: true, hi: 0 });
  fvFill(g, [[x - 34, y + 10], [x + 70, y + 4], [x + 82, y + 34], [x + 70, y + 44], [x - 34, y + 50]], fvMix(col, '#fff', .06), { hi: .3 });
  fvLimb(g, [x - 80, y + 100], [x - 88, 4], 20, 16, '#2e1c1c', { norim: true }); fvLimb(g, [x + 70, y + 100], [x + 76, 4], 20, 16, '#2e1c1c', { norim: true });
}
function fvStreak(g, y, h, col, a) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.fillRect(-2600, y, 6400, h); g.restore(); }
function fv_porch(c, t, d, T) {
  FVLD = [.62, -.55];
  const cam = bxCam(t, [[0, 640, 1290, 1.0], [d, 640, 1330, 1.38]]), rock = Math.sin(t * 2.0) * .026;
  cuView(c, cam, (L, g) => {
    L(.2, g => { fvSky(g, [[0, '#1b2c52'], [.4, '#9a5a74'], [.74, '#f2976a'], [1, '#ffd08a']], 900, 1180, 150, t); fvCloud(g, 260 + t * 6, 600, 1100, 150, '#f4a58a', '#5a4c7a'); fvCloud(g, 1000 + t * 4, 860, 900, 130, '#ffc696', '#7c5a7c'); fvCloud(g, 160 + t * 3, 1030, 800, 100, '#ffdcaa', '#a2667a'); fvMotes(g, t, 12, -200, 300, 1500, 800, '255,220,160', 2); });
    L(.5, g => fvRidge(g, 1340, 230, '#6d8794', '#3a5468', 3, { rim: 'rgba(255,205,150,.55)' }));
    L(.75, g => { fvRidge(g, 1450, 150, '#3d5a6c', '#223646', 8, { rim: 'rgba(255,190,130,.4)' }); fvTree(g, 1130, 1480, 1.1, '#1f3544', '#37596a', Math.sin(t) * 6); fvTree(g, 1290, 1490, .8, '#1f3544', '#37596a', Math.sin(t + 1) * 6); });
    L(1, g => {
      g.fillStyle = vgrad(g, 1480, 1920, [[0, '#4a3438'], [1, '#2a1e26']]); g.fillRect(-2600, 1490, 6400, 600);
      fvPoly(g, [[-760, 1000], [-760, 1500], [1000, 1500], [1000, 1000]], '#a3694e', { hi: .16, lo: .32 }); for (let i = 0; i < 24; i++) { g.fillStyle = 'rgba(40,16,22,.2)'; g.fillRect(-760 + i * 74, 1000, 3, 500); }
      fvPoly(g, [[-800, 1000], [1040, 1000], [1040, 960], [-800, 960]], '#5a3436', { hi: .2 }); fvPoly(g, [[-800, 1000], [1040, 1000], [1040, 1020], [-800, 1020]], '#2c1a22', { flat: true });
      fvPoly(g, [[-190, 1130], [-190, 1340], [310, 1340], [310, 1130]], '#3c2430', { flat: true }); g.fillStyle = vgrad(g, 1140, 1330, [[0, '#ffe39a'], [1, '#f3a64a']]); g.fillRect(-170, 1150, 460, 170); glow(g, 60, 1240, 440, '255,176,80', .6); g.fillStyle = '#4a2c2e'; g.fillRect(55, 1150, 10, 170); g.fillRect(-170, 1230, 460, 9);
      fvPoly(g, [[-760, 1500], [-760, 1470], [1010, 1470], [1010, 1500]], '#6a423e', { hi: .12 }); fvPoly(g, [[-760, 1514], [-760, 1500], [1010, 1500], [1010, 1514]], '#2a1a22', { flat: true });
      for (let i = 0; i < 6; i++) fvLimb(g, [-300 + i * 250, 1500], [-300 + i * 250, 1330], 18, 16, '#7a4c46', { hi: .14 }); fvLimb(g, [-300, 1340], [950, 1340], 14, 14, '#7a4c46', { hi: .14 });
      glow(g, 860, 1160, 220, '255,190,100', .5 + .05 * Math.sin(t * 9)); fvLimb(g, [860, 1040], [860, 1110], 6, 6, '#2a1a1a', { flat: true }); fvFill(g, [[838, 1110], [882, 1110], [874, 1180], [846, 1180]], '#ffd07a', { flat: true });
      g.save(); g.translate(600, 1500); g.rotate(rock); g.translate(-600, -1500);
      fvPerson(g, 600, 1500, 1.2, 1, { hip: 100, hx: -6, lean: -.1 + Math.sin(t * 1.4) * .012, nod: .04 + Math.sin(t * .8) * .03, foot: [[88, 11], [74, 11]], arm: [{ h: [58, 114], pole: [-.2, 1] }, { h: [46, 108], pole: [-.2, 1] }], t, face: { mood: .35, look: [1, 0], blink: Math.sin(t * 2.3) > .96 ? 1 : 0 },
        pre: (g2, J) => fvChair(g2, J), props: (g2, J) => fvLetter(g2, J.arms[0].Hd[0] + 4, J.arms[0].Hd[1] - 8, -.25, .8, false) }, FA);
      g.restore(); fvShafts(g, 900, 1180, t, 7, '255,190,120', .03); });
    L(1.25, g => fvGrassFG(g, 1800, t, '#0a0e1c'));
  });
  fvGrade(c, t);
}
function fv_letters(c, t, d, T) {
  FVLD = [.62, -.55];
  const ta = d * .66, sc = 1.2, gE = fvGait(99, ta), g0 = fvGait(t, ta), x0 = 840 - sc * FVSTEP * gE.ph, px = x0 + sc * FVSTEP * g0.ph, reach = fvEase((t - d * .7) / (d * .12)), pull = fvEase((t - d * .84) / (d * .12));
  const cam = bxCam(t, [[0, x0 + 200, 1250, 1.0], [ta, 760, 1250, 1.08], [d, 880, 1220, 1.32]]);
  cuView(c, cam, (L, g) => {
    L(.2, g => { fvSky(g, [[0, '#1c2f56'], [.5, '#d46a76'], [.8, '#fbae72'], [1, '#ffd994']], 700, 1080, 170, t); fvCloud(g, 260 + t * 7, 560, 1100, 160, '#ff9f8a', '#52487c'); fvCloud(g, 1000 + t * 5, 820, 900, 130, '#ffc796', '#74587e'); fvCloud(g, 300, 1000, 800, 100, '#ffdcaa', '#a4687c'); fvMotes(g, t, 10, -200, 300, 1500, 800, '255,220,160', 2); });
    L(.5, g => fvRidge(g, 1320, 240, '#6d8794', '#3a5468', 5, { rim: 'rgba(255,210,150,.55)' })); L(.75, g => { fvRidge(g, 1440, 150, '#3d5a6c', '#223646', 2, { rim: 'rgba(255,190,130,.4)' }); fvTree(g, -120, 1490, 1.2, '#1f3544', '#37596a', Math.sin(t) * 6); fvTree(g, 1500, 1490, 1.0, '#1f3544', '#37596a', Math.sin(t + 1) * 6); });
    L(1, g => {
      g.fillStyle = vgrad(g, 1470, 1920, [[0, '#3a3040'], [1, '#1c1624']]); g.fillRect(-2600, 1480, 6400, 700);
      fvPoly(g, [[-900, 1990], [-100, 1500], [1500, 1500], [1900, 1990]], '#9a7660', { hi: .18, lo: .25 }); for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(60,34,30,.12)'; g.fillRect(-700 + i * 250, 1560 + (i % 3) * 36, 150, 8); }
      fvMailbox(g, 1030, 1500, 225, pull < .1, t);
      const P = Object.assign(fvWalk(g0.ph, g0.sp), { t }); P.face = { mood: .55, look: [1, 0], blink: Math.sin(t * 2.3) > .96 ? 1 : 0 };
      if (reach > 0) { P.arm[0] = { h: [lerp(40, 106, reach) - pull * 50, lerp(110, 222, reach) + pull * 30], pole: [-.3, 1] }; P.arm[1] = { a: .1, e: .3 }; P.lean = .05 + reach * .06 - pull * .05; P.face.mood = .8;
        if (pull > .02) P.props = (g2, J) => fvLetter(g2, J.arms[0].Hd[0] + 6, J.arms[0].Hd[1] - 16, -.3, .9, false); }
      fvPerson(g, px, 1500, sc, 1, P, FA); fvShafts(g, 700, 1080, t, 7, '255,190,120', .03); });
    L(1.25, g => fvGrassFG(g, 1830, t, '#0a0e1c'));
  });
  fvGrade(c, t);
}
function fv_photo(c, t, d, T) {
  FVLD = [.7, -.4];
  const td = T.at('dead'), cd = fvEase((t - td + .1) / .9), cam = bxCam(t, [[0, 560, 1390, 1.1], [d, 600, 1350, 1.5]]), tear = fvEase((t - td) / 1.2);
  cuView(c, cam, (L, g) => {
    L(.6, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#3a2a34'], [1, '#1a1219']]); g.fillRect(-600, -300, 2400, 2600); for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? 'rgba(255,200,140,.04)' : 'rgba(0,0,0,.08)'; g.fillRect(-300 + i * 130, 0, 66, 1700); }
      fvPoly(g, [[820, 700], [820, 1180], [1100, 1180], [1100, 700]], '#4a3438', { hi: .1 }); for (let r = 0; r < 4; r++) { g.fillStyle = '#6a4a3a'; g.fillRect(826, 800 + r * 100, 270, 8); for (let k = 0; k < 5; k++) { g.fillStyle = ['#a65a4c', '#4f7a86', '#d0a45c', '#6a6a9a', '#8a3e52'][(k + r) % 5]; g.fillRect(836 + k * 48, 750 + r * 100 + (k % 2) * 14, 34, 50 - (k % 2) * 14); } }
      glow(g, 900, 980, 700, '255,176,90', .45 + .04 * Math.sin(t * 9)); fvLimb(g, [200, 1700], [200, 1050], 14, 12, '#3a2a2a', { hi: .1 }); fvFill(g, [[110, 1060], [140, 930], [260, 930], [290, 1060]], '#f0b060', { hi: .3 }); glow(g, 200, 1000, 400, '255,190,100', .5); });
    L(1, g => {
      g.fillStyle = vgrad(g, 1690, 1920, [[0, '#4a3234'], [1, '#1a1216']]); g.fillRect(-600, 1700, 2400, 500);
      fvPerson(g, 560, 1700, 1.3, 1, { hip: 112, hx: -14, lean: -.1 + Math.sin(t * 1.2) * .01, nod: .26 + cd * .1, foot: [[96, 11], [80, 11]], arm: [{ h: [76, 200], pole: [-.2, 1] }, { h: [56, 192], pole: [-.2, 1] }], t, face: { mood: -.5 * cd, brow: .6 * cd, look: [.4, 1], tear: tear > .02 ? tear : 0, blink: Math.sin(t * 2.1) > .97 ? 1 : 0 },
        pre: (g2, J) => fvArmchair(g2, J, '#8a3c46'),
        props: (g2, J) => { const a = J.arms[0].Hd, cx = a[0] + 20, cy = a[1] - 54; glow(g2, cx, cy, 260, '255,220,160', .4); fvPoly(g2, [[cx - 56, cy - 74], [cx + 56, cy - 74], [cx + 56, cy + 74], [cx - 56, cy + 74]], '#6a4630', { hi: .24 }); fvPoly(g2, [[cx - 44, cy - 62], [cx + 44, cy - 62], [cx + 44, cy + 62], [cx - 44, cy + 62]], '#d5c7a6', { flat: true });
          fvFill(g2, [[cx - 36, cy + 62], [cx - 34, cy + 28], [cx - 16, cy + 18], [cx + 16, cy + 18], [cx + 34, cy + 28], [cx + 36, cy + 62]], '#53583e', { hi: .2 }); fvLimb(g2, [cx, cy + 14], [cx, cy + 24], 18, 18, '#c99a7c', { flat: true });
          fvFill(g2, Array.from({ length: 14 }, (_, i) => [cx + Math.cos(i / 14 * 6.283) * 17, cy - 8 + Math.sin(i / 14 * 6.283) * 21]), '#d4a384', { hi: .18 }); fvFill(g2, [[cx - 20, cy - 12], [cx - 14, cy - 30], [cx + 4, cy - 34], [cx + 22, cy - 22], [cx + 24, cy - 12], [cx + 4, cy - 16]], '#4a4c34', { hi: .2 });
          g2.fillStyle = '#2a1812'; g2.beginPath(); g2.arc(cx - 6, cy - 6, 2.2, 0, 6.3); g2.arc(cx + 8, cy - 6, 2.2, 0, 6.3); g2.fill(); } }, FA); });
  });
  c.save(); c.globalAlpha = .38 * cd; c.fillStyle = '#05030a'; c.fillRect(0, 0, W, H); c.restore(); fvGrade(c, t, { bloom: .32 });
}
function fv_village(c, t, d, T) {
  FVLD = [.6, -.5];
  const sc = 1.1, g0 = fvGait(t, 99, .4, 1.3), x0 = 260, px = x0 + sc * FVSTEP * g0.ph, cam = bxCam(t, [[0, x0 + 170, 1270, 1.0], [d, x0 + sc * FVSTEP * fvGait(d, 99, .4, 1.3).ph + 170, 1270, 1.14]]);
  cuView(c, cam, (L, g) => {
    L(.2, g => { fvSky(g, [[0, '#213560'], [.5, '#d9707c'], [.8, '#fbb274'], [1, '#ffd994']], 700, 1200, 140, t); fvCloud(g, 280 + t * 6, 640, 1000, 150, '#ff9f8a', '#52487c'); fvCloud(g, 1000 + t * 5, 900, 860, 110, '#ffc796', '#74587e'); fvMotes(g, t, 10, -200, 300, 1500, 800, '255,220,160', 2); });
    L(.5, g => fvRidge(g, 1300, 190, '#6d8794', '#3a5468', 7, { rim: 'rgba(255,210,150,.5)' })); L(.7, g => fvRidge(g, 1390, 120, '#3d5a6c', '#223646', 9, { rim: 'rgba(255,190,130,.35)' }));
    L(1, g => {
      g.fillStyle = vgrad(g, 1340, 1920, [[0, '#3c2e3a'], [1, '#1c1624']]); g.fillRect(-2600, 1350, 6400, 700); fvPoly(g, [[-900, 1500], [2600, 1500], [2600, 1600], [-900, 1600]], '#9a7660', { hi: .16, lo: .2 });
      [[-300, 1500, 300, 220, '#d0917a', '#4c6578'], [150, 1500, 260, 180, '#e0a884', '#7c3f4a'], [540, 1500, 320, 240, '#d0917a', '#4c6578'], [1000, 1500, 280, 200, '#e0a884', '#7c3f4a'], [1420, 1500, 320, 230, '#d0917a', '#4c6578'], [1860, 1500, 300, 200, '#e0a884', '#7c3f4a']].forEach(([x, y, w, h, wl, rf], i) => fvHouse(g, x, y, w, h, wl, rf, i % 2 === 0, t));
      [820, 1260, 1700].forEach(x => { fvLimb(g, [x, 1500], [x, 1190], 22, 18, '#4a3430', { hi: .14 }); glow(g, x, 1180, 240, '255,190,100', .5); fvLimb(g, [x - 70, 1186], [x + 70, 1186], 8, 8, '#3a2a2e', { flat: true }); g.fillStyle = '#ffe3a0'; g.beginPath(); g.arc(x, 1180, 14, 0, 6.3); g.fill(); });
      const P = fvWalk(g0.ph, 1, { arm: .45 }); P.t = t; P.face = { mood: 0, look: [1, 0], blink: Math.sin(t * 2.1) > .96 ? 1 : 0 }; P.arm[1] = { a: .5 * Math.cos(g0.ph * 6.28), e: .35 };
      P.props = (g2, J) => { const h = J.arms[1].Hd; fvPoly(g2, [[h[0] - 44, h[1] - 2], [h[0] + 26, h[1] - 6], [h[0] + 34, h[1] + 82], [h[0] - 40, h[1] + 86]], '#8a5c36', { hi: .22 }); fvPoly(g2, [[h[0] - 44, h[1] - 2], [h[0] + 26, h[1] - 6], [h[0] + 26, h[1] + 20], [h[0] - 44, h[1] + 24]], '#6a4428', { hi: .1 }); };
      fvPerson(g, px, 1500, sc, 1, P, FH); });
    L(1.25, g => fvGrassFG(g, 1830, t, '#0a0e1c'));
  });
  fvGrade(c, t);
}
function fv_postoffice(c, t, d, T) {
  FVLD = [.65, -.5];
  const cam = bxCam(t, [[0, 560, 1190, 1.2], [d, 590, 1170, 1.6]]), wr = t * 6, sw = Math.sin(wr), st = Math.max(0, Math.sin(wr * 2));
  cuView(c, cam, (L, g) => {
    L(.6, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#40302a'], [1, '#20160f']]); g.fillRect(-600, -300, 2400, 2600); glow(g, 880, 760, 640, '255,176,90', .5);
      for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { fvPoly(g, [[70 + k * 112, 400 + r * 132], [70 + k * 112, 510 + r * 132], [168 + k * 112, 510 + r * 132], [168 + k * 112, 400 + r * 132]], '#68483a', { hi: .12, lo: .4 }); if (hash(k + r * 7) > .4) fvPoly(g, [[82 + k * 112, 464 + r * 132], [156 + k * 112, 464 + r * 132], [152 + k * 112, 504 + r * 132], [86 + k * 112, 504 + r * 132]], '#eadfc4', { flat: true }); }
      fvPoly(g, [[790, 560], [990, 560], [990, 920], [790, 920]], '#34495e', { hi: .1 }); g.fillStyle = vgrad(g, 570, 910, [[0, '#f9ba66'], [1, '#d97c46']]); g.fillRect(802, 572, 176, 336); g.fillStyle = '#34495e'; g.fillRect(886, 560, 8, 360); g.fillRect(790, 740, 200, 8); });
    L(1, g => {
      fvPerson(g, 500, 1450, 1.3, 1, { hip: 190, hx: 4, lean: .15 + Math.sin(wr * .5) * .008, nod: .3, foot: [[14, 11], [-8, 11]], arm: [{ h: [96 + sw * 22, 218 + st * 26], pole: [-.3, 1] }, { h: [58, 214], pole: [-.3, 1] }], t, face: { mood: 0, look: [.5, 1], blink: Math.sin(t * 2.4) > .96 ? 1 : 0 } }, FH);
      fvPoly(g, [[-300, 1200], [1500, 1200], [1500, 1270], [-300, 1270]], '#b98456', { hi: .24 }); fvPoly(g, [[-300, 1270], [1500, 1270], [1500, 1900], [-300, 1900]], '#6a4630', { hi: .12, lo: .5 }); for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(30,14,8,.2)'; g.fillRect(-250 + i * 270, 1290, 5, 600); }
      fvLetter(g, 700, 1188, -.05, .8, false); fvLetter(g, 760, 1184, .08, .75, false); fvLetter(g, 640, 1190, .14, .75, false);
      fvFill(g, [[880, 1200], [892, 1110], [970, 1110], [982, 1200]], '#2f6a58', { hi: .3 }); glow(g, 930, 1110, 280, '255,200,110', .55); g.fillStyle = '#ffe6a8'; g.beginPath(); g.arc(930, 1110, 20, 0, 6.3); g.fill(); });
  });
  fvGrade(c, t);
}
function fv_telegram(c, t, d, T) {
  FVLD = [.7, -.45];
  const cam = bxCam(t, [[0, 700, 1560, 1.5], [d, 720, 1520, 1.85]]), rd = fvEase((t - .2) / 1.6), sl = fvEase((t - 1.4) / 1.2), br = Math.sin(t * 1.4) * .01;
  cuView(c, cam, (L, g) => {
    L(.6, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#3a2a24'], [1, '#1a100e']]); g.fillRect(-600, -300, 2400, 2600); glow(g, 960, 860, 700, '255,176,90', .5); for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,.14)' : 'rgba(255,200,130,.04)'; g.fillRect(-100 + i * 130, 0, 70, 1900); } });
    L(1, g => {
      fvPerson(g, 560, 1800, 1.3, 1, { hip: 190, hx: 4, lean: .04 + sl * .08 + br, nod: .1 + rd * .1 + sl * .26, foot: [[12, 11], [-10, 11]], arm: [{ h: [96, 238], pole: [-.2, 1] }, { h: [80, 226], pole: [-.2, 1] }], t, face: { mood: -.2 - sl * .7, brow: .3 + sl * .7, look: [.3, 1], tear: seg(t, 2.2, 3.3), blink: Math.sin(t * 2.4) > .97 ? 1 : 0 },
        props: (g2, J) => { const a = J.arms[0].Hd, b = J.arms[1].Hd, cx = (a[0] + b[0]) / 2 + 24, cy = (a[1] + b[1]) / 2 - 64; glow(g2, cx, cy, 300, '255,230,170', .4); g2.save(); g2.translate(cx, cy); g2.rotate(-.06); fvPoly(g2, [[-62, -88], [62, -92], [66, 88], [-64, 92]], '#efe0a8', { hi: .16, lo: .26 }); fvPoly(g2, [[-62, -88], [62, -92], [63, -64], [-62, -60]], '#b2332e', { flat: true });
          g2.strokeStyle = 'rgba(50,34,22,.8)'; g2.lineWidth = 3; g2.lineCap = 'round'; for (let i = 0; i < 6; i++) { g2.globalAlpha = fvEase((t - .3 - i * .28) / .3); g2.beginPath(); g2.moveTo(-42, -34 + i * 20); g2.lineTo(40 - (i % 3) * 14, -34 + i * 20); g2.stroke(); } g2.globalAlpha = 1; g2.restore(); } }, FH); });
  });
  fvGrade(c, t, { bloom: .34 });
}
['porch', 'letters', 'photo', 'village', 'postoffice', 'telegram'].forEach(n => { SHOT_LIBRARY['fv_lt_' + n] = { draw: { porch: fv_porch, letters: fv_letters, photo: fv_photo, village: fv_village, postoffice: fv_postoffice, telegram: fv_telegram }[n], cues: SHOT_LIBRARY['lt_' + n].cues }; });
