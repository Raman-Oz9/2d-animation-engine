// g_m.js — THE FREE RIDE: vehicles (oriented, wheels roll), city street, bus interior, hospital room.
'use strict';
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul3 = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const BUSC = [30, 150, 140];
function wheelRoll(g, cx, cy, r, roll) { g.fillStyle = '#101218'; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); g.fillStyle = '#2a2d38'; g.beginPath(); g.arc(cx, cy, r * 0.84, 0, TAU); g.fill(); g.fillStyle = '#c8ccd6'; g.beginPath(); g.arc(cx, cy, r * 0.58, 0, TAU); g.fill(); g.strokeStyle = '#7c8292'; g.lineWidth = r * 0.1; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + roll; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * 0.16, cy + Math.sin(a) * r * 0.16); g.lineTo(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55); g.stroke(); } g.fillStyle = '#555b6a'; g.beginPath(); g.arc(cx, cy, r * 0.12, 0, TAU); g.fill(); }
function carArt2(g, w, h, c, night, roll) {
  carArt(g, w, h, c, night, 0); // body (wheels drawn static here) then overdraw wheels rolling
  for (const cx of [190, 690]) wheelRoll(g, cx, 232, 52, roll);
}
function busArt(g, w, h, o) {
  const c = BUSC, dk = shadeC(c, 0.7), t = o.t || 0; g.lineJoin = 'round';
  g.fillStyle = 'rgba(0,0,0,0.28)'; g.beginPath(); g.ellipse(630, 448, 600, 16, 0, 0, TAU); g.fill();
  const body = () => { g.beginPath(); g.moveTo(20, 420); g.lineTo(20, 70); g.quadraticCurveTo(20, 30, 70, 30); g.lineTo(1150, 30); g.quadraticCurveTo(1236, 34, 1244, 100); g.lineTo(1250, 330); g.quadraticCurveTo(1252, 380, 1228, 392); g.lineTo(1228, 420); g.closePath(); };
  body(); g.fillStyle = '#f2f4f2'; g.fill(); g.save(); body(); g.clip(); g.fillStyle = shadeC(c, 1); g.fillRect(0, 262, w, 140); g.fillStyle = '#ffd23a'; g.fillRect(0, 250, w, 12); g.fillStyle = dk; g.fillRect(0, 392, w, 40); g.fillStyle = '#cfd6d8'; g.fillRect(0, 30, w, 10); g.restore();
  // windows
  const wins = [[60, 120], [200, 310], [330, 440], [460, 570], [690, 800], [820, 930], [950, 1060]];
  g.fillStyle = '#9ccbe6'; for (const [a, b] of wins) { g.beginPath(); g.roundRect(a, 66, b - a - 10, 150, 14); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.30)'; for (const [a, b] of wins) { g.beginPath(); g.moveTo(a + 14, 216); g.lineTo(a + 60, 66); g.lineTo(a + 84, 66); g.lineTo(a + 38, 216); g.closePath(); g.save(); g.beginPath(); g.roundRect(a, 66, b - a - 10, 150, 14); g.clip(); g.beginPath(); g.moveTo(a + 14, 216); g.lineTo(a + 60, 66); g.lineTo(a + 84, 66); g.lineTo(a + 38, 216); g.closePath(); g.fill(); g.restore(); }
  // doors (front door x~1000, mid door x~600)
  for (const [a, b] of [[1080, 1170]]) { const open = o.door || 0; g.fillStyle = open ? '#2c3a3a' : '#9ccbe6'; g.beginPath(); g.roundRect(a, 66, b - a, 328, 10); g.fill(); g.strokeStyle = '#ccd4d4'; g.lineWidth = 5; g.stroke(); if (!open) { g.beginPath(); g.moveTo((a + b) / 2, 70); g.lineTo((a + b) / 2, 390); g.stroke(); } else { g.fillStyle = '#e6dfa8'; g.fillRect(a + 8, 330, b - a - 16, 8); g.fillRect(a + 8, 366, b - a - 16, 8); } }
  g.fillStyle = '#9ccbe6'; g.beginPath(); g.roundRect(600, 66, 70, 328, 10); g.fill(); g.strokeStyle = '#ccd4d4'; g.lineWidth = 5; g.stroke(); g.beginPath(); g.moveTo(635, 70); g.lineTo(635, 390); g.stroke();
  // destination sign + number
  g.fillStyle = '#10141c'; g.fillRect(1000, 36, 200, 24); g.font = `bold 20px ${UIF}`; g.fillStyle = '#ffb53a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('14  CITY CENTRE', 1100, 49);
  g.font = `bold 74px ${UIF}`; g.fillStyle = '#fff'; g.fillText('14', 330, 330); g.font = `bold 34px ${UIF}`; g.fillText('CITY  BUS', 760, 322);
  // wheels
  for (const cx of [250, 1000]) { g.fillStyle = '#0c0e14'; g.beginPath(); g.arc(cx, 408, 82, Math.PI, 0); g.lineTo(cx + 82, 430); g.lineTo(cx - 82, 430); g.closePath(); g.fill(); }
  for (const cx of [250, 1000]) wheelRoll(g, cx, 414, 66, o.roll || 0);
  g.fillStyle = '#fff6d0'; g.beginPath(); g.roundRect(1222, 318, 28, 24, 8); g.fill(); g.fillStyle = '#d62a34'; g.fillRect(20, 300, 12, 36);
  g.fillStyle = '#262a34'; g.fillRect(1180, 18, 58, 12); g.fillRect(380, 4, 160, 26); g.fillStyle = '#e3e7e8'; g.fillRect(396, 10, 128, 16);
  g.fillStyle = '#20242e'; g.fillRect(14, 420, 50, 14); g.fillRect(1190, 420, 40, 14);
}
function vehicleFrontArt(g, w, h, c, bus) { g.fillStyle = shadeC(c, bus ? 1 : 1); g.beginPath(); g.roundRect(0, 0, w, h, 16); g.fill(); g.fillStyle = '#9ccbe6'; g.beginPath(); g.roundRect(w * 0.1, h * 0.1, w * 0.8, h * 0.42, 14); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.moveTo(w * 0.15, h * 0.5); g.lineTo(w * 0.3, h * 0.1); g.lineTo(w * 0.38, h * 0.1); g.lineTo(w * 0.23, h * 0.5); g.fill(); g.fillStyle = '#1b1d26'; g.fillRect(w * 0.2, h * 0.7, w * 0.6, h * 0.14); g.fillStyle = '#fff3b0'; for (const q of [0.04, 0.8]) { g.beginPath(); g.roundRect(w * q + w * 0.02, h * 0.58, w * 0.14, h * 0.1, 6); g.fill(); } g.fillStyle = '#20242e'; g.fillRect(0, h * 0.9, w, h * 0.1); if (bus) { g.fillStyle = '#10141c'; g.fillRect(w * 0.3, 0, w * 0.4, h * 0.08); g.font = `bold ${h * 0.07}px ${UIF}`; g.fillStyle = '#ffb53a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('14  CITY CENTRE', w / 2, h * 0.04); } }
function vehicle2(x, z, rot, kind, c, t, o = {}) {
  const bus = kind === 'bus', L = bus ? 9.0 : 4.4, Hh = bus ? 3.1 : 1.5, Wd = bus ? 2.5 : 1.8, pw = bus ? 1260 : 880, ph = bus ? 465 : 300, night = TONE[2] > TONE[0] + 0.1;
  const dx = Math.cos(rot), dz = -Math.sin(rot), nx = Math.sin(rot), nz = Math.cos(rot);
  ITEMS.push({ d: distTo([x, Hh / 2, z]) - 0.5, f: () => {
    const cv = [CAM.C[0] - x, 0, CAM.C[2] - z], along = cv[0] * dx + cv[2] * dz, across = cv[0] * nx + cv[2] * nz, sd = across >= 0 ? 1 : -1;
    const sideAt = sgn => { const cx = x + nx * sgn * Wd / 2, cz = z + nz * sgn * Wd / 2; const p0 = [cx - dx * L / 2, Hh, cz - dz * L / 2], ux = [dx * L, 0, dz * L]; onPlane(p0, ux, [0, -Hh, 0], pw, ph, g => { if (bus) busArt(g, pw, ph, { t, roll: o.roll, door: o.door }); else carArt2(g, pw, ph, c, night, o.roll || 0); }); };
    const capAt = (sgn, art) => { const cx = x + dx * sgn * L / 2, cz = z + dz * sgn * L / 2, wd = Wd; const p0 = [cx - nx * wd / 2, Hh * (bus ? 1 : 0.8), cz - nz * wd / 2]; onPlane(p0, [nx * wd, 0, nz * wd], [0, -Hh * (bus ? 1 : 0.8) + 0.12, 0], 300, bus ? 360 : 190, g => art(g)); };
    const P = (a, q, y, k = 1) => [x + dx * a * L / 2 * k + nx * q * Wd / 2, y, z + dz * a * L / 2 * k + nz * q * Wd / 2];
    const sh = (col, k) => [Math.min(255, col[0] * k), Math.min(255, col[1] * k), Math.min(255, col[2] * k)]; const base = bus ? BUSC : c, dk = sh(base, 0.78), glass = night ? [60, 90, 130] : [150, 200, 230], camY = CAM.C[1];
    const face = (pts, col) => quadF(pts, col, 1);
    if (bus) {
      const fa = along > 0 ? 1 : -1;
      face([P(fa, -1, 0.32), P(fa, 1, 0.32), P(fa, 1, Hh), P(fa, -1, Hh)], fa > 0 ? dk : sh(base, 0.7));
      if (fa > 0) { face([P(fa, -0.86, 1.25), P(fa, 0.86, 1.25), P(fa, 0.86, 2.85), P(fa, -0.86, 2.85)], glass); face([P(fa, -0.86, 2.95), P(fa, 0.86, 2.95), P(fa, 0.86, 3.05), P(fa, -0.86, 3.05)], [255, 200, 60]); for (const q of [-0.8, 0.8]) face([P(fa, q - 0.12, 0.55), P(fa, q + 0.12, 0.55), P(fa, q + 0.12, 0.8), P(fa, q - 0.12, 0.8)], [255, 244, 190]); face([P(fa, -0.5, 0.45), P(fa, 0.5, 0.45), P(fa, 0.5, 0.7), P(fa, -0.5, 0.7)], [60, 66, 78]); }
      else { face([P(fa, -0.86, 1.4), P(fa, 0.86, 1.4), P(fa, 0.86, 2.7), P(fa, -0.86, 2.7)], sh(glass, 0.8)); for (const q of [-0.8, 0.8]) face([P(fa, q - 0.12, 0.55), P(fa, q + 0.12, 0.55), P(fa, q + 0.12, 0.8), P(fa, q - 0.12, 0.8)], [220, 50, 50]); }
      if (camY > Hh) face([P(-1, -1, Hh), P(1, -1, Hh), P(1, 1, Hh), P(-1, 1, Hh)], sh(base, 1.1));
    } else {
      const fa = along > 0 ? 1 : -1, hh = 0.85, rf = 1.45;
      const cf = 0.34 * fa, cr = -0.62 * fa;
      face([P(fa, -1, 0.28), P(fa, 1, 0.28), P(fa, 1, hh), P(fa, -1, hh)], fa > 0 ? base : sh(base, 0.8));
      if (fa > 0) { for (const q of [-0.7, 0.7]) face([P(fa, q - 0.2, 0.52), P(fa, q + 0.2, 0.52), P(fa, q + 0.2, 0.7), P(fa, q - 0.2, 0.7)], [255, 244, 190]); face([P(fa, -0.4, 0.34), P(fa, 0.4, 0.34), P(fa, 0.4, 0.46), P(fa, -0.4, 0.46)], [50, 54, 64]); }
      else for (const q of [-0.7, 0.7]) face([P(fa, q - 0.2, 0.52), P(fa, q + 0.2, 0.52), P(fa, q + 0.2, 0.7), P(fa, q - 0.2, 0.7)], [220, 50, 50]);
      // hood/trunk top, windshield slope, roof
      if (camY > hh) { face([P(1, -1, hh), P(0.34, -1, hh), P(0.34, 1, hh), P(1, 1, hh)], sh(base, 1.12)); face([P(-1, -1, hh), P(-0.62, -1, hh), P(-0.62, 1, hh), P(-1, 1, hh)], sh(base, 1.1)); }
      const slope = (a0, a1) => face([[...P(a0, -0.86, hh)], [...P(a0, 0.86, hh)], [...P(a1, 0.8, rf)], [...P(a1, -0.8, rf)]], glass);
      if (fa > 0) slope(0.34, 0.2); else slope(-0.62, -0.46);
      if (camY > rf) face([P(0.2, -0.8, rf), P(-0.46, -0.8, rf), P(-0.46, 0.8, rf), P(0.2, 0.8, rf)], sh(base, 1.12));
    }
    sideAt(sd);
  } });
}
// --------- CITY ----------
function setCity(t, mood) {
  const dawn = mood === 'dawn', day = mood === 'day', sun = mood === 'sun';
  TONE = dawn ? [0.9, 0.95, 1.12] : sun ? [1.08, 0.97, 0.86] : [1.0, 1.0, 1.02];
  { const gr = ctx.createLinearGradient(0, 0, 0, H); if (dawn) { gr.addColorStop(0, '#46558f'); gr.addColorStop(0.5, '#e69aa0'); gr.addColorStop(1, '#ffc88a'); } else if (sun) { gr.addColorStop(0, '#6d8ad0'); gr.addColorStop(0.55, '#ffc58a'); gr.addColorStop(1, '#ffe2a0'); } else { gr.addColorStop(0, '#5aa8e6'); gr.addColorStop(1, '#bfe3f7'); } ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); }
  for (let i = -9; i <= 9; i++) { const bh = 8 + hsh(i * 3.1) * 16, bw = 4 + hsh(i * 7.7) * 3; B(i * 6.2, 0, -38 - hsh(i * 1.7) * 8, bw, bh, 4, 0, dawn ? [128, 108, 150] : sun ? [180, 130, 150] : [150, 176, 206], { noedge: 1, flat: 1, screen: (g, w, h) => { for (let y = 8; y < h - 4; y += 14) for (let x = 6; x < w - 8; x += 12) if (hsh(x * 3 + y * 5 + i * 11) > 0.62) { g.fillStyle = dawn ? '#ffe3a0' : '#e8f4ff'; g.fillRect(x, y, 6, 8); } }, pw: 60, ph: 60 * bh / bw }); }
  floorQ(-90, -60, 90, 16, 0, dawn ? [104, 120, 110] : [110, 160, 110], 1);
  floorQ(-90, -2.6, 90, 5.2, 0.003, dawn ? [78, 84, 100] : [92, 96, 108], 1);
  for (let x = -90; x < 90; x += 4) quadF([[x, 0.006, 1.2], [x + 2, 0.006, 1.2], [x + 2, 0.006, 1.32], [x, 0.006, 1.32]], [236, 214, 120], 1);
  floorQ(-90, -4.6, 90, -2.6, 0.01, [176, 172, 172], 1); for (let x = -90; x < 90; x += 2.2) quadF([[x, 0.012, -4.6], [x + 0.04, 0.012, -4.6], [x + 0.04, 0.012, -2.6], [x, 0.012, -2.6]], [146, 142, 146], 1);
  quadF([[-90, 0.012, -2.62], [90, 0.012, -2.62], [90, 0.012, -2.5], [-90, 0.012, -2.5]], [210, 206, 200], 1);
  for (let z = -2.2; z < 5; z += 0.7) quadF([[7.0, 0.012, z], [10.0, 0.012, z], [10.0, 0.012, z + 0.4], [7.0, 0.012, z + 0.4]], [236, 236, 230], 1);
  // building row
  const BC = [[212, 150, 120], [150, 172, 208], [222, 200, 130], [168, 126, 176], [150, 194, 160], [226, 168, 138]];
  for (let i = -6; i <= 6; i++) { const x = i * 7.3, bh = 5 + hsh(i * 2.3) * 5, c = BC[(i + 12) % 6]; B(x, 0, -10, 6.6, bh, 4.5, 0, c, { screen: (g, w, h) => { for (let y = 14; y < h - 60; y += 34) for (let xx = 10; xx < w - 20; xx += 34) { g.fillStyle = hsh(xx + y + i * 17) > 0.45 ? (dawn ? '#ffe2a0' : '#bfe0f6') : (dawn ? '#6a7098' : '#7a9fc0'); g.fillRect(xx, y, 20, 24); } g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, h - 46, w, 46); g.fillStyle = hsh(i) > 0.5 ? '#e8c34a' : '#d85a4a'; g.fillRect(14, h - 40, 120, 34); }, pw: 280, ph: 280 * bh / 6.6, bias: 1 }); }
  // bus stop shelter (x=-2.2, on sidewalk) + sign
  B(-2.2, 0, -3.7, 3.0, 0.08, 1.2, 0, [150, 156, 168], { noedge: 1 }); B(-3.65, 0.08, -3.7, 0.08, 2.2, 1.1, 0, [60, 66, 80], { noedge: 1 }); B(-0.75, 0.08, -3.7, 0.08, 2.2, 1.1, 0, [60, 66, 80], { noedge: 1 }); B(-2.2, 2.28, -3.7, 3.2, 0.1, 1.3, 0, [70, 76, 92]); B(-2.2, 0.1, -4.15, 2.8, 2.1, 0.05, 0, [150, 200, 230], { noedge: 1, flat: 1, screen: (g, w, h) => { g.fillStyle = 'rgba(200,230,250,0.45)'; g.fillRect(0, 0, w, h); T(g, 'ROUTE 14  •  CITY CENTRE', w / 2, 40, 30, '#173a5a', 'center'); }, pw: 400, ph: 300 }); B(-2.2, 0.5, -3.55, 1.6, 0.08, 0.4, 0, [190, 140, 90]);
  B(-0.35, 0, -2.9, 0.1, 3.0, 0.1, 0, [74, 80, 94]); B(-0.35, 2.5, -2.92, 0.7, 0.7, 0.05, 0, [255, 216, 60], { noedge: 1, flat: 1, screen: (g, w, h) => T(g, '14', w / 2, h / 2, h * 0.7, '#222', 'center'), pw: 100, ph: 100 });
  // lamp posts, trees, traffic light
  for (const x of [-9, 4, 15]) { B(x, 0, -3.0, 0.12, 4.0, 0.12, 0, [64, 68, 82]); B(x - 0.4, 4.0, -3.0, 0.9, 0.1, 0.25, 0, [72, 76, 90]); }
  for (const x of [-13, 6.5, 13]) { B(x, 0, -4.1, 0.28, 1.9, 0.28, 0, [98, 70, 54]); B(x, 1.7, -4.1, 1.9, 1.6, 1.6, 0, dawn ? [70, 130, 96] : [64, 150, 90]); B(x, 3.0, -4.1, 1.3, 1.0, 1.2, 0, dawn ? [80, 142, 104] : [76, 164, 100]); }
  const red = t > 52.3 && t < 70.5; B(9.8, 0, -2.9, 0.16, 4.2, 0.16, 0, [54, 58, 70]); B(9.8, 3.4, -2.92, 0.5, 1.3, 0.3, 0, [30, 32, 40]); B(9.8, 4.0, -2.62, 0.3, 0.3, 0.04, 0, red ? [255, 60, 60] : [90, 20, 20], { em: red ? [255, 60, 60] : null, flat: 1, noedge: 1 }); B(9.8, 3.62, -2.62, 0.3, 0.3, 0.04, 0, [90, 80, 20], { flat: 1, noedge: 1 }); B(9.8, 3.24, -2.62, 0.3, 0.3, 0.04, 0, red ? [14, 60, 30] : [60, 255, 120], { em: red ? null : [60, 255, 120], flat: 1, noedge: 1 });
}
// --------- BUS INTERIOR ----------
function busScroll(t) { let p = 0; const ph = [[0, 19, 1.0], [19, 23.6, 0], [23.6, 56.3, 1.0], [56.3, 100, 0]]; for (const [a, b, s] of ph) { if (t > a) p += (Math.min(t, b) - a) * s; } return p * 5; }
function setBus(t, seasonIdx) {
  TONE = [1.0, 0.98, 0.94]; const x0 = -4.4, x1 = 4.4, zf = -1.25, zn = 1.25, fy = 0.35;
  ctx.fillStyle = '#2b3446'; ctx.fillRect(0, 0, W, H);
  wallQ2(x0, fy, x1, 2.6, zf, [210, 218, 226], 1); floorQ(x0, zf, x1, zn, fy, [92, 98, 112], 1);
  for (let x = x0; x < x1; x += 0.4) quadF([[x, fy + 0.004, zf], [x + 0.04, fy + 0.004, zf], [x + 0.04, fy + 0.004, zn], [x, fy + 0.004, zn]], [78, 84, 98], 1);
  const sc = busScroll(t), sea = seasonIdx || 0;
  for (const [a, b] of [[-4.0, -2.6], [-2.2, -0.8], [-0.4, 1.0], [1.4, 2.8]]) { onPlane([a, 2.1, zf + 0.01], [b - a, 0, 0], [0, -1.15, 0], 300, 300 * 1.15 / (b - a), (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, sea ? '#d8ecf8' : '#ffb7a0'); gr.addColorStop(1, sea ? '#f4fbff' : '#ffe0b0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const off = (sc + a * 4) % 400; for (let k = -1; k < 4; k++) { const bx = k * 160 - off % 160 + (a * 40); const bh = 50 + 80 * hsh(Math.floor((sc + a * 4 - off % 160) / 160) + k + 3.3); g.fillStyle = sea ? '#9eb4c8' : '#7a6a8a'; g.fillRect(bx, h - bh, 120, bh); g.fillStyle = sea ? '#e2f0fa' : '#ffd890'; for (let yy = h - bh + 10; yy < h - 8; yy += 22) g.fillRect(bx + 14, yy, 18, 12), g.fillRect(bx + 62, yy, 18, 12); } g.fillStyle = sea ? '#e8e8ee' : '#8a8a96'; g.fillRect(0, h - 14, w, 14); }); }
  for (const [a, b] of [[-4.0, -2.6], [-2.2, -0.8], [-0.4, 1.0], [1.4, 2.8]]) frameBox(a, 0.95, b, 2.1, zf + 0.02, [150, 160, 170], 0.06);
  for (const x of [-4.2, -2.4, -0.6, 1.2, 3.0]) B(x, 0.95, zf + 0.04, 0.06, 1.2, 0.06, 0, [160, 170, 180], { noedge: 1 });
  B(0, 2.5, zf + 0.04, 8.8, 0.08, 0.1, 0, [196, 204, 210]);
  // poles + benches
  for (const x of [-1.6, 0.4]) B(x, fy, 0.5, 0.05, 2.0, 0.05, 0, [236, 200, 60], { noedge: 1 });
  B(-0.6, 2.3, 0.5, 4.2, 0.05, 0.05, 0, [236, 200, 60], { noedge: 1 });
  for (const [a, w] of [[-3.3, 2.4], [0.5, 2.2]]) { B(a, fy, zf + 0.28, w, 0.4, 0.55, 0, [56, 90, 150], { bias: 0.6 }); B(a, fy + 0.4, zf + 0.06, w, 0.6, 0.12, 0, [48, 80, 138], { bias: 0.8 }); }
  // driver area
  B(3.3, fy, 0.05, 0.62, 0.42, 0.62, 0, [40, 44, 56], { bias: 0.6 }); B(2.98, fy + 0.4, 0.05, 0.12, 0.7, 0.55, 0, [40, 44, 56], { bias: 0.8 });
  B(4.25, fy, 0.05, 0.4, 0.62, 1.0, 0, [46, 52, 66]); B(4.2, fy + 0.62, 0.05, 0.5, 0.06, 1.1, 0, [60, 68, 84]);
  B(3.9, fy + 0.68, -0.3, 0.1, 0.25, 0.25, 0, [210, 214, 220], { screen: (g, w, h) => { g.fillStyle = '#10141c'; g.fillRect(0, 0, w, h); T(g, 'FARE', w / 2, h * 0.3, h * 0.28, '#8fd0a0', 'center'); T(g, '1.50', w / 2, h * 0.7, h * 0.34, '#d6f0dc', 'center'); }, pw: 100, ph: 100 });
  
  ITEMS.push({ d: distTo([3.68, 1.25, 0.27]) - 0.9, f: () => { const sd = [0.5, 0, -0.87], fw = [0.87, 0, 0.5], c = [3.68, 1.25, 0.27]; ctx.strokeStyle = '#14161c'; ctx.lineWidth = 13; ctx.lineJoin = 'round'; ctx.beginPath(); let ok = true; for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, p = proj([c[0] + 0.21 * Math.cos(a) * sd[0] + 0.2 * Math.sin(a) * 0.0, c[1] + 0.21 * Math.sin(a), c[2] + 0.21 * Math.cos(a) * sd[2]]); if (!p) { ok = false; break; } i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } if (ok) ctx.stroke(); const q = proj([3.9, 0.98, 0.45]), r0 = proj(c); if (q && r0) { ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } });
  // heater vent
  if (t > 32 && t < 35) { onPlane([3.9, fy + 1.0, 0.7], [0, 0, 0.5], [0, -0.3, 0], 200, 120, (g, w, h) => { g.strokeStyle = 'rgba(255,150,90,0.85)'; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); for (let y = h; y > 0; y -= 8) g.lineTo(30 + i * 70 + Math.sin(y * 0.15 + t * 6 + i) * 10, y); g.stroke(); } }); }
}
// --------- HOSPITAL ----------
function setHospital(t) {
  TONE = [1.0, 1.0, 1.02]; ctx.fillStyle = '#cfe0e6'; ctx.fillRect(0, 0, W, H);
  floorQ(-8, -3.6, 8, 4.5, 0, [186, 200, 206], 1); for (let x = -8; x < 8; x += 1.2) quadF([[x, 0.003, -3.6], [x + 0.03, 0.003, -3.6], [x + 0.03, 0.003, 4.5], [x, 0.003, 4.5]], [170, 184, 190], 1);
  wallQ2(-8, 0, 8, 4.2, -3.6, [214, 232, 236], 1); wallQ2(-8, 0, 8, 1.0, -3.59, [150, 200, 204], 1); wallQ2(-8, 1.0, 8, 1.06, -3.58, [240, 250, 250], 1);
  onPlane([1.7, 3.3, -3.57], [2.0, 0, 0], [0, -1.6, 0], 300, 240, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fd0f2'); gr.addColorStop(1, '#fff0c8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#c8d8e8'; for (let i = 0; i < 5; i++) g.fillRect(i * 64 - 10, h - 60 - hsh(i) * 80, 50, 140); g.fillStyle = '#fff'; g.beginPath(); g.arc(210, 60, 26, 0, TAU); g.arc(236, 66, 20, 0, TAU); g.arc(184, 68, 18, 0, TAU); g.fill(); }); frameBox(1.7, 1.7, 3.7, 3.3, -3.57, [250, 252, 252], 0.09); wallQ2(2.65, 1.7, 2.75, 3.3, -3.56, [250, 252, 252]);
  // bed (head at -x)
  B(0.0, 0.18, -1.5, 2.5, 0.12, 1.0, 0, [210, 214, 222], {bias: 1.2}); B(0.0, 0.3, -1.5, 2.3, 0.22, 0.92, 0, [244, 246, 250], {bias: 1.2}); B(-1.3, 0.1, -1.5, 0.08, 0.9, 1.1, 0, [180, 186, 198], { noedge: 1, bias: 1.2 }); B(1.3, 0.1, -1.5, 0.08, 0.7, 1.1, 0, [180, 186, 198], { noedge: 1, bias: 1.2 });
  B(-0.88, 0.52, -1.5, 0.5, 0.12, 0.56, 0, [255, 255, 255], {bias: 1.2});
  // monitor + IV
  B(-1.9, 0, -2.6, 0.08, 1.7, 0.08, 0, [160, 166, 178], { noedge: 1 }); B(-1.9, 1.5, -2.6, 0.7, 0.5, 0.12, 0, [30, 34, 44], { screen: (g, w, h) => { g.fillStyle = '#05140c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4cff8a'; g.lineWidth = 4; g.beginPath(); const sp = (t * 160) % w; for (let x = 0; x < w; x += 3) { const p = ((x - sp + w) % w) / w; let y = h * 0.6; const q = (p * 3) % 1; if (q > 0.42 && q < 0.46) y -= h * 0.35; else if (q > 0.46 && q < 0.5) y += h * 0.25; else if (q > 0.5 && q < 0.54) y -= h * 0.08; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); T(g, '72  BPM', w * 0.08, h * 0.14, h * 0.14, '#7fff9f'); }, pw: 280, ph: 200 });
  B(-2.0, 0, -0.8, 0.05, 1.9, 0.05, 0, [190, 196, 206], { noedge: 1 }); B(-2.0, 1.7, -0.8, 0.4, 0.05, 0.05, 0, [190, 196, 206], { noedge: 1 }); B(-2.1, 1.25, -0.8, 0.14, 0.42, 0.08, 0, [180, 220, 240], { flat: 1 });
  B(3.2, 0, 0.2, 0.55, 0.5, 0.55, 0, [90, 130, 160]); B(3.2, 0.5, 0.45, 0.55, 0.7, 0.1, 0, [80, 120, 150]);
  B(-4.0, 0.0, -3.0, 1.2, 0.9, 0.6, 0, [236, 240, 244]); B(-4.0, 0.9, -3.0, 0.5, 0.3, 0.4, 0, [226, 90, 90]);
  B(5.2, 0, -3.5, 0.08, 2.1, 1.0, 0, [160, 120, 90]);
  // blanket over legs (after patient)
  B(0.5, 0.52, -1.5, 0.78, 0.07, 0.96, 0, [232, 190, 112], { bias: -0.6 });
}
