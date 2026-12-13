// TABLE NINE — core: 3D camera, lighting, world (road, trees, sign, depot, sky) and the bus.
'use strict';
const W = 1080, H = 1920, NEAR = 0.15;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const rgb = (c, a = 1) => `rgba(${clamp(c[0], 0, 255) | 0},${clamp(c[1], 0, 255) | 0},${clamp(c[2], 0, 255) | 0},${a})`;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const hsh = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const INK = 'rgba(6,8,20,0.88)';

// ---------- camera ----------
let CAM;
function setCamFrom(tx, ty, tz, yawDeg, r, h, F, shake = 0, t = 0) {
  const yaw = yawDeg * Math.PI / 180;
  const C = [tx + r * Math.sin(yaw) + Math.sin(t * 1.3) * shake, h + Math.sin(t * 0.9 + 1) * shake * 0.7, tz + r * Math.cos(yaw) + Math.cos(t * 1.1) * shake];
  const L = [tx, ty, tz];
  const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const f = nrm([L[0] - C[0], L[1] - C[1], L[2] - C[2]]);
  let right = cross(f, [0, 1, 0]); if (Math.hypot(...right) < 1e-4) right = [1, 0, 0]; right = nrm(right);
  const up = cross(right, f);
  CAM = { C, f, right, up, F, tx, ty, tz, yaw, r, h };
}
function toCam(p) { const d = [p[0] - CAM.C[0], p[1] - CAM.C[1], p[2] - CAM.C[2]]; return [dot(d, CAM.right), dot(d, CAM.up), dot(d, CAM.f)]; }
function proj(p) { const c = toCam(p); if (c[2] < NEAR) return null; return [W / 2 + CAM.F * c[0] / c[2], H / 2 - CAM.F * c[1] / c[2], c[2]]; }
function polyScreen(pts) {
  const cs = pts.map(toCam), out = [];
  for (let i = 0; i < cs.length; i++) {
    const a = cs[i], b = cs[(i + 1) % cs.length], ia = a[2] > NEAR, ib = b[2] > NEAR;
    if (ia) out.push(a);
    if (ia !== ib) { const u = (NEAR - a[2]) / (b[2] - a[2]); out.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u), NEAR]); }
  }
  return out.map(c => [W / 2 + CAM.F * c[0] / c[2], H / 2 - CAM.F * c[1] / c[2]]);
}
function fillPoly(pts, col, ink, lw = 2.2) {
  const s = polyScreen(pts); if (s.length < 3) return null;
  ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath();
  if (col) { ctx.fillStyle = col; ctx.fill(); }
  if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
  return s;
}
const distTo = p => Math.hypot(p[0] - CAM.C[0], p[1] - CAM.C[1], p[2] - CAM.C[2]);

// ---------- state + lighting (warm night restaurant, neon red through the window) ----------
const ST = { t: 0, flick: 1, steam: 0, photo: 0 };
const LIGHTS = [
  { p: [-2.4, 2.0, 0], c: [255, 196, 120], k: 1.7, r: 2.4 },      // pendant over table nine
  { p: [2.2, 2.2, 2.0], c: [255, 190, 120], k: 0.55, r: 2.3 },
  { p: [2.2, 2.2, -3.0], c: [255, 190, 120], k: 0.5, r: 2.3 },
  { p: [-4.0, 1.7, 0], c: [255, 70, 96], k: 1.0, r: 2.6, f: 1 },   // neon sign
  { p: [2.5, 2.3, 8.2], c: [255, 238, 200], k: 1.3, r: 3.2 },      // kitchen
  { p: [0.5, 3.0, 1.0], c: [255, 200, 150], k: 0.4, r: 8 },
];
const FOGC = [14, 10, 20];
function shade(base, n, cen) {
  let r = base[0] * 0.15, g = base[1] * 0.16, b = base[2] * 0.22;
  for (const L of LIGHTS) {
    const dx = L.p[0] - cen[0], dy = L.p[1] - cen[1], dz = L.p[2] - cen[2], d = Math.hypot(dx, dy, dz) + 1e-6;
    const lam = Math.max(0, (n[0] * dx + n[1] * dy + n[2] * dz) / d) * 0.8 + 0.2;
    const w = L.k * (L.f ? ST.flick : 1) * lam / (1 + (d / L.r) ** 2);
    r += base[0] * L.c[0] / 255 * w; g += base[1] * L.c[1] / 255 * w; b += base[2] * L.c[2] / 255 * w;
  }
  return mixc([r, g, b], FOGC, clamp((distTo(cen) - 6) / 60, 0, 0.6));
}
function lightAt(p) { let s = 0; for (const L of LIGHTS) { const d = Math.hypot(L.p[0] - p[0], L.p[1] - p[1], L.p[2] - p[2]); s += L.k / (1 + (d / L.r) ** 2); } return clamp(0.35 + s * 0.5, 0.35, 1); }
const glow = document.createElement('canvas'); glow.width = glow.height = 128;
{ const g = glow.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.45)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
const tintCache = {};
function glowTint(col) { const k = col.join(','); if (tintCache[k]) return tintCache[k]; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.drawImage(glow, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = rgb(col); g.fillRect(0, 0, 128, 128); g.globalCompositeOperation = 'destination-in'; g.drawImage(glow, 0, 0); tintCache[k] = c; return c; }
function drawGlow(p, size, col, a) {
  const s = proj(p); if (!s) return;
  const px = size * CAM.F / s[2]; if (px < 1.5 || px > 8000) return;
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(a, 0, 1);
  ctx.drawImage(glowTint(col), s[0] - px / 2, s[1] - px / 2, px, px);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}

// ---------- primitives ----------
function box(x0, y0, z0, x1, y1, z1, base, o = {}) {
  const faces = [
    { n: [0, 1, 0], v: [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]] },
    { n: [1, 0, 0], v: [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]] },
    { n: [-1, 0, 0], v: [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]] },
    { n: [0, 0, 1], v: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]] },
    { n: [0, 0, -1], v: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]] },
  ];
  for (const f of faces) {
    const cen = [(f.v[0][0] + f.v[2][0]) / 2, (f.v[0][1] + f.v[2][1]) / 2, (f.v[0][2] + f.v[2][2]) / 2];
    if (dot(f.n, [CAM.C[0] - cen[0], CAM.C[1] - cen[1], CAM.C[2] - cen[2]]) <= 0) continue;
    const col = o.em ? mixc(shade(base, f.n, cen, o), o.em, o.emk || 0.8) : shade(base, f.n, cen, o);
    fillPoly(f.v, rgb(col), o.noink ? null : INK, o.lw || 2.2);
  }
}
function bbox(lx0, ly0, lz0, lx1, ly1, lz1, base, o = {}) { // bus-local box
  const a = bpt(lx0, ly0, lz0), b = bpt(lx1, ly1, lz1);
  box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2]), base, o);
}
function textOnQuad(text, q, font, fill, stroke) { // q: 4 world pts, p0 left-top, p1 right-top, p3 left-bottom
  let s = q.map(p => proj(p)); if (s.some(v => !v)) return;
  const cr = (s[1][0] - s[0][0]) * (s[3][1] - s[0][1]) - (s[1][1] - s[0][1]) * (s[3][0] - s[0][0]);
  if (cr > 0) s = [s[1], s[0], s[3], s[2]]; // seen from behind: read it from the other corner
  const w = Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]), hgt = Math.hypot(s[3][0] - s[0][0], s[3][1] - s[0][1]);
  const ang = Math.atan2(s[1][1] - s[0][1], s[1][0] - s[0][0]); if (w < 6) return;
  ctx.save(); ctx.translate((s[0][0] + s[2][0]) / 2, (s[0][1] + s[2][1]) / 2); ctx.rotate(ang);
  ctx.font = `${Math.max(6, hgt * 0.8) | 0}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (stroke) { ctx.lineWidth = Math.max(1, hgt * 0.06); ctx.strokeStyle = stroke; ctx.strokeText(text, 0, 0); }
  ctx.fillStyle = fill; ctx.fillText(text, 0, 0); ctx.restore();
}

// ---------- the room ----------
const RX0 = -4.2, RX1 = 6, RZ0 = -7, RZ1 = 6, CEIL = 3.2;
const WALL = [62, 86, 84], WAIN = [104, 58, 46], STEEL = [150, 158, 166], WOOD = [120, 78, 52];
function drawFloor() {
  for (let i = 0; i < 17; i++) for (let j = 0; j < 14; j++) {
    const x0 = RX0 + i * 0.6, z0 = RZ0 + j * 0.93, x1 = Math.min(x0 + 0.6, RX1), z1 = z0 + 0.93, ck = (i + j) % 2;
    const base = ck ? [188, 176, 150] : [46, 42, 48];
    fillPoly([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], rgb(shade(base, [0, 1, 0], [(x0 + x1) / 2, 0, (z0 + z1) / 2])), null);
  }
}
function drawShell() {
  fillPoly([[RX0, CEIL, RZ0], [RX1, CEIL, RZ0], [RX1, CEIL, RZ1 + 4], [RX0, CEIL, RZ1 + 4]], rgb(shade([70, 60, 66], [0, -1, 0], [0, CEIL, 0])), null);
  const wall = (x0, y0, z0, x1, y1, z1, col) => box(x0, y0, z0, x1, y1, z1, col, { noink: true });
  // left wall (window)
  for (const [z0, z1] of [[RZ0, -3.4], [3.4, RZ1]]) { wall(RX0 - 0.3, 0, z0, RX0, CEIL, z1, WALL); wall(RX0 - 0.3, 0, z0, RX0 + 0.04, 1.0, z1, WAIN); }
  wall(RX0 - 0.3, 0, -3.4, RX0, 0.9, 3.4, WAIN); wall(RX0 - 0.3, 2.9, -3.4, RX0, CEIL, 3.4, WALL);
  // right + front walls
  wall(RX1, 0, RZ0, RX1 + 0.3, CEIL, RZ1, WALL); wall(RX1 - 0.04, 0, RZ0, RX1, 1.0, RZ1, WAIN);
  wall(RX0, 0, RZ0 - 0.3, RX1, CEIL, RZ0, WALL); wall(RX0, 0, RZ0, RX1, 1.0, RZ0 + 0.04, WAIN);
  const bz = RZ1;
  // kitchen behind
  wall(-3, 0, bz + 0.3, 7, CEIL, bz + 4.4, [120, 128, 134]);         // back tiles
  wall(-3, 0, bz + 0.3, -2.9, CEIL, bz + 4.4, [90, 98, 104]); wall(RX1 + 0.3, 0, bz + 0.3, 7, CEIL, bz + 4.4, [90, 98, 104]);
  fillPoly([[-3, 0, bz], [7, 0, bz], [7, 0, bz + 4.4], [-3, 0, bz + 4.4]], rgb(shade([92, 96, 102], [0, 1, 0], [2, 0, bz + 2])), null);
  // back wall z=6 with a pass-through window (x 0.5..4.5) and a swing door (x -1.6..-0.6)
  wall(RX0, 0, bz, -1.6, CEIL, bz + 0.3, WALL); wall(-1.6, 2.3, bz, -0.6, CEIL, bz + 0.3, WALL); wall(-0.6, 0, bz, 0.5, CEIL, bz + 0.3, WALL);
  wall(0.5, 0, bz, 4.5, 0.95, bz + 0.3, STEEL); wall(0.5, 2.4, bz, 4.5, CEIL, bz + 0.3, WALL); wall(4.5, 0, bz, RX1, CEIL, bz + 0.3, WALL);
  wall(RX0, 0, bz - 0.04, -1.6, 1.0, bz, WAIN); wall(-0.6, 0, bz - 0.04, 0.5, 1.0, bz, WAIN); wall(4.5, 0, bz - 0.04, RX1, 1.0, bz, WAIN);
  // serving ledge on the dining side of the pass + steel panelling so the wall is not a flat slab
  wall(0.4, 0.95, bz - 0.4, 4.6, 1.0, bz, [196, 200, 206]); wall(0.4, 0.94, bz - 0.4, 4.6, 0.95, bz - 0.38, [120, 126, 132]);
  for (let i = 0; i < 5; i++) { const x0 = 0.6 + i * 0.8; box(x0, 0.12, bz - 0.05, x0 + 0.7, 0.85, bz - 0.03, [116, 124, 132], {}); box(x0 + 0.3, 0.55, bz - 0.09, x0 + 0.4, 0.6, bz - 0.05, [200, 204, 210], { noink: true }); }
  // swing doors
  if (!ST.doorOpen) for (const [a, b] of [[-1.6, -1.1], [-1.1, -0.6]]) wall(a + 0.01, 0, bz - 0.06, b - 0.01, 2.3, bz - 0.02, WOOD);
}
function drawWindow(t) {
  const x = RX0 - 0.01, q = [[x, 2.9, 3.4], [x, 2.9, -3.4], [x, 0.9, -3.4], [x, 0.9, 3.4]];
  const s = polyScreen(q); if (s.length < 3) return;
  ctx.save(); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); s.forEach(p => ctx.lineTo(p[0], p[1])); ctx.closePath();
  const ys = s.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#0b1626'); g.addColorStop(0.6, '#10283a'); g.addColorStop(1, '#1b3a4c');
  ctx.fillStyle = g; ctx.fill(); ctx.clip();
  // street bokeh + buildings beyond the glass
  for (let i = 0; i < 26; i++) { const z = -3.3 + hsh(i) * 6.6, y = 1.0 + hsh(i + 40) * 1.7, sp = proj([x - 0.4, y, z]); if (!sp) continue; const rr = CAM.F * (0.06 + hsh(i + 7) * 0.1) / sp[2]; const col = [[255, 190, 100], [90, 200, 220], [255, 80, 100], [255, 230, 170]][Math.floor(hsh(i + 13) * 4)]; ctx.globalAlpha = 0.28 + 0.2 * hsh(i + 3); ctx.fillStyle = rgb(col); ctx.beginPath(); ctx.arc(sp[0], sp[1], rr, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  // neon sign reversed on the glass
  const nz = (hsh(Math.floor(t * 20)) > 0.97 ? 0.55 : 1) * ST.flick;
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5 * nz;
  { const a = proj([x, 2.35, 1.9]), b = proj([x, 2.35, -1.9]), tp = proj([x, 2.7, 0]), bt = proj([x, 2.0, 0]);
    if (a && b && tp && bt) { const hgt = Math.abs(bt[1] - tp[1]); ctx.save(); ctx.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.rotate(Math.atan2(Math.abs(b[1] - a[1]) * Math.sign(((a[0] < b[0]) ? b[1] - a[1] : a[1] - b[1])), Math.abs(b[0] - a[0]))); ctx.font = `${Math.max(8, hgt * 0.95) | 0}px Anton`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = hgt * 0.07; ctx.strokeStyle = 'rgba(255,60,90,0.5)'; ctx.fillStyle = 'rgba(255,70,100,0.95)'; ctx.strokeText("ROSA'S", 0, 0); ctx.fillText("ROSA'S", 0, 0); ctx.restore(); } }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  // reflection sheen
  if (s.length >= 4) { ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); ctx.lineTo(lerp(s[0][0], s[1][0], 0.3), s[0][1]); ctx.lineTo(lerp(s[3][0], s[2][0], 0.15), s[3][1]); ctx.lineTo(s[3][0], s[3][1]); ctx.fill(); }
  ctx.restore();
  // frame mullions
  for (const z of [-3.4, -1.1, 1.1, 3.4]) box(RX0 - 0.06, 0.9, z - 0.04, RX0 + 0.02, 2.9, z + 0.04, [40, 30, 30], {});
  box(RX0 - 0.06, 0.86, -3.45, RX0 + 0.05, 0.92, 3.45, [40, 30, 30], {}); box(RX0 - 0.06, 2.88, -3.45, RX0 + 0.05, 2.94, 3.45, [40, 30, 30], {});
  drawGlow([RX0 + 0.2, 1.8, 0], 5.5, [255, 60, 96], 0.2 * ST.flick);
}
function chairSeat(x, z) {
  const c = [96, 54, 40];
  box(x - 0.25, 0.43, z - 0.25, x + 0.25, 0.5, z + 0.25, c, {});
  box(x - 0.2, 0.5, z - 0.2, x + 0.2, 0.53, z + 0.2, [104, 40, 44], {});   // red cushion so the seat reads
  for (const dx of [-0.22, 0.22]) for (const dz of [-0.22, 0.22]) box(x + dx - 0.02, 0, z + dz - 0.02, x + dx + 0.02, 0.43, z + dz + 0.02, [60, 36, 30], { noink: true });
}
function chairBack(x, z, face, hgt) { // hgt: full (0.98) when it sits behind the sitter, low when it is between camera and sitter
  const c = [96, 54, 40], bz = z - face * 0.24;
  for (const sx of [-0.22, 0.22]) box(x + sx - 0.025, 0.5, bz - 0.025, x + sx + 0.025, hgt, bz + 0.025, c, {});
  box(x - 0.24, hgt - 0.1, bz - 0.025, x + 0.24, hgt, bz + 0.025, c, {});
  if (hgt > 0.9) box(x - 0.22, hgt - 0.32, bz - 0.018, x + 0.22, hgt - 0.24, bz + 0.018, c, {});
}
function chair(x, z, face) { chairSeat(x, z); chairBack(x, z, face, 0.98); }
function table(x, z, w, d, cloth) {
  box(x - 0.06, 0, z - 0.06, x + 0.06, 0.68, z + 0.06, [50, 40, 40], { noink: true });
  box(x - 0.3, 0, z - 0.3, x + 0.3, 0.03, z + 0.3, [50, 40, 40], { noink: true });
  const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
  box(x0, 0.68, z0, x1, 0.72, z1, cloth ? [150, 40, 44] : [150, 110, 76], {});
  if (cloth) { const nx = 6, nz = 6; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if ((i + j) % 2 === 0) { const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, c = z0 + (z1 - z0) * j / nz, e = z0 + (z1 - z0) * (j + 1) / nz; fillPoly([[a, 0.7205, c], [b, 0.7205, c], [b, 0.7205, e], [a, 0.7205, e]], rgb(shade([232, 226, 214], [0, 1, 0], [(a + b) / 2, 0.72, (c + e) / 2])), null); } }
}
function pendant(x, z, y) {
  const s0 = proj([x, CEIL, z]), s1 = proj([x, y, z]);
  if (s0 && s1) { ctx.strokeStyle = 'rgba(10,8,14,0.9)'; ctx.lineWidth = Math.max(1.5, 0.012 * CAM.F / s1[2]); ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(s1[0], s1[1]); ctx.stroke(); }
  box(x - 0.24, y - 0.2, z - 0.24, x + 0.24, y, z + 0.24, [200, 130, 60], { em: [255, 214, 150], emk: 0.85 });
  box(x - 0.08, y - 0.24, z - 0.08, x + 0.08, y - 0.2, z + 0.08, [255, 230, 170], { noink: true, em: [255, 240, 200], emk: 1 });
  drawGlow([x, y - 0.3, z], 2.2, [255, 190, 110], 0.5 * ST.flick);
}
function clock(t) {
  const c = [-2.0, 2.45, RZ1 - 0.05], s = proj(c); if (!s) return; const R = CAM.F * 0.26 / s[2]; if (R < 4) return;
  const cs = proj([c[0] + 0.26, c[1], c[2]]); // camera sees it from -z (front)
  ctx.save(); ctx.beginPath(); ctx.arc(s[0], s[1], R, 0, 7); ctx.fillStyle = '#efe6cf'; ctx.fill(); ctx.lineWidth = R * 0.12; ctx.strokeStyle = '#1a1214'; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ctx.beginPath(); ctx.moveTo(s[0] + Math.sin(a) * R * 0.8, s[1] - Math.cos(a) * R * 0.8); ctx.lineTo(s[0] + Math.sin(a) * R * 0.92, s[1] - Math.cos(a) * R * 0.92); ctx.lineWidth = R * 0.05; ctx.strokeStyle = '#1a1214'; ctx.stroke(); }
  const flip = CAM.C[2] < c[2] ? 1 : -1; // from the back it would mirror: ignore, show anyway
  const hm = 0 * 6.283, hh = 9 / 12 * 6.283; ctx.lineCap = 'round'; ctx.strokeStyle = '#1a1214';
  ctx.lineWidth = R * 0.1; ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(s[0] + Math.sin(hh) * R * 0.5 * flip, s[1] - Math.cos(hh) * R * 0.5); ctx.stroke();
  ctx.lineWidth = R * 0.07; ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(s[0] + Math.sin(hm) * R * 0.75, s[1] - Math.cos(hm) * R * 0.75); ctx.stroke(); ctx.restore();
}
// bowl of soup, spoon, photograph on table nine
const TN = [-2.4, 0.72, 0];
function bowl(cx, cz, steam, t, y = 0.72, alpha = 1) {
  const c = [cx, y + 0.065, cz], sp = proj(c), sb = proj([cx, y, cz]); if (!sp || !sb) return;
  const R = CAM.F * 0.13 / sp[2]; if (R < 2) return;
  const dist = distTo(c), sinE = clamp((CAM.C[1] - y) / dist, 0.1, 1), ry = R * sinE, hgt = Math.max(2, sb[1] - sp[1]);
  const lit = lightAt(c); const wh = [235 * lit, 230 * lit, 220 * lit];
  ctx.save(); ctx.globalAlpha = alpha * 0.55; ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.beginPath(); ctx.ellipse(sb[0] + R * 0.06, sb[1] + ry * 0.12, R * 0.72, ry * 0.5, 0, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(sp[0], sp[1]);
  ctx.fillStyle = rgb(mixc(wh, [30, 20, 30], 0.25)); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, R * 0.04);
  ctx.beginPath(); ctx.ellipse(0, 0, R, ry, 0, 0, Math.PI); ctx.lineTo(R * 0.55, hgt * (1 - 0.1)); ctx.ellipse(0, hgt, R * 0.55, ry * 0.55, 0, 0, Math.PI, false); ctx.closePath();
  ctx.moveTo(-R, 0); ctx.lineTo(-R * 0.55, hgt); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, hgt * 0.0, R, ry, 0, 0, 7); ctx.fillStyle = rgb(wh); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, ry * 0.12, R * 0.84, ry * 0.82, 0, 0, 7); ctx.fillStyle = rgb([232 * lit, 120 * lit, 52 * lit]); ctx.fill(); ctx.lineWidth = Math.max(1, R * 0.02); ctx.stroke();
  ctx.fillStyle = 'rgba(255,230,160,0.35)'; ctx.beginPath(); ctx.ellipse(-R * 0.25, ry * 0.0, R * 0.3, ry * 0.2, 0, 0, 7); ctx.fill();
  ctx.restore();
  if (steam > 0.02) for (let i = 0; i < 6; i++) { const ph = ((t * 0.45 + i / 6) % 1), x = cx + Math.sin(t * 1.3 + i * 2) * 0.05 + (i - 2.5) * 0.015, yy = y + 0.06 + ph * 0.55, z = cz + Math.cos(t + i) * 0.03, q = proj([x, yy, z]); if (!q) continue; ctx.fillStyle = `rgba(255,246,230,${0.28 * steam * (1 - ph) * Math.sin(Math.PI * Math.min(1, ph * 1.4))})`; ctx.beginPath(); ctx.arc(q[0], q[1], CAM.F * (0.03 + ph * 0.07) / q[2], 0, 7); ctx.fill(); }
}
function photoOnTable(z, rot) {
  const c = [TN[0], 0.7215, z], h = 0.09, w = 0.065, cs = Math.cos(rot), sn = Math.sin(rot);
  const P = (a, b) => [c[0] + a * cs - b * sn, c[1], c[2] + a * sn + b * cs];
  const q = [P(-w, -h), P(w, -h), P(w, h), P(-w, h)];
  fillPoly(q, rgb(shade([236, 222, 190], [0, 1, 0], c)), INK, 1.4);
  fillPoly([P(-w * 0.78, -h * 0.78), P(w * 0.78, -h * 0.78), P(w * 0.78, h * 0.6), P(-w * 0.78, h * 0.6)], rgb(shade([190, 140, 90], [0, 1, 0], c)), null);
}
function spoonOnTable(cx, cz) { const a = proj([cx, 0.725, cz - 0.1]), b = proj([cx + 0.02, 0.725, cz + 0.12]); if (!a || !b) return; ctx.strokeStyle = '#c9ccd2'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, CAM.F * 0.012 / a[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
// kitchen: counter, stove, pans, flame
function drawKitchen(t, cooking) {
  const bz = RZ1;
  box(0.4, 0, bz + 0.3, 4.6, 0.95, bz + 0.9, STEEL, {});                // pass counter
  box(0.3, 0.95, bz + 0.25, 4.7, 1.0, bz + 0.95, [190, 196, 202], {});    // top
  box(0.8, 0, bz + 3.7, 4.2, 0.95, bz + 4.3, STEEL, {});               // stove
  box(0.8, 2.1, bz + 3.4, 4.2, 2.5, bz + 4.3, [120, 126, 132], {});    // hood
  box(0.75, 2.5, bz + 3.6, 4.25, CEIL, bz + 4.2, [110, 116, 122], {});  // flue
  for (let i = 0; i < 4; i++) { const x = 1.2 + i * 0.85; box(x - 0.01, 1.9, bz + 4.2, x + 0.01, 2.1, bz + 4.3, [60, 60, 66], { noink: true }); box(x - 0.15, 1.45, bz + 4.1, x + 0.15, 1.9, bz + 4.3, [170, 120, 70], {}); }
  box(1.6, 0.95, bz + 3.8, 2.4, 1.15, bz + 4.2, [60, 62, 70], {});      // big pot
  box(2.9, 0.95, bz + 3.8, 3.6, 1.02, bz + 4.2, [40, 40, 46], {});      // pan
  // fridge, shelf with jars, ticket rail, plate stack, steel prep table
  box(-2.8, 0, bz + 3.0, -1.7, 2.1, bz + 4.2, [170, 176, 182], {}); box(-2.2, 1.2, bz + 2.97, -2.15, 1.5, bz + 3.0, [60, 60, 66], { noink: true });
  box(-0.4, 1.4, bz + 4.2, 0.8, 1.45, bz + 4.4, [110, 80, 54], {});
  for (let i = 0; i < 7; i++) box(-0.35 + i * 0.17, 1.45, bz + 4.2, -0.35 + i * 0.17 + 0.11, 1.68 + (i % 3) * 0.04, bz + 4.34, [[200, 80, 60], [220, 180, 70], [100, 150, 80]][i % 3], { noink: true });
  for (let i = 0; i < 6; i++) box(3.7, 1.0 + i * 0.035, bz + 0.5, 4.2, 1.035 + i * 0.035, bz + 0.9, [236, 232, 224], {});
  box(-0.6, 0, bz + 1.6, 0.6, 0.9, bz + 2.4, STEEL, {});
  drawGlow([2.0, 0.98, bz + 3.7], 1.2, [255, 140, 50], cooking ? 0.7 : 0.3);
  drawGlow([2.5, 2.2, bz + 2.2], 4, [255, 236, 196], 0.18);
}
function drawDecor() {
  const fr = (x, y, z, w, h, col, axis) => { if (axis === 'x') { box(RX1 - 0.07, y, z - w / 2, RX1 - 0.02, y + h, z + w / 2, [40, 26, 22], {}); box(RX1 - 0.095, y + 0.05, z - w / 2 + 0.05, RX1 - 0.07, y + h - 0.05, z + w / 2 - 0.05, col, { noink: true }); } };
  fr(0, 1.6, -4.5, 0.8, 0.6, [196, 150, 90], 'x'); fr(0, 1.7, -2.6, 0.5, 0.7, [90, 130, 120], 'x'); fr(0, 1.6, -0.6, 0.9, 0.6, [200, 110, 90], 'x'); fr(0, 1.6, 1.6, 0.6, 0.6, [210, 190, 120], 'x'); fr(0, 1.7, 3.8, 0.8, 0.5, [120, 100, 150], 'x');
  box(RX1 - 0.4, 1.9, -2.0, RX1 - 0.02, 2.0, 4.8, WOOD, {});                                  // wall shelf
  for (let i = 0; i < 9; i++) box(RX1 - 0.3, 2.0, -1.8 + i * 0.7, RX1 - 0.16, 2.28 + (i % 2) * 0.1, -1.68 + i * 0.7, [[70, 120, 90], [150, 90, 50], [190, 170, 120]][i % 3], {});
  box(RX1 - 0.45, 0, 4.8, RX1 - 0.05, 0.5, 5.7, [92, 64, 44], {}); box(RX1 - 0.35, 0.5, 5.0, RX1 - 0.15, 1.0, 5.5, [60, 130, 70], {}); // plant
  box(RX0 + 0.1, 1.2, RZ1 - 0.1, RX0 + 1.9, 2.5, RZ1 - 0.05, [30, 36, 34], {});             // menu board on the back wall
  for (let i = 0; i < 5; i++) box(RX0 + 0.3, 2.2 - i * 0.22, RZ1 - 0.13, RX0 + 1.1 + (i % 3) * 0.2, 2.25 - i * 0.22, RZ1 - 0.1, [230, 226, 210], { noink: true });
}
function tableProps(x, z) { // salt, pepper, napkin box, small candle on a table
  const c = [236, 232, 224]; box(x - 0.34, 0.72, z - 0.30, x - 0.30, 0.8, z - 0.26, c, {}); box(x - 0.28, 0.72, z - 0.30, x - 0.24, 0.8, z - 0.26, [60, 60, 66], {});
  box(x - 0.02, 0.72, z - 0.02, x + 0.02, 0.74, z + 0.02, [255, 214, 140], { em: [255, 214, 140], emk: 0.9, noink: true }); drawGlow([x, 0.78, z], 0.5, [255, 190, 110], 0.5 * ST.flick);
}

function clipToOpenings() { // everything in the kitchen may only be seen through the pass window and the door
  const bz = RZ1; ctx.beginPath();
  for (const q of [[[0.5, 0.95, bz], [4.5, 0.95, bz], [4.5, 2.4, bz], [0.5, 2.4, bz]], [[-1.6, 0, bz], [-0.6, 0, bz], [-0.6, 2.3, bz], [-1.6, 2.3, bz]]]) {
    const s = polyScreen(q); if (s.length < 3) continue; ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath();
  }
  ctx.clip();
}
