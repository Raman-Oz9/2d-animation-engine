// DOODLE characters: front-facing marker doodles. Big round head, bean body, noodle limbs with mitten hands,
// fat wobbly black outline that re-boils 8 times a second, flat fill slightly off-register, expressive faces.
'use strict';
const DD_INK = '#1a1a1e';
const ddQ = () => Math.floor((typeof FILM_T === 'number' ? FILM_T : 0) * 8);
const ddT = () => (typeof FILM_T === 'number' ? FILM_T : 0);
const ddJ = (k, a = 2) => 1.5 * (hash(ddQ() * 17.3 + k * 5.1) - .5) * 2 * a; // boil jitter
// wobbly closed blob (ellipse with radial noise that boils)
function ddBlob(cx, cy, rx, ry, seed = 0, wob = .03, n = 16) {
  const pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = 1 + (hash(i * 3.7 + seed) - .5) * wob * 2 + ddJ(i + seed, wob * .9); pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); }
  return smooth(pts, true);
}
// a doodled path through points (each point jittered), open or closed
function ddPath(pts, closed = false, seed = 0, a = 1.6) { return smooth(pts.map((p, i) => [p[0] + ddJ(i * 2 + seed, a), p[1] + ddJ(i * 2 + 1 + seed, a), p[2]]), closed); }
// ink + flat colour, colour sits a few px off the line like a hand-coloured doodle
function ddInk(c, path, col, lw = 9, off = 3) {
  lw *= 1.28;
  if (col) { c.save(); c.fillStyle = col; c.translate(off, off * .6); c.fill(path); c.restore(); }
  c.save(); c.strokeStyle = DD_INK; c.lineJoin = 'round'; c.lineCap = 'round'; c.lineWidth = lw; c.stroke(path); c.lineWidth = lw * .5; c.translate(ddJ(41, 1.4), ddJ(42, 1.4)); c.globalAlpha = .85; c.stroke(path); c.restore();
}
function ddLine(c, pts, w = 8, col = DD_INK, seed = 0) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(pts.length > 2 ? ddPath(pts, false, seed, 1.2) : poly(pts.map((p, i) => [p[0] + ddJ(i + seed, 1.2), p[1] + ddJ(i + seed + 9, 1.2)]), false)); c.restore(); }
function ddTube(c, pts, w, col, seed = 0) { const p = ddPath(pts, false, seed, 1.4); c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = DD_INK; c.lineWidth = w + 15; c.stroke(p); c.strokeStyle = col; c.lineWidth = w; c.stroke(p); c.restore(); }
function ddIK(ax, ay, tx, ty, l1, l2, pick) {
  const dx = tx - ax, dy = ty - ay, d = Math.hypot(dx, dy), m = Math.min(d, l1 + l2 - .5), a = Math.atan2(dy, dx), ang = Math.acos(clamp((l1 * l1 + m * m - l2 * l2) / (2 * l1 * m), -1, 1));
  const A = [ax + Math.cos(a + ang) * l1, ay + Math.sin(a + ang) * l1], B = [ax + Math.cos(a - ang) * l1, ay + Math.sin(a - ang) * l1];
  return { e: pick(A, B), h: [ax + Math.cos(a) * m, ay + Math.sin(a) * m] };
}
const DD_EMO = {
  neutral: { eo: 1, lid: 0, br: 0, by: 0, pup: 1, mo: 'line', ma: .4, blush: 0, tear: 0, sweat: 0, arc: 0, lx: 0, ly: 0 },
  happy: { eo: .95, br: -.12, by: -6, mo: 'smile', ma: .9, blush: .5 },
  joy: { eo: .9, br: -.25, by: -12, mo: 'grin', ma: 1, blush: .9, arc: 1 },
  sad: { eo: .85, lid: -.55, br: -.5, by: -2, mo: 'frown', ma: .8, pup: .9, ly: .5 },
  cry: { eo: .5, lid: -.45, br: -.6, by: 0, mo: 'wail', ma: 1, tear: 1, pup: .85, ly: .4, blush: .4 },
  angry: { eo: .85, lid: .65, br: .6, by: 4, mo: 'grit', ma: 1, blush: .5 },
  shock: { eo: 1.4, pup: .42, br: -.3, by: -18, mo: 'o', ma: 1 },
  surprise: { eo: 1.25, pup: .6, br: -.25, by: -14, mo: 'o', ma: .7 },
  fear: { eo: 1.3, pup: .5, br: -.6, by: -12, mo: 'wavy', ma: 1, sweat: 1, ly: -.2 },
  determined: { eo: .85, lid: .3, br: .32, by: 2, mo: 'smirk', ma: .8 },
  strain: { eo: .55, lid: .35, br: .45, by: 2, mo: 'grit', ma: 1, blush: 1, sweat: 1 },
  relief: { eo: .4, br: -.2, by: -4, mo: 'smile', ma: .9, blush: .35, arc: -1 },
  awe: { eo: 1.2, pup: .85, br: -.3, by: -14, mo: 'o', ma: .5, blush: .3 }
};
function ddEmo(a, b, u) { const A = Object.assign({}, DD_EMO.neutral, DD_EMO[a] || {}), B = Object.assign({}, DD_EMO.neutral, DD_EMO[b || a] || {}); const o = {}; for (const k in A) o[k] = typeof A[k] === 'number' ? lerp(A[k], B[k], u || 0) : ((u || 0) > .5 ? B[k] : A[k]); return o; }
function ddFace(c, E, O, t, look, talk) {
  const bl = (t % 3.6) > 3.48 ? .08 : 1, eo = E.eo * bl, skin = O.skin;
  for (const sx of [-1, 1]) {
    const ex = sx * 44 + look * 10, ey = -6;
    // brow
    c.save(); c.translate(sx * 44 + look * 6, ey - 44 + E.by); c.rotate(-sx * E.br); ddLine(c, [[-24, 0], [24, 0]], 10, O.brow || DD_INK, 3 + sx); c.restore();
    // eye
    if (E.arc > 0.5) { c.save(); c.strokeStyle = DD_INK; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.arc(ex, ey + 8, 20, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.restore(); }
    else if (E.arc < -.5 || eo < .2) { c.save(); c.strokeStyle = DD_INK; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(ex, ey - 4, 20, Math.PI * .12, Math.PI * .88); c.stroke(); c.restore(); }
    else {
      c.save(); const rx = 22, ry = 25 * Math.min(1.25, eo); ddInk(c, ddBlob(ex, ey, rx, ry, 5 + sx, .02, 10), '#fffdf6', 6, 1.5);
      const pr = 10 * E.pup, px = ex + (E.lx + look * .4) * 8, py = ey + E.ly * 9; fill(c, circle(px, py, pr), DD_INK); fill(c, circle(px - pr * .35, py - pr * .4, pr * .3), '#fff');
      if (E.lid) { c.beginPath(); c.ellipse(ex, ey, rx + 2, ry + 2, 0, 0, TAU); c.clip(); const a = E.lid * sx * -1, k = Math.abs(E.lid); c.fillStyle = skin; c.beginPath(); c.moveTo(ex - 40, ey - ry - 12); c.lineTo(ex + 40, ey - ry - 12); c.lineTo(ex + 40, ey - ry + 16 * k + 20 * a); c.lineTo(ex - 40, ey - ry + 16 * k - 20 * a); c.fill(); c.strokeStyle = DD_INK; c.lineWidth = 6; c.beginPath(); c.moveTo(ex - 40, ey - ry + 16 * k - 20 * a); c.lineTo(ex + 40, ey - ry + 16 * k + 20 * a); c.stroke(); }
      c.restore();
    }
    if (E.blush > .05) fill(c, ddBlob(sx * 70 + look * 8, 38, 24, 15, 9 + sx, .06, 8), O.blushCol || '#f08a7a', .55 * Math.min(1, E.blush));
    if (E.tear > .05) for (let k = 0; k < 2; k++) { const u = (ddT() * .9 + k * .5 + (sx > 0 ? .25 : 0)) % 1; const tx = ex + sx * (16 + u * 8), ty = ey + 24 + u * 70; c.save(); c.globalAlpha = Math.sin(Math.min(1, u * 1.15) * Math.PI * .5 + .4) * E.tear; ddInk(c, ddBlob(tx, ty, 8, 12, k, .04, 8), '#9fdcff', 4, 0); c.restore(); }
  }
  if (E.sweat > .05) { const u = (ddT() * .7) % 1; c.save(); c.translate(98 + look * 4, -62 + u * 30); c.globalAlpha = E.sweat * (1 - u * .6); ddInk(c, smooth([[0, -16, 1], [10, 4], [0, 14], [-10, 4]]), '#9fdcff', 5, 0); c.restore(); }
  // nose
  ddLine(c, [[look * 10 - 4, 12], [look * 10 + 8, 26], [look * 10 - 4, 30]], 6, DD_INK, 11);
  // mouth
  c.save(); c.translate(look * 8, 62); const ma = E.ma, tk = talk || 0, w = 34 + ma * 8;
  const mk = E.mo;
  if (mk === 'line') ddLine(c, [[-w * .8, 0], [0, 3], [w * .8, 0]], 8, DD_INK, 20);
  else if (mk === 'smile') ddLine(c, [[-w, -4], [-w * .4, 12 * ma + 2], [w * .4, 12 * ma + 2], [w, -4]], 8, DD_INK, 21);
  else if (mk === 'smirk') ddLine(c, [[-w * .8, 4], [0, 6], [w * .9, -8]], 8, DD_INK, 22);
  else if (mk === 'frown') ddLine(c, [[-w * .8, 14], [-w * .3, 2], [w * .3, 2], [w * .8, 14]], 8, DD_INK, 23);
  else if (mk === 'grin') { const op = 20 + tk * 8; ddInk(c, smooth([[-w, -6, 1], [w, -6, 1], [w * .6, op], [0, op + 14], [-w * .6, op]]), '#7a1f22', 7, 0); c.save(); c.clip(smooth([[-w, -6, 1], [w, -6, 1], [w * .6, op], [0, op + 14], [-w * .6, op]])); fill(c, box(-w, -6, w * 2, 15), '#fffdf6'); fill(c, oval(0, op + 12, 16, 9), '#e06a70'); c.restore(); }
  else if (mk === 'o') { const r = 14 + ma * 8; ddInk(c, ddBlob(0, 8, r * .85, r * 1.15, 3, .05, 10), '#4a1418', 7, 0); }
  else if (mk === 'wail') { const op = 24 + Math.sin(ddT() * 12) * 4; ddInk(c, smooth([[-w, 0, 1], [w, 0, 1], [w * .7, op], [0, op + 10], [-w * .7, op]]), '#4a1418', 7, 0); fill(c, oval(0, op - 2, 14, 7), '#e06a70'); }
  else if (mk === 'grit') { ddInk(c, box(-w * .9, -6, w * 1.8, 26, 8), '#fffdf6', 7, 0); for (let k = -3; k <= 3; k++) line(c, [[k * w * .27, -6], [k * w * .27, 20]], DD_INK, 3, 1, false); line(c, [[-w * .9, 7], [w * .9, 7]], DD_INK, 3, 1, false); }
  else if (mk === 'wavy') { const pts = []; for (let k = 0; k <= 6; k++) pts.push([-w + k * w / 3, 6 + Math.sin(k * 2.1 + ddT() * 16) * 6]); ddLine(c, pts, 8, DD_INK, 24); }
  c.restore();
}
function ddHead(c, E, O, t, look, talk) {
  const skin = O.skin;
  for (const sx of [-1, 1]) ddInk(c, ddBlob(sx * 112, 10, 20, 26, 4 + sx, .05, 8), skin, 7, 2);
  const hp = ddBlob(0, 0, 118, 112, 1, .018, 18);
  if (O.hat === 'top') { /* drawn after hair */ }
  ddInk(c, hp, skin, 9, 3);
  // hair, clipped to head
  if (O.hair) { c.save(); c.clip(hp); c.fillStyle = O.hair; if (O.hairStyle === 'curl') { for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(-100 + k * 25, -86 + Math.sin(k * 2) * 10, 30, 0, TAU); c.fill(); } c.beginPath(); c.ellipse(0, -110, 118, 50, 0, 0, TAU); c.fill(); } else { c.beginPath(); c.ellipse(0, -122, 130, 62 + (O.hairLow || 0), 0, 0, TAU); c.fill(); } c.restore(); ddInk(c, hp, null, 9, 0); }
  if (O.beard) { c.save(); c.clip(hp); c.fillStyle = O.beard; c.beginPath(); c.ellipse(0, 98, 124, 72, 0, 0, TAU); c.fill(); c.restore(); ddInk(c, hp, null, 9, 0); }
  ddFace(c, E, O, t, look, talk);
  if (O.stache) { const s2 = [[-10, 40], [-46, 52], [-62, 40]], s3 = [[10, 40], [46, 52], [62, 40]]; for (const s of [s2, s3]) ddInk(c, smooth([[s[0][0], 36], [s[1][0], 44], [s[2][0], 56], [s[1][0], 62], [s[0][0], 50]]), O.stache, 6, 0); }
  if (O.hat === 'cap') { const hat = smooth([[-120, -40, 1], [-114, -86], [-60, -128], [20, -134], [96, -108], [122, -50, 1], [60, -64], [-40, -62]]); ddInk(c, hat, O.hatCol, 9, 3); ddInk(c, smooth([[96, -64, 1], [150, -60], [160, -44], [100, -48, 1]]), O.hatCol2 || O.hatCol, 7, 2); }
  if (O.hat === 'top') { ddInk(c, ddBlob(0, -92, 146, 22, 2, .02, 14), O.hatCol, 9, 3); ddInk(c, smooth([[-84, -92, 1], [-90, -250, 1], [90, -250, 1], [84, -92, 1]]), O.hatCol, 9, 3); fill(c, box(-86, -130, 172, 22), O.hatBand || '#7a2a2a'); ddInk(c, ddBlob(0, -250, 90, 14, 3, .03, 12), O.hatCol, 7, 0); }
}
// pose -> draws the whole character. returns world positions of hands/head for props.
function ddChar(c, x, y, s, P, O) {
  const f = P.face || 1, t = ddT(), E = P.E || DD_EMO.neutral, hipY = (P.hipY === undefined ? -175 : P.hipY) + (P.bob || 0), lean = P.lean || 0;
  const rot = (u, v, a) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)];
  const hip = [0, hipY], shl = rot(-52, -118, lean), shr = rot(52, -118, lean), shc = rot(0, -125, lean);
  const sL = [hip[0] + shl[0], hip[1] + shl[1]], sR = [hip[0] + shr[0], hip[1] + shr[1]];
  const hd = rot(0, -128 + (P.nod || 0), lean + (P.tilt || 0)), headC = [hip[0] + shc[0] + hd[0] + (P.hx || 0), hip[1] + shc[1] + hd[1] + (P.hy || 0)];
  const hands = P.hands || [[38, -125], [-38, -125]], feet = P.feet || [[26, 0], [-26, 0]];
  const outW = {}; c.save(); c.translate(x, y); c.scale(f * s, s);
  const fwd = (A, B) => A[0] > B[0] ? A : B, down = (A, B) => A[1] > B[1] ? A : B;
  // shadow scribble
  fill(c, ddBlob(0, 4, 110 + (P.shW || 0), 14, 2, .06, 10), 'rgba(40,30,20,.16)');
  const arm = (sh, tgt, sleeve, seed) => { const sd = sh[0] > hip[0] ? 1 : -1, out = (A, B) => (A[0] - B[0]) * sd > 0 ? A : B, r = ddIK(sh[0], sh[1], tgt[0], tgt[1], 100, 100, P.armPick === 'down' ? down : out); ddTube(c, [sh, r.e, r.h], 20, sleeve, seed); return r.h; };
  const leg = (hp, tgt, seed) => { const r = ddIK(hp[0], hp[1], tgt[0], tgt[1], 86, 86, fwd); ddTube(c, [hp, r.e, r.h], 28, O.pants, seed); ddInk(c, ddBlob(r.h[0] + 14, r.h[1] - 8, 30, 17, seed, .05, 9), O.shoes, 7, 2); };
  const hB = arm(sL, hands[1], O.sleeve || O.shirt, 1);
  leg([hip[0] - 24, hip[1] + 8], feet[1], 3); leg([hip[0] + 24, hip[1] + 8], feet[0], 5);
  // torso
  c.save(); c.translate(hip[0], hip[1]); c.rotate(lean);
  const tp = ddPath([[-56, 6], [-66, -60], [-58, -126], [0, -138], [58, -126], [66, -60], [56, 6], [0, 14]], true, 7, 1.6);
  ddInk(c, tp, O.vest || O.shirt, 9, 3);
  if (O.vest) { fill(c, smooth([[-30, -134, 1], [30, -134, 1], [0, -66, 1]]), O.shirt); line(c, [[-30, -134], [0, -66], [30, -134]], DD_INK, 6, 1, false); for (const by of [-50, -24]) fill(c, circle(0, by, 4.5), DD_INK); }
  else if (O.coat) { fill(c, smooth([[-26, -134, 1], [26, -134, 1], [0, -70, 1]]), O.shirt); line(c, [[-26, -134], [0, -70], [26, -134]], DD_INK, 6, 1, false); line(c, [[0, -70], [0, 8]], DD_INK, 5, 1, false); }
  else { line(c, [[-22, -134], [0, -116], [22, -134]], DD_INK, 6, 1, false); }
  if (O.scarf) { ddInk(c, ddPath([[-52, -130], [0, -108], [52, -130], [44, -146], [0, -128], [-44, -146]], true, 4, 1.2), O.scarf, 7, 0); }
  if (O.apron) { ddInk(c, smooth([[-40, -60, 1], [40, -60, 1], [48, 6, 1], [-48, 6, 1]]), O.apron, 6, 2); }
  c.restore();
  // head
  c.save(); c.translate(headC[0], headC[1]); c.rotate(lean * .6 + (P.tilt || 0)); ddHead(c, E, O, t, P.look || 0, P.talk); c.restore();
  const hF = arm(sR, hands[0], O.sleeve || O.shirt, 2);
  for (const [h, k] of [[hB, 1], [hF, 2]]) ddInk(c, ddBlob(h[0], h[1], 27, 25, k * 4, .06, 9), O.skin, 7, 2);
  c.restore();
  const W2 = (p) => [x + f * p[0] * s, y + p[1] * s];
  return { hF: W2(hF), hB: W2(hB), head: W2(headC), sR: W2(sR), sL: W2(sL) };
}
// ---- poses -------------------------------------------------------------------------------------------------------------------------
function ddPose(mode, t, o = {}) {
  const ph = o.ph === undefined ? t * 6 : o.ph, br = Math.sin(t * 2.4 + (o.seed || 0)) * 3, P = { bob: br * .6, hands: [[84, -128 + br], [-84, -128 + br]], feet: [[34, 0], [-34, 0]], lean: Math.sin(t * 1.3 + (o.seed || 0)) * .015, tilt: Math.sin(t * .9 + (o.seed || 0)) * .02, nod: br };
  if (mode === 'walk') { const s = Math.sin(ph), cs = Math.cos(ph); P.feet = [[s * 62 + 22, -Math.max(0, cs) * 34], [-s * 62 - 22, -Math.max(0, -cs) * 34]]; P.bob = -Math.abs(s) * 10; P.hands = [[-s * 40 + 20, -120 + (cs > 0 ? 0 : -8)], [s * 40 - 20, -120 + (cs > 0 ? -8 : 0)]]; P.lean = .05; P.tilt = Math.sin(ph) * .03; P.shW = 0; }
  else if (mode === 'tired') { const s = Math.sin(ph * .7); P.feet = [[s * 40 + 20, -Math.max(0, Math.cos(ph * .7)) * 16], [-s * 40 - 20, -Math.max(0, -Math.cos(ph * .7)) * 16]]; P.bob = -Math.abs(s) * 5 + 6; P.hands = [[34, -100], [-34, -100]]; P.lean = .12; P.tilt = .06; P.nod = 14; }
  else if (mode === 'cheer') { const j = Math.abs(Math.sin(t * 5)) * 10; P.hands = [[125, -465 + j], [-125, -465 + j]]; P.bob = -j; P.feet = [[40, 0], [-40, 0]]; }
  else if (mode === 'cower') { P.hands = [[36, -300], [-36, -300]]; P.lean = .08; P.nod = 12; P.feet = [[30, 0], [-30, 0]]; P.bob = 4 + Math.sin(t * 25) * 1.5; }
  else if (mode === 'point') { P.hands = [[190, -300 + Math.sin(t * 3) * 6], [-44, -118]]; P.lean = -.02; }
  else if (mode === 'curl') { P.hipY = -62; P.bob = br * .4; P.lean = .52; P.feet = [[64, -10], [34, -10]]; P.hands = [[88, -130], [70, -150]]; P.nod = 10; P.tilt = .1; P.shW = -30; }
  else if (mode === 'hammer') { const u = o.up === undefined ? 1 : o.up; P.hands = [[lerp(150, 110, 1 - u), lerp(-250, -470, u)], [60, -180]]; P.lean = .08 + .1 * (1 - u); P.feet = [[44, 0], [-30, 0]]; }
  else if (mode === 'kneel') { P.hipY = -105; P.feet = [[62, -6], [-26, 0]]; P.lean = .22; P.hands = [[80, -150], [-30, -150]]; }
  return P;
}
// outfits
const DD_OUT = {
  henry: { skin: '#a8754d', hair: '#1c1510', hat: 'cap', hatCol: '#7a6a52', hatCol2: '#5a4a38', shirt: '#f4ead0', sleeve: '#f4ead0', pants: '#5d4a3e', shoes: '#2c2118', vest: null, brow: '#1a1a1e' },
  friend: { skin: '#8d5a38', hair: '#1c1510', hat: 'cap', hatCol: '#4a5a6a', shirt: '#b98a58', sleeve: '#b98a58', pants: '#3a3a44', shoes: '#2c2118', vest: '#6a4a30', stache: '#1c1510' },
  smith: { skin: '#f2cda5', hair: '#7a5a3a', hat: 'top', hatCol: '#25252c', shirt: '#f4ead0', sleeve: '#33343e', pants: '#2c2c36', shoes: '#1a1410', vest: '#33343e', coat: true, scarf: '#c0392b', beard: '#8a6a44' },
  mckim: { skin: '#f2cda5', hair: '#bcbcbc', hat: 'top', hatCol: '#3a3a48', hatBand: '#1a1a22', shirt: '#f4ead0', sleeve: '#3a3a48', pants: '#2c2c36', shoes: '#1a1410', vest: '#4a4a5c', coat: true, beard: '#cfcfcf' },
  still: { skin: '#8a5636', hair: '#1c1510', hat: 'top', hatCol: '#2a2e3a', shirt: '#f4ead0', sleeve: '#2a2e3a', pants: '#22242c', shoes: '#1a1410', vest: '#3a4658', coat: true, stache: '#1c1510', scarf: '#d8d0c0' },
  worker: { skin: '#e0b48c', hair: '#4a3a2a', hat: 'cap', hatCol: '#8a7a58', shirt: '#9a8a6a', sleeve: '#9a8a6a', pants: '#5a4a3a', shoes: '#2c2118', apron: '#d8cfb4' }
};
function ddPaper(c, t) {
  c.fillStyle = '#f6f0e0'; c.fillRect(0, 0, W, H);
  for (const [x, y, r, col] of [[200, 400, 420, 'rgba(255,214,150,.22)'], [900, 1300, 520, 'rgba(160,210,230,.2)'], [300, 1700, 380, 'rgba(240,170,160,.16)']]) glow(c, x, y, r, col.slice(5, -4).split(',').slice(0, 3).join(','), +col.split(',')[3].replace(')', ''), 'source-over');
  c.save(); c.globalAlpha = .08; for (let i = 0; i < 260; i++) fill(c, circle(hash(i) * W, hash(i + 3) * H, .8 + hash(i + 6) * 1.6), '#6a5a40'); c.restore();
}
function ddGround(c, y, x0 = -1800, x1 = 3000, seed = 0) {
  const pts = []; for (let x = x0; x <= x1; x += 120) pts.push([x, y + Math.sin(x * .013 + seed) * 4]); ddLine(c, pts, 10, DD_INK, seed);
  for (let i = 0; i < 26; i++) { const gx = x0 + hash(i + seed) * (x1 - x0), gy = y + 16 + hash(i + 3) * 50; ddLine(c, [[gx - 18, gy], [gx + 18, gy + 2]], 5, 'rgba(26,26,30,.4)', i); }
}
function ddText(c, txt, x, y, size, col = DD_INK, rot = 0, al = 'center', bold = true) { c.save(); c.translate(x, y); c.rotate(rot); c.textAlign = al; c.font = `${bold ? '700 ' : ''}${size}px "Comic Relief", "Comic Sans MS", cursive`; c.lineWidth = size * .16; c.strokeStyle = '#f6f0e0'; c.lineJoin = 'round'; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); }
function ddArrow(c, x1, y1, x2, y2, bend = 40, col = DD_INK, w = 8) { const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2 - bend; ddLine(c, [[x1, y1], [mx, my], [x2, y2]], w, col, 5); const a = Math.atan2(y2 - my, x2 - mx); for (const d of [-.5, .5]) ddLine(c, [[x2, y2], [x2 - Math.cos(a + d) * 34, y2 - Math.sin(a + d) * 34]], w, col, 6 + d); }
function ddBurst(c, x, y, r, col, n = 11) { const pts = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, rr = i % 2 ? r * .62 : r * (.95 + hash(i) * .15); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr, 1]); } ddInk(c, ddPath(pts, true, 3, 2), col, 8, 4); }
function ddBubble(c, x, y, w, lines, size = 38, tail = [0, 60]) { const h = lines.length * (size + 8) + 36; const p = ddPath([[x - w / 2, y - h, 1], [x + w / 2, y - h, 1], [x + w / 2, y, 1], [x - w / 2, y, 1]], true, 8, 1.5); ddInk(c, smooth([[x - w / 2 + 14, y - h], [x + w / 2 - 14, y - h], [x + w / 2, y - h + 14], [x + w / 2, y - 14], [x + w / 2 - 14, y], [x + tail[0] + 30, y], [x + tail[0], y + tail[1], 1], [x + tail[0] - 14, y], [x - w / 2 + 14, y], [x - w / 2, y - 14], [x - w / 2, y - h + 14]].map(q => q), true), '#fffdf6', 7, 0); lines.forEach((l, i) => ddText(c, l, x, y - h + 18 + size * .86 + i * (size + 8), size)); }
function ddCrate(c, x, y, o = {}) { // bottom-centre. 252x206 at person scale ~.9
  const w = o.w || 252, h = o.h || 206, seed = o.seed || 0; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(o.s || 1, o.s || 1);
  const body = ddPath([[-w / 2, -h, 1], [w / 2, -h, 1], [w / 2, 0, 1], [-w / 2, 0, 1]], true, seed, 2.2); ddInk(c, body, '#e0b072', 10, 4);
  c.save(); c.clip(body); for (let k = 1; k < 4; k++) ddLine(c, [[-w / 2, -h + k * h / 4], [w / 2, -h + k * h / 4]], 4, 'rgba(26,26,30,.55)', k); for (let k = 0; k < 14; k++) ddLine(c, [[-w / 2 + hash(k + seed) * w, -h + hash(k + 4) * h], [-w / 2 + hash(k + seed) * w + 26, -h + hash(k + 4) * h + 2]], 3, 'rgba(120,80,30,.4)', k); c.restore();
  for (const bx of [-w / 2 + 16, w / 2 - 16]) { ddLine(c, [[bx, -h], [bx, 0]], 14, 'rgba(60,60,70,.8)', 7); }
  if (o.label !== false) { ddInk(c, ddPath([[-62, -150, 1], [62, -150, 1], [62, -64, 1], [-62, -64, 1]], true, 3, 1.5), '#fffdf6', 6, 2); ddText(c, 'THIS SIDE', 0, -118, 24, DD_INK, 0); ddText(c, 'UP', 0, -92, 28, '#c0392b', 0); ddArrow(c, 0, -70, 0, -66, 0, '#c0392b', 5); }
  for (const hx of [-76, 0, 76]) fill(c, circle(hx, -h + 30, 5), DD_INK);
  c.restore();
}
