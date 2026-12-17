// IN THIS TOWN — shot list, scenes, transitions, grade.
'use strict';
const A = 'Anton, Impact, sans-serif';
const SH = [];
(function () {
  const S = (a, f, e, o = {}) => SH.push({ a, f, e: e || f, tr: o.tr, k: o.k || 0.8, dis: o.dis, dur: o.dur, sc: o.sc, ph: o.ph });
  const W3 = (x, z) => [x, 1.5, z];
  // sq = the square (3D); phone = the big 2-D phone with the crack; ph: {t0 crack start, seed, who, mode}
  S(0.0, [0, 4.5, -1.5, 0, 17, 5.5, 1500], [0, 1.6, -1.2, 0, 9.5, 2.3, 1700], { sc: 'sq' });
  S(T.lie - 0.35, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'phone', ph: { t0: T.cracks, seed: 4, who: 'EVERY LIE', mode: 'first' } });
  S(T.spider - 0.3, [-3.0, 1.35, 0.9, 12, 4.8, 1.5, 2100], [3.0, 1.35, 0.9, -12, 4.8, 1.5, 2100], { sc: 'sq' });
  S(T.showed - 0.25, [0.3, 1.4, 0.5, 20, 3.4, 1.5, 3000], [0.3, 1.4, 0.5, 8, 2.6, 1.5, 3500], { sc: 'sq' });
  S(T.mayor - 0.5, [0, 1.9, -3.0, 8, 7.5, 1.9, 1800], [0, 1.95, -3.05, 6, 4.4, 1.8, 2400], { sc: 'sq' });
  S(T.roads + 0.35, [0.0, 1.98, -3.05, -14, 2.6, 1.9, 3000], [0.0, 1.98, -3.05, -8, 2.2, 1.9, 3300], { sc: 'sq' });
  S(T.crack1 - 0.05, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'phone', dur: 0.12, ph: { t0: T.crack1, seed: 7, who: 'MAYOR GREAVES', mode: 'one' } });
  S(T.crack1 + 0.9, [0.0, 1.98, -3.05, 16, 2.4, 1.9, 3000], [0.0, 1.98, -3.05, 10, 2.1, 1.9, 3300], { sc: 'sq' });
  S(T.shattered - 0.5, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'phone', dur: 0.12, ph: { t0: T.shattered, seed: 9, who: 'MAYOR GREAVES', mode: 'shatter' } });
  S(T.shattered + 1.2, [0.0, 1.98, -3.05, 22, 4.2, 1.9, 2300], [0.0, 1.98, -3.05, 12, 3.2, 1.9, 2800], { sc: 'sq' });
  S(T.influencer - 0.3, [-0.9, 1.4, 0.7, -22, 3.0, 1.5, 3300], [-0.9, 1.4, 0.7, -12, 2.4, 1.5, 3700], { sc: 'sq' });
  S(T.crack2 - 0.05, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'phone', dur: 0.12, ph: { t0: T.crack2, seed: 13, who: 'INFLUENCER', mode: 'one' } });
  S(T.rider - 0.3, [0.9, 1.4, 0.7, 24, 3.0, 1.5, 3300], [0.9, 1.4, 0.7, 14, 2.4, 1.5, 3700], { sc: 'sq' });
  S(T.crack3 - 0.05, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'phone', dur: 0.12, ph: { t0: T.crack3, seed: 17, who: 'DELIVERY RIDER', mode: 'one' } });
  S(T.me - 0.4, [-1.1, 1.4, 0.35, 24, 3.4, 1.5, 3000], [-1.1, 1.4, 0.35, 14, 2.5, 1.5, 3500], { sc: 'sq' });
  S(T.perfect - 0.5, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'phone', ph: { t0: 9999, seed: 19, who: 'DANI', mode: 'clean' } });
  S(T.clean - 0.3, [-1.6, 1.4, 0.6, 16, 5.2, 1.5, 1800], [-0.6, 1.4, 0.6, -6, 3.6, 1.5, 2300], { sc: 'sq' });
  S(T.election - 0.2, [0, 1.8, -3.0, 0, 9, 1.9, 1500], [0, 3.0, -4.6, 0, 6.5, 2.6, 1500], { sc: 'sq' });
  S(T.stood - 0.3, [0.2, 1.7, -3.1, 0, 7.5, 1.8, 1700], [0.4, 1.75, -3.1, 4, 5.2, 1.8, 2100], { sc: 'sq' });
  S(T.whole - 0.2, [0, 3.2, 1.2, 0, 10, 4.5, 1500], [0, 2.4, 0.2, 0, 8.5, 3.4, 1600], { sc: 'sq' });
  S(T.spotless - 0.25, [0.55, 1.75, -3.1, -18, 2.8, 1.75, 3200], [0.55, 1.75, -3.1, -10, 2.3, 1.75, 3700], { sc: 'sq' });
  S(T.kofi - 0.35, [0.2, 1.4, -3.1, 14, 4.2, 1.6, 2400], [0.2, 1.35, -3.1, 8, 3.4, 1.5, 2800], { sc: 'sq' });
  S(T.whispered - 0.2, [-0.15, 1.15, -3.1, 24, 2.6, 1.3, 3500], [-0.15, 1.15, -3.1, 16, 2.1, 1.3, 4100], { sc: 'sq' });
  S(T.left - 1.0, [0.55, 1.75, -3.1, -20, 2.6, 1.75, 3400], [0.55, 1.75, -3.1, -12, 2.1, 1.75, 3900], { sc: 'sq' });
  S(T.called - 0.5, [-0.15, 1.15, -3.1, 20, 2.3, 1.3, 3800], [-0.15, 1.15, -3.1, 12, 1.9, 1.3, 4400], { sc: 'sq' });
  S(T.looked - 0.3, [0.55, 1.75, -3.1, -14, 2.4, 1.75, 3600], [0.55, 1.75, -3.1, -6, 1.9, 1.75, 4300], { sc: 'sq' });
  S(T.crack4 - 0.1, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'phone', dur: 0.12, ph: { t0: T.crack4, seed: 23, who: 'DANI', mode: 'slow' } });
  S(T.saw - 1.8, [0.1, 1.9, -1.5, 0, 9.0, 2.2, 1300], [0.2, 1.9, -2.0, 0, 8.0, 2.4, 1400], { sc: 'sq' });
  S(T.spoke - 0.2, [0.1, 1.7, -1.0, 0, 10.5, 2.0, 1300], [0.0, 1.6, -1.0, 0, 9.5, 2.0, 1400], { sc: 'sq' });
  S(T.lifted - 0.4, [-0.6, 1.3, 1.1, -22, 3.2, 1.5, 3000], [-0.6, 1.3, 1.1, -14, 2.6, 1.5, 3500], { sc: 'sq' });
  S(T.oneByOne - 0.4, [-3.5, 2.0, 1.0, 14, 9.0, 2.6, 1500], [3.5, 2.0, 1.0, -14, 9.0, 2.6, 1500], { sc: 'sq' });
  S(T.greed - 0.8, [1.4, 1.8, 1.0, -18, 5.0, 2.0, 1900], [-1.4, 1.8, 1.0, 18, 5.0, 2.0, 1900], { sc: 'sq' });
  S(T.protecting - 0.4, [0.2, 1.5, -3.1, 6, 5.4, 1.7, 2100], [0.2, 1.4, -3.1, 2, 3.6, 1.6, 2700], { sc: 'sq' });
  S(T.used - 0.4, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'phone', ph: { t0: T.used, seed: 29, who: 'A LIAR', mode: 'slowend' } });
  S(T.now - 0.2, [0.2, 1.5, -3.1, 0, 5.0, 1.7, 2100], [0.2, 4.0, -3.1, 0, 12.0, 4.2, 1300], { sc: 'sq' });
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
function shotState(i, t) { const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = 0.5 * u + 0.5 * u * u * (3 - 2 * u); return s.f.map((v, j) => j === 3 ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k)); }
let FORCE = null;
function charsFor(sc, t) { return allChars(t).filter(S => S && S.vis > 0.5); }
// keep the subject on the vertical centre line: slide the camera target sideways (never in depth) onto the character(s) in frame
function centreOn(s, st, t) {
  const sc = s.sc || 'sq'; if (sc !== 'sq' || st[4] > 6.5 || st[4] < 1.6) return; // wide establishing shots stay as authored
  const hd = S => [S.pos[0] + Math.sin(S.phi || 0) * (S.sit ? 0.12 : 0.04), S.pos[2] + Math.cos(S.phi || 0) * (S.sit ? 0.12 : 0.04)];
  const near = charsFor(sc, t).map(S => ({ h: hd(S) })).filter(o => Math.hypot(o.h[0] - st[0], o.h[1] - st[2]) < 1.0); if (!near.length) return;
  let cx, cz;
  if (near.length > 1 && st[4] >= 4.5) { cx = (near[0].h[0] + near[1].h[0]) / 2; cz = (near[0].h[1] + near[1].h[1]) / 2; }
  else { near.sort((p, q) => Math.hypot(p.h[0] - st[0], p.h[1] - st[2]) - Math.hypot(q.h[0] - st[0], q.h[1] - st[2])); cx = near[0].h[0]; cz = near[0].h[1]; }
  st[6] = Math.min(st[6], 1100 * st[4]); st[5] = Math.max(st[5], 1.45); // never tighter than head-and-torso: nobody is cropped
  const yaw = st[3] * Math.PI / 180, rx = Math.cos(yaw), rz = -Math.sin(yaw), d = (cx - st[0]) * rx + (cz - st[2]) * rz;
  st[0] += rx * d; st[2] += rz * d;
}
function directCamera(t) {
  if (window.DBG) { setCamFrom(...window.DBG.cam, 0, t); return 0; }
  const i = FORCE === null ? shotIndex(t) : FORCE, s = SH[i]; const st = shotState(i, t);
  if (s.tr) { const S0 = TRK[s.tr](t - 0.18); if (S0.vis > 0) { st[0] = lerp(st[0], S0.pos[0], s.k); st[2] = lerp(st[2], S0.pos[2], s.k); } }
  centreOn(s, st, t);
  setCamFrom(st[0], st[1], st[2], st[3], st[4], st[5], st[6], 0.0012, t);
  return i;
}
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}
function drawCounters(t) {
  const sq = (a, b) => sstep(a, a + 0.3, t) * (1 - sstep(b, b + 0.3, t)), top = (txt, a, b, size = 180, y = 250, col = '#ffe9a8') => { const v = sq(a, b); if (v > 0) inkText(txt, W / 2, y, size, col, '#05060f', 'center', v); };
  top('IN THIS TOWN', 0.2, T.lie - 0.5, 150, 300); top('EVERY LIE = A CRACK', T.lie - 0.2, T.spider - 0.3, 110, 300, '#ff7a6a');
  top('MAYOR GREAVES', T.mayor, T.influencer - 0.4, 130, 300); top('INFLUENCER', T.influencer, T.rider - 0.4, 130, 300); top('DELIVERY RIDER', T.rider, T.me - 0.5, 120, 300);
  top('DANI · 17', T.me, T.perfect - 0.6, 150, 300); top('CLEAN SCREEN', T.clean, T.election - 0.3, 150, 300, '#8fe3ff'); top('ELECTION NIGHT', T.election, T.stood - 0.3, 130, 300);
  top('IS DAD COMING HOME?', T.coming - 0.6, T.left - 0.6, 100, 300, '#ffb3a0');
  top('"YES. SOON."', T.yes - 0.1, T.crack4 - 0.1, 160, 300, '#ffffff');
}
function puppetFor(kind, S, t, extra) { const P = Object.assign({ k: 1, t, light: lightAt(S.pos), hy: 0, tilt: 0 }, S, extra || {}); P.kind = S.kind || kind; P.expr = Object.assign({}, S.expr || {});
  for (const hk of ['hR', 'hL']) if (P[hk]) { const h = P[hk].slice(); if (h[2] < 0.45 && h[1] < 1.0 && h[1] > 0.5 && !P.prop) { h[0] = (hk === 'hR' ? 1 : -1) * 0.34; h[1] = 0.62; h[2] = 0.08; } const inTorso = h[1] > 0.5 && h[1] < 1.32; if (inTorso && h[2] < 0.42) h[2] = 0.42 + (0.42 - h[2]) * 0; if (inTorso && Math.abs(h[0]) < 0.27) h[0] = Math.sign(h[0] || (hk === "hR" ? 1 : -1)) * 0.27; P[hk] = h; }
  return P; }
function layered(items) { items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); }
function addChar(items, S, t, shadow = true) {
  if (!S || S.vis <= 0.01) return;
  items.push({ d: distTo([S.pos[0], 0.9, S.pos[2]]) - 0.1, f: () => { if (shadow && S.sit < 0.5) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.55 * S.vis); else if (shadow) contactShadow(S.pos[0], 0, S.pos[2], 0.45, 0.4, 0.35 * S.vis); drawPuppet(puppetFor(S.kind, S, t)); } });
}
function sceneKindAt(t) { const i = FORCE === null ? shotIndex(t) : FORCE; return SH[i].sc || 'sq'; }
function addAll(items, t) { allChars(t).forEach(S => addChar(items, S, t)); }
function sceneSquare(t) { ST.grade = 'dusk'; square(t, { dani: t > T.run - 0.5 }); const items = []; addAll(items, t); layered(items); }
// the big 2-D phone: clean -> one crack grows from the point of impact / shatters
function sceneAnyPhone(t) {
  const s = SH[FORCE === null ? shotIndex(t) : FORCE], ph = s.ph; ST.grade = 'phonebg';
  const g = ctx.createRadialGradient(W / 2, H * 0.45, 100, W / 2, H * 0.45, H * 0.8); g.addColorStop(0, '#34476e'); g.addColorStop(1, '#0c1122'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const u = t - ph.t0, cx = W / 2, cy = H * 0.47, pw = 640, phh = 1180, drift = Math.sin(t * 0.7) * 0.012;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(drift); const shake = ph.mode === 'shatter' && u > 0 && u < 0.35 ? (0.35 - u) * 40 : u > 0 && u < 0.2 ? (0.2 - u) * 22 : 0; ctx.translate((hsh(t * 91) - 0.5) * shake, (hsh(t * 57) - 0.5) * shake);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 30; ctx.fillStyle = '#0a0b10'; ctx.beginPath(); ctx.roundRect(-pw / 2 - 22, -phh / 2 - 22, pw + 44, phh + 44, 90); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#2a2d3a'; ctx.lineWidth = 6; ctx.stroke(); ctx.save(); ctx.beginPath(); ctx.roundRect(-pw / 2, -phh / 2, pw, phh, 72); ctx.clip();
  const sg = ctx.createLinearGradient(0, -phh / 2, 0, phh / 2); sg.addColorStop(0, '#3f86e8'); sg.addColorStop(1, '#1a2c6a'); ctx.fillStyle = sg; ctx.fillRect(-pw / 2, -phh / 2, pw, phh);
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `210px ${A}`; ctx.fillText('7:42', 0, -phh / 2 + 280); ctx.font = `54px ${A}`; ctx.fillText('ELECTION NIGHT', 0, -phh / 2 + 410);
  ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.beginPath(); ctx.roundRect(-pw / 2 + 50, phh / 2 - 330, pw - 100, 120, 40); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = `46px ${A}`; ctx.fillText(ph.who, 0, phh / 2 - 270);
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.moveTo(-pw / 2, -phh / 2); ctx.lineTo(60, -phh / 2); ctx.lineTo(-pw / 2, 280); ctx.fill();
  if (ph.mode !== 'clean' && u > 0) { // cracks
    const grow = ph.mode === 'slow' ? clamp(u / 2.2, 0, 1) : ph.mode === 'slowend' ? clamp(u / 1.5, 0, 1) : ph.mode === 'shatter' ? clamp(u / 0.4, 0, 1) : clamp(u / 0.35, 0, 1);
    const n = ph.mode === 'shatter' ? 40 : ph.mode === 'one' ? 14 : 9, o0 = [hsh(ph.seed) * 160 - 80, hsh(ph.seed + 1) * 200 - 160];
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let q = 0; q < n; q++) {
      let a = hsh(ph.seed * 3 + q) * 6.283, x = o0[0], y = o0[1], L = 280 + hsh(q + ph.seed * 7) * (ph.mode === 'slow' || ph.mode === 'slowend' ? 900 : 620); if (ph.mode === 'slow') { a = (q % 2 ? 0.55 : -0.55) + (q - n / 2) * 0.02 + 0.2 * hsh(q); }
      const segs = 9, pts = [[x, y]]; for (let z = 1; z <= segs; z++) { a += (hsh(ph.seed + q * 13 + z) - 0.5) * 0.8; x += Math.cos(a) * L / segs; y += Math.sin(a) * L / segs; pts.push([x, y]); }
      const upto = Math.floor(grow * segs); for (const [col, lw] of [['rgba(0,0,0,0.5)', 11], ['rgba(255,255,255,0.95)', 5]]) { ctx.strokeStyle = col; ctx.lineWidth = lw * (q > 5 ? 0.7 : 1); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let z = 1; z <= upto; z++) ctx.lineTo(pts[z][0], pts[z][1]); const fr = grow * segs - upto; if (upto < segs && fr > 0) ctx.lineTo(lerp(pts[upto][0], pts[upto + 1][0], fr), lerp(pts[upto][1], pts[upto + 1][1], fr)); ctx.stroke(); }
    }
    if (ph.mode === 'shatter') { ctx.fillStyle = `rgba(255,255,255,${0.18 * grow})`; for (let q = 0; q < 26; q++) { const x = (hsh(q + 3) - 0.5) * pw, y = (hsh(q + 9) - 0.5) * phh; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40 + hsh(q) * 60, y + 10); ctx.lineTo(x + 20, y + 70 + hsh(q + 1) * 60); ctx.fill(); } }
    if (u > 0 && u < 0.25) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - u / 0.25)})`; ctx.fillRect(-pw / 2, -phh / 2, pw, phh); }
  }
  ctx.restore(); ctx.restore();
  if (ph.mode === 'clean') { ctx.save(); const a = 0.5 + 0.5 * Math.sin(t * 3); ctx.globalAlpha = 0.9; ctx.textAlign = 'center'; ctx.font = `110px ${A}`; ctx.fillStyle = '#8fe3ff'; ctx.strokeStyle = '#05060f'; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.strokeText('0 CRACKS', W / 2, 330); ctx.fillText('0 CRACKS', W / 2, 330); ctx.restore(); }
  if (ph.mode === 'slowend') { const v = sstep(0, 0.6, t - ph.t0); ctx.save(); ctx.globalAlpha = v; ctx.textAlign = 'center'; ctx.font = `120px ${A}`; ctx.fillStyle = '#ff7a6a'; ctx.strokeStyle = '#05060f'; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.strokeText('CRACKED = LIAR', W / 2, 330); ctx.fillText('CRACKED = LIAR', W / 2, 330); ctx.restore(); }
}
function renderScene(t) {
  ST.t = t; ST.flick = 1; ST.lamp = 1; const sc = sceneKindAt(t); directCamera(t);
  if (sc === 'phone') return sceneAnyPhone(t);
  sceneSquare(t);
}
const CHUNKS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(i); const raw = (window.TIMING.beats.flatMap(b => b.words)[i].w); if (cur.length >= 4 || /[.,?!]$/.test(raw) || (cur.length >= 3 && i + 1 < WORDS.length && WORDS[i + 1].s - w.e > 0.25)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const RAW = window.TIMING ? window.TIMING.beats.flatMap(b => b.words.map(w => w.w)) : [];
function drawCaption(t) {
  let ch = null; for (let i = 0; i < CHUNKS.length; i++) { const c = CHUNKS[i], s0 = WORDS[c[0]].s, nx = CHUNKS[i + 1] ? WORDS[CHUNKS[i + 1][0]].s : s0 + 2; if (t >= s0 - 0.04 && t < Math.min(nx, WORDS[c[c.length - 1]].e + 0.35)) { ch = c; break; } }
  if (!ch) return; const words = ch.map(i => RAW[i].replace(/[.,]$/, '')); ctx.save(); ctx.font = `92px ${A}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const gap = 28; let wd = words.map(x => ctx.measureText(x.toUpperCase()).width), tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); if (tot > 960) { const f = 960 / tot; ctx.font = `${92 * f}px ${A}`; wd = words.map(x => ctx.measureText(x.toUpperCase()).width); tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); }
  let x = (W - tot) / 2; const y = 1500;
  ch.forEach((wi, k) => { const act = t >= WORDS[wi].s - 0.03; ctx.textAlign = 'left'; ctx.lineWidth = 12; ctx.strokeStyle = '#05060f'; ctx.strokeText(words[k].toUpperCase(), x, y); ctx.fillStyle = act ? '#ffd84a' : '#fff'; ctx.fillText(words[k].toUpperCase(), x, y); x += wd[k] + gap; });
  ctx.restore();
}
const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{ const g = grain.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hsh(i) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
const bloomC = document.createElement('canvas'); bloomC.width = 216; bloomC.height = 384; const bctx = bloomC.getContext('2d');
const GR = { dusk: ['rgba(255,150,110,0.3)', 'rgba(120,90,140,0.08)', 'rgba(255,170,110,0.26)'], phonebg: ['rgba(40,60,120,0.2)', 'rgba(0,0,0,0)', 'rgba(20,30,80,0.2)'], shop: ['rgba(255,170,90,0.28)', 'rgba(60,50,40,0.04)', 'rgba(255,140,70,0.26)'], macro: ['rgba(255,190,110,0.22)', 'rgba(50,40,30,0.04)', 'rgba(255,150,80,0.22)'], rain: ['rgba(110,130,170,0.34)', 'rgba(70,80,100,0.06)', 'rgba(230,170,110,0.18)'], sun: ['rgba(255,220,160,0.3)', 'rgba(255,240,200,0.06)', 'rgba(255,180,100,0.3)'], sepia: ['rgba(190,140,80,0.5)', 'rgba(150,110,70,0.2)', 'rgba(160,110,60,0.42)'], room: ['rgba(230,200,150,0.22)', 'rgba(60,60,60,0.04)', 'rgba(255,160,90,0.18)'], dawn: ['rgba(255,170,100,0.42)', 'rgba(255,190,130,0.1)', 'rgba(255,130,70,0.3)'], dark: ['rgba(30,50,110,0.6)', 'rgba(20,30,70,0.2)', 'rgba(30,40,90,0.4)'] };
function post(t, fr) {
  bctx.clearRect(0, 0, 216, 384); bctx.drawImage(cv, 0, 0, 216, 384); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.28; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  const gs = GR[ST.grade] || GR.shop; ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, gs[0]); gr.addColorStop(0.5, gs[1]); gr.addColorStop(1, gs[2]); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  { const dk = { dusk: 0.12 }[ST.grade] || 0; if (dk) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(' + (255 - dk * 255 * 0.8 | 0) + ',' + (255 - dk * 255 * 0.9 | 0) + ',' + (255 - dk * 255 * 0.7 | 0) + ')'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  if (false) { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(176,128,72,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 0.11; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
  ctx.save(); for (let k = 0; k < 5; k++) { const h = hsh(fr * 7.3 + k); if (h > 0.4) continue; ctx.fillStyle = `rgba(255,250,235,${0.2 + 0.35 * hsh(fr + k)})`; ctx.beginPath(); ctx.arc(hsh(fr * 3.1 + k) * W, hsh(fr * 5.7 + k * 2) * H, 0.8 + 2 * hsh(k + fr), 0, 7); ctx.fill(); } ctx.restore();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.26, W / 2, H / 2, H * 0.74); vg.addColorStop(0, 'rgba(6,4,2,0)'); vg.addColorStop(1, 'rgba(6,4,2,0.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const fade = Math.min(sstep(0, 0.5, t), 1 - sstep(DUR - 1.2, DUR - 0.1, t)); ctx.fillStyle = `rgba(6,4,3,${1 - fade})`; ctx.fillRect(0, 0, W, H);
}
const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tctx = tmpC.getContext('2d');
window.renderFrame = fr => {
  const t = fr / 30, i = shotIndex(t), s = SH[i], D = s.dur || (i > 0 ? 0.34 : 0), u = (t - s.a) / (D || 1);
  ctx.clearRect(0, 0, W, H);
  if (i > 0 && s.dis !== false && u >= 0 && u < 1) {
    FORCE = i - 1; const te = s.a - 0.01 + (t - s.a) * 0.35; renderScene(te); drawCounters(te); const g0 = ST.grade; tctx.clearRect(0, 0, W, H); tctx.drawImage(cv, 0, 0); FORCE = null;
    ctx.clearRect(0, 0, W, H); renderScene(t); if (!window.NOCAP) drawCounters(t); const e = u * u * (3 - 2 * u); ctx.save(); ctx.globalAlpha = 1 - e; ctx.drawImage(tmpC, 0, 0); ctx.restore();
  } else { renderScene(t); if (!window.NOCAP) drawCounters(t); }
  post(t, fr); if (!window.NOCAP) drawCaption(t);
};
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
