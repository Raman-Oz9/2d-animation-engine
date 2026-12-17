// THE 2:07 AM RIDE REQUEST — world: Tunde's street, the old Toyota (cutaway cabin), the ring road at night
'use strict';
const PI0 = Math.PI, BZ = -6.5;
// ---------- decals: drawn top-left origin, 0..100 square, mapped onto a wall ----------
let PAR = 1;
// aspect-correct, auto-fitting decal text: centred at (cx,cy) in decal units, at most maxW wide and maxH (vertical units) tall
function TX(s, cx, cy, maxW, maxH, font, fill) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1, PAR); ctx.font = font.replace('#', '100'); const m = ctx.measureText(s).width / 100; const px = Math.min(maxW / m, maxH / PAR / 1.15);
  ctx.font = font.replace('#', px.toFixed(2)); if (fill) ctx.fillStyle = fill; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 0); ctx.restore();
}
function plaque(P, w, h, fn) {
  PAR = w / h;
  const o = proj(P(0, 0)), u = proj(P(1, 0)), v = proj(P(0, 1)); if (!o || !u || !v) return;
  ctx.save(); ctx.transform(u[0] - o[0], u[1] - o[1], v[0] - o[0], v[1] - o[1], o[0], o[1]); ctx.scale(1 / 100, 1 / 100); ctx.translate(0, 100); ctx.scale(1, -1);
  const lw = 100 * 2.2 / Math.max(8, Math.hypot(u[0] - o[0], u[1] - o[1])); fn(lw * 0.7); ctx.restore();
}
// surface helpers: 'B' = back wall facing +z, 'L' = left wall facing +x, 'F' = a floor-standing panel facing +z at depth z
const surfB = (cx, cy, z, w, h) => (u, v) => [cx - w / 2 + u * w, cy - h / 2 + v * h, z + 0.025];
const surfL = (x, cy, cz, w, h) => (u, v) => [x + 0.025, cy - h / 2 + v * h, cz + w / 2 - u * w];
const surfR = (x, cy, cz, w, h) => (u, v) => [x - 0.025, cy - h / 2 + v * h, cz - w / 2 + u * w];
const lit = (c, k) => c.map(v => Math.min(255, v * k));
function dustMotes(t, cx, cy, cz, n) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = cx + (hsh(i) - 0.5) * 5 + Math.sin(t * 0.3 + i) * 0.2, y = 0.4 + (hsh(i + 9) * 2.8 + t * 0.05 * (0.4 + hsh(i + 3))) % 3, z = cz + (hsh(i + 5) - 0.5) * 4, sp = proj([x, y, z]); if (!sp) continue; const r = (0.007 + 0.013 * hsh(i + 7)) * CAM.F / sp[2]; ctx.fillStyle = `rgba(255,225,170,${0.1 + 0.25 * hsh(i + 2)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], Math.max(0.8, r), 0, 7); ctx.fill(); } ctx.restore(); }


function lampPost(x, z, c) { cyl(x, 0, z, 0.06, 3.4, [40, 44, 52], 10, {}); obox(x - 0.25, 3.4, z, 0.7, 0.07, 0.14, 0, [40, 44, 52], { lw: 1 }); drawGlow([x - 0.5, 3.33, z], 2.2, c || [255, 214, 150], 0.6); }
function tree(x, z, s) { cyl(x, 0, z, 0.1 * s, 1.5 * s, [70, 52, 40], 8, {}); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28, r = 0.55 * s; cone2(x + Math.cos(a) * r * 0.5, 1.2 * s + (q % 2) * 0.4, z + Math.sin(a) * r * 0.5, 0.5 * s, 1.0 * s, [30 + q * 4, 70 + q * 5, 52]); } }
function cone2(cx, y0, cz, r, h, col) { for (let i = 0; i < 10; i++) { const a0 = i / 10 * 6.2832, a1 = (i + 1) / 10 * 6.2832, am = (a0 + a1) / 2; faceDraw([[cx + Math.cos(a0) * r, y0, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, y0, cz + Math.sin(a1) * r], [cx, y0 + h, cz]], [Math.cos(am), 0.5, Math.sin(am)], col, { lw: 0.9, noink: true }); } }
// night sky + ground; returns nothing
function nightSky(hzCol) {
  const hy = (() => { const hz = farProj([CAM.f[0], 0, CAM.f[2]].map((v, i, a) => v / (Math.hypot(a[0], a[2]) || 1))); return hz ? hz[1] : (CAM.f[1] > 0 ? -2000 : H + 2000); })();
  const top = Math.max(0, Math.min(hy + 4, H)), g = ctx.createLinearGradient(0, Math.min(0, hy - 1400), 0, hy); g.addColorStop(0, 'rgb(6,10,30)'); g.addColorStop(0.6, 'rgb(22,30,70)'); g.addColorStop(1, 'rgb(' + (hzCol || [120, 80, 90]).join(',') + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top);
  ctx.fillStyle = 'rgb(26,28,36)'; ctx.fillRect(0, Math.max(0, Math.min(H, hy)), W, H);
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 50; i++) { const y = hsh(i * 3.1) * Math.max(10, hy - 40) * 0.8; if (y < 0 || y > hy) continue; ctx.beginPath(); ctx.arc(hsh(i) * W, y, 0.8 + hsh(i + 5) * 1.4, 0, 7); ctx.fill(); }
}
const winGrid = (x, y0, z, w, h, nx, ny, seed, face, on) => { for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) { const lit = hsh(seed + a * 7 + b * 13) < (on === undefined ? 0.4 : on); const x0 = x - w / 2 + (a + 0.2) * w / nx, x1 = x0 + 0.6 * w / nx, yy0 = y0 + (b + 0.25) * h / ny, yy1 = yy0 + 0.5 * h / ny; const pts = face === 'z' ? [[x0, yy0, z], [x1, yy0, z], [x1, yy1, z], [x0, yy1, z]] : [[z, yy0, x0], [z, yy0, x1], [z, yy1, x1], [z, yy1, x0]]; faceDraw(pts, face === 'z' ? [0, 0, 1] : [Math.sign(z) * -1, 0, 0], lit ? [255, 214, 140] : [24, 30, 50], { noink: true, em: lit ? [255, 214, 140] : null, emk: 0.85 }); } };
// ---------- Tunde's house ----------
function houseBlock(t, o) {
  const hz = -6.4;
  obox(0, 0, hz - 1.6, 8.4, 3.9, 3.2, 0, [176, 150, 118], { tex: 'plaster', seed: 5, lw: 1.5, dim: [8.4, 3.9] });
  // flat roof slab with parapet
  obox(0, 3.9, hz - 1.6, 8.8, 0.28, 3.5, 0, [96, 84, 76], { lw: 1.4 });
  // windows: upstairs (the left one is Mama's lit bedroom)
  for (const [wx, lit] of [[-2.6, 1], [2.6, 0]]) plaque(surfB(wx, 2.75, hz, 1.2, 1.0), 1.2, 1.0, lw => { ctx.fillStyle = lit ? '#ffd88a' : '#1b2438'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#f0e8d8'; ctx.lineWidth = lw * 4; ctx.strokeRect(2, 2, 96, 96); ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, 100); ctx.moveTo(0, 50); ctx.lineTo(100, 50); ctx.stroke(); if (lit) { ctx.fillStyle = 'rgba(120,70,60,0.55)'; ctx.fillRect(0, 0, 22, 100); ctx.fillRect(78, 0, 22, 100); } });
  drawGlow([-2.6, 2.75, hz + 0.2], 2.6, [255, 200, 120], o.doorOpen ? 0.3 : 0.45);
  // front door: frame, open leaf, lit hallway
  plaque(surfB(0, 1.1, hz, 1.3, 2.2), 1.3, 2.2, lw => { ctx.fillStyle = '#3b2a22'; ctx.fillRect(0, 0, 100, 100); const g = ctx.createLinearGradient(0, 0, 0, 100); g.addColorStop(0, '#ffd28a'); g.addColorStop(1, '#c98a52'); ctx.fillStyle = o.doorOpen ? g : '#7a4a30'; ctx.fillRect(8, 5, 84, 95); if (o.doorOpen) { ctx.fillStyle = 'rgba(80,40,30,0.5)'; ctx.fillRect(8, 60, 84, 40); ctx.fillStyle = '#1b1410'; ctx.fillRect(56, 14, 30, 36); ctx.fillStyle = '#e8c27a'; ctx.fillRect(20, 40, 26, 40); } else { ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = lw * 3; ctx.strokeRect(18, 12, 64, 38); ctx.strokeRect(18, 58, 64, 34); ctx.fillStyle = '#e8c260'; ctx.beginPath(); ctx.arc(80, 56, 3.5, 0, 7); ctx.fill(); } });
  if (o.doorOpen) { drawGlow([0, 1.1, hz + 0.4], 3.0, [255, 190, 110], 0.55); faceDraw([[0.65, 0, hz + 0.01], [0.65, 2.2, hz + 0.01], [1.3, 2.05, hz + 0.45], [1.3, 0.1, hz + 0.45]], [-0.8, 0, 0.6], [120, 74, 48], { lw: 1.2, both: true }); }
  // door step, number, porch lamp
  obox(0, 0, hz + 0.5, 2.0, 0.14, 1.0, 0, [150, 146, 140], { tex: 'stone', lw: 1.2, dim: [2, 1] });
  plaque(surfB(1.5, 1.9, hz, 0.5, 0.34), 0.5, 0.34, lw => { ctx.fillStyle = '#10131a'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#e8c260'; ctx.lineWidth = lw * 2; ctx.strokeRect(3, 4, 94, 92); TX('14', 50, 52, 70, 70, "700 #px 'Anton', Impact, sans-serif", '#ffe9a8'); });
  drawGlow([-1.1, 2.1, hz + 0.3], 1.2, [255, 214, 150], 0.5);
  // front wall and gate
  obox(-3.4, 0, -3.6, 4.6, 0.95, 0.22, 0, [196, 176, 150], { tex: 'brick', lw: 1.4, dim: [4.6, 0.95], seed: 3 }); obox(3.4, 0, -3.6, 4.6, 0.95, 0.22, 0, [196, 176, 150], { tex: 'brick', lw: 1.4, dim: [4.6, 0.95], seed: 4 });
  for (const gx of [-1.2, 1.2]) obox(gx, 0, -3.6, 0.3, 1.25, 0.3, 0, [176, 156, 130], { lw: 1.4, tex: 'brick', dim: [0.3, 1.25] });
  if (o.doorOpen) { obox(0.95, 0, -3.15, 0.04, 1.0, 1.0, 0.5, [40, 70, 60], { lw: 1.2 }); }
  else plaque(surfB(0, 0.6, -3.6, 2.1, 1.0), 2.1, 1.0, lw => { ctx.fillStyle = 'rgba(30,60,50,0.95)'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#0c1612'; ctx.lineWidth = lw * 3; for (let q = 0; q < 12; q++) { ctx.beginPath(); ctx.moveTo(q * 9 + 4, 0); ctx.lineTo(q * 9 + 4, 100); ctx.stroke(); } });
  // yard: grass tint + path
  faceDraw([[-1.0, 0.01, -3.5], [1.0, 0.01, -3.5], [0.8, 0.01, hz + 1.0], [-0.8, 0.01, hz + 1.0]], [0, 1, 0], [138, 132, 124], { noink: true, tex: 'flag', dim: [2, 3], seed: 2 });
  tree(-3.2, -5.0, 1.1); tree(3.4, -5.2, 1.0);
}
// ---------- ground for a street running along x (house) ----------
function streetGround(o) {
  const sp = (z0, z1, col, tex, seed) => { for (let x = -30; x < 30; x += 6) faceDraw([[x, 0, z1], [x + 6, 0, z1], [x + 6, 0, z0], [x, 0, z0]], [0, 1, 0], col, { noink: true, tex, dim: [6, Math.abs(z1 - z0)], seed: (seed || 1) + (x + 30) }); };
  sp(-3.0, -1.2, [112, 108, 112], 'flag', 3);
  sp(-1.2, 9.0, [50, 52, 62], null, 1);
  for (let x = -30; x < 30; x += 6) faceDraw([[x, 0.001, -1.2], [x + 6, 0.001, -1.2], [x + 6, 0.12, -1.2], [x, 0.12, -1.2]], [0, 0, 1], [150, 148, 150], { noink: true });
  for (let x = -30; x < 30; x += 3) faceDraw([[x + 0.2, 0.01, 3.9], [x + 1.6, 0.01, 3.9], [x + 1.6, 0.01, 4.05], [x + 0.2, 0.01, 4.05]], [0, 1, 0], [220, 200, 120], { noink: true });
}
function sideBuildings() { for (let i = 0; i < 6; i++) { const x = -26 + i * 9.4, h = 4 + hsh(i * 3) * 3; obox(x, 0, -8.6 - hsh(i) * 2, 6.2, h, 4, 0, lit([120 + hsh(i) * 40, 110, 120], 1), { tex: 'plaster', seed: i + 8, lw: 1.2, dim: [6.2, h] }); winGrid(x, 0.8, -8.58 - hsh(i) * 2 + 0 + 2 + 0.02, 5.6, h - 1.2, 4, Math.round(h - 1), i * 11, 'z', 0.3); } }
function houseScene(t, o = {}) {
  LIGHTS = [{ p: [3.5, 3.3, -1.4], c: [255, 200, 130], k: 0.55, r: 6 }, { p: [-6, 3.3, -1.4], c: [255, 200, 130], k: 0.45, r: 6 }, { p: [0, 1.4, -5.6], c: [255, 190, 110], k: o.doorOpen ? 0.5 : 0.2, r: 3.5 }, { p: [-8, 25, 10], c: [150, 160, 230], k: 0.4, r: 90 }]; AMB = [0.2, 0.25, 0.42]; FOGC = [20, 26, 56]; FOG0 = 12; FOG1 = 60;
  nightSky([90, 70, 100]); const items = []; const push = (d, f) => items.push({ d, f });
  streetGround(o);
  push(distTo([0, 2, -7]), () => houseBlock(t, o));
  push(distTo([-12, 2, -9]), () => { obox(-9, 0, -7, 6, 4.2, 4, 0, [150, 120, 120], { tex: 'plaster', seed: 31, lw: 1.3, dim: [6, 4.2] }); obox(9, 0, -7, 6, 3.6, 4, 0, [120, 130, 150], { tex: 'plaster', seed: 32, lw: 1.3, dim: [6, 3.6] }); winGrid(-9, 0.8, -5.0, 5.4, 3, 3, 2, 9, 'z', 0.25); winGrid(9, 0.8, -5.0, 5.4, 2.6, 3, 2, 19, 'z', 0.25); obox(-17, 0, -7, 6, 5.2, 4, 0, [110, 100, 130], { tex: 'plaster', seed: 33, lw: 1.3, dim: [6, 5.2] }); obox(17, 0, -7, 6, 4.6, 4, 0, [140, 120, 110], { tex: 'plaster', seed: 34, lw: 1.3, dim: [6, 4.6] }); });
  push(distTo([3.5, 1.6, -1.4]), () => { lampPost(3.5, -1.5); lampPost(-6, -1.5); lampPost(12, -1.5); });
  if (o.car) push(distTo([o.car.x, 0.6, o.car.z]), () => carExterior(o.car.x, 0, o.car.z, o.car.t || 0, o.car.lit !== false));
  if (o.extra) o.extra.forEach(e => push(e.d, e.f));
  items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
// ---------- the old Toyota, seen from outside, heading +x (camera on +z sees its right side) ----------
function wheelAt(x, y, z, r, spin) { const N = 14, pts = []; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r, z]); } faceDraw(pts, [0, 0, 1], [20, 20, 24], { lw: 1.6 }); const p2 = []; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; p2.push([x + Math.cos(a) * r * 0.58, y + Math.sin(a) * r * 0.58, z + 0.005]); } faceDraw(p2, [0, 0, 1], [168, 172, 180], { lw: 1.2 }); for (let q = 0; q < 5; q++) { const a = spin + q / 5 * 6.2832; faceDraw([[x, y, z + 0.01], [x + Math.cos(a - 0.2) * r * 0.55, y + Math.sin(a - 0.2) * r * 0.55, z + 0.01], [x + Math.cos(a + 0.2) * r * 0.55, y + Math.sin(a + 0.2) * r * 0.55, z + 0.01], [x, y, z + 0.01]], [0, 0, 1], [96, 100, 108], { noink: true }); } }
function carExterior(x, y, z, t, lit) {
  const col = [206, 210, 216], dk = col.map(v => v * 0.8);
  obox(x, y + 0.22, z, 4.3, 0.62, 1.8, 0, col, { lw: 1.8 });                       // body
  obox(x - 0.2, y + 0.84, z, 2.35, 0.62, 1.62, 0, col, { lw: 1.8 });               // cabin
  obox(x + 1.5, y + 0.84, z, 0.9, 0.06, 1.6, 0, dk, { lw: 1.2 });                  // bonnet slope
  // side glass (camera side z+0.81)
  const gz = z + 0.82;
  faceDraw([[x - 1.3, y + 0.92, gz], [x + 0.9, y + 0.92, gz], [x + 0.75, y + 1.38, gz], [x - 1.15, y + 1.38, gz]], [0, 0, 1], [30, 44, 70], { lw: 1.4, em: lit ? [255, 200, 120] : null, emk: 0.25 });
  faceDraw([[x - 0.15, y + 0.92, gz + 0.01], [x - 0.08, y + 0.92, gz + 0.01], [x - 0.08, y + 1.38, gz + 0.01], [x - 0.15, y + 1.38, gz + 0.01]], [0, 0, 1], col, { lw: 1.2 });
  faceDraw([[x - 1.5, y + 0.3, gz - 0.005], [x + 1.5, y + 0.3, gz - 0.005], [x + 1.5, y + 0.33, gz - 0.005], [x - 1.5, y + 0.33, gz - 0.005]], [0, 0, 1], dk, { noink: true });
  faceDraw([[x - 0.2, y + 0.4, gz + 0.01], [x + 0.0, y + 0.4, gz + 0.01], [x + 0.0, y + 0.44, gz + 0.01], [x - 0.2, y + 0.44, gz + 0.01]], [0, 0, 1], [90, 94, 100], { lw: 1.1 });
  wheelAt(x + 1.35, y + 0.32, z + 0.9, 0.34, t * 4); wheelAt(x - 1.35, y + 0.32, z + 0.9, 0.34, t * 4);
  // lights
  drawGlow([x + 2.16, y + 0.5, z + 0.55], 1.4, [255, 240, 200], 0.9); drawGlow([x - 2.16, y + 0.55, z + 0.6], 0.8, [255, 50, 40], 0.7);
  faceDraw([[x + 2.15, y + 0.42, z + 0.5], [x + 2.15, y + 0.42, z + 0.8], [x + 2.15, y + 0.58, z + 0.8], [x + 2.15, y + 0.58, z + 0.5]], [1, 0, 0], [255, 244, 210], { lw: 1, em: [255, 244, 210], emk: 0.9 });
  // rideshare sticker on the windscreen corner + roof sign
  obox(x - 0.4, y + 1.46, z + 0.2, 0.5, 0.12, 0.22, 0, [30, 34, 44], { lw: 1 });
}
// ---------- road racing past: axis 'x' (car heading +x, env slides -x) or 'z' (car heading +z, env slides -z) ----------
function roadEnv(t, axis, speed, o = {}) {
  const sp = t * speed, M = (a, c) => axis === 'x' ? [a, c] : [c, a], P3 = (a, y, c) => { const m = M(a, c); return [m[0], y, m[1]]; };
  LIGHTS = [{ p: [-6, 28, 12], c: [150, 160, 230], k: 0.5, r: 90 }, { p: [0, 3.2, 0], c: [255, 206, 140], k: 0.6, r: 8 }]; AMB = [0.3, 0.34, 0.52]; FOGC = [24, 30, 64]; FOG0 = 16; FOG1 = 70;
  nightSky([200, 110, 90]);
  const L = 70, items = [], push = (d, f) => items.push({ d, f });
  // road, lane marks, pavement
  const N = Math.ceil(L * 2 / 8);
  for (let k = 0; k < N; k++) { const a = -L + k * 8; faceDraw([P3(a, 0, -3.4), P3(a + 8, 0, -3.4), P3(a + 8, 0, 3.4), P3(a, 0, 3.4)], [0, 1, 0], [44, 46, 56], { noink: true });
    faceDraw([P3(a, 0, 3.4), P3(a + 8, 0, 3.4), P3(a + 8, 0, 8), P3(a, 0, 8)], [0, 1, 0], [96, 94, 100], { noink: true, tex: 'flag', dim: [8, 4.6], seed: k + 1 }); faceDraw([P3(a, 0, -8), P3(a + 8, 0, -8), P3(a + 8, 0, -3.4), P3(a, 0, -3.4)], [0, 1, 0], [96, 94, 100], { noink: true, tex: 'flag', dim: [8, 4.6], seed: k + 40 }); }
  for (let a = -L - (sp % 6); a < L; a += 6) faceDraw([P3(a, 0.01, -0.07), P3(a + 2.6, 0.01, -0.07), P3(a + 2.6, 0.01, 0.07), P3(a, 0.01, 0.07)], [0, 1, 0], [226, 214, 150], { noink: true });
  const sc = a => { let q = (a - sp) % 48; if (q < -L) q += 48; if (q > L) q -= 48; return q; };
  for (let k = -3; k < 4; k++) for (const side of [-1, 1]) { const a = sc(k * 12 + (side > 0 ? 6 : 0)); const c = side * 4.4; push(distTo(P3(a, 1.5, c)), () => { const m = M(a, c); const g = M(a, c - side * -0.0); lampPost(m[0], m[1], [255, 206, 140]); }); }
  // buildings
  for (let k = -4; k < 5; k++) for (const side of [-1, 1]) { const a0 = sc(k * 13 + (side > 0 ? 5 : 0)), h = 5 + hsh(k * 7 + side * 3) * 8, w = 8 + hsh(k) * 2, c = side * (13 + hsh(k + side) * 3); push(distTo(P3(a0, 3, c)), () => { const m = M(a0, c); obox(m[0], 0, m[1], axis === 'x' ? w : 6, h, axis === 'x' ? 6 : w, 0, lit([112 + hsh(k) * 50, 106, 126], 1), { tex: 'plaster', seed: k * 2 + 9, lw: 1.2, dim: [w, h] }); const cn = c - side * 3.01; for (let wx = 0; wx < 4; wx++) for (let wy = 0; wy < Math.floor(h - 1); wy++) { const aa = a0 - w / 2 + (wx + 0.3) * w / 4, yy = 0.8 + wy * 1, lt = hsh(k * 31 + wx * 5 + wy * 3 + side) < 0.45; const q = [[aa, yy, cn], [aa + 0.8, yy, cn], [aa + 0.8, yy + 0.55, cn], [aa, yy + 0.55, cn]].map(p => { const mm = M(p[0], p[2]); return [mm[0], p[1], mm[1]]; }); faceDraw(q, axis === 'x' ? [0, 0, -side] : [-side, 0, 0], lt ? [255, 214, 140] : [22, 28, 46], { noink: true, em: lt ? [255, 214, 140] : null, emk: 0.9 }); } }); }
  // far skyline
  for (let k = -6; k < 7; k++) { const a0 = sc(k * 11 + 3) * 0.5; const h = 9 + hsh(k * 5) * 16, c = -42; push(distTo(P3(a0, 5, c)) + 30, () => { const m = M(a0, c); obox(m[0], 0, m[1], axis === 'x' ? 6 : 4, h, axis === 'x' ? 4 : 6, 0, [60, 68, 104], { lw: 0.8 }); }); }
  if (o.after) o.after.forEach(e => push(e.d, e.f));
  items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
function ringRoadScene(t, o = {}) {
  roadEnv(t, 'x', 9, { after: [{ d: distTo([0, 0.6, 0]), f: () => carExterior(0, 0, 0.0, t, true) }] });
}
// ---------- inside the cab: seen from just ahead of the bonnet, looking back; car heads +z (towards camera); the street slides -z ----------
function seatBlock(x, z, back, col) { obox(x, 0.3, z, 0.56, 0.16, 0.56, 0, col, { lw: 1.4 }); obox(x, 0.3, z - 0.3, 0.56, 0.82, 0.12, 0, col, { lw: 1.4 }); obox(x, 1.1, z - 0.3, 0.3, 0.2, 0.1, 0, col.map(v => v * 0.85), { lw: 1.2 }); }
function steeringWheel(cx, cy, cz, r, t) { const N = 20, pts = []; for (let i = 0; i < N; i++) { const a = i / N * 6.2832; pts.push(proj([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.86, cz + Math.sin(a) * 0.2])); } if (pts.some(p => !p)) return; const s = CAM.F / pts[0][2]; ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 0.075 * s + 4; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.stroke(); ctx.strokeStyle = '#2c2e36'; ctx.lineWidth = 0.075 * s; ctx.stroke(); ctx.restore(); const c = proj([cx, cy, cz]); if (c) { ctx.fillStyle = '#2c2e36'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c[0], c[1], 0.1 * s, 0, 7); ctx.fill(); ctx.stroke(); } }
function cabinBlock(t, o) {
  const col = [206, 210, 216], seat = [72, 76, 88], door = [58, 62, 74];
  // floor and rear shelf
  faceDraw([[-0.95, 0.05, -1.5], [0.95, 0.05, -1.5], [0.95, 0.05, 1.0], [-0.95, 0.05, 1.0]], [0, 1, 0], [36, 38, 46], { lw: 1 });
  // doors: low walls both sides, outer skin silver, inner card dark
  for (const sd of [-1, 1]) { obox(sd * 0.98, 0.0, -0.25, 0.12, 0.98, 2.6, 0, col, { lw: 1.8 }); faceDraw([[sd * 0.91, 0.3, -1.4], [sd * 0.91, 0.3, 0.8], [sd * 0.91, 0.93, 0.8], [sd * 0.91, 0.93, -1.4]], [-sd, 0, 0], door, { lw: 1.2 }); obox(sd * 0.88, 0.7, -0.1, 0.1, 0.07, 0.5, 0, [30, 32, 40], { lw: 1 }); }
  obox(0, 0.3, -0.95, 1.7, 0.16, 0.56, 0, seat, { lw: 1.4 }); obox(0, 0.3, -1.25, 1.7, 0.86, 0.14, 0, seat, { lw: 1.4 });
}
function frontSeat(sx) { const seat = [72, 76, 88]; obox(sx, 0.3, 0.0, 0.58, 0.16, 0.56, 0, seat, { lw: 1.4 }); obox(sx, 0.3, -0.34, 0.58, 0.62, 0.14, 0, seat, { lw: 1.4 }); }
function dashBlock(t, o) {
  const col = [206, 210, 216];
  obox(0, 0.0, 1.0, 1.95, 0.85, 0.95, 0, col, { lw: 1.8 });                           // scuttle and dash
  obox(0, 0.85, 0.82, 1.9, 0.1, 0.6, 0, [30, 32, 40], { lw: 1.4 });                    // dash top
  obox(0, 0.85, 1.7, 1.9, 0.05, 1.5, 0, col.map(v => v * 0.92), { lw: 1.6 });          // bonnet
  obox(0, 0.78, 2.5, 1.7, 0.07, 0.3, 0, col.map(v => v * 0.85), { lw: 1.2 });
  for (const sd of [-1, 1]) { const a = [sd * 0.93, 0.95, 0.8], b = [sd * 0.86, 1.85, 0.05]; faceDraw([[a[0] - 0.03, a[1], a[2]], [a[0] + 0.03, a[1], a[2]], [b[0] + 0.03, b[1], b[2]], [b[0] - 0.03, b[1], b[2]]], [0, 0, 1], [40, 44, 54], { lw: 1.4, both: true }); }
  // mirror
  obox(0, 1.62, 0.55, 0.34, 0.14, 0.04, 0, [30, 34, 44], { lw: 1.2 }); faceDraw([[-0.15, 1.64, 0.53], [0.15, 1.64, 0.53], [0.15, 1.72, 0.53], [-0.15, 1.72, 0.53]], [0, 0, 1], [96, 112, 140], { lw: 1, both: true });
}
function cabinScene(t, o = {}) {
  LIGHTS = [{ p: [0, 2.4, 1.2], c: [120, 170, 255], k: 0.8, r: 4 }, { p: [0.4, 1.0, 0.7], c: [255, 214, 150], k: 0.7, r: 3 }, { p: [3.5, 3.3, -4], c: [255, 206, 140], k: o.lampK || 0.4, r: 8 }]; AMB = [0.3, 0.34, 0.5]; FOGC = [26, 32, 66]; FOG0 = 16; FOG1 = 70;
  const sp = t * 8; ST.cab = t;
  roadEnvInto(t, sp, o);
}
function roadEnvInto(t, sp, o) {
  const axis = 'z'; const speed = 8; nightSky([210, 120, 90]);
  const L = 60, items = [], push = (d, f) => items.push({ d, f }), PZ = (a, y, c) => [c, y, a];
  for (let k = 0; k < 16; k++) { const a = -L + k * 8; faceDraw([[-3.6, 0, a], [3.6, 0, a], [3.6, 0, a + 8], [-3.6, 0, a + 8]], [0, 1, 0], [44, 46, 56], { noink: true }); faceDraw([[3.6, 0, a], [9, 0, a], [9, 0, a + 8], [3.6, 0, a + 8]], [0, 1, 0], [96, 94, 100], { noink: true, tex: 'flag', dim: [5.4, 8], seed: k + 1 }); faceDraw([[-9, 0, a], [-3.6, 0, a], [-3.6, 0, a + 8], [-9, 0, a + 8]], [0, 1, 0], [96, 94, 100], { noink: true, tex: 'flag', dim: [5.4, 8], seed: k + 30 }); }
  const sc = a => { let q = (a - sp) % 48; if (q < -L) q += 48; return q; };
  // the car sits at z -1.5..2.6; things slide from +z towards -z, so offset by +
  const slide = a => { let q = (a - sp) % 96; if (q < -48) q += 96; return q; };
  for (let a = -48; a < 48; a += 6) { const z = slide(a + 0) ; faceDraw([[-0.07, 0.01, z], [0.07, 0.01, z], [0.07, 0.01, z + 2.6], [-0.07, 0.01, z + 2.6]], [0, 1, 0], [226, 214, 150], { noink: true }); }
  for (let k = 0; k < 8; k++) for (const side of [-1, 1]) { const z = slide(k * 12 + (side > 0 ? 6 : 0) - 30); push(distTo([side * 4.6, 1.6, z]), () => lampPost(side * 4.6, z, [255, 206, 140])); }
  for (let k = 0; k < 8; k++) for (const side of [-1, 1]) { const z0 = slide(k * 12 + (side > 0 ? 5 : 0) - 30), h = 5 + hsh(k * 7 + side * 3) * 8, w = 8, c = side * 14; push(distTo([c, 3, z0]), () => { obox(c, 0, z0, 6, h, w, 0, lit([112 + hsh(k) * 50, 106, 126], 1), { tex: 'plaster', seed: k * 2 + 9, lw: 1.2, dim: [w, h] }); const cn = c - side * 3.01; for (let wx = 0; wx < 4; wx++) for (let wy = 0; wy < Math.floor(h - 1); wy++) { const aa = z0 - w / 2 + (wx + 0.3) * w / 4, yy = 0.8 + wy, lt = hsh(k * 31 + wx * 5 + wy * 3 + side) < 0.45; faceDraw([[cn, yy, aa], [cn, yy, aa + 0.8], [cn, yy + 0.55, aa + 0.8], [cn, yy + 0.55, aa]], [-side, 0, 0], lt ? [255, 214, 140] : [22, 28, 46], { noink: true, em: lt ? [255, 214, 140] : null, emk: 0.9 }); } }); }
  for (let k = -5; k < 6; k++) { const z = -45 * 1; push(distTo([0, 5, -44]) + 30, () => obox(k * 7, 0, -44, 4, 9 + hsh(k * 5) * 16, 4, 0, [60, 68, 104], { lw: 0.8 })); }
  push(distTo([0, 0.6, -1.6]) + 2, () => cabinBlock(t, o)); for (const sx of [-0.45, 0.45]) push(distTo([sx, 0.7, -0.34]) - 0.05, () => frontSeat(sx)); push(distTo([0, 0.6, 1.3]) - 0.6, () => { dashBlock(t, o); steeringWheel(0.45, 1.0, 0.62, 0.21, t); });
  if (o.extra) o.extra.forEach(e => push(e.d, e.f));
  items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
