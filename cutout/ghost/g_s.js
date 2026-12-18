// THE ARMY MADE OF RUBBER — cast, props, timeline
'use strict';
const PI = Math.PI;
const talk = (t, a, b, amp = 0.5) => t > a && t < b ? amp * (0.5 + 0.5 * Math.sin(t * 9.3 + Math.sin(t * 3.7) * 2)) : 0;
const T = {
  germans: tw('germans#0'), entire: tw('entire'), thirty: tw('thirty#0'), tanks0: tw('tanks#0'), trucks: tw('trucks#0'), guns: tw('guns'), there: tw('there'), none: tw('none'), real: tw('real#0'),
  ghost: tw('ghost'), eleven: tw('eleven'), notA: tw('not'), killer: tw('killer'), painters: tw('painters'), actors: tw('actors'), sound0: tw('sound#0'), radio0: tw('radio#0'), art: tw('art#0'),
  rubber: tw('rubber#0'), truck: tw('truck'), crew: tw('crew'), inflated: tw('inflated'), sherman: tw('sherman'), minutes: tw('minutes'), air: tw('air'), perfect: tw('perfect'), upclose: tw('up'), man: tw('man'), lift: tw('lift'),
  noise: tw('noise'), speakers: tw('speakers'), recordings: tw('recordings'), engines: tw('engines'), boots: tw('boots'), gunfire: tw('gunfire'), carried: tw('carried'), germans2: tw('germans#1'), swore: tw('swore'), division: tw('division'),
  radiomen: tw('radio#1'), orders: tw('orders'), style: tw('style'), habits: tw('habits'), tapped: tw('tapped'), key: tw('key'),
  danger: tw('danger'), jeeps: tw('jeeps'), armor: tw('armor'), guessed: tw('guessed'), shell: tw('shell'), end: tw('end#0'), unit: tw('unit#0'),
  march: tw('march'), crossing: tw('crossing#0'), rhine: tw('rhine#0'), wrong: tw('wrong'), built: tw('built'), lie0: tw('lie#0'),
  lined: tw('lined'), loud: tw('loudspeakers'), planes: tw('planes'), eyes: tw('eyes'), fake: tw('fake'), crossed: tw('crossed'),
  never: tw('never'), fired: tw('fired'), saved: tw('saved'), shot: tw('shot'), secret: tw('secret'), sketches: tw('sketches'), heroes: tw('heroes'), mission: tw('mission'),
};
const SK = { a: [236, 196, 166], b: [222, 176, 142], c: [206, 156, 120], d: [160, 112, 82], e: [120, 80, 58] };
const base = (pos, phi, o) => Object.assign({ vis: 1, pos, phi, m: 0, ph: 0, sit: 0, hy: 0, tilt: 0, expr: {}, k: 1, mod: true, kind: 'so', sex: 'm' }, o || {});
const mkPal = (coat, coatD, skin, hair, trou) => ({ coat, coatD, trou: trou || [88, 92, 66], skin, boot: [50, 36, 26], trim: [200, 190, 150], hair, gold: [214, 176, 70] });
const HAIR = [[60, 40, 28], [30, 24, 22], [120, 84, 44], [90, 60, 38], [160, 120, 70]];
const gi = (i, pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([92, 100, 66], [66, 74, 46], Object.values(SK)[i % 5], HAIR[i % 5]), garment: 'field', hs: 'fade', head: 'm1', belt: [70, 56, 36], stubble: i % 3 === 0, k: 1 + 0.02 * (i % 4) }, o || {}));
const ger = (i, pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([100, 106, 98], [72, 78, 72], Object.values(SK)[(i + 1) % 3], HAIR[(i + 2) % 5], [90, 92, 86]), garment: 'field', hs: 'fade', head: i === 0 ? 'officer' : 'stahl', belt: [30, 28, 26], stubble: i === 2, stache: i === 0, k: 1.02 }, o || {}));
const IDLE = (S, t, i) => { S.hy = (S.hy || 0) + 0.04 * Math.sin(t * 0.8 + i); return S; };
// ---------- camp ----------
const TANKN = 8;
function tankU(i, t) {
  let u = 1;
  if (t > T.real - 0.4 && t < 70) { if (i === 3) u = t < T.real + 0.8 ? 1 - 0.95 * ss(T.real - 0.4, T.real + 0.8, t) : 0.05; }
  if (i === 3 && t >= T.truck + 1.6 && t < T.minutes + 1.0 && t >= 25) u = 0.05 + 0.95 * ss(T.crew + 0.2, T.minutes + 0.4, t);
  else if (i === 3 && t >= T.real + 0.8 && t < T.crew + 0.2) u = 0.05;
  if (i === 3 && t >= T.minutes + 0.4 && t < 70) u = 1;
  if (i === 6 && t > T.upclose - 0.1 && t < T.noise) u = 0.1 + 0.9 * (1 - ss(T.upclose - 0.1, T.upclose + 0.6, t)) * (t < T.man ? 1 : 0);
  if (t >= 69.4 && t < T.lined + 0.2) u = 0.04 + 0.96 * ss(T.built - 0.2, T.lined - 0.4, t);
  return clamp(u, 0.04, 1);
}
function campChars(t) {
  const out = [];
  // Germans on the ridge, backs to camera (phi = PI), binoculars up
  const bo = (T.germans - 0.2 < t && t < T.entire + 0.5) || (t > T.germans2 - 0.2 && t < T.division + 1.0) || (t > T.guessed - 0.2 && t < T.shell + 1.8) || (t > T.wrong - 0.2 && t < T.built) || (t > T.eyes - 1.0 && t < T.crossed + 1.0) || (t > T.never - 0.4 && t < T.shot - 0.5) || t < 13;
  const shock = ss(T.swore, T.division, t) * (t < T.division + 1.2 ? 1 : 0) + ss(T.shell - 0.3, T.shell + 0.5, t) * (1 - ss(T.shell + 1.4, T.shell + 1.8, t));
  const G = [ger(0, [-1.2, 1.3, 8.3], PI + 0.1, { prop: bo ? 'binoc' : null }), ger(1, [1.0, 1.3, 8.0], PI - 0.15, {}), ger(2, [2.8, 1.3, 8.5], PI + 0.2, {})];
  G.forEach((g, i) => { if (g.prop === 'binoc') { g.hR = [0.13, 1.5, 0.4]; g.hL = [-0.13, 1.5, 0.4]; } else { g.hR = [0.3, 0.8, 0.2]; g.hL = [-0.3, 0.8, 0.2]; }
    g.expr = { shock: shock * 0.9, worry: 0.4 * shock, wide: 0.3 * shock, brow: 0.3 * ss(T.eyes, T.eyes + 1, t) * (1 - ss(T.crossed, T.crossed + 1, t)), mopen: i === 0 ? talk(t, T.swore - 0.2, T.swore + 1.0, 0.2) : 0, look: [0, -0.1] }; IDLE(g, t, i); out.push(g); });
  // the ghosts line up (hook of "who")
  if (t > T.ghost - 0.6 && t < T.painters - 0.4) { const lp = [null, 'pen', null, 'rifle', null, 'pen', 'rifle', null];
    for (let i = 0; i < 8; i++) { const x = -6.3 + i * 1.8, S = gi(i, [x, 0, 1.0 + 0.25 * (i % 2)], i < 4 ? 0.25 - i * 0.08 : -0.1 - (i - 4) * 0.1, { prop: lp[i], vis: ss(T.ghost - 0.6, T.ghost - 0.2, t) * (1 - ss(T.painters - 0.7, T.painters - 0.4, t)) });
      S.hR = [0.3, 0.8 + (lp[i] === 'pen' ? 0.35 : 0), 0.2]; S.hL = [-0.3, 0.8, 0.2]; S.expr = { smile: i % 2 ? 0.7 : 0.2, worry: i === 3 ? 0.5 : 0, sad: 0, look: [0, -0.03], laugh: (i === 5 && t > T.notA) ? 0.5 : 0 }; S.hy = (i < 4 ? -0.2 : 0.2); out.push(IDLE(S, t, i)); } }
  // crew inflating the tank #3 (x ≈ 1.4)
  if (t > T.truck - 0.5 && t < T.upclose - 0.3) { const v = ss(T.truck - 0.5, T.truck, t) * (1 - ss(T.upclose - 0.6, T.upclose - 0.3, t)); const tx = 1.4;
    [[-1.5, -8.3, 0.7], [tx + 3.6, -9.0, -0.7], [tx, -8.2, 0.0]].forEach(([x, z, ph], i) => { const S = gi(i + 2, [x, 0, z], ph, { vis: v }); const pump = Math.sin(t * 6 + i) * 0.1; S.hR = [0.3, 0.7 + pump, 0.5]; S.hL = [-0.3, 0.7 - pump, 0.5]; S.expr = { smile: 0.2, brow: 0.2, look: [0, -0.2] }; S.hy = 0.3 * (i === 0 ? 1 : -1); S.m = 0; out.push(S); }); }
  // the lifter
  if (t > T.upclose && t < T.noise) { const S = gi(4, [11.0, 0, -9.0], -0.3, { vis: ss(T.upclose - 0.1, T.upclose + 0.2, t) * (1 - ss(T.noise - 0.7, T.noise - 0.4, t)), prop: 'bundle' }); const lf = ss(T.man, T.lift + 0.5, t); S.hR = [0.35, 1.0 + 0.4 * lf, 0.2]; S.hL = [-0.35, 1.0 + 0.4 * lf, 0.2]; S.expr = { smile: 0.6 * lf, wide: 0.3, brow: 0.2, look: [0, -0.03] }; out.push(S); }
  // marching boots
  if (t > T.engines - 0.5 && t < T.carried) { const v = ss(T.engines - 0.5, T.engines, t) * (1 - ss(T.carried - 0.5, T.carried, t)); for (let i = 0; i < 3; i++) { const S = gi(i + 1, [-4 + i * 1.7, 0, -3.5], 0.0, { vis: v, prop: 'rifle' }); S.m = 1; S.ph = t * 5 + i * 0.4; S.hR = [0.3, 1.0, 0.2]; S.hL = [-0.3, 0.8, 0.2]; S.expr = { look: [0, 0] }; out.push(S); } }
  // celebrating at the end
  if (t > T.saved - 0.5) { const v = ss(T.saved - 0.5, T.saved - 0.1, t) * (1 - ss(T.mission - 0.5, T.mission - 0.1, t)); for (let i = 0; i < 5; i++) { const x = -4.4 + i * 2.2, S = gi(i + 1, [x, 0, 1.0 + 0.2 * (i % 2)], (2 - i) * 0.12, { vis: v, prop: i % 2 ? 'pen' : null }); S.hR = [0.3, 0.9 + 0.5 * (i === 2 ? 1 : 0) * Math.abs(Math.sin(t * 4)), 0.2]; S.hL = [-0.3, 0.85, 0.2]; S.expr = { smile: 0.9, laugh: i === 1 || i === 3 ? 0.4 : 0, look: [0, -0.03] }; out.push(IDLE(S, t, i)); } }
  return out;
}
// ---------- studio ----------
function studioChars(t) {
  const out = [];
  const ben = base([-3.3, 0, -4.6], 0.25, { pal: mkPal([232, 230, 220], [200, 198, 190], SK.b, [60, 40, 28], [60, 64, 90]), garment: 'tunic', hs: 'short', head: 'beret', hoodC: [150, 36, 40], stache: true, prop: 'pen', trimC: [90, 120, 190] });
  const bw = Math.sin(t * 3); ben.hR = [0.3, 1.15 + 0.1 * bw, 0.5]; ben.hL = [-0.3, 0.8, 0.2]; ben.expr = { smile: 0.5, look: [-0.3, -0.03], mopen: 0 }; ben.hy = -0.3; out.push(IDLE(ben, t, 1));
  const walt = base([0.4, 0, -3.4], -0.1, { pal: mkPal([130, 40, 56], [96, 26, 40], SK.a, [40, 30, 28], [50, 44, 50]), garment: 'jacket', hs: 'short', stache: true, trimC: [236, 226, 200], k: 1.03 }); const dr = ss(T.actors, T.actors + 0.4, t) * (1 - ss(T.sound0 - 0.1, T.sound0, t)); walt.hR = [0.35, 1.0 + 0.5 * dr, 0.3]; walt.hL = [-0.2, 1.1 + 0.1 * dr, 0.3]; walt.expr = { shock: 0.6 * dr, wide: 0.4 * dr, laugh: 0, smile: 0.2, brow: 0.5 * dr, mopen: 0.5 * dr * (0.5 + 0.5 * Math.sin(t * 9)), look: [0, 0.2] }; walt.hy = 0.1; out.push(IDLE(walt, t, 2));
  const sam = base([3.6, 0, -3.6], -0.3, { pal: mkPal([74, 110, 120], [50, 80, 90], SK.d, [30, 24, 22], [70, 70, 76]), garment: 'jacket', hs: 'afro', phones: true, glasses: true, prop: 'plate', trimC: [220, 210, 180] }); sam.hR = [0.3, 0.95, 0.4]; sam.hL = [-0.3, 0.95, 0.4]; sam.expr = { smile: 0.4, look: [0.2, 0] }; sam.hy = -0.2; out.push(IDLE(sam, t, 3));
  const ben2 = null; return out;
}
function radioChars(t) {
  const tap = t > T.orders - 0.3 ? Math.max(0, Math.sin(t * 17) * (0.5 + 0.5 * Math.sin(t * 3.3))) : 0;
  const ray = base([-0.3, 0, -4.05], 0, { sit: 1, pal: mkPal([92, 100, 66], [66, 74, 46], SK.c, [30, 24, 22]), garment: 'field', hs: 'fade', phones: true, glasses: true, belt: [70, 56, 36], stubble: false });
  ray.hR = [0.3, 0.78 + 0.07 * tap, 1.0]; ray.hL = [-0.3, 0.78, 0.8]; ray.expr = { brow: 0.3 * ss(T.orders, T.orders + 1, t), look: [0, -0.3], smile: 0.1, smirk: 0.5 * ss(T.habits, T.habits + 0.6, t), worry: 0 }; ray.hy = 0.0; return [IDLE(ray, t, 0)];
}
const BENX = (t) => { const b = base([0, 0, -3.9], 0, { pal: mkPal([92, 100, 66], [66, 74, 46], SK.b, [60, 40, 28]), garment: 'field', hs: 'short', head: 'beret', hoodC: [150, 36, 40], stache: true, belt: [70, 56, 36], prop: 'pen' }); b.hR = [0.3, 1.15, 0.4]; b.hL = [-0.3, 0.85, 0.2]; b.expr = { smile: 0.9, laugh: 0.2, look: [0, -0.03] }; b.hy = 0; return IDLE(b, t, 5); };
function charsFor(sc, t) { return sc === 'camp' ? campChars(t) : sc === 'studio' ? (t > T.sketches ? [BENX(t)] : studioChars(t)) : sc === 'radio' ? radioChars(t) : []; }
