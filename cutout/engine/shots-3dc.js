// THE NIGHT SHIFT: a modern 3D city. 1 unit = 10 cm. Tower 260x260, 24 floors of 36 units; hospital across the street.
// Dana (guard), Rosa (cleaner) and the boy are real 3D people from shots-3dp.js.
'use strict';
const NS = { FH: 36, FL: 24, TW: 130, HZ: -640, HOSP: { x0: -120, x1: 120, z0: -760, z1: -540, fl: 8 }, STAIR: { x: 400, z: 300 } };
function k3box(x0, x1, y0, y1, z0, z1, col, o = {}) {
  const c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], F = p => k3face(p, col, c, o);
  return [F([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]), F([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]), F([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]), F([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]]), F([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]), F([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]])];
}
const k3q = (pts, col, n, o = {}) => k3face(pts, col, null, Object.assign({ n }, o));
// inward-facing shell pieces: floor/ceiling/walls with explicit normals
const k3floor = (x0, x1, z0, z1, y, col, o) => k3q([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], col, [0, 1, 0], o);
const k3ceil = (x0, x1, z0, z1, y, col, o) => k3q([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], col, [0, -1, 0], o);
const k3wallZ = (x0, x1, y0, y1, z, nz, col, o) => k3q([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], col, [0, 0, nz], o);
const k3wallX = (z0, z1, y0, y1, x, nx, col, o) => k3q([[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], col, [nx, 0, 0], o);
// a Z-plane wall with a rectangular hole
function k3wallZhole(x0, x1, y0, y1, z, nz, col, h, o) { return [k3wallZ(x0, x1, y0, h.y0, z, nz, col, o), k3wallZ(x0, x1, h.y1, y1, z, nz, col, o), k3wallZ(x0, h.x0, h.y0, h.y1, z, nz, col, o), k3wallZ(h.x1, x1, h.y0, h.y1, z, nz, col, o)]; }
const HEART = ['0110000110', '1111001111', '1111111111', '1111111111', '0111111110', '0011111100', '0001111000', '0000110000'];
// windows on a Z-facing facade; lit(floor, col) -> [r,g,b] | null
function k3facadeZ(x0, wd, y0, z, nz, floors, cols, lit, skip) {
  const fs = [], cw = wd / cols, FH = NS.FH;
  for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) {
    if (skip && skip(f, k)) continue; const em = lit(f, k) || [14, 22, 44], cx = x0 + cw * (k + .5), yy = y0 + f * FH + 8;
    fs.push(k3q([[cx - 9, yy, z + nz * .35], [cx + 9, yy, z + nz * .35], [cx + 9, yy + 20, z + nz * .35], [cx - 9, yy + 20, z + nz * .35]], em, [0, 0, nz], { em }));
  }
  return fs;
}
function k3facadeX(z0, wd, y0, x, nx, floors, cols, lit) {
  const fs = [], cw = wd / cols;
  for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) { const em = lit(f, k) || [14, 22, 44], cz = z0 + cw * (k + .5), yy = y0 + f * NS.FH + 8; fs.push(k3q([[x + nx * .35, yy, cz - 9], [x + nx * .35, yy, cz + 9], [x + nx * .35, yy + 20, cz + 9], [x + nx * .35, yy + 20, cz - 9]], em, [nx, 0, 0], { em })); }
  return fs;
}
let NS_STATIC = null;
function nsStatic() {
  if (NS_STATIC) return NS_STATIC;
  const T = NS.TW, FH = NS.FH, H = FH * NS.FL, ob = [];
  // tower shell: opaque facade above the lobby, solid concrete lobby sides
  const tw = [];
  tw.push(k3wallZ(-T, T, 34, H, -T, -1, '#2a3550'), k3wallZ(-T, T, 34, H, T, 1, '#2a3550'), k3wallX(-T, T, 34, H, -T, -1, '#2a3550'), k3wallX(-T, T, 34, H, T, 1, '#2a3550'), k3ceil(-T, T, -T, T, H + 0, '#222a40'));
  tw.push(k3wallZ(-T, T, 0, 34, T, 1, '#3a3f4c'), k3wallX(-T, T, 0, 34, -T, -1, '#3a3f4c'), k3wallX(-T, T, 0, 34, T, 1, '#3a3f4c'));
  tw.push(k3floor(-T, T, -T, T, H, '#1a2038', {}));
  tw.push(...k3box(-T - 4, T + 4, H, H + 8, -T - 4, T + 4, '#2c3550'), ...k3box(-30, 30, H + 8, H + 40, -30, 30, '#3a4460'));
  for (let i = 0; i < 4; i++) tw.push(...k3box(-T + i * 87, -T + i * 87 + 8, 34, H, -T - 3, -T, '#1c2438'));
  ob.push({ id: 'tower', c: [0, H / 2, 0], faces: tw });
  const Hs = NS.HOSP, hh = Hs.fl * FH;
  ob.push({ id: 'hosp', c: [0, hh / 2, (Hs.z0 + Hs.z1) / 2], faces: [k3wallX(Hs.z0, Hs.z1, 0, hh, Hs.x0, -1, '#c8ccd6'), k3wallX(Hs.z0, Hs.z1, 0, hh, Hs.x1, 1, '#c8ccd6'), k3wallZ(Hs.x0, Hs.x1, 0, hh, Hs.z0, -1, '#c8ccd6'), k3ceil(Hs.x0, Hs.x1, Hs.z0, Hs.z1, hh, '#a8acb8'), ...k3box(-26, 26, hh, hh + 22, Hs.z1 - 40, Hs.z1 - 20, '#d8dce6'), ...k3box(-5, 5, hh + 22, hh + 60, Hs.z1 - 32, Hs.z1 - 28, '#d03030', { em: [200, 30, 30] }), ...k3box(-16, 16, hh + 36, hh + 44, Hs.z1 - 32, Hs.z1 - 28, '#d03030', { em: [200, 30, 30] })] });
  // skyline
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + hash(i) * .2, rr = 1700 + hash(i + 3) * 1400, bx = Math.cos(a) * rr, bz = Math.sin(a) * rr, w = 90 + hash(i + 5) * 150, h = 300 + hash(i + 7) * 900; const fs = k3box(bx - w / 2, bx + w / 2, 0, h, bz - w / 2, bz + w / 2, '#1c2238'); for (let k = 0; k < 18; k++) { const wx = bx + (hash(i * 9 + k) - .5) * w * .8, wy = 30 + hash(i * 7 + k + 2) * (h - 40), n = k3norm([bx - 0, 0, bz - 0]); fs.push(k3q([[wx - 5, wy, 0], [wx + 5, wy, 0], [wx + 5, wy + 8, 0], [wx - 5, wy + 8, 0]], [255, 210, 130], [0, 0, 1], { em: [255, 210, 130], skip: 1 })); } ob.push({ id: 'sky' + i, c: [bx, h / 2, bz], faces: fs.slice(0, 6), win: { bx, bz, w, h, i } }); }
  NS_STATIC = { ob }; return NS_STATIC;
}
function k3cityGround(c, cam, o) {
  const q = (x0, x1, z0, z1, col) => k3poly(c, cam, [[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], col, 1, 0);
  const sh = (col, fk) => col;
  q(-6000, 6000, -6000, 6000, 'rgb(22,26,44)');
  q(-700, 700, -330, -130, 'rgb(48,54,76)'); q(-700, 700, -540, -480, 'rgb(40,46,66)'); q(-6000, 6000, -480, -330, 'rgb(20,22,34)');
  for (let i = -12; i < 12; i++) q(i * 60 + 10, i * 60 + 40, -408, -402, 'rgb(150,150,130)');
  for (let i = -5; i < 5; i++) for (let j = 0; j < 3; j++) if ((i + j) & 1) q(i * 66, i * 66 + 66, -330 + j * 66, -330 + j * 66 + 66, 'rgb(56,62,86)');
}
// ---- the city draw -----------------------------------------------------------------------------------------------------------------------
function k3town(c, t, cam, o = {}) {
  P3.NEAR = 6;
  try {
    const st = nsStatic(), d3 = (x, y, z) => Math.hypot(x - cam.pos[0], y - cam.pos[1], z - cam.pos[2]), T = NS.TW, FH = NS.FH;
    const inside = !!o.interior;
    if (!o.noSky) { k3env('city'); k3sky(c, cam, t, true); } else { c.fillStyle = '#0a0d16'; c.fillRect(0, 0, W, H); }
    if (!o.noCity) {
      k3env('city'); k3cityGround(c, cam, o);
      const items = [], H = FH * NS.FL, heartP = o.heartP || 0;
      // tower windows: heart + a few stray lights
      const litT = (f, k) => { const r = 16 - f; if (r >= 0 && r < 8 && HEART[r][k] === '1' && heartP * 9 > (7 - r)) return [255, 196, 120]; if (o.stray && hash(f * 13 + k * 7 + 3) > .93) return [90, 120, 160]; return null; };
      const lampE = []; for (let i = -6; i <= 6; i++) { const x = i * 120; lampE.push(...k3tube([x, 0, -470], [x, 62, -470], 1.2, .8, '#2a2d38', 5), ...k3box(x - 5, x + 5, 60, 64, -474, -466, '#ffe6a8', { em: [255, 230, 160] })); }
      items.push({ z: d3(0, 30, -470), fn: () => { k3drawFaces(c, cam, lampE, 0, .4); for (let i = -6; i <= 6; i++) { const p = p3(cam, i * 120, 62, -470); if (p.zc > 20) glow(c, p.x, p.y, Math.min(260, 7000 * p.k / 8 + 10), '255,210,140', .35); } } });
      const cars = [[-300, -420, 0, '#8a2a2a'], [200, -440, 1, '#2a4a8a'], [-80, -445, 0, '#c8c8d0'], [520, -410, 1, '#2a6a4a']]; const cf = []; for (const [cx, cz, dr, col] of cars) { cf.push(...k3box(cx - 14, cx + 14, 1, 6, cz - 6, cz + 6, col), ...k3box(cx - 7, cx + 8, 6, 11, cz - 5, cz + 5, '#16202c'), ...k3box(cx - 14.2, cx - 13.2, 2, 4, cz - 4, cz - 2, '#ffe0a0', { em: [255, 224, 160] }), ...k3box(cx + 13.2, cx + 14.2, 2, 4, cz + 2, cz + 4, '#ff3030', { em: [255, 40, 40] })); }
      items.push({ z: d3(0, 5, -430), fn: () => k3drawFaces(c, cam, cf, 0, .4) });
      for (const b of st.ob) {
        if (b.id === 'tower') items.push({ z: d3(0, H / 2, 0), fn: () => {
          k3drawFaces(c, cam, b.faces, 0, .5);
          if (o.noWindows) return;
          const wins = [...(cam.pos[2] < -T ? k3facadeZ(-T, 2 * T, 36, -T, -1, 23, 10, litT) : []), ...(cam.pos[2] > T ? k3facadeZ(-T, 2 * T, 36, T, 1, 23, 10, (f, k) => (hash(f * 5 + k) > .9 ? [90, 120, 160] : null)) : []), ...(cam.pos[0] < -T ? k3facadeX(-T, 2 * T, 36, -T, -1, 23, 10, (f, k) => (hash(f * 3 + k + 9) > .9 ? [90, 120, 160] : null)) : []), ...(cam.pos[0] > T ? k3facadeX(-T, 2 * T, 36, T, 1, 23, 10, (f, k) => (hash(f * 4 + k + 2) > .9 ? [90, 120, 160] : null)) : [])];
          k3drawFaces(c, cam, wins, 0, 0);
          if (heartP > .02 && cam.pos[2] < -T) { const hp = p3(cam, 0, 504, -T); if (hp.zc > 20) glow(c, hp.x, hp.y, Math.min(900, 3200 * hp.k), '255,180,110', .42 * Math.min(1, heartP * 1.3)); }
        } });
        else if (b.id === 'hosp') items.push({ z: d3(0, 140, -650), fn: () => {
          const Hs = NS.HOSP, hh = Hs.fl * FH, fl = [];
          const hole = { x0: -12, x1: 12, y0: 4 * FH + 14, y1: 4 * FH + 34 };
          fl.push(...k3wallZhole(Hs.x0, Hs.x1, 0, hh, Hs.z1, 1, '#c8ccd6', hole));
          k3drawFaces(c, cam, b.faces.concat(fl), 0, .5);
          if (cam.pos[2] > Hs.z1) { const w = k3facadeZ(Hs.x0, Hs.x1 - Hs.x0, 6, Hs.z1, 1, 8, 8, (f, k) => (hash(f * 7 + k) > .82 ? [120, 170, 220] : [30, 40, 66]), (f, k) => f === 4 && k === 4); k3drawFaces(c, cam, w, 0, 0); }
          const hw = p3(cam, 0, 4 * FH + 20, Hs.z1); if (hw.zc > 20 && o.hosp) glow(c, hw.x, hw.y, Math.min(260, 700 * hw.k), '255,230,170', .35 * o.hosp);
        } });
        else if (!o.noSkyline) items.push({ z: d3(...b.c), fn: () => { const w = b.win; k3drawFaces(c, cam, b.faces, 0, .3); const fs = []; for (let k = 0; k < 22; k++) { const ang = Math.atan2(cam.pos[2] - w.bz, cam.pos[0] - w.bx), onx = Math.abs(Math.cos(ang)) > Math.abs(Math.sin(ang)); const wy = 30 + hash(w.i * 7 + k + 2) * (w.h - 40), off = (hash(w.i * 9 + k) - .5) * w.w * .8; if (onx) { const sx = Math.sign(Math.cos(ang)); fs.push(k3q([[w.bx + sx * (w.w / 2 + .3), wy, w.bz + off - 5], [w.bx + sx * (w.w / 2 + .3), wy, w.bz + off + 5], [w.bx + sx * (w.w / 2 + .3), wy + 8, w.bz + off + 5], [w.bx + sx * (w.w / 2 + .3), wy + 8, w.bz + off - 5]], [255, 210, 130], [sx, 0, 0], { em: [255, 210, 130] })); } else { const sz = Math.sign(Math.sin(ang)); fs.push(k3q([[w.bx + off - 5, wy, w.bz + sz * (w.w / 2 + .3)], [w.bx + off + 5, wy, w.bz + sz * (w.w / 2 + .3)], [w.bx + off + 5, wy + 8, w.bz + sz * (w.w / 2 + .3)], [w.bx + off - 5, wy + 8, w.bz + sz * (w.w / 2 + .3)]], [255, 210, 130], [0, 0, sz], { em: [255, 210, 130] })); } } k3drawFaces(c, cam, fs, 0, 0); } });
      }
      if (o.outside) for (const it of o.outside(d3)) items.push(it);
      items.sort((p, q) => q.z - p.z); items.forEach(i => i.fn());
    }
    // interiors: shells first (enclosing, order free), then furniture and people sorted
    if (o.shells) { k3env(o.roomEnv || 'room'); if (o.dark) K3.AMB = K3.AMB.map(v => v * (1 - o.dark * .75)); for (const sh of o.shells) k3drawFaces(c, cam, sh, 0, .4); }
    if (o.things) { const th = o.things.map(it => ({ z: it.z === undefined ? d3(...it.at) : it.z, it })).sort((p, q) => q.z - p.z); for (const { it } of th) { k3env(o.roomEnv || 'room'); if (o.dark) K3.AMB = K3.AMB.map(v => v * (1 - o.dark * .75)); if (it.faces) k3drawFaces(c, cam, it.faces, 0, .5); if (it.person) k3drawPerson(c, cam, it.person.a, it.person.pal, 0, it.person.s || 1); if (it.fn) it.fn(); } }
    k3env('city');
  } finally { P3.NEAR = 60; }
}
