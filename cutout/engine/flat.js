// FLAT VECTOR EDITORIAL ('fv'): smooth outline-free shapes, soft form light, IK-driven side-view characters.
'use strict';
let FVPP = false, FVINK = '#1d1a1a';
let FVLD = [-.55, -.83];                       // direction toward the light, in the current local space
const fvClamp = (v, a, b) => Math.max(a, Math.min(b, v));
function fvMix(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); }
function fvSm(pts, closed = true) {            // Catmull-Rom spline through points -> Path2D
  const p = new Path2D(), n = pts.length, P = i => closed ? pts[(i + n) % n] : pts[fvClamp(i, 0, n - 1)];
  p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2); p.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); }
  if (closed) p.closePath(); return p;
}
function fvBB(pts, pad = 0) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }); return [x0 - pad, y0 - pad, x1 + pad, y1 + pad]; }
function fvFillP(g, path, col, bb, o = {}) {   // base colour + soft form light + directional rim
  if (FVPP) return ppFillP(g, path, col, bb, o);
  g.fillStyle = col; g.fill(path); if (o.flat) return;
  const cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, r = Math.max(bb[2] - bb[0], bb[3] - bb[1]) * .55 + 1, L = o.L || FVLD;
  g.save(); g.clip(path);
  const gr = g.createLinearGradient(cx + L[0] * r, cy + L[1] * r, cx - L[0] * r, cy - L[1] * r);
  gr.addColorStop(0, `rgba(255,234,196,${o.hi === undefined ? .22 : o.hi})`); gr.addColorStop(.48, 'rgba(255,234,196,0)'); gr.addColorStop(.52, 'rgba(18,10,40,0)'); gr.addColorStop(1, `rgba(18,10,42,${o.lo === undefined ? .42 : o.lo})`);
  g.fillStyle = gr; g.fillRect(bb[0] - 6, bb[1] - 6, bb[2] - bb[0] + 12, bb[3] - bb[1] + 12);
  if (!o.norim) { const rg = g.createLinearGradient(cx + L[0] * r, cy + L[1] * r, cx - L[0] * r * .2, cy - L[1] * r * .2); rg.addColorStop(0, 'rgba(255,238,205,.55)'); rg.addColorStop(1, 'rgba(255,238,205,0)'); g.strokeStyle = rg; g.lineWidth = o.rw || 3; g.stroke(path); }
  g.restore();
}
function fvFill(g, pts, col, o = {}) { fvFillP(g, fvSm(pts), col, fvBB(pts), o); }
function fvPoly(g, pts, col, o = {}) { const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]); p.closePath(); fvFillP(g, p, col, fvBB(pts), o); }
function fvLimb(g, a, b, w0, w1, col, o = {}) {
  const th = Math.atan2(b[1] - a[1], b[0] - a[0]), p = new Path2D(), n = [-Math.sin(th), Math.cos(th)];
  p.moveTo(a[0] - n[0] * w0 / 2, a[1] - n[1] * w0 / 2); p.lineTo(b[0] - n[0] * w1 / 2, b[1] - n[1] * w1 / 2); p.arc(b[0], b[1], w1 / 2, th - Math.PI / 2, th + Math.PI / 2); p.lineTo(a[0] + n[0] * w0 / 2, a[1] + n[1] * w0 / 2); p.arc(a[0], a[1], w0 / 2, th + Math.PI / 2, th + 1.5 * Math.PI); p.closePath();
  const m = Math.max(w0, w1) / 2; fvFillP(g, p, col, [Math.min(a[0], b[0]) - m, Math.min(a[1], b[1]) - m, Math.max(a[0], b[0]) + m, Math.max(a[1], b[1]) + m], o);
}
function fvIK(A, B, l1, l2, pole) {            // two-bone IK, returns the middle joint on the pole side
  let dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy); d = fvClamp(d, Math.abs(l1 - l2) + 1, l1 + l2 - .5); const ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), mx = A[0] + ux * a, my = A[1] + uy * a, c1 = [mx - uy * h, my + ux * h], c2 = [mx + uy * h, my - ux * h];
  return (c1[0] - mx) * pole[0] + (c1[1] - my) * pole[1] > (c2[0] - mx) * pole[0] + (c2[1] - my) * pole[1] ? c1 : c2;
}
const FV_IDLE = () => ({ hip: 186, hx: 0, lean: .02, nod: 0, foot: [[10, 11], [-12, 11]], fa: [0, 0], arm: [{ a: .05, e: .22 }, { a: -.04, e: .2 }], face: {} });
// ---- character ----------------------------------------------------------------------------------------------------------------
function fvPerson(g, x, y, s, dir, P, C) {
  P = Object.assign(FV_IDLE(), P); const F = P.face || {}, tl = C.tl || 118, U = 70, Fo = 64, TH = 96, SH = 92, hip = P.hip, wom = !!C.woman;
  g.save(); g.translate(x, y); g.scale(dir * s, s); const L0 = FVLD; FVLD = [L0[0] * dir, L0[1]];
  const H = [P.hx, -hip], T = [Math.sin(P.lean), -Math.cos(P.lean)], Fw = [Math.cos(P.lean), Math.sin(P.lean)], pt = (a, b) => [H[0] + Fw[0] * a + T[0] * b, H[1] + Fw[1] * a + T[1] * b];
  const N = pt(0, tl), S = pt(4, tl - 14), skin = C.skin, skinD = fvMix(C.skin, '#5a2a30', .28), dk = k => fvMix(k, '#10142a', .34);
  const HS = C.hs || 1, HD = C.hand || 1, SS = C.shoeS || 1, J = { H, N, S, tl, pt, dir, s, x, y };
  // legs
  const A = P.foot.map(f => [f[0], -f[1]]), K = A.map(a => fvIK(H, a, TH, SH, [1, -.15]));
  J.A = A; J.K = K;
  // arms
  const arms = P.arm.map(a => { let E, W, Hd; if (a.h) { const tg = [a.h[0], -a.h[1]]; E = fvIK(S, tg, U, Fo, a.pole || [-.3, 1]); const dx = tg[0] - E[0], dy = tg[1] - E[1], l = Math.hypot(dx, dy) || 1; W = [E[0] + dx / l * Math.min(Fo, l), E[1] + dy / l * Math.min(Fo, l)]; Hd = [W[0] + dx / l * 18, W[1] + dy / l * 18]; }
    else { E = [S[0] + Math.sin(a.a) * U, S[1] + Math.cos(a.a) * U]; const b = a.a + a.e; W = [E[0] + Math.sin(b) * Fo, E[1] + Math.cos(b) * Fo]; Hd = [W[0] + Math.sin(b + .06) * 18, W[1] + Math.cos(b + .06) * 18]; } return { E, W, Hd }; });
  J.arms = arms;
  // ground shadow
  g.save(); g.fillStyle = 'rgba(8,6,22,.34)'; g.beginPath(); g.ellipse((A[0][0] + A[1][0]) / 2 + 6, 6, 82 + Math.abs(A[0][0] - A[1][0]) * .3, 12, 0, 0, 6.3); g.filter = 'blur(' + Math.round(6 * s) + 'px)'; g.fill(); g.restore();
  if (P.pre) P.pre(g, J);
  const trousers = C.pants, shoe = C.shoe || '#1c1620', sleeve = C.sleeve || C.top;
  const drawArm = (i, far) => { const ar = arms[i], col = far ? dk(sleeve) : sleeve, sk = far ? skinD : skin; fvLimb(g, S, ar.E, 25, 21, col, { norim: far, lo: far ? .2 : .42 }); fvLimb(g, ar.E, ar.W, 21, 16, col, { norim: far, lo: far ? .2 : .42 });
    const th = Math.atan2(ar.Hd[1] - ar.W[1], ar.Hd[0] - ar.W[0]); g.save(); g.translate(ar.W[0], ar.W[1]); g.rotate(th); g.scale(HD, HD);
    fvFill(g, [[-2, -7], [10, -8.5], [22, -6.5], [27, -1], [24, 5.5], [12, 8.5], [-2, 7]], sk, { norim: far, lo: far ? .15 : .3 }); fvFill(g, [[8, 6], [16, 12], [24, 11], [22, 6]], sk, { flat: true }); g.restore(); };
  const drawLeg = (i, far) => { const col = far ? dk(trousers) : trousers, k = K[i], a = A[i], fa = P.fa[i] || 0;
    fvLimb(g, H, k, 36, 27, col, { norim: far }); fvLimb(g, k, a, 27, 19, col, { norim: far });
    g.save(); g.translate(a[0], a[1]); g.rotate(-fa); g.scale(SS, SS); fvFill(g, [[-11, -10], [4, -12], [18, -7], [32, 4], [34, 11], [28, 15], [-10, 15], [-13, 4]], far ? dk(shoe) : shoe, { norim: far, lo: .2 }); g.restore(); };
  // far limbs
  drawArm(1, true); drawLeg(1, true); drawLeg(0, false);
  // torso
  const w = C.build || 1, back = wom ? [[-17, -6], [-19, tl * .3], [-17, tl * .62], [-18, tl * .9]] : [[-23 * w, -6], [-25 * w, tl * .3], [-23 * w, tl * .64], [-21 * w, tl * .92]];
  const front = wom ? [[8, tl + 3], [23, tl * .78], [19, tl * .6], [14, tl * .4], [17, tl * .14], [15, -6]] : [[8, tl + 3], [25 * w, tl * .8], [24 * w, tl * .55], [22 * w, tl * .3], [22 * w, tl * .08], [19 * w, -6]];
  const br = Math.sin((P.t || 0) * 1.6) * 1.6; const tp = back.concat([[-8, tl + 6]], front.map((q, i) => i > 0 && i < 3 ? [q[0] + br, q[1]] : q)).map(q => pt(q[0], q[1]));
  const ext = C.coatLen || 0;
  if (ext) { const e = pt(0, -ext); tp[0] = [tp[0][0] - 2, e[1] + 4]; tp[tp.length - 1] = [tp[tp.length - 1][0] + 3, e[1] + 4]; }
  fvFill(g, tp, C.top);
  if (C.vee) { const v = [pt(4, tl + 2), pt(26 * w, tl * .74), pt(12, tl * .56)]; fvPoly(g, [v[0], v[1], v[2]], C.shirt, { flat: true }); if (C.tie) fvPoly(g, [pt(10, tl * .86), pt(16, tl * .6), pt(11, tl * .46), pt(6, tl * .6)], C.tie, { flat: true }); }
  if (C.shawl) { const sp = [pt(-20, tl * .86), pt(-6, tl + 7), pt(14, tl + 2), pt(24, tl * .74), pt(16, tl * .5), pt(-2, tl * .56), pt(-16, tl * .66)]; fvFill(g, sp, C.shawl); }
  if (C.belt) { const bp = [pt(-19 * w, tl * .38), pt(21 * w, tl * .4), pt(21 * w, tl * .33), pt(-19 * w, tl * .31)]; fvPoly(g, bp, C.belt, { flat: true }); }
  if (C.skirt) { const wl = pt(0, tl * .34), sway = (K[0][0] + K[1][0]) * .22, hm = -62; fvFill(g, [[wl[0] - 19, wl[1]], [wl[0] + 15, wl[1] + 2], [wl[0] + 34 + sway * .4, hm - 18], [wl[0] + 40 + sway, hm], [wl[0] + 6 + sway * .6, hm + 7], [wl[0] - 30 + sway * .5, hm + 3], [wl[0] - 32 + sway * .3, hm - 24]], C.skirt); }
  // neck + head
  const ha = P.lean * .45 + P.nod, hs = [Math.sin(ha), -Math.cos(ha)], HC = [N[0] + hs[0] * 34 * HS + 3, N[1] + hs[1] * 34 * HS];
  fvLimb(g, [N[0] - 1, N[1] + 2], [HC[0] - 3, HC[1] + 14], 19, 17, skinD, { flat: true }); J.HC = HC;
  g.save(); g.translate(HC[0], HC[1]); g.rotate(ha + (F.tilt || 0)); g.scale(HS, HS);
  if (C.hairBack) fvFill(g, C.bun ? [[-24, -4], [-26, 8], [-20, 22], [-8, 24], [-6, 8]] : [[-24, -2], [-26, 10], [-18, 20], [-8, 16]], C.hairBack, { norim: true });
  fvFill(g, [[-24, -6], [-18, -20], [-4, -28], [12, -25], [21, -14], [23, -6], [25, 0], [33, 11], [26, 14], [26, 18], [28, 22], [24, 26], [24, 31], [14, 36], [2, 33], [-8, 27], [-18, 18], [-24, 6]], skin, { hi: .16, lo: .3, ht: false });
  fvFill(g, [[-8, 2], [-1, -2], [5, 4], [3, 13], [-7, 12]], skinD, { flat: true });  // ear
  g.fillStyle = 'rgba(224,120,110,.2)'; g.beginPath(); g.arc(11, 14, 8, 0, 6.3); g.fill();
  // eye / brow / mouth
  const bl = F.blink || 0, mood = F.mood || 0, br2 = F.brow || 0, look = F.look || [0, 0];
  if (bl > .5 || F.shut) { g.strokeStyle = '#2a1812'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(10, -3); g.quadraticCurveTo(15, F.shut ? 1 : -1, 20, -3); g.stroke(); }
  else if (FVPP) { g.fillStyle = '#fffaf0'; g.strokeStyle = FVINK; g.lineWidth = 2.6; g.beginPath(); g.ellipse(14.5, -3, 8.2, 8.8, 0, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = FVINK; g.beginPath(); g.arc(16.5 + look[0] * 3, -2.4 + look[1] * 2.6, 4.4, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(18 + look[0] * 3, -4.2 + look[1] * 2.6, 1.4, 0, 6.3); g.fill(); }
  else { g.fillStyle = '#fbf4ea'; g.beginPath(); g.ellipse(15, -3, 5.2, 4.4, 0, 0, 6.3); g.fill(); g.fillStyle = '#2a1812'; g.beginPath(); g.ellipse(16.4 + look[0] * 2.4, -2.6 + look[1] * 1.8, 2.9, 3.2, 0, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(17.4 + look[0] * 2.4, -3.8 + look[1] * 1.8, .9, 0, 6.3); g.fill(); g.strokeStyle = fvMix(skin, '#3a1a14', .55); g.lineWidth = 1.6; g.beginPath(); g.ellipse(15, -3, 5.4, 4.6, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); }
  g.strokeStyle = FVPP ? FVINK : (C.brow || fvMix(C.hairFront || '#2a2420', '#000', .1)); g.lineWidth = FVPP ? 4.2 : 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(8, -11 - br2 * 2 + mood * -1.5); g.quadraticCurveTo(15, -14.5 - br2 * 3, 22, -11.5 + br2 * 2.5 - mood * 1.5); g.stroke();
  g.strokeStyle = FVPP ? FVINK : '#8a3a36'; g.lineWidth = FVPP ? 3.4 : 2.2; g.beginPath(); const my = 25.5; g.moveTo(15, my - mood * 1.2); g.quadraticCurveTo(21, my + mood * 3.2 + (F.open || 0) * 2, 26.5, my - mood * 1.8); g.stroke();
  g.strokeStyle = fvMix(skin, '#6a2a22', .35); g.lineWidth = 1.6; g.beginPath(); g.moveTo(27.5, 10); g.quadraticCurveTo(30, 13, 26.5, 14.2); g.stroke();
  if (C.wrinkle) { g.strokeStyle = fvMix(skin, '#4a2a22', .25); g.lineWidth = 1.2; g.beginPath(); g.moveTo(12, 3); g.quadraticCurveTo(15, 5, 19, 3.5); g.moveTo(17, 18); g.quadraticCurveTo(21, 20, 22, 17); g.stroke(); }
  if (C.glasses) { g.strokeStyle = 'rgba(40,28,22,.9)'; g.lineWidth = 1.7; g.beginPath(); g.ellipse(15, -3, 8, 7.4, 0, 0, 6.3); g.moveTo(7.5, -4); g.lineTo(-6, -2); g.stroke(); g.fillStyle = 'rgba(255,240,220,.16)'; g.beginPath(); g.ellipse(15, -3, 8, 7.4, 0, 0, 6.3); g.fill(); }
  if (F.tear) { const u = F.tear; g.fillStyle = 'rgba(190,225,255,.92)'; g.beginPath(); const ty = 2 + u * 20; g.ellipse(17, ty, 2.2, 3.4, 0, 0, 6.3); g.fill(); g.fillStyle = 'rgba(190,225,255,.35)'; g.fillRect(16, 1, 2, ty - 1); }
  // hair / hat
  if (C.hairFront) fvFill(g, [[-26, -4], [-24, -18], [-12, -29], [6, -31], [18, -24], [23, -14], [14, -17], [4, -14], [-4, -8], [-9, 4], [-14, 14], [-22, 14]], C.hairFront, { hi: .28, lo: .25, rw: 2 });
  if (C.bun) fvFill(g, Array.from({ length: 12 }, (_, i) => [-22 + Math.cos(i / 12 * 6.283) * 13, -26 + Math.sin(i / 12 * 6.283) * 12]), C.hairFront, { hi: .3 });
  if (C.cap) { fvFill(g, [[-28, -10], [-26, -26], [-12, -37], [8, -38], [22, -29], [27, -17], [26, -11], [10, -16], [-10, -14]], C.cap, { hi: .24, lo: .3 }); fvFill(g, [[22, -17], [40, -11], [44, -7], [38, -5], [24, -10]], fvMix(C.cap, '#000', .22), { hi: .1 }); }
  g.restore();
  if (P.mid) P.mid(g, J);
  drawArm(0, false);
  if (P.props) P.props(g, J);
  FVLD = L0; g.restore(); return J;
}
// ---- walk cycle -------------------------------------------------------------------------------------------------------------
function fvWalk(ph, sp = 1, o = {}) {           // ph in cycles, sp 0..1 stride amount; returns a pose for fvPerson
  const SL = (o.SL || 46) * sp, lift = (o.lift || 26) * Math.min(1, sp * 1.4), P = FV_IDLE(), res = [], fas = [];
  [0, .5].forEach((off, i) => { const q = ((ph + off) % 1 + 1) % 1; let x, y, fa;
    if (q < .6) { const u = q / .6; x = SL * (1 - 2 * u); y = 11; fa = u > .8 ? (u - .8) * 2 : 0; if (u < .12) fa = -(.12 - u) * 3; } else { const u = (q - .6) / .4, e = u * u * (3 - 2 * u); x = -SL + 2 * SL * e; y = 11 + Math.sin(Math.PI * u) * lift; fa = Math.sin(Math.PI * u) * -.4 + (u < .3 ? .4 * (1 - u / .3) : 0); }
    res.push([x + (i ? -6 : 8) * (1 - sp), y]); fas.push(fa); });
  P.foot = res; P.fa = fas; P.hip = 186 - Math.abs(Math.cos(ph * Math.PI * 2)) * 6 * sp - 2 * (1 - sp); P.lean = .06 * sp + .02; P.nod = .02;
  const sw = Math.cos(ph * Math.PI * 2) * (o.arm || .5) * sp;
  P.arm = [{ a: -sw * 1.1, e: .2 + Math.max(0, sw) * .5 + .12 }, { a: sw * 1.1, e: .2 + Math.max(0, -sw) * .5 + .12 }];
  P.hx = 0; return P;
}
