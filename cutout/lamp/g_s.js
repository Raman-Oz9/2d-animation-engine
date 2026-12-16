// THE LAMP-LIGHTER — who is where, when (Osei, the Baron's son, villagers, the goat)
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

const LADY = y => [LX + 0.45, y, LZ + 1.12 - (y / 3.15) * 0.88 + 0.28];
const TOMAS_PAL = { coat: [92, 98, 108], coatD: [66, 72, 82], trou: [58, 56, 60], skin: [196, 150, 116], hair: [170, 170, 176], trim: [140, 146, 156] };
const lampLit = t => t < 9.9 ? 0 : t < 16.0 ? ss(9.9, 10.3, t) : t < 17.9 ? 0 : t < 45 ? ss(17.9, 18.3, t) : t < 59.9 ? 0 : ss(60.3, 60.7, t);
const lampVisA = t => (t >= 52.8 && t < 60.5) ? ss(59.9, 60.4, t) : 1;
const electricLamps = t => [-34, -28, -22, -16, 16, 22, 28, 34].map((x, k) => ({ x, lit: ss(1.1 + 0.32 * (k % 4 + (x > 0 ? 0.5 : 0)), 1.5 + 0.32 * (k % 4 + (x > 0 ? 0.5 : 0)), t) * (t < 45 || t > 60 ? 1 : 0) }));
const fortyLamps = t => { const a = []; for (let k = 1; k <= 20; k++) for (const sg of [-1, 1]) { const x = sg * 3.2 * k; a.push({ x, vis: t >= 67.0, lit: ss(68.2 + 0.075 * k, 68.7 + 0.075 * k, t) }); } return a; };
function tomasS(t) {
  const O = { kind: 'os', pal: TOMAS_PAL, beard: false }; let S = base([0, 0, 0], PI / 2, O); S.vis = 0;
  const sit = (x = 1.15) => { S = base([x, 0, -1.6], -0.8, Object.assign({ sit: 1 }, O)); S.hR = null; S.hL = null; S.expr = { look: [-0.6, 0.3] }; };
  if (t >= 7.9 && t < 15.6) {
    if (t < 11.0) { const w = walk(t, [[7.9, -5.6, -1.0], [9.4, -1.0, -1.0]], PI / 2, 0, 0.9); S = Object.assign(base(w.pos, PI / 2, O), { m: w.m, ph: w.ph }); S.pole = 1;
      const r = ss(9.4, 9.95, t) * (1 - ss(10.7, 11.0, t)); S.hR = [0.2, lerp(0.9, 1.3, r), lerp(0.1, 0.25, r)]; S.hL = [0.2, lerp(1.0, 2.0, r), lerp(0.25, 0.5, r)]; S.pole = t > 9.95 && t < 10.9 ? 2 : 1; S.expr = { look: [0.6, 0.6 * r] }; if (r > 0.3) { S.hy = -0.1; } }
    else if (t < 11.6) { const w = walk(t, [[11.0, -1.0, -1.0], [11.6, 1.15, -1.6]], 'move', 0, 0.9); S = Object.assign(base(w.pos, w.phi, O), { m: w.m, ph: w.ph }); }
    else sit(); if (t >= 13.4 && t < 15.6) S.expr = { look: [-0.5, 0.2], mopen: talk(t, 14.3, 14.9, 0.2) };
  } else if (t >= 15.6 && t < 19.2) {
    const c = ss(16.1, 17.7, t), d = ss(18.3, 19.1, t); const h = c * (1 - d) * 2.55;
    if (t < 16.1) S = Object.assign(base([0.45, 0, 1.15], PI, O), { vis: 1 });
    else { const p = LADY(h); S = Object.assign(base(p, PI, O), { m: (t > 16.1 && t < 17.7) || (t > 18.3 && t < 19.1) ? 1 : 0, ph: h / 0.3 * PI }); S.hR = [0.3, 1.85, 0.3]; S.hL = [-0.3, 1.9, 0.3]; S.expr = { look: [0, 0.8] }; S.hy = 0; }
    if (t > 17.5 && t < 18.3) S.hR = [0.2, 1.75, 0.55];
    if (t >= 17.9 && t < 18.3) S.hR = [0.1, 1.7, 0.7];
  } else if (t >= 19.2 && t < 21.7) { sit(); S.expr = { look: [-0.6, 0.5] }; }
  else if (t >= 21.7 && t < 22.9) { S = base([-0.8, 0, -0.5], PI / 2, O); S.hR = [0.25, 0.95, 0.4]; S.hL = [-0.25, 0.95, 0.4]; S.expr = { sad: 0.1, look: [0.6, 0] }; S.hy = 0; const e = ss(21.7, 22.3, t); S.tilt = -0.04 * e; }
  else if (t >= 22.9 && t < 25.9) { S = base([-3.2, 0, -2.4], -PI / 2, O); S.hR = [0.25, 0.9, 0.2]; S.hL = [-0.25, 0.9, 0.2]; const rc = ss(24.0, 24.5, t); S.hR = [0.15, lerp(0.9, 1.05, rc), lerp(0.2, 0.5, rc)]; if (t > 24.3) S.prop = 'envelope'; const fl = ss(24.8, 25.1, t); if (fl > 0) { S.hR = [0.0, 1.15, 0.35]; S.hL = [0.0, 1.1, 0.35]; S.phi = -PI / 2 + 0.9 * fl; S.expr = { sad: 0.3, look: [0, 0.2] }; } if (t >= 25.3) S.expr.sad = 0.5; }
  else if (t >= 25.9 && t < 45.0) { sit(); const lk = t < 31.0 ? [-0.6, 0.5] : [0.6, 0.2]; S.expr = { look: lk }; if (t >= 31.0 && t < 33.0) { S.phi = 0.5; S.hy = 0; } if (t >= 33.0 && t < 34.0) { S.expr = { look: [-0.4, 0.9], mopen: talk(t, 33.09, 33.8, 0.3) }; S.tilt = -0.12; S.phi = -0.4; } if (t >= 33.9) { S.expr = { look: [-0.3, 0.9] }; S.tilt = -0.1; } }
  else if (t >= 59.9 && t < 62.0) { sit(); S.expr = { look: [-0.6, 0.5], sad: 0.1 }; }
  else if (t >= 61.95 && t < 63.45) { const w = walk(t, [[61.95, 1.15, -1.6], [62.35, -2.6, -0.8], [62.7, -4.9, -0.9]], 'move', 0, 1.3); S = Object.assign(base(w.pos, w.phi, O), { m: w.m, ph: w.ph }); if (t >= 62.7) { S.phi = -PI / 2; const p = ss(62.7, 63.0, t); S.hR = [0.15, lerp(0.9, 1.1, p), lerp(0.1, 0.62, p)]; S.prop = t < 63.0 ? 'envelope' : null; if (t > 63.1) { S.hR = [0.3, 0.84, 0.1]; } S.expr = { look: [-0.6, 0.2] }; } }
  else if (t >= 63.45 && t < 64.4) { S = base([-3.9, 0, -2.3], -0.2, O); const b = ss(63.5, 63.85, t) * (1 - ss(63.9, 64.2, t)); S.bend = 0.45 * b; S.hR = [0.15, lerp(0.84, 0.35, b), 0.45]; S.prop = t > 63.9 ? 'envelope' : null; S.hR = t > 63.9 ? [0.1, 1.0, 0.4] : S.hR; S.expr = { smile: ss(64.0, 64.4, t) * 0.5, look: [0, 0.2] }; }
  else if (t >= 64.4 && t < 67.3) { sit(); S.expr = { look: [0.6, 0.2], smile: 0.2 }; }
  S.kind = 'os'; return S;
}
function tomasKid(t) { const S = base([0.6, 0, -1.0], -PI / 2 + 0.2, { kind: 'os', pal: { coat: [100, 90, 72], coatD: [70, 62, 50], hair: [76, 54, 40], skin: [200, 156, 120] }, beard: false, k: 0.62 }); S.vis = t >= 52.8 && t < 54.3 ? 1 : 0; S.expr = { smile: 0.6, look: [-0.6, 0] }; S.hR = [0.3, 0.84, 0.1]; S.hL = [-0.3, 0.84, 0.1]; return S; }
function tomasYoung(t) { const S = base([-3.6, 0, -2.4], 0, { kind: 'os', pal: { coat: [104, 96, 86], coatD: [74, 68, 60], hair: [76, 54, 40], skin: [200, 156, 120] }, beard: false, k: 1.0 }); S.vis = t >= 58.2 && t < 60.5 ? 1 : (t >= 54.3 && t < 56.2 ? 1 : 0); if (t >= 58.2) { S.hy = 0.5 * Math.sin(t * 1.3); S.expr = { sad: 0.7, look: [0.7 * Math.sin(t * 1.3), 0] }; if (t > 59.0) { S.pos = [-2.7, 0, -0.1]; S.phi = PI / 2; S.hy = 0; S.expr = { sad: 0.5, look: [0.6, 0] }; } } else { S.pos = [-14.6, 0, -2.0]; S.phi = 0.4; S.expr = { look: [0.4, 0] }; } return S; }
const ANNIE_PAL = { coat: [150, 140, 150], coatD: [110, 100, 110], hair: [60, 40, 30], skin: [226, 184, 150], trim: [200, 190, 160] };
function annieS(t) {
  const O = { kind: 'vw', pal: ANNIE_PAL, k: 0.8, hatCol: [150, 120, 110] }; let S;
  if (t >= 52.8 && t < 54.3) { S = base([-0.6, 0, -1.0], PI / 2 - 0.2, O); S.expr = { smile: 0.8, mopen: 0.3 * (0.5 + 0.5 * Math.sin(t * 9)) }; S.hR = [0.3, 0.84, 0.1]; S.hL = [-0.3, 0.84, 0.1]; S.tilt = 0.1 * Math.sin(t * 6); }
  else if (t >= 54.3 && t < 55.7) { const w = walk(t, [[54.3, -18, -1.9], [55.7, -14, -2.0]], 'move', 0, 1.0); S = Object.assign(base(w.pos, w.phi, O), { m: w.m, ph: w.ph }); S.expr = { sad: 0.1, look: [0.6, 0] }; }
  else if (t >= 55.7 && t < 59.0) { const w = walk(t, [[55.7, -4.6, -0.5], [58.1, 1.2, -0.5]], PI / 2, 0, 0.8); S = Object.assign(base(w.pos, w.phi, O), { m: w.m, ph: w.ph }); S.expr = { sad: 0.3, look: [0.6, 0.1] }; S.hR = [0.25, 0.9, 0.2]; S.hL = [-0.25, 0.9, 0.2]; S.tilt = 0.05; S.vis = 1 - ss(57.9, 58.9, t); }
  else { S = base([0, 0, 0], 0, O); S.vis = 0; } return S;
}
const FATHER_PAL = { coat: [64, 56, 54], coatD: [44, 38, 38], hair: [170, 170, 176], skin: [196, 150, 116] };
function fatherS(t) { const S = base([-1.4, 0, -0.5], PI / 2, { kind: 'os', pal: FATHER_PAL, k: 1.0 }); S.vis = t >= 59.0 && t < 60.55 ? 1 : 0; const g = ss(59.55, 59.9, t); S.hR = [0.15, 0.98, lerp(0.1, 0.5, g)]; S.prop = t < 60.0 ? 'purse' : null; S.expr = { sad: 0.5, look: [0.6, 0], mopen: talk(t, 59.1, 59.8, 0.2) }; return S; }
function councilS(t) {
  const out = []; const gp = { coat: [80, 84, 90], coatD: [58, 62, 68], trou: [60, 62, 66], hair: [50, 50, 54] };
  if (t >= 21.0 && t < 22.9) { const w = ss(21.1, 21.9, t); const a = base([lerp(7, 3.0, w), 0, -0.4], -PI / 2, { kind: 'so', pal: gp, k: 1.02 }); a.m = w > 0 && w < 1 ? 1 : 0; a.ph = w * 9; a.prop = 'notebook'; a.hL = [-0.2, 1.0, 0.4]; const pt = ss(22.1, 22.5, t); a.hR = [0.2, lerp(0.84, 1.15, pt), lerp(0.1, 0.6, pt)]; a.expr = { look: [-0.6, 0.2], mopen: talk(t, 22.1, 22.6, 0.3) };
    const b = base([lerp(8.2, 4.1, w), 0, -0.2], -PI / 2, { kind: 'vm', pal: { coat: [110, 96, 70], coatD: [80, 68, 50] }, k: 1.0, hat: 'cap' }); b.m = a.m; b.ph = w * 9 + 1; b.expr = { look: [-0.6, 0] }; b.hR = null; out.push(a, b); }
  if (t >= 64.4 && t < 67.3) { const lv = ss(66.0, 66.8, t); const a = base([lerp(2.6, 8.5, lv) - 0 * lv, 0, -0.3], lv > 0 ? PI / 2 : -PI / 2, { kind: 'so', pal: gp, k: 1.02 }); a.m = lv > 0 && lv < 1 ? 1 : 0; a.ph = lv * 12; a.prop = 'notebook'; a.hL = [-0.2, 1.0, 0.4]; a.expr = { sad: 0.2, look: [-0.6, 0.4] }; a.tilt = 0.1 * ss(65.3, 65.8, t) * (1 - lv); const b = base([lerp(3.6, 9.6, lv), 0, -0.1], lv > 0 ? PI / 2 : -PI / 2, { kind: 'vm', pal: { coat: [110, 96, 70], coatD: [80, 68, 50] }, k: 1.0, hat: 'cap' }); b.m = a.m; b.ph = lv * 12 + 1; const sh = ss(65.2, 65.5, t) * (1 - ss(65.9, 66.1, t)); b.hR = [0.3, 0.9 + 0.1 * sh, 0.3]; b.hL = [-0.3, 0.9 + 0.1 * sh, 0.3]; b.tilt = 0.08 * sh; out.push(a, b); }
  const cs = t >= 59.1 && t < 60.55; if (cs) { const a = base([-0.1, 0, -0.5], -PI / 2, { kind: 'so', pal: gp, k: 1.02 }); const g = ss(59.55, 59.9, t); a.hR = [0.15, 0.98, lerp(0.1, 0.5, g)]; a.expr = { look: [-0.6, 0.1] }; out.push(a); }
  return out;
}
function postmanS(t) { const w = walk(t, [[22.9, -9.0, -2.2], [24.1, -4.7, -2.3]], PI / 2, 0, 0.9); const S = Object.assign(base(w.pos, w.m ? PI / 2 : PI / 2, { kind: 'vm', pal: { coat: [166, 42, 42], coatD: [120, 30, 30], trou: [40, 44, 70] }, k: 1.0, hat: 'cap', hatCol: [40, 44, 70] }), { m: w.m, ph: w.ph }); S.vis = t >= 22.9 && t < 25.9 ? 1 : 0; if (t > 24.1) { S.m = 0; S.hR = [0.15, 1.0, lerp(0.1, 0.5, ss(24.1, 24.5, t))]; S.prop = t < 24.6 ? 'envelope' : null; } if (t > 25.0) { const lv = ss(25.2, 25.4, t); S.pos = [-4.7 - 0 * lv, 0, -2.3]; } S.expr = { smile: 0.3, look: [0.6, 0] }; return S; }
function neighbours(t) { const out = []; if (t < 25.9 || t >= 28.9) return out; const defs = [[0, -1.6, 26.0, 1.1], [1, -3.4, 26.4, 1.0], [2, -5.0, 27.0, 1.05]]; for (const [i, x0, a, sp] of defs) { const x = x0 + (t - a) * sp * 1.5, S = ppl(i + 30, [x, 0, 0.5 + 0.3 * i], PI / 2, t, { style: 'plain', off: 500, sad: 0, tilt: 0 }); S.m = 1; S.ph = (t - a) * sp * 1.5 / 0.75 * PI + i; S.hR = null; S.hL = null; const lk = ss(26.1, 26.6, t); S.hy = -0.9 * lk * (t < 28.2 ? 1 : 0); S.expr = { look: [0.7, 0], smile: 0.2 * (i === 1 ? 1 : 0) }; if (i === 0 && t > 27.0) { S.hR = [0.25, 1.1, 0.4]; } out.push(S); } return out; }
const CLARA_PAL = { coat: [64, 92, 84], coatD: [44, 68, 62], hair: [90, 54, 36], skin: [226, 184, 150] };
function claraS(t) {
  const O = { kind: 'vw', pal: CLARA_PAL, k: 1.0 }; let S = base([0, 0, 0], PI / 2, O); S.vis = 0;
  if (t >= 29.7 && t < 34.3) { const w = walk(t, [[29.7, 6.0, -0.5], [31.0, 2.4, -0.5]], -PI / 2, 0, 0.9); S = Object.assign(base(w.pos, -PI / 2, O), { m: w.m, ph: w.ph }); S.prop = 'notebook'; S.hL = [-0.2, 1.0, 0.4]; S.hR = [0.3, 0.84, 0.1]; const q = talk(t, 31.0, 32.3, 0.35); S.expr = { look: [-0.6, 0.1], mopen: q }; if (q > 0 || t >= 31.0) { S.hR = [0.25, 1.0 + 0.08 * Math.sin(t * 4), 0.35]; } if (t >= 33.0) S.expr = { look: [-0.6, 0.2] }; S.tilt = 0.03; }
  else if (t >= 34.3 && t < 38.2) { const w = walk(t, [[34.3, 2.4, -0.5], [36.4, 7.5, -0.4], [38.2, 5, -0.3]], 'move', 0, 0.9); S = Object.assign(base(w.pos, w.phi, O), { m: w.m, ph: w.ph }); S.prop = 'notebook'; S.hL = [-0.2, 1.0, 0.4]; S.hR = [0.3, 0.84, 0.1]; }
  else if (t >= 38.2 && t < 41.5) { S = base([-6.0, 0, -0.4], 0.3, O); const lost = 1 - ss(39.95, 40.4, t); S.hy = 0.7 * Math.sin(t * 1.6) * lost; S.hR = [0.25, 1.05, 0.45]; S.hL = [-0.25, 1.0, 0.45]; S.expr = { sad: 0.5 * lost, wide: 0.5 * ss(39.95, 40.2, t), look: [0.4 * Math.sin(t * 2), 0] }; if (t > 40.1) { S.phi = angL(0.3, PI / 2, ss(40.1, 40.9, t)); S.hy = 0; S.hR = [0.3, 0.84, 0.1]; S.hL = [-0.3, 0.84, 0.1]; } S.tilt = 0.05; }
  else if (t >= 41.5 && t < 45.0) { const w = walk(t, [[41.5, -6.0, -0.4], [44.6, -1.2, -0.5]], PI / 2, 0, 0.9); S = Object.assign(base(w.pos, PI / 2, O), { m: w.m, ph: w.ph }); S.expr = { look: [0.7, 0.3], wide: 0.1 }; }
  else if (t >= 45.0 && t < 52.7) { const w = walk(t, [[45.8, 5.0, -0.3], [46.5, -0.6, -0.4]], PI / 2, 0, 1.2); S = Object.assign(base(w.pos, PI / 2, O), { m: w.m, ph: w.ph }); S.pal = Object.assign({}, CLARA_PAL, { coat: [40, 42, 48], coatD: [28, 30, 36] }); if (t >= 46.5 && t < 49.5) { S.phi = PI / 2 + 0.1; const rb = 0.5 + 0.5 * Math.sin(t * 9); S.hR = [0.2, 1.28 + 0.04 * rb, 0.58 + 0.04 * rb]; S.hL = [-0.2, 1.0, 0.3]; S.expr = { sad: 0.5, look: [0.7, 0.1] }; } else if (t >= 49.5) { S.hR = [0.3, 0.84, 0.1]; S.expr = { sad: 0.6, look: [0.7, 0.1] }; } }
  else if (t >= 69.0) { const w = walk(t, [[69.0, -16, 0.3], [77.9, 4, 0.3]], PI / 2, 0, 1.0); S = Object.assign(base(w.pos, PI / 2, O), { m: w.m, ph: w.ph }); S.expr = { smile: 0.3, look: [0.6, 0] }; S.pal = Object.assign({}, CLARA_PAL, { coat: [150, 66, 60], coatD: [110, 46, 42] }); }
  return S;
}
const FOLLOW = []; for (let i = 0; i < 14; i++) FOLLOW.push({ s: [-7.5 - 0.95 * i - 0.3 * hsh(i), 0.1 + 0.7 * hsh(i * 3 + 1) - 0.3], e: [-2.9 - 0.62 * i, -0.6 + 0.9 * hsh(i * 5 + 2) + 0.4 * (i % 2)] });
function followers(t) { const out = []; if (t < 41.5 || t >= 45.0) return out; FOLLOW.forEach((f, i) => { const t0 = 41.5 + 0.12 * i, u = clamp((t - t0) / 2.8, 0, 1), x = lerp(f.s[0], f.e[0], u), z = lerp(f.s[1], f.e[1], u); const S = ppl(i + 40, [x, 0, z], PI / 2, t, { style: 'plain', off: 600, sad: 0, tilt: 0.03 }); S.m = u > 0 && u < 1 ? 1 : 0; S.ph = (t - t0) / 0.75 * 1.0 * PI + i; S.hR = null; S.hL = null; S.expr = { wide: 0.2, look: [0.7, 0.3] }; if (u >= 1) { S.hR = [0.3, 0.84, 0.1]; } out.push(S); }); return out; }
function lostFolk(t) {
  const out = []; if (t < 35.0 || t >= 38.2) return out; const a = ss(35.0, 35.8, t);
  const defs = [[-1.6, -2.5, PI, 0], [6.4, 0.9, 1.0, 1], [-9, 0.2, -1.0, 2], [11, -0.4, 2.0, 3], [-4.6, 1.3, 0.2, 4]];
  defs.forEach(([x, z, ph, i]) => { const S = ppl(i + 50, [x + 0.3 * Math.sin(t * 0.8 + i), 0, z], ph + 0.5 * Math.sin(t * 0.9 + i * 2), t, { style: 'plain', off: 700, sad: 0.6, tilt: 0.04 }); S.hR = [0.25, 1.15, 0.62]; S.hL = [-0.25, 1.1, 0.62]; S.expr = { wide: 0.5, sad: 0.4, look: [0.4 * Math.sin(t * 2 + i), 0] }; S.vis = a; if (i === 0) { S.hR = [0.22, 1.3, 0.7]; S.hL = [-0.2, 1.25, 0.7]; } out.push(S); });
  return out;
}
function mourners(t) { const out = []; if (t < 45.0 || t >= 52.8) return out; const xs = [-3.8, -2.6, -1.6, 1.4, 2.4, 3.6, 4.8, -5.0]; xs.forEach((x, i) => { const S = ppl(i + 60, [x, 0, 0.1 + 0.5 * (i % 3)], x < 0 ? PI / 2 : -PI / 2, t, { style: 'mourn', off: 800, sad: 0.5, tilt: 0.12 }); S.hR = [0.1, 0.9, 0.3]; S.hL = [-0.1, 0.9, 0.3]; S.hat = 'cap'; if (i % 2) S.prop = null; out.push(S); }); return out; }
function workers(t) { const out = []; if (t < 54.3 || t >= 56.0) return out; for (let i = 0; i < 9; i++) { const t0 = 54.4 + 0.14 * i, u = clamp((t - t0) / 3.4, 0, 1), x = lerp(-18.2, -9.5 - 0.1 * i, u); const S = ppl(i + 70, [x, 0, -2.0 + 0.5 * hsh(i)], PI / 2, t, { style: 'mourn', off: 900, sad: 0.2, tilt: 0.1 }); S.m = u > 0 && u < 1 ? 1 : 0; S.ph = (t - t0) / 0.75 * PI + i; S.hR = null; S.hL = null; S.vis = ss(t0 - 0.1, t0 + 0.2, t); out.push(S); } return out; }
function finalWalkers(t) { const out = []; if (t < 69.0) return out; const defs = [[-20, 1.0, 1.0], [-27, 0.5, 1.2], [-13, 1.3, 1.1], [24, 0.6, -1.1]]; defs.forEach(([x0, z, sp], i) => { const x = x0 + (t - 69.0) * sp * 1.6; const S = ppl(i + 80, [x, 0, z], sp > 0 ? PI / 2 : -PI / 2, t, { style: 'plain', off: 1000, sad: 0, tilt: 0 }); S.m = 1; S.ph = (t - 69) * Math.abs(sp) * 1.6 / 0.75 * PI + i; S.hR = null; S.hL = null; S.expr = { smile: 0.2, look: [0.7 * Math.sign(sp), 0] }; out.push(S); }); return out; }
