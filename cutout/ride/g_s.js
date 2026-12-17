// THE 2:07 AM RIDE REQUEST — who is where, when
'use strict';
const PI = Math.PI;
const talk = (t, a, b, amp = 0.5) => t > a && t < b ? amp * (0.5 + 0.5 * Math.sin(t * 9.3 + Math.sin(t * 3.7) * 2)) : 0;
const T = {
  seven: tw('seven'), request: tw('request'), address: tw('address'), house: tw('house'), mama: tw('mama'), nights: tw('nights'), toyota: tw('toyota'), dash: tw('dashboard'), buzz: tw('buzzing'),
  mother: tw('mother'), seventy: tw('seventy-six'), forgot: tw('forgot'), names: tw('names'), faces: tw('faces'), even: tw('even'), cancelled: tw('cancelled'), doorbell: tw('doorbell'), wide: tw('wide'),
  accepted: tw('accepted'), faster: tw('faster'), curb: tw('curb'), slippers: tw('slippers'), cardigan: tw('cardigan'), handbag: tw('handbag'), climbed: tw('climbed'), queen: tw('queen'), evening: tw('evening'),
  home: tw('home'), worries: tw('worries'), late: tw('late'), know: tw('know'), tell: tw('tell'), maam: tw("ma'am"), longway: tw('long'), ring: tw('ring'), sleeping: tw('sleeping'), glass: tw('glass'),
  drives: tw('drives'), thinks: tw('thinks'), sunrise: tw('sunrise'), slept: tw('slept'), father: tw('father'), died: tw('died'), tight: tw('tightened'), wheel: tw('wheel'), boy: tw('boy'), tip: tw('tip'),
  laughed: tw('laughed'), wiped: tw('wiped'), eyes: tw('eyes'), three: tw('three'), walked: tw('walked'), front: tw('front#1'), stranger: tw('stranger'), morning: tw('morning#1'), app: tw('app'), review: tw('review'),
  five: tw('five'), note: tw('note'), typed: tw('typed'), thank: tw('thank'), tundeEnd: tw('tunde#3'), known: tw('known'), whole: tw('whole'),
};
const base = (pos, phi, o) => Object.assign({ vis: 1, pos, phi, m: 0, ph: 0, sit: 0, hy: 0, tilt: 0, expr: {}, k: 1, short: true, mod: true, kind: 'so' }, o || {});
const TUNDE_PAL = { coat: [34, 52, 96], coatD: [22, 36, 70], trou: [62, 92, 142], skin: [112, 76, 56], boot: [34, 34, 40], trim: [34, 52, 96], hair: [20, 16, 16], gold: [200, 170, 80] };
const MAMA_PAL = { coat: [138, 74, 112], coatD: [96, 48, 78], trou: [66, 58, 86], skin: [128, 88, 64], boot: [210, 150, 160], trim: [240, 230, 220], hair: [96, 96, 104], gold: [200, 170, 80] };
const tunde = (pos, phi, o) => base(pos, phi, Object.assign({ pal: TUNDE_PAL, sex: 'm', garment: 'hoodie', hs: 'fade', stubble: true }, o || {}));
const mama = (pos, phi, o) => base(pos, phi, Object.assign({ pal: MAMA_PAL, sex: 'f', garment: 'dress', hs: 'scarf', scarf: [40, 150, 150], glasses: true, age: true, k: 0.94, stripe: null }, o || {}));
// ---------- the cab (Tunde drives, Mama on the back bench) ----------
function tundeCab(t) {
  const S = tunde([0.45, 0.0, 0.08], 0, { sit: 1, hands: 'wheel', shake: 0 });
  const sad = ss(T.tell - 0.6, T.tell, t) * (1 - ss(T.maam - 0.2, T.maam + 0.4, t)) + ss(T.died, T.died + 0.4, t) * (1 - ss(T.boy, T.boy + 0.6, t));
  const lau = ss(T.laughed, T.laughed + 0.3, t);
  S.expr = { sad: Math.max(sad * 0.8, ss(T.even, T.even + 0.4, t) * (1 - ss(T.cancelled - 0.3, T.cancelled, t)) * 0.7), tear: ss(T.tight, T.wiped, t) * 0.8 * (1 - ss(T.wiped + 0.8, T.eyes + 0.6, t)), laugh: lau * 0.5, smile: ss(T.maam - 0.3, T.maam + 0.1, t) * (1 - ss(T.maam + 1.0, T.longway, t)) * 0.5 + lau * 0.3, worry: ss(T.faster - 0.5, T.faster, t) * (1 - ss(T.curb, T.curb + 1, t)) * 0.8 + ss(T.know, T.know + 0.5, t) * 0.6 * (1 - ss(T.maam - 0.2, T.maam, t)), brow: ss(T.cancelled, T.cancelled + 0.2, t) * 0.5 * (1 - ss(T.doorbell, T.doorbell + 0.3, t)), mopen: talk(t, T.maam, T.maam + 0.8, 0.35) + talk(t, T.laughed + 1.2, T.laughed + 1.9, 0.3), look: [0, -0.1] };
  S.hy = (ss(T.late, T.know, t) * 0.35 - ss(T.know, T.tell, t) * 0.25) * 1 + 0.05 * Math.sin(t * 0.9);
  if (t > T.tight && t < T.wiped) S.hy = 0.04; S.shake = (t > T.tight && t < T.wiped) ? 0.8 : 0;
  return S;
}
function mamaCab(t) {
  const S = mama([-0.45, 0.0, -0.95], 0, { sit: 1, vis: ss(T.climbed + 0.9, T.climbed + 1.1, t) * (t < T.three - 0.5 ? 1 : 0), prop: null });
  const a = T.evening, b = T.late + 0.3;
  S.hR = [0.2, 0.62, 0.42]; S.hL = [-0.2, 0.62, 0.42];
  S.expr = { smile: 0.55 * ss(T.climbed + 1, T.queen, t) * (1 - ss(T.thinks, T.thinks + 0.5, t)) + 0.35, mopen: talk(t, T.evening, T.evening + 1.4, 0.45) + talk(t, T.home, T.late + 0.6, 0.45) + talk(t, T.drives, T.sunrise + 4.2, 0.45) + talk(t, T.boy, T.tip + 2.2, 0.45), sad: ss(T.slept, T.father, t) * 0.7 * (1 - ss(T.boy - 0.2, T.boy, t)), smirk: 0, brow: ss(T.know - 0.3, T.know, t) * 0.4 * (1 - ss(T.tell, T.tell + 0.3, t)), look: [0.1, 0.05] };
  S.hy = 0.12 * Math.sin(t * 0.7) + (t > T.drives ? -0.15 : 0);
  S.tilt = 0.05 * Math.sin(t * 0.6); return S;
}
// ---------- the street at the curb and the front door ----------
const CAR = { stopX: 2.3, z: 0.2 };
function carX(t) { const a = T.handbag + 0.6, b = T.climbed - 0.1; if (t < a) return -16; const u = clamp((t - a) / (b - a), 0, 1); return lerp(-16, CAR.stopX, 1 - Math.pow(1 - u, 2.2)); }
function mamaStreet(t) {
  const wk = walk(t, [[0, -1.0, -1.85], [T.climbed - 0.2, -1.0, -1.85], [T.climbed + 0.9, CAR.stopX - 0.5, -1.5]], 'move');
  const S = mama(wk.pos, t < T.climbed - 0.2 ? 0.05 : wk.phi, { m: wk.m, ph: wk.ph, vis: ss(T.curb - 0.6, T.curb - 0.4, t) * (1 - ss(T.climbed + 0.75, T.climbed + 0.9, t)), prop: 'purse' });
  S.hR = [0.3, 0.8, 0.32]; S.hL = [-0.3, 0.8, 0.32];
  S.expr = { smile: 0.25 * ss(T.cardigan, T.handbag, t) + 0.15, worry: 0, look: [0, 0.1] }; S.hy = 0.1 * Math.sin(t * 0.8); return S;
}
function mamaDoor(t) {
  // the walk back: at "three" they leave the car; at "front" she walks up the path alone; at "morning" she stands in the door
  const a = T.three, b = T.front + 0.3;
  const wk = walk(t, [[0, 1.6, -1.5], [a, 1.6, -1.5], [a + 1.6, 0.35, -2.8], [b - 0.5, 0.35, -3.0], [b + 1.2, 0.0, -3.9], [b + 4.0, 0.0, -5.75]], 'move');
  const S = mama(wk.pos, wk.m > 0 ? wk.phi : (t < a + 1.6 ? 0 : t < b ? 0.1 : PI), { m: wk.m, ph: wk.ph, vis: ss(T.three - 0.2, T.three, t) * (1 - ss(T.review - 0.8, T.review - 0.5, t)) });
  S.hR = [0.3, 0.8, 0.3]; S.hL = [-0.3, 0.62, 0.08];
  if (t > T.three && t < T.stranger) { S.hy = 0.1; }
  S.expr = { smile: 0.55, look: [0, 0] }; return S;
}
function tundeDoor(t) {
  const a = T.three;
  const wk = walk(t, [[0, 2.0, -0.9], [a, 2.0, -0.9], [a + 1.6, -0.4, -2.8], [a + 8, -0.4, -2.8]], 'move');
  const S = tunde(wk.pos, wk.m > 0 ? wk.phi : 0.05, { m: wk.m, ph: wk.ph, vis: ss(T.three - 0.2, T.three, t) * (1 - ss(T.review - 0.8, T.review - 0.5, t)) });
  S.hR = [0.3, 0.7, 0.1]; S.hL = [-0.3, 0.62, 0.08];
  S.expr = { sad: 0.15, smile: ss(T.stranger - 0.4, T.stranger, t) * 0.4, tear: ss(T.three, T.stranger, t) * 0.5, look: [0, 0] }; S.hy = 0.05 * Math.sin(t * 0.9); return S;
}
function mamaMorning(t) {
  const S = mama([0.0, 0.14, -5.65], 0, { vis: ss(T.known - 0.6, T.known - 0.3, t) });
  S.hR = [0.3, 1.25 - 0.15 * Math.sin(t * 5), 0.15]; S.hL = [-0.3, 0.62, 0.08]; S.expr = { smile: 0.9, tear: 0.0, mopen: 0, look: [0, 0] }; S.hy = 0.05 * Math.sin(t * 0.8); S.crack = 0; return S;
}
function charsFor(sc, t) {
  if (sc === 'cab') return [tundeCab(t), mamaCab(t)];
  if (sc === 'house') return t < T.climbed + 1.2 ? [mamaStreet(t)] : t < T.review ? [mamaDoor(t), tundeDoor(t)] : [mamaMorning(t)];
  return [];
}
