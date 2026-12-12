// THE NIGHT SHIFT, 2.5D cutout version. Painted depth layers, fake 3D turns on the buildings (quad-mapped faces), slim puppets.
// SCALE BOOK. Exterior wide: 1 m = 40 px (tower 26 m = 1040 px wide, 24 floors of 3.6 m = 3456 px tall; hospital 8 floors).
// Street level: 1 m = 130 px, person s=.274 (Hp 227 = 1.75 m), door 2.4 m = 312 px.
// Interiors (side cutaways): 1 m = 294 px, person s=.62; desk 0.75 m = 220 px; ceiling 3 m = 882 px.
// Stairwell cutaway: 1 m = 230 px, person s=.48 (Hp 398); flight rise 1.6 m = 368 px; step 17 cm.
'use strict';
Object.assign(OUTFITS, {
  nsDana: Object.assign({}, OUTFITS.skKeeper, { coat: ['#2b3f66', '#141f38'], cap: ['#1c2a44', '#0c1424'], hair: ['#2a1a14', '#120a06'], skin: ['#d9a07a', '#a8694c'], scarf: null, woman: true, long: true, ponytail: true }),
  nsRosa: Object.assign({}, OUTFITS.pxB, { coat: ['#2f8f8c', '#154a48'], cap: null, bare: true, hair: ['#1a1210', '#0a0806'], skin: ['#b07a58', '#7a4a32'], scarf: ['#d9a42c', '#6a4a08'], woman: true, long: true }),
  nsBoy: Object.assign({}, OUTFITS.pxB, { coat: ['#8ec5ff', '#4a7ab0'], cap: null, bare: true, hair: ['#5a3a24', '#2a1a10'], skin: ['#e6b896', '#b8795e'], scarf: null })
});
const NS_GLASS = ['#1a2c52', '#0c1630'], NS_LIT = '#ffd27a', NS_WIN = '#0b1430';
const HEART_NS = ['0110000110', '1111001111', '1111111111', '1111111111', '0111111110', '0011111100', '0001111000', '0000110000'];
const nsHeartLit = (f, k, p) => { const r = f - 8; return r >= 0 && r < 8 && HEART_NS[r][k] === '1' && p * 9 > (7 - r); };
// bilinear face: corners TL TR BR BL; P(u,v)
function nsFace(TL, TR, BR, BL) { return (u, v) => { const tx = lerp(TL[0], TR[0], u), ty = lerp(TL[1], TR[1], u), bx = lerp(BL[0], BR[0], u), by = lerp(BL[1], BR[1], u); return [lerp(tx, bx, v), lerp(ty, by, v)]; }; }
const nsQuad = (P, u0, v0, u1, v1) => poly([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)]);
// facade: glass body + window grid. lit(f,k) -> true | rgb string | falsy. f counts from the bottom
function nsFacade(c, P, nf, nc, lit, o = {}) {
  const body = nsQuad(P, 0, 0, 1, 1); c.save(); c.fillStyle = o.body || '#14213f'; c.fill(body); c.strokeStyle = '#05070f'; c.lineWidth = 8; c.stroke(body); c.restore();
  const wu = .62, wv = .66;
  for (let f = 0; f < nf; f++) for (let k = 0; k < nc; k++) {
    const u0 = (k + (1 - wu) / 2) / nc, u1 = (k + (1 + wu) / 2) / nc, v1 = 1 - (f + (1 - wv) / 2) / nf, v0 = 1 - (f + (1 + wv) / 2) / nf, L = lit(f, k), q = nsQuad(P, u0, v0 > v1 ? v1 : v0, u1, v0 > v1 ? v0 : v1);
    c.fillStyle = L ? (L === true ? NS_LIT : L) : (o.dark || NS_WIN); c.fill(q);
    if (!L) { c.globalAlpha = .22; c.fillStyle = '#4a6aa8'; const top = nsQuad(P, u0, Math.min(v0, v1), u1, Math.min(v0, v1) + (Math.abs(v1 - v0)) * .35); c.fill(top); c.globalAlpha = 1; }
  }
  c.save(); c.strokeStyle = 'rgba(2,4,10,.55)'; c.lineWidth = 3; for (let k = 1; k < nc; k++) { const a = P(k / nc, 0), b = P(k / nc, 1); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } c.restore();
}
// the tower: yaw (rad) turns it; at yaw 0 only the front face shows
function nsTower(c, cx, base, yaw, o = {}) {
  const W = 1040, Hh = 3456, ca = Math.cos(yaw), sa = Math.sin(yaw), wf = W * Math.abs(ca), ws = W * Math.abs(sa), tot = wf + ws, e = .06 * Math.abs(sa), x0 = cx - tot / 2, dir = yaw >= 0 ? 1 : -1;
  const heartP = o.heartP === undefined ? 1 : o.heartP, stray = (f, k, s) => hash(f * 13 + k * 7 + s) > .93 ? '#5a7aa8' : null;
  const front = dir > 0 ? nsFace([x0, base - Hh * (1 - e * .6)], [x0 + wf, base - Hh * (1 + e)], [x0 + wf, base + Hh * e * .02], [x0, base]) : nsFace([x0 + ws, base - Hh * (1 + e)], [x0 + tot, base - Hh * (1 - e * .6)], [x0 + tot, base], [x0 + ws, base + Hh * e * .02]);
  const side = dir > 0 ? nsFace([x0 + wf, base - Hh * (1 + e)], [x0 + tot, base - Hh * (1 - e * .6)], [x0 + tot, base], [x0 + wf, base + Hh * e * .02]) : nsFace([x0, base - Hh * (1 - e * .6)], [x0 + ws, base - Hh * (1 + e)], [x0 + ws, base + Hh * e * .02], [x0, base]);
  if (ws > 6) nsFacade(c, side, 24, 10, (f, k) => stray(f, k, 4), { body: '#0f1a34', dark: '#09102a' });
  nsFacade(c, front, 24, 10, (f, k) => nsHeartLit(f, k, heartP) ? true : (o.stray ? stray(f, k, 1) : null));
  // crown, lobby glow, antenna
  const tl = dir > 0 ? front(0, 0) : front(1, 0), tr = dir > 0 ? front(1, 0) : front(0, 0);
  c.save(); fill(c, poly([[tl[0] - 10, tl[1]], [tr[0] + 10, tr[1] - 8], [tr[0] + 10, tr[1] - 34], [tl[0] - 10, tl[1] - 26]]), '#1c2644'); line(c, [[(tl[0] + tr[0]) / 2, Math.min(tl[1], tr[1]) - 30], [(tl[0] + tr[0]) / 2, Math.min(tl[1], tr[1]) - 260]], '#0a0e1a', 8, 1, false); c.restore();
  if (Math.sin((o.t || 0) * 2.2) > 0) glow(c, (tl[0] + tr[0]) / 2, Math.min(tl[1], tr[1]) - 262, 60, '255,50,50', .9);
  const lob = nsQuad(front, .35, .955, .65, 1); c.fillStyle = '#ffe2a0'; c.fill(lob);
  if (heartP > .05) { const hc = front(.5, .5); glow(c, hc[0], hc[1], 700 * Math.min(1, heartP * 1.4), '255,170,90', .35); }
  return front;
}
function nsHospital(c, x, base, o = {}) {
  const W = 800, Hh = 8 * 3.4 * 40 + 20, x0 = x - W / 2, P = nsFace([x0, base - Hh], [x0 + W, base - Hh], [x0 + W, base], [x0, base]), t = o.t || 0;
  nsFacade(c, P, 8, 8, (f, k) => (f === 4 && k === 4) ? (o.win ? '#ffeab0' : '#1a2440') : (hash(f * 7 + k) > .8 ? '#7a9ac8' : null), { body: '#2a3450', dark: '#16203c' });
  cel(c, poly([[x0 - 20, base - Hh], [x0 + W + 20, base - Hh], [x0 + W + 20, base - Hh - 40], [x0 - 20, base - Hh - 40]]), { base: '#3a4560', shade: '#1a2036', light: [-.5, -.8], depth: 8, lw: 5 });
  const sx = x, sy = base - Hh - 130; fill(c, box(sx - 24, sy, 48, 130), '#e0e4ee'); fill(c, box(sx - 8, sy + 30, 16, 70), '#d03030'); fill(c, box(sx - 25, sy + 55, 50, 16), '#d03030'); glow(c, sx, sy + 65, 140, '255,60,60', .4);
  if (o.win) { const w = P(.5 + .5 / 8, 1 - 4.5 / 8); glow(c, w[0], w[1], 190 * o.win, '255,225,160', .75 * o.win); }
  return P;
}
function nsSkyNight(c, t, glowY = 1500) {
  c.fillStyle = vgrad(c, -1800, glowY, [[0, '#03051a'], [.55, '#0e1236'], [.85, '#3a2a58'], [1, '#c8603c']]); c.fillRect(-2500, -2000, 6400, glowY + 2600);
  for (let i = 0; i < 180; i++) fill(c, circle(-2000 + hash(i) * 4800, -1700 + hash(i + 3) * 2800, .8 + hash(i + 7) * 1.8), '#fff', (.25 + .6 * hash(i + 2)) * (.7 + .3 * Math.sin(t * 2 + i)));
  fill(c, circle(1250, -300, 110), '#f4f0dc'); glow(c, 1250, -300, 700, '170,190,255', .38);
}
function nsSkyline(c, x0, x1, base, seed, hmin, hmax, tone, litP, t) {
  for (let x = x0, i = 0; x < x1; i++) { const w = 70 + hash(seed + i) * 150, h = hmin + hash(seed + i + 9) * (hmax - hmin); fill(c, box(x, base - h, w, h + 6), tone); for (let r = 0; r < h / 34; r++) for (let k = 0; k < w / 26; k++) if (hash(seed * 31 + i * 17 + r * 5 + k) < litP) fill(c, box(x + 8 + k * 26, base - h + 12 + r * 34, 12, 14), '#ffd27a', .85); x += w + 10 + hash(seed + i + 4) * 30; }
}
function nsGroundStreet(c, y, t) {
  c.fillStyle = vgrad(c, y, y + 600, [[0, '#2c3350'], [1, '#12162a']]); c.fillRect(-2500, y, 6400, 900);
  for (let x = -2400; x < 3800; x += 160) fill(c, box(x, y + 210, 90, 10), '#a8a890', .8);
  fill(c, box(-2500, y - 6, 6400, 10), '#0a0c18');
}
function nsLamp(c, x, base, s, lit = 1) { cel(c, box(x - 5 * s, base - 260 * s, 10 * s, 262 * s), { base: '#30343f', shade: '#14161c', light: [-.5, -.8], depth: 4, lw: 3 }); cel(c, box(x - 8 * s, base - 270 * s, 80 * s, 12 * s, 3), { base: '#30343f', shade: '#14161c', light: [-.5, -.8], depth: 3, lw: 3 }); fill(c, box(x + 40 * s, base - 258 * s, 28 * s, 8 * s), lit ? '#ffeab0' : '#444'); if (lit) { glow(c, x + 54 * s, base - 250 * s, 260 * s, '255,215,140', .55); fill(c, poly([[x + 40 * s, base - 252 * s], [x + 68 * s, base - 252 * s], [x + 150 * s, base], [x - 40 * s, base]]), 'rgba(255,225,160,.08)'); } }
function nsCar(c, x, base, col, s = 1) { cel(c, box(x, base - 56 * s, 230 * s, 40 * s, 14 * s), { base: col, shade: '#0a0c14', light: [-.5, -.8], depth: 8, lw: 4 }); cel(c, poly([[x + 50 * s, base - 56 * s], [x + 80 * s, base - 92 * s], [x + 170 * s, base - 92 * s], [x + 198 * s, base - 56 * s]]), { base: '#1a2638', shade: '#0a1018', light: [-.5, -.8], depth: 6, lw: 4 }); for (const wx of [50, 180]) { fill(c, circle(x + wx * s, base - 14 * s, 24 * s), '#0a0a0e'); fill(c, circle(x + wx * s, base - 14 * s, 11 * s), '#6a6e7a'); } fill(c, box(x + 222 * s, base - 46 * s, 10 * s, 12 * s), '#ffe2a0'); glow(c, x + 232 * s, base - 40 * s, 60 * s, '255,225,160', .5); }
