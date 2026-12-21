// g_v.js — VECTOR characters: flat, crisp, outline-free figures built from tapered shapes, posed in 3D and drawn in screen space.
'use strict';
const TAU = Math.PI * 2;
function addHull(c, a, b, ra, rb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  if (L < 1e-5 || L <= Math.abs(ra - rb)) { const big = ra >= rb ? a : b, r = Math.max(ra, rb); c.moveTo(big[0] + r, big[1]); c.arc(big[0], big[1], r, 0, TAU); return; }
  const ang = Math.atan2(dy, dx), al = Math.acos((ra - rb) / L);
  c.moveTo(a[0] + ra * Math.cos(ang + al), a[1] + ra * Math.sin(ang + al));
  c.arc(a[0], a[1], ra, ang + al, ang - al + TAU); c.arc(b[0], b[1], rb, ang - al, ang + al); c.closePath();
}
function spl(c, p) { const n = p.length; for (let i = 0; i < n - 1; i++) { const p0 = p[Math.max(i - 1, 0)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(i + 2, n - 1)]; c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); } }
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], addv = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const nrm3 = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
function ik3(a, b, l1, l2, pole) {
  let d = sub(b, a), D = Math.hypot(d[0], d[1], d[2]); const u = nrm3(d); D = Math.min(D, l1 + l2 - 0.002);
  const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  let pp = sub(pole, mul(u, pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2])); pp = nrm3(pp);
  return addv(addv(a, mul(u, x)), mul(pp, h));
}
// ---- colour: scene tone x base, flat shadow tone
const C1 = (P, c, k = 1) => { const t = P.tone || [1, 1, 1]; return rgb([c[0] * t[0] * k, c[1] * t[1] * k, c[2] * t[2] * k]); };
const C2 = (P, c) => { const t = P.tone || [1, 1, 1]; return rgb([c[0] * t[0] * 0.6 + 6, c[1] * t[1] * 0.62 + 8, c[2] * t[2] * 0.76 + 22]); };
function paint(P, build, c, sz, flat) {
  ctx.beginPath(); build(ctx); if (flat) { ctx.fillStyle = C1(P, c); ctx.fill(); return; }
  ctx.fillStyle = C2(P, c); ctx.fill(); ctx.save(); ctx.beginPath(); build(ctx); ctx.clip(); ctx.translate(-sz * 0.42, -sz * 0.3); ctx.beginPath(); build(ctx); ctx.fillStyle = C1(P, c); ctx.fill(); ctx.restore();
}
// ---- pose: every joint in world space
function poseOf(P) {
  const k = P.k || 1, f = [Math.sin(P.phi), 0, Math.cos(P.phi)], sd = [Math.cos(P.phi), 0, -Math.sin(P.phi)], lie = P.lie || 0, sit = P.sit || 0, m = P.m || 0, ph = P.ph || 0;
  const lean = P.lean || 0;
  const W = (lx, ly, lz) => lie > 0.5 ? [P.pos[0] + k * (sd[0] * lx + f[0] * ly), P.pos[1] + k * (lz + 0.13), P.pos[2] + k * (sd[2] * lx + f[2] * ly)] : [P.pos[0] + k * (sd[0] * lx + f[0] * lz), P.pos[1] + k * ly, P.pos[2] + k * (sd[2] * lx + f[2] * lz)];
  const dir = v => lie > 0.5 ? [f[0] * v[1] + sd[0] * v[0], v[2], f[2] * v[1] + sd[2] * v[0]] : [sd[0] * v[0] + f[0] * v[2], v[1], sd[2] * v[0] + f[2] * v[2]];
  const fem = P.sex === 'f', kid = P.sex === 'k';
  const hipY = lerp(0.93, (P.seatH || 0.47) + 0.02, sit) - 0.012 * Math.abs(Math.sin(ph)) * m, breathe = 0.004 * Math.sin((P.t || 0) * 1.9);
  const shx = fem ? 0.17 : kid ? 0.15 : 0.205, sy = hipY + 0.5 + breathe;
  const ch = ly => { const u = clamp((ly - hipY) / 0.5, 0, 1.2); return W(0, ly - (1 - Math.cos(lean * u)) * 0.2, Math.sin(lean) * u * 0.28 + (P.shiftZ || 0) * u); };
  const pel = W(0, hipY, 0);
  const shA = W(shx, sy - 0.02, Math.sin(lean) * 0.3), shB = W(-shx, sy - 0.02, Math.sin(lean) * 0.3);
  const head = W(0, sy + (kid ? 0.22 : 0.2), Math.sin(lean) * 0.36 + (P.headFwd || 0));
  const neck = W(0, sy + 0.04, Math.sin(lean) * 0.3);
  // legs
  const hips = [W(0.095, hipY - 0.02, 0), W(-0.095, hipY - 0.02, 0)], feet = [], knees = [];
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? 1 : -1; let ft;
    if (lie > 0.5) ft = W(s * 0.1, 0.0, 0.05 * s + 0.0);
    else if (sit > 0.5) ft = W(s * 0.12 + (P.spread || 0) * s, 0.06, 0.45 + (P.footZ || 0) + 0.02 * i);
    else { const p = ph + i * Math.PI; ft = W(s * 0.1, 0.06 + Math.max(0, Math.cos(p)) * 0.14 * m, 0.3 * Math.sin(p) * m + (P.stance || 0) * 0.0 + (i ? (P.offZ || 0) : 0)); }
    feet.push(ft);
    knees.push(ik3(hips[i], ft, 0.44 * k, 0.44 * k, dir([0.04 * s, 0, 1])));
  }
  // arms
  const restA = [shx + 0.07, 0.86, 0.05], restB = [-(shx + 0.07), 0.86, 0.05];
  const sw = Math.sin(ph) * m * 0.22;
  const tA = P.hA ? W(...P.hA) : W(restA[0], restA[1] + 0.02 * Math.sin((P.t || 0) * 1.7), restA[2] - sw);
  const tB = P.hB ? W(...P.hB) : W(restB[0], restB[1] + 0.02 * Math.sin((P.t || 0) * 1.7 + 1), restB[2] + sw);
  const elA = ik3(shA, tA, 0.3 * k, 0.29 * k, dir([0.45, -0.7, -0.55])), elB = ik3(shB, tB, 0.3 * k, 0.29 * k, dir([-0.45, -0.7, -0.55]));
  return { k, f, sd, W, dir, pel, shA, shB, head, neck, hips, knees, feet, tA, tB, elA, elB, ch, hipY, sy, shx, fem, kid };
}
// ---- hair (drawn in head space, px). s = facing shift (-1..1), cz = facing camera (>0)
function hairBack(P, o, hc, R, s, cz) {
  const st = o.hairStyle, c = o.hair; const hr = Math.max(cz, 0) ;
  if (st === 'long' || st === 'wavy') { paint(P, k => { k.ellipse(hc[0] - s * R * 0.12, hc[1] + R * 0.55, R * 1.18, R * 1.5, 0, 0, TAU); }, c, R, false); }
  else if (st === 'pony') { const q = s >= 0 ? -1 : 1; paint(P, k => { addHull(k, [hc[0] + q * R * 0.92, hc[1] - R * 0.35], [hc[0] + q * R * 1.25, hc[1] + R * 0.85], R * 0.26, R * 0.12); }, c, R * 0.5, false); }
  else if (st === 'pigtails') { for (const q of [-1, 1]) paint(P, k => { addHull(k, [hc[0] + q * R * 1.0, hc[1] + R * 0.1], [hc[0] + q * R * 1.15, hc[1] + R * 0.95], R * 0.36, R * 0.24); }, c, R * 0.5, false); }
  else if (st === 'bunhigh') { paint(P, k => { k.arc(hc[0] - s * R * 0.2, hc[1] - R * 1.18, R * 0.42, 0, TAU); }, c, R * 0.5, false); }
  else if (st === 'afro') { paint(P, k => { k.ellipse(hc[0], hc[1] - R * 0.2, R * 1.32, R * 1.3, 0, 0, TAU); }, c, R * 1.4, false); }
}
function hairFront(P, o, hc, R, s, cz) {
  const st = o.hairStyle, c = o.hair; if (st === 'bald') return;
  const back = cz < -0.1;
  if (back) { paint(P, k => { k.ellipse(hc[0], hc[1] - R * 0.04, R * 1.03, R * 1.06, 0, 0, TAU); }, c, R, false); return; }
  const cap = (top, side) => paint(P, k => { k.moveTo(hc[0] - R * side, hc[1] + R * 0.12); k.bezierCurveTo(hc[0] - R * side * 1.04, hc[1] - R * top * 1.3, hc[0] + R * side * 1.04, hc[1] - R * top * 1.3, hc[0] + R * side, hc[1] + R * 0.12); k.quadraticCurveTo(hc[0] + R * (0.6 + s * 0.3), hc[1] - R * 0.5, hc[0] + R * (0.1 + s * 0.35), hc[1] - R * 0.46); k.quadraticCurveTo(hc[0] - R * (0.5 - s * 0.3), hc[1] - R * 0.7, hc[0] - R * side, hc[1] + R * 0.12); }, c, R, false);
  if (st === 'buzz') { ctx.fillStyle = C2(P, c); ctx.beginPath(); ctx.ellipse(hc[0], hc[1] - R * 0.2, R * 1.0, R * 0.82, 0, Math.PI, TAU); ctx.fill(); return; }
  if (st === 'short') cap(1.12, 1.0); else if (st === 'afro') cap(1.0, 1.0); else cap(1.15, 1.03);
  if (st === 'long' || st === 'wavy' || st === 'pony' || st === 'pigtails' || st === 'bunhigh') { for (const q of [-1, 1]) if (q * s < 0.9) paint(P, k => { addHull(k, [hc[0] + q * R * 0.98, hc[1] - R * 0.05], [hc[0] + q * R * 1.02, hc[1] + (st === 'long' || st === 'wavy' ? R * 1.1 : R * 0.2)], R * 0.12, R * 0.1); }, c, R * 0.4, true); }
  if (st === 'pigtails') { ctx.fillStyle = C1(P, o.tie || [240, 100, 150]); for (const q of [-1, 1]) { ctx.beginPath(); ctx.arc(hc[0] + q * R * 1.02, hc[1] + R * 0.14, R * 0.15, 0, TAU); ctx.fill(); } }
}
// ---- face
function faceV(P, o, hc, R, s, cz, ex) {
  if (cz < -0.1) return;
  const vx = Math.max(0.3, cz), e = ex || {}, open = e.mouth || 0, sm = e.smile === undefined ? 0.2 : e.smile, br = e.brow || 0, eo = e.eye === undefined ? 1 : e.eye;
  const blink = (P.t || 0) % 3.6 < 0.12 ? 0.1 : 1; const ey = hc[1] + R * 0.0, ox = s * R * 0.62, ew = R * 0.16 * vx, eh = R * 0.2 * eo * blink + R * 0.015;
  for (const q of [-1, 1]) {
    const x = hc[0] + ox + q * R * 0.42 * vx; if (Math.abs(s) > 0.8 && q * s < 0) continue;
    ctx.fillStyle = '#fbf7f2'; ctx.beginPath(); ctx.ellipse(x, ey, ew * 1.2, eh * 1.18, 0, 0, TAU); ctx.fill();
    const ix = x + s * R * 0.07 + (e.lx || 0) * R * 0.1, iy = ey + (e.ly || 0) * R * 0.08; ctx.fillStyle = C1(P, o.iris || [56, 38, 30]); ctx.beginPath(); ctx.ellipse(ix, iy, ew * 0.85, Math.min(eh * 1.0, ew * 1.05), 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#0c0a10'; ctx.beginPath(); ctx.arc(ix, iy, ew * 0.46, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ix - ew * 0.25, iy - eh * 0.35, ew * 0.2, 0, TAU); ctx.fill();
    // lid line (+ lashes for women/kids)
    ctx.strokeStyle = C2(P, o.skin); ctx.lineWidth = Math.max(1.5, R * 0.035); ctx.beginPath(); ctx.ellipse(x, ey, ew * 1.2, eh * 1.18, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    if (o.sex !== 'm') { ctx.strokeStyle = '#1a1014'; ctx.lineWidth = Math.max(2, R * 0.05); ctx.beginPath(); ctx.ellipse(x, ey, ew * 1.22, eh * 1.2, 0, Math.PI * 1.12, Math.PI * 1.9); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + q * ew * 1.15, ey - eh * 0.5); ctx.lineTo(x + q * ew * 1.55, ey - eh * 0.9); ctx.stroke(); }
    // brow
    ctx.strokeStyle = C1(P, o.brow || V(o.hair, 0.9)); ctx.lineWidth = Math.max(2.5, R * (o.sex === 'm' ? 0.12 : 0.07)); ctx.lineCap = 'round'; const by = ey - eh * 1.9 - br * R * 0.1 * (q > 0 ? 1 : 1), tilt = br * R * 0.12 * q * -1;
    ctx.beginPath(); ctx.moveTo(x - ew * 1.2, by + (q < 0 ? tilt : -tilt) * 1 + R * 0.02); ctx.quadraticCurveTo(x, by - R * 0.08, x + ew * 1.2, by + (q < 0 ? -tilt : tilt) + R * 0.02); ctx.stroke();
  }
  // nose: soft shadow wedge
  ctx.strokeStyle = C2(P, o.skin); ctx.lineWidth = Math.max(2, R * 0.05); ctx.lineCap = 'round'; ctx.beginPath(); const nx = hc[0] + s * R * 0.78; ctx.moveTo(nx - s * R * 0.02, hc[1] + R * 0.1); ctx.quadraticCurveTo(nx + R * 0.1, hc[1] + R * 0.3, nx - R * 0.02, hc[1] + R * 0.34); ctx.stroke();
  if (o.beard) { const bx = hc[0] + ox, by = hc[1], wv = R * 0.9 * vx; ctx.fillStyle = C1(P, o.hair); ctx.beginPath(); ctx.moveTo(bx - wv, by + R * 0.1); ctx.bezierCurveTo(bx - wv * 1.0, by + R * 0.85, bx - wv * 0.5, by + R * 1.13, bx, by + R * 1.14); ctx.bezierCurveTo(bx + wv * 0.5, by + R * 1.13, bx + wv * 1.0, by + R * 0.85, bx + wv, by + R * 0.1); ctx.lineTo(bx + wv * 0.78, by + R * 0.12); ctx.bezierCurveTo(bx + wv * 0.7, by + R * 0.5, bx + wv * 0.4, by + R * 0.62, bx, by + R * 0.58); ctx.bezierCurveTo(bx - wv * 0.4, by + R * 0.62, bx - wv * 0.7, by + R * 0.5, bx - wv * 0.78, by + R * 0.12); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(bx, by + R * 0.5, R * 0.36 * vx, R * 0.09, 0, 0, TAU); ctx.fill(); }
  // mouth
  const mx = hc[0] + s * R * 0.7, my = hc[1] + R * 0.58, mw = R * 0.3 * vx * (1 + Math.max(0, sm) * 0.5);
  const lipc = o.sex === 'm' ? [188, 98, 92] : [196, 66, 82];
  if (open > 0.12) { const mh = R * (0.1 + 0.3 * open); ctx.fillStyle = '#3a1218'; ctx.beginPath(); ctx.moveTo(mx - mw, my - sm * R * 0.04); ctx.quadraticCurveTo(mx, my + mh * 2 - sm * R * 0.02, mx + mw, my - sm * R * 0.04); ctx.quadraticCurveTo(mx, my - mh * 0.2, mx - mw, my - sm * R * 0.04); ctx.fill(); ctx.fillStyle = '#e8606a'; ctx.beginPath(); ctx.ellipse(mx, my + mh * 1.25, mw * 0.5, mh * 0.35, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = C1(P, lipc); ctx.lineWidth = Math.max(2, R * 0.05); ctx.beginPath(); ctx.moveTo(mx - mw, my - sm * R * 0.04); ctx.quadraticCurveTo(mx, my - mh * 0.3, mx + mw, my - sm * R * 0.04); ctx.stroke(); }
  else { ctx.strokeStyle = C1(P, lipc, 0.9); ctx.lineWidth = Math.max(2.5, R * (o.sex === 'm' ? 0.06 : 0.085)); ctx.beginPath(); ctx.moveTo(mx - mw, my - sm * R * 0.1); ctx.quadraticCurveTo(mx, my + sm * R * 0.2 + R * 0.04, mx + mw, my - sm * R * 0.1); ctx.stroke(); }
  if (o.sex === 'f' || o.sex === 'k') { ctx.fillStyle = 'rgba(255,110,120,0.22)'; for (const q of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hc[0] + ox + q * R * 0.58 * vx, hc[1] + R * 0.36, R * 0.16 * vx, R * 0.1, 0, 0, TAU); ctx.fill(); } }
  if (o.glasses) { ctx.strokeStyle = '#222'; ctx.lineWidth = Math.max(2, R * 0.045); for (const q of [-1, 1]) { ctx.beginPath(); ctx.roundRect(hc[0] + ox + q * R * 0.42 * vx - R * 0.3 * vx, ey - R * 0.22, R * 0.6 * vx, R * 0.44, R * 0.1); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(hc[0] + ox - R * 0.1 * vx, ey); ctx.lineTo(hc[0] + ox + R * 0.1 * vx, ey); ctx.stroke(); }
}
const V = (c, k) => c.map(x => clamp(x * k, 0, 255));
const PB = { m: { sh: 0.205, hw: [0.06, 0.205, 0.19, 0.17, 0.18], dd: [0.06, 0.105, 0.12, 0.11, 0.11] }, f: { sh: 0.17, hw: [0.055, 0.17, 0.16, 0.125, 0.17], dd: [0.055, 0.09, 0.11, 0.09, 0.105] }, k: { sh: 0.15, hw: [0.055, 0.15, 0.15, 0.14, 0.145], dd: [0.055, 0.09, 0.1, 0.095, 0.095] } };
function drawVec(P) {
  if (P.lie) return drawLie(P);
  const o = P.o, pz = poseOf(P), k = pz.k, pj = (p) => proj(p); const sx = x => x, J = {}; const names = ['pel', 'shA', 'shB', 'head', 'neck', 'tA', 'tB', 'elA', 'elB'];
  for (const n of names) { J[n] = pj(pz[n]); if (!J[n]) return; }
  J.hips = pz.hips.map(pj); J.knees = pz.knees.map(pj); J.feet = pz.feet.map(pj); if ([...J.hips, ...J.knees, ...J.feet].some(v => !v)) return;
  const pxm = CAM.F / J.pel[2] * k, sc = pxm; const sex = o.sex, kid = sex === 'k';
  const rad = r => r * sc, S2 = a => [a[0], a[1]];
  // facing vs camera (horizontal)
  const cf = nrm3([CAM.f[0], 0, CAM.f[2]]); const facing = -(pz.f[0] * cf[0] + pz.f[2] * cf[2]);  // >0: front toward camera
  const shirt = o.top, pants = o.bottom, skin = o.skin;
  // ---------- legs ----------
  const legOrder = [0, 1].sort((a, b) => J.feet[b][2] - J.feet[a][2]);
  const legCol = o.bottomStyle === 'skirt' ? (o.legs || V(skin, 0.92)) : pants;
  for (const i of legOrder) {
    const H = S2(J.hips[i]), Kn = S2(J.knees[i]), A = S2(J.feet[i]);
    paint(P, c => { addHull(c, H, Kn, rad(0.088), rad(0.062)); addHull(c, Kn, A, rad(0.062), rad(0.044)); }, legCol, rad(0.08), o.flatLegs);
    if (o.bottomStyle === 'jeans') { ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = Math.max(1.5, rad(0.01)); ctx.beginPath(); ctx.moveTo(H[0] - rad(0.02), H[1] + rad(0.05)); ctx.lineTo(Kn[0] - rad(0.01), Kn[1]); ctx.stroke(); }
    // shoe
    const dx = pz.f[0] * CAM.right[0] + pz.f[2] * CAM.right[2], toe = [A[0] + dx * rad(0.2), A[1] + rad(0.03)], heel = [A[0] - dx * rad(0.06), A[1] + rad(0.03)];
    paint(P, c => { addHull(c, [A[0], A[1] - rad(0.02)], heel, rad(0.05), rad(0.052)); addHull(c, heel, toe, rad(0.052), rad(0.04)); }, o.shoes, rad(0.05), false);
    if (o.holes) { ctx.fillStyle = C1(P, o.skin); ctx.beginPath(); ctx.ellipse(toe[0] - dx * rad(0.02), toe[1] - rad(0.012), rad(0.03), rad(0.02), 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = C1(P, o.sole || [235, 235, 238]); ctx.beginPath(); addHull(ctx, [heel[0], heel[1] + rad(0.03)], [toe[0], toe[1] + rad(0.03)], rad(0.022), rad(0.02)); ctx.fill();
  }
  // ---------- torso silhouette from rings ----------
  const prof = PB[sex === 'm' ? 'm' : sex === 'f' ? 'f' : 'k'], lev = [pz.sy + 0.06, pz.sy - 0.02, pz.sy - 0.2, pz.hipY + 0.17, pz.hipY - 0.02];
  const hwm = o.build || 1, ringAt = (ly, hw, dd) => { const c = pz.ch(ly), pts = []; for (let a = 0; a < 8; a++) { const t = a / 8 * TAU, w = addv(c, addv(mul(pz.sd, Math.cos(t) * hw * hwm * k), mul(pz.f, Math.sin(t) * dd * k))); const q = pj(w); if (!q) return null; pts.push(q); } return pts; };
  const L = [], Rr = [];
  let hemLy = pz.hipY - (o.hemDrop === undefined ? 0.08 : o.hemDrop);
  const lv = lev.concat([hemLy]); let hws = prof.hw.concat([prof.hw[4] * (o.hemFlare || 1.0)]), dds = prof.dd.concat([prof.dd[4] * (o.hemFlare || 1.0)]);
  if (pz.sit && false) { }
  for (let i = 0; i < lv.length; i++) { const r = ringAt(lv[i], hws[i], dds[i]); if (!r) return; let mn = 1e9, mx = -1e9, yy = 0; r.forEach(p => { mn = Math.min(mn, p[0]); mx = Math.max(mx, p[0]); yy += p[1]; }); yy /= r.length; L.push([mn, yy]); Rr.push([mx, yy]); }
  const torso = c => { c.moveTo(L[0][0], L[0][1]); spl(c, L); c.quadraticCurveTo((L[L.length - 1][0] + Rr[Rr.length - 1][0]) / 2, L[L.length - 1][1] + rad(0.03), Rr[Rr.length - 1][0], Rr[Rr.length - 1][1]); spl(c, Rr.slice().reverse()); c.closePath(); };
  // limbs depth ordering vs torso
  const armD = i => { const e = i === 0 ? J.elA : J.elB, t = i === 0 ? J.tA : J.tB; return (e[2] + t[2]) / 2; };
  const drawArm = i => {
    const sh = S2(i === 0 ? J.shA : J.shB), el = S2(i === 0 ? J.elA : J.elB), h = S2(i === 0 ? J.tA : J.tB); let ux = h[0] - el[0], uy = h[1] - el[1]; const ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
    const wr = [h[0] - ux * rad(0.04), h[1] - uy * rad(0.04)], r0 = rad(sex === 'm' ? 0.062 : 0.052), sleeve = o.sleeve === undefined ? 1 : o.sleeve;
    if (sleeve) paint(P, c => { addHull(c, sh, el, r0, r0 * 0.86); addHull(c, el, wr, r0 * 0.86, r0 * 0.66); }, shirt, r0, false);
    else { paint(P, c => { addHull(c, sh, el, r0 * 0.95, r0 * 0.75); addHull(c, el, wr, r0 * 0.75, r0 * 0.6); }, skin, r0, false); paint(P, c => { addHull(c, sh, [sh[0] + (el[0] - sh[0]) * 0.45, sh[1] + (el[1] - sh[1]) * 0.45], r0 * 1.05, r0 * 0.98); }, shirt, r0, false); }
    if (o.cuff) { ctx.strokeStyle = C1(P, o.cuff); ctx.lineWidth = Math.max(2, rad(0.02)); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(wr[0] - uy * r0 * 0.6, wr[1] + ux * r0 * 0.6); ctx.lineTo(wr[0] + uy * r0 * 0.6, wr[1] - ux * r0 * 0.6); ctx.stroke(); }
    // hand: palm, fingers, thumb
    const px = -uy, py = ux, hs = kid ? 0.82 : sex === 'f' ? 0.92 : 1, pc = [h[0], h[1]], tip = [h[0] + ux * rad(0.05) * hs, h[1] + uy * rad(0.05) * hs];
    const grip = P.grip && P.grip[i];
    paint(P, c => { addHull(c, wr, pc, rad(0.032) * hs, rad(0.038) * hs); addHull(c, pc, grip ? [pc[0] + ux * rad(0.03), pc[1] + uy * rad(0.03)] : tip, rad(0.036) * hs, rad(0.026) * hs); addHull(c, [pc[0] + px * rad(0.03), pc[1] + py * rad(0.03)], [pc[0] + px * rad(0.04) + ux * rad(0.04), pc[1] + py * rad(0.04) + uy * rad(0.04)], rad(0.016) * hs, rad(0.013) * hs); }, skin, rad(0.04), false);
  };
  const behind = [0, 1].filter(i => (facing > 0 ? false : true)), order = [0, 1].sort((a, b) => armD(b) - armD(a));
  const torsoZ = J.pel[2];
  for (const i of order) if (armD(i) > torsoZ + 0.0001 * 0 && armD(i) > torsoZ) drawArm(i);
  // torso body (shirt) + hem/pants waist
  paint(P, torso, shirt, rad(0.1), false);
  ctx.save(); ctx.beginPath(); torso(ctx); ctx.clip();
  // trouser/skirt top peeking below a short top
  const hy = L[L.length - 1][1]; const pc = o.bottomStyle === 'skirt' ? o.skirt || pants : pants;
  if (o.hemDrop === undefined || o.hemDrop > 0) { }
  if (o.topStyle === 'hoodie') { const cx = (L[3][0] + Rr[3][0]) / 2; ctx.fillStyle = C2(P, shirt); ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.roundRect(cx - rad(0.1), L[3][1] - rad(0.09), rad(0.2), rad(0.09), rad(0.03)); ctx.fill(); ctx.globalAlpha = 1; }
  if (o.stripe) { ctx.fillStyle = C1(P, o.stripe); const yy = (L[2][1] + L[3][1]) / 2; ctx.fillRect(Math.min(L[2][0], L[3][0]) - 4, yy - rad(0.025), Math.abs(Rr[2][0] - L[2][0]) + 16, rad(0.05)); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(Math.min(L[2][0], L[3][0]) - 4, yy - rad(0.006), Math.abs(Rr[2][0] - L[2][0]) + 16, rad(0.012)); }
  if (o.pattern === 'stars') { ctx.fillStyle = 'rgba(255,240,170,0.9)'; for (let q = 0; q < 14; q++) { const a = hsh(q * 3.1 + 1), b = hsh(q * 5.7 + 2), x = lerp(L[2][0], Rr[2][0], a), y = lerp(L[1][1], L[4][1], b), r = rad(0.018); ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * 0.45 : r, an = j / 10 * TAU - Math.PI / 2; ctx.lineTo(x + rr * Math.cos(an), y + rr * Math.sin(an)); } ctx.closePath(); ctx.fill(); } }
  ctx.restore();
  if (facing > -0.1) {
    const nb = [(L[0][0] + Rr[0][0]) / 2, L[0][1]];
    if (o.topStyle === 'uniform') { ctx.fillStyle = C1(P, V(shirt, 1.25)); for (const q of [-1, 1]) { ctx.beginPath(); ctx.moveTo(nb[0] + q * rad(0.03), nb[1]); ctx.lineTo(nb[0] + q * rad(0.12), nb[1] + rad(0.02)); ctx.lineTo(nb[0] + q * rad(0.06), nb[1] + rad(0.09)); ctx.closePath(); ctx.fill(); } ctx.fillStyle = C1(P, o.badge || [240, 200, 70]); ctx.beginPath(); ctx.arc(nb[0] + rad(0.1), nb[1] + rad(0.2), rad(0.022), 0, TAU); ctx.fill(); if (o.lanyard) { ctx.strokeStyle = C1(P, o.lanyard); ctx.lineWidth = Math.max(2, rad(0.014)); ctx.beginPath(); ctx.moveTo(nb[0] - rad(0.05), nb[1]); ctx.lineTo(nb[0], nb[1] + rad(0.22)); ctx.lineTo(nb[0] + rad(0.05), nb[1]); ctx.stroke(); ctx.fillStyle = '#f4f4f8'; ctx.fillRect(nb[0] - rad(0.025), nb[1] + rad(0.22), rad(0.05), rad(0.065)); } }
    if (o.topStyle === 'hoodie') { ctx.strokeStyle = C1(P, [235, 235, 240]); ctx.lineWidth = Math.max(2, rad(0.012)); ctx.beginPath(); ctx.moveTo(nb[0] - rad(0.04), nb[1] + rad(0.02)); ctx.lineTo(nb[0] - rad(0.045), nb[1] + rad(0.17)); ctx.moveTo(nb[0] + rad(0.04), nb[1] + rad(0.02)); ctx.lineTo(nb[0] + rad(0.045), nb[1] + rad(0.15)); ctx.stroke(); }
  }
  // neck
  const nk = S2(J.neck), hd = S2(J.head); const Rh = (kid ? 0.152 : sex === 'f' ? 0.118 : 0.125) * k * CAM.F / J.head[2];
  paint(P, c => { addHull(c, nk, [hd[0], hd[1] + Rh * 0.3], rad(0.048), rad(0.044)); }, skin, rad(0.05), true);
  ctx.fillStyle = 'rgba(0,0,0,0.13)'; ctx.save(); ctx.beginPath(); addHull(ctx, nk, [hd[0], hd[1] + Rh * 0.3], rad(0.048), rad(0.044)); ctx.clip(); ctx.beginPath(); ctx.ellipse(hd[0], hd[1] + Rh * 0.95, Rh * 0.95, Rh * 0.45, 0, 0, TAU); ctx.fill(); ctx.restore();
  if (o.topStyle === 'hoodie') { paint(P, c => { c.ellipse(nk[0], nk[1] + rad(0.01), rad(0.12), rad(0.06), 0, 0, TAU); }, V(shirt, 1.05), rad(0.06), false); }
  else if (o.topStyle === 'tee' || o.topStyle === 'pj') { ctx.fillStyle = C2(P, skin); ctx.beginPath(); ctx.ellipse(nk[0], nk[1] - rad(0.01), rad(0.055), rad(0.03), 0, 0, Math.PI); ctx.fill(); }
  for (const i of order) if (!(armD(i) > torsoZ)) { }
  for (const i of order) if (!(armD(i) > torsoZ)) drawArm(i);
  // ---------- head ----------
  const hf = [Math.sin(P.phi + (P.look || 0)), 0, Math.cos(P.phi + (P.look || 0))]; const s = clamp(hf[0] * CAM.right[0] + hf[2] * CAM.right[2], -1, 1), cz = -(hf[0] * cf[0] + hf[2] * cf[2]);
  const hc = [hd[0] + (P.tiltX || 0) * Rh, hd[1]];
  hairBack(P, o, hc, Rh, s, cz);
  paint(P, c => { c.ellipse(hc[0], hc[1], Rh * 0.97, Rh * 1.05, 0, 0, TAU); }, skin, Rh, true);
  if (Math.abs(s) > 0.35 || cz < 0.2) { const q = cz < -0.1 ? 0 : (s > 0 ? -1 : 1); ctx.fillStyle = C2(P, skin); ctx.beginPath(); ctx.ellipse(hc[0] + (cz < 0 ? (s > 0 ? 1 : -1) : -Math.sign(s)) * Rh * 0.92, hc[1] + Rh * 0.08, Rh * 0.16, Rh * 0.22, 0, 0, TAU); ctx.fill(); }
  faceV(P, o, hc, Rh, s, cz, P.ex);
  hairFront(P, o, hc, Rh, s, cz);
  if (P.headset) { ctx.strokeStyle = C1(P, [30, 32, 40]); ctx.lineWidth = Math.max(3, Rh * 0.12); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(hc[0], hc[1] - Rh * 0.12, Rh * 1.1, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke(); ctx.fillStyle = C1(P, [34, 36, 46]); for (const q of [-1, 1]) { if (cz > -0.1 && q * s > 0.7) continue; ctx.beginPath(); ctx.ellipse(hc[0] + q * Rh * 1.06 * Math.max(0.35, Math.abs(cz) * 0.9 + 0.1), hc[1] + Rh * 0.08, Rh * 0.2, Rh * 0.3, 0, 0, TAU); ctx.fill(); } if (cz > -0.1) { ctx.strokeStyle = C1(P, [30, 32, 40]); ctx.lineWidth = Math.max(2.5, Rh * 0.07); const sd = s >= 0 ? -1 : 1; ctx.beginPath(); ctx.moveTo(hc[0] + sd * Rh * 1.04, hc[1] + Rh * 0.2); ctx.quadraticCurveTo(hc[0] + sd * Rh * 0.9, hc[1] + Rh * 0.85, hc[0] + sd * Rh * 0.35 + s * Rh * 0.3, hc[1] + Rh * 0.78); ctx.stroke(); ctx.fillStyle = C1(P, [20, 20, 26]); ctx.beginPath(); ctx.arc(hc[0] + sd * Rh * 0.35 + s * Rh * 0.3, hc[1] + Rh * 0.78, Rh * 0.08, 0, TAU); ctx.fill(); } }
  if (P.cap) { ctx.fillStyle = C1(P, P.cap); ctx.beginPath(); ctx.ellipse(hc[0], hc[1] - Rh * 0.28, Rh * 1.04, Rh * 0.78, 0, Math.PI, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(hc[0] + s * Rh * 0.7, hc[1] - Rh * 0.2, Rh * 0.8, Rh * 0.16, 0, 0, TAU); ctx.fill(); }
  return { hand: [pz.tA, pz.tB], head: pz.head, pz };
}

function drawLie(P) {
  const o = P.o, pz = poseOf(P), k = pz.k, pj = proj, J = {};
  for (const n of ['pel', 'shA', 'shB', 'head', 'neck', 'tA', 'tB', 'elA', 'elB']) { J[n] = pj(pz[n]); if (!J[n]) return; }
  J.hips = pz.hips.map(pj); J.knees = pz.knees.map(pj); J.feet = pz.feet.map(pj); if ([...J.hips, ...J.knees, ...J.feet].some(v => !v)) return;
  const sc = CAM.F / J.pel[2] * k, rad = r => r * sc, S = a => [a[0], a[1]];
  for (let i = 0; i < 2; i++) { paint(P, c => { addHull(c, S(J.hips[i]), S(J.knees[i]), rad(0.085), rad(0.06)); addHull(c, S(J.knees[i]), S(J.feet[i]), rad(0.06), rad(0.045)); }, o.bottom, rad(0.08), false);
    const A = S(J.feet[i]); paint(P, c => { addHull(c, [A[0], A[1]], [A[0] + rad(0.1), A[1] + rad(0.02)], rad(0.05), rad(0.045)); }, o.shoes, rad(0.05), false); }
  const nk = S(J.neck), pe = S(J.pel);
  paint(P, c => { addHull(c, nk, pe, rad(0.19), rad(0.17)); addHull(c, S(J.shA), S(J.shB), rad(0.06), rad(0.06)); }, o.top, rad(0.17), false);
  for (const i of [0, 1]) { const sh = S(i ? J.shB : J.shA), el = S(i ? J.elB : J.elA), h = S(i ? J.tB : J.tA); paint(P, c => { addHull(c, sh, el, rad(0.06), rad(0.052)); addHull(c, el, h, rad(0.052), rad(0.04)); }, o.top, rad(0.06), false); paint(P, c => { addHull(c, h, [h[0] + (h[0] - el[0]) * 0.2, h[1] + (h[1] - el[1]) * 0.2], rad(0.036), rad(0.03)); }, o.skin, rad(0.04), false); }
  if (o.bandage) { const bx = lerp(nk[0], pe[0], 0.28), by = lerp(nk[1], pe[1], 0.28); ctx.fillStyle = '#f7f7f2'; ctx.beginPath(); ctx.roundRect(bx - rad(0.09), by - rad(0.07), rad(0.18), rad(0.14), rad(0.02)); ctx.fill(); ctx.strokeStyle = '#d8453f'; ctx.lineWidth = Math.max(2, rad(0.012)); ctx.beginPath(); ctx.moveTo(bx - rad(0.05), by); ctx.lineTo(bx + rad(0.05), by); ctx.stroke(); }
  const hd = S(J.head), R = 0.125 * k * CAM.F / J.head[2] * (o.sex === 'f' ? 0.94 : 1), dx = hd[0] - nk[0], dy = hd[1] - nk[1], dl = Math.hypot(dx, dy);
  paint(P, c => { addHull(c, nk, hd, rad(0.05), rad(0.045)); }, o.skin, rad(0.05), false);
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.rotate(dl > R * 0.4 ? Math.atan2(dx, -dy) : 0); const hc = [0, 0];
  hairBack(P, o, hc, R, 0.15, 0.95); paint(P, c => { c.ellipse(0, 0, R * 0.97, R * 1.05, 0, 0, TAU); }, o.skin, R, true);
  faceV(P, o, hc, R, 0.15, 0.95, P.ex); hairFront(P, o, hc, R, 0.15, 0.95); ctx.restore();
}
