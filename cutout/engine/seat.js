// SEATING + LYING GEOMETRY. Everything is solved from real heights so the body rests ON the object:
// puppet-local units, 1 m = 490 units, standing hip joint = 389 above the feet, feet 36 above the floor line.
'use strict';
const ST = { HIP_ABOVE_SEAT: 46, KNEE: 100 * Math.PI / 180, BACK: 55 };
// Pose that puts the hip joint ON a seat whose top is seatH units above the floor, with the feet flat on the floor and the knees bent naturally.
function seatPose(seatH, o = {}) {
  const hipY = -(seatH + ST.HIP_ABOVE_SEAT), a = 182, b = 172, dy = seatH + ST.HIP_ABOVE_SEAT - 36;
  const D = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(o.knee || ST.KNEE)), fx = Math.sqrt(Math.max(70 * 70, D * D - dy * dy)) + (o.fx || 0);
  const foot = [Math.min(fx, a + b - 20), -36 - (o.lift || 0), o.footRot || 0];
  return { hip: [0, hipY], lean: o.lean == null ? .05 : o.lean, footF: foot, footB: [foot[0] - (o.apart == null ? 36 : o.apart), -40 - (o.lift || 0), 0],
    handF: o.hf || [foot[0] * .7, hipY - 18], handB: o.hb || [foot[0] * .55 + 10, hipY - 8] };
}
// Draw a seat in puppet units around the hip x; face flips it. o: h (seat top above floor), d (cushion depth), back (backrest height above seat, 0 = stool), recline, col [base, shade], arm.
function seatDraw(g, x, floorY, s, face, o = {}) {
  const h = o.h || 215, d = o.d || 220, bk = o.back == null ? 360 : o.back, col = o.col || ['#2a4a8a', '#10224a'], rec = o.recline || .08;
  g.save(); g.translate(x, floorY); g.scale(s * (face || 1), s);
  const st = { light: [-.5, -.8], depth: 6, lw: 6 };
  if (o.pedestal) { cel(g, box(-8, -h + 40, 16, h - 40, 4), Object.assign({ base: '#5a6272', shade: '#262c38' }, st)); cel(g, box(-62, -h + 34, 130, 14, 3), Object.assign({ base: '#5a6272', shade: '#262c38' }, st)); }
  else { const lc = o.legcol || ['#6a4a2c', '#2a1a0c']; for (const lx of [-74, d - 96]) { cel(g, box(lx, -h + 30, 18, h - 30, 3), Object.assign({ base: lc[0], shade: lc[1] }, st)); } cel(g, box(-72, -h * .45, d - 100, 12, 3), Object.assign({ base: lc[0], shade: lc[1] }, st)); }
  if (bk > 0) { g.save(); g.translate(-72, -h); g.rotate(-rec); cel(g, smooth([[-26, 0], [30, 0], [34, -bk * .9], [24, -bk], [-18, -bk], [-30, -bk * .9]], true, 1 / 10), Object.assign({ base: col[0], shade: col[1] }, st)); g.restore(); }
  cel(g, smooth([[-80, -h + 6], [-80, -h - 8], [d - 70, -h - 8], [d - 50, -h + 4], [d - 56, -h + 34], [-70, -h + 40]], true, 1 / 8), Object.assign({ base: col[0], shade: col[1] }, st)); // cushion: top at -h
  if (o.arm) cel(g, box(-60, -h - 78, 130, 20, 8), Object.assign({ base: '#8a92a2', shade: '#3a4252' }, st));
  g.restore();
}
// A person sitting: the seat is drawn first, then the puppet whose hips rest on its top. Returns nothing. o: seat opts + pose opts + emo + k + ph + po (pose overrides).
function glSit(g, t, x, floorY, s, outfit, face, o = {}) {
  const h = o.h || 215; if (!o.noSeat) seatDraw(g, x, floorY, s, face, o);
  const base = emo(sbP('sit', t, { ph: o.ph || 0 }).pose, o.emo || 'neutral', t, o.k == null ? .85 : o.k);
  const pose = Object.assign({}, base, seatPose(h, o), o.po || {}); if (o.fn) o.fn(pose);
  fill(g, oval(x, floorY + 6, 90 * s, 9 * s), 'rgba(0,0,0,.28)'); bxPer(g, x, floorY, s, pose, outfit, face);
}
// A person lying on their back on a surface whose top is surfY: head to the left when face = 1 (right when -1). hx = hip x.
function glLie(g, t, hx, surfY, s, outfit, face, o = {}) {
  const base = emo(sbP('arms', t, { ph: o.ph || 0 }).pose, o.emo || 'neutral', t, o.k == null ? .7 : o.k);
  const pose = Object.assign({}, base, { hip: [0, -389], lean: 0, footF: [0, -36, 0], footB: [-6, -40, 0], handF: o.hf || [30, -300], handB: o.hb || [18, -280], head: Object.assign({}, base.head, { rot: 0 }) }, o.po || {});
  g.save(); g.translate(hx, surfY - ST.BACK * s); g.rotate(face > 0 ? -Math.PI / 2 : Math.PI / 2); bxPer(g, 0, 389 * s, s, pose, outfit, face > 0 ? 1 : -1); g.restore();
}
// bed: floor y, left x of the frame, length in units; returns the surface y. Draws frame + mattress + pillow; call glBlanket after glLie.
function bedDraw(g, x0, floorY, s, len = 1100, o = {}) {
  const H = o.h || 250, th = 70, top = floorY - (H + th) * s; g.save(); g.translate(x0, floorY); g.scale(s, s);
  const st = { light: [-.5, -.8], depth: 6, lw: 6 };
  for (const lx of [20, len - 20]) cel(g, box(lx - 10, -H, 20, H, 3), Object.assign({ base: '#8a92a2', shade: '#3a4252' }, st));
  cel(g, box(0, -H - 14, len, 24, 5), Object.assign({ base: '#9aa2b2', shade: '#3a4252' }, st));
  cel(g, box(-4, -H - th, len + 8, th, 22), Object.assign({ base: o.mat || '#f0f2f6', shade: '#a8aebc' }, st));
  if (o.head !== false) cel(g, box(-30, -H - 330, 30, 330, 6), Object.assign({ base: '#8a92a2', shade: '#3a4252' }, st));
  g.restore(); return top;
}
function pillowDraw(g, x, surfY, s, w = 190) { g.save(); g.translate(x, surfY); g.scale(s, s); cel(g, smooth([[-w / 2, 0], [-w / 2 + 14, -34], [0, -44], [w / 2 - 14, -34], [w / 2, 0]], true, 1 / 6), { base: '#fafbfd', shade: '#b8bece', light: [-.5, -.8], depth: 5, lw: 5 }); g.restore(); }
function blanketDraw(g, x0, x1, surfY, s, col = ['#6aa0c8', '#2a5a8a'], th = 118) { g.save(); cel(g, smooth([[x0, surfY], [x0 + 8, surfY - th * s * .7], [x0 + 60 * s, surfY - th * s], [x1 - 40 * s, surfY - th * s * .9], [x1, surfY - th * s * .3], [x1 + 4, surfY + 18 * s], [x1 - 30 * s, surfY + 30 * s], [x0 + 20 * s, surfY + 24 * s]], true, 1 / 8), { base: col[0], shade: col[1], light: [-.5, -.8], depth: 6, lw: 5 }); g.restore(); }
