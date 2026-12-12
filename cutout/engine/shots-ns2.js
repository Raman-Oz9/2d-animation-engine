// THE NIGHT SHIFT, 2.5D: shots. Scale book is in shots-ns.js.
'use strict';
const NSB = 2200, NS_ID = f => f; // street level in the exterior world
const nsAbs = (t, T, word, abs) => t + abs - T.at(word);
const nsCamO = (x, y, z, r = 0) => ({ x, y, z, r });
// ---- exterior world ----------------------------------------------------------------------------------------------------------------
function nsExt(c, cam, t, o = {}) {
  const tw = o.tower === undefined ? { yaw: 0, heartP: 1 } : o.tower, hs = o.hosp === undefined ? { win: 0 } : o.hosp;
  d25(c, cam, 1, [
    { z: .3, lock: NSB, fn: g => nsSkyNight(g, t, NSB) },
    { z: .5, lock: NSB, fn: g => nsSkyline(g, -2500, 3800, NSB, 1, 500, 1500, '#0a0f28', .1, t) },
    { haze: { y: NSB - 60, h: 420, rgb: '70,40,90', a: .32 } },
    { z: .75, lock: NSB, fn: g => nsSkyline(g, -2500, 3800, NSB, 7, 300, 950, '#101838', .17, t) },
    { z: 1, blur: 0, fn: g => {
      nsGroundStreet(g, NSB, t);
      if (hs) nsHospital(g, 1780, NSB, { t, win: hs.win });
      if (tw) nsTower(g, 540, NSB, tw.yaw, { heartP: tw.heartP, t, stray: tw.stray });
      for (const x of [1110, 1420, 2100]) nsLamp(g, x, NSB + 80, 1.15);
      nsCar(g, 1190, NSB + 150, '#8a2a2a', .8); nsCar(g, 1900, NSB + 200, '#2a4a7a', .85);
      if (o.mid) o.mid(g);
    } },
    { z: 1.2, blur: 3, fn: g => d25Specks(g, t, { n: 30, y0: 1200, y1: 2600, x0: -400, x1: 2600, rgb: '200,210,255', a: .35, r: 6, vy: -6, vx: 14 }) },
    ...(o.fore ? [{ scr: true, a: 1, k: .7, blur: 7, fn: o.fore }] : [])
  ], o);
}
// ---- 1. hook: tower, heart lights ---------------------------------------------------------------------------------------------
function ns_tower(c, t, d, T) {
  const cam = mmCam(t, T, d, [540, 2060, .9, 0], [[.2, [540, 1500, .6, 0], 2.2], [d - .05, [540, 1400, .46, 0], d * .8]]);
  const hp = clamp(seg(t, T.at('lights') - .15, T.at('heart') + .25));
  nsExt(c, cam, t, { tower: { yaw: -.12 + t * .03, heartP: hp }, hosp: { win: 0 } }); shade(c, .06);
  chip(c, easeOut(seg(t, T.at('two') - .1, T.at('two') + .3)) * (1 - seg(t, T.at('lights') + .2, T.at('lights') + .6)), '2:00 A.M.', '#ffc060', 330, 110);
}
function ns_orbit(c, t, d, T) {
  const u = ease(seg(t, 0, d * .92)), cam = nsCamO(540 + Math.sin(u * 3) * 80, lerp(1500, 1950, u), lerp(.55, 1.05, u * u));
  const cctv = g => { // security camera on its pole, right in front of the lens, red LED blinking
    line(g, [[1010, 1980], [1010, 1500]], '#14161c', 26, 1, false); cel(g, box(790, 1450, 260, 120, 22), { base: '#3a3e4a', shade: '#14161c', light: [-.5, -.8], depth: 10, lw: 6 });
    fill(g, circle(800, 1510, 50), '#0a0a10'); fill(g, circle(800, 1510, 26), '#1a2a5a'); if (Math.sin(t * 5) > 0) glow(g, 1000, 1470, 70, '255,40,40', .9); fill(g, circle(1000, 1470, 10), '#ff4040');
  };
  nsExt(c, cam, t, { tower: { yaw: lerp(-.55, .5, u), heartP: 1 }, hosp: { win: 0 }, fore: cctv }); shade(c, .06);
  nsHud(c, t, T, d, T.at('cameras')); chip(c, easeOut(seg(t, T.at('nothing') - .1, T.at('nothing') + .3)) * (1 - seg(t, d - .35, d - .05)), 'NO ONE ON CAMERA', '#ff8070', 330, 84);
}
function nsHud(c, t, T, d, t0) { // security-camera viewfinder over the scene
  const a = easeOut(seg(t, t0 - .3, t0 + .2)); if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#d8f4e8'; c.lineWidth = 6; for (const [x, y, sx, sy] of [[70, 200, 1, 1], [1010, 200, -1, 1], [70, 1700, 1, -1], [1010, 1700, -1, -1]]) { c.beginPath(); c.moveTo(x, y + sy * 90); c.lineTo(x, y); c.lineTo(x + sx * 90, y); c.stroke(); }
  c.fillStyle = '#d8f4e8'; c.font = '44px Anton'; c.textAlign = 'left'; const sec = 7 + Math.floor(t * 2); c.fillText('CAM 01  02:07:' + String(sec % 60).padStart(2, '0'), 100, 260); if (Math.sin(t * 5) > 0) { c.fillStyle = '#ff4040'; c.beginPath(); c.arc(960, 245, 14, 0, TAU); c.fill(); }
  c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); c.globalAlpha = a * .25; c.fillStyle = 'rgba(120,255,190,1)'; c.fillRect(0, 0, W, H); c.restore(); }
// ---- street arrival ----------------------------------------------------------------------------------------------------------------
function ns_arrive(c, t, d, T) {
  const G = 1500, x = lerp(560, 890, ease(seg(t, 0, d))), u = ease(seg(t, 0, d)), cam = nsCamO(lerp(780, x + 120, u), lerp(1250, 1290, u), lerp(1.3, 2.4, u));
  d25(c, cam, 1, [
    { z: .35, lock: G, fn: g => { nsSkyNight(g, t, G); nsSkyline(g, -1500, 3500, G, 11, 700, 1800, '#0a0f28', .12, t); } },
    { z: 1, blur: 0, fn: g => {
      g.fillStyle = vgrad(g, G, G + 500, [[0, '#2c3350'], [1, '#12162a']]); g.fillRect(-1500, G, 4600, 700);
      nsFacade(g, nsFace([-700, G - 2340], [2680, G - 2340], [2680, G], [-700, G]), 5, 10, (f, k) => (f < 4 && hash(f * 9 + k) > .93) ? '#5a7aa8' : null);
      fill(g, box(-700, G - 468, 3380, 468), '#121c36'); fill(g, box(1000, G - 468, 700, 468), '#ffe2a0', .9); glow(g, 1350, G - 230, 700, '255,215,140', .45);
      for (const dx of [1000, 1350, 1700]) line(g, [[dx, G - 468], [dx, G]], '#0a0e18', 12, 1, false); line(g, [[1000, G - 312], [1700, G - 312]], '#0a0e18', 10, 1, false);
      cel(g, box(1160, G - 170, 300, 170, 10), { base: '#3a3e4a', shade: '#14161c', light: [-.5, -.8], depth: 8, lw: 5 }); // reception desk 1.3 m high inside the lobby
      fill(g, box(1180, G - 400, 260, 20), '#ffffff', .0);
      nsLamp(g, 560, G, 3.6); nsLamp(g, 2100, G, 3.6); nsCar(g, -300, G + 20, '#8a2a2a', 2.5);
      puppet(g, x, G, .274, mdPose('march', t, { wph: t * 1.7 }).pose, 'nsDana', MD_LOOK, 1);
    } },
    { z: 1.2, blur: 4, fn: g => d25Specks(g, t, { n: 22, y0: 900, y1: 1600, x0: 0, x1: 1800, rgb: '255,220,160', a: .4, r: 5, vy: -8 }) }
  ]); shade(c, .08);
  chip(c, skFx(t, T, 'Dana') * (1 - seg(t, d - .3, d - .02)), 'DANA · NIGHT GUARD', '#ffc060', 330, 84);
}
// ---- security room -------------------------------------------------------------------------------------------------------------------
const NSR = 1500, NSM = [], NSR_MON = () => { const a = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) a.push({ x: 330 + k * 242, y: 700 + r * 152, w: 230, h: 140, i: r * 4 + k }); return a; };
function nsFeed(g, m, t, o = {}) {
  if (o.hotOn) { /* marker */ }
  const on = o.on === undefined ? 1 : o.on; g.save(); cel(g, box(m.x - 8, m.y - 8, m.w + 16, m.h + 16, 6), { base: '#1c2030', shade: '#080a12', light: [-.5, -.8], depth: 6, lw: 4 }); g.beginPath(); g.rect(m.x, m.y, m.w, m.h); g.clip();
  g.fillStyle = '#030605'; g.fillRect(m.x, m.y, m.w, m.h);
  if (on > .02) {
    g.globalAlpha = on; g.fillStyle = vgrad(g, m.y, m.y + m.h, [[0, '#0a2a22'], [1, '#04120e']]); g.fillRect(m.x, m.y, m.w, m.h);
    const cx = m.x + m.w / 2, vy = m.y + m.h * .42; // empty corridor in perspective
    fill(g, poly([[m.x, m.y + m.h], [cx - 22, vy + 8], [cx + 22, vy + 8], [m.x + m.w, m.y + m.h]]), '#14503e'); fill(g, poly([[m.x, m.y], [cx - 22, vy - 10], [cx - 22, vy + 8], [m.x, m.y + m.h]]), '#0c3a2e'); fill(g, poly([[m.x + m.w, m.y], [cx + 22, vy - 10], [cx + 22, vy + 8], [m.x + m.w, m.y + m.h]]), '#0c3a2e');
    for (const q of [.1, .4, .7]) fill(g, box(cx - lerp(16, 60, 1 - q), lerp(vy - 8, m.y + 6, 1 - q), lerp(32, 120, 1 - q), 6), '#b8f0d8', .8);
    fill(g, box(cx - 8, vy - 4, 16, 12), '#052018');
    if (o.lock) { fill(g, box(m.x + m.w - 52, m.y + m.h - 40, 30, 22, 4), '#ffd27a'); g.strokeStyle = '#ffd27a'; g.lineWidth = 4; g.beginPath(); g.arc(m.x + m.w - 37, m.y + m.h - 40, 9, Math.PI, 0); g.stroke(); }
    if (o.hot) { g.fillStyle = 'rgba(255,205,110,.55)'; g.fillRect(m.x, m.y, m.w, m.h); }
    g.fillStyle = 'rgba(0,0,0,.18)'; for (let y = m.y; y < m.y + m.h; y += 4) g.fillRect(m.x, y, m.w, 1.5);
    g.fillStyle = '#b8f0d8'; g.font = '16px Anton'; g.fillText('CAM ' + String(m.i + 1).padStart(2, '0') + ' · FL ' + (m.i + 3), m.x + 8, m.y + 20); if (Math.sin(t * 3) > 0) fill(g, circle(m.x + m.w - 14, m.y + 14, 5), '#ff4040');
    g.globalAlpha = 1;
  }
  g.restore(); if (on > .02) glow(g, m.x + m.w / 2, m.y + m.h / 2, 190, '90,255,190', .1 * on);
}
function nsRoom(c, t, o = {}) {
  const wall = vgrad(c, 300, 1500, [[0, '#18233c'], [1, '#0c1424']]); c.fillStyle = wall; c.fillRect(-600, 300, 2600, 1200);
  fill(c, box(-600, -400, 2600, 1018), '#06080f'); fill(c, box(-600, 600, 2600, 22), '#1c2438');
  for (const x of [200, 700, 1200]) { fill(c, box(x - 90, 590, 180, 14), '#e8f0ff', o.dim ? .35 : .9); }
  c.fillStyle = vgrad(c, NSR, 2300, [[0, '#101830'], [1, '#04060c']]); c.fillRect(-600, NSR, 2600, 900); fill(c, box(-600, NSR - 8, 2600, 12), '#060810');
  const mons = NSR_MON(); mons.forEach(m => nsFeed(c, m, t, { on: o.mon ? o.mon(m.i) : 1, lock: o.lock && m.i === 5, hot: o.hot === m.i }));
  fill(c, box(300, 670, 1000, 10), '#0a0e18');
  // desk 0.75 m high = 220 px, 1.5 m long
  cel(c, box(400, NSR - 220, 560, 20, 4), { base: '#4a3a2c', shade: '#1c140c', light: [-.5, -.8], depth: 8, lw: 5 }); fill(c, box(420, NSR - 200, 520, 200), '#2a2018'); line(c, [[690, NSR - 200], [690, NSR]], '#0e0a06', 6, 1, false);
  cel(c, box(520, NSR - 244, 180, 24, 4), { base: '#2a2e3a', shade: '#0e1018', light: [-.5, -.8], depth: 5, lw: 4 }); // keyboard
  cel(c, box(740, NSR - 232, 130, 14), { base: '#e8e2cc', shade: '#9a9478', light: [-.5, -.8], depth: 4, lw: 3 }); for (let k = 0; k < 4; k++) line(c, [[752, NSR - 228 + k * 3], [858, NSR - 228 + k * 3]], '#6a6450', 1.5, 1, false); // logbook
  cel(c, box(300, NSR - 110, 70, 18, 4), { base: '#2a2e3a', shade: '#0e1018', light: [-.5, -.8], depth: 5, lw: 3 }); // chair seat
  cel(c, box(210, NSR - 300, 24, 200, 8), { base: '#2a2e3a', shade: '#0e1018', light: [-.5, -.8], depth: 5, lw: 3 }); line(c, [[300, NSR - 92], [260, NSR]], '#14161c', 8, 1, false);
}
function ns_control(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(440, 560, u), lerp(1150, 1090, u), lerp(1.0, 1.4, u));
  const tl = T.at('something') - .1, tc = T.at('something') + .5, ty = sbP('sit', t, { ph: 0 }).pose;
  d25(c, cam, 1, [
    { z: 1, blur: 0, fn: g => { nsRoom(g, t, {}); const a = ease(seg(t, tl - .3, tl)) * (1 - ease(seg(t, tl + .5, tl + .85))), b = ease(seg(t, tc - .3, tc)); const type = Math.sin(t * 14) * 10 * (1 - a);
      const pose = pxReach(t, 250, NSR + 6, .62, 1, a > .01 ? [800, NSR - 230] : (b > .01 ? [780, 1010] : [600 + type, NSR - 246]), { mode: 'sit', a: Math.max(a, b, .9) });
      puppet(g, 250, NSR + 6, .62, pose, 'nsDana', MD_LOOK, 1); } },
    { z: 1.25, blur: 3, fn: g => d25Specks(g, t, { n: 16, y0: 400, y1: 1500, x0: 0, x1: 1400, rgb: '160,255,210', a: .25, r: 4, vy: -5 }) }
  ]); shade(c, .1);
  chip(c, easeOut(seg(t, tl - .1, tl + .2)) * (1 - seg(t, tc - .1, tc + .15)), 'SOMETHING IS OFF', '#8affc8', 330, 84);
  chip(c, easeOut(seg(t, tc + .05, tc + .3)) * (1 - seg(t, d - .3, d - .02)), 'WATCHING EVERY FLOOR', '#8affc8', 330, 84);
}
function ns_empty(c, t, d, T) {
  const te = T.at('ninth') - .2, tk = d + 5;
  const u = ease(seg(t, 0, te + .3)), u2 = ease(seg(t, te + .3, tk - .3)), cam = nsCamO(lerp(lerp(500, 800, u), 930, u2), lerp(lerp(1100, 880, u), 930, u2), lerp(lerp(1.0, 1.8, u), 2.3, u2));
  d25(c, cam, 1, [{ z: 1, blur: 0, fn: g => { nsRoom(g, t, { hot: t > te ? 5 : -1, mon: i => 1 }); puppet(g, 250, NSR + 6, .62, pxReach(t, 250, NSR + 6, .62, 1, [600, NSR - 246], { mode: 'sit', a: .9 }), 'nsDana', MD_LOOK, 1); } }]); shade(c, .12);
  chip(c, easeOut(seg(t, te - .1, te + .2)) * (1 - seg(t, tk - .5, tk - .2)), 'LIGHTS START AT FLOOR 9', '#ffd27a', 330, 84);
  
}
function nsGreenBG(c, t, k = 1) { c.fillStyle = vgrad(c, 0, 1920, [[0, '#04100c'], [1, '#02060a']]); c.fillRect(0, 0, W, H); const ms = NSR_MON(); c.save(); c.translate(540, 780); c.scale(2.4 * k, 2.4 * k); c.translate(-800, -870); c.filter = 'blur(6px)'; ms.forEach(m => nsFeed(c, m, t, {})); c.restore(); c.save(); c.filter = 'none'; fill(c, box(0, 0, W, H), '#021008', .5); c.restore(); }
function nsElevator(c, t) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#1a2030'], [1, '#080a12']]); c.fillRect(0, 0, W, H);
  for (const [x, w] of [[100, 440], [540, 440]]) { c.fillStyle = vgrad(c, 300, 1700, [[0, '#8a93a6'], [.5, '#5a6376'], [1, '#2a3040']]); c.fillRect(x, 330, w - 6, 1370); for (let k = 0; k < 8; k++) fill(c, box(x + 20 + k * 50, 330, 8, 1370), '#ffffff', .05); }
  fill(c, box(536, 330, 8, 1370), '#06080e'); fill(c, box(300, 160, 480, 130, 14), '#06080e'); c.fillStyle = Math.sin(t * 3) > -.2 ? '#ff4a3a' : '#7a2a24'; c.font = '110px Anton'; c.textAlign = 'center'; c.fillText('1', 540, 262); glow(c, 540, 225, 220, '255,60,40', .3);
  cel(c, box(840, 760, 90, 190, 14), { base: '#c8ccd8', shade: '#6a6e80', light: [-.5, -.8], depth: 6, lw: 4 }); fill(c, circle(885, 830, 20), '#ffd27a'); glow(c, 885, 830, 120, '255,200,110', .5); fill(c, poly([[885, 890], [868, 910], [902, 910]]), '#2a2e3a');
}
function ns_face(c, t, d, T) {
  const k = lerp(1, 1.12, ease(seg(t, 0, d))); c.save(); c.filter = 'blur(5px)'; nsElevator(c, t); c.restore(); chip(c, easeOut(seg(t, T.at('moved') - .4, T.at('moved') - .1)) * (1 - seg(t, d - .2, d)), 'ELEVATOR · NEVER MOVED', '#ff8070', 330, 84);
  sbCU(c, t, { x: 520, y: 900, s: lerp(3.5, 4.0, ease(seg(t, 0, d))), mode: 'arms', outfit: 'nsDana', face: 1, tilt: Math.sin(t * .8) * .03, po: { ph: 0 } });
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(540, 230, 20, 540, 230, 1100); g.addColorStop(0, 'rgba(255,80,60,.22)'); g.addColorStop(1, 'rgba(255,80,60,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); shade(c, .15);
}
// ---- stairwell ----------------------------------------------------------------------------------------------------------------------
const NSS_Y = k => 1700 - 368 * k;
const NSS_KF = [[16.7, -40, 1700, 'F', 1], [17.55, 250, 1700, 'F', 1], [19.85, 820, 1332, 'F', 1], [20.15, 940, 1332, 'F', 1], [20.45, 940, 1332, 'F', -1], [20.75, 820, 1332, 'B', -1], [22.7, 250, 964, 'B', -1], [23.0, 130, 964, 'B', -1], [23.3, 130, 964, 'F', 1], [23.6, 250, 964, 'F', 1], [25.3, 820, 596, 'F', 1], [25.55, 940, 596, 'F', 1], [25.75, 940, 596, 'F', -1], [25.95, 820, 596, 'B', -1], [26.85, 400, 325, 'B', -1]];
function nsStairDana(ta) {
  const K = NSS_KF; if (ta <= K[0][0]) return { x: K[0][1], y: K[0][2], L: K[0][3], face: K[0][4], mv: 0 };
  for (let i = 0; i < K.length - 1; i++) if (ta <= K[i + 1][0]) { const a = K[i], b = K[i + 1], u = (ta - a[0]) / (b[0] - a[0]), mv = Math.hypot(b[1] - a[1], b[2] - a[2]) > 1 && !(a[1] === b[1] && a[2] === b[2]); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), L: u < .5 ? a[3] : b[3], face: Math.abs(b[1] - a[1]) > 1 ? Math.sign(b[1] - a[1]) : a[4], mv: mv ? 1 : 0 }; }
  const e = K[K.length - 1]; return { x: e[1], y: e[2], L: e[3], face: e[4], mv: 0 };
}
function nsStairArt(g, t, lampFn, back) {
  const rise = 368, n = 9, dx = 570 / n, dy = rise / n;
  if (back) {
    g.fillStyle = vgrad(g, -300, 2000, [[0, '#1e2638'], [1, '#2c3548']]); g.fillRect(-800, -600, 3000, 2900);
    for (let x = -700; x < 2000; x += 260) line(g, [[x, -600], [x, 2300]], '#12182a', 5, .6, false);
    for (let k = 0; k <= 5; k++) { const y = NSS_Y(k); g.save(); g.fillStyle = '#6a7a98'; g.font = '120px Anton'; g.textAlign = 'center'; g.globalAlpha = .55; g.fillText(String(k + 1), k % 2 ? 960 : 130, y - 240); g.restore(); }
  }
  for (let k = 0; k < 5; k++) {
    const isB = k % 2 === 1; if (!!back !== isB) continue;
    const y0 = NSS_Y(k), pts = [[isB ? 820 : 250, y0 + 36]];
    for (let i = 0; i < n; i++) { const xa = isB ? 820 - i * dx : 250 + i * dx, xb = isB ? 820 - (i + 1) * dx : 250 + (i + 1) * dx; pts.push([xa, y0 - i * dy], [xa, y0 - (i + 1) * dy], [xb, y0 - (i + 1) * dy]); pts.pop(); pts.push([xb, y0 - (i + 1) * dy]); }
    const x1 = isB ? 250 : 820; pts.push([x1, y0 - rise + 40], [isB ? 820 : 250, y0 + 40]);
    cel(g, poly(pts), { base: isB ? '#3a4458' : '#566078', shade: isB ? '#141a28' : '#1e2434', light: [-.5, -.8], depth: 10, lw: 5 });
    line(g, [[isB ? 820 : 250, y0 - 270], [x1, y0 - rise - 270]], '#0a0e18', 7, 1, false); for (let i = 0; i <= n; i += 3) { const xx = isB ? 820 - i * dx : 250 + i * dx; line(g, [[xx, y0 - i * dy - 270], [xx, y0 - i * dy]], '#0a0e18', 6, 1, false); }
  }
  for (let k = 0; k < 6; k++) { // landings
    if ((k % 2 === 1) !== !!back && k > 0 && false) continue; const y = NSS_Y(k), right = k % 2 === 1, x0 = right ? 820 : -300, w = right ? 480 : 550; if (!!back !== right && k > 0) { /* landing slab on the near plane */ }
    if (!back) { cel(g, box(x0, y, w, 38, 3), { base: '#6a7490', shade: '#222a3c', light: [-.5, -.8], depth: 8, lw: 5 }); }
  }
  if (back) for (let k = 1; k < 5; k++) { const lit = lampFn(k), cx = k % 2 ? 960 : 130, y = NSS_Y(k) - 430; cel(g, box(cx - 50, y, 100, 16, 5), { base: lit > .5 ? '#fff2c0' : '#3a3e4a', shade: '#14161c', light: [-.5, -.8], depth: 3, lw: 3 }); if (lit > .02) { glow(g, cx, y + 20, 520, '255,225,150', .5 * lit); fill(g, poly([[cx - 40, y + 16], [cx + 40, y + 16], [cx + 260, y + 430], [cx - 260, y + 430]]), 'rgba(255,230,160,.09)'); } }
}
function nsStairScene(c, t, ta, cam, o = {}) {
  const lamp = k => { const dk = k === 1 ? 19.5 : k === 2 ? 21.9 : k === 3 ? 23.9 : k === 4 ? 26.2 : 99; return 1 - ease(seg(ta, dk, dk + .18)); };
  const D = nsStairDana(ta), sc = .48, run = o.run, beam = (g, sk) => { if (!o.beam) return; const hx = D.x + D.face * 40 * sk, hy = D.y - 300 * sk, L = 620 * D.face, fl = .85 + .15 * Math.sin(t * 31); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(hx, hy, hx + L, hy); gr.addColorStop(0, `rgba(255,240,190,${.5 * fl})`); gr.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + L, hy - 150); g.lineTo(hx + L, hy + 170); g.closePath(); g.fill(); g.restore(); glow(g, hx, hy, 60, '255,240,190', .8); };
  const pz = () => run ? mdPose('march', t, { wph: t * 2.8 }).pose : (D.mv ? mdPose('march', t, { wph: t * 1.5 }).pose : mdPose('watch', t, { ph: 1 }).pose);
  const drawD = L => { if (D.L !== L) return; c.save(); const pose = D.mv ? mdPose('march', t, { wph: t * 1.5 }).pose : mdPose('watch', t, { ph: 1 }).pose; if (L === 'B') c.globalAlpha = 1; puppet(c, D.x, D.y, sc * (L === 'B' ? .93 : 1), pose, 'nsDana', MD_LOOK, D.face); c.restore(); };
  d25(c, cam, 1, [
    { z: .86, blur: 1.5, fn: g => { nsStairArt(g, t, lamp, true); if (o.rosa) o.rosa(g); const sv = c; /* back-plane actors */ g.save(); if (D.L === 'B') { puppet(g, D.x, D.y, sc * .93, pz(), 'nsDana', MD_LOOK, D.face); beam(g, .93); } g.restore(); } },
    { z: 1, blur: 0, fn: g => { nsStairArt(g, t, lamp, false); if (D.L === 'F') { puppet(g, D.x, D.y, sc, pz(), 'nsDana', MD_LOOK, D.face); beam(g, 1); } } },
    { z: 1.25, blur: 3, fn: g => d25Specks(g, t, { n: 20, y0: -200, y1: 2000, x0: -200, x1: 1300, rgb: '255,235,190', a: .3, r: 4, vy: -7 }) }
  ]);
  return D;
}
function ns_stairs(c, t, d, T) {
  const ta = nsAbs(t, T, 'stairs', 18.74), D = nsStairDana(ta);
  const cam = nsCamO(lerp(540, D.x, .55), D.y - 180, lerp(1.05, 1.3, ease(seg(t, 0, d))), -.02 * (D.face));
  nsStairScene(c, t, ta, cam, { beam: true }); shade(c, .16);
  chip(c, easeOut(seg(t, T.at('So') + .05, T.at('So') + .3)) * (1 - seg(t, T.at('stairs') + .3, T.at('stairs') + .6)), '1:58 A.M.', '#ffc060', 330, 100);
}
function ns_dark(c, t, d, T) {
  const ta = nsAbs(t, T, 'dark', 22.06), D = nsStairDana(ta);
  const cam = nsCamO(lerp(540, D.x, .5), D.y - 260 - 80 * seg(t, 0, d), lerp(1.2, .95, ease(seg(t, 0, d))), 0);
  nsStairScene(c, t, ta, cam, { beam: true }); shade(c, .12 + .2 * seg(t, T.at('dark') - .3, T.at('dark') + .3));
  chip(c, easeOut(seg(t, T.at('dark') - .05, T.at('dark') + .25)) * (1 - seg(t, d - .35, d - .02)), 'LIGHTS · JUST OFF', '#ffa860', 330, 84);
}
function ns_ahead(c, t, d, T) {
  const ta = nsAbs(t, T, 'ahead', 24.46), tr = T.at('ahead'), D = nsStairDana(ta);
  const cam = nsCamO(lerp(540, 720, ease(seg(t, 0, d))), lerp(D.y - 200, NSS_Y(3) - 220, ease(seg(t, 0, d * .9))), lerp(1.1, 1.25, seg(t, 0, d)), 0);
  const rosa = g => { const u = seg(t, T.at('Someone') - .1, tr + .3), x = lerp(850, 1100, u), a = .9 * (1 - ease(seg(t, tr, tr + .5))); g.save(); g.globalAlpha = a; g.filter = 'brightness(0.1)'; puppet(g, x, NSS_Y(3), .48, mdPose('march', t, { wph: t * 1.4 }).pose, 'nsRosa', MD_LOOK, 1); g.restore(); };
  nsStairScene(c, t, ta, cam, { rosa, beam: true }); shade(c, .3);
  chip(c, easeOut(seg(t, T.at('Someone') - .05, T.at('Someone') + .25)) * (1 - seg(t, d - .3, d - .02)), 'ONE FLOOR AHEAD', '#ffa860', 330, 84);
}
// ---- top floor ----------------------------------------------------------------------------------------------------------------------
function nsCityFar(g, t, hosp) { nsSkyNight(g, t, 2100); nsSkyline(g, -2500, 4000, 2100, 21, 400, 1300, '#0a0f28', .12, t); }
function nsTopRoom(g, t, o = {}) {
  g.fillStyle = '#0c1424'; g.fillRect(-900, 300, 1540, 1200); fill(g, box(-900, -400, 4200, 1018), '#06080f'); fill(g, box(-900, 600, 4200, 22), '#1c2438');
  for (const x of [100, 420, 760, 1100, 1440]) fill(g, box(x - 80, 590, 160, 14), '#e8f0ff', (o.lights === undefined ? 1 : o.lights) * .9);
  g.fillStyle = vgrad(g, NSR, 2300, [[0, '#101830'], [1, '#04060c']]); g.fillRect(-900, NSR, 4200, 900); fill(g, box(-900, NSR - 8, 4200, 12), '#060810');
  for (let k = 0; k < 6; k++) fill(g, box(760 + k * 240, 622, 14, NSR - 622), '#0a0e18'); fill(g, box(640, 622, 22, NSR - 622), '#0a0e18');
  fill(g, box(640, 1100, 2000, 6), 'rgba(160,190,255,.12)');
  fill(g, poly([[900, NSR], [1500, NSR], [1800, 1920], [600, 1920]]), 'rgba(255,200,130,.05)');
  cel(g, box(-120, 300, 140, NSR - 300, 4), { base: '#1a2440', shade: '#080c18', light: [-.5, -.8], depth: 6, lw: 4 }); fill(g, box(-40, 1200 - 0, 14, 80), '#8a8e9a'); // door on the left
}
function nsCleanCart(g, x) { cel(g, box(x, NSR - 250, 240, 160, 8), { base: '#2a6a88', shade: '#0e2a38', light: [-.5, -.8], depth: 8, lw: 5 }); fill(g, box(x + 14, NSR - 236, 90, 70), '#0c2430'); cel(g, box(x + 130, NSR - 330, 90, 82, 6), { base: '#d0d4e0', shade: '#6a6e80', light: [-.5, -.8], depth: 6, lw: 4 }); line(g, [[x + 250, NSR - 250], [x + 340, NSR - 480]], '#6a4a2a', 10, 1, false); line(g, [[x + 335, NSR - 470], [x + 390, NSR - 520]], '#c8b88a', 18, 1, false);
  for (const w of [30, 205]) { fill(g, circle(x + w, NSR - 30, 30), '#0a0a0e'); fill(g, circle(x + w, NSR - 30, 12), '#6a6e7a'); } }
function ns_top(c, t, d, T) {
  const tr = T.at('Rosa'), u1 = ease(seg(t, 0, tr + .3)), u2 = ease(seg(t, tr + .3, d)), cam = nsCamO(lerp(lerp(420, 760, u1), 880, u2), lerp(1150, 1060, u1), lerp(1.0, 1.35, u1) + .25 * u2);
  const dx = lerp(-100, 330, ease(seg(t, 0, 2.0)));
  d25(c, cam, 1, [
    { z: .3, lock: 1500, fn: g => nsCityFar(g, t) },
    { z: .55, lock: 1500, fn: g => { nsSkyline(g, -1500, 4000, 2100, 31, 300, 900, '#101838', .17, t); } },
    { z: .8, lock: 1500, fn: g => nsHospital(g, 2100, 2200, { t, win: 0 }) },
    { z: 1, blur: 0, fn: g => { nsTopRoom(g, t); nsCleanCart(g, 560);
      puppet(g, 830, NSR, .62, pxReach(t, 830, NSR, .62, 1, [1060, 1140], { mode: 'watch', a: .0 }), 'nsRosa', MD_LOOK, 1);
      puppet(g, dx, NSR, .62, t < 2.1 ? mdPose('march', t, { wph: t * 1.5 }).pose : mdPose('watch', t, { ph: 3 }).pose, 'nsDana', MD_LOOK, 1); } },
    { z: 1.25, blur: 3, fn: g => d25Specks(g, t, { n: 18, y0: 600, y1: 1500, x0: 0, x1: 1400, rgb: '255,235,200', a: .3, r: 4 }) }
  ]); shade(c, .12);
  chip(c, easeOut(seg(t, tr - .15, tr + .2)) * (1 - seg(t, d - .35, d - .02)), 'ROSA · NIGHT CLEANER', '#ffc060', 330, 84);
  chip(c, easeOut(seg(t, T.at('cart') - .2, T.at('cart') + .1)) * (1 - seg(t, T.at('cart') + .6, T.at('cart') + .9)), 'A CLEANING CART', '#ffc060', 330, 84);
}
function ns_gaze(c, t, d, T) {
  const u = ease(seg(t, .3, d - .15)), cam = nsCamO(lerp(700, 1790, u), lerp(1500, 1700, u), lerp(.8, 2.35, u * u * .6 + u * .4));
  const win = clamp(seg(t, T.at('hospital') - .6, T.at('hospital') + .4));
  nsExt(c, cam, t, { tower: null, hosp: { win }, fore: g => { // the tower's own glass frame and Rosa seen from behind, big and soft in the foreground
    fill(g, box(-60, 0, 150, 1920), '#05070d'); fill(g, box(0, 0, 1080, 90), '#05070d'); g.save(); g.filter = 'brightness(0.08)'; puppet(g, 260, 1960, 1.0, mdPose('watch', t, { ph: 3 }).pose, 'nsRosa', MD_LOOK, 1); g.restore(); } }); shade(c, .06);
  chip(c, easeOut(seg(t, T.at('hospital') - .25, T.at('hospital') + .1)) * (1 - seg(t, d - .4, d - .05)), "CHILDREN'S HOSPITAL", '#ff8a80', 330, 84);
}
// ---- hospital room --------------------------------------------------------------------------------------------------------------------
function nsBoyRoom(g, t, o = {}) {
  g.fillStyle = vgrad(g, 300, 1500, [[0, '#2a3a50'], [1, '#18222e']]); g.fillRect(-600, 300, 2800, 1200); fill(g, box(-600, -400, 2800, 700), '#0a0e18');
  g.fillStyle = vgrad(g, NSR, 2300, [[0, '#2a3040'], [1, '#080a10']]); g.fillRect(-600, NSR, 2800, 900); fill(g, box(-600, NSR - 8, 2800, 12), '#0a0e18');
  // window onto the night: the tower, heart, far away
  const wx = 760, wy = 480, ww = 620, wh = 760; g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip(); nsSkyNight(g, t, wy + wh + 100); fill(g, box(wx, wy + wh - 120, ww, 140), '#0a0f28'); nsSkyline(g, wx - 40, wx + ww + 40, wy + wh, 41, 80, 220, '#0c1230', .12, t);
  g.save(); g.translate(wx + 360, wy + wh + 6); g.scale(.22, .22); nsTower(g, 0, 0, .0, { heartP: o.heartP === undefined ? 1 : o.heartP, t, stray: o.stray }); g.restore(); g.restore();
  g.strokeStyle = '#0a0e18'; g.lineWidth = 22; g.strokeRect(wx, wy, ww, wh); line(g, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], '#0a0e18', 12, 1, false);
  glow(g, wx + ww / 2, wy + wh / 2, 520, '120,150,255', .08);
  // bed, IV stand, monitor
  cel(g, box(190, NSR - 330, 40, 330, 4), { base: '#b8bcc8', shade: '#6a6e7c', light: [-.5, -.8], depth: 6, lw: 4 }); cel(g, box(190, NSR - 150, 760, 40, 8), { base: '#d6dae4', shade: '#7a7e8c', light: [-.5, -.8], depth: 6, lw: 5 });
  for (const x of [210, 900]) fill(g, box(x, NSR - 110, 14, 110), '#6a6e7c'); cel(g, box(190, NSR - 190, 760, 56, 18), { base: '#eef0f6', shade: '#aab0c0', light: [-.5, -.8], depth: 6, lw: 4 });
  line(g, [[60, NSR], [60, 760]], '#8a8e9a', 8, 1, false); line(g, [[20, 760], [100, 760]], '#8a8e9a', 8, 1, false); cel(g, box(34, 780, 52, 90, 14), { base: '#cfe8ff', shade: '#7aa0c0', light: [-.5, -.8], depth: 4, lw: 3 }); line(g, [[60, 870], [60, 1000], [190, NSR - 180]], '#cfe8ff', 3, .8, false);
  cel(g, box(300, 640, 220, 150, 10), { base: '#1c2230', shade: '#080a12', light: [-.5, -.8], depth: 6, lw: 5 }); g.save(); g.beginPath(); g.rect(310, 650, 200, 130); g.clip(); fill(g, box(310, 650, 200, 130), '#031008'); const bx = (t * 90) % 200; g.strokeStyle = '#6aff9a'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 200; i += 4) { const x = (i - bx + 200) % 200, ph = x / 200, y = 715 - (Math.abs(ph - .5) < .03 ? -42 : (Math.abs(ph - .56) < .02 ? 36 : 0)); i ? g.lineTo(310 + i, y) : g.moveTo(310, y); } g.stroke(); g.restore();
}
function ns_boy(c, t, d, T) {
  const tc = T.at('counted'), tl = T.at('lights');
  const u = ease(seg(t, 0, T.at('son'))), u2 = ease(seg(t, T.at('son'), tc)), cam = nsCamO(lerp(lerp(620, 560, u), 700, u2), lerp(1080, 1120, u), lerp(1.0, 1.5, u) + .25 * u2);
  const n = clamp(Math.floor((t - tc) / .42) + 1, 0, 7), hp = n / 8 * .85;
  d25(c, cam, 1, [{ z: 1, blur: 0, fn: g => { nsBoyRoom(g, t, { heartP: Math.min(1, hp), stray: 1 });
    const bp = sbP('sit', t, { ph: 0 }).pose, tx = 1060, ty = 760 + (n % 4) * 90, pose = pxReach(t, 480, NSR - 150, .55, 1, [tx, ty], { mode: 'sit', a: t > tc - .2 ? 1 : 0 });
    puppet(g, 480, NSR - 138, .55, Object.assign({}, pose, { hip: [0, -250], lean: .08 }), 'nsBoy', MD_LOOK, 1);
    cel(g, box(400, NSR - 220, 560, 84, 26), { base: '#f2f4fa', shade: '#b8bece', light: [-.5, -.8], depth: 8, lw: 5 }); } },
    { z: 1.25, blur: 3, fn: g => d25Specks(g, t, { n: 14, y0: 600, y1: 1500, x0: 0, x1: 1400, rgb: '200,220,255', a: .25, r: 4 }) }
  ]); shade(c, .1);
  chip(c, easeOut(seg(t, tc, tc + .2)) * (1 - seg(t, d - .3, d - .02)), n > 0 ? Array.from({ length: n }, (_, i) => i + 1).join(' · ') : '', '#ffd27a', 330, 84);
}
function ns_switch(c, t, d, T) {
  const cam = mmCam(t, T, d, [560, 1090, 1.2, 0], [[.3, [470, 1060, 1.65, 0], d * .8]]), px = 560, hold = .3;
  const k = clamp(Math.floor((t - .25) / hold), -1, 7), kt = (t - .25) - k * hold, ty = 1290 - Math.max(0, k) * 46;
  d25(c, cam, 1, [{ z: 1, blur: 0, fn: g => { nsTopRoom(g, t, { lights: .4 + .6 * clamp(k / 7) });
    cel(g, box(300, 900, 150, 460, 10), { base: '#6a7080', shade: '#262a36', light: [-.5, -.8], depth: 8, lw: 6 });
    for (let i = 0; i < 8; i++) { const y = 1290 - i * 46, on = k >= i; fill(g, box(322, y - 16, 40, 28, 5), '#14161c'); fill(g, box(on ? 338 : 324, y - 12, 22, 20, 4), on ? '#ffd27a' : '#8a8e9a'); fill(g, circle(412, y - 2, 8), on ? '#ffd27a' : '#2a2e38'); if (on) glow(g, 412, y - 2, 40, '255,210,120', .7); g.fillStyle = '#d0d4e0'; g.font = '17px Anton'; g.fillText(String(9 + i), 372, y + 5); }
    puppet(g, px, NSR, .62, pxReach(t, px, NSR, .62, -1, [388, ty], { mode: 'watch', a: 1, ph: 1 }), 'nsRosa', MD_LOOK, -1); } }]); shade(c, .1);
  c.save(); c.translate(790, 430); c.beginPath(); c.roundRect(0, 0, 260, 380, 22); c.clip(); nsSkyNight(c, t, 380); fill(c, box(0, 330, 260, 60), '#0a0f28'); c.save(); c.translate(130, 396); c.scale(.108, .108); nsTower(c, 0, 0, 0, { heartP: clamp((k + 1) / 8), t }); c.restore(); c.restore(); c.save(); c.strokeStyle = '#d8e0f0'; c.lineWidth = 7; c.beginPath(); c.roundRect(790, 430, 260, 380, 22); c.stroke(); c.fillStyle = '#d8e0f0'; c.font = '28px Anton'; c.textAlign = 'center'; c.fillText("ROOM 412 · HIS VIEW", 920, 850); c.restore();
  chip(c, k >= 0 ? .95 : 0, 'FLOOR ' + (9 + clamp(k, 0, 7)), '#ffd27a', 330, 100);
}
function ns_heart(c, t, d, T) {
  const th = T.at('time'), u = ease(seg(t, 0, d)), hp = clamp(seg(t, .1, th - .2));
  const cam = nsCamO(lerp(620, 700, u), lerp(2120, 1600, u), lerp(.95, .52, u), 0), win = ease(seg(t, th - .1, th + .6));
  nsExt(c, cam, t, { tower: { yaw: lerp(-.3, .05, u), heartP: hp }, hosp: { win } }); shade(c, .05);
}
// ---- ending -----------------------------------------------------------------------------------------------------------------------------

function ns_run(c, t, d, T) {
  const ta = nsAbs(t, T, 'run', 26.04), D = nsStairDana(ta), sh = Math.sin(t * 37) * 6;
  const cam = nsCamO(lerp(540, D.x, .6) + sh, D.y - 160 + Math.cos(t * 41) * 5, lerp(1.2, 1.55, ease(seg(t, 0, d))), .16 * Math.sin(Math.min(1, t / .5) * 1.57) + Math.sin(t * 9) * .012);
  nsStairScene(c, t, ta, cam, { beam: true, run: true }); shade(c, .3);
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const y = hash(i) * H, x = ((hash(i + 4) * W - t * 2200 * (D.face || 1) * (.5 + hash(i + 8))) % W + W) % W; line(c, [[x, y], [x + 220 * (D.face || 1), y + 4]], 'rgba(255,255,255,.18)', 3, 1, false); } c.restore();
  chip(c, easeOut(seg(t, 0, .25)) * (1 - seg(t, d - .25, d - .02)), 'SHE RAN', '#ff8a70', 330, 100);
}
function ns_hollow(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(540, 560, u), lerp(1700, 2060, u), lerp(.6, 1.2, u * u));
  nsExt(c, cam, t, { tower: { yaw: .22, heartP: 0 }, hosp: { win: 0 } }); shade(c, .16 + .1 * u);
  chip(c, easeOut(seg(t, T.at('empty') - .2, T.at('empty') + .15)) * (1 - seg(t, d - .25, d - .02)), 'EMPTY', '#ff8070', 330, 110);
}
function ns_rosa(c, t, d, T) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#0a1230'], [.6, '#2a2050'], [1, '#6a3a4a']]); c.fillRect(0, 0, W, H);
  c.save(); c.filter = 'blur(14px)'; for (let i = 0; i < 40; i++) fill(c, circle(hash(i) * W, 600 + hash(i + 3) * 1000, 14 + hash(i + 5) * 38), ['#ffd27a', '#ffe8b0', '#8ab0ff'][i % 3], .5); fill(c, circle(860, 1180, 70), '#ffeab0', .95); c.restore(); glow(c, 860, 1180, 340, '255,225,160', .5);
  const u = ease(seg(t, 0, d)), sw = ease(seg(t, T.at('switch') - .6, T.at('switch')));
  sbCU(c, t, { x: lerp(560, 500, u), y: 930, s: lerp(3.5, 4.0, u), mode: 'arms', outfit: 'nsRosa', face: 1, tilt: .02 * Math.sin(t), po: { ph: 5 } });
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(900, 1100, 20, 900, 1100, 900); g.addColorStop(0, 'rgba(255,215,150,.3)'); g.addColorStop(1, 'rgba(255,215,150,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); shade(c, .12);
  chip(c, easeOut(seg(t, T.at('switch') - .3, T.at('switch') + .1)) * (1 - seg(t, d - .2, d)), 'HER HAND ON A SWITCH', '#ffc060', 330, 84);
}
function ns_cart(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cx = lerp(120, 1000, u), cam = nsCamO(lerp(520, 980, u), 1120, 1.1 + .15 * u);
  d25(c, cam, 1, [
    { z: .3, lock: 1500, fn: g => nsCityFar(g, t) }, { z: .55, lock: 1500, fn: g => nsSkyline(g, -1500, 4000, 2100, 31, 300, 900, '#101838', .17, t) }, { z: .8, lock: 1500, fn: g => nsHospital(g, 2100, 2200, { t, win: .6 }) },
    { z: 1, blur: 0, fn: g => { nsTopRoom(g, t, { lights: .5 }); nsCleanCart(g, cx + 110);
      puppet(g, cx, NSR, .62, mdPose('march', t, { wph: t * 1.5 }).pose, 'nsDana', MD_LOOK, 1);
      puppet(g, cx + 430, NSR, .62, mdPose('march', t, { wph: t * 1.5 + 1 }).pose, 'nsRosa', MD_LOOK, 1); } },
    { z: 1.25, blur: 3, fn: g => d25Specks(g, t, { n: 18, y0: 600, y1: 1500, x0: 0, x1: 1600, rgb: '255,235,200', a: .3, r: 4 }) }
  ]); shade(c, .1);
  chip(c, easeOut(seg(t, T.at('next') - .1, T.at('next') + .25)) * (1 - seg(t, d - .3, d - .02)), 'THE NEXT NIGHT', '#ffc060', 330, 84);
}
function ns_off(c, t, d, T) {
  const to = T.at('switched'), tr = d - .2;
  const u = ease(seg(t, 0, tr)), cam = nsCamO(lerp(500, 460, u), lerp(1100, 1140, u), lerp(1.1, 1.9, u));
  const off = i => 1 - ease(seg(t, to + i * .09, to + i * .09 + .15)), sw = ease(seg(t, to - .4, to - .1)) * (1 - ease(seg(t, to + .6, to + .95)));
  d25(c, cam, 1, [{ z: 1, blur: 0, fn: g => { nsRoom(g, t, { mon: i => off(i) }); const a = Math.max(sw, 0);
    puppet(g, 250, NSR + 6, .62, pxReach(t, 250, NSR + 6, .62, 1, t < tr - .3 ? [640, 890] : [800, NSR - 232], { mode: 'sit', a: Math.max(a, ease(seg(t, tr - .3, tr)) ) }), 'nsDana', MD_LOOK, 1); } },
    { z: 1.25, blur: 3, fn: g => d25Specks(g, t, { n: 14, y0: 400, y1: 1500, x0: 0, x1: 1400, rgb: '160,255,210', a: .2, r: 4 }) }]); shade(c, .1 + .3 * ease(seg(t, to + .2, to + 1.2)));
  chip(c, easeOut(seg(t, to + .15, to + .4)) * (1 - seg(t, tr - .1, tr + .1)), 'CAMERAS · OFF', '#ff8a80', 330, 84);
}
function ns_face2(c, t, d, T) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#0a1020'], [1, '#04060e']]); c.fillRect(0, 0, W, H);
  c.save(); c.translate(0, 0); glow(c, 900, 500, 600, '255,190,110', .25); fill(c, box(780, 420, 120, 220, 8), '#ffd890', .35); c.restore();
  const u = ease(seg(t, 0, d));
  sbCU(c, t, { x: 540, y: 880, s: lerp(4.1, 3.4, u), mode: 'arms', outfit: 'nsDana', face: 1, tilt: -.03 + Math.sin(t * .7) * .02, po: { ph: 2 } });
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(940, 560, 20, 940, 560, 900); g.addColorStop(0, 'rgba(255,200,130,.25)'); g.addColorStop(1, 'rgba(255,200,130,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); shade(c, .12);
  chip(c, easeOut(seg(t, T.at('wiring') - .1, T.at('wiring') + .25)) * (1 - seg(t, d - .35, d - .02)), '"A WIRING FAULT"', '#ffc060', 330, 84);
}
function ns_blink(c, t, d, T) {
  const tb = T.at('blinked'), u = ease(seg(t, 0, tb + .3)), cam = nsCamO(lerp(980, 1790, u), lerp(1800, 1730, u), lerp(.6, 2.1, u * u), 0);
  const fl = k => 1 - ease(seg(t, tb + k * .6 + .18, tb + k * .6 + .32)), win = .45 * clamp(seg(t, 0, .6)) + .9 * ((t > tb - .02 && t < tb + .2 ? 1 : 0) * 1 + (t > tb + .6 && t < tb + .8 ? 1 : 0)) * 1;
  nsExt(c, cam, t, { tower: { yaw: .1, heartP: 1 }, hosp: { win: Math.min(1.15, win) } });
  c.save(); const a = ease(seg(t, T.at('twice') - .3, T.at('twice') + .6)); c.fillStyle = vgrad(c, 1200, 1920, [[0, 'rgba(4,6,16,0)'], [.5, `rgba(4,6,16,${.85 * a})`], [1, `rgba(4,6,16,${.8 * a})`]]); c.fillRect(0, 1200, W, 720); c.restore(); endCard(c, t, d, T);
}
{
  const amb = (d, g = .1) => ['wash', 0, g, 0, d], steps = (d, v = .1, gap = .4) => { const a = []; for (let k = 0; k < d / gap; k++) a.push(['step', .1 + k * gap, v]); return a; };
  Object.assign(SHOT_LIBRARY, {
    ns_tower: { draw: ns_tower, cues: (T, d) => [amb(d), ['rise', 0, .08, 0, d], ['shimmer', T.at('lights'), .16], ['hit', T.at('lights') + .2, .12]] },
    ns_orbit: { draw: ns_orbit, cues: (T, d) => [amb(d, .09), ['whoosh', .2, .1], ['clunk', T.at('cameras'), .12]] },
    ns_arrive: { draw: ns_arrive, cues: (T, d) => [amb(d, .08), ...steps(d, .12, .38), ['clunk', d - .15, .1]] },
    ns_control: { draw: ns_control, cues: (T, d) => [amb(d, .06), ...[0, 1, 2, 3, 4, 5, 6].map(i => ['wood', .15 + i * .16, .06]), ['clunk', T.at('something'), .1]] },
    ns_empty: { draw: ns_empty, cues: (T, d) => [amb(d, .06), ['rise', 0, .05, 0, d], ['heart', 0, .05, 0, d], ['shimmer', T.at('ninth'), .14]] },
    ns_face: { draw: ns_face, cues: (T, d) => [amb(d, .06), ['heart', 0, .08, 0, d]] },
    ns_stairs: { draw: ns_stairs, cues: (T, d) => [amb(d, .07), ...steps(d, .12, .33)] },
    ns_dark: { draw: ns_dark, cues: (T, d) => [amb(d, .07), ...steps(d, .1, .33), ['hit', T.at('dark') - .3, .18], ['clunk', T.at('dark') - .3, .12]] },
    ns_ahead: { draw: ns_ahead, cues: (T, d) => [amb(d, .07), ...steps(d, .08, .33), ['clunk', T.at('ahead'), .18], ['heart', 0, .06, 0, d]] },
    ns_top: { draw: ns_top, cues: (T, d) => [amb(d, .07), ...steps(Math.min(d, 2), .1, .36), ['rise', 0, .06, 0, d]] },
    ns_gaze: { draw: ns_gaze, cues: (T, d) => [amb(d, .08), ['rise', 0, .08, 0, d]] },
    ns_boy: { draw: ns_boy, cues: (T, d) => [amb(d, .05), ...[0, 1, 2, 3].map(i => ['shimmer', .3 + i * .95, .06]), ['shimmer', T.at('counted'), .1]] },
    ns_switch: { draw: ns_switch, cues: (T, d) => [amb(d, .06), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ['clunk', .25 + i * .3, .16])] },
    ns_heart: { draw: ns_heart, cues: (T, d) => [amb(d, .08), ['rise', 0, .1, 0, d], ['shimmer', T.at('time'), .16]] },
    ns_off: { draw: ns_off, cues: (T, d) => [amb(d, .06), ['clunk', T.at('off'), .16], ['hit', T.at('off') + .45, .14]] },
    ns_run: { draw: ns_run, cues: (T, d) => [amb(d, .09), ...steps(d, .16, .2), ['whoosh', .1, .12], ['heart', 0, .1, 0, d]] },
    ns_hollow: { draw: ns_hollow, cues: (T, d) => [amb(d, .08), ['rise', 0, .06, 0, d], ['hit', T.at('empty'), .14]] },
    ns_rosa: { draw: ns_rosa, cues: (T, d) => [amb(d, .06), ['heart', 0, .08, 0, d], ['shimmer', T.at('switch'), .1]] },
    ns_cart: { draw: ns_cart, cues: (T, d) => [amb(d, .07), ...steps(d, .1, .38), ['wood', .3, .06], ['wood', .8, .06], ['wood', 1.3, .06]] },
    ns_blink: { draw: ns_blink, endCard: true, cues: (T, d) => [amb(d, .08), ['rise', 0, .06, 0, d], ['shimmer', T.at('blinked'), .16], ['shimmer', T.at('blinked') + .6, .16]] }
  });
}
