// GULL ROCK — shot list, 2D inserts, scene renderer, grade.
'use strict';
const A = 'Anton, Impact, sans-serif';
const SH = [], CUTS = [];
(function () {
  const w = tw;
  // orbit shots: [tx, ty, tz, yaw, r, h, F]; look shots (o.look): [camX, camY, camZ, lx, ly, lz, F]
  const S = (a, f, e, o = {}) => SH.push({ a, f, e: e || f, g: o.g || 0, cut: !!o.cut, set: o.set || 'K', look: !!o.look });
  // ---- 2.5D: side-on stage views, long lens, small parallax drift, tracking ----
  // K (watch room): camera outside the round wall on +x looking -x (yaw ~90); Wren (z+) is screen-left, Elias (z-) screen-right
  // L (lamp room): camera outside on -z looking +z (yaw ~185). tr = track a character ('el','wr','mid'), k = how strongly
  S(0, [100, -8, 0, 215, 95, -22, 1250], [100, -3, 0, 215, 62, -20, 1300], { set: 'X' });
  S(2.0, [100, 1.4, 0, 215, 15, 4, 1450], [100, 1.5, 0, 215, 12, 3.5, 1500], { set: 'X', cut: true });
  S(4.55, [0, 0, 0, 0, 0, 0, 0], null, { set: 'I' });
  S(w('the#1', 0.0), [0, 0, 0, 0, 0, 0, 0], null, { set: 'I' });
  S(9.7, [0.4, 1.3, 0.3, 98, 5.6, 1.6, 1250], [0.4, 1.3, 0.3, 90, 5.4, 1.55, 1400], { set: 'K', cut: true });
  S(11.85, [0, 1.2, 1.4, 86, 4.8, 1.4, 2000], [0, 1.2, 1.2, 92, 4.8, 1.4, 2200], { set: 'K', cut: true, tr: 'wr', k: 0.85 });
  S(13.0, [-2.1, 1.3, -1.2, 88, 4.6, 1.45, 2300], [-2.1, 1.3, -1.2, 96, 4.6, 1.45, 2600], { set: 'K', cut: true });
  S(14.35, [-0.5, 1.2, -1.0, 84, 4.8, 1.4, 1800], [0, 1.2, -0.9, 90, 4.8, 1.4, 2000], { set: 'K', cut: true, tr: 'el', k: 0.9 });
  S(15.35, [0, 1.15, 0.0, 88, 5.0, 1.4, 1900], [0, 1.15, 0.0, 94, 5.0, 1.4, 2150], { set: 'K', cut: true });
  S(16.2, [0, 1.4, -0.95, 72, 4.6, 1.5, 3100], [0, 1.4, -0.95, 80, 4.6, 1.5, 3500], { set: 'K', cut: true });
  S(17.15, [0, 1.35, 0.95, 108, 4.6, 1.45, 3100], [0, 1.35, 0.95, 100, 4.6, 1.45, 3500], { set: 'K', cut: true });
  S(18.15, [0, 1.3, -1.0, 86, 5.2, 1.6, 1500], [-1.0, 1.9, 0, 92, 5.2, 1.9, 1600], { set: 'K', cut: true, tr: 'el', k: 0.85, ky: 0.8 });
  // ---- the lamp room ----
  S(19.55, [99.5, 1.2, 0.2, 185, 5.4, 1.6, 1500], [99.5, 1.25, 0.6, 190, 5.2, 1.6, 1700], { set: 'L', cut: true, tr: 'el', k: 0.6 });
  S(20.6, [99.45, 1.35, 1.9, 125, 5.2, 1.5, 2500], [99.45, 1.4, 2.0, 132, 5.0, 1.5, 3000], { set: 'L', cut: true });
  S(22.5, [100.8, 1.3, -1.0, 175, 5.0, 1.5, 2100], [100.5, 1.3, -1.0, 182, 5.0, 1.5, 2500], { set: 'L', cut: true, tr: 'wr', k: 0.7 });
  S(24.15, [100, -6, 0, 250, 55, -16, 1250], [100, 0, 0, 250, 38, -10, 1300], { set: 'X', cut: true });
  S(26.3, [99.0, 1.3, -0.7, 186, 5.4, 1.5, 1700], [98.4, 1.3, -0.7, 182, 5.4, 1.5, 1900], { set: 'L', cut: true });
  S(28.9, [98.15, 1.45, -0.62, 168, 4.8, 1.5, 2800], [98.15, 1.45, -0.62, 174, 4.8, 1.5, 3300], { set: 'L', cut: true });
  S(31.1, [96.9, 1.4, -1.02, 205, 4.8, 1.45, 2800], [96.9, 1.4, -1.02, 198, 4.8, 1.45, 3200], { set: 'L', cut: true });
  S(32.6, [97.5, 1.4, -0.9, 160, 5.0, 1.5, 2000], [97.3, 1.4, -0.9, 164, 5.0, 1.5, 2300], { set: 'L', cut: true });
  S(34.2, [93.0, 1.7, -4.0, -110, -14, -70, 1500], [93.0, 1.7, -4.0, -110, -16, -70, 2400], { set: 'X', look: true, cut: true });
  S(37.9, [0, 0, 0, 0, 0, 0, 0], null, { set: 'I' });
  S(49.4, [60, -27, -52, -110, -15, -70, 1450], [60, -27, -52, -110, -16, -70, 1700], { set: 'X', look: true, cut: true });
  S(51.3, [99.45, 1.4, 1.9, 128, 5.2, 1.5, 2500], [99.45, 1.5, 1.9, 138, 5.0, 1.5, 3200], { set: 'L', cut: true });
  S(53.55, [102.5, 1.6, 6.0, 100, 1.4, 0, 1250], [102.5, 1.6, 6.0, 100, 1.4, 0, 1250], { set: 'L', look: true, cut: true });
  S(55.05, [0, 0, 0, 0, 0, 0, 0], null, { set: 'I' });
  S(57.1, [100, -4, 0, 250, 70, -20, 1250], [100, 2, 0, 250, 40, -8, 1300], { set: 'X', cut: true });
  S(60.2, [96.9, 1.45, -1.02, 165, 5.2, 1.6, 1700], [97.0, 1.45, -1.02, 160, 5.2, 1.55, 2300], { set: 'L', cut: true });
  S(63.9, [93.0, 1.7, -4.0, -110, -14, -70, 1500], [93.0, 1.7, -4.0, -110, -18, -70, 2900], { set: 'X', look: true });
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; if (s.cut && i > 0) CUTS.push(s.a); });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
function shotState(i, t) {
  const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = 0.5 * u + 0.5 * u * u * (3 - 2 * u);
  return s.f.map((v, j) => (!s.look && j === 3) ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k));
}
function directCamera(t) {
  if (window.DBG) { setCamFrom(...window.DBG.cam, 0, t); return window.DBG.i; }
  const i = shotIndex(t), s = SH[i]; if (s.set === 'I') return i; const st = shotState(i, t);
  if (s.tr && !s.look) { const tt = t - 0.18, E = eliasState(tt), Wr = wrenState(tt); const tp = s.tr === 'el' ? E.pos : s.tr === 'wr' ? Wr.pos : [(E.pos[0] + Wr.pos[0]) / 2, 0, (E.pos[2] + Wr.pos[2]) / 2];
    const ok = (s.tr === 'el' ? E.vis : Wr.vis) > 0; if (ok) { st[0] = lerp(st[0], tp[0], s.k); st[2] = lerp(st[2], tp[2], s.k); if (s.ky) st[1] = lerp(st[1], tp[1] + 1.25, s.ky); } }
  if (s.look) { setCamLook(st); return i; }
  // long lens: stay outside the round set, make up the size with focal length
  const ring = s.set === 'K' ? [0, 0, 4.35] : s.set === 'L' ? [100, 0, 3.2] : null; let r = st[4], F = st[6];
  if (ring) { const rr = ring[2], r0 = r; for (let n = 0; n < 40; n++) { const y = st[3] * Math.PI / 180, cx = st[0] + r * Math.sin(y), cz = st[2] + r * Math.cos(y); if (Math.hypot(cx - ring[0], cz - ring[1]) >= rr) break; r += 0.25; } F *= r / r0; }
  setCamFrom(st[0], st[1], st[2], st[3], r, st[5], F, 0.0025, t);
  return i;
}
function setCamLook(st) {
  const C = [st[0], st[1], st[2]], L = [st[3], st[4], st[5]];
  const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const f = nrm([L[0] - C[0], L[1] - C[1], L[2] - C[2]]); let right = cross(f, [0, 1, 0]); if (Math.hypot(...right) < 1e-4) right = [1, 0, 0]; right = nrm(right);
  CAM = { C, f, right, up: cross(right, f), F: st[6], tx: L[0], ty: L[1], tz: L[2], yaw: 0, r: 1, h: C[1] };
}

// ---------- the lamp: a function of the narration ----------
function lampOn(t) {
  const sq = (a, b, f = 0.25) => sstep(a, a + f, t) * (1 - sstep(b, b + f, t)); // 1 between a and b
  let off = sq(2.6, 7.0) + sq(21.4, 26.0, 0.5) + sq(51.7, 53.5, 0.4) + sq(60.3, 61.4, 0.3) + sstep(64.0, 64.5, t);
  if (t > 53.6 && t < 55.1) off = sstep(53.6, 53.65, t) * (Math.sin((t - 53.6) * 9) > 0 ? 1 : 0) * (1 - sstep(54.9, 55.1, t));
  return clamp(1 - off, 0, 1);
}
function minuteHand(t) { return t < 5.6 ? 13 + sstep(4.9, 5.6, t) : 14; }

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
function insetClock(t) { // brass clock, 9:13 -> 9:14
  insBG('#07101c', '#16303e'); const cx = W / 2, cy = 780, R = 410;
  const rg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 900); rg.addColorStop(0, 'rgba(255,190,110,0.28)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 80; ctx.shadowOffsetY = 40; const bg = ctx.createRadialGradient(cx - 90, cy - 110, 40, cx, cy, R + 40); bg.addColorStop(0, '#f0cf84'); bg.addColorStop(0.6, '#b98a3a'); bg.addColorStop(1, '#6c4614'); ctx.fillStyle = bg; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, R + 30, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#f4ecd2'; ctx.beginPath(); ctx.arc(cx, cy, R - 40, 0, 7); ctx.fill(); ctx.stroke();
  const fg = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, R - 40); fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(110,70,20,0.35)'); ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(cx, cy, R - 40, 0, 7); ctx.fill();
  ctx.fillStyle = '#2a1a10'; ctx.strokeStyle = '#2a1a10'; ctx.lineCap = 'round';
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.2832, big = i % 5 === 0; ctx.lineWidth = big ? 9 : 3; ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * (R - 52 - (big ? 38 : 16)), cy - Math.cos(a) * (R - 52 - (big ? 38 : 16))); ctx.lineTo(cx + Math.sin(a) * (R - 56), cy - Math.cos(a) * (R - 56)); ctx.stroke(); }
  ctx.font = '70px "Times New Roman", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const rn = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; rn.forEach((s, i) => { const a = i / 12 * 6.2832; ctx.font = (i === 9 ? 'bold ' : '') + '58px "Times New Roman", serif'; ctx.fillText(s, cx + Math.sin(a) * (R - 150), cy - Math.cos(a) * (R - 150)); });
  const m = minuteHand(t), ma = m / 60 * 6.2832 + (m === 14 ? 0.01 * Math.sin(t * 30) : 0), ha = (9 + m / 60) / 12 * 6.2832; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(cx - Math.sin(ha) * 40, cy + Math.cos(ha) * 40); ctx.lineTo(cx + Math.sin(ha) * 190, cy - Math.cos(ha) * 190); ctx.stroke(); ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(cx - Math.sin(ma) * 50, cy + Math.cos(ma) * 50); ctx.lineTo(cx + Math.sin(ma) * 290, cy - Math.cos(ma) * 290); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, 22, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.ellipse(cx - 120, cy - 170, 200, 70, -0.7, 0, 7); ctx.fill();
  const u = sstep(5.2, 5.9, t); inkText('9:14', cx, 1350, 190, '#ffe9a8', '#05060f', 'center', u); inkText('EVERY NIGHT', cx, 1500, 70, '#fff', '#05060f', 'center', sstep(5.8, 6.4, t));
}
function insetDoc(t) {
  insBG('#0a121e', '#1c2d3a'); const cx = W / 2, cy = 880; paperCard(cx, cy, 760, 1060, -0.025 + 0.004 * Math.sin(t * 2));
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.025); ctx.fillStyle = '#2a1c14'; ctx.textAlign = 'center'; ctx.font = '58px Anton'; ctx.fillText('BOARD OF TRADE', 0, -420); ctx.font = '36px Anton'; ctx.fillText('LIGHTHOUSE INSPECTION REPORT', 0, -355); ctx.fillRect(-300, -320, 600, 5);
  ctx.textAlign = 'left'; ctx.font = '34px Anton'; const rows = [['STATION', 'GULL ROCK'], ['KEEPER', 'E. HALE'], ['LIGHT EXTINGUISHED', 'EVERY NIGHT 9:14'], ['DURATION', '1 MINUTE'], ['EXPLANATION GIVEN', 'NONE']]; rows.forEach((r, i) => { ctx.fillStyle = '#4a382a'; ctx.fillText(r[0], -310, -250 + i * 82); ctx.fillStyle = '#1a2a52'; ctx.font = '38px "Brush Script MT", cursive'; ctx.fillText(r[1], 20, -250 + i * 82 - 2); ctx.font = '34px Anton'; ctx.fillStyle = 'rgba(60,40,20,0.35)'; ctx.fillRect(-310, -230 + i * 82, 620, 2); });
  ctx.restore();
  const st = sstep(tw('negligence') - 0.05, tw('negligence') + 0.1, t); if (st > 0.01) { const sc = lerp(2.4, 1, st), sh = (1 - st) * 8; ctx.save(); ctx.translate(cx + 30 + sh, cy + 300); ctx.rotate(-0.22); ctx.scale(sc, sc); ctx.globalAlpha = st * 0.92; ctx.strokeStyle = '#a3241f'; ctx.fillStyle = '#a3241f'; ctx.lineWidth = 12; ctx.strokeRect(-290, -80, 580, 160); ctx.lineWidth = 4; ctx.strokeRect(-278, -68, 556, 136); ctx.font = '100px Anton'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NEGLIGENCE', 0, 6); ctx.restore(); }
}
function nellScene(t) { // five paper-cut moments of Nell, keyed to the narration
  const a = t < tw('husband') - 0.1 ? 0 : t < tw('and#1') - 0.05 ? 1 : t < tw('every#1') - 0.1 ? 2 : t < tw('but') - 0.05 ? 3 : 4;
  insBG('#05080f', '#122434');
  const cx = W / 2; const sky = ctx.createLinearGradient(0, 0, 0, 1100); sky.addColorStop(0, '#060b16'); sky.addColorStop(1, '#27475a'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 1100);
  for (let i = 0; i < 80; i++) { ctx.fillStyle = `rgba(230,240,255,${0.3 + 0.5 * hsh(i)})`; ctx.beginPath(); ctx.arc(hsh(i * 3) * W, hsh(i * 7) * 700, 1 + 2.2 * hsh(i + 4), 0, 7); ctx.fill(); }
  ctx.fillStyle = '#eef6ff'; ctx.beginPath(); ctx.arc(820, 260, 78, 0, 7); ctx.fill(); const mg = ctx.createRadialGradient(820, 260, 40, 820, 260, 420); mg.addColorStop(0, 'rgba(180,215,250,0.35)'); mg.addColorStop(1, 'rgba(180,215,250,0)'); ctx.fillStyle = mg; ctx.fillRect(400, 0, 700, 700);
  const sea = ctx.createLinearGradient(0, 1000, 0, H); sea.addColorStop(0, '#2c5260'); sea.addColorStop(1, '#050c16'); ctx.fillStyle = sea; ctx.fillRect(0, 1000, W, H - 1000);
  for (let i = 0; i < 70; i++) { const y = 1010 + Math.pow(hsh(i + 3), 1.4) * 700, x = hsh(i * 2.3) * W, l = 30 + 90 * (y - 1000) / 700; ctx.strokeStyle = `rgba(190,225,245,${0.1 + 0.25 * Math.abs(Math.sin(t * 2 + i))})`; ctx.lineWidth = 2 + (y - 1000) / 160; ctx.beginPath(); ctx.moveTo(x - l / 2, y); ctx.lineTo(x + l / 2, y); ctx.stroke(); }
  // distant headland silhouettes (paper layers)
  for (const [c, y, amp] of [['#0c1c26', 1010, 70], ['#081420', 1040, 50]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, 1100); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, y - amp * (0.4 + 0.6 * Math.sin(x * 0.006 + y))); ctx.lineTo(W, 1100); ctx.closePath(); ctx.fill(); }
  if (a === 0 || a === 3 || a === 4) { // the cottage window, Nell in silhouette
    const wx = cx, wy = 720, ww = 640, wh = 760; ctx.fillStyle = '#1a1612'; ctx.fillRect(0, 0, W, H * 0); ctx.fillStyle = '#0e0b09'; ctx.fillRect(wx - ww / 2 - 70, wy - wh / 2 - 70, ww + 140, wh + 140);
    const lit = a === 4 ? 0.12 : 1; const bg = ctx.createLinearGradient(0, wy - wh / 2, 0, wy + wh / 2); bg.addColorStop(0, `rgba(${255 * lit + 30},${200 * lit + 20},${120 * lit + 20},1)`); bg.addColorStop(1, `rgba(${200 * lit + 30},${130 * lit + 20},${70 * lit + 20},1)`); ctx.fillStyle = bg; ctx.fillRect(wx - ww / 2, wy - wh / 2, ww, wh);
    ctx.fillStyle = 'rgba(8,6,6,0.92)'; ctx.beginPath(); ctx.moveTo(wx - 190, wy + wh / 2); ctx.quadraticCurveTo(wx - 210, wy + 60, wx - 120, wy + 10); ctx.lineTo(wx - 110, wy - 40); ctx.arc(wx - 110, wy - 100, 75, Math.PI * 0.5, Math.PI * 2.5); ctx.quadraticCurveTo(wx + 60, wy + 30, wx + 150, wy + wh / 2); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(wx - 110, wy - 220, 60, 0, 7); ctx.fill();
    ctx.strokeStyle = '#0a0806'; ctx.lineWidth = 26; ctx.strokeRect(wx - ww / 2, wy - wh / 2, ww, wh); ctx.beginPath(); ctx.moveTo(wx, wy - wh / 2); ctx.lineTo(wx, wy + wh / 2); ctx.moveTo(wx - ww / 2, wy); ctx.lineTo(wx + ww / 2, wy); ctx.stroke();
    ctx.fillStyle = '#d8c9a0'; ctx.fillRect(wx + 120, wy + wh / 2 - 110, 22, 110); const fl = 1 + 0.2 * Math.sin(t * 9); ctx.fillStyle = '#ffd87a'; ctx.beginPath(); ctx.ellipse(wx + 131, wy + wh / 2 - 138, 13 * fl, 30 * fl, 0, 0, 7); ctx.fill();
    drawGlowScreen(wx + 131, wy + wh / 2 - 138, 160, [255, 200, 110], 0.7 * lit);
    if (a === 4) { const b = (Math.sin(t * 2.4) + 1) / 2; ctx.fillStyle = `rgba(255,252,235,${0.9 * Math.pow(b, 3)})`; ctx.fillRect(wx - ww / 2, wy - wh / 2, ww, wh); }
  }
  if (a === 1 || a === 2) { // the quay, 1934: a small boat sails out
    ctx.fillStyle = '#14100c'; ctx.fillRect(0, 1180, 520, 740); ctx.fillStyle = '#2a2018'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 44, 1180, 40, 24);
    const sx = a === 1 ? lerp(380, 880, sstep(tw('husband'), tw('and#1'), t)) : 940; const bob = Math.sin(t * 2) * 6; ctx.save(); ctx.translate(sx, 1130 + bob); ctx.fillStyle = '#1a1612'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(120, 0); ctx.lineTo(80, 50); ctx.lineTo(-90, 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-4, -190, 8, 190); ctx.fillStyle = '#d8ccb0'; ctx.beginPath(); ctx.moveTo(8, -180); ctx.lineTo(100, -20); ctx.lineTo(8, -20); ctx.fill(); ctx.stroke(); if (a === 1) drawGlowScreen(0, -40, 120, [255, 190, 100], 0.6); ctx.restore();
    ctx.fillStyle = '#0a0806'; ctx.beginPath(); ctx.arc(220, 1000, 50, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(150, 1180); ctx.quadraticCurveTo(160, 1050, 220, 1050); ctx.quadraticCurveTo(290, 1050, 300, 1180); ctx.closePath(); ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = '#0a0806'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(290, 1090); ctx.lineTo(a === 1 ? 340 : 300, a === 1 ? 960 + 20 * Math.sin(t * 5) : 1120); ctx.stroke();
    if (a === 2) { const g2 = ctx.createLinearGradient(0, 1000, 0, 1500); g2.addColorStop(0, 'rgba(5,8,14,0)'); g2.addColorStop(1, 'rgba(5,8,14,0.35)'); ctx.fillStyle = g2; ctx.fillRect(0, 1000, W, 500); }
    inkText(a === 1 ? '1934' : 'NEVER HOME', cx, 360, a === 1 ? 190 : 120, '#ffe9a8', '#05060f', 'center', 1);
  }
  if (a === 3) { const b = Math.pow((Math.sin(t * 2.4) + 1) / 2, 3); ctx.fillStyle = `rgba(255,252,235,${0.9 * b})`; ctx.fillRect(0, 0, W, H); }
}
function drawGlowScreen(x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgb(col, a)); g.addColorStop(1, rgb(col, 0)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
function insetTear(t) {
  insBG('#0b131e', '#1b2c3a'); const t0 = tw('tore') - 0.1, u = clamp((t - t0) / 1.3, 0, 1), cx = W / 2, cy = 820;
  const sp = sstep(0.1, 0.6, u) * 120;
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(cx + s * sp, cy + sp * 0.2 * s * s); ctx.rotate(s * (0.04 + 0.25 * sstep(0.15, 1, u))); ctx.beginPath(); ctx.rect(s < 0 ? -380 : 0, -480, 380, 960); ctx.clip(); ctx.translate(0, 0); paperCard(0, 0, 760, 960, 0); ctx.restore(); }
  ctx.save(); ctx.translate(cx + sp, cy); ctx.strokeStyle = '#e9dcb8'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -480); for (let y = -480; y <= 480; y += 40) ctx.lineTo((hsh(y) - 0.5) * 36 * sstep(0.1, 0.5, u), y); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(cx, cy + 40); ctx.rotate(-0.12); ctx.font = '70px Anton'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(40,24,14,0.85)'; ctx.fillText('REPORT', 0, -140); ctx.font = '120px Anton'; ctx.fillStyle = 'rgba(163,36,31,0.9)'; ctx.fillText('FILED?', 0, 20); ctx.restore();
  for (let i = 0; i < 30; i++) { const s = hsh(i), f = ((t - t0 - 0.4 - s * 0.6) / 1.4); if (f < 0 || f > 1) continue; ctx.save(); ctx.translate(cx + (hsh(i + 9) - 0.5) * 700 + Math.sin(f * 6 + i) * 40, cy - 100 + f * 1000); ctx.rotate(f * 8 * (hsh(i + 2) - 0.5)); ctx.fillStyle = '#e9dcb8'; ctx.strokeStyle = 'rgba(40,24,10,0.7)'; ctx.lineWidth = 2; ctx.globalAlpha = 1 - f * 0.7; ctx.fillRect(-14 - 14 * s, -10, 28 + 28 * s, 20 + 10 * s); ctx.strokeRect(-14 - 14 * s, -10, 28 + 28 * s, 20 + 10 * s); ctx.restore(); }
  ctx.save(); ctx.translate(cx - 360 - sp * 1.4, cy + 560); ctx.fillStyle = '#c08d6a'; ctx.strokeStyle = INK; ctx.lineWidth = 7; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(i * 38, -50 - Math.abs(i - 1.5) * 8, 32, 110, 16); ctx.fill(); ctx.stroke(); } ctx.restore();
}
function drawCountdown(t) {
  const a = tw('counted') - 0.25, b = tw('coast') + 0.1; if (t < a || t > b + 0.3) return; const u = clamp((t - a) / (b - a), 0, 1), n = Math.ceil(60 * (1 - u)), al = sstep(a, a + 0.2, t) * (1 - sstep(b, b + 0.3, t)); const cx = W / 2, cy = 330;
  ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, 150, 0, 7); ctx.stroke(); ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, 150, -Math.PI / 2, -Math.PI / 2 + (1 - u) * 6.2832); ctx.stroke(); ctx.restore();
  inkText(String(n), cx, cy + 6, 170, '#fff', '#05060f', 'center', al); inkText('SECONDS OF DARK', cx, cy + 230, 64, '#ffe9a8', '#05060f', 'center', al);
}
function drawCounters(t) {
  const a0 = 0.5, a1 = 2.4; if (t > a0 && t < a1 + 0.4) inkText('GULL ROCK LIGHTHOUSE', W / 2, 250, 96, '#fff', '#05060f', 'center', sstep(a0, a0 + 0.4, t) * (1 - sstep(a1, a1 + 0.4, t)));
  const b0 = tw('nineteen') - 0.1, b1 = tw('arrived') + 0.2; if (t > b0 && t < b1 + 0.4) inkText('1964', W / 2, 250, 170, '#ffe9a8', '#05060f', 'center', sstep(b0, b0 + 0.4, t) * (1 - sstep(b1, b1 + 0.4, t)));
  const c0 = tw('thirty#2') - 0.05, c1 = 55.0; if (t > c0 && t < c1 + 0.4) { const u = sstep(c0, c0 + 1.0, t); inkText('10,950', W / 2, 330, 190, '#ffe9a8', '#05060f', 'center', sstep(c0, c0 + 0.3, t) * (1 - sstep(c1, c1 + 0.4, t))); inkText('NIGHTS · ONE MINUTE EACH', W / 2, 470, 70, '#fff', '#05060f', 'center', sstep(c0 + 0.2, c0 + 0.6, t) * (1 - sstep(c1, c1 + 0.4, t))); }
  const g0 = tw('sometimes') - 0.1, fo = 1 - sstep(DUR - 0.9, DUR - 0.2, t); if (t >= g0) { inkText('SOMETIMES THE BRAVEST', W / 2, 270, 90, '#fff', '#05060f', 'center', sstep(g0, g0 + 0.4, t) * fo * 0); }
}

// ---------- scene ----------
function puppetFor(kind, S, t, extra) { const P = Object.assign({ kind, k: kind === 'el' ? 0.97 : 1.02, t, light: lightAt(S.pos), hy: 0, tilt: 0 }, S, extra || {}); P.expr = Object.assign({}, S.expr || {}); return P; }
function drawX(t, strength) { // exterior: sky, sea, cottage, tower, the lamp room, beams
  const hy = drawSky(SEA, t, 0); drawSea(SEA, t, hy); drawCottage(t, ST.candle); drawTower(t); drawGallery(t); drawLampRoomFloor(t); drawLensCore(t); drawLampShell(t); drawBeams(t, 1);
  if (ST.lamp > 0.02) { const p = proj([100, 1.7, 0]); if (p) { const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 520); g.addColorStop(0, `rgba(255,248,225,${0.35 * ST.lamp})`); g.addColorStop(1, 'rgba(255,248,225,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
}
function sceneK(t) {
  lampK(t); ST.doorOpen = sstep(10.2, 10.7, t) * (1 - sstep(12.8, 13.4, t)); { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1422'); g.addColorStop(0.5, '#0e1a2a'); g.addColorStop(1, '#05080e'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  drawWatchRoom(t, { min: 13 }); rugK(); if (t > 10.4) puddleK(t);
  const E = eliasState(t), Wr = wrenState(t); const items = []; const add = (c, r, f) => items.push({ d: distTo(c) - r, f });
  items.push({ d: 500, f: () => tableK() }); items.push({ d: 480, f: () => tableTop(t, { steam: true, log: t > 12.8 }) });
  add([-2.54, 0.5, -1.78], 0.6, () => stoveK(t)); add([0, 1, -3], 0, () => stairsK()); add([-2.4, 1.6, 2.3], 0.3, () => propsK(t)); add([0, 2.4, 0], 0.2, () => lanternHang(t));
  for (const [cz, face, S] of [[-0.95, 1, E], [0.95, -1, Wr]]) { const sd = distTo([0, 0.9, cz]), front = (CAM.C[2] - cz) * face > 0, seated = S.sit > 0.8 && S.vis > 0.5;
    items.push({ d: 470, f: () => chairG(0, cz, face, 0.98, 'seat') }); items.push({ d: 460, f: () => chairG(0, cz, face, seated ? 0.85 : 0.98, 'back') }); }
  if (E.vis > 0) add([E.pos[0], 0.9, E.pos[2]], 0.15, () => { contactShadow(E.pos[0], E.pos[1], E.pos[2], 0.5, 0.4, 0.5); drawPuppet(puppetFor('el', E, t)); });
  if (Wr.vis > 0) add([Wr.pos[0], 0.9, Wr.pos[2]], 0.15, () => { contactShadow(Wr.pos[0], Wr.pos[1], Wr.pos[2], 0.5, 0.4, 0.5); drawPuppet(puppetFor('wr', Wr, t)); });
  items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
  // lamp haze and floating dust
  ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const x = CAM.tx + (hsh(i) - 0.5) * 6, y = (hsh(i + 9) * 3 + t * 0.04 * (0.4 + hsh(i + 3))) % 3.2, z = CAM.tz + (hsh(i + 5) - 0.5) * 6, sp = proj([x, y, z]); if (!sp) continue; const r = (0.012 + 0.02 * hsh(i + 7)) * CAM.F / sp[2]; ctx.fillStyle = `rgba(255,214,160,${0.1 + 0.2 * hsh(i + 2)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], r, 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over';
}
function sceneL(t, set) {
  lampL(t); ctx.fillStyle = '#05080e'; ctx.fillRect(0, 0, W, H);
  const hy = drawSky(SEA, t, 0); drawSea(SEA, t, hy); drawCottage(t, ST.candle); drawTower(t); drawGallery(t); drawLampRoomFloor(t);
  const E = eliasState(t), Wr = wrenState(t); const inside = S => Math.hypot(S.pos[0] - 100, S.pos[2]) < 2.75;
  const items = []; const add = (c, r, f) => items.push({ d: distTo(c) - r, f });
  add([100, 1.2, 0], 0.7, () => { drawLensCore(t); }); add([99.45, 1.3, 2.4], 0.4, () => drawSwitch({ lever: ST.lamp > 0.5 ? 1 : 0 }));
  const puppet = (kind, S) => { if (S.vis > 0) add([S.pos[0], 0.9, S.pos[2]], 0.15, () => { contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.55); drawPuppet(puppetFor(kind, S, t)); }); };
  const cut = camOutside(LC[0], LC[2], RL);
  if (cut) { drawLampShell(t, {}); drawBeams(t, 1); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); items.length = 0; [['el', E], ['wr', Wr]].sort((a, b) => distTo(b[1].pos) - distTo(a[1].pos)).forEach(([k, S]) => puppet(k, S)); items.forEach(i => i.f()); items.length = 0; }
  else {
  const inner = [], outer = []; for (const [kind, S] of [['el', E], ['wr', Wr]]) (inside(S) ? inner : outer).push([kind, S]);
  inner.forEach(([k, S]) => puppet(k, S)); items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
  drawLampShell(t, {}); drawBeams(t, 1);
  items.length = 0; outer.forEach(([k, S]) => puppet(k, S)); items.forEach(i => i.f());
  }
  if (ST.lamp > 0.02) { const p = proj([100, 1.7, 0]); if (p) { const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 700); g.addColorStop(0, `rgba(255,248,225,${0.28 * ST.lamp})`); g.addColorStop(1, 'rgba(255,248,225,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
}
function renderScene(t) {
  ST.t = t; ST.flick = 0.97 + 0.03 * Math.sin(t * 3); ST.lamp = lampOn(t); ST.candle = 1 - 0.62 * ST.lamp;
  const i = directCamera(t), s = SH[i];
  if (s.set === 'I') { if (t < 7.4) insetClock(t); else if (t < 9.7) insetDoc(t); else if (t < 50) nellScene(t); else insetTear(t); return; }
  if (s.set === 'K') sceneK(t); else if (s.set === 'X') { lampL(t); ctx.fillStyle = '#05080e'; ctx.fillRect(0, 0, W, H); drawX(t); } else sceneL(t);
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
window.renderFrame = fr => { const t = fr / 30; ctx.clearRect(0, 0, W, H); renderScene(t); drawCountdown(t); drawCounters(t); post(t, fr); drawCaption(t); };
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
