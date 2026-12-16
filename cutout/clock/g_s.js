// THE CLOCKMAKER'S LAST CUSTOMER — who is where, when
'use strict';
const PI = Math.PI;
const base = (pos, phi, o) => Object.assign({ vis: 1, pos, phi, m: 0, ph: 0, sit: 0, hy: 0, tilt: 0, expr: {}, k: 1 }, o || {});
const talk = (t, a, b, amp = 0.5) => t > a && t < b ? amp * (0.5 + 0.5 * Math.sin(t * 9.3 + Math.sin(t * 3.7) * 2)) : 0;
// ---- timeline anchors (seconds), straight from the narration ----
const T = {
  watchStop: tw('seventeen'), board: tw('Seventeen#1'), noneCould: tw('None'), lastClock: tw('last'), shut: tw('shop,'), owner: tw('owner'), walkedIn: tw('walked'),
  edmund: tw('Edmund'), seventy: tw('seventy-eight'), hourLeft: tw('hour'), locked: tw('locked'), woman: tw('woman'), ruth: tw('Ruth'), said: tw('said,'), never: tw('never'),
  opened: tw('opened'), quiet: tw('quiet.'), inside: tw('Inside,'), made: tw('Made'), by: tw('by'), edm2: tw('Edmund#2'), hale: tw('Hale.#1') || tw('Hale.'),
  remembered: tw('remembered.'), tomN: tw('Tom'), bench: tw('bench.'), madness: tw('madness.'), dawn: tw('dawn'), dark: tw('dark.'), little: tw('little'), give: tw('Give'), through: tw('through.'),
  built: tw('built'), brake: tw('brake,'), exactly: tw('exactly#1') || tw('exactly'), born: tw('born.'), wall: tw('wall,'), reached: tw('reached'), stopped: tw('stopped#2'),
  desks: tw('desks,'), kitchens: tw('kitchens,'), hospital: tw('hospital'), still: tw('still,'), him: tw('him.'), gift: tw('gift.'), broken: tw('broken.'), closedCase: tw('closed#1'),
  back: tw('back.'), charge: tw('charge'), turned: tw('turned'), signW: tw('sign'), closedW: tw('closed#2'), keepTime: tw('keep'), giveBack: tw('give#1') || tw('give'),
};
const FLASH0 = tw('remembered.') + 0.15, FLASH1 = tw('wall,') - 0.1; // the memory, in sepia
// ---- palettes ----
const ED_PAL = { coat: [118, 98, 70], coatD: [86, 70, 48], trou: [60, 54, 50], skin: [206, 164, 132], boot: [38, 30, 24], trim: [150, 130, 96], hair: [226, 226, 230], gold: [170, 150, 90] };
const EDY_PAL = { coat: [112, 94, 66], coatD: [82, 66, 46], trou: [60, 54, 50], skin: [214, 172, 138], boot: [38, 30, 24], trim: [150, 130, 96], hair: [52, 40, 32], gold: [170, 150, 90] };
const RUTH_PAL = { coat: [40, 96, 98], coatD: [28, 70, 74], trou: [44, 44, 52], skin: [186, 138, 104], boot: [36, 30, 28], trim: [200, 190, 160], hair: [126, 116, 112], gold: [210, 180, 90] };
const TOM_PAL = { coat: [48, 58, 84], coatD: [34, 42, 64], trou: [44, 44, 56], skin: [196, 152, 118], boot: [34, 28, 24], trim: [150, 150, 160], hair: [76, 60, 48], gold: [150, 150, 150] };
const rp = (coat, hair, extra) => Object.assign({}, RUTH_PAL, { coat, coatD: coat.map(v => v * 0.72), hair }, extra || {});
const RUTH_YOUNG = rp([140, 86, 70], [52, 38, 30]), RUTH_OFFICE = rp([196, 186, 164], [74, 52, 38]), RUTH_KITCHEN = rp([168, 128, 82], [96, 70, 54]), RUTH_NURSE = rp([226, 232, 230], [132, 118, 110], { trou: [210, 216, 216] });
const edmund = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'os', pal: ED_PAL, beard: false, nohat: true }), o || {});
const edmundY = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'os', pal: EDY_PAL, beard: false, nohat: true, hairCap: [52, 40, 32] }), o || {});
const ruth = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'vw', pal: RUTH_PAL, nohat: true, hairCap: [126, 116, 112], bun: true }), o || {});
const tom = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'vm', pal: TOM_PAL, hat: 'cap', hatCol: [54, 60, 78] }), o || {});
const EDF = -Math.PI / 2 + 0.72, RUF = Math.PI / 2 - 0.72;
const CNT = { ex: 0.85, rx: -0.85, z: -1.3 };
// ---- the watch: running until it stops at 3:17 ----
function watchTime(t) { // the time the pocket watch shows: runs fast in the opening until 3:17:00 at 'seventeen', then frozen; runs again after the shop clock moves; freezes at 'stopped'
  if (t < T.watchStop) return { m: 196 + (60 - 9 * (T.watchStop - t)) / 60, s: ((60 - 9 * (T.watchStop - t)) % 60 + 60) % 60 };
  if (t < tw('wall,')) return { m: 197, s: 0 };
  if (t < T.stopped) { const u = (t - tw('wall,')) / (T.stopped - tw('wall,')); const secs = lerp(0, 0, u); return { m: 196 + (60 - 6 * (T.stopped - t)) / 60, s: ((60 - 6 * (T.stopped - t)) % 60 + 60) % 60 }; }
  return { m: 197, s: 0 };
}
// the shop clock's reading (minutes since 12:00): 2:17 when he's counting the hour left, ... 3:17 on 'reached three seventeen'
function shopMinutes(t) {
  if (t < T.hourLeft) return 2 * 60 + 17; if (t < T.reached) return lerp(2 * 60 + 17, 3 * 60 + 14, ss(T.hourLeft + 1, tw('wall,') - 0.2, t)) + 0;
  return 3 * 60 + (t < T.reached + 0.9 ? 14 + 3 * ss(T.reached - 0.2, T.reached + 1.5, t) : 17);
}
function shopSeconds(t) { return Math.floor(t * 1.0) % 60; }
// ---- people ----
function ruthPresent(t) {
  let S = ruth([0, 0, 0], 0); S.vis = 0;
  if (t >= 8.9 && t < 14.5) { // outside, in the rain, under a red umbrella
    const w = walk(t, [[8.9, -7.5, -1.4], [12.6, 0.9, -1.5], [13.4, 1.65, -2.9]], 'move', 0, 0.95); S = ruth(w.pos, w.phi, { m: w.m, ph: w.ph, nohat: true, prop: 'umbrella', umbCol: [168, 46, 46] }); if (t > 12.6) { S.phi = lerp(w.phi, 0, 0); S.phi = Math.atan2(1.65 - 0.9, -2.9 + 1.5); }
    S.hR = [0.1, 1.05, 0.2]; S.hL = [-0.12, 0.72, 0.25]; S.k = 1; S.expr = { look: [0.4, -0.1] }; if (t > 13.5) { S.vis = 1 - ss(13.9, 14.3, t); }
  } else if (t >= 14.5 && t < FLASH0) { // enters the shop, walks to the counter, stands, speaks, hands over the watch
    const w = walk(t, [[14.5, -4.9, 0.9], [15.3, -3.6, 0.9], [17.0, -2.6, -0.4], [20.0, CNT.rx, CNT.z]], 'move', 0, 1.0);
    S = ruth(w.pos, w.phi, { m: w.m, ph: w.ph }); const arrived = t >= 20.0; if (arrived) { S.phi = RUF; } else if (t > 19.4) S.phi = angL(w.phi, RUF, ss(19.4, 20.0, t));
    S.hR = [0.1, 0.9, 0.25]; S.hL = [-0.1, 0.9, 0.2]; S.expr = { look: [0.5, 0] };
    if (t > 15.3 && t < 17.0) S.expr = { look: [0.6, 0.2] };
    if (t >= T.woman && t < T.said) { S.hR = [0.15, 0.9, 0.3]; }
    if (t >= T.said && t < T.never - 0.3) { S.mopen = 0; S.expr = { look: [0.7, 0], mopen: talk(t, T.said, T.opened - 2, 0.35) }; const e = ss(T.said + 0.7, T.said + 1.4, t); S.hR = [0.1, lerp(0.9, 1.08, e), lerp(0.25, 0.5, e)]; if (t > T.said + 1.4) S.prop = 'watch'; S.watchT = { m: 197, s: 0 }; }
    if (t >= T.said + 2.4 && t < T.opened) { S.expr = { look: [0.7, 0], sad: 0.25, mopen: talk(t, T.never, T.never + 1.5, 0.35) }; S.prop = 'watch'; const e2 = ss(T.said + 2.0, T.said + 2.7, t); S.hR = [0.1, lerp(1.08, 1.1, e2), lerp(0.5, 0.52, e2)]; }
    if (t >= T.opened - 0.6) { S.prop = null; S.hR = [0.1, 0.9, 0.3]; S.hL = [-0.12, 0.88, 0.25]; S.expr = { look: [0.7, 0.3], sad: 0.2 }; }
  } else if (t >= FLASH1) { // back in the present: she holds the watch, then listens
    S = ruth([CNT.rx, 0, CNT.z], RUF); S.expr = { look: [0.7, 0.2], sad: 0.25 };
    const hold = t < T.stopped + 0.2 ? 1 : 0;
    if (t < T.broken + 1.0) { S.prop = 'watch'; S.watchT = watchTime(t); S.hR = [0.1, 1.15, 0.5]; S.hL = [-0.1, 0.9, 0.2]; if (t >= T.reached && t < T.stopped) { S.hR = [0.08, 1.2, 0.5]; S.expr = { look: [0.4, 0.3], sad: 0.15, wide: 0.25 }; } }
    if (t >= T.stopped && t < T.him + 0.5) { S.expr = { sad: 0.25, wide: 0.2, look: [0.3, 0.3] }; }
    if (t >= T.still && t < T.gift) { S.expr = { closed: ss(T.still, T.still + 0.5, t) * 0.9, sad: 0.35, look: [0, 0] }; S.hR = [0.08, 1.25, 0.45]; }
    if (t >= T.gift - 0.1 && t < T.back - 1.8) { S.expr = { smile: ss(T.gift, T.gift + 0.9, t) * 0.5, sad: 0.25, look: [0.5, 0.2] }; S.tilt = 0.05; }
    if (t >= T.closedCase - 0.2 && t < T.back + 0.2) { S.prop = null; S.hR = [0.15, 1.1, 0.55]; S.expr = { smile: 0.4, sad: 0.2, look: [0.7, 0.1] }; if (t > T.back - 0.2) { S.prop = 'watch'; S.watchT = { m: 197, s: 0 }; S.hR = [0.1, 1.12, 0.5]; } }
    if (t >= T.back + 0.2 && t < T.charge) { S.prop = 'watch'; S.watchT = { m: 197, s: 0 }; S.hR = [0.18, 1.2, 0.3]; S.hL = [-0.1, 1.15, 0.3]; S.expr = { smile: 0.5, sad: 0.2, look: [0.7, 0] }; }
    if (t >= T.charge && t < T.turned + 0.3) { S.prop = 'purse'; const e = ss(T.charge, T.charge + 0.5, t); S.hR = [0.15, lerp(0.9, 1.05, e), lerp(0.2, 0.4, e)]; S.expr = { smile: 0.2, look: [0.7, 0] }; }
    if (t >= T.turned + 0.3 && t < 87.7) { const w = walk(t, [[T.turned + 0.3, CNT.rx, CNT.z], [T.turned + 1.1, -2.6, -0.2], [86.55, -3.7, 0.9], [87.3, -5.0, 0.9]], 'move', 0, 1.0); S = ruth(w.pos, w.phi, { m: w.m, ph: w.ph, prop: 'watch', watchT: { m: 197, s: 0 } }); S.hR = [0.12, 1.1, 0.35]; S.hL = [-0.1, 0.8, 0.2]; S.expr = { smile: 0.5, look: [0.3, 0.1] }; if (t > 86.55) S.vis = 1 - ss(86.7, 87.2, t); }
    if (t >= 87.7) S.vis = 0;
  }
  return S;
}
function ruthEnd(t) { // the last shot: she walks away down the sunlit, rain-washed street
  const S = ruth([0, 0, 0], 0); S.vis = 0; if (t < 88.4) return S; const w = walk(t, [[88.4, 1.0, -2.9], [89.2, 1.4, -1.9], [92, 6.0, -1.5]], 'move', 0, 0.95);
  return ruth(w.pos, w.phi, { vis: 1, m: w.m, ph: w.ph, prop: 'watch', watchT: { m: 197, s: 0 }, hR: [0.12, 1.1, 0.35], hL: [-0.1, 0.8, 0.2], expr: { smile: 0.55, look: [0.2, 0.2] } });
}
function edmundPresent(t) {
  let S = edmund([0, 0, 0], 0); S.vis = 0;
  if (t < 14.9 || (t >= FLASH0 && t < FLASH1)) return S;
  const sitB = (x = 1.0) => { S = edmund([x, 0, -2.5], 0.95, { sit: 1 }); S.hR = [0.1, 1.0, 0.55]; S.hL = [-0.1, 0.98, 0.5]; S.expr = { look: [0.4, -0.5] }; S.bend = 0.18; };
  if (t < 20.0) { sitB(); const lk = ss(15.0, 15.4, t) * (1 - ss(15.8, 16.4, t)); if (t > 15.1 && t < 16.2) S.expr = { look: [-0.7, 0.2] }; if (t >= T.edmund && t < T.edmund + 1.0) S.hy = 0.1; if (t > T.hourLeft - 0.4 && t < T.hourLeft + 1.4) { S.phi = 0.2; S.expr = { look: [-0.7, 0.4], sad: 0.2 }; S.bend = 0; } S.mopen = 0; }
  else if (t < 22.0) { const w = walk(t, [[20.0, 1.0, -2.5], [21.4, CNT.ex, CNT.z]], 'move', 0, 1.0); S = edmund(w.pos, w.phi, { m: w.m, ph: w.ph }); if (t >= 21.4) S.phi = angL(w.phi, EDF, ss(21.4, 21.9, t)); S.hR = [0.1, 0.95, 0.2]; S.hL = [-0.1, 0.9, 0.2]; if (t > 20.1 && t < 21.3) { S.prop = 'key'; S.hR = [0.2, 1.0, 0.4]; } S.expr = { look: [-0.6, 0.2] }; }
  else if (t < FLASH0) { S = edmund([CNT.ex, 0, CNT.z], EDF); S.hR = [0.1, 0.92, 0.25]; S.hL = [-0.1, 0.9, 0.2]; S.expr = { look: [-0.7, 0], mopen: 0 };
    const o = ss(T.opened - 0.3, T.opened + 0.5, t); // leans in over the watch and opens it
    if (t >= T.said + 2.6) { S.hR = [0.12, 1.07, lerp(0.25, 0.5, o)]; S.hL = [-0.12, 1.07, lerp(0.2, 0.46, o)]; S.bend = 0.22 * o; S.expr = { look: [-0.7, 0.9] }; }
    if (t >= T.quiet - 0.2) { S.expr = { look: [-0.7, 0.9], wide: 0.2, sad: 0.2 }; S.bend = 0.3; }
    if (t >= T.inside) { S.bend = 0.34; S.hy = -0.12; S.expr = { look: [-0.5, 1.0], wide: 0.15 }; }
    if (t >= T.hale + 0.3) { S.expr = { look: [-0.3, 0.8], wide: 0.5, sad: 0.2 }; S.bend = 0.15; S.hy = 0; S.hR = [0.1, 0.9, 0.2]; S.hL = [-0.1, 0.9, 0.2]; } }
  else { // present again, after the memory
    S = edmund([CNT.ex, 0, CNT.z], EDF); S.hR = [0.1, 0.92, 0.25]; S.hL = [-0.1, 0.9, 0.2]; S.expr = { look: [-0.7, 0.1], sad: 0.1 };
    if (t >= T.reached && t < T.him) { S.expr = { look: [-0.7, 0.2], smile: 0.1 }; }
    if (t >= T.him && t < T.closedCase - 0.3) { S.expr = { look: [-0.7, 0.2], smile: 0.35, sad: 0.15 }; }
    if (t >= T.closedCase - 0.3 && t < T.back + 0.6) { const e = ss(T.closedCase - 0.3, T.closedCase + 0.4, t); S.hR = [0.12, 1.08, lerp(0.25, 0.55, e)]; S.hL = [-0.12, 1.06, lerp(0.2, 0.5, e)]; S.bend = 0.12; S.expr = { look: [-0.7, 0.4], smile: 0.4 }; if (t >= T.back - 0.5) { S.hR = [0.12, 1.1, 0.7]; S.hL = [-0.1, 0.95, 0.25]; S.prop = 'watch'; S.watchT = { m: 197, s: 0 }; } }
    if (t >= T.charge && t < T.turned) { S.expr = { look: [-0.7, 0], smile: 0.4 }; S.hR = [0.1, 1.25, 0.35]; S.hL = [-0.1, 0.95, 0.2]; const nod = Math.sin(t * 9) * 0.06; S.hy = nod; }
    if (t >= T.turned && t < 89.0) { const w = walk(t, [[T.turned, CNT.ex, CNT.z], [T.turned + 0.9, -2.9, 0.9], [85.8, -3.55, 1.5]], 'move', 0, 1.0); S = edmund(w.pos, w.phi, { m: w.m, ph: w.ph }); if (t >= 85.8) { S.phi = angL(w.phi, EDF, ss(85.8, 86.2, t)); } S.hR = [0.1, 0.95, 0.2]; S.hL = [-0.1, 0.9, 0.2]; S.expr = { look: [-0.4, 0.2], smile: 0.3 }; if (t >= 85.2 && t < 85.9) S.hR = [0.15, 1.4, 0.5]; if (t > 86.3) { S.phi = PI / 2 + 0.3; S.expr = { look: [0.6, 0], smile: 0.5 }; } }
    if (t >= 89.0) S.vis = 0;
  }
  return S;
}
// ---- the memory ----
function edmundMemory(t) { // young Edmund
  let S = edmundY([0, 0, 0], 0); S.vis = 0; if (t < FLASH0 || t >= FLASH1) return S;
  S = edmundY([CNT.ex, 0, CNT.z], EDF); S.hR = [0.1, 0.92, 0.25]; S.hL = [-0.1, 0.9, 0.2]; S.expr = { look: [-0.7, 0.1] };
  if (t >= T.tomN - 0.5 && t < T.madness - 0.8) { S.expr = { look: [-0.7, 0.2], mopen: 0 }; S.hR = [0.1, 1.0, 0.3]; }
  if (t >= T.madness - 0.8 && t < T.madness + 0.6) { S.hy = 0.12 * Math.sin((t - T.madness) * 14) * ss(T.madness - 0.8, T.madness - 0.5, t); S.expr = { look: [-0.7, 0.1], sad: 0.35, mopen: talk(t, T.madness - 0.8, T.madness + 0.3, 0.4) }; S.hR = [0.3, 1.2, 0.35]; S.hL = [-0.3, 1.1, 0.3]; }
  if (t >= T.madness + 0.6 && t < T.built - 0.2) { S.expr = { look: [-0.7, 0.3], sad: 0.25 }; if (t > T.give) { S.expr = { look: [-0.7, 0.2], sad: 0.3 }; S.hR = [0.1, 1.0, 0.3]; } }
  if (t >= T.built - 0.2) { const w = walk(t, [[T.built - 0.2, CNT.ex, CNT.z], [T.built + 0.7, 1.0, -2.5]], 'move', 0, 1.0); S = edmundY(w.pos, w.phi, { m: w.m, ph: w.ph }); if (t >= T.built + 0.7) { S = edmundY([1.0, 0, -2.5], 0.95, { sit: 1, bend: 0.2 }); S.hR = [0.1, 1.0, 0.55 + 0.03 * Math.sin(t * 5)]; S.hL = [-0.1, 0.98, 0.5]; S.expr = { look: [0.6, -0.7] }; } }
  if (t >= T.exactly - 0.5) S.vis = 0; // the hospital and the gears follow
  return S;
}
function tomMemory(t) {
  let S = tom([0, 0, 0], 0); S.vis = 0; if (t < FLASH0 || t >= FLASH1) return S;
  S = tom([CNT.rx, 0, CNT.z], RUF, { sit: 1 }); S.hR = [0.15, 1.0, 0.45]; S.hL = [-0.15, 0.98, 0.4]; S.expr = { sad: 0.45, look: [0.7, 0.2] };
  if (t >= T.tomN + 0.2) S.expr = { sad: 0.5, look: [0.7, 0.2], mopen: talk(t, T.tomN + 0.2, T.tomN + 0.2, 0) };
  if (t >= 41.0 && t < T.madness - 1.2) { S.expr = { sad: 0.5, look: [0.7, 0.3], mopen: talk(t, 41.0, 44.2, 0.35) }; S.hR = [0.2, 1.06, 0.5 + 0.1 * Math.sin(t * 2)]; }
  if (t >= 46.1 && t < T.give - 0.2) { S.expr = { sad: 0.55, look: [0.7, 0.1], mopen: talk(t, 46.3, 54.2, 0.38) }; const g = Math.sin(t * 2.6) * 0.5 + 0.5; S.hR = [0.2, lerp(1.1, 1.3, g), 0.45]; S.hL = [-0.2, 1.0, 0.4]; if (t > 47.2 && t < 50.4) { S.hy = 0.05; } if (t > 50.0 && t < 52.2) { S.bend = 0.18; S.hR = [0.1, 1.0, 0.35]; S.expr = { sad: 0.7, look: [0.5, 0.7], mopen: talk(t, 50.2, 52.0, 0.25) }; } }
  if (t >= T.give - 0.2 && t < T.built - 0.5) { S.expr = { sad: 0.5, look: [0.7, 0.1], mopen: talk(t, T.give, T.through, 0.35) }; const e = ss(T.give + 0.6, T.give + 1.3, t); S.hR = [0.15, lerp(1.0, 1.1, e), lerp(0.4, 0.62, e)]; S.hL = [-0.15, 1.0, 0.4]; }
  if (t >= T.built - 0.5 && t < T.built + 0.4) { S.expr = { sad: 0.3, smile: 0.2, look: [0.7, 0.2] }; }
  if (t >= T.built + 0.4) S.vis = 1 - ss(T.built + 0.4, T.built + 1.0, t);
  if (t >= T.exactly - 0.5) S.vis = 0;
  return S;
}
function tomHospital(t) { const S = tom([0.0, 0, -1.5], 0.35, { prop: 'bundle', hR: [0.22, 1.0, 0.35], hL: [-0.12, 0.92, 0.3] }); S.vis = t >= tw('minute#1') - 0.9 && t < T.wall - 0.2 ? 1 : 0; S.hatCol = [54, 60, 78]; S.expr = { smile: 0.55, look: [0.2, -0.7] }; S.hy = -0.1; S.nohat = true; S.hairCap = [76, 60, 48]; return S; }
function tomGhost(t) { const S = tom([-0.45, 0, -1.2], 0.2, { sit: 0 }); S.vis = 0.35 * ss(T.him - 1.0, T.him - 0.2, t) * (1 - ss(T.him + 0.6, T.him + 1.4, t)); S.expr = { smile: 0.45, sad: 0.1, look: [0.4, 0.2] }; S.hR = [0.1, 0.9, 0.2]; S.hL = [-0.1, 0.9, 0.2]; return S; }
// ---- the montage: Ruth at a desk, in a kitchen, in a hospital corridor ----
function ruthMontage(t) {
  const a = T.desks - 0.35, b = T.kitchens - 0.4, c = T.hospital - 0.35, d = T.still - 0.1; let S = ruth([0, 0, 0], 0); S.vis = 0;
  if (t >= a && t < b) { S = ruth([0.2, 0, -2.5], 0.12, { pal: RUTH_OFFICE, hairCap: RUTH_OFFICE.hair, sit: 1, prop: 'pen', k: 1 }); const wr = t < T.desks + 0.55 ? 1 : 0; S.hR = [0.15, 0.9, 0.55 + 0.04 * Math.sin(t * 14) * wr]; S.hL = [-0.2, 0.88, 0.5]; S.bend = 0.2 * (wr || 0); S.expr = { look: [-0.1, -0.8] }; if (!wr) { S.hy = 0.0; S.expr = { look: [0.1, 0.5], wide: 0.15 }; } }
  else if (t >= b && t < c) { S = ruth([0.3, 0, -2.4], 0.1, { pal: RUTH_KITCHEN, hairCap: RUTH_KITCHEN.hair, prop: 'ladle' }); const st = t < T.kitchens + 0.5 ? 1 : 0; S.hR = [0.05 + 0.08 * Math.sin(t * 9) * st, 1.0, 0.8]; S.hL = [-0.2, 0.9, 0.4]; S.expr = { look: [0.0, -0.8] }; if (!st) { S.hy = 0.0; S.expr = { look: [0.1, 0.5], wide: 0.15 }; } }
  else if (t >= c && t < T.still) { const w = walk(t, [[c, 0.05, -9.0], [T.hospital + 0.6, 0.05, -1.3]], 0, 0, 1.0); S = ruth(w.pos, 0, { pal: RUTH_NURSE, nohat: false, hatCol: [238, 242, 240], m: w.m, ph: w.ph, prop: 'plate' }); S.hR = [0.2, 1.05, 0.4]; S.hL = [-0.2, 1.05, 0.4]; S.expr = { look: [0, -0.2] }; if (t >= T.hospital + 0.6) S.expr = { look: [0.1, 0.5], wide: 0.2 }; }
  return S;
}
function ruthKitchenDawn(t) { // the young Ruth the father worries about: before dawn, and after dark
  const S = ruth([0.3, 0, -2.4], 0.1, { pal: RUTH_YOUNG, hairCap: RUTH_YOUNG.hair, k: 1, prop: 'ladle' }); S.vis = t >= T.dawn - 0.3 && t < T.little - 0.2 ? 1 : 0; S.hR = [0.05 + 0.08 * Math.sin(t * 8), 1.0, 0.8]; S.hL = [-0.2, 0.9, 0.4]; S.expr = { sad: 0.25, look: [0.0, -0.8] }; if (t >= T.dark - 0.1) { S.tilt = 0.08; S.hy = 0.15; S.expr = { sad: 0.4, look: [0, -0.8] }; } return S;
}
