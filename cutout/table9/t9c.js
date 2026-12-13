// TABLE NINE — shot-list camera, inserts, captions, frame renderer.
'use strict';
const A = 'Anton, Impact, sans-serif';
const SH = [], CUTS = [];
(function () {
  const w = tw;
  const S = (a, f, e, o = {}) => SH.push({ a, f, e, g: o.g || 0, cut: !!o.cut });
  // [tx, ty, tz, yaw, r, h, focal]
  S(0, [0.5, 1.4, 1.5, 160, 7.0, 2.4, 1400], [-1.0, 1.2, 1.0, 165, 5.6, 2.0, 1400]);
  S(2.3, [-1.6, 1.1, 1.5, 40, 4.4, 1.5, 1450], [-1.9, 1.1, 1.3, 42, 3.9, 1.5, 1450], { cut: true });
  S(w('takes', 0.25), [-2.4, 1.1, 0.95, 200, 3.4, 1.35, 1500], [-2.4, 1.12, 0.95, 200, 2.5, 1.3, 1600], { cut: true });
  S(w('he', 0.0), [-2.4, 0.9, 0.35, 160, 1.7, 1.4, 1500], [-2.4, 0.9, 0.35, 160, 1.5, 1.35, 1500], { cut: true });
  S(w('he#1', -0.05), [-2.4, 1.05, 0.7, 100, 2.4, 1.3, 1500], [-2.4, 1.05, 0.7, 100, 1.9, 1.25, 1550], { cut: true });
  S(w('chef', -0.05), [2.4, 1.4, 7.2, 192, 5.6, 1.5, 1450], [2.4, 1.4, 7.2, 192, 3.8, 1.5, 1450], { cut: true });
  S(10.7, [2.0, 1.05, 6.0, 198, 2.4, 1.4, 1500], [1.8, 1.05, 6.0, 198, 1.7, 1.35, 1500], { cut: true });
  S(w('tastes', -0.25), [1.4, 1.45, 7.5, 185, 2.2, 1.55, 1650], [1.4, 1.45, 7.5, 185, 1.7, 1.5, 1750], { cut: true });
  S(w('fifth', -0.1), [-2.4, 1.1, 0.5, 150, 4.4, 1.9, 1400], [-2.4, 1.1, 0.5, 150, 3.9, 1.8, 1400], { cut: true });
  S(w('she#2', -0.05), [-1.1, 1.2, 5.0, 190, 3.8, 1.5, 1400], [-1.1, 1.2, 5.0, 190, 3.2, 1.5, 1400], { cut: true });
  S(22.2, [-2.4, 1.05, 0, 58, 4.2, 1.5, 1400], [-2.4, 1.05, 0, 58, 3.6, 1.45, 1450], { cut: true });
  S(w('who'), [-2.5, 1.18, -0.95, 24, 3.0, 1.55, 1500], [-2.5, 1.18, -0.95, 24, 2.4, 1.45, 1600], { cut: true });
  S(w('he#2', -0.05), [-2.4, 0.9, 0.2, 130, 2.0, 1.5, 1500], [-2.4, 0.9, 0.2, 130, 1.8, 1.45, 1500], { cut: true });
  S(w('a#3', -0.1), [-2.4, 1.18, -0.95, 8, 1.7, 1.3, 1650], [-2.4, 1.18, -0.95, 8, 1.35, 1.3, 1750], { cut: true });
  S(w('delivered', -0.15), [-2.4, 1.2, 0.95, 150, 2.3, 1.4, 1550], [-2.4, 1.2, 0.95, 150, 1.8, 1.4, 1650], { cut: true });
  S(w('i#1', -0.05), [-2.4, 1.18, -0.95, 12, 2.6, 1.4, 1550], [-2.4, 1.18, -0.95, 12, 1.9, 1.35, 1650], { cut: true });
  S(w('his', 0.0), [-2.4, 1.0, 0.65, 105, 2.1, 1.25, 1500], [-2.4, 1.0, 0.65, 105, 1.8, 1.25, 1550], { cut: true });
  S(w('he#5', -0.05), [-2.4, 1.14, 0.95, 160, 1.7, 1.3, 1700], [-2.4, 1.14, 0.95, 160, 1.35, 1.3, 1750], { cut: true });
  S(w('that', 0.0), [-2.4, 1.14, 0.95, 160, 1.4, 1.3, 1750], [-2.4, 1.14, 0.95, 160, 1.05, 1.28, 1800], { cut: true });
  S(w('that#1', -0.05), [-2.4, 1.18, -0.95, 10, 1.7, 1.4, 1700], [-2.4, 1.18, -0.95, 10, 1.3, 1.4, 1750], { cut: true });
  S(w('he#7', -0.05), [-2.4, 1.1, 0.8, 165, 3.8, 1.7, 1400], [-2.4, 1.1, 0.8, 165, 3.4, 1.65, 1400], { cut: true });
  S(54.2, [-2.4, 0.9, 0.4, 150, 3.4, 1.4, 1500], [-2.4, 0.9, 0.4, 150, 2.0, 1.35, 1550], { cut: true });
  S(w('rosa#2', -0.1), [-1.9, 1.2, 2.2, 125, 5.0, 1.8, 1350], [-2.0, 1.2, 1.4, 120, 4.2, 1.8, 1350], { cut: true });
  S(w('kindness', -0.05), [-2.4, 0.95, 0.5, 150, 2.0, 1.4, 1500], [-1.0, 1.3, 1.5, 160, 7.0, 3.0, 1300]);
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; if (s.cut && i > 0) CUTS.push(s.a); });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotState(i, t) {
  const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = 0.5 * u + 0.5 * u * u * (3 - 2 * u);
  return s.f.map((v, j) => j === 3 ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k));
}
function directCamera(t) {
  let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++;
  const s = SH[i]; let st = shotState(i, t);
  if (s.g > 0 && i > 0 && t < s.a + s.g) { const p = shotState(i - 1, s.a), m = (u => u * u * (3 - 2 * u))((t - s.a) / s.g); st = st.map((v, j) => j === 3 ? p[3] + angd(p[3], v) * m : lerp(p[j], v, m)); }
  setCamFrom(st[0], st[1], st[2], st[3], st[4], st[5], st[6], 0.004, t);
}

// ---------- 2D inserts ----------
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}
const hand = (x, y, ang, s, skin, sleeve) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.fillStyle = rgb(sleeve); ctx.beginPath(); ctx.roundRect(-70, -420, 140, 360, 40); ctx.fill(); ctx.stroke(); ctx.fillStyle = rgb(skin); ctx.beginPath(); ctx.ellipse(0, 10, 88, 100, 0, 0, 7); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { const fx = -54 + i * 36, fl = 110 - Math.abs(i - 1.5) * 12; ctx.beginPath(); ctx.roundRect(fx - 17, 40, 34, fl + 20, 17); ctx.fill(); ctx.stroke(); } ctx.restore(); };
function vigBG(c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function person(x, y, s, o) { // simple flat 2D figure: feet at (x,y), height ~ 900*s
  ctx.save(); ctx.translate(x, y); ctx.scale(s * o.flip, s); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.fillStyle = rgb(o.coat); ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-110, -560); ctx.quadraticCurveTo(0, -620, 110, -560); ctx.lineTo(150, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (o.apron) { ctx.fillStyle = rgb(o.apron); ctx.beginPath(); ctx.moveTo(-100, 0); ctx.lineTo(-84, -420); ctx.lineTo(84, -420); ctx.lineTo(100, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = rgb(o.skin); ctx.beginPath(); ctx.arc(0, -700, 118, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = rgb(o.hair); ctx.beginPath(); ctx.arc(0, -730, 122, Math.PI, 0); ctx.fill(); ctx.stroke(); if (o.bun) { ctx.beginPath(); ctx.arc(0, -860, 52, 0, 7); ctx.fill(); ctx.stroke(); }
  if (o.cap) { ctx.fillStyle = rgb(o.cap); ctx.beginPath(); ctx.arc(0, -740, 124, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.fillRect(-20, -756, 170, 26); ctx.strokeRect(-20, -756, 170, 26); }
  ctx.fillStyle = '#1a1018'; for (const ex of [-42, 42]) { ctx.beginPath(); ctx.arc(ex + 18, -705, 12, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#1a1018'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(18, -668, 30, 0.15, Math.PI - 0.15); ctx.stroke(); ctx.restore();
}
function drawVig(i, t, a0, a1) {
  const u = clamp((t - a0) / (a1 - a0), 0, 1); ctx.save();
  if (i === 0) { // the delivery boy at the old kitchen door
    vigBG('#f6c978', '#b8693a'); ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.arc(840, 330, 130, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffe3a0'; ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(520, 420, 420, 1160, 24); ctx.fill(); ctx.stroke();
    const gl = ctx.createRadialGradient(730, 1000, 40, 730, 1000, 520); gl.addColorStop(0, 'rgba(255,250,200,0.9)'); gl.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = gl; ctx.fillRect(520, 420, 420, 1160);
    person(740, 1560, 1.0, { flip: 1, coat: [244, 240, 230], apron: [200, 80, 70], skin: [178, 120, 86], hair: [30, 20, 18], bun: true });
    person(580, 1560, 0.55, { flip: 1, coat: [230, 170, 70], skin: [178, 120, 86], hair: [30, 20, 18] }); // little girl peeking
    const sl = 140 * (1 - sstep(0, 0.35, u)); person(250 - sl, 1640, 1.05, { flip: 1, coat: [64, 96, 120], skin: [196, 140, 104], hair: [30, 24, 22], cap: [200, 170, 90] });
    ctx.fillStyle = '#8a5a34'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(240 - sl, 1160, 330, 220, 16); ctx.fill(); ctx.stroke();
    for (const [dx, dy, c] of [[30, 1150, '#e2453a'], [100, 1135, '#e2453a'], [170, 1150, '#e2453a'], [240, 1130, '#7fbf4a'], [290, 1148, '#f08a2a']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(240 - sl + dx + 40, dy, 42, 0, 7); ctx.fill(); ctx.stroke(); }
  } else { // she fed me every day, and never took a coin
    vigBG('#e8b36a', '#7a3f2a'); ctx.fillStyle = '#5a3320'; ctx.fillRect(0, 1250, W, 670);
    ctx.fillStyle = '#f2ede2'; ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(540, 1200, 300, 70, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(250, 1190); ctx.quadraticCurveTo(540, 1430, 830, 1190); ctx.ellipse(540, 1190, 290, 62, 0, 0, Math.PI, true); ctx.closePath(); ctx.fillStyle = '#f2ede2'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e07a38'; ctx.beginPath(); ctx.ellipse(540, 1185, 245, 48, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let k = 0; k < 5; k++) { const ph = (t * 0.5 + k / 5) % 1; ctx.beginPath(); ctx.arc(380 + k * 80 + Math.sin(t * 2 + k) * 14, 1120 - ph * 520, 40 + ph * 60, 0, 7); ctx.globalAlpha = 0.4 * (1 - ph); ctx.fill(); } ctx.globalAlpha = 1;
    const push = sstep(0.45, 0.75, u); hand(280 + 40 * push, 760, 0.55, 1.5, [196, 140, 104], [64, 96, 120]); hand(820 - 60 * push, 700, -0.5 + Math.PI, 1.4, [178, 120, 86], [244, 240, 230]);
    ctx.fillStyle = '#d8d4cc'; ctx.strokeStyle = INK; ctx.lineWidth = 7; for (const [cx, cy] of [[330, 900], [380, 940], [300, 960]]) { ctx.beginPath(); ctx.arc(cx + 40 * push, cy - 20 * push, 42, 0, 7); ctx.fill(); ctx.stroke(); }
    ctx.strokeStyle = '#d6453a'; ctx.lineWidth = 16; ctx.globalAlpha = sstep(0.55, 0.8, u); ctx.beginPath(); ctx.moveTo(560, 760); ctx.lineTo(700, 900); ctx.moveTo(700, 760); ctx.lineTo(560, 900); ctx.stroke(); ctx.globalAlpha = 1;
  }
  ctx.restore();
}
const VIGS = () => [[tw('delivered') - 0.1, tw('he#2') - 0.0], [tw('she#4') - 0.1, tw('i#1') - 0.15]];
function drawVignettes(t) {
  const v = VIGS(); for (let i = 0; i < 2; i++) { const [a, b] = v[i]; if (t < a - 0.01 || t > b + 0.01) continue;
    const fi = sstep(a, a + 0.3, t), fo = 1 - sstep(b - 0.3, b, t);
    ctx.save(); ctx.globalAlpha = fi * fo; drawVig(i, t, a, b); ctx.fillStyle = 'rgba(255,200,120,0.1)'; ctx.fillRect(0, 0, W, H);
    const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,4,2,0.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function drawPhotoInsert(t) {
  const a0 = tw('a#3') - 0.2, a1 = tw('rosa#1') + 0.4; if (t < a0 || t > a1) return;
  const fi = sstep(a0, a0 + 0.4, t), fo = 1 - sstep(tw('rosa#1') - 0.1, tw('rosa#1') + 0.4, t), al = fi * fo;
  ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = 'rgba(8,4,8,0.68)'; ctx.fillRect(0, 0, W, H);
  const u = (t - a0) / (a1 - a0), sc = 0.94 + 0.08 * u; ctx.translate(W / 2, 880); ctx.rotate(-0.05); ctx.scale(sc, sc);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 50; ctx.fillStyle = '#efe4c8'; ctx.beginPath(); ctx.roundRect(-380, -520, 760, 1040, 14); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-330, -470, 660, 810, 8); ctx.clip();
  const bg = ctx.createLinearGradient(0, -470, 0, 340); bg.addColorStop(0, '#d9b27a'); bg.addColorStop(1, '#a8743f'); ctx.fillStyle = bg; ctx.fillRect(-340, -480, 680, 830);
  ctx.fillStyle = '#7a5130'; ctx.fillRect(-340, 160, 680, 200); ctx.fillStyle = '#5c3a22'; ctx.fillRect(-340, 150, 680, 24);
  for (const [x, c] of [[-190, '#a45a30'], [150, '#a45a30']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x - 90, -330, 180, 120, 10); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#4a4650'; ctx.beginPath(); ctx.roundRect(-290, 90, 580, 80, 10); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-250, 0, 200, 100, 8); ctx.fill(); ctx.stroke(); // stove + pot
  ctx.fillStyle = '#ff9a3a'; for (const fx of [120, 180, 240]) { ctx.beginPath(); ctx.ellipse(fx - 50, 80, 14, 22, 0, 0, 7); ctx.fill(); }
  // the girl (rosa, 8): big head, pigtails, laughing, flour
  ctx.fillStyle = '#f0e8d8'; ctx.beginPath(); ctx.moveTo(-130, 340); ctx.lineTo(-100, 40); ctx.quadraticCurveTo(0, 0, 100, 40); ctx.lineTo(130, 340); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#c9a8a0'; ctx.fillRect(-92, 130, 184, 210);
  ctx.fillStyle = '#b87c58'; ctx.beginPath(); ctx.arc(0, -60, 125, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1e1412'; ctx.beginPath(); ctx.arc(0, -90, 130, Math.PI * 1.02, Math.PI * 1.98); ctx.fill(); ctx.stroke(); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 140, -40, 40, 78, sx * 0.2, 0, 7); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#f7f1e6'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 66, -40, 22, 0, 7); ctx.fill(); } // flour on cheeks
  ctx.beginPath(); ctx.arc(10, -128, 30, 0, 7); ctx.fill();
  ctx.fillStyle = '#1a1018'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 46, -70, 14, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#7a2320'; ctx.beginPath(); ctx.ellipse(0, -12, 56, 40, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(-150 + hsh(k) * 300, -190 + hsh(k + 5) * 120, 4 + hsh(k + 9) * 7, 0, 7); ctx.fill(); } // flour puff
  ctx.restore();
  ctx.fillStyle = 'rgba(120,70,30,0.2)'; ctx.fillRect(-330, -470, 660, 810); // aged tint
  ctx.restore(); ctx.restore();
  const lb = sstep(tw('rosa#1') - 0.2, tw('rosa#1') + 0.1, t) * fi; if (lb > 0.01) inkText('ROSA, AGE 8', W / 2, 1500, 110, '#ffe9a8', '#05060f', 'center', lb);
}
function drawCounters(t) {
  const f0 = 0.3, f1 = tw('man') - 0.15; if (t > f0 && t < f1 + 0.3) inkText('FRIDAY  9:00 PM', W / 2, 250, 112, '#ffe9a8', '#05060f', 'center', sstep(f0, f0 + 0.4, t) * (1 - sstep(f1 - 0.2, f1 + 0.3, t)));
  const a = tw('fourth') - 0.15, b = tw('soup#1') - 0.15; if (t > a && t < b) inkText('WEEK 4', W / 2, 250, 140, '#ffe9a8', '#05060f', 'center', sstep(a, a + 0.3, t) * (1 - sstep(b - 0.3, b, t)));
  const c = tw('fifth') - 0.15, d = tw('she#2') - 0.3; if (t > c && t < d) inkText('WEEK 5', W / 2, 250, 140, '#ffe9a8', '#05060f', 'center', sstep(c, c + 0.3, t) * (1 - sstep(d - 0.3, d, t)));
  const g0 = tw('kindness') - 0.1, fo = 1 - sstep(DUR - 0.9, DUR - 0.2, t);
  if (t >= g0) { inkText('KINDNESS IS', W / 2, 330, 128, '#fff', '#05060f', 'center', sstep(g0, g0 + 0.4, t) * fo); inkText('A RECIPE TOO.', W / 2, 470, 128, '#ffe9a8', '#05060f', 'center', sstep(g0 + 0.3, g0 + 0.7, t) * fo); const h0 = tw('outlives') - 0.1; inkText('IT OUTLIVES THE COOK.', W / 2, 600, 78, '#fff', '#05060f', 'center', sstep(h0, h0 + 0.4, t) * fo); }
}
const CHUNKS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(i); const raw = (window.TIMING.beats.flatMap(b => b.words)[i].w); if (cur.length >= 4 || /[.,?!]$/.test(raw) || (cur.length >= 3 && i + 1 < WORDS.length && WORDS[i + 1].s - w.e > 0.25)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const RAW = window.TIMING ? window.TIMING.beats.flatMap(b => b.words.map(w => w.w)) : [];
function drawCaption(t) {
  const [v0, v1] = VIGS()[0], [v2, v3] = VIGS()[1]; if ((t > v0 && t < v1) || (t > v2 && t < v3)) return;
  let ch = null; for (let i = 0; i < CHUNKS.length; i++) { const c = CHUNKS[i], s0 = WORDS[c[0]].s, nx = CHUNKS[i + 1] ? WORDS[CHUNKS[i + 1][0]].s : s0 + 2; if (t >= s0 - 0.04 && t < Math.min(nx, WORDS[c[c.length - 1]].e + 0.35)) { ch = c; break; } }
  if (!ch) return; const words = ch.map(i => RAW[i].replace(/[.,]$/, '')); ctx.save(); ctx.font = `92px ${A}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const gap = 28; let wd = words.map(x => ctx.measureText(x.toUpperCase()).width), tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); if (tot > 960) { const f = 960 / tot; ctx.font = `${92 * f}px ${A}`; wd = words.map(x => ctx.measureText(x.toUpperCase()).width); tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); } let x = W / 2 - tot / 2; const y = 1600;
  ch.forEach((wi, k) => { const act = t >= WORDS[wi].s - 0.03; ctx.textAlign = 'left'; ctx.lineWidth = 12; ctx.strokeStyle = '#05060f'; ctx.strokeText(words[k].toUpperCase(), x, y); ctx.fillStyle = act ? '#ffd84a' : '#fff'; ctx.fillText(words[k].toUpperCase(), x, y); x += wd[k] + gap; });
  ctx.restore();
}

// ---------- scene ----------
function renderScene(t) {
  ST.t = t; ST.flick = 0.97 + 0.03 * Math.sin(t * 3) + (hsh(Math.floor(t * 9)) > 0.985 ? -0.3 : 0);
  directCamera(t);
  ctx.fillStyle = '#0a0710'; ctx.fillRect(0, 0, W, H);
  const M = manState(t), R = rosaState(t);
  ST.doorOpen = R.vis > 0 && Math.abs(R.pos[0] + 1.1) < 0.8 && Math.abs(R.pos[2] - 6) < 1.3;
  drawFloor(); drawShell(); drawDecor(); drawWindow(t); clock(t);
  ctx.save(); clipToOpenings(); drawKitchen(t, t < 21); ctx.restore();
  const items = []; const add = (c, r, f) => items.push({ d: distTo(c) - r, f });
  add([-2.4, 0.4, 0], 0.7, () => table(-2.4, 0, 1.0, 1.1, true)); add([2.2, 0.4, 2.0], 0.7, () => table(2.2, 2.0, 0.9, 0.9, false)); add([2.2, 0.4, -3.0], 0.7, () => table(2.2, -3.0, 0.9, 0.9, false));
  // sitters' chairs: seat always under the sitter, back behind the sitter when we see them from the front, low rail when we see them from behind
  for (const [cz, face, S] of [[0.95, -1, M], [-0.95, 1, R]]) {
    const sd = distTo([-2.4, 0.9, cz]), front = (CAM.C[2] - cz) * face > 0, seated = S.sit > 0.8 && S.vis > 0.5;
    items.push({ d: sd + (seated ? 0.35 : 0), f: () => chairSeat(-2.4, cz) });
    items.push({ d: sd + (seated ? (front ? 0.5 : -0.5) : 0.1), f: () => chairBack(-2.4, cz, face, seated ? (front ? 0.98 : 0.78) : 0.98) });
  }
  for (const [cx, cz] of [[2.2, 1.0], [2.2, 3.0], [2.2, -4.0], [2.2, -2.0]]) add([cx, 0.4, cz], 0.3, () => chair(cx, cz, cz > 2.0 || (cz > -3 && cz < 0) ? -1 : 1));
  add([2.2, 0.8, 2.0], 0.9, () => tableProps(2.2, 2.0)); add([2.2, 0.8, -3.0], 0.9, () => tableProps(2.2, -3.0));
  add([-2.4, 0.8, 0], 0.9, () => tableProps(-2.4, 0.0));
  add([-2.4, 2.0, 0], 0.4, () => pendant(-2.4, 0, 2.05));
  // table nine props
  const bowlOnTable = t > tw('soup') + 0.1 && !(t > tw('comes') - 0.05 && t < tw('fifth') - 0.4);
  if (bowlOnTable) { const drop = sstep(tw('soup') + 0.1, tw('soup') + 0.4, t); const cold = t < 58.4 && t > 52.8; add([-2.4, 0.74, 0.35], 0.9, () => bowl(-2.4, 0.35, cold ? 0 : 1, t, lerp(1.0, 0.72, drop), drop)); }
  if (t > tw('slides') + 0.4) add([TN[0], 0.72, PHOTO_Z(t)], 0.9, () => photoOnTable(PHOTO_Z(t), 0.12)); else if (t > 25.0 && t <= tw('slides') + 0.4) add([TN[0], 0.72, 0.55], 0.9, () => photoOnTable(0.55, 0.12));
  if (!(t > 45.4 && t < 48.9) && t < tw('his') + 0.0 + 4) add([-2.22, 0.72, 0.35], 0.9, () => spoonOnTable(-2.22, 0.35));
  if (t > tw('comes') && t < 16.4) add([2.4, 1.0, 5.8], 0.0, () => bowl(2.4, 5.8, 1, t, 1.0, 1));
  const man = Object.assign({ kind: 'mr', k: 1.0, hands: M.hR ? 'free' : 'table', t, light: lightAt(M.pos), hy: 0, tilt: 0 }, M);
  const mc = { tear: sstep(tw('closes') + 0.2, tw('closes') + 0.9, t) * 0.9, closed: sstep(tw('closes') - 0.2, tw('closes') + 0.05, t) * (1 - sstep(tw('that') - 0.3, tw('that') - 0.05, t)), smile: 0.25 * sstep(46.2, 46.9, t) + 0.5 * sstep(tw('that'), tw('that') + 0.6, t), sad: 0.2, wide: 0, look: [0, 0] };
  man.expr = mc; man.tilt = -0.04 * sstep(46.8, 47.5, t);
  const ro = { kind: 'rosa', k: 0.97, t, light: lightAt(R.pos), hy: 0, tilt: 0, hood: 0 }; Object.assign(ro, R);
  const gasp = sstep(tw('rosa#1'), tw('rosa#1') + 0.25, t) * (1 - sstep(tw('i') - 0.4, tw('i'), t));
  ro.expr = { wide: 0.9 * gasp + 0.8 * sstep(tw('herself') + 0.5, tw('herself') + 0.9, t) * (1 - sstep(tw('mother\'s') - 0.3, tw('mother\'s'), t)),
    closed: sstep(tw('tastes') + 0.2, tw('tastes') + 0.35, t) * (1 - sstep(tw('tastes') + 0.8, tw('tastes') + 0.95, t)),
    sad: 0.2 + 0.55 * sstep(tw('never#1') + 0.0, tw('never#1') + 0.4, t) * (1 - sstep(tw('on#1'), tw('on#1') + 0.3, t)) + 0.4 * sstep(tw('who'), tw('who') + 0.3, t) + 0.3 * sstep(tw('i#1'), tw('i#1') + 0.6, t),
    tear: 0.9 * sstep(tw('rosa#1') + 0.1, tw('rosa#1') + 0.6, t) * (1 - sstep(52.0, 52.4, t)), smile: 0.6 * sstep(tw('that#1'), tw('that#1') + 0.5, t) + 0.5 * sstep(tw('rosa#2') + 0.8, tw('rosa#2') + 1.4, t), look: [0, 0] };
  const sitting = R.sit > 0.5;
  if (M.vis > 0) add([M.pos[0], 0.9, M.pos[2]], 0.15, () => drawPuppet(man));
  if (R.vis > 0) add([R.pos[0], 0.9, R.pos[2]], 0.15, () => { if (R.pos[2] > 6.1) { ctx.save(); clipToOpenings(); drawPuppet(ro); ctx.restore(); } else drawPuppet(ro); });
  if (R.carry) { const bp = [R.pos[0] + Math.sin(R.phi) * 0.5, 0.93, R.pos[2] + Math.cos(R.phi) * 0.5]; add(bp, 0.0, () => bowl(bp[0], bp[2], 1, t, bp[1], 1)); }
  items.sort((a, b) => b.d - a.d); items.forEach(i => i.f());
  // soft haze in the lamp light
  ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const x = CAM.tx + (hsh(i) - 0.5) * 8, y = (hsh(i + 9) * 3 + t * 0.05 * (0.4 + hsh(i + 3))) % 3, z = CAM.tz + (hsh(i + 5) - 0.5) * 8, sp = proj([x, y, z]); if (!sp) continue; ctx.fillStyle = `rgba(255,214,160,${0.07 + 0.05 * Math.sin(t * 2 + i)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], clamp(0.025 * CAM.F / sp[2], 0.7, 3.5), 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over';
}
const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{ const g = grain.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hsh(i) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
function post(t, fr) {
  ctx.save(); ctx.globalAlpha = 0.05; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.72); vg.addColorStop(0, 'rgba(10,4,8,0)'); vg.addColorStop(1, 'rgba(10,4,8,0.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  let dip = 0; for (const c of CUTS) dip = Math.max(dip, 1 - Math.min(1, Math.abs(t - c) / 0.09));
  const fade = Math.min(sstep(0, 0.7, t), 1 - sstep(DUR - 0.8, DUR, t)); ctx.fillStyle = `rgba(6,3,8,${Math.max(1 - fade, dip)})`; ctx.fillRect(0, 0, W, H);
}
window.renderFrame = fr => { const t = fr / 30; ctx.clearRect(0, 0, W, H); renderScene(t); drawPhotoInsert(t); drawVignettes(t); drawCounters(t); post(t, fr); drawCaption(t); };
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
