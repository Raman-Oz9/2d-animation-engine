// THE HELMET OF WATER: Alexander in the Gedrosian desert, 325 BC. 2.5D cutout.
// SCALE BOOK: 1 m = 294 px at the subject plane; people s=.62 (1.75 m = 515 px). Helmet 25 cm = 74 px. Well ring 1 m wide = 294 px.
// Marching army in the distance: s=.16 and smaller, always on the dune base lines below.
'use strict';
const AX_G = 1500; // ground line of the subject plane
Object.assign(OUTFITS, { // Macedonian dress: short wool chiton, linen cuirass with leather strips, bare legs, leather boots, no trousers
  axKing: Object.assign({}, OUTFITS.pxB, { style: 'tunic', short: true, coat: ['#e8dcc0', '#a89a74'], sash: '#c8a030', wrap: null, trim: '#7a1e4a', pter: ['#8a5a30', '#5a3818'], bare: true, hair: ['#a8763a', '#5a3a18'], skin: ['#e0b08a', '#aa7050'], scarf: ['#a81e2a', '#560c12'], beard: null, cap: null, legs: ['#e0b08a', '#aa7050'], boot: ['#6a4a28', '#2a1a0c'] }),
  axSold: Object.assign({}, OUTFITS.pxB, { style: 'tunic', short: true, coat: ['#cdbd94', '#8a7a54'], sash: '#6a4a28', wrap: null, trim: '#8a3a2a', pter: ['#8a5a30', '#5a3818'], helm: true, bare: false, cap: null, hair: ['#3a2a1c', '#1a120a'], skin: ['#c98e66', '#8a5a3c'], scarf: null, beard: null, legs: ['#c98e66', '#8a5a3c'], boot: ['#5a3c20', '#26180c'] }),
  axSold2: Object.assign({}, OUTFITS.pxB, { style: 'tunic', short: true, coat: ['#b9a67c', '#76663f'], sash: '#5a3c20', wrap: null, trim: '#2a4a8a', pter: ['#7a4e28', '#4a2e14'], helm: true, crest: '#2a4a8a', cap: null, hair: ['#2a1c12', '#120a06'], skin: ['#b87c58', '#7a4a30'], scarf: ['#8a7a58', '#4a3e28'], beard: null, legs: ['#b87c58', '#7a4a30'], boot: ['#4a3016', '#20140a'] }),
  axScout: Object.assign({}, OUTFITS.pxB, { style: 'tunic', short: true, coat: ['#d6c8a0', '#8a7c58'], sash: '#5a4a2a', wrap: null, trim: '#8a6a2a', pter: ['#7a5a30', '#4a3418'], helm: true, cap: null, hair: ['#2a1c12', '#120a06'], skin: ['#b07a58', '#74462c'], scarf: ['#d8c8a0', '#8a7a58'], beard: null, legs: ['#b07a58', '#74462c'], boot: ['#3a2c1a', '#1a1208'] })
});
const AX_SAND = ['#d9a868', '#8e5e32'];
function axSky(g, t, mode) {
  const m = { noon: [['#b8742e'], '#f0b868', '#ffe6b0'], low: ['#2a2450', '#c8603a', '#ffbe60'] }[mode] || null;
  const st = mode === 'low' ? [[0, '#2a2450'], [.5, '#c0584a'], [1, '#ffbe60']] : [[0, '#cf8a3a'], [.55, '#f2c078'], [1, '#fff0cc']];
  g.fillStyle = vgrad(g, -1800, AX_G, st); g.fillRect(-2500, -2200, 6600, AX_G + 2300);
  const sx = mode === 'low' ? 880 : 640, sy = mode === 'low' ? 1180 : -520, r = mode === 'low' ? 150 : 120;
  glow(g, sx, sy, 1100, mode === 'low' ? '255,170,90' : '255,235,190', mode === 'low' ? .6 : .75); fill(g, circle(sx, sy, r), mode === 'low' ? '#ffd890' : '#fffbe8'); glow(g, sx, sy, 380, '255,250,220', .8);
}
function axDune(g, base, amp, col, seed, x0 = -2500, x1 = 3600, step = 40) {
  const pts = []; for (let x = x0; x <= x1; x += step) { const h = Math.sin(x * .0019 + seed) * amp + Math.sin(x * .0051 + seed * 2.3) * amp * .38 + Math.sin(x * .0123 + seed) * amp * .08; pts.push([x, base - 60 - amp - h]); }
  const path = new Path2D(); path.moveTo(x0, base + 600); pts.forEach(p => path.lineTo(p[0], p[1])); path.lineTo(x1, base + 600); path.closePath();
  g.save(); g.fillStyle = vgrad(g, base - amp * 2.3, base + 80, [[0, col[0]], [1, col[1]]]); g.fill(path); g.restore();
  // lit ridge line on the sun side
  g.save(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = 'rgba(255,238,190,.35)'; g.lineWidth = 4; g.stroke(); g.restore();
}
function axGround(g, t) {
  g.fillStyle = vgrad(g, AX_G, AX_G + 700, [[0, '#cf9a5c'], [1, '#6a4020']]); g.fillRect(-2500, AX_G, 6600, 1000); fill(g, box(-2500, AX_G - 4, 6600, 8), '#8a5a30');
  for (let i = 0; i < 70; i++) { const x = -1800 + hash(i) * 4200, y = AX_G + 30 + hash(i + 3) * 520; line(g, [[x, y], [x + 120 + hash(i + 5) * 220, y + 6]], 'rgba(120,76,36,.35)', 2.5, 1, false); line(g, [[x + 4, y + 6], [x + 100 + hash(i + 5) * 200, y + 12]], 'rgba(255,230,170,.18)', 2, 1, false); }
}
function axHaze(g, t, y, a = .5) { g.save(); for (let k = 0; k < 6; k++) { const yy = y - 40 + k * 22; g.strokeStyle = `rgba(255,240,200,${a * .22})`; g.lineWidth = 10; g.beginPath(); for (let x = -200; x <= 1300; x += 40) { const yy2 = yy + Math.sin(x * .02 + t * 2.4 + k) * 5; x === -200 ? g.moveTo(x, yy2) : g.lineTo(x, yy2); } g.stroke(); } g.restore(); }
// a column of tiny marching soldiers, each with a different phase, tired
function axColumn(g, t, x0, x1, base, s, face = 1, o = {}) {
  const n = Math.max(2, Math.floor((x1 - x0) / (o.gap || 110 * s * 4))), outs = ['axSold', 'axSold2', 'axScout'];
  for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n + Math.sin(i * 2.1) * 12, y = base + Math.sin(i * 1.7) * 14 * s * 3; const pose = (o.tired || hash(i + 4) > .55) ? mdPose('tired', t, { ph: i }).pose : mdPose('march', t, { wph: t * .9 + i * .7 }).pose; puppet(g, x, y, s * (.92 + hash(i) * .16), pose, outs[i % 3], MD_LOOK, face); }
}
function axVultures(g, t, cx, cy, n = 5, sc = 1) { for (let i = 0; i < n; i++) { const a = t * .35 + i * 1.3, x = cx + Math.cos(a) * (240 + i * 60) * sc, y = cy + Math.sin(a * 1.3) * 60 * sc + i * 18, f = Math.sin(t * 2 + i) * .5; g.save(); g.translate(x, y); g.scale(sc, sc); line(g, [[-30, -10 * f - 6], [-12, -14 - 8 * f], [0, 0], [12, -14 - 8 * f], [30, -10 * f - 6]], '#1a120c', 5, 1, false); g.restore(); } }
// bronze helmet. fill 0..1 water level, tip: tilt for pouring
function axHelmet(g, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  cel(g, smooth([[-150, 0], [-150, -50, 1], [-110, -118], [0, -150], [110, -118], [150, -50, 1], [150, 0], [90, 18], [-90, 18]]), { base: '#c8963e', shade: '#6a4a14', light: [-.5, -.8], depth: 14, lw: 6 });
  line(g, [[-146, -34], [146, -34]], '#7a5418', 9, 1, false);
  cel(g, smooth([[-60, -134], [-30, -190], [40, -200], [84, -150], [50, -144], [0, -150]]), { base: '#b8322a', shade: '#601410', light: [-.5, -.8], depth: 8, lw: 4 });
  if (o.water !== undefined && o.water > .02) { const lv = o.water; g.save(); g.beginPath(); g.moveTo(-142, -28); g.lineTo(142, -28); g.lineTo(100, 8); g.lineTo(-100, 8); g.closePath(); g.clip(); g.fillStyle = '#6ab8e0'; g.fillRect(-150, -38 - lv * 80, 300, 100); g.restore(); fill(g, oval(0, -36 - lv * 24, 128, 12), '#bfe8ff', .9); }
  g.restore();
}
function axDrops(g, t, x, y0, y1, n, rate = 1.2, a = 1) { for (let i = 0; i < n; i++) { const u = ((t * rate + i / n) % 1), yy = lerp(y0, y1, u * u), xx = x + Math.sin(i * 7) * 16; if (u < .02) continue; fill(g, oval(xx, yy, 5, 9 + u * 10), '#bfe8ff', a * (1 - u * .3)); } }
function axWell(g, x, base, s = 1) {
  g.save(); g.translate(x, base); g.scale(s, s);
  cel(g, box(-170, -150, 340, 150, 10), { base: '#b09870', shade: '#5a4a30', light: [-.5, -.8], depth: 10, lw: 6 }); for (let k = 0; k < 4; k++) line(g, [[-170 + 60 + k * 70, -150], [-170 + 60 + k * 70, 0]], '#5a4a30', 3, .7, false); line(g, [[-170, -75], [170, -75]], '#5a4a30', 3, .7, false);
  fill(g, oval(0, -150, 140, 22), '#14100a'); line(g, [[-150, -150], [-150, -460]], '#4a3418', 14, 1, false); line(g, [[150, -150], [150, -460]], '#4a3418', 14, 1, false); line(g, [[-170, -460], [170, -460]], '#4a3418', 16, 1, false);
  line(g, [[0, -460], [0, -280]], '#6a5a38', 4, 1, false); cel(g, box(-30, -280, 60, 50, 6), { base: '#6a4a28', shade: '#2a1a0c', light: [-.5, -.8], depth: 4, lw: 4 });
  g.restore();
}
function axSpring(g, t, x, base, s = 1) { // a hidden trickle at the bottom of a gully
  g.save(); g.translate(x, base); g.scale(s, s);
  cel(g, smooth([[-420, -300, 1], [-300, -120], [-170, 20], [170, 20], [300, -120], [420, -300, 1], [520, -300], [520, 120], [-520, 120], [-520, -300]]), { base: '#8a5c32', shade: '#3a2210', light: [-.5, -.8], depth: 14, lw: 6 });
  fill(g, oval(0, 8, 110, 20), '#3a7aa0'); fill(g, oval(0, 4, 90, 12), '#8fd4ec', .9); for (let i = 0; i < 3; i++) { const u = (t * .7 + i / 3) % 1; g.strokeStyle = `rgba(220,245,255,${.7 * (1 - u)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 6, 20 + u * 80, 5 + u * 12, 0, 0, TAU); g.stroke(); }
  for (const dx of [-120, 150]) { line(g, [[dx, 6], [dx - 8, -40]], '#4a7a30', 4, 1, false); line(g, [[dx, 6], [dx + 12, -34]], '#5a8a38', 4, 1, false); }
  glow(g, 0, 0, 220, '150,220,255', .35); g.restore();
}
function axBones(g, x, base, s = 1) { g.save(); g.translate(x, base); g.scale(s, s); for (let k = 0; k < 5; k++) { const a = -.5 + k * .3; line(g, [[0, 0], [Math.cos(a) * 90 - 40, Math.sin(a) * -80]], '#e8dcc0', 7, 1, false); } fill(g, oval(-30, -6, 34, 24), '#efe4cc'); fill(g, circle(-40, -10, 6), '#2a1c10'); fill(g, circle(-24, -10, 6), '#2a1c10'); g.restore(); }
// the full desert at one moment, layered for parallax
function axDesert(c, cam, t, o = {}) {
  const low = o.mode === 'low';
  d25(c, cam, 1, [
    { z: .25, lock: AX_G, fn: g => axSky(g, t, o.mode) },
    { z: .45, lock: AX_G, fn: g => { axDune(g, AX_G, 130, low ? ['#6a3a3a', '#3a2030'] : ['#e0a868', '#b07a44'], 1.2); axColumn(g, t, -200, 1400, AX_G - 230, .09, 1, { gap: 40 }); } },
    { haze: { y: AX_G - 80, h: 300, rgb: low ? '255,150,100' : '255,225,170', a: .45 } },
    { z: .72, lock: AX_G, fn: g => { axDune(g, AX_G, 190, low ? ['#7a3e38', '#4a2630'] : ['#d09a5c', '#9a6a38'], 3.4); if (o.far) o.far(g); } },
    { z: 1, blur: 0, fn: g => { axGround(g, t); if (o.mid) o.mid(g); } },
    { z: 1.2, blur: 3, fn: g => d25Specks(g, t, { n: 34, y0: 900, y1: 1700, x0: -300, x1: 1500, rgb: '255,226,170', a: .45, r: 6, vy: -4, vx: 40 }) },
    ...(o.fore ? [{ scr: true, a: 1, k: .7, blur: 8, fn: o.fore }] : [])
  ], o);
  axHaze(c, t, 940 + (o.hz || 0), .6);
}
// ---- shots ----------------------------------------------------------------------------------------------------------------------
const axO = (x, k = 1) => ({ x });
function axP(mode, t, o) { return mdPose(mode, t, o || {}).pose; }
function axHold(t, ph, lift = 0) { return Object.assign({}, axP('march', t, { wph: t * 1.1 + ph }), { handF: [90, -430 - lift], handB: [70, -420 - lift] }); }
function axHeld(g, x, y, s, face, lift, o) { axHelmet(g, x + face * 100 * s, y - (430 + lift) * s, .25 * s / .62 * 1, o); }
function alx_wide(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(260, 640, u), lerp(1300, 1250, u), lerp(.78, 1.05, u));
  axDesert(c, cam, t, { mid: g => { axColumn(g, t, -400, 1500, AX_G + 30, .2, 1, { gap: 80 }); axBones(g, 880, AX_G + 80, 1.2); axBones(g, 140, AX_G + 130, .8); } }); shade(c, .04);
  chip(c, easeOut(seg(t, T.at('325') - .1, T.at('325') + .3)) * (1 - seg(t, d - .3, d - .02)), '325 B.C.', '#ffd890', 330, 120);
}
function alx_king(c, t, d, T) {
  const x = lerp(180, 640, ease(seg(t, 0, d))), cam = nsCamO(x + 150, 1180, lerp(1.15, 1.3, seg(t, 0, d)));
  axDesert(c, cam, t, { mid: g => { for (const [dx, sc, o] of [[-330, .56, 'axSold'], [-560, .5, 'axSold2'], [-780, .46, 'axScout']]) puppet(g, x + dx, AX_G + (.62 - sc) * 140, sc, axP('tired', t, { ph: dx }), o, MD_LOOK, 1); puppet(g, x, AX_G, .62, axP('march', t, { wph: t * 1.2 }), 'axKing', MD_LOOK, 1); } });
  shade(c, .04); chip(c, skFx(t, T, 'Alexander') * (1 - seg(t, d - .35, d - .02)), 'ALEXANDER THE GREAT', '#ffd890', 330, 84);
}
function alx_march(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(120, 900, u), 1230, lerp(.95, .8, u));
  axDesert(c, cam, t, { mid: g => { for (const [b, s, o] of [[AX_G - 20, .28, 0], [AX_G + 110, .36, 3], [AX_G + 260, .46, 5]]) axColumn(g, t + o, -900, 2100, b, s, 1, { gap: 90 + b * .05 }); }, fore: g => axVultures(g, t, 540, 520, 4, 1.5) });
  shade(c, .05); chip(c, easeOut(seg(t, T.at('deadliest') - .1, T.at('deadliest') + .25)) * (1 - seg(t, d - .3, d - .02)), 'THE DEADLIEST MARCH', '#ff9070', 330, 84);
}
function alx_fall(c, t, d, T) {
  const tt = T.at('dying'), cam = nsCamO(lerp(520, 600, ease(seg(t, 0, d))), 1200, lerp(1.0, 1.4, ease(seg(t, 0, d))));
  axDesert(c, cam, t, { mid: g => { axBones(g, 220, AX_G + 70, 1); puppet(g, 340, AX_G, .62, axP('tired', t, { ph: 3 }), 'axSold', MD_LOOK, 1); puppet(g, 700, AX_G + 20, .62, t < tt ? axP('tired', t, { ph: 1 }) : axP('kneel', t, { ph: 1 }), 'axSold2', MD_LOOK, 1); puppet(g, 540, AX_G + 70, .6, axP('tired', t, { ph: 6 }), 'axScout', MD_LOOK, -1); }, fore: g => axVultures(g, t, 540, 420, 5, 1.7) });
  shade(c, .08); chip(c, easeOut(seg(t, T.at('thirst') - .1, T.at('thirst') + .2)) * (1 - seg(t, d - .3, d - .02)), 'THIRST', '#ff9070', 330, 120);
}
function alx_feet(c, t, d, T) {
  const cam = nsCamO(lerp(420, 640, ease(seg(t, 0, d))), 1400, 2.3);
  axDesert(c, cam, t, { hz: 300, mid: g => { for (const [x, o, ph] of [[420, 'axSold', 0], [820, 'axSold2', 2]]) { puppet(g, x + t * 30 - 30, AX_G + 20, .62, axP('march', t, { wph: t * 1.0 + ph }), o, MD_LOOK, 1); } for (let i = 0; i < 6; i++) { const u = (t * .8 + i / 6) % 1; glow(g, 400 + i * 80 + t * 30, AX_G + 20 - u * 40, 40 + u * 40, '230,190,130', .35 * (1 - u)); } } });
  c.save(); c.globalCompositeOperation = 'lighter'; fill(c, box(0, 0, W, H), 'rgba(255,170,60,.1)'); c.restore(); shade(c, .06);
}
function alx_well(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(520, 650, u), lerp(1250, 1130, u), lerp(1.05, 1.55, u)), td = T.at('dry');
  axDesert(c, cam, t, { mid: g => { axWell(g, 700, AX_G + 10, 1); puppet(g, 400, AX_G, .62, pxReach(t, 400, AX_G, .62, 1, [700, 1160], { mode: 'watch', a: .0 }), 'axSold', MD_LOOK, 1); const bk = Math.sin(t * 2) * 6; axDrops(g, t, 700, 1280, 1520, 0); for (let i = 0; i < 6; i++) glow(g, 700 + Math.sin(t + i) * 40, 1360 - ((t * 60 + i * 30) % 160), 30, '220,180,120', .2); } });
  shade(c, .06); chip(c, easeOut(seg(t, td - .1, td + .2)) * (1 - seg(t, d - .25, d - .02)), 'WELL · DRY', '#ff9070', 330, 100);
}
function alx_stand(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(340, 760, u), 1230, 1.1);
  axDesert(c, cam, t, { mid: g => { for (const [x, o, ph, sc] of [[260, 'axSold', 0, .62], [560, 'axSold2', 2, .6], [860, 'axScout', 4, .62], [1120, 'axSold', 6, .58]]) puppet(g, x, AX_G + (.62 - sc) * 220, sc, axP(ph % 4 ? 'tired' : 'kneel', t, { ph }), o, MD_LOOK, ph % 4 ? 1 : -1); } });
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(540, 0, 50, 540, 0, 1500); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); shade(c, .05);
  chip(c, easeOut(seg(t, T.at('noon') - .1, T.at('noon') + .25)) * (1 - seg(t, d - .3, d - .02)), 'NOON · NO SHADE', '#ffd890', 330, 100);
}
function alx_kingface(c, t, d, T) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#f0c070'], [1, '#a8683a']]); c.fillRect(0, 0, W, H); glow(c, 760, 80, 900, '255,250,220', .75);
  c.save(); c.filter = 'blur(10px)'; axDune(c, 1500, 160, ['#d09a5c', '#9a6a38'], 3); c.restore(); axHaze(c, t, 1100, .8);
  const u = ease(seg(t, 0, d)); sbCU(c, t, { x: 540, y: 900, s: lerp(3.4, 4.0, u), mode: 'arms', outfit: 'axKing', face: 1, tilt: -.03, po: { ph: 1 } });
  for (let i = 0; i < 5; i++) { const q = (t * .6 + i / 5) % 1; fill(c, oval(520 + i * 36 - 70, 640 + q * 360, 5, 9 + q * 6), '#d8f0ff', .8 * (1 - q)); }
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(760, 80, 20, 760, 80, 1500); g.addColorStop(0, 'rgba(255,240,190,.42)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); shade(c, .06);
}
function alx_gully(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(560, 600, u), lerp(1180, 1420, u), lerp(1.0, 1.35, u));
  axDesert(c, cam, t, { mid: g => { axSpring(g, t, 640, AX_G + 190, 1); puppet(g, 250, AX_G, .62, axP('watch', t, { ph: 4 }), 'axScout', MD_LOOK, 1); puppet(g, 410, AX_G + 10, .62, pxReach(t, 410, AX_G + 10, .62, 1, [600, AX_G + 150], { mode: 'watch', a: ease(seg(t, .6, 1.2)) }), 'axScout', MD_LOOK, 1); } });
  shade(c, .05); chip(c, easeOut(seg(t, T.at('tiny') - .1, T.at('tiny') + .25)) * (1 - seg(t, d - .3, d - .02)), 'A TINY SPRING', '#a8e4ff', 330, 100);
}
function alx_fill(c, t, d, T) {
  const cam = nsCamO(560, 1440, lerp(1.7, 2.1, ease(seg(t, 0, d)))), lv = clamp(seg(t, .3, d - .1));
  axDesert(c, cam, t, { mid: g => { axSpring(g, t, 700, AX_G + 190, 1); puppet(g, 380, AX_G + 150, .62, pxReach(t, 380, AX_G + 150, .62, 1, [640, AX_G + 120], { mode: 'kneel', a: 1 }), 'axScout', MD_LOOK, 1); axHelmet(g, 650, AX_G + 128, .28, { water: lv }); axDrops(g, t, 650, AX_G + 90, AX_G + 120, 4, 2); } });
  shade(c, .05);
}
function alx_carry(c, t, d, T) {
  const x = lerp(-100, 900, ease(seg(t, 0, d))), cam = nsCamO(x + 100, 1230, 1.15);
  axDesert(c, cam, t, { mode: 'noon', mid: g => { for (const [dx, o, ph] of [[0, 'axScout', 0], [-300, 'axScout', 2]]) { const pose = Object.assign({}, axP('march', t, { wph: t * 2.6 + ph }), { lean: .1 }); puppet(g, x + dx, AX_G + 10, .62, dx ? pose : Object.assign({}, pose, { handF: [90, -430], handB: [70, -420] }), o, MD_LOOK, 1); if (!dx) axHelmet(g, x + 100 * .62, AX_G + 10 - 430 * .62, .25, { water: .85 }); } for (let i = 0; i < 6; i++) { const q = (t * 1.3 + i / 6) % 1; glow(g, x - 80 - q * 200, AX_G + 20, 40, '230,190,130', .3 * (1 - q)); } } });
  shade(c, .05); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { const y = hash(i) * H, xx = ((hash(i + 4) * W - t * 1800) % W + W) % W; line(c, [[xx, y], [xx - 200, y + 3]], 'rgba(255,240,210,.16)', 3, 1, false); } c.restore();
}
function alx_kneel(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(560, 600, u), lerp(1230, 1150, u), lerp(1.05, 1.4, u)), up = ease(seg(t, .3, 1.0));
  axDesert(c, cam, t, { mid: g => { puppet(g, 760, AX_G, .62, axP('watch', t, { ph: 8 }), 'axKing', MD_LOOK, -1); for (const [x, ph] of [[360, 0], [520, 2]]) puppet(g, x, AX_G + 20, .62, ph ? axP('kneel', t, { ph }) : pxReach(t, x, AX_G + 20, .62, 1, [640, lerp(AX_G - 200, 1150, up)], { mode: 'kneel', a: 1 }), 'axScout', MD_LOOK, 1); axHelmet(g, 640, lerp(AX_G - 190, 1160, up), .25, { water: .85 }); } });
  shade(c, .05); chip(c, easeOut(seg(t, T.at('knelt') - .1, T.at('knelt') + .3)) * (1 - seg(t, d - .25, d - .02)), 'THE LAST WATER', '#a8e4ff', 330, 100);
}
function alx_take(c, t, d, T) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#e8b868'], [1, '#8a5a30']]); c.fillRect(0, 0, W, H); c.save(); c.filter = 'blur(12px)'; axDune(c, 1300, 150, ['#c89050', '#8a5a30'], 2); c.restore(); axHaze(c, t, 1000, .7);
  const u = ease(seg(t, 0, d)); sbCU(c, t, { x: 540, y: lerp(640, 700, u), s: 2.8, mode: 'arms', outfit: 'axKing', face: 1, tilt: .04, po: { ph: 1 } });
  const hy = lerp(1900, 1480, ease(seg(t, 0, .8))); for (const dx of [-250, 250]) cel(c, oval(540 + dx, hy + 20, 70, 50), { base: '#e0b08a', shade: '#aa7050', light: [-.5, -.8], depth: 8, lw: 5 });
  axHelmet(c, 540, hy + 30, 1.4, { water: .85 }); glow(c, 540, hy - 120, 380, '190,235,255', .35); shade(c, .05);
  chip(c, easeOut(seg(t, T.at('helmet') - .1, T.at('helmet') + .2)) * (1 - seg(t, d - .25, d - .02)), 'ONE HELMET OF WATER', '#a8e4ff', 330, 84);
}
function alx_watch(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(540, lerp(1150, 1250, u), lerp(1.45, .8, u));
  axDesert(c, cam, t, { mid: g => { const rows = [[AX_G - 40, .38, 0], [AX_G + 90, .5, 7], [AX_G + 220, .62, 13]]; for (const [b, s, o] of rows) for (let i = 0; i < 9; i++) { const x = 540 + (i - 4) * (360 * s) + hash(i + o) * 20, face = x < 540 ? 1 : -1; if (Math.abs(x - 540) < 120 * s * 3 && b > AX_G + 100) continue; puppet(g, x, b, s, axP('watch', t, { ph: i + o }), ['axSold', 'axSold2', 'axScout'][(i + o) % 3], MD_LOOK, face); } puppet(g, 540, AX_G + 60, .62, Object.assign({}, axP('watch', t, { ph: 8 }), { handF: [90, -430], handB: [70, -420] }), 'axKing', MD_LOOK, 1); axHelmet(g, 540 + 100 * .62, AX_G + 60 - 430 * .62, .25, { water: .85 }); } });
  shade(c, .06); chip(c, easeOut(seg(t, T.at('silence') - .1, T.at('silence') + .2)) * (1 - seg(t, d - .3, d - .02)), 'SILENCE', '#ffd890', 330, 120);
}
function alx_eyes(c, t, d, T) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#e8b868'], [1, '#6a4020']]); c.fillRect(0, 0, W, H); c.save(); c.filter = 'blur(14px)'; axDune(c, 1250, 170, ['#c89050', '#7a4a28'], 5); c.restore(); axHaze(c, t, 900, .7);
  const u = ease(seg(t, 0, d)); sbCU(c, t, { x: lerp(300, 330, u), y: 700, s: 2.6, mode: 'watch', outfit: 'axSold', face: 1, po: { ph: 2 } }); sbCU(c, t, { x: lerp(780, 750, u), y: 1330, s: 2.6, mode: 'watch', outfit: 'axSold2', face: -1, po: { ph: 5 } });
  axHelmet(c, 560, 1050, .8 + .15 * u, { water: .85 }); glow(c, 560, 960, 300, '190,235,255', .4 + .2 * Math.sin(t * 4)); shade(c, .08);
  chip(c, easeOut(seg(t, T.at('hands') - .3, T.at('hands') + .1)) * (1 - seg(t, d - .15, d)), 'EVERY EYE', '#ffd890', 330, 110);
}
function alx_thank(c, t, d, T) {
  const cam = nsCamO(lerp(540, 580, ease(seg(t, 0, d))), 1170, lerp(1.25, 1.5, ease(seg(t, 0, d))));
  axDesert(c, cam, t, { mid: g => { puppet(g, 700, AX_G, .62, pxReach(t, 700, AX_G, .62, -1, [470, 1130], { mode: 'watch', a: ease(seg(t, .5, 1)) }), 'axKing', MD_LOOK, -1); puppet(g, 430, AX_G + 10, .62, axP('watch', t, { ph: 3 }), 'axScout', MD_LOOK, 1); } });
  shade(c, .05);
}
function alx_lift(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(540, lerp(1330, 1010, u), lerp(1.1, 1.25, u)), up = ease(seg(t, .2, 1.1));
  axDesert(c, cam, t, { mid: g => { const lift = lerp(0, 470, up); puppet(g, 540, AX_G, .62, Object.assign({}, axP('watch', t, { ph: 8 }), { handF: [70, -430 - lift], handB: [-10, -400], lean: -.04 * up }), 'axKing', MD_LOOK, 1); const hx = 540 + 70 * .62, hy = AX_G - (430 + lift) * .62; glow(g, hx, hy - 20, 320, '190,235,255', .5 * up); axHelmet(g, hx, hy, .25, { water: .85 }); }, fore: null });
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(560, 700, 10, 560, 700, 900); g.addColorStop(0, `rgba(255,245,210,${.35 * ease(seg(t, .2, 1))})`); g.addColorStop(1, 'rgba(255,245,210,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); shade(c, .04);
}
function alx_pour(c, t, d, T) {
  const tp = T.at('poured'), k = ease(seg(t, tp - .3, tp + .5)), tilt = 2.0 * k, cam = nsCamO(lerp(600, 580, ease(seg(t, 0, d))), lerp(1250, 1330, ease(seg(t, 0, d))), lerp(1.25, 1.75, ease(seg(t, 0, d)))), flow = k > .55 ? clamp(seg(t, tp + .3, tp + 1.8)) : 0;
  axDesert(c, cam, t, { mid: g => { puppet(g, 440, AX_G, .62, Object.assign({}, axP('watch', t, { ph: 8 }), { handF: [100, -700], handB: [-10, -400] }), 'axKing', MD_LOOK, 1); const hx = 440 + 100 * .62, hy = AX_G - 700 * .62; axHelmet(g, hx, hy, .25, { rot: tilt * .8, water: .85 * (1 - flow) });
    const sx = hx + 36, st = hy + 24; if (k > .5 && flow < .98) { line(g, [[sx, st], [sx + 14, AX_G + 30]], 'rgba(170,225,255,.85)', 7 * (1 - flow * .6), 1, false); axDrops(g, t, sx + 6, st, AX_G + 30, 10, 2); } fill(g, oval(sx + 14, AX_G + 36, 14 + flow * 120, 4 + flow * 22), '#5a3a1c', .6 * Math.min(1, k * 2)); if (k > .55) fill(g, oval(sx + 14, AX_G + 36, 6 + flow * 50, 3 + flow * 9), '#3a2210', .7);
    for (const [x, o, ph] of [[860, 'axSold', 1], [1010, 'axSold2', 4]]) puppet(g, x, AX_G + 30, .6, axP('watch', t, { ph }), o, MD_LOOK, -1); } });
  shade(c, .05); chip(c, easeOut(seg(t, tp - .1, tp + .2)) * (1 - seg(t, d - .25, d - .02)), 'EVERY DROP', '#a8e4ff', 330, 110);
}
function alx_after(c, t, d, T) {
  const x = lerp(0, 700, ease(seg(t, 0, d))), cam = nsCamO(x + 300, 1230, 1.05);
  axDesert(c, cam, t, { mid: g => { for (let i = 0; i < 5; i++) puppet(g, x - i * 270, AX_G + (i % 2) * 40, .62 - (i % 2) * .04, axP('march', t, { wph: t * 1.3 + i }), ['axSold', 'axSold2', 'axScout'][i % 3], MD_LOOK, 1); } });
  shade(c, .03);
}
function alx_faces(c, t, d, T) {
  const i = Math.min(2, Math.floor(t / (d / 3))), qt = (t % (d / 3)) / (d / 3);
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#f0c070'], [1, '#8a5030']]); c.fillRect(0, 0, W, H); c.save(); c.filter = 'blur(12px)'; axDune(c, 1350, 160, ['#d09a5c', '#8a5a30'], 6); c.restore(); axHaze(c, t, 1100, .5);
  sbCU(c, t, { x: 540, y: 880, s: lerp(3.3, 3.7, qt), mode: 'arms', outfit: ['axSold', 'axSold2', 'axScout'][i], face: i === 1 ? -1 : 1, tilt: (i - 1) * .03, po: { ph: i * 3 } });
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(760, 100, 20, 760, 100, 1400); g.addColorStop(0, 'rgba(255,225,170,.35)'); g.addColorStop(1, 'rgba(255,225,170,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); shade(c, .05);
}
function alx_final(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(lerp(300, 760, u), lerp(1250, 1050, u), lerp(1.15, .72, u));
  axDesert(c, cam, t, { mode: 'low', mid: g => { for (let i = 0; i < 18; i++) { const sc = .5 - i * .012; puppet(g, 640 + t * 40 - i * 230, AX_G - i * 6, sc, axP('march', t, { wph: t * 1.2 + i }), ['axSold', 'axSold2', 'axScout'][i % 3], MD_LOOK, 1); } puppet(g, 640 + t * 40 + 260, AX_G + 30, .62, axP('march', t, { wph: t * 1.2 }), 'axKing', MD_LOOK, 1); } });
  c.save(); const a = ease(seg(t, T.at('anywhere') - .3, T.at('anywhere') + .6)); c.fillStyle = vgrad(c, 1200, 1920, [[0, 'rgba(20,10,20,0)'], [.5, `rgba(20,10,20,${.8 * a})`], [1, `rgba(20,10,20,${.75 * a})`]]); c.fillRect(0, 1200, W, 720); c.restore(); endCard(c, t, d, T);
}
{
  const amb = (d, g = .08) => ['wash', 0, g, 0, d], wind = d => ['rise', 0, .05, 0, d], st = (d, v = .1, gap = .42) => { const a = []; for (let k = 0; k < d / gap; k++) a.push(['step', .1 + k * gap, v]); return a; };
  const S = (draw, cues, ex) => Object.assign({ draw, cues }, ex || {});
  Object.assign(SHOT_LIBRARY, {
    alx_wide: S(alx_wide, (T, d) => [amb(d), wind(d), ...st(d, .05, .6)]), alx_king: S(alx_king, (T, d) => [amb(d), wind(d), ...st(d, .12, .45)]),
    alx_march: S(alx_march, (T, d) => [amb(d), wind(d), ...st(d, .08, .3), ['hit', T.at('deadliest'), .1]]), alx_fall: S(alx_fall, (T, d) => [amb(d), wind(d), ['thud', T.at('dying') + .1, .2], ['hit', T.at('thirst'), .14]]),
    alx_feet: S(alx_feet, (T, d) => [amb(d), ...st(d, .16, .4)]), alx_well: S(alx_well, (T, d) => [amb(d), ['clunk', .4, .12], ['drip', .1, .0], ['hit', T.at('dry'), .12]]),
    alx_stand: S(alx_stand, (T, d) => [amb(d), wind(d)]), alx_kingface: S(alx_kingface, (T, d) => [amb(d, .06), ['heart', 0, .1, 0, d], wind(d)]),
    alx_gully: S(alx_gully, (T, d) => [amb(d), ['shimmer', T.at('tiny'), .14], ['drip', 1.2, .12], ['drip', 1.9, .12]]), alx_fill: S(alx_fill, (T, d) => [amb(d), ['pour', 0, .12, 0, d]]),
    alx_carry: S(alx_carry, (T, d) => [amb(d), ...st(d, .16, .22), ['whoosh', 0, .1]]), alx_kneel: S(alx_kneel, (T, d) => [amb(d), ['shimmer', T.at('knelt'), .12], ['thud', T.at('knelt'), .1]]),
    alx_take: S(alx_take, (T, d) => [amb(d, .05), ['heart', 0, .1, 0, d], ['shimmer', .4, .12]]), alx_watch: S(alx_watch, (T, d) => [amb(d, .05), wind(d), ['heart', 0, .08, 0, d]]),
    alx_eyes: S(alx_eyes, (T, d) => [amb(d, .05), ['heart', 0, .12, 0, d]]), alx_thank: S(alx_thank, (T, d) => [amb(d), ['wood', .6, .08]]),
    alx_lift: S(alx_lift, (T, d) => [amb(d), ['rise', .2, .1, 0, d - .2], ['shimmer', .9, .14]]), alx_pour: S(alx_pour, (T, d) => [amb(d, .06), ['pour', T.at('poured') + .2, .16, 0, 1.4], ['splash', T.at('poured') + .5, .12], ['thud', T.at('poured') + 1.4, .12]]),
    alx_after: S(alx_after, (T, d) => [amb(d), wind(d), ...st(d, .12, .4)]), alx_faces: S(alx_faces, (T, d) => [amb(d, .05), ['heart', 0, .08, 0, d]]),
    alx_final: S(alx_final, (T, d) => [amb(d, .09), wind(d), ...st(Math.min(d, 4), .1, .45), ['shimmer', T.at('anywhere'), .14]], { endCard: true })
  });
}
