// GULL ROCK — narration timing, kinematics, puppets
'use strict';
const WORDS = []; (window.TIMING ? window.TIMING.beats : []).forEach(b => b.words.forEach(w => WORDS.push({ n: w.w.toLowerCase().replace(/[^a-z0-9'-]/g, ''), s: w.s, e: w.e })));
function tw(spec, off = 0) { const [w, k] = spec.split('#'); const n = w.toLowerCase().replace(/[^a-z0-9'-]/g, ''); let c = +(k || 0); for (const x of WORDS) if (x.n === n) { if (c === 0) return x.s + off; c--; } console.error('word not found', spec); return 0 + off; }
const DUR = window.TIMING ? window.TIMING.duration + 0.4 : 68;
const wrapA = a => ((a + Math.PI * 3) % (Math.PI * 2)) - Math.PI, angL = (a, b, u) => a + wrapA(b - a) * u;
// walk along waypoints [[t, x, z], ...] (linear; phi follows the segment); returns pos/phi/m/ph
function route(t, pts, y = 0) {
  let i = 0; while (i + 2 < pts.length && t >= pts[i + 1][0]) i++;
  const a = pts[i], b = pts[i + 1], u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1), dx = b[1] - a[1], dz = b[2] - a[2], d = Math.hypot(dx, dz);
  let dist = 0; for (let k = 0; k < i; k++) dist += Math.hypot(pts[k + 1][1] - pts[k][1], pts[k + 1][2] - pts[k][2]); dist += d * u;
  const moving = t > pts[0][0] && t < pts[pts.length - 1][0] && d > 0.01;
  return { pos: [lerp(a[1], b[1], u), y, lerp(a[2], b[2], u)], phi: d > 0.01 ? Math.atan2(dx, dz) : 0, m: moving ? 1 : 0, ph: dist / 0.75 * Math.PI + 1, sit: 0 };
}
// ---------------------------------------------------------------- who is where, when
const ss = (a, b, t) => sstep(a, b, t), nodes = (t, a) => { // piecewise-linear value through [[t, v], ...]
  if (t <= a[0][0]) return a[0][1]; for (let i = 1; i < a.length; i++) if (t <= a[i][0]) { const u = (t - a[i - 1][0]) / (a[i][0] - a[i - 1][0]); return lerp(a[i - 1][1], a[i][1], u * u * (3 - 2 * u)); } return a[a.length - 1][1]; };
// walk through timed waypoints [[t, x, z], ...]; between them the figure walks; before/after it stands. facing: 'move' follows the heading, or a fixed phi
function walk(t, pts, face, y = 0, speedScale = 1) {
  let i = 0; while (i + 2 < pts.length && t >= pts[i + 1][0]) i++;
  const a = pts[i], b = pts[i + 1]; const u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1), e = u * u * (3 - 2 * u) * 0 + u; const dx = b[1] - a[1], dz = b[2] - a[2], d = Math.hypot(dx, dz);
  let dist = 0; for (let k = 0; k < i; k++) dist += Math.hypot(pts[k + 1][1] - pts[k][1], pts[k + 1][2] - pts[k][2]); dist += d * e;
  const moving = t > pts[0][0] && t < pts[pts.length - 1][0] && d > 0.01 && u > 0 && u < 1;
  const ph0 = Math.atan2(dx, dz); const last = pts[pts.length - 1];
  const pos = t >= last[0] ? [last[1], y, last[2]] : t <= pts[0][0] ? [pts[0][1], y, pts[0][2]] : [lerp(a[1], b[1], e), y, lerp(a[2], b[2], e)];
  return { pos, phi: face === 'move' ? (d > 0.01 ? ph0 : 0) : face, m: moving ? 1 : 0, ph: dist / (0.75 * speedScale) * Math.PI + 1, sit: 0 };
}
function ik(a, b, l1, l2, bend) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const L = Math.hypot(...d) || 1e-4; const Lc = Math.min(L, l1 + l2 - 0.001); const u = d.map(x => x / L);
  const x = (l1 * l1 - l2 * l2 + Lc * Lc) / (2 * Lc), hh = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  let bv = [bend[0] - dot(bend, u) * u[0], bend[1] - dot(bend, u) * u[1], bend[2] - dot(bend, u) * u[2]]; const bl = Math.hypot(...bv) || 1; bv = bv.map(v => v / bl);
  return [[a[0] + u[0] * x + bv[0] * hh, a[1] + u[1] * x + bv[1] * hh, a[2] + u[2] * x + bv[2] * hh], [a[0] + u[0] * Lc, a[1] + u[1] * Lc, a[2] + u[2] * Lc]];
}
const PAL = {
  os: { coat: [128, 104, 72], coatD: [96, 76, 52], trou: [70, 58, 46], skin: [190, 140, 104], boot: [44, 34, 26], trim: [150, 130, 100], hair: [204, 204, 210], gold: [150, 130, 90] },
  so: { coat: [30, 34, 52], coatD: [20, 22, 36], trou: [26, 26, 34], skin: [226, 184, 150], boot: [20, 18, 20], trim: [214, 194, 124], hair: [52, 36, 28], gold: [214, 180, 90] },
  vm: { coat: [56, 54, 60], coatD: [38, 36, 42], trou: [44, 42, 48], skin: [210, 164, 128], boot: [30, 24, 20], trim: [100, 96, 100], hair: [70, 52, 38], gold: [150, 150, 150] },
  vw: { coat: [48, 44, 54], coatD: [32, 28, 38], trou: [40, 36, 44], skin: [214, 170, 134], boot: [30, 24, 20], trim: [110, 104, 116], hair: [70, 52, 38], gold: [150, 150, 150] },
  ki: { coat: [138, 28, 46], coatD: [96, 18, 34], trou: [60, 30, 44], skin: [214, 168, 134], boot: [40, 28, 22], trim: [240, 236, 228], hair: [96, 62, 40], gold: [226, 182, 70] },
  ma: { coat: [104, 138, 108], coatD: [72, 100, 78], trou: [70, 84, 70], skin: [172, 120, 88], boot: [48, 36, 28], trim: [150, 120, 84], hair: [196, 198, 206], gold: [190, 160, 90] },
  gd: { coat: [112, 82, 56], coatD: [80, 58, 40], trou: [74, 70, 72], skin: [200, 150, 118], boot: [34, 28, 24], trim: [140, 140, 148], hair: [84, 60, 42], gold: [170, 170, 180] },
};
function drawPuppet(P) {
  if (P.vis <= 0.01) return;
  const isF = false, isK = P.kind === 'ki', isA = P.kind === 'ma', isG = P.kind === 'gd', isO = P.kind === 'os', isS = P.kind === 'so', isVM = P.kind === 'vm', isVW = P.kind === 'vw', isE = isK || isA || isO, isW = false, isM = !(isS || isVW), robed = isK || isA || isO || isVW, tunic = isG || isS || isVM; const bsz = isK ? 1.18 : isO ? 0.95 : 0.8; const pal = Object.assign({}, PAL[P.kind], P.pal || {}), k = P.k || 1, sit = P.sit || 0, m = P.m || 0, ph = P.ph || 0;
  const root = proj(P.pos); if (!root) return;
  const s = CAM.F / root[2] * k;
  const ψ = Math.atan2(CAM.C[0] - P.pos[0], CAM.C[2] - P.pos[2]) - P.phi, cs = Math.cos(ψ), sn = Math.sin(ψ);
  const S = (lx, ly, lz) => [-cs * lx - sn * lz, ly];
  const dp = (lx, lz) => -sn * lx + cs * lz;
  const lw = Math.max(0.016, 2.4 / s);
  ctx.save(); ctx.globalAlpha = P.vis; ctx.translate(root[0], root[1]); ctx.scale(s, -s); if (P.lie) { ctx.translate(0, 0.2 * P.lie); ctx.rotate(P.lie * Math.PI / 2); }
  // shadow
  const el = clamp(CAM.C[1] / Math.max(0.5, Math.hypot(CAM.C[0] - P.pos[0], CAM.C[2] - P.pos[2])), 0.12, 1);
  if (sit < 0.5 && !P.lie) { ctx.save(); ctx.scale(1, el); ctx.fillStyle = 'rgba(2,4,12,0.5)'; ctx.beginPath(); ctx.ellipse(0, 0, 0.4, 0.28, 0, 0, 7); ctx.fill(); ctx.restore(); }
  const bob = (0.02 * Math.abs(Math.sin(ph)) * m + 0.005 * Math.sin(P.t * 2)) * (1 - sit);
  const fl = P.floor || 0; // 1 = sitting on the ground, legs out in front
  const hipY = lerp(lerp(0.9 + bob, 0.5, sit), 0.16, fl), shY = hipY + lerp(0.38, 0.4, sit) + 0.02 * fl, lean = 0.06 * sit - 0.07 * fl + (P.bend || 0);
  const hip = [[0.12, hipY, 0], [-0.12, hipY, 0]];
  const foot = p => [Math.sin(p) * 0.3 * m, Math.max(0, Math.cos(p)) * 0.13 * m];
  const fR = foot(ph), fL = foot(ph + Math.PI);
  const AK = 0.075; // ankle height: the sole sits on the floor
  const feet = [[0.13, AK + lerp(lerp(fR[1], 0, sit), 0, fl), lerp(lerp(fR[0], 0.5, sit), 0.66, fl)], [-0.13, AK + lerp(lerp(fL[1], 0, sit), 0, fl), lerp(lerp(fL[0], 0.45, sit), 0.7, fl)]];
  const sh = [[0.2, shY, lean], [-0.2, shY, lean]];
  const swing = Math.sin(ph) * m;
  let handR = [0.3, 0.84 + bob, 0.1 - 0.2 * swing], handL = [-0.3, 0.84 + bob, 0.1 + 0.2 * swing];
  if (P.hands === 'wheel') { const tr = (P.shake || 0) * 0.012; handR = [0.19 + Math.sin(P.t * 40) * tr, 0.72 + Math.cos(P.t * 37) * tr, 0.45 / k]; handL = [-0.19 + Math.cos(P.t * 43) * tr, 0.72 + Math.sin(P.t * 35) * tr, 0.45 / k]; }
  if (sit > 0.5) { handR = [0.17, 0.76, 0.42]; handL = [-0.17, 0.76, 0.42]; }
  if (P.hR) handR = P.hR; if (P.hL) handL = P.hL;
  if (P.drop) { handR = [lerp(handR[0], 0.24, P.drop), lerp(handR[1], 1.0, P.drop), lerp(handR[2], 0.42, P.drop)]; }
  if (sit < 0.5 && m < 0.05 && P.hands !== 'wheel') { handR[1] += 0.01 * Math.sin(P.t * 1.7); }
  const limb = (a, b, w, col) => { ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = w + lw * 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = rgb(col); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const night = (c, g = 1) => mixc(c, [18, 26, 56], 0.0 * g);
  const lt = P.light !== undefined ? P.light : 1;
  const tone = c => [c[0] * (0.62 + 0.38 * lt), c[1] * (0.64 + 0.36 * lt), c[2] * (0.72 + 0.28 * lt) + 14 * (1 - lt)];
  const legs = [0, 1].map(i => { const [kn, en] = ik(hip[i], feet[i], 0.47, 0.47, [0.1, lerp(0, 0.9, Math.max(sit, fl)), 1]); return { hp: hip[i], kn, en, d: dp(hip[i][0], hip[i][2]), lift: feet[i][1] - AK }; }).sort((a, b) => a.d - b.d);
  const fwdX = -sn, flen = 0.1 + 0.11 * Math.abs(sn); // the shoe points where the character faces; in a front view it foreshortens
  const drawShoe = (E0, lift) => { const dir = fwdX >= 0 ? 1 : -1, toe = 0.03 + flen * 0.5, cx = E0[0] + dir * 0.03 * Math.abs(sn) + dir * flen * 0.18, cy = E0[1] - AK + 0.045, pitch = -lift * 2.2 * dir;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(pitch * (m > 0 ? 1 : 0)); ctx.fillStyle = rgb(tone(pal.boot)); ctx.strokeStyle = INK; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(-dir * (flen * 0.45), 0.04); ctx.quadraticCurveTo(-dir * (flen * 0.5), -0.045, -dir * (flen * 0.25), -0.045); ctx.lineTo(dir * (flen * 0.35), -0.045); ctx.quadraticCurveTo(dir * (flen * 0.62), -0.035, dir * (flen * 0.6), 0.0); ctx.quadraticCurveTo(dir * (flen * 0.6), 0.04, dir * (flen * 0.4), 0.045); ctx.lineTo(-dir * (flen * 0.4), 0.045); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = lw * 1.2; ctx.beginPath(); ctx.moveTo(-dir * flen * 0.42, -0.035); ctx.lineTo(dir * flen * 0.55, -0.035); ctx.stroke(); ctx.restore(); };
  const robeLen = isK ? 0.1 : isA ? 0.2 : 0;
  for (const L of legs) {
    const H0 = S(...L.hp), K0 = S(...L.kn), E0 = S(...L.en);
    limb(H0, K0, 0.15, tone(pal.trou)); limb(K0, E0, 0.12, tone(isG ? [74, 70, 72] : pal.trou));
    if (isG) { ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = lw; const my = (K0[1] + E0[1]) / 2; ctx.beginPath(); ctx.moveTo(K0[0] - 0.05, my + 0.03); ctx.lineTo(K0[0] + 0.05, my + 0.03); ctx.stroke(); }
    drawShoe(E0, L.lift);
  }
  const arms = [0, 1].map(i => { const shp = sh[i], hd = i === 0 ? handR : handL; const [el2] = ik(shp, hd, 0.3, 0.3, [i === 0 ? 0.7 : -0.7, -0.4, -0.7]); return { i, sh: shp, el: el2, hd, d: dp(shp[0], shp[2]) + dp(hd[0], hd[2]) * 0.5 }; }).sort((a, b) => a.d - b.d);
  const drawArm = A => { const a = S(...A.sh), e = S(...A.el), h = S(...A.hd); limb(a, e, 0.115, tone(pal.coat)); limb(e, h, 0.095, tone(pal.coatD)); ctx.fillStyle = rgb(tone(pal.skin)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(h[0], h[1], 0.058, 0, 7); ctx.fill(); ctx.stroke(); if (P.spoon !== undefined && A.i === 0) { ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.6 + lw * 1.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(h[0], h[1] + 0.03); ctx.lineTo(h[0], h[1] + 0.15); ctx.stroke(); ctx.strokeStyle = '#d4d7de'; ctx.lineWidth = lw * 2.6; ctx.beginPath(); ctx.moveTo(h[0], h[1] + 0.03); ctx.lineTo(h[0], h[1] + 0.15); ctx.stroke(); ctx.fillStyle = (P.spoonFull === 0) ? '#d4d7de' : '#e07a38'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.ellipse(h[0], h[1] + 0.165, 0.032, 0.024, 0, 0, 7); ctx.fill(); ctx.stroke(); if (P.spoonFull !== 0) { ctx.fillStyle = '#e07a38'; ctx.beginPath(); ctx.ellipse(h[0], h[1] + 0.168, 0.022, 0.014, 0, 0, 7); ctx.fill(); } } };
  const lateArm = (P.spoon !== undefined && cs > 0.05) ? arms.find(a => a.i === 0) : null;
  arms.filter(a => a.d < 0 && a !== lateArm).forEach(drawArm);
  // torso: rounded shoulders, a waist, a flared robe or tunic, then the kind-specific clothing
  const wa = Math.abs(cs), wide = 1.22;
  const shw = lerp(0.13, 0.215, wa) * wide * (tunic ? 0.95 : 1), wst = shw * (isK ? 1.02 : 0.86), top = shY + 0.03;
  const waistY = lerp(hipY + 0.2, hipY + 0.08, Math.max(sit, fl));
  const hemBase = P.short ? 0.74 : isK ? 0.11 : robed ? 0.2 : 0.5;
  const hemY = lerp(hemBase, hipY - 0.08, Math.max(sit * 0.9, fl));
  let hmw = lerp(0.2, 0.36, wa) * wide * 0.9 * (isK ? 1.18 : tunic ? 0.8 : 1); hmw = lerp(hmw, shw * 1.2, Math.max(sit, fl)); if (P.short) hmw = shw * 1.05;
  const hemZ = (-0.08 * m - 0.02 * Math.sin(P.t * 3)) * (1 - Math.max(sit, fl)), hx = -sn * hemZ, lx0 = -sn * lean;
  const torsoPath = () => { ctx.beginPath(); ctx.moveTo(-0.07 + lx0, top + 0.045); ctx.quadraticCurveTo(-shw * 0.8 + lx0, top + 0.05, -shw + lx0, top - 0.05); ctx.quadraticCurveTo(-shw - 0.012 + lx0 * 0.6, top - 0.28, -wst, waistY); ctx.quadraticCurveTo(-wst - 0.03, (waistY + hemY) / 2, -hmw + hx, hemY);
    const nz = 8; for (let q = 0; q <= nz; q++) { const u = q / nz; ctx.lineTo(lerp(-hmw, hmw, u) + hx, hemY + (isG ? 0 : 0.016 * Math.sin(P.t * 3 + q * 1.7 + ph) * (0.4 + m)) - 0.02 * Math.sin(u * Math.PI) * 0); }
    ctx.quadraticCurveTo(wst + 0.03, (waistY + hemY) / 2, wst, waistY); ctx.quadraticCurveTo(shw + 0.012 + lx0 * 0.6, top - 0.28, shw + lx0, top - 0.05); ctx.quadraticCurveTo(shw * 0.8 + lx0, top + 0.05, 0.07 + lx0, top + 0.045); ctx.closePath(); };
  torsoPath();
  const cg = ctx.createLinearGradient(-hmw, 0, hmw, 0); cg.addColorStop(0, rgb(tone(pal.coatD))); cg.addColorStop(0.5, rgb(tone(pal.coat))); cg.addColorStop(1, rgb(tone(mixc(pal.coat, pal.coatD, 0.4))));
  ctx.fillStyle = cg; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.fill(); ctx.stroke();
  ctx.save(); torsoPath(); ctx.clip();
  const wg = ctx.createLinearGradient(0, top, 0, hemY); wg.addColorStop(0, `rgba(255,190,110,${0.16 * lt})`); wg.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = wg; ctx.fillRect(-1, -1, 2, 3);
  // cloth folds
  ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = lw * 1.2; for (let q = -2; q <= 2; q++) { if (!q) continue; ctx.beginPath(); ctx.moveTo(q * wst * 0.5, waistY - 0.02); ctx.quadraticCurveTo(q * hmw * 0.62 + 0.02 * Math.sin(P.t * 2 + q), (waistY + hemY) / 2, q * hmw * 0.78 + hx, hemY + 0.02); ctx.stroke(); }
  if (isO) { const pc = [[-0.08, waistY - 0.2, 0.12, [112, 84, 52]], [0.1, waistY - 0.34, 0.1, [86, 98, 112]], [0.02, waistY - 0.5, 0.11, [124, 62, 56]]]; for (const [px, py, ps, pcol] of pc) { ctx.fillStyle = rgb(tone(pcol)); ctx.strokeStyle = 'rgba(30,20,10,0.8)'; ctx.setLineDash([0.02, 0.016]); ctx.lineWidth = lw * 0.9; ctx.fillRect(px - ps / 2 - sn * 0.0, py, ps, ps * 0.9); ctx.strokeRect(px - ps / 2, py, ps, ps * 0.9); ctx.setLineDash([]); } }
  // belt
  const beltCol = isK ? pal.gold : (isA || isO) ? [128, 102, 66] : [60, 40, 26];
  ctx.fillStyle = rgb(tone(beltCol)); ctx.fillRect(-1, waistY - 0.04, 2, 0.075); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.strokeRect(-1, waistY - 0.04, 2, 0.075);
  if (isK) { ctx.fillStyle = rgb(tone([240, 210, 110])); ctx.fillRect(-0.035 - sn * 0.0, waistY - 0.05, 0.07, 0.095); ctx.strokeRect(-0.035, waistY - 0.05, 0.07, 0.095); ctx.fillStyle = rgb(tone(pal.gold)); ctx.fillRect(-1, hemY - 0.0, 2, 0.06); ctx.strokeStyle = 'rgba(80,50,10,0.8)'; ctx.strokeRect(-1, hemY - 0.0, 2, 0.06); }
  if (isG) { ctx.strokeStyle = rgb(tone([60, 40, 26])); ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(-shw, top - 0.04); ctx.lineTo(wst, waistY); ctx.stroke(); }
  ctx.restore();
  // centre opening of the robe/tunic and fastenings
  ctx.strokeStyle = 'rgba(6,8,20,0.7)'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); if (cs > 0.1) { const x = -sn * 0.1; ctx.moveTo(x, top - 0.03); ctx.lineTo(x * 1.2, hemY + 0.03); } else if (cs < -0.1) { ctx.moveTo(sn * 0.1, top - 0.03); ctx.lineTo(sn * 0.1, hemY + 0.03); } ctx.stroke();
  if (cs > 0.2 && (isK || isG || isS)) { ctx.fillStyle = rgb(tone(pal.gold)); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7; for (const by of [0.12, 0.26]) { ctx.beginPath(); ctx.arc(-sn * 0.1, top - by, 0.018, 0, 7); ctx.fill(); ctx.stroke(); } }
  if ((isA || isO) && cs > 0.2) { ctx.strokeStyle = rgb(tone([112, 88, 56])); ctx.lineWidth = lw * 2; ctx.beginPath(); ctx.moveTo(-sn * 0.04, waistY - 0.03); ctx.quadraticCurveTo(-sn * 0.07, waistY - 0.14, -sn * 0.02, waistY - 0.2); ctx.stroke(); }
  // lap drape: a seated or floor-sitting robed figure has cloth over the thighs
  if ((sit > 0.5 || fl > 0.5) && robed) { const Lg = legs[legs.length - 1], Hh = S(0, hipY + 0.07, -0.08), Kk = S(...Lg.kn), Ee = S(...Lg.en); ctx.fillStyle = rgb(tone(pal.coat)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(Hh[0], Hh[1]); ctx.lineTo(Kk[0], Kk[1] + 0.1); ctx.lineTo(Ee[0], Ee[1] + 0.06); ctx.lineTo(Ee[0], Ee[1] - 0.02); ctx.lineTo(Kk[0], Kk[1] - 0.08); ctx.lineTo(Hh[0], Hh[1] - 0.12); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  arms.filter(a => a.d >= 0 && a !== lateArm).forEach(drawArm);
  // collar
  ctx.fillStyle = rgb(tone(isF ? pal.coatD : pal.trim)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, top - 0.02, lerp(0.12, 0.19, wa) * wide, 0.06, 0, 0, 7); ctx.fill(); ctx.stroke();
  if (isK && cs > 0.0) { ctx.fillStyle = 'rgba(20,16,20,0.9)'; for (const sx of [-0.12, -0.06, 0.0, 0.06, 0.12]) { ctx.beginPath(); ctx.ellipse(sx * wide, top - 0.02 + 0.02 * Math.cos(sx * 30), 0.01, 0.018, 0, 0, 7); ctx.fill(); } }
  // ---- head: an ellipsoid with every feature placed on its surface, so it reads correctly at any angle ----
  const hc = [0, top + 0.22 + 0.008 * Math.sin(P.t * 2.2)];
  const hyaw = P.hy || 0; const ψh = ψ - hyaw, ch = Math.cos(ψh), hs = Math.sin(ψh);
  const tilt = (P.tilt || 0) + 0.04 * Math.sin(P.t * 0.8);
  ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(tilt);
  const skin = tone(pal.skin), hairc = tone(pal.hair);
  const RX = 0.205, RY = 0.225, RZ = 0.21, CY = -0.03;
  const hp = (lx, ly, lzo) => { const u = clamp(1 - (lx / RX) ** 2 - ((ly - CY) / RY) ** 2, 0, 1), lz = lzo !== undefined ? lzo : RZ * Math.sqrt(u); return { x: -ch * lx - hs * lz, y: ly, d: -hs * lx + ch * lz }; };
  const ex = P.expr || {}; const wideE = ex.wide || 0, smile = ex.smile || 0, sad = ex.sad || 0, tear = ex.tear || 0, mopen = Math.max(ex.mopen || 0, P.spoon !== undefined ? clamp((P.spoon - 0.8) / 0.15, 0, 1) * 0.8 : 0); P.spoonFull = (P.spoon !== undefined && P.spoon > 0.93) ? 0 : 1;
  const blinkT = (P.t % 3.3); const blink = blinkT > 3.15 ? 1 - Math.abs((blinkT - 3.225) / 0.075) : 0; const op = 1 - clamp(blink, 0, 1) * 0.92 - (ex.closed || 0) * 0.9;
  const look = ex.look || [0, 0];
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const ear = (sd, front) => { const e = hp(sd * RX, -0.03, 0); if ((e.d >= 0) !== front) return; ctx.fillStyle = rgb(skin); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.ellipse(e.x, e.y, 0.03 + 0.012 * Math.abs(ch), 0.055, 0, 0, 7); ctx.fill(); ctx.stroke(); };
  // behind the head: far ears, rosa's hair mass + bun
  ear(-1, false); ear(1, false);
  if (isF) { ctx.fillStyle = rgb(hairc); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(hs * 0.035, 0.0, 0.235, 0.255, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(hs * 0.2, 0.06, 0.08, 0, 7); ctx.fill(); ctx.stroke(); }
  // skull
  ctx.fillStyle = rgb(skin); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.95; ctx.beginPath(); ctx.ellipse(0, CY, RX, RY, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, CY, RX, RY, 0, 0, 7); ctx.clip();
  if (isF) { // hair covers the head except the face window
    ctx.fillStyle = rgb(hairc); ctx.fillRect(-0.3, -0.3, 0.6, 0.6);
    const fw = clamp((ch + 0.12) / 0.25, 0, 1), frx = lerp(0.1, 0.178, Math.abs(ch)) * fw, fcx = -hs * lerp(0.105, 0, Math.abs(ch));
    if (frx > 0.005) { ctx.fillStyle = rgb(skin); ctx.beginPath(); ctx.ellipse(fcx, -0.075, frx, 0.165, 0, 0, 7); ctx.fill(); }
    ctx.strokeStyle = 'rgba(0,0,0,0.0)';
  } else { // bald: grey hair at the back of the head and above the ears
    ctx.fillStyle = rgb(tone(pal.hair)); const back = clamp(-ch * 1.6, 0, 1), sideBack = clamp(Math.abs(hs) * 1.2, 0, 1);
    if (back > 0.02) { ctx.globalAlpha *= (isE ? sstep(0.35, 0.75, back) : back); ctx.fillStyle = rgb(tone(pal.hair)); ctx.beginPath(); ctx.rect(-0.3, -0.27, 0.6, 0.42); ctx.fill();
      if (isE) { ctx.strokeStyle = 'rgba(90,98,120,0.35)'; ctx.lineWidth = lw * 0.7; for (let q = -3; q <= 3; q += 2) { ctx.beginPath(); ctx.moveTo(q * 0.05, 0.05); ctx.quadraticCurveTo(q * 0.05 + 0.02, -0.06, q * 0.036, -0.2); ctx.stroke(); } ctx.fillStyle = 'rgba(40,50,80,0.28)'; ctx.fillRect(-0.3, -0.27, 0.6, 0.12); }
      ctx.globalAlpha = P.vis; ctx.fillStyle = rgb(tone(pal.hair)); }
    if (sideBack > 0.02 && ch > -0.3) { ctx.globalAlpha = P.vis * sideBack * 0.9; ctx.beginPath(); ctx.ellipse(hs * 0.15, -0.03, 0.07, 0.15, 0, 0, 7); ctx.fill(); ctx.globalAlpha = P.vis; }
  }
  const wl = ctx.createRadialGradient(-hs * 0.08, -0.02, 0.02, -hs * 0.08, -0.02, 0.32); wl.addColorStop(0, `rgba(255,190,110,${0.26 * lt})`); wl.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = wl; ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
  ear(-1, true); ear(1, true);
  if (isE) { // tufts of hair over the ears (front view)
    ctx.fillStyle = rgb(tone(pal.hair)); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8;
    for (const sd of [-1, 1]) { const p = hp(sd * 0.19, 0.04, -0.03); if (p.d > -0.02) { ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.048, 0.085, sd * 0.3 * ch, 0, 7); ctx.fill(); ctx.stroke(); } }
  }
  // ---- face features (only the ones that face the camera) ----
  const ey = 0.0, eyeFace = hp(0, ey);
  if (eyeFace.d > -0.07) {
    ctx.save(); ctx.globalAlpha = P.vis * clamp((eyeFace.d + 0.07) / 0.05, 0, 1);
    for (const sd of [-1, 1]) {
      const E = hp(sd * 0.075, ey); if (E.d < 0.015) continue; const wf = clamp(E.d / 0.17, 0.3, 1);
      const ew = 0.044 * (1 + 0.15 * wideE) * wf * (isF ? 1.1 : 1), eh = 0.05 * (1 + 0.22 * wideE) * Math.max(0.05, op) * (isF ? 1.15 : 1);
      ctx.fillStyle = '#f4f0e6'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.ellipse(E.x, E.y, ew, Math.max(0.006, eh), 0, 0, 7); ctx.fill(); ctx.stroke();
      if (op > 0.25) { ctx.save(); ctx.beginPath(); ctx.ellipse(E.x, E.y, ew, Math.max(0.006, eh), 0, 0, 7); ctx.clip(); const ir = 0.043 * wf + 0.008, ix = E.x + clamp(look[0] * wf, -ew * 0.4, ew * 0.4), iy = E.y + clamp(look[1], -eh * 0.35, eh * 0.35);
        ctx.fillStyle = rgb(P.iris || [88, 54, 30]); ctx.beginPath(); ctx.ellipse(ix, iy, ir, 0.037, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#0c0708'; ctx.beginPath(); ctx.ellipse(ix, iy, ir * 0.55, 0.021, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,238,200,0.95)'; ctx.beginPath(); ctx.arc(ix + 0.011 * wf, iy + 0.013, 0.0085, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(40,20,20,0.22)'; ctx.beginPath(); ctx.ellipse(E.x, E.y - eh * 0.9, ew * 1.1, eh * 0.5, 0, 0, 7); ctx.fill(); ctx.restore();
        ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = lw * 1.7; ctx.beginPath(); ctx.ellipse(E.x, E.y, ew * 1.02, Math.max(0.006, eh), 0, 0.08, Math.PI - 0.08); ctx.stroke(); ctx.lineWidth = lw * 1.1; ctx.beginPath(); ctx.ellipse(E.x, E.y, ew, Math.max(0.006, eh), 0, Math.PI + 0.15, Math.PI * 2 - 0.15); ctx.stroke(); }
      if (isF) { ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.4; ctx.beginPath(); ctx.moveTo(E.x - ew, E.y + 0.005); ctx.quadraticCurveTo(E.x, E.y + eh * 1.15 + 0.02, E.x + ew, E.y + 0.005); ctx.stroke(); }
      // brow
      const b0 = hp(sd * 0.115, 0.088 + 0.04 * wideE), b1 = hp(sd * 0.035, 0.088 + 0.04 * wideE); ctx.strokeStyle = rgb(mixc(pal.hair, [30, 24, 20], 0.35)); ctx.lineWidth = lw * (isM ? 2.8 : 1.7);
      const inner = sd; ctx.beginPath(); ctx.moveTo(b0.x, b0.y - 0.012 * sad * -inner + 0.0); ctx.lineTo(b1.x, b1.y + 0.03 * sad + 0.04 * wideE * 0.0); ctx.stroke();
      if (isW) { ctx.strokeStyle = 'rgba(20,16,20,0.9)'; ctx.lineWidth = lw * 1.2; ctx.beginPath(); ctx.ellipse(E.x, E.y, 0.062 * wf, 0.058, 0, 0, 7); ctx.stroke(); const T = hp(sd * RX * 0.98, 0.0, -0.01); if (Math.abs(hs) > 0.35 && T.d > -0.05) { ctx.beginPath(); ctx.moveTo(E.x + (T.x > E.x ? 0.062 * wf : -0.062 * wf), E.y); ctx.lineTo(T.x, T.y + 0.01); ctx.stroke(); } }
      if (tear > 0.01) { ctx.fillStyle = 'rgba(160,210,255,0.9)'; ctx.globalAlpha *= tear; const tyy = E.y - 0.06 - tear * 0.12 * ((P.t * 1.2) % 1); ctx.beginPath(); ctx.ellipse(E.x + sd * 0.01, tyy, 0.011, 0.02, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(160,210,255,0.5)'; ctx.beginPath(); ctx.ellipse(E.x, E.y - 0.045, ew * 0.9, 0.012, 0, 0, 7); ctx.fill(); ctx.globalAlpha /= tear; }
    }
    if (isW) { const E0 = hp(0, ey); ctx.strokeStyle = 'rgba(20,16,20,0.9)'; ctx.lineWidth = lw * 1.2; if (Math.abs(hs) < 0.6) { const a = hp(-0.013, ey), b = hp(0.013, ey); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
    // nose
    const T = hp(0, -0.05, 0.245), B1 = hp(0, 0.005), B2 = hp(0, -0.09);
    if (Math.abs(hs) > 0.22 && T.d > -0.03) { ctx.fillStyle = rgb(skin); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(B1.x, B1.y); ctx.quadraticCurveTo(T.x, T.y + 0.025, T.x, T.y); ctx.quadraticCurveTo(T.x, T.y - 0.015, B2.x, B2.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else { ctx.strokeStyle = 'rgba(80,40,30,0.8)'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(B2.x - 0.01 * ch, -0.02); ctx.quadraticCurveTo(B2.x - 0.025 * ch, -0.075, B2.x + 0.012 * ch, -0.078); ctx.stroke(); }
    // moustache (mr)
    const my = isM ? -0.155 : -0.13;
    if (isM) { ctx.fillStyle = rgb(pal.hair); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); const N = 8; for (let q = 0; q <= N; q++) { const t = q / N * 2 - 1, p = hp((isW ? 0.07 : 0.115) * t, -0.092 - 0.012 * (1 - t * t)); if (q === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); } for (let q = N; q >= 0; q--) { const t = q / N * 2 - 1, p = hp((isW ? 0.07 : 0.115) * t, -0.125 + 0.03 * t * t); ctx.lineTo(p.x, p.y); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
    if (isE && P.beard !== false) { const bx = -hs * 0.075, rx = Math.abs(ch) * 0.185 + Math.abs(hs) * 0.15; ctx.fillStyle = rgb(tone(pal.hair)); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(bx - rx, -0.1); ctx.bezierCurveTo(bx - rx * 1.05, -0.1 - 0.2 * bsz, bx - rx * 0.4, -0.1 - 0.26 * bsz, bx, -0.1 - 0.275 * bsz); ctx.bezierCurveTo(bx + rx * 0.4, -0.1 - 0.26 * bsz, bx + rx * 1.05, -0.1 - 0.2 * bsz, bx + rx, -0.1); ctx.bezierCurveTo(bx + rx * 0.5, -0.16, bx - rx * 0.5, -0.16, bx - rx, -0.1); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(150,160,180,0.6)'; ctx.lineWidth = lw * 0.7; for (let q = -2; q <= 2; q++) { ctx.beginPath(); ctx.moveTo(bx + q * rx * 0.34, -0.2); ctx.quadraticCurveTo(bx + q * rx * 0.36, -0.28, bx + q * rx * 0.2, -0.345); ctx.stroke(); } }
    // mouth
    const mw = 0.056 * (1 + 0.5 * Math.max(0, smile)), M0 = hp(0, my);
    if (M0.d > -0.05) {
      if (mopen > 0.02) { const mo = hp(0, my - 0.005); ctx.fillStyle = '#3a0f18'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(mo.x, mo.y, 0.034 * clamp(M0.d / 0.2, 0.4, 1), 0.012 + 0.03 * mopen, 0, 0, 7); ctx.fill(); ctx.stroke(); }
      else { ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.1; ctx.beginPath(); for (let q = 0; q <= 8; q++) { const t = q / 8 * 2 - 1, p = hp(mw * t, my + (0.02 * smile - 0.02 * sad) * (1 - t * t) * 0.8 - 0.006 * (1 - t * t) + (-0.008 * smile + 0.014 * sad) * Math.abs(t)); if (q === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); } ctx.stroke(); }
    }
    ctx.restore();
  }
  // headwear: rosa's chef toque
  if (isK) { // gold crown with jewels over a short fur-trimmed cap
    ctx.fillStyle = rgb(tone([100, 22, 40])); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, 0.12, 0.215, 0.06, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = rgb(tone(pal.gold)); ctx.beginPath(); ctx.moveTo(-0.2, 0.11); ctx.lineTo(-0.21, 0.25); ctx.lineTo(-0.12, 0.2); ctx.lineTo(-0.06, 0.29); ctx.lineTo(0, 0.2); ctx.lineTo(0.06, 0.29); ctx.lineTo(0.12, 0.2); ctx.lineTo(0.21, 0.25); ctx.lineTo(0.2, 0.11); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = rgb(tone([230, 60, 70])); ctx.beginPath(); ctx.arc(0, 0.155, 0.022, 0, 7); ctx.fill(); ctx.fillStyle = rgb(tone([70, 150, 220])); for (const sx of [-0.1, 0.1]) { ctx.beginPath(); ctx.arc(sx, 0.145, 0.016, 0, 7); ctx.fill(); }
  }
  if (isG) { // iron helmet with a nasal bar
    ctx.fillStyle = rgb(tone([112, 118, 128])); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-0.225, 0.07); ctx.quadraticCurveTo(-0.24, 0.31, 0, 0.33); ctx.quadraticCurveTo(0.24, 0.31, 0.225, 0.07); ctx.quadraticCurveTo(0, 0.1, -0.225, 0.07); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(-0.07, 0.24, 0.035, 0.06, 0.3, 0, 7); ctx.fill();
    if (Math.abs(ch) > 0.35) { ctx.fillStyle = rgb(tone([96, 102, 112])); ctx.fillRect(-0.012 - hs * 0.05, 0.015, 0.024, 0.09); ctx.strokeRect(-0.012 - hs * 0.05, 0.015, 0.024, 0.09); }
  }
  if (P.nohat && P.hairCap) { const hc3 = P.hairCap; ctx.fillStyle = rgb(tone(hc3)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-0.205, 0.02); ctx.quadraticCurveTo(-0.25, 0.27, 0, 0.3); ctx.quadraticCurveTo(0.25, 0.27, 0.205, 0.02); ctx.quadraticCurveTo(0.14, 0.17, 0, 0.16); ctx.quadraticCurveTo(-0.14, 0.17, -0.205, 0.02); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (isVW || P.bun) { ctx.beginPath(); ctx.arc(-hs * 0.1 - 0.12 * (hs > 0 ? 1 : -1) * 0, 0.31, 0.07, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-0.205, 0.02); ctx.quadraticCurveTo(-0.27, -0.12, -0.2, -0.2); ctx.lineTo(-0.15, -0.12); ctx.quadraticCurveTo(-0.17, -0.02, -0.15, 0.04); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0.205, 0.02); ctx.quadraticCurveTo(0.27, -0.12, 0.2, -0.2); ctx.lineTo(0.15, -0.12); ctx.quadraticCurveTo(0.17, -0.02, 0.15, 0.04); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
  if ((isO || isVM) && !P.nohat) { const hc2 = P.hatCol || (isO ? [86, 64, 44] : [52, 50, 56]); ctx.fillStyle = rgb(tone(hc2)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, 0.115, 0.215, 0.05, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-0.2, 0.12); ctx.quadraticCurveTo(-0.21, 0.27, 0, 0.27); ctx.quadraticCurveTo(0.21, 0.27, 0.2, 0.12); ctx.closePath(); ctx.fill(); ctx.stroke(); if (P.kind === 'vm' && P.hat === 'cap') { ctx.fillStyle = rgb(tone(hc2)); ctx.beginPath(); ctx.ellipse(-hs * 0.18 + 0.0, 0.1, 0.1, 0.03, 0, 0, 7); ctx.fill(); } }
  if (isVW && !P.nohat) { const hc2 = P.hatCol || [50, 44, 58]; ctx.fillStyle = rgb(tone(hc2)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-0.215, 0.0); ctx.quadraticCurveTo(-0.26, 0.26, 0, 0.29); ctx.quadraticCurveTo(0.26, 0.26, 0.215, 0.0); ctx.quadraticCurveTo(0.12, 0.13, 0, 0.12); ctx.quadraticCurveTo(-0.12, 0.13, -0.215, 0.0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-hs * 0.1 - 0.17, 0.03); ctx.quadraticCurveTo(-hs * 0.1 - 0.3, -0.18, -hs * 0.1 - 0.12, -0.34); ctx.lineTo(-hs * 0.1 - 0.02, -0.2); ctx.quadraticCurveTo(-hs * 0.1 - 0.1, -0.05, -hs * 0.1 - 0.05, 0.06); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (isW) { // black bowler
    ctx.fillStyle = rgb(tone([26, 26, 32])); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, 0.1, 0.285, 0.05, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.19, 0.11); ctx.quadraticCurveTo(-0.2, 0.34, 0, 0.35); ctx.quadraticCurveTo(0.2, 0.34, 0.19, 0.11); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = rgb(tone([60, 60, 72])); ctx.fillRect(-0.19, 0.12, 0.38, 0.045); ctx.strokeRect(-0.19, 0.12, 0.38, 0.045); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.ellipse(-0.07, 0.27, 0.04, 0.07, 0.3, 0, 7); ctx.fill(); }
  ctx.restore();
  if (P.prop === 'phone') { const h = S(...handR), cr = P.crack || 0, sd = P.phoneSeed || 3; ctx.save(); ctx.translate(h[0], h[1] + 0.09); ctx.rotate(-0.12); ctx.lineJoin = 'round'; ctx.fillStyle = '#15161b'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.roundRect(-0.075, -0.13, 0.15, 0.26, 0.025); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6fb6ff'; ctx.beginPath(); ctx.roundRect(-0.063, -0.115, 0.126, 0.23, 0.015); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.moveTo(-0.063, -0.115); ctx.lineTo(0.0, -0.115); ctx.lineTo(-0.063, 0.0); ctx.fill();
    if (cr > 0) { ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = lw * 0.8; const n = Math.ceil(2 + cr * 9); for (let q = 0; q < n; q++) { const a0 = hsh(sd + q * 3.1) * 6.283, l0 = 0.05 + 0.1 * hsh(sd + q * 1.7) * Math.min(1, cr * 1.3); ctx.beginPath(); ctx.moveTo(0.02 * hsh(sd + 9), -0.02); let x = 0.02 * hsh(sd + 9), y = -0.02; for (let z = 1; z <= 3; z++) { x += Math.cos(a0 + 0.4 * hsh(sd + q + z)) * l0 / 3; y += Math.sin(a0 + 0.4 * hsh(sd + q * z)) * l0 / 3; ctx.lineTo(Math.max(-0.062, Math.min(0.062, x)), Math.max(-0.113, Math.min(0.113, y))); } ctx.stroke(); } if (cr >= 1) { ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = lw * 0.5; ctx.beginPath(); ctx.moveTo(-0.06, -0.1); ctx.lineTo(0.06, 0.1); ctx.stroke(); } }
    ctx.restore(); ctx.fillStyle = rgb(tone(pal.skin)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(h[0] + 0.04, h[1] + 0.02, 0.05, 0, 7); ctx.fill(); ctx.stroke(); }
  if (P.prop === 'umbrella') { const h = S(...handR); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 0.035 + lw * 2; ctx.beginPath(); ctx.moveTo(h[0], h[1] - 0.1); ctx.lineTo(h[0], h[1] + 0.95); ctx.stroke(); ctx.strokeStyle = '#3a2a20'; ctx.lineWidth = 0.022; ctx.stroke(); const cy = h[1] + 0.92; ctx.fillStyle = rgb(tone(P.umbCol || [168, 46, 46])); ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.2; ctx.beginPath(); ctx.moveTo(h[0] - 0.62, cy - 0.02); ctx.quadraticCurveTo(h[0] - 0.5, cy + 0.42, h[0], cy + 0.46); ctx.quadraticCurveTo(h[0] + 0.5, cy + 0.42, h[0] + 0.62, cy - 0.02); for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(h[0] + 0.62 - (i + 0.5) * 0.31, cy - 0.1, h[0] + 0.62 - (i + 1) * 0.31, cy - 0.02); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = lw; for (const k of [-0.31, 0, 0.31]) { ctx.beginPath(); ctx.moveTo(h[0], cy + 0.46); ctx.lineTo(h[0] + k, cy - 0.02); ctx.stroke(); } }
  if (P.prop === 'ladle') { const h = S(...handR); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 0.03 + lw * 2; ctx.beginPath(); ctx.moveTo(h[0], h[1] + 0.12); ctx.lineTo(h[0] - 0.08, h[1] - 0.3); ctx.stroke(); ctx.strokeStyle = '#a0a4ae'; ctx.lineWidth = 0.02; ctx.stroke(); ctx.fillStyle = '#a0a4ae'; ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.beginPath(); ctx.ellipse(h[0] - 0.09, h[1] - 0.33, 0.055, 0.04, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  if (P.prop === 'pen') { const h = S(...handR); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 0.022 + lw * 2; ctx.beginPath(); ctx.moveTo(h[0] + 0.03, h[1] + 0.06); ctx.lineTo(h[0] - 0.06, h[1] - 0.08); ctx.stroke(); ctx.strokeStyle = '#1c2a5a'; ctx.lineWidth = 0.014; ctx.stroke(); }
  if (P.prop === 'bundle') { const a = S(...handR), c = S(...handL), mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2; ctx.fillStyle = '#f0ecdf'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(mx, my + 0.03, 0.17, 0.095, -0.25, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = rgb([230, 186, 150]); ctx.beginPath(); ctx.arc(mx + 0.11, my + 0.07, 0.055, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.moveTo(mx - 0.12, my + 0.02); ctx.quadraticCurveTo(mx, my - 0.04, mx + 0.06, my + 0.05); ctx.stroke(); }
  if (P.watch) { const h = S(...handR), wt = P.watchT || { m: 197, s: 0 }, cx = h[0], cy = h[1] + 0.075, R = 0.075; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 0.014 + lw * 1.6; ctx.beginPath(); ctx.moveTo(cx, cy - R); ctx.quadraticCurveTo(cx + 0.06, cy - R - 0.1, cx + 0.16, cy - 0.2); ctx.stroke(); ctx.strokeStyle = '#d4b052'; ctx.lineWidth = 0.012; ctx.stroke();
    ctx.fillStyle = '#e8c860'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy + R + 0.008, 0.016, 0, 7); ctx.fillStyle = '#d4b052'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#faf4e0'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.82, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(30,20,10,0.8)'; ctx.lineWidth = lw * 0.5; for (let q = 0; q < 12; q++) { const a = q / 12 * 6.2832; ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * R * 0.68, cy - Math.cos(a) * R * 0.68); ctx.lineTo(cx + Math.sin(a) * R * 0.78, cy - Math.cos(a) * R * 0.78); ctx.stroke(); }
    const ha = ((wt.m / 60) % 12) / 12 * 6.2832, ma = ((wt.m % 60) + wt.s / 60) / 60 * 6.2832, sa = wt.s / 60 * 6.2832; ctx.lineCap = 'round'; ctx.strokeStyle = '#1a120c'; ctx.lineWidth = lw * 1.1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(ha) * R * 0.45, cy - Math.cos(ha) * R * 0.45); ctx.stroke(); ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(ma) * R * 0.7, cy - Math.cos(ma) * R * 0.7); ctx.stroke(); ctx.strokeStyle = '#a22a1c'; ctx.lineWidth = lw * 0.4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(sa) * R * 0.74, cy - Math.cos(sa) * R * 0.74); ctx.stroke(); }
  if (lateArm) drawArm(lateArm);
  if (P.prop === 'torch' || P.prop === 'key') { const h = S(...handR), fl2 = 0.5 + 0.5 * Math.sin(P.t * 17 + 1.3) * Math.sin(P.t * 7.1);
    if (P.prop === 'torch') { ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 0.055 + lw * 2; ctx.beginPath(); ctx.moveTo(h[0], h[1] - 0.14); ctx.lineTo(h[0], h[1] + 0.46); ctx.stroke(); ctx.strokeStyle = '#7a4c26'; ctx.lineWidth = 0.055; ctx.beginPath(); ctx.moveTo(h[0], h[1] - 0.14); ctx.lineTo(h[0], h[1] + 0.46); ctx.stroke();
      ctx.fillStyle = '#2a1a10'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.roundRect(h[0] - 0.05, h[1] + 0.38, 0.1, 0.12, 0.02); ctx.fill(); ctx.stroke();
      const fy = h[1] + 0.52; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(h[0], fy + 0.06, 0, h[0], fy + 0.06, 0.6); g.addColorStop(0, 'rgba(255,170,80,0.45)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(h[0] - 0.7, fy - 0.6, 1.4, 1.4); ctx.restore();
      ctx.fillStyle = '#ff8a2a'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(h[0] - 0.07, fy); ctx.quadraticCurveTo(h[0] - 0.09, fy + 0.12, h[0] + 0.01 * fl2, fy + 0.26 + 0.05 * fl2); ctx.quadraticCurveTo(h[0] + 0.09, fy + 0.12, h[0] + 0.07, fy); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.ellipse(h[0], fy + 0.07, 0.035, 0.07 + 0.02 * fl2, 0, 0, 7); ctx.fill(); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 0.04 + lw * 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0] - 0.1, h[1] + 0.12); ctx.stroke(); ctx.strokeStyle = '#e6c25a'; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0] - 0.1, h[1] + 0.12); ctx.stroke(); ctx.fillStyle = '#e6c25a'; ctx.beginPath(); ctx.arc(h[0] + 0.0, h[1] - 0.01, 0.04, 0, 7); ctx.fill(); ctx.stroke(); } }
  if (P.prop === 'plate') { const a = S(...handR), c = S(...handL), mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2 + 0.05; ctx.fillStyle = '#d9dce6'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(mx, my, 0.2, 0.045, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(mx, my + 0.01, 0.15, 0.11, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(mx, my + 0.12, 0.025, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 0.02; for (let q = 0; q < 2; q++) { ctx.beginPath(); ctx.moveTo(mx - 0.05 + q * 0.1, my + 0.17); ctx.bezierCurveTo(mx - 0.09 + q * 0.1, my + 0.25 + 0.02 * Math.sin(P.t * 3 + q), mx - 0.01 + q * 0.1, my + 0.3, mx - 0.04 + q * 0.1, my + 0.38); ctx.stroke(); } }
  if (P.spade) { const a0 = S(...handR), b0 = S(...handL); let dx = b0[0] - a0[0], dy = b0[1] - a0[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L; const top = [a0[0] - dx * 0.16, a0[1] - dy * 0.16], end = [b0[0] + dx * 0.78, b0[1] + dy * 0.78];
    ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 0.05 + lw * 2; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(end[0], end[1]); ctx.stroke(); ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(end[0], end[1]); ctx.stroke();
    ctx.save(); ctx.translate(end[0], end[1]); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2); ctx.fillStyle = '#9aa0aa'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-0.07, 0.02); ctx.lineTo(-0.1, -0.2); ctx.quadraticCurveTo(0, -0.27, 0.1, -0.2); ctx.lineTo(0.07, 0.02); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(-0.05, -0.18, 0.025, 0.16); ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(top[0] - 0.07, top[1]); ctx.lineTo(top[0] + 0.07, top[1]); ctx.stroke(); }
  if (P.pole) { const a0 = S(...handR), b0 = S(...handL); let dx = b0[0] - a0[0], dy = b0[1] - a0[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L; const top = [a0[0] - dx * 0.5, a0[1] - dy * 0.5], end = [b0[0] + dx * 1.35, b0[1] + dy * 1.35];
    ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 0.04 + lw * 2; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(end[0], end[1]); ctx.stroke(); ctx.strokeStyle = '#c8a24a'; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(end[0], end[1]); ctx.stroke();
    ctx.fillStyle = '#e8b04a'; ctx.beginPath(); ctx.arc(end[0], end[1], 0.03, 0, 7); ctx.fill(); if (P.pole === 2) { ctx.fillStyle = 'rgba(255,170,60,0.55)'; ctx.beginPath(); ctx.arc(end[0], end[1], 0.11, 0, 7); ctx.fill(); ctx.fillStyle = '#ffe49a'; ctx.beginPath(); ctx.ellipse(end[0], end[1] + 0.05, 0.03, 0.06, 0, 0, 7); ctx.fill(); } }
  if (P.prop === 'notebook') { const h = S(...handL); ctx.fillStyle = '#efe6cc'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.fillRect(h[0] - 0.08, h[1] - 0.06, 0.16, 0.2); ctx.strokeRect(h[0] - 0.08, h[1] - 0.06, 0.16, 0.2); ctx.strokeStyle = 'rgba(60,50,40,0.6)'; ctx.lineWidth = lw * 0.6; for (let q = 0; q < 4; q++) { ctx.beginPath(); ctx.moveTo(h[0] - 0.06, h[1] + 0.01 + q * 0.04); ctx.lineTo(h[0] + 0.06, h[1] + 0.01 + q * 0.04); ctx.stroke(); } }
  if (P.prop === 'envelope') { const h = S(...handR); ctx.fillStyle = '#f2ead4'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.fillRect(h[0] - 0.09, h[1] - 0.03, 0.18, 0.12); ctx.strokeRect(h[0] - 0.09, h[1] - 0.03, 0.18, 0.12); ctx.beginPath(); ctx.moveTo(h[0] - 0.09, h[1] + 0.09); ctx.lineTo(h[0], h[1] + 0.03); ctx.lineTo(h[0] + 0.09, h[1] + 0.09); ctx.stroke(); }
  if (P.prop === 'purse') { const h = S(...handR); ctx.fillStyle = '#6a3a22'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(h[0], h[1] - 0.06, 0.075, 0.09, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e6c25a'; ctx.beginPath(); ctx.ellipse(h[0], h[1] + 0.025, 0.04, 0.02, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,240,170,0.8)'; ctx.beginPath(); ctx.arc(h[0] + 0.01, h[1] + 0.03, 0.01, 0, 7); ctx.fill(); }
  if (P.prop === 'knife') { const h = S(...handR); ctx.strokeStyle = INK; ctx.lineWidth = 0.035 + lw * 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0] + 0.12, h[1] + 0.02); ctx.stroke(); ctx.strokeStyle = '#c8ccd6'; ctx.lineWidth = 0.025; ctx.beginPath(); ctx.moveTo(h[0] + 0.03, h[1]); ctx.lineTo(h[0] + 0.12, h[1] + 0.02); ctx.stroke(); }
  if (P.cuffs) { const hs2 = [S(...handR), S(...handL)]; ctx.strokeStyle = INK; ctx.lineWidth = 0.05 + lw * 2; for (const h of hs2) { ctx.beginPath(); ctx.arc(h[0], h[1], 0.075, 0, 7); ctx.stroke(); } ctx.strokeStyle = '#6c7078'; ctx.lineWidth = 0.04; for (const h of hs2) { ctx.beginPath(); ctx.arc(h[0], h[1], 0.075, 0, 7); ctx.stroke(); }
    if (P.chain) { const R = proj(P.chain); if (R) { const rl = [(R[0] - root[0]) / s, -(R[1] - root[1]) / s]; ctx.setLineDash([0.035, 0.022]); for (const h of hs2) { const mx = (h[0] + rl[0]) / 2, my = Math.min(h[1], rl[1]) - 0.12; ctx.strokeStyle = INK; ctx.lineWidth = 0.032 + lw * 1.4; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.quadraticCurveTo(mx, my, rl[0], rl[1]); ctx.stroke(); ctx.strokeStyle = '#8b9099'; ctx.lineWidth = 0.02; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.quadraticCurveTo(mx, my, rl[0], rl[1]); ctx.stroke(); } ctx.setLineDash([]); } } }
  ctx.restore();
}
