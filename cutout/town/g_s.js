// IN THIS TOWN — who is where, when
'use strict';
const PI = Math.PI;
const base = (pos, phi, o) => Object.assign({ vis: 1, pos, phi, m: 0, ph: 0, sit: 0, hy: 0, tilt: 0, expr: {}, k: 1, short: true }, o || {});
const talk = (t, a, b, amp = 0.5) => t > a && t < b ? amp * (0.5 + 0.5 * Math.sin(t * 9.3 + Math.sin(t * 3.7) * 2)) : 0;
const T = {
  lie: tw('lie'), cracks: tw('cracks'), spider: tw('spiderweb'), showed: tw('showed'), mayor: tw('mayor'), roads: tw('roads'), crack1: tw('crack'), dollar: tw('dollar'), shattered: tw('shattered'),
  influencer: tw('influencer'), crack2: tw('crack#1'), rider: tw('rider'), crack3: tw('crack#2'), me: tw('me'), dani: tw('dani'), perfect: tw('perfect'), clean: tw('clean'), election: tw('election'), run: tw('run'),
  stood: tw('stood'), whole: tw('whole'), spotless: tw('spotless'), kofi: tw('kofi'), sleeve: tw('sleeve'), whispered: tw('whispered'), coming: tw('coming'), left: tw('left'), called: tw('called#1'),
  looked: tw('looked'), yes: tw('yes'), crack4: tw('crack#3'), line: tw('line'), saw: tw('saw'), spoke: tw('spoke'), lifted: tw('lifted'), cracked: tw('cracked'), mine: tw('mine'), fine: tw('fine'),
  oneByOne: tw('one#1'), greed: tw('greed'), protecting: tw('protecting'), used: tw('used'), meant: tw('mean'), now: tw('now'), loved: tw('loved'),
};
const PALF = (coat, hair, skin, trou, extra) => Object.assign({ coat, coatD: coat.map(v => v * 0.72), trou, skin, boot: [36, 34, 38], trim: [220, 220, 220], hair, gold: [210, 180, 90] }, extra || {});
const DANI_PAL = PALF([236, 188, 44], [30, 22, 20], [128, 86, 62], [52, 72, 120], { boot: [240, 240, 240] });
const KOFI_PAL = PALF([196, 64, 52], [26, 20, 18], [122, 82, 58], [60, 80, 120], { boot: [230, 230, 230] });
const MAYOR_PAL = PALF([58, 62, 80], [150, 150, 154], [196, 150, 120], [50, 54, 70], { boot: [30, 28, 28] });
const TASHA_PAL = PALF([232, 120, 170], [60, 30, 24], [210, 160, 126], [40, 40, 46], { boot: [250, 250, 250] });
const RIDER_PAL = PALF([240, 130, 40], [30, 26, 24], [150, 104, 78], [40, 44, 56], { boot: [30, 30, 32] });
const WOMAN_PAL = PALF([70, 130, 110], [90, 70, 60], [176, 128, 96], [60, 60, 70], { boot: [60, 40, 30] });
const CROWD_COATS = [[84, 140, 200], [190, 90, 80], [96, 160, 110], [220, 170, 70], [140, 100, 170], [70, 76, 90], [200, 120, 150], [120, 170, 170], [230, 230, 224], [160, 110, 70]];
const SKINS = [[196, 150, 118], [140, 96, 70], [220, 176, 140], [112, 74, 54], [176, 128, 98]];
const dani = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'vw', pal: DANI_PAL, nohat: true, hairCap: DANI_PAL.hair, bun: true }), o || {});
const kofi = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'vm', pal: KOFI_PAL, nohat: true, hairCap: KOFI_PAL.hair, k: 0.62 }), o || {});
const mayor = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'vm', pal: MAYOR_PAL, nohat: true, hairCap: MAYOR_PAL.hair }), o || {});
const tasha = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'vw', pal: TASHA_PAL, nohat: true, hairCap: TASHA_PAL.hair, bun: true }), o || {});
const rider = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'vm', pal: RIDER_PAL, hat: 'cap', hatCol: [30, 30, 36] }), o || {});
const woman = (pos, phi, o) => Object.assign(base(pos, phi, { kind: 'vw', pal: WOMAN_PAL, nohat: true, hairCap: WOMAN_PAL.hair, bun: true }), o || {});
// ---- crowd: milling around the square, then an audience with its back to us ----
const CR = [[-3.4, 0.6, 0], [-2.5, 1.6, 1], [-1.9, 0.5, 2], [2.0, 1.4, 3], [2.4, 0.4, 4], [3.1, 1.6, 5], [4.0, 0.6, 6], [-4.2, 1.5, 7]];
function crowd(t) {
  const out = []; const aud = ss(T.stood - 0.4, T.stood + 0.2, t); // 0 = milling, 1 = audience facing the stage
  CR.forEach(([x, z, i]) => {
    const pal = PALF(CROWD_COATS[i % 10], [40 + 20 * (i % 3), 30, 26], SKINS[i % 5], [50 + 20 * (i % 4), 60, 90]);
    const face = lerp(0.25 * Math.sin(i * 2.1), PI, aud) + 0.04 * Math.sin(t * 0.9 + i);
    const S = base([x + 0.18 * Math.sin(t * 0.5 + i), 0, z - (aud > 0.5 ? 0.6 : 0)], face, { kind: i % 2 ? 'vm' : 'vw', pal, nohat: true, hairCap: pal.hair, bun: i % 2 === 0, prop: 'phone', crack: 0, phoneSeed: 5 + i, k: 0.97 + 0.03 * (i % 3) });
    S.hy = 0.1 * Math.sin(t * 0.8 + i); S.hR = [0.3, 1.0, 0.3]; S.hL = [-0.3, 0.62, 0.08];
    // phones crack through the story: mostly broken from the start; the audience raises them at the end
    S.crack = i === 3 ? 0 : 0.5 + 0.1 * (i % 4); if (i === 3 && t > T.cracks) S.crack = ss(T.cracks, T.cracks + 0.1, t) * 0.0;
    const up = ss(T.oneByOne, T.oneByOne + 2.0, t); S.hR = [lerp(0.3, 0.2, up), lerp(1.0, 1.5, up), 0.3]; if (up > 0.5) { S.crack = 0.9; }
    if (t > T.crack1 - 0.4 && t < T.dollar) S.hy += 0.15;
    out.push(S);
  });
  return out;
}
function moodAt(t, a, b) { return t > a && t < b; }
function mayorState(t) {
  const S = mayor([0.0, 0.5, -3.05], 0.0, { vis: ss(T.mayor - 0.6, T.mayor - 0.3, t) * (1 - ss(T.influencer - 0.4, T.influencer - 0.1, t)), prop: 'phone' });
  S.crack = t < T.crack1 ? 0 : t < T.shattered ? 0.4 : 1; S.phoneSeed = 11; S.hR = [0.32, 1.02, 0.32]; S.hL = [-0.3, 0.62, 0.08];
  S.expr = { smile: t < T.dollar ? 0.6 : 0, wide: ss(T.shattered, T.shattered + 0.3, t), mopen: talk(t, T.mayor, T.crack1 - 0.2, 0.6) + talk(t, T.dollar - 1.2, T.dollar + 0.3, 0.6) + (t > T.shattered ? 0.5 : 0) };
  S.hy = 0.05 * Math.sin(t * 1.2); return S;
}
function tashaState(t) {
  const S = tasha([-0.9, 0, 0.7], 0.12, { vis: ss(T.influencer - 0.3, T.influencer, t) * (1 - ss(T.rider - 0.3, T.rider, t)), prop: 'phone' });
  S.crack = t < T.crack2 ? 0 : 0.5 + 0.5 * ss(T.crack2, T.crack2 + 0.5, t); S.phoneSeed = 21; S.hR = [0.32, 1.1, 0.32]; S.hL = [-0.3, 0.62, 0.08]; S.hy = 0.08 * Math.sin(t * 1.5);
  S.expr = { smile: 0.9, mopen: talk(t, T.influencer, T.crack2 - 0.2, 0.55), wide: ss(T.crack2, T.crack2 + 0.2, t) * 0.6 }; return S;
}
function riderState(t) {
  const S = rider([0.9, 0, 0.7], -0.15, { vis: ss(T.rider - 0.3, T.rider, t) * (1 - ss(T.me - 0.5, T.me - 0.2, t)), prop: 'phone' });
  S.crack = t < T.crack3 ? 0 : 0.5 + 0.5 * ss(T.crack3, T.crack3 + 0.5, t); S.phoneSeed = 31; S.hR = [0.32, 1.05, 0.28]; S.hL = [-0.3, 0.62, 0.08];
  S.expr = { mopen: talk(t, T.rider, T.crack3 - 0.2, 0.55), wide: ss(T.crack3, T.crack3 + 0.2, t) * 0.7 }; return S;
}
function daniState(t) {
  const onStage = t >= T.stood - 0.2;
  const S = dani(onStage ? [0.55, 0.5, -3.1] : [-1.1, 0, 0.35], onStage ? 0.15 : 0.1, { vis: ss(T.me - 0.4, T.me - 0.2, t), prop: 'phone' });
  S.crack = t < T.crack4 ? 0 : 1; S.phoneSeed = 41; S.hR = [0.32, 1.0, 0.3]; S.hL = [-0.3, 0.62, 0.08];
  const sad = ss(T.sleeve, T.whispered, t) * (1 - ss(T.cracked, T.cracked + 1, t)), soft = ss(T.left, T.called + 1, t);
  S.expr = { smile: (t < T.sleeve ? 0.35 : 0) + (t > T.meant ? 0.3 : 0), sad: Math.max(sad, soft * 0.6, ss(T.crack4, T.crack4 + 0.3, t) * 0.7), mopen: talk(t, T.me, T.run, 0.5) + talk(t, T.stood, T.sleeve - 0.3, 0.5) + talk(t, T.yes - 0.1, T.yes + 0.5, 0.45) + talk(t, T.looked, T.yes - 0.1, 0.35), wide: ss(T.crack4, T.crack4 + 0.15, t) * 0.5, look: [0, -0.1] };
  if (t > T.sleeve - 0.2 && t < T.crack4) { S.hy = -0.35; S.hR = [0.32, 1.0, 0.3]; } if (t > T.protecting) { S.hy = -0.25; S.hL = [-0.2, 0.7, 0.3]; }
  S.hy = (S.hy || 0) + 0.04 * Math.sin(t * 1.1); return S;
}
function kofiState(t) {
  const S = kofi([-0.15, 0.5, -3.1], 0.12, { vis: ss(T.stood + 1.0, T.kofi - 0.3, t) });
  const pull = ss(T.sleeve - 0.5, T.sleeve, t); S.hR = [lerp(0.3, 0.3, pull), lerp(0.62, 1.0, pull), lerp(0.08, 0.35, pull)]; S.hL = [-0.3, 0.62, 0.08];
  S.hy = 0.35 * ss(T.sleeve - 0.3, T.sleeve, t);
  S.expr = { sad: ss(T.whispered, T.coming, t) * 0.8, wide: 0.25, mopen: talk(t, T.whispered, T.coming + 0.9, 0.5), look: [0.3, 0.3] }; return S;
}
function womanState(t) {
  const S = woman([-0.6, 0, 1.1], 0.14, { vis: ss(T.spoke - 0.3, T.spoke, t), prop: 'phone' });
  const up = ss(T.lifted - 0.3, T.lifted + 0.4, t); S.hR = [0.42, lerp(0.85, 1.12, up), 0.3]; S.hL = [-0.3, 0.62, 0.08]; S.crack = 1; S.phoneSeed = 51;
  S.expr = { sad: 0.5, mopen: talk(t, T.mine, T.fine + 0.6, 0.5) }; S.hy = 0.05 * Math.sin(t * 1.3); return S;
}
function allChars(t) { return [mayorState(t), tashaState(t), riderState(t), daniState(t), kofiState(t), womanState(t), ...crowd(t)]; }
