// THE GRAVEDIGGER — who is where, when (Osei, the Baron's son, villagers, the goat)
'use strict';
const PI = Math.PI;
const base = (pos, phi, o) => Object.assign({ vis: 1, pos, phi, m: 0, ph: 0, sit: 0, hy: 0, tilt: 0, expr: {}, k: 1 }, o || {});
const talk = (t, a, b, amp = 0.5) => t > a && t < b ? amp * (0.5 + 0.5 * Math.sin(t * 9.3 + Math.sin(t * 3.7) * 2)) : 0;
const SKINS = [[214, 170, 134], [190, 140, 104], [160, 112, 82], [226, 184, 150], [140, 96, 70], [176, 126, 92]];
const HAIRS = [[52, 36, 28], [90, 64, 40], [26, 22, 24], [160, 160, 166], [120, 80, 44]];
const PPAL = {};
function ppal(i, style) {
  const key = style + i; if (PPAL[key]) return PPAL[key]; const h = hsh(i * 7.7 + 1), g = hsh(i * 3.1 + 5), b = hsh(i * 5.3 + 2); let coat;
  if (style === 'rich') coat = [40 + 40 * h, 30 + 20 * g, 56 + 40 * b]; else if (style === 'plain') coat = [[150, 116, 66], [92, 112, 140], [140, 78, 66], [104, 130, 88], [176, 150, 92], [120, 96, 130]][i % 6].map(v => v * (0.85 + 0.3 * h)); else coat = [46 + 34 * h, 44 + 28 * g, 52 + 26 * b];
  const p = { coat, coatD: coat.map(v => v * 0.7), trou: coat.map(v => v * 0.8), skin: SKINS[i % SKINS.length], boot: [32, 26, 22], trim: style === 'rich' ? [214, 190, 120] : coat.map(v => v * 1.25 + 14), hair: HAIRS[(i * 3 + 1) % HAIRS.length], gold: style === 'rich' ? [214, 180, 90] : [150, 150, 150] };
  return PPAL[key] = p;
}
function ppl(i, pos, phi, t, o = {}) {
  const S = base(pos, phi, { kind: i % 2 ? 'vw' : 'vm', k: o.k || 0.92 + 0.12 * hsh(i * 2.2), pal: ppal(i + (o.off || 0), o.style || 'mourn'), hat: 'cap', hatCol: [[64, 48, 40], [44, 44, 52], [90, 70, 50], [58, 58, 64]][i % 4] });
  S.tilt = o.tilt === undefined ? 0.06 : o.tilt; S.expr = { sad: o.sad === undefined ? 0.3 : o.sad, look: [0.2 * Math.sin(i), -0.2] }; S.hy = 0.15 * Math.sin(i * 2.7);
  S.hR = [0.1, 0.9, 0.28]; S.hL = [-0.1, 0.9, 0.28]; if (i % 3 === 0) { S.hR = [0.3, 0.84, 0.1]; S.hL = [-0.3, 0.84, 0.1]; }
  return Object.assign(S, o.x || {});
}
// ------------------------------------------------------------ the funeral crowd (stands behind the coffin, faces the grave)
const FUN = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) FUN.push([7.7 + c * 0.95 + 0.4 * hsh(r * 9 + c), -0.55 + r * 0.95 + 0.15 * hsh(r * 3 + c * 5)]);
for (let c = 0; c < 12; c++) FUN.push([5.4 + c * 0.95 + 0.5 * hsh(c * 4), 2.7 + 0.25 * hsh(c)]);
function funeralCrowd(t, n, style, off) { const out = []; for (let i = 0; i < Math.min(n, FUN.length); i++) { const sw = 0.03 * Math.sin(t * 0.9 + i); out.push(ppl(i, [FUN[i][0] + sw, 0, FUN[i][1]], -PI / 2 + 0.2 * Math.sin(i * 1.9), t, { style, off: off || 0, sad: 0.4 })); } return out; }
// ------------------------------------------------------------ Osei
const SPADE_CARRY = { hR: [0.3, 1.02, 0.14], hL: [0.3, 0.8, 0.14] };
function digPose(t, a) {
  const u = (((t - a) / 1.2) % 1 + 1) % 1; let bend, hR, hL;
  if (u < 0.3) { const p = u / 0.3; bend = lerp(0.05, 0.28, p); hR = [0.12, lerp(1.02, 0.96, p), lerp(0.3, 0.38, p)]; hL = [0.0, lerp(0.84, 0.62, p), lerp(0.55, 0.62, p)]; }
  else if (u < 0.65) { const p = (u - 0.3) / 0.35; bend = lerp(0.28, 0.06, p); hR = [0.12, lerp(0.96, 1.0, p), lerp(0.38, 0.25, p)]; hL = [0.0, lerp(0.62, 0.98, p), lerp(0.62, 0.7, p)]; }
  else { const p = (u - 0.65) / 0.35; bend = lerp(0.06, 0.05, p); hR = [0.12, lerp(1.0, 1.02, p), lerp(0.25, 0.3, p)]; hL = [0.0, lerp(0.98, 0.84, p), lerp(0.7, 0.55, p)]; }
  return { bend, hR, hL, u };
}
function oseiG(t) {
  let S; const O = { kind: 'os' };
  if (t < 10.3) { S = base([4.3, 0, -0.45], -PI / 2, O); S.tilt = 0.14; S.hR = [0.1, 0.88, 0.3]; S.hL = [-0.1, 0.88, 0.3]; S.expr = { sad: 0.35, look: [-0.6, -0.5] }; }
  else if (t < 13.0) { S = base([HUT_X + 0.1, 0, 0.45], 0.55, O); S.expr = { look: [0.4, 0] }; S.hR = [0.3, 0.84, 0.1]; S.hL = [-0.3, 0.84, 0.1]; if (t > 12.4) { S.spade = 1; Object.assign(S, SPADE_CARRY); } S.hy = 0.3 * Math.sin(t * 0.7); }
  else if (t < 14.65) { S = walk(t, [[13.0, -21.4, 0.4], [14.65, -18.4, 0.4]], PI / 2, 0, 0.8); Object.assign(S, base(S.pos, S.phi, O), { m: S.m, ph: S.ph }); S.spade = 1; Object.assign(S, SPADE_CARRY); S.tilt = 0.04; }
  else if (t < 16.1) { S = walk(t, [[14.65, -8.6, 0.4], [16.1, -5.0, 0.4]], PI / 2, 0, 0.8); Object.assign(S, base(S.pos, S.phi, O), { m: S.m, ph: S.ph }); S.spade = 1; Object.assign(S, SPADE_CARRY); }
  else if (t < 18.36) { S = base([0.5, 0, -1.05], PI / 2, O); S.spade = 1; Object.assign(S, SPADE_CARRY); S.expr = { look: [0.6, -0.4] };
    if (t > 16.55) { const d = digPose(t, 16.7); S.bend = d.bend * ss(16.5, 16.8, t); S.hR = d.hR; S.hL = d.hL; S.expr = { look: [0.6, -0.5], mopen: 0.1 }; } }
  else if (t < 22.0) { S = base([1.0, 0, 0.35], PI / 2, O); S.spade = 1; Object.assign(S, SPADE_CARRY); S.expr = { look: [0.6, 0] }; const w = ss(20.2, 20.4, t) * (1 - ss(21.3, 21.5, t)); if (w > 0) { S.spade = 0; S.hR = [0.3, 1.1 + 0.12 * Math.sin(t * 11), 0.35]; S.hL = [-0.3, 0.84, 0.1]; S.hy = 0.35 * Math.sin(t * 8) * w; S.expr = { look: [0.6, 0] }; S.tilt = -0.05; } S.hy = (S.hy || 0); }
  else if (t < 25.8) { S = walk(t, [[22.0, -13.6, 0.4], [25.6, -8.4, 0.4]], PI / 2, 0, 0.8); Object.assign(S, base(S.pos, S.phi, O), { m: S.m, ph: S.ph }); S.spade = 1; Object.assign(S, SPADE_CARRY); S.tilt = 0.12; S.expr = { look: [0.4, -0.5] }; }
  else if (t < 42.0) { S = base([3.0, 0, -0.3], PI / 2, O); S.hy = 0; S.expr = { look: [0.5, 0] }; S.hR = [0.3, 0.84, 0.1]; S.hL = [-0.3, 0.84, 0.1];
    if (t < 30.8) { S.spade = 1; Object.assign(S, SPADE_CARRY); } else {
      const rcv = ss(31.5, 31.9, t) * (1 - ss(33.1, 33.4, t)), giv = ss(33.35, 33.7, t) * (1 - ss(34.3, 34.6, t));
      if (rcv > 0.01) { S.hR = [lerp(0.3, 0.15, rcv), lerp(0.84, 1.0, rcv), lerp(0.1, 0.52, rcv)]; S.hL = [-0.15, 0.9, 0.35]; }
      if (t >= 31.7 && t < 33.65) { S.prop = 'purse'; S.hR = [0.15, lerp(1.0, 0.92, ss(31.9, 32.4, t)), lerp(0.52, 0.34, ss(31.9, 32.4, t))]; }
      if (giv > 0.01) { S.hR = [0.15, 0.98, lerp(0.34, 0.55, giv)]; }
      if (t >= 33.65 && t < 34.5) S.hR = [0.15, 0.98, 0.55];
      S.expr = { look: [0.5, 0], sad: 0.1 };
    }
    S.tilt = t > 36.9 ? 0.03 : 0; const tk = talk(t, 36.95, 40.6, 0.45); if (tk) { S.expr.mopen = tk; S.hR = [0.3, 0.95 + 0.06 * Math.sin(t * 2.7), 0.35]; if (t > 38.2) S.hL = [-0.3, 0.9, 0.2]; } const tk2 = talk(t, 38.29, 38.6, 0.4); }
  else S = base([3.0, 0, -0.3], PI / 2, O);
  S.kind = 'os'; return S;
}
function oseiYoung(t) { // flashback: Osei at forty, brown hair, no beard
  const S = base([0.6, 0, -1.05], PI / 2, { kind: 'os', pal: { hair: [76, 54, 40], skin: [196, 150, 112] }, beard: false, spade: 1 }); Object.assign(S, SPADE_CARRY);
  if (t < 56.6 || t >= 63.6) { S.vis = 0; return S; }
  const dig1 = ss(56.7, 57.0, t) * (1 - ss(58.6, 58.9, t)), dig2 = ss(59.4, 59.7, t) * (1 - ss(60.9, 61.2, t));
  if (t >= 59.2) S.pos = [4.1, 0, -0.95];
  if (dig1 > 0 || dig2 > 0) { const d = digPose(t, 56.7); const w = Math.max(dig1, dig2); S.bend = d.bend * w; S.hR = d.hR; S.hL = d.hL; }
  if (t >= 61.0) { S.pos = [3.4, 0, -0.35]; S.phi = PI / 2 - 0.2; S.spade = 0; S.hR = [0.1, 0.88, 0.3]; S.hL = [-0.1, 0.88, 0.3]; S.tilt = 0.2 * ss(61.0, 61.6, t); S.expr = { sad: 0.8, look: [0.5, -0.6], closed: 0.3 * ss(61.9, 62.5, t) }; }
  else S.expr = { look: [0.6, -0.5], sad: 0.5 };
  return S;
}
// ------------------------------------------------------------ Baron's son (so)
function sonG(t) {
  let S = base([4.5, 0, 0.1], -PI / 2, { kind: 'so', k: 1.0 }); S.expr = { sad: 0.3, look: [-0.6, 0] };
  if (t < 25.8 || t >= 42.0) { S.vis = 0; return S; }
  const w = ss(29.9, 31.0, t); S.pos = [lerp(5.4, 4.2, w), 0, 0.1]; S.m = w > 0 && w < 1 ? 1 : 0; S.ph = w * 5; S.hR = [0.3, 0.84, 0.1]; S.hL = [-0.3, 0.84, 0.1];
  S.hR = [0.15, 0.96, lerp(0.1, 0.52, ss(30.9, 31.5, t))]; if (t < 31.7) S.prop = 'purse';
  if (t >= 31.7 && t < 33.65) { S.hR = [0.15, 0.96, 0.52]; S.prop = null; S.hR = [0.15, 0.96, lerp(0.52, 0.1, ss(32.3, 32.8, t))]; S.expr = { look: [-0.6, 0], mopen: talk(t, 34.39, 36.8, 0.0) }; }
  if (t >= 33.65) { S.prop = 'purse'; S.hR = [0.15, 0.96, lerp(0.52, 0.2, ss(33.9, 34.6, t))]; }
  const sh = ss(35.6, 35.8, t) * (1 - ss(36.9, 37.1, t)); if (sh > 0.01) { S.expr = { look: [-0.6, 0], mopen: 0.7 * (0.5 + 0.5 * Math.sin(t * 13)), sad: 0, angry: 1 }; S.hL = [-0.3, lerp(0.84, 1.15, sh), 0.4]; S.tilt = -0.06 * sh; S.prop = 'purse'; S.hR = [0.15, 1.0, 0.3]; }
  if (t > 36.95 && t < 40.7) { S.prop = 'purse'; S.hR = [0.15, 0.9, 0.2]; S.expr = { look: [-0.6, 0], sad: 0.1 }; }
  const lau = ss(40.9, 41.2, t); if (lau > 0.01) { S.expr = { look: [-0.6, 0], smile: lau, mopen: 0.6 * lau * (0.5 + 0.5 * Math.sin(t * 20)), closed: 0.5 * lau }; S.tilt = -0.14 * lau; S.prop = 'purse'; }
  return S;
}
function mournersBaron(t) { // black-clad rich mourners and the clergyman-less crowd, snow
  const out = funeralCrowd(t, 26, 'rich', 40); return out;
}
// rich couple who offer coins (18.36–21.5)
function richCouple(t) {
  const a = ppl(1, [2.9, 0, 0.3], -PI / 2, t, { style: 'rich', off: 200, k: 1.02, sad: 0.2 }); a.kind = 'vm'; a.hat = 'cap'; a.hatCol = [30, 26, 40];
  const b = ppl(3, [3.7, 0, 0.7], -PI / 2 - 0.15, t, { style: 'rich', off: 210, k: 0.98, sad: 0.3 });
  const off = ss(19.4, 19.8, t) * (1 - ss(21.4, 21.8, t)); a.prop = 'purse'; a.hR = [0.15, 0.98, lerp(0.1, 0.52, off)]; a.expr.mopen = talk(t, 19.46, 20.2, 0.3); a.expr.look = [-0.6, 0];
  return [a, b];
}
function kids(t) {
  const out = []; const xs = [-7.1, -6.4, -5.7, -5.1];
  for (let i = 0; i < 4; i++) {
    const S = ppl(i + 2, [xs[i], 0, 0.1 + 0.55 * (i % 2)], -PI / 2 - 0.1 * (i % 2), t, { style: 'plain', off: 100, k: 0.56 + 0.04 * i, sad: 0, tilt: 0 }); S.hat = i % 2 ? 'cap' : undefined; S.hatCol = [120, 90, 60];
    S.expr = { look: [-0.7, 0], smile: ss(22.2, 22.6, t) * 0.8 }; S.hy = 0;
    const pt = ss(22.3 + 0.12 * i, 22.7 + 0.12 * i, t); S.hR = [0.2, lerp(0.84, 1.08, pt), lerp(0.1, 0.65, pt)];
    const sh = talk(t, 23.1, 25.8, 0.7); S.expr.mopen = sh * (0.7 + 0.3 * Math.sin(i * 3)); S.expr.smile = 0.9 * ss(24.5, 24.9, t); S.tilt = 0.1 * Math.sin(t * 7 + i) * (t > 24.5 ? 1 : 0);
    S.m = 0; if (t > 24.9) { S.pos = [xs[i], 0.04 * Math.abs(Math.sin(t * 9 + i)), S.pos[2]]; }
    out.push(S);
  }
  [[-4.2, 0.3, 0], [-3.4, 0.6, 1]].forEach(([x, z, j]) => out.push(ppl(j + 8, [x, 0, z], -PI / 2, t, { style: 'mourn', off: 120, sad: 0.5, tilt: 0.02 })));
  return out;
}
// ------------------------------------------------------------ final crowd (75.4 -> end): everyone comes through the gate
const FIN = []; for (let i = 0; i < 28; i++) { const row = i % 3; FIN.push([-0.4 + (Math.floor(i / 3)) * 0.92 + 0.35 * hsh(i * 3.3) - 0.2 * row, [0.3, 1.15, 2.0][row] + 0.25 * hsh(i * 2.1)]); }
function finalCrowd(t, upTo) {
  const out = []; const gate = [-7.0, 0.2];
  for (let i = 0; i < Math.min(upTo, FIN.length); i++) {
    const tg = FIN[i], pre = i < 12; const spd = 1.55 + 0.3 * hsh(i); const sx = pre ? tg[0] : -8.5 - (i - 12) * 1.15, sz = pre ? tg[1] : 0.3 + 1.6 * hsh(i * 7);
    const dist = Math.hypot(tg[0] - sx, tg[1] - sz), t0 = pre ? 0 : 75.2, u = pre ? 1 : clamp((t - t0) * spd / dist, 0, 1);
    const px = lerp(sx, tg[0], u), pz = lerp(sz, tg[1], u), moving = u > 0 && u < 1, ph = (t - t0) * spd / 0.75 * PI + i;
    const face = moving ? Math.atan2(tg[0] - sx, tg[1] - sz) : Math.atan2(PIT[0] + 0.6 - px, PIT[1] - pz);
    const S = ppl(i, [px, 0, pz], face, t, { style: 'plain', off: 300, sad: 0.15, tilt: 0.03 }); S.m = moving ? 1 : 0; S.ph = ph; if (moving) { S.hR = null; S.hL = null; } if (i % 7 === 3) { S.k *= 0.6; }
    out.push(S);
  }
  return out;
}
function sonFinal(t) {
  const S = base([1.2, 0, -0.35], PI / 2, { kind: 'so', k: 1.0, spade: 1 }); Object.assign(S, SPADE_CARRY);
  const w = ss(75.6, 77.4, t); const walkp = walk(t, [[75.4, -3.2, 0.35], [77.3, 0.9, -0.2]], PI / 2, 0, 0.9); S.pos = walkp.pos; S.m = walkp.m; S.ph = walkp.ph; S.phi = walkp.m ? PI / 2 : PI / 2;
  S.expr = { sad: 0.15, look: [0.7, -0.4] }; S.vis = t >= 75.4 ? 1 : 0;
  if (t >= 77.9) { const d = digPose(t, 78.0); S.pos = [1.0, 0, -0.2]; S.bend = d.bend * ss(77.9, 78.2, t); S.hR = d.hR; S.hL = d.hL; S.expr = { look: [0.8, -0.5], sad: 0.1 }; }
  return S;
}
// ------------------------------------------------------------ goat
function goat(t) { const bite = Math.max(0, Math.sin(t * 2.3)); return { pos: [HUT_X + 3.6, 0, -1.15], phi: -PI / 2 + 0.25, k: 0.62, goat: 1, head: lerp(0.95, 0.2, ss(12.6, 13.0, t)) * (0.85 + 0.15 * bite), mouth: 0.4 * bite, wag: 1, thin: 0, seed: 9, t, vis: 1, eyes: 1, m: 0, sit: 0, lie: 0, tailUp: 0.18 }; }
// ------------------------------------------------------------ interior (world H)
function oseiLie(t) {
  const S = base([100.15, 0.5, -2.3], PI / 2, { kind: 'os', lie: 1 }); S.expr = { closed: 1, sad: 0 }; S.tilt = 0; S.hR = [0.1, 0.86, 0.2]; S.hL = [-0.1, 0.86, 0.2]; S.vis = t >= 42.0 && t < 56.6 ? 1 : 0; return S;
}
function oseiCarve(t) {
  const S = base([101.5, 0, -2.55], PI - 0.75, { kind: 'os' }); S.vis = t >= 63.6 && t < 68.9 ? 1 : 0; const sc = Math.sin(t * 6.5);
  S.hR = [0.26 + 0.03 * sc, 1.42 + 0.05 * Math.sin(t * 3.1), 0.56]; S.hL = [-0.2, 1.1, 0.3]; S.prop = 'knife'; S.expr = { look: [0.3, 0.1] }; S.tilt = 0.03; S.hy = 0.1; S.k = 1; return S;
}
function sonIn(t) {
  const w = ss(68.9, 70.0, t) * (1 - 0), x = lerp(99.4, 100.5, ss(71.4, 74.0, t));
  const S = base([x, 0, 0.1], 1.3, { kind: 'so', k: 1.0 }); S.vis = t >= 68.9 && t < 75.5 ? 1 : 0;
  S.expr = { sad: 0.2, look: [0.7, 0.2] }; S.hR = [0.3, 0.84, 0.1]; S.hL = [-0.3, 0.84, 0.1];
  const wd = ss(74.7, 75.0, t); S.expr = { look: [0.7, 0.2], wide: wd, sad: 0.1 * (1 - wd), mopen: 0.35 * wd }; S.tilt = -0.05 * wd; S.hy = 0;
  if (t > 69.5) { S.hR = [0.2, 1.0, 0.45]; }
  return S;
}
const VIL_T = [[98.0, 0.9, PI, 0], [98.9, 0.0, PI - 0.3, 1], [101.6, 0.7, PI + 0.3, 2], [102.3, -0.5, PI + 0.2, 3], [97.7, -0.4, PI - 0.1, 4], [101.9, 1.2, -PI / 2, 5]];
function villagersIn(t) {
  const out = [];
  VIL_T.forEach(([tx, tz, phi, i], j) => {
    const t0 = 44.3 + 0.42 * j, pts = [[t0, 94.8, -0.7], [t0 + 1.5, 98.0, -0.7], [t0 + 2.9, tx, tz]];
    const w = walk(t, pts, 'move', 0, 0.9); const S = ppl(i + 20, w.pos, w.m ? w.phi : phi, t, { style: 'mourn', off: 400, sad: 0.2, tilt: 0.04 }); S.m = w.m; S.ph = w.ph; if (w.m) { S.hR = null; S.hL = null; }
    S.vis = t >= t0 - 0.05 && t < 63.6 ? 1 : 0; if (!w.m && t >= pts[2][0]) { const l = ss(pts[2][0], pts[2][0] + 1.0, t); S.phi = angL(wrapA(w.phi), phi, l); }
    out.push(S);
  });
  return out;
}
