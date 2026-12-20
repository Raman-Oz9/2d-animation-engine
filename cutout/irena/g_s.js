// THE NURSE WHO SAVED 2,500 CHILDREN — who is where, when
'use strict';
const PI = Math.PI;
const talk = (t, a, b, amp = 0.5) => t > a && t < b ? amp * (0.5 + 0.5 * Math.sin(t * 9.3 + Math.sin(t * 3.7) * 2)) : 0;
const SK = { a: [236, 196, 166], b: [222, 176, 142], c: [206, 156, 120], d: [176, 128, 96], e: [130, 90, 64] };
const base = (pos, phi, o) => Object.assign({ vis: 1, pos, phi, m: 0, ph: 0, sit: 0, hy: 0, tilt: 0, expr: {}, k: 1, mod: true, kind: 'so', sex: 'm' }, o || {});
const mkPal = (coat, coatD, skin, hair, trim, trou) => ({ coat, coatD, trou: trou || [64, 58, 56], skin, boot: [44, 32, 26], trim: trim || [236, 226, 200], hair, gold: [200, 170, 90] });
const IDLE = (S, t, i) => { S.hy = (S.hy || 0) + 0.04 * Math.sin(t * 0.8 + i); return S; };
const hand = (S, h, k = 1) => { const c = Math.cos(S.phi), s = Math.sin(S.phi), kk = (S.k || 1); return [S.pos[0] + (h[0] * -c + h[2] * s) * kk, S.pos[1] + h[1] * kk, S.pos[2] + (h[0] * s + h[2] * c) * kk]; };
const ssm = sstep;
// ---- cast ----
const irena = (pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([58, 88, 104], [40, 64, 80], SK.a, [96, 62, 42], [238, 232, 220]), sex: 'f', garment: 'dress', hs: 'bun', short: true, k: 0.96, bodice: [40, 64, 80], trimC: [238, 232, 220], belt: [40, 64, 80] }, o || {}));
const oldIrena = (pos, phi, o) => base(pos, phi, Object.assign({ age: true, glasses: true, pal: mkPal([150, 104, 112], [116, 78, 88], SK.a, [230, 228, 232], [250, 244, 236]), sex: 'f', garment: 'dress', hs: 'bun', short: true, k: 0.92, bodice: [116, 78, 88], trimC: [250, 244, 236], belt: [116, 78, 88] }, o || {}));
const guard = (i, pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([100, 106, 98], [72, 78, 72], [SK.a, SK.b, SK.c][i % 3], [[60, 40, 28], [30, 24, 22], [150, 110, 64]][i % 3], [90, 92, 86], [70, 74, 66]), garment: 'field', hs: 'fade', head: 'stahl', belt: [30, 28, 26], stubble: i === 2, k: 1.02 + 0.015 * i, prop: 'rifle' }, o || {}));
const gestapo = (pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([30, 30, 34], [20, 20, 24], SK.a, [40, 34, 30], [160, 160, 160], [24, 24, 28]), garment: 'robe', hs: 'fade', head: 'officer', stache: true, belt: [14, 14, 16], k: 1.05 }, o || {}));
const civ = (pos, phi, coat, skin, hair, o) => base(pos, phi, Object.assign({ pal: mkPal(coat, coat.map(v => v * 0.7), skin, hair, [200, 190, 170], [58, 52, 48]), garment: 'tunic', hs: 'short', stubble: false, k: 1.0 }, o || {}));
const wom = (pos, phi, coat, skin, hair, hs, o) => base(pos, phi, Object.assign({ pal: mkPal(coat, coat.map(v => v * 0.7), skin, hair, [230, 222, 206]), sex: 'f', garment: 'dress', hs, short: true, k: 0.95, bodice: coat.map(v => v * 0.75), trimC: [230, 222, 206], belt: coat.map(v => v * 0.7) }, o || {}));
const kid = (pos, phi, col, hair, girl, o) => { const K = base(pos, phi, Object.assign({ pal: mkPal(col, col.map(v => v * 0.7), SK.b, hair), sex: 'k', garment: 'tunic', hs: girl ? 'braids' : 'short', k: 0.62, trimC: [200, 180, 130] }, o || {})); K.hR = K.hR || [0.25, 0.7, 0.3]; K.hL = K.hL || [-0.25, 0.7, 0.3]; K.expr = Object.assign({ sad: 0.4, worry: 0.35, look: [0, -0.06] }, K.expr); return K; };
const fx = (t, a, b) => ssm(a, b, t);
const WALK = (t, pts, y) => walk(t, pts, 'move', y || 0);
function applyWalk(S, w) { S.pos = w.pos; S.phi = w.phi; S.m = w.m; S.ph = w.ph; return S; }
const TB = { toolbox: 'tb' }; // marker
// ---------- fixed times from the narration ----------
const N = { walk: 2.2, enter: 4.7, out: 5.8, child: 7.6, name: 9.4, behind: 11.3, pass: 15.7, nazis: 17.2, so: 19.5, babies: 20.8, boxes: 21.8, sacks: 23.0, truck: 24.0, older: 25.6, tunnels: 27.5, promise: 28.9, forget: 30.9, slips: 33.4, jars: 36.9, night: 38.9, tree: 40.6, garden: 42.1, barr: 43.6, y43: 45.8, gest: 47.5, broke: 49.1, still: 52.4, sent: 54.9, morning: 56.4, soldier: 58.4, run: 60.0, bribed: 62.0, posters: 64.7, hid: 67.7, dug: 70.2, names: 72.0, back: 74.2, lived: 76.4, more: 79.8 };

// ---------- STREET ----------
function irenaStreet(t) {
  const S = irena([0, 0, 0], 0); const w = WALK(t, [[0, -1.6, 5.6], [4.4, -0.2, -3.4], [5.4, 0, -7.2], [6.0, 0, -7.2], [8.4, -0.2, -2.4], [10.4, -0.3, 1.2], [13.8, -0.3, 1.2], [16.0, 0.9, -2.5]]); applyWalk(S, w);
  if (t >= 16.0 && t < 19.6) { S.pos = [0.9, 0, -2.5]; S.phi = -0.55; S.m = 0; }
  if (t >= 10.4 && t < 13.8) { S.phi = 0.12; S.m = 0; }
  if (t >= 19.6) { S.pos = [-4.0, 0, 0.7]; S.phi = 0.05; S.m = 0; }
  S.hR = [0.3, 0.62, 0.06]; if (t < 10.5) S.hR = [0.34, 0.5, 0.1];
  if (t >= 16.2 && t < 19.4) S.hR = [-0.1, 1.0, 0.42];
  S.expr = { look: [t < 15 ? 0 : -0.25, -0.02], smile: 0, worry: t < 15 ? 0.1 : 0.2, mopen: talk(t, N.name, 11.1, 0.0), brow: 0.1 };
  if (t > 19.6 && t < 28.9) { S.hR = [0.2, 0.55, 0.45]; S.hL = [-0.2, 0.55, 0.45]; S.bend = t > N.boxes - 0.3 && t < N.boxes + 1.3 ? 0.2 : 0.0; S.expr = { smile: 0.35, look: [0, -0.1], worry: 0.15 }; }
  return IDLE(S, t, 1);
}

function streetChars(t) {
  const out = [];
  if (t < 28.9) { const I = irenaStreet(t); out.push(I); }
  // gate guards
  if (t < 20) { const g1 = guard(0, [2.7, 0, -3.3], -0.18); const g2 = guard(1, [-2.7, 0, -3.3], 0.18); g1.expr = { look: [0, 0] }; g2.expr = { look: [0, 0] };
    if (t >= 15.4 && t < 19.6) { g2.pos = [-0.9, 0, -2.5]; g2.phi = 0.55; g2.hR = [0.4, 1.0, 0.5]; g2.expr = { brow: 0.25, look: [0.2, -0.05], mopen: talk(t, 16.2, 17.2, 0.4) }; g2.prop = null; g2.hL = [-0.2, 0.7, 0.35]; if (t > 18.6) { g2.hR = [0.8, 0.95, 0.1]; g2.expr.smile = 0.2; g2.hy = 0.25; } }
    if (t < 7.0 && t > 4.0) { g1.expr = { brow: 0.1, look: [-0.3, 0] }; }
    if (t > 7.4 && t < 9.5) { g2.hR = [0.7, 1.15, 0.3]; g2.prop = null; g2.expr = { smile: 0.2, look: [0.2, 0] }; }
    out.push(g1, g2); }
  // trick scene helpers
  if (t >= 19.5 && t < 28.9) { // tunnel kids
    for (let i = 0; i < 3; i++) { const t0 = N.older + 0.35 * i + 0.4, w = WALK(t, [[t0, 9.3 - 0.1 * i, -4.9], [t0 + 1.6, 8.6 - 0.6 * i, -2.0], [t0 + 3, 7.4 - 0.8 * i, 0.6]]); const K = kid([0, 0, 0], 0, [[110, 84, 70], [86, 88, 100], [120, 110, 80]][i], [[60, 40, 28], [120, 84, 44], [40, 30, 26]][i], i === 1); applyWalk(K, w); K.vis = fx(t, t0 - 0.2, t0 + 0.3); K.hR = [0.25, 0.7, 0.3]; if (t < t0 + 1.2) { K.bend = 0.35; K.hR = [0.3, 0.3, 0.5]; K.hL = [-0.3, 0.3, 0.5]; } K.expr = { worry: 0.5, sad: 0.3, look: [0, -0.06] }; if (K.vis > 0.01) out.push(K); }
    const ig = irenaStreet(t); }
  // ghetto people behind the wall
  if (t >= 10.8 && t < 15.3) { const G = ghettoPeople(t); out.push(...G); }
  // posters
  if (t >= N.posters - 1 && t < 68.0) { const P1 = civ([-10.5, 0, 4.4], PI, [86, 80, 72], SK.b, [60, 44, 34], { head: 'cap', hoodC: [60, 56, 52] }), P2 = wom([-8.6, 0, 4.2], PI + 0.1, [96, 70, 74], SK.a, [70, 46, 34], 'bun'), P3 = civ([-7.4, 0, 4.9], PI - 0.2, [70, 82, 96], SK.c, [150, 120, 80], {}); P1.expr = { worry: 0.5, sad: 0.4, look: [0, 0.05] }; P2.expr = { sad: 0.7, worry: 0.5, look: [0, 0.05], tear: 0.4 }; P3.expr = { worry: 0.4, look: [0, 0.05] }; for (const P of [P1, P2, P3]) { P.hR = [0.25, 0.7, 0.2]; P.hL = [-0.25, 0.7, 0.2]; P.vis = fx(t, N.posters - 1, N.posters - 0.5); out.push(IDLE(P, t, 3)); } }
  return out;
}
function ghettoPeople(t) {
  const o = [], vis = fx(t, 10.8, 11.2) * (1 - fx(t, 15.0, 15.3));
  const W1 = wom([-3.4, 0, -8.4], 0.2, [110, 100, 92], SK.b, [70, 50, 40], 'scarf', { scarf: [140, 136, 126] }); W1.hR = [0.25, 0.85, 0.4]; W1.hL = [-0.25, 0.85, 0.4]; W1.expr = { sad: 0.7, worry: 0.5, look: [0, -0.06], mopen: 0 };
  const K1 = kid([-2.5, 0, -8.7], 0.25, [100, 96, 90], [70, 50, 40], true); K1.expr = { sad: 0.7, worry: 0.5, look: [0, -0.1], tear: 0.4 };
  const M1 = civ([2.8, 0, -8.5], -0.3, [78, 72, 66], SK.c, [220, 220, 224], { head: 'cap', hoodC: [58, 54, 50], stubble: true, hs: 'short' }); M1.sit = 1; M1.hR = [0.17, 0.76, 0.42]; M1.hL = [-0.17, 0.76, 0.42]; M1.expr = { sad: 0.6, worry: 0.4, look: [0, -0.1] };
  const K2 = kid([0.6, 0, -8.0], -0.1, [92, 84, 90], [40, 30, 26], false); K2.expr = { sad: 0.8, worry: 0.6, look: [0, -0.08] };
  const W2 = wom([4.6, 0, -9.0], -0.35, [90, 88, 100], SK.a, [150, 110, 70], 'bun'); W2.expr = { sad: 0.6, worry: 0.5, look: [0.1, -0.05] }; W2.hR = [0.2, 0.9, 0.4]; W2.hL = [-0.2, 0.9, 0.4];
  for (const P of [W1, K1, M1, K2, W2]) { P.vis = vis; if (vis > 0.01) o.push(IDLE(P, t, 5)); } return o;
}
function streetExtras(t) {
  const ex = [];
  const I = irenaStreet(t);
  if (t > 0.1 && t < 10.6 || t > 13.7 && t < 16.2) ex.push({ d: distTo(hand(I, [0.34, 0.5, 0.1])) - 0.05, f: () => { const h = hand(I, [0.36, 0.5, 0.12]); const op = t > 7.6 ? fx(t, 7.4, 8.0) * 0.55 : 0; toolbox(h[0], h[2], { y: h[1] - 0.45, open: op, baby: op > 0.2, t, rot: I.phi * 0.2, awake: t > 8.4 }); } });
  if (t > 15.3 && t < 19.5) ex.push({ d: distTo(hand(I, [-0.1, 1.0, 0.42])) - 0.1, f: () => { const h = hand(I, [-0.1, 1.0, 0.42]); const p = proj(h); if (p) { const r = 0.2 * CAM.F / p[2]; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-0.15); ctx.fillStyle = '#efe6cc'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.fillRect(-r, -r * 0.7, r * 2, r * 1.4); ctx.strokeRect(-r, -r * 0.7, r * 2, r * 1.4); ctx.strokeStyle = 'rgba(40,30,30,0.6)'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * 0.4 + k * r * 0.3); ctx.lineTo(r * 0.7 - (k % 2) * r * 0.4, -r * 0.4 + k * r * 0.3); ctx.stroke(); } ctx.fillStyle = '#b03030'; ctx.beginPath(); ctx.arc(r * 0.55, r * 0.35, r * 0.2, 0, 7); ctx.fill(); ctx.restore(); } } });
  if (t >= 19.5 && t < 28.9) {
    const o1 = fx(t, N.boxes - 1.0, N.boxes + 0.2);
    ex.push({ d: distTo([-4.0, 0.2, 1.8]), f: () => toolbox(-4.0, 1.8, { open: o1, baby: o1 > 0.05, t, awake: t > 22.6 }) });
    ex.push({ d: distTo([-1.6, 0.4, 1.9]), f: () => sack(-1.6, 1.9, { baby: t > N.sacks + 0.2, t }) });
    ex.push({ d: distTo([3.0, 0.5, 0.6]) + 0.5, f: () => { van(3.0, 0.2, { under: t > N.truck }); const hz = fx(t, N.truck - 0.2, N.truck + 0.6); if (hz > 0.01) { faceDraw([[2.0, 0.22, 1.14], [3.3, 0.22, 1.14], [3.3, 0.56, 1.14], [2.0, 0.56, 1.14]], [0, 0, 1], [24, 20, 18], { lw: 1.2 }); babyBundle([2.45, 0.5, 1.16], 0.19, t, {}); babyBundle([3.0, 0.5, 1.16], 0.19, t, { blanket: [190, 200, 210] }); } } });
    ex.push({ d: distTo([9.3, 0.4, -4.8]) + 0.3, f: () => { faceDraw([[8.6, 0, -4.69], [10.0, 0, -4.69], [10.0, 1.05, -4.69], [8.6, 1.05, -4.69]], [0, 0, 1], [12, 10, 10], { lw: 1.4 }); } });
  }
  if (t >= N.posters - 1 && t < 68) { /* posters are on the column */ }
  return ex;
}
// ---------- APARTMENT ----------
function irenaApt(t) {
  let S;
  if (t < 40) { S = irena([0, 0, -3.65], 0, { sit: 1 }); S.hR = [0.17, 0.8, 0.5 + 0.02 * Math.sin(t * 5)]; S.hL = [-0.17, 0.78, 0.45]; S.prop = 'pen';
    const jarU = fx(t, 36.9, 37.9); if (jarU > 0) { S.prop = null; S.hR = [lerp(0.17, 0.3, jarU), lerp(0.8, 0.9, jarU), lerp(0.5, 0.5, jarU)]; S.hL = [lerp(-0.17, 0.05, jarU), lerp(0.78, 0.88, jarU), lerp(0.45, 0.5, jarU)]; }
    S.expr = { look: [0, t > N.slips && t < N.jars ? -0.35 : -0.05], smile: t > N.jars ? 0.3 : 0, brow: 0.05, worry: t > N.forget ? 0.2 : 0, mopen: talk(t, 29.0, 30.6, 0.0) }; S.bend = t > N.slips && t < N.jars ? 0.15 : 0; }
  else if (t < 49.5) { const u = fx(t, N.gest, N.gest + 0.5); S = irena([0, 0, -3.65], 0, { sit: 1 - u }); S.pos = [lerp(0, 0.2, u), 0, lerp(-3.65, -3.0, u)]; S.hR = [0.3, 1.0, 0.3]; S.hL = [-0.3, 1.0, 0.3]; S.expr = { shock: 0.5, wide: 0.7, worry: 0.7, look: [0.3, 0] }; if (t < N.gest) { S.sit = 1; S.hR = [0.17, 0.78, 0.45]; S.hL = [-0.17, 0.78, 0.45]; S.expr = { smile: 0.1, look: [0, -0.1] }; } S.phi = lerp(0, 0.35, u); }
  else { S = irena([-3.2, 0, -4.8], 0.5, { floor: 1 }); S.hR = [0.25, 0.4, 0.4]; S.hL = [-0.25, 0.4, 0.4]; S.expr = { worry: 0.8, sad: 0.5, look: [0.25, -0.1] }; }
  return IDLE(S, t, 2);
}
function aptChars(t) {
  const out = [irenaApt(t)];
  if (t >= 28.9 && t < 40) { const ks = [[-3.1, -1.2, 0.5, [110, 84, 70], [60, 40, 28], true], [-2.2, -0.6, 0.3, [90, 94, 110], [120, 84, 44], false], [-3.9, -0.4, 0.55, [124, 110, 80], [40, 30, 26], false]]; ks.forEach((k, i) => { const K = kid([k[0], 0, k[1]], k[2], k[3], k[4], k[5]); K.vis = fx(t, N.promise + 0.8 + 0.3 * i, N.promise + 1.3 + 0.3 * i); K.expr = { sad: 0.3, worry: 0.4, look: [0.2, -0.04], smile: t > 36 ? 0.25 : 0 }; K.hy = -0.2; if (K.vis > 0.01) out.push(IDLE(K, t, i)); }); }
  if (t >= N.gest - 0.2 && t < 49.6) { const w0 = fx(t, N.gest, N.gest + 1.6);
    const G = gestapo([0, 0, 0], 0), g1 = guard(1, [0, 0, 0], 0), g2 = guard(2, [0, 0, 0], 0);
    const w = WALK(t, [[N.gest - 0.2, 7.6, -1.4], [N.gest + 1.5, 3.2, -1.3], [N.gest + 2.5, 3.2, -1.3]]); applyWalk(G, w); G.phi = lerp(-1.4, -0.35, fx(t, N.gest + 1.3, N.gest + 1.9)); G.expr = { angry: 0.5, brow: 0.1, look: [0, 0] }; G.hR = [0.4, 1.0, 0.4];
    const w2 = WALK(t, [[N.gest + 0.0, 8.2, -0.5], [N.gest + 1.7, 4.4, -0.4], [N.gest + 2.6, 4.4, -0.4]]); applyWalk(g1, w2); g1.phi = lerp(-1.4, -0.3, fx(t, N.gest + 1.5, N.gest + 2.0));
    const w3 = WALK(t, [[N.gest + 0.1, 8.6, -2.3], [N.gest + 1.9, 5.2, -2.0], [N.gest + 2.7, 5.2, -2.0]]); applyWalk(g2, w3); g2.phi = lerp(-1.4, -0.3, fx(t, N.gest + 1.7, N.gest + 2.1));
    out.push(G, g1, g2); }
  return out;
}
function aptExtras(t) {
  const ex = [];
  const chair = (x, z, rot) => ex.push({ d: distTo([x, 0.4, z]) + 0.05, f: () => { obox(x, 0, z, 0.55, 0.5, 0.55, rot, [110, 78, 50], { lw: 1.1 }); obox(x - Math.sin(rot) * 0.26, 0.5, z - Math.cos(rot) * 0.26, 0.55, 0.8, 0.07, rot, [110, 78, 50], { lw: 1.1 }); } });
  if (t < 40) chair(0, -3.62, 0);
  const I = irenaApt(t);
  if (t >= 36.9 && t < 40) { ex.push({ d: distTo(hand(I, [0.3, 0.9, 0.5])) - 0.1, f: () => { const h = hand(I, [0.2, 0.9, 0.55]); const u = fx(t, 37.4, 38.4); jar(h[0], h[1] - 0.1, h[2], 1.5, { glow: 0.3 * u }); } }); }
  if (t >= N.gest && t < 48.9) ex.push({ d: 0, f: () => { } });
  return ex;
}
// ---------- GARDEN ----------
function gardenChars(t) {
  const out = []; const nt = t < 60;
  if (nt) { // night burying
    const S = irena([0.5, 0, -1.7], -0.35, { bend: 0.42 }); const dg = 0.12 * Math.sin(t * 3.4);
    S.hR = [0.26, 0.45 + dg, 0.55]; S.hL = [-0.2, 0.4 - dg, 0.55]; S.expr = { look: [-0.2, -0.2], worry: 0.35, brow: 0.1 }; S.hy = -0.25; out.push(IDLE(S, t, 4));
    // sentry on the road
    const gw = WALK(t, [[0, -9, -11.5], [3.5, -1, -11.5], [N.barr, 6, -11.5], [N.barr + 3, 12, -11.5], [N.barr + 6, 6, -11.5], [60, 0, -11.5]]); const G = guard(0, [0, 0, 0], 0); applyWalk(G, gw); G.vis = 1; out.push(G);
  } else { // day: unearthing, handing back, old Irena
    const dig = fx(t, N.dug - 0.2, N.dug + 0.2) * (1 - fx(t, N.dug + 1.6, N.dug + 1.8));
    if (t < N.names) { const S = irena([0.6, 0, -1.8], -0.3, { bend: 0.4 }); const dg = 0.13 * Math.sin(t * 4); S.hR = [0.25, 0.4 + dg, 0.5]; S.hL = [-0.2, 0.35 - dg, 0.5]; S.expr = { look: [0, -0.2], brow: 0.1, smile: 0.15 }; S.hy = -0.2; out.push(IDLE(S, t, 5)); }
    else if (t < N.lived - 0.2) { const S = irena([-0.4, 0, -0.9], 0.3, {}); const giv = fx(t, N.back, N.back + 0.8); S.hR = [0.3 + 0.1 * giv, 0.8 + 0.2 * giv, 0.3 + 0.2 * giv]; S.hL = [-0.2, 0.7, 0.2]; S.expr = { smile: 0.55, look: [0.3, 0], mopen: 0 }; out.push(IDLE(S, t, 6));
      const ad = adultsDay(t); out.push(...ad); }
    else { const S = oldIrena([0.6, 0, -1.7], 0.05, { sit: 1 }); S.hR = [0.17, 0.74, 0.4]; S.hL = [-0.17, 0.74, 0.4]; const sp = talk(t, N.more, 82.0, 0.55); S.expr = { smile: 0.35 * (1 - fx(t, N.more - 0.3, N.more + 0.3)) + 0.12, sad: 0.2 * fx(t, N.more - 0.2, N.more + 0.5), look: [0, -0.02], mopen: sp, closed: 0 }; S.hy = 0.0; out.push(IDLE(S, t, 7));
      const ad = adultsDay(t); ad.forEach((P, i) => { P.vis = fx(t, N.more - 0.6 + 0.12 * i, N.more + 1.2 + 0.12 * i) * 0.999; if (P.vis > 0.01) out.push(P); }); }
  }
  return out;
}
function adultsDay(t) {
  const A = [wom([-3.2, 0, -0.4], 0.45, [150, 96, 100], SK.b, [60, 40, 30], 'bob'), civ([-1.9, 0, 0.7], 0.2, [84, 98, 120], SK.a, [90, 64, 42], { hs: 'short' }), wom([1.5, 0, 0.9], -0.25, [104, 128, 100], SK.c, [30, 24, 22], 'long'), civ([2.9, 0, -0.2], -0.45, [120, 100, 76], SK.d, [40, 30, 24], { hs: 'fade', stubble: true }), wom([-0.2, 0, 2.0], 0.0, [170, 140, 90], SK.a, [150, 110, 60], 'bun')];
  A.forEach((P, i) => { P.expr = { smile: 0.4 + 0.2 * Math.sin(i), sad: 0.1, look: [0.2 * (i % 2 ? 1 : -1), -0.02], tear: i === 0 || i === 2 ? 0.3 : 0 }; P.hR = [0.25, 0.8, 0.3]; P.hL = [-0.25, 0.8, 0.3]; P.vis = fx(t, N.names - 0.2, N.names + 0.5 + 0.12 * i); if (t >= N.lived - 0.2) { P.pos = [P.pos[0] * 1.15, 0, P.pos[2] - 0.5]; P.phi = P.phi * 0.5; } IDLE(P, t, i + 9); });
  return A;
}
function gardenExtras(t) {
  const ex = [];
  if (t >= 60) { ex.push({ d: distTo([3.9, 0.4, -1.0]), f: () => { obox(4.4, 0, -1.2, 1.6, 0.75, 0.9, 0, [128, 96, 62], { tex: 'plank', dim: [1.6, 0.75], lw: 1.2 }); const n = t < N.names ? 0 : 7; for (let k = 0; k < n; k++) jar(3.8 + 0.28 * (k % 4), 0.75, -1.4 + 0.3 * Math.floor(k / 2) * 0.0 + 0.0 + (k > 3 ? 0.3 : 0), 1.0, { glow: 0.0 }); for (let k = 0; k < (t < N.names ? 0 : 6); k++) slip(3.9 + 0.2 * (k % 3), 0.755, -0.95 + 0.14 * Math.floor(k / 3), 0.4 * k, 0.16, 0.1); } });
    if (t >= N.lived - 0.2) ex.push({ d: distTo([0.6, 0.4, -1.9]) + 0.06, f: () => { obox(0.6, 0, -1.95, 0.6, 0.5, 0.6, 0, [110, 78, 50], { lw: 1.1 }); obox(0.6, 0.5, -2.2, 0.6, 0.8, 0.07, 0, [110, 78, 50], { lw: 1.1 }); } });
    if (t >= N.lived - 0.2) ex.push({ d: distTo([0.6, 0.6, -1.4]) - 0.4, f: () => { const o = oldIrena([0.6, 0, -1.7], 0.05, {}); const h = [0.6, 0.5, -1.25]; jar(h[0], h[1], h[2], 1.0, { glow: 0.2 }); } }); }
  if (t < 60 && t >= 38.9) { /* barracks etc. in the scene */ }
  return ex;
}
// ---------- CELL ----------
function cellChars(t) {
  const I = irena([0.3, 0, -2.0], 0, { sit: 1 }); I.hR = [0.14, 0.66, 0.3]; I.hL = [-0.14, 0.66, 0.3]; I.hy = 0.1 * Math.sin(t * 0.7); I.bend = 0.12;
  const tough = fx(t, N.still - 0.2, N.still + 0.5); if (t > 50.2) I.head = 'bandage';
  I.expr = { sad: 0.4 * (1 - tough), worry: 0.3 * (1 - tough), angry: 0.45 * tough, look: [0, -0.1 + 0.12 * tough], tear: 0.5 * (1 - tough), closed: 0 }; I.hL = [-0.14, 0.66, 0.3];
  const O = gestapo([-1.8, 0, -1.7], 0.6, {}); O.expr = { angry: 0.6, look: [0.3, 0], mopen: talk(t, 49.8, 52.2, 0.5) }; O.hR = [0.3, 1.0, 0.5];
  if (t > N.sent - 0.2) { O.hR = [0.35, 1.05, 0.4]; O.hL = [-0.3, 1.0, 0.45]; O.expr = { angry: 0.2, look: [0.2, 0], mopen: talk(t, N.sent, 56.3, 0.3) }; }
  const G = guard(1, [2.4, 0, -1.8], -0.5, { prop: null }); const sw = t > N.broke && t < 52.3 ? 0.5 + 0.5 * Math.sin(t * 6) : 0; G.hR = [0.5, 1.1 + 0.5 * sw, 0.2]; G.hL = [-0.3, 0.8, 0.3]; G.expr = { angry: 0.4, look: [-0.3, 0] };
  return [I, O, G].map(P => IDLE(P, t, 8));
}
function cellExtras(t) {
  const ex = [];
  ex.push({ d: distTo([0.3, 0.4, -2.2]) + 0.06, f: () => { obox(0.3, 0, -2.25, 0.6, 0.5, 0.6, 0, [100, 76, 52], { lw: 1.1 }); obox(0.3, 0.5, -2.5, 0.6, 0.8, 0.07, 0, [100, 76, 52], { lw: 1.1 }); } });
  if (t > 49.1 && t < 52.4) { const sw = 0.5 + 0.5 * Math.sin(t * 6); ex.push({ d: distTo([2.0, 1.2, -1.7]) - 0.1, f: () => { const G = guard(1, [2.4, 0, -1.8], -0.5, {}); const h = hand({ pos: [2.4, 0, -1.8], phi: -0.5, k: 1.02 }, [0.5, 1.1 + 0.5 * sw, 0.2]); const e = [h[0] - 0.1, h[1] + 0.3, h[2] - 0.2]; const a = proj(h), b = proj(e); if (a && b) { ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = lwAt(a, 0.05) + 3; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = '#4a3a2c'; ctx.lineWidth = lwAt(a, 0.05); ctx.stroke(); } } }); }
  if (t >= N.sent - 0.2 && t < 56.4) ex.push({ d: distTo([-1.4, 1.3, -1.4]) - 0.1, f: () => { const O = { pos: [-1.8, 0, -1.7], phi: 0.6, k: 1.05 }; const h = hand(O, [0.35, 1.05, 0.4]); const p = proj(h); if (p) { const r = 0.22 * CAM.F / p[2]; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(0.1); ctx.fillStyle = '#efe6cc'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.fillRect(-r * 0.8, -r, r * 1.6, r * 2); ctx.strokeRect(-r * 0.8, -r, r * 1.6, r * 2); ctx.fillStyle = '#b03030'; ctx.beginPath(); ctx.arc(0, r * 0.5, r * 0.2, 0, 7); ctx.fill(); ctx.restore(); } } });
  return ex;
}
// ---------- ROAD ----------
function roadChars(t) {
  const out = []; const door = fx(t, 56.4, 57.0);
  const I = irena([0, 0, 0], 0, {}); const w = WALK(t, [[0, 0, -7.6], [56.8, 0, -7.6], [59.7, 0.7, -2.0], [62.6, 0.7, -2.0], [64.2, -3.0, 0.8]]); applyWalk(I, w);
  const lim = t < 60 ? 1 : 0.5; I.tilt = (t < 59.8 || t > 62.4) ? 0.1 * Math.sin(I.ph) : 0; I.hR = [0.25, 0.8, 0.2]; I.hL = [-0.25, 0.8, 0.2]; I.hy = 0;
  if (t >= 59.7 && t < 62.6) { I.phi = -0.5; I.m = 0; }
  I.expr = { worry: 0.4, sad: 0.2, look: [0, -0.05] }; if (t > 60.7 && t < 62.6) I.expr = { wide: 0.7, shock: 0.4, worry: 0.3, look: [0.4, 0], mopen: 0 };
  const S = guard(1, [0, 0, 0], 0, { prop: null }); const w2 = WALK(t, [[0, 0.8, -8.0], [56.9, 0.8, -8.0], [59.8, 1.9, -2.3], [64.0, 1.9, -2.3]]); applyWalk(S, w2); if (t >= 59.8) S.phi = 0.55; if (t > 62.0) S.phi = lerp(0.55, 1.2, fx(t, 62.3, 63.0)); S.expr = { look: [0, 0], brow: 0.1, mopen: talk(t, 60.1, 61.3, 0.2) }; if (t >= 60.0 && t < 61.5) { S.hy = -0.3; S.hR = [0.4, 1.0, 0.4]; }
  const F = civ([0, 0, 0], 0, [96, 84, 70], SK.b, [60, 44, 34], { head: 'cap', hoodC: [70, 62, 52], stache: true }); const wf = WALK(t, [[0, 8.5, -2.0], [61.6, 8.5, -2.0], [62.4, 4.2, -2.0], [65, 4.2, -2.0]]); applyWalk(F, wf); if (t >= 62.4) { F.phi = 0.9; F.m = 0; } F.expr = { worry: 0.3, look: [0.2, 0] }; if (t > 62.2) F.hR = [0.45, 0.95, 0.45];
  out.push(I, S); if (t > 61.0) out.push(F);
  return out.map(P => IDLE(P, t, 10));
}
function roadExtras(t) { const ex = []; if (t > 62.2 && t < 63.8) ex.push({ d: distTo([3.4, 1.0, -2.0]) - 0.2, f: () => { const F = { pos: [4.2, 0, -2.0], phi: 0.9, k: 1 }; const h = hand(F, [0.45, 0.95, 0.45]); const p = proj(h); if (p) { const r = 0.14 * CAM.F / p[2]; ctx.save(); ctx.translate(p[0], p[1]); ctx.fillStyle = '#f2ead2'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.fillRect(-r, -r * 0.6, r * 2, r * 1.2); ctx.strokeRect(-r, -r * 0.6, r * 2, r * 1.2); ctx.restore(); } } }); return ex; }

// ---------- dispatch ----------
function charsFor(sc, t) { return sc === 'street' ? streetChars(t) : sc === 'apt' ? aptChars(t) : sc === 'garden' ? gardenChars(t) : sc === 'cell' ? cellChars(t) : sc === 'road' ? roadChars(t) : []; }
function extrasFor(sc, t) { return sc === 'street' ? streetExtras(t) : sc === 'apt' ? aptExtras(t) : sc === 'garden' ? gardenExtras(t) : sc === 'cell' ? cellExtras(t) : sc === 'road' ? roadExtras(t) : []; }
