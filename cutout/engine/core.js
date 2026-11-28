// Core drawing kit: math, easing, seeded noise, cel-shaded shapes, camera layers.
'use strict';
const W = 1080, H = 1920, TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, u) => a + (b - a) * u;
const ease = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const ease2 = u => { u = clamp(u); return u * u * u * (u * (u * 6 - 15) + 10); };
const easeOut = u => 1 - Math.pow(1 - clamp(u), 3);
const easeIn = u => Math.pow(clamp(u), 3);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = x => { const i = Math.floor(x), f = x - i; return lerp(hash(i), hash(i + 1), f * f * (3 - 2 * f)); };

// ---- paths -----------------------------------------------------------------
function poly(pts, close = true) {
  const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]);
  if (close) p.closePath(); return p;
}
// Closed Catmull-Rom spline through points. A third value of 1 marks a hard corner.
function smooth(pts, close = true, k = 1 / 6) {
  const p = new Path2D(), n = pts.length, at = i => pts[close ? (i + n) % n : clamp(i, 0, n - 1)];
  p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
    const k1 = b[2] ? 0 : k, k2 = c[2] ? 0 : k;
    p.bezierCurveTo(b[0] + (c[0] - a[0]) * k1, b[1] + (c[1] - a[1]) * k1,
      c[0] - (d[0] - b[0]) * k2, c[1] - (d[1] - b[1]) * k2, c[0], c[1]);
  }
  if (close) p.closePath(); return p;
}
const circle = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, TAU); return p; };
const oval = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, TAU); return p; };
const box = (x, y, w, h, r = 0) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };

function fill(c, path, color, alpha = 1) {
  c.save(); c.globalAlpha *= alpha; c.fillStyle = color; c.fill(path); c.restore();
}
function line(c, pts, color, w, alpha = 1, curved = true) {
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round';
  c.stroke(curved && pts.length > 2 ? smooth(pts, false) : poly(pts, false)); c.restore();
}
// Cel-shaded cutout piece: soft paper shadow, ink edge, flat base, core shadow away
// from the light and a rim on the lit side.
function cel(c, path, o) {
  const L = o.light || [-0.8, -0.6], ink = o.ink === undefined ? '#0a0d14' : o.ink, lw = o.lw === undefined ? 5 : o.lw;
  c.save();
  if (o.drop) { c.save(); c.translate(-L[0] * o.drop, -L[1] * o.drop); fill(c, path, '#000000', 0.28); c.restore(); }
  if (ink && lw) { c.strokeStyle = ink; c.lineWidth = lw * 2; c.lineJoin = 'round'; c.stroke(path); }
  c.fillStyle = o.base; c.fill(path);
  c.clip(path);
  const crescent = (dx, dy, color, alpha) => {
    const m = new Path2D(); m.rect(-6000, -6000, 12000, 12000);
    m.addPath(path, new DOMMatrix().translate(dx, dy));
    c.globalAlpha = alpha; c.fillStyle = color; c.fill(m, 'evenodd'); c.globalAlpha = 1;
  };
  if (o.shade) crescent(L[0] * (o.depth || 16), L[1] * (o.depth || 16), o.shade, 1);
  if (o.rim) crescent(-L[0] * (o.rimW || 5), -L[1] * (o.rimW || 5), o.rim, o.rimA === undefined ? 0.85 : o.rimA);
  c.restore();
}
function vgrad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach(([u, col]) => g.addColorStop(u, col)); return g;
}
function glow(c, x, y, r, rgb, a, mode = 'lighter') {
  if (a <= 0.003) return;
  c.save(); c.globalCompositeOperation = mode;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.35, `rgba(${rgb},${a * 0.4})`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
// ---- camera ----------------------------------------------------------------
// cam = {x, y, z, r}: world point shown at screen centre, zoom and roll.
// depth 0 is infinitely far, 1 is the subject plane, above 1 is foreground.
function layer(c, cam, depth, fn) {
  const z = 1 + (cam.z - 1) * Math.min(depth, 1.4);
  const x = 540 + (cam.x - 540) * depth, y = 960 + (cam.y - 960) * depth;
  c.save(); c.translate(540, 960); c.rotate(cam.r || 0); c.scale(z, z); c.translate(-x, -y); fn(); c.restore();
}
// Keyframed camera: keys [[time, x, y, zoom, roll], ...] with eased segments.
function camKeys(t, keys, e = ease) {
  let a = keys[0], b = keys[0];
  for (let i = 0; i < keys.length; i++) { if (t >= keys[i][0]) { a = keys[i]; b = keys[i + 1] || keys[i]; } }
  const u = a === b ? 0 : e(seg(t, a[0], b[0]));
  const v = i => lerp(a[i] || 0, b[i] || 0, u);
  return { x: v(1), y: v(2), z: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), u)), r: v(4) };
}
const cache = new Map();
// Pre-painted static art, drawn once into an offscreen canvas.
function painted(key, x, y, w, h, scale, fn) {
  let cv = cache.get(key);
  if (!cv) {
    cv = new OffscreenCanvas(Math.ceil(w * scale), Math.ceil(h * scale));
    const g = cv.getContext('2d'); g.scale(scale, scale); g.translate(-x, -y); fn(g); cache.set(key, cv);
  }
  return c => c.drawImage(cv, x, y, w, h);
}
