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
  if (trem > 0.01) { const j = 0.011 * trem * (1 - 0.6 * lift); S2.hR = [lerp(0.17, 0.05, lift) + Math.sin(t * 38) * j, lerp(0.76, 1.0, lift) + Math.cos(t * 33) * j, lerp(0.42, 0.3, lift)]; S2.spoon = lift; }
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
    if (t > 14.3 && t < 16.3) { S.spoon = sp; S.hR = [lerp(0.2, 0.07, sp), lerp(1.03, 1.34, sp), lerp(0.5, 0.3, sp)]; }
    return S;
  }
  if (t < 21.1) return Object.assign(S, walkSeg(KIT, [-1.1, 0, 7.0], t, 20.0, 21.1));
  if (t < 22.2) return Object.assign(S, walkSeg([-1.1, 0, 7.0], [-1.1, 0, 4.2], t, 21.1, 22.2));
  if (t < 22.55) return Object.assign(S, walkSeg([-1.5, 0, 0.4], [-2.4, 0, -1.35], t, 22.2, 22.55));
  if (t < 23.15) { const u = sstep(22.55, 23.15, t), a = [-2.4, 0, -1.35]; return Object.assign(S, { pos: [a[0], lerp(0, ROSA_SEAT[1], u), lerp(a[2], ROSA_SEAT[2], u)], phi: angL(-2.52, 0, u), m: 0, ph: 0, sit: u }); }
  if (t < 52.4) { Object.assign(S, { pos: ROSA_SEAT, phi: 0, m: 0, ph: 0, sit: 1 }); const hm = sstep(32.0, 32.5, t) * (1 - sstep(33.6, 34.2, t)); if (hm > 0.01) S.hR = [lerp(0.17, 0.08, hm), lerp(0.76, 0.98, hm), lerp(0.42, 0.3, hm)]; return S; }
  if (t < 53.0) { Object.assign(S, { pos: ROSA_SEAT, phi: 0, m: 0, ph: 0, sit: 1, vis: 1 - sstep(52.4, 53.0, t) }); return S; }
  if (t < 57.0) return Object.assign(S, { vis: 0, pos: [-1.3, 0, 3.4], phi: Math.PI, m: 0, ph: 0, sit: 0 });
  const w = walkSeg([-1.3, 0, 3.4], [-1.75, 0, 0.35], t, 57.0, 58.1);
  if (t < 58.1) { w.hR = [0.15, 1.02, 0.45]; w.hL = [-0.15, 1.02, 0.45]; w.carry = true; return Object.assign(S, w); }
  Object.assign(S, { pos: [-1.75, 0, 0.35], phi: angL(Math.atan2(-0.45, -3.05), -Math.PI / 2, sstep(58.1, 58.4, t)), m: 0, ph: 0, sit: 0 });
  if (t < 58.7) { S.hR = [0.15, lerp(1.02, 0.82, sstep(58.3, 58.7, t)), 0.45]; S.hL = [-0.15, lerp(1.02, 0.82, sstep(58.3, 58.7, t)), 0.45]; S.carry = t < 58.45; }
  return S;
}
