// THE 3 AM CALL — story, cast, timelines, camera, render.
'use strict';
const WORDS = []; (window.TIMING ? window.TIMING.beats : []).forEach(b => b.words.forEach(w => WORDS.push({ n: w.w.toLowerCase().replace(/[^a-z0-9'-]/g, ''), s: w.s, e: w.e })));
const DUR = window.TIMING ? window.TIMING.duration + 0.4 : 85;
const A = 'Anton, Impact, sans-serif';
// ---------- cast ----------
const REST_A = [0.27, 0.86, 0.05], REST_B = [-0.27, 0.86, 0.05], EAR = [0.2, 1.52, 0.02];
const CAST = {
  mara: { sex: 'f', skin: [198, 140, 104], hair: [44, 28, 26], hairStyle: 'pony', top: [52, 74, 128], topStyle: 'uniform', bottom: [38, 42, 58], bottomStyle: 'pants', shoes: [28, 28, 36], lanyard: [240, 200, 70], badge: [240, 200, 70], cuff: [40, 58, 100], iris: [70, 44, 30] },
  lily: { sex: 'k', skin: [206, 150, 114], hair: [34, 22, 20], hairStyle: 'pigtails', tie: [255, 220, 80], top: [246, 152, 192], topStyle: 'pj', pattern: 'stars', bottom: [246, 152, 192], bottomStyle: 'pants', shoes: [250, 226, 236], iris: [60, 36, 26] },
  nina: { sex: 'f', skin: [118, 78, 54], hair: [24, 18, 20], hairStyle: 'afro', top: [40, 140, 146], topStyle: 'hoodie', bottom: [62, 88, 132], bottomStyle: 'jeans', shoes: [244, 244, 246], iris: [40, 24, 18] },
  para1: { sex: 'm', skin: [228, 182, 148], hair: [66, 48, 38], hairStyle: 'buzz', top: [24, 96, 92], topStyle: 'uniform', stripe: [250, 214, 60], bottom: [30, 40, 52], bottomStyle: 'pants', shoes: [24, 24, 28], build: 1.06, iris: [60, 90, 120] },
  para2: { sex: 'f', skin: [238, 198, 170], hair: [170, 96, 52], hairStyle: 'pony', top: [24, 96, 92], topStyle: 'uniform', stripe: [250, 214, 60], bottom: [30, 40, 52], bottomStyle: 'pants', shoes: [24, 24, 28], iris: [60, 110, 80] },
  dev: { sex: 'm', skin: [184, 130, 94], hair: [30, 24, 22], hairStyle: 'short', glasses: true, beard: true, top: [214, 122, 62], topStyle: 'tee', bottom: [60, 66, 92], bottomStyle: 'jeans', shoes: [40, 40, 48], iris: [50, 30, 22] },
};
// ---------- tracks ----------
function lerpV(a, b, u) { if (Array.isArray(a) && Array.isArray(b)) return a.map((x, j) => lerp(x, b[j], u)); if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, u); if (a && b && typeof a === 'object' && typeof b === 'object') { const o = {}; for (const k in a) o[k] = lerpV(a[k], b[k], u); for (const k in b) if (!(k in o)) o[k] = b[k]; return o; } return a; }
function track(keys, t) { let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++; const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]; const u = a === b ? 0 : sstep(a[0], b[0], t); const out = {}; for (const k in a[1]) out[k] = lerpV(a[1][k], b[1][k] === undefined ? a[1][k] : b[1][k], u); return out; }
const inW = (t, W) => W.some(w => t >= w[0] && t < w[1]);
const talk = (t, W) => inW(t, W) ? 0.18 + 0.7 * Math.abs(Math.sin(t * 13.7)) * (0.55 + 0.45 * Math.sin(t * 5.3)) : 0;
const MARA_EX = [[0, { smile: 0.1, brow: 0.1, eye: 1 }], [6.4, { smile: 0, brow: 0.4, eye: 1 }], [8, { smile: -0.1, brow: 0.7, eye: 1.15 }], [9.7, { smile: -0.25, brow: 1, eye: 1.4 }], [12, { smile: -0.15, brow: 0.5, eye: 1 }], [16, { smile: -0.2, brow: 0.6, eye: 1 }], [21.3, { smile: 0, brow: 0.7, eye: 1.05 }], [25, { smile: -0.3, brow: 1, eye: 1.4 }], [27.5, { smile: -0.1, brow: 0.8, eye: 1.1 }], [31.3, { smile: 0, brow: 0.2, eye: 1 }], [35, { smile: 0.12, brow: 0, eye: 1 }], [40.6, { smile: 0.12, brow: 0.1, eye: 1.05 }], [41.2, { smile: 0.38, brow: 0.2, eye: 1.1 }], [42.4, { smile: 0.1, brow: 0, eye: 1 }], [58.4, { smile: 0.1, brow: 0.2, eye: 1 }], [59.2, { smile: 0.3, brow: 0.2, eye: 1.05 }], [77.6, { smile: 0.4, brow: 0.3, eye: 1 }], [78.4, { smile: 0.45, brow: 0.1, eye: 1 }], [84, { smile: 0.45, brow: 0.1, eye: 1 }]];
const MARA_TALK = [[36.1, 37.7], [38.4, 39.4], [46.3, 47.6], [50.6, 51.4], [53.0, 53.8], [53.9, 54.9], [55.5, 58.3], [58.5, 59.3], [78.5, 79.6]];
const LILY_TALK = [[22.8, 23.3], [23.6, 24.6], [40.8, 41.6], [66.1, 67.7]];
function kbd(t, side) { const s = Math.sin(t * 13 + side * 2.4); return Math.max(0, s) * 0.03; }
function maraP(t) {
  const frozen = t > 25 && t < 26.3, ex = track(MARA_EX, t); ex.mouth = talk(t, MARA_TALK);
  let hA = [0.15, 0.8 - kbd(t, 0), 0.42], hB = [-0.15, 0.8 - kbd(t, 1), 0.42];
  if (frozen) { hA = [0.16, 0.98, 0.34]; hB = [-0.16, 0.98, 0.34]; } else if (t > 21 && t < 25) { hA = [0.15, 0.8, 0.42]; hB = [-0.15, 0.8, 0.42]; }
  if (t > 76 && t < 78.4) { hA = [0.2, 0.9, 0.3]; }
  return { id: 'mara', o: CAST.mara, sex: 'f', pos: [0, 0, -2.4], phi: 0.1 * Math.sin(t * 0.35) + (t > 35 && t < 42 ? 0.06 : 0), sit: 1, seatH: 0.47, headset: true, hA, hB, ex, lean: frozen ? -0.08 : 0.05, headFwd: 0.0, look: 0.05 * Math.sin(t * 0.5) };
}
function devP(t) { return { id: 'dev', o: CAST.dev, sex: 'm', pos: [-4.6, 0, -2.5], phi: 0.45, sit: 1, seatH: 0.47, headset: true, hA: [0.15, 0.8 - kbd(t, 3), 0.42], hB: [-0.15, 0.8 - kbd(t, 4), 0.42], ex: { smile: 0.05, brow: 0.2, mouth: talk(t, [[12, 13.2], [30, 31], [44, 45], [60, 61.5], [70, 71]]) }, lean: 0.05 }; }
const LILY_K = [
  [20, { pos: [0.3, 0, 0.9], phi: -0.35, sit: 0, lean: 0, hA: EAR, hB: REST_B, ex: { smile: -0.25, brow: 0.8, eye: 1.2 } }], [23.2, { pos: [0.3, 0, 0.9], phi: -0.35, sit: 0, lean: 0, hA: EAR, hB: REST_B, ex: { smile: -0.3, brow: 0.9, eye: 1.25 } }],
  [24.6, { pos: [0.3, 0, 0.9], phi: -0.35, sit: 0, lean: 0, hA: EAR, hB: REST_B, ex: { smile: -0.3, brow: 0.9, eye: 1.25 } }], [35.6, { pos: [0.3, 0, 0.9], phi: -0.35, sit: 0, lean: 0, hA: EAR, hB: REST_B, ex: { smile: -0.1, brow: 0.6, eye: 1.1 } }],
  [37.0, { pos: [-0.6, 0, -0.15], phi: 0.1, sit: 1, seatH: 0.1, lean: 1.1, headFwd: 0.12, hA: [0.2, 0.3, 0.33], hB: [-0.2, 0.3, 0.33], ex: { smile: 0, brow: 0.7, eye: 1 } }], [40.4, { pos: [-0.6, 0, -0.15], phi: 0.1, sit: 1, seatH: 0.1, lean: 1.1, headFwd: 0.12, hA: [0.2, 0.3, 0.33], hB: [-0.2, 0.3, 0.33], ex: { smile: 0, brow: 0.6, eye: 1 } }],
  [41.2, { pos: [-0.5, 0, -0.5], phi: 0.2, sit: 0, lean: 0, hA: EAR, hB: REST_B, ex: { smile: 0.3, brow: 0.3, eye: 1.1 } }], [48.9, { pos: [-0.5, 0, -0.5], phi: 0.2, sit: 0, lean: 0, hA: EAR, hB: REST_B, ex: { smile: 0.05, brow: 0.4, eye: 1 } }],
  [50.4, { pos: [4.0, 0, -2.3], phi: 0.3, sit: 0, lean: 0, hA: EAR, hB: [-0.2, 1.0, 0.4], ex: { smile: 0.05, brow: 0.4, eye: 1 }, prop: 0 }], [51.7, { pos: [4.0, 0, -2.3], phi: 0.3, sit: 0, lean: 0, hA: EAR, hB: [-0.1, 0.85, 0.3], ex: { smile: 0.1, brow: 0.3, eye: 1 }, prop: 1 }],
  [53.0, { pos: [-0.5, 0, -0.55], phi: 0.2, sit: 1, seatH: 0.1, lean: 0.5, hA: [0.12, 0.45, 0.45], hB: [-0.12, 0.6, 0.4], ex: { smile: 0, brow: 0.5, eye: 1 }, prop: 1 }], [56, { pos: [-0.5, 0, -0.55], phi: 0.2, sit: 1, seatH: 0.1, lean: 0.35, hA: [0.2, 0.3, 0.38], hB: [-0.15, 0.4, 0.4], ex: { smile: 0.05, brow: 0.5, eye: 1 }, prop: 0 }], [60, { pos: [-0.5, 0, -0.55], phi: 0.2, sit: 1, seatH: 0.1, lean: 0.35, hA: [0.2, 0.3, 0.38], hB: [-0.15, 0.4, 0.4], ex: { smile: 0.1, brow: 0.4, eye: 1 }, prop: 0 }]];
function lilyHome(t) { const s = track(LILY_K, t); const mv = Math.hypot(...[0, 2].map(i => track(LILY_K, t + 0.05).pos[i] - track(LILY_K, t - 0.05).pos[i])) / 0.1; const o = Object.assign({ id: 'lily', o: CAST.lily, sex: 'k', k: 0.68, hA: EAR }, s); o.m = clamp(mv / 1.1, 0, 1); o.ph = t * 9; o.ex = Object.assign({}, s.ex, { mouth: talk(t, LILY_TALK) }); return o; }
function ninaHome(t) { return { id: 'nina', o: CAST.nina, sex: 'f', pos: [-1.9, 0, 0.25], phi: Math.PI / 2, lie: 1, hA: [0.25, 0.8, 0.04], hB: [-0.25, 0.8, 0.04], ex: { smile: -0.05, brow: 0, eye: t > 59 ? 0.35 : 0.04, mouth: 0 } }; }
const rise = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
// street characters
function streetChars(t) {
  const out = []; const ease = u => u * u * (3 - 2 * u);
  if (t >= 63.3 && t < 68) out.push({ id: 'lily', o: CAST.lily, sex: 'k', k: 0.68, pos: [6.55, 0.18, -6.1], phi: 0.15, hA: [0.25, 0.7, 0.1], hB: [-0.25, 0.86, 0.05], ex: { smile: -0.15, brow: 0.7, eye: 1.2, mouth: talk(t, LILY_TALK) } });
  const wk = (id, o, p0, p1, ta, tb, ph0, ph1, ex) => { if (t < ta) return; const u = ease(clamp((t - ta) / (tb - ta), 0, 1)), mv = u > 0 && u < 1 ? 1 : 0; out.push({ id, o, sex: o.sex, pos: [lerp(p0[0], p1[0], u), 0, lerp(p0[2], p1[2], u)], phi: lerp(ph0, ph1, u), m: mv, ph: t * 8.5 + (id === 'para2' ? 1.3 : 0), hA: REST_A, hB: REST_B, ex: ex || { smile: 0, brow: 0.6, eye: 1.05 } }); };
  if (t < 68) { wk('para1', CAST.para1, [-1.5, 0, 0.6], [5.3, 0, -5.4], 61.9, 64.6, 1.05, 0.3); wk('para2', CAST.para2, [-2.2, 0, 1.0], [4.5, 0, -5.0], 62.1, 64.9, 1.05, 0.35); }
  else if (t < 70.2) {
    out.push({ id: 'nina', o: CAST.nina, sex: 'f', pos: [-6.9, 0, 2.1], phi: -0.15, sit: 1, seatH: 0.5, hA: [0.2, 0.55, 0.3], hB: [-0.2, 0.55, 0.3], ex: { smile: 0.12, brow: 0.5, eye: 0.95 }, lean: 0.06 });
    out.push({ id: 'lily', o: CAST.lily, sex: 'k', k: 0.68, pos: [-5.9, 0, 2.5], phi: -0.9, hA: [0.27, 0.86, 0.1], hB: [-0.15, 0.7, 0.3], ex: { smile: 0.4, brow: 0.1, eye: 1 } });
    out.push({ id: 'para1', o: CAST.para1, sex: 'm', pos: [-5.5, 0, 1.0], phi: -0.6, hA: REST_A, hB: REST_B, ex: { smile: 0.2, brow: 0.1 } });
  }
  return out;
}
function dawnChars(t) {
  const out = []; const ease = u => u * u * (3 - 2 * u);
  const u = ease(clamp((t - 72.4) / 1.5, 0, 1)), ru = t < 72.3 ? -1 : u;
  const mv = t > 72.4 && t < 73.9 ? 1 : 0;
  const lilyP = t < 72.4 ? [6.3, 0.18, -6.0] : [lerp(6.3, 6.0, u), 0.18, lerp(-6.0, -6.1, u)];
  out.push({ id: 'lily', o: CAST.lily, sex: 'k', k: 0.68, pos: lilyP, phi: t < 72.8 ? 0.4 : -0.75, hA: t < 72.9 ? REST_A : [0.18, 1.0, 0.25], hB: t < 72.9 ? REST_B : [-0.18, 1.0, 0.25], ex: { smile: t > 72.5 ? 0.5 : 0.1, brow: 0.2 } });
  if (t >= 72.3) {
    const sit = t > 73.6; const hug = t > 73.5;
    const pos = hug ? [5.5, 0, -5.8] : [lerp(0.8, 5.5, u), 0, lerp(2.2, -5.8, u)];
    out.push({ id: 'mara', o: CAST.mara, sex: 'f', pos, phi: hug ? 0.75 : lerp(0.9, 0.5, u), m: mv, ph: t * 9, lean: hug ? 0.6 : 0.1, hA: hug ? [0.2, 1.0, 0.38] : REST_A, hB: hug ? [-0.2, 1.0, 0.38] : REST_B, ex: { smile: hug ? 0.35 : 0.1, brow: hug ? 0.4 : 0.6, eye: 1 }, mara: 1, headset: false });
  }
  return out;
}
// ---------- camera: [tx,ty,tz,yaw,distance,height,focal]; 'h' = zero-velocity key ----------
const SH = [];
const G = (a, sc, kf, o) => SH.push(Object.assign({ a, sc, kf }, o || {}));
const DW = (t0, t1, p, d) => { d = d || [0, 0, 0, 0, 0, 0, 0]; return [[t0, p.slice(), 'h'], [(t0 + t1) / 2, p.map((v, i) => v + d[i] * 0.5)], [t1, p.map((v, i) => v + d[i]), 'h']]; };
const MH = [0, 1.2, -2.4];   // Mara head
G(0.0, 'center', [[0.0, [0, 1.9, -3.6, 16, 11, 4.2, 1250]], ...DW(1.6, 3.4, [0, 1.45, -3.0, 8, 4.8, 1.9, 1650], [0, 0, 0, -2, -0.5, 0, 60]), ...DW(3.9, 5.0, [0, 1.25, -2.4, 12, 2.0, 1.5, 2100], [0, 0, 0, -3, -0.1, 0, 40]), ...DW(5.1, 6.3, [-2.4, 2.6, -5.9, 8, 4.0, 2.3, 1800], [0, 0, 0, -3, -0.2, 0, 40]),
  ...DW(6.5, 8.0, [0, 1.2, -2.4, -9, 1.6, 1.4, 2300], [0, 0.0, 0, 3, -0.1, 0, 80]), ...DW(8.1, 9.4, [-1.0, 2.4, -5.9, 6, 4.4, 2.3, 1850], [0.2, 0, 0, -3, -0.2, 0, 40]), ...DW(9.6, 10.6, [0, 1.2, -2.4, 3, 1.2, 1.35, 2600], [0, 0, 0, -2, 0, 0, 120])]);
G(10.7, 'center', [[10.7, [0, 1.2, -2.4, -12, 3.6, 1.8, 1700]], ...DW(11.0, 12.1, [0, 1.2, -2.4, -14, 3.4, 1.8, 1750], [0, 0, 0, 3, -0.2, 0, 40]), ...DW(12.5, 14.7, [-0.5, 1.2, -2.8, 20, 7.0, 2.8, 1400], [0.8, 0, 0, -8, -0.6, 0, 60]), ...DW(15.3, 16.9, [0.62, 0.8, -1.75, 14, 1.7, 1.5, 2100], [0, 0, 0, 3, -0.1, 0, 60]), ...DW(17.5, 19.6, [-0.7, 0.9, -1.72, -12, 1.6, 1.4, 2300], [0.0, 0, 0, 3, -0.1, 0, 60])]);
G(20.0, 'home', [[20.0, [-0.5, 1.6, 0.3, 14, 8.5, 3.2, 1350]], ...DW(20.4, 21.2, [-0.6, 0.8, 0.3, 10, 6.4, 2.2, 1500], [0.2, 0, 0, -2, -0.2, 0, 60])]);
G(21.3, 'center', [[21.3, [0, 1.2, -2.4, 10, 2.2, 1.5, 2000]], ...DW(21.6, 22.6, [0, 1.2, -2.4, 8, 1.9, 1.45, 2200], [0, 0, 0, -2, -0.1, 0, 40])]);
G(22.7, 'home', [[22.7, [0.3, 1.12, 0.9, 16, 3.0, 1.3, 1900]], ...DW(22.8, 23.5, [0.3, 1.1, 0.9, 12, 1.9, 1.2, 2300], [0, 0, 0, -3, -0.1, 0, 60]), ...DW(23.9, 25.0, [-1.0, 0.45, 0.3, 14, 3.5, 1.7, 1900], [0.3, 0, 0, -2, -0.2, 0, 60])]);
G(25.0, 'center', [...DW(25.0, 26.2, [0, 1.15, -2.4, 6, 1.7, 1.5, 2300], [0, 0, 0, -2, 0, 0, 60]), [26.4, [0.1, 0.85, -2.1, 10, 1.7, 1.3, 2200]], ...DW(26.5, 27.2, [0.1, 0.85, -2.1, 10, 1.7, 1.3, 2200], [0, 0, 0.0, -3, -0.1, 0, 40])]);
G(27.3, 'home', [[27.3, [-1.0, 0.5, 0.3, 24, 7.5, 2.6, 1500]], ...DW(27.5, 28.9, [-1.0, 0.45, 0.3, 24, 4.4, 1.9, 1700], [0.2, 0, 0, -4, -0.3, 0, 60])]);
G(29.0, 'center', [[29.0, [0, 2.6, -5.8, 0, 6.4, 2.6, 1500]], ...DW(29.2, 31.2, [0.2, 2.5, -5.9, 4, 4.8, 2.4, 1650], [0.2, 0, 0, -3, 0.2, 0, 60])]);
G(31.3, 'center', [[31.3, [0, 1.2, -2.4, 8, 3.2, 1.7, 1750]], ...DW(31.5, 34.7, [0, 1.2, -2.4, -10, 2.2, 1.5, 2000], [0, 0, 0, 6, -0.3, 0, 100]), ...DW(35.0, 35.9, [0, 1.2, -2.4, 4, 1.4, 1.4, 2400], [0, 0, 0, -2, 0, 0, 60])]);
G(36.0, 'home', [[36.0, [-0.5, 0.5, 0.0, 18, 6, 2.2, 1500]], ...DW(36.2, 38.2, [-0.5, 0.42, 0.1, 14, 3.4, 1.7, 1850], [0, 0, 0, -4, -0.3, 0, 60])]);
G(38.3, 'center', [...DW(38.3, 39.4, [0, 1.2, -2.4, 6, 1.5, 1.4, 2400], [0, 0, 0, -2, 0, 0, 60])]);
G(39.5, 'home', [[39.5, [-0.5, 0.45, 0.2, 12, 3.4, 1.7, 1850]], ...DW(39.7, 40.8, [-0.5, 0.36, 0.2, 8, 2.4, 1.2, 2200], [0, 0, 0, -2, 0, 0, 50])]);
G(40.8, 'center', [...DW(40.8, 42.0, [0, 1.2, -2.4, -6, 1.5, 1.4, 2400], [0, 0, 0, 3, 0, 0, 60])]);
G(42.1, 'center', [[42.1, [0.15, 0.82, -2.0, 10, 1.9, 1.5, 2200]], ...DW(42.3, 43.8, [0.15, 0.85, -2.0, 10, 1.7, 1.4, 2300], [0, 0, 0, 0, 0, 0, 0]), ...DW(44.1, 45.0, [0.0, 2.55, -5.9, 0, 4.8, 2.4, 1650], [0.5, 0, 0, 0, 0, 0, 40]), ...DW(45.2, 46.1, [1.5, 2.9, -5.9, 0, 3.4, 2.5, 2400], [0.2, 0, 0, 0, 0, 0, 40]), ...DW(46.3, 48.4, [0, 1.2, -2.4, 12, 2.1, 1.5, 2100], [0, 0, 0, -6, -0.2, 0, 60])]);
G(48.6, 'home', [[48.6, [3.0, 1.0, -1.0, -14, 9, 2.8, 1350]], ...DW(49.0, 50.2, [-0.9, 0.35, 0.3, 14, 3.8, 1.8, 1750], [0, 0, 0, -3, -0.2, 0, 60]), ...DW(50.8, 51.7, [4.0, 1.1, -2.4, -4, 3.2, 1.6, 2000], [0, 0, 0, 2, -0.2, 0, 40]), ...DW(51.9, 52.9, [3.6, 1.0, -2.0, 4, 2.6, 1.5, 2200], [-0.4, 0, 0.1, 2, -0.1, 0, 40]), ...DW(53.1, 55.2, [-0.5, 0.5, -0.1, 14, 3.4, 1.5, 2000], [-0.1, 0, 0, -4, -0.2, 0, 60])]);
G(55.4, 'center', [[55.4, [0, 1.2, -2.4, -8, 2.4, 1.5, 2000]], ...DW(55.6, 58.3, [0, 1.2, -2.4, -6, 1.7, 1.45, 2300], [0, 0, 0, 6, -0.2, 0, 100]), ...DW(58.5, 59.8, [0, 1.2, -2.4, 4, 1.3, 1.4, 2500], [0, 0, 0, -2, 0, 0, 50])]);
G(59.9, 'street', [[59.9, [0.5, 1.6, -3, 14, 14, 3.6, 1250]], ...DW(60.2, 61.2, [0.0, 1.7, -3, 12, 13, 3.4, 1300], [0.6, 0, 0, -3, -1, 0, 40]), ...DW(61.4, 62.3, [-3.5, 1.2, 1.9, 18, 9, 2.4, 1650], [0.4, 0, 0, -2, -0.2, 0, 40]), ...DW(62.4, 63.1, [4.9, 1.7, -7.0, 4, 6.4, 2.0, 1900], [0.1, 0, 0, 0, 0, 0, 30]), ...DW(63.3, 65.7, [6.3, 1.3, -6.6, 8, 5.0, 1.6, 1950], [0.1, 0, 0, -6, -0.4, 0, 60]), ...DW(65.9, 67.8, [6.55, 1.3, -6.1, 3, 1.8, 1.4, 2300], [0, 0, 0, -2, -0.1, 0, 60])]);
G(67.95, 'street2', [[67.95, [-6.6, 1.0, 2.0, 18, 6.0, 2.0, 1500]], ...DW(68.2, 69.2, [-6.8, 1.0, 2.1, 10, 3.2, 1.5, 1950], [0, 0, 0, -3, -0.2, 0, 60]), ...DW(69.3, 70.0, [-3.0, 1.0, 1.9, 12, 9, 2.4, 1450], [3, 0, 0, -3, 0, 0, 40])]);
G(70.15, 'streetD', [[70.15, [1.0, 2.2, -5, 18, 17, 6.5, 1250]], ...DW(70.4, 71.1, [0.5, 1.5, -2.5, 14, 15, 5, 1300], [0.4, 0, 0, -3, -0.6, 0, 30]), ...DW(71.3, 72.3, [-1.0, 1.0, 2.2, 28, 8.5, 2.0, 1600], [1.0, 0, 0, -6, -0.3, 0, 40]), ...DW(72.5, 73.5, [4.0, 1.2, -4.6, -4, 6.8, 1.9, 1750], [0.8, 0, -0.5, -3, -0.3, 0, 60]), ...DW(73.7, 75.4, [5.8, 1.2, -5.8, -12, 3.8, 1.5, 2050], [0, 0, 0, 5, -0.2, 0, 60]), ...DW(75.8, 77.8, [5.5, 1.3, -5.8, 8, 2.1, 1.5, 2400], [0, 0, 0, -4, -0.1, 0, 60])]);
G(78.3, 'centerD', [[78.3, [0, 1.2, -2.4, 12, 3.4, 1.8, 1750]], ...DW(78.5, 80.0, [0, 1.2, -2.4, 10, 2.1, 1.5, 2100], [0, 0, 0, -6, -0.3, 0, 80])]);
G(80.1, 'streetD', [[80.1, [3.0, 3.2, -6.5, 10, 10, 3.4, 1400]], ...DW(80.3, 81.6, [3.5, 2.4, -6.8, 10, 9, 3.0, 1450], [0.3, 0, 0, -3, 0, 0, 40]), [82.6, [3.0, 4.0, -8, 6, 26, 15, 1150]], [84.8, [3.0, 4.2, -8, 6, 27, 16, 1130], 'h']]);
SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; s.dur = i === 0 ? 0 : 0.55; let prev = null; s.kf.forEach(k => { if (prev !== null) k[1][3] = prev + ((k[1][3] - prev + 540) % 360) - 180; prev = k[1][3]; }); });
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
let FORCE = null;
function splineCam(s, t) {
  const K = s.kf; t = clamp(t, K[0][0], K[K.length - 1][0]); let i = 0; while (i + 2 < K.length && t >= K[i + 1][0]) i++;
  const tan = (j, c) => { if (K[j][2] === 'h') return 0; const a = K[Math.max(0, j - 1)], b = K[Math.min(K.length - 1, j + 1)], dt = b[0] - a[0]; return dt > 0 ? (b[1][c] - a[1][c]) / dt * 0.9 : 0; };
  const a = K[i], b = K[i + 1], dt = b[0] - a[0], u = (t - a[0]) / dt, u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  return a[1].map((v, c) => h00 * v + h10 * dt * tan(i, c) + h01 * b[1][c] + h11 * dt * tan(i + 1, c));
}
function directCamera(t) {
  const i = FORCE === null ? shotIndex(t) : FORCE; const N = 7, R = 0.12; const acc = [0, 0, 0, 0, 0, 0, 0]; const yawRef = splineCam(SH[i], t)[3];
  for (let q = 0; q < N; q++) { const tt = t + (q / (N - 1) * 2 - 1) * R; const st = splineCam(SH[i], tt); acc[0] += st[0]; acc[1] += st[1]; acc[2] += st[2]; acc[3] += angd(yawRef, st[3]); acc[4] += st[4]; acc[5] += st[5]; acc[6] += st[6]; }
  const st = acc.map(v => v / N); st[3] += yawRef; if (window.DBG && window.DBG.cam) window.DBG.cam.forEach((v, j) => { st[j] = v; });
  setCamFrom(st[0], st[1], st[2], st[3], st[4], st[5], st[6], 0, t); return i;
}
// ---------- world assembly ----------
function shadowAt(x, y, z, r, a) { const p = []; for (let i = 0; i < 16; i++) p.push([x + r * Math.cos(i / 16 * TAU), y + 0.012, z + r * 0.55 * Math.sin(i / 16 * TAU)]); glowQ(p, [10, 10, 24], a); }
function drawProps(P, res, t) {
  if (!res) return; const hs = [proj(res.hand[0]), proj(res.hand[1])]; const k = P.k || 1, sc = hs[0] ? CAM.F / hs[0][2] * k : 0;
  if (P.phoneEar && hs[0]) { const h = hs[0]; ctx.save(); ctx.translate(h[0], h[1] - sc * 0.03); ctx.rotate(0.12); ctx.fillStyle = rgb([24, 26, 34]); ctx.beginPath(); ctx.roundRect(-sc * 0.035, -sc * 0.09, sc * 0.07, sc * 0.18, sc * 0.015); ctx.fill(); ctx.fillStyle = rgb([90, 160, 255]); ctx.fillRect(-sc * 0.028, -sc * 0.075, sc * 0.056, sc * 0.1); ctx.restore(); }
  if (P.prop === 1 && hs[1]) { const h = hs[1]; ctx.save(); ctx.translate(h[0], h[1] - sc * 0.04); ctx.fillStyle = rgb([210, 40, 60]); ctx.beginPath(); ctx.roundRect(-sc * 0.05, -sc * 0.1, sc * 0.1, sc * 0.2, sc * 0.012); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-sc * 0.05, -sc * 0.04, sc * 0.1, sc * 0.05); ctx.fillStyle = rgb([210, 40, 60]); ctx.beginPath(); ctx.moveTo(-sc * 0.05, -sc * 0.1); ctx.lineTo(0, -sc * 0.15); ctx.lineTo(sc * 0.05, -sc * 0.1); ctx.fill(); ctx.restore(); }
}
function charItem(P, t) {
  P.m = P.m || 0; P.ph = P.ph || 0; P.t = t; P.tone = TONE.map(v => v); P.phi = P.phi || 0; P.pos = P.pos.slice(); P.sex = P.o.sex;
  if (P.lie) P.pos[1] = 0.04; const dd = P.lie ? distTo([P.pos[0] + 0.85, 0.3, P.pos[2]]) - 0.1 : distTo([P.pos[0], P.pos[1] + 0.9, P.pos[2]]) - 0.1;
  return { d: dd + (P.sit ? 0.0 : 0), f: () => { if (!P.lie) shadowAt(P.pos[0], P.pos[1], P.pos[2], 0.42 * (P.k || 1) + 0.08, 0.3); else shadowAt(P.pos[0] + 0.85, 0, P.pos[2], 0.9, 0.25); const res = drawVec(P); drawProps(P, res, t); } };
}
function flush() { ITEMS.sort((a, b) => b.d - a.d); ITEMS.forEach(i => i.f()); ITEMS = []; }
function renderScene(t) {
  directCamera(t); const sc = SH[FORCE === null ? shotIndex(t) : FORCE].sc; ITEMS = []; const chars = [];
  ctx.fillStyle = sc.startsWith('center') ? (sc === 'centerD' ? '#3a3050' : '#141a38') : '#1c1a34'; ctx.fillRect(0, 0, W, H);
  if (sc === 'center' || sc === 'centerD') { const d = sc === 'centerD'; setCenter(t, d); const m = maraP(t); if (d) { m.ex = { smile: 0.45, brow: 0.1, mouth: talk(t, MARA_TALK) }; } m.phoneEar = false; chars.push(m, devP(t)); }
  else if (sc === 'home') { setHome(t, false); const l = lilyHome(t); l.phoneEar = t < 36.5 || (t > 41 && t < 53) || false; l.hA = l.phoneEar ? EAR : l.hA; chars.push(l, ninaHome(t)); B(-0.6, 0.0, -0.5, 0.12, 0.02, 0.2, 0.4, [20, 22, 30], { noedge: 1, bias: 0 }); }
  else if (sc === 'street' || sc === 'street2' || sc === 'streetD') {
    const d = sc === 'streetD'; setStreet(t, d);
    if (!d) { const ax = t < 62 ? lerp(-18, -3.5, 1 - Math.pow(1 - clamp((t - 59.8) / 2.3, 0, 1), 2.2)) : t < 69.5 ? -3.5 : -3.5 + 34 * Math.pow(clamp((t - 69.5) / 4, 0, 1), 2); const lit = t > 60.5 && t < 70.5; ambulance(ax, 2.1, 0, t, lit); if (lit && (t < 67.8 || t >= 68)) { const on = Math.sin(t * 9) > 0; glowQ([[ax - 3, 0.015, 0.8], [ax + 3, 0.015, 0.8], [ax + 6, 0.015, -3], [ax - 6, 0.015, -3]], on ? [255, 60, 60] : [70, 120, 255], 0.12); }
      if (sc === 'street2') B(-6.9, 0, 2.1, 0.8, 0.5, 1.2, 0, [220, 226, 236]); }
    else { const cx = t < 70 ? -30 : lerp(-24, -1.5, 1 - Math.pow(1 - clamp((t - 70.2) / 2.1, 0, 1), 2)); carBox(cx, 2.2, 0, [58, 74, 120]); if (t > 76) { const bx = lerp(-30, 30, clamp((t - 76) / 5, 0, 1)); carBox(bx, 1.0, 0, [210, 90, 60]); } }
    chars.push(...(d ? dawnChars(t) : streetChars(t)));
    if (d && t > 73.5 && t < 77) { const pcs = [[0, 0.1], [1, -0.08], [2, 0.05], [3, -0.12]]; pcs.forEach(([i, o]) => { const u = clamp((t - 73.9) / 2.6, 0, 1), x = 5.7 + o * 3 + Math.sin(u * 5 + i) * 0.1, y = lerp(1.2, 0.02, u * u) + (i * 0.02), z = -5.4 + i * 0.12; ITEMS.push({ d: distTo([x, y, z]) - 0.3, f: () => { const a = [x, y, z], pp = [[0, 0, 0], [0.12, 0.02, 0.0], [0.1, -0.04, 0.05], [0.0, -0.05, 0.03]].map(q => [a[0] + q[0] * 0.9, a[1] + q[1], a[2] + q[2]]); quadF(pp, [250, 248, 240], 1, true); } }); }); }
  }
  chars.forEach(c => ITEMS.push(charItem(c, t))); flush();
}
// ---------- captions / post ----------
const CHUNKS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(i); const raw = (window.TIMING.beats.flatMap(b => b.words)[i].w); if (cur.length >= 4 || /[.,?!]$/.test(raw) || (cur.length >= 3 && i + 1 < WORDS.length && WORDS[i + 1].s - w.e > 0.25)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const RAW = window.TIMING ? window.TIMING.beats.flatMap(b => b.words.map(w => w.w)) : [];
function drawCaption(t) {
  let ch = null; for (let i = 0; i < CHUNKS.length; i++) { const c = CHUNKS[i], s0 = WORDS[c[0]].s, nx = CHUNKS[i + 1] ? WORDS[CHUNKS[i + 1][0]].s : s0 + 2; if (t >= s0 - 0.04 && t < Math.min(nx, WORDS[c[c.length - 1]].e + 0.35)) { ch = c; break; } }
  if (!ch) return; const words = ch.map(i => RAW[i].replace(/[.,]$/, '')); ctx.save(); ctx.font = `92px ${A}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const gap = 28; let wd = words.map(x => ctx.measureText(x.toUpperCase()).width), tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); if (tot > 960) { const f = 960 / tot; ctx.font = `${92 * f}px ${A}`; wd = words.map(x => ctx.measureText(x.toUpperCase()).width); tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); }
  let x = (W - tot) / 2; const y = 1530;
  ch.forEach((wi, k) => { const act = t >= WORDS[wi].s - 0.03; ctx.textAlign = 'left'; ctx.lineWidth = 12; ctx.strokeStyle = '#05060f'; ctx.strokeText(words[k].toUpperCase(), x, y); ctx.fillStyle = act ? '#ffd84a' : '#fff'; ctx.fillText(words[k].toUpperCase(), x, y); x += wd[k] + gap; });
  ctx.restore();
}
function post(t) {   // crisp: no blur, no grain, no bloom — just a faint vignette and the fades
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,10,0.22)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const fade = Math.min(sstep(0, 0.5, t), 1 - sstep(DUR - 1.2, DUR - 0.1, t)); ctx.fillStyle = `rgba(4,4,10,${1 - fade})`; ctx.fillRect(0, 0, W, H);
}
const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tctx = tmpC.getContext('2d');
window.renderFrame = fr => {
  const FPS = window.FPS || 30, t = fr / FPS, i = shotIndex(t), s = SH[i], D = s.dur || 0, u = (t - s.a) / (D || 1);
  ctx.clearRect(0, 0, W, H);
  if (i > 0 && s.sc !== SH[i - 1].sc && u >= 0 && u < 1) {
    FORCE = i - 1; const te = s.a - 0.01 + (t - s.a) * 0.35; renderScene(te); tctx.clearRect(0, 0, W, H); tctx.drawImage(cv, 0, 0); FORCE = null;
    ctx.clearRect(0, 0, W, H); renderScene(t); const e = u * u * (3 - 2 * u); ctx.save(); ctx.globalAlpha = 1 - e; ctx.drawImage(tmpC, 0, 0); ctx.restore();
  } else renderScene(t);
  post(t); if (!window.NOCAP) drawCaption(t);
};
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.93);
window.R9_DURATION = DUR;
