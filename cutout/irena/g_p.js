// g_p.js — "V3" bodies: smooth tapered limbs, real shoulders/neck/hands, cel-shaded cloth.
'use strict';
const TAU = Math.PI * 2;
// hull of two circles, appended as a sub-path (consistent winding so many hulls fill as a union)
function addHull(ctx, a, b, ra, rb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  if (L < 1e-5 || L <= Math.abs(ra - rb)) { const big = ra >= rb ? a : b, r = Math.max(ra, rb); ctx.moveTo(big[0] + r, big[1]); ctx.arc(big[0], big[1], r, 0, TAU); return; }
  const ang = Math.atan2(dy, dx), al = Math.acos((ra - rb) / L);
  ctx.moveTo(a[0] + ra * Math.cos(ang + al), a[1] + ra * Math.sin(ang + al));
  ctx.arc(a[0], a[1], ra, ang + al, ang - al + TAU);
  ctx.arc(b[0], b[1], rb, ang - al, ang + al);
  ctx.closePath();
}
function splineSeg(ctx, p) { // catmull-rom through p, starting at p[0] (current point)
  const n = p.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = p[Math.max(i - 1, 0)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(i + 2, n - 1)];
    ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
}
// outline, base (shadow) colour, then a light-side copy shifted toward the light and clipped to the shape
function paintShape(ctx, build, lit, dark, out, ow, off) {
  ctx.beginPath(); build(ctx); ctx.lineJoin = 'round'; ctx.lineWidth = ow * 2; ctx.strokeStyle = out; ctx.stroke();
  ctx.fillStyle = dark; ctx.fill();
  if (off) {
    ctx.save(); ctx.beginPath(); build(ctx); ctx.clip();
    ctx.translate(off[0], off[1]); ctx.beginPath(); build(ctx); ctx.fillStyle = lit; ctx.fill(); ctx.restore();
  } else { ctx.fillStyle = lit; ctx.fill(); }
}

function bodyV3(E) {
  const { ctx, P, S, dp, cs, sn, lw, tone, pal, hip, feet, hipY, shY, lean, bob, m, ph, sit, fl, AK } = E;
  let { handR, handL } = E;
  const sex = P.sex || 'm', fem = sex === 'f', kid = sex === 'k', gm = P.garment || 'tunic';
  const wa = Math.abs(cs), sa = Math.abs(sn), seated = Math.max(sit, fl);
  const OUT = 'rgba(16,10,20,0.8)', ow = lw * 0.8, T = P.t || 0;
  const C = c => rgb(tone(c)), D = (c, a = 0.3) => rgb(tone(mixc(c, [12, 16, 40], a)));
  const sw = kid ? 0.8 : 1;
  const L0 = 0.5;                                   // light shift unit
  const limbPaint = (pts, rs, c, amt = 0.4, dk = 0.32) => paintShape(ctx, k => { for (let i = 0; i < pts.length - 1; i++) addHull(k, pts[i], pts[i + 1], rs[i], rs[i + 1]); }, C(c), D(c, dk), OUT, ow, [-L0 * amt * rs[0] * 0.8, L0 * amt * rs[0] * 0.55]);
  // ---------- measurements ----------
  const TW = fem ? { sh: [0.165, 0.088], ch: [0.15, 0.108], wa: [0.108, 0.085], hi: [0.165, 0.105] } : kid ? { sh: [0.128, 0.082], ch: [0.12, 0.088], wa: [0.108, 0.082], hi: [0.125, 0.088] } : { sh: [0.2, 0.105], ch: [0.185, 0.12], wa: [0.158, 0.108], hi: [0.168, 0.108] };
  const hwf = a => Math.hypot(cs * a[0], sn * a[1]);
  const swx = TW.sh[0] - 0.005;                      // shoulder joint, lateral
  const sh = [[swx, shY - 0.012, lean], [-swx, shY - 0.012, lean]];
  const waistY = lerp(hipY + 0.2, hipY + 0.08, seated);
  const hemBase = { dress: 0.36, tunic: kid ? 0.42 : 0.58, field: 0.52, robe: 0.3, gown: 0.12 }[gm] || 0.5;
  const hemY = lerp(hemBase, hipY - 0.06, Math.max(sit * 0.92, fl));
  const cx = y => -sn * lean * clamp((y - hipY) / (shY - hipY), 0, 1.25);
  const sway = Math.sin(ph) * m;
  // ---------- legs ----------
  const legs = [0, 1].map(i => { const [kn, en] = ik(hip[i], feet[i], 0.45, 0.45, [0.1, lerp(0, 0.9, seated), 1]); return { hp: hip[i], kn, en, d: dp(hip[i][0], hip[i][2]), lift: feet[i][1] - AK }; }).sort((a, b) => a.d - b.d);
  const legCol = fem ? mixc(pal.skin, pal.trou, 0.62) : pal.trou;
  const dir = (-sn) >= 0 ? 1 : -1, flen = (0.1 + 0.13 * sa) * (kid ? 0.85 : 1);
  const skirty = gm === 'dress' || gm === 'robe' || gm === 'gown';
  for (const L of legs) {
    const H = S(...L.hp), K = S(...L.kn), A = S(...L.en);
    const rt = (fem ? 0.075 : kid ? 0.065 : 0.088) * (1), rk = rt * 0.72, ra = rt * 0.5;
    limbPaint([H, K, A], [rt, rk, ra], legCol, 0.4);
    if (!fem && !kid) { ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(H[0] + 0.01, H[1] - 0.05); ctx.lineTo(K[0] + 0.0, K[1] + 0.02); ctx.stroke(); }
    // shoe: leather, rounded toe, small heel
    const gy = A[1] - AK, heel = [A[0] - dir * flen * 0.38, gy + 0.042], toe = [A[0] + dir * flen * 0.8, gy + 0.034 - Math.min(0.03, L.lift * 0.9)], ank = [A[0], A[1] - 0.012];
    paintShape(ctx, k => { addHull(k, ank, heel, 0.04, 0.043); addHull(k, heel, toe, 0.043, 0.032); }, C(pal.boot), D(pal.boot, 0.45), OUT, ow, [-0.006, 0.01]);
    ctx.strokeStyle = 'rgba(6,6,10,0.85)'; ctx.lineWidth = lw * 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(heel[0], gy + 0.004); ctx.lineTo(toe[0], toe[1] - 0.028); ctx.stroke();
    if (fem) { ctx.fillStyle = D(pal.boot, 0.6); ctx.beginPath(); ctx.rect(heel[0] - dir * 0.03 - 0.014, gy, 0.028, 0.03); ctx.fill(); }
  }
  // seated skirts / coats drape the thighs
  if (seated > 0.5 && (skirty || gm === 'tunic' || gm === 'field')) {
    const Lg = legs; for (const L of Lg) { const H = S(...L.hp), K = S(...L.kn); limbPaint([H, K], [0.098, 0.078], skirty ? pal.coat : pal.trou, 0.35); }
  }
  // ---------- arms (shoulder joint, elbow, wrist, hand) ----------
  const lateral = fem ? 0.06 : 0.075;
  const arms = [0, 1].map(i => {
    const shp = sh[i], hd = i === 0 ? handR : handL; const [el3] = ik(shp, hd, 0.3, 0.3, [i === 0 ? 0.32 : -0.32, -0.55, -0.8]);
    return { i, sh: shp, el: el3, hd, d: dp(shp[0], shp[2]) + dp(hd[0], hd[2]) * 0.5 };
  }).sort((a, b) => a.d - b.d);
  const rs0 = fem ? 0.05 : kid ? 0.044 : 0.06, re0 = rs0 * 0.86, rw0 = rs0 * 0.62;
  const drawArm = A => {
    const a = S(...A.sh), e = S(...A.el), h = S(...A.hd); let ux = h[0] - e[0], uy = h[1] - e[1]; const ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
    const w = [h[0] - ux * 0.058, h[1] - uy * 0.058];
    limbPaint([a, e, w], [rs0, re0, rw0], pal.coat, 0.42);
    // cuff
    const cf = C(P.trimC || pal.trim); ctx.strokeStyle = cf; ctx.lineWidth = lw * 2.2; ctx.lineCap = 'round'; const px = -uy, py = ux; ctx.beginPath(); ctx.moveTo(w[0] + px * rw0 * 0.95, w[1] + py * rw0 * 0.95); ctx.lineTo(w[0] - px * rw0 * 0.95, w[1] - py * rw0 * 0.95); ctx.stroke();
    // hand: palm + fingers + thumb
    const pc = [h[0] - ux * 0.012, h[1] - uy * 0.012], tip = [h[0] + ux * 0.05, h[1] + uy * 0.05], side = (cx(shY) - h[0]) >= 0 ? 1 : -1;
    const tb = [pc[0] + px * side * 0.03, pc[1] + py * side * 0.03], tt = [pc[0] + px * side * 0.045 + ux * 0.045, pc[1] + py * side * 0.045 + uy * 0.045];
    const hs = kid ? 0.85 : fem ? 0.92 : 1;
    paintShape(ctx, k => { addHull(k, w, pc, 0.03 * hs, 0.037 * hs); addHull(k, pc, tip, 0.036 * hs, 0.024 * hs); addHull(k, tb, tt, 0.014 * hs, 0.012 * hs); }, C(pal.skin), D(pal.skin, 0.25), OUT, ow * 0.9, [-0.006, 0.008]);
    ctx.strokeStyle = D(pal.skin, 0.2); ctx.lineWidth = lw * 0.6; ctx.beginPath();
    for (const q of [-0.012, 0.0, 0.012]) { ctx.moveTo(pc[0] + ux * 0.03 + px * q, pc[1] + uy * 0.03 + py * q); ctx.lineTo(tip[0] + px * q * 0.8, tip[1] + py * q * 0.8); } ctx.stroke();
  };
  arms.filter(a => a.d < 0).forEach(drawArm);
  // ---------- torso ----------
  const rows = [];
  const hwNeck = 0.058;
  rows.push({ y: shY + 0.05, hw: hwNeck }, { y: shY + 0.02, hw: hwf(TW.sh) * 0.72 }, { y: shY - 0.03, hw: hwf(TW.sh) * 1.0 }, { y: lerp(shY, waistY, 0.45), hw: hwf(TW.ch) }, { y: waistY, hw: hwf(TW.wa) }, { y: hipY + 0.02, hw: hwf(TW.hi) });
  const hipW = hwf(TW.hi);
  let hemW;
  if (gm === 'dress' || gm === 'gown') hemW = Math.hypot(cs * (fem ? 0.27 : 0.2), sn * 0.185);
  else if (gm === 'robe') hemW = hipW * 1.4;
  else hemW = hipW * (gm === 'field' ? 1.16 : 1.14);
  if (seated > 0.5) hemW = hipW * 1.25;
  if (skirty) rows.push({ y: lerp(hipY, hemY, 0.45), hw: lerp(hipW, hemW, 0.45) });
  else rows.push({ y: lerp(hipY, hemY, 0.5), hw: hipW * 1.08 });
  const hs2 = 0.02 * sway;
  const Lp = rows.map(r => [cx(r.y) - r.hw, r.y]), Rp = rows.map(r => [cx(r.y) + r.hw, r.y]);
  const hl = [cx(hemY) - hemW + hs2 * 1.2, hemY + 0.012 * sway], hr = [cx(hemY) + hemW + hs2 * 1.2, hemY - 0.012 * sway];
  Lp.push(hl); Rp.push(hr);
  const torso = k => { k.moveTo(Lp[0][0], Lp[0][1]); splineSeg(k, Lp); k.quadraticCurveTo(cx(hemY) + hs2 * 1.2, hemY - 0.02, hr[0], hr[1]); splineSeg(k, Rp.slice().reverse()); k.closePath(); };
  const mainC = pal.coat;
  paintShape(ctx, torso, C(mainC), D(mainC, 0.34), OUT, ow, [-0.03 * (kid ? 0.7 : 1), 0.012]);
  ctx.save(); ctx.beginPath(); torso(ctx); ctx.clip();
  const fz = cs > 0.2, bx = -sn * (fem ? 0.09 : 0.105);   // centre-front line
  // bodice / waistband / folds
  if (gm === 'dress') {
    const bc = P.bodice || pal.coatD; ctx.fillStyle = C(bc); ctx.fillRect(-1, waistY, 2, shY - waistY + 0.2);
    ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(-1, waistY, 2, 0.0);
    ctx.fillStyle = C(P.belt || pal.coatD); ctx.fillRect(-1, waistY - 0.022, 2, 0.044);
    ctx.fillStyle = D(mainC, 0.4); for (let q = -3; q <= 3; q++) { const xx = cx(hemY) + q * hemW * 0.3; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(cx(waistY) + q * 0.03, waistY - 0.02); ctx.quadraticCurveTo(xx * 0.7, (waistY + hemY) / 2, xx, hemY - 0.01); ctx.lineTo(xx + 0.03, hemY - 0.01); ctx.quadraticCurveTo(xx * 0.7 + 0.01, (waistY + hemY) / 2, cx(waistY) + q * 0.03 + 0.02, waistY - 0.02); ctx.fill(); ctx.globalAlpha = 1; }
    ctx.fillStyle = C(P.trimC || pal.trim); ctx.fillRect(-1, hemY - 0.0, 2, 0.032);
  } else if (gm === 'tunic') {
    ctx.fillStyle = C(pal.coatD); ctx.fillRect(-1, hemY - 0.0, 2, kid ? 0.04 : 0.025);
    if (!kid) { ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(-1, waistY - 0.015, 2, 0.03); }
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (const sd of [-1, 1]) ctx.fillRect(cx(hipY) + sd * hipW * 0.45 - 0.03, hipY - 0.12, 0.06, 0.1);   // pockets
  } else if (gm === 'field') {
    ctx.fillStyle = C(P.belt || [30, 28, 26]); ctx.fillRect(-1, waistY - 0.03, 2, 0.06);
    ctx.fillStyle = 'rgba(0,0,0,0.16)'; for (const sd of [-1, 1]) ctx.fillRect(cx(shY) + sd * 0.1 - 0.05, shY - 0.2, 0.1, 0.09);  // breast pockets
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (const sd of [-1, 1]) ctx.fillRect(cx(hipY) + sd * hipW * 0.5 - 0.05, hipY - 0.02, 0.1, 0.11);
  } else if (gm === 'robe') {
    ctx.fillStyle = C(P.belt || [14, 14, 16]); ctx.fillRect(-1, waistY - 0.03, 2, 0.06);
    ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fillRect(cx(shY) - 0.12, shY - 0.12, 0.05, 0.4);
  }
  // soft cloth shadow under the chest and at the waist
  const sg = ctx.createLinearGradient(0, waistY + 0.05, 0, waistY - 0.1); sg.addColorStop(0, 'rgba(0,0,0,0.0)'); sg.addColorStop(1, 'rgba(0,0,0,0.0)');
  // front closure line + buttons
  if (cs > 0.12) {
    ctx.strokeStyle = 'rgba(10,8,16,0.55)'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(bx, shY + 0.02); ctx.lineTo(bx * 1.05, hemY + 0.01); ctx.stroke();
    ctx.fillStyle = C(pal.gold || [200, 170, 90]); const nb = gm === 'robe' ? 6 : 4; for (let q = 0; q < nb; q++) { const yy = shY - 0.06 - q * (gm === 'robe' ? 0.075 : (gm === 'dress' ? 0.045 : 0.07)); if (yy < waistY - 0.35 && gm !== 'robe') break; ctx.beginPath(); ctx.arc(bx + (gm === 'robe' ? 0.04 : 0), yy, 0.012, 0, TAU); ctx.fill(); if (gm === 'robe') { ctx.beginPath(); ctx.arc(bx - 0.04, yy, 0.012, 0, TAU); ctx.fill(); } }
  }
  ctx.restore();
  // belt buckle
  if ((gm === 'field' || gm === 'robe') && cs > 0.2) { ctx.fillStyle = C(pal.gold || [190, 170, 100]); ctx.fillRect(bx - 0.02, waistY - 0.03, 0.04, 0.06); ctx.strokeStyle = OUT; ctx.lineWidth = lw * 0.7; ctx.strokeRect(bx - 0.02, waistY - 0.03, 0.04, 0.06); }
  // ---------- neck ----------
  const nTop = [cx(shY) * 0.9, shY + 0.15 + 0.0], nBase = [cx(shY + 0.03), shY + 0.02];
  const rn = fem ? 0.036 : kid ? 0.034 : 0.046;
  limbPaint([nBase, nTop], [rn * 1.08, rn], pal.skin, 0.2, 0.34);
  // collar
  const tc = P.trimC || pal.trim;
  if (gm === 'dress' || (kid && gm === 'tunic')) {
    ctx.fillStyle = C(tc); ctx.strokeStyle = OUT; ctx.lineWidth = lw * 0.8;
    for (const sd of [-1, 1]) { const cxn = cx(shY) + sd * (0.05 * Math.max(wa, 0.35)), cy = shY + 0.018; ctx.beginPath(); ctx.ellipse(cxn, cy - 0.005, 0.05 * Math.max(wa, 0.55), 0.028, sd * 0.45, 0, TAU); ctx.fill(); ctx.stroke(); }
  } else if (gm === 'field' || gm === 'tunic') {
    ctx.fillStyle = C(gm === 'field' ? pal.coatD : pal.coatD); ctx.strokeStyle = OUT; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.ellipse(cx(shY), shY + 0.025, Math.max(0.05, 0.075 * (wa + 0.35)), 0.034, 0, 0, TAU); ctx.fill(); ctx.stroke();
    if (cs > 0.15 && gm === 'tunic' && !kid) { ctx.fillStyle = C(tc); ctx.beginPath(); ctx.moveTo(cx(shY) - 0.045, shY + 0.03); ctx.lineTo(cx(shY) + 0.045, shY + 0.03); ctx.lineTo(cx(shY) + 0.0, shY - 0.09); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  } else if (gm === 'robe') {
    ctx.fillStyle = C(pal.coatD); ctx.strokeStyle = OUT; ctx.lineWidth = lw * 0.8; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx(shY) + sd * 0.03, shY + 0.045); ctx.lineTo(cx(shY) + sd * 0.12 * (wa + 0.2), shY - 0.01); ctx.lineTo(cx(shY) + sd * 0.03 * 0.6, shY - 0.16); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  }
  arms.filter(a => a.d >= 0).forEach(drawArm);
  return { top: shY + 0.05, wa, wide: 1.22, hx: nTop[0], neckTop: nTop };
}
