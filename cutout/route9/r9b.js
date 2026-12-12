// ROUTE 9 — puppets, inserts, word-timed camera director, frame renderer.
'use strict';
// ---------- narration timing ----------
const WORDS = []; (window.TIMING ? window.TIMING.beats : []).forEach(b => b.words.forEach(w => WORDS.push({ n: w.w.toLowerCase().replace(/[^a-z0-9'-]/g, ''), s: w.s, e: w.e })));
function tw(spec, off = 0) { const [w, k] = spec.split('#'); const n = w.toLowerCase().replace(/[^a-z0-9'-]/g, ''); let c = +(k || 0); for (const x of WORDS) if (x.n === n) { if (c === 0) return x.s + off; c--; } console.error('word not found', spec); return 0 + off; }
const DUR = window.TIMING ? window.TIMING.duration + 0.4 : 70.7;

// ---------- bus & character kinematics ----------
const SEGS = [[0, 3.0, -66, -4.2, 'out'], [3.0, 4.5, -4.2, -4.2, 'lin'], [4.5, 7.0, -4.2, 130, 'in'], [7.0, 12.9, -66, -4.2, 'out'], [12.9, 17.2, -4.2, -4.2, 'lin'], [17.2, 19.9, -4.2, 40, 'io'], [19.9, 22.4, 40, 40, 'lin']];
const TL = [[22.4, 23.4, 3.5], [27.3, 30.1, 11]];
function busState(t) {
  for (const [a, b, rate] of TL) if (t >= a && t < b) return { z: -62 + (((t - a) * rate) % 1) * 124, brake: 0 };
  for (const [a, b, z0, z1, e] of SEGS) if (t >= a && t < b) { const u = (t - a) / (b - a); const k = e === 'out' ? 1 - (1 - u) ** 3 : e === 'in' ? u ** 3 : e === 'io' ? u * u * (3 - 2 * u) : u; return { z: lerp(z0, z1, k), brake: (e === 'out' && u > 0.6) || (e === 'io' && u > 0.7) ? 1 : 0 }; }
  const tb = tw('pulls'), tstop = tb + 2.1;
  if (t < tb) return { z: 40 + 12 * (t - 22.4), brake: 0 };
  if (t < tstop) { const u = (t - tb) / 2.1; return { z: 40 + 12 * (tb - 22.4) + 12 * 2.1 * (u - u * u / 2), brake: 1 }; }
  return { z: 40 + 12 * (tb - 22.4) + 12.6, brake: 0 };
}
const SEAT = [0.8, 0.35, 2.8], DRIVER = [0.8, 0.35, 4.0];
function lilyState(t) {
  const bz = busState(t).z, B = (x, y, z) => [x + ST.bx, y, z + bz];
  const T = { // keyframed times from the narration
    board1: tw('boards', 0), step: tw('steps'), drops: tw('drops'), sits: tw('sits'), end: tw('end'), steps2: tw('steps#1'), van: tw('vanishes'), esc0: tw('Night')
  };
  const stand = (pos, phi, extra = {}) => Object.assign({ pos, phi, m: 0, ph: 0, sit: 0, hood: 1, vis: 1 }, extra);
  const walk = (a, b, u, t0, t1, extra = {}) => { const d = Math.hypot(b[0] - a[0], b[2] - a[2]), pos = [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; const ramp = Math.min(1, (t - t0) / 0.15, (t1 - t) / 0.15); return Object.assign({ pos, phi: Math.atan2(b[0] - a[0], b[2] - a[2]), m: clamp(ramp, 0.25, 1), ph: d * u / 0.75 * Math.PI + 1.0, sit: 0, hood: 1, vis: 1 }, extra); };
  const W0 = [-3.6, 0, 0.8];
  const doorW = [-3.1, 0, bz + 4.1];
  const run = (t0, t1, fn) => { const u = clamp((t - t0) / (t1 - t0), 0, 1); return fn(u); };
  const bstop = busState(0).z; // unused
  // ----- hook night -----
  if (t < 3.3) return stand(W0, Math.PI);
  if (t < 4.15) return run(3.3, 4.15, u => walk(W0, [-3.1, 0, -0.1], u, 3.3, 4.15));
  if (t < 4.5) return run(4.15, 4.5, u => walk(B(-1.4, 0.35 * sstep(0, 1, u) * 0 + 0, 4.1).map((v, i) => i === 1 ? 0 : v), B(-0.4, 0.35, 3.6), u, 4.15, 4.5, { pos: (() => { const a = B(-1.4, 0, 4.1), b = B(-0.4, 0.35, 3.6); return [lerp(a[0], b[0], u), 0.35 * sstep(0, 0.5, u), lerp(a[2], b[2], u)]; })() }));
  if (t < 7.0) return stand(B(...SEAT), 0, { sit: 1 });
  if (t < 10.3) return stand(W0, Math.PI, { vis: 0 });
  // ----- setup night -----
  if (t < T.step) return stand(W0, Math.PI);
  const walkToDoor = T.step, atDoor = T.step + 0.85;
  if (t < atDoor) return run(walkToDoor, atDoor, u => { const w = walk(W0, [-3.1, 0, -0.1], u, walkToDoor, atDoor); w.pos[1] = 0.35 * sstep(0.7, 1, u); return w; });
  const toBox = atDoor + 0.5;
  if (t < toBox) return run(atDoor, toBox, u => walk(B(-1.4, 0.35, 4.1), B(-0.7, 0.35, 4.15), u, atDoor, toBox));
  const boxDone = tw('box,') + 0.7;
  if (t < boxDone) return stand(B(-0.7, 0.35, 4.15), 0, { drop: sstep(T.drops + 0.3, T.drops + 0.6, t) * (1 - sstep(T.drops + 1.1, T.drops + 1.4, t)) });
  if (t < boxDone + 0.4) return run(boxDone, boxDone + 0.4, u => walk(B(-0.7, 0.35, 4.15), B(0.0, 0.35, 3.4), u, boxDone, boxDone + 0.4));
  if (t < T.sits) return run(boxDone + 0.4, T.sits, u => walk(B(0.0, 0.35, 3.4), B(0.8, 0.35, 2.95), u, boxDone + 0.4, T.sits));
  if (t < T.sits + 0.9) return stand(B(...SEAT), 0, { sit: sstep(T.sits, T.sits + 0.9, t) });
  if (t < 19.5) return stand(B(...SEAT), 0, { sit: 1 });
  if (t < 19.9) return stand(B(...SEAT), 0, { sit: 1 - sstep(19.5, 19.9, t) });
  if (t < 20.25) return run(19.9, 20.25, u => walk(B(...SEAT), B(0, 0.35, 3.5), u, 19.9, 20.25));
  if (t < 20.6) return run(20.25, 20.6, u => walk(B(0, 0.35, 3.5), B(-1.35, 0.35, 4.1), u, 20.25, 20.6));
  if (t < 21.8) return run(20.6, 21.8, u => { const a = [-3.05, 0.35, 44.1], b = [-8.5, 0, 52]; const w = walk(a, b, u, 20.6, 21.8); w.pos[1] = 0.35 * (1 - sstep(0, 0.25, u)); w.vis = 1 - sstep(0.45, 1, u); return w; });
  if (t < 22.4) return stand(W0, Math.PI, { vis: 0 });
  // ----- rest of the film: seated, hood up until she answers -----
  const hoodDown = tw('dad', 0) - 0.15;
  return stand(B(...SEAT), 0, { sit: 1, hood: 1 - sstep(hoodDown, hoodDown + 0.55, t) });
}

// ---------- puppet ----------
function ik(a, b, l1, l2, bend) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const L = Math.hypot(...d) || 1e-4; const Lc = Math.min(L, l1 + l2 - 0.001); const u = d.map(x => x / L);
  const x = (l1 * l1 - l2 * l2 + Lc * Lc) / (2 * Lc), hh = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  let bv = [bend[0] - dot(bend, u) * u[0], bend[1] - dot(bend, u) * u[1], bend[2] - dot(bend, u) * u[2]]; const bl = Math.hypot(...bv) || 1; bv = bv.map(v => v / bl);
  return [[a[0] + u[0] * x + bv[0] * hh, a[1] + u[1] * x + bv[1] * hh, a[2] + u[2] * x + bv[2] * hh], [a[0] + u[0] * Lc, a[1] + u[1] * Lc, a[2] + u[2] * Lc]];
}
const PAL = {
  marcus: { coat: [44, 66, 108], coatD: [30, 46, 80], trou: [38, 38, 50], skin: [168, 114, 82], boot: [34, 28, 26], trim: [200, 190, 150], hair: [150, 150, 152] },
  lily: { coat: [244, 196, 40], coatD: [196, 146, 20], trou: [52, 72, 112], skin: [196, 140, 104], boot: [44, 36, 34], trim: [250, 244, 220], hair: [26, 20, 24] },
};
function drawPuppet(P) {
  if (P.vis <= 0.01) return;
  const pal = PAL[P.kind], k = P.k || 1, sit = P.sit || 0, m = P.m || 0, ph = P.ph || 0;
  const root = proj(P.pos); if (!root) return;
  const s = CAM.F / root[2] * k;
  const ψ = Math.atan2(CAM.C[0] - P.pos[0], CAM.C[2] - P.pos[2]) - P.phi, cs = Math.cos(ψ), sn = Math.sin(ψ);
  const S = (lx, ly, lz) => [-cs * lx - sn * lz, ly];
  const dp = (lx, lz) => -sn * lx + cs * lz;
  const lw = Math.max(0.016, 2.4 / s);
  ctx.save(); ctx.globalAlpha = P.vis; ctx.translate(root[0], root[1]); ctx.scale(s, -s);
  // shadow
  const el = clamp(CAM.C[1] / Math.max(0.5, Math.hypot(CAM.C[0] - P.pos[0], CAM.C[2] - P.pos[2])), 0.12, 1);
  if (sit < 0.5) { ctx.save(); ctx.scale(1, el); ctx.fillStyle = 'rgba(2,4,12,0.5)'; ctx.beginPath(); ctx.ellipse(0, 0, 0.4, 0.28, 0, 0, 7); ctx.fill(); ctx.restore(); }
  const bob = (0.02 * Math.abs(Math.sin(ph)) * m + 0.005 * Math.sin(P.t * 2)) * (1 - sit);
  const hipY = lerp(0.9 / 1 + bob, 0.5, sit), shY = hipY + lerp(0.38, 0.4, sit), lean = 0.06 * sit;
  const hip = [[0.12, hipY, 0], [-0.12, hipY, 0]];
  const foot = p => [Math.sin(p) * 0.3 * m, Math.max(0, Math.cos(p)) * 0.13 * m];
  const fR = foot(ph), fL = foot(ph + Math.PI);
  const feet = [[0.13, lerp(fR[1], 0, sit), lerp(fR[0], 0.5, sit)], [-0.13, lerp(fL[1], 0, sit), lerp(fL[0], 0.45, sit)]];
  const sh = [[0.2, shY, lean], [-0.2, shY, lean]];
  const swing = Math.sin(ph) * m;
  let handR = [0.3, 0.84 + bob, 0.1 - 0.2 * swing], handL = [-0.3, 0.84 + bob, 0.1 + 0.2 * swing];
  if (P.hands === 'wheel') { const tr = (P.shake || 0) * 0.012; handR = [0.19 + Math.sin(P.t * 40) * tr, 0.72 + Math.cos(P.t * 37) * tr, 0.45 / k]; handL = [-0.19 + Math.cos(P.t * 43) * tr, 0.72 + Math.sin(P.t * 35) * tr, 0.45 / k]; }
  if (sit > 0.5 && P.hands !== 'wheel') { handR = [0.17, 0.58, 0.28]; handL = [-0.17, 0.58, 0.28]; }
  if (P.drop) { handR = [lerp(handR[0], 0.24, P.drop), lerp(handR[1], 1.0, P.drop), lerp(handR[2], 0.42, P.drop)]; }
  if (sit < 0.5 && m < 0.05 && P.hands !== 'wheel') { handR[1] += 0.01 * Math.sin(P.t * 1.7); }
  const limb = (a, b, w, col) => { ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = w + lw * 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = rgb(col); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const night = (c, g = 1) => mixc(c, [18, 26, 56], 0.0 * g);
  const lt = P.light !== undefined ? P.light : 1;
  const tone = c => [c[0] * (0.62 + 0.38 * lt), c[1] * (0.64 + 0.36 * lt), c[2] * (0.72 + 0.28 * lt) + 14 * (1 - lt)];
  const legs = [0, 1].map(i => { const [kn, en] = ik(hip[i], feet[i], 0.47, 0.47, [0.1, lerp(0, 0.9, sit), 1]); return { hp: hip[i], kn, en, d: dp(hip[i][0], hip[i][2]) }; }).sort((a, b) => a.d - b.d);
  for (const L of legs) {
    const H0 = S(...L.hp), K0 = S(...L.kn), E0 = S(...L.en);
    limb(H0, K0, 0.14, tone(pal.trou)); limb(K0, E0, 0.115, tone(pal.trou));
    ctx.fillStyle = rgb(tone(pal.boot)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(E0[0] + (-sn * 0.07), E0[1] + 0.03, 0.09 + 0.06 * Math.abs(sn), 0.06, 0, 0, 7); ctx.fill(); ctx.stroke();
  }
  const arms = [0, 1].map(i => { const shp = sh[i], hd = i === 0 ? handR : handL; const [el2] = ik(shp, hd, 0.3, 0.3, [i === 0 ? 0.7 : -0.7, -0.4, -0.7]); return { i, sh: shp, el: el2, hd, d: dp(shp[0], shp[2]) + dp(hd[0], hd[2]) * 0.5 }; }).sort((a, b) => a.d - b.d);
  const drawArm = A => { const a = S(...A.sh), e = S(...A.el), h = S(...A.hd); limb(a, e, 0.115, tone(pal.coat)); limb(e, h, 0.095, tone(pal.coatD)); ctx.fillStyle = rgb(tone(pal.skin)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(h[0], h[1], 0.058, 0, 7); ctx.fill(); ctx.stroke(); };
  arms.filter(a => a.d < 0).forEach(drawArm);
  // torso (coat)
  const wa = Math.abs(cs), wide = P.kind === 'marcus' ? 1.28 : 1.0;
  const shw = lerp(0.12, 0.21, wa) * wide; let hmw = lerp(0.2, 0.36, wa) * wide * (P.kind === 'lily' ? 1.0 : 0.9); hmw = lerp(hmw, shw * 1.22, sit);
  const top = shY + 0.02, hemY = lerp(0.4, hipY - 0.1, sit * 0.9) - (P.kind === 'lily' ? 0 : 0.12 * (1 - sit));
  const hemZ = (-0.08 * m - 0.02 * Math.sin(P.t * 3)) * (1 - sit), hx = -sn * hemZ + (-sn * lean * 0);
  ctx.beginPath(); ctx.moveTo(-shw + (-sn * lean), top); ctx.quadraticCurveTo(-shw - 0.05 * wide, lerp(0.95, hipY + 0.05, sit), -hmw + hx, hemY);
  const nz = 6; for (let q = 0; q <= nz; q++) { const u = q / nz; ctx.lineTo(lerp(-hmw, hmw, u) + hx, hemY + (P.kind === 'lily' ? (q % 2 ? -0.03 : 0.01) : 0) + 0.012 * Math.sin(P.t * 4 + q)); }
  ctx.quadraticCurveTo(shw + 0.05 * wide, lerp(0.95, hipY + 0.05, sit), shw + (-sn * lean), top); ctx.closePath();
  const cg = ctx.createLinearGradient(-hmw, 0, hmw, 0); cg.addColorStop(0, rgb(tone(pal.coatD))); cg.addColorStop(0.5, rgb(tone(pal.coat))); cg.addColorStop(1, rgb(tone(mixc(pal.coat, pal.coatD, 0.4))));
  ctx.fillStyle = cg; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); // interior-lamp warm wash
  const wg = ctx.createLinearGradient(0, top, 0, hemY); wg.addColorStop(0, `rgba(255,190,110,${0.16 * lt})`); wg.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = wg; ctx.fillRect(-1, -1, 2, 3);
  if (P.kind === 'lily') { // raincoat shine streaks + toggles
    ctx.strokeStyle = 'rgba(255,250,210,0.35)'; ctx.lineWidth = lw * 2; ctx.beginPath(); ctx.moveTo(-shw * 0.5, top - 0.05); ctx.lineTo(-hmw * 0.7, hemY + 0.1); ctx.stroke();
  } ctx.restore();
  ctx.strokeStyle = 'rgba(6,8,20,0.75)'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); if (cs > 0.1) { const x = -sn * 0.12; ctx.moveTo(x, top - 0.02); ctx.lineTo(x * 1.2, hemY + 0.05); } else if (cs < -0.1) { ctx.moveTo(sn * 0.12, top - 0.02); ctx.lineTo(sn * 0.12, hemY + 0.05); } ctx.stroke();
  if (cs > 0.2 && P.kind === 'marcus') { ctx.fillStyle = rgb(pal.trim); for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.arc(-sn * 0.12 + 0.045 * cs, top - 0.1 - q * 0.12, 0.016, 0, 7); ctx.fill(); } }
  if (P.kind === 'lily' && cs > 0.2) { ctx.fillStyle = rgb(pal.trim); for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.arc(-sn * 0.12 + 0.04, top - 0.12 - q * 0.13, 0.016, 0, 7); ctx.fill(); } }
  arms.filter(a => a.d >= 0).forEach(drawArm);
  // collar
  ctx.fillStyle = rgb(tone(P.kind === 'lily' ? pal.coatD : pal.trim)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, top - 0.02, lerp(0.12, 0.19, wa) * wide, 0.06, 0, 0, 7); ctx.fill(); ctx.stroke();
  // ---- head ----
  const hc = [0, top + 0.22 + 0.008 * Math.sin(P.t * 2.2)];
  const hy = P.hy || 0; const ψh = ψ - hy, csh = Math.cos(ψh), snh = Math.sin(ψh);
  const tilt = (P.tilt || 0) + 0.04 * Math.sin(P.t * 0.8);
  ctx.save(); ctx.translate(hc[0] + (-sn * 0.0), hc[1]); ctx.rotate(tilt);
  const hood = P.kind === 'lily' ? (P.hood === undefined ? 1 : P.hood) : 0;
  const skin = tone(pal.skin), hairc = tone(pal.hair);
  const faceVis = clamp((csh + 0.05) / 0.25, 0, 1);
  const fx = -snh * 0.14, fwid = 0.2 * clamp(0.3 + csh * 0.75, 0.2, 1);
  // lily hair back + hood roll
  if (P.kind === 'lily') {
    ctx.fillStyle = rgb(hairc); ctx.strokeStyle = INK; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.ellipse(0, -0.0, 0.25, 0.27, 0, 0, 7); ctx.fill(); ctx.stroke();
    const swing = Math.sin(P.t * 1.5) * 0.01; ctx.beginPath(); ctx.moveTo(-0.2, -0.05); ctx.quadraticCurveTo(-0.26 + swing, -0.3, -0.18, -0.46); ctx.lineTo(-0.08, -0.4); ctx.lineTo(-0.1, -0.05); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.2, -0.05); ctx.quadraticCurveTo(0.26 - swing, -0.3, 0.18, -0.46); ctx.lineTo(0.08, -0.4); ctx.lineTo(0.1, -0.05); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  if (P.kind === 'marcus') { const hw0 = 0.2 * clamp(0.6 + Math.abs(csh) * 0.4, 0.6, 1); ctx.fillStyle = rgb(skin); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.ellipse(0, -0.03, hw0 + 0.01, 0.215, 0, 0, 7); ctx.fill(); ctx.stroke(); if (faceVis < 1) { ctx.globalAlpha *= (1 - faceVis); ctx.fillStyle = rgb(hairc); ctx.beginPath(); ctx.ellipse(0, -0.02, hw0 + 0.01, 0.2, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -0.16, hw0 * 0.8, 0.1, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; } ctx.fillStyle = rgb(skin); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 0.215 * clamp(0.5 + Math.abs(csh) * 0.5, 0.5, 1), -0.03, 0.04, 0.06, 0, 0, 7); ctx.fill(); ctx.stroke(); } }
  if (faceVis > 0) {
    ctx.save(); ctx.globalAlpha *= faceVis;
    ctx.fillStyle = rgb(skin); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.ellipse(fx, -0.03, fwid * (P.kind === 'marcus' ? 1.1 : 0.96), 0.215, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.ellipse(fx, -0.03, fwid * (P.kind === 'marcus' ? 1.1 : 0.96), 0.215, 0, 0, 7); ctx.clip();
    const wl = ctx.createRadialGradient(fx, -0.02, 0.02, fx, -0.02, 0.32); wl.addColorStop(0, `rgba(255,190,110,${0.28 * lt})`); wl.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = wl; ctx.fillRect(-1, -1, 2, 2);
    if (hood > 0.01) { const sg = ctx.createLinearGradient(0, 0.2, 0, -0.25); sg.addColorStop(0, `rgba(10,8,22,${0.12 * hood})`); sg.addColorStop(0.5, `rgba(10,8,22,${0.55 * hood})`); sg.addColorStop(1, `rgba(10,8,22,${0.8 * hood})`); ctx.fillStyle = sg; ctx.fillRect(-1, -1, 2, 2); }
    ctx.restore();
    const ex = P.expr || {}; const wideE = ex.wide || 0, smile = ex.smile || 0, sad = ex.sad || 0, tear = ex.tear || 0;
    const blinkT = (P.t % 3.3); const blink = blinkT > 3.15 ? 1 - Math.abs((blinkT - 3.225) / 0.075) : 0; const op = 1 - clamp(blink, 0, 1) * 0.92 - (ex.closed || 0) * 0.9;
    const esz = 1 + 0.3 * wideE, look = ex.look || [0, 0];
    const eyeA = 1 - hood * 0.8; const csc = clamp(csh, 0.25, 1);
    if (hood < 0.5) for (const sd of [-1, 1]) {
      const exx = fx + (-csh * sd * 0.075), ew = 0.044 * (1 + 0.15 * wideE) * csc * (P.kind === 'lily' ? 1.1 : 1), eh = 0.05 * (1 + 0.22 * wideE) * Math.max(0.05, op) * (P.kind === 'lily' ? 1.15 : 1), ey = 0.0;
      ctx.globalAlpha = faceVis * (0.3 + 0.7 * eyeA);
      ctx.fillStyle = '#f4f0e6'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.ellipse(exx, ey, ew, Math.max(0.006, eh), 0, 0, 7); ctx.fill(); ctx.stroke();
      if (op > 0.25) { ctx.fillStyle = '#1a1018'; ctx.beginPath(); ctx.arc(exx + look[0] * csc, ey + look[1], 0.03, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,230,180,0.9)'; ctx.beginPath(); ctx.arc(exx + look[0] * csc + 0.009, ey + look[1] + 0.011, 0.008 * esz, 0, 7); ctx.fill(); }
      if (P.kind === 'lily') { ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.4; ctx.beginPath(); ctx.moveTo(exx - ew, ey + 0.005); ctx.quadraticCurveTo(exx, ey + eh * 1.15 + 0.02, exx + ew, ey + 0.005); ctx.stroke(); }
      const bl = 0.08 * csc, by = 0.088 + 0.04 * wideE + (P.kind === 'marcus' ? 0.0 : 0.012), inner = -Math.sign(exx - fx) || 1;
      ctx.strokeStyle = rgb(P.kind === 'marcus' ? [96, 96, 100] : [20, 14, 18]); ctx.lineWidth = lw * (P.kind === 'marcus' ? 2.8 : 1.7); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(exx - inner * bl * 0.5, by - 0.012 * sad + 0.03 * wideE); ctx.lineTo(exx + inner * bl * 0.5, by + 0.03 * sad + 0.045 * wideE + (ex.angry || 0) * -0.03); ctx.stroke();
      if (tear > 0.01) { ctx.globalAlpha = faceVis * tear; ctx.fillStyle = 'rgba(160,210,255,0.9)'; const tyy = ey - 0.06 - tear * 0.12 * ((P.t * 1.2) % 1); ctx.beginPath(); ctx.ellipse(exx + sd * 0.01, tyy, 0.011, 0.02, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(160,210,255,0.5)'; ctx.beginPath(); ctx.ellipse(exx, ey - 0.045, ew * 0.9, 0.012, 0, 0, 7); ctx.fill(); }
      ctx.globalAlpha = faceVis;
    }
    ctx.strokeStyle = 'rgba(80,40,30,0.8)'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(fx - snh * 0.03, -0.01); ctx.quadraticCurveTo(fx - snh * 0.06 - 0.02, -0.07, fx - snh * 0.03 + 0.012, -0.075); ctx.stroke();
    const mw = 0.055 * csc * (1 + 0.5 * Math.max(0, smile)), my = P.kind === 'marcus' ? -0.165 : -0.13;
    if (P.kind === 'marcus') { const cc = csc; ctx.fillStyle = rgb([150, 150, 154]); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(fx - 0.19 * cc, -0.09); ctx.quadraticCurveTo(fx - 0.2 * cc, -0.27, fx, -0.285); ctx.quadraticCurveTo(fx + 0.2 * cc, -0.27, fx + 0.19 * cc, -0.09); ctx.quadraticCurveTo(fx + 0.12 * cc, -0.12, fx, -0.1); ctx.quadraticCurveTo(fx - 0.12 * cc, -0.12, fx - 0.19 * cc, -0.09); ctx.fill(); ctx.stroke(); ctx.fillStyle = rgb([128, 128, 132]); ctx.beginPath(); ctx.ellipse(fx, -0.1, 0.1 * cc, 0.026, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(120,120,126,0.7)'; ctx.lineWidth = lw * 0.6; for (let q = -2; q <= 2; q++) { ctx.beginPath(); ctx.moveTo(fx + q * 0.05 * cc, -0.19); ctx.lineTo(fx + q * 0.06 * cc, -0.25); ctx.stroke(); } }
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.1; ctx.beginPath(); ctx.moveTo(fx - mw, my - 0.008 * smile + 0.014 * sad); ctx.quadraticCurveTo(fx, my + 0.02 * smile - 0.02 * sad - 0.006 + (ex.gasp ? -0.02 : 0), fx + mw, my - 0.008 * smile + 0.014 * sad); ctx.stroke();
    ctx.restore();
    // eyes hint when hood shadows face
    if (hood > 0.5) { ctx.fillStyle = 'rgba(255,240,200,0.55)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(fx + (-csh * sd * 0.075), 0.0, 0.011, 0, 7); ctx.fill(); } }
  }
  // headwear
  if (P.kind === 'lily' && hood > 0.01) {
    const hd = hood; ctx.globalAlpha = Math.min(1, hd * 1.4); ctx.save(); ctx.translate(0, -0.12 * (1 - hd)); // hood slides back when lowered
    ctx.fillStyle = rgb(tone(pal.coat)); ctx.strokeStyle = INK; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(-0.3, -0.16); ctx.quadraticCurveTo(-0.34, 0.26, 0.0, 0.34); ctx.quadraticCurveTo(0.34, 0.26, 0.3, -0.16);
    const openW = 0.19 * clamp(0.3 + csh * 0.75, 0.2, 1) + 0.025, ox = fx * 0.85;
    ctx.quadraticCurveTo(openW + ox, -0.23, openW + ox, 0.0); ctx.quadraticCurveTo(openW + ox, 0.17, ox, 0.18); ctx.quadraticCurveTo(-openW + ox, 0.17, -openW + ox, 0.0); ctx.quadraticCurveTo(-openW + ox, -0.23, -0.3, -0.16); ctx.closePath();
    if (faceVis < 0.1) { ctx.beginPath(); ctx.ellipse(0, 0.02, 0.29, 0.31, 0, 0, 7); }
    ctx.fill('evenodd'); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,250,200,0.4)'; ctx.lineWidth = lw * 1.4; ctx.beginPath(); ctx.moveTo(-0.2, 0.18); ctx.quadraticCurveTo(-0.26, 0.06, -0.2, -0.12); ctx.stroke();
    
    ctx.restore(); ctx.globalAlpha = 1;
  } else if (P.kind === 'lily' && faceVis > 0) { // hair fringe when hood is down
    ctx.fillStyle = rgb(hairc); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(fx - 0.2, -0.02); ctx.quadraticCurveTo(fx - 0.2, 0.26, fx + 0.02, 0.27); ctx.quadraticCurveTo(fx + 0.2, 0.26, fx + 0.2, -0.02); ctx.quadraticCurveTo(fx + 0.1, 0.12, fx - 0.04, 0.12); ctx.quadraticCurveTo(fx - 0.14, 0.13, fx - 0.2, -0.02); ctx.fill(); ctx.stroke();
  }
  if (P.kind === 'marcus') { // driver's cap
    ctx.fillStyle = rgb(tone([30, 40, 70])); ctx.strokeStyle = INK; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.ellipse(fx * 0.8, 0.12, 0.25, 0.16, 0, Math.PI, 0); ctx.lineTo(fx * 0.8 + 0.25, 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(fx * 0.9 - snh * 0.0, 0.115, 0.27 * clamp(0.5 + csh * 0.5, 0.4, 1), 0.035, 0, 0, 7); ctx.fillStyle = rgb(tone([22, 28, 50])); ctx.fill(); ctx.stroke();
    if (csh > 0.2) { ctx.fillStyle = rgb([220, 190, 80]); ctx.beginPath(); ctx.arc(fx * 0.8 - 0.02, 0.2, 0.022, 0, 7); ctx.fill(); }
  }
  ctx.restore(); ctx.restore();
}
