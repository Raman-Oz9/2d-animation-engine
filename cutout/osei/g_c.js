// THE GRAVEDIGGER — shot list, scenes, weather, counters, grade.
'use strict';
const A = 'Anton, Impact, sans-serif';
const SH = [], CUTS = [];
(function () {
  const S = (a, f, e, o = {}) => SH.push({ a, f, e: e || f, cut: !!o.cut, set: o.set || 'G', tr: o.tr, k: o.k || 0.8 });
  const G = { set: 'G', cut: true }, I = { set: 'H', cut: true };
  // --- the funerals: two hundred people, forty years ---
  S(0, [7.4, 1.0, 0, 0, 12.5, 2.7, 1000], [6.2, 1.1, 0, -3, 10, 2.4, 1200], G);
  S(4.1, [6.0, 1.0, 0, 3, 10.5, 2.3, 1150], [5.6, 1.05, 0, 6, 8.8, 2.1, 1300], G);
  S(6.0, [4.6, 1.2, 0, -8, 7.5, 1.9, 1500], [4.3, 1.25, 0, -12, 6.5, 1.8, 1700], G);
  S(8.4, [4.2, 1.55, -0.5, 12, 3.8, 1.7, 2400], [4.2, 1.55, -0.5, 6, 3.3, 1.65, 2700], G);
  // --- the hut, the goat, the walk to the grave ---
  S(10.3, [HUT_X + 1.2, 1.3, -0.8, 4, 12, 2.2, 1500], [HUT_X + 0.9, 1.3, -0.8, 0, 9.5, 2.0, 1500], G);
  S(13.0, [-20.3, 1.2, 0.4, 0, 7, 1.9, 1500], [-19.6, 1.2, 0.4, -4, 6.5, 1.8, 1600], { set: 'G', cut: true, tr: 'osei', k: 0.9 });
  S(14.65, [-6.4, 1.2, 0.3, 6, 7.5, 1.8, 1500], [-5.4, 1.2, 0.3, 0, 7, 1.8, 1600], { set: 'G', cut: true, tr: 'osei', k: 0.9 });
  S(16.1, [1.5, 1.0, -1.0, 0, 6.6, 1.7, 1500], [1.5, 1.05, -1.0, -3, 5.6, 1.6, 1800], { set: 'G', cut: true, tr: 'osei', k: 0.4 });
  S(18.36, [2.2, 1.2, 0.3, -6, 6.0, 1.7, 1700], [2.2, 1.25, 0.3, 0, 5.4, 1.7, 1900], G);
  S(20.25, [1.5, 1.4, 0.3, 8, 3.8, 1.7, 2400], [1.3, 1.4, 0.3, 4, 3.5, 1.7, 2600], G);
  S(22.0, [-9.8, 1.1, 0.3, 0, 8.8, 1.7, 1500], [-8.0, 1.1, 0.3, -3, 8.0, 1.7, 1600], { set: 'G', cut: true, tr: 'osei', k: 0.45 });
  S(24.7, [-6.4, 1.0, 0.3, 8, 4.8, 1.5, 2000], [-6.2, 1.0, 0.3, 2, 4.4, 1.5, 2200], G);
  // --- the Baron's funeral in the snow ---
  S(25.8, [5.6, 1.2, 0, 0, 11, 2.2, 1100], [5.2, 1.2, 0, -4, 9.5, 2.0, 1250], G);
  S(28.15, [6.2, 0.95, -0.1, 8, 6.0, 1.6, 1700], [6.2, 1.0, -0.1, 3, 5.2, 1.6, 2000], G);
  S(29.88, [3.8, 1.25, 0.1, 0, 6.2, 1.8, 1800], [3.8, 1.3, 0.1, -4, 4.4, 1.7, 2400], G);
  S(33.0, [3.7, 1.3, 0.1, 6, 5.0, 1.7, 2000], [3.7, 1.3, 0.1, 10, 4.4, 1.7, 2300], G);
  S(35.6, [4.2, 1.5, 0.1, -10, 3.8, 1.7, 2400], [4.2, 1.5, 0.1, -14, 3.4, 1.7, 2700], G);
  S(36.9, [3.0, 1.55, -0.3, 10, 3.6, 1.7, 2600], [3.0, 1.55, -0.3, 6, 3.3, 1.7, 2900], G);
  S(40.75, [4.3, 1.55, 0.2, -12, 3.6, 1.7, 2600], [4.3, 1.5, 0.2, -8, 3.4, 1.7, 2800], G);
  // --- the hut when he is gone ---
  S(42.0, [99.2, 1.0, -2.3, 0, 7.4, 1.9, 1500], [99.2, 1.0, -2.3, -3, 5.6, 1.8, 1900], I);
  S(44.0, [98.3, 1.2, -0.5, 4, 6.4, 1.9, 1500], [99.2, 1.3, -0.8, 0, 6.0, 1.9, 1600], I);
  S(46.8, [98.2, 1.7, -3, 0, 5.6, 1.9, 1800], [101.8, 1.7, -3, 0, 5.6, 1.9, 1800], I);
  S(53.2, [101.5, 1.55, -3, 0, 3.4, 1.7, 2400], [101.9, 1.55, -3, 0, 3.0, 1.7, 2700], I);
  // --- flashback: the plague ---
  S(56.6, [1.8, 1.0, -0.9, 0, 6.8, 1.7, 1500], [1.8, 1.05, -0.9, -4, 6.0, 1.6, 1750], G);
  S(58.85, [4.0, 0.9, -0.9, 4, 6.4, 1.6, 1700], [4.0, 0.95, -0.9, 0, 5.6, 1.5, 1950], G);
  S(60.75, [3.4, 1.2, -0.4, -4, 5.6, 1.7, 1900], [3.4, 1.25, -0.4, -6, 4.4, 1.7, 2300], G);
  S(61.9, [3.4, 1.55, -0.4, 10, 3.4, 1.7, 2600], [3.4, 1.55, -0.4, 6, 3.1, 1.7, 2900], G);
  S(62.55, [3.4, 1.3, -0.4, 0, 5.0, 1.8, 1700], [3.0, 3.0, -1.5, 0, 17, 5.5, 1000], G);
  // --- he carves the names; the son reads the wall ---
  S(63.6, [101.0, 1.4, -2.3, 6, 5.2, 1.8, 1900], [101.2, 1.4, -2.3, 2, 4.4, 1.7, 2200], I);
  S(68.9, [100.2, 1.4, -0.8, 0, 6.4, 1.8, 1700], [100.3, 1.45, -0.6, -3, 4.6, 1.7, 2100], I);
  S(72.0, [101.0, 1.6, -3, 0, 4.2, 1.7, 2200], [101.1, 1.6, -3, 0, 3.7, 1.7, 2500], I);
  S(73.3, [100.4, 1.55, -0.2, -10, 3.6, 1.7, 2800], [100.4, 1.55, -0.2, -6, 3.2, 1.7, 3100], I);
  // --- all two hundred come ---
  S(75.5, [-1.0, 1.4, 0.3, 0, 12.5, 2.4, 1000], [0.5, 1.4, 0.3, -4, 10.5, 2.3, 1150], G);
  S(77.0, [1.5, 1.3, -0.1, -8, 6.0, 1.7, 1700], [1.4, 1.35, -0.1, -4, 5.0, 1.7, 2000], G);
  S(79.1, [3.0, 1.5, 0.2, 0, 9.5, 2.2, 1200], [3.0, 3.4, -1.5, 0, 20, 7.0, 950], G);
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; if (s.cut && i > 0) CUTS.push(s.a); });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
function shotState(i, t) { const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = 0.5 * u + 0.5 * u * u * (3 - 2 * u); return s.f.map((v, j) => j === 3 ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k)); }
const TRK = { osei: oseiG };
function directCamera(t) {
  if (window.DBG) { setCamFrom(...window.DBG.cam, 0, t); return window.DBG.i; }
  const i = shotIndex(t), s = SH[i]; const st = shotState(i, t);
  if (s.tr) { const S0 = TRK[s.tr](t - 0.18); if (S0.vis > 0) { st[0] = lerp(st[0], S0.pos[0], s.k); st[2] = lerp(st[2], S0.pos[2], s.k); } }
  setCamFrom(st[0], st[1], st[2], st[3], st[4], st[5], st[6], 0.002, t);
  return i;
}
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}

function drawCounters(t) {
  const sq = (a, b) => sstep(a, a + 0.3, t) * (1 - sstep(b, b + 0.3, t)), top = (txt, a, b, size = 180, y = 250, col = '#ffe9a8') => { const v = sq(a, b); if (v > 0) inkText(txt, W / 2, y, size, col, '#05060f', 'center', v); };
  top('200 PEOPLE', 0.9, 3.2, 170); top('40 YEARS', 5.4, 7.6, 190);
  top('THE CROW', 23.1, 24.6, 190); top('FOOL', 24.95, 25.8, 190);
  top('BARON HALVARD', 28.1, 29.8, 120);
  top('40 YEARS AGO', 56.7, 58.3, 150); top('THE PLAGUE', 58.1, 59.6, 150, 400, '#ff9a8a');
  top('ALONE', 61.25, 62.6, 200, 250, '#fff');
  top('I WAS THERE', 55.55, 56.2, 140, 1300, '#fff');
  top('ALL 200 CAME', 75.7, 77.2, 150);
}
function puppetFor(kind, S, t, extra) { const P = Object.assign({ k: 1, t, light: lightAt(S.pos), hy: 0, tilt: 0 }, S, extra || {}); P.kind = kind; P.expr = Object.assign({}, S.expr || {}); return P; }
function layered(items) { items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); }
function addChar(items, kind, S, t, gateX, fadeW) { // fade characters in/out as they pass a doorway so nobody pops through a wall
  if (!S || S.vis <= 0) return; let v = S.vis; if (gateX !== undefined) v *= gateX > 0 ? sstep(gateX, gateX + fadeW, S.pos[0]) : 1 - sstep(-gateX - fadeW, -gateX, S.pos[0]);
  if (v <= 0.01) return; const P0 = Object.assign({}, S, { vis: v });
  items.push({ d: distTo([S.pos[0], 0.9, S.pos[2]]) - 0.1, f: () => { if (S.sit < 0.5 && !S.floor) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.5 * v); drawPuppet(puppetFor(kind, P0, t)); } });
}
function addHound(items, H) { if (H.vis <= 0) return; items.push({ d: distTo([H.pos[0], 0.4, H.pos[2]]) - 0.1, f: () => { contactShadow(H.pos[0], 0, H.pos[2], 0.8, 0.35, 0.45); drawHound(Object.assign({ light: lightAt(H.pos) }, H)); } }); }
function dust(t, cx, cz, n) { ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = cx + (hsh(i) - 0.5) * 9, y = (hsh(i + 9) * 4 + t * 0.05 * (0.4 + hsh(i + 3))) % 4.2, z = cz + (hsh(i + 5) - 0.5) * 6, sp = proj([x, y, z]); if (!sp) continue; const r = (0.012 + 0.02 * hsh(i + 7)) * CAM.F / sp[2]; ctx.fillStyle = `rgba(255,214,160,${0.08 + 0.18 * hsh(i + 2)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], r, 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; }

function modeAt(t) { if (t < 4.1) return 'dawn'; if (t < 6.0) return 'snow'; if (t < 8.4) return 'rain'; if (t < 25.8) return 'dawn'; if (t < 42) return 'snow'; if (t >= 56.6 && t < 63.6) return 'dusk'; if (t >= 75.4) return 'spring'; return 'dawn'; }
function weatherFX(t, mode) {
  ctx.save();
  if (mode === 'snow') { for (let i = 0; i < 260; i++) { const lay = i % 3, sp = 90 + 110 * lay + 40 * hsh(i), sz = 2 + lay * 2.2 + 1.5 * hsh(i + 3); const x = ((hsh(i * 1.7) * (W + 300) + t * (60 + 40 * lay) + 40 * Math.sin(t * 0.8 + i)) % (W + 300)) - 150, y = (hsh(i * 2.9) * (H + 100) + t * sp) % (H + 100) - 50; ctx.fillStyle = `rgba(250,252,255,${0.35 + 0.18 * lay})`; ctx.beginPath(); ctx.arc(x, y, sz, 0, 7); ctx.fill(); } }
  if (mode === 'rain' || mode === 'dusk') { ctx.strokeStyle = 'rgba(200,214,232,0.30)'; ctx.lineCap = 'round'; for (let i = 0; i < 280; i++) { const lay = i % 3, sp = 1500 + 400 * lay; const x = ((hsh(i * 1.3) * (W + 400) - t * 160) % (W + 400) + W + 400) % (W + 400) - 100, y = (hsh(i * 3.1) * (H + 200) + t * sp) % (H + 200) - 100; ctx.lineWidth = 1.2 + lay * 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14 - 4 * lay, y + 60 + 20 * lay); ctx.stroke(); } }
  if (mode === 'spring') { ctx.fillStyle = 'rgba(255,236,190,0.5)'; for (let i = 0; i < 40; i++) { const x = (hsh(i) * W + t * 20 * (0.5 + hsh(i + 3)) + 30 * Math.sin(t + i)) % W, y = (hsh(i + 8) * H + 40 * Math.sin(t * 0.7 + i * 2)) % H; ctx.beginPath(); ctx.arc(x, y, 2 + 2 * hsh(i + 5), 0, 7); ctx.fill(); } }
  ctx.restore();
}
function dirtFX(t, S, a) {
  const u = (((t - a) / 1.2) % 1 + 1) % 1; if (u < 0.62 || u > 0.98 || S.vis <= 0) return; const p = (u - 0.62) / 0.36, d = [Math.sin(S.phi), Math.cos(S.phi)];
  const o = [S.pos[0] + d[0] * 1.15, 0.5, S.pos[2] + d[1] * 1.15], e = [S.pos[0] + 1.6, 0.2, S.pos[2] - 1.0];
  for (let k = 0; k < 7; k++) { const q = clamp(p - k * 0.035, 0, 1), x = lerp(o[0], e[0], q) + 0.1 * Math.sin(k * 4), z = lerp(o[2], e[2], q), y = lerp(o[1], e[1], q) + 1.1 * 4 * q * (1 - q), pr = proj([x, y, z]); if (!pr) continue; const r = (0.05 + 0.03 * hsh(k)) * CAM.F / pr[2]; ctx.fillStyle = k % 2 ? '#4a301c' : '#5e3e24'; ctx.strokeStyle = 'rgba(10,6,2,0.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(pr[0], pr[1], r, 0, 7); ctx.fill(); ctx.stroke(); }
}
function sceneG(t) {
  const mode = modeAt(t), fb = t >= 56.6 && t < 63.6, bar = t < 25.8 ? 1 : 0;
  drawHillWorld(t, mode, { dug: ss(16.7, 18.3, t), pit2: fb && t > 59.0, coffin: !(fb) && !(t >= 10.3 && t < 25.8 && false), fine: t >= 25.8 && t < 42, plainCoffin: true });
  const items = []; const add = (S, kind, gate) => addChar(items, S.kind || kind, S, t);
  if (t < 10.3) { add(oseiG(t)); funeralCrowd(t, 33, 'mourn', 0).forEach(S => add(S)); }
  else if (t < 16.1) { add(oseiG(t)); if (t < 15.2) items.push({ d: distTo([HUT_X + 3.6, 0.4, -1.15]), f: () => { contactShadow(HUT_X + 3.6, 0, -1.15, 0.6, 0.3, 0.45); drawHound(Object.assign({ light: lightAt([HUT_X + 3.6, 0, -1.15]) }, goat(t))); } }); }
  else if (t < 18.36) { add(oseiG(t)); }
  else if (t < 22.0) { add(oseiG(t)); richCouple(t).forEach(S => add(S)); funeralCrowd(t, 14, 'mourn', 60).forEach(S => add(S)); }
  else if (t < 25.8) { add(oseiG(t)); kids(t).forEach(S => add(S)); }
  else if (t < 42.0) { add(oseiG(t)); add(sonG(t)); mournersBaron(t).forEach(S => add(S)); }
  else if (fb) { add(oseiYoung(t)); }
  else { finalCrowd(t, 28).forEach(S => add(S)); add(sonFinal(t)); }
  layered(items);
  if (t >= 16.5 && t < 18.4) dirtFX(t, oseiG(t), 16.7); if (fb && (t < 58.8 || (t > 59.3 && t < 61))) dirtFX(t, oseiYoung(t), 56.7); if (t >= 77.9 && t < 85) dirtFX(t, sonFinal(t), 78.0);
  weatherFX(t, mode);
  if (fb) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(214,150,80,0.55)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,226,190,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ST.grade = fb ? 'sepia' : mode;
}
function sceneH(t) {
  const door = t < 43.8 ? 0 : t < 63.0 ? ss(43.8, 44.5, t) : t < 68.4 ? 0 : ss(68.5, 69.2, t);
  drawInterior(t, { door, blank: ss(72.0, 72.6, t), bedCover: false });
  const items = []; addChar(items, 'os', oseiLie(t), t); addChar(items, 'os', oseiCarve(t), t); addChar(items, 'so', sonIn(t), t);
  villagersIn(t).forEach(S => addChar(items, S.kind, S, t, IX0 + 0.1, 0.9));
  layered(items); dust(t, CAM.tx, CAM.tz, 70);
  if (door > 0.2) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, 0, W * 0.6, 0); g.addColorStop(0, `rgba(255,214,150,${0.12 * door})`); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ST.grade = 'inside';
}
function renderScene(t) {
  ST.t = t; ST.flick = 0.97 + 0.03 * Math.sin(t * 3); ST.lamp = 1;
  const i = directCamera(t), s = SH[i];
  if (s.set === 'H') sceneH(t); else sceneG(t);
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
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const gr = ctx.createLinearGradient(0, 0, 0, H); const GR = { dawn: ['rgba(90,120,170,0.35)', 'rgba(60,70,90,0.06)', 'rgba(255,150,90,0.38)'], snow: ['rgba(120,150,200,0.40)', 'rgba(110,120,150,0.12)', 'rgba(150,170,210,0.25)'], rain: ['rgba(60,90,130,0.45)', 'rgba(60,70,90,0.12)', 'rgba(120,120,130,0.25)'], sepia: ['rgba(120,80,40,0.3)', 'rgba(90,70,50,0.1)', 'rgba(200,120,60,0.35)'], dusk: ['rgba(90,70,110,0.4)', 'rgba(60,60,80,0.1)', 'rgba(230,130,70,0.35)'], spring: ['rgba(110,170,230,0.28)', 'rgba(255,255,230,0.04)', 'rgba(255,190,100,0.4)'], inside: ['rgba(70,60,50,0.3)', 'rgba(60,50,40,0.06)', 'rgba(255,150,70,0.35)'] }[ST.grade || 'dawn']; gr.addColorStop(0, GR[0]); gr.addColorStop(0.55, GR[1]); gr.addColorStop(1, GR[2]); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.16; ctx.imageSmoothingEnabled = true; ctx.drawImage(blot, 0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.11; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
  ctx.save(); for (let k = 0; k < 7; k++) { const h = hsh(fr * 7.3 + k); if (h > 0.45) continue; ctx.fillStyle = `rgba(255,250,235,${0.25 + 0.4 * hsh(fr + k)})`; ctx.beginPath(); ctx.arc(hsh(fr * 3.1 + k) * W, hsh(fr * 5.7 + k * 2) * H, 0.8 + 2.2 * hsh(k + fr), 0, 7); ctx.fill(); } if (hsh(fr * 1.9) > 0.9) { ctx.strokeStyle = 'rgba(255,250,235,0.18)'; ctx.lineWidth = 1.2; const x = hsh(fr) * W; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (hsh(fr + 2) - 0.5) * 30, H); ctx.stroke(); } ctx.restore();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.26, W / 2, H / 2, H * 0.74); vg.addColorStop(0, 'rgba(4,8,14,0)'); vg.addColorStop(1, 'rgba(4,8,14,0.62)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  let dip = 0; for (const c of CUTS) dip = Math.max(dip, 1 - Math.min(1, Math.abs(t - c) / 0.08));
  const fade = Math.min(sstep(0, 0.7, t), 1 - sstep(DUR - 1.0, DUR, t)); ctx.fillStyle = `rgba(4,7,12,${Math.max(1 - fade, dip)})`; ctx.fillRect(0, 0, W, H);
}

window.renderFrame = fr => { const t = fr / 30; ctx.clearRect(0, 0, W, H); renderScene(t); drawCounters(t); post(t, fr); drawCaption(t); };
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
