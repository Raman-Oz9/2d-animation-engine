// THE KING AND THE HOUNDS — world: throne hall (origin), kennel (x = 50), castle at night (x = 200)
'use strict';
const DEG = Math.PI / 180;
const CR = { stone: [92, 86, 84], stoneD: [88, 80, 76], flag: [92, 88, 88], wood: [108, 70, 40], woodD: [70, 46, 28], red: [126, 28, 44], gold: [214, 170, 62], straw: [186, 150, 84], iron: [58, 62, 70] };
const HW = 6, HZ0 = -4.5, HZ1 = 5.4, WH = 9.5; // throne hall half-width, back wall, front edge, wall height
const KX = 50, KW = 6, KZ0 = -4, KZ1 = 4.8, KH = 7; // kennel centre, half-width, back wall, front edge, height
const CX = 200; // castle origin

function plaque(P, w, h, fn) {
  const o = proj(P(0, 0)), u = proj(P(1, 0)), v = proj(P(0, 1)); if (!o || !u || !v) return;
  ctx.save(); ctx.transform(u[0] - o[0], u[1] - o[1], v[0] - o[0], v[1] - o[1], o[0], o[1]); ctx.scale(1 / 100, 1 / 100);
  const lw = 100 * 2.2 / Math.max(8, Math.hypot(u[0] - o[0], u[1] - o[1])); fn(lw * 0.7); ctx.restore();
}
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

// ---------------------------------------------------------------- lighting
function lightsH(t) {
  const f = 0.93 + 0.07 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1);
  LIGHTS = [
    { p: [0, 4.4, -1.5], c: [255, 200, 130], k: 1.0 * f, r: 5.5 },       // chandelier
    { p: [-5.4, 2.6, -1.6], c: [255, 150, 70], k: 1.0 * f, r: 3.2 },      // door torch
    { p: [5.2, 2.8, -3.4], c: [255, 150, 70], k: 1.0 * f, r: 3.2 },       // throne torch
    { p: [-2.5, 1.4, -2.2], c: [255, 190, 110], k: 0.9 * f, r: 2.0 },     // war-table candles
    { p: [0, 4.5, -4.2], c: [120, 160, 230], k: 0.55, r: 7 },             // moon through the windows
  ];
  AMB = [0.2, 0.21, 0.3]; FOGC = [10, 14, 24]; FOG0 = 14; FOG1 = 70;
}
function lightsN(t, dawn) {
  const f = 0.9 + 0.1 * Math.sin(t * 8.1) + 0.05 * Math.sin(t * 15.3);
  LIGHTS = [
    { p: [KX - 5.3, 2.6, -1.0], c: [255, 150, 70], k: 1.1 * f, r: 3.4 },
    { p: [KX + 2.0, 2.7, KZ0 + 0.3], c: [255, 150, 70], k: 0.8 * f, r: 3.0 },
    { p: [KX - 1.0, 3.6, KZ0 + 0.1], c: [130, 170, 235], k: 0.8 + 0.5 * dawn, r: 6 },   // moon (dawn) through the bars
    { p: [KX + 3.0, 3.0, 2.8], c: [90, 110, 170], k: 0.3, r: 6 },
  ];
  AMB = [0.26 + 0.1 * dawn, 0.27 + 0.1 * dawn, 0.36 + 0.1 * dawn]; FOGC = [8, 10, 18]; FOG0 = 14; FOG1 = 70;
}

// ---------------------------------------------------------------- the throne hall
function banner(P, w, h, col, emblem) {
  plaque(P, w, h, lw => {
    const g = ctx.createLinearGradient(0, 0, 100, 0); g.addColorStop(0, rgb(mixc(col, [0, 0, 0], 0.35))); g.addColorStop(0.5, rgb(col)); g.addColorStop(1, rgb(mixc(col, [0, 0, 0], 0.3)));
    ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.4; ctx.beginPath(); ctx.moveTo(0, 100); ctx.lineTo(0, 4); ctx.lineTo(100, 4); ctx.lineTo(100, 100); ctx.lineTo(50, 82); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = rgb(CR.gold); ctx.lineWidth = lw * 2.4; ctx.beginPath(); ctx.moveTo(6, 92); ctx.lineTo(6, 10); ctx.lineTo(94, 10); ctx.lineTo(94, 92); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = lw * 1.2; for (let q = 1; q < 6; q++) { ctx.beginPath(); ctx.moveTo(q * 100 / 6, 8); ctx.lineTo(q * 100 / 6 + 2, 90); ctx.stroke(); }
    if (emblem) { ctx.fillStyle = rgb(CR.gold); ctx.strokeStyle = 'rgba(80,50,10,0.9)'; ctx.lineWidth = lw; // crown over crossed swords
      ctx.beginPath(); ctx.moveTo(30, 52); ctx.lineTo(28, 70); ctx.lineTo(40, 62); ctx.lineTo(50, 74); ctx.lineTo(60, 62); ctx.lineTo(72, 70); ctx.lineTo(70, 52); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = rgb(CR.gold); ctx.lineWidth = lw * 2.2; ctx.beginPath(); ctx.moveTo(30, 20); ctx.lineTo(70, 44); ctx.moveTo(70, 20); ctx.lineTo(30, 44); ctx.stroke(); }
  });
}
function archWindow(x, y0, w, h, z, t) { // tall arched window in the back wall, with a night sky and moonlight
  plaque((u, v) => [x + u * w, y0 + v * h, z + 0.02], w, h, lw => {
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.arc(50, 50, 50, Math.PI, 0, true); ctx.lineTo(100, 0); ctx.closePath();
    const g = ctx.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, '#2c4a6a'); g.addColorStop(1, '#0c1a30'); ctx.fillStyle = g; ctx.fill();
    ctx.save(); ctx.clip(); for (let i = 0; i < 9; i++) { ctx.fillStyle = `rgba(230,240,255,${0.5 + 0.4 * Math.sin(t * 2 + i)})`; ctx.fillRect(10 + hsh(i + x) * 80, 20 + hsh(i * 3 + x) * 90, 2.2, 2.2); } ctx.fillStyle = 'rgba(210,225,255,0.85)'; ctx.beginPath(); ctx.arc(66, 78, 9, 0, 7); ctx.fill(); ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.arc(50, 50, 50, Math.PI, 0, true); ctx.lineTo(100, 0); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = '#2a2622'; ctx.lineWidth = lw * 2.4; ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, 100); ctx.moveTo(0, 36); ctx.lineTo(100, 36); ctx.moveTo(0, 62); ctx.lineTo(100, 62); ctx.stroke();
    ctx.strokeStyle = rgb(CR.stone); ctx.lineWidth = lw * 5; ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-3, 50); ctx.arc(50, 50, 53, Math.PI, 0, true); ctx.lineTo(103, 0); ctx.stroke();
  });
}
function throneK() { // throne on the dais against the right wall, facing -x
  const x = 4.7, y = 0.5, z = -1.2, c = [96, 60, 38];
  obox(x, y, z, 0.9, 0.34, 1.0, 0, c, { tex: 'plank', seed: 21, lw: 1.6 });
  obox(x + 0.05, y + 0.5, z, 0.8, 0.12, 0.96, 0, [126, 28, 44], { lw: 1.6 });             // red cushion
  obox(x + 0.42, y + 0.5, z, 0.14, 1.9, 1.15, 0, c, { tex: 'plank', seed: 22, lw: 1.6 });   // tall back
  obox(x + 0.42, y + 2.35, z, 0.16, 0.3, 0.6, 0, CR.gold, { lw: 1.6 });                    // gold crest
  obox(x + 0.42, y + 2.65, z, 0.12, 0.2, 0.3, 0, CR.gold, { lw: 1.6 });
  for (const dz of [-0.52, 0.52]) { obox(x, y + 0.5, z + dz, 0.8, 0.38, 0.12, 0, c, { tex: 'plank', seed: 23, lw: 1.6 }); obox(x - 0.36, y + 0.86, z + dz, 0.12, 0.1, 0.16, 0, CR.gold, { lw: 1.4 }); }
  contactShadow(x - 0.2, 0.5, z, 0.8, 0.8, 0.3);
}
function tableH(t, o = {}) { // the war table with the map of the northern border
  const x = -2.6, z = -2.3, w = 2.2, d = 1.1, h = 0.95;
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) obox(x + dx * (w / 2 - 0.1), 0, z + dz * (d / 2 - 0.1), 0.14, h, 0.14, 0, CR.woodD, { lw: 1.6 });
  obox(x, h - 0.1, z, w, 0.1, d, 0, CR.wood, { tex: 'plank', top: 'plank', seed: 5, lw: 1.8 }); contactShadow(x, 0, z, 1.3, 0.8, 0.35);
  plaque((u, v) => [x - 0.95 + u * 1.9, h + 0.002, z + 0.45 - v * 0.9], 1.9, 0.9, lw => { // map, laid flat
    ctx.fillStyle = '#d2bd8a'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = 'rgba(70,40,20,0.8)'; ctx.lineWidth = lw * 2; ctx.strokeRect(2, 2, 96, 96);
    ctx.beginPath(); ctx.moveTo(6, 24); for (let i = 0; i <= 12; i++) ctx.lineTo(6 + i * 7.6, 26 + 8 * Math.sin(i * 1.3) + 4 * Math.sin(i * 3.1)); ctx.stroke();
    ctx.strokeStyle = 'rgba(170,40,30,0.9)'; ctx.lineWidth = lw * 2.4; ctx.setLineDash([8, 5]); ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(90, 14); ctx.stroke(); ctx.setLineDash([]);
    if (ST.pulse > 0.01) { const a = ST.pulse * (0.65 + 0.35 * Math.sin(ST.t * 12)); ctx.strokeStyle = `rgba(255,70,50,${a})`; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.shadowColor = "rgba(255,60,40,0.9)"; ctx.shadowBlur = 24; ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(90, 14); ctx.stroke(); ctx.strokeStyle = `rgba(255,200,170,${a})`; ctx.shadowBlur = 0; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(90, 14); ctx.stroke(); }
    ctx.fillStyle = 'rgba(70,40,20,0.7)'; for (const [mx, my] of [[24, 60], [50, 66], [72, 58], [40, 82], [80, 80]]) { ctx.beginPath(); ctx.moveTo(mx - 7, my); ctx.lineTo(mx, my + 12); ctx.lineTo(mx + 7, my); ctx.fill(); }
    ctx.fillStyle = 'rgba(30,60,120,0.5)'; ctx.beginPath(); ctx.ellipse(18, 80, 12, 6, 0, 0, 7); ctx.fill();
  });
  for (const [dx, hh] of [[0.8, 0.3], [-0.85, 0.22]]) { const cx = x + dx, cz = z - 0.28; cyl(cx, h, cz, 0.05, hh, [226, 214, 180], 8, { ink: true }); flame([cx, h + hh + 0.07, cz], 0.07, t, dx * 9); }
  cyl(x + 0.15, h, z - 0.3, 0.06, 0.16, [198, 164, 70], 10, { ink: true });
}
function chandelier(t) {
  const cx = 0, cy = 4.7, cz = -1.5;
  const a = proj([cx, WH, cz]), b = proj([cx, cy + 0.3, cz]); if (a && b) { ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.beginPath(); let pen = false; for (let i = 0; i <= 40; i++) { const ag = i / 40 * 6.2832, p = proj([cx + 1.0 * Math.cos(ag), cy, cz + 0.55 * Math.sin(ag)]); if (!p) continue; pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; } ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#3c3a40'; ctx.lineWidth = 7; ctx.stroke();
  for (let i = 0; i < 8; i++) { const ag = i / 8 * 6.2832; const p = [cx + 1.0 * Math.cos(ag), cy, cz + 0.55 * Math.sin(ag)]; cyl(p[0], cy, p[2], 0.035, 0.14, [226, 214, 180], 6, { ink: true }); flame([p[0], cy + 0.2, p[2]], 0.055, t, i); }
}
function drawHall(t, o = {}) {
  lightsH(t); const door = o.door || 0;
  { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#060a14'); g.addColorStop(0.5, '#0b1422'); g.addColorStop(1, '#04070d'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  // walls
  faceDraw([[-HW, 0, HZ0], [HW, 0, HZ0], [HW, WH, HZ0], [-HW, WH, HZ0]], [0, 0, 1], CR.stone, { noink: true, tex: 'stone', seed: 3, dim: [12, WH] });
  faceDraw([[-HW, 0, HZ1], [-HW, 0, HZ0], [-HW, WH, HZ0], [-HW, WH, HZ1]], [1, 0, 0], CR.stone, { noink: true, tex: 'stone', seed: 5, dim: [7.5, WH] });
  faceDraw([[HW, 0, HZ0], [HW, 0, HZ1], [HW, WH, HZ1], [HW, WH, HZ0]], [-1, 0, 0], CR.stone, { noink: true, tex: 'stone', seed: 7, dim: [7.5, WH] });
  faceDraw([[-HW, 0, HZ1], [HW, 0, HZ1], [HW, 0, HZ0], [-HW, 0, HZ0]], [0, 1, 0], CR.flag, { noink: true, tex: 'flag', seed: 9, dim: [12, 7.5] });
  // moonlit windows and banners on the back wall
  for (const x of [-3.9, -0.3, 3.3]) archWindow(x, 1.9, 1.4, 3.6, HZ0, t);
  banner((u, v) => [-2.25 + u * 0.95, 1.2 + v * 4.9, HZ0 + 0.03], 0.95, 4.9, CR.red, true); banner((u, v) => [1.35 + u * 0.95, 1.2 + v * 4.9, HZ0 + 0.03], 0.95, 4.9, [30, 50, 96], true);
  // door in the left wall (open: a lit corridor beyond)
  plaque((u, v) => [-HW + 0.02, v * 3.9, 1.1 - u * 2.7], 2.7, 3.9, lw => {
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.arc(50, 50, 50, Math.PI, 0, true); ctx.lineTo(100, 0); ctx.closePath(); ctx.fillStyle = '#05070c'; ctx.fill();
    if (door > 0.01) { const g = ctx.createLinearGradient(0, 0, 0, 100); g.addColorStop(0, 'rgba(255,150,70,0.0)'); g.addColorStop(1, `rgba(255,150,70,${0.34 * door})`); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = lw * 2; for (let q = 1; q < 6; q++) { ctx.beginPath(); ctx.moveTo(q * 16, 0); ctx.lineTo(q * 16, 70); ctx.stroke(); } }
    else { ctx.fillStyle = rgb(CR.woodD); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = lw * 2.4; for (let q = 1; q < 6; q++) { ctx.beginPath(); ctx.moveTo(q * 16.6, 0); ctx.lineTo(q * 16.6, 112); ctx.stroke(); } ctx.fillStyle = '#6a6a72'; for (const yy of [20, 55, 85]) ctx.fillRect(0, yy, 100, 4); ctx.fillStyle = '#c9a63c'; ctx.beginPath(); ctx.arc(14, 38, 4.5, 0, 7); ctx.arc(86, 38, 4.5, 0, 7); ctx.fill(); }
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.arc(50, 50, 50, Math.PI, 0, true); ctx.lineTo(100, 0); ctx.stroke(); ctx.strokeStyle = rgb(CR.stoneD); ctx.lineWidth = lw * 5; ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-3, 50); ctx.arc(50, 50, 53, Math.PI, 0, true); ctx.lineTo(103, 0); ctx.stroke();
  });
  // great banner + candlesticks behind the throne
  banner((u, v) => [HW - 0.03, 1.0 + v * 4.6, -2.7 + u * 3.0], 3.0, 4.6, CR.red, true);
  // wall torches (door, throne)
  for (const [tx, ty, tz, nx] of [[-HW + 0.18, 2.6, -1.6 - 1.6, 1], [HW - 0.18, 2.8, -3.6, -1]]) { obox(tx, ty - 0.35, tz, 0.1, 0.5, 0.1, 0, CR.iron, { lw: 1.2 }); obox(tx - nx * 0.04, ty + 0.12, tz, 0.2, 0.06, 0.2, 0, CR.iron, { lw: 1.2 }); flame([tx + nx * 0.05, ty + 0.26, tz], 0.12, t, tx); }
  aoStrip([-HW, 0, HZ0], [HW, 0, HZ0], [0, 0, 1], 0.9, 0.5); aoStrip([HW, 0, HZ0], [HW, 0, HZ1], [-1, 0, 0], 0.8, 0.45); aoStrip([-HW, 0, HZ0], [-HW, 0, HZ1], [1, 0, 0], 0.8, 0.45);
  // dais with steps, carpet running to it
  obox(4.4, 0, -1.2, 3.4, 0.5, 4.2, 0, CR.stone, { tex: 'flag', top: 'flag', seed: 31, lw: 1.8 }); obox(2.5, 0, -1.2, 0.5, 0.25, 4.2, 0, CR.stone, { tex: 'flag', top: 'flag', seed: 33, lw: 1.8 });
  faceDraw([[-5.2, 0.004, -0.55], [3.0, 0.004, -0.55], [3.0, 0.004, -1.85], [-5.2, 0.004, -1.85]], [0, 1, 0], CR.red, { noink: true, tex: 'plaster', seed: 41, dim: [8, 1.3] });
  for (const zz of [-0.55, -1.85]) { const a = proj([-5.2, 0.006, zz]), b = proj([3.0, 0.006, zz]); if (a && b) { ctx.strokeStyle = rgb(CR.gold); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  tableH(t); throneK();
  // moonlight falling from the windows onto the floor
  for (const x of [-3.9, -0.3, 3.3]) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const p = [[x, 1.9, HZ0 + 0.1], [x + 1.4, 1.9, HZ0 + 0.1], [x + 2.2, 0, HZ0 + 3.2], [x + 0.2, 0, HZ0 + 3.2]].map(q => proj(q)); if (p.every(Boolean)) { const g = ctx.createLinearGradient(p[0][0], p[0][1], p[2][0], p[2][1]); g.addColorStop(0, 'rgba(150,190,255,0.16)'); g.addColorStop(1, 'rgba(150,190,255,0.02)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); p.slice(1).forEach(q => ctx.lineTo(q[0], q[1])); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  chandelier(t);
}

// ---------------------------------------------------------------- the kennel
function strawPatch(cx, cz, w, d, seed, n) {
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const u = hsh(seed + i * 1.7), v = hsh(seed * 3 + i * 2.3), x = cx + (u - 0.5) * w, z = cz + (v - 0.5) * d, a = hsh(seed + i * 5.1) * 6.28, l = 0.16 + 0.16 * hsh(i + seed), c = hsh(seed + i * 0.7);
    const A = proj([x, 0.01, z]), B = proj([x + Math.cos(a) * l, 0.012 + 0.03 * hsh(i), z + Math.sin(a) * l]); if (!A || !B) continue;
    const lit = lightAt([x, 0.3, z]); ctx.strokeStyle = `rgba(${(150 + 70 * c) * lit | 0},${(112 + 56 * c) * lit | 0},${(52 + 40 * c) * lit | 0},0.9)`; ctx.lineWidth = Math.max(1, 0.022 * CAM.F / A[2]); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
  }
}
function bone(x, z, a, big) {
  plaque((u, v) => [x + (u - 0.5) * 0.46 * Math.cos(a) - (v - 0.5) * 0.46 * Math.sin(a), 0.014, z + (u - 0.5) * 0.46 * Math.sin(a) + (v - 0.5) * 0.46 * Math.cos(a)], 0.46, 0.46, lw => { ctx.strokeStyle = INK; ctx.lineWidth = lw * 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(14, 50); ctx.lineTo(86, 50); ctx.stroke(); ctx.fillStyle = '#d8cfb4'; for (const bx of [14, 86]) for (const by of [44, 56]) { ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.2; ctx.stroke(); } ctx.strokeStyle = '#d8cfb4'; ctx.lineWidth = lw * 4.4; ctx.beginPath(); ctx.moveTo(14, 50); ctx.lineTo(86, 50); ctx.stroke(); });
}
function drawKennel(t, o = {}) {
  lightsN(t, o.dawn || 0); const gate = o.gate || 0, X0 = KX - KW, X1 = KX + KW;
  { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05070d'); g.addColorStop(1, '#030509'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  faceDraw([[X0, 0, KZ0], [X1, 0, KZ0], [X1, KH, KZ0], [X0, KH, KZ0]], [0, 0, 1], CR.stoneD, { noink: true, tex: 'stone', seed: 51, dim: [12, KH] });
  faceDraw([[X0, 0, KZ1], [X0, 0, KZ0], [X0, KH, KZ0], [X0, KH, KZ1]], [1, 0, 0], CR.stoneD, { noink: true, tex: 'stone', seed: 53, dim: [7, KH] });
  faceDraw([[X1, 0, KZ0], [X1, 0, KZ1], [X1, KH, KZ1], [X1, KH, KZ0]], [-1, 0, 0], CR.stoneD, { noink: true, tex: 'stone', seed: 55, dim: [7, KH] });
  faceDraw([[X0, 0, KZ1], [X1, 0, KZ1], [X1, 0, KZ0], [X0, 0, KZ0]], [0, 1, 0], [74, 70, 70], { noink: true, tex: 'flag', seed: 57, dim: [12, 7] });
  // vaulted alcoves with bars along the back wall, and a high barred window letting the moon in
  for (const x of [KX - 4.2, KX + 4.2]) plaque((u, v) => [x - 0.9 + u * 1.8, 0.0 + v * 2.6, KZ0 + 0.02], 1.8, 2.6, lw => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.arc(50, 50, 50, Math.PI, 0, true); ctx.lineTo(100, 0); ctx.closePath(); ctx.fillStyle = '#04060a'; ctx.fill(); ctx.strokeStyle = '#4a4e58'; ctx.lineWidth = lw * 2.6; for (let q = 1; q < 6; q++) { ctx.beginPath(); ctx.moveTo(q * 16.6, 0); ctx.lineTo(q * 16.6, 104); ctx.stroke(); } ctx.strokeStyle = INK; ctx.lineWidth = lw * 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.arc(50, 50, 50, Math.PI, 0, true); ctx.lineTo(100, 0); ctx.stroke(); });
  plaque((u, v) => [KX - 1.8 + u * 1.6, 2.9 + v * 1.1, KZ0 + 0.02], 1.6, 1.1, lw => { ctx.fillStyle = o.dawn ? '#c8b894' : '#16243c'; ctx.fillRect(0, 0, 100, 100); ctx.fillStyle = o.dawn ? 'rgba(255,230,170,0.7)' : 'rgba(190,210,255,0.5)'; ctx.fillRect(0, 0, 100, 100); ctx.strokeStyle = '#2a2c34'; ctx.lineWidth = lw * 3; for (let q = 0; q <= 4; q++) { ctx.beginPath(); ctx.moveTo(q * 25, 0); ctx.lineTo(q * 25, 100); ctx.stroke(); } ctx.strokeStyle = INK; ctx.lineWidth = lw * 3.6; ctx.strokeRect(0, 0, 100, 100); });
  { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const p = [[KX - 1.8, 4.0, KZ0 + 0.1], [KX - 0.2, 4.0, KZ0 + 0.1], [KX + 1.9, 0, KZ0 + 3.6], [KX - 0.6, 0, KZ0 + 3.6]].map(q => proj(q)); if (p.every(Boolean)) { const g = ctx.createLinearGradient(p[0][0], p[0][1], p[2][0], p[2][1]); g.addColorStop(0, `rgba(160,200,255,${0.2 + 0.12 * (o.dawn || 0)})`); g.addColorStop(1, 'rgba(160,200,255,0.02)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); p.slice(1).forEach(q => ctx.lineTo(q[0], q[1])); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  // the gate in the left wall: iron bars, steps climbing away behind it
  plaque((u, v) => [X0 + 0.02, v * 3.0, 0.9 - u * 2.6], 2.6, 3.0, lw => {
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.arc(50, 50, 50, Math.PI, 0, true); ctx.lineTo(100, 0); ctx.closePath(); const g = ctx.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, '#040508'); g.addColorStop(1, `rgba(${40 + 90 * gate | 0},${30 + 50 * gate | 0},${20 + 24 * gate | 0},1)`); ctx.fillStyle = g; ctx.fill();
    for (let s = 0; s < 6; s++) { ctx.fillStyle = `rgba(${70 + s * 8},${62 + s * 6},${56 + s * 4},0.85)`; ctx.fillRect(0, s * 12, 100, 5); }
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.arc(50, 50, 50, Math.PI, 0, true); ctx.lineTo(100, 0); ctx.stroke(); ctx.strokeStyle = rgb(CR.stone); ctx.lineWidth = lw * 5; ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-3, 50); ctx.arc(50, 50, 53, Math.PI, 0, true); ctx.lineTo(103, 0); ctx.stroke();
  });
  if (gate < 0.98) { // the iron gate itself, hinged at its far edge and swinging into the corridor
    const ang = gate * 1.45, hz = -0.5 - 0 * ang, c = Math.cos(ang), s = Math.sin(ang), gw = 2.5;
    const P = (u, v) => [X0 + 0.04 + s * u * gw * 1.0, v * 3.1, hz + c * u * gw * -1 + 1.4];
    for (let q = 0; q <= 8; q++) { const u = q / 8, a = P(u, 0), b = P(u, 3.1 / 3.1 * 0.82); const A = proj(a), B = proj(b); if (!A || !B) continue; ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.strokeStyle = '#555a66'; ctx.lineWidth = 5; ctx.stroke(); }
    for (const v of [0.05, 0.4, 0.8]) { const A = proj(P(0, v)), B = proj(P(1, v)); if (!A || !B) continue; ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.strokeStyle = '#6a707c'; ctx.lineWidth = 6; ctx.stroke(); }
  }
  // iron ring and chain-staple on the right wall; torches
  obox(X1 - 0.07, 0.9, -0.8, 0.14, 0.14, 0.14, 0, CR.iron, { lw: 1.2 }); obox(X1 - 0.05, 0.55, -0.8, 0.1, 0.5, 0.1, 0, [48, 50, 56], { lw: 1.2 });
  for (const [tx, tz, nx] of [[X0 + 0.16, -2.6, 1], [KX + 2.0, KZ0 + 0.16, 0]]) { obox(tx, 1.9, tz, 0.1, 0.5, 0.1, 0, CR.iron, { lw: 1.2 }); flame([tx + (nx ? 0.05 : 0), 2.55, tz + (nx ? 0 : 0.05)], 0.12, t, tx); }
  aoStrip([X0, 0, KZ0], [X1, 0, KZ0], [0, 0, 1], 0.9, 0.55); aoStrip([X1, 0, KZ0], [X1, 0, KZ1], [-1, 0, 0], 0.8, 0.5); aoStrip([X0, 0, KZ0], [X0, 0, KZ1], [1, 0, 0], 0.8, 0.5);
  // straw bedding and bones
  strawPatch(KX + 2.6, -0.5, 6.4, 5.2, 3, 360); strawPatch(KX - 2.4, -0.8, 5.2, 4.4, 11, 220); strawPatch(KX + 0.5, 1.5, 7, 2.4, 17, 120);
  [[KX - 3.2, 1.0, 0.6], [KX - 1.6, -2.2, 2.1], [KX - 0.5, 0.4, 1.0], [KX + 0.9, 1.6, -0.4], [KX + 1.5, -1.9, 0.2]].forEach(b => bone(b[0], b[1], b[2]));
  cyl(KX - 3.2, 0, -3.2, 0.5, 0.35, [96, 66, 40], 14, { ink: true, stripe: 0.12, stripeCol: [80, 54, 32] }); contactShadow(KX - 3.2, 0, -3.2, 0.7, 0.6, 0.4); // empty water trough
  obox(KX - 3.6, 0, -2.9, 0.9, 0.22, 0.5, 0, [70, 50, 34], { lw: 1.4 });
}

// ---------------------------------------------------------------- the castle at night
function cone(cx, y0, cz, r, h, col, N) { for (let i = 0; i < N; i++) { const a0 = i / N * 6.2832, a1 = (i + 1) / N * 6.2832, am = (a0 + a1) / 2; const v = [[cx + r * Math.cos(a0), y0, cz + r * Math.sin(a0)], [cx + r * Math.cos(a1), y0, cz + r * Math.sin(a1)], [cx, y0 + h, cz], [cx, y0 + h, cz]]; faceDraw(v, [Math.cos(am), 0.5, Math.sin(am)], col, { noink: true }); } }
function drawCastle(t, o = {}) {
  lightsN(t, 0); AMB = [0.22, 0.26, 0.38]; FOGC = [14, 24, 38]; FOG0 = 40; FOG1 = 220; const dawn = o.dawn || 0;
  const hy = drawSky(-30, t, 0); if (dawn > 0) { ctx.save(); ctx.fillStyle = `rgba(255,170,90,${0.34 * dawn})`; const g = ctx.createLinearGradient(0, Math.max(0, hy - 900), 0, hy); g.addColorStop(0, 'rgba(255,150,80,0)'); g.addColorStop(1, `rgba(255,170,90,${0.5 * dawn})`); ctx.fillStyle = g; ctx.fillRect(0, Math.max(0, hy - 900), W, 900); ctx.restore(); }
  // ground and far hills
  ctx.fillStyle = '#070d12'; ctx.fillRect(0, Math.max(0, hy), W, H);
  const gnd = [[CX - 400, -2, 400], [CX + 400, -2, 400], [CX + 400, -2, -400], [CX - 400, -2, -400]]; fillPoly(gnd, '#0f1a1c', null);
  for (let i = 0; i < 6; i++) { const z = -160 - i * 40, pts = []; for (let k = 0; k <= 12; k++) pts.push([CX - 360 + k * 60, -2 + 14 + 10 * Math.sin(k * 1.3 + i) + 8 * hsh(k + i * 9), z]); pts.push([CX + 360, -2, z], [CX - 360, -2, z]); fillPoly(pts, rgb(mixc([14, 24, 28], [26, 40, 54], i / 6)), null); }
  // the rock and the curtain wall
  const rock = [[CX - 40, -2, 20], [CX + 40, -2, 20], [CX + 30, 12, -4], [CX + 14, 17, -12], [CX - 14, 17, -12], [CX - 30, 12, -4]]; fillPoly(rock, rgb(mixc([40, 40, 44], FOGC, 0.3)), null);
  obox(CX, 14, -4, 46, 9, 4, 0, CR.stone, { tex: 'stone', seed: 61, lw: 1.5, dim: [46, 9] });
  for (let i = -11; i <= 11; i++) obox(CX + i * 2, 23, -2.4, 1.1, 1.3, 1.2, 0, CR.stone, { lw: 1.2 });
  // towers
  for (const [tx, h, r] of [[CX - 24, 34, 4.6], [CX + 24, 30, 4.2]]) { cyl(tx, 14, -4, r, h - 14, CR.stone, 16, { tex: 'stone', seed: 66 + tx, lw: 1.2 }); cone(tx, h, -4, r + 1.0, 14, [86, 38, 42], 16); for (const wy of [h - 8, h - 14]) for (const wd of [-0.6, 0.6]) faceDraw([[tx + wd * 3.2 - 0.5, wy, -4 + r], [tx + wd * 3.2 + 0.5, wy, -4 + r], [tx + wd * 3.2 + 0.5, wy + 1.6, -4 + r], [tx + wd * 3.2 - 0.5, wy + 1.6, -4 + r]], [0, 0, 1], [60, 50, 40], { noink: true, em: [255, 190, 100], emk: 0.9 }); }
  obox(CX, 23, -8, 16, 20, 10, 0, CR.stone, { tex: 'stone', seed: 71, lw: 1.5, dim: [16, 20] });            // the keep
  for (let i = -3; i <= 3; i++) obox(CX + i * 2.2, 43, -3.4, 1.2, 1.6, 1.2, 0, CR.stone, { lw: 1.2 });
  for (const [wx, wy] of [[-4.8, 36], [0, 36], [4.8, 36], [-4.8, 28], [4.8, 28], [0, 28]]) { const lit = hsh(wx * 7 + wy) > 0.2 || o.allLit; faceDraw([[CX + wx - 0.9, wy, -2.9], [CX + wx + 0.9, wy, -2.9], [CX + wx + 0.9, wy + 3.0, -2.9], [CX + wx - 0.9, wy + 3.0, -2.9]], [0, 0, 1], [40, 36, 30], { noink: false, lw: 2, em: lit ? [255, 185, 95] : [20, 26, 40], emk: lit ? 0.92 : 0.5 }); if (lit) drawGlow([CX + wx, wy + 1.5, -2.5], 8, [255, 170, 80], 0.3); }
  // gatehouse with its lit arch, flag on the keep
  obox(CX, 14, 2, 9, 12, 6, 0, CR.stone, { tex: 'stone', seed: 77, lw: 1.5, dim: [9, 12] });
  faceDraw([[CX - 1.6, 14, 5.02], [CX + 1.6, 14, 5.02], [CX + 1.6, 20, 5.02], [CX - 1.6, 20, 5.02]], [0, 0, 1], [20, 16, 12], { noink: true, em: [255, 160, 80], emk: 0.65 }); drawGlow([CX, 16, 6], 12, [255, 160, 80], 0.35);
  { const a = proj([CX, 47, -8]), b = proj([CX, 56, -8]); if (a && b) { ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } const w = Math.sin(t * 3) * 0.6; fillPoly([[CX, 55.8, -8], [CX + 6, 54.8 + w, -8], [CX + 4.5, 53.4, -8], [CX + 6, 52 - w, -8], [CX, 52, -8]], rgb(CR.red), INK, 2); }
  // the kennel yard: a low lit building at the foot of the rock
  obox(CX + 46, 0, 12, 14, 6, 9, 0, CR.stoneD, { tex: 'stone', seed: 81, lw: 1.5, dim: [14, 6] }); obox(CX + 46, 6, 12, 15, 0.8, 10, 0, [70, 40, 36], { lw: 1.5 });
  faceDraw([[CX + 44, 1.5, 16.52], [CX + 47, 1.5, 16.52], [CX + 47, 4.5, 16.52], [CX + 44, 4.5, 16.52]], [0, 0, 1], [20, 16, 12], { noink: false, lw: 2, em: [255, 150, 70], emk: 0.8 }); drawGlow([CX + 45.5, 3, 17.5], 9, [255, 150, 70], 0.4);
}
