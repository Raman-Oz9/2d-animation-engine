// GULL ROCK — the world: the watch room, the lamp room, the tower outside and the cottage across the bay.
'use strict';
const KC = [0, 0, 0], RK = 3.7, HK = 3.4, LC = [100, 0, 0], RL = 2.7, SEA = -30;
const A0 = 11.25 * Math.PI / 180, DEG = Math.PI / 180;
const wp = (c, deg, r, y) => [c[0] + r * Math.cos(deg * DEG), y, c[2] + r * Math.sin(deg * DEG)];
const CR = { wall: [214, 206, 184], wain: [48, 82, 90], wood: [118, 76, 46], woodD: [74, 46, 28], brass: [196, 150, 62], iron: [58, 62, 70], stone: [128, 124, 116], cream: [236, 226, 200], red: [170, 50, 44], tea: [208, 196, 170] };

// map a unit square drawn by fn(0..1, y up) onto a wall quad (affine; fine for the small plaques we hang)
function plaque(P, w, h, fn) {
  const o = proj(P(0, 0)), u = proj(P(1, 0)), v = proj(P(0, 1)); if (!o || !u || !v) return;
  ctx.save(); ctx.transform(u[0] - o[0], u[1] - o[1], v[0] - o[0], v[1] - o[1], o[0], o[1]); ctx.scale(1 / 100, 1 / 100);
  const lw = 100 * 2.2 / Math.max(8, Math.hypot(u[0] - o[0], u[1] - o[1])); fn(lw * 0.7); ctx.restore();
}
function lampK(t) {
  const f = 0.92 + 0.08 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1);
  LIGHTS = [
    { p: [-0.05, 1.18, 0.0], c: [255, 190, 110], k: 1.9 * f, r: 2.6 },                 // oil lamp on the table
    { p: [2.9, 0.5, -1.1], c: [255, 120, 50], k: 0.9 * f, r: 2.0 },                      // stove fire
    { p: [2.3, 2.0, 3.0], c: [130, 170, 230], k: 0.55, r: 3.4 },                        // moonlight through the window
    { p: [0, 3.0, 0], c: [255, 214, 160], k: 0.5, r: 5.0 },                              // hanging lantern
    { p: [0, 1.8, 3.5], c: [90, 120, 190], k: 0.25, r: 3.0 },
  ];
  AMB = [0.34, 0.36, 0.44]; FOGC = [12, 18, 30]; FOG0 = 10; FOG1 = 60;
}
function lampL(t) {
  const on = ST.lamp;
  LIGHTS = [
    { p: [100, 1.4, 0], c: [255, 240, 200], k: 1.25 * on, r: 3.4 },
    { p: [97, 3.6, -3], c: [120, 160, 220], k: 0.9, r: 9 },                              // moon
    { p: [101.5, 1.0, 1.5], c: [255, 190, 120], k: 0.5, r: 2.2 },                        // brass work lamp
  ];
  AMB = [0.2, 0.26, 0.36]; FOGC = [22, 40, 58]; FOG0 = 120; FOG1 = 900;
}

// ---------- the watch room ----------
function wallSeg(c, R, H, k, N, base, tex, o = {}) {
  const t0 = A0 + k * 2 * Math.PI / N, t1 = t0 + 2 * Math.PI / N, y0 = o.y0 || 0, y1 = o.y1 || H;
  const a = [c[0] + R * Math.cos(t0), y0, c[2] + R * Math.sin(t0)], b = [c[0] + R * Math.cos(t1), y0, c[2] + R * Math.sin(t1)], cc = [b[0], y1, b[2]], d = [a[0], y1, a[2]];
  const am = (t0 + t1) / 2; faceDraw([a, b, cc, d], [-Math.cos(am), 0, -Math.sin(am)], base, Object.assign({ noink: true, tex, seed: 11 + k * 3, both: false }, o));
}
function chairG(x, z, face, hgt = 0.98, part = 'all') { // plain ladder-back chair; face = -1 faces -z
  const seat = 0.5, c = [112, 72, 42];
  if (part !== 'back') { for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) obox(x + dx, 0, z + dz, 0.05, seat, 0.05, 0, c, { lw: 1.3 }); }
  if (part !== 'back') { obox(x, seat - 0.05, z, 0.46, 0.05, 0.46, 0, c, { top: 'plank', tex: 'plank', seed: 5 }); contactShadow(x, 0, z, 0.4, 0.4, 0.35); }
  if (part === 'seat') return;
  const bz = z - face * 0.22; // back sits behind the sitter
  for (const dx of [-0.2, 0.2]) obox(x + dx, seat, bz, 0.05, hgt - seat, 0.04, 0, c, { lw: 1.3 });
  for (const yy of [hgt - 0.14, hgt - 0.34, hgt - 0.54]) if (yy > seat + 0.05) obox(x, yy, bz, 0.42, 0.07, 0.035, 0, c, { lw: 1.3, tex: 'plank' });
}
function cup(x, y, z, t, steam) {
  cyl(x, y + 0.012, z, 0.115, 0.012, [236, 232, 218], 12, { ink: true }); cyl(x, y + 0.024, z, 0.055, 0.07, [240, 236, 224], 12, { ink: true, r1: 0.07 });
  const p = proj([x, y + 0.092, z]); if (p) { const r = 0.062 * CAM.F / p[2]; ctx.fillStyle = 'rgba(120,64,24,0.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * 0.5, 0, 0, 7); ctx.fill(); }
  if (steam) for (let i = 0; i < 4; i++) { const u = ((t * 0.5 + i / 4) % 1), sp = proj([x + Math.sin(t * 2 + i) * 0.02, y + 0.1 + u * 0.35, z]); if (!sp) continue; const r = (0.03 + u * 0.05) * CAM.F / sp[2]; ctx.fillStyle = `rgba(255,255,255,${0.18 * (1 - u)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], r, 0, 7); ctx.fill(); }
}
function oilLamp(x, y, z, t) {
  cyl(x, y, z, 0.07, 0.03, CR.brass, 12, { ink: true }); cyl(x, y + 0.03, z, 0.04, 0.08, CR.brass, 10, { ink: true }); cyl(x, y + 0.11, z, 0.075, 0.06, [200, 140, 70], 12, { ink: true, r1: 0.05 });
  cyl(x, y + 0.17, z, 0.04, 0.2, [255, 226, 160], 12, { noink: true, em: [255, 236, 180], emk: 0.9, r1: 0.05 }); drawGlow([x, y + 0.26, z], 1.3, [255, 190, 100], 0.55 + 0.1 * Math.sin(t * 9)); drawGlow([x, y + 0.26, z], 0.45, [255, 240, 200], 0.7);
}
function teapot(x, y, z) { cyl(x, y, z, 0.1, 0.1, [200, 196, 188], 14, { ink: true, r1: 0.085, sheen: 0.18 }); cyl(x, y + 0.1, z, 0.06, 0.03, [180, 176, 168], 12, { ink: true }); obox(x + 0.12, y + 0.04, z, 0.08, 0.03, 0.03, 0.4, [200, 196, 188], { lw: 1.2 }); }
function logbook(x, z, t) {
  obox(x, 0.72, z, 0.34, 0.025, 0.24, 0.1, [90, 56, 40], { lw: 1.4 }); obox(x, 0.745, z, 0.31, 0.012, 0.21, 0.1, [232, 222, 196], { lw: 1.2 });
  const s = proj([x, 0.76, z]); if (s) { const k = CAM.F / s[2]; ctx.strokeStyle = 'rgba(60,40,30,0.5)'; ctx.lineWidth = Math.max(1, k * 0.004); for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(s[0] - k * 0.13, s[1] - k * (0.04 - i * 0.012)); ctx.lineTo(s[0] + k * 0.12, s[1] - k * (0.04 - i * 0.012)); ctx.stroke(); } }
}
function clockFace(P, tmin, w, h) { // brass wall clock showing 9:xx; tmin = minutes (13..14)
  plaque(P, w, h, lw => {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(52, 46, 49, 0, 7); ctx.fill();
    const g = ctx.createRadialGradient(46, 56, 4, 50, 50, 48); g.addColorStop(0, '#e8c070'); g.addColorStop(1, '#8a5c20'); ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.2; ctx.beginPath(); ctx.arc(50, 50, 47, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f4ecd2'; ctx.beginPath(); ctx.arc(50, 50, 39, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#2a1a10'; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; ctx.lineWidth = lw * (i % 3 ? 1.2 : 2.4); ctx.beginPath(); ctx.moveTo(50 + Math.sin(a) * 33, 50 - Math.cos(a) * 33); ctx.lineTo(50 + Math.sin(a) * 38, 50 - Math.cos(a) * 38); ctx.stroke(); }
    const ma = tmin / 60 * 6.2832, ha = (9 + tmin / 60) / 12 * 6.2832; ctx.lineWidth = lw * 3; ctx.beginPath(); ctx.moveTo(50, 50); ctx.lineTo(50 + Math.sin(ha) * 21, 50 - Math.cos(ha) * 21); ctx.stroke(); ctx.lineWidth = lw * 2; ctx.beginPath(); ctx.moveTo(50, 50); ctx.lineTo(50 + Math.sin(ma) * 32, 50 - Math.cos(ma) * 32); ctx.stroke(); ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(50, 50, 3.4, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(38, 70, 20, 8, -0.7, 0, 7); ctx.fill();
  });
}
function lifebuoy(P) { plaque(P, 1, 1, lw => { ctx.strokeStyle = INK; ctx.lineWidth = lw * 2; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(50, 50, 44, i * 0.785, i * 0.785 + 0.785); ctx.arc(50, 50, 20, i * 0.785 + 0.785, i * 0.785, true); ctx.closePath(); ctx.fillStyle = i % 2 ? '#e9e2d0' : '#b3342e'; ctx.fill(); ctx.stroke(); } }); }
function framePic(P, kind) {
  plaque(P, 1, 1, lw => { ctx.fillStyle = '#2a1a10'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 2; ctx.fillRect(0, 0, 100, 100); ctx.strokeRect(0, 0, 100, 100);
    if (kind === 'ship') { const g = ctx.createLinearGradient(0, 8, 0, 92); g.addColorStop(0, '#8aa6a8'); g.addColorStop(1, '#c8b78a'); ctx.fillStyle = g; ctx.fillRect(8, 8, 84, 84); ctx.fillStyle = '#3a4a52'; ctx.fillRect(8, 62, 84, 30); ctx.fillStyle = '#2a2a30'; ctx.beginPath(); ctx.moveTo(24, 62); ctx.lineTo(76, 62); ctx.lineTo(68, 72); ctx.lineTo(32, 72); ctx.closePath(); ctx.fill(); ctx.fillRect(48, 28, 2, 34); ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.moveTo(52, 30); ctx.lineTo(70, 58); ctx.lineTo(52, 58); ctx.fill(); }
    else { ctx.fillStyle = '#d8c9a0'; ctx.fillRect(8, 8, 84, 84); ctx.fillStyle = '#6f8a8c'; ctx.beginPath(); ctx.moveTo(8, 50); ctx.quadraticCurveTo(30, 30, 52, 52); ctx.quadraticCurveTo(70, 66, 92, 40); ctx.lineTo(92, 92); ctx.lineTo(8, 92); ctx.fill(); ctx.strokeStyle = 'rgba(40,30,20,0.7)'; ctx.lineWidth = lw; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(14, 20 + i * 11); ctx.lineTo(86, 20 + i * 11 + (i % 2 ? 4 : -2)); ctx.stroke(); } }
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(0, 0, 100, 40); });
}
function drawWatchRoom(t, opt = {}) {
  const N = 16, cc = KC;
  // floor: flagstones, dark at the walls, a pool of warm light under the lamp
  if (pathDisc(cc[0], 0, cc[2], RK, 40)) { ctx.fillStyle = rgb(shade([100, 98, 96], [0, 1, 0], [0, 0, 0])); ctx.fill(); ctx.save(); ctx.clip();
    const R = 0.62; for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) { const off = (j % 2) * 0.31, x = i * R + off, z = j * R, h = hsh(i * 17 + j * 5); const col = mixc([104, 100, 96], [70, 68, 70], h); const ins = 0.03; fillPoly([[x + ins, 0, z + ins], [x + R - ins, 0, z + ins], [x + R - ins, 0, z + R - ins], [x + ins, 0, z + R - ins]], rgb(shade(col, [0, 1, 0], [x + R / 2, 0, z + R / 2]), 1), 'rgba(6,8,16,0.3)', 1.2); }
    ctx.restore(); }
  for (let k = 0; k < N; k++) wallSeg(cc, RK, HK, k, N, k % 2 ? [226, 214, 188] : [220, 208, 182], 'plaster');
  for (let k = 0; k < N; k++) { wallSeg(cc, RK - 0.02, 1.15, k, N, CR.wain, 'plankv', { noink: true }); wallSeg(cc, RK - 0.04, 1.2, k, N, CR.woodD, null, { y0: 1.15, y1: 1.2 }); }
  // upper-wall grime near the ceiling and soot above the stove
  for (let k = 0; k < N; k++) { const t0 = A0 + k * 2 * Math.PI / N, t1 = t0 + 2 * Math.PI / N; aoStrip([RK * Math.cos(t0), HK, RK * Math.sin(t0)], [RK * Math.cos(t1), HK, RK * Math.sin(t1)], [0, -1, 0], 0.9, 0.5); aoStrip([RK * Math.cos(t0), 0, RK * Math.sin(t0)], [RK * Math.cos(t1), 0, RK * Math.sin(t1)], [0, 1, 0], 0.7, 0.45); }
  // ceiling: planks and radial beams
  if (camOutside(cc[0], cc[2], RK)) { // cutaway: no ceiling — the wall ends in a dark timber rim
    ctx.lineJoin = 'round'; ctx.beginPath(); let pen = false; for (let i = 0; i <= 64; i++) { const ag = i / 64 * 6.2832, p = proj([RK * Math.cos(ag), HK, RK * Math.sin(ag)]); if (!p || nearSeg(cc[0], cc[2], RK, ag)) { pen = false; continue; } pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; } ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.stroke(); ctx.strokeStyle = 'rgba(70,46,30,1)'; ctx.lineWidth = 9; ctx.stroke();
  } else { const v = []; for (let i = 0; i < 32; i++) v.push([RK * Math.cos(i / 32 * 6.2832), HK, RK * Math.sin(i / 32 * 6.2832)]); fillPoly(v, rgb(shade([70, 50, 36], [0, -1, 0], [0, HK, 0])), null);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832 + 0.2; obox(Math.cos(a) * RK * 0.5, HK - 0.28, Math.sin(a) * RK * 0.5, RK, 0.28, 0.26, -a, [64, 42, 28], { tex: 'plank', lw: 1.5, seed: 40 + i }); } }
  // wall furniture (hung by angle)
  const W = (deg, r, y0, w, h) => { const a = deg * DEG, tx = -Math.sin(a), tz = Math.cos(a); const o = [cc[0] + (r) * Math.cos(a) - tx * w / 2, y0, cc[2] + r * Math.sin(a) - tz * w / 2]; return srf(o, [o[0] + tx * w, y0, o[2] + tz * w], [o[0], y0 + h, o[2]]); };
  clockFace(W(112, RK - 0.04, 1.9, 0.72, 0.72), opt.min !== undefined ? opt.min : 13, 1, 1);
  lifebuoy(W(162, RK - 0.04, 1.35, 0.8, 0.8));
  framePic(W(188, RK - 0.04, 2.1, 0.62, 0.5), 'ship'); framePic(W(142, RK - 0.04, 2.1, 0.5, 0.4), 'ship');
  // window recess (160 deg) with the night outside
  { const a = 55 * DEG, tx = -Math.sin(a), tz = Math.cos(a), cx = cc[0] + RK * Math.cos(a), cz = cc[2] + RK * Math.sin(a), hw = 0.5, y0 = 1.15, y1 = 2.75, th = 0.55;
    const pt = (s, y, d) => [cx + tx * hw * s + Math.cos(a) * d, y, cz + tz * hw * s + Math.sin(a) * d];
    const op = [pt(-1, y0, 0), pt(1, y0, 0), pt(1, y1, 0), pt(-1, y1, 0)], out = [pt(-1, y0, th), pt(1, y0, th), pt(1, y1, th), pt(-1, y1, th)];
    const so = polyScreen(out); if (so.length > 2) { ctx.save(); ctx.beginPath(); ctx.moveTo(so[0][0], so[0][1]); for (let i = 1; i < so.length; i++) ctx.lineTo(so[i][0], so[i][1]); ctx.closePath(); ctx.clip(); const hy = drawSky(-12, t, 0); drawSea(-12, t, hy); ctx.restore(); }
    faceDraw([out[0], op[0], op[3], out[3]], [-tx, 0, -tz].map((v, i) => i === 0 ? tx : i === 2 ? tz : 0), [210, 200, 176], { noink: true, both: true }); faceDraw([op[1], out[1], out[2], op[2]], [-tx, 0, -tz], [210, 200, 176], { noink: true, both: true });
    faceDraw([out[3], op[3], op[2], out[2]], [0, -1, 0], [196, 186, 162], { noink: true, both: true }); faceDraw([out[0], out[1], op[1], op[0]], [0, 1, 0], [170, 140, 100], { noink: true, both: true, tex: 'plank' });
    // glass with muntins and a faint reflection of the room
    const gl = polyScreen([pt(-1, y0, th - 0.05), pt(1, y0, th - 0.05), pt(1, y1, th - 0.05), pt(-1, y1, th - 0.05)]); if (gl.length > 2) { ctx.save(); ctx.beginPath(); ctx.moveTo(gl[0][0], gl[0][1]); for (let i = 1; i < gl.length; i++) ctx.lineTo(gl[i][0], gl[i][1]); ctx.closePath(); ctx.clip(); const gg = ctx.createLinearGradient(0, 0, W_, 0); ctx.fillStyle = 'rgba(180,215,240,0.07)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    ctx.strokeStyle = 'rgba(30,22,16,0.95)'; ctx.lineWidth = 5; ctx.beginPath(); seg3(pt(0, y0, th - 0.05), pt(0, y1, th - 0.05)); seg3(pt(-1, (y0 + y1) / 2, th - 0.05), pt(1, (y0 + y1) / 2, th - 0.05)); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); seg3(op[0], op[1]); seg3(op[1], op[2]); seg3(op[2], op[3]); seg3(op[3], op[0]); ctx.stroke();
    obox(cx + Math.cos(a) * -0.12, y0 - 0.04, cz + Math.sin(a) * -0.12, 1.3, 0.06, 0.3, -a - Math.PI / 2, [120, 80, 50], { tex: 'plank', lw: 1.6 }); // sill
  }
  // door (90 deg): arched planks with iron straps, a cold slice of night under it
  { const a = 90 * DEG, cx = cc[0], cz = cc[2] + RK - 0.03, hw = 0.62, hh = 2.15; const open = ST.doorOpen;
    if (open > 0.02) { const op = [[cx - hw, 0, cz], [cx + hw, 0, cz], [cx + hw, hh, cz], [cx - hw, hh, cz]]; const s = polyScreen(op); if (s.length > 2) { ctx.save(); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.clip(); const hy = drawSky(-12, t, 0); drawSea(-12, t, hy); ctx.fillStyle = 'rgba(20,40,60,0.2)'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
    const dw = hw * (1 - 0.85 * open); // the door swings open: its leaf narrows toward the hinge
    const leaf = [[cx - hw, 0, cz], [cx - hw + dw * 2, 0, cz - 0.55 * open], [cx - hw + dw * 2, hh, cz - 0.55 * open], [cx - hw, hh, cz]];
    faceDraw(leaf, [0, 0, -1], [86, 56, 34], { lw: 2.2, tex: 'plankv', seed: 77, both: true });
    for (const yy of [0.35, 1.0, 1.75]) { const L = [[cx - hw, yy, cz], [cx - hw + dw * 2, yy, cz - 0.55 * open], [cx - hw + dw * 2, yy + 0.1, cz - 0.55 * open], [cx - hw, yy + 0.1, cz]]; faceDraw(L, [0, 0, -1], CR.iron, { lw: 1.4, both: true }); }
    obox(cx + hw * 0.72, 1.0, cz - 0.05, 0.1, 0.1, 0.06, 0, CR.brass, { lw: 1.4 });
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); seg3([cx - hw - 0.05, 0, cz], [cx - hw - 0.05, hh + 0.05, cz]); seg3([cx + hw + 0.05, 0, cz], [cx + hw + 0.05, hh + 0.05, cz]); seg3([cx - hw - 0.05, hh + 0.05, cz], [cx + hw + 0.05, hh + 0.05, cz]); ctx.stroke(); }
}
let W_ = 1080;

function tableK() {
  const c = [124, 82, 50];
  obox(0, 0.68, 0, 1.4, 0.05, 0.95, 0, c, { top: 'plank', tex: 'plank', seed: 3, lw: 2 });
  obox(0, 0.62, 0, 1.28, 0.06, 0.83, 0, [88, 56, 34], { lw: 1.4 });
  for (const [dx, dz] of [[-0.62, -0.4], [0.62, -0.4], [-0.62, 0.4], [0.62, 0.4]]) { obox(dx, 0, dz, 0.08, 0.68, 0.08, 0, [100, 64, 38], { lw: 1.4 }); }
  obox(0, 0.725, 0, 1.4, 0.004, 0.2, 0, [150, 52, 46], { noink: true, tex: 'plankv', seed: 9 }); // runner
  contactShadow(0, 0, 0, 1.0, 0.7, 0.55);
}
function tableTop(t, o) { // everything that sits on the table
  teapot(0.38, 0.725, 0.0); cup(-0.28, 0.725, 0.3, t, o.steam); cup(-0.28, 0.725, -0.3, t, o.steam); oilLamp(0.02, 0.725, 0.0, t);
  obox(0.52, 0.725, -0.25, 0.12, 0.08, 0.12, 0, [220, 214, 200], { lw: 1.2 });
  if (o.log) logbook(-0.55, 0.0, t);
}
function stoveK(t) {
  const a = 215 * DEG, cx = Math.cos(a) * 3.15, cz = Math.sin(a) * 3.15, rot = -a - Math.PI / 2;
  obox(cx, 0, cz, 0.62, 0.95, 0.95, rot - Math.PI / 2 + Math.PI / 2, [48, 50, 58], { tex: 'metal', lw: 2, seed: 20 });
  obox(cx, 0.95, cz, 0.7, 0.05, 1.02, rot, [34, 36, 42], { lw: 2 });
  // fire door glowing
  const fx = cx - Math.cos(a) * 0.32, fz = cz - Math.sin(a) * 0.32, tx = -Math.sin(a), tz = Math.cos(a); const f = 0.8 + 0.2 * Math.sin(t * 11) * Math.sin(t * 5.3);
  const q = [[fx - tx * 0.22, 0.28, fz - tz * 0.22], [fx + tx * 0.22, 0.28, fz + tz * 0.22], [fx + tx * 0.22, 0.62, fz + tz * 0.22], [fx - tx * 0.22, 0.62, fz - tz * 0.22]]; fillPoly(q, rgb(mixc([255, 110, 40], [255, 200, 90], f * 0.7)), INK, 2.4);
  drawGlow([fx, 0.45, fz], 1.9, [255, 120, 50], 0.55 * f); drawGlow([fx, 0.1, fz], 2.3, [255, 130, 60], 0.18 * f);
  cyl(cx + 0.15 * Math.cos(a), 0.98, cz + 0.15 * Math.sin(a), 0.07, 0.72, [30, 32, 38], 12, { ink: true });
  cyl(cx - 0.0, 1.0, cz - 0.0, 0.11, 0.13, [180, 176, 168], 14, { ink: true, r1: 0.09 }); // kettle
  contactShadow(cx, 0, cz, 0.8, 0.8, 0.5);
  for (let i = 0; i < 6; i++) { const u = ((t * 0.4 + i / 6) % 1), sp = proj([cx + 0.04 * Math.sin(t + i), 1.15 + u * 0.7, cz]); if (!sp) continue; const r = (0.04 + u * 0.1) * CAM.F / sp[2]; ctx.fillStyle = `rgba(255,255,255,${0.16 * (1 - u)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], r, 0, 7); ctx.fill(); }
}
function stairsK() {
  const n = 18; for (let i = 0; i < n; i++) { const deg = 290 - i * 7.2, a = deg * DEG, r = 3.0; obox(Math.cos(a) * r, 0.18 * i + 0.0, Math.sin(a) * r, 0.78, 0.1, 0.46, -a, [118, 78, 48], { tex: 'plank', seed: 60 + i, lw: 1.5, top: 'plank' }); if (i % 2 === 0) obox(Math.cos(a) * 2.55, 0.18 * i + 0.1, Math.sin(a) * 2.55, 0.035, 0.85, 0.035, 0, CR.iron, { lw: 1.2 }); }
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.beginPath(); let first = true; for (let i = 0; i < n; i++) { const a = (290 - i * 7.2) * DEG, p = proj([Math.cos(a) * 2.55, 0.18 * i + 0.98, Math.sin(a) * 2.55]); if (!p) continue; if (first) { ctx.moveTo(p[0], p[1]); first = false; } else ctx.lineTo(p[0], p[1]); } ctx.stroke();
  ctx.strokeStyle = 'rgba(120,80,48,0.95)'; ctx.lineWidth = 4; ctx.stroke();
}
function shelfK(deg, y, w) { const a = deg * DEG, r = RK - 0.18; obox(Math.cos(a) * r, y, Math.sin(a) * r, 0.3, 0.05, w, -a, [96, 62, 38], { tex: 'plank', lw: 1.6 }); aoStrip([Math.cos(a) * (RK - 0.02), y, Math.sin(a) * (RK - 0.02)], [Math.cos(a) * (RK - 0.02) - Math.sin(a) * w * 0.5, y, Math.sin(a) * (RK - 0.02) + Math.cos(a) * w * 0.5], [0, -1, 0], 0.01, 0); }
function propsK(t) { // jars, tins, books on the shelves + oilskin coats on hooks
  const items = [[135, 1.52, 0.22, 0.16, [160, 120, 60]], [138, 1.52, 0.14, 0.2, [120, 40, 36]], [141, 1.52, 0.2, 0.12, [60, 100, 90]], [144, 1.52, 0.1, 0.22, [220, 210, 180]], [129, 1.52, 0.16, 0.14, [70, 70, 90]]];
  for (const [d, y, w, h, c] of items) { const a = d * DEG, r = RK - 0.2; obox(Math.cos(a) * r, y + 0.05, Math.sin(a) * r, 0.14, h, w, -a, c, { lw: 1.2 }); }
  shelfK(138, 1.5, 1.1); shelfK(138, 2.1, 1.1);
  for (const [d, y, w, h, c] of [[132, 2.15, 0.1, 0.24, [180, 60, 50]], [136, 2.15, 0.1, 0.2, [60, 90, 120]], [140, 2.15, 0.12, 0.26, [200, 170, 90]], [144, 2.15, 0.1, 0.18, [90, 130, 80]]]) { const a = d * DEG, r = RK - 0.2; obox(Math.cos(a) * r, y + 0.05, Math.sin(a) * r, 0.16, h, w, -a, c, { lw: 1.2 }); }
}
function coatsK() { const a = 14 * DEG, tx = -Math.sin(a), tz = Math.cos(a); const o = [Math.cos(a) * (RK - 0.05) - tx * 0.5, 0.5, Math.sin(a) * (RK - 0.05) - tz * 0.5]; const P = srf(o, [o[0] + tx, 0.5, o[2] + tz], [o[0], 1.9, o[2]]);
  plaque(P, 1, 1, lw => { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(2, 8, 100, 6); ctx.fillStyle = '#4a3320'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 2; ctx.fillRect(0, 88, 100, 8); ctx.strokeRect(0, 88, 100, 8);
    for (const [x, c, c2] of [[28, '#d9a421', '#a97c14'], [72, '#3b4a62', '#273244']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 6, 86); ctx.quadraticCurveTo(x - 22, 70, x - 20, 20); ctx.lineTo(x + 20, 20); ctx.quadraticCurveTo(x + 22, 70, x + 6, 86); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(x, 86); ctx.lineTo(x, 20); ctx.lineTo(x + 20, 20); ctx.quadraticCurveTo(x + 22, 70, x + 6, 86); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.moveTo(x - 12, 26); ctx.lineTo(x - 14, 70); ctx.stroke(); ctx.strokeStyle = INK; }
    ctx.fillStyle = '#c99a1e'; ctx.beginPath(); ctx.ellipse(50, 14, 22, 8, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d9a421'; ctx.beginPath(); ctx.arc(50, 10, 10, Math.PI, 0); ctx.fill(); ctx.stroke(); }); }
function rugK() { const v = []; for (let i = 0; i < 36; i++) { const a = i / 36 * 6.2832; v.push([Math.cos(a) * 1.5, 0.006, Math.sin(a) * 1.15]); } fillPoly(v, rgb(shade([112, 52, 44], [0, 1, 0], [0, 0, 0])), 'rgba(6,8,16,0.5)', 2);
  for (const [sx, sz, c] of [[1.28, 0.95, [196, 160, 90]], [1.05, 0.76, [70, 88, 110]], [0.8, 0.56, [140, 60, 48]], [0.5, 0.34, [210, 176, 106]]]) { const w = []; for (let i = 0; i < 32; i++) { const a = i / 32 * 6.2832; w.push([Math.cos(a) * sx, 0.007, Math.sin(a) * sz]); } fillPoly(w, rgb(shade(c, [0, 1, 0], [0, 0, 0]), 0.9), 'rgba(6,8,16,0.35)', 1.3); }
  ctx.strokeStyle = 'rgba(255,240,200,0.12)'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < 60; i++) { const a = i / 60 * 6.2832; seg3([Math.cos(a) * 1.5, 0.008, Math.sin(a) * 1.15], [Math.cos(a) * 1.62, 0.008, Math.sin(a) * 1.24]); } ctx.stroke(); }
function puddleK(t) { const v = []; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.2832, wob = 1 + 0.12 * Math.sin(a * 3 + 1); v.push([-0.1 + Math.cos(a) * 0.55 * wob, 0.009, 2.5 + Math.sin(a) * 0.32 * wob]); } fillPoly(v, 'rgba(8,16,28,0.72)', null); const p = proj([0, 0.01, 2.5]); if (p) { const k = CAM.F / p[2]; const g = ctx.createLinearGradient(p[0], p[1] - 0.5 * k, p[0], p[1] + 0.1 * k); g.addColorStop(0, 'rgba(255,214,150,0)'); g.addColorStop(0.5, 'rgba(255,214,150,0.35)'); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 0.05 * k, p[1] - 0.5 * k, 0.1 * k, 0.6 * k); } }
function barrelK(x, z) { cyl(x, 0, z, 0.3, 0.8, [110, 74, 44], 14, { r1: 0.27, ink: true, tex: 'plankv', capCol: [90, 60, 36] }); for (const y of [0.15, 0.62]) cyl(x, y, z, 0.31, 0.04, CR.iron, 14, { ink: true, cap: false, r1: 0.305 }); contactShadow(x, 0, z, 0.5, 0.5, 0.5); }
function lanternHang(t) { cyl(0, 2.6, 0, 0.012, 0.8, [30, 30, 34], 4, { noink: true }); cyl(0, 2.38, 0, 0.12, 0.22, [255, 230, 170], 10, { em: [255, 236, 180], emk: 0.85, ink: true, r1: 0.1 }); cyl(0, 2.6, 0, 0.14, 0.05, CR.brass, 10, { ink: true, r1: 0.04 }); drawGlow([0, 2.45, 0], 1.7, [255, 200, 120], 0.38); }

// ---------- the lamp room ----------
function lensAngle(t) { return t * 0.8 + 0.6; }
function drawLampRoomFloor(t) {
  const [cx, , cz] = LC; floorDisc(cx, 0, cz, RL, [72, 62, 42], 40);
  if (pathDisc(cx, 0, cz, RL, 40)) { ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(8,6,2,0.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); for (let i = -14; i <= 14; i++) { seg3([cx + i * 0.2, 0, cz - 3], [cx + i * 0.2, 0, cz + 3]); seg3([cx - 3, 0, cz + i * 0.2], [cx + 3, 0, cz + i * 0.2]); } ctx.stroke(); ctx.strokeStyle = 'rgba(255,220,140,0.16)'; ctx.beginPath(); for (let i = -14; i <= 14; i++) { seg3([cx + i * 0.2 + 0.03, 0, cz - 3], [cx + i * 0.2 + 0.03, 0, cz + 3]); } ctx.stroke(); ctx.restore(); }
}
function drawLensCore(t) {
  const [cx, , cz] = LC, on = ST.lamp, a = lensAngle(t);
  cyl(cx, 0, cz, 0.62, 0.9, [92, 78, 44], 16, { ink: true, r1: 0.5, sheen: 0.12, capCol: [150, 118, 56] }); cyl(cx, 0.9, cz, 0.58, 0.08, CR.brass, 16, { ink: true, r1: 0.56, sheen: 0.2 });
  // the Fresnel drum: stacked glass rings, glowing when the lamp is on
  const em = [255, 240, 205];
  for (let i = 0; i < 7; i++) { const y = 0.98 + i * 0.2; cyl(cx, y, cz, 0.68 - Math.abs(i - 3) * 0.04, 0.18, mixc([96, 138, 140], [236, 214, 150], on * 0.8), 18, { ink: true, em: em, emk: 0.12 + 0.3 * on, alpha: 0.8, r1: 0.64 - Math.abs(i - 3) * 0.04, cap: false }); }
  cyl(cx, 2.4, cz, 0.7, 0.08, CR.brass, 18, { ink: true, r1: 0.5, sheen: 0.2 }); cyl(cx, 2.48, cz, 0.12, 0.16, CR.brass, 12, { ink: true });
  // bullseye panels (the two lenses that throw the beams)
  for (const k of [0, 1]) { const th = a + k * Math.PI, nx = Math.cos(th), nz = Math.sin(th), tx = -nz, tz = nx; const r = 0.72, hw = 0.3; const q = [[cx + nx * r - tx * hw, 1.15, cz + nz * r - tz * hw], [cx + nx * r + tx * hw, 1.15, cz + nz * r + tz * hw], [cx + nx * r + tx * hw, 2.3, cz + nz * r + tz * hw], [cx + nx * r - tx * hw, 2.3, cz + nz * r - tz * hw]]; const s = fillPoly(q, rgb(mixc([60, 90, 100], [255, 250, 225], on)), INK, 2.4);
    if (s) { for (let j = 1; j < 4; j++) { ctx.strokeStyle = `rgba(30,20,6,${0.35})`; ctx.lineWidth = 1.5; ctx.beginPath(); seg3([cx + nx * r - tx * hw, 1.15 + j * 0.29, cz + nz * r - tz * hw], [cx + nx * r + tx * hw, 1.15 + j * 0.29, cz + nz * r + tz * hw]); ctx.stroke(); } } if (on > 0.02) drawGlow([cx + nx * r, 1.72, cz + nz * r], 4.0, [255, 244, 210], 0.9 * on); }
  if (on > 0.02) { drawGlow([cx, 1.7, cz], 5.5, [255, 240, 200], 0.55 * on); drawGlow([cx, 1.7, cz], 1.6, [255, 255, 240], 0.9 * on); }
}
function drawLampShell(t, opt = {}) { // parapet, glass cage, roof, switch panel, gallery rail
  const [cx, , cz] = LC, N = 12;
  for (let k = 0; k < N; k++) { const t0 = A0 + k * 2 * Math.PI / N, t1 = t0 + 2 * Math.PI / N, am = (t0 + t1) / 2; if (nearSeg(cx, cz, RL, am)) continue; const a = [cx + RL * Math.cos(t0), 0, cz + RL * Math.sin(t0)], b = [cx + RL * Math.cos(t1), 0, cz + RL * Math.sin(t1)];
    faceDraw([a, b, [b[0], 0.95, b[2]], [a[0], 0.95, a[2]]], [-Math.cos(am), 0, -Math.sin(am)], [132, 136, 146], { noink: true, tex: 'metal', both: true, seed: 90 + k });
    faceDraw([a, b, [b[0], 0.95, b[2]], [a[0], 0.95, a[2]]], [Math.cos(am), 0, Math.sin(am)], [132, 136, 146], { noink: true, tex: 'metal', both: true, seed: 90 + k });
    // glass pane: pale, with a diagonal reflective streak
    const g = [[a[0], 0.95, a[2]], [b[0], 0.95, b[2]], [b[0], 2.55, b[2]], [a[0], 2.55, a[2]]]; fillPoly(g, 'rgba(150,200,230,0.05)', null);
    const s = polyScreen(g); if (s.length > 2) { ctx.save(); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.clip(); const xs = s.map(p => p[0]), ys = s.map(p => p[1]); const gr = ctx.createLinearGradient(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)); gr.addColorStop(0.2, 'rgba(255,255,255,0)'); gr.addColorStop(0.4, `rgba(220,240,255,${0.07 + 0.1 * ST.lamp})`); gr.addColorStop(0.52, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); ctx.restore(); } }
  for (let k = 0; k < N; k++) { const th = A0 + k * 2 * Math.PI / N; if (nearSeg(cx, cz, RL, th)) continue; obox(cx + RL * Math.cos(th), 0.95, cz + RL * Math.sin(th), 0.08, 1.7, 0.08, -th, CR.brass, { lw: 1.8, sheen: 0.2 }); }
  // roof ring + dome
  for (let k = 0; k < N; k++) { const t0 = A0 + k * 2 * Math.PI / N, t1 = t0 + 2 * Math.PI / N, am = (t0 + t1) / 2; if (nearSeg(cx, cz, RL, am)) continue; const a = [cx + (RL + 0.1) * Math.cos(t0), 2.55, cz + (RL + 0.1) * Math.sin(t0)], b = [cx + (RL + 0.1) * Math.cos(t1), 2.55, cz + (RL + 0.1) * Math.sin(t1)], c2 = [cx + 0.25 * Math.cos(t1), 3.7, cz + 0.25 * Math.sin(t1)], d = [cx + 0.25 * Math.cos(t0), 3.7, cz + 0.25 * Math.sin(t0)]; faceDraw([a, b, c2, d], [-Math.cos(am) * 0.6, 0.8, -Math.sin(am) * 0.6], [92, 118, 104], { both: true, lw: 1.4, tex: 'metal', seed: 120 + k }); }
}
function drawSwitch(opt = {}) {
  const [cx, , cz] = LC;
  // switch panel on the wall (z+)
  const px = cx - 0.55, pz = cz + RL - 0.12; obox(px, 0.95, pz, 0.75, 0.85, 0.08, 0, [60, 62, 68], { lw: 2.2, tex: 'metal', seed: 4 });
  const lv = opt.lever !== undefined ? opt.lever : 1; const ang = lerp(-0.8, 0.8, 1 - lv); // 1 = up (on)
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round'; const b0 = proj([px, 1.35, pz - 0.07]), b1 = proj([px + Math.sin(ang) * 0.3, 1.35 + Math.cos(ang) * 0.3, pz - 0.12]); if (b0 && b1) { ctx.beginPath(); ctx.moveTo(b0[0], b0[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke(); ctx.strokeStyle = '#c8a050'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#b3342e'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(b1[0], b1[1], 12 * CAM.F / 1500 * (6 / Math.max(1, b0[2])) + 4, 0, 7); ctx.fill(); ctx.stroke(); }
  // the little green "ON" pilot lamp
  drawGlow([px + 0.25, 1.7, pz - 0.08], 0.5, ST.lamp > 0.5 ? [120, 255, 140] : [255, 70, 50], 0.8);
}
function drawGallery(t) {
  const [cx, , cz] = LC; floorDisc(cx, -0.06, cz, 3.7, [64, 66, 70], 40);
  if (pathDisc(cx, -0.06, cz, 3.7, 40)) { ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(6,8,12,0.5)'; ctx.lineWidth = 1.6; ctx.beginPath(); for (let i = -20; i <= 20; i++) { seg3([cx + i * 0.25, -0.06, cz - 4], [cx + i * 0.25, -0.06, cz + 4]); } ctx.stroke(); ctx.restore(); }
  const R = 3.55; ctx.lineJoin = 'round'; for (const [y, w] of [[1.1, 6], [0.62, 4]]) { ctx.strokeStyle = INK; ctx.lineWidth = w + 4; let pen = false; ctx.beginPath(); for (let i = 0; i <= 48; i++) { const ag = i / 48 * 6.2832, p = proj([cx + R * Math.cos(ag), y, cz + R * Math.sin(ag)]); if (!p || nearSeg(cx, cz, R, ag)) { pen = false; continue; } pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; } ctx.stroke(); ctx.strokeStyle = 'rgba(90,100,106,0.95)'; ctx.lineWidth = w; ctx.stroke(); }
  for (let i = 0; i < 36; i++) { const a = i / 36 * 6.2832; if (nearSeg(cx, cz, R, a)) continue; obox(cx + R * Math.cos(a), -0.06, cz + R * Math.sin(a), 0.045, 1.2, 0.045, 0, [74, 80, 86], { lw: 1.3 }); }
}
// ---------- the tower, the rocks and the sea seen from outside ----------
function drawTower(t) {
  const [cx, , cz] = LC; const hgt = 30, bands = 6;
  for (let b = 0; b < bands; b++) { const y0 = SEA + 1 + b * ((hgt - 1) / bands), rr0 = 3.7 - b * 0.1, rr1 = 3.7 - (b + 1) * 0.1; cyl(cx, y0, cz, rr0, (hgt - 1) / bands, b % 2 ? [226, 220, 204] : [168, 46, 42], 20, { r1: rr1, tex: 'plaster', capCol: [200, 196, 184], seed: 300 + b }); }
  for (const [y, rr] of [[-9, 3.2], [-17, 3.3], [-24, 3.5]]) { // dark slit windows, a lit one low down
    for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832; if (Math.abs(((a - Math.atan2(CAM.C[2] - cz, CAM.C[0] - cx)) + 9.42) % 6.2832 - 3.14) > 0.5) continue; obox(cx + rr * Math.cos(a), y, cz + rr * Math.sin(a), 0.5, 1.1, 0.12, -a, [10, 14, 22], { noink: false, lw: 2 }); } }
  cyl(cx, -0.9, cz, 3.7, 0.9, [62, 64, 70], 20, { ink: true, r1: 4.1, capCol: [60, 62, 68] }); cyl(cx, -0.1, cz, 3.8, 0.1, [50, 52, 58], 20, { ink: true });
  // the rock the tower stands on, grass on top, surf at its foot
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.2832 + 0.3, rr = 5 + 3 * hsh(i + 2); cyl(cx + Math.cos(a) * rr, SEA - 3, cz + Math.sin(a) * rr, 3.6 + 2 * hsh(i), 5 + 4 * hsh(i + 7), [58, 62, 66], 7, { r1: 1.6 + hsh(i + 3), ink: true, tex: 'stone', seed: 400 + i, capCol: [38, 62, 50] }); }
  cyl(cx, SEA - 1, cz, 6.5, 3, [60, 66, 70], 12, { r1: 4.3, ink: true, tex: 'stone', seed: 480, capCol: [40, 64, 52] });
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.2832 + t * 0.05, rr = 11 + 3 * Math.sin(t * 0.8 + i * 2.1); drawGlow([cx + Math.cos(a) * rr, SEA + 0.4, cz + Math.sin(a) * rr], 5 + 2 * Math.sin(t + i), [200, 230, 245], 0.2); }
}
function drawCottage(t, candle) { // across the bay: hill, cottage, a single warm window
  const bx = -110, bz = -70, y = SEA;
  const hz = zz => bz + zz - bx; // hills stand in a plane facing the lighthouse (+x), so they read from where the camera looks
  const hill = [[160, 0], [120, 16], [60, 9], [20, 20], [-70, 8], [-140, 14], [-190, 0]].map(([xx, yy]) => [bx - 40, y + yy, bz + xx]); fillPoly(hill, rgb(mixc([14, 26, 30], [30, 54, 64], 0.2)), null);
  const hill2 = [[120, 0], [80, 7], [30, 4], [-30, 10], [-90, 5], [-130, 0]].map(([xx, yy]) => [bx - 12, y + 2 + yy * 0.6, bz + xx]); fillPoly(hill2, rgb(mixc([10, 20, 24], [22, 40, 48], 0.2)), null);
  const X0 = bx + 3, Y0 = y + 5, Zc = bz + 4, hw = 3.4, wh = 3.4, pk = 5.8, fogc = [20, 36, 48]; const fb = c => mixc(c, fogc, 0.45);
  // long side walls + roof, the gable end faces the lighthouse (+x)
  fillPoly([[X0 - 4, Y0, Zc + hw], [X0, Y0, Zc + hw], [X0, Y0 + wh, Zc + hw], [X0 - 4, Y0 + wh, Zc + hw]], rgb(fb([44, 46, 52])), null);
  fillPoly([[X0 - 4, Y0 + wh, Zc - hw - 0.4], [X0 + 0.5, Y0 + wh - 0.1, Zc - hw - 0.4], [X0 + 0.5, Y0 + pk + 0.1, Zc], [X0 - 4, Y0 + pk, Zc]], rgb(fb([34, 28, 32])), null);
  fillPoly([[X0 - 4, Y0 + wh, Zc + hw + 0.4], [X0 + 0.5, Y0 + wh - 0.1, Zc + hw + 0.4], [X0 + 0.5, Y0 + pk + 0.1, Zc], [X0 - 4, Y0 + pk, Zc]], rgb(fb([46, 38, 42])), null);
  const gab = [[X0, Y0, Zc - hw], [X0, Y0, Zc + hw], [X0, Y0 + wh, Zc + hw], [X0, Y0 + pk, Zc], [X0, Y0 + wh, Zc - hw]]; fillPoly(gab, rgb(fb([74, 70, 66])), 'rgba(0,0,0,0.5)', 1.5);
  for (let k = 0; k < 6; k++) fillPoly([[X0 + 0.01, Y0 + 0.5 * k + 0.5, Zc - hw], [X0 + 0.01, Y0 + 0.5 * k + 0.5, Zc + hw]], null, 'rgba(0,0,0,0.12)', 1);
  fillPoly([[X0 + 0.02, Y0, Zc + 1.4], [X0 + 0.02, Y0, Zc + 2.5], [X0 + 0.02, Y0 + 2.2, Zc + 2.5], [X0 + 0.02, Y0 + 2.2, Zc + 1.4]], rgb(fb([40, 26, 20])), 'rgba(0,0,0,0.6)', 1.5); // door
  const win = [[X0 + 0.03, Y0 + 1.0, Zc - 1.9], [X0 + 0.03, Y0 + 1.0, Zc - 0.4], [X0 + 0.03, Y0 + 2.5, Zc - 0.4], [X0 + 0.03, Y0 + 2.5, Zc - 1.9]];
  const fl = 0.8 + 0.2 * Math.sin(t * 8) * Math.sin(t * 3.1); fillPoly(win, rgb(mixc([255, 170, 80], [255, 224, 150], fl * 0.5), 0.5 + 0.5 * candle), 'rgba(20,10,6,0.9)', 2.5);
  fillPoly([[X0 + 0.04, Y0 + 1.75, Zc - 1.9], [X0 + 0.04, Y0 + 1.75, Zc - 0.4]], null, 'rgba(20,10,6,0.9)', 2); fillPoly([[X0 + 0.04, Y0 + 1.0, Zc - 1.15], [X0 + 0.04, Y0 + 2.5, Zc - 1.15]], null, 'rgba(20,10,6,0.9)', 2);
  fillPoly([[X0 - 3.6, Y0 + wh, Zc + 0.6], [X0 - 2.6, Y0 + wh, Zc + 0.6], [X0 - 2.6, Y0 + pk + 1.2, Zc + 0.6], [X0 - 3.6, Y0 + pk + 1.2, Zc + 0.6]], rgb(fb([28, 24, 28])), null); // chimney
  for (let q = 0; q < 5; q++) drawGlow([X0 - 3.1 + q * 0.5 + 0.3 * Math.sin(t + q), Y0 + pk + 2 + q * 1.1, Zc + 0.6], 1.4 + q * 0.5, [120, 130, 140], 0.14);
  for (let k = 0; k < 5; k++) { const tz = Zc + (k - 2) * 6 + 3 * hsh(k + 3), tx = X0 - 9 - 3 * hsh(k); fillPoly([[tx, y + 4.4, tz - 1.6], [tx, y + 4.4, tz + 1.6], [tx, y + 4.4 + 5 + 2 * hsh(k + 7), tz]], rgb(fb([14, 24, 24])), null); }
  const wc = [X0 + 0.3, Y0 + 1.75, Zc - 1.15];
  drawGlow(wc, 9 + 24 * candle, [255, 190, 100], 0.2 + 0.7 * candle); drawGlow(wc, 3.4 + 8 * candle, [255, 235, 190], 0.25 + 0.65 * candle);
  // the moon-lit path down to the shore
  fillPoly([[bx - 1, y + 4, bz + 8], [bx + 1.2, y + 4, bz + 8], [bx + 9, y, bz + 28], [bx - 6, y, bz + 28]], 'rgba(90,110,120,0.22)', null);
}
function drawBeams(t, strength = 1) {
  const [cx, , cz] = LC, on = ST.lamp * strength; if (on < 0.02) return; const a = lensAngle(t);
  for (const k of [0, 1]) { const th = a + k * Math.PI, nx = Math.cos(th), nz = Math.sin(th), tx = -nz, tz = nx, L = 520;
    const dx = CAM.C[0] - cx, dz = CAM.C[2] - cz, along = dx * nx + dz * nz, perp = Math.abs(dx * tx + dz * tz), cy = Math.abs(CAM.C[1] - 1.72);
    const nearF = along < 0.5 ? 1 : Math.min(1, Math.hypot(perp, cy * 0.5) / 5) ** 1.5; // standing inside a beam must not white the frame out
    if (nearF < 0.03) continue;
    const ap = [cx + nx * 0.7, 1.72, cz + nz * 0.7], far = [cx + nx * L, 1.72 - 1.0, cz + nz * L];
    for (const [wd, al] of [[34, 0.12], [16, 0.16], [6, 0.22]]) {
      const q = [ap, [far[0] + tx * wd, far[1] + wd * 0.35, far[2] + tz * wd], [far[0] - tx * wd, far[1] + wd * 0.35, far[2] - tz * wd]]; const s = polyScreen(q); if (s.length < 3) continue;
      const p0 = proj(ap) || [W / 2, H / 2], p1 = proj(far); const ex = p1 ? p1[0] : p0[0] + (s[1][0] - p0[0]), ey = p1 ? p1[1] : p0[1] + (s[1][1] - p0[1]);
      const g = ctx.createLinearGradient(p0[0], p0[1], ex, ey); g.addColorStop(0, `rgba(255,244,210,${al * 3.2 * on * nearF})`); g.addColorStop(0.25, `rgba(255,240,200,${al * 1.2 * on * nearF})`); g.addColorStop(1, 'rgba(255,240,200,0)');
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.fill(); ctx.restore(); } }
}
