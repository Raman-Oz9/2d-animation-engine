// THE KING AND THE HOUNDS — shot list, 2D inserts, scenes, grade.
'use strict';
const A = 'Anton, Impact, sans-serif';
const SH = [], CUTS = [];
(function () {
  // orbit shot: [tx, ty, tz, yaw, r, h, F]; tr = track a character key, k = how strongly
  const S = (a, f, e, o = {}) => SH.push({ a, f, e: e || f, cut: !!o.cut, set: o.set || 'H', tr: o.tr, k: o.k || 0.8 });
  // --- hook: castle, kennel, the king with a torch ---
  S(0, [200, 24, -6, 8, 80, 26, 1000], [200, 24, -6, 0, 56, 24, 1150], { set: 'C' });
  S(3.38, [50, 1.2, -0.6, 0, 9.5, 2.3, 1500], [50.5, 1.2, -0.6, -3, 8, 2.1, 1700], { set: 'N', cut: true });
  S(5.7, [46.8, 1.3, -0.4, 6, 6.2, 1.8, 1800], [46.8, 1.3, -0.4, 0, 5.6, 1.7, 2000], { set: 'N', cut: true, tr: 'kk', k: 0.7 });
  // --- the hall: Maren, the king, the plea ---
  S(8.4, [-0.8, 1.7, -1.2, 0, 8, 1.9, 1750], [-0.8, 1.7, -1.2, -3, 7.2, 1.9, 2000], { set: 'H', cut: true });
  S(12.0, [3.0, 1.4, -1.2, 0, 6.2, 1.8, 1500], [3.2, 1.4, -1.2, -4, 5.6, 1.7, 1750], { set: 'H', cut: true });
  S(14.1, [-1.0, 1.55, -1.2, 8, 5.2, 1.7, 3000], [-1.0, 1.55, -1.2, 4, 5.0, 1.7, 3600], { set: 'H', cut: true });
  S(15.0, [-0.4, 1.4, -1.2, 0, 7.0, 1.9, 1800], [1.8, 1.4, -1.2, -4, 6.4, 1.8, 2000], { set: 'H', cut: true, tr: 'mh', k: 0.85 });
  S(17.2, [3.2, 1.4, -1.2, 4, 5.8, 1.7, 1500], [3.2, 1.4, -1.2, -2, 5.4, 1.7, 1800], { set: 'H', cut: true });
  S(17.95, [-2.6, 0.95, -2.3, 0, 2.7, 3.6, 1900], [-2.6, 0.95, -2.3, 0, 2.5, 3.5, 2200], { set: 'H', cut: true });
  S(19.2, [4.3, 1.35, -1.2, -10, 5.2, 1.7, 3000], [4.3, 1.35, -1.2, -14, 5.0, 1.7, 3400], { set: 'H', cut: true });
  S(20.4, [1.0, 1.4, -1.2, 0, 7.0, 1.8, 1800], [0.0, 1.4, -1.2, 0, 6.6, 1.8, 2000], { set: 'H', cut: true, tr: 'mh', k: 0.8 });
  // --- chained in the kennel ---
  S(21.2, [46.2, 1.2, -0.6, 0, 7.0, 1.7, 1800], [47.2, 1.2, -0.6, -4, 6.6, 1.7, 2000], { set: 'N', cut: true, tr: 'mk', k: 0.75 });
  S(22.95, [4.3, 1.4, -1.2, -9, 5.4, 1.6, 2800], [4.2, 1.45, -1.2, -12, 5.0, 1.6, 3300], { set: 'H', cut: true });
  S(25.5, [200, 22, -6, -6, 55, 22, 1250], [200, 24, -6, 4, 42, 24, 1400], { set: 'C', cut: true });
  S(27.3, [50.5, 1.0, -0.8, 0, 9.0, 2.2, 1500], [50.5, 1.0, -0.8, -4, 8.0, 2.0, 1700], { set: 'N', cut: true });
  S(29.55, [51, 0.9, -0.8, 6, 7.5, 1.8, 1700], [51, 0.9, -0.8, 0, 7.0, 1.7, 1900], { set: 'N', cut: true });
  S(31.7, [45.8, 1.2, -0.4, 14, 6.8, 1.8, 1800], [45.6, 1.2, -0.4, 8, 6.4, 1.8, 2000], { set: 'N', cut: true });
  S(33.65, [0, 0, 0, 0, 0, 0, 0], null, { set: 'I', cut: true });
  S(38.35, [4.3, 1.3, -1.2, -8, 5.2, 1.6, 2600], [4.3, 1.3, -1.2, -12, 4.8, 1.5, 3100], { set: 'H', cut: true });
  S(39.9, [46.0, 1.2, -0.4, 14, 7.0, 1.8, 1700], [46.0, 1.2, -0.4, 6, 6.6, 1.8, 1900], { set: 'N', cut: true });
  S(42.5, [52.4, 0.9, -0.8, 0, 8.0, 2.0, 1400], [52.6, 0.9, -0.8, -3, 7.0, 1.8, 1650], { set: 'N', cut: true });
  S(45.4, [54.2, 0.8, -0.8, 0, 6.6, 1.7, 1700], [54.5, 0.8, -0.8, 0, 5.8, 1.5, 2000], { set: 'N', cut: true });
  S(47.25, [54.5, 0.75, -0.8, 0, 6.0, 1.5, 1950], [54.6, 0.75, -0.8, 0, 5.2, 1.4, 2300], { set: 'N', cut: true });
  S(48.7, [46.4, 1.45, -0.5, 14, 5.0, 1.7, 3000], [46.4, 1.45, -0.5, 8, 4.8, 1.7, 3400], { set: 'N', cut: true });
  S(50.24, [47.4, 1.1, -0.4, 0, 7.6, 1.8, 1500], [49.2, 1.1, -0.4, -4, 7.0, 1.7, 1700], { set: 'F', cut: true });
  S(54.45, [46.4, 1.45, -0.5, 14, 5.0, 1.6, 3000], [46.4, 1.35, -0.5, 8, 4.8, 1.6, 3300], { set: 'N', cut: true });
  S(56.2, [54.2, 0.8, -0.8, 0, 5.5, 1.4, 2300], [54.4, 0.8, -0.8, 0, 5.0, 1.3, 2600], { set: 'N', cut: true });
  S(58.4, [54.6, 1.0, -0.4, 0, 6.0, 1.7, 2000], [54.8, 1.0, -0.4, 0, 5.4, 1.6, 2300], { set: 'N', cut: true });
  S(60.7, [1.6, 1.4, -1.2, 0, 7.4, 1.9, 1400], [2.0, 1.4, -1.2, -3, 6.6, 1.8, 1600], { set: 'H', cut: true });
  S(63.4, [2.8, 1.0, -1.2, -6, 6.0, 1.5, 2000], [2.9, 1.0, -1.2, -10, 5.4, 1.4, 2400], { set: 'H', cut: true });
  S(66.0, [200, 26, -6, 0, 46, 24, 1300], [200, 28, -6, 8, 90, 30, 950], { set: 'C', cut: true });
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; if (s.cut && i > 0) CUTS.push(s.a); });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
function shotState(i, t) { const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = 0.5 * u + 0.5 * u * u * (3 - 2 * u); return s.f.map((v, j) => j === 3 ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k)); }
const TRK = { mh: marenHall, kh: kingHall, mk: marenKennel, kk: kingKennel };
function directCamera(t) {
  if (window.DBG) { setCamFrom(...window.DBG.cam, 0, t); return window.DBG.i; }
  const i = shotIndex(t), s = SH[i]; if (s.set === 'I') return i; const st = shotState(i, t);
  if (s.tr) { const S0 = TRK[s.tr](t - 0.18); if (S0.vis > 0) { st[0] = lerp(st[0], S0.pos[0], s.k); st[2] = lerp(st[2], S0.pos[2], s.k); } }
  setCamFrom(st[0], st[1], st[2], st[3], st[4], st[5], st[6], 0.002, t);
  return i;
}
// ---------- 2D inserts ----------
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}
const paperTex = document.createElement('canvas'); paperTex.width = paperTex.height = 256;
{ const g = paperTex.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = 200 + hsh(i * 1.3) * 55; id.data[i * 4] = v; id.data[i * 4 + 1] = v * 0.97; id.data[i * 4 + 2] = v * 0.9; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
function paperCard(x, y, w, h, rot, tint = 'rgba(120,80,30,0.22)') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 24; ctx.fillStyle = '#e9dcb8'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.save(); ctx.clip(); ctx.globalAlpha = 0.5; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = ctx.createPattern(paperTex, 'repeat'); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  const g = ctx.createRadialGradient(0, 0, h * 0.2, 0, 0, h * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, tint); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(110,70,30,${0.05 + 0.04 * hsh(i)})`; ctx.beginPath(); ctx.ellipse((hsh(i * 3) - 0.5) * w, (hsh(i * 5) - 0.5) * h, 20 + 70 * hsh(i), 14 + 40 * hsh(i + 2), hsh(i) * 3, 0, 7); ctx.fill(); }
  ctx.restore(); ctx.strokeStyle = 'rgba(40,24,10,0.8)'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
}
function insBG(c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
// ---------- 2D inserts ----------
function silhouetteSoldier(x, y, s, ph, hurt, col, banner) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const bob = Math.abs(Math.sin(ph)) * 5 * (hurt ? 0.5 : 1), lean = hurt ? 0.12 : 0.02; ctx.translate(0, -bob); ctx.rotate(lean);
  ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(-6, -46); ctx.lineTo(-9 + Math.sin(ph) * 14, 0); ctx.moveTo(8, -46); ctx.lineTo(10 - Math.sin(ph) * 14, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-18, -44); ctx.lineTo(-14, -112); ctx.lineTo(14, -112); ctx.lineTo(20, -44); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -128, 15, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-17, -130); ctx.quadraticCurveTo(0, -158, 17, -130); ctx.fill();
  ctx.lineWidth = 6; ctx.beginPath(); if (banner) { ctx.moveTo(22, 10); ctx.lineTo(22, -190); ctx.stroke(); ctx.beginPath(); ctx.moveTo(22, -188); ctx.lineTo(70, -176 + Math.sin(ph) * 5); ctx.lineTo(52, -160); ctx.lineTo(74, -142); ctx.lineTo(22, -146); ctx.closePath(); ctx.fill(); } else if (hurt) { ctx.moveTo(26, -100); ctx.lineTo(34, 0); ctx.stroke(); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-14, -100); ctx.lineTo(20, -90); ctx.stroke(); } else { ctx.moveTo(24, -4); ctx.lineTo(24, -200); ctx.stroke(); ctx.beginPath(); ctx.moveTo(24, -200); ctx.lineTo(19, -178); ctx.lineTo(29, -178); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function insetArmy(t) {
  const u = (t - 33.65) / 4.65; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1d2c'); g.addColorStop(0.42, '#a8553a'); g.addColorStop(0.62, '#e0975a'); g.addColorStop(1, '#2a1a1a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,200,130,0.9)'; ctx.beginPath(); ctx.arc(760, 900, 150 + 8 * Math.sin(t), 0, 7); ctx.fill(); const sg = ctx.createRadialGradient(760, 900, 100, 760, 900, 700); sg.addColorStop(0, 'rgba(255,180,100,0.5)'); sg.addColorStop(1, 'rgba(255,140,80,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
  const hill = (base, amp, col, par, seed) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, base + amp * Math.sin((x + u * par) * 0.006 + seed) + amp * 0.5 * Math.sin((x + u * par) * 0.017 + seed * 2)); ctx.lineTo(W, H); ctx.fill(); };
  hill(1020, 70, '#6a3a38', -80, 1); hill(1150, 60, '#3d2428', -200, 3);
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#7a4a44'; for (let i = 0; i < 7; i++) { const x = ((i * 230 - u * 120) % 1500 + 1500) % 1500 - 200; silhouetteSoldier(x, 1070, 0.55, i * 1.7 + t * 5, i % 3 === 0, '#4a2a2e', false); } ctx.restore();
  const layers = [[0.8, 1290, 7, 230, 1.0], [1.3, 1440, 6, 290, 1.4], [2.0, 1640, 5, 380, 2.0]]; layers.forEach(([sc, y, n, gap, sp], li) => { for (let i = 0; i < n; i++) { const x = ((i * gap + u * 520 * sp - 200) % (n * gap)) - 200 + li * 40; silhouetteSoldier(x, y + 14 * Math.sin(i + li), sc, t * 4.2 + i * 1.9 + li, (i + li) % 2 === 1, li === 2 ? '#0d070c' : li === 1 ? '#190d14' : '#2a1620', li === 1 && i === 2); } });
  ctx.save(); ctx.fillStyle = 'rgba(10,6,10,0.55)'; ctx.fillRect(0, 1450, W, 8); ctx.restore();
  const a = sstep(33.9, 34.3, t) * (1 - sstep(38.0, 38.3, t));
  if (t < 36.5) inkText('DAY 7', W / 2, 330, 190, '#ffe9a8', '#05060f', 'center', sstep(33.8, 34.2, t) * (1 - sstep(36.0, 36.5, t)));
  if (t > 36.6) { inkText('HALF THE ARMY', W / 2, 330, 140, '#ffe9a8', '#05060f', 'center', sstep(36.7, 37.1, t) * (1 - sstep(38.0, 38.3, t))); inkText('CAME HOME', W / 2, 470, 120, '#fff', '#05060f', 'center', sstep(37.4, 37.8, t) * (1 - sstep(38.0, 38.3, t))); }
}
function drawCounters(t) {
  const sq = (a, b) => sstep(a, a + 0.3, t) * (1 - sstep(b, b + 0.3, t));
  let a = sq(0.3, 2.7); if (a > 0) { inkText('10 DAYS', W / 2, 250, 200, '#ffe9a8', '#05060f', 'center', a); }
  a = sq(3.9, 6.0); if (a > 0) inkText('40 HOUNDS', W / 2, 250, 170, '#ffe9a8', '#05060f', 'center', a);
  a = sq(29.8, 31.6); if (a > 0) inkText('NIGHT 3', W / 2, 250, 170, '#ffe9a8', '#05060f', 'center', a);
  a = sq(40.0, 41.7); if (a > 0) inkText('DAY 10', W / 2, 250, 190, '#ffe9a8', '#05060f', 'center', a);
  a = sq(50.4, 54.1); if (a > 0) { inkText('20 YEARS', W / 2, 250, 180, '#ffe9a8', '#05060f', 'center', a); inkText('EVERY NIGHT', W / 2, 400, 120, '#fff', '#05060f', 'center', a * sstep(50.9, 51.3, t)); }
  a = sq(17.95, 19.2); if (a > 0) inkText('THE NORTHERN BORDER', W / 2, 300, 84, '#ff9a8a', '#05060f', 'center', a);
}

// ---------- scenes ----------
function puppetFor(kind, S, t, extra) { const P = Object.assign({ k: 1, t, light: lightAt(S.pos), hy: 0, tilt: 0 }, S, extra || {}); P.kind = kind; P.expr = Object.assign({}, S.expr || {}); return P; }
function layered(items) { items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); }
function addChar(items, kind, S, t, gateX, fadeW) { // fade characters in/out as they pass a doorway so nobody pops through a wall
  if (!S || S.vis <= 0) return; let v = S.vis; if (gateX !== undefined) v *= gateX > 0 ? sstep(gateX, gateX + fadeW, S.pos[0]) : 1 - sstep(-gateX - fadeW, -gateX, S.pos[0]);
  if (v <= 0.01) return; const P0 = Object.assign({}, S, { vis: v });
  items.push({ d: distTo([S.pos[0], 0.9, S.pos[2]]) - 0.1, f: () => { if (S.sit < 0.5 && !S.floor) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.5 * v); drawPuppet(puppetFor(kind, P0, t)); } });
}
function addHound(items, H) { if (H.vis <= 0) return; items.push({ d: distTo([H.pos[0], 0.4, H.pos[2]]) - 0.1, f: () => { contactShadow(H.pos[0], 0, H.pos[2], 0.8, 0.35, 0.45); drawHound(Object.assign({ light: lightAt(H.pos) }, H)); } }); }
function dust(t, cx, cz, n) { ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = cx + (hsh(i) - 0.5) * 9, y = (hsh(i + 9) * 4 + t * 0.05 * (0.4 + hsh(i + 3))) % 4.2, z = cz + (hsh(i + 5) - 0.5) * 6, sp = proj([x, y, z]); if (!sp) continue; const r = (0.012 + 0.02 * hsh(i + 7)) * CAM.F / sp[2]; ctx.fillStyle = `rgba(255,214,160,${0.08 + 0.18 * hsh(i + 2)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], r, 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; }
function sceneH(t) {
  drawHall(t, { door: sstep(15.0, 15.5, t) * (1 - sstep(21.5, 22, t)) + sstep(60.5, 61, t) });
  const items = []; const K = kingHall(t); addChar(items, 'ki', K, t);
  addChar(items, 'ma', marenHall(t), t, -5.3, 0.9 * -1 * -1 ? 0.9 : 0.9);
  guardsHall(t).forEach(g => addChar(items, 'gd', g, t, -5.3, 0.9));
  for (let i = 0; i < 6; i++) addHound(items, houndHall(i, t));
  layered(items); dust(t, CAM.tx, CAM.tz);
}
function sceneN(t) {
  const g = sstep(41.35, 42.3, t) + 0.0; drawKennel(t, { gate: Math.min(1, g) });
  const kk = kingKennel(t); const TL = []; if (kk.vis > 0 && kk.prop === 'torch') LIGHTS.push({ p: [kk.pos[0] + 0.45, 1.5, kk.pos[2] + 0.3], c: [255, 160, 80], k: 0.9 * ST.flick, r: 3 });
  guardsKennel(t).forEach(gg => { if (gg.vis > 0 && gg.prop === 'torch') LIGHTS.push({ p: [gg.pos[0] + 0.4, 1.5, gg.pos[2] + 0.3], c: [255, 160, 80], k: 0.8 * ST.flick, r: 2.6 }); });
  const items = []; addChar(items, 'ma', marenKennel(t), t, 44.2, 0.9); addChar(items, 'ki', kk, t, 43.7, 0.9); guardsKennel(t).forEach(gg => addChar(items, 'gd', gg, t, 43.7, 0.9));
  for (let i = 0; i < 16; i++) addHound(items, houndK(i, t));
  // the iron ring the chain hangs from is part of the wall; draw characters over the room, then haze
  layered(items); dust(t, 50, -0.5, 60);
}
function sceneF(t) { // flashback: Maren feeding the hounds from his own plate, sepia
  drawKennel(t, { gate: 1 }); const items = []; addChar(items, 'ma', marenFlash(t), t, 44.2, 0.9); for (let i = 0; i < 6; i++) addHound(items, houndFlash(i, t)); layered(items); dust(t, 49, -0.5, 50);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(214,150,80,0.65)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,226,180,0.6)'; ctx.fillRect(0, 0, W, H); ctx.restore();
}
function sceneC(t) { const d = sstep(66.0, 69.5, t); drawCastle(t, { dawn: d, allLit: t > 62 }); if (d > 0) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = `rgba(255,170,90,${0.55 * d})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
function renderScene(t) {
  ST.t = t; ST.flick = 0.97 + 0.03 * Math.sin(t * 3); ST.lamp = 1;
  const i = directCamera(t), s = SH[i];
  if (s.set === 'I') { insetArmy(t); return; }
  ST.pulse = sstep(17.95, 18.2, t) * (1 - sstep(19.0, 19.2, t));
  if (s.set === 'H') sceneH(t); else if (s.set === 'N') sceneN(t); else if (s.set === 'F') sceneF(t); else sceneC(t);
}
const CHUNKS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(i); const raw = (window.TIMING.beats.flatMap(b => b.words)[i].w); if (cur.length >= 4 || /[.,?!]$/.test(raw) || (cur.length >= 3 && i + 1 < WORDS.length && WORDS[i + 1].s - w.e > 0.25)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const RAW = window.TIMING ? window.TIMING.beats.flatMap(b => b.words.map(w => w.w)) : [];
function drawCaption(t) {
  let ch = null; for (let i = 0; i < CHUNKS.length; i++) { const c = CHUNKS[i], s0 = WORDS[c[0]].s, nx = CHUNKS[i + 1] ? WORDS[CHUNKS[i + 1][0]].s : s0 + 2; if (t >= s0 - 0.04 && t < Math.min(nx, WORDS[c[c.length - 1]].e + 0.35)) { ch = c; break; } }
  if (!ch) return; const words = ch.map(i => RAW[i].replace(/[.,]$/, '')); ctx.save(); ctx.font = `92px ${A}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const gap = 28; let wd = words.map(x => ctx.measureText(x.toUpperCase()).width), tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); if (tot > 960) { const f = 960 / tot; ctx.font = `${92 * f}px ${A}`; wd = words.map(x => ctx.measureText(x.toUpperCase()).width); tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); } let x = W / 2 - tot / 2; const y = 1600;
  ch.forEach((wi, k) => { const act = t >= WORDS[wi].s - 0.03; ctx.textAlign = 'left'; ctx.lineWidth = 12; ctx.strokeStyle = '#05060f'; ctx.strokeText(words[k].toUpperCase(), x, y); ctx.fillStyle = act ? '#ffd84a' : '#fff'; ctx.fillText(words[k].toUpperCase(), x, y); x += wd[k] + gap; });
  ctx.restore();
}

const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{ const g = grain.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hsh(i) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
const bloomC = document.createElement('canvas'); bloomC.width = 216; bloomC.height = 384; const bctx = bloomC.getContext('2d');
const blot = document.createElement('canvas'); blot.width = 54; blot.height = 96; { const g = blot.getContext('2d'), id = g.createImageData(54, 96); for (let i = 0; i < 54 * 96; i++) { const v = 150 + hsh(i * 0.77) * 105; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
function post(t, fr) {
  bctx.clearRect(0, 0, 216, 384); bctx.drawImage(cv, 0, 0, 216, 384); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.3; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(40,110,150,0.45)'); gr.addColorStop(0.55, 'rgba(60,70,90,0.1)'); gr.addColorStop(1, 'rgba(190,110,50,0.4)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.16; ctx.imageSmoothingEnabled = true; ctx.drawImage(blot, 0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.11; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
  ctx.save(); for (let k = 0; k < 7; k++) { const h = hsh(fr * 7.3 + k); if (h > 0.45) continue; ctx.fillStyle = `rgba(255,250,235,${0.25 + 0.4 * hsh(fr + k)})`; ctx.beginPath(); ctx.arc(hsh(fr * 3.1 + k) * W, hsh(fr * 5.7 + k * 2) * H, 0.8 + 2.2 * hsh(k + fr), 0, 7); ctx.fill(); } if (hsh(fr * 1.9) > 0.9) { ctx.strokeStyle = 'rgba(255,250,235,0.18)'; ctx.lineWidth = 1.2; const x = hsh(fr) * W; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (hsh(fr + 2) - 0.5) * 30, H); ctx.stroke(); } ctx.restore();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.26, W / 2, H / 2, H * 0.74); vg.addColorStop(0, 'rgba(4,8,14,0)'); vg.addColorStop(1, 'rgba(4,8,14,0.62)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  let dip = 0; for (const c of CUTS) dip = Math.max(dip, 1 - Math.min(1, Math.abs(t - c) / 0.08));
  const fade = Math.min(sstep(0, 0.7, t), 1 - sstep(DUR - 1.0, DUR, t)); ctx.fillStyle = `rgba(4,7,12,${Math.max(1 - fade, dip)})`; ctx.fillRect(0, 0, W, H);
}
window.testHounds = fr => {
  ctx.fillStyle = '#1b2430'; ctx.fillRect(0, 0, W, H); LIGHTS = [{ p: [0, 3, 4], c: [255, 235, 200], k: 1.2, r: 8 }]; AMB = [0.5, 0.52, 0.6]; setCamFrom(0, 0.45, 0, 0, 4.2, 0.6, 2000);
  fillPoly([[-6, 0, 3], [6, 0, 3], [6, 0, -4], [-6, 0, -4]], '#555a63', null);
  const P = [{}, { m: 1, ph: 1.0 }, { lie: 1, head: 0.1, eyes: 0, wag: 0 }, { head: 1, mouth: 0.9 }, { snarl: 1, head: 0.35, mouth: 0.5 }, { curl: 1, lie: 1, eyes: 0 }, { sit: 1, head: 0.8, wag: 1 }, { m: 1, ph: 2.6, head: 0.2 }];
  const n = 2, off = fr * n; for (let i = 0; i < n; i++) { const p = P[(off + i) % P.length]; drawHound(Object.assign({ pos: [-0.65 + i * 1.3, 0, 0], phi: Math.PI / 2 - 0.1, k: 1, t: 1 + i, seed: off + i, light: 1, thin: 0.9 }, p)); }
};
window.testScene = fr => { // character turnaround sheet: fr = kind*3 + row
  ctx.fillStyle = '#1b2430'; ctx.fillRect(0, 0, W, H); LIGHTS = [{ p: [0, 3, 4], c: [255, 235, 200], k: 1.2, r: 8 }]; AMB = [0.5, 0.52, 0.6];
  const kind = ['ki', 'ma', 'gd'][Math.floor(fr / 3) % 3], row = fr % 3; ST.t = 1; ST.lamp = 1; ST.flick = 1; setCamFrom(0, 1.0, 0, 0, 5.2, 1.3, window.TEST === 2 ? 2500 : 1350);
  fillPoly([[-6, 0, 3], [6, 0, 3], [6, 0, -4], [-6, 0, -4]], '#555a63', null);
  const xs = window.TEST === 2 ? [-0.9, 0.0, 0.9] : [-1.5, -0.5, 0.5, 1.5], phis = window.TEST === 2 ? [0.2, Math.PI / 2 + 0.25, -Math.PI / 2 - 0.25] : [0, Math.PI / 2 + 0.2, Math.PI, -Math.PI / 4];
  xs.forEach((x, i) => { const S = { vis: 1, pos: [x, 0, 0], phi: phis[i], m: 0, ph: 0, sit: 0, expr: {} };
    if (row === 1) { S.m = 1; S.ph = 0.6 + i * 1.3; S.phi = [Math.PI / 2 + 0.2, -Math.PI / 2 - 0.2, Math.PI / 4, 0][i]; }
    if (row === 2) { if (i === 0) { S.sit = 1; S.phi = Math.PI / 2; S.pos = [x, -0.02, 0]; obox(x - 0.1, 0, 0, 0.5, 0.5, 0.5, 0, [110, 74, 44], {}); } if (i === 1) { S.floor = 1; S.phi = Math.PI / 2; S.hL = [-0.2, 0.3, 0.3]; } if (i === 2) { S.hR = [0.3, 1.55, 0.3]; S.expr = { wide: 0.6, mopen: 0.6 }; S.phi = Math.PI / 4; } if (i === 3) { S.hR = [0.3, 1.1, 0.7]; S.expr = { smile: 0.7 }; S.phi = 0; } }
    contactShadow(x, 0, 0, 0.5, 0.4, 0.5); drawPuppet(Object.assign({ kind, k: 1, t: 1, light: 1, hy: 0, tilt: 0 }, S)); });
};
window.renderFrame = fr => { if (window.TEST === 3) { ctx.clearRect(0, 0, W, H); testHounds(fr); return; } if (window.TEST) { ctx.clearRect(0, 0, W, H); testScene(fr); return; }  const t = fr / 30; ctx.clearRect(0, 0, W, H); renderScene(t); drawCounters(t); post(t, fr); drawCaption(t); };
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
