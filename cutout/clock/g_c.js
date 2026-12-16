// THE CLOCKMAKER'S LAST CUSTOMER — shot list, scenes, transitions, grade.
'use strict';
const A = 'Anton, Impact, sans-serif';
const SH = [];
const tt = (w, o = 0) => tw(w) + o;
(function () {
  // S(start, from, to, opts): from/to = [tx, ty, tz, yawDeg, r, h, F]; opts.sc = scene; shots start slightly BEFORE the narrated word so the camera is already there
  const S = (a, f, e, o = {}) => SH.push({ a, f, e: e || f, tr: o.tr, k: o.k || 0.8, dis: o.dis, dur: o.dur, sc: o.sc });
  const PAD = [0, 1.2, -1.3];
  // ---- the hook: the watch, the seventeen failures, the last day ----
  S(0.0, [0, 1.2, -1.3, 0, 0.95, 1.25, 4300], [0, 1.2, -1.3, 0, 1.25, 1.25, 4000], { sc: 'macro' });
  S(2.0, [0.0, 1.27, -1.3, 0, 1.2, 1.3, 4600], [0.012, 1.3, -1.3, 0, 0.8, 1.3, 7200], { sc: 'macro' });
  S(T.watchStop + 0.5, [0.0, 1.22, -1.3, 0, 0.9, 1.3, 5000], [0.0, 1.5, -1.3, 0, 3.6, 1.7, 2100], { sc: 'macro' });
  S(T.board - 0.95, [0, 0, 0, 0, 1, 0, 1000], [0, 0.05, 0, 0, 1, 0, 1080], { sc: 'board' });
  S(T.board + 0.9, [0, 0.12, 0, 0, 1, 0, 1080], [0, -0.1, 0, 0, 1, 0, 1500], { sc: 'board' });
  S(T.noneCould - 0.35, [0.1, -0.2, 0, 0, 1, 0, 1400], [0.1, -0.35, 0, 0, 1, 0, 2300], { sc: 'board' });
  S(T.lastClock - 1.2, [-3.0, 1.7, -2.4, 0, 12, 2.0, 1000], [-1.2, 1.8, -2.4, 0, 11, 2.0, 1100], { sc: 'street', tr: null });
  S(T.lastClock + 0.5, [0.1, 3.7, -3.0, 0, 8, 2.5, 1750], [0.1, 3.7, -3.0, 0, 7.2, 2.7, 2000], { sc: 'street' });
  S(T.shut - 0.35, [-0.8, 2.0, -3.0, 0, 6.5, 1.9, 1850], [1.0, 1.5, -3.0, 0, 6.2, 1.6, 1900], { sc: 'street' });
  S(T.owner - 0.2, [-1.0, 1.4, -1.8, -3, 6.5, 1.4, 1650], [1.4, 1.4, -2.2, 0, 5.6, 1.5, 1900], { sc: 'street', tr: 'ruth', k: 0.55 });
  // ---- inside: present ----
  S(14.5, [-2.5, 1.4, 0.2, 68, 5.5, 1.5, 1300], [-2.0, 1.4, -0.4, 62, 5.0, 1.5, 1500], { sc: 'shop' });
  S(T.edmund - 0.3, [1.5, 1.35, -2.5, 28, 4.2, 1.5, 1900], [1.15, 1.45, -2.5, 28, 3.1, 1.5, 2500], { sc: 'shop' });
  S(T.seventy - 0.2, [1.0, 1.42, -2.5, 30, 2.3, 1.5, 3500], [1.05, 1.4, -2.5, 26, 2.0, 1.5, 3800], { sc: 'shop' });
  S(T.hourLeft - 0.7, [0, 2.4, BZ, 0, 5.2, 2.3, 2100], [0, 2.55, BZ, 0, 3.6, 2.5, 3000], { sc: 'shop' });
  S(T.locked - 0.55, [1.1, 1.2, -2.3, 10, 4.4, 1.5, 1900], [0.9, 1.25, -1.6, 0, 4.2, 1.5, 2100], { sc: 'shop', tr: 'edmund', k: 0.5 });
  S(T.woman - 0.35, [-0.85, 1.4, -1.3, 26, 3.5, 1.5, 2700], [-0.85, 1.42, -1.3, 20, 2.9, 1.5, 3200], { sc: 'shop' });
  S(T.said - 0.3, [0.0, 1.35, -1.2, 0, 4.4, 1.55, 2150], [-0.3, 1.3, -1.2, 14, 3.2, 1.5, 2700], { sc: 'shop' });
  S(tw('gave') - 0.2, [-0.45, 1.2, -1.3, 12, 1.9, 1.4, 4300], [-0.3, 1.2, -1.3, 0, 1.5, 1.4, 5200], { sc: 'shop' });
  S(tw('week') - 0.15, [-0.85, 1.42, -1.3, 28, 2.4, 1.5, 3500], [-0.85, 1.42, -1.3, 22, 2.1, 1.5, 3900], { sc: 'shop' });
  S(T.never - 0.2, [0.0, 1.4, -1.3, 8, 3.2, 1.5, 3000], [0.0, 1.38, -1.3, 0, 2.7, 1.5, 3300], { sc: 'shop' });
  S(T.opened - 0.55, [0, 1.22, -1.3, 0, 1.7, 1.4, 4600], [0, 1.22, -1.3, 0, 1.3, 1.4, 6200], { sc: 'shop' });
  S(T.quiet - 0.5, [0.85, 1.45, -1.3, -26, 2.3, 1.5, 3400], [0.85, 1.43, -1.3, -20, 1.9, 1.5, 3900], { sc: 'shop' });
  S(T.inside - 0.25, [0, 1.22, -1.3, 0, 1.25, 1.4, 6400], [0, 1.22, -1.3, 0, 0.95, 1.4, 8200], { sc: 'shop' });
  S(T.hale + 0.2, [0.85, 1.43, -1.3, -24, 2.0, 1.5, 3800], [0.85, 1.43, -1.3, -16, 1.55, 1.5, 5200], { sc: 'shop' });
  // ---- the memory ----
  S(FLASH0 - 0.1, [0, 1.5, -1.5, -40, 8.0, 1.8, 1050], [-0.2, 1.4, -1.4, -26, 5.6, 1.6, 1750], { sc: 'past' });
  S(T.tomN - 0.9, [-0.85, 1.4, -1.3, 28, 3.2, 1.5, 3000], [-0.85, 1.42, -1.3, 22, 2.6, 1.5, 3600], { sc: 'past' });
  S(T.bench - 1.2, [-0.3, 1.2, -1.5, 0, 5.0, 1.6, 1900], [1.5, 1.2, -2.4, 0, 3.8, 1.5, 2100], { sc: 'past' });
  S(tw('He#2') - 0.2, [-0.85, 1.3, -1.3, 20, 3.6, 1.5, 2500], [-0.85, 1.33, -1.3, 14, 3.0, 1.5, 3000], { sc: 'past' });
  S(tw('wanted') - 0.15, [-0.85, 1.4, -1.3, 28, 2.5, 1.5, 3500], [-0.85, 1.42, -1.3, 22, 2.0, 1.5, 4400], { sc: 'past' });
  S(tw('called') - 0.3, [0.85, 1.4, -1.3, -26, 2.8, 1.5, 3300], [0.85, 1.4, -1.3, -20, 2.4, 1.5, 3600], { sc: 'past' });
  S(tw('said,#1') - 0.2, [-0.85, 1.42, -1.3, 30, 2.5, 1.5, 3300], [-0.85, 1.42, -1.3, 24, 2.1, 1.5, 4000], { sc: 'past' });
  S(tw('works') - 0.25, [0.3, 1.35, -2.4, 0, 4.0, 1.5, 2000], [0.3, 1.4, -2.4, 0, 3.0, 1.5, 2600], { sc: 'kitchenDawn' });
  S(tw('until') - 0.15, [0.3, 1.35, -2.4, 0, 3.1, 1.5, 2600], [0.3, 1.38, -2.4, 0, 2.5, 1.5, 3100], { sc: 'kitchenDark' });
  S(tw('will') - 0.35, [-0.85, 1.42, -1.3, 30, 2.3, 1.5, 3800], [-0.85, 1.44, -1.3, 24, 1.8, 1.5, 4800], { sc: 'past' });
  S(T.give - 0.3, [0.0, 1.38, -1.3, 4, 4.2, 1.55, 2300], [0.0, 1.35, -1.3, 0, 3.4, 1.5, 2700], { sc: 'past' });
  S(T.built - 0.6, [0.8, 1.2, -1.9, 0, 4.8, 1.5, 1900], [1.1, 1.2, -2.5, 0, 3.6, 1.5, 2300], { sc: 'past', tr: 'edY', k: 0.45 });
  S(T.built + 0.7, [1.5, 1.1, -2.5, 6, 2.0, 1.3, 4000], [1.6, 1.05, -2.5, 10, 1.6, 1.3, 4600], { sc: 'past' });
  S(T.brake - 0.5, [0, 0, 0, 0, 1, 0, 1000], [0, 0, 0, 0, 1, 0, 1000], { sc: 'gears' });
  S(tw('minute#1') - 1.0, [0.0, 1.3, -0.2, 0, 7.0, 1.2, 1400], [0.0, 1.35, -1.4, 6, 3.6, 1.3, 2300], { sc: 'hospital' });
  // ---- back to the present ----
  S(T.wall - 0.2, [0, 2.2, BZ, 0, 6.0, 2.0, 1500], [0, 2.55, BZ, 0, 3.6, 2.3, 3300], { sc: 'shop' });
  S(T.reached + 1.2, [0, 2.55, BZ, 0, 2.2, 2.4, 6200], [0, 2.55, BZ, 0, 2.0, 2.4, 6800], { sc: 'shop' });
  S(tw('watch#2') - 0.25, [-0.35, 1.25, -1.3, 0, 1.4, 1.3, 5200], [-0.35, 1.25, -1.3, 0, 1.1, 1.3, 7200], { sc: 'shop' });
  S(T.stopped + 0.25, [-0.85, 1.48, -1.3, 28, 2.3, 1.5, 3800], [-0.85, 1.48, -1.3, 22, 1.9, 1.5, 4700], { sc: 'shop' });
  S(tw('minute#2') - 0.5 + 1.2, [-0.5, 1.45, -1.3, 34, 3.8, 1.6, 2600], [-0.7, 1.47, -1.3, 20, 2.8, 1.5, 3300], { sc: 'shop' });
  S(T.desks - 0.55, [0.2, 1.35, -2.5, 0, 4.2, 1.5, 2200], [0.2, 1.4, -2.5, 0, 3.2, 1.5, 2800], { sc: 'office' });
  S(T.kitchens - 0.5, [0.3, 1.35, -2.4, 0, 4.0, 1.5, 2300], [0.3, 1.4, -2.4, 0, 3.0, 1.5, 2900], { sc: 'kitchen' });
  S(T.hospital - 0.45, [0.05, 1.4, -7.0, 0, 5.0, 1.3, 1500], [0.05, 1.45, -1.3, 0, 3.0, 1.4, 2900], { sc: 'hospital2' });
  S(tw('stood') - 0.1, [-0.85, 1.48, -1.3, 28, 2.5, 1.5, 3800], [-0.85, 1.48, -1.3, 20, 2.0, 1.5, 4800], { sc: 'shop' });
  S(tw('thinking') - 0.3, [-0.3, 1.45, -1.0, 32, 4.0, 1.5, 2600], [-0.5, 1.46, -1.1, 20, 3.0, 1.5, 3200], { sc: 'shop' });
  S(T.gift - 1.1, [0.0, 1.4, -1.3, 0, 3.6, 1.55, 2500], [-0.2, 1.4, -1.3, -6, 2.8, 1.5, 3000], { sc: 'shop' });
  S(tw('thought') - 0.15, [-0.5, 1.2, -1.3, 8, 1.5, 1.35, 4700], [-0.55, 1.35, -1.3, 16, 1.8, 1.5, 4000], { sc: 'shop' });
  S(tw('Edmund#3') - 0.35, [0.7, 1.3, -1.3, -22, 2.8, 1.5, 3000], [0.35, 1.2, -1.3, -14, 2.3, 1.4, 3600], { sc: 'shop' });
  S(T.back - 0.5, [0.0, 1.2, -1.3, -10, 2.6, 1.4, 3300], [-0.4, 1.25, -1.3, 8, 2.3, 1.4, 3800], { sc: 'shop' });
  S(T.charge - 0.3, [0.0, 1.35, -1.3, 0, 4.0, 1.5, 2300], [0.0, 1.32, -1.3, 0, 3.4, 1.5, 2700], { sc: 'shop' });
  S(T.turned - 0.3, [-2.6, 1.3, 0.4, 62, 5.5, 1.5, 1700], [-3.2, 1.3, 0.9, 70, 4.2, 1.4, 2100], { sc: 'shop', tr: 'edmund', k: 0.35 });
  S(T.signW - 0.15, [-4.0, 1.3, 1.05, 80, 2.3, 1.3, 4000], [-4.0, 1.28, 1.0, 82, 1.9, 1.3, 4600], { sc: 'shop' });
  S(tw('Some') - 0.15, [0.4, 1.7, -1.5, 56, 9.0, 1.9, 1050], [0.9, 1.9, -1.5, 40, 11.0, 2.4, 1000], { sc: 'shop' });
  S(tw('give#1') - 0.35, [3.5, 1.5, -1.9, 0, 8.0, 1.4, 1300], [3.6, 1.7, -1.9, 0, 11.0, 1.9, 1100], { sc: 'streetEnd' });
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
function shotState(i, t) { const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = 0.5 * u + 0.5 * u * u * (3 - 2 * u); return s.f.map((v, j) => j === 3 ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k)); }
const TRK = { ruth: t => ruthPresent(t), edmund: edmundPresent, edY: edmundMemory };
let FORCE = null;
function charsFor(sc, t) {
  let L = [];
  if (sc === 'shop' || sc === 'street') L = [ruthPresent(t), edmundPresent(t)];
  else if (sc === 'past') L = [edmundMemory(t), tomMemory(t)];
  else if (sc === 'office' || sc === 'kitchen' || sc === 'hospital2') L = [ruthMontage(t)];
  else if (sc === 'kitchenDawn' || sc === 'kitchenDark') L = [ruthKitchenDawn(t)];
  else if (sc === 'hospital') L = [tomHospital(t)];
  return L.filter(S => S && S.vis > 0.5);
}
// keep the subject on the vertical centre line: slide the camera target sideways (never in depth) onto the character(s) in frame
function centreOn(s, st, t) {
  const sc = s.sc || 'shop'; if (!['shop', 'past', 'office', 'kitchen', 'kitchenDawn', 'kitchenDark', 'hospital', 'hospital2'].includes(sc) || st[4] > 6.5 || st[4] < 1.6) return; // wide establishing shots stay as authored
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
function drawCounters(t) {
  const sq = (a, b) => sstep(a, a + 0.3, t) * (1 - sstep(b, b + 0.3, t)), top = (txt, a, b, size = 180, y = 250, col = '#ffe9a8') => { const v = sq(a, b); if (v > 0) inkText(txt, W / 2, y, size, col, '#05060f', 'center', v); };
  top('40 YEARS', 0.3, 1.9, 200, 300); top('3:17', T.watchStop + 0.05, T.watchStop + 1.5, 300, 300, '#ff6a50');
  top('17 CLOCKMAKERS', T.board + 0.2, T.noneCould - 0.2, 130, 300); top('NONE COULD', T.noneCould, T.noneCould + 1.3, 170, 300, '#ffffff');
  top('LAST DAY', T.lastClock + 0.6, T.shut + 0.8, 190, 300);
  top('EDMUND HALE · 78', T.edmund + 0.3, T.hourLeft - 0.4, 120, 300);
  top('1 HOUR LEFT', T.hourLeft, T.hourLeft + 1.6, 160, 300);
  top('RUTH CALDER', T.ruth - 0.1, T.said - 0.2, 150, 300);
  top('FORTY YEARS AGO', FLASH0, FLASH0 + 2.0, 130, 300, '#e8d4b0');
  top('3:17', T.reached + 0.5, T.reached + 2.0, 300, 300, '#ff6a50');
  top('FOR FORTY YEARS', T.stopped + 0.6, T.stopped + 2.2, 120, 300);
}
// ---------------------------------------------------------------- scenes
function puppetFor(kind, S, t, extra) { const P = Object.assign({ k: 1, t, light: lightAt(S.pos), hy: 0, tilt: 0 }, S, extra || {}); P.kind = S.kind || kind; P.expr = Object.assign({}, S.expr || {});
  for (const hk of ['hR', 'hL']) if (P[hk]) { const h = P[hk].slice(); if (h[2] < 0.45 && h[1] < 1.0 && h[1] > 0.5 && !P.prop) { h[0] = (hk === 'hR' ? 1 : -1) * 0.34; h[1] = 0.62; h[2] = 0.08; } const inTorso = h[1] > 0.5 && h[1] < 1.32; if (inTorso && h[2] < 0.42) h[2] = 0.42 + (0.42 - h[2]) * 0; if (inTorso && Math.abs(h[0]) < 0.27) h[0] = Math.sign(h[0] || (hk === "hR" ? 1 : -1)) * 0.27; P[hk] = h; }
  return P; }
function layered(items) { items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); }
function addChar(items, S, t, shadow = true) {
  if (!S || S.vis <= 0.01) return;
  items.push({ d: distTo([S.pos[0], 0.9, S.pos[2]]) - 0.1, f: () => { if (shadow && S.sit < 0.5) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.55 * S.vis); else if (shadow) contactShadow(S.pos[0], 0, S.pos[2], 0.45, 0.4, 0.35 * S.vis); drawPuppet(puppetFor(S.kind, S, t)); } });
}
function sceneKindAt(t) { const i = FORCE === null ? shotIndex(t) : FORCE; return SH[i].sc || 'shop'; }
function doorOpen(t) { return ss(13.2, 13.8, t) * (1 - ss(14.7, 15.4, t)) + ss(86.1, 86.6, t) * (1 - ss(87.4, 88.0, t)); }
function extDoor(t) { return ss(13.0, 13.6, t) * (1 - ss(14.2, 14.9, t)) + ss(88.0, 88.5, t) * (1 - ss(89.0, 89.5, t)); }
function openAmt(t) { // the pocket watch's lid: closed, then opened by Edmund at 'opened the case', closed again at 'closed the case'
  const a = ss(T.opened, T.opened + 0.55, t), b = ss(T.closedCase, T.closedCase + 0.5, t); return t < FLASH0 ? a : t < T.closedCase - 0.5 ? 1 : 1 - b;
}
function watchOpts(t) {
  const wt = watchTime(t), eng = [T.made, T.by, T.edm2, T.hale].map(a => ss(a - 0.05, a + 0.25, t));
  return { pos: [0, 1.2, -1.3], r: 0.085, m: wt.m, s: Math.floor(wt.s), open: openAmt(t), eng };
}
function sceneShop(t, past, macro) {
  CLK.main = past ? 3 * 60 + 5 : shopMinutes(t); CLK.sec = shopSeconds(t);
  const o = { past, door: doorOpen(t), sign: ss(T.signW, T.signW + 0.9, t) };
  const watchShown = macro || (!past && ((t >= T.opened - 0.7 && t < FLASH0) || (t >= T.closedCase - 0.3 && t < T.back - 0.4)));
  if (macro) o.watch = { pos: [0.0, 1.26, -1.3], r: 0.11, m: watchTime(t).m, s: Math.floor(watchTime(t).s), open: 0, eng: [0, 0, 0, 0] };
  else if (watchShown) o.watch = watchOpts(t);
  ST.grade = past ? 'sepia' : macro ? 'macro' : 'shop';
  const watchItem = o.watch; shop(t, o);
  const items = []; const add = S => addChar(items, S, t);
  if (past) { [edmundMemory(t), tomMemory(t)].forEach(add); }
  else { [ruthPresent(t), edmundPresent(t), tomGhost(t)].forEach(add); }
  layered(items);
}
function sceneStreet(t, end) {
  const o = { door: extDoor(t) }; ST.grade = end ? 'sun' : 'rain';
  if (end) { street(t, o); const items = []; addChar(items, ruthEnd(t), t); layered(items); dustMotes(t, 3, 1.5, -1.5, 14); return; }
  street(t, o); const items = []; addChar(items, ruthPresent(t), t); layered(items);
}
function sceneRoom(kind, t) {
  const o = { t317: ss(0, 1, 0) };
  if (kind === 'office') { officeRoom(t, o); const items = []; addChar(items, ruthMontage(t), t); layered(items); ST.grade = 'room'; }
  else if (kind === 'kitchen') { kitchenRoom(t, o); const items = []; addChar(items, ruthMontage(t), t); layered(items); ST.grade = 'room'; }
  else if (kind === 'kitchenDawn' || kind === 'kitchenDark') { kitchenRoom(t, o); if (kind === 'kitchenDark') { LIGHTS.forEach(L => L.k *= 0.45); } const items = []; addChar(items, ruthKitchenDawn(t), t); layered(items); ST.grade = kind === 'kitchenDark' ? 'dark' : 'dawn'; }
  else if (kind === 'hospital' || kind === 'hospital2') { hospitalRoom(t, { t317: 1 }); const items = []; if (kind === 'hospital') addChar(items, tomHospital(t), t); else addChar(items, ruthMontage(t), t); layered(items); ST.grade = kind === 'hospital' ? 'sepia' : 'room'; }
}
// 2-D scenes drawn straight to the canvas: the board of seventeen repair tickets, and the gears of the hidden brake
const SHOPS = ['ASHBY & SONS', 'PELL CLOCKS', 'K. MARLOWE', 'TIDEWELL CO.', 'ROOK & FINCH', 'H. GARROW', 'OAKES WATCH CO.', 'LINDQVIST', 'BARROW & DAUGHTER', 'N. WHITLOCK', 'THE TIME HOUSE', 'PENHALE', 'CORBETT', 'MR. DAW', 'FENWICK', 'A. OSTROW', 'HARTIGAN'];
function sceneBoard(t) {
  const st = shotState(FORCE === null ? shotIndex(t) : FORCE, t), px = st[0], py = st[1], z = st[6] / 1000;
  ctx.fillStyle = '#1a120d'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2 - px * 620 * z, H / 2 + py * 1200 * z); ctx.scale(z, z);
  // wooden wall + cork board
  const wg = ctx.createLinearGradient(0, -1500, 0, 1500); wg.addColorStop(0, '#2a1c12'); wg.addColorStop(1, '#3c2818'); ctx.fillStyle = wg; ctx.fillRect(-1200, -1500, 2400, 3000);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; for (let i = -12; i < 12; i++) { ctx.beginPath(); ctx.moveTo(i * 100, -1500); ctx.lineTo(i * 100 + 6, 1500); ctx.stroke(); }
  ctx.fillStyle = '#4a2e1a'; ctx.fillRect(-520, -820, 1040, 1640); ctx.fillStyle = '#b88a58'; ctx.fillRect(-490, -790, 980, 1580);
  for (let i = 0; i < 700; i++) { ctx.fillStyle = `rgba(${90 + hsh(i) * 80},${60 + hsh(i + 1) * 40},30,${0.25 + 0.3 * hsh(i + 2)})`; ctx.fillRect(-490 + hsh(i * 1.3) * 980, -790 + hsh(i * 2.7) * 1580, 3 + hsh(i) * 6, 3 + hsh(i + 5) * 5); }
  // spot light
  const sg = ctx.createRadialGradient(0, -100, 100, 0, -100, 900); sg.addColorStop(0, 'rgba(255,220,150,0.18)'); sg.addColorStop(1, 'rgba(0,0,0,0.35)'); ctx.fillStyle = sg; ctx.fillRect(-520, -820, 1040, 1640);
  const cols = 3, rows = 6; for (let k = 0; k < 17; k++) {
    const c = k % cols, r = Math.floor(k / cols), x = -320 + c * 320, y = -640 + r * 255, a0 = T.board - 0.1 + k * 0.105, pop = ss(a0, a0 + 0.22, t), rot = (hsh(k * 3) - 0.5) * 0.09;
    if (pop <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = 0.6 + 0.4 * pop + 0.06 * Math.sin(pop * 3.14); ctx.scale(sc, sc); ctx.globalAlpha = pop;
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-135 + 8, -90 + 10, 270, 180); ctx.fillStyle = k % 2 ? '#efe6c8' : '#e8ddb8'; ctx.fillRect(-135, -90, 270, 180); ctx.strokeStyle = '#8a7a58'; ctx.lineWidth = 3; ctx.strokeRect(-125, -80, 250, 160);
    ctx.fillStyle = '#2a2018'; ctx.textAlign = 'center'; ctx.font = '700 26px Georgia, serif'; ctx.fillText(SHOPS[k], 0, -44); ctx.font = '500 17px Georgia, serif'; ctx.fillText('Watch stops at 3:17', 0, -8); ctx.fillText('Cause: unknown', 0, 18); ctx.font = 'italic 15px Georgia, serif'; ctx.fillText('No. ' + (1000 + k * 37), 0, 52);
    const st2 = ss(T.noneCould - 0.1 + k * 0.035, T.noneCould + 0.18 + k * 0.035, t); if (st2 > 0) { ctx.save(); ctx.rotate(-0.22); ctx.globalAlpha = st2; ctx.strokeStyle = '#c4302a'; ctx.fillStyle = '#c4302a'; ctx.lineWidth = 5; const s2 = 1.8 - 0.8 * st2; ctx.scale(s2, s2); ctx.strokeRect(-92, 12, 184, 50); ctx.font = '700 34px Georgia, serif'; ctx.fillText('UNABLE', 0, 49); ctx.restore(); }
    ctx.fillStyle = '#d83a2c'; ctx.beginPath(); ctx.arc(0, -84, 9, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(-3, -87, 3, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.restore(); ST.grade = 'macro';
}
function sceneGears(t) {
  ctx.fillStyle = '#120d08'; ctx.fillRect(0, 0, W, H); const stopAt = T.exactly + 0.5, run = Math.min(t, stopAt), slow = 1 - ss(stopAt - 1.0, stopAt, t);
  const g = ctx.createRadialGradient(W / 2, H * 0.48, 80, W / 2, H * 0.48, 1100); g.addColorStop(0, '#6a4a22'); g.addColorStop(1, '#120d08'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const gear = (cx, cy, R, n, ang, col) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); const tooth = R * 0.14; ctx.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 0.5) / n * 6.2832; ctx.lineTo(Math.cos(a - 0.03) * R, Math.sin(a - 0.03) * R); ctx.lineTo(Math.cos(a + 0.01) * (R + tooth), Math.sin(a + 0.01) * (R + tooth)); ctx.lineTo(Math.cos(b - 0.05) * (R + tooth), Math.sin(b - 0.05) * (R + tooth)); ctx.lineTo(Math.cos(b) * R, Math.sin(b) * R); } ctx.closePath(); const gg = ctx.createRadialGradient(-R * 0.3, -R * 0.3, R * 0.1, 0, 0, R * 1.2); gg.addColorStop(0, col[0]); gg.addColorStop(1, col[1]); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.65)'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = 'rgba(8,5,2,0.85)'; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.2832; ctx.beginPath(); ctx.arc(Math.cos(a) * R * 0.52, Math.sin(a) * R * 0.52, R * 0.17, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.arc(0, 0, R * 0.2, 0, 7); ctx.fillStyle = '#e8d08a'; ctx.fill(); ctx.stroke(); ctx.restore(); };
  const cols = [['#f1d98a', '#9a7428'], ['#d8b45a', '#7a5a1c'], ['#e6c870', '#8a6622']], sp = 1.6 * (0.15 + 0.85 * slow);
  const rot = run * sp * 0.9; const wob = (1 - slow) * 0;
  gear(380, 760, 300, 24, rot, cols[0]); gear(860, 520, 210, 17, -rot * 24 / 17 + 0.2, cols[1]); gear(300, 1280, 190, 15, -rot * 24 / 15 + 0.1, cols[2]); gear(790, 1300, 340, 27, rot * 24 / 27 * 0.8, cols[1]); gear(560, 1010, 130, 10, -rot * 2.0, cols[0]); gear(900, 900, 90, 8, rot * 3, cols[2]);
  // jewels
  for (const [x, y] of [[380, 760], [860, 520], [300, 1280], [790, 1300]]) { ctx.fillStyle = '#d02a4a'; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(x - 6, y - 7, 6, 0, 7); ctx.fill(); }
  // the hidden brake: a thin steel lever that swings in from the right and catches the big gear
  const s = ss(T.brake - 0.1, T.brake + 0.6, t), ca = ss(stopAt - 0.7, stopAt, t); const lx = lerp(1180, 900, s) + (ca ? 0 : 0), ly = 1000 + 150 * (1 - s);
  ctx.save(); ctx.translate(lx, ly); ctx.rotate(lerp(0.5, -0.25, s) + 0.06 * Math.sin(t * 20) * (1 - ca) * s); const lg = ctx.createLinearGradient(0, -14, 0, 14); lg.addColorStop(0, '#e4e8f0'); lg.addColorStop(1, '#6a7080'); ctx.fillStyle = lg; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-460, -10); ctx.lineTo(0, -16); ctx.lineTo(34, 0); ctx.lineTo(0, 16); ctx.lineTo(-460, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  // 3:17 minute dial in the corner
  const wd = ss(tw('exactly#1'), tw('exactly#1') + 0.5, t); if (wd > 0) { ctx.save(); ctx.globalAlpha = wd; ctx.translate(W / 2, 330); ctx.scale(2.2, 2.2); ctx.translate(-50, -50); faceFn({ m: 3 * 60 + 17, s: 0, frame: [200, 166, 70], face: [250, 246, 232], num: 'roman', t })(1.0); ctx.restore(); }
  if (ca > 0.5) { const fl = ss(stopAt - 0.1, stopAt, t) * (1 - ss(stopAt, stopAt + 0.5, t)); ctx.fillStyle = `rgba(255,236,170,${0.3 * fl})`; ctx.fillRect(0, 0, W, H); }
  ST.grade = 'macro';
}
function renderScene(t) {
  ST.t = t; ST.flick = 0.97 + 0.03 * Math.sin(t * 3); ST.lamp = 1; const sc = sceneKindAt(t); directCamera(t);
  if (sc === 'board') return sceneBoard(t); if (sc === 'gears') return sceneGears(t);
  if (sc === 'macro') sceneShop(t, false, true); else if (sc === 'past') sceneShop(t, true, false); else if (sc === 'shop') sceneShop(t, false, false);
  else if (sc === 'street') { sceneStreet(t, false); } else if (sc === 'streetEnd') sceneStreet(t, true); else sceneRoom(sc, t);
  const grade = ST.grade; if (grade === 'rain' || sc === 'street') rain(t, 1); else if (sc === 'shop' || sc === 'macro') { /* rain only on the window */ }
}
// ---------------------------------------------------------------- captions + grade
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
const GR = { shop: ['rgba(255,170,90,0.28)', 'rgba(60,50,40,0.04)', 'rgba(255,140,70,0.26)'], macro: ['rgba(255,190,110,0.22)', 'rgba(50,40,30,0.04)', 'rgba(255,150,80,0.22)'], rain: ['rgba(110,130,170,0.34)', 'rgba(70,80,100,0.06)', 'rgba(230,170,110,0.18)'], sun: ['rgba(255,220,160,0.3)', 'rgba(255,240,200,0.06)', 'rgba(255,180,100,0.3)'], sepia: ['rgba(190,140,80,0.5)', 'rgba(150,110,70,0.2)', 'rgba(160,110,60,0.42)'], room: ['rgba(230,200,150,0.22)', 'rgba(60,60,60,0.04)', 'rgba(255,160,90,0.18)'], dawn: ['rgba(255,170,100,0.42)', 'rgba(255,190,130,0.1)', 'rgba(255,130,70,0.3)'], dark: ['rgba(30,50,110,0.6)', 'rgba(20,30,70,0.2)', 'rgba(30,40,90,0.4)'] };
function post(t, fr) {
  bctx.clearRect(0, 0, 216, 384); bctx.drawImage(cv, 0, 0, 216, 384); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.28; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  const gs = GR[ST.grade] || GR.shop; ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, gs[0]); gr.addColorStop(0.5, gs[1]); gr.addColorStop(1, gs[2]); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  { const dk = { shop: 0.34, macro: 0.3, room: 0.28, rain: 0.22, dawn: 0.2 }[ST.grade] || 0; if (dk) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(' + (255 - dk * 255 * 0.8 | 0) + ',' + (255 - dk * 255 * 0.9 | 0) + ',' + (255 - dk * 255 * 0.7 | 0) + ')'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  if (ST.grade === 'sepia') { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(176,128,72,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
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
