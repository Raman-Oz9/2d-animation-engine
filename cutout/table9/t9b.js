// TABLE NINE — narration timing, kinematics, puppets
'use strict';
const WORDS = []; (window.TIMING ? window.TIMING.beats : []).forEach(b => b.words.forEach(w => WORDS.push({ n: w.w.toLowerCase().replace(/[^a-z0-9'-]/g, ''), s: w.s, e: w.e })));
function tw(spec, off = 0) { const [w, k] = spec.split('#'); const n = w.toLowerCase().replace(/[^a-z0-9'-]/g, ''); let c = +(k || 0); for (const x of WORDS) if (x.n === n) { if (c === 0) return x.s + off; c--; } console.error('word not found', spec); return 0 + off; }
const DUR = window.TIMING ? window.TIMING.duration + 0.4 : 70.7;
// ---------- kinematics (all keyed to the narration) ----------
const MAN_SEAT = [-2.4, -0.02, 0.95], ROSA_SEAT = [-2.4, -0.02, -0.95], KIT = [1.3, 0, 7.5];
const wrapA = a => ((a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
const angL = (a, b, u) => a + wrapA(b - a) * u;
const eo = u => 1 - (1 - u) ** 3;
function walkSeg(a, b, t, t0, t1) {
  const u = clamp((t - t0) / (t1 - t0), 0, 1), d = Math.hypot(b[0] - a[0], b[2] - a[2]);
  return { pos: [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)], phi: Math.atan2(b[0] - a[0], b[2] - a[2]), m: clamp(Math.min(1, (t - t0) / 0.15, (t1 - t) / 0.15), 0.25, 1), ph: d * u / 0.75 * Math.PI + 1, sit: 0 };
}
const PHOTO_Z = t => lerp(0.55, -0.22, eo(clamp((t - 26.0) / 1.7, 0, 1)));
function manState(t) {
  const S = { vis: 1 - sstep(52.5, 53.4, t), hands: 'free', hood: 0 };
  if (t < 2.3) return Object.assign(S, { vis: 0, pos: [-0.9, 0, 0.9], phi: 0, m: 0, ph: 0, sit: 0 });
  if (t < 3.2) return Object.assign(S, walkSeg([-0.9, 0, 0.9], [-1.9, 0, 1.9], t, 2.3, 3.2));
  if (t < 3.3) return Object.assign(S, walkSeg([-1.9, 0, 1.9], [-2.4, 0, 1.2], t, 3.2, 3.5));
  if (t < 3.9) { const u = sstep(3.3, 3.9, t), a = [-2.4, 0, 1.2]; return Object.assign(S, { pos: [lerp(a[0], MAN_SEAT[0], u), lerp(0, MAN_SEAT[1], u), lerp(a[2], MAN_SEAT[2], u)], phi: angL(-2.2, Math.PI, u), m: 0, ph: 0, sit: u }); }
  const S2 = Object.assign(S, { pos: MAN_SEAT, phi: Math.PI, m: 0, ph: 0, sit: 1 });
  // slide the photo
  const push = sstep(25.8, 26.4, t) * (1 - sstep(26.9, 27.5, t));
  if (push > 0.01) S2.hR = [0.05, 0.77, lerp(0.42, clamp(0.95 - PHOTO_Z(t), 0.42, 0.6), push)];
  // trembling hand, lifting the spoon
  const lift = sstep(45.5, 46.4, t) * (1 - sstep(48.0, 48.7, t)), trem = sstep(44.5, 44.9, t) * (1 - sstep(48.6, 49.0, t));
  if (trem > 0.01) { const j = 0.011 * trem * (1 - 0.6 * lift); S2.hR = [lerp(0.17, 0.02, lift) + Math.sin(t * 38) * j, lerp(0.76, 0.8, lift) + Math.cos(t * 33) * j, lerp(0.42, 0.3, lift)]; S2.spoon = lift; }
  return S2;
}
function rosaState(t) {
  const S = { vis: 1, hood: 0, hands: 'free' };
  const k = [1.3, 0, 7.5];
  if (t < 20.0) {
    Object.assign(S, { pos: KIT, phi: Math.PI, m: 0, ph: 0, sit: 0 });
    if (t < 8.6) S.hR = [0.22 + 0.02 * Math.sin(t * 5), 1.03 + 0.05 * Math.abs(Math.sin(t * 6)), 0.5], S.hL = [-0.2, 1.03, 0.45];
    else S.hR = [0.2, 1.03, 0.5], S.hL = [-0.2, 1.03, 0.45];
    const sp = sstep(14.5, 15.1, t) * (1 - sstep(15.6, 16.2, t));
    if (t > 14.3 && t < 16.3) { S.spoon = sp; S.hR = [lerp(0.2, 0.02, sp), lerp(1.03, 1.2, sp), lerp(0.5, 0.3, sp)]; }
    return S;
  }
  if (t < 21.1) return Object.assign(S, walkSeg(KIT, [-1.1, 0, 7.0], t, 20.0, 21.1));
  if (t < 22.2) return Object.assign(S, walkSeg([-1.1, 0, 7.0], [-1.1, 0, 4.2], t, 21.1, 22.2));
  if (t < 22.55) return Object.assign(S, walkSeg([-1.5, 0, 0.4], [-2.4, 0, -1.35], t, 22.2, 22.55));
  if (t < 23.15) { const u = sstep(22.55, 23.15, t), a = [-2.4, 0, -1.35]; return Object.assign(S, { pos: [a[0], lerp(0, ROSA_SEAT[1], u), lerp(a[2], ROSA_SEAT[2], u)], phi: angL(-2.52, 0, u), m: 0, ph: 0, sit: u }); }
  if (t < 52.4) { Object.assign(S, { pos: ROSA_SEAT, phi: 0, m: 0, ph: 0, sit: 1 }); const hm = sstep(32.0, 32.5, t) * (1 - sstep(33.6, 34.2, t)); if (hm > 0.01) S.hR = [lerp(0.17, 0.08, hm), lerp(0.76, 0.98, hm), lerp(0.42, 0.3, hm)]; return S; }
  if (t < 53.0) { Object.assign(S, { pos: ROSA_SEAT, phi: 0, m: 0, ph: 0, sit: 1, vis: 1 - sstep(52.4, 53.0, t) }); return S; }
  if (t < 57.0) return Object.assign(S, { vis: 0, pos: [-1.3, 0, 3.4], phi: Math.PI, m: 0, ph: 0, sit: 0 });
  const w = walkSeg([-1.3, 0, 3.4], [-1.45, 0, 0.35], t, 57.0, 58.1);
  if (t < 58.1) { w.hR = [0.17, 1.0, 0.5]; w.hL = [-0.17, 1.0, 0.5]; w.carry = true; return Object.assign(S, w); }
  Object.assign(S, { pos: [-1.45, 0, 0.35], phi: angL(Math.atan2(-0.45, -3.05), -Math.PI / 2, sstep(58.1, 58.4, t)), m: 0, ph: 0, sit: 0 });
  if (t < 58.7) { S.hR = [0.17, lerp(1.0, 0.8, sstep(58.3, 58.7, t)), lerp(0.5, 0.62, sstep(58.3, 58.7, t))]; S.hL = [-0.17, lerp(1.0, 0.8, sstep(58.3, 58.7, t)), lerp(0.5, 0.62, sstep(58.3, 58.7, t))]; S.carry = t < 58.45; }
  return S;
}
function ik(a, b, l1, l2, bend) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const L = Math.hypot(...d) || 1e-4; const Lc = Math.min(L, l1 + l2 - 0.001); const u = d.map(x => x / L);
  const x = (l1 * l1 - l2 * l2 + Lc * Lc) / (2 * Lc), hh = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  let bv = [bend[0] - dot(bend, u) * u[0], bend[1] - dot(bend, u) * u[1], bend[2] - dot(bend, u) * u[2]]; const bl = Math.hypot(...bv) || 1; bv = bv.map(v => v / bl);
  return [[a[0] + u[0] * x + bv[0] * hh, a[1] + u[1] * x + bv[1] * hh, a[2] + u[2] * x + bv[2] * hh], [a[0] + u[0] * Lc, a[1] + u[1] * Lc, a[2] + u[2] * Lc]];
}
const PAL = {
  mr: { coat: [92, 98, 112], coatD: [66, 70, 84], trou: [74, 78, 92], skin: [214, 170, 136], boot: [30, 26, 28], trim: [238, 238, 242], hair: [200, 200, 204] },
  rosa: { coat: [238, 234, 224], coatD: [196, 190, 180], trou: [48, 46, 58], skin: [178, 120, 86], boot: [34, 28, 26], trim: [250, 246, 236], hair: [30, 20, 18] },
};
function drawPuppet(P) {
  if (P.vis <= 0.01) return;
  const isF = P.kind === 'rosa', isM = P.kind === 'mr'; const pal = PAL[P.kind], k = P.k || 1, sit = P.sit || 0, m = P.m || 0, ph = P.ph || 0;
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
  if (sit > 0.5) { handR = [0.17, 0.76, 0.42]; handL = [-0.17, 0.76, 0.42]; }
  if (P.hR) handR = P.hR; if (P.hL) handL = P.hL;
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
  const drawArm = A => { const a = S(...A.sh), e = S(...A.el), h = S(...A.hd); limb(a, e, 0.115, tone(pal.coat)); limb(e, h, 0.095, tone(pal.coatD)); ctx.fillStyle = rgb(tone(pal.skin)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(h[0], h[1], 0.058, 0, 7); ctx.fill(); ctx.stroke(); if (P.spoon !== undefined && A.i === 0) { ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.6 + lw * 1.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(h[0], h[1] + 0.03); ctx.lineTo(h[0], h[1] + 0.15); ctx.stroke(); ctx.strokeStyle = '#d4d7de'; ctx.lineWidth = lw * 2.6; ctx.beginPath(); ctx.moveTo(h[0], h[1] + 0.03); ctx.lineTo(h[0], h[1] + 0.15); ctx.stroke(); ctx.fillStyle = (P.spoonFull === 0) ? '#d4d7de' : '#e07a38'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.ellipse(h[0], h[1] + 0.165, 0.032, 0.024, 0, 0, 7); ctx.fill(); ctx.stroke(); if (P.spoonFull !== 0) { ctx.fillStyle = '#e07a38'; ctx.beginPath(); ctx.ellipse(h[0], h[1] + 0.168, 0.022, 0.014, 0, 0, 7); ctx.fill(); } } };
  const lateArm = (P.spoon !== undefined && cs > 0.05) ? arms.find(a => a.i === 0) : null;
  arms.filter(a => a.d < 0 && a !== lateArm).forEach(drawArm);
  // torso (coat)
  const wa = Math.abs(cs), wide = isM ? 1.28 : 1.0;
  const shw = lerp(0.12, 0.21, wa) * wide; let hmw = lerp(0.2, 0.36, wa) * wide * (isF ? 1.0 : 0.9); hmw = lerp(hmw, shw * 1.22, sit);
  const top = shY + 0.02, hemY = lerp(0.4, hipY - 0.1, sit * 0.9) - (isF ? 0 : 0.12 * (1 - sit));
  const hemZ = (-0.08 * m - 0.02 * Math.sin(P.t * 3)) * (1 - sit), hx = -sn * hemZ + (-sn * lean * 0);
  ctx.beginPath(); ctx.moveTo(-shw + (-sn * lean), top); ctx.quadraticCurveTo(-shw - 0.05 * wide, lerp(0.95, hipY + 0.05, sit), -hmw + hx, hemY);
  const nz = 6; for (let q = 0; q <= nz; q++) { const u = q / nz; ctx.lineTo(lerp(-hmw, hmw, u) + hx, hemY + (isF ? (q % 2 ? -0.03 : 0.01) : 0) + 0.012 * Math.sin(P.t * 4 + q)); }
  ctx.quadraticCurveTo(shw + 0.05 * wide, lerp(0.95, hipY + 0.05, sit), shw + (-sn * lean), top); ctx.closePath();
  const cg = ctx.createLinearGradient(-hmw, 0, hmw, 0); cg.addColorStop(0, rgb(tone(pal.coatD))); cg.addColorStop(0.5, rgb(tone(pal.coat))); cg.addColorStop(1, rgb(tone(mixc(pal.coat, pal.coatD, 0.4))));
  ctx.fillStyle = cg; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); // interior-lamp warm wash
  const wg = ctx.createLinearGradient(0, top, 0, hemY); wg.addColorStop(0, `rgba(255,190,110,${0.16 * lt})`); wg.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = wg; ctx.fillRect(-1, -1, 2, 3);
  if (isF) { ctx.fillStyle = rgb(tone([54, 62, 98])); ctx.fillRect(-hmw * 1.05, hemY - 0.02, hmw * 2.1, (top - 0.24) - hemY); ctx.strokeStyle = 'rgba(6,8,20,0.6)'; ctx.lineWidth = lw * 0.9; ctx.strokeRect(-hmw * 1.05, hemY - 0.02, hmw * 2.1, (top - 0.24) - hemY); }
  if (false) { // raincoat shine streaks + toggles
    ctx.strokeStyle = 'rgba(255,250,210,0.35)'; ctx.lineWidth = lw * 2; ctx.beginPath(); ctx.moveTo(-shw * 0.5, top - 0.05); ctx.lineTo(-hmw * 0.7, hemY + 0.1); ctx.stroke();
  } ctx.restore();
  ctx.strokeStyle = 'rgba(6,8,20,0.75)'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); if (cs > 0.1) { const x = -sn * 0.12; ctx.moveTo(x, top - 0.02); ctx.lineTo(x * 1.2, hemY + 0.05); } else if (cs < -0.1) { ctx.moveTo(sn * 0.12, top - 0.02); ctx.lineTo(sn * 0.12, hemY + 0.05); } ctx.stroke();
  if (cs > 0.2 && isM) { ctx.fillStyle = '#b8323a'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; const tx = -sn * 0.12; ctx.beginPath(); ctx.moveTo(tx - 0.03, top - 0.03); ctx.lineTo(tx + 0.03, top - 0.03); ctx.lineTo(tx + 0.045, top - 0.26); ctx.lineTo(tx, top - 0.31); ctx.lineTo(tx - 0.045, top - 0.26); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  arms.filter(a => a.d >= 0 && a !== lateArm).forEach(drawArm);
  // collar
  ctx.fillStyle = rgb(tone(isF ? pal.coatD : pal.trim)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, top - 0.02, lerp(0.12, 0.19, wa) * wide, 0.06, 0, 0, 7); ctx.fill(); ctx.stroke();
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
    ctx.fillStyle = rgb(tone([198, 198, 202])); const back = clamp(-ch * 1.6, 0, 1), sideBack = clamp(Math.abs(hs) * 1.2, 0, 1);
    if (back > 0.02) { ctx.globalAlpha *= back; ctx.beginPath(); ctx.ellipse(0, -0.09, 0.21, 0.13, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    if (sideBack > 0.02 && ch > -0.3) { ctx.globalAlpha = sideBack * 0.9; ctx.beginPath(); ctx.ellipse(hs * 0.15, -0.03, 0.07, 0.15, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  }
  const wl = ctx.createRadialGradient(-hs * 0.08, -0.02, 0.02, -hs * 0.08, -0.02, 0.32); wl.addColorStop(0, `rgba(255,190,110,${0.26 * lt})`); wl.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = wl; ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
  ear(-1, true); ear(1, true);
  if (isM) { // grey tufts over the ears (front view)
    ctx.fillStyle = rgb(tone([198, 198, 202])); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8;
    for (const sd of [-1, 1]) { const p = hp(sd * 0.19, 0.04, -0.03); if (p.d > -0.02) { ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.048, 0.085, sd * 0.3 * ch, 0, 7); ctx.fill(); ctx.stroke(); } }
  }
  // ---- face features (only the ones that face the camera) ----
  const ey = 0.0, eyeFace = hp(0, ey);
  if (eyeFace.d > -0.02) {
    ctx.save(); ctx.globalAlpha = clamp((eyeFace.d + 0.02) / 0.06, 0, 1);
    for (const sd of [-1, 1]) {
      const E = hp(sd * 0.075, ey); if (E.d < 0.015) continue; const wf = clamp(E.d / 0.17, 0.3, 1);
      const ew = 0.044 * (1 + 0.15 * wideE) * wf * (isF ? 1.1 : 1), eh = 0.05 * (1 + 0.22 * wideE) * Math.max(0.05, op) * (isF ? 1.15 : 1);
      ctx.fillStyle = '#f4f0e6'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.ellipse(E.x, E.y, ew, Math.max(0.006, eh), 0, 0, 7); ctx.fill(); ctx.stroke();
      if (op > 0.25) { ctx.fillStyle = '#1a1018'; ctx.beginPath(); ctx.ellipse(E.x + look[0] * wf, E.y + look[1], 0.03 * wf + 0.006, 0.03, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,230,180,0.9)'; ctx.beginPath(); ctx.arc(E.x + look[0] * wf + 0.009 * wf, E.y + look[1] + 0.011, 0.008, 0, 7); ctx.fill(); }
      if (isF) { ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.4; ctx.beginPath(); ctx.moveTo(E.x - ew, E.y + 0.005); ctx.quadraticCurveTo(E.x, E.y + eh * 1.15 + 0.02, E.x + ew, E.y + 0.005); ctx.stroke(); }
      // brow
      const b0 = hp(sd * 0.115, 0.088 + 0.04 * wideE), b1 = hp(sd * 0.035, 0.088 + 0.04 * wideE); ctx.strokeStyle = rgb(isM ? [110, 110, 114] : [20, 14, 18]); ctx.lineWidth = lw * (isM ? 2.8 : 1.7);
      const inner = sd; ctx.beginPath(); ctx.moveTo(b0.x, b0.y - 0.012 * sad * -inner + 0.0); ctx.lineTo(b1.x, b1.y + 0.03 * sad + 0.04 * wideE * 0.0); ctx.stroke();
      if (isM) { ctx.strokeStyle = 'rgba(20,16,20,0.9)'; ctx.lineWidth = lw * 1.2; ctx.beginPath(); ctx.ellipse(E.x, E.y, 0.062 * wf, 0.058, 0, 0, 7); ctx.stroke(); const T = hp(sd * RX * 0.98, 0.0, -0.01); if (Math.abs(hs) > 0.35 && T.d > -0.05) { ctx.beginPath(); ctx.moveTo(E.x + (T.x > E.x ? 0.062 * wf : -0.062 * wf), E.y); ctx.lineTo(T.x, T.y + 0.01); ctx.stroke(); } }
      if (tear > 0.01) { ctx.fillStyle = 'rgba(160,210,255,0.9)'; ctx.globalAlpha *= tear; const tyy = E.y - 0.06 - tear * 0.12 * ((P.t * 1.2) % 1); ctx.beginPath(); ctx.ellipse(E.x + sd * 0.01, tyy, 0.011, 0.02, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(160,210,255,0.5)'; ctx.beginPath(); ctx.ellipse(E.x, E.y - 0.045, ew * 0.9, 0.012, 0, 0, 7); ctx.fill(); ctx.globalAlpha /= tear; }
    }
    if (isM) { const E0 = hp(0, ey); ctx.strokeStyle = 'rgba(20,16,20,0.9)'; ctx.lineWidth = lw * 1.2; if (Math.abs(hs) < 0.6) { const a = hp(-0.013, ey), b = hp(0.013, ey); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
    // nose
    const T = hp(0, -0.05, 0.245), B1 = hp(0, 0.005), B2 = hp(0, -0.09);
    if (Math.abs(hs) > 0.22 && T.d > -0.03) { ctx.fillStyle = rgb(skin); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(B1.x, B1.y); ctx.quadraticCurveTo(T.x, T.y + 0.025, T.x, T.y); ctx.quadraticCurveTo(T.x, T.y - 0.015, B2.x, B2.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else { ctx.strokeStyle = 'rgba(80,40,30,0.8)'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(B2.x - 0.01 * ch, -0.02); ctx.quadraticCurveTo(B2.x - 0.025 * ch, -0.075, B2.x + 0.012 * ch, -0.078); ctx.stroke(); }
    // moustache (mr)
    const my = isM ? -0.155 : -0.13;
    if (isM) { ctx.fillStyle = rgb([210, 210, 214]); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); const N = 8; for (let q = 0; q <= N; q++) { const t = q / N * 2 - 1, p = hp(0.1 * t, -0.092 - 0.012 * (1 - t * t)); if (q === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); } for (let q = N; q >= 0; q--) { const t = q / N * 2 - 1, p = hp(0.1 * t, -0.125 + 0.03 * t * t); ctx.lineTo(p.x, p.y); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // mouth
    const mw = 0.056 * (1 + 0.5 * Math.max(0, smile)), M0 = hp(0, my);
    if (M0.d > 0.0) {
      if (mopen > 0.02) { const mo = hp(0, my - 0.005); ctx.fillStyle = '#3a0f18'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(mo.x, mo.y, 0.034 * clamp(M0.d / 0.2, 0.4, 1), 0.012 + 0.03 * mopen, 0, 0, 7); ctx.fill(); ctx.stroke(); }
      else { ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.1; ctx.beginPath(); for (let q = 0; q <= 8; q++) { const t = q / 8 * 2 - 1, p = hp(mw * t, my + (0.02 * smile - 0.02 * sad) * (1 - t * t) * 0.8 - 0.006 * (1 - t * t) + (-0.008 * smile + 0.014 * sad) * Math.abs(t)); if (q === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); } ctx.stroke(); }
    }
    ctx.restore();
  }
  // headwear: rosa's chef toque
  if (isF) { ctx.fillStyle = rgb(tone([242, 240, 234])); ctx.strokeStyle = INK; ctx.lineWidth = lw; const tx = hs * 0.02; ctx.beginPath(); ctx.roundRect(tx - 0.2, 0.15, 0.4, 0.11, 0.04); ctx.fill(); ctx.stroke(); for (const [ox, oy, rr] of [[-0.12, 0.3, 0.1], [0, 0.35, 0.12], [0.12, 0.3, 0.1]]) { ctx.beginPath(); ctx.arc(tx + ox, oy, rr, 0, 7); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.roundRect(tx - 0.2, 0.152, 0.4, 0.105, 0.04); ctx.fill(); }
  ctx.restore();
  if (lateArm) drawArm(lateArm);
  ctx.restore();
}
