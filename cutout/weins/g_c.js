// THE WOMEN OF WEINSBERG — shot list, scenes, smooth camera.
'use strict';
const A = 'Anton, Impact, sans-serif', UIF = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const SH = [];
(function () {
  const S = (a, sc, f, e, o = {}) => SH.push({ a, sc, f, e: e || f, tr: o.tr, dis: o.dis, dur: o.dur });
  const F = (a, f, e, o) => S(a, 'field', f, e, o), C = (a, f, e, o) => S(a, 'court', f, e, o), N = (a, f, e, o) => S(a, 'tent', f, e, o);
  const wp = i => t => { const p = womanC(i, t).pos; return [p[0], 1.35, p[2]]; };
  // camera = [targetX, targetY, targetZ, yaw, distance, height, focal]
  F(0.0, [0, 3.2, -9, 10, 17, 4.5, 1100], [0, 3.2, -9, 4, 14.5, 4, 1100]);
  F(T.conrad - 0.5, [-4, 1.55, -2.3, 22, 5.6, 1.7, 1900], [-4, 1.55, -2.3, 14, 4.2, 1.65, 2100]);
  F(T.inside - 0.4, [0, 3.8, -9, 0, 13, 3.5, 1250], [-1, 3.8, -9, -6, 10.5, 3.2, 1250]);
  F(T.women - 0.3, [-4, 1.6, -2.3, 24, 2.6, 1.7, 2400], [-4, 1.6, -2.3, 18, 2.2, 1.66, 2500]);
  C(T.treasured - 0.5, [-0.5, 1.3, -1.6, 0, 8, 2.2, 1200], [-0.5, 1.5, -1.6, 0, 5.5, 1.9, 1500]);
  F(T.siege - 0.25, [7, 2.4, -3.6, -14, 11, 3.0, 1250], [7, 2.6, -3.6, -6, 9.5, 2.8, 1300]);
  F(T.walls - 0.5, [-1, 3.8, -8, 0, 13, 3.5, 1250], [-2, 3.8, -8.5, 4, 9.5, 3.2, 1500]);
  C(T.food - 0.2, [-3, 1.0, -1.2, 14, 3.4, 1.4, 2100], [-3, 1.0, -1.2, 8, 2.8, 1.3, 2300]);
  C(T.inside2 - 0.3, [-1, 1.6, -1.6, 0, 7, 2.0, 1300], [-1, 1.6, -1.6, 0, 5, 1.8, 1500]);
  C(T.gisela - 0.4, [-1.0, 1.5, -1.6, 12, 3.2, 1.8, 2200], [-1.0, 1.5, -1.6, 6, 2.5, 1.7, 2400]);
  C(T.husband - 0.2, [-1, 1.5, -1.6, 6, 4.0, 1.8, 2000], [1.5, 4.2, -6.5, 2, 5.5, 2.6, 2000]);
  C(T.cracked - 0.4, [1.1, 3.9, -6.6, -10, 3.4, 3.6, 2100], [1.8, 3.75, -6.6, -22, 2.5, 3.4, 2300]);
  F(T.herald - 0.4, [-1.5, 1.7, -3.6, 10, 7, 2.2, 1500], [0, 1.8, -4.8, 6, 6, 2.2, 1600]);
  F(T.king - 0.2, [0.4, 1.65, -5.0, 28, 3.2, 1.8, 2200], [0.4, 1.65, -5.0, 20, 2.8, 1.8, 2300]);
  C(T.women2 - 0.3, [2.5, 1.5, -1.6, -10, 4.2, 1.8, 1900], [2.6, 1.5, -1.6, -4, 3.0, 1.7, 2200]);
  C(T.carrying - 0.2, [-1.0, 1.5, -1.6, 8, 2.6, 1.7, 2400], [-1.0, 1.5, -1.6, 2, 2.2, 1.65, 2500]);
  F(T.nothing - 0.4, [0.4, 1.65, -5.0, 24, 3.2, 1.8, 2100], [0.4, 1.65, -5.0, 18, 2.8, 1.8, 2200]);
  F(T.tent - 0.4, [-8, 1.9, -1.5, -10, 10, 2.4, 1300], [-8, 1.9, -1.5, -4, 8.5, 2.2, 1400]);
  N(T.smiled - 0.5, [0, 1.25, -4.0, 0, 3.4, 1.4, 2000], [0, 1.25, -4.0, 0, 2.4, 1.3, 2400]);
  N(T.gold - 0.35, [-1.2, 0.9, -2.6, -6, 2.6, 1.6, 2300], [-1.2, 0.9, -2.6, -2, 2.1, 1.4, 2500]);
  N(T.jewels - 0.3, [0, 0.95, -2.6, 4, 2.6, 1.6, 2300], [0, 0.95, -2.6, 0, 2.0, 1.4, 2500]);
  N(T.silver - 0.3, [1.1, 1.0, -2.7, -6, 2.6, 1.6, 2300], [1.1, 1.0, -2.7, -2, 2.1, 1.4, 2500]);
  N(T.letthem - 0.4, [0, 1.25, -4.0, 6, 2.6, 1.4, 2200], [0, 1.25, -4.0, 2, 2.1, 1.3, 2500]);
  N(T.fall - 0.3, [0, 1.6, -3.0, 0, 5.5, 1.8, 1500], [0, 1.7, -3.0, 0, 8, 2.2, 1300]);
  C(T.but - 0.2, [-1.0, 1.5, -1.6, 6, 5, 1.8, 1800], [-1.0, 1.5, -1.6, 6, 3.6, 1.7, 2100]);
  C(T.jewels2 - 0.2, [-1.0, 1.55, -1.6, 10, 2.4, 1.7, 2500], [-1.0, 1.55, -1.6, 4, 2.0, 1.65, 2600]);
  C(T.looked - 0.3, [-1.0, 1.5, -1.6, 6, 4, 1.8, 2000], [1.5, 4.2, -6.5, 2, 5.0, 2.6, 2000]);
  C(T.whispered - 0.1, [-0.35, 1.5, -1.6, 0, 3.3, 1.7, 2000], [-0.35, 1.5, -1.6, 0, 2.6, 1.7, 2200]);
  F(T.dawn - 0.2, [0, 4, -9, 0, 18, 4.5, 1100], [0, 3.5, -9, 0, 15, 3.5, 1100]);
  F(T.opened - 0.2, [0, 2.2, -9, 0, 10, 2.2, 1400], [0, 2.0, -9, 0, 8, 2.0, 1500]);
  F(T.soldiers - 0.2, [-6, 1.7, -3.4, 0, 7, 2.2, 1500], [6, 1.7, -3.4, 0, 7, 2.2, 1500]);
  F(T.chests - 0.3, [-3.0, 1.55, -3.4, 35, 3.2, 1.8, 2200], [-2.3, 1.55, -3.4, 30, 2.7, 1.7, 2300]);
  F(T.instead - 0.2, [0, 2.0, -9, 0, 11, 2.4, 1400], [0, 1.6, -7.5, 0, 8.5, 2.2, 1500]);
  F(T.line - 0.2, [0, 1.35, -5, 0, 9, 2.0, 1500], [0, 1.35, -5, 0, 9, 2.0, 1500], { tr: wp(1) });
  F(T.bent - 0.1, [0, 1.35, -5, 0, 3.8, 1.8, 2000], [0, 1.35, -5, 0, 3.2, 1.7, 2200], { tr: wp(1) });
  F(T.carrying2 - 0.3, [0, 1.35, -5, 0, 5, 2.0, 1500], [0, 1.35, -5, 0, 10, 2.4, 1200], { tr: wp(2) });
  F(T.roared - 0.3, [-3.0, 1.6, -2.6, 20, 2.6, 1.7, 2400], [-3.0, 1.6, -2.6, 14, 2.2, 1.65, 2500]);
  F(T.stop - 0.1, [-3.0, 1.6, -2.6, 10, 2.2, 1.7, 2500], [-3.0, 1.6, -2.6, 4, 1.9, 1.65, 2600]);
  F(T.own - 0.6, [0, 1.7, -3.4, 0, 10, 2.3, 1250], [0, 1.7, -3.4, 0, 8.5, 2.1, 1300]);
  F(T.every - 0.2, [-3, 1.6, -2.5, 0, 5, 1.9, 1800], [4.3, 1.6, -1.8, -8, 4.5, 1.8, 1900]);
  F(T.silence - 0.7, [4.3, 1.55, -1.8, -20, 3.0, 1.7, 2200], [4.3, 1.55, -1.8, -16, 2.5, 1.7, 2300]);
  F(T.crush - 0.3, [4.3, 1.55, -1.8, -12, 3.4, 1.6, 2000], [4.3, 1.4, -1.8, -8, 5.5, 1.8, 1500]);
  F(T.break - 0.1, [4.3, 1.55, -1.8, -20, 2.4, 1.7, 2500], [4.3, 1.55, -1.8, -14, 2.0, 1.7, 2600]);
  F(T.laugh - 0.4, [4.3, 1.5, -1.8, -18, 2.3, 1.6, 2500], [4.3, 1.55, -1.8, -12, 2.0, 1.5, 2700]);
  F(T.word - 0.3, [4.3, 1.6, -1.8, -10, 3.4, 0.8, 2000], [4.3, 1.7, -1.8, -6, 2.9, 0.7, 2100]);
  F(T.spared - 0.3, [0, 1.4, 2.0, 0, 8, 2.0, 1150], [0, 1.4, 2.5, 0, 6.5, 1.9, 1250]);
  F(T.burned - 0.3, [0, 4, -9, 6, 16, 3.5, 1200], [0, 4.5, -9, 0, 13, 3.5, 1300]);
  F(T.hill - 0.5, [0, 3, -9, 0, 22, 2.5, 1100], [0, 9.5, -9, 0, 16, 9, 1250]);
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
const ease = u => u * u * u * (u * (6 * u - 15) + 10);                       // smootherstep: no start or stop jolt
function shotState(i, t) { const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = ease(u); return s.f.map((v, j) => j === 3 ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k)); }
let FORCE = null;
function sceneOf(i) { return SH[i].sc || 'house'; }
function camRaw(i, t) {
  const s = SH[i], st = shotState(i, Math.min(Math.max(t, s.a), s.b));
  if (s.tr) { const p = s.tr(t); st[0] = p[0]; st[1] = p[1]; st[2] = p[2]; }
  return st;
}
// camera = the shot path, low-pass filtered over +-0.3 s inside the shot: no kinks, no lag
function directCamera(t) {
  const i = FORCE === null ? shotIndex(t) : FORCE; const s = SH[i]; const N = 9, R = 0.3; const acc = [0, 0, 0, 0, 0, 0, 0]; let yawRef = camRaw(i, t)[3];
  for (let q = 0; q < N; q++) { const tt = clamp(t + (q / (N - 1) * 2 - 1) * R, s.a, s.b); const st = camRaw(i, tt); acc[0] += st[0]; acc[1] += st[1]; acc[2] += st[2]; acc[3] += angd(yawRef, st[3]); acc[4] += st[4]; acc[5] += st[5]; acc[6] += st[6]; }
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
function charItem(S, t) { return { d: distTo([S.pos[0], 0.9, S.pos[2]]) - 0.1, f: () => { if (S.sit < 0.5) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.4 * S.vis); drawPuppet(puppetFor(S.kind, S, t)); } }; }

function sceneFieldT(t) {
  const g = ss(T.opened - 0.1, T.opened + 1.4, t), mood = t > T.spared - 0.5 ? 'day' : t > T.dawn - 0.4 ? 'dawn' : 'dusk'; ST.grade = mood === 'dusk' ? 'dusk' : 'dawn';
  const cat = ss(T.catapults - 0.15, T.catapults + 0.2, t) - ss(T.walls + 0.4, T.walls + 2.2, t);
  const u0 = T.catapults + 0.05, u1 = T.walls + 0.1; let ball = null, puff = null;
  if (t > u0 && t < u1) { const u = (t - u0) / (u1 - u0); ball = [lerp(7, -2, u), lerp(4.2, 3.6, u) + 5 * 4 * u * (1 - u), lerp(-5.0, -8.4, u)]; }
  if (t > u1 && t < u1 + 1.6) puff = { x: -2, y: 3.6, u: (t - u1) / 1.6 };
  const extra = charsFor('field', t).filter(S => S.vis > 0.01).map(S => charItem(S, t));
  sceneField(t, { gate: g, mood, cat: clamp(cat, 0, 1), ball, puff, extra });
}
function sceneCourtT(t) { ST.grade = 'dusk'; const extra = charsFor('court', t).filter(S => S.vis > 0.01).map(S => charItem(S, t)); sceneCourt(t, { mood: 'dusk', extra }); }
function sceneTentT(t) { ST.grade = 'night'; const extra = charsFor('tent', t).filter(S => S.vis > 0.01).map(S => charItem(S, t)); sceneTent(t, { gold: ss(T.gold, T.gold + 0.8, t), jewels: ss(T.jewels, T.jewels + 0.5, t), cups: ss(T.silver, T.silver + 0.5, t), extra }); }
function renderScene(t) {
  ST.t = t; ST.flick = 1; ST.lamp = 1; const sc = sceneKindAt(t); directCamera(t);
  if (sc === 'tent') return sceneTentT(t); if (sc === 'court') return sceneCourtT(t); sceneFieldT(t);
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
const bloomC = document.createElement('canvas'); bloomC.width = 216; bloomC.height = 384; const bctx = bloomC.getContext('2d');
const GR = { night: ['rgba(120,60,50,0.18)', 'rgba(0,0,10,0.05)', 'rgba(255,170,100,0.16)'], dawn: ['rgba(255,170,110,0.34)', 'rgba(255,200,150,0.08)', 'rgba(255,150,90,0.3)'], dusk: ['rgba(255,150,110,0.3)', 'rgba(120,90,140,0.08)', 'rgba(255,170,110,0.26)'], phonebg: ['rgba(40,60,120,0.2)', 'rgba(0,0,0,0)', 'rgba(20,30,80,0.2)'], shop: ['rgba(255,170,90,0.28)', 'rgba(60,50,40,0.04)', 'rgba(255,140,70,0.26)'], macro: ['rgba(255,190,110,0.22)', 'rgba(50,40,30,0.04)', 'rgba(255,150,80,0.22)'], rain: ['rgba(110,130,170,0.34)', 'rgba(70,80,100,0.06)', 'rgba(230,170,110,0.18)'], sun: ['rgba(255,220,160,0.3)', 'rgba(255,240,200,0.06)', 'rgba(255,180,100,0.3)'], sepia: ['rgba(190,140,80,0.5)', 'rgba(150,110,70,0.2)', 'rgba(160,110,60,0.42)'], room: ['rgba(230,200,150,0.22)', 'rgba(60,60,60,0.04)', 'rgba(255,160,90,0.18)'], dawn: ['rgba(255,170,100,0.42)', 'rgba(255,190,130,0.1)', 'rgba(255,130,70,0.3)'], dark: ['rgba(30,50,110,0.6)', 'rgba(20,30,70,0.2)', 'rgba(30,40,90,0.4)'] };
function post(t, fr) {
  bctx.clearRect(0, 0, 216, 384); bctx.drawImage(cv, 0, 0, 216, 384); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.28; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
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
