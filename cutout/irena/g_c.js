// THE NURSE WHO SAVED 2,500 CHILDREN — one flying camera: glide to a scene, HOLD, drift to show what is narrated, glide on.
'use strict';
const A = 'Anton, Impact, sans-serif', UIF = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const SH = [];
// camera = [targetX, targetY, targetZ, yaw, distance, height, focal]. A key flagged 'h' has ZERO velocity (the camera settles there);
// unflagged keys keep a gentle velocity so slow drifts between two 'h' keys feel continuous. travel: h -> h (eased move); hold: h -> drifting key -> h.
const G = (a, sc, kf, o) => SH.push(Object.assign({ a, sc, kf }, o || {}));
const DW = (t0, t1, p, d) => { d = d || [0, 0, 0, 0, 0, 0, 0]; return [[t0, p.slice(), 'h'], [(t0 + t1) / 2, p.map((v, i) => v + d[i] * 0.5)], [t1, p.map((v, i) => v + d[i]), 'h']]; };
G(0.0, 'street', [[0.0, [-4.5, 2.6, -4, 28, 16, 6.5, 1150]], ...DW(1.6, 3.0, [-0.6, 1.6, -2.6, 10, 11.5, 3.0, 1400], [0.5, -0.1, -0.5, -5, -1.2, -0.2, 80]), [3.9, [-0.2, 1.5, -1.8, 3, 9.6, 2.4, 1500]], ...DW(4.5, 6.3, [0, 1.6, -4.0, 0, 8.4, 2.2, 1550], [0, -0.2, -0.3, 2, -1.0, -0.1, 120]),
  ...DW(6.9, 7.1, [-0.1, 1.15, -4.6, 3, 6.6, 1.6, 1800], [0, 0, 0.1, 0, -0.1, 0, 20]), [8.4, [-0.2, 1.05, -2.6, 3, 4.8, 1.4, 2150]], ...DW(9.5, 11.0, [-0.3, 1.5, 0.7, 7, 3.5, 1.55, 2500], [0, 0.0, 0.4, 2, -0.1, 0, 120]),
  ...DW(12.3, 14.0, [0.0, 2.0, -8.4, 4, 14, 6.0, 1300], [-1.4, -0.4, 0, -14, -5.0, -2.2, 400]), ...DW(14.5, 15.6, [1.4, 1.4, -8.4, -8, 8.6, 3.6, 1750], [0.4, 0, 0, -3, -0.5, 0, 80]),
  ...DW(16.3, 17.4, [0.1, 1.5, -2.5, 14, 6.8, 2.0, 1800], [0.0, 0.05, 0, -8, -0.3, 0, 60]), ...DW(17.8, 19.3, [-6.0, 1.9, -4.7, 6, 6.5, 2.2, 1750], [0.7, 0, 0, -3, 0, 0, 40]),
  ...DW(20.0, 21.1, [-4.0, 1.05, 1.2, 5, 6.2, 1.8, 1850], [0, 0.02, 0.3, 4, -0.5, 0, 90]), ...DW(21.3, 22.5, [-3.9, 0.78, 1.8, 10, 3.8, 1.25, 2250], [0.1, 0.0, 0, 3, -0.2, 0, 60]), ...DW(22.8, 23.9, [-1.6, 0.85, 1.9, 8, 3.8, 1.3, 2250], [0.0, 0.05, 0, -3, -0.2, 0, 60]),
  ...DW(24.2, 25.4, [2.6, 0.55, 1.1, -6, 5.4, 1.2, 2000], [0.3, 0, 0, -4, -0.3, 0, 60]), ...DW(25.9, 27.2, [8.8, 0.8, -3.0, -3, 5.8, 1.5, 2000], [-0.2, 0, 0.5, -3, -0.3, 0, 60]), ...DW(27.6, 28.9, [8.0, 0.8, -1.0, -6, 5.2, 1.5, 2000], [-0.4, 0, 0.6, -4, -0.3, 0, 80])]);
G(28.9, 'apt', [[28.9, [0, 1.2, -3.6, 12, 10, 2.8, 1350]], ...DW(29.3, 30.7, [0.1, 1.45, -3.6, 4, 5.2, 1.6, 2100], [0, -0.02, 0, 2, -0.2, 0, 80]), ...DW(31.3, 32.9, [-2.6, 1.0, -1.0, -16, 5.4, 1.5, 1900], [0.5, 0, 0, 4, -0.3, 0, 60]), ...DW(33.5, 35.2, [0.2, 0.95, -2.5, 6, 4.4, 1.8, 2200], [0.1, -0.05, 0, -4, -0.4, 0, 200]),
  ...DW(35.4, 36.8, [0.4, 0.9, -2.6, 0, 3.0, 1.4, 3000], [-0.1, 0.05, 0, -3, 0, 0, 120]), ...DW(37.3, 38.8, [0.0, 1.1, -3.3, 0, 3.2, 1.5, 2900], [0.1, 0.0, 0, 3, -0.1, 0, 100])]);
G(38.9, 'garden', [[38.9, [1.0, 3.0, -3.0, 18, 16, 5.5, 1250]], ...DW(39.5, 40.7, [0.2, 0.9, -2.1, 20, 4.4, 1.4, 2200], [0.0, 0, 0, -4, -0.3, 0, 80]), ...DW(41.1, 42.3, [1.6, 3.0, -3.6, 10, 9.5, 2.6, 1600], [0, 0.3, 0, 6, 0, 0, 60]), ...DW(42.7, 43.8, [0.2, 0.7, -2.4, -14, 5.8, 2.2, 1900], [0.3, 0, 0, 6, 0, 0, 40]), ...DW(44.3, 45.7, [2.0, 2.0, -9.0, -6, 15, 3.2, 1400], [0.5, 0, 0, 3, 0, 0, 30])]);
G(45.8, 'apt', [[45.8, [0.2, 1.3, -3.2, 10, 7, 2.6, 1500]], ...DW(46.0, 47.3, [0.4, 1.2, -3.4, 6, 6, 2.2, 1700], [0, 0, 0, -3, -0.3, 0, 60]), ...DW(47.8, 49.0, [5.0, 1.2, -1.2, -8, 7.0, 2.0, 1550], [-0.7, 0.05, 0.2, -3, -1.2, -0.2, 220])]);
G(49.1, 'cell', [[49.1, [0, 1.4, -2.0, 0, 9, 2.6, 1350]], ...DW(49.6, 50.6, [0.3, 0.65, -2.0, 6, 3.8, 1.2, 2000], [0, 0.05, 0, -3, -0.2, 0, 60]), ...DW(51.0, 52.2, [1.5, 1.5, -1.8, -8, 5.5, 1.9, 1800], [-0.3, 0, 0, 3, -0.2, 0, 60]), ...DW(52.6, 54.6, [0.3, 1.25, -2.1, 2, 3.4, 1.5, 2700], [0, 0.05, 0, -2, -0.2, 0, 160]), ...DW(55.0, 56.3, [-0.8, 1.5, -1.9, 0, 6, 1.9, 1900], [0.2, 0, 0, 2, -0.2, 0, 60])]);
G(56.4, 'road', [...DW(56.4, 57.4, [0, 2.0, -7, 0, 13, 3.0, 1250], [0, -0.1, 0.5, 0, -1.0, -0.2, 80]), [58.4, [0.5, 1.3, -4.6, 3, 7, 1.7, 1700]], ...DW(59.6, 61.8, [1.3, 1.35, -2.2, -12, 5.4, 1.6, 2100], [0, 0.05, 0, 6, -1.4, 0, 400]), ...DW(62.3, 63.6, [3.2, 1.3, -2.0, 10, 7, 1.8, 1800], [0.4, 0, 0, -6, -0.4, 0, 60])]);
G(64.0, 'street', [[64.0, [-8.9, 1.7, 2.9, -8, 8, 2.4, 1500]], ...DW(64.8, 66.8, [-9.0, 1.6, 2.9, 0, 5.4, 1.7, 2000], [0, -0.1, 0.5, 2, -1.2, 0, 200])]);
G(67.6, 'apt', [...DW(67.8, 69.9, [-3.0, 0.8, -4.6, 14, 7, 2.2, 1500], [0, -0.05, 0, -4, -2.6, -0.8, 800])]);
G(70.2, 'garden', [[70.2, [0.3, 1.0, -2.2, 14, 6.5, 2.0, 1700]], ...DW(70.5, 71.8, [0.3, 0.8, -2.3, 8, 3.8, 1.4, 2300], [0, 0, 0, -3, -0.2, 0, 60]), ...DW(72.4, 74.0, [4.0, 1.1, -1.2, -8, 6.8, 1.9, 1800], [-0.4, 0, 0, 5, -1.0, 0, 120]), ...DW(74.5, 76.0, [-0.4, 1.4, -0.9, 10, 6.5, 2.0, 1800], [-0.5, 0, 0.4, -5, 0, 0, 40]),
  ...DW(76.8, 79.2, [0.6, 1.25, -1.7, 6, 6.0, 1.8, 1750], [0, 0.1, 0, -4, -1.6, -0.2, 500]), ...DW(79.8, 81.2, [0.6, 1.4, -1.7, 0, 3.2, 1.6, 2800], [0, 0.05, 0, 0, 0.3, 0, -100]), [82.4, [1.0, 2.8, -2.0, 0, 12, 5.8, 1400]]]);
SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; s.dur = s.dis === false ? 0 : 0.55; if (i === 0) s.dur = 0;
  let prev = null; s.kf.forEach(k => { if (prev !== null) k[1][3] = prev + ((k[1][3] - prev + 540) % 360) - 180; prev = k[1][3]; }); });
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
let FORCE = null;
function sceneOf(i) { return SH[i].sc; }
function splineCam(s, t) {
  const K = s.kf; t = clamp(t, K[0][0], K[K.length - 1][0]); let i = 0; while (i + 2 < K.length && t >= K[i + 1][0]) i++;
  const tan = (j, c) => { if (K[j][2] === 'h') return 0; const a = K[Math.max(0, j - 1)], b = K[Math.min(K.length - 1, j + 1)], dt = b[0] - a[0]; return dt > 0 ? (b[1][c] - a[1][c]) / dt * 0.9 : 0; };
  const a = K[i], b = K[i + 1], dt = b[0] - a[0], u = (t - a[0]) / dt, u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  return a[1].map((v, c) => h00 * v + h10 * dt * tan(i, c) + h01 * b[1][c] + h11 * dt * tan(i + 1, c));
}
function camRaw(i, t) { return splineCam(SH[i], t); }
function directCamera(t) {
  const i = FORCE === null ? shotIndex(t) : FORCE; const N = 7, R = 0.12; const acc = [0, 0, 0, 0, 0, 0, 0]; const yawRef = camRaw(i, t)[3];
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
  for (const hk of ['hR', 'hL']) if (P[hk] && !P.hands) { const h = P[hk].slice(); const inTorso = h[1] > 0.5 && h[1] < 1.32; if (inTorso && h[2] < 0.42 && !P.prop) { h[2] = P.mod ? 0.26 : 0.42; } if (inTorso && Math.abs(h[0]) < 0.27 && !P.mod) h[0] = Math.sign(h[0] || (hk === 'hR' ? 1 : -1)) * 0.27; P[hk] = h; }
  return P; }
function layered(items) { items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); }
function sceneKindAt(t) { return sceneOf(FORCE === null ? shotIndex(t) : FORCE); }
function charItem(S, t) { return { d: distTo([S.pos[0], S.pos[1] + 0.9, S.pos[2]]) - 0.1, f: () => { if (S.sit < 0.5) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.4 * S.vis); drawPuppet(puppetFor(S.kind, S, t)); } }; }

function charItem(S, t) { return { d: distTo([S.pos[0], S.pos[1] + 0.9, S.pos[2]]) - 0.1, f: () => { if (S.sit < 0.5 && !S.floor) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.4 * S.vis); drawPuppet(puppetFor(S.kind, S, t)); } }; }
function sceneKindAt(t) { return sceneOf(FORCE === null ? shotIndex(t) : FORCE); }
function worldFor(sc, t) { const ch = charsFor(sc, t).filter(S => S.vis > 0.01).map(S => charItem(S, t)); return ch.concat(extrasFor(sc, t)); }
function renderScene(t) {
  ST.t = t; ST.flick = 1; ST.lamp = 1; directCamera(t); const sc = sceneKindAt(t); const extra = worldFor(sc, t);
  if (sc === 'street') { ST.grade = 'sepia'; sceneStreet(t, { mood: 'grey', gate: fx(t, 4.0, 4.6) * (1 - fx(t, 9.4, 10.0)), bar: 1, names: t > 63, extra }); }
  else if (sc === 'apt') { ST.grade = 'room'; sceneApt(t, { mood: 'night', lamp: t > 66 ? 0.25 : 1, bare: t > 66, tableJars: t < 33 ? 1 : t < 36 ? 2 : t < 38 ? 3 : 4, slips: t < 34 ? 1 : t < 36 ? 3 : 5, extra }); }
  else if (sc === 'garden') { const day = t > 60; ST.grade = day ? 'sun' : 'night'; sceneGarden(t, { mood: day ? 'warm' : 'night', jarsIn: day ? Math.round(6 * (1 - fx(t, N.dug + 0.2, N.dug + 1.8))) : Math.round(6 * fx(t, 39.6, 44.2)), mound: !day || t < N.dug + 1.5, shovel: true, beam: 1.2 + 0.8 * Math.sin(t * 0.7), lantern: day ? 0 : 1, extra }); }
  else if (sc === 'cell') { ST.grade = 'night'; sceneCell(t, { extra }); }
  else if (sc === 'road') { ST.grade = 'dawn'; sceneRoad(t, { door: fx(t, 56.4, 57.0), extra }); }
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
  dofB.clearRect(0, 0, W, H); dofB.filter = 'blur(4px)'; dofB.drawImage(cv, 0, 0); dofB.filter = 'none'; dofB.globalCompositeOperation = 'destination-in'; { const g2 = dofB.createLinearGradient(0, 0, 0, H); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(0.16, 'rgba(0,0,0,0)'); g2.addColorStop(0.84, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); dofB.fillStyle = g2; dofB.fillRect(0, 0, W, H); } dofB.globalCompositeOperation = 'source-over'; ctx.drawImage(dofCv, 0, 0);
  dofB.clearRect(0, 0, W, H); dofB.drawImage(cv, 0, 0); ctx.save(); ctx.filter = 'url(#sharp) contrast(1.1) saturate(1.18)'; ctx.drawImage(dofCv, 0, 0); ctx.restore();
  const gs = GR[ST.grade] || GR.shop; ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, gs[0]); gr.addColorStop(0.5, gs[1]); gr.addColorStop(1, gs[2]); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  { const dk = { dusk: 0.12 }[ST.grade] || 0; if (dk) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(' + (255 - dk * 255 * 0.8 | 0) + ',' + (255 - dk * 255 * 0.9 | 0) + ',' + (255 - dk * 255 * 0.7 | 0) + ')'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  if (false) { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(176,128,72,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 0.06; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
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
