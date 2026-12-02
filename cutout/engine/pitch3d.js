// A small perspective camera for flat cutouts. Ground, boxes and standing figures live in a
// 3D world (x right, y up, z forward). The camera can sit straight overhead, then curve down
// to eye level in one unbroken move: figures cross-fade from top-down glyphs to front-facing
// cutouts as the camera tilts. Not a 3D engine: only what a flat story needs.
'use strict';
const P3 = { F: 1050, NEAR: 60 };

// keys: [time, distance, pitchDegrees (90 = straight down), targetZ, targetY, targetX]
function p3cam(t, keys) {
  const n = keys.length; let i = 0; while (i < n - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, n - 1)], u = easeInOut(seg(t, a[0], b[0]));
  const v = j => j === 1 ? Math.exp(lerp(Math.log(a[1]), Math.log(b[1]), u)) : lerp(a[j] || 0, b[j] || 0, u);
  const D = v(1), ph = v(2) * Math.PI / 180, tz = v(3), ty = v(4), tx = v(5), s = Math.sin(ph), c = Math.cos(ph);
  return { x: tx, y: ty + D * s, z: tz - D * c, s, c, ph, deg: v(2), D };
}
const easeInOut = u => { u = clamp(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };

function p3(cam, X, Y, Z) {
  const vx = X - cam.x, vy = Y - cam.y, vz = Z - cam.z, zc = -vy * cam.s + vz * cam.c, yc = vy * cam.c + vz * cam.s;
  return { x: 540 + P3.F * vx / zc, y: 960 - P3.F * yc / zc, k: P3.F / zc, zc };
}
// a ground or wall polygon from 3D points, clipped against the near plane
function p3poly(c, cam, pts, color, alpha = 1, stroke) {
  const q = pts.map(([X, Y, Z]) => { const vx = X - cam.x, vy = Y - cam.y, vz = Z - cam.z; return [vx, vy * cam.c + vz * cam.s, -vy * cam.s + vz * cam.c]; });
  const out = [];
  for (let i = 0; i < q.length; i++) {
    const a = q[i], b = q[(i + 1) % q.length], ina = a[2] >= P3.NEAR, inb = b[2] >= P3.NEAR;
    if (ina) out.push(a);
    if (ina !== inb) { const u = (P3.NEAR - a[2]) / (b[2] - a[2]); out.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u), P3.NEAR]); }
  }
  if (out.length < 3) return;
  const path = poly(out.map(([x, y, z]) => [540 + P3.F * x / z, 960 - P3.F * y / z]));
  fill(c, path, color, alpha);
  if (stroke) { c.save(); c.strokeStyle = stroke[0]; c.lineWidth = stroke[1]; c.stroke(path); c.restore(); }
}
// a block standing on the ground: the faces the camera can see
function p3box(c, cam, x0, x1, z0, z1, h, cols) {
  const [top, front, side] = cols;
  if (cam.z < z0) p3poly(c, cam, [[x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]], front);
  if (cam.x > x1) p3poly(c, cam, [[x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]], side);
  if (cam.x < x0) p3poly(c, cam, [[x0, 0, z0], [x0, 0, z1], [x0, h, z1], [x0, h, z0]], side);
  if (cam.y > h) p3poly(c, cam, [[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]], top);
}
// horizon line on screen (very negative when looking straight down)
const p3horizon = cam => 960 - P3.F * Math.tan(Math.min(cam.ph, 1.5)) ;
// 0 when the camera is level, 1 when it looks straight down: used to cross-fade figures
const p3top = cam => clamp((cam.deg - 52) / 26);
