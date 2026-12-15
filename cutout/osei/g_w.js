// THE GRAVEDIGGER — world: village hill and graveyard (x -34 .. 14), Osei's hut interior (x = 100)
'use strict';
const DEG = Math.PI / 180;
const CR = { stone: [112, 106, 100], moss: [86, 100, 82], wood: [120, 84, 52], woodD: [78, 54, 34], plank: [132, 100, 66], thatch: [150, 120, 66], earth: [92, 62, 40], gold: [214, 170, 62], iron: [58, 62, 70] };
const HUT_X = -22, GATE_X = -6, PIT = [2.6, -1.2], COFFIN = [6.2, -0.1];
const IX = 100, IX0 = IX - 3, IX1 = IX + 3, IZ0 = -3, IZ1 = 4.5, IWH = 5.6; // hut interior
function plaque(P, w, h, fn) {
  const o = proj(P(0, 0)), u = proj(P(1, 0)), v = proj(P(0, 1)); if (!o || !u || !v) return;
  ctx.save(); ctx.transform(u[0] - o[0], u[1] - o[1], v[0] - o[0], v[1] - o[1], o[0], o[1]); ctx.scale(1 / 100, 1 / 100);
  const lw = 100 * 2.2 / Math.max(8, Math.hypot(u[0] - o[0], u[1] - o[1])); fn(lw * 0.7); ctx.restore();
}
function flame(p, size, t, seed) { // a flickering teardrop flame that always faces the camera, with a soft halo
  const s = proj(p); if (!s) return; const px = size * CAM.F / s[2]; if (px < 3) return; const fl = 0.85 + 0.15 * Math.sin(t * 11 + seed * 3) + 0.08 * Math.sin(t * 23 + seed);
  ctx.save(); ctx.translate(s[0], s[1]);
  const g = (r, c0, c1) => { ctx.fillStyle = ctx.createLinearGradient(0, -r * 1.7, 0, r * 0.4); ctx.fillStyle.addColorStop(0, c0); ctx.fillStyle.addColorStop(1, c1); };
  for (const [k, c0, c1] of [[1, 'rgba(255,120,40,0.95)', 'rgba(255,170,60,0.95)'], [0.62, 'rgba(255,210,110,1)', 'rgba(255,240,180,1)']]) {
    const r = px * 0.2 * k * fl, lean = Math.sin(t * 5 + seed) * 0.15 * r; const gr = ctx.createLinearGradient(0, -r * 2.3, 0, r * 0.5); gr.addColorStop(0, c0); gr.addColorStop(1, c1); ctx.fillStyle = gr;
    ctx.beginPath(); ctx.moveTo(-r * 0.7, 0); ctx.bezierCurveTo(-r * 0.9, -r * 1.0, lean - r * 0.2, -r * 1.5, lean, -r * 2.3 * fl); ctx.bezierCurveTo(lean + r * 0.2, -r * 1.5, r * 0.9, -r * 1.0, r * 0.7, 0); ctx.quadraticCurveTo(0, r * 0.7, -r * 0.7, 0); ctx.fill();
  }
  ctx.restore(); drawGlow([p[0], p[1] + size * 0.15, p[2]], size * 5.5, [255, 150, 70], 0.55 * fl); drawGlow([p[0], p[1] + size * 0.15, p[2]], size * 2.2, [255, 215, 150], 0.5 * fl);
}
function wallQ(a, b, y0, y1, n, col, tex, o) { faceDraw([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], n, col, Object.assign({ noink: true, tex, both: false }, o || {})); }


function cone(cx, y0, cz, r, h, col, N) { for (let i = 0; i < N; i++) { const a0 = i / N * 6.2832, a1 = (i + 1) / N * 6.2832, am = (a0 + a1) / 2; const v = [[cx + r * Math.cos(a0), y0, cz + r * Math.sin(a0)], [cx + r * Math.cos(a1), y0, cz + r * Math.sin(a1)], [cx, y0 + h, cz], [cx, y0 + h, cz]]; faceDraw(v, [Math.cos(am), 0.5, Math.sin(am)], col, { noink: true }); } }

// ---------------------------------------------------------------- weather / light modes
const MODES = {
  dawn:   { sky: ['#42609a', '#c98a92', '#ffd49a'], gnd: [112, 120, 78], gnd2: [86, 98, 62], amb: [0.5, 0.46, 0.46], fog: [214, 168, 150], fog0: 16, fog1: 120, sun: [255, 190, 130], sunk: 1.1, hill: [94, 92, 112], snow: 0, rain: 0 },
  snow:   { sky: ['#8c97a6', '#bcc4cd', '#dde1e6'], gnd: [226, 232, 238], gnd2: [200, 208, 218], amb: [0.62, 0.64, 0.7], fog: [206, 212, 220], fog0: 10, fog1: 90, sun: [210, 220, 240], sunk: 0.3, hill: [170, 178, 192], snow: 1, rain: 0 },
  rain:   { sky: ['#3a4252', '#5f6978', '#8d97a2'], gnd: [70, 84, 62], gnd2: [54, 68, 52], amb: [0.4, 0.43, 0.5], fog: [112, 122, 134], fog0: 8, fog1: 70, sun: [150, 170, 200], sunk: 0.25, hill: [72, 82, 92], snow: 0, rain: 1 },
  dusk:   { sky: ['#2b2838', '#8a5a58', '#e29a60'], gnd: [74, 76, 52], gnd2: [56, 58, 42], amb: [0.36, 0.33, 0.38], fog: [160, 112, 84], fog0: 8, fog1: 80, sun: [255, 150, 80], sunk: 0.9, hill: [56, 50, 66], snow: 0, rain: 1 },
  spring: { sky: ['#5f9ad6', '#bcd7e8', '#ffe6b8'], gnd: [104, 152, 74], gnd2: [82, 128, 60], amb: [0.55, 0.55, 0.52], fog: [208, 214, 200], fog0: 20, fog1: 140, sun: [255, 220, 160], sunk: 1.2, hill: [96, 128, 118], snow: 0, rain: 0 },
};
let MODE = MODES.dawn;
function setModeLights(m, t) {
  MODE = MODES[m]; const f = 0.96 + 0.04 * Math.sin(t * 6.1);
  LIGHTS = [{ p: [-30, 7, 8], c: MODE.sun, k: MODE.sunk, r: 90 }, { p: [CAM.tx || 0, 12, 14], c: [190, 200, 230], k: 0.45, r: 60 }];
  if (m === 'dawn' || m === 'dusk' || m === 'rain' || m === 'snow') LIGHTS.push({ p: [HUT_X + 1.8, 1.8, 0.4], c: [255, 170, 90], k: 0.9 * f, r: 3.0 });
  AMB = MODE.amb.slice(); FOGC = MODE.fog.slice(); FOG0 = MODE.fog0; FOG1 = MODE.fog1;
}
function skyG(t) {
  const hz = farProj([CAM.f[0], 0, CAM.f[2]].map((v, i, a) => v / (Math.hypot(a[0], a[2]) || 1)));
  const hy = hz ? hz[1] : (CAM.f[1] > 0 ? -2000 : H + 2000), top = Math.max(0, Math.min(hy, H));
  const g = ctx.createLinearGradient(0, Math.min(0, hy - 1500), 0, hy); g.addColorStop(0, MODE.sky[0]); g.addColorStop(0.62, MODE.sky[1]); g.addColorStop(1, MODE.sky[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top);
  if (hy < 0) { ctx.fillStyle = MODE.sky[0]; ctx.fillRect(0, 0, W, H); }
  const sp = farProj([-0.93, 0.07, -0.36]); if (sp && MODE.sunk > 0.6) { const gr = ctx.createRadialGradient(sp[0], sp[1], 0, sp[0], sp[1], 900); gr.addColorStop(0, 'rgba(255,226,170,0.95)'); gr.addColorStop(0.08, 'rgba(255,200,130,0.5)'); gr.addColorStop(0.35, 'rgba(255,170,110,0.16)'); gr.addColorStop(1, 'rgba(255,170,110,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hy + 40))); ctx.fillStyle = 'rgba(255,244,214,0.95)'; ctx.beginPath(); ctx.arc(sp[0], sp[1], 62 * CAM.F / 1500, 0, 7); ctx.fill(); }
  for (let i = 0; i < 9; i++) { const az = hsh(i + 3) * Math.PI * 2, el = 0.05 + hsh(i + 30) * 0.4, p = farProj([Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)]); if (!p || p[1] > hy - 10) continue; const w = 520 * (CAM.F / 1500) * (0.6 + hsh(i)), x = p[0] + ((t * (6 + 5 * hsh(i))) % 1) * 0; ctx.fillStyle = MODE.snow || MODE.rain ? 'rgba(210,216,224,0.35)' : 'rgba(255,214,200,0.30)'; ctx.beginPath(); ctx.ellipse(x, p[1], w, w * 0.07, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + w * 0.3, p[1] - w * 0.05, w * 0.6, w * 0.06, 0, 0, 7); ctx.fill(); }
  return hy;
}

// ---------------------------------------------------------------- the hill, the hut, the graveyard
function band(z0, z1, col) { fillPoly([[-200, 0, z0], [200, 0, z0], [200, 0, z1], [-200, 0, z1]], rgb(shade(col, [0, 1, 0], [CAM.tx, 0, (z0 + z1) / 2])), null); }
function house(x, z, w, h, d, rc, seed) {
  obox(x, 0, z, w, h, d, 0, [150, 128, 100], { tex: 'plaster', seed, lw: 1.4, dim: [w, h] });
  const ry = h, rh = 1.0 + hsh(seed) * 0.6;
  faceDraw([[x - w / 2 - 0.3, ry, z + d / 2 + 0.3], [x + w / 2 + 0.3, ry, z + d / 2 + 0.3], [x + w / 2 + 0.3, ry + rh, z], [x - w / 2 - 0.3, ry + rh, z]], [0, 0.7, 0.7], rc, { lw: 1.4 });
  faceDraw([[x - w / 2 + 0.5, 0.6, z + d / 2 + 0.01], [x - w / 2 + 1.1, 0.6, z + d / 2 + 0.01], [x - w / 2 + 1.1, 1.3, z + d / 2 + 0.01], [x - w / 2 + 0.5, 1.3, z + d / 2 + 0.01]], [0, 0, 1], [30, 26, 20], { noink: true, em: [255, 190, 110], emk: MODE.sunk > 0.8 || MODE.rain ? 0.7 : 0.1 });
}
function tree(x, z, h, t, leaf) {
  const br = (p, a, el, len, w, d) => { const q = [p[0] + Math.cos(el) * Math.sin(a) * len, p[1] + Math.sin(el) * len, p[2] + Math.cos(el) * Math.cos(a) * len]; const A = proj(p), B = proj(q); if (A && B) { const k = CAM.F / A[2]; ctx.lineCap = 'round'; ctx.strokeStyle = '#1c130e'; ctx.lineWidth = Math.max(1, w * k); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); if (MODE.snow && w * k > 3) { ctx.strokeStyle = 'rgba(244,248,252,0.85)'; ctx.lineWidth = Math.max(1, w * k * 0.4); ctx.beginPath(); ctx.moveTo(A[0], A[1] - w * k * 0.25); ctx.lineTo(B[0], B[1] - w * k * 0.25); ctx.stroke(); } }
    if (d > 0) { for (let i = 0; i < 2; i++) br(q, a + (i ? 0.7 : -0.8) + 0.25 * Math.sin(len * 9 + d), el + (i ? 0.25 : 0.35), len * 0.7, w * 0.62, d - 1); } else if (leaf) { const S = proj(q); if (S) { const rr = 0.55 * CAM.F / S[2]; ctx.fillStyle = 'rgba(96,140,64,0.88)'; ctx.beginPath(); ctx.arc(S[0], S[1], rr, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(140,184,86,0.5)'; ctx.beginPath(); ctx.arc(S[0] - rr * 0.25, S[1] - rr * 0.25, rr * 0.6, 0, 7); ctx.fill(); } } };
  br([x, 0, z], 0.1, 1.45, h * 0.55, 0.3, 0); br([x, 0, z], 0.1, 1.45, h * 0.55, 0.3, 0);
  const T = [x + Math.cos(1.45) * Math.sin(0.1) * h * 0.55, Math.sin(1.45) * h * 0.55, z + Math.cos(1.45) * Math.cos(0.1) * h * 0.55];
  br([x, 0, z], 0.0, 1.5, h * 0.62, 0.32, 0); for (let i = 0; i < 4; i++) br([x, h * (0.45 + 0.1 * i), z], i * 1.7 + 0.5, 0.6 + 0.15 * i, h * 0.45, 0.17, 2);
}
function stoneAt(x, z, kind, rot, seed) {
  const c = kind === 2 ? CR.moss : CR.stone;
  if (kind === 0) { obox(x, 0, z, 0.55, 0.85, 0.16, rot, c, { tex: 'stone', seed, lw: 1.2 }); const A = proj([x, 0.85, z]); if (A) { const k = CAM.F / A[2]; ctx.fillStyle = rgb(shade(c, [0, 0.4, 1], [x, 0.9, z])); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(A[0], A[1], 0.275 * k, 0.12 * k, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); } }
  else if (kind === 1) { obox(x, 0, z, 0.14, 1.0, 0.14, rot, c, { tex: 'stone', seed, lw: 1.2 }); obox(x, 0.62, z, 0.55, 0.14, 0.14, rot, c, { tex: 'stone', seed: seed + 3, lw: 1.2 }); }
  else { obox(x, 0, z, 0.7, 0.55, 0.14, rot, c, { tex: 'stone', seed, lw: 1.2 }); }
  if (MODE.snow) { const A = proj([x, kind === 1 ? 0.76 : kind === 0 ? 0.92 : 0.57, z]); if (A) { const k = CAM.F / A[2]; ctx.fillStyle = 'rgba(244,248,252,0.95)'; ctx.beginPath(); ctx.ellipse(A[0], A[1] - 0.01 * k, (kind === 1 ? 0.3 : 0.26) * k, 0.06 * k, 0, 0, 7); ctx.fill(); } }
}
const STONES = (() => { const a = []; for (let i = 0; i < 16; i++) a.push([-3.4 + i * 1.12 + 0.4 * Math.sin(i * 3.1), -3.9 + 0.35 * Math.sin(i * 1.7), i % 5 === 2 ? 1 : i % 4 === 0 ? 2 : 0, 0.12 * Math.sin(i * 5.3), i * 7 + 3]); for (let i = 0; i < 9; i++) a.push([-4 + i * 2.1 + 0.6 * Math.sin(i * 2.3), -2.9 + 0.2 * Math.sin(i), i % 3 === 1 ? 1 : 0, 0.15 * Math.sin(i * 4.1), i * 11 + 50]); return a; })();
function drawGraveyard(t, o = {}) {
  // back wall, gate posts, side walls
  obox(4.2, 0, -4.7, 21, 1.15, 0.5, 0, CR.stone, { tex: 'stone', seed: 21, lw: 1.4, dim: [21, 1.15] }); obox(-6.0, 0, -3.1, 0.5, 1.15, 3.2, 0, CR.stone, { tex: 'stone', seed: 23, lw: 1.4 }); obox(14.4, 0, -2.7, 0.5, 1.15, 4.0, 0, CR.stone, { tex: 'stone', seed: 24, lw: 1.4 });
  for (const gz of [-1.5]) { obox(-6.0, 0, gz, 0.55, 2.0, 0.55, 0, CR.stone, { tex: 'stone', seed: 31 + gz, lw: 1.4 }); obox(-6.0, 2.0, gz, 0.72, 0.18, 0.72, 0, CR.stone, { lw: 1.4 }); if (MODE.snow) { const A = proj([-6, 2.2, gz]); if (A) { ctx.fillStyle = 'rgba(244,248,252,0.95)'; const k = CAM.F / A[2]; ctx.beginPath(); ctx.ellipse(A[0], A[1], 0.36 * k, 0.07 * k, 0, 0, 7); ctx.fill(); } } }
  for (const [x, z, k, r, sd] of STONES) stoneAt(x, z, k, r, sd);
  tree(10.2, -3.6, 4.6, t, MODE === MODES.spring); tree(-3.4, -4.1, 3.4, t, MODE === MODES.spring);
  // the open grave
  const pit = (px, pz, hx, hz, dp) => {
  const open = [[px - hx, 0, pz + hz], [px + hx, 0, pz + hz], [px + hx, 0, pz - hz], [px - hx, 0, pz - hz]];
  const s0 = polyScreen(open); if (s0.length > 2) { ctx.save(); ctx.beginPath(); ctx.moveTo(s0[0][0], s0[0][1]); for (let i = 1; i < s0.length; i++) ctx.lineTo(s0[i][0], s0[i][1]); ctx.closePath(); ctx.clip();
    fillPoly([[px - hx, -dp, pz + hz], [px + hx, -dp, pz + hz], [px + hx, -dp, pz - hz], [px - hx, -dp, pz - hz]], '#120c08', null);
    const E = [60, 40, 26]; faceDraw([[px - hx, -dp, pz - hz], [px + hx, -dp, pz - hz], [px + hx, 0, pz - hz], [px - hx, 0, pz - hz]], [0, 0, 1], E, { noink: true, dim: [3, 2] });
    faceDraw([[px - hx, -dp, pz + hz], [px - hx, -dp, pz - hz], [px - hx, 0, pz - hz], [px - hx, 0, pz + hz]], [1, 0, 0], E, { noink: true }); faceDraw([[px + hx, -dp, pz - hz], [px + hx, -dp, pz + hz], [px + hx, 0, pz + hz], [px + hx, 0, pz - hz]], [-1, 0, 0], E, { noink: true });
    for (let i = 0; i < 7; i++) { const y = -0.2 - i * 0.2; fillPoly([[px - hx, y, pz - hz + 0.01], [px + hx, y, pz - hz + 0.01], [px + hx, y - 0.04, pz - hz + 0.01], [px - hx, y - 0.04, pz - hz + 0.01]], 'rgba(20,12,6,0.35)', null); }
    ctx.restore(); fillPoly(open, null, INK, 1.8); }
  };
  pit(PIT[0], PIT[1], 1.15, 0.6, 1.5); if (o.pit2) pit(5.4, -1.0, 0.62, 0.36, 1.0);
  const px = PIT[0], pz = PIT[1];
  const dug = o.dug === undefined ? 1 : o.dug; if (o.pit2) cone(5.5, 0, -1.9, 0.7, 0.4, [100, 70, 44], 12);
  cone(px + 0.5, 0, pz - 2.0, 1.15, 0.55 + 0.35 * dug, [104, 72, 46], 14); cone(px - 0.7, 0, pz - 1.9, 0.8, 0.4 + 0.2 * dug, [96, 66, 42], 12);
  // coffin on trestles
  if (o.coffin !== false) { const cx = COFFIN[0], cz = COFFIN[1]; for (const dx of [-0.7, 0.7]) { obox(cx + dx, 0, cz, 0.12, 0.42, 0.7, 0, CR.woodD, { lw: 1.2 }); } obox(cx, 0.42, cz, 1.95, 0.46, 0.62, 0, o.fine ? [58, 40, 30] : [112, 82, 54], { tex: 'plank', seed: 77, lw: 1.5, dim: [2, 0.5] }); obox(cx, 0.88, cz, 2.0, 0.06, 0.68, 0, o.fine ? [78, 54, 38] : [126, 94, 62], { lw: 1.4 }); if (o.fine) { obox(cx, 0.94, cz, 1.9, 0.02, 0.1, 0, CR.gold, { noink: true }); obox(cx, 0.94, cz - 0.0, 0.1, 0.02, 0.6, 0, CR.gold, { noink: true }); } }
}
function drawHillWorld(t, mode, o = {}) {
  setModeLights(mode, t); const hy = skyG(t);
  // far hills
  for (let i = 0; i < 5; i++) { const z = -150 - i * 50, pts = []; for (let k = 0; k <= 16; k++) pts.push([-260 + k * 40, 9 + 9 * Math.sin(k * 0.9 + i * 2) + 6 * hsh(k + i * 7), z]); pts.push([260, -2, z], [-260, -2, z]); fillPoly(pts, rgb(mixc(MODE.hill, MODE.fog, 0.15 + i * 0.14)), null); }
  ctx.fillStyle = rgb(MODE.gnd2); const ground = Math.max(0, Math.min(H, hy)); ctx.fillRect(0, ground, W, H - ground);
  // ground in lit bands
  const zs = [60, 14, 8, 5, 3, 1.5, 0, -1.5, -3, -5, -8, -14, -24, -45, -90, -200]; for (let i = 0; i + 1 < zs.length; i++) band(zs[i], zs[i + 1], i % 2 ? MODE.gnd : mixc(MODE.gnd, MODE.gnd2, 0.5));
  // the village below the hill and the path to the gate
  for (let i = 0; i < 14; i++) { const x = -70 + i * 6.4 + 2 * hsh(i), z = -24 - 6 * hsh(i + 11); house(x, z, 3.6 + hsh(i + 4) * 1.6, 2.4 + hsh(i + 8) * 0.8, 3, [120 + 40 * hsh(i), 60 + 20 * hsh(i + 2), 50], i * 5 + 100); }
  const path = [[-30, 0, 0.7], [-6, 0, 0.55], [0.5, 0, 0.85], [0.5, 0, -0.8], [-6, 0, -0.9], [-30, 0, -0.65]]; fillPoly(path, rgb(shade(MODE.snow ? [196, 190, 188] : [126, 102, 76], [0, 1, 0], [CAM.tx, 0, 0])), null);
  for (let i = 0; i < 26; i++) { const x = CAM.tx - 9 + hsh(i) * 18, z = 1.4 + hsh(i + 5) * 5; if (MODE.snow) continue; const s = proj([x, 0, z]); if (!s) continue; const k = CAM.F / s[2]; ctx.strokeStyle = rgb(shade(MODE.gnd2, [0, 1, 0], [x, 0, z]), 0.8); ctx.lineWidth = Math.max(1, 0.03 * k); ctx.beginPath(); for (let q = -1; q <= 1; q++) { ctx.moveTo(s[0] + q * 0.05 * k, s[1]); ctx.lineTo(s[0] + q * 0.1 * k, s[1] - 0.22 * k * (0.6 + hsh(i + q))); } ctx.stroke(); }
  // the hut and its fence
  drawHut(t, mode); drawGraveyard(t, o);
}
function drawHut(t, mode) {
  const x = HUT_X; obox(x, 0, -1.8, 3.4, 2.3, 2.6, 0.04, [128, 94, 62], { tex: 'plank', seed: 9, lw: 1.5, dim: [3.4, 2.3] });
  const rr = [[x - 2.1, 2.2, 0.25], [x + 2.1, 2.2, 0.25], [x + 1.9, 3.5, -1.8], [x - 1.8, 3.4, -1.8]]; faceDraw(rr, [0, 0.74, 0.67], CR.thatch, { lw: 1.6 });
  { const a = proj(rr[0]), b = proj(rr[3]), c = proj(rr[1]), d = proj(rr[2]); if (a && b && c && d) { ctx.strokeStyle = 'rgba(70,46,18,0.55)'; ctx.lineWidth = 2; for (let i = 1; i < 9; i++) { const u = i / 9; ctx.beginPath(); ctx.moveTo(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); ctx.lineTo(c[0] + (d[0] - c[0]) * u, c[1] + (d[1] - c[1]) * u); ctx.stroke(); } for (let i = 0; i < 26; i++) { const u = hsh(i) , v = hsh(i + 9); ctx.strokeStyle = `rgba(200,170,100,${0.3 + 0.3 * hsh(i + 3)})`; ctx.lineWidth = 2; const px = (a[0] + (c[0] - a[0]) * u) * (1 - v) + (b[0] + (d[0] - b[0]) * u) * v, py = (a[1] + (c[1] - a[1]) * u) * (1 - v) + (b[1] + (d[1] - b[1]) * u) * v; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 8, py + 14); ctx.stroke(); } } }
  if (MODE.snow) { const a = proj(rr[3]), d = proj(rr[2]); if (a && d) { ctx.fillStyle = 'rgba(244,248,252,0.95)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(d[0], d[1]); ctx.lineTo(d[0] + 8, d[1] + 38); ctx.lineTo(a[0] - 8, a[1] + 38); ctx.closePath(); ctx.fill(); } }
  obox(x + 1.3, 1.8, -2.4, 0.5, 2.1, 0.5, 0.1, [96, 88, 84], { tex: 'stone', seed: 15, lw: 1.4 });
  plaque((u, v) => [x - 0.45 + u * 0.9, 0 + v * 1.75, -0.47], 0.9, 1.75, lw => { ctx.fillStyle = rgb(shade([84, 56, 34], [0, 0, 1], [x, 1, -0.4])); ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(100, 0); ctx.lineTo(100, 88); ctx.arc(50, 88, 50, 0, Math.PI, true); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(30,18,8,0.7)'; ctx.lineWidth = lw * 1.6; for (const q of [25, 50, 75]) { ctx.beginPath(); ctx.moveTo(q, 0); ctx.lineTo(q, 120); ctx.stroke(); } ctx.fillStyle = '#d9b25a'; ctx.beginPath(); ctx.arc(82, 46, 4, 0, 7); ctx.fill(); });
  plaque((u, v) => [x - 1.45 + u * 0.7, 0.9 + v * 0.6, -0.47], 0.7, 0.6, lw => { ctx.fillStyle = mode === 'dawn' || mode === 'dusk' ? 'rgb(255,190,110)' : 'rgb(40,36,30)'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = INK; ctx.lineWidth = lw * 3; ctx.strokeRect(0, 0, 100, 100); ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, 100); ctx.moveTo(0, 50); ctx.lineTo(100, 50); ctx.stroke(); });
  // fence, hay, bucket, lantern
  for (let i = 0; i < 9; i++) { const fx = x - 3.8 + i * 0.95; if (Math.abs(fx - x) < 2.1) continue; obox(fx, 0, -0.35, 0.1, 0.95 - 0.06 * hsh(i), 0.1, 0.05 * Math.sin(i * 2), CR.woodD, { lw: 1.2 }); }
  for (const sx of [-1, 1]) for (const yy of [0.55, 0.25]) obox(x + sx * 3.1, yy, -0.35, 2.0, 0.07, 0.07, 0, CR.woodD, { lw: 1.2 });
  obox(x - 3.0, 0, -1.3, 1.0, 0.5, 0.8, 0, [170, 140, 70], { lw: 1.2 }); obox(x + 2.1, 1.7, -0.45, 0.05, 0.3, 0.05, 0, CR.iron, { lw: 1 }); flame([x + 2.1, 1.95, -0.4], 0.07, t, 4);
}

// ---------------------------------------------------------------- Osei's hut, from the inside
const NAME_SYL = ['ma', 'ro', 'ni', 'ka', 'le', 'to', 'sa', 'ben', 'ira', 'del', 'wen', 'ob', 'ar', 'ul', 'fen', 'ta', 'jo', 'mi', 'ha', 'ke', 'ya', 'don', 'ell', 'ru', 'an', 'is', 'tem', 'bo'];
function nameOf(i) { const n = 2 + Math.floor(hsh(i * 3.7) * 2); let s = ''; for (let k = 0; k < n; k++) s += NAME_SYL[Math.floor(hsh(i * 9.1 + k * 4.3) * NAME_SYL.length)]; return s.toUpperCase(); }
function nameWall(P, w, h, cols, rows, seedOff, blank) {
  plaque(P, w, h, lw => {
    ctx.textAlign = 'center'; const cw = 100 / cols, ch = 100 / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const id = seedOff + r * cols + c, x = cw * (c + 0.5), y = 100 - ch * (r + 0.55);
      if (blank && blank[0] === c && blank[1] === r) { const gl = ST.blank || 0; ctx.fillStyle = `rgba(210,168,110,${0.22 + 0.4 * gl})`; ctx.fillRect(x - cw * 0.42, y - ch * 0.38, cw * 0.84, ch * 0.8); if (gl > 0.01) { ctx.shadowColor = 'rgba(255,214,140,0.9)'; ctx.shadowBlur = 40 * gl; ctx.strokeStyle = `rgba(255,224,160,${gl})`; ctx.lineWidth = 0.7; ctx.strokeRect(x - cw * 0.42, y - ch * 0.38, cw * 0.84, ch * 0.8); ctx.shadowBlur = 0; } continue; }
      ctx.save(); ctx.translate(x, y); ctx.scale(1, -1); ctx.font = `700 ${ch * 0.3}px Georgia, serif`; ctx.fillStyle = 'rgba(255,230,180,0.28)'; ctx.fillText(nameOf(id), 0.18, -0.34); ctx.fillStyle = 'rgba(34,20,10,0.92)'; ctx.fillText(nameOf(id), 0, 0);
      ctx.font = `italic ${ch * 0.16}px Georgia, serif`; ctx.fillStyle = 'rgba(255,230,180,0.2)'; ctx.fillText('I was there', 0.12, ch * 0.22 - 0.2); ctx.fillStyle = 'rgba(46,28,14,0.85)'; ctx.fillText('I was there', 0, ch * 0.22); ctx.restore(); }
  });
}
function lightsI(t, door) {
  const f = 0.94 + 0.06 * Math.sin(t * 7.7) + 0.03 * Math.sin(t * 13.3);
  LIGHTS = [{ p: [IX - 0.4, 2.2, IZ0 + 0.8], c: [255, 214, 168], k: 0.95, r: 6 }, { p: [IX + 1.9, 1.35, -0.9], c: [255, 170, 90], k: 1.0 * f, r: 2.8 }, { p: [IX0 - 0.6, 1.6, -0.5], c: [255, 226, 180], k: 1.3 * door, r: 4.5 }, { p: [IX, 4.8, IZ1], c: [160, 170, 210], k: 0.35, r: 12 }];
  AMB = [0.27, 0.25, 0.26]; FOGC = [20, 16, 14]; FOG0 = 14; FOG1 = 70;
}
function drawInterior(t, o = {}) {
  const door = o.door || 0; lightsI(t, door); ST.blank = o.blank || 0; ctx.fillStyle = '#0a0706'; ctx.fillRect(0, 0, W, H);
  faceDraw([[IX0, 0, IZ0], [IX1, 0, IZ0], [IX1, IWH, IZ0], [IX0, IWH, IZ0]], [0, 0, 1], [96, 70, 46], { noink: true, tex: 'plankv', seed: 3, dim: [6, IWH] });
  faceDraw([[IX0, 0, IZ1], [IX0, 0, IZ0], [IX0, IWH, IZ0], [IX0, IWH, IZ1]], [1, 0, 0], [92, 68, 44], { noink: true, tex: 'plankv', seed: 5, dim: [7.5, IWH] });
  faceDraw([[IX1, 0, IZ0], [IX1, 0, IZ1], [IX1, IWH, IZ1], [IX1, IWH, IZ0]], [-1, 0, 0], [92, 68, 44], { noink: true, tex: 'plankv', seed: 7, dim: [7.5, IWH] });
  faceDraw([[IX0, 0, IZ1], [IX1, 0, IZ1], [IX1, 0, IZ0], [IX0, 0, IZ0]], [0, 1, 0], [112, 82, 54], { noink: true, tex: 'plank', seed: 9, dim: [6, 7.5] });
  // the names: back wall, right wall (with its blank place) and what is left of the door wall
  nameWall((u, v) => [IX0 + 0.25 + u * 5.5, 0.6 + v * 3.0, IZ0 + 0.02], 5.5, 3.0, 9, 11, 0, [6, 7]);
  nameWall((u, v) => [IX1 - 0.02, 0.6 + v * 3.0, IZ0 + 0.3 + u * 6.0], 6.0, 3.0, 10, 11, 200);
  nameWall((u, v) => [IX0 + 0.02, 0.6 + v * 3.0, IZ1 - 0.3 - u * 2.6], 2.6, 3.0, 4, 11, 400);
  // dawn window above the bed
  plaque((u, v) => [IX - 0.7 + u * 1.5, 1.9 + v * 1.0, IZ0 + 0.04], 1.5, 1.0, lw => { const g = ctx.createLinearGradient(0, 100, 0, 0); g.addColorStop(0, '#ffe0a8'); g.addColorStop(1, '#9ec4ea'); ctx.fillStyle = g; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = lw * 5; ctx.strokeRect(0, 0, 100, 100); ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, 100); ctx.moveTo(0, 50); ctx.lineTo(100, 50); ctx.stroke(); });
  drawGlow([IX + 0.1, 2.4, IZ0 + 0.6], 3.6, [255, 224, 170], 0.38);
  // door in the left wall: dark frame, bright morning beyond, leaf swung open
  faceDraw([[IX0 + 0.01, 0, 0.4], [IX0 + 0.01, 0, -1.8], [IX0 + 0.01, 2.2, -1.8], [IX0 + 0.01, 2.2, 0.4]], [1, 0, 0], [30, 24, 18], { noink: true, em: [255, 226, 176], emk: 0.85 * door + 0.0, both: true });
  { const w = 2.2 * (1 - door); if (w > 0.03) faceDraw([[IX0 + 0.012, 0, 0.4], [IX0 + 0.012, 0, 0.4 - w], [IX0 + 0.012, 2.2, 0.4 - w], [IX0 + 0.012, 2.2, 0.4]], [1, 0, 0], [104, 72, 44], { lw: 1.6, tex: 'plankv', seed: 12, dim: [1.8, 2.2] }); }
  // bed (head to the left), table with candle and tools, stool, hanging shirt
  obox(IX - 1.0, 0, -2.3, 2.5, 0.34, 0.95, 0, CR.woodD, { tex: 'plank', seed: 31, lw: 1.5 }); obox(IX - 1.0, 0.34, -2.3, 2.4, 0.14, 0.88, 0, [196, 186, 160], { lw: 1.4 }); obox(IX - 1.95, 0.48, -2.3, 0.5, 0.1, 0.5, 0, [226, 220, 200], { lw: 1.2 });
  if (o.bedCover !== false) obox(IX - 0.55, 0.48, -2.3, 1.5, 0.1, 0.9, 0, [112, 92, 74], { lw: 1.2 });
  obox(IX + 1.9, 0, -0.9, 1.4, 0.9, 0.8, 0, CR.plank, { tex: 'plank', seed: 41, lw: 1.5, dim: [1.4, 0.8] }); obox(IX + 1.9, 0.9, -0.9, 1.5, 0.08, 0.9, 0, [140, 106, 70], { lw: 1.4 }); obox(IX + 1.5, 0.98, -0.8, 0.1, 0.18, 0.1, 0, [226, 216, 190], { lw: 1.2 }); flame([IX + 1.5, 1.2, -0.8], 0.05, t, 9);
  obox(IX + 2.2, 0.98, -1.1, 0.4, 0.03, 0.1, 0.3, [160, 120, 80], { lw: 1 }); obox(IX + 1.0, 0, 0.1, 0.5, 0.5, 0.5, 0, CR.woodD, { lw: 1.4 });
  contactShadow(IX + 1.9, 0, -0.9, 1.0, 0.7, 0.4); contactShadow(IX - 1.0, 0, -2.3, 1.5, 0.7, 0.4);
}
