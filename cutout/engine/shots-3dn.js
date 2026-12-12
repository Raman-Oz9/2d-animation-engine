// THE NIGHT SHIFT: rooms, stairwell, people and the 14 shots.
'use strict';
function k3path3(pts, speed, t0 = 0) {
  const sg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); sg.push([L, L + d, i - 1]); L += d; }
  const at = d => { const s = sg.find(q => d <= q[1]) || sg[sg.length - 1], u = (d - s[0]) / ((s[1] - s[0]) || 1), A = pts[s[2]], B = pts[s[2] + 1]; return [lerp(A[0], B[0], u), lerp(A[1], B[1], u), lerp(A[2], B[2], u)]; };
  return t => { const dd = clamp((t - t0) * speed, 0, L), p = at(dd); let q = at(Math.min(L, dd + 2.5)), hx = q[0] - p[0], hz = q[2] - p[2]; if (Math.hypot(hx, hz) < .05) { q = at(Math.max(0, dd - 2.5)); hx = p[0] - q[0]; hz = p[2] - q[2]; } const mv = t > t0 && dd < L - .01; return { x: p[0], y: p[1], z: p[2], h: Math.atan2(hz, hx), amt: mv ? 1 : 0, ph: dd / 9 * TAU, dist: dd, L, done: dd >= L - .01 }; };
}
const nsPerson = (a, pal, s = 1) => ({ person: { a, pal, s }, z: undefined, at: [a.x, a.y + 8, a.z] });
// ---- control room (ground floor of the tower) ----
function nsScreen(kind, x, y, w, h, z, t, seed) {
  const fs = [], n = [0, 0, -1], Q = (x0, y0, x1, y1, em, zb) => fs.push(k3q([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], em, n, { em, zb }));
  if (kind === 'off') { Q(x - w / 2, y - h / 2, x + w / 2, y + h / 2, [5, 7, 10], 1); return fs; }
  if (kind === 'logs') { Q(x - w / 2, y - h / 2, x + w / 2, y + h / 2, [10, 36, 22], 1); for (let i = 0; i < 6; i++) { const ly = y + h / 2 - 1.6 - i * 1.7, ln = w * (.25 + .6 * hash(seed + i + Math.floor(t * 2.5))); Q(x - w / 2 + 1, ly - .5, x - w / 2 + 1 + ln, ly + .35, [70, 200, 100], 4); } return fs; }
  Q(x - w / 2, y - h / 2, x + w / 2, y + h / 2, [14, 20, 34], 1);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x0 = x - w / 2 + .8 + i * (w / 2), y0 = y - h / 2 + .8 + j * (h / 2); Q(x0, y0, x0 + w / 2 - 1.6, y0 + h / 2 - 1.6, [30, 40, 62], 4); Q(x0 + 1, y0 + (h / 2 - 1.6) * .3, x0 + w / 2 - 2.6, y0 + (h / 2 - 1.6) * .34, [48, 62, 92], 7); }
  const sy = y - h / 2 + ((t * 3 + seed) % 1) * h; Q(x - w / 2, sy, x + w / 2, sy + .35, [70, 100, 150], 9);
  return fs;
}
let NS_CTRL = null;
function nsControl(t, o = {}) {
  const T = NS.TW; if (!NS_CTRL) {
    const sh = [k3floor(-T, T, -T, -20, 0, '#3c4050'), k3ceil(-T, T, -T, -20, 34, '#4a4e5c'), k3wallZ(-T, T, 0, 34, -20, -1, '#5a6478'), k3wallX(-T, -20, 0, 34, -T, 1, '#4e566a'), k3wallX(-T, -20, 0, 34, T, -1, '#4e566a'), k3wallZ(-T, T, 28, 34, -T, 1, '#2a2f3c'), k3wallZ(-T, -14, 0, 28, -T, 1, '#2a2f3c'), k3wallZ(14, T, 0, 28, -T, 1, '#2a2f3c')];
    for (let i = -2; i <= 2; i++) sh.push(k3q([[i * 50 - 12, 33.6, -100], [i * 50 + 12, 33.6, -100], [i * 50 + 12, 33.6, -40], [i * 50 - 12, 33.6, -40]], [250, 248, 235], [0, -1, 0], { em: [250, 248, 235], zb: 3 }));
    const fur = [...k3box(-26, 26, 0, 7.4, -52, -34, '#4a3a2c'), ...k3box(-26, 26, 7.4, 7.9, -52, -34, '#6a5444'), ...k3box(-9, 9, 7.95, 8.5, -50, -46, '#20222a'), ...k3box(-4, 4, 3.3, 4.7, -58, -50, '#202633'), ...k3box(-4, 4, 4.7, 13, -58.2, -57.6, '#202633'), ...k3box(-1.2, 1.2, 0, 3.3, -55, -53, '#202226')];
    for (const mx of [-14, 14]) fur.push(...k3box(mx - 11.4, mx + 11.4, 9, 21.4, -39, -37, '#14161c'), ...k3box(mx - 2, mx + 2, 7.9, 9, -38.5, -37.5, '#14161c'));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) fur.push(...k3box(-47 + i * 38 - 17, -47 + i * 38 + 17, 7 + j * 14 - 1, 7 + j * 14 + 12.5, -23, -20, '#14161c'));
    fur.push(...k3box(-130, 130, 0, 3, -122, -118, '#2a2f3c'));
    NS_CTRL = { sh, fur };
  }
  const things = [{ faces: NS_CTRL.fur, at: [0, 6, -45] }, { faces: [...nsScreen(o.scrL || 'logs', -14, 15.2, 22, 12.4, -39.2, t, 1), ...nsScreen(o.scrR || 'cams', 14, 15.2, 22, 12.4, -39.2, t, 2)], at: [0, 15, -39] }];
  const wall = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) wall.push(...nsScreen(o.wall === 'off' ? 'off' : (i + j) % 2 ? 'cams' : 'logs', -47 + i * 38, 13 + j * 14, 32, 11.5, -23.3, t, 3 + i * 3 + j));
  things.push({ faces: wall, at: [0, 14, -22] });
  return { sh: [NS_CTRL.sh], things };
}
// ---- top floor ----
let NS_TOP = null;
function nsTop(t, o = {}) {
  const T = NS.TW, y0 = NS.FH * 23, y1 = y0 + 36; if (!NS_TOP) {
    const sh = [k3floor(-T, T, -T, T, y0, '#2c3042'), k3ceil(-T, T, -T, T, y1, '#383c4c'), k3wallZ(-T, T, y0, y1, T, -1, '#464e60'), k3wallX(-T, T, y0, y1, -T, 1, '#3e4658'), k3wallX(-T, T, y0, y1, T, -1, '#3e4658'), k3wallZ(-T, T, y1 - 4, y1, -T, 1, '#2a2f3c')];
    const fur = [...k3box(-T, T, y0, y0 + 8, -T, -T + 4, '#2a2f3c')]; for (let i = 0; i < 11; i++) fur.push(...k3box(-T + i * 26, -T + i * 26 + 4, y0 + 8, y1 - 4, -T, -T + 4, '#2a2f3c'));
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const x = -90 + k * 60, z = -50 + r * 60; fur.push(...k3box(x - 18, x + 18, y0, y0 + 7.4, z - 9, z + 9, '#3a3e4e'), ...k3box(x - 8, x + 8, y0 + 7.4, y0 + 8.2, z + 2, z + 4, '#161820'), ...k3box(x - 3, x + 3, y0 + 3.4, y0 + 4.6, z - 22, z - 16, '#2a2e3a')); }
    fur.push(...k3box(-2, 2, y0 + 8.4, y0 + 8.6, 120, 124, '#161820'));
    NS_TOP = { sh, fur };
  }
  const sh = [NS_TOP.sh.concat([])]; const lights = o.lights || (() => 0);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const on = lights(j * 4 + i, i, j), x = -96 + i * 64, z = -90 + j * 56, em = on ? [250, 246, 226] : [30, 34, 46]; sh[0].push(k3q([[x - 14, y1 - .4, z - 6], [x + 14, y1 - .4, z - 6], [x + 14, y1 - .4, z + 6], [x - 14, y1 - .4, z + 6]], em, [0, -1, 0], { em, zb: 3 })); }
  const sw = []; for (let i = 0; i < 8; i++) { const on = o.sw && o.sw(i); sw.push(k3q([[-T + .4, y0 + 10 + i * 0, -105 + i * 28 - 2], [-T + .4, y0 + 10, -105 + i * 28 + 2], [-T + .4, y0 + 13, -105 + i * 28 + 2], [-T + .4, y0 + 13, -105 + i * 28 - 2]], on ? [255, 220, 120] : [90, 90, 100], [1, 0, 0], { em: on ? [255, 220, 120] : [90, 90, 100], zb: 3 })); }
  const things = [{ faces: NS_TOP.fur, at: [0, y0 + 4, 0] }, { faces: sw, at: [-T, y0 + 12, 0] }, { faces: [...k3box(50, 70, y0, y0 + 9, -112, -100, '#d0c040'), ...k3box(54, 66, y0 + 9, y0 + 14, -111, -101, '#2a6a9a'), ...k3rod([48, y0 + 9, -106], [40, y0 + 22, -112], .4, '#a08050')], at: [60, y0 + 6, -106] }];
  return { sh, things };
}
// ---- boy's room in the hospital ----
function nsBoyRoom(o = {}) {
  const y0 = 4 * NS.FH, y1 = y0 + 36, z1 = NS.HOSP.z1, hole = { x0: -12, x1: 12, y0: y0 + 14, y1: y0 + 34 }, X = 32, Z = z1 - 60;
  const sh = [k3floor(-X, X, Z, z1, y0, '#c8c0b0'), k3ceil(-X, X, Z, z1, y1, '#e8e4dc'), k3wallZ(-X, X, y0, y1, Z, 1, '#a8c0cc'), k3wallX(Z, z1, y0, y1, -X, 1, '#b4ccd6'), k3wallX(Z, z1, y0, y1, X, -1, '#b4ccd6'), ...k3wallZhole(-X, X, y0, y1, z1, -1, '#b4ccd6', hole)];
  const lamp = k3q([[-8, y1 - .3, Z + 20], [8, y1 - .3, Z + 20], [8, y1 - .3, Z + 30], [-8, y1 - .3, Z + 30]], [255, 236, 190], [0, -1, 0], { em: [255, 236, 190], zb: 3 });
  const fur = [...k3box(-14, 14, y0, y0 + 3.4, Z + 6, Z + 36, '#e8eef4'), ...k3box(-14, 14, y0 + 3.4, y0 + 5, Z + 4, Z + 8, '#c0d0e0'), ...k3box(-13, 13, y0 + 3.4, y0 + 4.3, Z + 14, Z + 36, '#7fb0e0')];
  return { sh: [sh.concat([lamp])], things: [{ faces: fur, at: [0, y0 + 3, Z + 20] }], y0, Z };
}
// ---- stairwell ----
const NSS = { x0: 400, x1: 464, z0: 300, z1: 350 };
function nsStairPath(speed, t0) { const pts = []; for (let k = 0; k < 3; k++) pts.push([410, 36 * k, 325], [420, 36 * k, 310], [440, 36 * k + 18, 310], [452, 36 * k + 18, 310], [452, 36 * k + 18, 340], [440, 36 * k + 18, 340], [420, 36 * k + 36, 340]); pts.push([410, 108, 325]); return k3path3(pts, speed, t0); }
let NS_STAIR = null;
function nsStairs(t, o = {}) {
  const S = NSS; if (!NS_STAIR) {
    const sh = [k3floor(S.x0, S.x1, S.z0, S.z1, 0, '#4a4e58'), k3ceil(S.x0, S.x1, S.z0, S.z1, 150, '#3a3e48'), k3wallX(S.z0, S.z1, 0, 150, S.x0, 1, '#707684'), k3wallX(S.z0, S.z1, 0, 150, S.x1, -1, '#707684'), k3wallZ(S.x0, S.x1, 0, 150, S.z0, 1, '#666c7a'), k3wallZ(S.x0, S.x1, 0, 150, S.z1, -1, '#666c7a')];
    const st = []; for (let k = 0; k < 4; k++) {
      st.push(...k3box(400, 420, 36 * k - 1.2, 36 * k, 300, 350, '#8a909c'), ...k3box(440, 464, 36 * k + 16.8, 36 * k + 18, 300, 350, '#8a909c'));
      for (let i = 0; i < 10; i++) { st.push(...k3box(420 + 2 * i, 422 + 2 * i, 36 * k, 36 * k + 1.8 * (i + 1), 304, 316, '#9aa0ac'), ...k3box(438 - 2 * i, 440 - 2 * i, 36 * k + 18, 36 * k + 18 + 1.8 * (i + 1), 334, 346, '#9aa0ac')); }
      st.push(...k3rod([420, 36 * k + 9.8, 316], [440, 36 * k + 26, 316], .5, '#3a3e48'), ...k3rod([440, 36 * k + 27.8, 334], [420, 36 * k + 44, 334], .5, '#3a3e48'));
    }
    NS_STAIR = { sh: [sh], st };
  }
  const lamps = []; for (let k = 0; k < 4; k++) for (const [x, y, nx, z] of [[400.4, 36 * k + 26, 1, 325], [463.6, 36 * k + 18 + 26, -1, 325]]) { const on = o.lampOn ? o.lampOn(k, x) : 1, em = on ? [255, 244, 210] : [40, 44, 54]; lamps.push(k3q([[x, y - 2.5, z - 5], [x, y - 2.5, z + 5], [x, y + 2.5, z + 5], [x, y + 2.5, z - 5]], em, [nx, 0, 0], { em, zb: 3 })); }
  return { sh: NS_STAIR.sh, things: [{ faces: NS_STAIR.st, at: [430, 40, 325] }, { faces: lamps, at: [430, 40, 325] }] };
}
// ---- shared draw ----
function nsRun(c, t, cam, o) { k3town(c, t, cam, o); }
const nsChip = (c, t, T, w, text, y = 330) => chip(c, skFx(t, T, w), text, '#ffd890', y, 70);
const danaHere = (a, extra) => Object.assign({ x: 0, y: 0, z: 0, h: 0, brow: .15 }, a, extra);
// 1. the tower lights up
function ns_tower(c, t, d, T) { const q = T.at('lights'), cam = p3cam(t, [[0, 2500, 3, 0, 300, 0, -16], [d, 1050, -11, 0, 470, 0, 5]]); nsRun(c, t, cam, { heartP: ease(seg(t, q - .1, T.at('shape') + .5)), stray: 1 }); nsChip(c, t, T, 'tower', 'EVERY NIGHT. 2 A.M.'); shade(c, .06); }
function ns_orbit(c, t, d, T) { const cam = p3cam(t, [[0, 1500, -4, 0, 520, 0, 42], [d, 1150, -9, 0, 560, 0, -32]]); nsRun(c, t, cam, { heartP: 1, stray: 1 }); nsChip(c, t, T, 'Nobody', 'NOBODY ADMITS IT'); shade(c, .06); }
// 3. Dana arrives
function ns_arrive(c, t, d, T) {
  const P = k3path([[-70, -230], [-2, -160], [0, -112]], 22, 0), st = P(t);
  const cam = k3follow(t, d, { tgt: tt => { const q = P(tt); return [q.x, 11, q.z]; }, D: [52, 40], pitch: [3, 1], yaw: [-28, 8], lead: .3 });
  nsRun(c, t, cam, { heartP: 1, outside: () => [{ z: Math.hypot(st.x - cam.pos[0], st.z - cam.pos[2]), fn: () => k3drawPerson(c, cam, { x: st.x, y: 0, z: st.z, h: st.h, ph: st.ph, amt: st.amt, brow: .1, hy: Math.sin(t * 1.3) * .15 }, K3_PAL.dana, 0) }] });
  nsChip(c, t, T, 'Dana', 'DANA. NIGHT GUARD.'); shade(c, .05);
}
// 4/5. control room
function ns_control(c, t, d, T) {
  const R = nsControl(t, {}), type = t * 6, a = danaHere({ x: 0, z: -55, y: 0, h: Math.PI / 2, sit: 1, lean: .3, armR: { w: 1, world: [3.5 + Math.sin(type) * .8, 8.1, -49] }, armL: { w: 1, world: [-3.5, 8.1 + Math.max(0, Math.sin(type * 1.3)) * .5, -49] }, hy: 0, hp: .1, look: [-14, 15, -39], brow: .1 });
  const cam = p3cam(t, [[0, 60, 12, -26, 13, -66, -18], [d, 36, 8, -10, 14, -50, 22]]);
  nsRun(c, t, cam, { noSky: 1, noCity: 1, shells: R.sh, things: [...R.things, nsPerson(a, K3_PAL.dana)] }); nsChip(c, t, T, 'checks', 'LOGS. CAMERAS.'); shade(c, .05);
}
function ns_empty(c, t, d, T) {
  const R = nsControl(t, { scrL: 'logs', scrR: 'cams' }), look = ease(seg(t, .2, 1.2));
  const a = danaHere({ x: 0, z: -55, y: 0, h: Math.PI / 2, sit: 1, lean: .25, armR: { w: .7, world: [3.5, 8.1, -49] }, armL: { w: .7, world: [-3.5, 8.1, -49] }, hy: Math.sin(t * .8) * .25 * look, hp: .05, look: [0, 15, -39], brow: .6 + .4 * look, mouth: .2 + .3 * look });
  const cam = p3cam(t, [[0, 26, 4, 0, 15, -38, 20], [d * .55, 40, 2, 0, 14, -42, 8], [d, 26, 1, 0, 12.8, -55, 178]]);
  nsRun(c, t, cam, { noSky: 1, noCity: 1, shells: R.sh, things: [...R.things, nsPerson(a, K3_PAL.dana)] }); nsChip(c, t, T, 'empty', 'EVERY FLOOR: EMPTY'); shade(c, .05);
}
// 6/7. the climb
function ns_stairs(c, t, d, T) {
  const P = nsStairPath(34, .1), st = P(t), R = nsStairs(t, { lampOn: (k, x) => (st.y < 36 * k - 16 || (k === 0 && st.y < 20)) ? 1 : 1 });
  const cam = k3follow(t, d, { tgt: tt => { const q = P(tt); return [q.x, q.y + 11, q.z]; }, D: [40, 30], pitch: [14, 28], yaw: [-20, 30], lead: .35 });
  const a = { x: st.x, y: st.y, z: st.z, h: st.h, ph: st.ph, amt: st.amt, lean: .12, brow: .25, hy: 0 };
  nsRun(c, t, cam, { noSky: 1, noCity: 1, shells: R.sh, roomEnv: 'dim', things: [...R.things, nsPerson(a, K3_PAL.dana)] }); nsChip(c, t, T, 'climbs', 'THE THIRD NIGHT'); shade(c, .1);
}
function ns_dark(c, t, d, T) {
  const P = nsStairPath(34, -3.2), st = P(t), lampOn = (k, x) => { const ly = x < 430 ? 36 * k : 36 * k + 18; return st.y < ly - 6 ? 1 : (st.y < ly + 20 ? 0 : 0); };
  const R = nsStairs(t, { lampOn: (k, x) => { const ly = x < 430 ? 36 * k : 36 * k + 18; return st.y > ly - 14 && k > 0 ? 0 : (k === 0 ? (st.y > 10 ? 0 : 1) : 1); } });
  const cam = k3follow(t, d, { tgt: tt => { const q = P(tt); return [q.x, q.y + 14, q.z]; }, D: [60, 90], pitch: [52, 74], yaw: [10, 60], lead: .2 });
  const a = { x: st.x, y: st.y, z: st.z, h: st.h, ph: st.ph, amt: st.amt, lean: .12, brow: .35, hy: 0 };
  const rs = P(Math.max(-3.2, t + 1.6)), ra = { x: rs.x, y: rs.y, z: rs.z, h: rs.h, ph: rs.ph + 1, amt: 1, lean: .1, hy: 0 };
  const things = [...R.things, nsPerson(a, K3_PAL.dana)]; if (t > T.at('Someone') - .6) things.push(nsPerson(ra, K3_PAL.rosa));
  nsRun(c, t, cam, { noSky: 1, noCity: 1, shells: R.sh, roomEnv: 'dim', dark: .5, things }); nsChip(c, t, T, 'Someone', 'ALWAYS ONE FLOOR AHEAD'); shade(c, .12);
}
// 8/9. top floor
function ns_top(c, t, d, T) {
  const R = nsTop(t, { lights: () => 0 }), P = k3path3([[-100, 828, 120], [-40, 828, 10], [-10, 828, -50]], 20, .2), dp = P(t), qr = T.at('Rosa'), sw = ease(seg(t, qr - .5, qr + .4));
  const ra = { x: 30, y: 828, z: -112, h: -Math.PI / 2, amt: 0, hy: -.1 + .1 * Math.sin(t * .6), hp: -.05, look: [0, 170, -640], brow: .1 }, da = { x: dp.x, y: dp.y, z: dp.z, h: dp.h, ph: dp.ph, amt: dp.amt, hy: 0, brow: .2, lean: .06, look: [30, 845, -112] };
  const cam = k3follow(t, d, { tgt: tt => { const q = P(tt), r = [30, 840, -112], u = ease(seg(tt, qr - .6, qr + .5)); return [lerp(q.x, r[0], u), lerp(q.y + 11, r[1], u), lerp(q.z, r[2], u)]; }, D: [70, 55], pitch: [6, 2], yaw: [175, 195], lead: .15, lag: .3 });
  nsRun(c, t, cam, { heartP: 1, noWindows: 0, shells: R.sh, roomEnv: 'dim', hosp: .6, things: [...R.things, nsPerson(da, K3_PAL.dana), nsPerson(ra, K3_PAL.rosa)] }); nsChip(c, t, T, 'Rosa', 'ROSA. THE CLEANER.'); shade(c, .08);
}
function ns_gaze(c, t, d, T) {
  const R = nsTop(t, {}), u = ease(seg(t, .5, d - .2)), ra = { x: 30, y: 828, z: -112, h: -Math.PI / 2, amt: 0, hy: -.05, look: [0, 170, -640] };
  const cam = p3cam(t, [[0, 26, 6, 26, 842, -108, 178], [.7, 26, 6, 26, 842, -108, 178], [d, 520, 34, 0, 176, -540, 180]].map((k, i) => k)); const hosp = ease(seg(t, d * .4, d));
  nsRun(c, t, cam, { heartP: 1, shells: R.sh, roomEnv: 'dim', hosp: .3 + .7 * hosp, things: [...R.things, nsPerson(ra, K3_PAL.rosa)] }); nsChip(c, t, T, 'hospital', "CHILDREN'S HOSPITAL"); shade(c, .08);
}
// 10. the boy
function ns_boy(c, t, d, T) {
  const B = nsBoyRoom(), s = .6, y0 = B.y0, a = { x: 0, y: y0 + 3.2, z: B.Z + 22, h: -Math.PI / 2, sit: 1, headS: 1.2, hy: 0, hp: -.1, look: [0, 500, -130], brow: .25, mouth: .1, armR: { w: 1, world: [4 + Math.sin(t * 2.2) * 2, y0 + 12, B.Z + 36 + Math.max(0, Math.sin(t * 2.2)) * 2] } };
  a.h = -Math.PI / 2; a.z = B.Z + 36; a.x = 0;
  const cam = p3cam(t, [[0, 100, 4, 0, y0 + 20, -540, 175], [d * .6, 55, 2, 0, y0 + 14, -552, 178], [d, 20, 0, 0, y0 + 13, B.Z + 30, 160]]);
  nsRun(c, t, cam, { heartP: 1, hosp: 1, shells: B.sh, roomEnv: 'room', things: [...B.things, nsPerson(a, K3_PAL.boy, s)] }); nsChip(c, t, T, 'counts', 'HE COUNTS THE LIGHTS'); shade(c, .06);
}
// 11. Rosa flips the switches
function ns_switch(c, t, d, T) {
  const P = k3path3([[-116, 828, 100], [-116, 828, -92]], 52, .1), rp = P(t), sws = i => rp.z < -105 + i * 28 + 14;
  const R = nsTop(t, { lights: (n, i, j) => rp.z < -90 + j * 56 + 30, sw: sws }), reach = Math.max(0, Math.sin(rp.dist / 28 * Math.PI * 2)), near = n => 1;
  const ra = { x: rp.x, y: 828, z: rp.z, h: rp.h, ph: rp.ph, amt: rp.amt, hy: -.4, brow: .0, lean: .05, armL: { w: .9, world: [-129.5, 838.5, rp.z - 3] }, hp: 0 };
  const cam = k3follow(t, d, { tgt: tt => { const q = P(tt); return [q.x + 6, 838, q.z]; }, D: [60, 48], pitch: [8, 5], yaw: [120, 150], lead: .2 });
  nsRun(c, t, cam, { heartP: 1, shells: R.sh, roomEnv: 'dim', things: [...R.things, nsPerson(ra, K3_PAL.rosa)] }); nsChip(c, t, T, 'switches', 'FLOOR BY FLOOR'); shade(c, .08);
}
// 12. the heart from the street
function ns_heart(c, t, d, T) { const cam = p3cam(t, [[0, 900, -8, 0, 330, 0, 8], [d, 1900, 3, 0, 500, 0, -4]]); nsRun(c, t, cam, { heartP: ease(seg(t, .15, d - .4)), stray: 1, hosp: .5 }); nsChip(c, t, T, 'heart', 'A HEART, FLOOR BY FLOOR'); shade(c, .06); }
// 13. cameras off
function ns_off(c, t, d, T) {
  const q = T.at('cameras'), off = ease(seg(t, q + .1, q + .5)), R = nsControl(t, { scrL: off > .5 ? 'off' : 'logs', scrR: off > .5 ? 'off' : 'cams', wall: off > .5 ? 'off' : 'on' });
  const reach = ease(seg(t, q - .5, q)) * (1 - ease(seg(t, q + .6, q + 1.1)));
  const a = danaHere({ x: 0, z: -55, y: 0, h: Math.PI / 2, sit: 1, lean: .3 + .25 * reach, armR: { w: 1, world: [lerp(3.5, 12, reach), lerp(8.1, 12, reach), lerp(-49, -39, reach)] }, armL: { w: .7, world: [-3.5, 8.1, -49] }, hy: -.2 * (1 - off), hp: .1, look: [0, 12, -39], brow: -.2 * off + .3 * (1 - off), mouth: 0 });
  const cam = p3cam(t, [[0, 30, 6, 4, 13, -52, 50], [q, 18, 3, 1, 12.8, -55, 70], [d, 80, 12, 0, 14, -60, 210]]);
  nsRun(c, t, cam, { noSky: 1, noCity: 1, shells: R.sh, things: [...R.things, nsPerson(a, K3_PAL.dana)] }); nsChip(c, t, T, 'cameras', 'CAMERAS OFF'); shade(c, .06 + .1 * off);
}
// 14. the window blinks
function ns_blink(c, t, d, T) {
  const q = T.at('blinked'), bl = (x => (x > 0 && x < .35) || (x > .6 && x < .95))(t - q) ? 0 : 1, cam = p3cam(t, [[0, 1500, -4, 0, 250, -320, 180], [d, 520, 0, 0, 176, -540, 180]]);
  nsRun(c, t, cam, { heartP: 1, hosp: bl, stray: 1 }); shade(c, .08); endCard(c, t, d, T);
}
const nsCues = (n = 0) => (T, d) => { const a = [['wash', 0, .08, 0, d]]; for (let k = 0; k < n; k++) a.push(['step', .25 + k * .5, .1]); return a; };
Object.assign(SHOT_LIBRARY, {
  ns_tower: { draw: ns_tower, cues: (T, d) => [['wash', 0, .08, 0, d], ['shimmer', T.at('lights'), .14]] }, ns_orbit: { draw: ns_orbit, cues: nsCues() }, ns_arrive: { draw: ns_arrive, cues: nsCues(4) },
  ns_control: { draw: ns_control, cues: (T, d) => [['wash', 0, .06, 0, d], ['crackle', .2, .06, 0, d - .2]] }, ns_empty: { draw: ns_empty, cues: (T, d) => [['wash', 0, .06, 0, d], ['heart', .4, .08, 0, d - .4]] },
  ns_stairs: { draw: ns_stairs, cues: nsCues(8) }, ns_dark: { draw: ns_dark, cues: (T, d) => { const a = [['wash', 0, .06, 0, d]]; for (let k = 0; k < 9; k++) a.push(['step', .2 + k * .5, .1]); a.push(['clunk', T.at('dark'), .12]); return a; } },
  ns_top: { draw: ns_top, cues: nsCues(3) }, ns_gaze: { draw: ns_gaze, cues: (T, d) => [['wash', 0, .1, 0, d], ['rise', 0, .05, 0, d]] }, ns_boy: { draw: ns_boy, cues: (T, d) => [['wash', 0, .06, 0, d], ['heart', .3, .06, 0, d - .3]] },
  ns_switch: { draw: ns_switch, cues: (T, d) => { const a = [['wash', 0, .06, 0, d]]; for (let k = 0; k < 6; k++) a.push(['clunk', .3 + k * .5, .1]); return a; } }, ns_heart: { draw: ns_heart, cues: (T, d) => [['wash', 0, .08, 0, d], ['shimmer', .5, .14], ['rise', .2, .06, 0, d - .5]] },
  ns_off: { draw: ns_off, cues: (T, d) => [['wash', 0, .06, 0, d], ['clunk', T.at('cameras') + .2, .16]] }, ns_blink: { draw: ns_blink, endCard: true, cues: (T, d) => [['wash', 0, .08, 0, d], ['shimmer', T.at('blinked'), .12], ['shimmer', T.at('blinked') + .6, .12]] }
});
