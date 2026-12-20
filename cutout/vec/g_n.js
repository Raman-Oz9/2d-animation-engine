// g_n.js — flat-vector WORLD: boxes with crisp flat faces, planes with UI/skyline art, four sets.
'use strict';
const UIF = "'Helvetica Neue', Helvetica, Arial, sans-serif";
let ITEMS = [], TONE = [1, 1, 1];
const addP = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const tc = (c, k = 1) => rgb([c[0] * k * TONE[0], c[1] * k * TONE[1], c[2] * k * TONE[2]]);
const LD = (() => { const v = [-0.35, 0.8, 0.5], l = Math.hypot(...v); return v.map(x => x / l); })();
function onPlane(p0, ux, uy, w, h, fn) {
  const a = proj(p0), b = proj(addP(p0, ux)), c = proj(addP(p0, uy)); if (!a || !b || !c) return;
  const q = polyScreen([p0, addP(p0, ux), addP(addP(p0, ux), uy), addP(p0, uy)]); if (q.length < 3) return;
  ctx.save(); ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
  ctx.setTransform((b[0] - a[0]) / w, (b[1] - a[1]) / w, (c[0] - a[0]) / h, (c[1] - a[1]) / h, a[0], a[1]); fn(ctx, w, h); ctx.restore();
}
function quadF(pts, c, k = 1, em) { const s = polyScreen(pts); if (s.length < 3) return; const f = em ? rgb(c) : tc(c, k); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = f; ctx.lineWidth = 1.2; ctx.lineJoin = 'round'; ctx.stroke(); }
function B(x, y0, z, sx, sy, sz, rot, c, o = {}) {
  ITEMS.push({ d: distTo([x, y0 + sy / 2, z]) - Math.max(sx, sz) * 0.2 + (o.bias || 0), f: () => drawBox(x, y0, z, sx, sy, sz, rot, c, o) });
}
function drawBox(x, y0, z, sx, sy, sz, rot, c, o) {
  const cs = Math.cos(rot), sn = Math.sin(rot), hx = sx / 2, hz = sz / 2;
  const L = (a, b, cc) => [x + a * cs + cc * sn, y0 + b, z - a * sn + cc * cs];
  const V = [L(-hx, 0, -hz), L(hx, 0, -hz), L(hx, 0, hz), L(-hx, 0, hz), L(-hx, sy, -hz), L(hx, sy, -hz), L(hx, sy, hz), L(-hx, sy, hz)];
  const F = [[[3, 2, 6, 7], [sn, 0, cs]], [[1, 0, 4, 5], [-sn, 0, -cs]], [[2, 1, 5, 6], [cs, 0, -sn]], [[0, 3, 7, 4], [-cs, 0, sn]], [[4, 5, 6, 7], [0, 1, 0]]];
  for (const [ix, n] of F) {
    const ctr = [0, 1, 2].map(j => (V[ix[0]][j] + V[ix[2]][j]) / 2); if (dot(n, [CAM.C[0] - ctr[0], CAM.C[1] - ctr[1], CAM.C[2] - ctr[2]]) <= 0) continue;
    const k = 0.66 + 0.62 * Math.max(0, dot(n, LD)); const em = o.em && n[0] === sn && n[2] === cs && n[1] === 0;
    quadF(ix.map(i => V[i]), em ? o.em : c, o.flat ? 1 : k, !!em);
    if (n[1] === 1 && !o.noedge) { const a = proj(V[6]), b = proj(V[7]); if (a && b) { ctx.strokeStyle = tc(c, Math.min(1.5, k * 1.28)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
    if (o.screen && n[0] === sn && n[2] === cs && n[1] === 0) onPlane(V[7], [V[6][0] - V[7][0], V[6][1] - V[7][1], V[6][2] - V[7][2]], [V[3][0] - V[7][0], V[3][1] - V[7][1], V[3][2] - V[7][2]], o.pw, o.ph, o.screen);
  }
}
function floorQ(x0, z0, x1, z1, y, c, k = 1) { quadF([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], c, k); }
function wallQ2(x0, y0, x1, y1, z, c, k = 1) { quadF([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], c, k); }
function glowQ(pts, col, a) { const s = polyScreen(pts); if (s.length < 3) return; ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.fillStyle = rgb(col, a); ctx.fill(); }
const T = (g, s, x, y, px, col, al = 'left', wt = 'bold') => { g.font = `${wt} ${px}px ${UIF}`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const RR = (g, x, y, w, h, r, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const pad2 = n => String(Math.floor(n)).padStart(2, '0');
// ---------- art drawn on planes ----------
function skylineArt(g, w, h, seed, dawn, t) {
  const gr = g.createLinearGradient(0, 0, 0, h);
  if (dawn) { gr.addColorStop(0, '#6b79c4'); gr.addColorStop(0.5, '#f0a0a0'); gr.addColorStop(1, '#ffd08a'); } else { gr.addColorStop(0, '#0a1230'); gr.addColorStop(1, '#2a3566'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (dawn) { g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(w * 0.62, h * 0.74, h * 0.1, 0, TAU); g.fill(); } else { g.fillStyle = '#fff'; for (let i = 0; i < 18; i++) { g.globalAlpha = 0.4 + 0.5 * hsh(i + seed); g.fillRect(hsh(i * 3 + seed) * w, hsh(i * 7 + seed) * h * 0.5, 2.5, 2.5); } g.globalAlpha = 1; g.fillStyle = '#f4f0d8'; g.beginPath(); g.arc(w * 0.78, h * 0.2, h * 0.07, 0, TAU); g.fill(); }
  for (let layer = 0; layer < 2; layer++) { let x = -10; while (x < w) { const bw = 40 + hsh(x + layer * 9 + seed) * 60, bh = h * (0.25 + 0.4 * hsh(x * 1.3 + seed + layer)) * (layer ? 0.75 : 1); g.fillStyle = dawn ? (layer ? '#7d5c86' : '#4b3a63') : (layer ? '#16204a' : '#0b1233'); g.fillRect(x, h - bh, bw, bh);
    for (let wy = h - bh + 10; wy < h - 8; wy += 16) for (let wx = x + 6; wx < x + bw - 8; wx += 14) if (hsh(wx * 7 + wy * 3 + seed) > (dawn ? 0.8 : 0.55)) { g.fillStyle = dawn ? '#ffe6a8' : '#ffd987'; g.fillRect(wx, wy, 7, 9); } x += bw + 3; } }
}
function mapArt(g, w, h, t) {
  g.fillStyle = '#0b2236'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1e4b6e'; g.lineWidth = 2; for (let x = 40; x < w; x += 90) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (x % 3) * 10, h); g.stroke(); } for (let y = 30; y < h; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 14); g.stroke(); }
  g.strokeStyle = '#2f7aa8'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, h * 0.62); g.bezierCurveTo(w * 0.3, h * 0.45, w * 0.55, h * 0.9, w, h * 0.55); g.stroke();
  g.strokeStyle = '#3e9ad0'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, h * 0.2); g.lineTo(w * 0.4, h * 0.3); g.lineTo(w, h * 0.12); g.stroke();
  const HQ = [w * 0.26, h * 0.68], HM = [w * 0.76, h * 0.26], pu = 0.5 + 0.5 * Math.sin(t * 6);
  g.fillStyle = '#7fd1ff'; g.beginPath(); g.arc(HQ[0], HQ[1], 15, 0, TAU); g.fill(); T(g, 'DISPATCH', HQ[0], HQ[1] + 34, 20, '#bfeaff', 'center');
  g.fillStyle = 'rgba(255,70,70,' + (0.35 + 0.4 * pu) + ')'; g.beginPath(); g.arc(HM[0], HM[1], 30 + 12 * pu, 0, TAU); g.fill(); g.fillStyle = '#ff4646'; g.beginPath(); g.arc(HM[0], HM[1], 14, 0, TAU); g.fill(); if (t > 8) T(g, '418 WILLOW LN', HM[0], HM[1] - 46, 22, '#ffb0b0', 'center');
  if (t > 29) { g.setLineDash([12, 10]); g.strokeStyle = '#ffd84a'; g.lineWidth = 4; g.beginPath(); g.moveTo(HQ[0], HQ[1]); g.quadraticCurveTo(w * 0.5, h * 0.7, HM[0], HM[1]); g.stroke(); g.setLineDash([]); if (t < 33.5) T(g, '20 MIN', w * 0.5, h * 0.56, 30, '#ffd84a', 'center'); }
  if (t > 44) { const p = clamp((t - 44.3) / 17.5, 0, 1), cx = lerp(HQ[0], HM[0], p) + Math.sin(p * 3.1) * 0, cy = lerp(HQ[1], HM[1], p) + Math.sin(p * Math.PI) * h * 0.1; g.setLineDash([12, 10]); g.strokeStyle = '#46e08a'; g.lineWidth = 5; g.beginPath(); g.moveTo(HQ[0], HQ[1]); g.quadraticCurveTo(w * 0.5, h * 0.7, HM[0], HM[1]); g.stroke(); g.setLineDash([]); g.fillStyle = '#46e08a'; g.beginPath(); g.arc(cx, cy, 16, 0, TAU); g.fill(); T(g, 'AMB 4', cx, cy - 30, 22, '#c8ffd9', 'center'); }
}
function callScreen(g, w, h, t) {
  g.fillStyle = '#071427'; g.fillRect(0, 0, w, h); const ring = t < 6.4, on = Math.sin(t * 9) > -0.2;
  RR(g, 0, 0, w, 60, 0, ring ? (on ? '#c62b2b' : '#7a1c1c') : '#1f8a4c'); T(g, ring ? 'INCOMING 911' : 'CONNECTED  ' + pad2((t - 6.4) / 60) + ':' + pad2((t - 6.4) % 60), 24, 31, 36, '#fff');
  T(g, 'CALLER', 24, 112, 22, '#6f8fb8'); T(g, t < 7 ? 'UNKNOWN' : 'MOBILE  •  CHILD VOICE', 24, 150, 34, '#e8f0ff'); T(g, 'LOCATION', 24, 214, 22, '#6f8fb8');
  if (t < 8) T(g, 'LOCATING…', 24, 258, 40, '#ffd84a'); else if (t < 12 || (t > 24 && t < 33) || Math.sin(t * 5) > -0.3) T(g, '418 WILLOW LANE', 24, 258, 44, '#ff8a8a');
  g.fillStyle = '#16345a'; g.fillRect(24, 306, w - 48, 6); g.fillStyle = '#4aa3ff'; for (let i = 0; i < 26; i++) { const a = (t > 6.4 ? 0.5 + 0.5 * Math.sin(t * 9 + i) : 0.1) * (0.4 + 0.6 * hsh(i)); g.fillRect(24 + i * 18, 360 - a * 60, 10, a * 60 + 2); }
}
function unitsScreen(g, w, h, t) {
  g.fillStyle = '#071427'; g.fillRect(0, 0, w, h); T(g, 'UNITS', 20, 26, 24, '#6f8fb8'); const st = t > 62 ? 'ON SCENE' : t > 44 ? 'DISPATCHED' : 'AVAILABLE', sc = t > 62 ? '#ff7a3a' : t > 44 ? '#ffd84a' : '#46e08a';
  const rows = [['AMB 4', st, sc], ['AMB 7', 'BUSY', '#c85a5a'], ['FIRE 2', 'AVAILABLE', '#46e08a'], ['POL 12', 'AVAILABLE', '#46e08a'], ['AMB 9', 'AVAILABLE', '#46e08a']];
  rows.forEach((r, i) => { const y = 70 + i * 52; g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(16, y - 20, w - 32, 42); T(g, r[0], 30, y, 26, '#e8f0ff'); T(g, r[1], w - 30, y, 24, r[2], 'right'); });
}
function envelopeArt(g, w, h) { g.fillStyle = '#f7f2e6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9bfa6'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(w / 2, h * 0.55); g.lineTo(w, 0); g.stroke(); T(g, 'RESIGNATION', w / 2, h * 0.78, h * 0.16, '#7a6a4a', 'center'); }
function photoArt(g, w, h) { g.fillStyle = '#ffe3b8'; g.fillRect(0, 0, w, h); g.fillStyle = '#f6b2c8'; g.fillRect(w * 0.22, h * 0.62, w * 0.56, h * 0.5); g.fillStyle = '#c9946c'; g.beginPath(); g.arc(w / 2, h * 0.44, h * 0.22, 0, TAU); g.fill(); g.fillStyle = '#2a1c18'; g.beginPath(); g.arc(w / 2, h * 0.36, h * 0.23, Math.PI, TAU); g.fill(); for (const q of [-1, 1]) { g.beginPath(); g.arc(w / 2 + q * h * 0.25, h * 0.5, h * 0.09, 0, TAU); g.fill(); } g.fillStyle = '#2a1c18'; g.beginPath(); g.arc(w * 0.43, h * 0.45, 3, 0, TAU); g.arc(w * 0.57, h * 0.45, 3, 0, TAU); g.fill(); g.strokeStyle = '#a2344a'; g.lineWidth = 3; g.beginPath(); g.arc(w / 2, h * 0.52, h * 0.06, 0.15, Math.PI - 0.15); g.stroke(); }
function clockArt(g, w, h, t) { g.fillStyle = '#10151f'; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, TAU); g.fill(); g.fillStyle = '#f4f4f0'; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 6, 0, TAU); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.beginPath(); g.moveTo(w / 2 + Math.sin(a) * w * 0.4, h / 2 - Math.cos(a) * w * 0.4); g.lineTo(w / 2 + Math.sin(a) * w * 0.46, h / 2 - Math.cos(a) * w * 0.46); g.stroke(); }
  const dawn = t > 77; const hr = dawn ? 6.1 : 3 + 12 / 60 + t / 3600, mn = dawn ? 10 : 12 + t / 60; g.lineCap = 'round'; g.lineWidth = 7; g.beginPath(); g.moveTo(w / 2, h / 2); const ha = hr / 12 * TAU; g.lineTo(w / 2 + Math.sin(ha) * w * 0.25, h / 2 - Math.cos(ha) * w * 0.25); g.stroke(); g.lineWidth = 4; const ma = mn / 60 * TAU; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + Math.sin(ma) * w * 0.37, h / 2 - Math.cos(ma) * w * 0.37); g.stroke(); }
// ---------- props ----------
function chair(x, z, rot, c, seatH = 0.47) { B(x, 0.05, z, 0.1, seatH - 0.1, 0.1, 0, [40, 44, 54], { bias: 0.8 }); B(x, 0, z, 0.62, 0.06, 0.62, rot, [40, 44, 54], { bias: 0.8 }); const cs = Math.sin(rot), sn = Math.cos(rot); B(x, seatH - 0.07, z, 0.52, 0.09, 0.5, rot, c, { bias: 0.8 }); B(x + Math.sin(rot) * -0.24, seatH, z + Math.cos(rot) * -0.24, 0.5, 0.62, 0.07, rot, c, { bias: 1.0 }); }
function desk(x, z, w, c, topc) { B(x, 0, z, w, 0.7, 0.8, 0, c); B(x, 0.7, z, w + 0.06, 0.05, 0.86, 0, topc || [112, 120, 156]); }
function monitor(x, z, rot, t, art, w = 0.9, h = 0.52) { B(x, 0.75, z, 0.2, 0.22, 0.12, rot, [30, 32, 40], { noedge: 1 }); B(x, 0.95, z, w, h, 0.05, rot, [22, 24, 32], { screen: art, pw: 640, ph: 640 * h / w, bias: -0.05 }); }
function lamp(x, z, c) { B(x, 0, z, 0.1, 3.0, 0.1, 0, [60, 64, 74]); B(x - 0.15, 3.0, z, 0.5, 0.1, 0.26, 0, [70, 74, 84]); }
function windowPlane(x0, y0, x1, y1, z, seed, dawn, t) { onPlane([x0, y1, z], [x1 - x0, 0, 0], [0, y0 - y1, 0], 400, 400 * (y1 - y0) / (x1 - x0), (g, w, h) => skylineArt(g, w, h, seed, dawn, t)); }
function frameBox(x0, y0, x1, y1, z, c, th = 0.08) { wallQ2(x0 - th, y0 - th, x1 + th, y0, z + 0.01, c); wallQ2(x0 - th, y1, x1 + th, y1 + th, z + 0.01, c); wallQ2(x0 - th, y0, x0, y1, z + 0.01, c); wallQ2(x1, y0, x1 + th, y1, z + 0.01, c); }
// ---------- SETS ----------
function setCenter(t, dawn) {
  TONE = dawn ? [1.0, 0.92, 0.86] : [0.82, 0.9, 1.1]; const wall = [38, 48, 84], fl = [44, 50, 72];
  floorQ(-9, -6, 9, 4.5, 0, fl, 1); for (let x = -9; x <= 9; x += 1.5) { quadF([[x - 0.02, 0.002, -6], [x + 0.02, 0.002, -6], [x + 0.02, 0.002, 4.5], [x - 0.02, 0.002, 4.5]], [60, 68, 96], 1); }
  wallQ2(-9, 0, 9, 4.6, -6, wall, 1); wallQ2(-9, 0, 9, 0.9, -5.99, [30, 38, 68], 1);
  // video wall
  const sx0 = -3.2, sx1 = 3.2, sy0 = 1.35, sy1 = 3.75; wallQ2(sx0 - 0.15, sy0 - 0.15, sx1 + 0.15, sy1 + 0.15, -5.97, [18, 22, 36], 1);
  onPlane([sx0 + 1.65, sy1, -5.95], [3.0, 0, 0], [0, -(sy1 - sy0), 0], 1000, 1000 * (sy1 - sy0) / 3.0, (g, w, h) => mapArt(g, w, h, t)); onPlane([sx0, sy1, -5.95], [1.55, 0, 0], [0, -(sy1 - sy0), 0], 360, 360 * (sy1 - sy0) / 1.55, (g, w, h) => { callScreen(g, w, h, t); });
  onPlane([1.5, sy1, -5.95], [1.7, 0, 0], [0, -(sy1 - sy0), 0], 340, 340 * (sy1 - sy0) / 1.7, (g, w, h) => unitsScreen(g, w, h, t));
  windowPlane(-8.6, 1.1, -5.0, 3.9, -5.96, 3, dawn, t); windowPlane(5.0, 1.1, 8.6, 3.9, -5.96, 8, dawn, t); frameBox(-8.6, 1.1, -5.0, 3.9, -5.96, [20, 24, 40], 0.12); frameBox(5.0, 1.1, 8.6, 3.9, -5.96, [20, 24, 40], 0.12);
  onPlane([-5.9 + 0.0, 3.55, -5.95], [0.9, 0, 0], [0, -0.9, 0], 200, 200, (g, w, h) => clockArt(g, w, h, t)); 
  // light strips on floor spill
  for (const x of [-4.6, 0, 4.6]) glowQ([[x - 1.9, 0.004, -3.8], [x + 1.9, 0.004, -3.8], [x + 2.1, 0.004, 1.6], [x - 2.1, 0.004, 1.6]], dawn ? [255, 200, 150] : [90, 140, 230], dawn ? 0.08 : 0.07);
  // workstations
  const WS = [[-4.6, 'dev'], [0, 'mara'], [4.6, 'empty']];
  for (const [x, w] of WS) { desk(x, -1.95, 2.3, [60, 68, 100]); B(x, 0.75, -1.98, 0.5, 0.03, 0.16, 0, [18, 20, 26], { noedge: 1 }); chair(x, -2.5, 0, w === 'mara' ? [62, 150, 200] : [74, 80, 112]);
    monitor(x - 0.82, -2.3, 0.92, t, (g, w2, h2) => unitsScreen(g, w2, h2 * 1, t), 0.8, 0.46); monitor(x + 0.82, -2.3, -0.92, t, (g, w2, h2) => callScreen(g, w2, h2, t) , 0.8, 0.46); B(x + 0.9, 0.75, -1.7, 0.09, 0.14, 0.09, 0, [230, 230, 235]); B(x - 0.95, 0.75, -1.75, 0.12, 0.12, 0.12, 0, [220, 90, 60]); }
  // props on Mara's desk: envelope + photo
  B(0.62, 0.75, -1.72, 0.3, 0.012, 0.2, 0.3, [240, 234, 218], { noedge: 1, screen: null }); 
  B(-0.7, 0.75, -1.7, 0.2, 0.26, 0.04, -0.25, [240, 238, 230], { screen: photoArt, pw: 200, ph: 260, em: null });
  // far desks row (extra dispatchers, desks, plants)
  for (const x of [-7.2, 7.2]) { desk(x, -3.4, 2.0, [60, 68, 100]); chair(x, -4.3, 0, [74, 80, 112]); monitor(x, -3.7, 0, t, unitsScreen, 0.8, 0.46); }
  B(-8.2, 0, -5.4, 0.7, 0.55, 0.7, 0, [54, 110, 86]); B(8.2, 0, -5.4, 0.7, 0.55, 0.7, 0, [54, 110, 86]);
  B(8.0, 0, -4.2, 0.9, 1.7, 0.5, 0, [48, 56, 86]); B(-8.1, 0, -3.0, 0.8, 1.2, 0.5, 0, [48, 56, 86]);
  B(2.6, 0, -4.9, 0.6, 0.6, 0.6, 0, [36, 40, 60]); B(-2.6, 0, -4.9, 0.6, 0.6, 0.6, 0, [36, 40, 60]);
}
function setHome(t, dawn) {
  TONE = [0.84, 0.88, 1.02]; const wall = [74, 66, 104], fl = [118, 86, 70];
  floorQ(-8, -4.2, 8, 4.5, 0, fl, 1); for (let z = -4; z < 4.5; z += 0.45) quadF([[-8, 0.002, z], [8, 0.002, z + 0.012], [8, 0.002, z + 0.03], [-8, 0.002, z + 0.02]], [96, 68, 54], 1);
  wallQ2(-8, 0, 8, 4.0, -4.2, wall, 1); wallQ2(-8, 0, 8, 0.9, -4.19, [62, 54, 92], 1); wallQ2(-8, 0.9, 8, 0.96, -4.18, [150, 140, 190], 1);
  // window (blue/red lights arrive 61.4)
  const flash = t > 61.2 && t < 66 ? (Math.sin(t * 7) > 0 ? [60, 110, 255] : [255, 60, 60]) : null;
  onPlane([-2.4, 3.3, -4.17], [2.2, 0, 0], [0, -1.7, 0], 300, 232, (g, w, h) => { skylineArt(g, w, h, 5, false, t); if (flash) { g.fillStyle = rgb(flash, 0.35); g.fillRect(0, 0, w, h); } }); frameBox(-2.4, 1.6, -0.2, 3.3, -4.17, [230, 226, 240], 0.09); wallQ2(-1.35, 1.6, -1.25, 3.3, -4.16, [230, 226, 240]); wallQ2(-2.4, 2.4, -0.2, 2.47, -4.16, [230, 226, 240]);
  if (flash) glowQ([[-2.4, 0.01, -4.1], [-0.2, 0.01, -4.1], [1.5, 0.01, 1.3], [-4.2, 0.01, 1.3]], flash, 0.16);
  // kitchen right
  B(4.6, 0, -3.6, 1.0, 2.15, 0.9, 0, [210, 216, 228]); B(4.6, 1.2, -3.14, 0.9, 0.03, 0.03, 0, [90, 96, 110], { noedge: 1 }); B(4.2, 1.35, -3.15, 0.04, 0.5, 0.05, 0, [120, 126, 140], { noedge: 1 }); B(4.2, 0.9, -3.15, 0.04, 0.2, 0.05, 0, [120, 126, 140], { noedge: 1 });
  B(6.0, 0, -3.7, 1.8, 0.92, 0.8, 0, [226, 120, 96]); B(6.0, 0.92, -3.7, 1.86, 0.06, 0.86, 0, [236, 232, 226]); B(6.5, 0.98, -3.8, 0.24, 0.3, 0.2, 0, [180, 190, 200]); B(5.6, 0.98, -3.6, 0.34, 0.07, 0.34, 0, [60, 66, 80]);
  B(6.0, 2.0, -4.0, 1.8, 0.7, 0.4, 0, [226, 120, 96]);
  // sofa + table + tv
  B(-5.0, 0, -3.1, 3.0, 0.45, 1.0, 0, [90, 120, 168]); B(-5.0, 0.45, -3.5, 3.0, 0.6, 0.25, 0, [82, 110, 156]); B(-6.35, 0.45, -3.1, 0.3, 0.25, 0.9, 0, [82, 110, 156]); B(-3.65, 0.45, -3.1, 0.3, 0.25, 0.9, 0, [82, 110, 156]); B(-5.4, 0.45, -3.0, 0.5, 0.35, 0.18, 0.4, [240, 190, 90]);
  B(-4.3, 0, -0.2, 1.4, 0.34, 0.8, 0, [160, 122, 90]); B(-4.3, 0.34, -0.2, 1.5, 0.05, 0.86, 0, [196, 154, 112]); B(-4.5, 0.39, -0.2, 0.18, 0.18, 0.18, 0, [250, 250, 245]); B(-4.0, 0.39, -0.1, 0.34, 0.03, 0.26, 0.4, [232, 80, 90]);
  floorQ(-3.2, -1.8, 2.6, 1.6, 0.006, [190, 120, 120], 1); floorQ(-3.0, -1.6, 2.4, 1.4, 0.008, [210, 140, 130], 1); // rug
  B(2.0, 0, -0.2, 1.7, 0.74, 0.9, 0, [176, 130, 96]); B(2.0, 0.74, -0.2, 1.8, 0.05, 1.0, 0, [210, 164, 118]); for (const q of [-1, 0.5]) chair(2.0 + q * 0.9, 0.9, 0, [150, 190, 120]); B(2.0, 0.79, -0.2, 0.3, 0.12, 0.3, 0, [250, 244, 232]);
  B(0.6, 0, -3.9, 0.5, 1.5, 0.4, 0, [48, 98, 80]); B(0.6, 1.4, -3.9, 0.7, 0.5, 0.5, 0, [60, 130, 98]); // plant
  // wall art + clock
  for (const [x, c] of [[-6.0, [240, 190, 90]], [-4.9, [120, 190, 200]], [-3.8, [240, 140, 150]]]) { B(x, 2.2, -4.15, 0.8, 0.8, 0.04, 0, c, { noedge: 1 }); }
  // door left (exit)
  B(-7.6, 0, -2.0, 0.1, 2.1, 1.0, 0, [130, 96, 70], { noedge: 1 });
  // lamp warm light spill
  glowQ([[-6.4, 0.01, -2.5], [-3.6, 0.01, -2.5], [-2.6, 0.01, 1.0], [-7.4, 0.01, 1.0]], [255, 200, 120], 0.06);
}
function setStreet(t, dawn) {
  const sky = dawn; TONE = dawn ? [1.0, 0.9, 0.86] : [0.7, 0.8, 1.15];
  { const gr = ctx.createLinearGradient(0, 0, 0, H); if (dawn) { gr.addColorStop(0, '#5f6fc0'); gr.addColorStop(0.5, '#f0a0a0'); gr.addColorStop(1, '#ffd08a'); } else { gr.addColorStop(0, '#080f2c'); gr.addColorStop(1, '#2a3566'); } ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); }
  for (let i = -9; i <= 9; i++) { const bh = 6 + hsh(i * 3.1) * 14, bw = 4 + hsh(i * 7.7) * 3; B(i * 5.6, 0, -34 - hsh(i * 1.7) * 8, bw, bh, 4, 0, dawn ? [118, 92, 140] : [24, 34, 74], { noedge: 1, flat: 1, screen: (g, w, h) => { for (let y = 8; y < h - 4; y += 14) for (let x = 6; x < w - 8; x += 12) if (hsh(x * 3 + y * 5 + i * 11) > 0.62) { g.fillStyle = dawn ? '#ffe3a0' : '#ffd987'; g.fillRect(x, y, 6, 8); } }, pw: 60, ph: 60 * bh / bw }); }
  if (dawn) { B(10, 8, -60, 6, 6, 1, 0, [255, 244, 200], { em: [255, 244, 200], noedge: 1, flat: 1 }); }
  floorQ(-80, -60, 80, 14, -0.0, dawn ? [96, 118, 90] : [40, 62, 62], 1);
  floorQ(-40, -2.4, 40, 4.6, 0.003, dawn ? [112, 116, 128] : [52, 58, 78], 1);   // road
  for (let x = -40; x < 40; x += 3) quadF([[x, 0.006, 1.1], [x + 1.4, 0.006, 1.1], [x + 1.4, 0.006, 1.22], [x, 0.006, 1.22]], [236, 214, 120], 1);
  floorQ(-40, -4.5, 40, -2.4, 0.01, dawn ? [182, 178, 176] : [88, 92, 112], 1); for (let x = -40; x < 40; x += 2) quadF([[x, 0.012, -4.5], [x + 0.03, 0.012, -4.5], [x + 0.03, 0.012, -2.4], [x, 0.012, -2.4]], dawn ? [150, 146, 148] : [70, 74, 94], 1);
  // houses row
  const HC = [[220, 150, 120], [140, 170, 210], [214, 196, 120], [160, 120, 170], [150, 196, 160]];
  for (let i = -4; i <= 4; i++) { if (i === 1) continue; const x = i * 6.2, c = HC[(i + 8) % 5]; B(x, 0, -9, 5.0, 3.4, 4.0, 0, c); B(x, 3.4, -9, 5.4, 0.3, 4.4, 0, [80, 72, 90]); for (const wx of [-1.4, 1.4]) B(x + wx, 1.2, -6.98, 1.0, 1.3, 0.05, 0, [255, 214, 120], { em: dawn ? [255, 226, 160] : [255, 208, 110], noedge: 1 }); B(x, 0, -6.98, 0.9, 2.0, 0.06, 0, [110, 80, 62], { noedge: 1 }); }
  // the house (x=6.2): porch + door 418
  const hx = 6.2; B(hx, 0, -9, 5.4, 3.6, 4.0, 0, [232, 220, 200]); B(hx, 3.6, -9, 5.8, 0.3, 4.4, 0, [90, 64, 74]); B(hx, 3.9, -9, 4.2, 0.9, 3.4, 0, [90, 64, 74]); B(hx - 1.3, 1.0, -6.98, 1.2, 1.4, 0.06, 0, [255, 218, 130], { em: dawn ? [255, 228, 170] : [255, 204, 100], noedge: 1 }); B(hx - 1.3, 2.4, -6.97, 1.4, 0.1, 0.08, 0, [200, 190, 180]);
  B(hx + 1.5, 1.0, -6.98, 1.0, 1.3, 0.06, 0, [255, 218, 130], { em: [255, 204, 100], noedge: 1 });
  const dopen = t > 63.3 && t < 74 ? 1 : 0;
  B(hx, 0, -6.2, 3.2, 0.18, 1.6, 0, [200, 196, 190]); B(hx + 0.3, 0.18, -6.9, 1.1, 2.1, 0.12, 0, dopen ? [30, 24, 36] : [120, 70, 60], { noedge: 1 });
  if (dopen) { B(hx + 0.3, 0.18, -6.82, 0.9, 2.0, 0.05, 0, [255, 214, 140], { em: [255, 214, 140], noedge: 1, bias: -0.2 }); B(hx - 0.1, 0.18, -6.7, 0.08, 2.1, 0.7, 0.9, [140, 84, 70], { noedge: 1 }); }
  B(hx - 0.7, 1.7, -6.92, 0.28, 0.22, 0.04, 0, [250, 244, 230], { screen: (g, w, h) => { g.fillStyle = '#fff6df'; g.fillRect(0, 0, w, h); T(g, '418', w / 2, h / 2, h * 0.74, '#3a2a28', 'center'); }, pw: 120, ph: 90 });
  // fence + mailbox + bushes + lamp posts + parked cars
  for (let x = 2.5; x < 10; x += 0.45) if (x < 5.3 || x > 7.1) B(x, 0, -4.3, 0.12, 0.9, 0.06, 0, [236, 232, 224]); B(3.9, 0.82, -4.3, 2.8, 0.07, 0.06, 0, [236, 232, 224], { noedge: 1 }); B(8.5, 0.82, -4.3, 2.8, 0.07, 0.06, 0, [236, 232, 224], { noedge: 1 });
  for (const x of [3.6, 9.0]) B(x, 0, -5.6, 1.1, 0.8, 0.8, 0, [54, 120, 84]);
  for (const x of [-8, 3, 14]) { B(x, 0, -3.8, 0.12, 3.6, 0.12, 0, [58, 62, 76]); B(x - 0.35, 3.6, -3.8, 0.8, 0.1, 0.25, 0, [66, 70, 84]); if (!dawn) glowQ([[x - 0.9, 0.012, -3.4], [x + 0.2, 0.012, -3.4], [x + 1.6, 0.012, 0.9], [x - 2.2, 0.012, 0.9]], [255, 214, 140], 0.11); }
  for (const [x, c] of [[-22, [200, 80, 90]], [-15, [80, 130, 200]], [19, [230, 200, 80]]]) carBox(x, 3.9, 0, c);
  if (!dawn) for (const [x, y, z, p] of [[-14, 0, -2.2, 0], [10, 0, -2.4, 0]]) { }
  trees(dawn);
}
function carBox(x, z, rot, c, o = {}) { B(x, 0.3, z, 4.2, 0.62, 1.8, rot, c, o); B(x + 0.15, 0.9, z, 2.3, 0.6, 1.62, rot, c, o); B(x + 0.15, 0.94, z - 0.0, 2.1, 0.5, 1.64, rot, [150, 190, 230], { noedge: 1, flat: 1 }); for (const wx of [-1.3, 1.3]) for (const wz of [-0.9, 0.9]) B(x + wx, 0.0, z + wz, 0.7, 0.7, 0.2, rot, [26, 28, 34], { noedge: 1 }); }
function trees(dawn) { for (const x of [-12, -2.5, 1.6, 12.5]) { B(x, 0, -4.2, 0.25, 1.8, 0.25, 0, [98, 70, 54]); B(x, 1.6, -4.2, 1.6, 1.5, 1.4, 0, dawn ? [94, 150, 98] : [40, 96, 78]); B(x, 2.9, -4.2, 1.1, 0.9, 1.0, 0, dawn ? [104, 164, 106] : [46, 108, 86]); } }
function ambulance(x, z, rot, t, lights) { const c = [244, 246, 250]; B(x, 0.35, z, 5.4, 1.6, 2.2, rot, c); B(x + 2.0 * Math.cos(rot), 0.35, z - 2.0 * Math.sin(rot), 1.5, 1.2, 2.2, rot, c); B(x, 0.95, z + 1.12, 4.8, 0.3, 0.02, rot, [220, 40, 50], { flat: 1, noedge: 1, bias: -0.3 }); B(x, 0.0, z, 5.4, 0.35, 2.2, rot, [60, 64, 76]);
  for (const wx of [-1.7, 1.7]) for (const wz of [-1.0, 1.0]) B(x + wx, 0.0, z + wz, 0.8, 0.8, 0.22, rot, [24, 26, 32], { noedge: 1 });
  B(x + 2.5, 1.0, z, 0.1, 0.5, 1.6, rot, [150, 200, 240], { noedge: 1, flat: 1 }); const on = Math.sin(t * 9) > 0;
  B(x - 0.2, 1.95, z, 0.9, 0.18, 0.4, rot, [40, 40, 50], { noedge: 1, em: null }); B(x - 0.5, 1.95, z, 0.4, 0.2, 0.42, rot, lights ? (on ? [255, 60, 60] : [90, 20, 20]) : [90, 20, 20], { flat: 1, noedge: 1, em: null }); B(x + 0.1, 1.95, z, 0.4, 0.2, 0.42, rot, lights ? (on ? [40, 20, 90] : [70, 130, 255]) : [30, 40, 90], { flat: 1, noedge: 1, em: null });
  B(x + 0.6, 1.0, z + 1.115, 1.7, 0.25, 0.02, rot, [20, 70, 160], { flat: 1, noedge: 1, bias: -0.3, screen: (g, w, h) => T(g, 'AMBULANCE', w / 2, h / 2, h * 0.7, '#fff', 'center'), pw: 400, ph: 60 }); }
