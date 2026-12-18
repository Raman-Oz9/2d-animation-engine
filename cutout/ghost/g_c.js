// THE WOMEN OF WEINSBERG — shot list, scenes, smooth camera.
'use strict';
const A = 'Anton, Impact, sans-serif', UIF = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const SH = [];
(function () {
  const S = (a, sc, f, e, o = {}) => SH.push({ a, sc, f, e: e || f, tr: o.tr, dis: o.dis, dur: o.dur });
  const C = (a, f, e, o) => S(a, 'camp', f, e, o), D = (a, f, e, o) => S(a, 'studio', f, e, o), R = (a, f, e, o) => S(a, 'radio', f, e, o);
  const OFF = [-1.2, 2.85, 8.3];
  C(0.0, [3, 2.0, -10, 0, 28, 6, 1100], [3, 1.8, -10, 0, 24, 5, 1100]);
  C(T.germans - 0.3, [OFF[0], OFF[1], OFF[2], 180, 2.8, 3.0, 2300], [OFF[0], OFF[1], OFF[2], 180, 2.4, 3.0, 2400]);
  C(T.entire - 0.3, [3, 2, -9, 0, 20, 4.5, 1300], [3, 1.8, -10, 0, 16, 4, 1300]);
  C(T.thirty - 0.3, [-10, 1.2, -11, 0, 11, 2.4, 1300], [16, 1.2, -11, 0, 11, 2.4, 1300]);
  C(T.there - 0.3, [OFF[0], OFF[1], OFF[2], 175, 2.4, 3.0, 2500], [OFF[0], OFF[1], OFF[2], 170, 2.1, 3.0, 2600]);
  C(T.none - 0.2, [1.4, 1.0, -11, 10, 7, 2.0, 1500], [1.4, 0.9, -11, 4, 5.5, 1.8, 1700]);
  C(T.ghost - 0.3, [0, 1.4, 1, 0, 11, 2.0, 900], [0, 1.4, 1, 0, 9, 1.9, 950]);
  C(T.eleven - 0.3, [-6, 1.5, 1, 0, 5, 1.7, 1500], [6, 1.5, 1, 0, 5, 1.7, 1500]);
  C(T.notA - 0.2, [-0.9, 1.55, 1.25, 5, 2.6, 1.7, 2300], [-0.9, 1.55, 1.25, 3, 2.2, 1.65, 2400]);
  D(T.painters - 0.3, [-3.3, 1.55, -4.6, -8, 3.4, 1.7, 1800], [-3.3, 1.55, -4.6, -4, 2.8, 1.7, 1900]);
  D(T.actors - 0.3, [0.4, 1.55, -3.4, 4, 3.2, 1.7, 1900], [0.4, 1.55, -3.4, 0, 2.6, 1.7, 2000]);
  D(T.sound0 - 0.3, [3.6, 1.6, -3.6, 12, 3.0, 1.7, 1900], [3.6, 1.6, -3.6, 6, 2.6, 1.7, 2000]);
  R(T.radio0 - 0.3, [-0.3, 1.2, -4.05, 0, 4.2, 1.5, 1800], [-0.3, 1.2, -4.05, 0, 3.2, 1.45, 1900]);
  D(T.art - 0.2, [0, 1.6, -4, 0, 10, 2.6, 1200], [0, 1.6, -4, 0, 8, 2.4, 1300]);
  C(T.tanks0 - 0.2, [1.4, 1.0, -11, 8, 8, 2, 1400], [1.4, 1.1, -11, 5, 7, 2, 1500]);
  C(T.truck - 0.3, [-6, 1.4, -4, 0, 14, 2.4, 1100], [-6, 1.4, -4, -8, 11, 2.2, 1200]);
  C(T.crew - 0.2, [1.4, 1.4, -9, 10, 8, 2.2, 1400], [1.4, 1.3, -9, 0, 7, 2.0, 1500]);
  C(T.sherman - 0.3, [2.0, 1.0, -10, -14, 4.6, 1.5, 1700], [2.8, 1.0, -10, -6, 4.0, 1.4, 1900]);
  C(T.minutes - 0.5, [1.4, 1.0, -10, 0, 7, 2, 1400], [1.4, 1.2, -10, 0, 9, 2.4, 1300]);
  C(T.air - 0.4, [4, 0, -10, 0, 26, 24, 1000], [4, 0, -10, 0, 22, 22, 1000]);
  C(T.upclose - 0.2, [11.5, 1.3, -9, 5, 6, 1.8, 1500], [11.2, 1.4, -9, 0, 3.6, 1.7, 2100]);
  C(T.noise - 0.3, [14, 2.0, -3.5, -10, 12, 2.8, 1300], [14, 2.2, -3.5, -6, 9, 2.8, 1400]);
  C(T.speakers - 0.3, [13.7, 2.9, -3.2, -8, 4.5, 3.2, 2000], [13.7, 2.9, -3.2, -4, 3.6, 3.1, 2200]);
  C(T.recordings - 0.3, [13.7, 2.9, -3.2, 10, 4.2, 3.0, 2000], [13.7, 2.9, -3.2, 6, 3.4, 3.0, 2200]);
  C(T.engines - 0.3, [-3, 1.2, -3.5, 0, 9, 2.0, 1400], [-1, 1.2, -3.5, 0, 8, 2.0, 1400]);
  C(T.carried - 0.3, [0, 6, -6, 0, 22, 9, 900], [0, 8, -8, 0, 34, 14, 900]);
  C(T.germans2 - 0.3, [OFF[0], OFF[1], OFF[2], 180, 2.6, 3.0, 2400], [OFF[0], OFF[1], OFF[2], 180, 2.1, 3.0, 2600]);
  R(T.radiomen - 0.3, [-0.3, 1.2, -4.05, 0, 5.5, 1.6, 1500], [-0.3, 1.2, -4.05, 0, 4.2, 1.5, 1700]);
  R(T.orders - 0.3, [0, 0.9, -2.6, -6, 3.4, 1.5, 1800], [0.2, 0.9, -2.6, 0, 3.0, 1.4, 2000]);
  R(T.style - 0.2, [-2.0, 1.1, -2.5, 0, 3.6, 1.5, 1900], [-3.0, 2.5, -5.9, 0, 5.5, 2.2, 1700]);
  R(T.habits - 0.4, [-0.3, 1.2, -4.05, 0, 2.8, 1.4, 2300], [-0.3, 1.2, -4.05, 0, 2.4, 1.35, 2400]);
  R(T.tapped - 0.4, [-0.6, 0.9, -2.85, 0, 2.0, 1.3, 3000], [-0.6, 0.88, -2.85, -10, 1.7, 1.2, 3200]);
  C(T.danger - 0.3, [6, 1.0, -3, -12, 9, 2.2, 1500], [6, 1.0, -3, -6, 7, 2.0, 1600]);
  C(T.armor - 0.3, [6, 0.9, -3, 10, 5, 1.6, 1800], [6, 0.9, -3, 4, 4.2, 1.5, 1900]);
  C(T.guessed - 0.3, [OFF[0], OFF[1], OFF[2], 180, 2.6, 3.0, 2400], [OFF[0], OFF[1], OFF[2], 178, 2.2, 3.0, 2600]);
  C(T.shell - 0.4, [6, 1.2, -3, 0, 10, 2.4, 1400], [6, 1.2, -3, 0, 9, 2.4, 1400]);
  C(T.march - 0.3, [0, 1.0, -30, 0, 22, 4, 1100], [0, 1.5, -30, 0, 18, 4, 1100]);
  C(T.crossing - 0.3, [0, 0.5, -44, 0, 14, 4, 1000], [0, 0.5, -44, 0, 12, 4, 1000]);
  C(T.wrong - 1.0, [OFF[0], OFF[1], OFF[2], 150, 3.2, 3.1, 2200], [OFF[0], OFF[1], OFF[2], 140, 3.0, 3.1, 2300]);
  C(T.built - 0.5, [3, 1.0, -11, 0, 24, 3, 1100], [3, 1.2, -11, 0, 20, 3.5, 1100]);
  C(T.lie0 + 0.6, [3, 1.2, -11, 0, 17, 2.6, 1000], [3, 1.2, -11, 0, 15, 2.6, 1000]);
  C(T.loud - 0.3, [-13, 2.6, -3.5, 10, 9, 3, 1400], [14, 2.6, -3.5, -10, 9, 3, 1400]);
  C(T.planes - 0.3, [-1, 0.8, -18, 0, 12, 2.2, 1400], [0, 0.8, -18, 0, 9, 2.0, 1500]);
  C(T.eyes - 1.6, [OFF[0], 3.1, OFF[2], 0, 4, 4.2, 1700], [2, 2.0, -8, 0, 14, 4, 1200]);
  C(T.fake - 0.5, [-8, 1.2, -11, 0, 12, 2.4, 1200], [14, 1.2, -11, 0, 12, 2.4, 1200]);
  C(T.crossed - 0.5, [0, 0.2, -46, 0, 26, 8, 900], [0, 0.2, -46, 0, 20, 7, 950]);
  C(T.never - 0.3, [OFF[0], OFF[1], OFF[2], 180, 2.6, 3.0, 2300], [OFF[0], OFF[1], OFF[2], 180, 2.2, 3.0, 2500]);
  C(T.fired + 1.0, [0, 0.2, -46, 0, 22, 6, 950], [0, 0.2, -46, 0, 18, 6, 1000]);
  C(T.saved - 0.5, [0, 1.5, 1, 0, 9, 2.2, 1000], [0, 1.5, 1, 0, 6.5, 2.0, 1200]);
  C(T.shot - 0.4, [-0.2, 1.55, 1.1, -5, 3.0, 1.8, 2100], [-0.2, 1.55, 1.1, -3, 2.5, 1.75, 2200]);
  R(T.mission - 0.4, [0.2, 0.9, -2.9, 0, 3.8, 2.0, 1800], [0.2, 0.95, -2.9, 0, 3.4, 1.9, 1900]);
  D(T.sketches - 0.4, [0, 1.55, -3.9, 0, 4.2, 1.7, 1500], [0, 1.6, -3.9, 0, 9, 2.6, 1100]);
  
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

function sceneCampT(t) {
  const mood = t >= 72.3 ? 'night' : t >= T.march - 0.6 ? 'dusk2' : 'night'; ST.grade = 'night';
  const tanks = []; for (let i = 0; i < TANKN; i++) tanks.push(tankU(i, t));
  const sound = (t > T.noise && t < T.carried + 2.5) || (t > T.loud - 0.2 && t < T.loud + 2.5);
  const boatsOn = t > T.crossed - 1.0 ? clamp((t - (T.crossed - 1.0)) / 7, 0, 1) : (t > T.crossing - 0.3 && t < T.crossing + 2 ? 0.0 : null);
  const boom = t > T.end - 0.3 && t < T.end + 2.0 ? { x: 6, z: -3.5, u: (t - (T.end - 0.3)) / 2.3 } : null;
  const tx = t > T.tanks0 - 1 && t < T.truck - 0.3 ? -60 : (t >= T.truck - 0.3 && t < T.crew ? lerp(-38, -13, ss(T.truck - 0.3, T.truck + 2.2, t)) : -13);
  const extra = charsFor('camp', t).filter(S => S.vis > 0.01).map(S => charItem(S, t));
  if (t > T.gunfire && t < T.gunfire + 1.8) for (let k = 0; k < 6; k++) { const x = -22 + k * 9 + 3 * hsh(k), a = Math.max(0, Math.sin(t * (13 + k * 2.1) + k * 5)) ** 3; if (a > 0.1) extra.push({ d: distTo([x, 1, -30]) + 0.1, f: () => drawGlow([x, 1.2, -30], 5, [255, 200, 120], 0.8 * a) }); }
  sceneCamp(t, { mood, tanks, sound, boats: boatsOn === null ? 0 : boatsOn, planes: t > T.planes - 0.4 && t < T.never + 2, jeep: t > T.danger - 0.6 && t < T.shell + 4 ? [6, -3] : null, boom, ridge: true, tx, extra });
}
function sceneStudioT(t) { ST.grade = 'dusk'; const extra = charsFor('studio', t).filter(S => S.vis > 0.01).map(S => charItem(S, t)); sceneStudio(t, { extra }); }
function sceneRadioT(t) { ST.grade = 'night'; const extra = charsFor('radio', t).filter(S => S.vis > 0.01).map(S => charItem(S, t)); sceneRadio(t, { extra, key: t > T.orders ? Math.max(0, Math.sin(t * 17)) : 0, secret: t > T.mission - 0.5 }); }
function renderScene(t) {
  ST.t = t; ST.flick = 1; ST.lamp = 1; const sc = sceneKindAt(t); directCamera(t);
  if (sc === 'studio') return sceneStudioT(t); if (sc === 'radio') return sceneRadioT(t); sceneCampT(t);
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
