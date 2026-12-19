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
function castleFront(t, o) {
  const st = [128, 124, 118], gate = o.gate || 0;
  obox(0, 0, -14, 12, 11, 6, 0, [118, 112, 106], { tex: 'stone', seed: 41, lw: 1.1, dim: [12, 11] }); cone(0, 11, -14, 4.6, 6.5, [130, 52, 46], 12);
  obox(-5.8, 0, -9, 8.8, 6.6, 1.3, 0, st, { tex: 'stone', seed: 5, lw: 1.2, dim: [8.8, 6.6] }); obox(5.8, 0, -9, 8.8, 6.6, 1.3, 0, st, { tex: 'stone', seed: 6, lw: 1.2, dim: [8.8, 6.6] }); obox(0, 3.9, -9, 2.8, 2.7, 1.3, 0, st, { tex: 'stone', seed: 7, lw: 1.2, dim: [2.8, 2.7] });
  for (let x = -10; x <= 10; x += 1.3) obox(x, 6.6, -9.35, 0.75, 0.75, 0.55, 0, st, { tex: 'stone', seed: 9 + x, lw: 1.1, dim: [0.75, 0.75] });
  obox(0, 0, -9.9, 2.8, 3.9, 0.25, 0, [30, 20, 14], { lw: 1 }); obox(0, 0, -9.6, 2.9, 0.05, 0.9, 0, [60, 44, 34], { noink: true });
  drawGlow([0, 1.6, -9.6], 3.4, [255, 170, 90], 0.25 + 0.15 * gate);
  const th = gate * 1.35; for (const sd of [-1, 1]) { const hx = sd * 1.4, c = Math.cos(th), s = Math.sin(th); obox(hx - sd * 0.7 * c, 0, -8.35 + 0.7 * s, 1.4, 3.7, 0.14, sd < 0 ? -th : Math.PI + th, [88, 62, 40], { tex: 'plank', seed: 11, lw: 1.1, dim: [1.4, 3.7] }); }
  for (const sd of [-1, 1]) { cyl(sd * 10.8, 0, -9.7, 2.1, 9.2, [120, 116, 112], 18, { tex: 'stone', seed: 21, dim: [8, 9] }); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.2832; obox(sd * 10.8 + 2.0 * Math.cos(a), 9.2, -9.7 + 2.0 * Math.sin(a), 0.7, 0.65, 0.7, -a, [128, 124, 118], { lw: 1 }); } cone(sd * 10.8, 9.85, -9.7, 2.5, 3.0, [138, 56, 50]); pole(sd * 10.8, -9.7, 15, [70, 50, 34]); flagW(sd * 10.8, 13.0, -9.7, 2.2 * -sd, 1.2, [200, 40, 48], t, -sd); obox(sd * 10.8 - 0.28, 5.5, -7.6, 0.55, 1.4, 0.1, 0, [20, 16, 18], { noink: true }); }
}
function catapult(x, z, t, o) {
  const wood = [112, 80, 52], ph = o.cat; // ph 0 = cocked, 1 = thrown
  for (const sd of [-1, 1]) { obox(x + sd * 0.7, 0, z, 0.2, 0.25, 3.6, 0, wood, { tex: 'plank', seed: 3, lw: 1, dim: [0.2, 3.6] }); obox(x + sd * 0.7, 0.25, z - 0.2, 0.18, 1.9, 0.18, 0.5 * sd, wood, { lw: 1 }); obox(x + sd * 0.7, 0.25, z + 0.2, 0.18, 1.9, 0.18, -0.5 * sd, wood, { lw: 1 }); }
  obox(x, 1.95, z, 1.6, 0.16, 0.16, 0, wood, { lw: 1 }); obox(x, 0.05, z - 1.6, 1.6, 0.18, 0.18, 0, wood, { lw: 1 }); obox(x, 0.05, z + 1.6, 1.6, 0.18, 0.18, 0, wood, { lw: 1 });
  const ang = lerp(-0.95, 1.1, o.cat); const dy = Math.cos(ang), dz = -Math.sin(ang) * 0 + 0; const ux = [0, Math.sin(ang), -Math.cos(ang)];
  const p0 = [x, 1.95, z], endF = [x, 1.95 + ux[1] * 3.2, z + ux[2] * 3.2], endB = [x, 1.95 - ux[1] * 1.1, z - ux[2] * 1.1];
  faceDraw([[x - 0.1, endB[1], endB[2]], [x + 0.1, endB[1], endB[2]], [x + 0.1, endF[1], endF[2]], [x - 0.1, endF[1], endF[2]]], [1, 0, 0], wood, { both: true, tex: 'plank', dim: [4, 0.2] });
  faceDraw([[x - 0.1, endB[1], endB[2]], [x + 0.1, endB[1], endB[2]], [x + 0.1, endF[1], endF[2]], [x - 0.1, endF[1], endF[2]]], [0, 1, 0], wood, { both: true });
  obox(x - 0.28, endB[1] - 0.55, endB[2] - 0.28, 0.56, 0.55, 0.56, 0, [78, 78, 86], { lw: 1.2 }); if (o.cat < 0.15) cyl(endF[0], endF[1] - 0.05, endF[2], 0.26, 0.26, [92, 92, 100], 10, {});
}
function stakes(z, x0, x1) { for (let x = x0; x <= x1; x += 0.7) { const h = 1.1 + 0.25 * hsh(x * 3); obox(x, 0, z + 0.2 * hsh(x), 0.13, h, 0.13, 0.3 * (hsh(x * 5) - 0.5), [102, 78, 52], { lw: 0.8 }); } }
function tentOut(cx, cz, r, h, col, k = 1) { if (k < 0.02) return; h *= k; cone(cx, 0, cz, r, h, col); cone(cx, 0, cz, r * 1.01, h, col); obox(cx - 0.55, 0, cz + r * 0.88, 1.1, 1.9, 0.08, 0, [30, 20, 18], { noink: true }); pole(cx, cz, h + 1.3); flagW(cx, h + 0.5, cz, 1.2, 0.6, [230, 190, 80], 0); }
let _puffs = [];
function sceneField(t, o = {}) {
  MOOD = MOODS[o.mood || 'dusk']; const M = MOOD; LIGHTS = [{ p: [-30, 22, 30], c: M.L, k: 0.7, r: 120 }, { p: [-3, 1.2, 0.4], c: [255, 170, 90], k: 0.9, r: 4, f: 1 }, { p: [0, 2, -9.5], c: [255, 170, 90], k: 0.3 * (o.gate || 0), r: 5 }]; AMB = M.amb; FOGC = M.fog; FOG0 = 30; FOG1 = 130; ST.flick = 1;
  skyM(t); const items = []; const push = (d, f) => items.push({ d, f });
  groundField(o.gate);
  push(distTo([0, 3, -9]), () => castleFront(t, o));
  push(distTo([-8, 1.5, -1]), () => tentOut(-8, -1.5, 2.7, 3.7, [168, 34, 40], 1 - (o.pack || 0)));
  push(distTo([-12, 1.5, -5]), () => { const pk = 1 - (o.pack || 0); tentOut(-13, -5, 2.2, 3.0, [196, 176, 140], pk); tentOut(13.5, -4, 2.4, 3.2, [200, 180, 146], pk); tentOut(-10, 4, 2.0, 2.8, [176, 156, 120], pk); });
  push(distTo([-3, 0.3, 0.4]), () => { for (let k = 0; k < 5; k++) obox(-3 + 0.25 * Math.cos(k * 1.26), 0, 0.4 + 0.25 * Math.sin(k * 1.26), 0.12, 0.5, 0.12, k, [64, 44, 30], { noink: true }); flame([-3, 0.08, 0.4], 0.8, t, 1); });
  
  push(distTo([0, 0.6, -5.6]), () => { stakes(-5.6, -9, -2.6); stakes(-5.6, 2.6, 9); });
  push(distTo([4.5, 0.3, 0.5]), () => { for (const [x, z] of [[4.5, 0.8], [5.1, 1.3], [10, 3]]) { obox(x, 0, z, 0.7, 0.55, 0.55, x, [96, 70, 44], { tex: 'plank', lw: 1, dim: [0.7, 0.55] }); } cyl(9, 0, 1.5, 0.4, 0.9, [96, 70, 44], 10, {}); });
  if (o.ball) { const b = o.ball; push(distTo(b), () => { const p = proj(b); if (!p) return; const r = 0.28 * CAM.F / p[2]; ctx.fillStyle = 'rgb(70,70,78)'; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); }); }
  if (o.puff) push(distTo([o.puff.x, 3, -8.3]), () => { const u = o.puff.u; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = 0.4 + u * 1.6; const p = [o.puff.x + Math.cos(a) * r * 0.8, o.puff.y + 0.3 + u * 1.2 + Math.sin(a * 2) * 0.3, -8.2 + Math.sin(a) * 0.3]; drawGlow(p, 1.4 + u * 1.6, [150, 140, 130], 0.5 * (1 - u)); } });
  (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
function torchW(x, y, z, t, seed) { obox(x - 0.04, y - 0.4, z, 0.08, 0.5, 0.08, 0, [80, 56, 36], { noink: true }); flame([x, y + 0.12, z], 0.55, t, seed); }
function sceneCourt(t, o = {}) {
  MOOD = MOODS[o.mood || 'dusk']; const M = MOOD; LIGHTS = [{ p: [-4, 4, -5], c: [255, 175, 100], k: 0.8, r: 7, f: 1 }, { p: [5, 4, -5], c: [255, 175, 100], k: 0.8, r: 7, f: 1 }, { p: [-20, 25, 10], c: M.L, k: 0.4, r: 90 }]; AMB = [0.38, 0.36, 0.44]; FOGC = M.fog; FOG0 = 20; FOG1 = 90; ST.flick = 1;
  skyM(t); const items = []; const push = (d, f) => items.push({ d, f }); const st = [126, 122, 116];
  for (let x = -12; x < 12; x += 6) for (let z = -8; z < 8; z += 6) faceDraw([[x, 0, z + 6], [x + 6, 0, z + 6], [x + 6, 0, z], [x, 0, z]], [0, 1, 0], [112, 104, 94], { tex: 'flag', dim: [6, 6], seed: 3 + x + z, noink: true });
  push(distTo([0, 2, -7]), () => { obox(0, 0, -7.4, 20, 3.1, 1.9, 0, st, { tex: 'stone', seed: 51, lw: 1.2, dim: [20, 3.1] }); for (let x = -9.5; x <= 9.5; x += 1.5) obox(x, 3.1, -8.2, 0.85, 0.95, 0.45, 0, st, { tex: 'stone', seed: 60 + x, lw: 1.1, dim: [0.85, 0.95] }); obox(0, 3.1, -6.6, 20, 0.04, 0.2, 0, [90, 86, 80], { noink: true }); obox(-7, 0, -6.2, 3.2, 3.1, 0.4, 0, [96, 68, 44], { tex: 'plank', seed: 5, dim: [3.2, 3.1] }); for (let k = 0; k < 6; k++) obox(7.6 + k * 0.45, 0, -6.2 + k * -0.0 + 0.0, 0.5, 0.5 * (k + 1), 1.2, 0, [120, 116, 110], { tex: 'stone', lw: 1, dim: [0.5, 0.5] }); });
  push(distTo([-11, 3, -1]), () => { obox(-10.5, 0, -1, 1.4, 7, 16, 0, st, { tex: 'stone', seed: 71, lw: 1.2, dim: [16, 7] }); obox(10.5, 0, -1, 1.4, 7, 16, 0, st, { tex: 'stone', seed: 72, lw: 1.2, dim: [16, 7] }); });
  push(distTo([-8, 2, -4]), () => { torchW(-9.6, 2.6, -2, t, 1); torchW(9.6, 2.6, -2, t, 2); torchW(-3.5, 2.7, -6.1, t, 3); torchW(3.5, 2.7, -6.1, t, 4); flagW(-5, 4.2, -6.4, 1.3, 1.6, [200, 40, 48], t); });
  push(distTo([3.6, 0.4, -2.4]), () => { cyl(3.6, 0, -2.4, 0.62, 0.85, [124, 120, 114], 12, { tex: 'stone', seed: 9, dim: [4, 1], ink: true }); obox(2.85, 0, -2.4, 0.1, 2.0, 0.1, 0, [92, 66, 44], { noink: true }); obox(4.35, 0, -2.4, 0.1, 2.0, 0.1, 0, [92, 66, 44], { noink: true }); obox(3.6, 2.0, -2.4, 1.9, 0.12, 0.9, 0, [118, 68, 54], { lw: 1 }); });
  push(distTo([-6, 0.5, -3]), () => { for (const [x, z, r] of [[-7, -3.6, 0.6], [-6.2, -4.2, 0.6], [6.4, -4.6, 0.6], [8, 0.5, 0.7]]) cyl(x, 0, z, r * 0.55, r, [104, 74, 46], 10, { stripe: 0.3, stripeCol: [70, 50, 34] }); obox(-5.6, 0, -3.2, 1.1, 0.6, 0.7, 0.2, [170, 148, 70], { lw: 1 }); });
  (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
function sceneTent(t, o = {}) {
  LIGHTS = [{ p: [-3, 1.6, -1.2], c: [255, 170, 90], k: 1.1, r: 5, f: 1 }, { p: [3, 2.6, -1.2], c: [255, 200, 130], k: 0.6, r: 6, f: 1 }]; AMB = [0.3, 0.2, 0.2]; FOGC = [40, 16, 16]; FOG0 = 20; FOG1 = 60; ST.flick = 1;
  ctx.fillStyle = 'rgb(24,10,10)'; ctx.fillRect(0, 0, W, H); const items = []; const push = (d, f) => items.push({ d, f }); const red = [158, 38, 44];
  faceDraw([[-6, 0, 3], [6, 0, 3], [6, 0, -6], [-6, 0, -6]], [0, 1, 0], [96, 30, 34], { noink: true, tex: 'flag', dim: [12, 9], seed: 2 });
  for (let i = 0; i < 12; i++) { const x = -6 + i; faceDraw([[x, 0, -6], [x + 1, 0, -6], [x + 1, 5.2, -6], [x, 5.2, -6]], [0, 0, 1], i % 2 ? red : mixc(red, [255, 214, 140], 0.12), { noink: true }); }
  for (const sd of [-1, 1]) for (let i = 0; i < 9; i++) { const z = -6 + i; faceDraw([[sd * 5.4, 0, z], [sd * 5.4, 0, z + 1], [sd * 5.4, 5, z + 1], [sd * 5.4, 5, z]], [-sd, 0, 0], i % 2 ? red : mixc(red, [255, 214, 140], 0.1), { noink: true }); }
  push(distTo([0, 3, -5.8]), () => { const P = (u, v) => [-1.1 + u * 2.2, 1.6 + v * 2.6, -5.9]; faceDraw([[-1.1, 1.6, -5.9], [1.1, 1.6, -5.9], [1.1, 4.2, -5.9], [-1.1, 4.2, -5.9]], [0, 0, 1], [236, 204, 96], { lw: 2 }); faceDraw([[-0.8, 1.9, -5.88], [0.8, 1.9, -5.88], [0.8, 3.9, -5.88], [-0.8, 3.9, -5.88]], [0, 0, 1], [130, 28, 34], { lw: 1.5 }); obox(-0.12, 2.3, -5.86, 0.24, 1.2, 0.03, 0, [236, 204, 96], { noink: true }); obox(-0.5, 3.1, -5.86, 1.0, 0.24, 0.03, 0, [236, 204, 96], { noink: true }); });
  push(distTo([0, 0.7, -4.6]), () => { obox(0, 0, -4.1, 1.1, 0.5, 1.0, 0, [96, 60, 36], { tex: 'plank', seed: 4, lw: 1.2, dim: [1.1, 0.5] }); obox(0, 0.5, -4.55, 1.1, 1.5, 0.14, 0, [110, 66, 40], { tex: 'plank', lw: 1.2, dim: [1.1, 1.5] }); obox(0, 1.9, -4.55, 1.3, 0.16, 0.18, 0, [236, 204, 96], { lw: 1 }); });
  push(distTo([0, 0.7, -2.2]), () => { obox(0, 0.6, -2.5, 3.6, 0.12, 1.3, 0, [104, 66, 40], { tex: 'plank', seed: 6, lw: 1.3, dim: [3.6, 1.3] }); for (const sx of [-1.6, 1.6]) for (const sz of [-2.95, -2.05]) obox(sx, 0, sz, 0.14, 0.6, 0.14, 0, [86, 54, 34], { lw: 1 });
    const g = o.gold || 0, j = o.jewels || 0, c = o.cups || 0;
    if (g > 0) for (let k = 0; k < 7; k++) { const h = Math.min(1, g * 2 - k * 0.08); if (h > 0) cyl(-1.35 + (k % 4) * 0.18, 0.72, -2.7 + Math.floor(k / 4) * 0.2, 0.09, 0.05 * (1 + k % 3) * h, [244, 196, 60], 10, { ink: true }); }
    if (j > 0) for (let k = 0; k < 8; k++) { const gx = -0.35 + (k % 4) * 0.2, gz = -2.65 + Math.floor(k / 4) * 0.25, col = [[220, 30, 60], [40, 110, 230], [40, 200, 110], [230, 60, 200]][k % 4]; const p = proj([gx, 0.82, gz]); if (!p) continue; const r = 0.07 * CAM.F / p[2] * j; ctx.fillStyle = rgb(col); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(p[0], p[1] - r); ctx.lineTo(p[0] + r, p[1]); ctx.lineTo(p[0], p[1] + r * 0.8); ctx.lineTo(p[0] - r, p[1]); ctx.closePath(); ctx.fill(); ctx.stroke(); drawGlow([gx, 0.85, gz], 0.35, col, 0.4 * j); }
    if (c > 0) for (let k = 0; k < 3; k++) { cyl(0.95 + k * 0.32, 0.72, -2.7, 0.1, 0.3 * c, [214, 220, 232], 10, { r1: 0.14, ink: true }); }
    cyl(-0.9, 0.72, -2.2, 0.07, 0.22, [236, 204, 96], 8, { r1: 0.1, ink: true }); });
  push(distTo([-3, 0.5, -1.2]), () => { cyl(-3, 0, -1.2, 0.25, 0.9, [60, 54, 52], 8, { r1: 0.42 }); flame([-3, 0.95, -1.2], 0.9, t, 2); });
  push(distTo([4, 0.5, -4]), () => { obox(4, 0, -4.8, 1.2, 0.6, 0.6, 0, [104, 74, 44], { tex: 'plank', lw: 1, dim: [1.2, 0.6] }); obox(-4.2, 0, -4.6, 0.9, 1.0, 0.7, 0, [120, 90, 56], { tex: 'plank', lw: 1, dim: [0.9, 1.0] }); });
  (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}

// ---------- the pig: a painted cut-out that turns with the camera's depth ----------
function drawPig(pos, o) {
  const s = proj(pos); if (!s) return; const k = CAM.F / s[2] * (o.size || 1);
  const fat = o.fat || 0, dir = o.dir || 1, rot = o.rot || 0, sq = o.squash || 0, burst = o.burst || 0, t = o.t || 0;
  const kk = clamp(0.62 + (AMB[0] + AMB[1] + AMB[2]) / 3 * 0.95, 0.72, 1.06);
  const C = (c, m = 1) => `rgb(${Math.min(255, c[0] * kk * m) | 0},${Math.min(255, c[1] * kk * m) | 0},${Math.min(255, c[2] * kk * m) | 0})`;
  const pink = [238, 166, 164], shade = [196, 116, 124], snoutC = [222, 128, 138], hoof = [88, 60, 56];
  const rx = 0.5 * (1 + 0.32 * fat), ry = 0.27 + 0.13 * fat, by = 0.5 - 0.04 * fat, legH = by - ry + 0.05, hx = rx * 0.98, hyy = by + 0.06;
  const bob = (o.bob ? 0.012 * Math.sin(t * 6) : 0) + (o.idle ? 0.008 * Math.sin(t * 2.2) : 0);
  ctx.save(); ctx.translate(s[0], s[1]); ctx.scale(k * dir, -k); ctx.translate(0, 0.45); ctx.rotate(rot * dir); ctx.translate(0, -0.45); ctx.scale(1 + sq * 0.35, 1 - sq * 0.45);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = 0.026; ctx.strokeStyle = INK;
  const ell = (x, y, a, b, fill, rotz = 0) => { ctx.beginPath(); ctx.ellipse(x, y, a, b, rotz, 0, 6.2832); ctx.fillStyle = fill; ctx.fill(); ctx.stroke(); };
  // far legs
  for (const lx of [-0.3 * (rx / 0.5), 0.22 * (rx / 0.5)]) { ctx.beginPath(); ctx.roundRect(lx - 0.055 + 0.04, 0, 0.11, legH + 0.06, 0.04); ctx.fillStyle = C(shade, 0.9); ctx.fill(); ctx.stroke(); ctx.fillStyle = C(hoof); ctx.fillRect(lx - 0.055 + 0.04, 0, 0.11, 0.045); }
  // tail
  ctx.beginPath(); ctx.moveTo(-rx + 0.03, by + 0.08); ctx.bezierCurveTo(-rx - 0.1, by + 0.18, -rx - 0.12, by + 0.04, -rx - 0.03, by + 0.07); ctx.lineWidth = 0.04; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 0.022; ctx.strokeStyle = C(shade); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 0.026;
  // body
  const g = ctx.createRadialGradient(0, by + ry * 0.5, ry * 0.1, 0, by, rx); g.addColorStop(0, C(pink, 1.06)); g.addColorStop(0.7, C(pink, 0.98)); g.addColorStop(1, C(shade, 0.95));
  ctx.beginPath(); ctx.ellipse(0, by + bob, rx, ry, 0, 0, 6.2832); ctx.fillStyle = g; ctx.fill(); ctx.stroke();
  if (fat < 0.5) { ctx.strokeStyle = C(shade, 0.85); ctx.lineWidth = 0.018; for (let i = 0; i < 5; i++) { const x = -0.22 + i * 0.12; ctx.beginPath(); ctx.arc(x, by - 0.04, 0.17, 0.2, 1.9); ctx.stroke(); } ctx.strokeStyle = INK; ctx.lineWidth = 0.026; }
  else { ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 0.03; ctx.beginPath(); ctx.arc(-0.05, by + ry * 0.35, rx * 0.62, 3.6, 5.3); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 0.026; }
  // belly split (wheat)
  if (burst > 0) { const bw = 0.34 * burst; ctx.beginPath(); ctx.ellipse(0, by - ry + 0.02, bw, 0.05 + 0.05 * burst, 0, 0, 6.2832); ctx.fillStyle = C([120, 40, 46]); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, by - ry + 0.01, bw * 0.78, 0.03 + 0.03 * burst, 0, 0, 6.2832); ctx.fillStyle = C([236, 190, 70]); ctx.fill(); }
  // near legs
  for (const lx of [-0.34 * (rx / 0.5), 0.3 * (rx / 0.5)]) { ctx.beginPath(); ctx.roundRect(lx - 0.06, 0, 0.12, legH + 0.08, 0.045); ctx.fillStyle = C(pink, 0.96); ctx.fill(); ctx.stroke(); ctx.fillStyle = C(hoof); ctx.beginPath(); ctx.roundRect(lx - 0.06, 0, 0.12, 0.05, 0.02); ctx.fill(); ctx.stroke(); }
  // head
  ctx.save(); ctx.translate(hx, hyy + bob); ctx.rotate(-0.12 + 0.05 * Math.sin(t * 1.7) * (o.idle ? 1 : 0) + (o.droop || 0));
  ell(0, 0, 0.22, 0.2, C(pink, 1.02));
  ell(0.2, -0.03, 0.1, 0.085, C(snoutC)); ctx.fillStyle = C([120, 50, 60]); for (const ny of [-0.015, -0.05]) { ctx.beginPath(); ctx.ellipse(0.24, ny, 0.016, 0.02, 0, 0, 6.2832); ctx.fill(); }
  // ear
  ctx.beginPath(); ctx.moveTo(-0.07, 0.16); ctx.quadraticCurveTo(0.02, 0.3, 0.17, 0.2); ctx.quadraticCurveTo(0.12, 0.08, 0.02, 0.1); ctx.closePath(); ctx.fillStyle = C(shade, 1.04); ctx.fill(); ctx.stroke();
  // eye
  const sad = o.sad === undefined ? 1 - fat : o.sad; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0.1, 0.05, 0.04, 0.045, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#15110f'; ctx.beginPath(); ctx.arc(0.115, 0.045 - 0.01 * sad, 0.024, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 0.022; ctx.beginPath(); if (sad > 0.5) { ctx.moveTo(0.05, 0.12); ctx.lineTo(0.15, 0.1); } else { ctx.moveTo(0.05, 0.11); ctx.lineTo(0.15, 0.12); } ctx.stroke();
  // smile when well fed
  if (fat > 0.5 && !burst) { ctx.beginPath(); ctx.arc(0.17, -0.07, 0.06, 0.2, 1.2); ctx.stroke(); }
  ctx.restore(); ctx.restore();
}
function wheatPile(x, z, u) { if (u <= 0) return; cone(x, 0, z, 0.2 + 0.85 * u, 0.12 + 0.55 * u, [236, 186, 64], 14); for (let k = 0; k < 14; k++) { const a = k * 2.399, r = (0.2 + 0.9 * u) * (0.4 + 0.6 * hsh(k)); const p = proj([x + Math.cos(a) * r, 0.04, z + Math.sin(a) * r]); if (!p) continue; const q = CAM.F / p[2]; ctx.fillStyle = 'rgb(250,214,96)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.02 * q, 0.012 * q, 0, 0, 7); ctx.fill(); } }
function grainDots(pts) { ctx.save(); for (const g of pts) { const p = proj(g); if (!p) continue; const q = CAM.F / p[2]; ctx.fillStyle = 'rgb(250,206,80)'; ctx.strokeStyle = 'rgba(60,40,10,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.03 * q, 0.017 * q, g[1] * 5, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function bellW(x, y, z, t, sw, glow) {
  const wood = [92, 66, 44];
  obox(x - 0.55, y - 0.05, z, 0.14, 1.7, 0.14, 0, wood, { lw: 1 }); obox(x + 0.55, y - 0.05, z, 0.14, 1.7, 0.14, 0, wood, { lw: 1 }); obox(x, y + 1.55, z, 1.3, 0.14, 0.14, 0, wood, { lw: 1 });
  const bx = x + Math.sin(sw) * 0.3; cone(bx, y + 0.35, z, 0.38, 0.95, [214, 170, 70], 14); cyl(bx, y + 1.3, z, 0.07, 0.25, [150, 110, 44], 8, {}); obox(bx - 0.05, y + 0.22, z - 0.05, 0.1, 0.12, 0.1, 0, [70, 54, 40], { noink: true });
  const a = proj([bx, y + 1.45, z]), b = proj([x - 0.6 + 0.4, y + 0.6, z + 0.4]); if (glow > 0) drawGlow([bx, y + 0.8, z + 0.3], 1.6, [255, 220, 120], 0.35 * glow);
}
// court props
function courtPen(o) { const wood = [104, 76, 48], [px, , pz] = PEN; for (const [x, z] of [[px - 1.0, pz - 0.7], [px + 0.9, pz - 0.7], [px - 1.0, pz + 0.7], [px + 0.9, pz + 0.7]]) obox(x - 0.06, 0, z - 0.06, 0.12, 1.0, 0.12, 0, wood, { lw: 1 }); obox(px - 1.0, 0.45, pz - 0.7, 1.9, 0.07, 0.07, 0, wood, { lw: 1 }); obox(px - 1.0, 0.8, pz - 0.7, 1.9, 0.07, 0.07, 0, wood, { lw: 1 }); obox(px - 1.0, 0.45, pz + 0.7, 1.9, 0.07, 0.07, 0, wood, { lw: 1 }); obox(px - 1.0, 0.8, pz + 0.7, 1.9, 0.07, 0.07, 0, wood, { lw: 1 }); faceDraw([[px - 1.0, 0, pz + 0.7], [px + 0.9, 0, pz + 0.7], [px + 0.9, 0, pz - 0.7], [px - 1.0, 0, pz - 0.7]], [0, 1, 0], [118, 90, 56], { noink: true, tex: 'plank', dim: [2, 1.4], seed: 12 }); }
function courtTrough(u) { obox(-1.9, 0, PEN[2] - 0.2, 0.9, 0.24, 0.42, 0, [96, 68, 42], { tex: 'plank', lw: 1, dim: [0.9, 0.24] }); if (u > 0) cone(-1.45, 0.2, PEN[2], 0.3 * u + 0.05, 0.14 * u, [236, 186, 64], 10); }
function courtSack(t, o) { cyl(0.9, 0, PEN[2] - 0.1, 0.3, 0.62 - 0.38 * (o.sackU || 0), [200, 172, 112], 12, { r1: 0.24, ink: true }); cyl(0.9, 0.6 - 0.38 * (o.sackU || 0), PEN[2] - 0.1, 0.12, 0.14, [170, 140, 90], 8, {}); }
