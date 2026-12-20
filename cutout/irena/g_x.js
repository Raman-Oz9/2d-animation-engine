// THE NURSE WHO SAVED 2,500 CHILDREN — Warsaw sets: ghetto wall & gate, apartment, garden, cell, road
'use strict';
Object.assign(MOODS, {
  grey: { top: [128, 134, 144], hz: [204, 200, 190], sun: [236, 228, 210], amb: [0.62, 0.62, 0.68], fog: [184, 184, 184], L: [240, 232, 220] },
  night: { top: [8, 12, 32], hz: [40, 48, 84], sun: [170, 190, 240], amb: [0.3, 0.33, 0.48], fog: [20, 26, 48], L: [150, 170, 230] },
  mist: { top: [120, 130, 150], hz: [240, 206, 182], sun: [255, 220, 180], amb: [0.55, 0.55, 0.62], fog: [210, 190, 184], L: [255, 220, 180] },
  warm: { top: [150, 170, 210], hz: [240, 224, 200], sun: [255, 240, 200], amb: [0.66, 0.65, 0.68], fog: [214, 210, 200], L: [255, 240, 210] },
});
const BRK = [132, 88, 72], OCH = [198, 172, 122], GRY = [152, 148, 142], PLA = [196, 178, 142];
const tproj = (p, f) => { const s = proj(p); return s; };
const lwAt = (p, k) => clamp(k * CAM.F / Math.max(1, p[2]), 1, 5);

// ---------- small painted things ----------
function babyBundle(p, size, t, o = {}) { // a swaddled child, face toward the camera
  const s = proj(p); if (!s) return; const r = size * CAM.F / s[2]; if (r < 3) return;
  ctx.save(); ctx.translate(s[0], s[1]); ctx.lineJoin = 'round';
  ctx.fillStyle = rgb(o.blanket || [226, 214, 190]); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * 0.05);
  ctx.beginPath(); ctx.ellipse(0, r * 0.18, r * 0.62, r * 0.78, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,100,80,0.45)'; ctx.lineWidth = Math.max(1, r * 0.03); ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.3); ctx.quadraticCurveTo(0, r * 0.55, r * 0.5, r * 0.25); ctx.stroke();
  const hy = -r * 0.45; ctx.fillStyle = rgb([236, 196, 166]); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * 0.05);
  ctx.beginPath(); ctx.ellipse(0, hy, r * 0.42, r * 0.44, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = rgb(o.hair || [120, 84, 52]); ctx.beginPath(); ctx.ellipse(0, hy - r * 0.2, r * 0.42, r * 0.24, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.2, r * 0.045); ctx.lineCap = 'round';
  const aw = o.awake ? 1 : 0;
  for (const sd of [-1, 1]) { ctx.beginPath(); if (aw) { ctx.fillStyle = '#2a1a12'; ctx.arc(sd * r * 0.16, hy + r * 0.02, r * 0.045, 0, 7); ctx.fill(); } else { ctx.arc(sd * r * 0.16, hy, r * 0.07, 0.2, Math.PI - 0.2); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(255,120,130,0.35)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * r * 0.28, hy + r * 0.12, r * 0.08, r * 0.05, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(150,60,70,0.9)'; ctx.lineWidth = Math.max(1.2, r * 0.04); ctx.beginPath(); ctx.arc(0, hy + r * 0.2, r * 0.07, 0.3, Math.PI - 0.3); ctx.stroke();
  ctx.restore();
}
function toolbox(x, z, o = {}) { // wooden tool chest; o.open 0..1 lifts the lid, o.baby shows a child inside
  const op = o.open || 0, y0 = o.y || 0, rot = o.rot || 0;
  obox(x, y0, z, 0.95, 0.42, 0.45, rot, [128, 96, 62], { tex: 'plank', dim: [0.95, 0.42], lw: 1.2 });
  // lid hinged at the back
  const a = op * 1.7, c = Math.cos(rot), s = Math.sin(rot); const hz = -0.225, ly = y0 + 0.42;
  const P = (lx, ly2, lz) => { const yy = ly2 * Math.cos(a) + lz * Math.sin(a), zz = -ly2 * Math.sin(a) + lz * Math.cos(a); const zl = hz + zz, xl = lx; return [x + xl * c + zl * s, ly + yy, z - xl * s + zl * c]; };
  const q = [[-0.475, 0, 0], [0.475, 0, 0], [0.475, 0, 0.45], [-0.475, 0, 0.45]].map(v => P(v[0], v[1], v[2]));
  faceDraw([q[0], q[1], q[2], q[3]], [Math.sin(a) * 0.0, Math.cos(a), -Math.sin(a)], [118, 88, 58], { both: true, lw: 1.2, tex: 'plank', dim: [0.95, 0.45] });
  const hnd = P(0, 0.06, 0.225); const hp2 = proj(hnd); if (hp2) { ctx.strokeStyle = '#2a2a30'; ctx.lineWidth = lwAt(hp2, 0.006); ctx.beginPath(); ctx.arc(hp2[0], hp2[1], 0.14 * CAM.F / hp2[2], Math.PI, 0); ctx.stroke(); }
  if (o.baby && op > 0.2) babyBundle([x, y0 + 0.5, z + 0.12], 0.3 * Math.min(1, op * 1.6), o.t || 0, { awake: o.awake });
}
function sack(x, z, o = {}) { // painted burlap sack, rope-tied neck, a small head peeking out
  const p = proj([x, 0, z]); if (!p) return; const R = 0.42 * CAM.F / p[2]; ctx.save(); ctx.translate(p[0], p[1]); ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0, 0, R * 0.8, R * 0.2, 0, 0, 7); ctx.fill();
  const g = ctx.createLinearGradient(-R, 0, R, 0); g.addColorStop(0, 'rgb(150,120,78)'); g.addColorStop(0.5, 'rgb(196,166,116)'); g.addColorStop(1, 'rgb(140,112,72)'); ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, R * 0.035);
  ctx.beginPath(); ctx.moveTo(-R * 0.18, -R * 1.5); ctx.bezierCurveTo(-R * 0.35, -R * 1.2, -R * 0.95, -R * 0.9, -R * 0.9, -R * 0.35); ctx.bezierCurveTo(-R * 0.88, 0, -R * 0.5, R * 0.02, 0, R * 0.02); ctx.bezierCurveTo(R * 0.5, R * 0.02, R * 0.88, 0, R * 0.9, -R * 0.35); ctx.bezierCurveTo(R * 0.95, -R * 0.9, R * 0.35, -R * 1.2, R * 0.18, -R * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(80,56,30,0.35)'; ctx.lineWidth = Math.max(1, R * 0.02); for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.moveTo(-R * 0.7 + k * R * 0.18, -R * 0.1); ctx.lineTo(-R * 0.55 + k * R * 0.14, -R * 0.95); ctx.stroke(); }
  ctx.restore();
  if (o.baby) babyBundle([x, 0.74, z + 0.03], 0.3, o.t || 0, { blanket: [176, 148, 100] });
  ctx.save(); ctx.translate(p[0], p[1] - R * 1.38); ctx.strokeStyle = '#4a3420'; ctx.lineWidth = Math.max(2, R * 0.05); ctx.beginPath(); ctx.ellipse(0, 0, R * 0.2, R * 0.05, 0, 0, 7); ctx.stroke(); ctx.restore();
}
function jar(x, y, z, s = 1, o = {}) {
  const r = 0.085 * s, h = 0.26 * s; cyl(x, y, z, r, h, [196, 224, 230], 10, { alpha: 0.5, noink: true, cap: false });
  if (o.slip !== false) cyl(x, y + 0.03 * s, z, r * 0.3, h * 0.78, [244, 236, 210], 6, { noink: true });
  cyl(x, y + h, z, r * 0.82, 0.04 * s, [190, 160, 70], 10, { ink: true });
  const p = proj([x, y + h * 0.55, z]); if (p) { ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(p[0] - r * 0.5 * CAM.F / p[2], p[1], r * 0.14 * CAM.F / p[2], h * 0.32 * CAM.F / p[2], 0, 0, 7); ctx.fill(); ctx.restore(); }
  if (o.glow) drawGlow([x, y + h * 0.5, z], 0.5 * s, [255, 230, 170], o.glow);
}
function slip(x, y, z, rot, w = 0.18, h = 0.1) { obox(x, y, z, w, 0.008, h, rot, [244, 236, 210], { lw: 0.8 }); const c = Math.cos(rot), s = Math.sin(rot); for (let k = -1; k <= 1; k++) { const a = proj([x - w * 0.34 * c + k * 0.025 * s, y + 0.01, z + w * 0.34 * s + k * 0.025 * c]), b = proj([x + w * 0.34 * c + k * 0.025 * s, y + 0.01, z - w * 0.34 * s + k * 0.025 * c]); if (a && b) { ctx.strokeStyle = 'rgba(40,30,30,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
function wheel(p3, r) { const p = proj(p3); if (!p) return; const R = r * CAM.F / p[2]; ctx.fillStyle = '#1b1b1d'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6a6a70'; ctx.beginPath(); ctx.arc(p[0], p[1], R * 0.42, 0, 7); ctx.fill(); }
function van(x, z, o = {}) { // delivery van, nose toward +x (flip: toward -x); o.rear opens the back doors, o.under shows the hidden floor box
  const f = o.flip ? -1 : 1, body = [78, 96, 108], dk = [54, 66, 76];
  obox(x, 0.42, z, 4.0, 0.2, 1.8, 0, [30, 30, 34], { lw: 1.2 });
  obox(x - 0.5 * f, 0.6, z, 2.7, 1.55, 1.85, 0, body, { lw: 1.4, tex: 'plank', dim: [2.7, 1.55], seed: 4 });
  obox(x + 1.4 * f, 0.6, z, 1.3, 1.15, 1.85, 0, dk, { lw: 1.4 }); obox(x + 1.9 * f, 1.25, z, 0.1, 0.5, 1.6, 0, [170, 200, 216], { noink: true });
  obox(x + 2.05 * f, 0.5, z, 0.12, 0.3, 1.6, 0, [40, 40, 44], { noink: true });
  for (const dx of [-1.3, 1.4]) for (const sd of [-0.95, 0.95]) wheel([x + dx * f, 0.42, z + sd], 0.42);
  if (o.under) { obox(x - 1.0 * f, 0.25, z, 1.8, 0.18, 1.1, 0, [40, 34, 30], { lw: 1.2 }); }
  if (o.rear) { const a = o.rear * 1.5; const rx = x - 1.85 * f; obox(rx - 0.02 * f, 0.6, z, 0.05, 1.5, 1.7, 0, [20, 18, 18], { noink: true }); for (const sd of [-1, 1]) { const dx = Math.sin(a) * 0.85 * -f, dz = Math.cos(a) * 0.85 * sd; faceDraw([[rx, 0.62, z + sd * 0.0], [rx + dx, 0.62, z + sd * 0.85 - (sd * (0.85 - Math.abs(dz)))], [rx + dx, 2.0, z + sd * 0.85 - (sd * (0.85 - Math.abs(dz)))], [rx, 2.0, z]], [-f, 0, 0], body, { both: true, lw: 1.2 }); } }
}
function lampPost(x, z, t, on = 1) { cyl(x, 0, z, 0.07, 3.4, [38, 40, 44], 7, {}); obox(x - 0.18, 3.35, z - 0.18, 0.36, 0.34, 0.36, 0, [60, 62, 66], { lw: 1.2 }); if (on) { drawGlow([x, 3.55, z], 3.4, [255, 214, 150], 0.5); drawGlow([x, 3.55, z], 1.2, [255, 240, 200], 0.6); } }
function barbed(x0, x1, y, z) { ctx.save(); ctx.strokeStyle = 'rgba(16,16,20,0.92)'; ctx.lineCap = 'round'; let a = null; ctx.beginPath(); let first = true; let w = 1.5;
  for (let x = x0, k = 0; x <= x1; x += 0.2, k++) { const p = proj([x, y + (k % 2 ? 0.3 : 0), z]); if (!p) { first = true; continue; } w = lwAt(p, 0.0045); first ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); first = false; }
  ctx.lineWidth = w; ctx.stroke(); ctx.beginPath(); first = true; for (let x = x0; x <= x1; x += 0.6) { const p = proj([x, y + 0.15, z]); if (!p) { first = true; continue; } first ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); first = false; } ctx.stroke(); ctx.restore(); }
function tenement(x, z, w, h, col, seed, litP) {
  obox(x, 0, z, w, h, 6, 0, col, { tex: 'brick', dim: [w, h], seed, lw: 1.3 }); obox(x, h, z, w + 0.3, 0.25, 6.3, 0, mixc(col, [60, 50, 44], 0.5), { lw: 1.2 });
  const fz = z + 3.03, cols = Math.max(2, Math.floor(w / 1.7)), rows = Math.floor((h - 1.0) / 1.9);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wx = x - w / 2 + (c + 0.5) * (w / cols) - 0.4, wy = 1.0 + r * 1.9, lit = hsh(seed * 7 + r * 13 + c * 5) < litP; const base = lit ? [255, 214, 130] : [46, 52, 66];
    faceDraw([[wx - 0.07, wy - 0.07, fz], [wx + 0.87, wy - 0.07, fz], [wx + 0.87, wy + 1.27, fz], [wx - 0.07, wy + 1.27, fz]], [0, 0, 1], [90, 76, 64], { noink: true });
    faceDraw([[wx, wy, fz + 0.01], [wx + 0.8, wy, fz + 0.01], [wx + 0.8, wy + 1.2, fz + 0.01], [wx, wy + 1.2, fz + 0.01]], [0, 0, 1], base, { noink: true, em: lit ? [255, 200, 120] : null, emk: 0.5 });
    obox(wx + 0.4, wy + 0.55, fz + 0.01, 0.05, 1.2, 0.03, 0, [90, 76, 64], { noink: true });
    obox(wx + 0.4, wy - 0.12, fz + 0.04, 1.0, 0.07, 0.16, 0, [150, 140, 126], { lw: 0.8 });
    if (hsh(seed * 3 + r + c * 7) < 0.55) for (const sd of [-1, 1]) obox(wx + 0.4 + sd * 0.56, wy, fz + 0.03, 0.2, 1.2, 0.05, 0, [70, 96, 78], { lw: 0.8 });
    if (lit) { faceDraw([[wx, wy, fz + 0.02], [wx + 0.22, wy, fz + 0.02], [wx + 0.22, wy + 1.2, fz + 0.02], [wx, wy + 1.2, fz + 0.02]], [0, 0, 1], [190, 110, 70], { noink: true, alpha: 0.7 }); if (hsh(seed + r + c) < 0.3) { ctx.fillStyle = 'rgba(30,18,10,0.7)'; const p = proj([wx + 0.5, wy + 0.5, fz + 0.03]); if (p) { const R = 0.14 * CAM.F / p[2]; ctx.beginPath(); ctx.arc(p[0], p[1] - R * 0.7, R * 0.55, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(p[0], p[1] + R * 0.55, R * 0.95, R * 0.85, 0, Math.PI, 0); ctx.fill(); } } } }
  faceDraw([[x - w / 2 - 0.15, h + 0.25, z + 3.15], [x + w / 2 + 0.15, h + 0.25, z + 3.15], [x + w / 2 + 0.15, h + 1.9, z + 0.2], [x - w / 2 - 0.15, h + 1.9, z + 0.2]], [0, 0.6, 1], [148, 74, 56], { tex: 'brick', dim: [w, 2.2], seed: seed + 5, lw: 1 });
  obox(x + w * 0.28, h + 0.8, z + 1.0, 0.7, 1.5, 0.7, 0, [104, 72, 62], { tex: 'brick', dim: [0.7, 1.5], seed: seed + 9, lw: 1 }); obox(x + w * 0.28, h + 2.25, z + 1.0, 0.86, 0.12, 0.86, 0, [70, 56, 52], { lw: 0.9 });
  if (hsh(seed) < 0.7) smoke(x + w * 0.28 + 0.35, h + 2.4, z + 1.35, seed * 3.1 + ST.t, 1);
  if (hsh(seed + 2) < 0.6 && h > 7) { const by = 3.0, bz = z + 3.4; obox(x - w * 0.2, by, bz - 0.2, 1.8, 0.12, 0.8, 0, [96, 88, 82], { lw: 0.9 }); for (let k = 0; k <= 8; k++) obox(x - w * 0.2 - 0.85 + k * 0.21, by + 0.12, bz + 0.18, 0.03, 0.8, 0.03, 0, [40, 40, 44], { noink: true }); obox(x - w * 0.2, by + 0.9, bz + 0.18, 1.8, 0.04, 0.05, 0, [40, 40, 44], { noink: true }); }
}
function posterCol(x, z, o = {}) { // advertising column plastered with posters; o.names shows the death-notice poster
  cyl(x, 0, z, 0.95, 0.35, [60, 70, 62], 14, { ink: true }); cyl(x, 0.35, z, 0.9, 2.5, [214, 200, 170], 14, { ink: true }); cyl(x, 2.85, z, 1.0, 0.18, [60, 70, 62], 14, { r1: 0.75, ink: true });
  for (let k = 0; k < 14; k++) { const a0 = k / 14 * 6.2832 + 0.2, a1 = (k + 1) / 14 * 6.2832 + 0.2, am = (a0 + a1) / 2; const col = k % 4 === 0 ? [176, 40, 40] : k % 4 === 1 ? [226, 214, 180] : k % 4 === 2 ? [210, 180, 100] : [160, 170, 180];
    faceDraw([[x + 0.905 * Math.cos(a0), 0.7 + (k % 3) * 0.08, z + 0.905 * Math.sin(a0)], [x + 0.905 * Math.cos(a1), 0.7 + (k % 3) * 0.08, z + 0.905 * Math.sin(a1)], [x + 0.905 * Math.cos(a1), 2.5 - (k % 2) * 0.2, z + 0.905 * Math.sin(a1)], [x + 0.905 * Math.cos(a0), 2.5 - (k % 2) * 0.2, z + 0.905 * Math.sin(a0)]], [Math.cos(am), 0, Math.sin(am)], col, { lw: 0.8 }); }
  if (o.names) { // a big red death-notice facing +z
    const P = surfB(x, 1.6, z + 0.93, 1.5, 1.7); plaque(P, 1.5, 1.7, lw => { ctx.fillStyle = '#c0332e'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#1a0c0c'; ctx.lineWidth = lw * 2; ctx.strokeRect(4, 4, 92, 92);
      TX('OBWIESZCZENIE', 50, 13, 86, 11, 'bold #px Anton, Impact', '#fff'); TX('WYKONANO WYROK', 50, 27, 86, 8, '#px Anton, Impact', '#f6e6d0');
      ctx.strokeStyle = 'rgba(255,240,230,0.7)'; ctx.lineWidth = lw * 1.2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(12, 42 + i * 8); ctx.lineTo(i === 2 ? 70 : 88 - (i % 3) * 8, 42 + i * 8); ctx.stroke(); }
      ctx.fillStyle = 'rgba(30,6,6,0.9)'; ctx.fillRect(10, 56, 80, 8); TX('IRENA SENDLEROWA', 50, 60, 76, 6.4, '#px Anton, Impact', '#fff'); }); }
}

// ---------- the sets ----------
function cobbles(x0, x1, z0, z1, col) { for (let x = x0; x < x1; x += 6) for (let z = z0; z < z1; z += 6) faceDraw([[x, 0, z + 6], [x + 6, 0, z + 6], [x + 6, 0, z], [x, 0, z]], [0, 1, 0], col.map(v => v * (0.94 + 0.1 * hsh(x * 1.7 + z * 3.1))), { tex: 'cobble', dim: [6, 6], seed: 3 + x + z, noink: true }); }
function sceneStreet(t, o = {}) {
  MOOD = MOODS[o.mood || 'grey']; const M = MOOD; LIGHTS = [{ p: [-30, 24, 30], c: M.L, k: 0.7, r: 130 }, { p: [-6, 3.4, -1], c: [255, 214, 150], k: 0.4, r: 8, f: 1 }, { p: [6, 3.4, -1], c: [255, 214, 150], k: 0.4, r: 8, f: 1 }]; AMB = M.amb; FOGC = M.fog; FOG0 = 34; FOG1 = 120; ST.flick = 0;
  skyM(t); const items = [], push = (d, f) => items.push({ d, f });
  cobbles(-36, 36, -30, 18, [118, 114, 106]); for (let z = -4.2; z < 18; z += 5) faceDraw([[-2.2, 0.01, z + 3], [2.2, 0.01, z + 3], [2.2, 0.01, z], [-2.2, 0.01, z]], [0, 1, 0], [138, 134, 126], { noink: true, tex: 'cobble', dim: [4.4, 3], seed: z + 9 });
  const gx = 1.8; // gate half-width
  push(distTo([0, 2, -5]), () => { // the Ghetto wall, with a gap for the gate
    obox(-13.9, 0, -5, 24.4, 3.3, 0.55, 0, BRK, { tex: 'brick', dim: [24.4, 3.3], seed: 11, lw: 1.3 }); obox(13.9, 0, -5, 24.4, 3.3, 0.55, 0, BRK, { tex: 'brick', dim: [24.4, 3.3], seed: 12, lw: 1.3 });
    obox(-13.9, 3.3, -5, 24.6, 0.12, 0.75, 0, [110, 70, 56], { noink: true }); obox(13.9, 3.3, -5, 24.6, 0.12, 0.75, 0, [110, 70, 56], { noink: true });
    for (const sd of [-1, 1]) { obox(sd * (gx + 0.35), 0, -5, 0.7, 3.9, 0.8, 0, [128, 80, 62], { tex: 'brick', dim: [0.7, 3.9], lw: 1.3 }); obox(sd * (gx + 0.35), 3.9, -5, 0.9, 0.18, 1.0, 0, [100, 70, 60], { lw: 1.2 }); }
    obox(0, 3.55, -5, gx * 2, 0.16, 0.5, 0, [44, 44, 50], { noink: true });
    barbed(-26, -gx - 0.7, 3.42, -5.1); barbed(gx + 0.7, 26, 3.42, -5.1); barbed(-gx - 0.5, gx + 0.5, 3.8, -5.1);
    // gate leaves (iron bars)
    const sw = (o.gate || 0) * 1.45; for (const sd of [-1, 1]) { const hx = sd * gx, ex = hx - sd * Math.cos(sw) * gx, ez = -5 + Math.sin(sw) * gx * 0.98; for (let k = 0; k <= 8; k++) { const u = k / 8; obox(lerp(hx, ex, u), 0, lerp(-5, ez, u), 0.05, 3.2, 0.05, 0, [38, 38, 44], { noink: true }); } const a = [hx, 3.0, -5], b = [ex, 3.0, ez], a2 = [hx, 0.4, -5], b2 = [ex, 0.4, ez]; for (const [p, q] of [[a, b], [a2, b2]]) { const s1 = proj(p), s2 = proj(q); if (s1 && s2) { ctx.strokeStyle = '#26262c'; ctx.lineWidth = lwAt(s1, 0.04); ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke(); } } }
    const P = surfB(-6.5, 1.9, -4.7, 2.6, 1.4); plaque(P, 2.6, 1.4, lw => { ctx.fillStyle = '#e8c640'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#111'; ctx.lineWidth = lw * 3; ctx.strokeRect(3, 3, 94, 94); TX('ACHTUNG', 50, 20, 84, 20, '#px Anton, Impact', '#111'); TX('SEUCHENGEBIET', 50, 46, 88, 20, '#px Anton, Impact', '#111'); TX('FLECKFIEBER', 50, 72, 84, 20, '#px Anton, Impact', '#a01818'); });
  });
  // ghetto tenements behind the wall
  push(distTo([0, 4, -13]), () => { const cols = [[164, 132, 98], [142, 110, 90], [178, 150, 112], [132, 120, 108], [158, 120, 92]]; for (let i = -5; i <= 5; i++) tenement(i * 7.2, -12.5 - (i % 2) * 1.2, 6.8, 8 + 2.5 * hsh(i + 3), cols[(i + 5) % 5], 20 + i, 0.2); });
  // near-side street: guard post, barrier, lamps, parked van, advertising column
  push(distTo([4.2, 1.2, -3.4]), () => { obox(4.4, 0, -3.4, 1.9, 2.4, 1.6, 0, [96, 100, 92], { tex: 'plank', dim: [1.9, 2.4], lw: 1.3 }); obox(4.4, 2.4, -3.4, 2.3, 0.2, 2.0, 0.0, [60, 62, 56], { lw: 1.3 }); obox(3.45, 1.0, -3.4, 0.06, 0.8, 1.0, 0, [210, 230, 240], { noink: true });
    const up = o.bar === undefined ? 1 : o.bar; const bx0 = gx + 0.3 - 0.0, ang = up * 1.1; const e1 = [bx0 + 0.6 + Math.cos(ang) * 3.0, 0.95 + Math.sin(ang) * 3.0, -2.5], s0 = proj([bx0 - 0.2, 0.95, -2.5]), s1 = proj(e1); if (s0 && s1) { for (let k = 0; k < 6; k++) { const u0 = k / 6, u1 = (k + 1) / 6, a = [lerp(bx0 - 0.2, e1[0], u0), lerp(0.95, e1[1], u0), -2.5], b = [lerp(bx0 - 0.2, e1[0], u1), lerp(0.95, e1[1], u1), -2.5], pa = proj(a), pb = proj(b); if (!pa || !pb) continue; ctx.strokeStyle = k % 2 ? '#e8e8e8' : '#c42a2a'; ctx.lineWidth = lwAt(pa, 0.085); ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke(); } } obox(bx0 - 0.4, 0, -2.5, 0.3, 1.0, 0.3, 0, [200, 200, 200], { lw: 1 }); });
  push(distTo([-9, 1.5, 2]), () => posterCol(-9, 2.0, { names: o.names }));
  push(distTo([-6, 2, -1]), () => { lampPost(-6.4, -1.5, t, 1); lampPost(7.4, -1.5, t, 1); });
  if (o.van) push(distTo([o.van.x, 1, o.van.z]), () => van(o.van.x, o.van.z, o.van));
  for (const [x, z, rot] of [[-3.5, -3.5, 0.2], [-2.6, -3.7, -0.3], [8.6, -3.8, 0.1]]) push(distTo([x, 0.3, z]), () => { obox(x, 0, z, 0.9, 0.5, 0.35, rot, [188, 168, 110], { lw: 1 }); });
  DET.street(push, t, o); (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}

function sceneApt(t, o = {}) {
  MOOD = MOODS[o.mood || 'night']; const M = MOOD; const lampK = o.lamp === undefined ? 1 : o.lamp;
  LIGHTS = [{ p: [0, 2.2, -2.4], c: [255, 196, 120], k: 1.0 * lampK, r: 9, f: 1 }, { p: [3.5, 2.2, -6], c: M.L, k: 0.3, r: 8 }]; AMB = [0.3 + 0.1 * (1 - lampK), 0.28 + 0.1 * (1 - lampK), 0.34 + 0.1 * (1 - lampK)]; FOGC = [18, 14, 14]; FOG0 = 20; FOG1 = 60; ST.flick = 1;
  ctx.fillStyle = 'rgb(20,16,16)'; ctx.fillRect(0, 0, W, H); const items = [], push = (d, f) => items.push({ d, f });
  for (let x = -8; x < 8; x += 4) for (let z = -8; z < 6; z += 4) faceDraw([[x, 0, z + 4], [x + 4, 0, z + 4], [x + 4, 0, z], [x, 0, z]], [0, 1, 0], [128, 92, 60], { tex: 'plank', dim: [4, 4], seed: x + z, noink: true });
  wallQ([-8, -7], [8, -7], 0, 4.2, [0, 0, 1], [204, 168, 126], 'paper', { dim: [16, 4.2], seed: 7 });
  faceDraw([[-8, 0, 6], [-8, 0, -7], [-8, 4.2, -7], [-8, 4.2, 6]], [1, 0, 0], [204, 168, 126], { tex: 'paper', dim: [13, 4.2], seed: 9, noink: true }); faceDraw([[8, 0, -7], [8, 0, 6], [8, 4.2, 6], [8, 4.2, -7]], [-1, 0, 0], [204, 168, 126], { tex: 'paper', dim: [13, 4.2], seed: 10, noink: true });
  faceDraw([[-8, 0.0, -6.97], [8, 0.0, -6.97], [8, 0.35, -6.97], [-8, 0.35, -6.97]], [0, 0, 1], [96, 70, 50], { noink: true });
  // window with the night outside
  push(distTo([3.6, 2.2, -6.9]), () => { obox(3.6, 1.1, -6.92, 1.9, 2.4, 0.12, 0, [236, 230, 212], { lw: 1.4 }); faceDraw([[2.75, 1.25, -6.84], [4.45, 1.25, -6.84], [4.45, 3.3, -6.84], [2.75, 3.3, -6.84]], [0, 0, 1], o.dayWin ? [190, 214, 236] : [22, 34, 74], { noink: true, em: o.dayWin ? [255, 244, 210] : [90, 120, 190], emk: 0.45 }); obox(3.6, 1.25, -6.8, 0.06, 2.05, 0.06, 0, [236, 230, 212], { noink: true }); obox(3.6, 2.25, -6.8, 1.7, 0.06, 0.06, 0, [236, 230, 212], { noink: true }); drawGlow([3.6, 2.3, -6.4], 5, o.dayWin ? [255, 240, 200] : [120, 150, 230], 0.28); });
  // shelf of jars on the back wall
  push(distTo([-4.2, 1.8, -6.7]), () => { obox(-4.2, 1.7, -6.6, 2.8, 0.07, 0.4, 0, [100, 72, 46], { lw: 1.2 }); obox(-4.2, 2.6, -6.6, 2.8, 0.07, 0.4, 0, [100, 72, 46], { lw: 1.2 }); const n = o.shelfJars === undefined ? 10 : o.shelfJars; for (let k = 0; k < n; k++) jar(-5.4 + (k % 5) * 0.55, k < 5 ? 1.77 : 2.67, -6.55, 1.0, { glow: 0.0 }); });
  // table, lamp, chairs, stove
  push(distTo([0, 0.9, -2.4]), () => { obox(0, 0.78, -2.4, 2.6, 0.1, 1.4, 0, [124, 90, 58], { tex: 'plank', dim: [2.6, 1.4], lw: 1.3 }); for (const [dx, dz] of [[-1.15, -0.55], [1.15, -0.55], [-1.15, 0.55], [1.15, 0.55]]) obox(dx, 0, -2.4 + dz, 0.12, 0.78, 0.12, 0, [100, 72, 46], { lw: 1 }); obox(0, 0.88, -2.4, 0.0, 0, 0, 0, [0, 0, 0], { noink: true });
    const jn = o.tableJars === undefined ? 4 : o.tableJars; for (let k = 0; k < jn; k++) jar(-0.9 + k * 0.38, 0.88, -2.7 + (k % 2) * 0.25, 1.0, { glow: 0.2 });
    const sn = o.slips === undefined ? 5 : o.slips; for (let k = 0; k < sn; k++) slip(0.2 + (k % 3) * 0.28, 0.885, -2.3 + Math.floor(k / 3) * 0.26, 0.3 * (k - 2), 0.2, 0.12);
    cyl(1.0, 0.88, -2.7, 0.11, 0.05, [90, 70, 40], 10, {}); cyl(1.0, 0.93, -2.7, 0.07, 0.26, [226, 224, 210], 10, { alpha: 0.5, noink: true }); flame([1.0, 1.12, -2.7], 0.5, t, 2); });
  push(distTo([-5.2, 1.0, -3]), () => { obox(-5.4, 0, -3.0, 1.3, 2.6, 1.3, 0, [214, 204, 180], { tex: 'flag', dim: [1.3, 2.6], lw: 1.3 }); obox(-5.4, 2.6, -3.0, 1.4, 0.12, 1.4, 0, [160, 150, 130], { lw: 1.2 }); });
  if (!o.bare) push(distTo([-2.4, 0.5, -1]), () => { obox(-2.5, 0, -1.2, 0.55, 0.5, 0.55, 0, [110, 78, 50], { lw: 1.1 }); obox(-2.5, 0.5, -1.45, 0.55, 0.7, 0.07, 0, [110, 78, 50], { lw: 1.1 }); });
  if (!o.bare) push(distTo([2.6, 0.5, -1]), () => { obox(2.4, 0, -1.2, 0.55, 0.5, 0.55, 0, [110, 78, 50], { lw: 1.1 }); obox(2.4, 0.5, -1.45, 0.55, 0.7, 0.07, 0, [110, 78, 50], { lw: 1.1 }); });
  push(distTo([6.2, 1, -4]), () => { obox(6.8, 0, -3.8, 1.4, 2.5, 0.2, 0, [100, 70, 48], { tex: 'plank', dim: [1.4, 2.5], lw: 1.3 }); });
  if (o.crate) push(distTo([5, 0.3, -1]), () => { obox(5, 0, -1, 1.1, 0.7, 0.8, 0.2, [128, 96, 64], { tex: 'plank', dim: [1.1, 0.7], lw: 1.2 }); });
  DET.apt(push, t, o); (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}

function appleTree(x, z, t, o = {}) {
  cyl(x, 0, z, 0.3, 1.9, [78, 56, 40], 9, { r1: 0.22 }); for (const [a, l, h] of [[-0.7, 1.2, 2.5], [0.8, 1.3, 2.6], [0.1, 0.9, 3.0]]) { const p0 = proj([x, 1.8, z]), p1 = proj([x + Math.sin(a) * l, h, z + 0.1]); if (p0 && p1) { ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = lwAt(p0, 0.2) + 3; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.strokeStyle = 'rgb(80,58,42)'; ctx.lineWidth = lwAt(p0, 0.2); ctx.stroke(); } }
  const cl = [[0, 3.6, 0, 1.9], [-1.4, 3.1, 0.2, 1.4], [1.5, 3.2, -0.1, 1.5], [-0.6, 4.3, 0, 1.3], [0.9, 4.2, 0.1, 1.2], [0, 3.0, 0.7, 1.2], [-2.0, 2.7, 0, 0.9], [2.1, 2.8, 0.1, 0.9]];
  const col = o.bare ? null : (o.mood === 'night' ? [30, 60, 46] : [70, 118, 64]);
  if (col) for (const [dx, dy, dz, r] of cl) { const p = proj([x + dx, dy, z + dz]); if (!p) continue; const R = r * CAM.F / p[2]; const g = ctx.createRadialGradient(p[0] - R * 0.3, p[1] - R * 0.3, R * 0.1, p[0], p[1], R); g.addColorStop(0, rgb(lit(col, 1.35))); g.addColorStop(1, rgb(col.map(v => v * 0.7))); ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, R * 0.02); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill(); ctx.stroke(); }
  if (col) for (let k = 0; k < 16; k++) { const a = hsh(k) * 6.28, rr = 0.9 + 1.2 * hsh(k + 9), p = proj([x + Math.cos(a) * rr * 1.1, 2.7 + hsh(k + 3) * 1.4, z + 0.9 + Math.sin(a) * 0.3]); if (!p) continue; const R = 0.09 * CAM.F / p[2]; ctx.fillStyle = '#b8342c'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, R * 0.15); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill(); ctx.stroke(); }
}
function sceneGarden(t, o = {}) {
  const mood = o.mood || 'night'; MOOD = MOODS[mood]; const M = MOOD; const nt = mood === 'night';
  LIGHTS = [{ p: [-18, 26, 8], c: M.L, k: nt ? 0.45 : 0.7, r: 120 }, ...(nt ? [{ p: [-1.2, 1.6, -2.4], c: [255, 190, 120], k: 0.7 * (o.lantern === undefined ? 1 : o.lantern), r: 6, f: 1 }] : [])]; AMB = M.amb; FOGC = M.fog; FOG0 = 24; FOG1 = 110; ST.flick = 1;
  skyM(t); if (nt) { for (let i = 0; i < 70; i++) { const p = farProj([Math.sin(i * 2.399) * 0.9, 0.12 + 0.85 * hsh(i + 4), -Math.cos(i * 2.399) * 0.9 - 0.4 * hsh(i)]); if (p) { ctx.fillStyle = `rgba(255,255,240,${0.4 + 0.5 * hsh(i + 8)})`; ctx.beginPath(); ctx.arc(p[0], p[1], 1.2 + 1.6 * hsh(i + 2), 0, 7); ctx.fill(); } } drawGlow([CAM.C[0] + 18, CAM.C[1] + 22, CAM.C[2] - 40], 26, [200, 214, 255], 0.9); }
  const items = [], push = (d, f) => items.push({ d, f }); const gc = nt ? [40, 58, 46] : [96, 130, 70];
  for (let x = -30; x < 30; x += 6) for (let z = -24; z < 14; z += 6) { const v = hsh(x * 3.1 + z * 7.7); faceDraw([[x, 0, z + 6], [x + 6, 0, z + 6], [x + 6, 0, z], [x, 0, z]], [0, 1, 0], gc.map(c => c * (0.9 + v * 0.2)), { noink: true }); }
  faceDraw([[-30, 0.01, -9], [30, 0.01, -9], [30, 0.01, -14], [-30, 0.01, -14]], [0, 1, 0], nt ? [58, 56, 60] : [128, 116, 96], { noink: true });
  for (let i = 0; i < 150; i++) { const x = -14 + hsh(i) * 28, z = -8 + hsh(i + 70) * 16, a = proj([x, 0, z]), b = proj([x + 0.05, 0.22 + hsh(i + 3) * 0.2, z]); if (!a || !b) continue; ctx.strokeStyle = rgb(mixc(gc.map(v => v * 0.8), gc.map(v => v * 1.5), hsh(i + 9)), 0.85); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  push(distTo([0, 1, -7.4]), () => { for (let x = -16; x <= 16; x += 0.42) obox(x, 0, -7.5, 0.3, 1.6 + 0.12 * hsh(x), 0.08, 0, [112, 88, 62], { lw: 1 }); obox(0, 0.4, -7.58, 33, 0.08, 0.06, 0, [86, 64, 44], { noink: true }); obox(0, 1.1, -7.58, 33, 0.08, 0.06, 0, [86, 64, 44], { noink: true }); });
  push(distTo([0, 3, -22]), () => { // German barracks across the street
    obox(0, 0, -22, 30, 4.4, 5, 0, [116, 112, 100], { tex: 'plaster', dim: [30, 4.4], seed: 5, lw: 1.3 }); obox(0, 4.4, -22, 31, 0.4, 5.6, 0, [64, 60, 56], { lw: 1.2 });
    for (let k = 0; k < 11; k++) { const wx = -13 + k * 2.6, lit = hsh(k + 3) < 0.55; faceDraw([[wx, 1.5, -19.47], [wx + 1.1, 1.5, -19.47], [wx + 1.1, 3.1, -19.47], [wx, 3.1, -19.47]], [0, 0, 1], lit ? [255, 214, 130] : [30, 34, 44], { noink: true, em: lit && nt ? [255, 200, 110] : null, emk: 0.6 }); if (lit && nt) drawGlow([wx + 0.55, 2.3, -19.2], 3.2, [255, 200, 120], 0.35); }
    const P = surfB(0, 3.9, -19.43, 5.0, 0.5); plaque(P, 5.0, 0.5, lw => { ctx.fillStyle = '#3a3a3e'; ctx.fillRect(0, 0, 100, 100); TX('KASERNE', 50, 52, 80, 80, '#px Anton, Impact', '#d8d4c8'); });
    obox(-17, 0, -17, 1.8, 2.6, 1.8, 0, [112, 108, 98], { tex: 'plaster', dim: [1.8, 2.6], lw: 1.2 }); obox(-17, 2.6, -17, 2.1, 0.2, 2.1, 0, [60, 56, 52], { lw: 1.2 }); });
  if (nt && o.beam) { const a = o.beam; const s0 = proj([-17, 3.0, -17]), s1 = proj([-17 + Math.sin(a) * 14, 0, -4 + Math.cos(a) * 3]); if (s0 && s1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(s0[0], s0[1], s1[0], s1[1]); g.addColorStop(0, 'rgba(255,255,230,0.26)'); g.addColorStop(1, 'rgba(255,255,230,0.02)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(s1[0] - 120, s1[1]); ctx.lineTo(s1[0] + 120, s1[1]); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  push(distTo([1.6, 2, -3.6]), () => { contactShadow(1.6, 0, -3.6, 1.8, 1.2, 0.5); appleTree2(1.6, -3.6, t, { mood, bare: o.bare }); });
  // the hole, the mound, jars going in
  push(distTo([0.2, 0, -2.4]), () => { const hn = o.jarsIn === undefined ? 0 : o.jarsIn; floorDisc(-0.2, 0.012, -2.5, 0.8, [30, 22, 16], 18); for (let k = 0; k < hn; k++) jar(-0.45 + 0.28 * (k % 3), -0.2 + 0.0, -2.6 + 0.2 * Math.floor(k / 3) - 0.0, 1.0, { slip: true }); if (o.mound) { cone(1.0, 0, -2.1, 0.9, 0.34, [64, 46, 34], 14); } if (o.shovel) { obox(0.8, 0.0, -2.0, 0.05, 1.2, 0.05, 0.5, [124, 92, 58], { noink: true }); obox(0.8, 0.0, -1.9, 0.2, 0.3, 0.03, 0.5, [150, 154, 160], { lw: 1 }); } });
  if (o.lantern !== 0 && nt) push(distTo([-1.2, 0.2, -2.0]), () => { obox(-1.2, 0, -2.0, 0.22, 0.28, 0.22, 0, [60, 60, 64], { lw: 1.1 }); drawGlow([-1.2, 0.3, -2.0], 3.2, [255, 190, 120], 0.55); drawGlow([-1.2, 0.3, -2.0], 0.8, [255, 240, 200], 0.7); });
  DET.garden(push, t, o); (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}

function sceneCell(t, o = {}) {
  MOOD = MOODS.night; LIGHTS = [{ p: [0, 3.2, -2.6], c: [255, 232, 180], k: 1.4, r: 8, f: 1 }]; AMB = [0.11, 0.12, 0.15]; FOGC = [8, 10, 12]; FOG0 = 14; FOG1 = 40; ST.flick = 1;
  ctx.fillStyle = 'rgb(8,9,12)'; ctx.fillRect(0, 0, W, H); const items = [], push = (d, f) => items.push({ d, f });
  for (let x = -8; x < 8; x += 4) for (let z = -8; z < 6; z += 4) faceDraw([[x, 0, z + 4], [x + 4, 0, z + 4], [x + 4, 0, z], [x, 0, z]], [0, 1, 0], [86, 84, 80], { tex: 'flag', dim: [4, 4], seed: x + z, noink: true });
  wallQ([-8, -7], [8, -7], 0, 5, [0, 0, 1], [86, 92, 88], 'flag', { dim: [16, 5], seed: 7 }); faceDraw([[-8, 0, 6], [-8, 0, -7], [-8, 5, -7], [-8, 5, 6]], [1, 0, 0], [80, 86, 82], { tex: 'flag', dim: [13, 5], seed: 9, noink: true }); faceDraw([[8, 0, -7], [8, 0, 6], [8, 5, 6], [8, 5, -7]], [-1, 0, 0], [80, 86, 82], { tex: 'flag', dim: [13, 5], seed: 10, noink: true });
  push(distTo([-4.5, 3.4, -6.9]), () => { obox(-4.5, 2.7, -6.92, 1.5, 1.2, 0.12, 0, [60, 62, 64], { lw: 1.3 }); faceDraw([[-5.1, 2.85, -6.84], [-3.9, 2.85, -6.84], [-3.9, 3.7, -6.84], [-5.1, 3.7, -6.84]], [0, 0, 1], [36, 52, 98], { noink: true, em: [90, 120, 200], emk: 0.5 }); for (let k = 0; k < 4; k++) obox(-5.0 + k * 0.33, 2.8, -6.8, 0.05, 1.0, 0.05, 0, [24, 24, 28], { noink: true }); drawGlow([-4.5, 3.2, -6.0], 4, [110, 140, 220], 0.25); });
  push(distTo([0, 2.5, -2.6]), () => { const p0 = proj([0, 5, -2.6]), p1 = proj([0, 3.55, -2.6]); if (p0 && p1) { ctx.strokeStyle = '#111'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); } cyl(0, 3.4, -2.6, 0.24, 0.18, [70, 74, 70], 10, { r1: 0.07 }); drawGlow([0, 3.35, -2.6], 6.5, [255, 236, 190], 0.55); drawGlow([0, 3.35, -2.6], 1.8, [255, 250, 230], 0.85); });
  push(distTo([0, 0.8, -2.6]), () => { obox(0, 0.78, -2.8, 2.2, 0.09, 1.0, 0, [96, 84, 66], { tex: 'plank', dim: [2.2, 1.0], lw: 1.2 }); for (const [dx, dz] of [[-1.0, -0.4], [1.0, -0.4], [-1.0, 0.4], [1.0, 0.4]]) obox(dx, 0, -2.8 + dz, 0.1, 0.78, 0.1, 0, [80, 68, 52], { lw: 1 }); slip(-0.4, 0.875, -2.8, 0.2, 0.34, 0.24); slip(0.5, 0.875, -2.7, -0.3, 0.3, 0.22); cyl(0.2, 0.875, -2.9, 0.04, 0.12, [60, 60, 66], 8, {}); });
  push(distTo([-2.2, 0.4, -2.0]), () => { obox(-2.2, 0, -2.0, 0.6, 0.5, 0.6, 0.3, [84, 66, 48], { lw: 1.1 }); obox(-2.3, 0.5, -2.2, 0.55, 0.8, 0.07, 0.3, [84, 66, 48], { lw: 1.1 }); });
  push(distTo([5.2, 0.3, -4]), () => { obox(5.4, 0, -4.2, 2.0, 0.18, 0.9, 0, [128, 108, 70], { lw: 1.1 }); for (let k = 0; k < 8; k++) obox(4.7 + k * 0.22, 0.18, -4.2 + 0.1 * Math.sin(k), 0.06, 0.25, 0.5, k * 0.9, [190, 160, 84], { noink: true }); });
  DET.cell(push, t, o); (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}

function birch(x, z, s = 1, seed = 0, mood) { cyl(x, 0, z, 0.2 * s, 5.2 * s, [226, 224, 214], 8, { r1: 0.13 * s });
  for (let k = 0; k < 9; k++) { const y = (0.4 + hsh(seed + k) * 4.4) * s, p = proj([x + 0.18 * s, y, z + 0.18 * s]); if (p) { ctx.fillStyle = 'rgba(30,28,26,0.85)'; ctx.fillRect(p[0] - 0.12 * s * CAM.F / p[2] * 0.6, p[1], 0.2 * s * CAM.F / p[2], 0.05 * s * CAM.F / p[2]); } }
  for (const [dx, dy, r] of [[0, 5.6, 1.5], [-0.8, 5.0, 1.1], [0.9, 5.1, 1.1], [0.1, 6.3, 1.0]]) { const p = proj([x + dx * s, dy * s, z]); if (!p) continue; const R = r * s * CAM.F / p[2]; const g = ctx.createRadialGradient(p[0] - R * 0.3, p[1] - R * 0.3, R * 0.1, p[0], p[1], R); g.addColorStop(0, 'rgb(172,184,104)'); g.addColorStop(1, 'rgb(96,120,70)'); ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, R * 0.02); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill(); ctx.stroke(); } }
function sceneRoad(t, o = {}) {
  MOOD = MOODS.mist; const M = MOOD; LIGHTS = [{ p: [-24, 14, 12], c: M.L, k: 0.8, r: 120 }]; AMB = M.amb; FOGC = M.fog; FOG0 = 16; FOG1 = 70; ST.flick = 0;
  skyM(t); const items = [], push = (d, f) => items.push({ d, f });
  for (let x = -36; x < 36; x += 6) for (let z = -30; z < 14; z += 6) { const v = hsh(x * 3.1 + z * 7.7); faceDraw([[x, 0, z + 6], [x + 6, 0, z + 6], [x + 6, 0, z], [x, 0, z]], [0, 1, 0], [112 + v * 14, 126 + v * 12, 88 + v * 8], { noink: true }); }
  for (let z = -10; z < 14; z += 6) faceDraw([[-2, 0.01, z + 6], [2, 0.01, z + 6], [2, 0.01, z], [-2, 0.01, z]], [0, 1, 0], [148, 128, 100], { noink: true, tex: 'cobble', dim: [4, 6], seed: 5 });
  push(distTo([-2, 2, -7]), () => { obox(-8, 0, -7, 12, 4.4, 0.9, 0, [138, 128, 114], { tex: 'stone', dim: [12, 4.4], seed: 61, lw: 1.3 }); obox(6, 0, -7, 8, 4.4, 0.9, 0, [138, 128, 114], { tex: 'stone', dim: [8, 4.4], seed: 62, lw: 1.3 }); obox(-8, 4.4, -7, 12.3, 0.2, 1.2, 0, [92, 86, 78], { lw: 1.2 }); obox(6, 4.4, -7, 8.3, 0.2, 1.2, 0, [92, 86, 78], { lw: 1.2 });
    obox(0, 3.4, -7, 4.2, 1.0, 0.9, 0, [138, 128, 114], { tex: 'stone', dim: [4.2, 1.0], seed: 63, lw: 1.3 }); const d = (o.door || 0) * 1.2; for (const sd of [-1, 1]) obox(sd * 1.0 + sd * d * 0.9, 0, -7.05 + d * 0.5, 0.9, 3.4, 0.14, sd * -d * 0.6, [86, 70, 52], { tex: 'plank', dim: [0.9, 3.4], lw: 1.2 }); if (o.door) drawGlow([0, 1.6, -7.5], 4, [120, 110, 100], 0.2); });
  for (const [x, z, s, sd] of [[5, -3, 1.1, 1], [8, -6, 1.3, 2], [10, -2, 1.0, 3], [13, -5, 1.2, 4], [7, 1, 1.0, 5], [12, 1.5, 1.1, 6], [-8, -4, 1.0, 7], [-12, -2, 1.2, 8], [-10, 2, 1.0, 9], [16, -3, 1.3, 10], [-15, -5, 1.2, 11]]) push(distTo([x, 3, z]), () => { contactShadow(x, 0, z, 0.8, 0.5, 0.35); birch(x, z, s, sd * 7); });
  push(distTo([-6, 1, 1]), () => { van(-6, 1.5, { flip: true }); });
  push(distTo([0, 2, -8.4]), () => { for (let k = 0; k < 5; k++) drawGlow([CAM.C[0] + 10 * (k - 2), 1.0 + 0.4 * k % 2, -3 - k * 2], 14 + 3 * k, [236, 214, 200], 0.16); });
  DET.road(push, t, o); (o.extra || []).forEach(e => push(e.d, e.f)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
}
