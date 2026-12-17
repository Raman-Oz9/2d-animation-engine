// IN THIS TOWN — world: the town square at dusk, the election stage
'use strict';
const PI0 = Math.PI, BZ = -6.5, RXL = -4.2, RXR = 4.2, CEIL = 3.5;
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

const SKYG = [[40, 64, 120], [210, 120, 110], [250, 190, 130]];
const SHOPS = [
  { x0: -14, x1: -9.2, col: [128, 84, 78], sign: 'BEAN & BREW', sc: [255, 224, 170], awn: [196, 70, 62] },
  { x0: -9.2, x1: -4.4, col: [64, 92, 112], sign: 'iFIX PHONES', sc: [150, 230, 255], awn: [40, 150, 190] },
  { x0: -4.4, x1: 4.4, col: [150, 130, 104], sign: 'TOWN HALL', sc: [255, 240, 200], awn: null, hall: true },
  { x0: 4.4, x1: 9.2, col: [86, 104, 80], sign: 'CITY BANK', sc: [255, 232, 150], awn: [60, 90, 60] },
  { x0: 9.2, x1: 14, col: [118, 88, 112], sign: "TONY'S PIZZA", sc: [255, 200, 160], awn: [190, 60, 50] }];
function townLights(o) { LIGHTS = [{ p: [-14, 22, 18], c: [170, 150, 190], k: 0.5, r: 90 }, { p: [0, 3.4, -2.4], c: [255, 200, 130], k: 1.1, r: 6 }, { p: [-6, 3, -1], c: [255, 214, 160], k: 0.7, r: 6 }, { p: [6, 3, -1], c: [255, 214, 160], k: 0.7, r: 6 }, { p: [0, 3, 3], c: [255, 210, 170], k: 0.55, r: 6 }]; AMB = [0.42, 0.4, 0.5]; FOGC = [150, 110, 120]; FOG0 = 14; FOG1 = 75; }
function shopFacade(S, i, t) {
  const ez = BZ, cx = (S.x0 + S.x1) / 2, ww = S.x1 - S.x0;
  obox(cx, 0, ez - 3, ww, S.hall ? 7.4 : 6.2, 6, 0, S.col, { tex: 'plaster', seed: i + 3, lw: 1.5, dim: [ww, 6.2] });
  // upper windows (lit)
  const n = Math.max(2, Math.round(ww / 1.7)); for (let q = 0; q < n; q++) { const wx = S.x0 + (q + 0.5) * ww / n; plaque(surfB(wx, 4.5, ez, 0.8, 1.2), 0.8, 1.2, lw => { ctx.fillStyle = hsh(q + i * 7) > 0.35 ? 'rgb(255,214,150)' : '#2b3446'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#efe6d4'; ctx.lineWidth = lw * 3; ctx.strokeRect(0, 0, 100, 100); ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, 100); ctx.moveTo(0, 50); ctx.lineTo(100, 50); ctx.stroke(); }); }
  // shop window and sign
  const gw = ww - 1.0;
  plaque(surfB(cx, 1.45, ez, gw, 2.0), gw, 2.0, lw => { const g = ctx.createLinearGradient(0, 0, 0, 100); g.addColorStop(0, 'rgb(' + S.sc.join(',') + ')'); g.addColorStop(1, 'rgb(' + S.sc.map(v => v * 0.55 | 0).join(',') + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#1b1d24'; ctx.lineWidth = lw * 3; ctx.strokeRect(0, 0, 100, 100);
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; for (let q = 0; q < 5; q++) { const sx = 8 + q * 19; ctx.fillRect(sx, 38, 11, 58 - (q % 2) * 20); } });
  plaque(surfB(cx, 2.85, ez, Math.min(ww - 0.6, 3.4), 0.55), Math.min(ww - 0.6, 3.4), 0.55, lw => { ctx.fillStyle = '#16181f'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = 'rgb(' + S.sc.join(',') + ')'; ctx.lineWidth = lw * 2; ctx.strokeRect(2, 4, 96, 92); TX(S.sign, 50, 52, 86, 70, "700 #px 'Anton', Impact, sans-serif", 'rgb(' + S.sc.join(',') + ')'); });
  if (S.awn) { for (let q = 0; q < 8; q++) { const a = S.x0 + 0.3 + q * (ww - 0.6) / 8, b = a + (ww - 0.6) / 8; faceDraw([[a, 2.55, ez + 0.02], [b, 2.55, ez + 0.02], [b, 2.2, ez + 0.9], [a, 2.2, ez + 0.9]], [0, 0.5, 0.86], q % 2 ? [244, 240, 232] : S.awn, { lw: 1.1 }); } }
  if (S.sign === 'iFIX PHONES') plaque(surfB(cx, 1.55, ez, 1.4, 1.2), 1.4, 1.2, lw => { ctx.fillStyle = '#10131a'; ctx.fillRect(0, 0, 100, 100); for (let q = 0; q < 3; q++) { ctx.save(); ctx.translate(18 + q * 30, 52); ctx.rotate(-0.15 + q * 0.15); ctx.fillStyle = '#6fb6ff'; ctx.fillRect(-9, -22, 18, 44); ctx.strokeStyle = '#fff'; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-9, -10); ctx.lineTo(0, 0); ctx.lineTo(9, -14); ctx.moveTo(0, 0); ctx.lineTo(-4, 16); ctx.stroke(); ctx.restore(); } });
}
function bulbs(t, z, y0, x0, x1, n) { for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 - 0.22 * Math.sin(Math.PI * i / n) * 0 - 0.28 * Math.sin(Math.PI * ((i % 4) / 4)) * 0 - 0.3 * Math.sin(Math.PI * (i / n)); drawGlow([x, y, z], 0.5, i % 3 === 0 ? [255, 226, 150] : i % 3 === 1 ? [255, 170, 120] : [190, 220, 255], 0.55 + 0.1 * Math.sin(t * 3 + i)); } }
function stageBlock(t, o) {
  const x0 = -2.6, x1 = 2.6, z0 = -5.0, z1 = -2.2, hh = 0.5;
  obox(0, 0, (z0 + z1) / 2, x1 - x0, hh, z1 - z0, 0, [104, 78, 58], { tex: 'plank', lw: 1.5, dim: [x1 - x0, 1] });
  faceDraw([[x0, hh, z1], [x1, hh, z1], [x1, hh, z0], [x0, hh, z0]], [0, 1, 0], [128, 98, 74], { tex: 'plank', dim: [x1 - x0, z1 - z0], lw: 1 });
  // banner behind the stage
  plaque(surfB(0, 3.0, -5.0, 4.8, 1.4), 4.8, 1.4, lw => { ctx.fillStyle = '#1f3a8a'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = lw * 3; ctx.strokeRect(2, 5, 96, 90); TX(o.dani ? 'DANI FOR MAYOR' : 'RE-ELECT GREAVES', 50, 36, 84, 38, "700 #px 'Anton', Impact, sans-serif", '#ffffff'); TX(o.dani ? 'A CLEAN SCREEN. A CLEAN TOWN.' : 'FREE ROADS FOR EVERYONE', 50, 72, 84, 20, "600 #px Georgia, serif", '#ffd34d'); });
  // podium + mic
  obox(0, hh, -3.6, 0.8, 1.0, 0.5, 0, [88, 60, 44], { tex: 'plank', lw: 1.4 });
  plaque((u, v) => [-0.3 + u * 0.6, hh + 0.2 + v * 0.45, -3.34], 0.6, 0.45, lw => { ctx.fillStyle = '#1f3a8a'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(50, 50, 30, 0, 7); ctx.fill(); TX('D', 50, 52, 36, 46, "700 #px 'Anton', Impact, sans-serif", '#1f3a8a'); });
  cyl(0.1, hh + 1.0, -3.6, 0.012, 0.35, [60, 60, 64], 6, {}); obox(0.1, hh + 1.33, -3.6, 0.04, 0.05, 0.1, 0, [40, 40, 44], { lw: 0.8 });
  // steps
  for (let q = 0; q < 2; q++) obox(-1.9 + 0, 0, -2.0 + q * 0.0, 0.0, 0, 0, 0, [0, 0, 0], {});
}
function lampPost(x, z) { cyl(x, 0, z, 0.06, 3.2, [44, 48, 54], 10, {}); obox(x, 3.2, z, 0.5, 0.06, 0.1, 0, [44, 48, 54], { lw: 1 }); drawGlow([x + 0.22, 3.15, z], 1.6, [255, 220, 170], 0.5); }
function tree(x, z, s) { cyl(x, 0, z, 0.1 * s, 1.5 * s, [86, 62, 44], 8, {}); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28, r = 0.55 * s; cone2(x + Math.cos(a) * r * 0.5, 1.2 * s + (q % 2) * 0.4, z + Math.sin(a) * r * 0.5, 0.5 * s, 1.0 * s, [52 + q * 5, 104 + q * 6, 70]); } }
function cone2(cx, y0, cz, r, h, col) { for (let i = 0; i < 10; i++) { const a0 = i / 10 * 6.2832, a1 = (i + 1) / 10 * 6.2832, am = (a0 + a1) / 2; faceDraw([[cx + Math.cos(a0) * r, y0, cz + Math.sin(a0) * r], [cx + Math.cos(a1) * r, y0, cz + Math.sin(a1) * r], [cx, y0 + h, cz]], [Math.cos(am), 0.5, Math.sin(am)], col, { lw: 0.9, noink: i % 2 }); } }
function square(t, o = {}) {
  townLights(o);
  const hy = (() => { const hz = farProj([CAM.f[0], 0, CAM.f[2]].map((v, i, a) => v / (Math.hypot(a[0], a[2]) || 1))); return hz ? hz[1] : (CAM.f[1] > 0 ? -2000 : H + 2000); })();
  const top = Math.max(0, Math.min(hy + 4, H)), g = ctx.createLinearGradient(0, Math.min(0, hy - 1500), 0, hy); g.addColorStop(0, 'rgb(' + SKYG[0].join(',') + ')'); g.addColorStop(0.55, 'rgb(' + SKYG[1].join(',') + ')'); g.addColorStop(1, 'rgb(' + SKYG[2].join(',') + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top);
  ctx.fillStyle = '#4a4650'; ctx.fillRect(0, Math.max(0, Math.min(H, hy)), W, H);
  const xs = []; for (let x = -40; x < 40; x += 4) xs.push(x); xs.push(40);
  for (let i = 0; i + 1 < xs.length; i++) { const a = xs[i], b = xs[i + 1]; faceDraw([[a, 0, 40], [b, 0, 40], [b, 0, BZ + 0.01], [a, 0, BZ + 0.01]], [0, 1, 0], [128, 118, 112], { noink: true, tex: 'flag', seed: i, dim: [b - a, 46.5] }); }
  const items = []; const push = (d, f) => items.push({ d, f });
  SHOPS.forEach((S, i) => push(distTo([(S.x0 + S.x1) / 2, 2, BZ]), () => shopFacade(S, i, t)));
  push(distTo([0, 1, -3.6]), () => stageBlock(t, o));
  push(distTo([-5, 1, -3]), () => { lampPost(-5, -2); lampPost(5, -2); });
  push(distTo([-8, 1, -3]), () => { tree(-8.6, -3.6, 1.2); tree(8.4, -3.8, 1.2); tree(-3.6, -4.2, 0.9); tree(3.6, -4.2, 0.9); });
  push(distTo([0, 3, -1.2]) - 0.2, () => { bulbs(t, -1.2, 3.55, -6, 6, 24); });
  push(distTo([0, 3, 1.2]) - 0.2, () => { bulbs(t, 1.2, 3.8, -7, 7, 24); });
  items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
  dustMotes(t, 0, 2, -1, 40);
}
