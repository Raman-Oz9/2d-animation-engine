// PAPER-PUNK KINETIC 2.5D ('pp'): doodle-ink line art on cut-paper layers, risograph halftone, paper grain, parallax depth.
'use strict';
const PP = { ink: '#1d1a1a', cream: '#efe3c8', paper2: '#e3cf9f', amber: '#f0892a', gold: '#f6c26b', teal: '#2b7a82', dteal: '#16474f', cyan: '#74c6c8', red: '#e8483f' };
function ppHalftone(g, x0, y0, x1, y1, L, col, sp, maxR, a = 0, b = 1, alpha = 1) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.max(x1 - x0, y1 - y0) * .5 + 1; sp = Math.max(sp, Math.sqrt((x1 - x0) * (y1 - y0) / 7000));
  const p = new Path2D(); let row = 0; for (let y = y0; y <= y1; y += sp * .87, row++) for (let x = x0 + (row % 2) * sp / 2; x <= x1; x += sp) { const u = ((x - cx) * L[0] + (y - cy) * L[1]) / r * .5 + .5, k = (u - a) / (b - a); if (k <= 0) continue; const rr = Math.min(1, k) * maxR * (sp / 6.5); if (rr < .4) continue; p.moveTo(x + rr, y); p.arc(x, y, rr, 0, 6.3); }
  g.save(); g.globalAlpha = alpha; g.fillStyle = col; g.fill(p); g.restore();
}
function ppFillP(g, path, col, bb, o = {}) {
  const L = o.L || FVLD, big = (bb[2] - bb[0]) > 900;
  if (!o.flat && !o.noshadow) { g.save(); g.translate(o.sx === undefined ? 3.5 : o.sx, o.sy === undefined ? 5 : o.sy); g.fillStyle = 'rgba(24,18,16,.30)'; g.fill(path); g.restore(); }
  g.fillStyle = col; g.fill(path);
  if (!o.flat && o.ht !== false) {
    const x0 = Math.max(bb[0], -700), x1 = Math.min(bb[2], 1800), y0 = bb[1], y1 = big ? Math.min(bb[3], bb[1] + 320) : bb[3];
    g.save(); g.clip(path); ppHalftone(g, x0, y0, x1, y1, [-L[0], -L[1]], o.htc || 'rgba(29,26,26,.62)', o.sp || 6, 3.4, .42, .98); g.restore();
  }
  if (o.noink) return; const lw = o.lw || (big ? 5 : 4.2);
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = FVINK; g.lineWidth = lw; g.stroke(path);
  if (!o.flat) { const cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, r = Math.min(Math.max(bb[2] - bb[0], bb[3] - bb[1]), 900) * .55 + 1, gr = g.createLinearGradient(cx - L[0] * r, cy - L[1] * r, cx + L[0] * r, cy + L[1] * r); gr.addColorStop(.35, 'rgba(29,26,26,0)'); gr.addColorStop(1, 'rgba(29,26,26,1)'); g.strokeStyle = gr; g.lineWidth = lw + 3.2; g.stroke(path);
    g.translate(1.8, -1.5); g.strokeStyle = 'rgba(29,26,26,.5)'; g.lineWidth = 1.3; g.stroke(path); }
  g.restore();
}
function ppSpeck(g, x0, y0, x1, y1, n, col, seed = 0) { g.fillStyle = col; for (let i = 0; i < n; i++) { const x = x0 + hash(i * 1.7 + seed) * (x1 - x0), y = y0 + hash(i * 2.9 + seed + 5) * (y1 - y0), r = .8 + hash(i + seed) * 2.2; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); } }
function ppSky(g, t, sx, sy, sr, stops) {
  g.fillStyle = vgrad(g, -700, 1700, stops || [[0, '#16474f'], [.34, '#2b7a82'], [.58, '#f0b35a'], [.78, '#f6d28a'], [1, '#efe3c8']]); g.fillRect(-2600, -1400, 6400, 3800);
  ppHalftone(g, -500, -400, 1600, 900, [0, 1], '#0e2d33', 13, 4.4, .0, .7, .5);
  g.save(); g.translate(sx, sy); for (let i = 0; i < 18; i++) { const a0 = i / 18 * 6.283 + t * .04, a1 = a0 + .17; g.fillStyle = 'rgba(255,230,170,.09)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2400, a0, a1); g.fill(); } g.restore();
  const sun = new Path2D(); sun.arc(sx, sy, sr, 0, 6.3); fvFillP(g, sun, PP.cream, [sx - sr, sy - sr, sx + sr, sy + sr], { L: [.2, -1], htc: 'rgba(240,137,42,.55)', sp: 7 });
  g.strokeStyle = 'rgba(240,137,42,.7)'; g.lineWidth = 3; [1.22, 1.46].forEach(k => { g.beginPath(); g.arc(sx, sy, sr * k, 0, 6.3); g.setLineDash([16, 12]); g.stroke(); g.setLineDash([]); });
}
function ppCloud(g, x, y, w, h, col = PP.cream) { const n = 8, top = [], bot = []; for (let i = 0; i <= n; i++) { const u = i / n, e = Math.sin(u * Math.PI); top.push([x + (u - .5) * w, y - e * h * (.55 + .45 * hash(i * 2.3 + x * .013))]); bot.push([x + (u - .5) * w, y + e * h * .12]); } const pts = top.concat(bot.reverse().slice(1, -1)); fvFillP(g, fvSm(pts), col, fvBB(pts), { L: [.3, -.9], sp: 6.5 }); }
function ppHill(g, y, amp, col, seed, o = {}) { const pts = []; for (let x = -2700; x <= 3700; x += 70) pts.push([x, y - amp * (.5 + .5 * (Math.sin(x * .0021 + seed) * .55 + Math.sin(x * .0057 + seed * 2.3) * .3 + Math.sin(x * .013 + seed * 4) * .15))]); pts.push([3700, 2600], [-2700, 2600]); const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]); p.closePath(); fvFillP(g, p, col, fvBB(pts), Object.assign({ L: [.1, -1], sx: 0, sy: -6 }, o)); }
function ppTree(g, x, y, s, c1, sway = 0) { g.save(); g.translate(x, y); g.scale(s, s); fvLimb(g, [0, 0], [sway * .15, -190], 30, 16, PP.ink === '' ? '#000' : '#4a3226', { L: [.5, -.5] });
  const blob = (cx, cy, r) => { const pts = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, rr = r * (.86 + .22 * hash(i * 3 + cx)); pts.push([cx + sway * .5 + Math.cos(a) * rr, cy + Math.sin(a) * rr * .92]); } return pts; };
  [[0, -270, 108], [-84, -214, 78], [84, -222, 82], [-34, -330, 74], [46, -318, 70]].forEach(([a, b, r]) => { const pts = blob(a, b, r); fvFillP(g, fvSm(pts), c1, fvBB(pts), { L: [.5, -.6], lw: 4 }); }); g.restore(); }
function ppHouse(g, x, y, w, h, wall, roof, lit) {
  fvPoly(g, [[x, y], [x, y - h], [x + w, y - h], [x + w, y]], wall, { L: [.5, -.4] });
  fvPoly(g, [[x - 30, y - h + 6], [x + w / 2, y - h - w * .34], [x + w + 30, y - h + 6]], roof, { L: [.5, -.7] });
  fvPoly(g, [[x + w * .66, y - h - w * .2], [x + w * .66, y - h - w * .44], [x + w * .78, y - h - w * .44], [x + w * .78, y - h - w * .16]], PP.paper2, { L: [.5, -.5] });
  [.16, .6].forEach(k => { const wx = x + w * k, wy = y - h * .72, ww = w * .22, wh = h * .38; fvPoly(g, [[wx, wy], [wx + ww, wy], [wx + ww, wy + wh], [wx, wy + wh]], lit ? PP.gold : PP.dteal, { flat: true, lw: 4 }); g.strokeStyle = FVINK; g.lineWidth = 3; g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh / 2); g.lineTo(wx + ww, wy + wh / 2); g.stroke(); if (lit) glow(g, wx + ww / 2, wy + wh / 2, 160, '255,170,60', .35); });
  fvPoly(g, [[x + w * .4, y], [x + w * .4, y - h * .46], [x + w * .54, y - h * .46], [x + w * .54, y]], PP.teal, { L: [.5, -.5] });
}
function ppGround(g, y, col, col2) { fvPoly(g, [[-2600, y], [3600, y], [3600, 2600], [-2600, 2600]], col, { L: [0, -1], sx: 0, sy: -7 }); ppSpeck(g, -700, y + 10, 1800, y + 420, 90, 'rgba(29,26,26,.35)', 3); ppSpeck(g, -700, y + 10, 1800, y + 420, 40, 'rgba(239,227,200,.5)', 9); }
function ppBlades(g, y, t, col) { for (let i = 0; i < 20; i++) { const x = -420 + i * 120 + hash(i) * 40, h = 40 + hash(i + 1) * 70, sw = Math.sin(t * 1.6 + i) * 18; fvPoly(g, [[x - 34, y + 60], [x + sw - 6, y - h], [x + sw + 8, y - h * .6], [x + 40, y + 60]], col, { L: [.4, -.6], lw: 4.5, sx: 4, sy: 6 }); } }
function ppDoodles(g, t, n, x0, y0, w, h) { g.save(); g.strokeStyle = PP.cream; g.lineWidth = 3.4; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = x0 + ((hash(i * 2.1) * w + t * (14 + hash(i) * 16)) % w), y = y0 + hash(i * 5.3) * h + Math.sin(t * .9 + i) * 18, k = i % 3, r = 9 + hash(i + 3) * 8; g.save(); g.translate(x, y); g.rotate(t * .4 + i); g.globalAlpha = .75; g.beginPath(); if (k === 0) { g.moveTo(-r, 0); g.lineTo(r, 0); g.moveTo(0, -r); g.lineTo(0, r); } else if (k === 1) { g.arc(0, 0, r * .7, 0, 5); } else { g.moveTo(-r, r * .5); g.quadraticCurveTo(0, -r, r, r * .5); } g.stroke(); g.restore(); } g.restore(); }
function ppSpeedLines(g, x, y, dir, t, n = 5, len = 160) { g.save(); g.strokeStyle = PP.ink; g.lineWidth = 4; g.lineCap = 'round'; g.globalAlpha = .6; for (let i = 0; i < n; i++) { const yy = y - 60 - i * 38 + hash(i) * 14, l = len * (.5 + hash(i + 2)), ph = (t * 3 + hash(i) * 3) % 1; g.beginPath(); g.moveTo(x - dir * (30 + ph * 40), yy); g.lineTo(x - dir * (30 + ph * 40 + l), yy); g.stroke(); } g.restore(); }
function ppSparks(g, x, y, u, r = 70) { if (u <= 0 || u >= 1) return; g.save(); g.strokeStyle = PP.ink; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .3, a0 = r * (.35 + u * .5), a1 = a0 + r * .55 * (1 - u); g.beginPath(); g.moveTo(x + Math.cos(a) * a0, y + Math.sin(a) * a0); g.lineTo(x + Math.cos(a) * a1, y + Math.sin(a) * a1); g.stroke(); } g.restore(); }
function ppGrade(c, t, o = {}) {
  c.save(); c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  c.globalCompositeOperation = 'overlay'; c.globalAlpha = .26; c.fillStyle = c.createPattern(fvGain(), 'repeat'); c.translate(Math.floor(t * 8) * 41 % 256, Math.floor(t * 8) * 29 % 256); c.fillRect(-300, -300, W + 600, H + 600); c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  c.globalCompositeOperation = 'multiply'; c.globalAlpha = .12; c.fillStyle = '#e8c88a'; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const q = Math.floor(t * 8); for (let i = 0; i < 70; i++) { c.fillStyle = hash(i + q * 3) > .5 ? 'rgba(239,227,200,.55)' : 'rgba(29,26,26,.4)'; c.beginPath(); c.arc(hash(i * 7 + q * 13) * W, hash(i * 3 + q * 31) * H, .8 + hash(i + q) * 1.8, 0, 6.3); c.fill(); }
  const v = c.createRadialGradient(540, 940, 520, 540, 960, 1300); v.addColorStop(0, 'rgba(40,22,12,0)'); v.addColorStop(1, `rgba(40,22,12,${o.vig === undefined ? .42 : o.vig})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore();
}
// ---- characters ----
const PA = { woman: true, hs: 1.38, hand: 1.55, shoeS: 1.35, skin: '#f3c9a3', top: '#f0892a', sleeve: '#f0892a', skirt: '#2b7a82', pants: '#16474f', shawl: '#efe3c8', hairFront: '#e9e4dc', hairBack: '#d6d0c6', bun: true, glasses: true, wrinkle: true, shoe: '#1d1a1a', tl: 114, brow: '#1d1a1a' };
const PH = { hs: 1.38, hand: 1.55, shoeS: 1.4, skin: '#f0bf98', top: '#1f4f58', sleeve: '#1f4f58', pants: '#16363c', shirt: '#efe3c8', tie: '#e8483f', vee: true, hairFront: '#1d1a1a', cap: '#f0892a', shoe: '#1d1a1a', glasses: true, build: 1.04, coatLen: 36, tl: 122, wrinkle: true, brow: '#1d1a1a' };
function ppWith(fn) { const a = FVPP; FVPP = true; FVLD = [.55, -.6]; try { fn(); } finally { FVPP = a; } }
// ---- shots ----
function pp_porch(c, t, d, T) { ppWith(() => {
  const cam = bxCam(t, [[0, 640, 1290, 1.0, -.045], [d, 650, 1330, 1.4, -.02]]), rock = Math.sin(t * 2.0) * .026;
  cuView(c, cam, (L, g) => {
    L(.2, g => { ppSky(g, t, 900, 1150, 150); ppCloud(g, 260 + t * 6, 640, 760, 110); ppCloud(g, 980 + t * 5, 880, 640, 90, PP.paper2); ppDoodles(g, t, 12, -200, 300, 1500, 800); });
    L(.5, g => ppHill(g, 1340, 230, PP.teal, 3)); L(.75, g => { ppHill(g, 1450, 150, PP.dteal, 8); ppTree(g, 1160, 1480, 1.1, PP.teal, Math.sin(t) * 6); ppTree(g, 1320, 1490, .8, PP.dteal, Math.sin(t + 1) * 6); });
    L(1, g => {
      ppGround(g, 1496, '#c98a4a');
      fvPoly(g, [[-760, 980], [-760, 1500], [1000, 1500], [1000, 980]], PP.cream, { L: [.6, -.3] }); for (let i = 0; i < 24; i++) { g.strokeStyle = 'rgba(29,26,26,.4)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-760 + i * 74, 980); g.lineTo(-760 + i * 74, 1500); g.stroke(); }
      fvPoly(g, [[-800, 1000], [1040, 1000], [1040, 940], [-800, 940]], PP.teal, { L: [0, -1] });
      fvPoly(g, [[-190, 1130], [-190, 1340], [310, 1340], [310, 1130]], PP.gold, { L: [.4, -.7], htc: 'rgba(240,137,42,.7)' }); g.strokeStyle = FVINK; g.lineWidth = 5; g.beginPath(); g.moveTo(60, 1130); g.lineTo(60, 1340); g.moveTo(-190, 1235); g.lineTo(310, 1235); g.stroke(); glow(g, 60, 1235, 420, '255,160,50', .4);
      fvPoly(g, [[-760, 1500], [-760, 1466], [1010, 1466], [1010, 1500]], PP.amber, { L: [0, -1] });
      for (let i = 0; i < 6; i++) fvLimb(g, [-300 + i * 250, 1500], [-300 + i * 250, 1330], 20, 18, PP.amber, { L: [.6, -.3] }); fvLimb(g, [-300, 1340], [950, 1340], 16, 16, PP.amber, { L: [0, -1] });
      glow(g, 860, 1160, 220, '255,170,60', .45 + .05 * Math.sin(t * 9)); fvLimb(g, [860, 1030], [860, 1110], 6, 6, PP.ink, { flat: true }); fvFill(g, [[836, 1110], [884, 1110], [876, 1186], [844, 1186]], PP.gold, { L: [0, -1] });
      g.save(); g.translate(600, 1500); g.rotate(rock); g.translate(-600, -1500);
      fvPerson(g, 600, 1500, 1.15, 1, { hip: 100, hx: -6, lean: -.1 + Math.sin(t * 1.4) * .012, nod: .04 + Math.sin(t * .8) * .03, foot: [[88, 11], [74, 11]], arm: [{ h: [58, 114], pole: [-.2, 1] }, { h: [46, 108], pole: [-.2, 1] }], t, face: { mood: .35, look: [1, 0], blink: Math.sin(t * 2.3) > .96 ? 1 : 0 },
        pre: (g2, J) => fvChair(g2, J, { wood: PP.paper2 }), props: (g2, J) => fvLetter(g2, J.arms[0].Hd[0] + 4, J.arms[0].Hd[1] - 8, -.25, .85, false) }, PA); g.restore(); });
    L(1.3, g => ppBlades(g, 2060, t, PP.dteal));
  }); ppGrade(c, t); }); }
function pp_letters(c, t, d, T) { ppWith(() => {
  const ta = d * .66, sc = 1.15, gE = fvGait(99, ta), g0 = fvGait(t, ta), x0 = 840 - sc * FVSTEP * gE.ph, px = x0 + sc * FVSTEP * g0.ph, reach = fvEase((t - d * .7) / (d * .12)), pull = fvEase((t - d * .84) / (d * .12));
  const cam = bxCam(t, [[0, x0 + 200, 1250, 1.0, .035], [ta, 760, 1250, 1.08, .02], [d, 880, 1220, 1.32, -.03]]);
  cuView(c, cam, (L, g) => {
    L(.2, g => { ppSky(g, t, 700, 1050, 170); ppCloud(g, 260 + t * 7, 620, 800, 120); ppCloud(g, 1020 + t * 5, 860, 680, 90, PP.paper2); ppDoodles(g, t, 12, -200, 300, 1500, 800); });
    L(.5, g => ppHill(g, 1320, 240, PP.teal, 5)); L(.75, g => { ppHill(g, 1440, 150, PP.dteal, 2); ppTree(g, -120, 1490, 1.2, PP.teal, Math.sin(t) * 6); ppTree(g, 1520, 1490, 1.0, PP.dteal, Math.sin(t + 1) * 6); });
    L(1, g => {
      ppGround(g, 1496, '#c98a4a'); fvPoly(g, [[-900, 1990], [-100, 1500], [1500, 1500], [1900, 1990]], PP.paper2, { L: [0, -1] });
      fvLimb(g, [1030, 1500], [1030, 1275], 28, 22, PP.amber, { L: [.6, -.3] });
      fvFill(g, [[956, 1290], [956, 1190], [980, 1150], [1030, 1138], [1080, 1150], [1104, 1190], [1104, 1290]], PP.cyan, { L: [.3, -.9] }); fvPoly(g, [[1084, 1170], [1084, 1290], [1106, 1290], [1106, 1190]], PP.teal, { flat: true });
      g.save(); g.translate(1118, 1180); g.rotate(pull < .1 ? -1.5 : 0); fvPoly(g, [[-6, 0], [6, 0], [6, 60], [-6, 60]], PP.red, { L: [.6, -.3] }); fvPoly(g, [[6, 46], [38, 46], [38, 64], [6, 64]], PP.red, { flat: true }); g.restore();
      const P = Object.assign(fvWalk(g0.ph, g0.sp), { t }); P.face = { mood: .6, look: [1, 0], blink: Math.sin(t * 2.3) > .96 ? 1 : 0 };
      if (reach > 0) { P.arm[0] = { h: [lerp(40, 106, reach) - pull * 50, lerp(110, 222, reach) + pull * 30], pole: [-.3, 1] }; P.arm[1] = { a: .1, e: .3 }; P.lean = .05 + reach * .06 - pull * .05; P.face.mood = .9; if (pull > .02) P.props = (g2, J) => fvLetter(g2, J.arms[0].Hd[0] + 6, J.arms[0].Hd[1] - 16, -.3, .95, false); }
      if (g0.sp > .5) ppSpeedLines(g, px - 70, 1420, 1, t);
      fvPerson(g, px, 1500, sc, 1, P, PA); ppSparks(g, 1000, 1200, fvEase((t - d * .84) / (d * .12)) * .9, 80); });
    L(1.3, g => ppBlades(g, 2060, t, PP.dteal));
  }); ppGrade(c, t); }); }
function pp_photo(c, t, d, T) { ppWith(() => {
  FVLD = [.7, -.4]; const td = T.at('dead'), cd = fvEase((t - td + .1) / .9), cam = bxCam(t, [[0, 560, 1390, 1.1, -.05], [d, 600, 1350, 1.55, .0]]), tear = fvEase((t - td) / 1.2);
  cuView(c, cam, (L, g) => {
    L(.6, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, PP.dteal], [1, '#0f2a30']]); g.fillRect(-600, -300, 2400, 2600); ppHalftone(g, -300, 0, 1500, 1400, [0, 1], '#0a1c20', 12, 4.6, .1, .9, .6);
      for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(239,227,200,.05)'; g.fillRect(-300 + i * 130, 0, 60, 1700); }
      fvPoly(g, [[820, 700], [820, 1180], [1100, 1180], [1100, 700]], PP.paper2, { L: [.4, -.5] }); for (let r = 0; r < 4; r++) { fvPoly(g, [[826, 800 + r * 100], [1094, 800 + r * 100], [1094, 810 + r * 100], [826, 810 + r * 100]], PP.amber, { flat: true }); for (let k = 0; k < 5; k++) fvPoly(g, [[836 + k * 48, 750 + r * 100 + (k % 2) * 14], [870 + k * 48, 750 + r * 100 + (k % 2) * 14], [870 + k * 48, 800 + r * 100], [836 + k * 48, 800 + r * 100]], [PP.red, PP.cyan, PP.gold, PP.teal, PP.amber][(k + r) % 5], { flat: true, lw: 3 }); }
      fvLimb(g, [200, 1700], [200, 1050], 16, 14, PP.amber, { L: [.6, -.3] }); fvFill(g, [[100, 1070], [140, 930], [270, 930], [310, 1070]], PP.gold, { L: [.3, -.8], htc: 'rgba(240,137,42,.7)' }); glow(g, 200, 1000, 420, '255,160,50', .4); });
    L(1, g => {
      fvPoly(g, [[-600, 1700], [1800, 1700], [1800, 2300], [-600, 2300]], '#3a2420', { L: [0, -1], sx: 0, sy: -6 });
      fvPerson(g, 560, 1700, 1.25, 1, { hip: 112, hx: -14, lean: -.1 + Math.sin(t * 1.2) * .01, nod: .26 + cd * .1, foot: [[96, 11], [80, 11]], arm: [{ h: [76, 200], pole: [-.2, 1] }, { h: [56, 192], pole: [-.2, 1] }], t, face: { mood: -.5 * cd, brow: .7 * cd, look: [.4, 1], tear: tear > .02 ? tear : 0, blink: Math.sin(t * 2.1) > .97 ? 1 : 0 },
        pre: (g2, J) => fvArmchair(g2, J, PP.red),
        props: (g2, J) => { const a = J.arms[0].Hd, cx = a[0] + 20, cy = a[1] - 54; glow(g2, cx, cy, 240, '255,200,120', .35); fvPoly(g2, [[cx - 56, cy - 74], [cx + 56, cy - 74], [cx + 56, cy + 74], [cx - 56, cy + 74]], PP.amber, { L: [.5, -.5] }); fvPoly(g2, [[cx - 44, cy - 62], [cx + 44, cy - 62], [cx + 44, cy + 62], [cx - 44, cy + 62]], PP.cream, { L: [.5, -.5], sp: 5 });
          fvFill(g2, [[cx - 36, cy + 62], [cx - 34, cy + 28], [cx - 16, cy + 18], [cx + 16, cy + 18], [cx + 34, cy + 28], [cx + 36, cy + 62]], PP.teal, { L: [.4, -.6] }); fvFill(g2, Array.from({ length: 14 }, (_, i) => [cx + Math.cos(i / 14 * 6.283) * 18, cy - 8 + Math.sin(i / 14 * 6.283) * 22]), '#f0bf98', { L: [.5, -.6], sp: 5 }); fvFill(g2, [[cx - 22, cy - 12], [cx - 15, cy - 32], [cx + 4, cy - 36], [cx + 24, cy - 24], [cx + 26, cy - 12], [cx + 4, cy - 17]], PP.dteal, { L: [.5, -.6], sp: 5 });
          g2.fillStyle = FVINK; g2.beginPath(); g2.arc(cx - 6, cy - 6, 2.6, 0, 6.3); g2.arc(cx + 8, cy - 6, 2.6, 0, 6.3); g2.fill(); } }, PA); });
    L(1.3, g => ppBlades(g, 2120, t, '#0f2a30'));
  }); c.save(); c.globalAlpha = .3 * cd; c.fillStyle = '#0a1214'; c.fillRect(0, 0, W, H); c.restore(); ppGrade(c, t); }); }
function pp_village(c, t, d, T) { ppWith(() => {
  const sc = 1.05, g0 = fvGait(t, 99, .4, 1.3), x0 = 260, px = x0 + sc * FVSTEP * g0.ph, cam = bxCam(t, [[0, x0 + 170, 1270, 1.0, .03], [d, x0 + sc * FVSTEP * fvGait(d, 99, .4, 1.3).ph + 170, 1270, 1.14, -.015]]);
  cuView(c, cam, (L, g) => {
    L(.2, g => { ppSky(g, t, 700, 1180, 140); ppCloud(g, 280 + t * 6, 700, 820, 110); ppCloud(g, 1000 + t * 5, 940, 640, 90, PP.paper2); ppDoodles(g, t, 10, -200, 300, 1500, 800); });
    L(.5, g => ppHill(g, 1300, 190, PP.teal, 7)); L(.7, g => ppHill(g, 1390, 120, PP.dteal, 9));
    L(1, g => {
      ppGround(g, 1500, '#c98a4a'); fvPoly(g, [[-900, 1500], [2600, 1500], [2600, 1600], [-900, 1600]], PP.paper2, { L: [0, -1] });
      [[-300, 1500, 300, 220, PP.cream, PP.red], [150, 1500, 260, 180, PP.paper2, PP.teal], [540, 1500, 320, 240, PP.cream, PP.amber], [1000, 1500, 280, 200, PP.paper2, PP.red], [1420, 1500, 320, 230, PP.cream, PP.teal], [1860, 1500, 300, 200, PP.paper2, PP.amber]].forEach(([x, y, w, h, wl, rf], i) => ppHouse(g, x, y, w, h, wl, rf, i % 2 === 0));
      [820, 1260, 1700].forEach(x => { fvLimb(g, [x, 1500], [x, 1190], 24, 20, PP.amber, { L: [.6, -.3] }); glow(g, x, 1180, 220, '255,170,60', .45); fvLimb(g, [x - 70, 1186], [x + 70, 1186], 10, 10, PP.amber, { L: [0, -1] }); g.fillStyle = PP.gold; g.strokeStyle = FVINK; g.lineWidth = 4; g.beginPath(); g.arc(x, 1180, 16, 0, 6.3); g.fill(); g.stroke(); });
      const P = fvWalk(g0.ph, 1, { arm: .45 }); P.t = t; P.face = { mood: 0, look: [1, 0], blink: Math.sin(t * 2.1) > .96 ? 1 : 0 }; P.arm[1] = { a: .5 * Math.cos(g0.ph * 6.28), e: .35 };
      P.props = (g2, J) => { const h = J.arms[1].Hd; fvPoly(g2, [[h[0] - 46, h[1] - 2], [h[0] + 28, h[1] - 6], [h[0] + 36, h[1] + 86], [h[0] - 42, h[1] + 90]], PP.amber, { L: [.5, -.5] }); fvPoly(g2, [[h[0] - 46, h[1] - 2], [h[0] + 28, h[1] - 6], [h[0] + 28, h[1] + 22], [h[0] - 46, h[1] + 26]], '#b9611a', { L: [.5, -.5] }); };
      ppSpeedLines(g, px - 70, 1400, 1, t, 4, 140); fvPerson(g, px, 1500, sc, 1, P, PH); });
    L(1.3, g => ppBlades(g, 2060, t, PP.dteal));
  }); ppGrade(c, t); }); }
function pp_postoffice(c, t, d, T) { ppWith(() => {
  const cam = bxCam(t, [[0, 560, 1190, 1.2, -.04], [d, 590, 1170, 1.6, -.01]]), wr = t * 6, sw = Math.sin(wr), st = Math.max(0, Math.sin(wr * 2));
  cuView(c, cam, (L, g) => {
    L(.6, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, PP.dteal], [1, '#1d3a40']]); g.fillRect(-600, -300, 2400, 2600); ppHalftone(g, -300, 0, 1500, 1400, [0, 1], '#0a1c20', 12, 4.6, .1, .9, .5); glow(g, 880, 760, 600, '255,160,50', .35);
      for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { fvPoly(g, [[70 + k * 112, 400 + r * 132], [70 + k * 112, 510 + r * 132], [168 + k * 112, 510 + r * 132], [168 + k * 112, 400 + r * 132]], PP.amber, { L: [.5, -.5], sp: 5 }); if (hash(k + r * 7) > .4) fvPoly(g, [[82 + k * 112, 464 + r * 132], [156 + k * 112, 464 + r * 132], [152 + k * 112, 504 + r * 132], [86 + k * 112, 504 + r * 132]], PP.cream, { flat: true, lw: 3 }); }
      fvPoly(g, [[790, 560], [990, 560], [990, 920], [790, 920]], PP.cream, { L: [.5, -.5] }); g.fillStyle = vgrad(g, 570, 910, [[0, PP.gold], [1, PP.amber]]); g.fillRect(802, 572, 176, 336); g.strokeStyle = FVINK; g.lineWidth = 6; g.beginPath(); g.moveTo(890, 560); g.lineTo(890, 920); g.moveTo(790, 740); g.lineTo(990, 740); g.stroke(); });
    L(1, g => {
      fvPerson(g, 500, 1450, 1.25, 1, { hip: 190, hx: 4, lean: .15 + Math.sin(wr * .5) * .008, nod: .3, foot: [[14, 11], [-8, 11]], arm: [{ h: [96 + sw * 22, 218 + st * 26], pole: [-.3, 1] }, { h: [58, 214], pole: [-.3, 1] }], t, face: { mood: 0, look: [.5, 1], blink: Math.sin(t * 2.4) > .96 ? 1 : 0 } }, PH);
      fvPoly(g, [[-300, 1200], [1500, 1200], [1500, 1272], [-300, 1272]], PP.gold, { L: [.3, -.9] }); fvPoly(g, [[-300, 1272], [1500, 1272], [1500, 1900], [-300, 1900]], PP.amber, { L: [0, -1], htc: 'rgba(29,26,26,.5)' }); for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(29,26,26,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-250 + i * 270, 1290); g.lineTo(-250 + i * 270, 1890); g.stroke(); }
      fvLetter(g, 700, 1186, -.05, .85, false); fvLetter(g, 765, 1182, .08, .8, false); fvLetter(g, 640, 1188, .14, .8, false); ppSparks(g, 700 + sw * 24, 1190, st > .85 ? .4 : 0, 60);
      fvFill(g, [[880, 1200], [892, 1110], [970, 1110], [982, 1200]], PP.teal, { L: [.4, -.7] }); glow(g, 930, 1110, 260, '255,190,80', .5); g.fillStyle = PP.gold; g.strokeStyle = FVINK; g.lineWidth = 4; g.beginPath(); g.arc(930, 1106, 22, 0, 6.3); g.fill(); g.stroke(); });
  }); ppGrade(c, t); }); }
function pp_telegram(c, t, d, T) { ppWith(() => {
  FVLD = [.7, -.45]; const cam = bxCam(t, [[0, 700, 1560, 1.5, .06], [d, 720, 1520, 1.85, .02]]), rd = fvEase((t - .2) / 1.6), sl = fvEase((t - 1.4) / 1.2), br = Math.sin(t * 1.4) * .01;
  cuView(c, cam, (L, g) => {
    L(.6, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#143f47'], [1, '#0d2a30']]); g.fillRect(-600, -300, 2400, 2600); ppHalftone(g, -300, 0, 1500, 1500, [0, 1], '#071619', 12, 4.8, .05, .9, .6); glow(g, 960, 860, 640, '255,160,50', .4); for (let i = 0; i < 10; i++) { g.fillStyle = 'rgba(239,227,200,.04)'; g.fillRect(-100 + i * 130, 0, 60, 1900); } });
    L(1, g => {
      fvPerson(g, 560, 1800, 1.25, 1, { hip: 190, hx: 4, lean: .04 + sl * .08 + br, nod: .1 + rd * .1 + sl * .26, foot: [[12, 11], [-10, 11]], arm: [{ h: [96, 238], pole: [-.2, 1] }, { h: [80, 226], pole: [-.2, 1] }], t, face: { mood: -.2 - sl * .7, brow: .3 + sl * .8, look: [.3, 1], tear: seg(t, 2.2, 3.3), blink: Math.sin(t * 2.4) > .97 ? 1 : 0 },
        props: (g2, J) => { const a = J.arms[0].Hd, b = J.arms[1].Hd, cx = (a[0] + b[0]) / 2 + 24, cy = (a[1] + b[1]) / 2 - 64; glow(g2, cx, cy, 280, '255,210,130', .35); g2.save(); g2.translate(cx, cy); g2.rotate(-.06); fvPoly(g2, [[-62, -88], [62, -92], [66, 88], [-64, 92]], PP.cream, { L: [.5, -.5], sp: 5 }); fvPoly(g2, [[-62, -88], [62, -92], [63, -64], [-62, -60]], PP.red, { flat: true });
          g2.strokeStyle = FVINK; g2.lineWidth = 4; g2.lineCap = 'round'; for (let i = 0; i < 6; i++) { g2.globalAlpha = fvEase((t - .3 - i * .28) / .3); g2.beginPath(); g2.moveTo(-42, -34 + i * 20); g2.lineTo(40 - (i % 3) * 14 + Math.sin(i) * 4, -34 + i * 20); g2.stroke(); } g2.globalAlpha = 1; g2.restore(); } }, PH); });
    L(1.3, g => ppBlades(g, 2150, t, '#071619'));
  }); ppGrade(c, t); }); }
['porch', 'letters', 'photo', 'village', 'postoffice', 'telegram'].forEach(n => { SHOT_LIBRARY['pp_lt_' + n] = { draw: { porch: pp_porch, letters: pp_letters, photo: pp_photo, village: pp_village, postoffice: pp_postoffice, telegram: pp_telegram }[n], cues: SHOT_LIBRARY['lt_' + n].cues }; });
