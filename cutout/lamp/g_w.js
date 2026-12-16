// THE LAMP-LIGHTER — world: Brannoch Street (terraced houses, one gas lamp, fog), the 1931 factory, the forty lamps
'use strict';
const DEG = Math.PI / 180;
const LX = 0, LZ = -1.0, DOORX = -3.9;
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

const MODES = {
  dusk:   { sky: ['#2c2f55', '#a8536a', '#f2a05a'], amb: [0.44, 0.4, 0.44], fog: [196, 126, 104], fog0: 20, fog1: 150, moon: 0.25, stars: 0.0, win: 0.35, mist: 0 },
  night:  { sky: ['#0a1020', '#1c2a4a', '#3a4a70'], amb: [0.3, 0.34, 0.48], fog: [34, 44, 70], fog0: 16, fog1: 120, moon: 0.5, stars: 1, win: 0.5, mist: 0.1 },
  fog:    { sky: ['#656d79', '#8e96a0', '#b4bac2'], amb: [0.46, 0.5, 0.56], fog: [128, 138, 150], fog0: 2, fog1: 24, moon: 0.2, stars: 0, win: 0.6, mist: 1 },
  spring: { sky: ['#7ea8d8', '#cfe0ea', '#f6e8c8'], amb: [0.62, 0.62, 0.6], fog: [214, 220, 214], fog0: 22, fog1: 160, moon: 0, stars: 0, win: 0, mist: 0 },
  past:   { sky: ['#07070c', '#14131b', '#2a231f'], amb: [0.2, 0.2, 0.25], fog: [22, 20, 26], fog0: 6, fog1: 55, moon: 0.1, stars: 0.3, win: 0.2, mist: 0.5 },
};
let MODE = MODES.night;
function setStreetLights(m, t, o) {
  MODE = MODES[m]; const fk = 0.93 + 0.05 * Math.sin(t * 9.1) + 0.03 * Math.sin(t * 17.3), lit = o.lamp || 0;
  LIGHTS = [{ p: [-20, 30, 20], c: [130, 150, 210], k: MODE.moon, r: 120 }];
  if (m === 'spring') LIGHTS.push({ p: [-18, 25, 14], c: [255, 232, 190], k: 0.8, r: 120 });
  if (lit > 0.01) LIGHTS.push({ p: [LX, 3.3, LZ + 0.25], c: [255, 172, 88], k: 1.7 * lit * fk, r: m === 'fog' ? 7 : 9.5 });
  if (o.lamps) { let n = 0; for (const q of o.lamps.slice().sort((a, b) => Math.abs(a.x - (CAM.tx || 0)) - Math.abs(b.x - (CAM.tx || 0)))) { if (n >= 4 || q.lit < 0.01) continue; n++; LIGHTS.push({ p: [q.x, 3.3, LZ + 0.25], c: [255, 172, 88], k: 0.55 * q.lit * fk, r: 6 }); } }
  if (o.electric) for (const q of o.electric) if (Math.abs(q.x - (CAM.tx || 0)) < 22 && q.lit > 0.01) LIGHTS.push({ p: [q.x, 5.2, LZ + 0.4], c: [200, 224, 255], k: 1.4 * q.lit, r: 12 });
  AMB = MODE.amb.slice(); FOGC = MODE.fog.slice(); FOG0 = MODE.fog0 * (o.fogK || 1); FOG1 = MODE.fog1 * (o.fogK || 1);
}
function skyS(t) {
  const hz = farProj([CAM.f[0], 0, CAM.f[2]].map((v, i, a) => v / (Math.hypot(a[0], a[2]) || 1)));
  const hy = hz ? hz[1] : (CAM.f[1] > 0 ? -2000 : H + 2000), top = Math.max(0, Math.min(hy + 4, H));
  const g = ctx.createLinearGradient(0, Math.min(0, hy - 1600), 0, hy); g.addColorStop(0, MODE.sky[0]); g.addColorStop(0.6, MODE.sky[1]); g.addColorStop(1, MODE.sky[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top);
  if (MODE.stars > 0) for (let i = 0; i < 110; i++) { const az = hsh(i * 1.7) * Math.PI * 2, el = 0.08 + hsh(i * 2.3) * 1.2, p = farProj([Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)]); if (!p || p[1] > hy - 6 || p[1] < 0) continue; ctx.fillStyle = `rgba(255,248,230,${MODE.stars * (0.25 + 0.5 * hsh(i + 9)) * (0.7 + 0.3 * Math.sin(t * 2 + i))})`; ctx.beginPath(); ctx.arc(p[0], p[1], 1 + 1.4 * hsh(i + 4), 0, 7); ctx.fill(); }
  if (MODE.moon > 0.3) { const mp = farProj([-0.5, 0.55, -0.67]); if (mp) { const gr = ctx.createRadialGradient(mp[0], mp[1], 0, mp[0], mp[1], 380); gr.addColorStop(0, 'rgba(220,230,255,0.9)'); gr.addColorStop(0.1, 'rgba(180,200,240,0.3)'); gr.addColorStop(1, 'rgba(160,180,230,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, hy); ctx.fillStyle = 'rgba(240,244,255,0.95)'; ctx.beginPath(); ctx.arc(mp[0], mp[1], 44 * CAM.F / 1500, 0, 7); ctx.fill(); } }
  return hy;
}
const BRICKS = [[142, 86, 66], [122, 78, 62], [150, 112, 86], [100, 74, 66], [132, 92, 74]];
function window2(x, y, z, w, h, lit, seed) {
  plaque((u, v) => [x - w / 2 + u * w, y + v * h, z + 0.02], w, h, lw => {
    ctx.fillStyle = lit > 0.5 ? 'rgb(226,168,100)' : 'rgb(24,30,46)'; ctx.fillRect(0, 0, 100, 100);
    if (lit > 0.5) { ctx.fillStyle = 'rgba(180,70,60,0.5)'; ctx.fillRect(0, 0, 26, 100); ctx.fillRect(74, 0, 26, 100); ctx.fillStyle = 'rgba(255,230,170,0.5)'; ctx.fillRect(30, 10, 40, 80); }
    ctx.strokeStyle = '#e8e2d0'; ctx.lineWidth = lw * 3.4; ctx.strokeRect(0, 0, 100, 100); ctx.lineWidth = lw * 2.2; ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, 100); ctx.moveTo(0, 50); ctx.lineTo(100, 50); ctx.stroke(); });
}
function houseRow(t, o) {
  const items = []; for (let i = -10; i <= 10; i++) { const x = i * 3.9; if (Math.abs(x - (CAM.tx || 0)) > 40) continue; if (o.factory && x > -24 && x < -12) continue; items.push({ x, i, d: distTo([x, 3, -3.2]) }); }
  items.sort((a, b) => b.d - a.d);
  for (const { x, i } of items) {
    const sd = i * 7 + 40, col = BRICKS[((i % 5) + 5) % 5], w = 3.84, d = 6;
    obox(x, 0, -3.2 - d / 2, w, 6.6, d, 0, col, { tex: 'brick', seed: sd, lw: 1.5, dim: [w, 6.6] });
    faceDraw([[x - w / 2 - 0.1, 6.6, -3.1], [x + w / 2 + 0.1, 6.6, -3.1], [x + w / 2 + 0.1, 8.0, -5.6], [x - w / 2 - 0.1, 8.0, -5.6]], [0, 0.82, 0.57], [70, 64, 72], { lw: 1.5, tex: 'plank', seed: sd, dim: [w, 3] });
    obox(x + 1.1, 6.8, -5.0, 0.5, 2.0, 0.5, 0, [110, 70, 56], { tex: 'brick', seed: sd + 3, lw: 1.3 }); obox(x + 1.1, 8.8, -5.0, 0.3, 0.4, 0.3, 0, [150, 80, 50], { lw: 1.1 });
    const lw1 = (hsh(sd * 1.3) < MODE.win), lw2 = (hsh(sd * 2.1) < MODE.win), lw3 = (hsh(sd * 3.7) < MODE.win * 0.8);
    if (i === Math.round(DOORX / 3.9) && o.tomasLit !== undefined) { /* Tomas's own window glows when he is home */ }
    window2(x - 1.1, 1.5, -3.2, 0.95, 1.5, lw1 ? 1 : 0, sd); window2(x + 1.1, 1.5, -3.2, 0.95, 1.5, lw2 ? 1 : 0, sd + 1);
    window2(x - 1.1, 4.0, -3.2, 0.95, 1.5, lw3 ? 1 : 0, sd + 2); window2(x + 1.1, 4.0, -3.2, 0.95, 1.5, hsh(sd * 4.9) < MODE.win * 0.7 ? 1 : 0, sd + 3);
    const dc = [[60, 38, 30], [34, 56, 52], [96, 42, 40], [44, 46, 70]][((i % 4) + 4) % 4];
    plaque((u, v) => [x - 0.45 + u * 0.9, 0.0 + v * 2.2, -3.19], 0.9, 2.2, lw => { ctx.fillStyle = rgb(dc); ctx.strokeStyle = INK; ctx.lineWidth = lw * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(100, 0); ctx.lineTo(100, 78); ctx.arc(50, 78, 50, 0, Math.PI, true); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = lw * 1.4; for (const yy of [18, 50]) { ctx.strokeRect(14, yy, 72, 22); } ctx.fillStyle = '#d6b05a'; ctx.beginPath(); ctx.arc(82, 42, 4, 0, 7); ctx.fill(); ctx.fillStyle = (hsh(sd + 8) < MODE.win) ? 'rgba(255,200,120,0.85)' : 'rgba(40,50,70,0.8)'; ctx.beginPath(); ctx.arc(50, 78, 34, Math.PI, 0, true); ctx.fill(); });
    obox(x, 0, -3.0, 1.3, 0.16, 0.7, 0, [140, 138, 134], { tex: 'flag', seed: sd, lw: 1.2 });
  }
}
function wheel(x, y, z, r, flip) { plaque((u, v) => [x - r + u * 2 * r, y - r + v * 2 * r, z], 2 * r, 2 * r, lw => { ctx.fillStyle = '#1b1b1e'; ctx.beginPath(); ctx.arc(50, 50, 50, 0, 7); ctx.fill(); ctx.fillStyle = '#8b8b92'; ctx.beginPath(); ctx.arc(50, 50, 26, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = lw * 2; ctx.stroke(); ctx.strokeStyle = 'rgba(30,30,40,0.7)'; for (let q = 0; q < 6; q++) { ctx.beginPath(); ctx.moveTo(50, 50); ctx.lineTo(50 + 26 * Math.cos(q * 1.05), 50 + 26 * Math.sin(q * 1.05)); ctx.stroke(); } }); }
function cartAt(x, z, dir, t) {
  obox(x, 0.5, z, 1.9, 0.5, 1.0, 0, [112, 78, 46], { tex: 'plank', seed: 5, lw: 1.4 }); obox(x, 1.0, z, 2.0, 0.08, 1.1, 0, [96, 64, 38], { lw: 1.2 });
  wheel(x - 0.6, 0.45, z + 0.58, 0.45); wheel(x + 0.6, 0.45, z + 0.58, 0.45); obox(x + dir * 1.45, 0.62, z, 1.0, 0.06, 0.08, 0, [90, 60, 36], { lw: 1.1 });
  obox(x - dir * 0.4, 1.08, z, 0.9, 0.5, 0.7, 0, [150, 120, 70], { lw: 1.2 }); contactShadow(x, 0, z, 1.2, 0.8, 0.5);
}
function carAt(x, z, dir, t) {
  const col = [74, 98, 120]; obox(x, 0.28, z, 4.0, 0.75, 1.7, 0, col, { lw: 1.5 }); obox(x - dir * 0.2, 1.03, z, 2.0, 0.65, 1.5, 0, col.map(v => v * 0.9), { lw: 1.5 });
  plaque((u, v) => [x - 0.9 + u * 1.8, 1.08 + v * 0.5, z + 0.76], 1.8, 0.5, lw => { ctx.fillStyle = 'rgba(30,40,60,0.85)'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = INK; ctx.lineWidth = lw * 3; ctx.strokeRect(0, 0, 100, 100); ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, 100); ctx.stroke(); });
  wheel(x - 1.2, 0.36, z + 0.86, 0.36); wheel(x + 1.2, 0.36, z + 0.86, 0.36); drawGlow([x + dir * 2.05, 0.7, z + 0.4], 1.3, [255, 236, 180], 0.7); contactShadow(x, 0, z, 2.2, 1.0, 0.55);
}
function ladderAt(x, z) { x += 0.55; const rails = [[x - 0.3, z + 1.0], [x + 0.1, z + 1.0]], top = [[x - 0.3, z + 0.12], [x + 0.1, z + 0.12]], H0 = 3.15; const L = (a, b) => { const A = proj(a), B = proj(b); if (!A || !B) return null; return [A, B]; };
  for (let k = 0; k < 2; k++) { const l = L([rails[k][0], 0, rails[k][1]], [top[k][0], H0, top[k][1]]); if (!l) continue; ctx.lineCap = 'round'; const kk = CAM.F / (l[0][2] || 8); ctx.strokeStyle = INK; ctx.lineWidth = 0.1 * CAM.F / distTo([x, 1.5, z]); ctx.beginPath(); ctx.moveTo(...l[0]); ctx.lineTo(...l[1]); ctx.stroke(); ctx.strokeStyle = rgb(shade([150, 108, 64], [0, 0, 1], [x, 1.5, z])); ctx.lineWidth = 0.06 * CAM.F / distTo([x, 1.5, z]); ctx.beginPath(); ctx.moveTo(...l[0]); ctx.lineTo(...l[1]); ctx.stroke(); }
  for (let q = 1; q < 11; q++) { const u = q / 11; const a = proj([rails[0][0] + (top[0][0] - rails[0][0]) * u, H0 * u, rails[0][1] + (top[0][1] - rails[0][1]) * u]), b = proj([rails[1][0] + (top[1][0] - rails[1][0]) * u, H0 * u, rails[1][1] + (top[1][1] - rails[1][1]) * u]); if (!a || !b) continue; ctx.strokeStyle = INK; ctx.lineWidth = 0.07 * CAM.F / distTo([x, 1.5, z]); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); ctx.strokeStyle = 'rgb(150,108,66)'; ctx.lineWidth = 0.04 * CAM.F / distTo([x, 1.5, z]); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); } }
function plateTxt(reveal, dirt) { return lw => { ctx.fillStyle = '#b8924a'; ctx.fillRect(0, 0, 100, 100); const g = ctx.createLinearGradient(0, 0, 100, 100); g.addColorStop(0, 'rgba(255,240,170,0.55)'); g.addColorStop(0.5, 'rgba(255,240,170,0)'); g.addColorStop(1, 'rgba(60,40,10,0.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#5c4018'; ctx.lineWidth = lw * 3; ctx.strokeRect(5, 5, 90, 90);
  ctx.save(); ctx.translate(50, 50); ctx.scale(1, -1); ctx.textAlign = 'center'; const words = [['FOR', 0], ['ANNIE', 1]], w2 = [['WALK', 2], ['HOME', 3], ['SAFE', 4]]; ctx.font = '700 17px Georgia, serif';
  const vis = (k) => Array.isArray(reveal) ? reveal[k] : 1; let line1 = 'FOR ANNIE', line2 = 'WALK HOME SAFE'; ctx.fillStyle = '#2c1c08';
  const put = (txt, y, k0) => { const ws = txt.split(' '); let tot = 0; ctx.font = '700 17px Georgia, serif'; const mw = ws.map(w => ctx.measureText(w + ' ').width); const sum = mw.reduce((a, b) => a + b, 0); let x = -sum / 2; ws.forEach((w, q) => { ctx.globalAlpha = vis(k0 + q); ctx.fillText(w, x + mw[q] / 2, y); x += mw[q]; }); ctx.globalAlpha = 1; };
  ctx.textAlign = 'center'; put(line1, -12, 0); ctx.font = '700 12px Georgia, serif'; put(line2, 22, 2); ctx.restore();
  if (dirt > 0.01) { ctx.fillStyle = `rgba(52,58,40,${Math.min(1, 1.4 * dirt)})`; ctx.fillRect(0, 0, 100, 100); for (let q = 0; q < 14; q++) { ctx.fillStyle = `rgba(70,80,60,${0.5 * dirt})`; ctx.beginPath(); ctx.arc(hsh(q) * 100, hsh(q + 9) * 100, 8 + 10 * hsh(q + 3), 0, 7); ctx.fill(); } } }; }
function lampAt(x, t, lit, o = {}) {
  const fk = 0.93 + 0.05 * Math.sin(t * 9.1 + x) + 0.03 * Math.sin(t * 17.3), z = LZ, col = [34, 52, 46];
  obox(x, 0, z, 0.46, 0.18, 0.46, 0, col, { lw: 1.3 }); cyl(x, 0.18, z, 0.2, 0.6, col, 10, { r1: 0.12, lw: 1.3 }); cyl(x, 0.78, z, 0.075, 2.4, col, 10, { lw: 1.3 }); cyl(x, 1.3, z, 0.11, 0.08, col, 10, { lw: 1.1 }); cyl(x, 2.9, z, 0.1, 0.08, col, 10, { lw: 1.1 });
  obox(x, 3.02, z, 0.8, 0.06, 0.06, 0, col, { lw: 1.1 }); obox(x, 3.12, z, 0.46, 0.1, 0.46, 0, col, { lw: 1.2 });
  const lx0 = x - 0.22, lx1 = x + 0.22, lz0 = z - 0.22, lz1 = z + 0.22, y0 = 3.22, y1 = 3.82;
  faceDraw([[lx0, y0, lz1], [lx1, y0, lz1], [lx1, y1, lz1], [lx0, y1, lz1]], [0, 0, 1], lit > 0.02 ? [255, 214, 130] : [150, 170, 180], { lw: 1.4, noink: false, em: [255, 190, 100], emk: 0.9 * lit, alpha: 0.95 });
  faceDraw([[lx1, y0, lz1], [lx1, y0, lz0], [lx1, y1, lz0], [lx1, y1, lz1]], [1, 0, 0], lit > 0.02 ? [255, 200, 110] : [130, 150, 160], { lw: 1.4, em: [255, 190, 100], emk: 0.8 * lit, alpha: 0.95 });
  faceDraw([[lx0, y1 + 0.2, lz1 + 0.04], [lx1, y1 + 0.2, lz1 + 0.04], [lx1 + 0.04, y1, lz1 + 0.04], [lx0 - 0.04, y1, lz1 + 0.04]], [0, 0.7, 0.7], col, { lw: 1.3 }); obox(x, y1 + 0.2, z, 0.1, 0.12, 0.1, 0, col, { lw: 1.1 });
  [[lx0, lz1], [lx1, lz1]].forEach(([px, pz]) => obox(px, y0, pz, 0.04, 0.6, 0.04, 0, col, { lw: 1 }));
  if (lit > 0.02) { flame([x, 3.4, z], 0.1 * lit, t, x); const gs = (MODE === MODES.fog ? 7.5 : 5.2); drawGlow([x, 3.5, z + 0.2], gs * lit * fk, [255, 176, 90], 0.75); drawGlow([x, 3.5, z + 0.2], gs * 0.35, [255, 230, 170], 0.55 * lit);
    if (!o.simple) { const A = proj([x, 0.02, z + 0.5]); if (A) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const k = CAM.F / A[2], g = ctx.createRadialGradient(A[0], A[1], 0, A[0], A[1], 4.2 * k); g.addColorStop(0, `rgba(255,176,90,${0.2 * lit * fk})`); g.addColorStop(1, 'rgba(255,176,90,0)'); ctx.translate(A[0], A[1]); ctx.scale(1, 0.18 + 0.1 * Math.min(1, CAM.C[1] / 6)); ctx.translate(-A[0], -A[1]); ctx.fillStyle = g; ctx.fillRect(A[0] - 4.2 * k, A[1] - 4.2 * k, 8.4 * k, 8.4 * k); ctx.restore(); } } }
  if (!o.simple) { plaque((u, v) => [x - 0.16 + u * 0.32, 1.2 + v * 0.24, z + 0.135], 0.32, 0.24, plateTxt(o.plate, o.dirt || 0)); if (o.ribbon) { ctx.strokeStyle = INK; const A = proj([x, 2.2, z + 0.1]), B = proj([x - 0.05, 1.5, z + 0.12]); if (A && B) { ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...B); ctx.stroke(); ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...B); ctx.stroke(); } } }
  else obox(x, 1.2, z + 0.1, 0.22, 0.16, 0.02, 0, [184, 146, 74], { lw: 0.8 });
}
function electricAt(x, lit, t) {
  const col = [70, 76, 86]; cyl(x, 0, LZ, 0.1, 5.2, col, 8, { lw: 1.2 }); obox(x + 0.35, 5.15, LZ, 0.9, 0.07, 0.07, 0, col, { lw: 1 }); obox(x + 0.8, 4.98, LZ, 0.4, 0.18, 0.24, 0, [200, 206, 214], { lw: 1.1 });
  if (lit > 0.01) { drawGlow([x + 0.8, 5.0, LZ], 7 * lit, [200, 226, 255], 0.8); drawGlow([x + 0.8, 5.0, LZ], 2.2, [245, 250, 255], 0.9 * lit); }
}
function pillarBox(x) { cyl(x, 0, LZ, 0.3, 1.45, [160, 34, 34], 12, { lw: 1.4 }); cyl(x, 1.45, LZ, 0.34, 0.1, [140, 28, 28], 12, { lw: 1.3 }); plaque((u, v) => [x - 0.18 + u * 0.36, 1.05 + v * 0.1, LZ + 0.31], 0.36, 0.1, lw => { ctx.fillStyle = '#140808'; ctx.fillRect(0, 0, 100, 100); }); contactShadow(x, 0, LZ, 0.4, 0.3, 0.45); }
function sign(x, y) { plaque((u, v) => [x - 0.7 + u * 1.4, y + v * 0.34, -3.18], 1.4, 0.34, lw => { ctx.fillStyle = '#f0ece0'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#1a2a58'; ctx.lineWidth = lw * 5; ctx.strokeRect(4, 6, 92, 88); ctx.save(); ctx.translate(50, 50); ctx.scale(1, -1); ctx.fillStyle = '#14204a'; ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BRANNOCH STREET', 0, 0); ctx.restore(); }); }
function factory(t) {
  const x = -18; obox(x, 0, -5.5, 9, 7, 5, 0, [96, 62, 52], { tex: 'brick', seed: 77, lw: 1.5, dim: [9, 7] }); cyl(x + 3.2, 0, -7.5, 0.9, 15, [88, 56, 48], 12, { lw: 1.4 });
  for (let q = 0; q < 5; q++) window2(x - 3.6 + q * 1.8, 3.2, -3.0, 1.1, 1.8, 1, q + 60);
  plaque((u, v) => [x - 1.1 + u * 2.2, v * 3.0, -2.98], 2.2, 3.0, lw => { ctx.fillStyle = '#17120f'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(100, 0); ctx.lineTo(100, 70); ctx.arc(50, 70, 50, 0, Math.PI, true); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,190,100,0.65)'; ctx.fillRect(10, 0, 80, 60); });
  drawGlow([x, 2, -2.6], 6, [255, 190, 100], 0.5); for (let q = 0; q < 5; q++) { const s = proj([x + 3.2 + 0.3 * Math.sin(t * 0.5 + q), 15 + q * 0.9 + (t * 0.6 + q) % 1, -7.5]); if (s) { ctx.fillStyle = 'rgba(90,90,96,0.35)'; ctx.beginPath(); ctx.arc(s[0], s[1], (0.8 + 0.3 * q) * CAM.F / s[2], 0, 7); ctx.fill(); } }
}
function drawStreet(t, mode, o = {}) {
  setStreetLights(mode, t, o); const hy = skyS(t);
  ctx.fillStyle = rgb(mixc(MODE.fog, [20, 22, 30], 0.2)); const gy = Math.max(0, Math.min(H, hy)); ctx.fillRect(0, gy, W, H - gy);
  // far blocks
  for (let i = 0; i < 8; i++) { const x = -90 + i * 26, h = 14 + 9 * hsh(i + 3); fillPoly([[x, 0, -60], [x + 18, 0, -60], [x + 18, h, -60], [x, h, -60]], rgb(mixc([50, 48, 60], MODE.fog, 0.55)), null); }
  // pavement and road in short strips so the lamp pools its light
  const xs = []; for (let x = -60; x < 60; x += (Math.abs(x - (CAM.tx || 0)) < 13 ? 2 : 10)) xs.push(x); xs.push(60);
  for (let i = 0; i + 1 < xs.length; i++) { const a = xs[i], b = xs[i + 1];
    faceDraw([[a, 0, -2.99], [b, 0, -2.99], [b, 0, -0.75], [a, 0, -0.75]], [0, 1, 0], [112, 110, 108], { noink: true, tex: 'flag', seed: i, dim: [b - a, 2.2] });
    faceDraw([[a, 0, -0.75], [b, 0, -0.75], [b, 0, 60], [a, 0, 60]], [0, 1, 0], [78, 76, 80], { noink: true, tex: 'stone', seed: i + 40, dim: [b - a, 60.7] }); }
  obox(0, 0, -0.75, 130, 0.14, 0.2, 0, [150, 148, 144], { lw: 1.2 });
  houseRow(t, o);
  if (o.factory) factory(t);
  for (const q of (o.electric || [])) electricAt(q.x, q.lit, t);
  pillarBox(-5.6); sign(-3.3, 3.2);
  if (o.cartsOnly || o.carts) { for (const c of o.carts) (c.car ? carAt : cartAt)(c.x, c.z, c.dir, t); }
  if (o.lampOn !== false) { if (o.ladder) ladderAt(LX, LZ); lampAt(LX, t, o.lamp || 0, { plate: o.plate, dirt: o.dirt, ribbon: o.ribbon }); }
  if (o.lamps) for (const q of o.lamps) if (q.vis) lampAt(q.x, t, q.lit, q.x === 3.2 ? { plate: [1, 1, 1, 1, 1], dirt: 0 } : { simple: true });
  if (o.bench !== false) { obox(1.15, 0.42, -1.55, 1.5, 0.07, 0.42, 0, [112, 78, 46], { lw: 1.3 }); obox(1.15, 0.8, -1.8, 1.5, 0.3, 0.06, 0, [100, 70, 42], { lw: 1.2 }); for (const dx of [-0.65, 0.65]) obox(1.15 + dx, 0, -1.55, 0.08, 0.42, 0.36, 0, [60, 42, 28], { lw: 1.1 }); }
}
function mist(t, k) { if (k <= 0.01) return; ctx.save(); for (let i = 0; i < 9; i++) { const y = H * (0.25 + 0.7 * hsh(i * 3.3)) + 30 * Math.sin(t * 0.3 + i), x = ((hsh(i) * (W + 900) + t * (14 + 9 * hsh(i + 5))) % (W + 900)) - 450, g = ctx.createRadialGradient(x, y, 0, x, y, 520); g.addColorStop(0, `rgba(190,198,208,${0.38 * k})`); g.addColorStop(1, 'rgba(190,198,208,0)'); ctx.fillStyle = g; ctx.fillRect(x - 520, y - 520, 1040, 1040); } ctx.restore(); }
