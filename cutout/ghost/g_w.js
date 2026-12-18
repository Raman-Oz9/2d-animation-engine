// THE WOMEN OF WEINSBERG — world: siege field, castle, courtyard, red tent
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


function cone2_unused(cx, y0, cz, r, h, col) { for (let i = 0; i < 10; i++) { const a0 = i / 10 * 6.2832, a1 = (i + 1) / 10 * 6.2832, am = (a0 + a1) / 2; faceDraw([[cx + Math.cos(a0) * r, y0, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, y0, cz + Math.sin(a1) * r], [cx, y0 + h, cz]], [Math.cos(am), 0.5, Math.sin(am)], col, { lw: 0.9, noink: true }); } }
// night sky + ground; returns nothing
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
const MOODS = { dusk: { top: [70, 70, 120], hz: [236, 150, 100], sun: [255, 190, 120], amb: [0.5, 0.46, 0.55], fog: [190, 130, 110], L: [255, 180, 120] }, dawn: { top: [90, 110, 170], hz: [250, 190, 150], sun: [255, 220, 170], amb: [0.55, 0.52, 0.6], fog: [220, 170, 150], L: [255, 205, 150] }, day: { top: [90, 140, 210], hz: [200, 215, 235], sun: [255, 240, 200], amb: [0.62, 0.62, 0.68], fog: [190, 200, 215], L: [255, 240, 210] } };
let MOOD = MOODS.dusk;
function skyM(t) {
  const M = MOOD, f = CAM.f, hz = farProj([f[0], 0, f[2]].map((v, i, a) => v / (Math.hypot(a[0], a[2]) || 1))), hy = hz ? hz[1] : (f[1] > 0 ? -2000 : H + 2000);
  const g = ctx.createLinearGradient(0, Math.min(0, hy - 1500), 0, hy); g.addColorStop(0, rgb(M.top)); g.addColorStop(1, rgb(M.hz)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, clamp(hy + 4, 0, H));
  ctx.fillStyle = rgb(mixc(M.hz, [90, 100, 70], 0.5)); ctx.fillRect(0, clamp(hy, 0, H), W, H);
  const sp = farProj([-0.45, 0.2, -0.85]); if (sp) { drawGlow([CAM.C[0] - 900, CAM.C[1] + 400, CAM.C[2] - 1700], 700, M.sun, 0.8); }
  for (let i = 0; i < 7; i++) { const d = [Math.sin(i * 1.7 + 0.5 + t * 0.002) * 0.9, 0.12 + 0.1 * hsh(i), -0.4 - hsh(i + 9)]; const p = farProj(d); if (!p) continue; ctx.fillStyle = rgb(mixc(M.hz, [255, 255, 255], 0.35), 0.5); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(p[0] + k * 60 - 90, p[1] + (k % 2) * 10, 130, 26, 0, 0, 7); ctx.fill(); } }
  // far hills, projected from world azimuths so they slide with the camera
  const base = Math.atan2(f[0], f[2]); for (const [el, col, ph] of [[0.05, [92, 100, 96], 1], [0.028, [72, 92, 70], 2]]) { const pts = []; for (let a = base - 1.3; a <= base + 1.3; a += 0.07) { const e = el + 0.035 * Math.sin(a * 3 + ph) + 0.02 * Math.sin(a * 7 + ph * 2), p = farProj([Math.sin(a), e, Math.cos(a)]); if (p) pts.push(p); } if (pts.length > 2) { pts.sort((u, v) => u[0] - v[0]); ctx.fillStyle = rgb(mixc(col, M.fog, 0.35)); ctx.beginPath(); ctx.moveTo(pts[0][0], H + 400); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(pts[pts.length - 1][0], H + 400); ctx.fill(); } }
}

function cone(cx, y0, cz, r, h, col, N = 14) { for (let i = 0; i < N; i++) { const a0 = i / N * 6.2832, a1 = (i + 1) / N * 6.2832, am = (a0 + a1) / 2; const v = [[cx + r * Math.cos(a0), y0, cz + r * Math.sin(a0)], [cx + r * Math.cos(a1), y0, cz + r * Math.sin(a1)], [cx, y0 + h, cz], [cx, y0 + h, cz]]; faceDraw(v, [Math.cos(am), 0.5, Math.sin(am)], col, { noink: true }); } }
function groundField(gateOpen) {
  for (let x = -48; x < 48; x += 8) for (let z = -40; z < 16; z += 8) { const v = hsh(x * 3.1 + z * 7.7); faceDraw([[x, 0, z + 8], [x + 8, 0, z + 8], [x + 8, 0, z], [x, 0, z]], [0, 1, 0], [74 + v * 18, 98 + v * 12, 52 + v * 8], { noink: true, seed: 3 }); }
  for (let z = -9; z < 14; z += 6) faceDraw([[-1.5, 0.01, z + 6], [1.5, 0.01, z + 6], [1.5, 0.01, z], [-1.5, 0.01, z]], [0, 1, 0], [128, 104, 76], { noink: true });
  ctx.save(); for (let i = 0; i < 160; i++) { const x = -22 + hsh(i) * 44, z = -8 + hsh(i + 70) * 20; const a = proj([x, 0, z]), b = proj([x + 0.05, 0.25 + hsh(i + 3) * 0.2, z]); if (!a || !b) continue; ctx.strokeStyle = rgb(mixc([60, 90, 40], [130, 150, 70], hsh(i + 9)), 0.8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore();
}
function flagW(x, y, z, w, h, col, t, dir = 1) { const N = 6; for (let i = 0; i < N; i++) { const u0 = i / N, u1 = (i + 1) / N, w0 = Math.sin(t * 3 - u0 * 5) * 0.12 * u0, w1 = Math.sin(t * 3 - u1 * 5) * 0.12 * u1; faceDraw([[x + u0 * w * dir, y, z + w0], [x + u1 * w * dir, y, z + w1], [x + u1 * w * dir, y + h, z + w1], [x + u0 * w * dir, y + h, z + w0]], [0, 0, 1], i % 2 ? mixc(col, [255, 255, 255], 0.08) : col, { noink: true, both: true }); } }
function pole(x, z, h, col) { cyl(x, 0, z, 0.05, h, col || [90, 66, 44], 6, {}); }
function torchW(x, y, z, t, seed) { obox(x - 0.04, y - 0.4, z, 0.08, 0.5, 0.08, 0, [80, 56, 36], { noink: true }); flame([x, y + 0.12, z], 0.55, t, seed); }
MOODS.night = { top: [8, 12, 32], hz: [48, 62, 98], sun: [170, 190, 245], amb: [0.34, 0.38, 0.55], fog: [30, 40, 68], L: [150, 170, 230] };
MOODS.dusk2 = { top: [40, 44, 90], hz: [210, 130, 100], sun: [255, 170, 110], amb: [0.45, 0.45, 0.6], fog: [160, 110, 110], L: [255, 180, 130] };
const OLV = [84, 94, 60], OLD = [58, 66, 42], CANV = [110, 98, 70];
function tree(x, z, s = 1, seed = 0) { cyl(x, 0, z, 0.22 * s, 2.0 * s, [72, 52, 36], 7, {}); for (let k = 0; k < 4; k++) cone(x, (1.4 + k * 1.5) * s, z, (2.0 - k * 0.38) * s, 2.6 * s, [26 + 8 * hsh(seed + k), 62 + 10 * hsh(seed + k * 2), 40], 9); }
function tank(x, z, u, o = {}) { // rubber Sherman, long axis along x; u = inflation 0..1
  const c = o.col || OLV, f = o.flip ? -1 : 1, k = Math.max(0.04, u), wob = u < 1 ? 0.02 * Math.sin(ST.t * 6 + x) : 0;
  obox(x, 0, z - 1.25, 4.4, 0.6 * k, 0.5, 0, [38, 40, 34], { lw: 1.2 }); obox(x, 0, z + 1.25, 4.4, 0.6 * k, 0.5, 0, [38, 40, 34], { lw: 1.2 });
  obox(x, 0.3 * k, z, 3.9, 0.95 * k + wob, 2.2, 0, c, { lw: 1.4 }); obox(x - f * 1.9, 0.3 * k, z, 0.5, 0.7 * k, 2.0, 0, mixc(c, [0, 0, 0], 0.15), { lw: 1 });
  cyl(x - f * 0.15, 1.2 * k, z, 0.82, 0.62 * k + wob, mixc(c, [255, 255, 255], 0.06), 14, { r1: 0.74 });
  obox(x + f * 1.9, 1.38 * k, z, 2.0, 0.17 * k, 0.17, 0, [60, 62, 52], { lw: 1 });
  if (u > 0.5) { cyl(x - f * 0.15, 1.82 * k, z + 0.1, 0.12, 0.08, [120, 124, 98], 8, {}); faceDraw([[x - 1.9, 1.26 * k, z + 1.11], [x + 1.9, 1.26 * k, z + 1.11], [x + 1.9, 1.26 * k - 0.035, z + 1.11], [x - 1.9, 1.26 * k - 0.035, z + 1.11]], [0, 0, 1], [48, 58, 36], { noink: true }); }
  if (o.star) { const p = proj([x + f * 0.5, 0.82 * k, z + 1.12]); if (p) { const r = 0.2 * CAM.F / p[2]; ctx.fillStyle = '#e8e8d8'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.4 : r; ctx.lineTo(p[0] + Math.cos(a) * rr, p[1] + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); } }
  if (u > 0.02 && u < 0.98) { const hp0 = proj([x + f * 2.6, 0.2, z + 1.8]); if (hp0) { ctx.strokeStyle = 'rgba(20,20,20,0.9)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(hp0[0], hp0[1]); ctx.lineTo(proj([x + f * 2.0, 0.4 * k, z + 1.1])[0], proj([x + f * 2.0, 0.4 * k, z + 1.1])[1]); ctx.stroke(); } }
}
function truck(x, z, t, o = {}) { const f = o.flip ? -1 : 1;
  obox(x, 0.45, z, 4.6, 0.25, 2.0, 0, [40, 40, 34], { lw: 1.2 }); obox(x, 0.7, z, 4.4, 1.4, 2.1, 0, OLV, { lw: 1.4, tex: 'plank', dim: [4.4, 1.4], seed: 3 });
  obox(x + f * 2.6, 0.7, z, 1.7, 1.6, 2.1, 0, OLD, { lw: 1.4 }); obox(x + f * 3.1, 1.5, z, 0.12, 0.7, 1.8, 0, [150, 190, 210], { noink: true });
  for (const dx of [-1.6, 1.5, 3.1 * f]) for (const sd of [-1.06, 1.06]) { const p = proj([x + dx, 0.45, z + sd]); if (p) { const r = 0.45 * CAM.F / p[2]; ctx.fillStyle = '#1b1b1b'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); ctx.stroke(); } }
  for (let k = 0; k < 3; k++) { const hx = x - 1.5 + k * 1.2; obox(hx, 2.1, z, 0.9, 0.55, 0.7, 0, [60, 62, 56], { lw: 1.2 }); cyl(hx, 2.65, z + 0.5, 0.18, 0.7, [150, 154, 150], 10, { r1: 0.62 }); }
  if (o.waves) { for (let k = 0; k < 4; k++) { const ph = ((t * 0.9 + k * 0.25) % 1), p = proj([x - 1.5 + 1.2, 2.95, z + 1.9 + ph * 2]); if (!p) continue; ctx.strokeStyle = `rgba(255,236,170,${0.7 * (1 - ph)})`; ctx.lineWidth = 6 * (1 - ph) + 2; const r = (0.6 + ph * 5) * CAM.F / p[2] * 0.4; ctx.beginPath(); ctx.arc(p[0], p[1], r, -1, 1); ctx.stroke(); } } }
function armyTent(x, z, s = 1, col = OLV) { obox(x, 0, z, 4 * s, 1.5 * s, 3 * s, 0, col, { lw: 1.4 }); cone(x, 1.5 * s, z, 2.9 * s, 1.4 * s, mixc(col, [0, 0, 0], 0.1), 4); obox(x - 0.4 * s, 0, z + 1.52 * s, 1.0 * s, 1.2 * s, 0.05, 0, [20, 20, 16], { noink: true }); }
function fakePlane(x, z, col) { obox(x, 0.5, z, 4.2, 0.45, 0.6, 0, col || [150, 160, 140], { lw: 1.2 }); obox(x - 0.3, 0.5, z, 0.9, 0.12, 4.2, 0, [140, 150, 130], { lw: 1.2 }); obox(x - 2.0, 0.5, z, 0.5, 0.9, 0.12, 0, [150, 160, 140], { lw: 1 }); obox(x + 2.3, 0.6, z, 0.08, 0.1, 0.9, 0, [60, 50, 40], { noink: true }); }
function riverW(t) { for (let x = -50; x < 50; x += 10) for (let z = -62; z < -22; z += 8) { const v = hsh(x * 0.37 + z * 0.91); faceDraw([[x, -0.1, z + 8], [x + 10, -0.1, z + 8], [x + 10, -0.1, z], [x, -0.1, z]], [0, 1, 0], [30 + v * 12, 52 + v * 14, 84 + v * 18], { noink: true }); }
  ctx.save(); ctx.strokeStyle = 'rgba(190,210,255,0.28)'; ctx.lineWidth = 3; for (let i = 0; i < 90; i++) { const x = -34 + hsh(i) * 68 + Math.sin(t * 0.7 + i) * 0.6, z = -26 - hsh(i + 50) * 30; const a = proj([x, 0, z]), b = proj([x + 1.2, 0, z]); if (a && b) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } ctx.restore(); }
function jeep(x, z) { obox(x, 0.35, z, 3.0, 0.5, 1.5, 0, OLV, { lw: 1.3 }); obox(x + 0.9, 0.85, z, 0.12, 0.6, 1.4, 0, [150, 190, 210], { noink: true }); obox(x - 1.1, 0.85, z, 0.9, 0.5, 1.4, 0, OLD, { lw: 1.2 }); for (const dx of [-1.0, 1.0]) for (const sd of [-0.76, 0.76]) { const p = proj([x + dx, 0.32, z + sd]); if (p) { const r = 0.33 * CAM.F / p[2]; ctx.fillStyle = '#1b1b1b'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); ctx.stroke(); } } }
function boat(x, z, t) { obox(x, -0.05, z, 2.4, 0.5, 0.9, 0, [70, 72, 60], { lw: 1 }); for (let k = 0; k < 4; k++) { const p = proj([x - 0.8 + k * 0.55, 0.6, z]); if (p) { const r = 0.14 * CAM.F / p[2]; ctx.fillStyle = '#2f3a28'; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); } } }
function sceneCamp(t, o = {}) {
  MOOD = MOODS[o.mood || 'night']; const M = MOOD; ST.t = t; LIGHTS = [{ p: [-30, 24, 30], c: M.L, k: 0.6, r: 120 }, { p: [-12, 1.2, 2.5], c: [255, 170, 90], k: 0.8, r: 6, f: 1 }, { p: [10, 1.2, 1.5], c: [255, 170, 90], k: 0.7, r: 6, f: 1 }]; AMB = M.amb; FOGC = M.fog; FOG0 = 28; FOG1 = 120; ST.flick = 1;
  skyM(t); const items = []; const push = (d, f) => items.push({ d, f }); groundField(0); riverW(t);
  for (let i = 0; i < 46; i++) { const x = -44 + hsh(i * 3.3) * 88, z = -20 - hsh(i * 1.7) * 22 + (i % 3 === 0 ? 38 + hsh(i) * 10 : 0); if (z > -22 && z < 12 && Math.abs(x) < 22) continue; push(distTo([x, 2, z]), () => tree(x, z, 1.1 + hsh(i) * 0.7, i)); }
  const tk = o.tanks || []; tk.forEach((u, i) => { const x = -10 + i * 3.8, z = -11 - (i % 2) * 0.4; push(distTo([x, 1, z]), () => tank(x, z, u, { star: true })); });
  push(distTo([-15, 1, -5]), () => { armyTent(-18, -6, 1); armyTent(-14.5, -9, 0.9); }); push(distTo([16, 1, -7]), () => { armyTent(18, -8, 1.1); });
  push(distTo([-12, 0.4, 2.5]), () => { for (let k = 0; k < 5; k++) obox(-12 + 0.25 * Math.cos(k * 1.26), 0, 2.5 + 0.25 * Math.sin(k * 1.26), 0.12, 0.5, 0.12, k, [64, 44, 30], { noink: true }); flame([-12, 0.08, 2.5], 0.8, t, 1); });
  push(distTo([10, 0.4, 1.5]), () => { for (let k = 0; k < 5; k++) obox(10 + 0.25 * Math.cos(k * 1.26), 0, 1.5 + 0.25 * Math.sin(k * 1.26), 0.12, 0.5, 0.12, k, [64, 44, 30], { noink: true }); flame([10, 0.08, 1.5], 0.8, t, 2); });
  push(distTo([-13, 1, -3]), () => truck(o.tx === undefined ? -13 : o.tx, -3.5, t, { waves: o.sound })); push(distTo([14, 1, -3]), () => truck(14, -3.5, t, { waves: o.sound, flip: true }));
  if (o.planes) push(distTo([-4, 0.5, -18]), () => { fakePlane(-8, -18); fakePlane(-1, -19); fakePlane(6, -18); });
  if (o.boats) push(distTo([0, 0, -50]), () => { for (let k = 0; k < 4; k++) boat(-12 + k * 7 + o.boats * 6, -46 - (k % 2) * 4, t); });
  if (o.jeep) push(distTo([o.jeep[0], 0.5, o.jeep[1]]), () => jeep(o.jeep[0], o.jeep[1]));
  if (o.boom) { const b = o.boom; push(distTo([b.x, 1, b.z]), () => { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28, r = 0.5 + b.u * 2.6; drawGlow([b.x + Math.cos(a) * r, 0.9 + b.u * 2.2 + Math.sin(a * 3) * 0.4, b.z + Math.sin(a) * r * 0.5], 2.0 + b.u * 2.0, i % 2 ? [255, 190, 90] : [90, 80, 70], 0.7 * (1 - b.u)); } }); }
  if (o.ridge) push(distTo([0, 0.8, 7]), () => obox(0, 0, 8.5, 9, 1.3, 5, 0, [74, 82, 52], { lw: 1.2, tex: 'plank', dim: [9, 1.3] }));
  (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
function sceneStudio(t, o = {}) {
  LIGHTS = [{ p: [3, 3, -3.6], c: [255, 238, 200], k: 1.0, r: 14, f: 1 }, { p: [-4, 3, 2], c: [255, 200, 140], k: 0.5, r: 10 }]; AMB = [0.55, 0.52, 0.5]; FOGC = [60, 50, 40]; FOG0 = 30; FOG1 = 80; ST.flick = 0; ctx.fillStyle = 'rgb(40,32,26)'; ctx.fillRect(0, 0, W, H); const items = []; const push = (d, f) => items.push({ d, f });
  for (let x = -8; x < 8; x += 4) for (let z = -7; z < 5; z += 4) faceDraw([[x, 0, z + 4], [x + 4, 0, z + 4], [x + 4, 0, z], [x, 0, z]], [0, 1, 0], [138, 100, 66], { tex: 'plank', dim: [4, 4], seed: x + z, noink: true });
  wallQ([-8, -7], [8, -7], 0, 5.5, [0, 0, 1], [196, 182, 150], 'plaster', { dim: [16, 5.5], seed: 7 });
  faceDraw([[-8, 0, 4], [-8, 0, -7], [-8, 5.5, -7], [-8, 5.5, 4]], [1, 0, 0], [186, 172, 142], { tex: 'plaster', dim: [11, 5.5], seed: 9, noink: true }); faceDraw([[8, 0, -7], [8, 0, 4], [8, 5.5, 4], [8, 5.5, -7]], [-1, 0, 0], [186, 172, 142], { tex: 'plaster', dim: [11, 5.5], seed: 10, noink: true });
  push(distTo([3, 2.5, -6.9]), () => { obox(3, 1.4, -6.85, 3.0, 2.6, 0.1, 0, [255, 244, 210], { lw: 1.5 }); drawGlow([3, 2.7, -6.5], 6, [255, 236, 190], 0.4); obox(3, 1.4, -6.8, 0.1, 2.6, 0.12, 0, [90, 64, 40], { noink: true }); obox(3, 2.7, -6.8, 3.0, 0.1, 0.12, 0, [90, 64, 40], { noink: true }); });
  const paint = (x, z, kind, i) => push(distTo([x, 1, z]), () => { for (const sx of [-0.5, 0.5]) obox(x + sx, 0, z, 0.08, 1.9, 0.08, sx * 0.15, [104, 76, 48], { noink: true }); obox(x, 1.0, z + 0.06, 1.3, 1.0, 0.07, 0, [236, 228, 206], { lw: 1.3 });
    const P = (u, v) => [x - 0.62 + u * 1.24, 1.05 + v * 0.9, z + 0.1];
    faceDraw([P(0.05, 0.05), P(0.95, 0.05), P(0.95, 0.95), P(0.05, 0.95)], [0, 0, 1], kind === 0 ? [112, 170, 214] : kind === 1 ? [230, 190, 110] : [150, 188, 130], { noink: true });
    if (kind === 0) faceDraw([P(0.15, 0.3), P(0.85, 0.3), P(0.85, 0.5), P(0.15, 0.5)], [0, 0, 1], [84, 96, 60], { noink: true });
    if (kind === 1) faceDraw([P(0.3, 0.1), P(0.7, 0.1), P(0.7, 0.8), P(0.3, 0.8)], [0, 0, 1], [160, 70, 50], { noink: true });
    if (kind === 2) faceDraw([P(0.1, 0.1), P(0.9, 0.1), P(0.6, 0.7), P(0.4, 0.7)], [0, 0, 1], [90, 110, 70], { noink: true }); });
  paint(-5, -4.5, 0, 0); paint(-2.2, -5.2, 1, 1); paint(0.6, -4.4, 2, 2);
  push(distTo([5, 0.5, -3]), () => { obox(5.4, 0, -3.4, 2.2, 0.8, 1.2, 0, [118, 84, 54], { tex: 'plank', dim: [2.2, 0.8], lw: 1.2 }); for (const [dx, c] of [[-0.7, [200, 60, 50]], [-0.3, [60, 110, 190]], [0.2, [230, 190, 60]]]) cyl(5.4 + dx, 0.8, -3.3, 0.09, 0.22, c, 8, {}); });
  push(distTo([-6.5, 1, -1]), () => { obox(-7.2, 0, -2.5, 1.6, 2.6, 0.8, 0, [120, 88, 56], { tex: 'plank', dim: [1.6, 2.6], lw: 1.2 }); for (let k = 0; k < 5; k++) obox(-7.2, 0.4 + k * 0.5, -2.05, 1.4, 0.4, 0.1, 0, [[180, 60, 50], [60, 90, 150], [200, 170, 70], [70, 120, 80], [150, 80, 130]][k], { noink: true }); });
  (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
function sceneRadio(t, o = {}) {
  LIGHTS = [{ p: [-1.6, 2.3, -2.6], c: [255, 214, 140], k: 1.1, r: 6, f: 1 }, { p: [3, 2.5, -1.2], c: [255, 190, 120], k: 0.5, r: 6, f: 1 }]; AMB = [0.3, 0.32, 0.26]; FOGC = [30, 34, 24]; FOG0 = 20; FOG1 = 60; ST.flick = 1; ctx.fillStyle = 'rgb(18,20,14)'; ctx.fillRect(0, 0, W, H); const items = []; const push = (d, f) => items.push({ d, f });
  faceDraw([[-6, 0, 3], [6, 0, 3], [6, 0, -6], [-6, 0, -6]], [0, 1, 0], [74, 60, 42], { tex: 'plank', dim: [12, 9], seed: 2, noink: true });
  for (let i = 0; i < 12; i++) { const x = -6 + i; faceDraw([[x, 0, -6], [x + 1, 0, -6], [x + 1, 5, -6], [x, 5, -6]], [0, 0, 1], i % 2 ? OLV : mixc(OLV, [0, 0, 0], 0.08), { noink: true }); }
  for (const sd of [-1, 1]) for (let i = 0; i < 9; i++) { const z = -6 + i; faceDraw([[sd * 5.4, 0, z], [sd * 5.4, 0, z + 1], [sd * 5.4, 5, z + 1], [sd * 5.4, 5, z]], [-sd, 0, 0], i % 2 ? OLV : mixc(OLV, [0, 0, 0], 0.08), { noink: true }); }
  push(distTo([-3, 2.4, -5.9]), () => { faceDraw([[-4.2, 1.5, -5.9], [-1.8, 1.5, -5.9], [-1.8, 3.8, -5.9], [-4.2, 3.8, -5.9]], [0, 0, 1], [208, 196, 160], { lw: 1.6 }); for (const [x, y, c] of [[-3.6, 2.3, [200, 50, 50]], [-2.8, 3.0, [60, 90, 200]], [-2.4, 2.0, [200, 50, 50]], [-3.3, 3.3, [60, 90, 200]]]) { const p = proj([x, y, -5.88]); if (p) { ctx.fillStyle = rgb(c); ctx.beginPath(); ctx.arc(p[0], p[1], 0.07 * CAM.F / p[2], 0, 7); ctx.fill(); } } });
  push(distTo([0, 0.7, -3.6]), () => { obox(0, 0.6, -2.5, 5.6, 0.12, 1.3, 0, [106, 78, 50], { tex: 'plank', seed: 6, lw: 1.3, dim: [5.6, 1.3] }); for (const sx of [-2.6, 2.6]) for (const sz of [-3.05, -1.95]) obox(sx, 0, sz, 0.12, 0.6, 0.12, 0, [84, 60, 40], { lw: 1 });
    for (const [x, c] of [[-2.0, [52, 62, 44]], [1.7, [44, 54, 40]]]) { obox(x, 0.72, -2.5, 1.3, 0.55, 0.7, 0, c, { lw: 1.3 }); for (const dx of [-0.35, 0.35]) { const p = proj([x + dx, 1.05, -2.12]); if (p) { const r = 0.12 * CAM.F / p[2]; ctx.fillStyle = '#e6dcb0'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#a01818'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + r * 0.7 * Math.cos(t * 2 + x), p[1] - r * 0.7 * Math.sin(t * 2 + x)); ctx.stroke(); } } }
    obox(-0.6, 0.72, -2.85, 0.5, 0.1, 0.35, 0, [30, 30, 28], { lw: 1 }); const kd = o.key || 0; obox(-0.6, 0.82 - 0.03 * kd, -2.85, 0.1, 0.12, 0.1, 0, [200, 180, 60], { noink: true }); obox(0.6, 0.72, -2.7, 0.7, 0.03, 0.5, 0, [226, 214, 170], { lw: 1 }); cyl(0.0, 0.72, -2.2, 0.14, 0.4, [80, 90, 60], 8, { r1: 0.06 }); drawGlow([0, 1.2, -2.2], 2.6, [255, 220, 150], 0.35); if (o.secret) { faceDraw([[0.1, 0.76, -2.3], [1.3, 0.76, -2.3], [1.3, 0.76, -3.0], [0.1, 0.76, -3.0]], [0, 1, 0], [208, 176, 110], { lw: 1.4 }); const p = proj([0.7, 0.78, -2.65]); if (p) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-0.18); ctx.fillStyle = 'rgba(190,24,30,0.92)'; ctx.font = (0.2 * CAM.F / p[2]) + 'px Anton, Impact, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('TOP SECRET', 0, 0); ctx.restore(); } } });
  push(distTo([-0.3, 0.5, -4.6]), () => { obox(-0.3, 0, -4.15, 0.9, 0.5, 0.9, 0, [112, 80, 52], { tex: 'plank', lw: 1.2, dim: [0.9, 0.5] }); obox(-0.3, 0.5, -4.6, 0.9, 1.0, 0.1, 0, [112, 80, 52], { lw: 1.2 }); });
  (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
