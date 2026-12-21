// THE FREE RIDE — story, cast, timelines, camera, render.
'use strict';
const WORDS = []; (window.TIMING ? window.TIMING.beats : []).forEach(b => b.words.forEach(w => WORDS.push({ n: w.w.toLowerCase().replace(/[^a-z0-9'-]/g, ''), s: w.s, e: w.e })));
const DUR = window.TIMING ? window.TIMING.duration + 0.4 : 92;
const A = 'Anton, Impact, sans-serif';
const REST_A = [0.27, 0.86, 0.05], REST_B = [-0.27, 0.86, 0.05];
const CAST = {
  samuel: { sex: 'm', skin: [168, 118, 84], hair: [70, 66, 64], hairStyle: 'short', beard: true, top: [72, 116, 156], topStyle: 'uniform', badge: [225, 225, 235], bottom: [36, 44, 68], bottomStyle: 'pants', shoes: [30, 30, 34], build: 1.06, iris: [60, 40, 30] },
  danielK: { sex: 'k', skin: [136, 92, 64], hair: [22, 18, 20], hairStyle: 'buzz', top: [150, 152, 162], topStyle: 'hoodie', bottom: [58, 70, 110], bottomStyle: 'jeans', shoes: [150, 150, 156], holes: true, iris: [40, 26, 20] },
  danielT: { sex: 'm', skin: [136, 92, 64], hair: [22, 18, 20], hairStyle: 'short', top: [90, 110, 150], topStyle: 'hoodie', bottom: [48, 54, 80], bottomStyle: 'jeans', shoes: [220, 220, 224], iris: [40, 26, 20] },
  danielD: { sex: 'm', skin: [136, 92, 64], hair: [22, 18, 20], hairStyle: 'short', top: [246, 247, 250], topStyle: 'uniform', badge: [60, 160, 200], lanyard: [40, 44, 52], bottom: [40, 52, 84], bottomStyle: 'pants', shoes: [30, 30, 36], build: 1.04, iris: [40, 26, 20] },
  p1: { sex: 'f', skin: [226, 176, 140], hair: [96, 52, 32], hairStyle: 'long', top: [204, 72, 92], topStyle: 'tee', bottom: [70, 90, 140], bottomStyle: 'jeans', shoes: [240, 240, 244], iris: [70, 100, 60] },
  p2: { sex: 'm', skin: [100, 66, 46], hair: [20, 18, 20], hairStyle: 'short', beard: true, top: [64, 66, 76], topStyle: 'hoodie', bottom: [40, 44, 56], bottomStyle: 'jeans', shoes: [220, 70, 60], iris: [30, 20, 16] },
  p3: { sex: 'f', skin: [240, 206, 176], hair: [40, 30, 30], hairStyle: 'bunhigh', top: [250, 204, 64], topStyle: 'tee', bottom: [60, 60, 70], bottomStyle: 'jeans', shoes: [250, 250, 250], iris: [60, 50, 40] },
};
function lerpV(a, b, u) { if (Array.isArray(a) && Array.isArray(b)) return a.map((x, j) => lerp(x, b[j], u)); if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, u); if (a && b && typeof a === 'object' && typeof b === 'object') { const o = {}; for (const k in a) o[k] = lerpV(a[k], b[k], u); for (const k in b) if (!(k in o)) o[k] = b[k]; return o; } return a; }
function track(keys, t) { let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++; const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]; const u = a === b ? 0 : sstep(a[0], b[0], t); const out = {}; for (const k in a[1]) out[k] = lerpV(a[1][k], b[1][k] === undefined ? a[1][k] : b[1][k], u); return out; }
const inW = (t, W) => W.some(w => t >= w[0] && t < w[1]);
const talk = (t, W) => inW(t, W) ? 0.18 + 0.7 * Math.abs(Math.sin(t * 13.7)) * (0.55 + 0.45 * Math.sin(t * 5.3)) : 0;
const ease = u => u * u * (3 - 2 * u), clamp01 = u => clamp(u, 0, 1);
const DAN_TALK = [[62.4, 64.2], [70.9, 74.0], [74.7, 76.7], [77.2, 79.4], [85.4, 87.6]], SAM_TALK = [[81.2, 83.2]];
const sam = t => { const age = t < 6.5 ? 0 : t < 10.9 ? 1 : t < 43 ? 0 : t < 50.5 ? (t - 43) / 7.5 : 1; return Object.assign({}, CAST.samuel, { hair: age >= 1 ? [226, 226, 232] : lerpV([70, 66, 64], [226, 226, 232], age) }); };
const inPain = t => (t > 6.7 && t < 8.5) || (t > 53.5 && t < 59.4);
function samBus(t) {
  const pain = inPain(t), sl = t > 55.4 && t < 62.6; const nod = t > 21.2 && t < 22.1;
  let ex = { smile: 0.12, brow: 0.2, eye: 1, mouth: 0 };
  if (pain) ex = { smile: -0.45, brow: 1, eye: 0.35, mouth: 0.25 };
  else if (t > 19 && t < 21.3) ex = { smile: 0.0, brow: 0.55, eye: 1.05, mouth: 0 }; else if (t > 21.3 && t < 23.5) ex = { smile: 0.25, brow: 0.1, eye: 1, mouth: 0 };
  else if (t > 43 && t < 50) ex = { smile: -0.05, brow: 0.35, eye: 0.95, mouth: 0 };
  return { id: 'samuel', o: sam(t), sex: 'm', pos: [3.3, 0.35, 0.05], phi: 1.05 + (nod ? 0.05 * Math.sin((t - 21.2) * 7) : 0), sit: 1, seatH: 0.47, hA: pain ? [0.1, 0.98, 0.16] : [0.18, 0.9, 0.44], hB: [-0.18, 0.9, 0.44], ex, lean: sl ? 0.5 : pain ? 0.25 : 0.04, headFwd: sl ? 0.12 : 0, look: sl ? 0.5 : 0, tiltX: sl ? 0.25 : 0 };
}
function danielBusKid(t) {
  const teen = t >= 36.1 && t < 41.4, x = -2.6;
  if ((t < 23.6 && !(t >= 3.2 && t < 7)) || (t >= 41.4)) return null;
  const kk = teen ? 0.9 : 0.68, sh = teen ? 0.5 : 0.66;
  const hw = t > 24.4 && t < 25.3 || (t > 36.4 && t < 40);
  const ex = t < 24.4 ? { smile: 0.05, brow: 0.3, eye: 0.95 } : { smile: 0.1, brow: 0.1, eye: 1, lx: t > 25.3 && t < 28 ? 0.8 : 0, ly: 0 };
  return { id: 'daniel', o: teen ? CAST.danielT : CAST.danielK, sex: teen ? 'm' : 'k', k: kk, pos: [x + (teen ? 0.1 : 0), 0.35, -0.95], phi: 0, sit: 1, seatH: sh, hA: [0.12, 0.62, 0.34], hB: [-0.12, 0.62, 0.34], book: 1, ex, lean: 0.1, look: t > 25.3 && t < 28 ? -0.5 : 0 };
}
function danielBusDoctor(t) {
  const ex = { smile: 0, brow: 0, eye: 1, mouth: 0 };
  if (t >= 77 && t < 79.9) return { id: 'daniel', o: CAST.danielD, sex: 'm', pos: [-2.6, 0.35, -0.95], phi: 0, sit: 1, seatH: 0.47, hA: [0.15, 0.78, 0.34], hB: [-0.15, 0.78, 0.34], ex: { smile: 0.3, brow: 0.2, eye: 1 }, lean: 0.04 };
  if (t < 59.3 || t >= 77) return null;
  const u = ease(clamp01((t - 59.5) / 3.0));
  const x = lerp(-1.0, 2.55, u), z = lerp(0.55, 0.65, u), run = u > 0 && u < 1 ? 1 : 0, treat = t > 63.5;
  return { id: 'daniel', o: CAST.danielD, sex: 'm', pos: [x, 0.35, z], phi: 1.25, m: run, ph: t * 9, hA: treat ? [0.2, 1.05, 0.38] : REST_A, hB: treat ? [-0.2, 1.0, 0.38] : REST_B, ex: { smile: -0.1, brow: 0.7, eye: 1.1, mouth: talk(t, DAN_TALK) }, lean: treat ? 0.5 : 0.1 };
}
function passengers(t) {
  if (t < 57.4 || t >= 66) return []; const scream = t < 60 ? 1 : 0.5, sc = { smile: -0.35, brow: 1, eye: 1.4, mouth: 0.4 + 0.6 * Math.abs(Math.sin(t * 9)) * scream };
  return [
    { id: 'p1', o: CAST.p1, sex: 'f', pos: [-3.7, 0.35, -0.95], phi: 0.1, sit: 1, seatH: 0.47, hA: [0.2, 1.3, 0.1], hB: [-0.2, 1.3, 0.1], ex: sc },
    { id: 'p2', o: CAST.p2, sex: 'm', pos: [-2.95, 0.35, -0.95], phi: -0.1, sit: 1, seatH: 0.47, hA: [0.2, 1.05, 0.2], hB: [-0.15, 0.82, 0.3], ex: Object.assign({}, sc, { mouth: 0.3 }) },
    { id: 'p3', o: CAST.p3, sex: 'f', pos: [0.4, 0.35, -0.95], phi: -0.2, sit: 1, seatH: 0.47, hA: [0.2, 1.25, 0.1], hB: [-0.2, 1.25, 0.1], ex: sc },
  ];
}
function stopChars(t) {
  const out = []; if (t < 13 || t > 23.6) return out;
  const w = ease(clamp01((t - 22.2) / 0.9)), p = [lerp(-2.2, -1.75, w), 0, lerp(-3.2, -2.5, w)];
  out.push({ id: 'daniel', o: CAST.danielK, sex: 'k', k: 0.68, pos: p, phi: lerp(0, 0.9, w), m: w > 0 && w < 1 ? 1 : 0, ph: t * 8.5, hA: t > 16.2 && t < 19.3 ? [0.25, 0.85, 0.34] : REST_A, hB: t > 16.2 && t < 19.3 ? [-0.25, 0.85, 0.34] : REST_B, ex: t < 17.6 ? { smile: 0, brow: 0.5, eye: 1 } : { smile: -0.15, brow: 0.7, eye: 1.05 } });
  return out;
}
function hospChars(t) {
  const out = [];
  out.push({ id: 'samuel', o: Object.assign({}, CAST.samuel, { hair: [226, 226, 232], bandage: t > 64.8 }), sex: 'm', pos: [0.85, 0.5, -1.5], phi: -Math.PI / 2, lie: 1, lieY: 0.5, hA: [0.25, 0.8, 0.04], hB: t > 83.8 ? [-0.25, 0.8, 0.08] : [-0.25, 0.8, 0.04], ex: { smile: t > 79.9 ? 0.45 : -0.05, brow: 0.1, eye: t < 66 ? 0.1 : 1, mouth: talk(t, SAM_TALK) } });
  const hold = t > 83.8, sit = hold;
  out.push({ id: 'daniel', o: CAST.danielD, sex: 'm', pos: hold ? [0.15, 0, -2.32] : [-0.3, 0, -2.75], phi: hold ? 0.15 : 0.1, sit: sit ? 1 : 0, seatH: 0.47, hA: hold ? [0.2, 0.7, 0.45] : [0.2, 1.0, 0.3], hB: hold ? [-0.18, 0.62, 0.55] : [-0.2, 1.0, 0.28], prop: hold ? 0 : 2, lean: hold ? 0.55 : 0.04, ex: { smile: t > 85 ? 0.3 : 0.15, brow: 0.2, eye: 1, mouth: talk(t, DAN_TALK) } });
  return out;
}
// ---------- camera: [tx,ty,tz,yaw,distance,height,focal]; 'h' = zero-velocity key ----------
const SH = [];
const G = (a, sc, kf, o) => SH.push(Object.assign({ a, sc, kf }, o || {}));
const DW = (t0, t1, p, d) => { d = d || [0, 0, 0, 0, 0, 0, 0]; return [[t0, p.slice(), 'h'], [(t0 + t1) / 2, p.map((v, i) => v + d[i] * 0.5)], [t1, p.map((v, i) => v + d[i]), 'h']]; };
const SAMF = [3.4, 1.5, 0.1], DBK = [-2.6, 1.2, -0.9];
G(0.0, 'cityD', [[0.0, [-8, 1.8, 0, 12, 15, 3.8, 1150]], ...DW(0.4, 1.4, [-3, 1.6, 0, 8, 13, 3.2, 1250], [4, 0, 0, -2, -1, 0, 40])]);
G(1.5, 'bus', [[1.5, [3.4, 1.5, 0.1, 62, 3.0, 1.8, 1700]], ...DW(1.7, 3.2, [3.4, 1.5, 0.1, 55, 2.1, 1.7, 2100], [0, 0, 0, -6, -0.2, 0, 60])]);
G(3.3, 'bus', [...DW(3.3, 5.0, [-2.6, 1.2, -0.9, 0, 3.4, 1.6, 1800], [0.1, 0, 0, 3, 0, 0, 40]), ...DW(5.1, 6.5, [3.8, 1.25, -0.3, 40, 1.6, 1.5, 2400], [0, 0, 0, 3, 0, 0, 0])]);
G(6.7, 'bus', [...DW(6.7, 8.4, [3.4, 1.5, 0.1, 50, 1.7, 1.6, 2300], [0, 0, 0, -3, -0.1, 0, 60])]);
G(8.5, 'hosp', [[8.5, [-0.3, 1.5, -2.7, 8, 3.4, 1.8, 1800]], ...DW(8.8, 10.8, [-0.3, 1.5, -2.7, 6, 2.4, 1.7, 2100], [0, 0, 0, -3, -0.2, 0, 60])]);
G(10.9, 'cityD', [[10.9, [-0.35, 2.4, -2.9, 8, 5.2, 2.6, 1650]], ...DW(11.0, 12.0, [-0.35, 2.4, -2.9, 8, 5.0, 2.6, 1700], [0, 0, 0, -2, -0.2, 0, 40]), ...DW(12.2, 12.9, [-2.2, 1.5, -3.8, 6, 5.0, 2.0, 1750]), ...DW(13.0, 15.2, [-2.2, 0.9, -3.2, 4, 4.4, 1.5, 1950], [0, 0.05, 0, -2, -0.5, 0, 60]), ...DW(16.2, 17.4, [-2.2, 0.8, -3.2, 0, 2.3, 1.2, 2400]), ...DW(17.6, 19.1, [-6, 1.6, -1, 12, 10, 2.6, 1500], [2, 0, 0, -3, 0, 0, 40])]);
G(19.2, 'bus', [...DW(19.2, 21.9, [3.4, 1.5, 0.1, 55, 1.9, 1.6, 2200], [0, 0, 0, -4, 0, 0, 40])]);
G(22.1, 'cityD', [...DW(22.1, 23.5, [-2.0, 0.8, -3.0, 22, 7.0, 5.2, 1700], [0.2, 0, 0, -3, 0, 0, 40])]);
G(23.6, 'bus', [[23.6, [-2.6, 1.3, -0.9, 6, 4.5, 1.8, 1600]], ...DW(23.8, 24.5, [-2.6, 1.2, -0.9, 0, 3.4, 1.6, 1750]), ...DW(24.6, 25.2, [-2.6, 0.95, -0.7, 8, 1.9, 1.4, 2300]), ...DW(25.3, 26.2, [-2.6, 1.3, -1.0, -20, 2.6, 1.6, 2000], [0, 0, 0, -4, 0, 0, 40]), ...DW(26.3, 28.4, [-2.4, 1.5, -0.9, 0, 3.0, 1.7, 1900], [0, 0, 0, 3, 0, 0, 0]), ...DW(28.5, 29.9, [-2.6, 0.4, -0.4, 6, 2.2, 0.9, 2300]), ...DW(30.1, 32.4, [3.4, 1.5, 0.1, 50, 2.0, 1.6, 2200], [0, 0, 0, -3, 0, 0, 60]), ...DW(32.6, 34.2, [3.7, 1.2, 0.5, 35, 2.0, 1.4, 2200])]);
G(34.4, 'bus2', [[34.4, [0, 1.4, 0, 6, 8.5, 2.8, 1350]], ...DW(34.8, 36.2, [0, 1.4, 0, 4, 8.0, 2.8, 1400], [0.5, 0, 0, -2, -0.4, 0, 40]), ...DW(36.4, 37.2, [-2.5, 1.3, -0.9, 0, 3.4, 1.6, 1800]), ...DW(37.3, 39.9, [-2.5, 0.9, -0.7, 8, 2.3, 1.5, 2100], [0, 0, 0, 3, 0, 0, 40]), ...DW(40.4, 43.0, [-2.6, 1.0, -0.9, 0, 3.0, 1.5, 1900], [0, 0, 0, 2, -0.2, 0, 0])]);
G(43.2, 'bus', [...DW(43.2, 47.8, [3.4, 1.5, 0.1, 45, 2.0, 1.6, 2200], [0, 0, 0, 5, -0.2, 0, 80])]);
G(48.2, 'cityDay', [[48.2, [-3, 1.6, 0, 10, 15, 3.6, 1200]], ...DW(48.6, 50.9, [-1, 1.6, 0, 8, 14, 3.4, 1300], [3, 0, 0, -2, 0, 0, 40]), ...DW(51.3, 53.3, [9.8, 3.4, -2.7, -8, 6.0, 2.8, 1700], [0, 0, 0, 2, 0, 0, 0])]);
G(53.5, 'bus2', [...DW(53.5, 55.9, [3.4, 1.5, 0.1, 50, 1.7, 1.6, 2400], [0, 0, 0, -3, 0, 0, 60])]);
G(56.2, 'cityDay', [...DW(56.2, 57.6, [3.0, 1.4, -1, 14, 10, 2.4, 1500], [0.3, 0, 0, -2, 0, 0, 30])]);
G(57.8, 'bus3', [[57.8, [-2.2, 1.3, -0.8, 0, 5.2, 1.7, 1650]], ...DW(58.0, 59.2, [-2.2, 1.3, -0.8, 0, 5.0, 1.7, 1650], [0.8, 0, 0, -2, 0, 0, 40]), ...DW(59.3, 61.0, [-0.4, 1.4, 0.5, -8, 3.4, 1.6, 1900], [1.0, 0, 0, 3, 0, 0, 40]), ...DW(61.3, 62.2, [1.5, 1.4, 0.5, -8, 3.2, 1.6, 1950]), ...DW(62.4, 63.6, [2.4, 1.5, 0.6, -12, 1.9, 1.6, 2300]), ...DW(63.8, 64.7, [2.8, 1.1, 0.4, 20, 1.8, 1.4, 2300])]);
G(64.8, 'hosp', [[64.8, [-0.5, 0.8, -1.5, 22, 5.0, 2.2, 1500]], ...DW(65.0, 66.7, [-0.5, 0.8, -1.5, 18, 3.4, 1.6, 1800], [0, 0, 0, -3, 0, 0, 40]), ...DW(66.8, 68.6, [-0.3, 0.75, -1.5, 10, 2.4, 1.5, 2200]), ...DW(68.8, 70.8, [-0.3, 1.4, -2.7, 10, 3.2, 1.7, 1900], [0, 0, 0, -3, 0, 0, 40]), ...DW(70.9, 74.5, [-0.3, 1.5, -2.7, 4, 1.8, 1.6, 2400], [0, 0, 0, -3, -0.2, 0, 60]), ...DW(74.7, 77.0, [-0.3, 1.5, -2.7, 4, 2.0, 1.6, 2300])]);
G(77.1, 'bus3', [...DW(77.1, 79.7, [-2.6, 1.3, -0.9, 0, 3.0, 1.6, 1900], [0, 0, 0, 4, -0.2, 0, 60])]);
G(79.8, 'hosp', [...DW(79.8, 81.1, [-0.8, 0.78, -1.5, -8, 1.5, 1.4, 2500]), ...DW(81.2, 83.6, [-0.8, 0.78, -1.5, -8, 1.7, 1.4, 2400], [0, 0, 0, 4, 0, 0, 40]), ...DW(83.8, 85.3, [0.05, 0.65, -1.8, 12, 1.5, 1.4, 2500]), ...DW(85.4, 86.6, [0.2, 1.3, -2.3, -6, 1.8, 1.5, 2400]), ...DW(86.8, 87.9, [-1.9, 1.75, -2.6, 8, 2.2, 1.8, 2200])]);
G(88.0, 'citySun', [[88.0, [4, 1.8, 0, 8, 13, 3.2, 1300]], ...DW(88.2, 89.3, [4, 1.8, 0, 8, 13, 3.2, 1300], [2, 0, 0, -2, 0, 0, 40]), [91.0, [3, 5, -4, 6, 26, 14, 1150]], [93, [3, 5.2, -4, 6, 27, 15, 1130], 'h']]);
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
  if (P.book && hs[0] && hs[1]) { const mx = (hs[0][0] + hs[1][0]) / 2, my = (hs[0][1] + hs[1][1]) / 2; ctx.save(); ctx.translate(mx, my - sc * 0.02); ctx.fillStyle = '#f4f1e8'; ctx.beginPath(); ctx.roundRect(-sc * 0.17, -sc * 0.12, sc * 0.34, sc * 0.22, sc * 0.01); ctx.fill(); ctx.strokeStyle = '#8a7ad0'; ctx.lineWidth = Math.max(1.5, sc * 0.008); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-sc * 0.15, -sc * 0.09 + i * sc * 0.04); ctx.lineTo(sc * 0.15, -sc * 0.09 + i * sc * 0.04); ctx.stroke(); } ctx.fillStyle = '#d6573e'; ctx.fillRect(-sc * 0.17, sc * 0.08, sc * 0.34, sc * 0.02); ctx.restore(); }
  if (P.prop === 2 && hs[1]) { const h = hs[1]; ctx.save(); ctx.translate(h[0], h[1] - sc * 0.05); ctx.rotate(0.1); ctx.fillStyle = '#7a5a3c'; ctx.fillRect(-sc * 0.09, -sc * 0.12, sc * 0.18, sc * 0.24); ctx.fillStyle = '#f6f6f2'; ctx.fillRect(-sc * 0.075, -sc * 0.1, sc * 0.15, sc * 0.2); ctx.fillStyle = '#90a0b8'; for (let i = 0; i < 4; i++) ctx.fillRect(-sc * 0.06, -sc * 0.07 + i * sc * 0.045, sc * 0.12, sc * 0.012); ctx.restore(); }
}
function charItem(P, t) {
  P.m = P.m || 0; P.ph = P.ph || 0; P.t = t; P.tone = TONE.map(v => v); P.phi = P.phi || 0; P.pos = P.pos.slice(); P.sex = P.o.sex;
  const dd = P.lie ? distTo([P.pos[0] - 0.85, P.pos[1] + 0.2, P.pos[2]]) - 0.1 : distTo([P.pos[0], P.pos[1] + 0.9, P.pos[2]]) - 0.1;
  return { d: dd, f: () => { if (!P.lie && !P.noShadow) shadowAt(P.pos[0], P.pos[1], P.pos[2], 0.42 * (P.k || 1) + 0.08, 0.28); const res = drawVec(P); drawProps(P, res, t); } };
}
function flush() { ITEMS.sort((a, b) => b.d - a.d); ITEMS.forEach(i => i.f()); ITEMS = []; }
function busX(t) { if (t < 17.4) return t < 6 ? lerp(-14, 22, t / 6) : -40; if (t < 21.2) return lerp(-40, -5.2, 1 - Math.pow(1 - (t - 17.4) / 3.8, 2.2)); if (t < 23.8) return -5.2; if (t < 29) return -5.2 + 70 * Math.pow((t - 23.8) / 5.2, 2); if (t < 47.5) return -40; if (t < 56.4) return lerp(-22, 3.8, 1 - Math.pow(1 - clamp01((t - 47.8) / 8.6), 2.0)); if (t < 87) return 3.8; return lerp(-8, 30, (t - 88) / 3.8); }
function cityScene(t, mood, hasBus) {
  setCity(t, mood); const night = false;
  if (hasBus) { const bx = busX(t); const open = t > 21.5 && t < 23.6 ? 1 : 0; vehicle2(bx, -1.0, 0, 'bus', null, t, { roll: bx * 1.5, door: open }); }
  // traffic: cars in the far lane, aligned and rolling
  const cars = [[0, [200, 80, 90], 7, 3], [1, [80, 130, 200], 5.5, 40], [2, [230, 200, 80], 6.5, 70]];
  for (const [i, c, sp, ph] of cars) { const x = 40 - ((t * sp + ph * 1.7) % 130); if (mood !== 'dawn' || t > 4) vehicle2(x, 2.7, Math.PI, 'car', c, t, { roll: -x * 2.0 }); }
  if (t > 49 && t < 70) vehicle2(lerp(-12, 6, 0) - 8, 2.7, Math.PI, 'car', [90, 120, 170], t, { roll: 0 });
}
function renderScene(t) {
  directCamera(t); const sc = SH[FORCE === null ? shotIndex(t) : FORCE].sc; ITEMS = []; const chars = [];
  if (sc === 'cityD' || sc === 'cityDay' || sc === 'citySun') { cityScene(t, sc === 'cityD' ? 'dawn' : sc === 'citySun' ? 'sun' : 'day', true); if (sc === 'cityD') chars.push(...stopChars(t)); }
  else if (sc.startsWith('bus')) { setBus(t, sc === 'bus2' && t < 45 ? 1 : 0); const d = danielBusKid(t), dd = danielBusDoctor(t); chars.push(samBus(t)); if (d) chars.push(d); if (dd) chars.push(dd); chars.push(...passengers(t));
    if (t > 26.3 && t < 28.4) { const u = clamp01((t - 26.3) / 0.4) * (1 - clamp01((t - 28.0) / 0.4)); ITEMS.push({ d: 0.5, f: () => { onPlane([-2.0, 2.25, -0.6], [1.2, 0, 0], [0, -0.9, 0], 300, 225, g => { g.globalAlpha = u; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(0, 0, 300, 200, 40); g.fill(); g.fillStyle = '#e8d4a6'; g.fillRect(150, 30, 120, 140); g.fillStyle = '#7ab0d8'; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) g.fillRect(160 + i * 36, 40 + j * 32, 22, 20); g.strokeStyle = '#8a5a3a'; g.lineWidth = 8; g.beginPath(); g.moveTo(40, 170); g.lineTo(100, 60); g.stroke(); g.fillStyle = '#e8c34a'; g.beginPath(); g.roundRect(30, 150, 80, 36, 8); g.fill(); g.fillStyle = '#c8a8e8'; g.fillRect(120, 160, 14, 14); g.fillStyle = '#fff'; g.beginPath(); g.arc(20, 230, 14, 0, TAU); g.arc(8, 255, 8, 0, TAU); g.fill(); g.globalAlpha = 1; }); } }); } }
  else if (sc === 'hosp') { setHospital(t); chars.push(...hospChars(t)); if (t > 83.8) B(0.2, 0, -2.32, 0.5, 0.46, 0.5, 0, [90, 130, 160], { bias: 0.7 }); }
  chars.forEach(c => ITEMS.push(charItem(c, t))); flush();
}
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
