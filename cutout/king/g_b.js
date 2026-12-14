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
const THRONE = [4.62, 0.5, -1.2], MAREN_FLOOR = [KX + 5.3, 0, -0.8], GATE_IN = [KX - 5.2, 0, -0.4];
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
function kingHall(t) {
  const lau = ss(19.35, 19.55, t) * (1 - ss(20.2, 20.45, t)), nothing = ss(38.4, 39.0, t) * (1 - ss(39.8, 40.1, t)), listen = ss(60.8, 61.6, t);
  const S = { vis: 1, pos: [THRONE[0], THRONE[1], THRONE[2]], phi: -Math.PI / 2, sit: 1, m: 0, ph: 0, hy: 0, tilt: 0, expr: {}, k: 0.99 };
  S.expr = { smile: lau, mopen: 0.85 * lau * (0.5 + 0.5 * Math.sin(t * 20)), sad: 0.45 * nothing, closed: 0.5 * lau, look: [-0.5, 0] };
  S.tilt = -0.12 * lau + 0.08 * nothing + 0.05 * listen;
  if (t >= 22.4 && t < 25.3) { const p = ss(22.5, 22.9, t); S.hR = [0.1, lerp(0.76, 1.3, p), lerp(0.42, 0.75, p)]; S.expr.mopen = 0.35 * (0.5 + 0.5 * Math.sin(t * 9)); S.expr.look = [-0.7, 0]; }
  if (nothing > 0.01) { S.hR = [0.05, lerp(0.76, 0.98, nothing), lerp(0.42, 0.3, nothing)]; S.tilt = 0.14 * nothing; }
  if (listen > 0.01) S.hy = 0.0;
  S.lean = 0; return S;
}
function marenHall(t) {
  const S = walk(t, [[0, -1.0, -1.2], [15.3, -1.0, -1.2], [17.2, 1.9, -1.2], [20.5, 1.9, -1.2], [20.6, 1.9, -1.2], [21.5, -0.2, -1.2]], Math.PI / 2);
  S.vis = 1; S.hy = 0; S.tilt = 0; S.k = 1.04; S.expr = { look: [0.6, 0] }; S.kind = 'ma';
  const beg = ss(17.0, 17.5, t) * (1 - ss(19.4, 19.7, t)), pt = ss(17.7, 18.1, t) * (1 - ss(18.9, 19.2, t));
  const talk = t > 9.8 && t < 18.8 && S.m === 0;
  if (talk) S.hR = [0.26, 1.0 + 0.05 * Math.sin(t * 2.7), 0.35];
  if (talk && t > 9.9) S.expr.mopen = 0.3 * (0.5 + 0.5 * Math.sin(t * 8.3));
  if (beg > 0.01) { S.hR = [0.2, lerp(0.84, 1.18, beg), lerp(0.1, 0.6, beg)]; S.hL = [-0.2, lerp(0.84, 1.15, beg), lerp(0.1, 0.55, beg)]; S.expr.sad = 0.65 * beg; S.tilt = 0.06 * beg; }
  if (pt > 0.01) { S.hL = [-0.3, lerp(1.15, 1.3, pt), lerp(0.55, -0.9, pt)]; S.hy = -0.5 * pt; }
  if (t >= 20.5) { S.ph = -S.ph; S.expr.sad = 0.6; S.hR = [0.3, 0.9, 0.1]; S.hL = [-0.3, 0.9, 0.1]; S.tilt = 0.08; }
  if (t > 60.6) { const f = ss(60.6, 62.5, t); S.pos = [3.2, 0, -0.9]; S.phi = Math.PI / 2; S.expr = { smile: 0.4 * f, look: [0.6, 0] }; S.hy = 0; S.m = 0; S.sit = 0; S.hR = null; S.hL = null; S.tilt = 0; S.vis = 1; }
  else if (t > 21.55) S.vis = 0;
  return S;
}
function guardsHall(t) { // two guards wait by the door, step up behind Maren, take his arms and march him out
  const out = [];
  [0, 1].forEach(i => {
    const z = -1.2 + (i ? -0.5 : 0.5), gx = i ? 1.35 : 0.95, w = walk(t, [[15.4, -5.7, z], [17.6, gx - 0.6, z], [20.3, gx - 0.6, z], [20.55, gx, z], [20.6, gx, z], [21.5, gx - 2.1, z]], 'move', 0);
    let phi = w.phi; if (t > 17.6 && t < 20.55) phi = Math.PI / 2; if (t >= 20.55) phi = -Math.PI / 2; if (t < 17.6 && t > 15.4) phi = Math.PI / 2;
    const S = Object.assign(w, { phi, vis: t > 15.4 && t < 21.55 ? 1 : 0, k: 1.03 + 0.01 * i, kind: 'gd', expr: { look: [0.3, 0] }, hy: 0 });
    if (t > 20.45) { S.hR = [0.3, 0.95, 0.5]; S.hL = [-0.3, 0.95, 0.5]; }
    out.push(S);
  });
  return out;
}
// ---- kennel ----
function marenKennel(t) {
  const stand = ss(60.0, 61.2, t), unl = t > 59.5;
  const S = { vis: 1, pos: [MAREN_FLOOR[0], 0, MAREN_FLOOR[2]], phi: -Math.PI / 2, floor: 1 - stand, m: 0, ph: 0, sit: 0, k: 1.04, hy: 0, tilt: 0.1, kind: 'ma', expr: { sad: 0.35, look: [-0.6, 0] } };
  S.hR = [0.17, 0.3, 0.46]; S.hL = [-0.17, 0.12, 0.44];
  S.tilt = 0.1 - 0.08 * ss(40.5, 42.0, t) + 0.04 * Math.sin(t * 0.8) * (1 - stand);
  if (t > 42.3) S.expr = { sad: 0.3 * (1 - ss(53, 55, t)), look: [-0.6, 0] };
  if (t > 54.3 && t < 57.7 && !(t > 55.9 && t < 56.3)) { S.expr.mopen = 0.35 * (0.5 + 0.5 * Math.sin(t * 9)); S.hR = [0.2, 0.5, 0.4]; }
  if (t > 47.0 && t < 49.0) S.hL = [-0.14, 0.3, 0.55];
  if (stand > 0) { S.pos = [lerp(MAREN_FLOOR[0], 54.9, stand), 0, MAREN_FLOOR[2]]; S.hR = [0.3, lerp(0.3, 0.84, stand), 0.1]; S.hL = [-0.3, lerp(0.12, 0.84, stand), 0.1]; S.expr = { smile: 0.35 * stand, look: [-0.7, 0] }; S.tilt = 0; }
  if (t >= 21.2 && t < 22.95) { const w = walk(t, [[21.2, 44.3, -0.6], [22.95, 47.6, -0.6]], 'move'); S.pos = w.pos; S.phi = w.phi; S.m = 1; S.ph = -w.ph; S.floor = 0; S.hR = [0.3, 0.9, 0.1]; S.hL = [-0.3, 0.9, 0.1]; S.expr = { sad: 0.6, look: [0.6, 0] }; S.tilt = 0.08; S.cuffs = false; }
  else { S.cuffs = t < 59.5; S.chain = t < 59.5 ? [KX + 6 - 0.07, 0.9, -0.8] : null; }
  S.vis = (t < 8.5 || (t >= 21.2 && t < 22.95) || t >= 27.0) ? 1 : 0;
  return S;
}
function kingKennel(t) {
  const w = t < 9 ? walk(t, [[5.7, 44.0, -0.4], [7.2, 46.4, -0.4], [7.3, 46.4, -0.4]], 'move', 0)
    : walk(t, [[41.2, 43.2, -0.4], [43.4, 46.2, -0.5], [56.0, 46.2, -0.5], [56.8, 46.6, 2.1], [58.2, 54.0, 2.1], [58.8, 54.0, 0.7], [58.9, 54.0, 0.7]], 'move', 0);
  const S = Object.assign(w, { vis: (t > 5.7 && t < 8.5) || (t > 41.2 && t < 60.6) ? 1 : 0, kind: 'ki', k: 0.99, hy: 0, tilt: 0, expr: {} });
  S.hR = null; S.hL = null;
  if (t < 9) { if (S.m === 0) { S.phi = Math.PI / 2; S.expr = { look: [0.7, -0.15] }; S.tilt = 0.08; } S.prop = 'torch'; return S; }
  if (t < 43.4) { S.prop = 'torch'; S.expr = { look: [0.7, 0] }; }
  if (t >= 43.4 && t < 56.0) { S.phi = Math.PI / 2; S.expr = { wide: 0.7 * ss(43.4, 44, t) * (1 - ss(47, 47.6, t)), sad: 0.25 + 0.4 * ss(54.5, 56, t), mopen: (t > 48.8 && t < 50.1) ? 0.3 * (0.5 + 0.5 * Math.sin(t * 8)) : 0, look: [0.7, 0] }; S.tilt = 0.14 * ss(54.4, 56.0, t); S.prop = 'torch'; if (t > 48.7 && t < 50.2) { S.hR = [0.3, 1.0, 0.25]; S.hL = [-0.2, 0.88, 0.2]; } }
  if (t >= 43.4 && t < 56.0) { S.hR = [0.3, 1.0, 0.25]; S.hL = [-0.2, 0.9, 0.2]; }
  if (t >= 56.0 && t < 58.8) { S.prop = 'key'; S.expr = { sad: 0.2, look: [0.7, 0] }; }
  if (t >= 58.8) { S.phi = Math.PI / 2; S.m = 0; S.prop = t < 59.6 ? 'key' : null; const r = ss(58.9, 59.3, t) * (1 - ss(59.5, 59.9, t)); S.hR = [0.25, lerp(0.84, 0.5, r), lerp(0.1, 0.78, r)]; S.hL = [-0.2, 0.7, 0.3]; S.tilt = 0.12; S.expr = { sad: 0.2 - 0.2 * ss(60.2, 60.6, t), smile: 0.3 * ss(60.2, 60.6, t), look: [0.7, -0.1] }; }
  return S;
}
function guardsKennel(t) {
  const out = [];
  [[0.55, 0], [-0.62, 1]].forEach(([dz, i]) => {
    let vis = 0, pos = [KX - 4.8, 0, -0.4 + dz], phi = Math.PI / 2, expr = {}, hy = 0, m = 0, ph = 0, hR = null, hL = null;
    if (t >= 21.2 && t < 22.95) { vis = 1; const w = walk(t, [[21.2, 44.0 + (i ? 0.55 : -0.55) , -0.6 + dz], [22.95, 47.1 + (i ? 0.55 : -0.55), -0.6 + dz]], 'move'); pos = w.pos; phi = w.phi; m = 1; ph = w.ph; hR = [0.3, 0.95, 0.5]; hL = [-0.3, 0.95, 0.5]; }
    if (t > 31.5 && t < 33.8) { vis = 1; const u = ss(31.6, 32.8, t), back = ss(33.0, 33.7, t); pos = [lerp(44.0, 46.3, u) + (i ? 0.7 : -0.5) - 2.2 * back, 0, -0.4 + dz * 0.8]; phi = back > 0 ? -Math.PI / 2 : Math.PI / 2; m = (u > 0 && u < 1) || (back > 0 && back < 1) ? 1 : 0; ph = (u + back) * 8; hy = back > 0.01 ? 0 : (i ? -1.1 : 1.2); expr = { wide: 1, sad: 0.5 }; hR = [0.3, 0.8, 0.6]; hL = [-0.2, 0.7, 0.3]; }
    out.push({ vis, pos, phi, m, ph, expr, hy, hR, hL, prop: t > 31 ? 'torch' : null, kind: 'gd', k: 1.03 + 0.01 * i, tilt: 0 });
  });
  return out;
}
// ---- hounds: roam, howl, calm, lie down around Maren ----
const HCLUSTER = [[53.9, -1.25, 1, 0], [53.0, -2.4, -1, 1], [51.6, -1.6, 1, 0], [50.3, -2.6, -1, 1], [52.2, -0.4, -1, 0], [50.4, -0.9, 1, 0], [48.9, -1.9, -1, 1], [48.6, -0.3, 1, 0], [47.2, -1.5, 1, 1], [54.9, -2.4, -1, 0], [47.0, -2.8, -1, 0], [51.2, 0.9, 1, 0], [49.6, 1.0, -1, 1], [53.0, 1.0, 1, 0], [47.6, 1.2, -1, 0], [51.8, -3.2, 1, 1]];
function houndK(i, t) {
  const sd = i * 1.31, cz = [1.6, -1.0, 0.1, -2.2, 1.0, -0.3, 2.0, -1.7, 0.8, -2.8, 1.8, -0.7, 0.3, -2.0, 1.4, -1.2][i], cx0 = KX - 2.8 + (i % 8) * 1.1, amp = 1.1 + 0.5 * hsh(i + 4), om = 0.6 + 0.25 * hsh(i + 9);
  const roam = tt => [cx0 + amp * Math.sin(om * tt + sd), cz + 0.18 * Math.sin(om * 0.7 * tt + sd * 2)];
  const frantic = ss(24.0, 26.0, t) * (1 - ss(30.0, 30.8, t)), tm0 = 30.8 + 0.1 * i, D = 2.0 + 0.5 * hsh(i), arrive = tm0 + D;
  const R0 = roam(Math.min(t, tm0)), C = HCLUSTER[i]; let pos, phi, m = 0, ph = 0, lie = 0, curl = 0, head = 0.3 + 0.1 * hsh(i), mouth = 0, snarl = 0, eyes = 1, wag = 0, thin = 0.85, earBack = 0;
  if (t < tm0) {
    const v = roam(t + 0.02), v0 = roam(t), dx = v[0] - v0[0]; pos = [v0[0], 0, v0[1]]; phi = dx >= 0 ? Math.PI / 2 : -Math.PI / 2; m = 1; ph = t * om * amp * 4.2 + sd; if (dx < 0) ph = -ph;
    const howl = i % 2 === 0 && frantic > 0.5 && Math.sin(t * 1.3 + i) > -0.6; if (howl) { head = 1; mouth = 0.8 * (0.5 + 0.5 * Math.sin(t * 7 + i)); m = 0; } else if (i % 2 !== 0 && t > 2.5) { snarl = 0.8 * (t < 24 ? 1 : 0.5); head = 0.25; mouth = 0.3 * snarl; earBack = 1; }
    if (t > 32) { m = 0; }
  } else if (t < arrive) {
    const u = (t - tm0) / D, e = u * u * (3 - 2 * u), dx = C[0] - R0[0]; pos = [lerp(R0[0], C[0], e), 0, lerp(R0[1], C[1], e)]; phi = dx >= 0 ? Math.PI / 2 : -Math.PI / 2; m = 1; ph = (t - tm0) * 6 * (dx >= 0 ? 1 : -1) + sd; head = 0.15;
  } else {
    pos = [C[0], 0, C[1]]; phi = C[2] * Math.PI / 2; const down = ss(arrive, arrive + 1.2, t), sleep = ss(arrive + 1.5, arrive + 4, t); lie = down; curl = C[3] * ss(arrive + 2, arrive + 3.5, t); head = lerp(0.3, 0.05, down); eyes = 1 - sleep * 0.95; thin = 0.85 - 0.1 * ss(46, 54, t);
    if (t > 58.4) { const wake = ss(59.2 + 0.08 * i, 60.2 + 0.08 * i, t); lie = down * (1 - wake); curl = curl * (1 - wake); eyes = lerp(eyes, 1, wake); wag = wake; head = lerp(head, 0.45, wake); }
    if (i === 0 && t > 55.8) { head = 0.03; eyes = 0.5; }
  }
  return { pos, phi, m, ph, lie, curl, head, mouth, snarl, eyes, wag, thin, seed: i, t, earBack, k: 1, vis: 1 };
}

function marenFlash(t) { const w = walk(t, [[50.24, 44.3, -0.4], [52.6, 47.6, -0.4], [54.5, 47.6, -0.4]], 'move', 0); const S = Object.assign(w, { vis: t >= 50.24 && t < 54.5 ? 1 : 0, kind: 'ma', k: 1.04, hy: 0, tilt: 0, expr: { smile: 0.35, look: [0.7, 0] }, prop: 'plate', hR: [0.15, 1.0, 0.5], hL: [-0.15, 1.0, 0.5] }); if (w.m === 0) S.phi = Math.PI / 2; return S; }
function houndFlash(i, t) { const sp = [[49.6, -1.5], [50.2, 0.4], [51.0, -0.6], [51.7, -1.7], [51.6, 1.1], [52.6, -0.1]][i], u = ss(50.5 + 0.12 * i, 51.4 + 0.12 * i, t);
  return { pos: [lerp(sp[0] + 4, sp[0], u), 0, sp[1]], phi: -Math.PI / 2, m: u < 1 ? 1 : 0, ph: t * 6 + i, lie: 0, sit: u >= 1 ? 1 : 0, curl: 0, head: 0.45, mouth: 0.3 * Math.max(0, Math.sin(t * 5 + i)), eyes: 1, wag: u >= 1 ? 1 : 0, thin: 0.5, seed: i + 20, t, k: 0.95, vis: t >= 50.24 && t < 54.5 ? 1 : 0, fast: true }; }
function houndHall(i, t) {
  const sp = [[0.9, -2.3, 1], [2.2, -0.4, -1], [2.7, -2.5, 1], [0.0, -0.5, -1], [-1.0, -2.4, 1], [-2.0, -0.4, -1]][i];
  const ent = ss(60.9 + 0.3 * i, 62.4 + 0.3 * i, t), lie = ss(63.4 + 0.25 * i, 64.8 + 0.25 * i, t);
  const z0 = -1.0 - 0.15 * i;
  return { pos: [lerp(-5.5, sp[0], ent), 0, lerp(z0, sp[1], ent)], phi: ent < 1 ? Math.PI / 2 : sp[2] * Math.PI / 2, m: ent > 0 && ent < 1 ? 1 : 0, ph: t * 6 + i, lie, curl: 0, head: lerp(0.45, 0.12, lie), mouth: 0, eyes: 1 - 0.6 * lie, wag: 1 - lie * 0.8, thin: 0.55, seed: i, t, k: 1, vis: t > 60.9 + 0.3 * i ? 1 : 0 };
}
function ik(a, b, l1, l2, bend) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const L = Math.hypot(...d) || 1e-4; const Lc = Math.min(L, l1 + l2 - 0.001); const u = d.map(x => x / L);
  const x = (l1 * l1 - l2 * l2 + Lc * Lc) / (2 * Lc), hh = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  let bv = [bend[0] - dot(bend, u) * u[0], bend[1] - dot(bend, u) * u[1], bend[2] - dot(bend, u) * u[2]]; const bl = Math.hypot(...bv) || 1; bv = bv.map(v => v / bl);
  return [[a[0] + u[0] * x + bv[0] * hh, a[1] + u[1] * x + bv[1] * hh, a[2] + u[2] * x + bv[2] * hh], [a[0] + u[0] * Lc, a[1] + u[1] * Lc, a[2] + u[2] * Lc]];
}
const PAL = {
  ki: { coat: [138, 28, 46], coatD: [96, 18, 34], trou: [60, 30, 44], skin: [214, 168, 134], boot: [40, 28, 22], trim: [240, 236, 228], hair: [96, 62, 40], gold: [226, 182, 70] },
  ma: { coat: [104, 138, 108], coatD: [72, 100, 78], trou: [70, 84, 70], skin: [172, 120, 88], boot: [48, 36, 28], trim: [150, 120, 84], hair: [196, 198, 206], gold: [190, 160, 90] },
  gd: { coat: [112, 82, 56], coatD: [80, 58, 40], trou: [74, 70, 72], skin: [200, 150, 118], boot: [34, 28, 24], trim: [140, 140, 148], hair: [84, 60, 42], gold: [170, 170, 180] },
};
function drawPuppet(P) {
  if (P.vis <= 0.01) return;
  const isF = false, isK = P.kind === 'ki', isA = P.kind === 'ma', isG = P.kind === 'gd', isE = isK || isA, isW = false, isM = true; const bsz = isK ? 1.18 : 0.8; const pal = PAL[P.kind], k = P.k || 1, sit = P.sit || 0, m = P.m || 0, ph = P.ph || 0;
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
  const fl = P.floor || 0; // 1 = sitting on the ground, legs out in front
  const hipY = lerp(lerp(0.9 + bob, 0.5, sit), 0.16, fl), shY = hipY + lerp(0.38, 0.4, sit) + 0.02 * fl, lean = 0.06 * sit - 0.07 * fl;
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
  const shw = lerp(0.13, 0.215, wa) * wide * (isG ? 0.95 : 1), wst = shw * (isK ? 1.02 : 0.86), top = shY + 0.03;
  const waistY = lerp(hipY + 0.2, hipY + 0.08, Math.max(sit, fl));
  const hemBase = isK ? 0.11 : isA ? 0.2 : 0.5;
  const hemY = lerp(hemBase, hipY - 0.08, Math.max(sit * 0.9, fl));
  let hmw = lerp(0.2, 0.36, wa) * wide * 0.9 * (isK ? 1.18 : isG ? 0.8 : 1); hmw = lerp(hmw, shw * 1.2, Math.max(sit, fl));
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
  // belt
  const beltCol = isK ? pal.gold : isA ? [128, 102, 66] : [60, 40, 26];
  ctx.fillStyle = rgb(tone(beltCol)); ctx.fillRect(-1, waistY - 0.04, 2, 0.075); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.strokeRect(-1, waistY - 0.04, 2, 0.075);
  if (isK) { ctx.fillStyle = rgb(tone([240, 210, 110])); ctx.fillRect(-0.035 - sn * 0.0, waistY - 0.05, 0.07, 0.095); ctx.strokeRect(-0.035, waistY - 0.05, 0.07, 0.095); ctx.fillStyle = rgb(tone(pal.gold)); ctx.fillRect(-1, hemY - 0.0, 2, 0.06); ctx.strokeStyle = 'rgba(80,50,10,0.8)'; ctx.strokeRect(-1, hemY - 0.0, 2, 0.06); }
  if (isG) { ctx.strokeStyle = rgb(tone([60, 40, 26])); ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(-shw, top - 0.04); ctx.lineTo(wst, waistY); ctx.stroke(); }
  ctx.restore();
  // centre opening of the robe/tunic and fastenings
  ctx.strokeStyle = 'rgba(6,8,20,0.7)'; ctx.lineWidth = lw * 0.9; ctx.beginPath(); if (cs > 0.1) { const x = -sn * 0.1; ctx.moveTo(x, top - 0.03); ctx.lineTo(x * 1.2, hemY + 0.03); } else if (cs < -0.1) { ctx.moveTo(sn * 0.1, top - 0.03); ctx.lineTo(sn * 0.1, hemY + 0.03); } ctx.stroke();
  if (cs > 0.2 && (isK || isG)) { ctx.fillStyle = rgb(tone(pal.gold)); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7; for (const by of [0.12, 0.26]) { ctx.beginPath(); ctx.arc(-sn * 0.1, top - by, 0.018, 0, 7); ctx.fill(); ctx.stroke(); } }
  if (isA && cs > 0.2) { ctx.strokeStyle = rgb(tone([112, 88, 56])); ctx.lineWidth = lw * 2; ctx.beginPath(); ctx.moveTo(-sn * 0.04, waistY - 0.03); ctx.quadraticCurveTo(-sn * 0.07, waistY - 0.14, -sn * 0.02, waistY - 0.2); ctx.stroke(); }
  // lap drape: a seated or floor-sitting robed figure has cloth over the thighs
  if ((sit > 0.5 || fl > 0.5) && (isK || isA)) { const Lg = legs[legs.length - 1], Hh = S(0, hipY + 0.07, -0.08), Kk = S(...Lg.kn), Ee = S(...Lg.en); ctx.fillStyle = rgb(tone(pal.coat)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(Hh[0], Hh[1]); ctx.lineTo(Kk[0], Kk[1] + 0.1); ctx.lineTo(Ee[0], Ee[1] + 0.06); ctx.lineTo(Ee[0], Ee[1] - 0.02); ctx.lineTo(Kk[0], Kk[1] - 0.08); ctx.lineTo(Hh[0], Hh[1] - 0.12); ctx.closePath(); ctx.fill(); ctx.stroke(); }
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
    if (back > 0.02) { ctx.globalAlpha *= (isE ? sstep(0.35, 0.75, back) : back); ctx.fillStyle = rgb(tone(isE ? [214, 218, 230] : pal.hair)); ctx.beginPath(); ctx.rect(-0.3, -0.27, 0.6, 0.42); ctx.fill();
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
      if (op > 0.25) { ctx.fillStyle = '#1a1018'; ctx.beginPath(); ctx.ellipse(E.x + look[0] * wf, E.y + look[1], 0.03 * wf + 0.006, 0.03, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,230,180,0.9)'; ctx.beginPath(); ctx.arc(E.x + look[0] * wf + 0.009 * wf, E.y + look[1] + 0.011, 0.008, 0, 7); ctx.fill(); }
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
    if (isE) { const bx = -hs * 0.075, rx = Math.abs(ch) * 0.185 + Math.abs(hs) * 0.15; ctx.fillStyle = rgb(tone(pal.hair)); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.beginPath(); ctx.moveTo(bx - rx, -0.1); ctx.bezierCurveTo(bx - rx * 1.05, -0.1 - 0.2 * bsz, bx - rx * 0.4, -0.1 - 0.26 * bsz, bx, -0.1 - 0.275 * bsz); ctx.bezierCurveTo(bx + rx * 0.4, -0.1 - 0.26 * bsz, bx + rx * 1.05, -0.1 - 0.2 * bsz, bx + rx, -0.1); ctx.bezierCurveTo(bx + rx * 0.5, -0.16, bx - rx * 0.5, -0.16, bx - rx, -0.1); ctx.fill(); ctx.stroke();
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
  if (isW) { // black bowler
    ctx.fillStyle = rgb(tone([26, 26, 32])); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, 0.1, 0.285, 0.05, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.19, 0.11); ctx.quadraticCurveTo(-0.2, 0.34, 0, 0.35); ctx.quadraticCurveTo(0.2, 0.34, 0.19, 0.11); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = rgb(tone([60, 60, 72])); ctx.fillRect(-0.19, 0.12, 0.38, 0.045); ctx.strokeRect(-0.19, 0.12, 0.38, 0.045); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.ellipse(-0.07, 0.27, 0.04, 0.07, 0.3, 0, 7); ctx.fill(); }
  ctx.restore();
  if (P.watch) { const h = S(...handR); ctx.fillStyle = '#e8c860'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(h[0], h[1] + 0.06, 0.06, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f8f2dc'; ctx.beginPath(); ctx.arc(h[0], h[1] + 0.06, 0.044, 0, 7); ctx.fill(); ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = lw * 0.7; ctx.beginPath(); ctx.moveTo(h[0], h[1] + 0.06); ctx.lineTo(h[0] + 0.02, h[1] + 0.085); ctx.moveTo(h[0], h[1] + 0.06); ctx.lineTo(h[0], h[1] + 0.03); ctx.stroke(); }
  if (lateArm) drawArm(lateArm);
  if (P.prop === 'torch' || P.prop === 'key') { const h = S(...handR), fl2 = 0.5 + 0.5 * Math.sin(P.t * 17 + 1.3) * Math.sin(P.t * 7.1);
    if (P.prop === 'torch') { ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 0.055 + lw * 2; ctx.beginPath(); ctx.moveTo(h[0], h[1] - 0.14); ctx.lineTo(h[0], h[1] + 0.46); ctx.stroke(); ctx.strokeStyle = '#7a4c26'; ctx.lineWidth = 0.055; ctx.beginPath(); ctx.moveTo(h[0], h[1] - 0.14); ctx.lineTo(h[0], h[1] + 0.46); ctx.stroke();
      ctx.fillStyle = '#2a1a10'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.roundRect(h[0] - 0.05, h[1] + 0.38, 0.1, 0.12, 0.02); ctx.fill(); ctx.stroke();
      const fy = h[1] + 0.52; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(h[0], fy + 0.06, 0, h[0], fy + 0.06, 0.6); g.addColorStop(0, 'rgba(255,170,80,0.45)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(h[0] - 0.7, fy - 0.6, 1.4, 1.4); ctx.restore();
      ctx.fillStyle = '#ff8a2a'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(h[0] - 0.07, fy); ctx.quadraticCurveTo(h[0] - 0.09, fy + 0.12, h[0] + 0.01 * fl2, fy + 0.26 + 0.05 * fl2); ctx.quadraticCurveTo(h[0] + 0.09, fy + 0.12, h[0] + 0.07, fy); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.ellipse(h[0], fy + 0.07, 0.035, 0.07 + 0.02 * fl2, 0, 0, 7); ctx.fill(); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 0.04 + lw * 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0] - 0.1, h[1] + 0.12); ctx.stroke(); ctx.strokeStyle = '#e6c25a'; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0] - 0.1, h[1] + 0.12); ctx.stroke(); ctx.fillStyle = '#e6c25a'; ctx.beginPath(); ctx.arc(h[0] + 0.0, h[1] - 0.01, 0.04, 0, 7); ctx.fill(); ctx.stroke(); } }
  if (P.prop === 'plate') { const a = S(...handR), c = S(...handL), mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2 + 0.05; ctx.fillStyle = '#d9dce6'; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(mx, my, 0.2, 0.045, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(mx, my + 0.01, 0.15, 0.11, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(mx, my + 0.12, 0.025, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 0.02; for (let q = 0; q < 2; q++) { ctx.beginPath(); ctx.moveTo(mx - 0.05 + q * 0.1, my + 0.17); ctx.bezierCurveTo(mx - 0.09 + q * 0.1, my + 0.25 + 0.02 * Math.sin(P.t * 3 + q), mx - 0.01 + q * 0.1, my + 0.3, mx - 0.04 + q * 0.1, my + 0.38); ctx.stroke(); } }
  if (P.cuffs) { const hs2 = [S(...handR), S(...handL)]; ctx.strokeStyle = INK; ctx.lineWidth = 0.05 + lw * 2; for (const h of hs2) { ctx.beginPath(); ctx.arc(h[0], h[1], 0.075, 0, 7); ctx.stroke(); } ctx.strokeStyle = '#6c7078'; ctx.lineWidth = 0.04; for (const h of hs2) { ctx.beginPath(); ctx.arc(h[0], h[1], 0.075, 0, 7); ctx.stroke(); }
    if (P.chain) { const R = proj(P.chain); if (R) { const rl = [(R[0] - root[0]) / s, -(R[1] - root[1]) / s]; ctx.setLineDash([0.035, 0.022]); for (const h of hs2) { const mx = (h[0] + rl[0]) / 2, my = Math.min(h[1], rl[1]) - 0.12; ctx.strokeStyle = INK; ctx.lineWidth = 0.032 + lw * 1.4; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.quadraticCurveTo(mx, my, rl[0], rl[1]); ctx.stroke(); ctx.strokeStyle = '#8b9099'; ctx.lineWidth = 0.02; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.quadraticCurveTo(mx, my, rl[0], rl[1]); ctx.stroke(); } ctx.setLineDash([]); } } }
  ctx.restore();
}
