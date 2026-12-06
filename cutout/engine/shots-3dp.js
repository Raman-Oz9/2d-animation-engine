// 3D people and a camera director for the mesh world. A person is a skeleton of tubes and spheres: it walks, turns,
// sits, reaches and looks, and can be filmed from any side. WORLD: 1 unit = 10 cm, a person is 17.5 units tall.
'use strict';
function k3tube(p0, p1, r0, r1, col, n = 6, o = {}) {
  const a = k3norm(k3sub(p1, p0)), h = Math.abs(a[1]) < .9 ? [0, 1, 0] : [1, 0, 0], u = k3norm(k3cross(a, h)), v = k3cross(a, u), mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2];
  const ring = (P, r, k) => { const q = k / n * TAU, cs = Math.cos(q), sn = Math.sin(q); return [P[0] + (u[0] * cs + v[0] * sn) * r, P[1] + (u[1] * cs + v[1] * sn) * r, P[2] + (u[2] * cs + v[2] * sn) * r]; };
  const fs = []; for (let k = 0; k < n; k++) fs.push(k3face([ring(p0, r0, k), ring(p0, r0, k + 1), ring(p1, r1, k + 1), ring(p1, r1, k)], col, mid, o));
  if (o.caps) { fs.push(k3face(Array.from({ length: n }, (_, k) => ring(p1, r1, k)), col, p0, o)); fs.push(k3face(Array.from({ length: n }, (_, k) => ring(p0, r0, k)), col, p1, o)); }
  return fs;
}
// elliptical tube with explicit cross-section axes (torso)
function k3tubeE(p0, p1, u, v, rx0, rz0, rx1, rz1, col, n = 8, o = {}) {
  const mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2];
  const ring = (P, rx, rz, k) => { const q = (k + .5) / n * TAU, cs = Math.cos(q) * rx, sn = Math.sin(q) * rz; return [P[0] + u[0] * cs + v[0] * sn, P[1] + u[1] * cs + v[1] * sn, P[2] + u[2] * cs + v[2] * sn]; };
  const fs = []; for (let k = 0; k < n; k++) fs.push(k3face([ring(p0, rx0, rz0, k), ring(p0, rx0, rz0, k + 1), ring(p1, rx1, rz1, k + 1), ring(p1, rx1, rz1, k)], col, mid, o));
  fs.push(k3face(Array.from({ length: n }, (_, k) => ring(p1, rx1, rz1, k)), col, p0, o)); fs.push(k3face(Array.from({ length: n }, (_, k) => ring(p0, rx0, rz0, k)), col, p1, o));
  return fs;
}
// lat-long sphere; T maps a local point (x,y,z) to world; keep(dirLocal) filters faces
function k3sphere(T, r, col, o = {}) {
  const segs = o.segs || 9, rings = o.rings || 6, sx = o.sx || 1, sy = o.sy || 1, sz = o.sz || 1, fs = [], ctr = T([0, 0, 0]);
  const pt = (i, j) => { const ph = i / rings * Math.PI, th = j / segs * TAU; return [r * sx * Math.sin(ph) * Math.cos(th), r * sy * Math.cos(ph), r * sz * Math.sin(ph) * Math.sin(th)]; };
  for (let i = 0; i < rings; i++) for (let j = 0; j < segs; j++) {
    const q = [pt(i, j), pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j)], m = [0, 1, 2, 3].reduce((s, k) => [s[0] + q[k][0] / 4, s[1] + q[k][1] / 4, s[2] + q[k][2] / 4], [0, 0, 0]);
    if (o.keep && !o.keep(k3norm(m))) continue;
    const pts = q.map(T); const f = k3face(pts, col, ctr, o.f || {}); fs.push(f);
  }
  return fs;
}
function k3disc(c, nrm, ru, rv, r, col, n = 8, o = {}) { const pts = []; for (let k = 0; k < n; k++) { const q = k / n * TAU, cs = Math.cos(q) * r, sn = Math.sin(q) * r; pts.push([c[0] + ru[0] * cs + rv[0] * sn, c[1] + ru[1] * cs + rv[1] * sn, c[2] + ru[2] * cs + rv[2] * sn]); } return k3face(pts, col, null, Object.assign({ n: nrm }, o)); }
const k3add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
// 2-bone IK: returns the elbow/knee point
function k3ik(S, T, L1, L2, pole) {
  let d = k3sub(T, S), dist = Math.hypot(...d); const dir = dist ? [d[0] / dist, d[1] / dist, d[2] / dist] : [0, -1, 0]; dist = Math.min(dist, L1 + L2 - .02);
  const a = (L1 * L1 - L2 * L2 + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), pd = pole[0] * dir[0] + pole[1] * dir[1] + pole[2] * dir[2], pp = k3norm([pole[0] - dir[0] * pd, pole[1] - dir[1] * pd, pole[2] - dir[2] * pd]);
  return { elbow: k3add(k3add(S, dir, a), pp, h), hand: k3add(S, dir, dist) };
}
const K3_PAL = {
  dana: { coat: '#34507c', pants: '#26364f', skin: '#c58a68', hair: '#2a1a14', shoe: '#101216', cap: '#1d2842', trim: '#e8c040', bun: 1, sleeveLow: '#34507c' },
  rosa: { coat: '#2f8f8c', pants: '#3f4458', skin: '#9a6846', hair: '#16100e', shoe: '#20262c', bun: 1, scarf: '#d9a42c', sleeveLow: '#9a6846' },
  boy: { coat: '#7fb6ff', pants: '#6a9ae6', skin: '#d9a27c', hair: '#5a3a24', shoe: '#e8e8f0', sleeveLow: '#7fb6ff' }
};
// pose: x,y,z position of the soles, h heading, ph walk phase, amt walk amount, sit 0..1, lean, hy/hp head yaw/pitch,
// armR/armL: {w, world:[X,Y,Z]} or {w, local:[x,y,z]}, brow, mouth, blink
function k3person(a, pal, s = 1) {
  const ch = Math.cos(a.h || 0), sh = Math.sin(a.h || 0), amt = a.amt || 0, ph = a.ph || 0, sit = a.sit || 0, lean = (a.lean || 0) + amt * .07, fs = [];
  const W = p => [a.x + (p[0] * ch - p[2] * sh) * s, a.y + p[1] * s, a.z + (p[0] * sh + p[2] * ch) * s], WV = v => [(v[0] * ch - v[2] * sh), v[1], (v[0] * sh + v[2] * ch)];
  const inv = P => { const dx = (P[0] - a.x) / s, dz = (P[2] - a.z) / s; return [dx * ch + dz * sh, (P[1] - a.y) / s, -dx * sh + dz * ch]; };
  const L1 = 4.5, L2 = 4.4, legs = [1, -1].map(sd => { const w = Math.sin(ph + (sd > 0 ? 0 : Math.PI)); let aa = w * .62 * amt, kk = Math.max(0, Math.sin(ph + (sd > 0 ? 0 : Math.PI) + 1.3)) * 1.05 * amt, b = aa - kk; aa = lerp(aa, 1.45, sit); b = lerp(b, .05, sit); return { sd, aa, b, fy: L1 * Math.cos(aa) + L2 * Math.cos(b) }; });
  const hipY = Math.max(legs[0].fy, legs[1].fy) - (a.crouch || 0), P0 = [0, hipY, 0], C = [Math.sin(lean) * 5.4, hipY + Math.cos(lean) * 5.4, 0];
  const fwd = [ch, 0, sh], side = [-sh, 0, ch], up = [0, 1, 0];
  const torsoU = (rx0, rz0, rx1, rz1, p0, p1, col) => fs.push(...k3tubeE(W(p0), W(p1), fwd, side, rx0 * s, rz0 * s, rx1 * s, rz1 * s, col, 8));
  const Wa = [P0[0], hipY + 2.3, 0];
  torsoU(2.0, 2.7, 1.9, 2.4, P0, Wa, pal.pants); torsoU(1.9, 2.45, 2.1, 3.15, Wa, C, pal.coat);
  // legs
  for (const L of legs) {
    const hp = [0, hipY, L.sd * 1.25], kn = [hp[0] + L1 * Math.sin(L.aa), hp[1] - L1 * Math.cos(L.aa), hp[2]], an = [kn[0] + L2 * Math.sin(L.b), kn[1] - L2 * Math.cos(L.b), kn[2]];
    fs.push(...k3tube(W(hp), W(kn), 1.25 * s, .95 * s, pal.pants, 6), ...k3tube(W(kn), W(an), .95 * s, .72 * s, pal.pants, 6));
    fs.push(...k3tube(W([an[0] - .6, an[1] + .6, an[2]]), W([an[0] + 1.9, an[1] + .5, an[2]]), .75 * s, .6 * s, pal.shoe, 6, { caps: 1 }));
  }
  // neck, head
  const N = [C[0] + Math.sin(lean) * .6, C[1] + 1.0, 0], hy = a.hy || 0, hp = a.hp || 0, Hc = [N[0] + Math.sin(lean + hp * .5) * .8, N[1] + 1.55, 0];
  fs.push(...k3tube(W([C[0], C[1] - .4, 0]), W(N), .85 * s, .75 * s, pal.skin, 6));
  const cy = Math.cos(hy), sy = Math.sin(hy), HT = p => W([Hc[0] + p[0] * cy - p[2] * sy, Hc[1] + p[1], Hc[2] + p[0] * sy + p[2] * cy]);
  const hs = (a.headS || 1) * s;
  const HT2 = p => W([Hc[0] + (p[0] * cy - p[2] * sy) * hs / s, Hc[1] + p[1] * hs / s, Hc[2] + (p[0] * sy + p[2] * cy) * hs / s]);
  fs.push(...k3sphere(HT2, 1.7, pal.skin, { segs: 9, rings: 6, sy: 1.06 }));
  fs.push(...k3sphere(p => HT2([p[0] - .12, p[1] + .12, p[2]]), 1.82, pal.hair, { segs: 9, rings: 6, sy: 1.0, keep: d => d[1] > .2 || d[0] < -.45 || (Math.abs(d[2]) > .8 && d[0] < .25 && d[1] > -.3) }));
  if (pal.bun) fs.push(...k3sphere(p => HT2([-2.0 + p[0], .7 + p[1], p[2]]), .8, pal.hair, { segs: 6, rings: 4 }));
  if (pal.cap) { fs.push(...k3tube(HT2([0, 1.05, 0]), HT2([0, 1.85, 0]), 1.95 * hs, 1.8 * hs, pal.cap, 8, { caps: 1 })); fs.push(...k3tube(HT2([.8, 1.0, 0]), HT2([2.5, .9, 0]), 1.5 * hs, 1.25 * hs, pal.cap, 6, { caps: 1 })); fs.push(...k3tube(HT2([-.2, 1.1, 0]), HT2([1.9, 1.1, 0]), .2 * hs, .2 * hs, pal.trim || pal.cap, 4)); }
  if (pal.scarf) fs.push(...k3tube(W([C[0], C[1] - .2, 0]), W([C[0], C[1] + .7, 0]), 1.55 * s, 1.15 * s, pal.scarf, 8));
  // face: eyes, brows, mouth
  const fh = k3norm(WV([cy, -Math.sin(hp) * .45, sy])), rh = k3norm(WV([-sy, 0, cy])), uh = k3norm(k3cross(rh, fh)), bl = a.blink || 0;
  const hc = W(Hc), fr = 1.62 * hs;
  for (const sd of [1, -1]) {
    const ec = k3add(k3add(k3add(hc, fh, fr), rh, sd * .72 * hs), up, .22 * hs);
    fs.push(k3disc(ec, fh, rh, up, .42 * hs, '#f4f0ea', 8, { em: [244, 240, 234] }));
    const look = a.look ? k3norm(k3sub(a.look, ec)) : fh; const pc = k3add(k3add(k3add(ec, fh, .03 * hs), rh, (look[0] * rh[0] + look[1] * rh[1] + look[2] * rh[2]) * .16 * hs), up, (look[1] * .12) * hs);
    fs.push(k3disc(pc, fh, rh, up, .22 * hs, '#15151c', 8, { em: [21, 21, 28] }));
    const br = (a.brow || 0) * sd * .0 + (a.brow || 0), bc = k3add(k3add(k3add(hc, fh, fr * .985), rh, sd * .72 * hs), up, (.78 + (a.brow || 0) * .25) * hs);
    const bd = k3add(rh, up, sd * br * .9 * -1);
    fs.push(k3face([k3add(bc, bd, -.5 * hs), k3add(bc, bd, .5 * hs), k3add(k3add(bc, bd, .5 * hs), up, .16 * hs), k3add(k3add(bc, bd, -.5 * hs), up, .16 * hs)], pal.hair, null, { n: fh, em: [30, 22, 20] }));
    if (bl > .5) fs.push(k3disc(k3add(ec, fh, .06 * hs), fh, rh, up, .46 * hs, pal.skin, 8, { em: k3rgb(pal.skin) }));
  }
  const mo = a.mouth || 0, mc = k3add(k3add(hc, fh, fr * .97), up, -.72 * hs);
  fs.push(k3disc(mc, fh, rh, up, (.28 + mo * .1) * hs, '#5a1e1e', 8, { em: [90, 30, 30] }));
  // arms
  for (const sd of [1, -1]) {
    const arm = sd > 0 ? a.armR : a.armL, Sh = [C[0], C[1] - .7, sd * 2.7];
    const sw = Math.sin(ph + (sd > 0 ? Math.PI : 0)) * 1.4 * amt;
    let T = [Sh[0] + sw + (sit ? 2.2 : .3), Sh[1] - 7.2 + (sit ? 2.6 : 0), Sh[2] + sd * .5];
    if (arm && arm.w !== undefined) { const tg = arm.world ? inv(arm.world) : arm.local; T = [lerp(T[0], tg[0], arm.w), lerp(T[1], tg[1], arm.w), lerp(T[2], tg[2], arm.w)]; }
    const ik = k3ik(Sh, T, 3.3, 3.1, [-.3, -1, sd * .55]);
    fs.push(...k3sphere(p => W([Sh[0] + p[0], Sh[1] + p[1], Sh[2] + p[2]]), 1.1, pal.coat, { segs: 6, rings: 4 }));
    fs.push(...k3tube(W(Sh), W(ik.elbow), 1.0 * s, .85 * s, pal.coat, 6), ...k3tube(W(ik.elbow), W(ik.hand), .85 * s, .66 * s, pal.sleeveLow || pal.coat, 6));
    fs.push(...k3sphere(p => W([ik.hand[0] + p[0], ik.hand[1] + p[1], ik.hand[2] + p[2]]), .78, pal.skin, { segs: 6, rings: 4 }));
  }
  return fs;
}
function k3drawPerson(c, cam, a, pal, lit, s = 1) {
  const sp = []; for (let i = 0; i < 12; i++) { const q = i / 12 * TAU; sp.push([a.x + Math.cos(q) * 5.5 * s, a.y + .06, a.z + Math.sin(q) * 5.5 * s]); }
  k3poly(c, cam, sp, 'rgb(0,0,0)', .3, 0);
  k3drawFaces(c, cam, k3person(a, pal, s), lit, .6);
}
// ---- paths and camera director ----
// path through [x,z] points at constant speed; returns state at time t {x,z,h,amt,ph,dist}
function k3path(pts, speed, t0 = 0, opt = {}) {
  const seg = [], y = opt.y || (() => 0); let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, L + d, i - 1]); L += d; }
  return t => { const dd = clamp((t - t0) * speed, 0, L), at = d => { let s = seg.find(q => d <= q[1]) || seg[seg.length - 1], u = (d - s[0]) / ((s[1] - s[0]) || 1); return [lerp(pts[s[2]][0], pts[s[2] + 1][0], u), lerp(pts[s[2]][1], pts[s[2] + 1][1], u)]; }; const p = at(dd), q = at(Math.min(L, dd + 3)), pr = at(Math.max(0, dd - 3)); const hv = (dd >= L - .01) ? [q[0] - pr[0], q[1] - pr[1]] : [q[0] - p[0], q[1] - p[1]]; const moving = t > t0 && dd < L - .01; return { x: p[0], z: p[1], h: Math.atan2(hv[1], hv[0]), amt: moving ? 1 : 0, ph: dd / 9 * TAU, dist: dd, y: y(dd), done: dd >= L - .01 }; };
}
// smoothed follow target: a short causal average of the subject path (camera trails slightly), plus lead along velocity
function k3smooth(fn, t, lag = .45, lead = .25) {
  let sx = 0, sy = 0, sz = 0, sw = 0; for (let i = 0; i < 9; i++) { const w = Math.exp(-i * .45), p = fn(Math.max(0, t - lag * i / 8)); sx += p[0] * w; sy += p[1] * w; sz += p[2] * w; sw += w; }
  const a = fn(t), b = fn(t + .15), vx = (b[0] - a[0]) / .15, vy = (b[1] - a[1]) / .15, vz = (b[2] - a[2]) / .15;
  return [sx / sw + vx * lead, sy / sw + vy * lead * .3, sz / sw + vz * lead];
}
// follow camera: o.tgt(t)->[x,y,z]; D,pitch,yaw as [from,to] over the shot (or numbers); yawRate adds an orbit
function k3follow(t, d, o) {
  const f = (v, u) => Array.isArray(v) ? lerp(v[0], v[1], u) : v, u = ease(seg(t, 0, d)), g = k3smooth(o.tgt, t, o.lag === undefined ? .45 : o.lag, o.lead === undefined ? .25 : o.lead), off = o.off || [0, 0, 0];
  const D = f(o.D, u), pitch = f(o.pitch, u), yaw = f(o.yaw, u) + (o.yawRate || 0) * t;
  return p3cam(0, [[0, D, pitch, g[0] + off[0], g[1] + off[1], g[2] + off[2], yaw], [1, D, pitch, g[0] + off[0], g[1] + off[1], g[2] + off[2], yaw]]);
}
// two-subject framing: aim at the midpoint and back off as they separate
function k3frame(t, d, A, B, o = {}) {
  const a = A(t), b = B(t), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (o.up || 0), (a[2] + b[2]) / 2], sep = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const f = (v, u) => Array.isArray(v) ? lerp(v[0], v[1], u) : v, u = ease(seg(t, 0, d)), D = Math.max(f(o.D, u), sep * (o.k || 1.5) + (o.pad || 30));
  return p3cam(0, [[0, D, f(o.pitch, u), m[0], m[1], m[2], f(o.yaw, u)], [1, D, f(o.pitch, u), m[0], m[1], m[2], f(o.yaw, u)]]);
}
// ---- test: a person walking in a circle filmed with the follow camera ----
function k3pTest(c, t, d, T) {
  k3env('room'); const pos = k3path([[-60, -20], [20, -20], [60, 30], [0, 70], [-50, 30], [-60, -20]], 14);
  const st = pos(t), cam = k3follow(t, d, { tgt: tt => { const q = pos(tt); return [q.x, 9, q.z]; }, D: [34, 22], pitch: [4, 0], yaw: [-30, 40], off: [0, 3, 0] });
  P3.NEAR = 6; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3550'); g.addColorStop(1, '#10141f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = -6; i < 6; i++) for (let j = -6; j < 6; j++) k3poly(c, cam, [[i * 40, 0, j * 40], [i * 40 + 40, 0, j * 40], [i * 40 + 40, 0, j * 40 + 40], [i * 40, 0, j * 40 + 40]], (i + j) & 1 ? '#3a4560' : '#2c3650', 1, 0);
  k3drawPerson(c, cam, { x: st.x, y: 0, z: st.z, h: st.h, ph: st.ph, amt: st.amt, hy: Math.sin(t) * .3, brow: .2, mouth: .3 }, K3_PAL.dana, 0);
  k3drawPerson(c, cam, { x: 10, y: 0, z: 10, h: 2.2 + t * .6, ph: 0, amt: 0, sit: 0, armR: { w: 1, world: [10 + 12, 14, 10 + Math.sin(t) * 6] }, hy: .3 }, K3_PAL.rosa, 0);
  k3drawPerson(c, cam, { x: -25, y: 0, z: 40, h: 4, sit: 1, amt: 0, headS: 1.15, look: [0, 10, 0] }, K3_PAL.boy, 0, .6);
  P3.NEAR = 60;
}
SHOT_LIBRARY.k3pTest = { draw: k3pTest, cues: (T, d) => [] };
