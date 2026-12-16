// THE LAMP-LIGHTER — shot list, soft transitions, scenes, grade.
'use strict';
const A = 'Anton, Impact, sans-serif';
const SH = [];
(function () {
  const S = (a, f, e, o = {}) => SH.push({ a, f, e: e || f, tr: o.tr, k: o.k || 0.8, dis: o.dis, dur: o.dur });
  S(0.0, [-22, 2.5, -1, 6, 13, 2.6, 1100], [-21, 2.5, -1, 0, 11, 2.4, 1200]);
  S(3.35, [-14, 2.2, -1, 0, 11, 2.2, 1300], [-3, 2.4, -1, 0, 10, 2.3, 1350]);
  S(5.85, [-3.2, 3.0, -3, 4, 6.5, 2.6, 1900], [-2.2, 2.8, -3, 2, 5.5, 2.5, 2100]);
  S(6.95, [-1.2, 2.2, -1, 0, 9, 2.4, 1500], [0, 2.3, -1, 0, 6.8, 2.2, 1750]);
  S(9.75, [0, 3.3, -1, 0, 3.4, 2.9, 2300], [0, 3.0, -1, 0, 3.6, 2.8, 2200]);
  S(10.85, [0.4, 1.5, -1.4, -8, 4.6, 1.8, 2100], [0.8, 1.5, -1.4, -6, 3.8, 1.7, 2400]);
  S(12.6, [0.5, 2.0, -1, 0, 5, 1.8, 2000], [0.5, 2.6, -1, 0, 12, 3.0, 1100]);
  S(13.4, [1.0, 1.45, -1.6, -12, 3.6, 1.7, 2500], [1.0, 1.45, -1.6, -8, 3.2, 1.7, 2800]);
  S(15.3, [0, 1.7, 0, 0, 7, 1.9, 1600], [0, 2.6, 0, 0, 6.2, 2.2, 1800]);
  S(17.65, [0, 3.3, -1, 6, 3.2, 3.0, 2500], [0, 3.35, -1, 4, 3.0, 3.0, 2700]);
  S(19.0, [0.6, 1.0, -1.4, 0, 5.8, 1.7, 1800], [0.8, 1.1, -1.4, -4, 5, 1.6, 2000]);
  S(20.85, [1.8, 1.4, -0.3, -4, 6.5, 1.8, 1600], [1.2, 1.4, -0.3, 0, 5.8, 1.8, 1800]);
  S(22.75, [-5.0, 1.4, -2.2, 0, 6.2, 1.9, 1700], [-4.2, 1.4, -2.3, 4, 4.6, 1.8, 2100]);
  S(25.75, [0.4, 1.2, 0, 0, 8.5, 1.8, 1500], [1.4, 1.2, 0, -3, 8, 1.8, 1550]);
  S(28.55, [0.4, 2.2, -1, 0, 9, 2.5, 1400], [0.4, 2.0, -1, 0, 7.8, 2.3, 1500]);
  S(29.55, [3.9, 1.3, -0.8, -6, 6.0, 1.8, 1800], [2.0, 1.35, -0.8, -2, 5.2, 1.8, 2000]);
  S(30.9, [1.9, 1.4, -1.0, -8, 4.8, 1.7, 2200], [1.9, 1.4, -1.0, -6, 4.4, 1.7, 2400]);
  S(32.85, [1.15, 1.5, -1.6, 10, 3.4, 1.7, 2700], [1.15, 1.6, -1.6, 8, 3.2, 1.7, 2900]);
  S(34.2, [0.5, 1.6, -0.5, 0, 12, 2.8, 1100], [0.5, 1.8, -0.5, 0, 13.5, 3.0, 1050]);
  S(37.95, [-6, 1.4, -0.4, 6, 4.8, 1.7, 2300], [-6, 1.4, -0.4, 2, 4.2, 1.7, 2600]);
  S(39.85, [-3, 2.2, -0.5, 0, 8, 2.0, 1500], [-1.5, 2.6, -1, 0, 7, 2.2, 1600]);
  S(41.4, [-3, 1.5, -0.4, -6, 8, 1.9, 1500], [-2, 1.5, -0.4, 0, 8, 1.9, 1500], { tr: 'clara', k: 0.5 });
  S(44.9, [0.6, 2.0, -1, 0, 9, 2.4, 1500], [0.6, 2.0, -1, 0, 7.5, 2.2, 1700]);
  S(46.35, [-0.3, 1.3, -0.5, -8, 4, 1.6, 2400], [0, 1.3, -0.9, -6, 2.2, 1.5, 3300]);
  S(48.95, [0, 1.3, -0.86, 0, 1.7, 1.5, 4200], [0, 1.3, -0.86, 0, 1.45, 1.5, 4500]);
  S(52.55, [0, 1.1, -1.0, 0, 5, 1.6, 2000], [0, 1.1, -1.0, 0, 4.4, 1.6, 2300]);
  S(54.15, [-14, 1.8, -2.5, 0, 9, 2.2, 1500], [-12.5, 1.6, -2, 0, 8, 2.0, 1650]);
  S(55.6, [-2, 1.2, -0.5, 0, 7, 1.7, 1600], [-2, 1.2, -0.5, 0, 7, 1.7, 1600], { tr: 'annie', k: 0.85 });
  S(58.05, [1.5, 1.4, -0.6, 0, 8, 1.9, 1500], [2.5, 1.5, -0.6, 0, 6.5, 1.8, 1800]);
  S(58.95, [-0.7, 1.3, -0.5, -8, 5.4, 1.7, 1900], [-0.5, 1.3, -0.5, -4, 4.4, 1.7, 2300]);
  S(60.45, [0.6, 1.7, -1.2, 0, 7.5, 2.0, 1600], [0.8, 1.6, -1.2, -4, 6.5, 1.9, 1800]);
  S(61.85, [-3.2, 1.3, -0.9, 10, 5.5, 1.7, 1900], [-4.6, 1.2, -0.9, 6, 3.4, 1.6, 2700]);
  S(63.35, [-3.9, 1.2, -2.3, -6, 5.0, 1.6, 2000], [-3.9, 1.2, -2.3, -8, 3.8, 1.6, 2500]);
  S(64.25, [1.8, 1.5, -0.4, 0, 8, 1.9, 1500], [3.0, 1.5, -0.4, -3, 7.5, 1.8, 1600]);
  S(67.0, [0, 3.0, -1, 0, 9, 3.0, 1400], [0, 5, -1, 0, 24, 8, 1000]);
  S(70.2, [3.2, 1.28, -0.86, 0, 2.0, 1.5, 3000], [3.2, 1.28, -0.86, 0, 1.7, 1.5, 3300]);
  S(71.55, [0, 1.6, -1, 0, 11, 2.4, 1200], [0, 2.4, -1, 0, 16, 4.0, 1000]);
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
function shotState(i, t) { const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = 0.5 * u + 0.5 * u * u * (3 - 2 * u); return s.f.map((v, j) => j === 3 ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k)); }
const TRK = { clara: claraS, annie: annieS };
let FORCE = null;
function directCamera(t) {
  if (window.DBG) { setCamFrom(...window.DBG.cam, 0, t); return 0; }
  const i = FORCE === null ? shotIndex(t) : FORCE, s = SH[i]; const st = shotState(i, t);
  if (s.tr) { const S0 = TRK[s.tr](t - 0.18); if (S0.vis > 0) { st[0] = lerp(st[0], S0.pos[0], s.k); st[2] = lerp(st[2], S0.pos[2], s.k); } }
  setCamFrom(st[0], st[1], st[2], st[3], st[4], st[5], st[6], 0.0015, t);
  return i;
}
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}


function drawCounters(t) {
  const sq = (a, b) => sstep(a, a + 0.3, t) * (1 - sstep(b, b + 0.3, t)), top = (txt, a, b, size = 180, y = 250, col = '#ffe9a8') => { const v = sq(a, b); if (v > 0) inkText(txt, W / 2, y, size, col, '#05060f', 'center', v); };
  top('1952', 0.2, 2.0, 260, 300); top('WHO WAS PAYING HIM?', 11.9, 13.3, 100, 300);
  top('TOMAS REED', 14.3, 15.3, 130); top('MIDNIGHT', 20.2, 21.2, 170); top('40 STRANGERS', 43.3, 44.7, 140);
  top('1931', 54.25, 55.8, 260, 300, '#e8d4b0'); top('40 MORE LAMPS', 68.4, 70.0, 130); top('WALK HOME SAFE', 71.5, 73.2, 120, 300);
}
function puppetFor(kind, S, t, extra) { const P = Object.assign({ k: 1, t, light: lightAt(S.pos), hy: 0, tilt: 0 }, S, extra || {}); P.kind = kind; P.expr = Object.assign({}, S.expr || {}); return P; }
function layered(items) { items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); }
function addChar(items, kind, S, t, gateX, fadeW) { // fade characters in/out as they pass a doorway so nobody pops through a wall
  if (!S || S.vis <= 0) return; let v = S.vis; if (gateX !== undefined) v *= gateX > 0 ? sstep(gateX, gateX + fadeW, S.pos[0]) : 1 - sstep(-gateX - fadeW, -gateX, S.pos[0]);
  if (v <= 0.01) return; const P0 = Object.assign({}, S, { vis: v });
  items.push({ d: distTo([S.pos[0], 0.9, S.pos[2]]) - 0.1, f: () => { if (S.sit < 0.5 && !S.floor) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.5 * v); drawPuppet(puppetFor(kind, P0, t)); } });
}
function addHound(items, H) { if (H.vis <= 0) return; items.push({ d: distTo([H.pos[0], 0.4, H.pos[2]]) - 0.1, f: () => { contactShadow(H.pos[0], 0, H.pos[2], 0.8, 0.35, 0.45); drawHound(Object.assign({ light: lightAt(H.pos) }, H)); } }); }
function dust(t, cx, cz, n) { ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = cx + (hsh(i) - 0.5) * 9, y = (hsh(i + 9) * 4 + t * 0.05 * (0.4 + hsh(i + 3))) % 4.2, z = cz + (hsh(i + 5) - 0.5) * 6, sp = proj([x, y, z]); if (!sp) continue; const r = (0.012 + 0.02 * hsh(i + 7)) * CAM.F / sp[2]; ctx.fillStyle = `rgba(255,214,160,${0.08 + 0.18 * hsh(i + 2)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], r, 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; }


const PLATE_T = [50.16, 50.78, 50.97, 51.62, 51.85];
function modeAt(t) { if (t < 3.35) return 'dusk'; if (t < 28.55) return 'night'; if (t < 44.95) return 'fog'; if (t < 52.55) return 'spring'; if (t < 60.45) return 'past'; return 'night'; }
function streetOpts(t) {
  const reveal = (t < 46.7 || t > 52.4) ? [1, 1, 1, 1, 1] : PLATE_T.map(a => ss(a - 0.05, a + 0.3, t));
  const carts = []; if (t >= 34.2 && t < 38.2) { const m = ss(34.2, 35.6, t); carts.push({ x: lerp(-9.5, -4.2, m), z: 0.9, dir: 1 }, { x: lerp(10, 6.2, m), z: 1.4, dir: -1 }, { x: lerp(15, 9.5, ss(34.3, 35.9, t)), z: 2.4, dir: -1, car: 1 }); }
  const o = { lamp: lampLit(t), lampA: lampVisA(t), ladder: t >= 15.9 && t < 19.3, plate: reveal, dirt: t < 46.7 ? 1 : 1 - ss(46.8, 48.9, t), ribbon: t >= 45 && t < 52.6, carts, electric: electricLamps(t), factory: t >= 52.5 && t < 60.5, lamps: t >= 67 ? fortyLamps(t) : null,
    fogK: t >= 34.2 && t < 45 ? lerp(1, 0.42, ss(34.2, 36.6, t)) : 1 };
  return o;
}
function weatherFX(t, mode) {
  if (t >= 67) { ctx.save(); for (let i = 0; i < 120; i++) { const lay = i % 3, sp = 70 + 70 * lay, sz = 1.5 + lay * 1.6 * hsh(i + 3); const x = ((hsh(i * 1.7) * (W + 300) + t * 30 + 30 * Math.sin(t * 0.7 + i)) % (W + 300)) - 150, y = (hsh(i * 2.9) * (H + 100) + t * sp) % (H + 100) - 50; ctx.fillStyle = `rgba(245,248,255,${0.35 + 0.15 * lay})`; ctx.beginPath(); ctx.arc(x, y, sz, 0, 7); ctx.fill(); } ctx.restore(); }
  mist(t, mode === 'fog' ? (t < 34.2 ? 0.7 : 1.15) : mode === 'past' ? 0.5 : mode === 'night' ? 0.18 : 0);
}
function sceneG(t) {
  const mode = modeAt(t), o = streetOpts(t);
  ctx.save(); drawStreetLamped(t, mode, o); ctx.restore();
  const items = []; const add = S => addChar(items, S.kind, S, t);
  [tomasS(t), tomasKid(t), tomasYoung(t), annieS(t), fatherS(t), claraS(t), postmanS(t)].forEach(add);
  [councilS, neighbours, followers, lostFolk, mourners, workers, finalWalkers].forEach(f => f(t).forEach(add));
  layered(items); dust(t, CAM.tx, CAM.tz, mode === 'night' ? 40 : 20);
  // lamp bloom in front of everything so the flame glows through the fog
  if (o.lamp > 0.05) { const s = proj([LX, 3.5, LZ + 0.3]); if (s) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const k = CAM.F / s[2], g = ctx.createRadialGradient(s[0], s[1], 0, s[0], s[1], (mode === 'fog' ? 3.4 : 1.6) * k); g.addColorStop(0, `rgba(255,200,120,${(mode === 'fog' ? 0.7 : 0.45) * o.lamp})`); g.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = g; ctx.fillRect(s[0] - 3 * k, s[1] - 3 * k, 6 * k, 6 * k); ctx.restore(); } }
  weatherFX(t, mode);
  if (mode === 'past') { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(200,150,90,0.5)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ST.grade = mode === 'past' ? 'sepia' : mode;
}
function drawStreetLamped(t, mode, o) {
  // draw the street; the main lamp fades in/out with lampA, the bench carries a cap and flowers when Tomas is gone
  const a = o.lampA; const oo = Object.assign({}, o); if (a < 0.99) { oo.lampOn = a > 0.02; }
  if (a < 0.99 && a > 0.02) { ctx.globalAlpha = 1; } drawStreet(t, mode, oo);
  if ((t >= 45 && t < 52.6) || t >= 67) { obox(0.8, 0.49, -1.55, 0.3, 0.07, 0.24, 0, [70, 64, 58], { lw: 1 }); const f = proj([1.5, 0.6, -1.5]); if (f) { for (let q = 0; q < 5; q++) { ctx.fillStyle = ['#e9d36a', '#e0e0f0', '#d86a6a'][q % 3]; ctx.beginPath(); ctx.arc(f[0] + (q - 2) * 0.05 * CAM.F / f[2], f[1] - 0.03 * CAM.F / f[2] * (q % 2), 0.035 * CAM.F / f[2], 0, 7); ctx.fill(); } } }
}
function renderScene(t) {
  ST.t = t; ST.flick = 0.97 + 0.03 * Math.sin(t * 3); ST.lamp = 1;
  directCamera(t); sceneG(t);
}
const CHUNKS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(i); const raw = (window.TIMING.beats.flatMap(b => b.words)[i].w); if (cur.length >= 4 || /[.,?!]$/.test(raw) || (cur.length >= 3 && i + 1 < WORDS.length && WORDS[i + 1].s - w.e > 0.25)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const RAW = window.TIMING ? window.TIMING.beats.flatMap(b => b.words.map(w => w.w)) : [];
function drawCaption(t) {
  let ch = null; for (let i = 0; i < CHUNKS.length; i++) { const c = CHUNKS[i], s0 = WORDS[c[0]].s, nx = CHUNKS[i + 1] ? WORDS[CHUNKS[i + 1][0]].s : s0 + 2; if (t >= s0 - 0.04 && t < Math.min(nx, WORDS[c[c.length - 1]].e + 0.35)) { ch = c; break; } }
  if (!ch) return; const words = ch.map(i => RAW[i].replace(/[.,]$/, '')); ctx.save(); ctx.font = `92px ${A}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const gap = 28; let wd = words.map(x => ctx.measureText(x.toUpperCase()).width), tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); if (tot > 960) { const f = 960 / tot; ctx.font = `${92 * f}px ${A}`; wd = words.map(x => ctx.measureText(x.toUpperCase()).width); tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); } let x = W / 2 - tot / 2; const y = 1600;
  ch.forEach((wi, k) => { const act = t >= WORDS[wi].s - 0.03; ctx.textAlign = 'left'; ctx.lineWidth = 12; ctx.strokeStyle = '#05060f'; ctx.strokeText(words[k].toUpperCase(), x, y); ctx.fillStyle = act ? '#ffd84a' : '#fff'; ctx.fillText(words[k].toUpperCase(), x, y); x += wd[k] + gap; });
  ctx.restore();
}

const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{ const g = grain.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hsh(i) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
const bloomC = document.createElement('canvas'); bloomC.width = 216; bloomC.height = 384; const bctx = bloomC.getContext('2d');
const blot = document.createElement('canvas'); blot.width = 54; blot.height = 96; { const g = blot.getContext('2d'), id = g.createImageData(54, 96); for (let i = 0; i < 54 * 96; i++) { const v = 150 + hsh(i * 0.77) * 105; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
function post(t, fr) {
  bctx.clearRect(0, 0, 216, 384); bctx.drawImage(cv, 0, 0, 216, 384); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.3; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const gr = ctx.createLinearGradient(0, 0, 0, H); const GR = { dusk: ['rgba(90,70,130,0.4)', 'rgba(60,60,90,0.08)', 'rgba(255,140,80,0.4)'], night: ['rgba(60,90,160,0.42)', 'rgba(50,60,90,0.1)', 'rgba(230,140,70,0.3)'], fog: ['rgba(130,150,170,0.3)', 'rgba(120,130,140,0.12)', 'rgba(190,170,150,0.25)'], spring: ['rgba(120,170,230,0.25)', 'rgba(255,255,230,0.04)', 'rgba(255,200,120,0.4)'], sepia: ['rgba(120,80,40,0.35)', 'rgba(90,70,50,0.1)', 'rgba(200,120,60,0.35)'] }[ST.grade || 'night']; gr.addColorStop(0, GR[0]); gr.addColorStop(0.55, GR[1]); gr.addColorStop(1, GR[2]); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.16; ctx.imageSmoothingEnabled = true; ctx.drawImage(blot, 0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.11; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
  ctx.save(); for (let k = 0; k < 7; k++) { const h = hsh(fr * 7.3 + k); if (h > 0.45) continue; ctx.fillStyle = `rgba(255,250,235,${0.25 + 0.4 * hsh(fr + k)})`; ctx.beginPath(); ctx.arc(hsh(fr * 3.1 + k) * W, hsh(fr * 5.7 + k * 2) * H, 0.8 + 2.2 * hsh(k + fr), 0, 7); ctx.fill(); } if (hsh(fr * 1.9) > 0.9) { ctx.strokeStyle = 'rgba(255,250,235,0.18)'; ctx.lineWidth = 1.2; const x = hsh(fr) * W; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (hsh(fr + 2) - 0.5) * 30, H); ctx.stroke(); } ctx.restore();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.26, W / 2, H / 2, H * 0.74); vg.addColorStop(0, 'rgba(4,8,14,0)'); vg.addColorStop(1, 'rgba(4,8,14,0.62)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  let dip = 0;
  const fade = Math.min(sstep(0, 0.7, t), 1 - sstep(DUR - 1.0, DUR, t)); ctx.fillStyle = `rgba(4,7,12,${Math.max(1 - fade, dip)})`; ctx.fillRect(0, 0, W, H);
}


const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tctx = tmpC.getContext('2d');
window.renderFrame = fr => {
  const t = fr / 30, i = shotIndex(t), s = SH[i], D = s.dur || (i > 0 ? 0.34 : 0), u = (t - s.a) / (D || 1);
  ctx.clearRect(0, 0, W, H);
  if (i > 0 && s.dis !== false && u >= 0 && u < 1) {
    FORCE = i - 1; const te = s.a - 0.01 + (t - s.a) * 0.35; renderScene(te); drawCounters(te); tctx.clearRect(0, 0, W, H); tctx.drawImage(cv, 0, 0); FORCE = null;
    ctx.clearRect(0, 0, W, H); renderScene(t); if (!window.NOCAP) drawCounters(t); const e = u * u * (3 - 2 * u); ctx.save(); ctx.globalAlpha = 1 - e; ctx.drawImage(tmpC, 0, 0); ctx.restore();
  } else { renderScene(t); if (!window.NOCAP) drawCounters(t); }
  post(t, fr); if (!window.NOCAP) drawCaption(t);
};
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
