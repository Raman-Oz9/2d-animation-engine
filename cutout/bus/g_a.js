// GULL ROCK — engine: camera, lighting, textured solids, sky and sea.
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
// 2.5D cutaway: when the camera stands outside a round set, the walls between it and the action are not drawn
function camOutside(cx, cz, R) { return Math.hypot(CAM.C[0] - cx, CAM.C[2] - cz) > R + 0.25; }
function nearSeg(cx, cz, R, ang) { return camOutside(cx, cz, R) && Math.cos(ang) * (CAM.C[0] - cx - R * Math.cos(ang)) + Math.sin(ang) * (CAM.C[2] - cz - R * Math.sin(ang)) > -0.2; }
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
  const s = polyScreen(pts); if (s.length < 3 && !(s.length === 2 && !col)) return null;
  ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath();
  if (col) { ctx.fillStyle = col; ctx.fill(); }
  if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
  return s;
}
const distTo = p => Math.hypot(p[0] - CAM.C[0], p[1] - CAM.C[1], p[2] - CAM.C[2]);

const glow = document.createElement('canvas'); glow.width = glow.height = 128;
{ const g = glow.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.45)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
const tintCache = {};
function glowTint(col) { const k = col.join(','); if (tintCache[k]) return tintCache[k]; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.drawImage(glow, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = rgb(col); g.fillRect(0, 0, 128, 128); g.globalCompositeOperation = 'destination-in'; g.drawImage(glow, 0, 0); tintCache[k] = c; return c; }
function drawGlow(p, size, col, a) {
  const s = proj(p); if (!s) return;
  const px = size * CAM.F / s[2]; if (px < 1.5 || px > 8000) return;
  const nearK = Math.min(1, Math.pow(s[2] / (size * 1.1), 1.6)); // a glow you are standing inside must not white the screen out
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(a * nearK, 0, 1);
  ctx.drawImage(glowTint(col), s[0] - px / 2, s[1] - px / 2, px, px);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}

// ---------- lighting state (mutable per scene) ----------
const ST = { t: 0, flick: 1, lamp: 1, set: 'K', doorOpen: 0 };
let LIGHTS = [], AMB = [0.17, 0.2, 0.28], FOGC = [8, 14, 24], FOG0 = 8, FOG1 = 70;
function shade(base, n, cen, o) {
  let r = base[0] * AMB[0], g = base[1] * AMB[1], b = base[2] * AMB[2];
  for (const L of LIGHTS) {
    const dx = L.p[0] - cen[0], dy = L.p[1] - cen[1], dz = L.p[2] - cen[2], d = Math.hypot(dx, dy, dz) + 1e-6;
    const lam = Math.max(0, (n[0] * dx + n[1] * dy + n[2] * dz) / d) * 0.85 + 0.15;
    const w = L.k * (L.f ? ST.flick : 1) * lam / (1 + (d / L.r) ** 2);
    r += base[0] * L.c[0] / 255 * w; g += base[1] * L.c[1] / 255 * w; b += base[2] * L.c[2] / 255 * w;
  }
  return mixc([r, g, b], FOGC, clamp((distTo(cen) - FOG0) / (FOG1 - FOG0), 0, 0.85));
}
function lightAt(p) { let s = 0; for (const L of LIGHTS) { const d = Math.hypot(L.p[0] - p[0], L.p[1] - p[1], L.p[2] - p[2]); s += L.k * (L.f ? ST.flick : 1) / (1 + (d / L.r) ** 2); } return clamp(0.34 + s * 0.5, 0.34, 1); }

// ---------- textures: strokes laid out in the surface's own (u,v) space, so they follow perspective ----------
function srf(a, b, d) { return (u, v) => [a[0] + (b[0] - a[0]) * u + (d[0] - a[0]) * v, a[1] + (b[1] - a[1]) * u + (d[1] - a[1]) * v, a[2] + (b[2] - a[2]) * u + (d[2] - a[2]) * v]; }
function quadArea(s) { let a = 0; for (let i = 0; i < s.length; i++) { const p = s[i], q = s[(i + 1) % s.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; }
function seg3(p, q) { const a = proj(p), b = proj(q); if (!a || !b) return; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
function patch(P, u0, v0, u1, v1, col, al) { const s = polyScreen([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)]); if (s.length < 3) return; ctx.fillStyle = col.replace('A', al.toFixed(3)); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.fill(); }
// a, b, c, d = bottom-left, bottom-right, top-right, top-left of a world quad; dim = [width, height] in metres
function texture(kind, a, b, c, d, dim, seed, lit) {
  const P = srf(a, b, d), sc = polyScreen([a, b, c, d]); if (sc.length < 3) return; const area = quadArea(sc); if (area < 900) return;
  const lod = area > 60000 ? 1 : area > 12000 ? 0.7 : 0.45; const lw = clamp(Math.sqrt(area) / 260, 0.8, 2.6);
  ctx.save(); ctx.beginPath(); ctx.moveTo(sc[0][0], sc[0][1]); for (let i = 1; i < sc.length; i++) ctx.lineTo(sc[i][0], sc[i][1]); ctx.closePath(); ctx.clip();
  if (kind === 'stone' || kind === 'brick' || kind === 'flag') {
    const bw = kind === 'brick' ? 0.34 : kind === 'flag' ? 0.62 : 0.55, bh = kind === 'brick' ? 0.12 : kind === 'flag' ? 0.62 : 0.34;
    const rows = Math.max(1, Math.round(dim[1] / bh)), cols = Math.max(1, Math.round(dim[0] / bw)), rh = 1 / rows, cw = 1 / cols;
    for (let r = 0; r < rows; r++) {
      const off = (kind === 'flag' ? (hsh(seed + r * 7) - 0.5) * 0.7 : (r % 2) * 0.5) * cw;
      for (let k = -1; k <= cols; k++) {
        const u0 = k * cw + off, u1 = u0 + cw * (kind === 'stone' ? 0.86 + 0.28 * hsh(seed + r * 31 + k) : 1), v0 = r * rh, v1 = v0 + rh;
        if (u1 < 0 || u0 > 1) continue; const h = hsh(seed * 3 + r * 13 + k * 5 + 1);
        if (lod > 0.5) patch(P, Math.max(0, u0), v0, Math.min(1, u1), v1, h > 0.5 ? 'rgba(255,244,220,A)' : 'rgba(8,10,20,A)', (h > 0.5 ? 0.05 : 0.08) * (0.4 + Math.abs(h - 0.5) * 2.4) * (lit ? 1 : 1.3));
        ctx.strokeStyle = `rgba(6,8,16,${0.34 * lod})`; ctx.lineWidth = lw; ctx.beginPath(); seg3(P(u0, v0), P(u1, v0)); seg3(P(u0, v0), P(u0, v1)); ctx.stroke();
        if (lod > 0.6) { ctx.strokeStyle = 'rgba(255,240,210,0.10)'; ctx.lineWidth = lw * 0.8; ctx.beginPath(); seg3(P(u0, v1 - rh * 0.07), P(u1, v1 - rh * 0.07)); ctx.stroke(); }
      }
    }
    if (lod > 0.6) for (let i = 0; i < 9; i++) { const u = hsh(seed + i * 5.1), v = hsh(seed + i * 9.7 + 2); const p = proj(P(u, v)); if (!p) continue; const rr = (0.02 + 0.05 * hsh(seed + i)) * CAM.F / p[2]; ctx.fillStyle = 'rgba(10,12,22,0.12)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], rr, rr * 0.7, 0, 0, 7); ctx.fill(); }
  } else if (kind === 'plank') { // planks run along u
    const n = Math.max(1, Math.round(dim[1] / 0.2));
    for (let i = 0; i < n; i++) { const v0 = i / n, v1 = (i + 1) / n, h = hsh(seed + i * 3); patch(P, 0, v0, 1, v1, h > 0.5 ? 'rgba(255,214,150,A)' : 'rgba(20,10,4,A)', 0.04 + 0.09 * Math.abs(h - 0.5) * 2);
      ctx.strokeStyle = 'rgba(8,4,2,0.4)'; ctx.lineWidth = lw; ctx.beginPath(); seg3(P(0, v0), P(1, v0)); ctx.stroke();
      if (lod > 0.6) { ctx.strokeStyle = 'rgba(40,20,8,0.18)'; ctx.lineWidth = lw * 0.7; ctx.beginPath(); for (let g = 0; g < 4; g++) { const vv = v0 + (v1 - v0) * (0.2 + g * 0.2) + (hsh(seed + i * 9 + g) - 0.5) * 0.01; const uu = hsh(seed + i + g * 4); seg3(P(uu * 0.5, vv), P(Math.min(1, uu * 0.5 + 0.35 + 0.2 * hsh(g + i)), vv)); } ctx.stroke(); }
      const k0 = hsh(seed + i * 17); if (lod > 0.6 && k0 > 0.55) { const p = proj(P(k0 * 0.8 + 0.1, (v0 + v1) / 2)); if (p) { const rr = 0.03 * CAM.F / p[2]; ctx.fillStyle = 'rgba(10,5,2,0.4)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], rr * 1.4, rr, 0, 0, 7); ctx.fill(); } } }
  } else if (kind === 'plankv') { // planks run along v
    const n = Math.max(1, Math.round(dim[0] / 0.2));
    for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, h = hsh(seed + i * 3); patch(P, u0, 0, u1, 1, h > 0.5 ? 'rgba(255,214,150,A)' : 'rgba(20,10,4,A)', 0.04 + 0.09 * Math.abs(h - 0.5) * 2); ctx.strokeStyle = 'rgba(8,4,2,0.4)'; ctx.lineWidth = lw; ctx.beginPath(); seg3(P(u0, 0), P(u0, 1)); ctx.stroke(); }
  } else if (kind === 'plaster') { // whitewash: soft blotches and streaks of damp
    for (let i = 0; i < 16; i++) { const u = hsh(seed + i * 3.3), v = hsh(seed + i * 5.9 + 1), p = proj(P(u, v)); if (!p) continue; const rr = (0.12 + 0.35 * hsh(seed + i)) * CAM.F / p[2]; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr); const dk = hsh(seed + i * 2) > 0.45; g.addColorStop(0, dk ? 'rgba(18,22,30,0.10)' : 'rgba(255,248,230,0.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - rr, p[1] - rr, rr * 2, rr * 2); }
    ctx.strokeStyle = 'rgba(30,36,44,0.12)'; ctx.lineWidth = lw * 1.3; ctx.beginPath(); for (let i = 0; i < 6; i++) { const u = hsh(seed + i * 7.7), v0 = 0.5 + 0.5 * hsh(seed + i); seg3(P(u, 1), P(u + (hsh(seed + i * 3) - 0.5) * 0.02, v0)); } ctx.stroke();
  } else if (kind === 'paper') { // striped wallpaper with small motifs and damp at the foot
    const n = Math.max(2, Math.round(dim[0] / 0.24));
    for (let i = 0; i < n; i += 2) patch(P, i / n, 0, (i + 1) / n, 1, 'rgba(70,24,12,A)', 0.13);
    ctx.strokeStyle = 'rgba(80,34,18,0.28)'; ctx.lineWidth = lw * 0.8; ctx.beginPath(); for (let i = 0; i <= n; i++) seg3(P(i / n, 0), P(i / n, 1)); ctx.stroke();
    if (lod > 0.6) { const rows = Math.max(2, Math.round(dim[1] / 0.34)); ctx.fillStyle = 'rgba(120,56,30,0.30)'; for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) { const p = proj(P((i + 0.5) / n, (j + 0.5) / rows)); if (!p) continue; const rr = 0.024 * CAM.F / p[2]; ctx.beginPath(); ctx.moveTo(p[0], p[1] - rr * 1.4); ctx.lineTo(p[0] + rr, p[1]); ctx.lineTo(p[0], p[1] + rr * 1.4); ctx.lineTo(p[0] - rr, p[1]); ctx.fill(); } }
    patch(P, 0, 0, 1, 0.16, 'rgba(20,14,8,A)', 0.2); patch(P, 0, 0.9, 1, 1, 'rgba(20,14,8,A)', 0.12);
    for (let i = 0; i < 5; i++) { const u = hsh(seed + i * 4.1), p = proj(P(u, 0.1 + 0.5 * hsh(seed + i))); if (!p) continue; const rr = (0.2 + 0.3 * hsh(seed + i * 2)) * CAM.F / p[2]; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr); g.addColorStop(0, 'rgba(40,24,10,0.14)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - rr, p[1] - rr, rr * 2, rr * 2); }
  } else if (kind === 'cobble') { // rounded stones with dark joints and a lit top edge
    const rows = Math.max(2, Math.round(dim[1] / 0.3)), cols = Math.max(2, Math.round(dim[0] / 0.3));
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const h = hsh(seed + r * 31 + c * 7), u = (c + 0.5 + (r % 2) * 0.5 + (h - 0.5) * 0.3) / cols, v = (r + 0.5 + (hsh(seed + c * 3 + r) - 0.5) * 0.3) / rows; if (u > 1.02 || u < -0.02) continue;
      const p = proj(P(u, v)), pu = proj(P(u + 0.5 / cols, v)), pv = proj(P(u, v + 0.5 / rows)); if (!p || !pu || !pv) continue;
      const rx = Math.hypot(pu[0] - p[0], pu[1] - p[1]) * 0.92, ry = Math.hypot(pv[0] - p[0], pv[1] - p[1]) * 0.92, rot = Math.atan2(pu[1] - p[1], pu[0] - p[0]); if (rx < 1.2) continue;
      ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, rot, 0, 7); ctx.fillStyle = h > 0.5 ? 'rgba(255,246,226,0.10)' : 'rgba(10,12,22,0.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(10,10,18,0.42)'; ctx.lineWidth = lw; ctx.stroke();
      if (lod > 0.6) { ctx.beginPath(); ctx.ellipse(p[0], p[1], rx * 0.8, ry * 0.8, rot, Math.PI * 1.05, Math.PI * 1.7); ctx.strokeStyle = 'rgba(255,248,230,0.22)'; ctx.stroke(); } }
  } else if (kind === 'metal') { // riveted panels
    const cols = Math.max(1, Math.round(dim[0] / 0.6)); ctx.strokeStyle = 'rgba(6,8,12,0.4)'; ctx.lineWidth = lw; ctx.beginPath(); for (let k = 1; k < cols; k++) seg3(P(k / cols, 0), P(k / cols, 1)); ctx.stroke();
    if (lod > 0.6) for (let k = 0; k <= cols; k++) for (let j = 0; j < Math.max(2, Math.round(dim[1] / 0.25)); j++) { const p = proj(P(clamp(k / cols + 0.012, 0, 1), (j + 0.5) / Math.max(2, Math.round(dim[1] / 0.25)))); if (!p) continue; const rr = 0.012 * CAM.F / p[2]; ctx.fillStyle = 'rgba(255,230,170,0.35)'; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(1, rr), 0, 7); ctx.fill(); }
  }
  ctx.restore();
}

// ---------- solids: every visible face is shaded, textured and inked ----------
function faceDraw(v, n, base, o) {
  const cen = [(v[0][0] + v[2][0]) / 2, (v[0][1] + v[2][1]) / 2, (v[0][2] + v[2][2]) / 2];
  if (!o.both && dot(n, [CAM.C[0] - cen[0], CAM.C[1] - cen[1], CAM.C[2] - cen[2]]) <= 0) return;
  let nn = n; if (o.both && dot(n, [CAM.C[0] - cen[0], CAM.C[1] - cen[1], CAM.C[2] - cen[2]]) <= 0) nn = [-n[0], -n[1], -n[2]];
  let col = o.em ? mixc(shade(base, nn, cen, o), o.em, o.emk === undefined ? 0.8 : o.emk) : shade(base, nn, cen, o);
  const sp = fillPoly(v, rgb(col, o.alpha === undefined ? 1 : o.alpha), o.noink ? null : INK, o.lw || 2);
  if (sp && o.tex) texture(o.tex, v[0], v[1], v[2], v[3], o.dim || [Math.hypot(v[1][0] - v[0][0], v[1][2] - v[0][2]) || 1, Math.hypot(v[3][0] - v[0][0], v[3][1] - v[0][1], v[3][2] - v[0][2])], o.seed || 1, true);
  if (sp && o.sheen) { const s = polyScreen(v); ctx.save(); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.clip(); const xs = s.map(p => p[0]), ys = s.map(p => p[1]); const g = ctx.createLinearGradient(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)); g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(0.45, `rgba(255,240,200,${o.sheen})`); g.addColorStop(0.55, `rgba(255,240,200,${o.sheen * 0.4})`); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
// box rotated by rot (radians about y) around its footprint centre
function obox(cx, y0, cz, sx, sy, sz, rot, base, o = {}) {
  const c = Math.cos(rot), s = Math.sin(rot), hx = sx / 2, hz = sz / 2, y1 = y0 + sy;
  const T = (x, z) => [cx + x * c + z * s, cz - x * s + z * c];
  const p = (x, y, z) => { const q = T(x, z); return [q[0], y, q[1]]; };
  const N = (x, z) => [x * c + z * s, 0, -x * s + z * c];
  const faces = [
    { n: [0, 1, 0], v: [p(-hx, y1, -hz), p(hx, y1, -hz), p(hx, y1, hz), p(-hx, y1, hz)], t: o.top || o.tex },
    { n: N(0, 1), v: [p(-hx, y0, hz), p(hx, y0, hz), p(hx, y1, hz), p(-hx, y1, hz)] },
    { n: N(0, -1), v: [p(hx, y0, -hz), p(-hx, y0, -hz), p(-hx, y1, -hz), p(hx, y1, -hz)] },
    { n: N(1, 0), v: [p(hx, y0, hz), p(hx, y0, -hz), p(hx, y1, -hz), p(hx, y1, hz)] },
    { n: N(-1, 0), v: [p(-hx, y0, -hz), p(-hx, y0, hz), p(-hx, y1, hz), p(-hx, y1, -hz)] },
  ];
  faces.forEach((f, i) => faceDraw(f.v, f.n, base, Object.assign({}, o, { tex: i === 0 ? (o.top || o.tex) : o.tex, dim: i === 0 ? [sx, sz] : i < 3 ? [sx, sy] : [sz, sy], seed: (o.seed || 1) + i })));
}
function cyl(cx, y0, cz, r, h, base, N = 14, o = {}) {
  const r1 = o.r1 === undefined ? r : o.r1;
  for (let i = 0; i < N; i++) {
    const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2, am = (a0 + a1) / 2;
    const v = [[cx + r * Math.cos(a0), y0, cz + r * Math.sin(a0)], [cx + r * Math.cos(a1), y0, cz + r * Math.sin(a1)], [cx + r1 * Math.cos(a1), y0 + h, cz + r1 * Math.sin(a1)], [cx + r1 * Math.cos(a0), y0 + h, cz + r1 * Math.sin(a0)]];
    const nn = [Math.cos(am), (r - r1) / h * 0.9, Math.sin(am)]; const f = o.stripe ? (Math.floor(y0 / o.stripe) % 2 ? o.stripeCol : base) : base;
    const q = Object.assign({}, o, { noink: o.noink !== false ? (N > 9 && !o.ink) : false, lw: 1.2, seed: (o.seed || 1) + i });
    faceDraw(v, nn, f, q);
  }
  if (o.cap !== false) { const v = []; for (let i = 0; i < N; i++) v.push([cx + r1 * Math.cos(i / N * 7), y0 + h, cz + r1 * Math.sin(i / N * 7)]); if (CAM.C[1] > y0 + h) fillPoly(v, rgb(shade(o.capCol || base, [0, 1, 0], [cx, y0 + h, cz])), o.ink ? INK : null, 1.5); }
}
function floorDisc(cx, y, cz, r, base, N, o = {}) { const v = []; for (let i = 0; i < N; i++) v.push([cx + r * Math.cos(i / N * Math.PI * 2), y, cz + r * Math.sin(i / N * Math.PI * 2)]); return fillPoly(v, rgb(shade(base, [0, 1, 0], [cx, y, cz])), null); }
function pathDisc(cx, y, cz, r, N) { const v = []; for (let i = 0; i < N; i++) v.push([cx + r * Math.cos(i / N * Math.PI * 2), y, cz + r * Math.sin(i / N * Math.PI * 2)]); const s = polyScreen(v); if (s.length < 3) return false; ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); return true; }
// soft contact shadow + occlusion on the ground below an object
function contactShadow(x, y, z, rx, rz, a) {
  const s = proj([x, y, z]); if (!s) return; const k = CAM.F / s[2], el = clamp(CAM.C[1] - y, 0.3, 40) / Math.max(0.5, Math.hypot(CAM.C[0] - x, CAM.C[2] - z));
  ctx.save(); ctx.translate(s[0], s[1]); ctx.scale(1, clamp(el, 0.12, 1)); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * k); g.addColorStop(0, `rgba(2,3,8,${a})`); g.addColorStop(0.6, `rgba(2,3,8,${a * 0.55})`); g.addColorStop(1, 'rgba(2,3,8,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rx * k, rz * k, 0, 0, 7); ctx.fill(); ctx.restore();
}
// dark gradient hugging the foot of a wall / under a shelf (ambient occlusion)
function aoStrip(a, b, up, h, alpha) { // a->b along the base, 'up' = unit vector of the gradient direction
  const q = [a, b, [b[0] + up[0] * h, b[1] + up[1] * h, b[2] + up[2] * h], [a[0] + up[0] * h, a[1] + up[1] * h, a[2] + up[2] * h]]; const s = polyScreen(q); if (s.length < 3) return;
  const p0 = proj([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]), p1 = proj([(a[0] + b[0]) / 2 + up[0] * h, (a[1] + b[1]) / 2 + up[1] * h, (a[2] + b[2]) / 2 + up[2] * h]); if (!p0 || !p1) return;
  const g = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]); g.addColorStop(0, `rgba(2,4,10,${alpha})`); g.addColorStop(1, 'rgba(2,4,10,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0], s[i][1]); ctx.closePath(); ctx.fill();
}

// ---------- sky and sea (the world outside the windows) ----------
const STARS = Array.from({ length: 260 }, (_, i) => { const az = hsh(i) * Math.PI * 2, el = 0.04 + Math.pow(hsh(i + 77), 0.8) * 1.4; return { d: [Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)], s: 0.6 + hsh(i + 5) * 1.8, ph: hsh(i + 9) * 6 }; });
const MOON = [Math.sin(2.35) * Math.cos(0.5), Math.sin(0.5), Math.cos(2.35) * Math.cos(0.5)];
function farProj(d) { const p = proj([CAM.C[0] + d[0] * 2000, CAM.C[1] + d[1] * 2000, CAM.C[2] + d[2] * 2000]); return p; }
function drawSky(seaY, t, mood) { // mood: 0 = calm night, 1 = after-storm clearing
  const hz = farProj([CAM.f[0], 0, CAM.f[2]].map((v, i, a) => v / (Math.hypot(a[0], a[2]) || 1)));
  const hy = hz ? hz[1] : (CAM.f[1] > 0 ? -2000 : H + 2000), top = Math.min(hy, H);
  const g = ctx.createLinearGradient(0, Math.min(0, hy - 1400), 0, hy); g.addColorStop(0, '#04070f'); g.addColorStop(0.55, '#0b1b2e'); g.addColorStop(0.85, '#1a3a4e'); g.addColorStop(1, '#2d5a66');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, top)); ctx.fillStyle = '#04070f'; if (hy < 0) ctx.fillRect(0, 0, W, H);
  for (const s of STARS) { const p = farProj(s.d); if (!p || p[1] > hy - 4) continue; const tw = 0.55 + 0.45 * Math.sin(t * 1.5 + s.ph); ctx.fillStyle = `rgba(235,242,255,${0.35 + 0.55 * tw})`; ctx.beginPath(); ctx.arc(p[0], p[1], s.s * 1.1, 0, 7); ctx.fill(); }
  const mp = farProj(MOON); if (mp && mp[1] < hy + 30) { const gr = ctx.createRadialGradient(mp[0], mp[1], 0, mp[0], mp[1], 420); gr.addColorStop(0, 'rgba(200,225,255,0.5)'); gr.addColorStop(0.2, 'rgba(160,200,240,0.16)'); gr.addColorStop(1, 'rgba(120,170,220,0)'); ctx.fillStyle = gr; ctx.fillRect(mp[0] - 420, mp[1] - 420, 840, 840); ctx.fillStyle = '#eaf3ff'; ctx.beginPath(); ctx.arc(mp[0], mp[1], 62, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(120,150,190,0.35)'; for (const [dx, dy, r] of [[-18, -10, 14], [16, 14, 10], [8, -22, 8], [-22, 18, 8]]) { ctx.beginPath(); ctx.arc(mp[0] + dx, mp[1] + dy, r, 0, 7); ctx.fill(); } }
  // layered cloud banks
  for (let i = 0; i < 7; i++) { const az = hsh(i + 3) * Math.PI * 2, el = 0.1 + hsh(i + 30) * 0.5, p = farProj([Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)]); if (!p) continue; const w = 600 * (CAM.F / 1500) * (0.6 + hsh(i)), x = p[0] + ((t * 6 * (0.5 + hsh(i + 1))) % 4000); const xx = ((x + 2000) % 4000) - 2000 + p[0] * 0; const gg = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], w); gg.addColorStop(0, 'rgba(30,52,72,0.55)'); gg.addColorStop(1, 'rgba(30,52,72,0)'); ctx.fillStyle = gg; ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, 0.22); ctx.translate(-p[0], -p[1]); ctx.fillRect(p[0] - w, p[1] - w, 2 * w, 2 * w); ctx.restore(); }
  return hy;
}
function drawSea(seaY, t, hy, moonGlint = 1) {
  if (hy < H) { const g = ctx.createLinearGradient(0, Math.max(hy, 0), 0, H); g.addColorStop(0, '#26505c'); g.addColorStop(0.18, '#12303e'); g.addColorStop(1, '#050d17'); ctx.fillStyle = g; ctx.fillRect(0, Math.max(0, hy), W, H - Math.max(0, hy)); }
  const mp = farProj(MOON); const N = 900;
  for (let i = 0; i < N; i++) {
    const a = hsh(i * 1.7) * Math.PI * 2, rr = 12 + Math.pow(hsh(i * 3.1 + 1), 1.6) * 520, x = CAM.C[0] + Math.cos(a) * rr, z = CAM.C[2] + Math.sin(a) * rr; const wv = Math.sin(x * 0.07 + t * 0.9 + i) * 0.5;
    const p = proj([x, seaY + wv * 0.25, z]); if (!p || p[1] < hy + 1) continue; const len = (1.4 + 3.2 * hsh(i + 9)) * CAM.F / p[2], th = Math.max(1, 0.12 * CAM.F / p[2] * 0.6);
    let al = 0.07 + 0.1 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.3)); if (mp && moonGlint) { const dm = Math.abs(p[0] - mp[0]) / (260 + (p[1] - hy) * 0.6); al += Math.max(0, 1 - dm) * 0.55 * (0.5 + 0.5 * Math.sin(t * 3 + i)); }
    ctx.strokeStyle = `rgba(190,225,245,${clamp(al, 0, 0.8)})`; ctx.lineWidth = th; ctx.beginPath(); ctx.moveTo(p[0] - len / 2, p[1]); ctx.lineTo(p[0] + len / 2, p[1]); ctx.stroke();
  }
}
