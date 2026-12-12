// ROUTE 9 — core: 3D camera, lighting, world (road, trees, sign, depot, sky) and the bus.
'use strict';
const W = 1080, H = 1920, NEAR = 0.15;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const rgb = (c, a = 1) => `rgba(${clamp(c[0], 0, 255) | 0},${clamp(c[1], 0, 255) | 0},${clamp(c[2], 0, 255) | 0},${a})`;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const hsh = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const INK = 'rgba(6,8,20,0.88)';

// ---------- camera ----------
let CAM;
function setCamFrom(tx, ty, tz, yawDeg, r, h, F, shake = 0, t = 0) {
  const yaw = yawDeg * Math.PI / 180;
  const C = [tx + r * Math.sin(yaw) + Math.sin(t * 1.3) * shake, h + Math.sin(t * 0.9 + 1) * shake * 0.7, tz + r * Math.cos(yaw) + Math.cos(t * 1.1) * shake];
  const L = [tx, ty, tz];
  const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const f = nrm([L[0] - C[0], L[1] - C[1], L[2] - C[2]]);
  let right = cross(f, [0, 1, 0]); if (Math.hypot(...right) < 1e-4) right = [1, 0, 0]; right = nrm(right);
  const up = cross(right, f);
  CAM = { C, f, right, up, F, tx, ty, tz, yaw, r, h };
}
function toCam(p) { const d = [p[0] - CAM.C[0], p[1] - CAM.C[1], p[2] - CAM.C[2]]; return [dot(d, CAM.right), dot(d, CAM.up), dot(d, CAM.f)]; }
function proj(p) { const c = toCam(p); if (c[2] < NEAR) return null; return [W / 2 + CAM.F * c[0] / c[2], H / 2 - CAM.F * c[1] / c[2], c[2]]; }
function polyScreen(pts) {
  const cs = pts.map(toCam), out = [];
  for (let i = 0; i < cs.length; i++) {
    const a = cs[i], b = cs[(i + 1) % cs.length], ia = a[2] > NEAR, ib = b[2] > NEAR;
    if (ia) out.push(a);
    if (ia !== ib) { const u = (NEAR - a[2]) / (b[2] - a[2]); out.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u), NEAR]); }
  }
  return out.map(c => [W / 2 + CAM.F * c[0] / c[2], H / 2 - CAM.F * c[1] / c[2]]);
}
function fillPoly(pts, col, ink, lw = 2.2) {
  const s = polyScreen(pts); if (s.length < 3) return null;
  ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath();
  if (col) { ctx.fillStyle = col; ctx.fill(); }
  if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
  return s;
}
const distTo = p => Math.hypot(p[0] - CAM.C[0], p[1] - CAM.C[1], p[2] - CAM.C[2]);

// ---------- state shared per frame ----------
const ST = { t: 0, bz: 0, bx: -1.7, busDoor: 0, headlights: 1, interiorOn: 1, flick: 1, moon: 0.5, night: 0, tl: 0, brake: 0 };
const BUS_L = 5.5, BUS_HW = 1.25, FLOOR = 0.35, ROOF = 3.1;
const bpt = (x, y, z) => [x + ST.bx, y, z + ST.bz];       // bus-local -> world
const insideBus = p => Math.abs(p[0] - ST.bx) < BUS_HW + 0.05 && p[1] > 0.3 && p[1] < 3.2 && Math.abs(p[2] - ST.bz) < BUS_L + 0.05;

// ---------- lighting ----------
const FOG = [16, 26, 52];
const MD = (() => { const v = [0.35, 0.8, -0.45], l = Math.hypot(...v); return v.map(x => x / l); })();
function fogAmt(d) { return Math.pow(clamp((d - 8) / 70, 0, 1), 1.15) * 0.93; }
function shade(base, n, cen, opt = {}) {
  const inside = opt.inside !== undefined ? opt.inside : insideBus(cen);
  let c;
  if (inside) {
    const lamp = 0.62 * ST.interiorOn * ST.flick;
    const lm = 0.55 + 0.45 * Math.max(0, -n[1] * 0.6 + 0.4);
    c = [base[0] * (0.30 + lamp * lm) + 18 * lamp, base[1] * (0.28 + lamp * lm * 0.92) + 12 * lamp, base[2] * (0.30 + lamp * lm * 0.72)];
    c = [c[0] + 70 * lamp * 0.35, c[1] + 50 * lamp * 0.3, c[2] + 20 * lamp * 0.2];
  } else {
    const lm = Math.max(0, dot(n, MD));
    c = [base[0] * (0.21 + 0.42 * lm) + 4, base[1] * (0.25 + 0.44 * lm) + 10, base[2] * (0.34 + 0.58 * lm) + 28];
    // headlights
    if (ST.headlights > 0) {
      for (const sx of [-0.8, 0.8]) {
        const hp = bpt(sx, 0.9, BUS_L + 0.1);
        const dx = cen[0] - hp[0], dy = cen[1] - hp[1], dz = cen[2] - hp[2], d = Math.hypot(dx, dy, dz) + 1e-6;
        const cone = Math.max(0, dz / d) ** 5, facing = Math.max(0, -(n[0] * dx + n[1] * dy + n[2] * dz) / d);
        const w = Math.min(0.55, ST.headlights * cone * (0.3 + 0.7 * facing) * 2.4 / (1 + (d / 6) ** 2));
        c[0] += 255 * w * 0.55; c[1] += 235 * w * 0.5; c[2] += 180 * w * 0.35;
      }
    }
    // window spill
    const dxb = cen[0] - ST.bx, dzb = cen[2] - ST.bz, db = Math.hypot(Math.max(0, Math.abs(dxb) - BUS_HW), Math.max(0, Math.abs(dzb) - BUS_L), cen[1] - 1.6);
    const w2 = 0.26 * ST.interiorOn * ST.flick / (1 + (db / 2.4) ** 2);
    c[0] += 255 * w2 * 0.8; c[1] += 190 * w2 * 0.7; c[2] += 90 * w2 * 0.4;
    // depot lamp
    const dd = Math.hypot(cen[0] + 5, cen[1] - 3.2, cen[2] - 44); const w3 = 0.9 / (1 + (dd / 5) ** 2);
    c[0] += 255 * w3 * 0.8; c[1] += 200 * w3 * 0.7; c[2] += 110 * w3 * 0.4;
  }
  return mixc(c, FOG, fogAmt(distTo(cen)));
}

const glow = document.createElement('canvas'); glow.width = glow.height = 128;
{ const g = glow.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.45)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
const tintCache = {};
function glowTint(col) { const k = col.join(','); if (tintCache[k]) return tintCache[k]; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.drawImage(glow, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = rgb(col); g.fillRect(0, 0, 128, 128); g.globalCompositeOperation = 'destination-in'; g.drawImage(glow, 0, 0); tintCache[k] = c; return c; }
function drawGlow(p, size, col, a) {
  const s = proj(p); if (!s) return;
  const px = size * CAM.F / s[2]; if (px < 1.5 || px > 8000) return;
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(a, 0, 1);
  ctx.drawImage(glowTint(col), s[0] - px / 2, s[1] - px / 2, px, px);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}

// ---------- primitives ----------
function box(x0, y0, z0, x1, y1, z1, base, o = {}) {
  const faces = [
    { n: [0, 1, 0], v: [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]] },
    { n: [1, 0, 0], v: [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]] },
    { n: [-1, 0, 0], v: [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]] },
    { n: [0, 0, 1], v: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]] },
    { n: [0, 0, -1], v: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]] },
  ];
  for (const f of faces) {
    const cen = [(f.v[0][0] + f.v[2][0]) / 2, (f.v[0][1] + f.v[2][1]) / 2, (f.v[0][2] + f.v[2][2]) / 2];
    if (dot(f.n, [CAM.C[0] - cen[0], CAM.C[1] - cen[1], CAM.C[2] - cen[2]]) <= 0) continue;
    const col = o.em ? mixc(shade(base, f.n, cen, o), o.em, o.emk || 0.8) : shade(base, f.n, cen, o);
    fillPoly(f.v, rgb(col), o.noink ? null : INK, o.lw || 2.2);
  }
}
function bbox(lx0, ly0, lz0, lx1, ly1, lz1, base, o = {}) { // bus-local box
  const a = bpt(lx0, ly0, lz0), b = bpt(lx1, ly1, lz1);
  box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2]), base, o);
}
function textOnQuad(text, q, font, fill, stroke) { // q: 4 world pts, p0 left-top, p1 right-top, p3 left-bottom
  let s = q.map(p => proj(p)); if (s.some(v => !v)) return;
  const cr = (s[1][0] - s[0][0]) * (s[3][1] - s[0][1]) - (s[1][1] - s[0][1]) * (s[3][0] - s[0][0]);
  if (cr > 0) s = [s[1], s[0], s[3], s[2]]; // seen from behind: read it from the other corner
  const w = Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]), hgt = Math.hypot(s[3][0] - s[0][0], s[3][1] - s[0][1]);
  const ang = Math.atan2(s[1][1] - s[0][1], s[1][0] - s[0][0]); if (w < 6) return;
  ctx.save(); ctx.translate((s[0][0] + s[2][0]) / 2, (s[0][1] + s[2][1]) / 2); ctx.rotate(ang);
  ctx.font = `${Math.max(6, hgt * 0.8) | 0}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (stroke) { ctx.lineWidth = Math.max(1, hgt * 0.06); ctx.strokeStyle = stroke; ctx.strokeText(text, 0, 0); }
  ctx.fillStyle = fill; ctx.fillText(text, 0, 0); ctx.restore();
}

// ---------- sky ----------
const stars = []; for (let i = 0; i < 320; i++) { const a = hsh(i) * Math.PI * 2, e = Math.asin(0.04 + hsh(i + 900) * 0.96); stars.push({ d: [Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)], s: 0.6 + hsh(i + 50) * 1.7, ph: hsh(i + 70) * 6 }); }
function drawSky(t) {
  const hd = [CAM.f[0], 0, CAM.f[2]]; const hl = Math.hypot(hd[0], hd[2]) || 1;
  const hdn = [hd[0] / hl * 1e5, 0, hd[2] / hl * 1e5];
  const cz = dot(hdn, CAM.f), cy = dot(hdn, CAM.up);
  const hy = H / 2 - CAM.F * cy / cz;
  const g = ctx.createLinearGradient(0, hy - 2600, 0, hy);
  g.addColorStop(0, '#03060f'); g.addColorStop(0.5, '#0a1530'); g.addColorStop(0.85, '#16284f'); g.addColorStop(1, rgb(mixc(FOG, [40, 62, 100], 0.55)));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (const s of stars) {
    const cx = dot(s.d, CAM.right), cy2 = dot(s.d, CAM.up), cz2 = dot(s.d, CAM.f); if (cz2 < 0.05) continue;
    const x = W / 2 + CAM.F * cx / cz2, y = H / 2 - CAM.F * cy2 / cz2; if (x < 0 || x > W || y < 0 || y > H || y > hy) continue;
    const tw = 0.6 + 0.4 * Math.sin(t * 2 + s.ph);
    ctx.fillStyle = `rgba(255,250,230,${0.85 * tw * clamp((hy - y) / 300, 0.15, 1)})`; ctx.beginPath(); ctx.arc(x, y, s.s, 0, 7); ctx.fill();
  }
  const md = (() => { const v = [0.75, 0.62, 0.5], l = Math.hypot(...v); return v.map(x => x / l); })();
  const cx = dot(md, CAM.right), cy2 = dot(md, CAM.up), cz2 = dot(md, CAM.f);
  if (cz2 > 0.05) {
    const x = W / 2 + CAM.F * cx / cz2, y = H / 2 - CAM.F * cy2 / cz2, rr = CAM.F * 0.1 / cz2;
    const hg = ctx.createRadialGradient(x, y, rr * 0.8, x, y, rr * 5); hg.addColorStop(0, 'rgba(180,205,255,0.30)'); hg.addColorStop(1, 'rgba(180,205,255,0)');
    ctx.fillStyle = hg; ctx.fillRect(x - rr * 5, y - rr * 5, rr * 10, rr * 10);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.clip();
    ctx.fillStyle = '#e8eeff'; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    ctx.fillStyle = 'rgba(150,170,210,0.45)'; for (const [ox, oy, rs] of [[-0.3, -0.2, 0.2], [0.25, 0.2, 0.28], [0.1, -0.45, 0.13]]) { ctx.beginPath(); ctx.arc(x + ox * rr, y + oy * rr, rs * rr, 0, 7); ctx.fill(); }
    const ph = ST.moon; // 0 new .. .5 full .. 1 new
    if (ph < 0.46 || ph > 0.54) { const off = Math.cos(ph * Math.PI * 2) * rr * 1.9; ctx.fillStyle = 'rgba(6,12,30,0.93)'; ctx.beginPath(); ctx.arc(x + (ph < 0.5 ? -1 : 1) * Math.abs(off) * (ph < .5 ? 1 : 1) * -1 + 0, y, rr * 1.02, 0, 7); ctx.fill(); }
    ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke();
  }
  return hy;
}

// ---------- ground, road, scenery ----------
function drawGround(t, hy) {
  const fg = ctx.createLinearGradient(0, hy, 0, hy + 600); fg.addColorStop(0, rgb(mixc(FOG, [40, 62, 100], 0.4))); fg.addColorStop(1, rgb(mixc(FOG, [8, 12, 22], 0.7)));
  ctx.fillStyle = fg; ctx.fillRect(0, Math.max(hy, 0), W, H);
  const cz = Math.floor((CAM.tz) / 6) * 6;
  // ground tiles (dry cracked earth) and road
  for (let j = -9; j < 14; j++) {
    const z0 = cz + j * 6, z1 = z0 + 6;
    for (const [x0, x1, kind] of [[-30, -6, 'dirt'], [-6, -3.2, 'shoulder'], [-3.2, 3.2, 'road'], [3.2, 6, 'shoulder'], [6, 30, 'dirt']]) {
      const cen = [(x0 + x1) / 2, 0, (z0 + z1) / 2], hv = hsh(Math.round(z0 / 6) * 13 + x0);
      const base = kind === 'road' ? [58 + hv * 8, 62 + hv * 8, 74 + hv * 8] : kind === 'shoulder' ? [96 + hv * 20, 86 + hv * 14, 70 + hv * 10] : [74 + hv * 22, 66 + hv * 14, 52 + hv * 12];
      fillPoly([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], rgb(shade(base, [0, 1, 0], cen, { inside: false })), kind === 'dirt' ? null : 'rgba(6,8,20,0.25)', 1.2);
    }
  }
  // dashed centre line + edge lines
  for (let j = -9 * 6; j < 14 * 6; j += 6) {
    const z0 = cz + j; for (const dz of [0, 3]) { const a = z0 + dz; fillPoly([[-0.1, 0.01, a], [0.1, 0.01, a], [0.1, 0.01, a + 1.6], [-0.1, 0.01, a + 1.6]], rgb(shade([200, 190, 120], [0, 1, 0], [0, 0, a], { inside: false })), null); }
    fillPoly([[-3.05, 0.01, z0], [-2.95, 0.01, z0], [-2.95, 0.01, z0 + 6], [-3.05, 0.01, z0 + 6]], rgb(shade([190, 190, 190], [0, 1, 0], [-3, 0, z0], { inside: false })), null);
    fillPoly([[2.95, 0.01, z0], [3.05, 0.01, z0], [3.05, 0.01, z0 + 6], [2.95, 0.01, z0 + 6]], rgb(shade([190, 190, 190], [0, 1, 0], [3, 0, z0], { inside: false })), null);
  }
  // cracks in the dry earth
  ctx.strokeStyle = 'rgba(6,8,20,0.55)'; ctx.lineWidth = 2;
  for (let k = 0; k < 90; k++) {
    const z = cz - 50 + (k % 30) * 3.3 + hsh(k) * 2, side = k % 3 === 0 ? 1 : -1, x = side * (3.6 + hsh(k + 9) * 3.2);
    const a = proj([x, 0.02, z]), b = proj([x + side * 0.5, 0.02, z + 0.4]), c = proj([x + side * 0.9, 0.02, z + 0.1]); if (!a || !b || !c) continue;
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
  }
}
function pine(x, z, s, items, seed) {
  items.push({ d: distTo([x, 3 * s, z]), f: () => {
    const base = proj([x, 0, z]), top = proj([x, 7 * s, z]); if (!base || !top) return;
    const o = shade([22, 44, 40], [0, 0, 1], [x, 3 * s, z], { inside: false });
    fillPoly([[x - .12 * s, 0, z], [x + .12 * s, 0, z], [x + .1 * s, 1.4 * s, z], [x - .1 * s, 1.4 * s, z]], rgb(shade([48, 34, 26], [0, 0, 1], [x, 1, z], { inside: false })), INK, 1.6);
    for (let k = 0; k < 4; k++) { const y0 = (1.0 + k * 1.5) * s, w = (1.7 - k * 0.32) * s; fillPoly([[x - w, y0, z], [x + w, y0, z], [x, y0 + 2.7 * s, z]], rgb(mixc(o, [30, 64, 56], 0.2 * (3 - k) / 3)), INK, 1.8); }
  } });
}
function drawScenery(t, items) {
  const cz = Math.floor(CAM.tz / 14) * 14;
  for (let i = -8; i <= 8; i++) {
    const z = cz + i * 14, idx = Math.round(z / 14);
    for (const side of [-1, 1]) {
      const h = hsh(idx * 7 + side * 3); if (h < 0.28) continue;
      const x = side * (8 + hsh(idx * 5 + side) * 14), s = 0.8 + hsh(idx + side * 2) * 0.7;
      pine(x, z + hsh(idx * 3) * 10, s, items, idx);
    }
    // reflector posts along road edge
    const px = 3.6; for (const sd of [-1, 1]) { const zz = z + 3 * sd; items.push({ d: distTo([sd * px, 0.5, zz]), f: () => { box(sd * px - .04, 0, zz - .04, sd * px + .04, 1.0, zz + .04, [150, 150, 150]); drawGlow([sd * px, 0.85, zz], .5, [255, 90, 60], ST.headlights * 0.5); } }); }
  }
}
function drawStopSign(items) {
  const x = -3.9, z = 0, tilt = 0.2;
  const rot = (px, py) => [x + px * Math.cos(tilt) - py * Math.sin(tilt) * 0 + py * Math.sin(tilt) * 0.0, py * Math.cos(tilt), z]; // bend in x
  items.push({ d: distTo([x, 1.5, z]), f: () => {
    const R = (px, py) => [x - py * Math.sin(tilt) + px * Math.cos(tilt) * 1, py * Math.cos(tilt) + px * Math.sin(tilt) * 0, z];
    // bent post: straight lower, kinked upper
    const mid = [x, 1.5, z], tip = [x - 0.55, 2.9, z];
    const post = (a, b, w) => { const n = [0, 0, 1]; fillPoly([[a[0] - w, a[1], z - .05], [a[0] + w, a[1], z - .05], [b[0] + w, b[1], z - .05], [b[0] - w, b[1], z - .05]], rgb(shade([120, 126, 134], n, a, { inside: false })), INK, 1.8); };
    post([x, 0, z], mid, 0.06); post(mid, tip, 0.06);
    const q = [[tip[0] - 0.4, tip[1] - 0.2, z - 0.08], [tip[0] + 0.4, tip[1] - 0.2, z - 0.08], [tip[0] + 0.4, tip[1] + 0.5, z - 0.08], [tip[0] - 0.4, tip[1] + 0.5, z - 0.08]];
    const front = CAM.C[2] < z;
    if (front) { fillPoly(q, rgb(shade([30, 90, 150], [0, 0, -1], tip, { inside: false })), INK, 2.4);
    textOnQuad('9', q, 'Anton, Impact, sans-serif', '#f4f1e6', null); }
    // second face visible from the other side
    if (!front) { const q2 = q.map(p => [p[0], p[1], z + 0.08]); fillPoly(q2, rgb(shade([30, 90, 150], [0, 0, 1], tip, { inside: false })), INK, 2.4); textOnQuad('9', q2, 'Anton, Impact, sans-serif', '#f4f1e6', null); }
    fillPoly([[tip[0] - 0.42, tip[1] - 0.38, z - .08], [tip[0] + 0.42, tip[1] - 0.38, z - .08], [tip[0] + 0.42, tip[1] - 0.2, z - .08], [tip[0] - 0.42, tip[1] - 0.2, z - .08]], rgb(shade([180, 40, 40], [0, 0, -1], tip, { inside: false })), INK, 1.5);
  } });
}
function drawDepot(items) {
  const dz = 44;
  items.push({ d: distTo([-5, 2, dz]), f: () => {
    box(-14, 0, dz + 4, -8, 3.6, dz + 14, [70, 74, 86]);            // shed
    box(-14.4, 3.6, dz + 3.6, -7.6, 4.0, dz + 14.4, [58, 58, 70]);
    box(-8.02, 1.0, dz + 7, -7.98, 2.4, dz + 9.5, [255, 210, 120], { em: [255, 215, 140], emk: .9, noink: false }); // lit window
    box(-5.3, 0, dz - .1, -5.1, 3.4, dz + .1, [60, 60, 66]);        // lamp post
    box(-5.3, 3.3, dz - .1, -4.2, 3.45, dz + .1, [60, 60, 66]);
    drawGlow([-4.3, 3.2, dz], 4.5, [255, 205, 120], 0.55);
    // lit pool on ground
    ctx.globalCompositeOperation = 'lighter';
    for (const [r, a] of [[7, 0.05], [4.5, 0.07], [2.4, 0.09]]) { const pts = []; for (let k = 0; k < 24; k++) { const an = k / 24 * 6.2832; pts.push([-4.3 + Math.cos(an) * r, 0.02, dz + Math.sin(an) * r]); } fillPoly(pts, rgb([255, 200, 120], a), null); }
    ctx.globalCompositeOperation = 'source-over';
  } });
}

// ---------- the bus ----------
const CREAM = [214, 206, 184], TEAL = [34, 102, 112], DARK = [36, 40, 52], INT_WALL = [150, 142, 120], INT_FLOOR = [70, 66, 62], VINYL = [58, 92, 104];
const BUSQ = []; // {v:[local pts], n:[outward normal], kind, col}
function addQ(v, n, kind, col) { BUSQ.push({ v, n, kind, col }); }
(function build() {
  const hw = BUS_HW, L = BUS_L;
  // side walls: bands + windows (left x=+hw, right x=-hw)
  const wins = [[-5.2, -3.7], [-3.4, -1.8], [-1.5, 0.1], [0.4, 2.0], [2.3, 3.45]];
  for (const sd of [1, -1]) {
    const n = [sd, 0, 0], x = sd * hw;
    addQ([[x, 0.2, -L], [x, 0.2, L], [x, 1.1, L], [x, 1.1, -L]], n, 'body', CREAM);
    addQ([[x, 0.55, -L], [x, 0.55, L], [x, 0.85, L], [x, 0.85, -L]], n, 'stripe', TEAL);
    addQ([[x, 2.5, -L], [x, 2.5, L], [x, 3.2, L], [x, 3.2, -L]], n, 'body', CREAM);
    const pillars = []; let prev = -L;
    const ww = sd === -1 ? [...wins, [3.55 + 1.2, 5.3]] : [...wins, [3.55, 5.3]];
    for (const [a, b] of ww) { addQ([[x, 1.1, a], [x, 1.1, b], [x, 2.5, b], [x, 2.5, a]], n, 'glass', null); addQ([[x, 1.1, prev], [x, 1.1, a], [x, 2.5, a], [x, 2.5, prev]], n, 'body', CREAM); prev = b; }
    addQ([[x, 1.1, prev], [x, 1.1, L], [x, 2.5, L], [x, 2.5, prev]], n, 'body', CREAM);
  }
  // front, rear
  addQ([[-hw, 0.2, L], [hw, 0.2, L], [hw, 1.0, L], [-hw, 1.0, L]], [0, 0, 1], 'body', CREAM);
  addQ([[-hw + 0.1, 1.0, L], [hw - 0.1, 1.0, L], [hw - 0.1, 2.7, L], [-hw + 0.1, 2.7, L]], [0, 0, 1], 'glass', null);
  addQ([[-hw, 1.0, L], [-hw + 0.1, 1.0, L], [-hw + 0.1, 2.7, L], [-hw, 2.7, L]], [0, 0, 1], 'body', CREAM);
  addQ([[hw - 0.1, 1.0, L], [hw, 1.0, L], [hw, 2.7, L], [hw - 0.1, 2.7, L]], [0, 0, 1], 'body', CREAM);
  addQ([[-hw, 2.7, L], [hw, 2.7, L], [hw, 3.2, L], [-hw, 3.2, L]], [0, 0, 1], 'dest', null);
  addQ([[-hw, 0.2, -L], [-hw, 1.4, -L], [hw, 1.4, -L], [hw, 0.2, -L]], [0, 0, -1], 'body', CREAM);
  addQ([[-hw + 0.1, 1.4, -L], [-hw + 0.1, 2.4, -L], [hw - 0.1, 2.4, -L], [hw - 0.1, 1.4, -L]], [0, 0, -1], 'glass', null);
  addQ([[-hw, 2.4, -L], [-hw, 3.2, -L], [hw, 3.2, -L], [hw, 2.4, -L]], [0, 0, -1], 'body', CREAM);
  // roof (outer) and ceiling (inner)
  addQ([[-hw, 3.2, -L], [hw, 3.2, -L], [hw, 3.2, L], [-hw, 3.2, L]], [0, 1, 0], 'roof', [70, 74, 86]);
  addQ([[-hw, 0.2, -L], [hw, 0.2, -L], [hw, 0.2, L], [-hw, 0.2, L]], [0, -1, 0], 'under', DARK);
})();
function drawBusInner() {   // step 1: inner faces visible from camera (walls seen from inside, far walls from outside)
  const C = CAM.C;
  const inn = (v, n, col, kind) => {
    const cen = bpt(0, 0, 0); const w = v.map(p => bpt(p[0], p[1], p[2])); const c = [(w[0][0] + w[2][0]) / 2, (w[0][1] + w[2][1]) / 2, (w[0][2] + w[2][2]) / 2];
    const ni = [-n[0], -n[1], -n[2]]; if (dot(ni, [C[0] - c[0], C[1] - c[1], C[2] - c[2]]) <= 0) return;
    if (kind === 'glass') { fillPoly(w, 'rgba(8,14,30,0.35)', null); return; }
    fillPoly(w, rgb(shade(col, ni, c, { inside: true })), INK, 1.8);
  };
  // door opening: right wall has no panel at door gap (handled by window list), draw the inner faces
  for (const q of BUSQ) { if (q.kind === 'roof' || q.kind === 'under' || q.kind === 'dest') continue; inn(q.v, q.n, q.col === CREAM ? INT_WALL : q.col === TEAL ? VINYL : q.col, q.kind); }
  // ceiling & floor
  const ce = [[-BUS_HW, ROOF, -BUS_L], [BUS_HW, ROOF, -BUS_L], [BUS_HW, ROOF, BUS_L], [-BUS_HW, ROOF, BUS_L]].map(p => bpt(...p));
  const cc = [ST.bx, ROOF, ST.bz]; if (CAM.C[1] < ROOF) fillPoly(ce, rgb(shade([196, 190, 170], [0, -1, 0], cc, { inside: true })), INK, 1.8);
  const fl = [[-BUS_HW, FLOOR, -BUS_L], [BUS_HW, FLOOR, -BUS_L], [BUS_HW, FLOOR, BUS_L], [-BUS_HW, FLOOR, BUS_L]].map(p => bpt(...p));
  if (CAM.C[1] > FLOOR) { fillPoly(fl, rgb(shade(INT_FLOOR, [0, 1, 0], [ST.bx, FLOOR, ST.bz], { inside: true })), INK, 1.8); fillPoly([[-0.38, FLOOR + .01, -BUS_L], [0.38, FLOOR + .01, -BUS_L], [0.38, FLOOR + .01, BUS_L], [-0.38, FLOOR + .01, BUS_L]].map(p => bpt(...p)), rgb(shade([44, 42, 40], [0, 1, 0], [ST.bx, FLOOR, ST.bz], { inside: true })), null); }
  // ceiling light strips
  for (let k = -4; k <= 4; k++) { const z = k * 1.2; const q = [[-0.12, ROOF - 0.02, z - 0.4], [0.12, ROOF - 0.02, z - 0.4], [0.12, ROOF - 0.02, z + 0.4], [-0.12, ROOF - 0.02, z + 0.4]].map(p => bpt(...p)); if (CAM.C[1] < ROOF) fillPoly(q, rgb([255, 244, 214], 0.55 + 0.4 * ST.interiorOn * ST.flick * (hsh(k + Math.floor(ST.t * 9)) > 0.97 ? 0.2 : 1)), null); }
}
function seatItem(lx, lz, items, driver) {
  const c = bpt(lx, 1, lz);
  items.push({ d: distTo(c), f: () => {
    bbox(lx - .25, FLOOR, lz - .25, lx + .25, FLOOR + .42, lz + .25, VINYL);
    bbox(lx - .25, FLOOR + .42, lz - .25, lx + .25, FLOOR + .52, lz + .27, [74, 120, 132]);
    bbox(lx - .25, FLOOR + .52, lz - .3, lx + .25, FLOOR + 1.22, lz - .18, [66, 106, 118]);
    if (driver) bbox(lx - .12, FLOOR + 1.22, lz - .3, lx + .12, FLOOR + 1.45, lz - .2, [66, 106, 118]);
  } });
}
function busInterior(items) {
  for (const z of [2.8, 1.2, -0.4, -2.0, -3.6]) { seatItem(0.75, z, items); seatItem(-0.75, z, items); }
  seatItem(0.8, 4.0, items, true);
  // dash, wheel, fare box, mirror, rails
  items.push({ d: distTo(bpt(0.5, 1, 5)), f: () => {
    bbox(-0.1, FLOOR, 4.85, 1.2, 1.0, 5.45, [48, 52, 62]); bbox(0.2, 1.0, 5.0, 1.2, 1.08, 5.45, [30, 32, 40]);
    // steering wheel ring (tilted)
    const cx = 0.8, cy = 1.1, cz = 4.45, rr = 0.2, up = [0, 0.82, 0.57]; const pts = [];
    for (let k = 0; k < 20; k++) { const a = k / 20 * 6.2832; pts.push(bpt(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * up[1], cz + Math.sin(a) * rr * up[2])); }
    const s = polyScreen(pts); if (s.length > 3) { const sc = CAM.F / Math.max(0.3, distTo(bpt(cx, cy, cz))); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); s.forEach(p => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.strokeStyle = INK; ctx.lineWidth = 0.05 * sc + 5; ctx.stroke(); ctx.strokeStyle = rgb(shade([30, 30, 36], [0, 0, -1], bpt(cx, cy, cz))); ctx.lineWidth = 0.05 * sc; ctx.stroke(); }
    // fare box
    bbox(-0.95, FLOOR, 4.4, -0.55, 1.15, 4.75, [72, 78, 86]); bbox(-0.92, 1.15, 4.45, -0.58, 1.22, 4.7, [40, 44, 52]);
    bbox(-0.9, 0.95, 4.36, -0.6, 1.1, 4.4, [20, 22, 26], { em: [90, 200, 120], emk: .5 });
    bbox(-0.93, 1.22, 4.46, -0.59, 1.235, 4.7, [26, 28, 34]);
    [[-0.84, 4.52], [-0.77, 4.6], [-0.7, 4.53], [-0.8, 4.64], [-0.68, 4.64], [-0.74, 4.5]].forEach(([cx, cz], k) => { const pts = []; for (let q = 0; q < 10; q++) { const an = q / 10 * 6.2832; pts.push(bpt(cx + Math.cos(an) * 0.032, 1.238, cz + Math.sin(an) * 0.032)); } fillPoly(pts, rgb(shade([196, 200, 208], [0, 1, 0], pts[0])), INK, 1.4); });
    drawGlow(bpt(-0.74, 1.25, 4.55), 0.35, [255, 245, 210], 0.55 + 0.2 * Math.sin(ST.t * 3));
    for (const [px, pz] of [[-0.5, 4.9], [0.0, 2.4], [0.0, -0.8]]) bbox(px - .02, FLOOR, pz - .02, px + .02, 3.0, pz + .02, [190, 194, 200]);
  } });
  // mirror
  items.push({ d: distTo(bpt(0.5, 2.7, 5.3)), f: () => {
    const q = [[0.25, 2.5, 5.3], [0.75, 2.5, 5.3], [0.75, 2.78, 5.3], [0.25, 2.78, 5.3]].map(p => bpt(...p));
    const s = fillPoly(q, '#1b2c3c', INK, 4); if (!s) return;
    ST.mirrorQuad = s;
  } });
}
function drawBusOuter() { // step 3: outer faces facing camera
  const C = CAM.C;
  for (const q of BUSQ) {
    const w = q.v.map(p => bpt(p[0], p[1], p[2])), c = [(w[0][0] + w[2][0]) / 2, (w[0][1] + w[2][1]) / 2, (w[0][2] + w[2][2]) / 2];
    if (dot(q.n, [C[0] - c[0], C[1] - c[1], C[2] - c[2]]) <= 0) continue;
    if (q.kind === 'glass') { fillPoly(w, 'rgba(30,60,90,0.22)', 'rgba(6,8,20,0.9)', 3); const s = polyScreen(w); if (s.length > 3) { ctx.save(); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); s.forEach(p => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.clip(); const gr = ctx.createLinearGradient(s[0][0], s[0][1], s[2][0], s[2][1]); gr.addColorStop(0, 'rgba(255,255,255,0.10)'); gr.addColorStop(0.4, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); } continue; }
    if (q.kind === 'dest') { fillPoly(w, rgb([40, 30, 14]), INK, 2.4); const ins = [[-hwq(0.9), 2.78, 0], [hwq(0.9), 2.78, 0], [hwq(0.9), 3.14, 0], [-hwq(0.9), 3.14, 0]].map(p => bpt(p[0], p[1], BUS_L + 0.01)); fillPoly(ins, rgb([255, 168, 40]), null); textOnQuad('9  LAST BUS', ins, 'Anton, Impact, sans-serif', '#2a1a05', null); drawGlow(bpt(0, 2.96, BUS_L + .3), 1.8, [255, 170, 60], 0.35); continue; }
    if (q.kind === 'under') continue;
    const col = q.kind === 'roof' ? q.col : q.col;
    fillPoly(w, rgb(shade(col, q.n, c, { inside: false })), INK, 2.4);
  }
  // wheels
  for (const sd of [1, -1]) for (const wz of [-3.6, 3.0]) {
    const pts = [], hub = []; for (let k = 0; k < 18; k++) { const a = k / 18 * 6.2832; pts.push(bpt(sd * (BUS_HW + 0.02), 0.55 + Math.sin(a) * 0.55, wz + Math.cos(a) * 0.55)); hub.push(bpt(sd * (BUS_HW + 0.03), 0.55 + Math.sin(a) * 0.22, wz + Math.cos(a) * 0.22)); }
    const c = bpt(sd * BUS_HW, 0.5, wz); if (dot([sd, 0, 0], [CAM.C[0] - c[0], CAM.C[1] - c[1], CAM.C[2] - c[2]]) > 0) { fillPoly(pts, rgb(shade([20, 20, 24], [sd, 0, 0], c, { inside: false })), INK, 2.4); fillPoly(hub, rgb(shade([120, 124, 130], [sd, 0, 0], c, { inside: false })), INK, 1.6); }
  }
  // lights
  const hlOn = ST.headlights * (insideBus(CAM.C) ? 0.12 : 1); for (const sx of [-0.8, 0.8]) { const p = bpt(sx, 0.85, BUS_L + 0.02); drawGlow(p, 2.6, [255, 240, 190], 0.9 * hlOn); drawGlow(p, 0.7, [255, 255, 240], 1 * hlOn); const tp = bpt(sx, 0.85, -BUS_L - 0.02); drawGlow(tp, 1.4 + ST.brake * 2, [255, 40, 30], 0.6 + 0.4 * ST.brake); }
  if (hlOn > 0) { ctx.globalCompositeOperation = 'lighter'; for (const [len, a] of [[26, .05], [18, .06], [11, .08]]) fillPoly([bpt(-1.2, 0.02, BUS_L), bpt(1.2, 0.02, BUS_L), bpt(0.2 + len * 0.28, 0.02, BUS_L + len), bpt(-0.2 - len * 0.28, 0.02, BUS_L + len)], rgb([255, 240, 190], a * hlOn), null); ctx.globalCompositeOperation = 'source-over'; }
}
const hwq = k => BUS_HW * k;
