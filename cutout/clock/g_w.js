// THE CLOCKMAKER'S LAST CUSTOMER — world: the clock shop, Alder Street in the rain, the three rooms of the montage
'use strict';
const PI0 = Math.PI, BZ = -3.2, RXL = -4.2, RXR = 4.2, CEIL = 3.5;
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
// ---------- clock faces ----------
const ROMAN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
function faceFn(o) { // o: {m: minutes since 12:00 (float), s: seconds, face, frame, num:'roman'|'arab'|'none', dark, stopped}
  return lw => {
    const cx = 50, cy = 50, f = o.frame || [120, 80, 44], fc = o.face || [240, 232, 210], ink = o.dark ? '#e8d28a' : '#1c140e';
    if (o.sq) { ctx.fillStyle = rgb(f); ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = lw * 2; ctx.strokeRect(1, 1, 98, 98); ctx.strokeStyle = rgb(lit(f, 1.4)); ctx.lineWidth = lw * 1.2; ctx.strokeRect(5, 5, 90, 90); }
    else { ctx.fillStyle = rgb(f); ctx.beginPath(); ctx.arc(cx, cy, 49.5, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = lw * 2; ctx.stroke(); ctx.strokeStyle = rgb(lit(f, 1.5)); ctx.lineWidth = lw * 1.2; ctx.beginPath(); ctx.arc(cx, cy, 45, 0, 7); ctx.stroke(); }
    const R = o.sq ? 41 : 40; ctx.fillStyle = rgb(fc); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(40,24,10,.7)'; ctx.lineWidth = lw * 1.6; ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.arc(cx, cy, R - 6, 0, 7); ctx.stroke();
    for (let i = 0; i < 60; i++) { const a = i / 60 * 6.2832, big = i % 5 === 0, r0 = R - (big ? 9 : 5.5), r1 = R - 2.2; ctx.lineWidth = lw * (big ? 1.7 : 0.7); ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0); ctx.lineTo(cx + Math.sin(a) * r1, cy - Math.cos(a) * r1); ctx.stroke(); }
    if (o.num !== 'none') { ctx.fillStyle = ink; ctx.font = (o.num === 'arab' ? '700 9.5px ' : '700 7.2px ') + 'Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, r = R - 14.5; ctx.save(); ctx.translate(cx + Math.sin(a) * r, cy - Math.cos(a) * r); if (o.num !== 'arab') ctx.rotate(a); ctx.scale(1, 1); ctx.fillText(o.num === 'arab' ? String(i || 12) : ROMAN[i], 0, 0); ctx.restore(); } }
    if (o.label) { ctx.fillStyle = ink; ctx.font = '600 4.6px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText(o.label, cx, cy + 14); }
    const m = o.m, s = o.s || 0, ha = ((m / 60) % 12) / 12 * 6.2832, ma = ((m % 60) + s / 60) / 60 * 6.2832, sa = s / 60 * 6.2832;
    const hand = (a, len, w, col, tail) => { ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = lw * w + lw * 0.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - Math.sin(a) * tail + 0.8, cy + Math.cos(a) * tail + 1); ctx.lineTo(cx + Math.sin(a) * len + 0.8, cy - Math.cos(a) * len + 1); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = lw * w; ctx.beginPath(); ctx.moveTo(cx - Math.sin(a) * tail, cy + Math.cos(a) * tail); ctx.lineTo(cx + Math.sin(a) * len, cy - Math.cos(a) * len); ctx.stroke(); };
    const hc = o.dark ? '#f0dc96' : '#15100c'; hand(ha, R * 0.52, 2.6, hc, 3); hand(ma, R * 0.8, 1.7, hc, 3.5);
    if (!o.nosec) hand(sa, R * 0.86, 0.6, o.dark ? '#e86a4a' : '#a22a1c', 6);
    ctx.fillStyle = o.dark ? '#f0dc96' : '#15100c'; ctx.beginPath(); ctx.arc(cx, cy, 2.4, 0, 7); ctx.fill();
    const g = ctx.createRadialGradient(35, 30, 2, 40, 38, 52); g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(0.5, 'rgba(255,255,255,0.02)'); g.addColorStop(1, 'rgba(0,0,0,0.12)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
  };
}
// long-case wall regulator: wood case, dial, glazed door with swinging pendulum
function regulatorFn(o) {
  return lw => {
    const f = o.frame || [96, 60, 34]; ctx.fillStyle = rgb(f); ctx.fillRect(14, 0, 72, 100); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = lw * 2; ctx.strokeRect(14, 0, 72, 100);
    ctx.fillStyle = rgb(lit(f, 0.7)); ctx.fillRect(8, 0, 84, 5); ctx.fillRect(8, 95, 84, 5); ctx.strokeRect(8, 0, 84, 5); ctx.strokeRect(8, 95, 84, 5);
    ctx.save(); ctx.translate(50, 22); ctx.scale(0.46, 0.46); ctx.translate(-50, -50); faceFn(Object.assign({}, o, { frame: lit(f, 1.25) }))(lw * 2.1); ctx.restore();
    ctx.fillStyle = '#1b1510'; ctx.fillRect(24, 44, 52, 46); ctx.strokeStyle = rgb(lit(f, 1.5)); ctx.lineWidth = lw * 1.5; ctx.strokeRect(24, 44, 52, 46);
    const sw = Math.sin(o.t * 2 * Math.PI / (o.per || 1.0) + (o.ph || 0)) * 0.2, px = 50, py = 46, L = 38; ctx.strokeStyle = '#cfae5a'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.sin(sw) * L, py + Math.cos(sw) * L); ctx.stroke();
    const bx = px + Math.sin(sw) * L, by = py + Math.cos(sw) * L; const g = ctx.createRadialGradient(bx - 1.5, by - 1.5, 0.5, bx, by, 7); g.addColorStop(0, '#fff0b0'); g.addColorStop(1, '#a8842c'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, 6.2, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = lw; ctx.stroke();
    const gl = ctx.createLinearGradient(24, 44, 76, 90); gl.addColorStop(0, 'rgba(255,255,255,.2)'); gl.addColorStop(0.4, 'rgba(255,255,255,0)'); gl.addColorStop(1, 'rgba(255,255,255,.07)'); ctx.fillStyle = gl; ctx.fillRect(24, 44, 52, 46);
  };
}
function cuckooFn(o) {
  return lw => {
    ctx.fillStyle = '#5a3a1e'; ctx.beginPath(); ctx.moveTo(50, 2); ctx.lineTo(96, 40); ctx.lineTo(90, 40); ctx.lineTo(90, 78); ctx.lineTo(10, 78); ctx.lineTo(10, 40); ctx.lineTo(4, 40); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = lw * 2; ctx.stroke();
    ctx.strokeStyle = '#7a5530'; ctx.lineWidth = lw * 1.4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(50, 4); ctx.lineTo(10 + i * 16, 40); ctx.stroke(); }
    ctx.fillStyle = '#2a1a0e'; ctx.beginPath(); ctx.arc(50, 26, 7, 3.14, 6.28); ctx.lineTo(57, 36); ctx.lineTo(43, 36); ctx.closePath(); ctx.fill();
    const open = (o.t % 6) < 0.7; if (open) { ctx.fillStyle = '#d8a030'; ctx.beginPath(); ctx.ellipse(50, 31, 4, 3.4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#c04020'; ctx.beginPath(); ctx.moveTo(53, 30); ctx.lineTo(58, 31); ctx.lineTo(53, 32); ctx.fill(); }
    ctx.save(); ctx.translate(50, 58); ctx.scale(0.3, 0.3); ctx.translate(-50, -50); faceFn(Object.assign({}, o, { frame: [96, 60, 34], num: 'arab' }))(lw * 3.3); ctx.restore();
    for (const x of [30, 70]) { const sw = Math.sin(o.t * 6.28 + x) * 0.05; ctx.strokeStyle = '#7a6a40'; ctx.lineWidth = lw * 0.7; ctx.beginPath(); ctx.moveTo(x, 78); ctx.lineTo(x + Math.sin(sw) * 2, 98); ctx.stroke(); ctx.fillStyle = '#6a5a30'; ctx.beginPath(); ctx.ellipse(x + Math.sin(sw) * 2, 98, 3, 4, 0, 0, 7); ctx.fill(); }
  };
}
// ---------- shared window picture (rain-streaked street seen through the shop window) ----------
function streetPane(t, seed) {
  return lw => {
    const g = ctx.createLinearGradient(0, 0, 0, 100); g.addColorStop(0, '#6f7c88'); g.addColorStop(0.6, '#9aa6ae'); g.addColorStop(1, '#58626a'); ctx.fillStyle = g; ctx.fillRect(0, 0, 100, 100);
    ctx.fillStyle = '#4a545e'; for (let i = 0; i < 7; i++) { const x = i * 16 - 6, h = 25 + hsh(i + seed) * 28; ctx.fillRect(x, 70 - h, 15, h + 30); } ctx.fillStyle = 'rgba(255,220,150,0.8)'; for (let i = 0; i < 14; i++) { if (hsh(i * 3 + seed) > 0.5) ctx.fillRect(hsh(i + 2) * 94, 36 + hsh(i * 7) * 26, 3, 4); }
    ctx.fillStyle = '#323a42'; ctx.fillRect(0, 74, 100, 26); ctx.fillStyle = 'rgba(180,190,200,0.35)'; ctx.fillRect(0, 74, 100, 2);
    ctx.strokeStyle = 'rgba(220,230,240,0.55)'; ctx.lineWidth = lw * 0.5; for (let i = 0; i < 46; i++) { const x = (hsh(i * 1.7 + seed) * 120 + t * 9) % 110 - 5, y = (hsh(i * 2.9) * 160 + t * 130) % 130 - 15; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 11); ctx.stroke(); }
    for (let i = 0; i < 9; i++) { const x = hsh(i * 5.1 + seed) * 96 + 2, y = (hsh(i * 3.3) * 70 + t * (4 + 6 * hsh(i))) % 90; ctx.strokeStyle = 'rgba(235,240,248,.55)'; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.4, y + 7 + 8 * hsh(i + 1)); ctx.stroke(); ctx.fillStyle = 'rgba(235,240,248,.7)'; ctx.beginPath(); ctx.arc(x + 0.4, y + 7 + 8 * hsh(i + 1), 0.9, 0, 7); ctx.fill(); }
  };
}
// ---------- the shop ----------
let CLK = { main: 0, sec: 0, t: 0 }; // main clock minutes (0..720), seconds, time — set per frame by the shot code
function shopLights(o) {
  const fk = 0.96 + 0.04 * Math.sin(ST.t * 7.3), past = o.past;
  LIGHTS = [
    { p: [-3.8, 1.8, -1.6], c: past ? [170, 150, 120] : [140, 165, 205], k: past ? 0.3 : 0.45, r: 6 },
    { p: [0, 3.1, -1.4], c: [255, 190, 110], k: 0.85 * fk, r: 6.2 },
    { p: [2.4, 1.6, -2.4], c: [255, 214, 150], k: 0.9 * fk, r: 3.8 },
    { p: [-2.4, 3.0, -2.6], c: [255, 190, 110], k: 0.45, r: 5 },
    { p: [0.4, 1.6, 2.5], c: [255, 205, 150], k: 0.3, r: 7 },
  ];
  AMB = past ? [0.2, 0.17, 0.14] : [0.17, 0.16, 0.16]; FOGC = [24, 20, 18]; FOG0 = 8; FOG1 = 30;
}
function wallPaper(a, b, n, o) { // a,b = [x,z] ends; bottom wainscot + paper + frieze
  const Q = (y0, y1, col, ex) => faceDraw([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], n, col, Object.assign({ noink: true }, ex || {}));
  Q(0, 1.05, o.wain, { tex: 'plankv', seed: o.seed, dim: [Math.hypot(b[0] - a[0], b[1] - a[1]), 1.05] });
  Q(1.05, CEIL, o.paper, { tex: 'plaster', seed: o.seed + 3, dim: [Math.hypot(b[0] - a[0], b[1] - a[1]), CEIL - 1.05] });
  Q(1.05, 1.13, lit(o.wain, 0.8), {}); Q(CEIL - 0.22, CEIL, lit(o.paper, 0.72), {}); Q(CEIL - 0.26, CEIL - 0.22, lit(o.wain, 0.9), {});
}
function stripes(a, b, n, col, step) { // vertical paper stripes
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), N = Math.floor(L / step);
  for (let i = 0; i < N; i += 2) { const u0 = i / N, u1 = (i + 1) / N; faceDraw([[a[0] + (b[0] - a[0]) * u0, 1.13, a[1] + (b[1] - a[1]) * u0], [a[0] + (b[0] - a[0]) * u1, 1.13, a[1] + (b[1] - a[1]) * u1], [a[0] + (b[0] - a[0]) * u1, CEIL - 0.26, a[1] + (b[1] - a[1]) * u1], [a[0] + (b[0] - a[0]) * u0, CEIL - 0.26, a[1] + (b[1] - a[1]) * u0]], n, col, { noink: true, alpha: 0.55 }); }
}
const WALLCLOCKS = (() => { // [x, y, radius, style, seed]  style: r=round, d=dark, s=square, g=regulator, k=cuckoo
  const a = [[0, 2.55, 0.46, 'r', 1], [-0.95, 2.7, 0.27, 'd', 2], [0.98, 2.74, 0.29, 's', 3], [-1.65, 2.35, 0.34, 'r', 4], [1.68, 2.4, 0.3, 'd', 5], [-0.55, 1.95, 0.22, 's', 6], [0.62, 1.93, 0.24, 'r', 7],
    [-2.2, 2.85, 0.24, 'r', 8], [2.25, 2.9, 0.26, 'r', 9], [-1.15, 1.6, 0.2, 'd', 10], [1.2, 1.62, 0.21, 'r', 11], [-2.55, 2.05, 0.22, 's', 12], [2.6, 2.1, 0.23, 'd', 13], [0.0, 1.55, 0.16, 'r', 14]];
  return a.map(([x, y, r, st, sd]) => ({ x, y, r, st, sd }));
})();
const FRAMES = [[110, 72, 40], [60, 46, 34], [150, 118, 56], [88, 96, 84], [132, 40, 36], [40, 40, 44]], FACES = [[242, 234, 212], [236, 226, 200], [30, 28, 32], [220, 224, 214], [228, 214, 180]];
function clockAt(c, t, main) {
  const st = c.st, sd = c.sd, dark = st === 'd';
  const m = main ? CLK.main : (sd * 137 + 20) % 720 + t / 60, s = main ? CLK.sec : (t + sd * 3.1) % 60;
  const o = { m, s: Math.floor(s), frame: FRAMES[sd % FRAMES.length], face: dark ? FACES[2] : FACES[(sd + 1) % 2 ? 0 : 1], dark, sq: st === 's', num: sd % 3 === 0 ? 'arab' : 'roman', t };
  if (main) { o.frame = [128, 88, 40]; o.face = [244, 238, 218]; o.label = 'E. HALE'; }
  const S = surfB(c.x, c.y, BZ, c.r * 2, c.r * 2); plaque(S, c.r * 2, c.r * 2, faceFn(o));
  // brass nail + shadow
  const sp = proj([c.x, c.y - c.r - 0.02, BZ + 0.03]); if (sp) { const k = CAM.F / sp[2]; ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.beginPath(); ctx.ellipse(sp[0] + 0.03 * k, sp[1] + 0.01 * k, c.r * k * 0.95, c.r * k * 0.18, 0, 0, 7); ctx.fill(); }
}
function grandfather(x, z, t, seed, w = 0.62) {
  const col = [84, 52, 30], hh = 2.7; obox(x, 0, z, w, hh, 0.38, 0, col, { lw: 1.6, tex: 'plankv', dim: [w, hh] }); obox(x, hh, z, w + 0.12, 0.14, 0.46, 0, lit(col, 0.8), { lw: 1.5 }); obox(x, 0, z, w + 0.1, 0.18, 0.44, 0, lit(col, 0.75), { lw: 1.5 });
  const zf = z + 0.2; plaque(surfB(x, 2.28, zf - 0.2, 0.52, 0.52), 0.52, 0.52, faceFn({ m: (seed * 91 + 33) % 720 + t / 60, s: Math.floor((t + seed) % 60), frame: [140, 108, 52], face: [240, 232, 208], num: 'roman', t }));
  plaque(surfB(x, 1.1, zf - 0.2, 0.34, 1.12), 0.34, 1.12, lw => { ctx.fillStyle = '#17110d'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#a8803a'; ctx.lineWidth = lw * 2; ctx.strokeRect(0, 0, 100, 100); const sw = Math.sin(t * 2 * Math.PI / 2 + seed) * 0.28, px = 50, py = 3, L = 62; ctx.strokeStyle = '#d0ac5a'; ctx.lineWidth = lw * 1.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.sin(sw) * L, py + Math.cos(sw) * L); ctx.stroke(); const bx = px + Math.sin(sw) * L, by = py + Math.cos(sw) * L, g = ctx.createRadialGradient(bx - 3, by - 3, 1, bx, by, 15); g.addColorStop(0, '#fff2b8'); g.addColorStop(1, '#a27a24'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, 14, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = lw; ctx.stroke(); const gl = ctx.createLinearGradient(0, 0, 100, 100); gl.addColorStop(0, 'rgba(255,255,255,.18)'); gl.addColorStop(0.4, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, 100, 100); });
}
function shelfUnit(x, y, z, w, items, seed, dir) { // wall shelf along the back wall with small clocks and parts
  obox(x, y, z, w, 0.04, 0.26, 0, [86, 56, 34], { lw: 1.2 }); const n = Math.floor(w / 0.2);
  for (let i = 0; i < n; i++) { const ix = x - w / 2 + 0.12 + i * (w - 0.2) / Math.max(1, n - 1), h = 0.1 + 0.1 * hsh(i + seed), k = hsh(i * 3 + seed);
    if (k < 0.45) { const R = 0.05 + 0.05 * hsh(i + 9 + seed); plaque(surfB(ix, y + 0.04 + R, z + 0.1, R * 2, R * 2), R * 2, R * 2, faceFn({ m: 200 + i * 40, s: 0, frame: FRAMES[i % 5], face: FACES[i % 2], num: 'none', nosec: true, t: 0 })); }
    else if (k < 0.75) { obox(ix, y + 0.04, z, 0.1, h, 0.1, 0, [150 + 40 * hsh(i), 120, 70], { lw: 1 }); }
    else { cyl(ix, y + 0.04, z, 0.045, h, [170, 150, 90], 10, {}); } }
}
function counterBlock(t, o) {
  const x = 0, z0 = -2.3, z1 = -0.3, L = z1 - z0, zc = (z0 + z1) / 2, wood = [86, 56, 34];
  obox(x, 0, zc, 0.62, 0.98, L, 0, wood, { lw: 1.6, tex: 'plankv', dim: [0.62, 0.98] }); obox(x, 0.98, zc, 0.78, 0.07, L + 0.14, 0, lit(wood, 1.15), { lw: 1.6, tex: 'plank' }); obox(x, 0, zc, 0.7, 0.1, L + 0.06, 0, lit(wood, 0.7), { lw: 1.4 });
  // glass top: showcase with watches on the side facing the camera x>0 and x<0; a thin bright pane
  faceDraw([[x - 0.3, 1.05, z0], [x + 0.3, 1.05, z0], [x + 0.3, 1.05, z1], [x - 0.3, 1.05, z1]], [0, 1, 0], [150, 190, 200], { noink: true, alpha: 0.18 });
  // brass bell + ledger + velvet pad
  const pad = [[x - 0.2, 1.056, zc - 0.6], [x + 0.2, 1.056, zc - 0.6], [x + 0.2, 1.056, zc - 0.12], [x - 0.2, 1.056, zc - 0.12]]; faceDraw(pad, [0, 1, 0], [60, 36, 74], { noink: false, lw: 1 });
  cyl(x + 0.02, 1.05, zc + 0.5, 0.06, 0.04, [190, 150, 60], 12, {}); cyl(x + 0.02, 1.09, zc + 0.5, 0.02, 0.025, [210, 170, 70], 8, {});
  obox(x - 0.1, 1.05, zc + 0.78, 0.22, 0.03, 0.3, 0.2, [96, 36, 30], { lw: 1 });
}
function chairAt(x, z, phi, col) { // seat top y .45; facing (sin phi, cos phi); back rest behind the sitter
  const rot = phi, sn = Math.sin(phi), cs = Math.cos(phi), c2 = col || [98, 62, 40], d2 = c2.map(v => v * 0.72);
  obox(x, 0.39, z, 0.56, 0.06, 0.56, rot, c2, { lw: 1.5, tex: 'plank' });
  for (const [dx, dz] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) { const lx = x + dx * cs + dz * sn, lz = z - dx * sn + dz * cs; obox(lx, 0, lz, 0.05, 0.39, 0.05, rot, d2, { lw: 1.1 }); }
  const bx = x - sn * 0.27, bz = z - cs * 0.27; obox(bx, 0.45, bz, 0.54, 0.62, 0.05, rot, c2, { lw: 1.4 });
  for (const k of [-0.18, 0, 0.18]) { const px = bx + cs * k, pz = bz - sn * k; obox(px, 0.5, pz, 0.04, 0.5, 0.06, rot, d2, { lw: 0.8 }); }
}
function benchBlock(t, o) { // Edmund's workbench at the back right, lamp, loupe, parts
  const bx = 2.3, bz = -2.65, wood = [92, 62, 38]; obox(bx, 0.86, bz, 2.4, 0.07, 0.8, 0, lit(wood, 1.1), { lw: 1.6, tex: 'plank' });
  for (const dx of [-1.1, 1.1]) obox(bx + dx, 0, bz, 0.08, 0.86, 0.7, 0, wood, { lw: 1.2 }); obox(bx, 0.3, bz - 0.3, 2.3, 0.05, 0.06, 0, wood, { lw: 1 }); obox(bx, 0.22, bz, 2.3, 0.04, 0.7, 0, lit(wood, 0.8), { lw: 1 });
  // drawers cabinet behind
  const cz = BZ + 0.2; obox(bx, 1.2, cz, 2.3, 1.2, 0.34, 0, [70, 46, 30], { lw: 1.6, tex: 'plankv', dim: [2.3, 1.2] });
  plaque(surfB(bx, 1.8, cz + 0.17, 2.2, 1.0), 2.2, 1.0, lw => { for (let r = 0; r < 5; r++) for (let c = 0; c < 11; c++) { const x = c * 9 + 1, y = r * 19 + 1; ctx.fillStyle = `rgb(${96 + 14 * hsh(r * 11 + c)},${64 + 8 * hsh(c + r)},${38})`; ctx.fillRect(x, y, 8, 17); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = lw * 0.9; ctx.strokeRect(x, y, 8, 17); ctx.fillStyle = '#e6d6a0'; ctx.fillRect(x + 2, y + 3, 4, 3); ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.arc(x + 4, y + 11, 1.1, 0, 7); ctx.fill(); } });
  // articulated lamp, with a warm bulb
  const lx = bx + 0.55; cyl(lx, 0.93, bz + 0.1, 0.07, 0.04, [40, 40, 44], 12, {}); obox(lx, 0.97, bz + 0.1, 0.03, 0.45, 0.03, 0, [60, 60, 64], { lw: 1 }); obox(lx - 0.1, 1.38, bz + 0.1, 0.3, 0.025, 0.025, 0.4, [70, 70, 74], { lw: 1 }); cone2(lx - 0.28, 1.34, bz + 0.1, 0.1, 0.12, [44, 70, 60]);
  drawGlow([lx - 0.28, 1.28, bz + 0.12], 0.5, [255, 200, 120], 0.6 * (0.96 + 0.04 * Math.sin(t * 7)));
  // tools on the bench: tweezers, small gear dish, loupe, opened watch movement
  cyl(bx - 0.5, 0.93, bz + 0.1, 0.1, 0.03, [180, 150, 70], 14, {}); cyl(bx - 0.2, 0.93, bz + 0.15, 0.04, 0.012, [200, 170, 80], 10, {}); cyl(bx + 0.1, 0.93, bz + 0.18, 0.025, 0.01, [200, 170, 80], 8, {});
  obox(bx - 0.9, 0.93, bz + 0.15, 0.2, 0.04, 0.26, 0.2, [60, 36, 30], { lw: 1 }); obox(bx + 0.9, 0.93, bz + 0.05, 0.12, 0.18, 0.12, 0, [180, 160, 120], { lw: 1 });
}
function cone2(cx, y0, cz, r, h, col) { for (let i = 0; i < 10; i++) { const a0 = i / 10 * 6.2832, a1 = (i + 1) / 10 * 6.2832, am = (a0 + a1) / 2; faceDraw([[cx + r * Math.cos(a0), y0, cz + r * Math.sin(a0)], [cx + r * Math.cos(a1), y0, cz + r * Math.sin(a1)], [cx, y0 + h, cz], [cx, y0 + h, cz]], [Math.cos(am), 0.7, Math.sin(am)], col, { lw: 1, noink: true }); } }
function windowL(t, o) { // left-wall shop window: x = RXL, z center -1.7
  const zc = -1.9, w = 2.6, y0 = 0.8, h = 1.9;
  plaque(surfL(RXL, y0 + h / 2, zc, w, h), w, h, streetPane(t, 3));
  // glow of the outside (cool light spilling in is done by lights), frame + mullions
  const fr = [66, 76, 66]; for (const dz of [-w / 2, w / 2]) obox(RXL + 0.05, y0, zc + dz, 0.1, h, 0.1, 0, fr, { lw: 1.4 }); obox(RXL + 0.05, y0 + h, zc, 0.1, 0.1, w + 0.1, 0, fr, { lw: 1.4 }); obox(RXL + 0.07, y0 - 0.06, zc, 0.22, 0.07, w + 0.2, 0, lit(fr, 1.1), { lw: 1.4 });
  obox(RXL + 0.05, y0 + h * 0.62, zc, 0.06, 0.05, w, 0, fr, { lw: 1.1 }); obox(RXL + 0.05, y0, zc, 0.06, h, 0.05, 0, fr, { lw: 1.1 });
  // gold leaf lettering, reversed (we read it from inside)
  plaque(surfL(RXL, y0 + h * 0.8, zc, w, h * 0.34), w, h * 0.34, lw => { ctx.save(); ctx.translate(50, 50); ctx.scale(-1, 1); ctx.fillStyle = 'rgba(235,196,92,0.92)'; TX('E. HALE', 0, -14, 74, 46, '700 #px Georgia, serif'); TX('CLOCKS & WATCHES', 0, 26, 78, 24, '600 #px Georgia, serif'); ctx.restore(); });
  // closing notice
  plaque(surfL(RXL, y0 + 0.62, zc + 0.75, 0.46, 0.34), 0.46, 0.34, lw => { ctx.save(); ctx.translate(50, 50); ctx.scale(-1, 1); ctx.translate(-50, -50); ctx.fillStyle = '#f0e8d0'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#6a5a40'; ctx.lineWidth = lw * 1.4; ctx.strokeRect(2, 2, 96, 96); ctx.fillStyle = '#a02020'; TX('CLOSING', 50, 34, 78, 26, '700 #px Georgia, serif'); TX('TODAY', 50, 66, 62, 26, '700 #px Georgia, serif'); ctx.restore(); });
  // light shaft from the window across the floor
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const a = proj([RXL, y0 + 0.4, zc]); if (a) { const g = ctx.createRadialGradient(a[0], a[1], 0, a[0], a[1], 2.2 * CAM.F / a[2]); g.addColorStop(0, 'rgba(140,165,200,0.22)'); g.addColorStop(1, 'rgba(140,165,200,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore();
}
function doorL(t, open, past, sign) { // left wall door at z = 0.85; open = 0..1 swings inward
  const zc = 0.9, w = 1.0, h = 2.25, hz = zc + w / 2, ang = open * 1.25;
  // doorway: grey daylight + rain
  plaque(surfL(RXL, h / 2, zc, w, h), w, h, streetPane(t, 8));
  const dcol = [60, 82, 66], ex = hz - Math.cos(ang) * w, ez = RXL + Math.sin(ang) * w + 0.04;
  const lf = [[RXL + 0.04, 0, hz], [ez, 0, ex], [ez, h, ex], [RXL + 0.04, h, hz]];
  const n = [Math.sin(ang + 0.0) * 0 + Math.cos(ang), 0, -Math.sin(ang)]; // roughly facing +x → +z as it opens
  faceDraw([[RXL + 0.04, 0, hz], [RXL + 0.04 + Math.sin(ang) * w, 0, hz - Math.cos(ang) * w], [RXL + 0.04 + Math.sin(ang) * w, h, hz - Math.cos(ang) * w], [RXL + 0.04, h, hz]], [Math.cos(ang), 0, Math.sin(ang)], dcol, { both: true, lw: 1.8, tex: 'plankv', dim: [w, h] });
  // frame
  for (const dz of [-w / 2 - 0.05, w / 2 + 0.05]) obox(RXL + 0.07, 0, zc + dz, 0.14, h + 0.1, 0.1, 0, [50, 38, 28], { lw: 1.4 }); obox(RXL + 0.07, h, zc, 0.14, 0.12, w + 0.2, 0, [50, 38, 28], { lw: 1.4 });
  if (open < 0.05) { plaque(surfL(RXL, 1.65, zc, 0.6, 0.7), 0.6, 0.7, lw => { ctx.fillStyle = 'rgba(160,180,196,0.5)'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = 'rgba(20,20,20,.8)'; ctx.lineWidth = lw * 2; ctx.strokeRect(0, 0, 100, 100); }); }
  { const sg = sign || 0, k = Math.cos(sg * PI0), lab = sg < 0.5 ? 'OPEN' : 'CLOSED', col = sg < 0.5 ? '#3a7a4a' : '#a02a20'; if (open < 0.05 && Math.abs(k) > 0.05) plaque((u, v) => [RXL + 0.06, 1.25 + (v - 0.5) * 0.2, zc + 0.15 - (u - 0.5) * 0.3 * k], 0.3 * Math.abs(k), 0.2, lw => { ctx.fillStyle = col; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#f0e8d0'; ctx.lineWidth = lw * 2; ctx.strokeRect(5, 5, 90, 90); ctx.save(); ctx.translate(50, 50); ctx.scale(k < 0 ? -1 : 1, 1); ctx.fillStyle = '#fff6dc'; TX(lab, 0, 0, 74, 50, '700 #px Georgia, serif'); ctx.restore(); }); }
  // bell above the door on a spring
  const bp = [RXL + 0.25, h + 0.12, hz - 0.25]; cyl(bp[0], bp[1] - 0.09, bp[2], 0.06, 0.09, [196, 156, 60], 10, { r1: 0.03 }); const sw = open > 0.05 ? Math.sin(t * 22) * 0.02 * Math.min(1, open * 5) : 0; obox(bp[0] + sw, bp[1] - 0.02, bp[2], 0.012, 0.1, 0.012, 0, [60, 60, 60], { lw: 1 });
}
function shopFloor(o) {
  const x0 = RXL, x1 = RXR, z0 = BZ, z1 = 7;
  for (let i = 0; i < 6; i++) { const a = z0 + (z1 - z0) * i / 6, b = z0 + (z1 - z0) * (i + 1) / 6; faceDraw([[x0, 0, a], [x1, 0, a], [x1, 0, b], [x0, 0, b]], [0, 1, 0], o.past ? [96, 66, 42] : [104, 72, 46], { noink: true, tex: 'plank', seed: 11 + i, dim: [x1 - x0, b - a] }); }
  // rug under the customer side
  faceDraw([[-2.2, 0.005, -2.6], [2.0, 0.005, -2.6], [2.0, 0.005, 1.6], [-2.2, 0.005, 1.6]], [0, 1, 0], [112, 40, 38], { noink: false, lw: 1.6 });
  faceDraw([[-2.0, 0.008, -2.4], [1.8, 0.008, -2.4], [1.8, 0.008, 1.4], [-2.0, 0.008, 1.4]], [0, 1, 0], [150, 96, 52], { noink: true, alpha: 0.5 });
  faceDraw([[-1.8, 0.01, -2.2], [1.6, 0.01, -2.2], [1.6, 0.01, 1.2], [-1.8, 0.01, 1.2]], [0, 1, 0], [96, 34, 36], { noink: true, alpha: 0.85, tex: 'stone', seed: 4, dim: [3.4, 3.4] });
}
function ceilingBlock(t, o) {
  faceDraw([[RXL, CEIL, BZ], [RXR, CEIL, BZ], [RXR, CEIL, 7], [RXL, CEIL, 7]], [0, -1, 0], [74, 62, 52], { noink: true, both: true, tex: 'plaster', seed: 5, dim: [8.4, 10] });
  for (let i = 0; i < 4; i++) obox(0, CEIL - 0.2, -2.2 + i * 2.2, 8.4, 0.2, 0.22, 0, [62, 44, 30], { lw: 1.3 });
  // pendant lamps
  for (const [x, z] of [[0, -1.4], [-2.4, -2.6], [2.2, 0.5]]) { obox(x, CEIL - 0.9, z, 0.014, 0.7, 0.014, 0, [30, 30, 30], { lw: 1 }); cone2(x, CEIL - 1.1, z, 0.26, 0.2, [38, 80, 62]); drawGlow([x, CEIL - 1.12, z], 1.6, [255, 196, 118], 0.55); drawGlow([x, CEIL - 1.1, z], 0.45, [255, 232, 190], 0.65); }
}
function dustMotes(t, cx, cy, cz, n) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = cx + (hsh(i) - 0.5) * 5 + Math.sin(t * 0.3 + i) * 0.2, y = 0.4 + (hsh(i + 9) * 2.8 + t * 0.05 * (0.4 + hsh(i + 3))) % 3, z = cz + (hsh(i + 5) - 0.5) * 4, sp = proj([x, y, z]); if (!sp) continue; const r = (0.007 + 0.013 * hsh(i + 7)) * CAM.F / sp[2]; ctx.fillStyle = `rgba(255,225,170,${0.1 + 0.25 * hsh(i + 2)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], Math.max(0.8, r), 0, 7); ctx.fill(); } ctx.restore(); }
// props that sit on the counter (placed by shot code): the watch lying open, the case
function watchOnPad(t, o) { // the pocket watch standing on the counter: face side, or flipped open to the movement and its engraving
  const p = o.pos || [0, 1.2, -1.3], R = o.r || 0.08, open = o.open || 0, k = Math.cos(open * Math.PI), W2 = R * 2.3;
  // a small brass stand and the chain
  obox(p[0], p[1] - R - 0.05, p[2] - 0.02, 0.07, 0.012, 0.06, 0, [190, 150, 70], { lw: 0.8 }); obox(p[0], p[1] - R - 0.04, p[2] - 0.03, 0.012, 0.05, 0.012, 0, [190, 150, 70], { lw: 0.8 });
  ctx.save(); const a = proj([p[0], p[1] - R, p[2]]), b = proj([p[0] + 0.2, p[1] - R - 0.0, p[2] + 0.12]); if (a && b) { ctx.strokeStyle = '#c9a44a'; ctx.lineWidth = Math.max(1.5, 0.012 * CAM.F / a[2]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 0.04 * CAM.F / a[2], b[0], b[1]); ctx.stroke(); } ctx.restore();
  plaque(surfB(p[0], p[1], p[2], W2, W2), W2, W2, lw => {
    ctx.save(); ctx.translate(50, 50); ctx.scale(Math.max(0.04, Math.abs(k)) * 1.18, 1.18); ctx.translate(-50, -50);
    if (k >= 0) { faceFn({ m: o.m, s: o.s, frame: [200, 166, 70], face: [250, 246, 232], num: 'roman', t })(lw / 1.18); ctx.fillStyle = '#d8b24c'; ctx.beginPath(); ctx.arc(50, 4, 5, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = lw; ctx.stroke(); ctx.beginPath(); ctx.arc(50, -3, 5.5, 3.14, 6.28); ctx.stroke(); }
    else { // the open back: brass movement plate with jewels, wheels, and the maker's mark engraved in the lid
      ctx.fillStyle = '#c8a24a'; ctx.beginPath(); ctx.arc(50, 50, 49.5, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = lw * 2; ctx.stroke();
      const g = ctx.createRadialGradient(38, 34, 4, 50, 50, 50); g.addColorStop(0, '#f3dc8e'); g.addColorStop(0.55, '#c8a24a'); g.addColorStop(1, '#8a6a28'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(50, 50, 46, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(80,50,10,.5)'; ctx.lineWidth = lw * 0.9; for (let r = 40; r > 8; r -= 7) { ctx.beginPath(); ctx.arc(50, 50, r, 0, 7); ctx.stroke(); }
      ctx.save(); ctx.translate(50, 50); ctx.scale(-1, 1); ctx.translate(-50, -50);
      ctx.fillStyle = 'rgba(70,40,8,.92)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const L = o.eng || [0, 0, 0, 0];
      ctx.save(); ctx.translate(100, 0); ctx.scale(-1, 1);
      ctx.globalAlpha = L[0]; ctx.font = 'italic 700 9px Georgia, serif'; ctx.fillText('Made', 36, 36); ctx.globalAlpha = L[1]; ctx.fillText('by', 54, 36); ctx.globalAlpha = L[2]; ctx.font = 'italic 700 13px Georgia, serif'; ctx.fillText('Edmund', 50, 52); ctx.globalAlpha = L[3]; ctx.fillText('Hale', 50, 66);
      ctx.globalAlpha = Math.min(1, L[0] * 2) * 0.8; ctx.strokeStyle = 'rgba(70,40,8,.8)'; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(24, 76); ctx.quadraticCurveTo(50, 82, 76, 76); ctx.stroke(); ctx.restore();
      ctx.restore(); }
    ctx.restore(); });
}
function shop(t, o = {}) {
  shopLights(o);
  ctx.fillStyle = '#120d0a'; ctx.fillRect(0, 0, W, H);
  shopFloor(o); ceilingBlock(t, o);
  const paper = o.past ? [84, 70, 56] : [38, 62, 56], wain = o.past ? [62, 40, 26] : [58, 38, 26];
  wallPaper([RXL, BZ], [RXR, BZ], [0, 0, 1], { paper, wain, seed: 20 }); wallPaper([RXL, 7], [RXL, BZ], [1, 0, 0], { paper, wain, seed: 24 }); wallPaper([RXR, BZ], [RXR, 7], [-1, 0, 0], { paper, wain, seed: 28 });
  stripes([RXL, BZ], [RXR, BZ], [0, 0, 1], lit(paper, 1.18), 0.28); stripes([RXL, 7], [RXL, BZ], [1, 0, 0], lit(paper, 1.18), 0.28); stripes([RXR, BZ], [RXR, 7], [-1, 0, 0], lit(paper, 1.18), 0.28);
  aoStrip([RXL, 0, BZ], [RXR, 0, BZ], [0, 1, 0], 0.6, 0.45); aoStrip([RXL, 0, 7], [RXL, 0, BZ], [0, 1, 0], 0.6, 0.4); aoStrip([RXR, 0, BZ], [RXR, 0, 7], [0, 1, 0], 0.6, 0.4);
  // far-to-near items
  const items = [];
  const push = (d, f) => items.push({ d, f });
  push(distTo([0, 2, BZ]), () => { for (const c of WALLCLOCKS) clockAt(c, t, c.sd === 1); });
  push(distTo([0, 2, BZ + 0.1]), () => { shelfUnit(-3.1, 1.2, BZ + 0.14, 1.5, 0, 31); shelfUnit(-3.1, 2.1, BZ + 0.14, 1.5, 0, 37); });
  push(distTo([-3.5, 1, BZ + 0.2]), () => grandfather(-3.5, BZ + 0.2, t, 5));
  push(distTo([3.6, 1, BZ + 0.2]) + 0.1, () => grandfather(3.6, BZ + 0.2, t, 9, 0.6));
  push(distTo([-4.1, 1.4, 2]), () => { // left wall extras: regulator + cuckoo
    plaque(surfL(RXL, 2.3, -0.4, 0.5, 1.4), 0.5, 1.4, regulatorFn({ m: 410, s: Math.floor(t % 60), t, per: 1.0, frame: [96, 60, 34], face: [240, 232, 210], num: 'roman' }));
    plaque(surfL(RXL, 2.7, 2.3, 0.62, 0.62), 0.62, 0.62, cuckooFn({ m: 100, s: Math.floor(t % 60), t, face: [240, 230, 200], frame: [80, 50, 30] })); });
  push(distTo([4.1, 1.5, -1]), () => { // right wall: tall display of watches + two regulators + clock
    plaque(surfR(RXR, 2.35, -0.4, 0.5, 1.4), 0.5, 1.4, regulatorFn({ m: 530, s: Math.floor(t % 60), t, per: 1.0, ph: 1.7, frame: [70, 46, 32], face: [236, 226, 196], num: 'arab' }));
    plaque(surfR(RXR, 2.4, 1.3, 0.62, 0.62), 0.62, 0.62, faceFn({ m: 640 + t / 60, s: Math.floor(t % 60), frame: [140, 104, 56], face: [232, 224, 198], num: 'roman', t }));
    plaque(surfR(RXR, 2.25, 2.4, 0.5, 0.5), 0.5, 0.5, faceFn({ m: 90 + t / 60, s: Math.floor((t + 5) % 60), frame: [40, 40, 44], face: [30, 28, 32], dark: true, num: 'arab', t })); });
  push(distTo([-4.1, 1.8, -1.7]), () => windowL(t, o));
  push(distTo([-4.1, 1.1, 0.9]) + 0.05, () => doorL(t, o.door || 0, o.past, o.sign || 0));
  push(distTo([2.3, 0.9, -2.6]), () => benchBlock(t, o));
  push(distTo([1.0, 0.4, -2.5]), () => chairAt(1.0, -2.5, 0.95));
  if (o.past) push(distTo([-0.85, 0.4, -1.3]), () => chairAt(-0.85, -1.3, Math.PI / 2 - 0.72, [88, 70, 56]));
  push(distTo([0, 1, -1.3]), () => counterBlock(t, o));
  if (o.watch) push(distTo([0, 1.1, -1.5]) - 0.2, () => watchOnPad(t, o.watch));
  items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
  dustMotes(t, 0, 1.5, -1.5, 46);
}
// ---------- Alder Street in the rain (exterior): the shop front, neighbours, puddles ----------
const STREETLIGHTS = () => { LIGHTS = [{ p: [-12, 30, 20], c: [150, 165, 190], k: 0.5, r: 120 }, { p: [1.2, 2.2, -1.5], c: [255, 206, 140], k: 0.8, r: 5 }, { p: [-3.4, 3.4, 0.4], c: [255, 214, 160], k: 0.55, r: 6 }]; AMB = [0.36, 0.39, 0.46]; FOGC = [92, 102, 116]; FOG0 = 12; FOG1 = 60; };
function shopFront(t, o) {
  const x0 = -2.4, x1 = 2.6, ez = BZ; // the shop's facade
  const g = [34, 62, 52];
  obox((x0 + x1) / 2, 0, ez - 3, x1 - x0, 5.8, 6, 0, [80, 110, 90], { lw: 1.4 });
  // facade pieces
  faceDraw([[x0, 0, ez + 0.01], [x1, 0, ez + 0.01], [x1, 0.55, ez + 0.01], [x0, 0.55, ez + 0.01]], [0, 0, 1], lit(g, 0.8), { noink: true, tex: 'plankv', seed: 50, dim: [5, 0.55] });
  faceDraw([[x0, 3.15, ez + 0.01], [x1, 3.15, ez + 0.01], [x1, 4.3, ez + 0.01], [x0, 4.3, ez + 0.01]], [0, 0, 1], lit(g, 0.7), { noink: true });
  // sign board
  plaque(surfB((x0 + x1) / 2, 3.72, ez + 0.01, x1 - x0, 1.0), x1 - x0, 1.0, lw => { ctx.fillStyle = '#1e3a30'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#d4b060'; ctx.lineWidth = lw * 2; ctx.strokeRect(3, 8, 94, 84); ctx.fillStyle = '#e6c46a'; TX('E. HALE', 50, 33, 40, 40, '700 #px Georgia, serif'); TX('CLOCKMAKER  ·  WATCHES  ·  REPAIRS', 50, 62, 84, 17, '600 #px Georgia, serif'); TX('— EST. 1961 —', 50, 80, 36, 12, '500 #px Georgia, serif'); });
  // pilasters
  for (const x of [x0, x1]) obox(x, 0, ez + 0.1, 0.22, 4.3, 0.22, 0, lit(g, 0.9), { lw: 1.4 }); obox((x0 + x1) / 2, 4.3, ez + 0.1, x1 - x0 + 0.5, 0.2, 0.3, 0, lit(g, 0.8), { lw: 1.4 });
  // display window
  const wx = -0.75, ww = 2.7, wy0 = 0.55, wh = 2.45;
  plaque(surfB(wx, wy0 + wh / 2, ez + 0.01, ww, wh), ww, wh, lw => { ctx.fillStyle = '#20150e'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = 'rgba(255,196,120,0.30)'; ctx.fillRect(0, 0, 100, 100); // warm interior glow
    for (let r = 0; r < 3; r++) { ctx.fillStyle = '#5a3a1e'; ctx.fillRect(2, 30 + r * 24, 96, 2.5); }
  });
  for (let i = 0; i < 9; i++) { const rx = wx - ww / 2 + 0.3 + (i % 3) * 0.9, ry = 0.95 + Math.floor(i / 3) * 0.7, R = 0.2 + 0.05 * hsh(i); plaque(surfB(rx, ry + R, ez + 0.05, R * 2, R * 2), R * 2, R * 2, faceFn({ m: i * 77 + 30, s: i * 7, frame: FRAMES[i % 6], face: FACES[i % 2], num: i % 2 ? 'arab' : 'roman', t })); }
  ctx.save(); ctx.fillStyle = 'rgba(255,196,120,0.16)'; ctx.globalCompositeOperation = 'lighter'; const wp = proj([wx, 1.7, ez + 0.2]); if (wp) { const gr = ctx.createRadialGradient(wp[0], wp[1], 0, wp[0], wp[1], 2.4 * CAM.F / wp[2]); gr.addColorStop(0, 'rgba(255,190,110,0.35)'); gr.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); } ctx.restore();
  for (const dx of [-ww / 2, ww / 2]) obox(wx + dx, wy0, ez + 0.03, 0.08, wh, 0.08, 0, lit(g, 0.85), { lw: 1.2 }); obox(wx, wy0 + wh, ez + 0.03, ww + 0.1, 0.08, 0.08, 0, lit(g, 0.85), { lw: 1.2 }); obox(wx, wy0 - 0.04, ez + 0.08, ww + 0.2, 0.06, 0.18, 0, lit(g, 1.1), { lw: 1.2 });
  // the door at x = 1.65 (swings open by o.door)
  const dx = 1.65, dw = 0.95, dh = 2.45; faceDraw([[dx - dw / 2, 0, ez + 0.02], [dx + dw / 2, 0, ez + 0.02], [dx + dw / 2, dh, ez + 0.02], [dx - dw / 2, dh, ez + 0.02]], [0, 0, 1], [30, 22, 16], { noink: true });
  const open = o.door || 0, ang = open * 1.3, hx = dx - dw / 2;
  faceDraw([[hx, 0, ez + 0.03], [hx + Math.cos(ang) * dw, 0, ez + 0.03 + Math.sin(ang) * dw], [hx + Math.cos(ang) * dw, dh, ez + 0.03 + Math.sin(ang) * dw], [hx, dh, ez + 0.03]], [Math.sin(ang), 0, Math.cos(ang)], [64, 96, 78], { both: true, lw: 1.8, tex: 'plankv', dim: [dw, dh] });
  if (open < 0.05) { plaque(surfB(dx, 1.75, ez + 0.04, 0.6, 0.8), 0.6, 0.8, lw => { ctx.fillStyle = 'rgba(255,200,130,0.55)'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#1a120c'; ctx.lineWidth = lw * 2.4; ctx.strokeRect(0, 0, 100, 100); });
    plaque(surfB(dx + 0.12, 1.05, ez + 0.04, 0.3, 0.22), 0.3, 0.22, lw => { ctx.fillStyle = '#f0e8d0'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#6a5a40'; ctx.lineWidth = lw * 1.4; ctx.strokeRect(2, 2, 96, 96); ctx.fillStyle = '#a02020'; TX('CLOSED', 50, 32, 76, 28, '700 #px Georgia, serif'); TX('SOON', 50, 68, 56, 28, '700 #px Georgia, serif'); });
    cyl(dx + 0.34, 1.0, ez + 0.06, 0.025, 0.05, [210, 170, 70], 8, {}); }
  // a closing-down banner in the window
  plaque(surfB(wx, 2.65, ez + 0.06, 2.0, 0.34), 2.0, 0.34, lw => { ctx.fillStyle = '#d83a2c'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = '#fff4d8'; TX('LAST DAY  ·  EVERYTHING MUST GO', 50, 52, 88, 62, '700 #px Georgia, serif'); });
}
function neighbourFacade(x0, x1, col, seed, shut) {
  const ez = BZ; obox((x0 + x1) / 2, 0, ez - 3, x1 - x0, 6.4, 6, 0, col, { tex: 'brick', seed, lw: 1.5, dim: [x1 - x0, 6.4] });
  const n = Math.max(1, Math.round((x1 - x0) / 2.4)); for (let i = 0; i < n; i++) { const cx = x0 + (i + 0.5) * (x1 - x0) / n; plaque(surfB(cx, 4.6, ez, 0.9, 1.3), 0.9, 1.3, lw => { ctx.fillStyle = hsh(i + seed) > 0.5 ? '#e0b070' : '#1c2230'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#e4dccc'; ctx.lineWidth = lw * 3; ctx.strokeRect(0, 0, 100, 100); ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, 100); ctx.moveTo(0, 50); ctx.lineTo(100, 50); ctx.stroke(); }); }
  if (shut) { faceDraw([[x0 + 0.3, 0.1, ez + 0.02], [x1 - 0.3, 0.1, ez + 0.02], [x1 - 0.3, 3.0, ez + 0.02], [x0 + 0.3, 3.0, ez + 0.02]], [0, 0, 1], [96, 100, 104], { noink: false, lw: 1.2, tex: 'plankv', dim: [x1 - x0, 2.9], seed: seed + 3 }); }
  else { plaque(surfB((x0 + x1) / 2, 1.5, ez, (x1 - x0) - 0.6, 2.4), (x1 - x0) - 0.6, 2.4, lw => { ctx.fillStyle = '#2a2c34'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = 'rgba(255,214,150,0.35)'; ctx.fillRect(0, 0, 100, 100); }); }
}
function street(t, o = {}) {
  STREETLIGHTS(); const hy = (() => { const hz = farProj([CAM.f[0], 0, CAM.f[2]].map((v, i, a) => v / (Math.hypot(a[0], a[2]) || 1))); return hz ? hz[1] : (CAM.f[1] > 0 ? -2000 : H + 2000); })();
  const top = Math.max(0, Math.min(hy + 4, H)), g = ctx.createLinearGradient(0, Math.min(0, hy - 1600), 0, hy); g.addColorStop(0, '#56606c'); g.addColorStop(0.6, '#8a949e'); g.addColorStop(1, '#b4bcc2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top);
  ctx.fillStyle = '#3a4048'; ctx.fillRect(0, Math.max(0, Math.min(H, hy)), W, H);
  // ground: pavement + road, wet
  const xs = []; for (let x = -40; x < 40; x += 4) xs.push(x); xs.push(40);
  for (let i = 0; i + 1 < xs.length; i++) { const a = xs[i], b = xs[i + 1];
    faceDraw([[a, 0, BZ + 0.01], [b, 0, BZ + 0.01], [b, 0, -0.4], [a, 0, -0.4]], [0, 1, 0], [96, 98, 100], { noink: true, tex: 'flag', seed: i, dim: [b - a, 2.8] });
    faceDraw([[a, 0, -0.4], [b, 0, -0.4], [b, 0, 40], [a, 0, 40]], [0, 1, 0], [62, 64, 70], { noink: true, tex: 'stone', seed: i + 30, dim: [b - a, 40.4] }); }
  obox(0, 0, -0.4, 80, 0.12, 0.2, 0, [140, 140, 138], { lw: 1.1 });
  // neighbours
  neighbourFacade(-14, -8, [124, 86, 70], 1, true); neighbourFacade(-8, -2.4, [140, 110, 84], 2, false); neighbourFacade(2.6, 9, [110, 80, 70], 3, true); neighbourFacade(9, 16, [132, 100, 80], 4, false); neighbourFacade(-24, -14, [120, 90, 78], 5, true); neighbourFacade(16, 26, [126, 94, 76], 6, true);
  shopFront(t, o);
  // street lamp (electric) at the curb and a post box
  cyl(-3.4, 0, 0.1, 0.06, 3.3, [50, 54, 60], 10, {}); obox(-3.4, 3.3, 0.1, 0.5, 0.06, 0.1, 0, [50, 54, 60], { lw: 1 }); cone2(-3.15, 3.28, 0.1, 0.16, 0.12, [60, 64, 70]); drawGlow([-3.15, 3.2, 0.1], 1.4, [255, 220, 170], 0.45);
  // puddles
  for (let i = 0; i < 7; i++) { const px = -6 + i * 2.1 + hsh(i) * 0.8, pz = 0.9 + hsh(i + 4) * 3.2, pr = 0.5 + hsh(i + 9) * 0.5; ctx.save(); ctx.globalAlpha = 0.5; floorDisc(px, 0.01, pz, pr, [150, 160, 172], 16); ctx.restore(); const sp = proj([px, 0.01, pz]); if (sp) { for (let k = 0; k < 2; k++) { const ph = (t * 0.8 + hsh(i + k * 3)) % 1, rr = ph * pr * 0.9 * CAM.F / sp[2]; ctx.strokeStyle = `rgba(230,236,244,${0.5 * (1 - ph)})`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(sp[0], sp[1], rr, rr * 0.35, 0, 0, 7); ctx.stroke(); } } }
}
function rain(t, k) { if (k <= 0.01) return; ctx.save(); ctx.strokeStyle = 'rgba(220,230,240,0.5)'; for (let i = 0; i < 260; i++) { const lay = i % 3, sp = 1500 + 900 * lay, len = 40 + 26 * lay, x = ((hsh(i * 1.7) * (W + 400) - t * 80) % (W + 400)) - 100, y = (hsh(i * 2.9) * (H + 200) + t * sp) % (H + 200) - 100; ctx.globalAlpha = k * (0.22 + 0.12 * lay); ctx.lineWidth = 1.2 + lay * 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * 0.11, y + len); ctx.stroke(); } ctx.restore(); }
// ---------- three small rooms: office, kitchen, hospital corridor (the montage) ----------
function roomShell(o) { // a stage: floor, back wall z=-3.2, side walls x=±3 — camera sits at +z
  const ox = o.w || 3.2; ctx.fillStyle = '#0c0a09'; ctx.fillRect(0, 0, W, H);
  faceDraw([[-ox, 0, BZ], [ox, 0, BZ], [ox, 0, 6], [-ox, 0, 6]], [0, 1, 0], o.floor, { noink: true, tex: o.ftex || 'plank', seed: o.seed || 3, dim: [ox * 2, 9.2] });
  faceDraw([[-ox, 0, BZ], [ox, 0, BZ], [ox, 3.2, BZ], [-ox, 3.2, BZ]], [0, 0, 1], o.wall, { noink: true, tex: 'plaster', seed: 9, dim: [ox * 2, 3.2] });
  if (o.dado) faceDraw([[-ox, 0, BZ + 0.01], [ox, 0, BZ + 0.01], [ox, 1.1, BZ + 0.01], [-ox, 1.1, BZ + 0.01]], [0, 0, 1], o.dado, { noink: true, tex: o.dtex, seed: 12, dim: [ox * 2, 1.1] });
  for (const sg of [-1, 1]) { const x = sg * ox; faceDraw([[x, 0, BZ], [x, 0, 6], [x, 3.2, 6], [x, 3.2, BZ]], [-sg, 0, 0], lit(o.wall, 0.82), { noink: true, tex: 'plaster', seed: 14 + sg, dim: [9.2, 3.2] }); if (o.dado) faceDraw([[x, 0, BZ], [x, 0, 6], [x, 1.1, 6], [x, 1.1, BZ]], [-sg, 0, 0], lit(o.dado, 0.85), { noink: true, tex: o.dtex, dim: [9.2, 1.1], seed: 19 }); }
  faceDraw([[-ox, 3.2, BZ], [ox, 3.2, BZ], [ox, 3.2, 6], [-ox, 3.2, 6]], [0, -1, 0], [196, 190, 178], { noink: true, both: true });
  aoStrip([-ox, 0, BZ], [ox, 0, BZ], [0, 1, 0], 0.5, 0.4);
}
function officeRoom(t, o) {
  LIGHTS = [{ p: [0, 3.0, -1], c: [255, 240, 200], k: 1.2, r: 7 }, { p: [-1.6, 1.5, -2.4], c: [255, 210, 140], k: 0.9, r: 3 }, { p: [-3, 2, -1], c: [170, 190, 215], k: 0.6, r: 7 }]; AMB = [0.27, 0.28, 0.27]; FOGC = [44, 48, 46]; FOG0 = 10; FOG1 = 40;
  roomShell({ floor: [98, 90, 78], ftex: 'plank', wall: [126, 148, 128], dado: [60, 86, 70], dtex: 'plankv' });
  // window with blinds + city, filing cabinets, calendar, clock
  plaque(surfB(1.8, 1.9, BZ, 1.5, 1.6), 1.5, 1.6, lw => { const g = ctx.createLinearGradient(0, 0, 0, 100); g.addColorStop(0, '#9ab4c8'); g.addColorStop(1, '#d6dde0'); ctx.fillStyle = g; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = '#6a7a88'; for (let i = 0; i < 6; i++) ctx.fillRect(i * 17, 40 + hsh(i) * 20, 15, 70); ctx.fillStyle = 'rgba(232,226,200,0.95)'; for (let i = 0; i < 12; i++) ctx.fillRect(0, i * 4.5, 100, 2.6); ctx.strokeStyle = '#e8e2d0'; ctx.lineWidth = lw * 3.4; ctx.strokeRect(0, 0, 100, 100); });
  plaque(surfB(-1.9, 1.9, BZ, 0.6, 0.62), 0.6, 0.62, faceFn({ m: 3 * 60 + 16 + (o.t317 || 0), s: 0, frame: [40, 40, 44], face: [236, 232, 214], num: 'arab', t }));
  plaque(surfB(-0.7, 1.9, BZ, 0.45, 0.6), 0.45, 0.6, lw => { ctx.fillStyle = '#f4f0e0'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = '#b02820'; ctx.fillRect(0, 0, 100, 20); ctx.fillStyle = '#222'; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) ctx.fillRect(8 + c * 14, 28 + r * 17, 9, 9); ctx.strokeStyle = '#444'; ctx.lineWidth = lw; ctx.strokeRect(0, 0, 100, 100); });
  for (const x of [-2.7, -2.25]) { obox(x, 0, BZ + 0.3, 0.42, 1.3, 0.5, 0, [118, 124, 128], { lw: 1.5 }); for (let r = 0; r < 3; r++) plaque(surfB(x, 0.25 + r * 0.4, BZ + 0.55, 0.36, 0.3), 0.36, 0.3, lw => { ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = lw * 1.4; ctx.strokeRect(2, 2, 96, 96); ctx.fillStyle = '#c8c8cc'; ctx.fillRect(35, 40, 30, 14); }); }
  // desk + typewriter-ish papers + lamp
  obox(0.2, 0.72, -1.7, 2.2, 0.07, 0.95, 0, [102, 68, 40], { lw: 1.6, tex: 'plank' }); for (const sx of [-1, 1]) obox(0.2 + sx * 1.0, 0, -1.7, 0.1, 0.72, 0.85, 0, [78, 52, 32], { lw: 1.4 }); obox(0.2, 0.3, -2.1, 2.0, 0.42, 0.05, 0, [78, 52, 32], { lw: 1.2 });
  for (let i = 0; i < 6; i++) obox(-0.5 + i * 0.07, 0.79, -1.85 + 0.04 * hsh(i), 0.3, 0.012 + 0.004 * i, 0.22, 0.3 * (hsh(i) - 0.5), [236, 230, 210], { lw: 0.8 });
  obox(0.9, 0.79, -1.8, 0.4, 0.02, 0.28, 0.2, [236, 230, 210], { lw: 0.8 }); cyl(1.45, 0.79, -1.95, 0.07, 0.03, [44, 70, 56], 12, {}); obox(1.45, 0.82, -1.95, 0.025, 0.3, 0.025, 0, [60, 70, 66], { lw: 1 }); cone2(1.38, 1.1, -1.95, 0.1, 0.1, [44, 70, 56]); drawGlow([1.38, 1.05, -1.95], 0.9, [255, 214, 150], 0.5);
  obox(-0.9, 0.79, -1.8, 0.16, 0.12, 0.12, 0, [40, 40, 44], { lw: 1 }); obox(-0.7, 0.79, -1.5, 0.06, 0.05, 0.06, 0, [30, 30, 30], { lw: 1 });
  // chair at the desk (Ruth sits on it): seat y .48
  obox(0.2, 0.46, -2.5, 0.5, 0.06, 0.5, 0, [100, 56, 44], { lw: 1.4 }); obox(0.2, 0.52, -2.77, 0.5, 0.5, 0.05, 0, [100, 56, 44], { lw: 1.4 }); for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) obox(0.2 + dx, 0, -2.5 + dz, 0.05, 0.46, 0.05, 0, [70, 44, 32], { lw: 1 });
  dustMotes(t, 0, 1.5, -1.5, 36);
}
function kitchenRoom(t, o) {
  LIGHTS = [{ p: [0, 3.0, -1.2], c: [255, 214, 150], k: 1.3, r: 6 }, { p: [-1.6, 1.6, -2.6], c: [255, 170, 90], k: 0.8, r: 3 }, { p: [2.6, 2.0, -1], c: [255, 232, 190], k: 0.5, r: 6 }]; AMB = [0.26, 0.23, 0.2]; FOGC = [50, 42, 36]; FOG0 = 10; FOG1 = 40;
  roomShell({ floor: [120, 90, 66], ftex: 'flag', wall: [158, 128, 84], dado: [54, 80, 82], dtex: 'flag' });
  // tiles splashback + stove + hood
  plaque(surfB(-1.2, 1.55, BZ, 2.1, 1.0), 2.1, 1.0, lw => { ctx.fillStyle = '#e6e2d4'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = 'rgba(90,100,110,.55)'; ctx.lineWidth = lw * 0.9; for (let i = 0; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(i * 100 / 14, 0); ctx.lineTo(i * 100 / 14, 100); ctx.stroke(); } for (let j = 0; j <= 7; j++) { ctx.beginPath(); ctx.moveTo(0, j * 100 / 7); ctx.lineTo(100, j * 100 / 7); ctx.stroke(); } });
  obox(-1.2, 0, BZ + 0.38, 1.0, 0.92, 0.7, 0, [210, 206, 196], { lw: 1.8 }); obox(-1.2, 0.92, BZ + 0.38, 1.04, 0.05, 0.74, 0, [48, 48, 52], { lw: 1.6 });
  plaque(surfB(-1.2, 0.5, BZ + 0.74, 0.8, 0.5), 0.8, 0.5, lw => { ctx.fillStyle = '#16161a'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(0, 0, 100, 40); ctx.strokeStyle = '#999'; ctx.lineWidth = lw * 2; ctx.strokeRect(0, 0, 100, 100); ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(90, 14); ctx.stroke(); });
  for (const dx of [-0.25, 0.25]) { cyl(-1.2 + dx, 0.97, BZ + 0.38, 0.14, 0.02, [30, 30, 32], 14, {}); }
  cyl(-1.45, 0.97, BZ + 0.38, 0.17, 0.2, [110, 112, 120], 16, {}); cyl(-1.45, 1.17, BZ + 0.38, 0.17, 0.02, [140, 142, 150], 16, {}); // pot
  obox(-1.2, 2.2, BZ + 0.3, 1.0, 0.7, 0.55, 0, [150, 150, 156], { lw: 1.6 });
  // steam from the pot
  ctx.save(); const sp = proj([0.3, 1.08, -1.55]); if (sp) { const k = CAM.F / sp[2]; for (let i = 0; i < 6; i++) { const ph = (t * 0.45 + i / 6) % 1; ctx.fillStyle = `rgba(240,240,240,${0.24 * (1 - ph)})`; ctx.beginPath(); ctx.arc(sp[0] + Math.sin(ph * 6 + i) * 0.05 * k, sp[1] - ph * 0.7 * k, (0.05 + ph * 0.13) * k, 0, 7); ctx.fill(); } } ctx.restore();
  // hanging pans, shelf with jars, kitchen clock showing the time, table with bowl
  for (let i = 0; i < 4; i++) { cyl(0.3 + i * 0.3, 1.6, BZ + 0.2, 0.12 - i * 0.012, 0.045, [90, 90, 98], 14, {}); }
  obox(1.8, 1.8, BZ + 0.15, 1.5, 0.04, 0.26, 0, [90, 62, 40], { lw: 1.2 }); for (let i = 0; i < 5; i++) cyl(1.2 + i * 0.28, 1.84, BZ + 0.15, 0.07, 0.2, [190, 160, 90].map(v => v * (0.7 + 0.3 * hsh(i))), 10, {});
  plaque(surfB(1.7, 2.65, BZ, 0.5, 0.5), 0.5, 0.5, faceFn({ m: 3 * 60 + 16 + (o.t317 || 0), s: 0, frame: [150, 40, 34], face: [244, 238, 220], num: 'arab', t }));
  obox(0.3, 0.75, -1.5, 1.7, 0.06, 0.9, 0, [140, 98, 60], { lw: 1.6, tex: 'plank' }); for (const [dx, dz] of [[-0.75, -0.35], [0.75, -0.35], [-0.75, 0.35], [0.75, 0.35]]) obox(0.3 + dx, 0, -1.5 + dz, 0.07, 0.75, 0.07, 0, [100, 70, 44], { lw: 1.1 });
  cyl(0.3, 0.81, -1.55, 0.2, 0.24, [92, 96, 106], 16, {}); cyl(0.3, 1.05, -1.55, 0.2, 0.02, [120, 124, 134], 16, {}); cyl(0.9, 0.81, -1.4, 0.05, 0.07, [210, 200, 180], 10, {});
  dustMotes(t, 0, 1.5, -1.5, 30);
}
function hospitalRoom(t, o) {
  LIGHTS = [{ p: [0, 3.0, -0.4], c: [220, 244, 232], k: 1.5, r: 6 }, { p: [0, 3.0, -4.5], c: [220, 244, 232], k: 1.1, r: 6 }, { p: [0, 3.0, 2.8], c: [220, 244, 232], k: 1.0, r: 6 }]; AMB = [0.4, 0.46, 0.44]; FOGC = [150, 170, 165]; FOG0 = 8; FOG1 = 40;
  ctx.fillStyle = '#0c0a09'; ctx.fillRect(0, 0, W, H); const ox = 2.0, zf = -14;
  faceDraw([[-ox, 0, zf], [ox, 0, zf], [ox, 0, 8], [-ox, 0, 8]], [0, 1, 0], [176, 190, 180], { noink: true, tex: 'flag', seed: 3, dim: [4, 22] }); faceDraw([[-0.5, 0.004, zf], [0.5, 0.004, zf], [0.5, 0.004, 8], [-0.5, 0.004, 8]], [0, 1, 0], [150, 170, 160], { noink: true, alpha: 0.4 });
  faceDraw([[-ox, 3.2, zf], [ox, 3.2, zf], [ox, 3.2, 8], [-ox, 3.2, 8]], [0, -1, 0], [214, 220, 212], { noink: true, both: true });
  for (const sg of [-1, 1]) { const x = sg * ox, n = [-sg, 0, 0]; faceDraw([[x, 0, zf], [x, 0, 8], [x, 3.2, 8], [x, 3.2, zf]], n, [196, 212, 200], { noink: true, tex: 'plaster', seed: 5 + sg, dim: [22, 3.2] }); faceDraw([[x, 0, zf], [x, 0, 8], [x, 1.15, 8], [x, 1.15, zf]], n, [70, 124, 112], { noink: true, tex: 'plankv', seed: 9, dim: [22, 1.15] });
    for (let k = 0; k < 7; k++) { const z = 3 - k * 2.9; plaque(sg < 0 ? surfL(x, 1.1, z, 1.0, 2.2) : surfR(x, 1.1, z, 1.0, 2.2), 1.0, 2.2, lw => { ctx.fillStyle = '#d8d4c8'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = '#6a7a80'; ctx.fillRect(14, 9, 72, 38); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(14, 9, 72, 12); ctx.strokeStyle = '#4a4a46'; ctx.lineWidth = lw * 3; ctx.strokeRect(2, 2, 96, 96); ctx.fillStyle = '#f0f0ec'; ctx.fillRect(40, 56, 20, 10); ctx.fillStyle = '#222'; TX(String(11 + k), 50, 61, 14, 8, '700 #px Georgia'); }); }
    for (let k = 0; k < 7; k++) { const z = 1.45 - k * 2.9; faceDraw([[x, 0, z - 0.04], [x, 0, z + 0.04], [x, 3.2, z + 0.04], [x, 3.2, z - 0.04]], n, [150, 170, 160], { noink: true }); } }
  faceDraw([[-ox, 0, zf], [ox, 0, zf], [ox, 3.2, zf], [-ox, 3.2, zf]], [0, 0, 1], [216, 228, 220], { noink: true });
  // ceiling light panels + glow
  for (let k = 0; k < 6; k++) { const z = 2.8 - k * 2.6; faceDraw([[-0.4, 3.19, z - 0.3], [0.4, 3.19, z - 0.3], [0.4, 3.19, z + 0.3], [-0.4, 3.19, z + 0.3]], [0, -1, 0], [255, 255, 240], { noink: true, em: [255, 255, 235], emk: 0.95, both: true }); drawGlow([0, 3.0, z], 2.2, [220, 245, 235], 0.22); }
  // wall clock over the double doors at the end: 3:17
  plaque(surfB(0, 2.5, zf + 0.02, 0.9, 0.9), 0.9, 0.9, faceFn({ m: 3 * 60 + 16 + (o.t317 || 0), s: 0, frame: [40, 44, 46], face: [240, 238, 226], num: 'arab', t }));
  // a bench and a trolley on the left, plant on the right
  obox(-1.6, 0.42, -1.6, 0.5, 0.06, 1.8, 0, [112, 116, 120], { lw: 1.4 }); obox(-1.85, 0.42, -1.6, 0.06, 0.5, 1.8, 0, [112, 116, 120], { lw: 1.3 }); for (const dz of [-2.3, -0.9]) obox(-1.6, 0, dz, 0.4, 0.42, 0.06, 0, [90, 94, 98], { lw: 1 });
  obox(1.45, 0.65, -1.4, 0.6, 0.04, 0.9, 0, [200, 204, 206], { lw: 1.3 }); obox(1.45, 0.15, -1.4, 0.6, 0.03, 0.9, 0, [190, 194, 196], { lw: 1.1 }); for (const [dx, dz] of [[-0.27, -0.4], [0.27, -0.4], [-0.27, 0.4], [0.27, 0.4]]) obox(1.45 + dx, 0, -1.4 + dz, 0.03, 0.65, 0.03, 0, [150, 154, 158], { lw: 0.8 });
  for (let i = 0; i < 3; i++) cyl(1.45, 0.69, -1.2 - i * 0.3, 0.08, 0.1, [220, 220, 224], 8, {});
  dustMotes(t, 0, 1.5, -2, 20);
}
