// THE PIG THAT SAVED A CITY — one flying camera, scenes, polish.
'use strict';
const A = 'Anton, Impact, sans-serif', UIF = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const SH = [];
(function () {
  const G = (a, sc, kf, dur) => SH.push({ a, sc, kf, dur });
  // camera = [targetX, targetY, targetZ, yaw, distance, height, focal]; keyframes are joined by a smooth spline, so the camera never stops
  G(0.0, 'field', [[0, [7, 3.0, -8.5, 20, 17, 4.2, 1150]], [2.0, [-1, 4.0, -9, 8, 14, 5, 1200]], [3.8, [-5.8, 6.4, -8.7, 4, 11, 6.2, 1350]], [5.9, [-6.2, 7.0, -8.7, -2, 6.2, 6.4, 1700]]]);
  G(5.9, 'court', [[5.9, [-6.5, 1.2, -3.4, 8, 7, 2.2, 1400]], [7.0, [-4, 1.0, -2.8, 6, 5, 1.8, 1600]], [7.9, [-2.9, 0.75, -2.6, 4, 3.6, 1.2, 2100]], [9.0, [-2.6, 0.8, -2.6, -4, 3.0, 1.2, 2300]], [10.0, [-1.0, 1.0, -2.4, -10, 3.8, 1.6, 2000]]]);
  G(10.0, 'field', [[10.0, [-6.5, 1.8, 2.3, 22, 7, 2.4, 1500]], [11.7, [-2, 4, -9, 12, 17, 5, 1150]], [13.8, [-5.6, 1.7, 2.7, 16, 3.8, 1.8, 2000]], [15.2, [-5.6, 1.7, 2.7, 8, 2.9, 1.7, 2300]], [17.0, [0, 2.3, 0.5, 0, 12, 3.4, 1250]], [18.8, [-1, 3.8, -8, 2, 12, 4, 1250]], [20.2, [0, 2.2, -9, 0, 9, 2.4, 1450]], [21.7, [0.2, 2.0, -9, 0, 7.5, 2.2, 1550]]]);
  G(21.6, 'court', [[21.6, [-1, 1.5, -1.4, 0, 9, 2.4, 1250]], [22.9, [-4.0, 1.3, -1.2, 6, 3.2, 1.6, 2100]], [24.2, [-3.9, 0.85, -0.9, 8, 2.4, 1.1, 2400]], [25.6, [-5.4, 1.5, -1.8, 8, 3.2, 1.8, 2100]], [27.6, [5.3, 1.5, -2.0, -6, 3.4, 1.8, 2000]], [29.6, [2.6, 1.5, -1.6, 0, 5.5, 1.9, 1700]], [30.6, [2.2, 1.5, -1.6, -6, 3.4, 1.8, 2000]], [31.2, [5.4, 1.6, -3.0, 5, 5.5, 2.0, 1600]], [31.8, [6.6, 2.0, -5.0, 10, 5, 2.4, 1500]]]);
  G(31.7, 'field', [[31.7, [3.5, 6.6, -8.6, 8, 10, 1.5, 1500]], [33.2, [0.4, 7.5, -8.55, 2, 5.2, 5.0, 1800]], [34.2, [0.0, 6.0, -5, 38, 9, 8.5, 1450]], [35.2, [-2, 3.0, 0, 170, 11, 8.6, 1300]], [36.2, [-3, 1.5, 2, 172, 11, 8.5, 1300]]]);
  G(36.0, 'court', [[36.0, [-2.6, 0.8, -2.6, 6, 3.8, 1.2, 2000]], [37.3, [-2.5, 0.8, -2.6, 2, 3.8, 1.2, 2000]], [38.6, [0.9, 0.7, -2.7, -4, 3.4, 1.3, 2000]], [39.2, [3.2, 1.2, -1.0, -6, 3.8, 1.6, 2000]], [40.3, [0.3, 1.55, -1.2, 8, 2.8, 1.7, 2300]], [41.6, [0.3, 1.55, -1.2, -4, 2.4, 1.7, 2500]], [42.7, [-0.4, 1.55, -1.2, 10, 2.5, 1.7, 2400]], [43.5, [-1.8, 0.9, -2.6, 12, 4.2, 1.5, 1900]], [44.9, [-1.2, 0.9, -2.2, 0, 2.6, 1.3, 2400]], [46.2, [-2.4, 0.8, -2.6, -8, 5, 1.4, 1700]], [48.2, [-2.7, 0.8, -2.6, -4, 4.2, 1.4, 1900]]]);
  G(48.1, 'field', [[48.1, [6.2, 7.3, -8.5, 0, 9, 6.2, 1500]], [50.6, [5.4, 7.3, -8.5, 4, 7.6, 6.4, 1600]], [52.9, [1.4, 7.4, -8.5, 0, 7, 6.8, 1700]], [54.0, [0.2, 7.2, -8.3, -10, 7.5, 6.5, 1500]], [55.0, [-4.5, 3.8, -4, -12, 9, 4.0, 1300]], [55.8, [-8, 0.8, 1.2, -8, 6.5, 2.4, 1500]], [57.4, [-8, 0.9, 1.3, 0, 4.6, 1.7, 1900]], [58.9, [-8, 0.9, 1.2, 6, 3.6, 1.5, 2300]], [60.4, [-7.0, 1.4, 1.5, 3, 6.5, 2.4, 1500]], [61.9, [-5.7, 1.7, 2.7, 6, 3.2, 1.8, 2200]], [63.6, [-6.8, 1.5, 2.2, -6, 4.2, 1.8, 1900]], [65.6, [-5.7, 1.7, 2.7, -4, 2.9, 1.7, 2400]], [67.3, [-5, 3.0, -3, 0, 10, 3.2, 1400]], [68.9, [-5, 2.2, 0, 0, 11, 3, 1300]], [70.4, [-3, 1.8, -1, 0, 13, 3, 1200]], [72.4, [-9, 1.8, -0.5, 0, 14, 3, 1200]], [73.4, [-14, 2.0, 0, 0, 14, 3, 1200]], [74.6, [3.6, 7.0, -8.5, 0, 9.5, 6.6, 1450]], [77.2, [4.0, 7.2, -8.5, 0, 9.5, 6.8, 1450]], [79.6, [0, 5, -9, 0, 22, 7, 1100]], [82.2, [0, 6, -9, 0, 26, 12, 1000]], [86.2, [0, 8, -9, 0, 32, 16, 950]]]);
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; s.dur = 0.55; if (i === 0) s.dur = 0;
    // unwrap yaw so the spline turns the short way
    let prev = null; s.kf.forEach(k => { if (prev !== null) k[1][3] = prev + ((k[1][3] - prev + 540) % 360) - 180; prev = k[1][3]; }); });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
let FORCE = null;
function sceneOf(i) { return SH[i].sc; }
// C1 cubic Hermite through the keyframes: continuous position AND velocity, so no kinks anywhere
function splineCam(s, t) {
  const K = s.kf; t = clamp(t, K[0][0], K[K.length - 1][0]); let i = 0; while (i + 2 < K.length && t >= K[i + 1][0]) i++;
  const tan = (j, c) => { const a = K[Math.max(0, j - 1)], b = K[Math.min(K.length - 1, j + 1)], dt = b[0] - a[0]; return dt > 0 ? (b[1][c] - a[1][c]) / dt * 0.9 : 0; };
  const a = K[i], b = K[i + 1], dt = b[0] - a[0], u = (t - a[0]) / dt, u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  return a[1].map((v, c) => h00 * v + h10 * dt * tan(i, c) + h01 * b[1][c] + h11 * dt * tan(i + 1, c));
}
function camRaw(i, t) { return splineCam(SH[i], t); }
// camera = the spline, lightly low-pass filtered (+-0.25 s): no kinks, no lag
function directCamera(t) {
  const i = FORCE === null ? shotIndex(t) : FORCE; const s = SH[i]; const N = 9, R = 0.25; const acc = [0, 0, 0, 0, 0, 0, 0]; const yawRef = camRaw(i, t)[3];
  for (let q = 0; q < N; q++) { const tt = t + (q / (N - 1) * 2 - 1) * R; const st = camRaw(i, tt); acc[0] += st[0]; acc[1] += st[1]; acc[2] += st[2]; acc[3] += angd(yawRef, st[3]); acc[4] += st[4]; acc[5] += st[5]; acc[6] += st[6]; }
  const st = acc.map(v => v / N); st[3] += yawRef; if (window.DBG && window.DBG.cam) window.DBG.cam.forEach((v, j) => { st[j] = v; });
  setCamFrom(st[0], st[1], st[2], st[3], st[4], st[5], st[6], 0, t);
  return i;
}
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}
function drawCounters(t) {}
function puppetFor(kind, S, t, extra) { const P = Object.assign({ k: 1, t, light: lightAt(S.pos), hy: 0, tilt: 0 }, S, extra || {}); P.expr = Object.assign({}, S.expr || {});
  for (const hk of ['hR', 'hL']) if (P[hk] && !P.hands) { const h = P[hk].slice(); const inTorso = h[1] > 0.5 && h[1] < 1.32; if (inTorso && h[2] < 0.42 && !P.prop) { h[2] = 0.42; } if (inTorso && Math.abs(h[0]) < 0.27) h[0] = Math.sign(h[0] || (hk === 'hR' ? 1 : -1)) * 0.27; P[hk] = h; }
  return P; }
function layered(items) { items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); }
function sceneKindAt(t) { return sceneOf(FORCE === null ? shotIndex(t) : FORCE); }
function charItem(S, t) { return { d: distTo([S.pos[0], S.pos[1] + 0.9, S.pos[2]]) - 0.1, f: () => { if (S.sit < 0.5) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.4 * S.vis); drawPuppet(puppetFor(S.kind, S, t)); } }; }

function sceneFieldT(t) {
  const mood = t < T.leave - 1.0 ? 'dusk' : t < T.rang - 0.5 ? 'dawn' : 'day'; ST.grade = mood === 'dusk' ? 'dusk' : 'dawn';
  const extra = charsFor('field', t).filter(S => S.vis > 0.01).map(S => charItem(S, t));
  const ps = pigState(t);
  if (ps) extra.push({ d: distTo(ps.pos) - 0.05, f: () => { if (ps.pos[1] < 3) contactShadow(ps.pos[0], 0, ps.pos[2], 0.6, 0.3, 0.4 * (1 - clamp(ps.pos[1] / 3, 0, 1))); drawPig(ps.pos, Object.assign({ t }, ps)); } });
  const wu = ss(T.burst + 0.3, T.burst + 2.6, t);
  if (wu > 0) extra.push({ d: distTo(LAND) + 0.2, f: () => wheatPile(LAND[0] + 0.1, LAND[2] - 0.35, wu) });
  if (t > T.burst && t < T.burst + 9) extra.push({ d: distTo(LAND) - 0.3, f: () => grainDots(grainPts(t)) });
  const amp = ss(T.rang, T.rang + 0.3, t) * (1 - ss(T.rings + 0.8, T.rings + 2.5, t)), sw = amp * 0.65 * Math.sin((t - T.rang) * 6.3);
  extra.push({ d: distTo([4.2, 7.2, -8.7]), f: () => bellW(4.2, 6.6, -8.7, t, sw, amp) });
  sceneField(t, { gate: 0, mood, pack: packU(t), extra });
}
function sceneCourtT(t) {
  ST.grade = 'dusk'; const extra = charsFor('court', t).filter(S => S.vis > 0.01).map(S => charItem(S, t));
  const fat = pigFat(t), tr = ss(T.grain, T.grain + 1.8, t) * (1 - 0.3 * ss(T.fattened, T.heavy, t));
  extra.push({ d: distTo([PEN[0], 0.5, PEN[2]]) + 0.4, f: () => courtPen({}) });
  extra.push({ d: distTo([-1.9, 0.3, PEN[2]]) + 0.2, f: () => courtTrough(tr) });
  extra.push({ d: distTo([0.9, 0.3, PEN[2]]) + 0.2, f: () => courtSack(t, { sackU: ss(T.grain, T.grain + 2.2, t) }) });
  extra.push({ d: distTo([PEN[0], 0.5, PEN[2]]), f: () => { contactShadow(PEN[0], 0, PEN[2], 0.6 + 0.2 * fat, 0.3, 0.4); drawPig([PEN[0], 0, PEN[2]], { t, fat, dir: 1, idle: 1, sad: t < T.feed ? 1 : 1 - ss(T.grain, T.grain + 1.5, t) }); } });
  sceneCourt(t, { mood: 'dusk', extra });
}
function renderScene(t) {
  ST.t = t; ST.flick = 1; ST.lamp = 1; directCamera(t); if (sceneKindAt(t) === 'court') return sceneCourtT(t); sceneFieldT(t);
}

const CHUNKS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(i); const raw = (window.TIMING.beats.flatMap(b => b.words)[i].w); if (cur.length >= 4 || /[.,?!]$/.test(raw) || (cur.length >= 3 && i + 1 < WORDS.length && WORDS[i + 1].s - w.e > 0.25)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const RAW = window.TIMING ? window.TIMING.beats.flatMap(b => b.words.map(w => w.w)) : [];
function drawCaption(t) {
  let ch = null; for (let i = 0; i < CHUNKS.length; i++) { const c = CHUNKS[i], s0 = WORDS[c[0]].s, nx = CHUNKS[i + 1] ? WORDS[CHUNKS[i + 1][0]].s : s0 + 2; if (t >= s0 - 0.04 && t < Math.min(nx, WORDS[c[c.length - 1]].e + 0.35)) { ch = c; break; } }
  if (!ch) return; const words = ch.map(i => RAW[i].replace(/[.,]$/, '')); ctx.save(); ctx.font = `92px ${A}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const gap = 28; let wd = words.map(x => ctx.measureText(x.toUpperCase()).width), tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); if (tot > 960) { const f = 960 / tot; ctx.font = `${92 * f}px ${A}`; wd = words.map(x => ctx.measureText(x.toUpperCase()).width); tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); }
  let x = (W - tot) / 2; const y = 1500;
  ch.forEach((wi, k) => { const act = t >= WORDS[wi].s - 0.03; ctx.textAlign = 'left'; ctx.lineWidth = 12; ctx.strokeStyle = '#05060f'; ctx.strokeText(words[k].toUpperCase(), x, y); ctx.fillStyle = act ? '#ffd84a' : '#fff'; ctx.fillText(words[k].toUpperCase(), x, y); x += wd[k] + gap; });
  ctx.restore();
}
const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{ const g = grain.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hsh(i) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
const dofCv = document.createElement('canvas'); dofCv.width = W; dofCv.height = H; const dofB = dofCv.getContext('2d');
const bloomC = document.createElement('canvas'); bloomC.width = 216; bloomC.height = 384; const bctx = bloomC.getContext('2d');
const GR = { night: ['rgba(120,60,50,0.18)', 'rgba(0,0,10,0.05)', 'rgba(255,170,100,0.16)'], dawn: ['rgba(255,170,110,0.34)', 'rgba(255,200,150,0.08)', 'rgba(255,150,90,0.3)'], dusk: ['rgba(255,150,110,0.3)', 'rgba(120,90,140,0.08)', 'rgba(255,170,110,0.26)'], phonebg: ['rgba(40,60,120,0.2)', 'rgba(0,0,0,0)', 'rgba(20,30,80,0.2)'], shop: ['rgba(255,170,90,0.28)', 'rgba(60,50,40,0.04)', 'rgba(255,140,70,0.26)'], macro: ['rgba(255,190,110,0.22)', 'rgba(50,40,30,0.04)', 'rgba(255,150,80,0.22)'], rain: ['rgba(110,130,170,0.34)', 'rgba(70,80,100,0.06)', 'rgba(230,170,110,0.18)'], sun: ['rgba(255,220,160,0.3)', 'rgba(255,240,200,0.06)', 'rgba(255,180,100,0.3)'], sepia: ['rgba(190,140,80,0.5)', 'rgba(150,110,70,0.2)', 'rgba(160,110,60,0.42)'], room: ['rgba(230,200,150,0.22)', 'rgba(60,60,60,0.04)', 'rgba(255,160,90,0.18)'], dawn: ['rgba(255,170,100,0.42)', 'rgba(255,190,130,0.1)', 'rgba(255,130,70,0.3)'], dark: ['rgba(30,50,110,0.6)', 'rgba(20,30,70,0.2)', 'rgba(30,40,90,0.4)'] };
function post(t, fr) {
  // --- polish: bright-pass bloom, soft tilt-shift depth blur, crisper contrast ---
  bctx.clearRect(0, 0, 216, 384); bctx.filter = 'brightness(1.1) contrast(1.5) blur(3px)'; bctx.drawImage(cv, 0, 0, 216, 384); bctx.filter = 'none'; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.38; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  bctx.clearRect(0, 0, 216, 384); bctx.filter = 'blur(1.2px)'; bctx.drawImage(cv, 0, 0, 216, 384); bctx.filter = 'none'; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.16; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  dofB.clearRect(0, 0, W, H); dofB.filter = 'blur(7px)'; dofB.drawImage(cv, 0, 0); dofB.filter = 'none'; dofB.globalCompositeOperation = 'destination-in'; { const g2 = dofB.createLinearGradient(0, 0, 0, H); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(0.16, 'rgba(0,0,0,0)'); g2.addColorStop(0.84, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); dofB.fillStyle = g2; dofB.fillRect(0, 0, W, H); } dofB.globalCompositeOperation = 'source-over'; ctx.drawImage(dofCv, 0, 0);
  dofB.clearRect(0, 0, W, H); dofB.drawImage(cv, 0, 0); ctx.save(); ctx.filter = 'contrast(1.08) saturate(1.14)'; ctx.drawImage(dofCv, 0, 0); ctx.restore();
  const gs = GR[ST.grade] || GR.shop; ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, gs[0]); gr.addColorStop(0.5, gs[1]); gr.addColorStop(1, gs[2]); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  { const dk = { dusk: 0.12 }[ST.grade] || 0; if (dk) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(' + (255 - dk * 255 * 0.8 | 0) + ',' + (255 - dk * 255 * 0.9 | 0) + ',' + (255 - dk * 255 * 0.7 | 0) + ')'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  if (false) { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(176,128,72,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 0.045; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.26, W / 2, H / 2, H * 0.74); vg.addColorStop(0, 'rgba(6,4,2,0)'); vg.addColorStop(1, 'rgba(6,4,2,0.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const fade = Math.min(sstep(0, 0.5, t), 1 - sstep(DUR - 1.2, DUR - 0.1, t)); ctx.fillStyle = `rgba(6,4,3,${1 - fade})`; ctx.fillRect(0, 0, W, H);
}
const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tctx = tmpC.getContext('2d');
window.renderFrame = fr => {
  const FPS = window.FPS || 30, t = fr / FPS, fr30 = Math.floor(fr * 30 / FPS), i = shotIndex(t), s = SH[i], D = s.dur || (i > 0 ? 0.34 : 0), u = (t - s.a) / (D || 1);
  ctx.clearRect(0, 0, W, H);
  if (i > 0 && s.dis !== false && u >= 0 && u < 1) {
    FORCE = i - 1; const te = s.a - 0.01 + (t - s.a) * 0.35; renderScene(te); drawCounters(te); const g0 = ST.grade; tctx.clearRect(0, 0, W, H); tctx.drawImage(cv, 0, 0); FORCE = null;
    ctx.clearRect(0, 0, W, H); renderScene(t); if (!window.NOCAP) drawCounters(t); const e = u * u * (3 - 2 * u); ctx.save(); ctx.globalAlpha = 1 - e; ctx.drawImage(tmpC, 0, 0); ctx.restore();
  } else { renderScene(t); if (!window.NOCAP) drawCounters(t); }
  post(t, fr30); if (!window.NOCAP) drawCaption(t);
};
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
