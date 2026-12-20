// g_y.js — extra world detail for every set (ground decals, wall furnishings, foliage, atmosphere)
'use strict';
const DET = {};
const FAR = 1e6;
// flat ground blob (puddle, stain, dapple): polygon of n points, alpha fill, no ink
function blob(cx, cz, rx, rz, col, al, n = 16, y = 0.014, rot = 0, seed = 1) {
  const v = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, w = 1 + 0.12 * Math.sin(a * 3 + seed) + 0.08 * Math.sin(a * 5 + seed * 2); const x = Math.cos(a) * rx * w, z = Math.sin(a) * rz * w; v.push([cx + x * Math.cos(rot) - z * Math.sin(rot), y, cz + x * Math.sin(rot) + z * Math.cos(rot)]); }
  faceDraw(v, [0, 1, 0], col, { noink: true, alpha: al });
}
function puddle(cx, cz, rx, rz, sky, seed) { blob(cx, cz, rx * 1.08, rz * 1.08, [40, 42, 50], 0.22, 18, 0.015, 0, seed); blob(cx, cz, rx, rz, mixc(sky, [60, 70, 90], 0.45), 0.5, 18, 0.017, 0, seed + 1); blob(cx - rx * 0.15, cz - rz * 0.2, rx * 0.55, rz * 0.3, sky, 0.28, 12, 0.019, 0, seed + 2); }
function wallRect(x0, x1, y0, y1, z, col, o = {}) { faceDraw([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, 1], col, Object.assign({ noink: true }, o)); }
function birdsSky(t, n, col) { ctx.save(); ctx.strokeStyle = col || 'rgba(20,22,28,0.8)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = 0.4 + i * 0.13 + t * 0.03 * (1 + 0.2 * hsh(i)), p = farProj([Math.sin(a) * 0.9, 0.22 + 0.06 * hsh(i + 3) + 0.01 * Math.sin(t * 0.8 + i), -Math.cos(a) * 0.9 - 0.2]); if (!p) continue; const s = 9 + 7 * hsh(i + 5), fl = Math.sin(t * 7 + i * 2) * s * 0.5; ctx.beginPath(); ctx.moveTo(p[0] - s, p[1] + fl * 0.2); ctx.quadraticCurveTo(p[0] - s * 0.4, p[1] - s * 0.5 - fl, p[0], p[1]); ctx.quadraticCurveTo(p[0] + s * 0.4, p[1] - s * 0.5 - fl, p[0] + s, p[1] + fl * 0.2); ctx.stroke(); } ctx.restore(); }
function smoke(x, y, z, t, k = 1, col = [210, 206, 200]) { for (let i = 0; i < 7; i++) { const u = (((t * 0.25 + i / 7) % 1) + 1) % 1, p = proj([x + 0.6 * u * k + 0.3 * Math.sin(u * 5 + i), y + u * 3.2, z]); if (!p) continue; const R = (0.28 + 0.8 * u) * CAM.F / p[2]; ctx.fillStyle = rgb(col, 0.32 * (1 - u)); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill(); } }

// -------------------- STREET --------------------
DET.street = (push, t, o) => {
  push(FAR, () => { // wet ground, litter, kerb stones
    const sky = [150, 160, 178]; [[-1.2, -1.4, 0.9, 0.5], [2.6, 0.6, 1.2, 0.6], [-4.2, 2.2, 1.4, 0.7], [5.2, 3.4, 1.1, 0.6], [0.3, 5.2, 1.6, 0.8], [-7.2, -0.6, 1.0, 0.5], [8.6, 0.2, 1.3, 0.6], [-2.5, 8, 1.8, 0.9]].forEach((p, i) => puddle(p[0], p[1], p[2], p[3], sky, i * 3));
    for (let x = -24; x < 24; x += 1.4) if (Math.abs(x) > 2.4) obox(x, 0, -4.35, 1.3, 0.12, 0.34, 0, [150 + 20 * hsh(x), 146, 138], { lw: 0.8 });
    for (let i = 0; i < 26; i++) { const x = -10 + 20 * hsh(i * 2.1), z = -3.5 + 9 * hsh(i * 3.3 + 1); obox(x, 0.012, z, 0.12 + 0.12 * hsh(i), 0.004, 0.09 + 0.08 * hsh(i + 7), hsh(i + 2) * 3, i % 5 === 0 ? [200, 60, 52] : [226, 218, 196], { noink: true }); }
    for (let i = 0; i < 40; i++) blob(-14 + 28 * hsh(i * 1.7), -3.8 + 10 * hsh(i * 2.9 + 4), 0.15 + 0.3 * hsh(i), 0.1 + 0.2 * hsh(i + 3), [38, 36, 34], 0.2, 8, 0.012, hsh(i) * 3, i);
  });
  push(distTo([0, 2, -4.6]), () => { // wall furnishings: drainpipes, notices, wall lamps, stains
    for (const x of [-12.5, -9.2, 6.8, 11.0, 15.5]) { cyl(x, 0, -4.66, 0.055, 3.3, [64, 66, 70], 8, {}); for (const y of [0.6, 1.6, 2.6]) obox(x, y, -4.66, 0.14, 0.05, 0.14, 0, [40, 42, 46], { noink: true }); }
    const cols = [[220, 214, 190], [176, 60, 52], [214, 196, 140], [150, 160, 170], [226, 222, 206]];
    for (let i = 0; i < 12; i++) { const x = (i < 6 ? -17 + i * 2.2 : 5 + (i - 6) * 2.6) + 0.5 * hsh(i), y = 0.9 + 1.6 * hsh(i + 5), w = 0.4 + 0.3 * hsh(i + 2), h = 0.5 + 0.35 * hsh(i + 8); wallRect(x, x + w, y, y + h, -4.715, cols[i % 5], {}); ctx.save(); const a = proj([x + w * 0.1, y + h * 0.7, -4.72]), b = proj([x + w * 0.9, y + h * 0.7, -4.72]); if (a && b) { ctx.strokeStyle = 'rgba(30,24,20,0.5)'; ctx.lineWidth = 1.5; for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.moveTo(a[0], a[1] + q * (a[1] - proj([x, y, -4.72])[1]) * 0.0 + q * 9 * CAM.F / a[2] * 0.12); ctx.lineTo(b[0] - q * 6, b[1] + q * 9 * CAM.F / a[2] * 0.12); ctx.stroke(); } } ctx.restore(); }
    for (const x of [-2.9, 2.9]) { obox(x, 2.6, -4.62, 0.16, 0.32, 0.2, 0, [40, 42, 46], { lw: 0.9 }); drawGlow([x, 2.5, -4.3], 2.6, [255, 214, 150], 0.35); }
    for (let i = 0; i < 9; i++) { const x = -20 + 40 * hsh(i * 4.3); blob(x, -4.7, 0.5 + 0.6 * hsh(i), 0.01, [14, 12, 10], 0.0, 4, 0.01); const p = proj([x, 3.0, -4.72]), q = proj([x + 0.5, 0.0, -4.72]); if (p && q) { const g = ctx.createLinearGradient(0, p[1], 0, q[1]); g.addColorStop(0, 'rgba(18,14,10,0.0)'); g.addColorStop(1, 'rgba(18,14,10,0.16)'); ctx.fillStyle = g; ctx.fillRect(p[0], p[1], (q[0] - p[0]) || 1, q[1] - p[1]); } }
  });
  push(distTo([0, 8, -22]), () => { // deep skyline: a church tower and rows of fogged tenements, chimney smoke
    obox(-13, 0, -34, 6, 16, 6, 0, [150, 148, 152], { tex: 'brick', dim: [6, 16], seed: 77, lw: 1 }); cone(-13, 16, -34, 4.5, 8, [92, 94, 100], 10);
    for (let i = -7; i <= 7; i++) { const h = 10 + 4 * hsh(i + 20); obox(i * 6.4, 0, -26 - (i % 2) * 3, 5.6, h, 5, 0, [158 + 6 * hsh(i), 150, 148], { tex: 'brick', dim: [5.6, h], seed: 90 + i, noink: true }); obox(i * 6.4 + 1.4, h, -26 - (i % 2) * 3, 0.7, 1.6, 0.7, 0, [100, 96, 96], { noink: true }); if (i % 3 === 0) smoke(i * 6.4 + 1.4, h + 1.6, -26 - (i % 2) * 3, t + i, 1, [200, 198, 196]); }
  });
  push(FAR - 1, () => birdsSky(t, 7));
};

// -------------------- APARTMENT --------------------
function frame(x, y, z, w, h, fn) { obox(x, y - h / 2, z, w + 0.1, h + 0.1, 0.06, 0, [86, 58, 34], { lw: 1 }); obox(x, y - h / 2 + 0.03, z + 0.03, w + 0.02, h + 0.02, 0.02, 0, [196, 160, 80], { noink: true }); const P = surfB(x, y, z + 0.035, w, h); plaque(P, w, h, fn); }
DET.apt = (push, t, o) => {
  push(FAR, () => { // rug, wainscot
    const cx = 0, cz = -2.1; const R = (w, d, col, y) => faceDraw([[cx - w, y, cz + d], [cx + w, y, cz + d], [cx + w, y, cz - d], [cx - w, y, cz - d]], [0, 1, 0], col, { noink: true });
    R(2.5, 1.9, [70, 34, 32], 0.012); R(2.3, 1.7, [158, 136, 100], 0.014); R(2.15, 1.55, [92, 42, 38], 0.016); R(1.2, 0.9, [118, 70, 54], 0.018); R(0.9, 0.6, [158, 136, 100], 0.02); R(0.6, 0.35, [92, 42, 38], 0.022);
    for (let k = -4; k <= 4; k++) { obox(k * 0.5, 0.024, cz - 1.75, 0.06, 0.004, 0.14, 0, [196, 170, 120], { noink: true }); obox(k * 0.5, 0.024, cz + 1.75, 0.06, 0.004, 0.14, 0, [196, 170, 120], { noink: true }); }
    faceDraw([[-8, 0, -6.96], [8, 0, -6.96], [8, 1.15, -6.96], [-8, 1.15, -6.96]], [0, 0, 1], [94, 64, 44], { tex: 'plankv', dim: [16, 1.15], seed: 4, noink: true });
    obox(0, 1.12, -6.93, 16, 0.07, 0.1, 0, [72, 48, 32], { noink: true }); obox(0, 0, -6.93, 16, 0.18, 0.08, 0, [64, 42, 28], { noink: true });
    faceDraw([[-7.97, 0, 6], [-7.97, 0, -7], [-7.97, 1.15, -7], [-7.97, 1.15, 6]], [1, 0, 0], [94, 64, 44], { tex: 'plankv', dim: [13, 1.15], seed: 5, noink: true }); faceDraw([[7.97, 0, -7], [7.97, 0, 6], [7.97, 1.15, 6], [7.97, 1.15, -7]], [-1, 0, 0], [94, 64, 44], { tex: 'plankv', dim: [13, 1.15], seed: 6, noink: true });
  });
  push(distTo([0, 2.6, -6.8]), () => { // pictures, clock, curtains, bookshelf, stove details, coat hooks
    frame(-1.6, 2.7, -6.9, 0.8, 1.0, lw => { const g = ctx.createLinearGradient(0, 0, 0, 100); g.addColorStop(0, '#e8c890'); g.addColorStop(0.6, '#c89860'); g.addColorStop(1, '#6a6a40'); ctx.fillStyle = g; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = '#4a5a3a'; ctx.beginPath(); ctx.moveTo(0, 70); ctx.quadraticCurveTo(30, 48, 60, 66); ctx.quadraticCurveTo(80, 56, 100, 62); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.fill(); ctx.fillStyle = '#f4e4b0'; ctx.beginPath(); ctx.arc(72, 26, 9, 0, 7); ctx.fill(); });
    frame(-0.2, 2.9, -6.9, 0.55, 0.7, lw => { ctx.fillStyle = '#c8b48c'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = '#6a5240'; for (const [x, y, r] of [[32, 40, 12], [60, 38, 12], [46, 72, 8]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.fillRect(x - r * 0.9, y + r, r * 1.8, r * 2.2); } });
    obox(1.0, 2.4, -6.9, 0.7, 0.7, 0.07, 0, [70, 46, 30], { lw: 1 }); const CP = surfB(1.0, 2.75, -6.855, 0.6, 0.6); plaque(CP, 0.6, 0.6, lw => { ctx.fillStyle = '#efe6cc'; ctx.beginPath(); ctx.arc(50, 50, 48, 0, 7); ctx.fill(); ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = lw * 2; ctx.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ctx.beginPath(); ctx.moveTo(50 + 40 * Math.sin(a), 50 - 40 * Math.cos(a)); ctx.lineTo(50 + 46 * Math.sin(a), 50 - 46 * Math.cos(a)); ctx.stroke(); } ctx.lineWidth = lw * 3; ctx.beginPath(); ctx.moveTo(50, 50); ctx.lineTo(50 + 24 * Math.sin(2.4 + t * 0.0005), 50 - 24 * Math.cos(2.4)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(50, 50); ctx.lineTo(50 + 36 * Math.sin(5.8), 50 - 36 * Math.cos(5.8)); ctx.stroke(); });
    for (const [x0, x1, sd] of [[2.45, 2.78, 1], [4.42, 4.75, -1]]) { const n = 6; for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; faceDraw([[a, 0.1, -6.8], [b, 0.1, -6.8], [b, 3.7, -6.8], [a, 3.7, -6.8]], [0, 0, 1], i % 2 ? [150, 60, 56] : [112, 40, 40], { noink: true }); } }
    obox(3.6, 3.7, -6.8, 2.6, 0.05, 0.05, 0, [90, 70, 40], { noink: true });
    obox(-1.2, 0, -6.6, 1.7, 2.7, 0.42, 0, [92, 64, 40], { lw: 1.2 }); for (let s = 0; s < 4; s++) { obox(-1.2, 0.4 + s * 0.62, -6.38, 1.6, 0.04, 0.1, 0, [70, 46, 28], { noink: true }); let x = -1.95; for (let b = 0; b < 12; b++) { const w = 0.06 + 0.05 * hsh(s * 17 + b), h = 0.34 + 0.18 * hsh(s * 7 + b * 3); if (x + w > -0.45) break; obox(x + w / 2, 0.44 + s * 0.62, -6.42, w, h, 0.22, 0, [[140, 50, 44], [60, 84, 110], [196, 168, 100], [70, 100, 70], [100, 70, 110]][(b + s) % 5], { noink: true }); x += w + 0.008; } }
    cyl(-5.4, 2.6, -3.0, 0.1, 1.7, [48, 48, 52], 8, {}); cyl(-5.4, 0.9, -2.55, 0.14, 0.1, [60, 60, 64], 8, {}); faceDraw([[-5.7, 0.8, -2.34], [-5.1, 0.8, -2.34], [-5.1, 1.35, -2.34], [-5.7, 1.35, -2.34]], [0, 0, 1], [30, 24, 22], { lw: 1 }); faceDraw([[-5.6, 0.9, -2.33], [-5.2, 0.9, -2.33], [-5.2, 1.2, -2.33], [-5.6, 1.2, -2.33]], [0, 0, 1], [255, 140, 50], { noink: true, em: [255, 150, 60], emk: 0.9 }); drawGlow([-5.4, 1.1, -2.2], 2.2, [255, 150, 70], 0.4 + 0.1 * Math.sin(t * 9));
    cyl(-5.0, 2.62, -3.0, 0.16, 0.2, [150, 154, 160], 10, { r1: 0.12 }); obox(-4.8, 2.7, -3.0, 0.2, 0.05, 0.05, 0, [150, 154, 160], { noink: true });
    obox(6.5, 1.8, -6.85, 1.3, 0.08, 0.1, 0, [70, 48, 30], { lw: 1 }); for (let k = 0; k < 4; k++) { obox(6.1 + k * 0.35, 1.5, -6.78, 0.06, 0.12, 0.08, 0, [30, 26, 24], { noink: true }); faceDraw([[6.0 + k * 0.35, 0.5, -6.7], [6.3 + k * 0.35, 0.5, -6.7], [6.28 + k * 0.35, 1.55, -6.7], [6.02 + k * 0.35, 1.55, -6.7]], [0, 0, 1], [[84, 78, 70], [110, 70, 60], [60, 70, 84], [100, 96, 80]][k], { lw: 0.8 }); }
  });
  push(distTo([0, 3, -3]), () => dustMotes(t, 0, 2.0, -3, 40));
};

// -------------------- GARDEN --------------------
function appleTree2(x, z, t, o = {}) {
  const night = o.mood === 'night', base = night ? [26, 52, 40] : [76, 124, 58];
  cyl(x, 0, z, 0.42, 0.5, [72, 52, 38], 9, { r1: 0.3 }); cyl(x, 0.4, z, 0.3, 1.7, [78, 56, 40], 9, { r1: 0.22 });
  for (let i = 0; i < 12; i++) { const p0 = proj([x - 0.1 + 0.2 * hsh(i), 0.3 + 1.6 * hsh(i + 4), z + 0.3]), p1 = proj([x - 0.1 + 0.2 * hsh(i) + 0.01, 0.42 + 1.6 * hsh(i + 4), z + 0.3]); if (p0 && p1) { ctx.strokeStyle = 'rgba(30,20,14,0.5)'; ctx.lineWidth = lwAt(p0, 0.02); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); } }
  const limbs = [[-0.7, 1.5, 3.0], [0.7, 1.6, 3.1], [0.1, 1.2, 3.5], [-1.1, 1.2, 2.9], [1.2, 1.2, 3.0]];
  for (const [dx, l, h] of limbs) { const p0 = proj([x, 1.7, z]), p1 = proj([x + dx, h, z + 0.1]); if (p0 && p1) { ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = lwAt(p0, 0.2) + 3; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.strokeStyle = 'rgb(78,56,40)'; ctx.lineWidth = lwAt(p0, 0.2); ctx.stroke(); } }
  // canopy: hundreds of small leaf clusters, back to front, lit from the upper left, swaying
  const cl = []; for (let i = 0; i < 230; i++) { const a = hsh(i) * 6.283, rr = Math.pow(hsh(i + 50), 0.6), cxn = Math.cos(a) * rr * 2.7, cy = 3.7 + Math.sin(a) * rr * 1.35 + 0.3 * hsh(i + 9), cz = (hsh(i + 20) - 0.5) * 2.0; cl.push([cxn, cy, cz, 0.2 + 0.26 * hsh(i + 7), i]); }
  cl.sort((p, q) => p[2] - q[2]);
  for (const [dx, dy, dz, r, id] of cl) { const sw = 0.05 * Math.sin(t * 0.9 + dx * 1.3 + dy), p = proj([x + dx + sw, dy, z + dz]); if (!p) continue; const R = r * CAM.F / p[2], v = 0.75 + 0.5 * hsh(id * 1.7), up = clamp((dy - 2.6) / 2.4, 0, 1), col = base.map(c => c * v * (0.8 + 0.3 * up) * (dz > 0 ? 1.08 : 0.9));
    ctx.fillStyle = rgb(col.map(c => c * 0.55)); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill();
    ctx.fillStyle = rgb(col); ctx.beginPath(); ctx.arc(p[0] - R * 0.1, p[1] - R * 0.14, R * 0.82, 0, 7); ctx.fill();
    if (up > 0.2 || dx < 0) { ctx.fillStyle = rgb(col.map(c => Math.min(255, c * 1.3)), 0.5); ctx.beginPath(); ctx.arc(p[0] - R * 0.3, p[1] - R * 0.34, R * 0.42, 0, 7); ctx.fill(); }
    ctx.fillStyle = rgb(col.map(c => Math.min(255, c * 0.8))); for (let k = 0; k < 3; k++) { const a2 = hsh(id * 3 + k) * 6.28; ctx.save(); ctx.translate(p[0] + Math.cos(a2) * R * 0.95, p[1] + Math.sin(a2) * R * 0.95); ctx.rotate(a2); ctx.beginPath(); ctx.ellipse(0, 0, R * 0.32, R * 0.13, 0, 0, 7); ctx.fill(); ctx.restore(); } }
  for (let k = 0; k < 22; k++) { const a = hsh(k + 3) * 6.28, rr = 0.6 + 1.9 * hsh(k + 9), p = proj([x + Math.cos(a) * rr, 2.6 + 1.7 * hsh(k + 5) + 0.05 * Math.sin(t * 1.2 + k), z + 0.9 + Math.sin(a) * 0.5]); if (!p) continue; const R = 0.1 * CAM.F / p[2]; const g = ctx.createRadialGradient(p[0] - R * 0.3, p[1] - R * 0.3, R * 0.1, p[0], p[1], R); g.addColorStop(0, '#ff7a5a'); g.addColorStop(0.6, '#c42d28'); g.addColorStop(1, '#6a1214'); ctx.fillStyle = g; ctx.strokeStyle = 'rgba(30,6,6,0.8)'; ctx.lineWidth = Math.max(1, R * 0.1); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#3a2a14'; ctx.beginPath(); ctx.moveTo(p[0], p[1] - R); ctx.lineTo(p[0] + R * 0.2, p[1] - R * 1.5); ctx.stroke(); }
}
DET.garden = (push, t, o) => {
  const nt = (o.mood || 'night') === 'night';
  push(FAR, () => {
    const gcol = nt ? [32, 50, 38] : [72, 106, 54];
    for (let i = 0; i < 520; i++) { const x = -16 + hsh(i) * 32, z = -7 + hsh(i + 90) * 14, a = proj([x, 0, z]), b = proj([x + 0.04 * Math.sin(t * 1.4 + i), 0.16 + hsh(i + 3) * 0.3, z]); if (!a || !b) continue; ctx.strokeStyle = rgb(mixc(gcol.map(v => v * 0.7), gcol.map(v => v * 1.8), hsh(i + 9)), 0.9); ctx.lineWidth = Math.max(1, 0.012 * CAM.F / a[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + 2, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke(); }
    if (!nt) for (let i = 0; i < 60; i++) { const x = -12 + hsh(i * 3.1) * 24, z = -6 + hsh(i * 2.3 + 8) * 11, p = proj([x, 0.14, z]); if (!p) continue; const R = 0.045 * CAM.F / p[2]; ctx.fillStyle = ['#f4e8a0', '#f0f0f0', '#e8708a', '#c8a0e8'][i % 4]; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(1, R), 0, 7); ctx.fill(); }
    for (let i = 0; i < 9; i++) obox(-2.2 + i * 0.5 + 0.1 * hsh(i), 0.005, -0.4 + 0.5 * Math.sin(i * 1.3), 0.38, 0.03, 0.26, 0.3 * hsh(i), nt ? [70, 70, 72] : [150, 144, 132], { lw: 0.8 });   // stepping stones
    for (let i = 0; i < 12; i++) blob(1.6 + 2.2 * (hsh(i) - 0.5), -3.6 + 1.6 * (hsh(i + 3) - 0.5), 0.35 + 0.4 * hsh(i + 8), 0.25 + 0.25 * hsh(i + 2), nt ? [8, 16, 12] : [38, 62, 34], nt ? 0.45 : 0.34, 10, 0.013, i, i);   // shade under the tree
    if (!nt) for (let i = 0; i < 12; i++) blob(1.6 + 3.4 * (hsh(i + 20) - 0.5), -3.4 + 2.4 * (hsh(i + 30) - 0.5), 0.14 + 0.2 * hsh(i + 5), 0.1 + 0.14 * hsh(i + 9), [255, 248, 190], 0.28, 8, 0.015, i, i);       // sun dapples
    for (let i = 0; i < 6; i++) { const x = 3.3 + 0.3 * hsh(i), z = -3.2 + 1.6 * hsh(i + 5); cyl(x, 0.0, z, 0.07, 0.07, [190, 40, 36], 8, { noink: true }); }
  });
  push(distTo([-4.6, 0.6, -3.3]), () => { // barrel, bench, watering can, cabbage patch
    cyl(-5.2, 0, -4.4, 0.42, 0.9, [92, 66, 44], 12, { r1: 0.38, ink: true }); for (const y of [0.15, 0.45, 0.75]) cyl(-5.2, y, -4.4, 0.435, 0.04, [40, 40, 44], 12, { noink: true }); floorDisc(-5.2, 0.91, -4.4, 0.36, nt ? [18, 28, 38] : [60, 100, 130], 12, { noink: true });
    obox(-3.2, 0.42, -6.3, 1.7, 0.07, 0.4, 0, [112, 82, 54], { tex: 'plank', dim: [1.7, 0.4], lw: 1 }); obox(-3.9, 0, -6.3, 0.08, 0.42, 0.36, 0, [90, 66, 44], { lw: 1 }); obox(-2.5, 0, -6.3, 0.08, 0.42, 0.36, 0, [90, 66, 44], { lw: 1 }); obox(-3.2, 0.7, -6.52, 1.7, 0.4, 0.05, 0, [112, 82, 54], { tex: 'plank', dim: [1.7, 0.4], lw: 1 });
    for (let r = 0; r < 3; r++) { obox(-7.5, 0, -2.6 + r * 0.9, 3.4, 0.14, 0.45, 0, nt ? [40, 30, 24] : [92, 66, 46], { noink: true }); for (let c = 0; c < 6; c++) { const p = proj([-8.8 + c * 0.55, 0.28, -2.6 + r * 0.9]); if (!p) continue; const R = 0.22 * CAM.F / p[2]; const g = ctx.createRadialGradient(p[0] - R * 0.3, p[1] - R * 0.3, R * 0.1, p[0], p[1], R); g.addColorStop(0, nt ? '#4a7a54' : '#b0d880'); g.addColorStop(1, nt ? '#1a3a28' : '#4a7a3a'); ctx.fillStyle = g; ctx.strokeStyle = 'rgba(10,30,14,0.6)'; ctx.lineWidth = Math.max(1, R * 0.04); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill(); ctx.stroke(); } }
  });
  push(distTo([0, 2, -11.6]), () => { // neighbouring houses and trees behind the fence
    const wc = nt ? [60, 66, 84] : [196, 182, 150];
    for (const [x, w, h, rc] of [[-12, 7, 4.2, [110, 60, 50]], [-2, 6, 5.0, [96, 70, 60]], [9, 7.5, 4.6, [120, 66, 52]]]) { obox(x, 0, -12.4, w, h, 4, 0, wc, { tex: 'plaster', dim: [w, h], seed: x + 40, lw: 1 }); obox(x, h, -12.4, w + 0.6, 0.3, 4.6, 0, rc, { lw: 1 }); faceDraw([[x - w / 2 - 0.3, h + 0.3, -10.0], [x + w / 2 + 0.3, h + 0.3, -10.0], [x + w / 2 + 0.3, h + 1.8, -12.4], [x - w / 2 - 0.3, h + 1.8, -12.4]], [0, 0.6, 1], rc, { tex: 'brick', dim: [w, 2.4], seed: x, lw: 1 });
      for (let k = 0; k < 2; k++) { const wx = x - w * 0.25 + k * w * 0.5, lit2 = nt && hsh(x + k) < 0.7; faceDraw([[wx - 0.45, 1.2, -10.37], [wx + 0.45, 1.2, -10.37], [wx + 0.45, 2.7, -10.37], [wx - 0.45, 2.7, -10.37]], [0, 0, 1], lit2 ? [255, 210, 130] : (nt ? [30, 36, 52] : [140, 170, 200]), { lw: 1, em: lit2 ? [255, 200, 110] : null, emk: 0.6 }); obox(wx, 1.9, -10.33, 0.05, 1.5, 0.03, 0, [226, 220, 200], { noink: true }); obox(wx, 1.95, -10.33, 0.9, 0.05, 0.03, 0, [226, 220, 200], { noink: true }); if (lit2) drawGlow([wx, 2, -10.1], 2.4, [255, 200, 120], 0.35); }
      obox(x + w * 0.3, h + 0.3, -12.4, 0.7, 1.6, 0.7, 0, [100, 70, 62], { lw: 1 }); if (!nt || hsh(x) > 0.3) smoke(x + w * 0.3 + 0.35, h + 1.9, -12.4, t + x, 1, nt ? [150, 160, 190] : [220, 220, 220]); }
    for (const [x, r] of [[-7, 2.6], [4, 3.2], [14, 2.8], [-17, 2.8]]) { const p = proj([x, 3.0, -15]); if (!p) continue; const R = r * CAM.F / p[2]; ctx.fillStyle = nt ? 'rgb(12,24,22)' : 'rgb(86,120,84)'; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(p[0] + R * 0.6, p[1] + R * 0.2, R * 0.75, 0, 7); ctx.fill(); }
  });
  push(distTo([0, 0.5, -7.3]), () => { for (let x = -15; x <= 15; x += 3.0) { obox(x, 0, -7.45, 0.18, 1.9, 0.18, 0, [96, 72, 50], { lw: 1 }); } for (let i = 0; i < 80; i++) { const x = -15 + 30 * hsh(i * 1.3), p = proj([x, 0, -7.3]), q = proj([x + 0.1 * Math.sin(i), 0.3 + 0.5 * hsh(i + 5), -7.3]); if (p && q) { ctx.strokeStyle = nt ? 'rgb(30,56,38)' : 'rgb(66,112,52)'; ctx.lineWidth = Math.max(1.5, 0.03 * CAM.F / p[2]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } });
  if (nt) push(FAR - 1, () => { for (let i = 0; i < 26; i++) { const x = -9 + 18 * hsh(i * 2.3) + 0.8 * Math.sin(t * 0.5 + i), y = 0.4 + 1.8 * hsh(i * 3.1) + 0.3 * Math.sin(t * 0.7 + i * 2), z = -6 + 5 * hsh(i * 1.9 + 3); const fl = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 + i * 3)); drawGlow([x, y, z], 0.35, [220, 255, 150], 0.7 * fl); } });
  else push(FAR - 1, () => birdsSky(t, 5));
};

// -------------------- CELL --------------------
DET.cell = (push, t, o) => {
  push(FAR, () => { // wet floor, drain, stains
    blob(1.2, -0.8, 1.6, 0.9, [20, 22, 26], 0.5, 16, 0.014, 0.2, 3); blob(1.0, -0.9, 1.2, 0.6, [120, 130, 140], 0.3, 14, 0.016, 0.2, 4); blob(-3.0, 1.5, 1.0, 0.6, [20, 22, 26], 0.4, 12, 0.014, 0, 7);
    floorDisc(3.2, 0.012, 0.6, 0.28, [14, 14, 16], 12, { noink: true }); for (let k = -2; k <= 2; k++) obox(3.2 + k * 0.08, 0.016, 0.6, 0.02, 0.01, 0.46, 0, [50, 50, 54], { noink: true });
  });
  push(distTo([0, 2, -6.8]), () => { // back-wall dressing: door, tally marks, pipes, stains
    obox(3.4, 0, -6.9, 1.5, 3.0, 0.16, 0, [70, 66, 60], { tex: 'metal', dim: [1.5, 3.0], lw: 1.3 }); for (const y of [0.5, 1.5, 2.5]) obox(3.4, y, -6.8, 1.6, 0.14, 0.06, 0, [38, 36, 34], { noink: true }); obox(3.4, 2.2, -6.78, 0.34, 0.12, 0.04, 0, [14, 14, 16], { noink: true }); drawGlow([3.4, 2.2, -6.6], 0.8, [255, 220, 140], 0.25); obox(2.85, 1.1, -6.76, 0.12, 0.3, 0.08, 0, [30, 30, 32], { noink: true });
    obox(0, 4.3, -6.86, 16, 0.18, 0.18, 0, [62, 64, 66], { lw: 1 }); for (let k = -3; k <= 3; k++) obox(k * 2.2, 4.2, -6.82, 0.2, 0.38, 0.26, 0, [40, 40, 44], { noink: true });
    for (let g = 0; g < 4; g++) { const P = surfB(-2.6 + g * 0.5, 1.8, -6.93, 0.4, 0.5); plaque(P, 0.4, 0.5, lw => { ctx.strokeStyle = 'rgba(226,226,214,0.7)'; ctx.lineWidth = lw * 1.4; for (let q = 0; q < 4; q++) { ctx.beginPath(); ctx.moveTo(14 + q * 18, 14); ctx.lineTo(14 + q * 18, 86); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(4, 78); ctx.lineTo(96, 24); ctx.stroke(); }); }
    for (let i = 0; i < 6; i++) { const x = -7 + 14 * hsh(i * 3.3), p = proj([x, 4.2, -6.9]), q = proj([x + 0.3, 0, -6.9]); if (p && q) { const g = ctx.createLinearGradient(0, p[1], 0, q[1]); g.addColorStop(0, 'rgba(6,10,8,0.0)'); g.addColorStop(1, 'rgba(6,10,8,0.28)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 0.2 * CAM.F / p[2], p[1], 0.4 * CAM.F / p[2], q[1] - p[1]); } }
    for (let i = 0; i < 14; i++) blob(-7 + 14 * hsh(i * 1.9), -6.9, 0.2, 0.01, [20, 40, 30], 0, 4, 0.01);
    const dr = (t * 0.9) % 1.4; if (dr < 1.0) { const p = proj([-1.4, 4.1 - dr * dr * 3.9, -6.5]); if (p) { ctx.fillStyle = 'rgba(190,210,230,0.8)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.03 * CAM.F / p[2], 0.05 * CAM.F / p[2], 0, 0, 7); ctx.fill(); } } else { const u = (dr - 1.0) / 0.4, p = proj([-1.4, 0.015, -6.5]); if (p) { ctx.strokeStyle = `rgba(200,220,240,${0.5 * (1 - u)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(p[0], p[1], u * 0.3 * CAM.F / p[2], u * 0.1 * CAM.F / p[2], 0, 0, 7); ctx.stroke(); } }
    blob(-1.4, -6.5, 0.4, 0.2, [20, 24, 30], 0.5, 10, 0.014, 0, 2);
  });
  push(distTo([-5.4, 0.4, -4.4]), () => { // cot, bucket, shackle chain
    obox(-5.6, 0.0, -4.6, 1.0, 0.36, 2.1, 0, [54, 54, 58], { lw: 1.1 }); obox(-5.6, 0.36, -4.6, 0.96, 0.12, 2.05, 0, [126, 118, 96], { lw: 1.1 }); obox(-5.6, 0.48, -4.2, 0.9, 0.07, 1.3, 0, [88, 94, 86], { lw: 1 }); obox(-5.6, 0.48, -5.4, 0.6, 0.12, 0.4, 0, [180, 176, 164], { lw: 1 });
    cyl(-3.4, 0, -5.6, 0.24, 0.42, [90, 92, 98], 10, { r1: 0.2, ink: true }); floorDisc(-3.4, 0.42, -5.6, 0.2, [20, 22, 26], 10, { noink: true });
    for (let k = 0; k < 9; k++) { const x = -2.2 + 0.05 * Math.sin(k * 0.9), y = 2.6 - k * 0.17, p = proj([x, y, -6.78]); if (p) { const R = 0.045 * CAM.F / p[2]; ctx.strokeStyle = '#2c2c30'; ctx.lineWidth = Math.max(1.5, R * 0.5); ctx.beginPath(); if (k % 2) ctx.ellipse(p[0], p[1], R * 0.45, R, 0, 0, 7); else ctx.ellipse(p[0], p[1], R, R * 0.45, 0, 0, 7); ctx.stroke(); } }
    obox(-2.2, 0.64, -6.76, 0.4, 0.07, 0.08, 0, [36, 36, 40], { noink: true });
  });
  push(distTo([0, 2, -2.6]), () => { // light cone and dust
    const p0 = proj([0, 3.4, -2.6]), p1 = proj([-2.4, 0, -2.0]), p2 = proj([2.4, 0, -2.0]); if (p0 && p1 && p2) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, 'rgba(255,236,190,0.22)'); g.addColorStop(1, 'rgba(255,236,190,0.0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
    dustMotes(t, 0, 1.8, -2.6, 36);
  });
};

// -------------------- ROAD --------------------
DET.road = (push, t, o) => {
  push(FAR, () => {
    for (const sd of [-1, 1]) for (let z = -8; z < 14; z += 1.5) blob(sd * 0.85, z + 0.5, 0.2, 0.9, [90, 74, 56], 0.5, 8, 0.012, 0, z);   // wheel ruts
    for (let i = 0; i < 160; i++) { const x = -1.9 + 3.8 * hsh(i), z = -7 + 20 * hsh(i + 50); blob(x, z, 0.05 + 0.05 * hsh(i + 3), 0.04 + 0.04 * hsh(i + 8), hsh(i + 9) > 0.5 ? [178, 160, 132] : [96, 82, 64], 0.7, 6, 0.013, 0, i); }
    [[-0.6, 1.0, 1.3, 0.6], [0.7, 5.5, 1.1, 0.5], [-0.3, 9, 1.5, 0.7]].forEach((p, i) => puddle(p[0], p[1], p[2], p[3], [220, 190, 170], i * 3));
    for (let i = 0; i < 300; i++) { const sd = i % 2 ? 1 : -1, x = sd * (2.1 + 1.4 * hsh(i)), z = -6 + 20 * hsh(i + 4), a = proj([x, 0, z]), b = proj([x + 0.05 * Math.sin(t + i), 0.25 + 0.3 * hsh(i + 7), z]); if (!a || !b) continue; ctx.strokeStyle = rgb(mixc([86, 110, 60], [150, 164, 80], hsh(i + 9)), 0.9); ctx.lineWidth = Math.max(1, 0.02 * CAM.F / a[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (let i = 0; i < 50; i++) { const x = (i % 2 ? 1 : -1) * (2.4 + 8 * hsh(i * 1.3)), z = -6 + 18 * hsh(i * 2.7), p = proj([x, 0.22, z]); if (!p) continue; ctx.fillStyle = ['#f4e8a0', '#fff', '#e8708a'][i % 3]; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(1, 0.05 * CAM.F / p[2]), 0, 7); ctx.fill(); }
  });
  push(distTo([0, 1, -3]), () => { // fence with wire, telephone poles, hay bales
    for (const sd of [-1, 1]) for (let z = -6; z < 14; z += 2.4) { obox(sd * 2.7, 0, z, 0.12, 1.2, 0.12, 0, [100, 78, 54], { lw: 1 }); }
    for (const sd of [-1, 1]) for (const y of [0.35, 0.7, 1.05]) { const a = proj([sd * 2.7, y, -6]), b = proj([sd * 2.7, y, 14]); if (a && b) { ctx.strokeStyle = 'rgba(40,40,44,0.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
    for (const z of [-5, 3, 11]) { cyl(5.0, 0, z, 0.1, 6.2, [86, 66, 46], 8, { r1: 0.08 }); obox(5.0, 5.5, z, 1.5, 0.1, 0.1, 0, [80, 60, 42], { noink: true }); for (const dx of [-0.65, 0.65]) cyl(5.0 + dx, 5.6, z, 0.04, 0.16, [200, 220, 220], 6, { noink: true }); }
    for (const dx of [-0.65, 0, 0.65]) { ctx.strokeStyle = 'rgba(20,20,24,0.75)'; ctx.lineWidth = 1.6; ctx.beginPath(); let st = false; for (let z = -5; z <= 11.01; z += 0.5) { const sag = 0.35 * Math.sin(((z + 5) % 8) / 8 * Math.PI), p = proj([5.0 + dx, 5.66 - sag, z]); if (!p) { st = false; continue; } if (!st) { ctx.moveTo(p[0], p[1]); st = true; } else ctx.lineTo(p[0], p[1]); } ctx.stroke(); }
    for (const [x, z] of [[-4.6, 2.5], [-6.2, 1.2]]) { cyl(x, 0, z, 0.55, 0.6, [214, 180, 90], 12, { ink: true }); for (const y of [0.15, 0.4]) cyl(x, y, z, 0.57, 0.04, [140, 110, 50], 12, { noink: true }); }
  });
  push(distTo([0, 2, -6.8]), () => { // wall: ivy, moss, drainpipe, lantern, crows
    for (let i = 0; i < 26; i++) { const x = i > 13 ? 3.2 + 5.5 * hsh(i * 2.7) : -12 + 8.6 * hsh(i * 2.7), y = 0.3 + 3.2 * hsh(i * 1.9), p = proj([x, y, -6.52]); if (!p) continue; const R = (0.2 + 0.4 * hsh(i + 5)) * CAM.F / p[2]; ctx.fillStyle = `rgba(${40 + 30 * hsh(i)},${86 + 40 * hsh(i + 2)},46,0.8)`; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(p[0] + R * (hsh(i * 3 + k) - 0.5) * 1.6, p[1] + R * (hsh(i * 5 + k) - 0.5) * 1.6, R * 0.5, R * 0.36, hsh(k) * 3, 0, 7); ctx.fill(); } }
    cyl(-3.0, 0, -6.5, 0.06, 4.2, [70, 72, 76], 8, {}); obox(2.6, 2.2, -6.5, 0.1, 0.5, 0.1, 0, [30, 30, 34], { noink: true }); obox(2.6, 2.7, -6.5, 0.3, 0.3, 0.3, 0, [48, 48, 52], { lw: 1 }); drawGlow([2.6, 2.8, -6.3], 2.4, [255, 210, 140], 0.28); drawGlow([2.6, 2.8, -6.3], 0.5, [255, 240, 200], 0.6);
    for (const x of [-7.5, 8.2]) { obox(x, 4.4, -7.0, 0.42, 0.3, 0.2, 0, [20, 20, 24], { noink: true }); obox(x - 0.28, 4.62, -7.0, 0.16, 0.2, 0.16, 0, [20, 20, 24], { noink: true }); obox(x - 0.4, 4.68, -7.0, 0.14, 0.05, 0.05, 0.0, [60, 52, 30], { noink: true }); }
  });
  push(FAR - 1, () => birdsSky(t, 8));
};
function inject(name, fn) { return fn; }
