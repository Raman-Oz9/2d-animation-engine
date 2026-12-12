// THE BOX part 2: world, helpers and the shots. Subject is always centred; the camera glides to what the narrator names.
'use strict';
const bxP = (m, t, o) => mdPose(m, t, o || {}).pose;
const bxE = (m, t, e, k, o) => emo(bxP(m, t, o), e, t, k === undefined ? 1 : k);
const bxWin = (t, a, b, fi = .25, fo = .3) => easeOut(seg(t, a, a + fi)) * (1 - seg(t, b - fo, b));
const bxPer = (g, x, y, s, pose, out, face) => puppet(g, x, y, s, pose, out, MD_LOOK, face);
function bxCam(t, K) { const r = camKeys(t, K.map(k => [k[0], k[1], k[2], k[3], k[4] || 0])); r.alive = true; return r; }
function bxAlive(cam, t) { if (cam.alive) return cam; const g = SHOT.u - .5; return { x: cam.x + (SHOT.dir * 40 * g + (noise(FILM_T * .55 + 3) - .5) * 9) / cam.z, y: cam.y + (-12 * g + (noise(FILM_T * .47 + 41) - .5) * 9) / cam.z, z: cam.z * (1 + .032 * SHOT.u + (noise(FILM_T * .31 + 7) - .5) * .006), r: (cam.r || 0) + SHOT.dir * .007 * g, alive: true }; }
function bxView(c, cam, fn) { c.save(); c.translate(540, 960); c.rotate(cam.r || 0); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y); fn(c); c.restore(); }
Object.assign(OUTFITS, { bxSil: Object.assign({}, OUTFITS.pxB, { style: 'peacoat', coat: ['#0c0c12', '#050508'], legs: ['#0c0c12', '#050508'], boot: ['#050508', '#020204'], cap: null, tophat: true, hair: ['#050508', '#020204'], skin: ['#17171f', '#0a0a10'], beard: null, scarf: null }) });
const bxMulC = (h, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(h.substr(i, 2), 16) * k))).toString(16).padStart(2, '0')).join('');
const BX_MODE = {
  day: { sky: [[0, '#6f9cc4'], [.6, '#c8dae0'], [1, '#f4ecd0']], sil: ['#97a6b2', '#6a7a88'], dim: 1, tint: null, haze: '240,230,200', cob: ['#7a6e64', '#3a322c'] },
  dawn: { sky: [[0, '#2e3a6a'], [.45, '#c8708a'], [1, '#ffd090']], sil: ['#7a5a74', '#3a2a44'], dim: .82, tint: '#ffd8c4', haze: '255,190,150', cob: ['#6a5a5a', '#2c2428'] },
  dusk: { sky: [[0, '#2a2850'], [.55, '#b8584c'], [1, '#ffb464']], sil: ['#4a3454', '#241a30'], dim: .7, tint: '#f2c6ac', haze: '255,160,110', cob: ['#5a4a4a', '#241c20'] },
  night: { sky: [[0, '#05070e'], [.6, '#101628'], [1, '#1e2640']], sil: ['#161a26', '#080a12'], dim: .42, tint: '#8e9ccc', haze: '40,60,110', cob: ['#34343c', '#121216'] }
};
function bxSky(g, m, t) {
  const M = BX_MODE[m]; g.fillStyle = vgrad(g, -1800, BX_G, M.sky); g.fillRect(-2600, -2200, 7000, BX_G + 2300);
  if (m === 'night') { for (let i = 0; i < 80; i++) fill(g, circle(-2000 + hash(i) * 4400, -1500 + hash(i + 3) * 2600, 1.5 + hash(i + 7) * 2), '#dfe6ff', .4 + .5 * hash(i + 9)); glow(g, 300, -300, 600, '200,215,255', .35); fill(g, circle(300, -300, 70), '#eef2ff'); }
  else if (m === 'day') { glow(g, 640, -520, 1000, '255,240,200', .6); fill(g, circle(640, -520, 100), '#fffbe8'); }
  else { glow(g, 860, 1230, 1100, m === 'dawn' ? '255,200,140' : '255,160,90', .65); fill(g, circle(860, 1230, 130), m === 'dawn' ? '#ffe2a8' : '#ffd080'); }
}
function bxSkyline(g, t, m) {
  const sil = BX_MODE[m].sil; g.save(); g.fillStyle = vgrad(g, BX_G - 800, BX_G, [[0, sil[0]], [1, sil[1]]]);
  for (let x = -2600; x < 3600; x += 150) { const i = x / 150, h = 220 + hash(i) * 420; g.fillRect(x, BX_G - h, 156, h + 40); if (hash(i + 5) > .6) g.fillRect(x + 50, BX_G - h - 120, 26, 124); if (hash(i + 11) > .93) { g.beginPath(); g.moveTo(x + 20, BX_G - h); g.lineTo(x + 78, BX_G - h - 260); g.lineTo(x + 136, BX_G - h); g.fill(); } }
  if (m === 'night' || m === 'dusk') for (let i = 0; i < 160; i++) { const x = -2500 + hash(i) * 6000, y = BX_G - 40 - hash(i + 2) * 480; if (hash(i + 4) > .5) fill(g, box(x, y, 10, 16), '#ffd88a', .75); }
  g.restore();
}
function bxRow(g, t, m, o) {
  const M = BX_MODE[m], pal = [['#a8553f', '#6e3426'], ['#8a4a3a', '#552a20'], ['#b8693f', '#7a4426'], ['#7a5a4a', '#4a3428']], lit = m === 'night' || m === 'dusk' || m === 'dawn';
  for (let i = -6; i < 10; i++) { const x = i * 500 - 300, h = 760 + hash(i * 3) * 300, p = pal[((i % 4) + 4) % 4]; bxFacade(g, x, BX_G - h, 460, h, { base: [bxMulC(p[0], M.dim), bxMulC(p[1], M.dim)], seed: i * 5, rows: Math.floor(h / 340), cols: 2, lit: (r, k) => lit && hash(i * 9 + r * 3 + k) > .45 }); bxDoor(g, x + 230, BX_G, 160, 300); }
}
function bxWorld(c, cam, t, o = {}) {
  cam = bxAlive(cam, t);
  const m = o.mode || 'day', M = BX_MODE[m];
  d25(c, cam, 1, [
    { z: .25, lock: BX_G, fn: g => bxSky(g, m, t) },
    { z: .42, lock: BX_G, fn: g => bxSkyline(g, t, m) },
    { haze: { y: BX_G - 120, h: 260, rgb: M.haze, a: .3 } },
    ...(o.noRow ? [] : [{ z: .72, lock: BX_G, fn: g => bxRow(g, t, m, o) }]),
    { z: 1, blur: 0, fn: g => { if (o.ground) o.ground(g); else bxCobbles(g, BX_G, t, M.cob); if (o.lamps !== false && m !== 'day') for (const lx of o.lampX || [-200, 1000]) bxGasLamp(g, lx, BX_G - 4, 1, t); if (o.mid) o.mid(g); } },
    { z: 1.18, blur: 3, fn: g => d25Specks(g, t, { n: 30, y0: 700, y1: 1700, x0: -300, x1: 1500, rgb: m === 'night' ? '180,200,255' : '255,226,180', a: .4, r: 5, vy: -4, vx: 20 }) },
    ...(o.fore ? [{ scr: true, a: 1, k: .7, blur: 8, fn: o.fore }] : [])
  ], o);
  if (M.tint) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = M.tint; c.fillRect(0, 0, W, H); c.restore(); }
}
// dark backdrop for faces: warm bokeh or none
function bxBack(c, t, mode = 'lamp') {
  c.fillStyle = vgrad(c, 0, 1920, mode === 'dark' ? [[0, '#0a0706'], [1, '#050302']] : [[0, '#2a1a12'], [1, '#0e0806']]); c.fillRect(0, 0, W, H);
  if (mode !== 'dark') for (let i = 0; i < 9; i++) glow(c, 120 + hash(i) * 840, 200 + hash(i + 3) * 1300, 120 + hash(i + 5) * 160, '255,190,110', .12 + .08 * Math.sin(t * .8 + i));
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(780, 360, 20, 780, 360, 1200); g.addColorStop(0, mode === 'dark' ? 'rgba(255,200,130,.06)' : 'rgba(255,200,130,.3)'); g.addColorStop(1, 'rgba(255,200,130,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
function bxText(g, txt, x, y, size, col = '#2a1a10', al = 'center') { g.save(); g.fillStyle = col; g.textAlign = al; g.font = size + 'px Anton'; g.fillText(txt, x, y); g.restore(); }
function bxBubble(g, x, y, w, lines, size = 34) { g.save(); const h = lines.length * (size + 8) + 28; cel(g, box(x - w / 2, y - h, w, h, 18), { base: '#fbf4e2', shade: '#cfc3a4', light: [-.5, -.8], depth: 4, lw: 5 }); fill(g, poly([[x - 10, y - 2], [x + 22, y - 2], [x + 16, y + 34]]), '#fbf4e2'); line(g, [[x - 10, y - 1], [x + 16, y + 34], [x + 22, y - 1]], '#1a1008', 5, 1, false); lines.forEach((l, i) => bxText(g, l, x, y - h + 24 + size * .85 + i * (size + 8), size, '#2a1a10')); g.restore(); }
function bxWagon(g, x, base, t, o = {}) { // flat wagon, bed 320 px, wheels 350 px, horse in front
  g.save(); g.translate(x, base); const run = o.run === undefined ? 1 : o.run;
  g.save(); g.translate(250, 0); g.scale(-.78, .78); mlHorse(g, t, run); g.restore();
  line(g, [[180, -250], [300, -280]], '#2a1a0e', 10, 1, false);
  cel(g, box(-190, -330, 380, 40, 5), { base: '#8a5a32', shade: '#442a14', light: [-.5, -.8], depth: 8, lw: 5 }); cel(g, box(-200, -360, 400, 30, 4), { base: '#6a4426', shade: '#32200e', light: [-.5, -.8], depth: 5, lw: 4 });
  for (const wx of [-120, 120]) { g.save(); g.translate(wx, -175); g.rotate((o.rot === undefined ? t * 3 * run : o.rot) + wx); cel(g, circle(0, 0, 175), { base: '#5a3a22', shade: '#24160a', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, circle(0, 0, 150), '#8a8a94', 0); for (let k = 0; k < 10; k++) line(g, [[0, 0], [Math.cos(k * TAU / 10) * 168, Math.sin(k * TAU / 10) * 168]], '#2a1a0e', 5, 1, false); fill(g, circle(0, 0, 18), '#2a2a30'); g.restore(); }
  g.restore();
}
function bxTrain(g, x, base, t, o = {}) { // flatcar + engine behind it (to the right)
  g.save(); g.translate(x, base); const run = o.run === undefined ? 1 : o.run;
  cel(g, box(-250, -270, 500, 36, 4), { base: '#4a4a52', shade: '#1a1a20', light: [-.5, -.8], depth: 6, lw: 5 });
  for (const wx of [-170, -100, 100, 170]) { g.save(); g.translate(wx, -50); g.rotate(t * 4 * run + wx); cel(g, circle(0, 0, 50), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 5 }); line(g, [[-40, 0], [40, 0]], '#8a8a94', 4, 1, false); g.restore(); }
  cel(g, box(300, -440, 360, 380, 8), { base: '#2e3a34', shade: '#10181a', light: [-.5, -.8], depth: 12, lw: 6 }); cel(g, box(570, -520, 90, 150, 6), { base: '#22302a', shade: '#0a1210', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, poly([[330, -440], [350, -560], [420, -560], [440, -440]]), { base: '#1a1a1e', shade: '#08080a', light: [-.5, -.8], depth: 5, lw: 4 }); fill(g, box(500, -500, 56, 16), '#d8b050');
  for (const wx of [330, 420, 520, 610]) { g.save(); g.translate(wx, -60); g.rotate(t * 3 * run + wx); cel(g, circle(0, 0, wx === 330 ? 50 : 60), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 5 }); line(g, [[-50, 0], [50, 0]], '#8a8a94', 4, 1, false); g.restore(); }
  for (let i = 0; i < 9; i++) { const u = (t * .6 + i / 9) % 1; fill(g, circle(380 + u * 160, -560 - u * 360, 26 + u * 60), '#c8c8d0', .55 * (1 - u)); }
  g.restore();
}
function bxBoat(g, x, base, t) { // paddle steamer deck at base-130
  g.save(); g.translate(x, base);
  cel(g, smooth([[-420, -130], [-330, -20], [330, -20], [430, -130]]), { base: '#3a3a44', shade: '#14141a', light: [-.5, -.8], depth: 10, lw: 6 });
  cel(g, box(-420, -150, 850, 26, 4), { base: '#e8e0cc', shade: '#9a927c', light: [-.5, -.8], depth: 5, lw: 4 });
  cel(g, box(-120, -330, 380, 180, 8), { base: '#f2ecd8', shade: '#a8a088', light: [-.5, -.8], depth: 8, lw: 5 }); for (let k = 0; k < 4; k++) fill(g, box(-90 + k * 90, -300, 56, 70), '#2a3a52');
  cel(g, box(250, -520, 60, 380, 4), { base: '#14141a', shade: '#050508', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, box(244, -540, 72, 34), '#8a2a22');
  for (let i = 0; i < 10; i++) { const u = (t * .5 + i / 10) % 1; fill(g, circle(280 + u * 140, -560 - u * 300, 24 + u * 56), '#3a3a44', .6 * (1 - u)); }
  cel(g, circle(-380, -70, 90), { base: '#8a2a22', shade: '#3a1010', light: [-.5, -.8], depth: 8, lw: 5 }); for (let k = 0; k < 8; k++) { const a = t * 4 + k * TAU / 8; line(g, [[-380, -70], [-380 + Math.cos(a) * 90, -70 + Math.sin(a) * 90]], '#2a0a08', 6, 1, false); }
  g.restore();
}
function bxWater(g, y, t) { g.fillStyle = vgrad(g, y, y + 600, [[0, '#4a6a8a'], [1, '#1a2a3e']]); g.fillRect(-2600, y, 7000, 900); for (let i = 0; i < 40; i++) { const x = -2400 + hash(i) * 6000, yy = y + 14 + hash(i + 4) * 440, w = 60 + hash(i + 6) * 160; line(g, [[x + Math.sin(t * 1.5 + i) * 20, yy], [x + w + Math.sin(t * 1.5 + i) * 20, yy]], 'rgba(200,230,255,.3)', 3, 1, false); } }
function bxRails(g, y, t) { g.fillStyle = vgrad(g, y, y + 600, [[0, '#5a5248'], [1, '#26221c']]); g.fillRect(-2600, y, 7000, 900); for (let x = -2600; x < 4400; x += 70) fill(g, box(x, y + 4, 40, 22), '#2a1c10'); line(g, [[-2600, y + 8], [4400, y + 8]], '#8a8a94', 9, 1, false); line(g, [[-2600, y + 20], [4400, y + 20]], '#4a4a52', 5, 1, false); }
function bxHammer(g, hx, hy, ang) { g.save(); g.translate(hx, hy); g.rotate(ang); line(g, [[0, 10], [0, -86]], '#5a3a1c', 11, 1, false); cel(g, box(-26, -104, 52, 28, 4), { base: '#8a8a94', shade: '#3a3a42', light: [-.5, -.8], depth: 4, lw: 4 }); g.restore(); }
function bxBar(g, hx, hy, ang, len = 176) { g.save(); g.translate(hx, hy); g.rotate(ang); line(g, [[0, 0], [len, 0]], '#14141a', 14, 1, false); line(g, [[0, 0], [len, 0]], '#8a8a94', 8, 1, false); line(g, [[len, 0], [len + 22, -26]], '#14141a', 14, 1, false); line(g, [[len, 0], [len + 22, -26]], '#8a8a94', 8, 1, false); g.restore(); }
// open-top crate: back (interior + leaning lid) then caller draws contents then bxCrate on top
function bxOpenBack(g, x, y, o = {}) {
  g.save(); g.translate(x, y); const lid = o.lid || 0;
  if (lid > 0) { g.save(); g.translate(120, -262); g.rotate(-lid); cel(g, box(-240, -12, 240, 24, 3), { base: '#b88a52', shade: '#6a4a24', light: [-.5, -.8], depth: 5, lw: 5 }); for (const bx of [-30, -210]) fill(g, box(bx - 8, -12, 16, 24), '#2a2a30'); g.restore(); }
  cel(g, poly([[-138, -224], [138, -224], [120, -262], [-120, -262]]), { base: '#1c1008', shade: '#0a0604', light: [-.5, -.8], depth: 3, lw: 5 });
  if (o.head) { cel(g, oval(-60, -236, 56, 22), { base: '#e6dfca', shade: '#a89f84', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, oval(-10, -248, 38, 24), { base: '#9a6642', shade: '#64402a', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, smooth([[-44, -252], [-20, -272], [18, -268], [30, -250], [4, -258]]), '#14100c'); }
  g.restore();
}
// ------------------------------------------------------------------------------------------------------------------------ shots
function bx_crate(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(540 + Math.sin(t * 1.3) * 4, lerp(1280, 1360, u), lerp(1.5, 2.3, u));
  bxWorld(c, cam, t, { mode: 'dusk', lampX: [180, 900], mid: g => { fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxCrate(g, 540, BX_G); } }); shade(c, .06);
  chip(c, bxWin(t, T.at('1849') - .1, T.at('man') - .1), '1849', '#ffd890', 330, 150); chip(c, bxWin(t, T.at('mailed') - .1, d), 'MAILED HIMSELF', '#ffd890', 330, 96);
}
function bx_climb(c, t, d, T) {
  const tb = T.at('box'), tf = T.at('feet'), u = ease(seg(t, .1, 1.1)), hx = lerp(480, 700, u), enter = ease(seg(t, tf + .3, d - .1));
  const cam = bxCam(t, [[0, 600, 1200, 1.2], [tb, 800, 1270, 1.4], [tf + .3, 800, 1240, 1.45], [d, 840, 1260, 1.4]]);
  bxWorld(c, cam, t, { mode: 'dusk', lampX: [-100, 1200], mid: g => {
    fill(g, oval(860, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxOpenBack(g, 860, BX_G, { lid: 1.9 });
    const hx2 = lerp(hx, 800, enter), sink = enter * 150, pose = t < tf + .3 ? bxE('watch', t, 'determined', 1, { ph: 1 }) : bxE('kneel', t, 'fear', .8, { ph: 1 });
    g.save(); g.beginPath(); g.rect(-3000, -3000, 9000, 3000 + BX_G - 4 - (enter > 0 ? 0 : -400)); g.clip(); bxPer(g, hx2, BX_G + sink, .62, t < tf ? bxE('march', t, 'determined', 1, { wph: t * 1.4 }) : pose, 'bxHenry', 1); g.restore();
    bxCrate(g, 860, BX_G, { label: false });
    const a = bxWin(t, T.at('three') - .1, d, .3, .1); if (a > 0) { g.save(); g.globalAlpha = a; line(g, [[722, BX_G - 276], [998, BX_G - 276]], '#ffd890', 5, 1, false); line(g, [[722, BX_G - 290], [722, BX_G - 262]], '#ffd890', 5, 1, false); line(g, [[998, BX_G - 290], [998, BX_G - 262]], '#ffd890', 5, 1, false); bxText(g, '3 FT', 860, BX_G - 296, 56, '#ffd890'); g.restore(); }
  } }); shade(c, .06);
}
function bx_supplies(c, t, d, T) {
  const tw = T.at('water'), tb = T.at('biscuits'), tt = T.at('tool'), th = T.at('holes');
  const cam = bxCam(t, [[0, 540, 1400, 2.4], [tw + .05, 450, 1450, 4.2], [tb, 640, 1478, 4.2], [tt, 625, 1462, 4.4], [th + .2, 540, 1390, 2.5]]);
  const item = (g, x, y, r, a) => { if (a > 0) glow(g, x, y, r, '255,230,160', .5 * a); };
  bxWorld(c, cam, t, { mode: 'night', noRow: false, mid: g => { fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxInside(g, 540, BX_G, { items: true, mood: 'calm', t, dark: t < th - .2 }); item(g, 480, 1450, 90, bxWin(t, tw, tb, .2, .2)); item(g, 600, 1488, 70, bxWin(t, tb, tt, .2, .2)); item(g, 620, 1450, 70, bxWin(t, tt, th, .2, .2)); } });
  shade(c, .08); chip(c, bxWin(t, tw - .1, tb - .1), 'WATER', '#a8e4ff', 330, 120); chip(c, bxWin(t, tb - .1, tt - .1), 'A FEW BISCUITS', '#ffd890', 330, 96); chip(c, bxWin(t, tt - .1, d), 'TO DRILL AIR HOLES', '#ffd890', 330, 84);
}
function bx_nail(c, t, d, T) {
  const S = [T.at('nailed'), T.at('lid'), T.at('shut')], dist = (tt) => { let up = 1, n = 0; for (const s of S) { const q = tt - s; if (q >= 0) n++; if (q > -.34 && q < 0) up = Math.min(up, 1 - easeOut(1 + q / .34) * 1); else if (q >= 0 && q < .28) up = Math.min(up, easeOut(q / .28)); } return { up, n }; };
  const { up, n } = dist(t), shake = S.reduce((a, s) => a + Math.max(0, 1 - Math.abs(t - s) / .12) * 6, 0);
  const u = ease(seg(t, 0, d)), cam = nsCamO(640 + Math.sin(t * 90) * shake * .5, lerp(1230, 1300, u) + shake, lerp(1.2, 1.75, u));
  bxWorld(c, cam, t, { mode: 'night', lampX: [120, 1180], mid: g => {
    fill(g, oval(640, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxCrate(g, 640, BX_G, { nails: n * 2 }); glow(g, 840, BX_G - 330, 420, '255,210,130', .35);
    const hand = [lerp(150, 120, 1 - up), lerp(-380, -600, up)], pose = Object.assign(bxE('watch', t, 'determined', 1, { ph: 2 }), { handF: hand, lean: .05 + .06 * (1 - up) });
    bxPer(g, 460, BX_G, .62, pose, 'bxFriend', 1); bxHammer(g, 460 + hand[0] * .62, BX_G + hand[1] * .62, 1.6 - up * 1.1);
    bxPer(g, 840, BX_G, .62, bxE('watch', t, n >= 2 ? 'cry' : 'sad', .9, { ph: 5 }), 'bxSmith', -1); cel(g, box(796, BX_G - 262, 26, 34, 4), { base: '#e8c060', shade: '#8a6a1c', light: [-.5, -.8], depth: 3, lw: 3 });
  } }); shade(c, .1);
  chip(c, bxWin(t, S[0] - .1, d), 'NAILED SHUT', '#ff9070', 330, 120);
}
function bx_richmond(c, t, d, T) {
  const tr = T.at('Richmond'), cam = bxCam(t, [[0, 540, 1180, 1.7], [tr - .6, 520 + 70 * (tr - .6), 1150, 1.2], [tr + .5, 520 + 70 * (tr + .5), 1000, .95], [d, 520 + 70 * d, 1000, .9]]);
  const hx = 520 + t * 70;
  bxWorld(c, cam, t, { mode: 'dusk', lampX: [300, 1100], mid: g => {
    bxFacade(g, 900, BX_G - 700, 520, 700, { base: ['#6a3a30', '#3a1c16'], rows: 2, cols: 2, seed: 4 }); cel(g, box(960, BX_G - 640, 400, 70, 4), { base: '#e8dcc0', shade: '#a89c80', light: [-.5, -.8], depth: 3, lw: 4 }); bxText(g, 'TOBACCO WORKS', 1160, BX_G - 590, 50, '#2a1a10');
    for (const [bx, sc] of [[1000, 1], [1100, 1], [1050, 1]]) { cel(g, box(bx - 50, BX_G - 100 - (bx === 1050 ? 100 : 0), 100, 100, 12), { base: '#9a6a3a', shade: '#4a2e14', light: [-.5, -.8], depth: 6, lw: 5 }); }
    bxPer(g, 1250 - t * 40, BX_G + 30, .46, bxP('march', t, { wph: t * 1.2 + 3 }), 'bxWorker2', -1);
    fill(g, oval(hx, BX_G + 6, 90, 12), 'rgba(0,0,0,.4)'); bxPer(g, hx, BX_G, .62, Object.assign(bxE('tired', t, 'sad', 1, { ph: 1 }), {}), 'bxHenry', 1);
  } }); shade(c, .08);
  chip(c, bxWin(t, tr - .1, d, .3, .15), 'RICHMOND, VIRGINIA', '#ffd890', 330, 84);
}
function bx_sold(c, t, d, T) {
  const ts = T.at('sold'), ta = T.at('away'), cam = bxCam(t, [[0, 560, 1200, 1.3], [ts, 620, 1170, 1.8], [ta + .1, 380, 1210, 1.2], [d, 430, 1230, 1.1]]);
  const wx = lerp(280, -600, ease(seg(t, ts - .2, d)));
  bxWorld(c, cam, t, { mode: 'dusk', lampX: [100, 1100], mid: g => {
    bxWagon(g, wx, BX_G, t, { run: seg(t, ts - .2, d) > 0 ? 1 : .3 });
    for (const [dx, sc, ph, o] of [[-90, .38, 0, 'bxWorker2'], [10, .32, 2, 'bxFriend'], [90, .26, 4, 'bxWorker2']]) { const base = BX_G - 360; bxPer(g, wx + dx, base, sc, Object.assign(bxE('watch', t, 'cry', 1, { ph }), { handF: [-110, -520 + Math.sin(t * 6 + ph) * 30] }), o, 1); }
    cel(g, box(wx - 190, BX_G - 330, 380, 40, 5), { base: '#8a5a32', shade: '#442a14', light: [-.5, -.8], depth: 8, lw: 5 });
    fill(g, oval(620, BX_G + 6, 90, 12), 'rgba(0,0,0,.4)'); const k = ease(seg(t, ts - .1, ts + .6));
    bxPer(g, 620, BX_G, .62, Object.assign(bxE('watch', t, k > .3 ? 'cry' : 'sad', 1, { ph: 3 }), { handF: [-110 - 40 * k, -470 - 80 * k] }), 'bxHenry', -1);
  } }); shade(c, .09);
  chip(c, bxWin(t, ts - .15, d, .3, .1), 'SOLD AWAY', '#ff9070', 330, 120);
}
function bx_plan(c, t, d, T) {
  bxBack(c, t); const u = ease(seg(t, 0, d)); sbCU(c, t, { x: 540, y: 900, s: lerp(3.0, 3.6, u), mode: 'arms', outfit: 'bxHenry', face: 1, tilt: -.02, emo: 'determined', k: lerp(.7, 1, u), po: { ph: 2 }, fx: p => { p.head.lx = lerp(-.5, .3, u); p.head.ly = -.05; } }); shade(c, .1);
  chip(c, bxWin(t, T.at('plan') - .05, d, .25, .1), 'ONE PLAN LEFT', '#ffd890', 330, 110);
}
function bxMapDraw(g, t, p) {
  g.fillStyle = vgrad(g, -200, 2000, [[0, '#ecdcae'], [1, '#c8b07c']]); g.fillRect(-1500, -600, 4000, 3200);
  for (let i = 0; i < 60; i++) line(g, [[-1400 + hash(i) * 3600, -500 + hash(i + 3) * 2600], [-1400 + hash(i) * 3600 + 80 + hash(i + 6) * 100, -490 + hash(i + 3) * 2600]], 'rgba(120,90,50,.12)', 2, 1, false);
  g.fillStyle = vgrad(g, 0, 1800, [[0, '#7aa8c0'], [1, '#5a88a8']]); g.beginPath(); g.moveTo(930, -600); g.bezierCurveTo(880, 300, 960, 600, 860, 760); g.bezierCurveTo(800, 900, 900, 1100, 870, 1500); g.bezierCurveTo(850, 1700, 980, 1800, 940, 2300); g.lineTo(2500, 2300); g.lineTo(2500, -600); g.fill();
  g.fillStyle = '#6a9ab8'; g.beginPath(); g.moveTo(870, 1500); g.bezierCurveTo(810, 1380, 800, 1200, 760, 1040); g.lineTo(790, 1040); g.bezierCurveTo(840, 1200, 860, 1380, 910, 1500); g.fill();
  for (const [a, b, c2, d2] of [[-300, 1330, 820, 1320], [-300, 1040, 700, 1000], [-300, 800, 880, 790], [220, 520, 260, 1700]]) line(g, [[a, b], [c2, d2]], 'rgba(90,60,30,.4)', 3, 1, false);
  for (const [tx, ty, s] of [[200, 1500, 'VIRGINIA'], [200, 1150, 'MARYLAND'], [300, 880, 'DELAWARE'], [200, 560, 'PENNSYLVANIA']]) bxText(g, s, tx, ty, 54, 'rgba(90,60,30,.5)');
  bxText(g, 'ATLANTIC', 1300, 1000, 64, 'rgba(255,255,255,.4)');
  const R = [[480, 1560], [470, 1380], [500, 1200], [560, 1060], [650, 800], [700, 640]]; let L = 0; const seg2 = []; for (let i = 0; i < R.length - 1; i++) { const l = Math.hypot(R[i + 1][0] - R[i][0], R[i + 1][1] - R[i][1]); seg2.push(l); L += l; }
  g.save(); g.setLineDash([22, 16]); g.strokeStyle = '#a02a22'; g.lineWidth = 8; g.beginPath(); let acc = 0, pos = [R[0][0], R[0][1]]; g.moveTo(R[0][0], R[0][1]); for (let i = 0; i < R.length - 1; i++) { const r = clamp((p * L - acc) / seg2[i]); g.lineTo(lerp(R[i][0], R[i + 1][0], r), lerp(R[i][1], R[i + 1][1], r)); if (r > 0 && r < 1) pos = [lerp(R[i][0], R[i + 1][0], r), lerp(R[i][1], R[i + 1][1], r)]; if (r >= 1) pos = R[i + 1]; acc += seg2[i]; } g.stroke(); g.restore();
  for (const [x, y, n] of [[480, 1560, 'RICHMOND'], [500, 1200, 'WASHINGTON'], [700, 640, 'PHILADELPHIA']]) { fill(g, circle(x, y, 18), '#2a1a10'); fill(g, circle(x, y, 9), '#ffd890'); bxText(g, n, x + 40, y + 12, 44, '#2a1a10', 'left'); }
  return pos;
}
function bx_map(c, t, d, T) {
  const tP = T.at('Philadelphia'), p = ease(seg(t, .3, tP + .25)), tm = T.at('three'); let pos = [480, 1560];
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H); const probe = c.canvas ? null : null;
  const R = [[480, 1560], [700, 640]]; const pp = (() => { let q; bxView(c, nsCamO(0, 0, 1), g => { }); return null; })();
  // position first (cheap pass in an offscreen-free way): compute along the polyline by evaluating the same function on a throwaway context
  const cam0 = bxCam(t, [[0, 520, 1500, 1.5], [d, 640, 760, 1.5]]);
  bxView(c, cam0, g => { pos = bxMapDraw(g, t, p); });
  const wd = ease(seg(t, tP + .3, tm + .5)), cam = bxAlive(nsCamO(lerp(pos[0], 590, wd), lerp(pos[1] + 30, 1100, wd), lerp(1.5, .95, wd)));
  bxView(c, cam, g => { bxMapDraw(g, t, p); g.save(); g.translate(pos[0], pos[1] - 40); g.rotate(Math.sin(t * 8) * .06); g.scale(.4, .4); bxCrate(g, 0, 0, { label: false }); g.restore(); glow(g, pos[0], pos[1], 140, '255,200,120', .3); });
  shade(c, .1); chip(c, bxWin(t, tm - .15, d, .3, .1), '300 MILES', '#a02a22', 330, 130);
}
function bx_label(c, t, d, T) {
  const tu = T.at('up'), cam = bxCam(t, [[0, 540, 1250, 1.0], [T.at('this') - .2, 540, 1380, 2.4], [d, 545, 1385, 2.9]]);
  bxWorld(c, cam, t, { mode: 'dusk', lampX: [100, 1000], mid: g => {
    fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxCrate(g, 540, BX_G); const a = bxWin(t, T.at('this') - .1, d, .25, .01), bob = Math.sin(t * 7) * 8 * seg(t, tu - .1, tu + 1);
    g.save(); g.globalAlpha = a; fill(g, poly([[690, BX_G - 90 + bob], [740, BX_G - 170 + bob], [790, BX_G - 90 + bob]]), '#ffd890'); fill(g, box(724, BX_G - 90 + bob, 32, 80), '#ffd890'); g.restore();
  } }); shade(c, .07);
}
function bx_toss(c, t, d, T) {
  const lift = ease(seg(t, .15, .8)) * 120 - ease(seg(t, d - .6, d)) * 0, tilt = ease(seg(t, .6, d)) * .5, cam = nsCamO(540, lerp(1230, 1160, ease(seg(t, 0, d))), lerp(1.25, 1.55, ease(seg(t, 0, d))));
  bxWorld(c, cam, t, { mode: 'dusk', lampX: [100, 1000], mid: g => {
    fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.35)'); bxCrate(g, 540, BX_G - lift, { rot: tilt });
    for (const [x, o, face, e] of [[330, 'bxWorker', 1, 'joy'], [750, 'bxWorker2', -1, 'smile']]) { const k = face; bxPer(g, x, BX_G, .62, Object.assign(bxE('watch', t, e, .8, { ph: x }), { handF: [112 * 1, -230 - lift / .62 * .9], handB: [110, -250 - lift / .62 * .9], lean: .06 }), o, face); }
  } }); shade(c, .08); chip(c, bxWin(t, T.at('Nobody') - .1, d, .25, .1), 'NOBODY LISTENED', '#ff9070', 330, 100);
}
function bx_journey(c, t, d, T) {
  const tw = T.at('wagon'), tr = T.at('train'), tb = T.at('steamboat'), SX = [640, 2000, 3360], gr = x => x < 1250 ? 0 : x < 2650 ? 1 : 2;
  const pos = (() => { // crate x,y by phase
    const a = ease(seg(t, .05, tw)), b = ease(seg(t, tw + .08, tr)), c2 = ease(seg(t, tr + .08, tb));
    if (t < tw + .08) return [lerp(300, SX[0], a), BX_G - 224 * 0 - 330 - Math.sin(a * Math.PI) * 220 * (a < 1 ? 1 : 0) + (a >= 1 ? 0 : 0) - 0, a];
    if (t < tr + .08) return [lerp(SX[0], SX[1], b), BX_G - 330 + (270 - 330 + 330 - 270) * 0 - Math.sin(b * Math.PI) * 240 + b * 70, b];
    return [lerp(SX[1], SX[2], c2), BX_G - 270 - Math.sin(c2 * Math.PI) * 240 + c2 * 140, c2];
  })();
  const cx = pos[0], cy = pos[1], cam = nsCamO(cx, cy + 70, 1.3, Math.sin(t * 3) * .02);
  bxWorld(c, cam, t, { mode: 'day', ground: g => { bxCobbles(g, BX_G, t); g.save(); g.beginPath(); g.rect(1250, BX_G - 600, 1400, 1400); g.clip(); bxRails(g, BX_G, t); g.restore(); g.save(); g.beginPath(); g.rect(2650, BX_G - 600, 2000, 1400); g.clip(); bxWater(g, BX_G, t); g.restore(); fill(g, box(2600, BX_G - 10, 80, 30), '#4a3018'); }, mid: g => {
    bxWagon(g, SX[0] - 110, BX_G, t, { run: t < tw + .5 ? .6 : 0 }); bxTrain(g, SX[1] - 100, BX_G, t, { run: t > tr - .3 ? .8 : .1 }); bxBoat(g, SX[2], BX_G + 120, t);
    bxPer(g, 300 - 140, BX_G + 20, .62, Object.assign(bxE('watch', t, 'smile', .8, { ph: 1 }), { handF: [100, -300 - Math.sin(seg(t, 0, tw) * Math.PI) * 200] }), 'bxWorker', 1);
    const rest = pos[2] >= .999; g.save(); g.translate(cx, cy); fill(g, oval(0, 0, 0, 0), '#000'); g.restore(); bxCrate(g, cx, cy, { rot: Math.sin(pos[2] * Math.PI) * -.5 + (t > tr + .08 ? Math.sin(pos[2] * Math.PI) * .3 : 0) });
  } }); shade(c, .06);
  chip(c, bxWin(t, tw - .15, tr - .15, .2, .1), 'WAGON', '#ffd890', 330, 130); chip(c, bxWin(t, tr - .1, tb - .1, .2, .1), 'TRAIN', '#ffd890', 330, 130); chip(c, bxWin(t, tb - .1, d, .2, .05), 'STEAMBOAT', '#ffd890', 330, 130);
}
function bx_upside(c, t, d, T) {
  const tu = T.at('upside'), td = T.at('down'), rot = ease(seg(t, tu - .1, td + .45)) * Math.PI, sh = Math.max(0, 1 - Math.abs(t - (td + .45)) / .15) * 8;
  const cam = nsCamO(540 + Math.sin(t * 80) * sh, 1388 + sh, 2.7);
  bxWorld(c, cam, t, { mode: 'night', mid: g => { g.save(); g.translate(540, BX_G - 112); g.rotate(rot); bxInside(g, 0, 112, { items: true, mood: 'strain', t, flush: ease(seg(t, tu, d)) }); g.restore(); fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.35)'); } });
  shade(c, .1); chip(c, bxWin(t, tu - .1, d, .2, .1), 'UPSIDE DOWN', '#ff9070', 330, 130);
}
function bx_hang(c, t, d, T) {
  const th = T.at('hung'), te = T.at('eyes'), tb = T.at('burning'), tx = T.at('burst'), u = ease(seg(t, 0, d)), ka = clamp(seg(t, th, tx));
  bxBack(c, t, 'dark'); c.save(); c.translate(540, 960); c.rotate(Math.PI); c.translate(-540, -960);
  sbCU(c, t, { x: 540, y: 960 + 20, s: lerp(2.4, 3.4, u), mode: 'arms', outfit: 'bxHenry', face: 1, tilt: Math.sin(t * 20) * .004 * ka, emo: ka > .55 ? 'pain' : 'strain', k: lerp(.6, 1, ka), po: { ph: 3 }, fx: p => { p.head.flush = ka; p.head.sweat = ka > .3 ? 1 : 0; p.head.tear = ka > .5 ? 1 : 0; } }); c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; const g = c.createRadialGradient(540, 960, 200, 540, 960, 1100); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, `rgba(${255 - ka * 90},${255 - ka * 230},${255 - ka * 230},1)`); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
  const pul = Math.max(0, Math.sin(t * (6 + ka * 6))) * ka * .35; if (pul > 0) { c.save(); c.globalCompositeOperation = 'lighter'; fill(c, box(0, 0, W, H), `rgba(160,0,0,${pul * .4})`); c.restore(); } shade(c, .12);
  chip(c, bxWin(t, th - .1, te - .1), 'HUNG BY HIS HEAD', '#ff9070', 330, 100); chip(c, bxWin(t, te - .05, d, .2, .05), 'EYES BURNING', '#ff6a5a', 330, 100);
}
function bx_still(c, t, d, T) {
  const ts = T.at('shout'), tm = T.at('move'), cam = bxCam(t, [[0, 540, 1390, 2.4], [ts, 550, 1385, 3.5], [tm, 545, 1425, 3.0], [d, 540, 1400, 3.3]]);
  bxWorld(c, cam, t, { mode: 'night', mid: g => { fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxInside(g, 540, BX_G, { items: true, mood: 'terror', t, dark: true, flush: .2 }); for (const hx of [-80, 0, 80]) { g.save(); g.globalCompositeOperation = 'lighter'; const gg = g.createLinearGradient(540 + hx, BX_G - 224, 540 + hx + 40, BX_G); gg.addColorStop(0, 'rgba(255,220,150,.25)'); gg.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gg; g.beginPath(); g.moveTo(540 + hx - 2, BX_G - 224); g.lineTo(540 + hx + 2, BX_G - 224); g.lineTo(540 + hx + 50, BX_G); g.lineTo(540 + hx + 20, BX_G); g.fill(); g.restore(); } } });
  shade(c, .16); chip(c, bxWin(t, ts - .1, tm - .1), 'NO SOUND', '#ffd890', 330, 130); chip(c, bxWin(t, tm - .1, d), 'NO MOVEMENT', '#ffd890', 330, 110);
}
function bx_voices(c, t, d, T) {
  const t1 = T.at('Every'), t2 = T.at('voice'), t3 = T.at('outside'), te = T.at('end'), cam = bxCam(t, [[0, 640, 1300, 1.6], [t2, 640, 1320, 1.8], [d, 640, 1300, 1.9]]);
  const man = (g, t0, t1x, y, s, o, ph) => { const u = seg(t, t0, t1x), x = lerp(-300, 1500, u); if (u <= 0 || u >= 1) return; bxPer(g, x, y, s, bxP('march', t, { wph: t * 1.3 + ph }), 'bxSil', 1); glow(g, x - 60, y - 340 * s, 180, '255,200,120', .15); };
  bxWorld(c, cam, t, { mode: 'night', lampX: [200, 1000], mid: g => {
    fill(g, oval(640, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxCrate(g, 640, BX_G); glow(g, 640, BX_G - 160, 380, '255,200,120', .12);
    man(g, t1 - .4, t1 + 1.1, BX_G - 20, .6, 0, 1); man(g, t2 - .3, t2 + 1.3, BX_G + 20, .68, 0, 3); man(g, t3 - .3, t3 + 1.5, BX_G + 40, .76, 0, 5);
  } }); shade(c, .16);
  const h = Math.max(0, 1 - Math.abs(t - te) / .25); if (h > 0) { c.save(); c.globalCompositeOperation = 'lighter'; fill(c, box(0, 0, W, H), `rgba(160,10,10,${.18 * h})`); c.restore(); }
}
function bx_cough(c, t, d, T) {
  const tc = T.at('cough'), tw = T.at('wrong'), ts = T.at('sound'), u = ease(seg(t, 0, d)), k = ease(seg(t, tc - .1, tc + .3));
  bxBack(c, t, 'dark'); const sy = 900, s = lerp(3.2, 3.9, u);
  sbCU(c, t, { x: 540, y: sy, s, mode: 'arms', outfit: 'bxHenry', face: 1, emo: k > .5 ? 'strain' : 'fear', k: .9, po: { ph: 4 }, fx: p => { p.head.sweat = 1; p.head.lx = lerp(0, -.5, seg(t, tw, ts)); } });
  const hx = 540 + 30 * s * .5, hy = sy + 120 * s * .5 + 10; cel(c, oval(hx, hy, 80 * s * .45, 44 * s * .45), { base: '#9a6642', shade: '#64402a', light: [-.5, -.8], depth: 8, lw: 6 }); for (let i = 0; i < 4; i++) line(c, [[hx - 50 + i * 28, hy - 8], [hx - 44 + i * 28, hy + 22]], 'rgba(40,20,10,.5)', 4, 1, false);
  const sw = ease(seg(t, tw, ts + .6)); if (sw > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const x0 = lerp(1100, 100, sw); const gg = c.createLinearGradient(x0, 0, x0 - 400, 700); gg.addColorStop(0, 'rgba(255,220,150,.55)'); gg.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = gg; c.beginPath(); c.moveTo(x0 - 30, 0); c.lineTo(x0 + 30, 0); c.lineTo(x0 - 360, 1200); c.lineTo(x0 - 520, 1200); c.fill(); c.restore(); }
  shade(c, .18); chip(c, bxWin(t, tc - .1, d, .2, .05), 'ONE COUGH', '#ff9070', 330, 130);
}
function bx_office(c, t, d, T) {
  const t27 = T.at('Twenty-seven'), tp = T.at('Philadelphia'), cam = bxCam(t, [[0, 540, 650, 1.0], [tp - .3, 540, 1000, 1.2], [d, 600, 1260, 1.6]]);
  bxWorld(c, cam, t, { mode: 'dawn', noRow: true, lampX: [-300, 1300], mid: g => {
    bxFacade(g, 160, BX_G - 920, 760, 920, { base: ['#8a4a3a', '#552a20'], rows: 2, cols: 3, seed: 2, lit: (r, k) => r === 1 }); bxDoor(g, 540, BX_G, 200, 340); cel(g, box(300, BX_G - 480, 480, 70, 4), { base: '#e8dcc0', shade: '#a89c80', light: [-.5, -.8], depth: 3, lw: 4 }); bxText(g, 'ANTI-SLAVERY OFFICE', 540, BX_G - 428, 40, '#2a1a10');
    cel(g, box(950, BX_G - 160, 20, 160, 3), { base: '#2a2c34', shade: '#0e0e12', light: [-.5, -.8], depth: 3, lw: 4 });
    fill(g, oval(540, BX_G + 6, 220, 16), 'rgba(0,0,0,.35)'); const arr = ease(seg(t, 0, 1.4)), cx = lerp(1000, 640, arr);
    cel(g, box(cx - 160, BX_G - 90, 320, 26, 4), { base: '#6a4a2a', shade: '#2a1a0c', light: [-.5, -.8], depth: 5, lw: 4 }); for (const wx of [-90, 90]) { g.save(); g.translate(cx + wx, BX_G - 56); g.rotate(cx * .02); cel(g, circle(0, 0, 56), { base: '#5a3a22', shade: '#24160a', light: [-.5, -.8], depth: 5, lw: 5 }); for (let k = 0; k < 6; k++) line(g, [[0, 0], [Math.cos(k * 1.047) * 54, Math.sin(k * 1.047) * 54]], '#2a1a0e', 4, 1, false); g.restore(); }
    bxCrate(g, cx, BX_G - 90, { label: false });
  } }); shade(c, .06);
  chip(c, bxWin(t, t27 - .1, tp - .3), '27 HOURS', '#ffd890', 330, 150); chip(c, bxWin(t, tp - .1, d, .3, .1), 'PHILADELPHIA', '#ffd890', 330, 110);
}
function bxCrowd(g, t, o = {}) {
  const spec = [[330, 'bxMcKim', 1, 'determined', 0, .62], [215, 'bxStill', 1, 'fear', 2, .58], [750, 'bxSmith', -1, 'awe', 4, .62], [880, 'bxFriend', -1, 'fear', 6, .58], [440, 'bxWorker', 1, 'surprise', 8, .5], [660, 'bxWorker2', -1, 'surprise', 9, .5]];
  for (const [x, out, face, e, ph, sc] of spec) { const y = BX_G - (.62 - sc) * 200, ex = o.emo && o.emo[out] || e; bxPer(g, x, y, sc, (o.pose && o.pose[out]) || bxE('watch', t, ex, .9, { ph }), out, face); }
}
function bx_crowd(c, t, d, T) {
  const tb = T.at('crowbar'), cam = bxCam(t, [[0, 540, 1240, 1.5], [tb - .3, 500, 1260, 1.8], [tb + .3, 430, 1300, 2.8], [d, 425, 1300, 3.0]]);
  bxWorld(c, cam, t, { mode: 'dawn', noRow: false, lampX: [-100, 1100], mid: g => {
    fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.35)'); cel(g, box(380, BX_G - 90, 320, 26, 4), { base: '#6a4a2a', shade: '#2a1a0c', light: [-.5, -.8], depth: 5, lw: 4 }); bxCrate(g, 540, BX_G - 90, { label: false, nails: 5 });
    const pose = { bxMcKim: Object.assign(bxE('watch', t, 'determined', 1, { ph: 0 }), { handF: [150, -330] }) }; bxCrowd(g, t, { pose }); bxBar(g, 330 + 150 * .62, BX_G - 330 * .62, -.45, 176);
  } }); shade(c, .08);
}
function bx_pry(c, t, d, T) {
  const tp = T.at('pried'), tl = T.at('lid'), k = ease(seg(t, tp - .1, tp + .5)), pop = ease(seg(t, tp + .5, tp + .9)), cam = nsCamO(540, lerp(1290, 1250, seg(t, 0, d)), lerp(2.2, 2.0, seg(t, 0, d)));
  bxWorld(c, cam, t, { mode: 'dawn', mid: g => {
    cel(g, box(380, BX_G - 90, 320, 26, 4), { base: '#6a4a2a', shade: '#2a1a0c', light: [-.5, -.8], depth: 5, lw: 4 });
    if (pop < .01) bxCrate(g, 540, BX_G - 90, { label: false, nails: 5 }); else { bxOpenBack(g, 540, BX_G - 90, { lid: pop * 2.0 }); bxCrate(g, 540, BX_G - 90, { label: false }); }
    bxBar(g, 380 + 14, BX_G - 90 - 214 - (1 - k) * 0, lerp(-.5, -1.1, k) - pop * .2, 150);
    bxPer(g, 250, BX_G, .62, Object.assign(bxE('watch', t, 'determined', 1, { ph: 0 }), { handF: [120 + k * 20, -420 + k * 60] }), 'bxMcKim', 1);
    if (pop > 0 && pop < .8) for (let i = 0; i < 6; i++) fill(g, circle(540 - 120 + i * 50 + Math.sin(i) * 10, BX_G - 90 - 260 - pop * 120 - i * 6, 5), '#c8c8d0', 1 - pop);
  } }); shade(c, .07);
}
function bx_hush(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1330, 1.7], [d, 540, 1180, 2.5]]);
  bxWorld(c, cam, t, { mode: 'dawn', mid: g => {
    fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.35)'); cel(g, box(380, BX_G - 90, 320, 26, 4), { base: '#6a4a2a', shade: '#2a1a0c', light: [-.5, -.8], depth: 5, lw: 4 });
    bxOpenBack(g, 540, BX_G - 90, { lid: 2.0, head: true }); bxCrate(g, 540, BX_G - 90, { label: false });
    for (const [x, out, face, e, ph] of [[300, 'bxMcKim', 1, 'fear', 0], [780, 'bxStill', -1, 'fear', 2], [160, 'bxSmith', 1, 'awe', 4], [920, 'bxFriend', -1, 'fear', 6]]) bxPer(g, x, BX_G, .62, bxE('watch', t, e, 1, { ph }), out, face);
  } }); shade(c, .1);
  chip(c, bxWin(t, T.at('nothing') - .1, d, .25, .01), 'NOTHING MOVED', '#ffd890', 330, 110);
}
function bx_rise(c, t, d, T) {
  const tr = T.at('rose'), ts = T.at('smiled'), th = T.at('how'), u = ease(seg(t, tr - .15, tr + 1.0)), cam = bxCam(t, [[0, 540, 1300, 1.7], [tr + .8, 540, 1000, 2.0], [d, 540, 1040, 1.9]]);
  bxWorld(c, cam, t, { mode: 'dawn', mid: g => {
    fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.35)'); cel(g, box(380, BX_G - 90, 320, 26, 4), { base: '#6a4a2a', shade: '#2a1a0c', light: [-.5, -.8], depth: 5, lw: 4 });
    bxOpenBack(g, 540, BX_G - 90, { lid: 2.0 });
    const up = BX_G - 90 + 20 + (1 - u) * 330; g.save(); g.beginPath(); g.rect(-3000, -3000, 9000, 3000 + BX_G - 90 - 40); g.clip(); bxPer(g, 540, up, .62, bxE('watch', t, t > ts ? 'joy' : 'relief', 1, { ph: 1 }), 'bxHenry', 1); g.restore();
    bxCrate(g, 540, BX_G - 90, { label: false });
    for (const [x, out, face, ph] of [[300, 'bxMcKim', 1, 0], [770, 'bxStill', -1, 2], [150, 'bxSmith', 1, 4], [900, 'bxFriend', -1, 6]]) bxPer(g, x, BX_G, .62, bxE('watch', t, t < tr ? 'fear' : 'shock', 1, { ph }), out, face);
    const ba = bxWin(t, th - .1, d, .25, .01); if (ba > 0) { g.save(); g.globalAlpha = ba; bxBubble(g, 600, BX_G - 600, 440, ['HOW DO YOU DO,', 'GENTLEMEN?'], 40); g.restore(); }
  } }); shade(c, .06);
}
function bx_sing(c, t, d, T) {
  const tt = T.at('thanks'), cam = bxCam(t, [[0, 560, 1100, 1.9], [tt - .4, 560, 1080, 1.8], [d, 560, 880, 1.3]]), ar = ease(seg(t, .2, .9));
  bxWorld(c, cam, t, { mode: 'dawn', mid: g => {
    fill(g, oval(560, BX_G + 6, 100, 12), 'rgba(0,0,0,.35)'); cel(g, box(220, BX_G - 90, 320, 26, 4), { base: '#6a4a2a', shade: '#2a1a0c', light: [-.5, -.8], depth: 5, lw: 4 }); bxOpenBack(g, 380, BX_G - 90, { lid: 2.0 }); bxCrate(g, 380, BX_G - 90, { label: false });
    const hp = Object.assign(bxE('watch', t, 'joy', 1, { ph: 1 }), { handF: [lerp(70, 120, ar), lerp(-420, -640, ar)], handB: [lerp(-30, -60, ar), lerp(-410, -620, ar)] }); hp.head.open = .5 + .4 * Math.sin(t * 7); hp.head.rot = (hp.head.rot || 0) - .12 * ar;
    bxPer(g, 560, BX_G, .62, hp, 'bxHenry', 1);
    for (const [x, out, face, e, ph] of [[300 + 520, 'bxMcKim', -1, 'cry', 0], [930, 'bxStill', -1, 'relief', 2], [170, 'bxSmith', 1, 'cry', 4], [780, 'bxFriend', -1, 'joy', 6]]) bxPer(g, x + (x < 400 ? 0 : 200) * 0, BX_G + (x > 700 ? 20 : 0), .6, bxE('watch', t, e, 1, { ph }), out, face);
    for (let i = 0; i < 7; i++) { const u = (t * .45 + i / 7) % 1, nx = 580 + Math.sin(i * 2.3 + t) * 140, ny = BX_G - 700 - u * 420; g.save(); g.globalAlpha = Math.sin(u * Math.PI) * .9; fill(g, oval(nx, ny, 14, 10), '#fff2c0'); line(g, [[nx + 12, ny], [nx + 12, ny - 38]], '#fff2c0', 4, 1, false); line(g, [[nx + 12, ny - 38], [nx + 30, ny - 28]], '#fff2c0', 4, 1, false); g.restore(); }
    glow(g, 560, BX_G - 700, 600, '255,220,160', .22 * ar);
  } }); shade(c, .05);
}
function bx_final(c, t, d, T) {
  const u = ease(seg(t, 0, d)), cam = nsCamO(560, lerp(1160, 1000, u), lerp(1.45, .78, u)), th = T.at('Box') - .3;
  bxWorld(c, cam, t, { mode: 'dawn', lampX: [-200, 1500], mid: g => {
    fill(g, oval(560, BX_G + 6, 100, 12), 'rgba(0,0,0,.35)'); cel(g, box(80, BX_G - 90, 320, 26, 4), { base: '#6a4a2a', shade: '#2a1a0c', light: [-.5, -.8], depth: 5, lw: 4 }); bxOpenBack(g, 240, BX_G - 90, { lid: 2.0 }); bxCrate(g, 240, BX_G - 90, { label: false });
    bxPer(g, 560, BX_G, .62, Object.assign(bxE('watch', t, 'joy', 1, { ph: 1 }), { handF: [80, -470] }), 'bxHenry', 1);
    for (const [x, out, face, ph] of [[790, 'bxMcKim', -1, 0], [930, 'bxStill', -1, 2], [400, 'bxSmith', 1, 4], [1060, 'bxFriend', -1, 6], [-60, 'bxWorker', 1, 8]]) bxPer(g, x, BX_G + (ph % 4) * 10, .6, bxE('watch', t, 'joy', .8, { ph }), out, face);
  } }); shade(c, .05);
  chip(c, bxWin(t, th - .1, T.at('freedom') - .2, .3, .2), 'HENRY "BOX" BROWN', '#ffd890', 330, 96);
  c.save(); const q = ease(seg(t, T.at('freedom') - .3, T.at('freedom') + .6)); c.fillStyle = vgrad(c, 1100, 1920, [[0, 'rgba(20,10,10,0)'], [.5, `rgba(20,10,10,${.75 * q})`], [1, `rgba(20,10,10,${.75 * q})`]]); c.fillRect(0, 1100, W, 820); c.restore(); endCard(c, t, d, T);
}
{
  const amb = (d, g = .08) => ['wash', 0, g, 0, d], hrt = (d, g = .1) => ['heart', 0, g, 0, d], S = (draw, cues) => ({ draw, cues });
  Object.assign(SHOT_LIBRARY, {
    bx_crate: S(bx_crate, (T, d) => [amb(d, .09), ['rise', 0, .06, 0, d], ['hit', T.at('mailed'), .12]]),
    bx_climb: S(bx_climb, (T, d) => [amb(d), ['step', .3, .1], ['step', .7, .1], ['step', 1.1, .1], ['wood', T.at('feet') + .4, .12]]),
    bx_supplies: S(bx_supplies, (T, d) => [amb(d, .06), ['pour', T.at('water'), .08, 0, .5], ['wood', T.at('biscuits'), .08], ['scratch', T.at('drill'), .1, 0, .6], ['shimmer', T.at('holes') + .1, .1]]),
    bx_nail: S(bx_nail, (T, d) => [amb(d, .07), ['wood', T.at('nailed'), .3], ['wood', T.at('lid'), .3], ['thud', T.at('shut'), .34], ['hit', T.at('shut'), .16]]),
    bx_richmond: S(bx_richmond, (T, d) => [amb(d), ['step', .3, .08], ['step', .75, .08], ['step', 1.2, .08], ['step', 1.65, .08], ['step', 2.1, .08], ['birds', 0, .04, 0, d]]),
    bx_sold: S(bx_sold, (T, d) => [amb(d, .07), ['creak', .3, .1], ['hit', T.at('sold'), .12], ['step', 1.2, .08]]),
    bx_plan: S(bx_plan, (T, d) => [amb(d, .06), hrt(d, .1)]),
    bx_map: S(bx_map, (T, d) => [amb(d, .06), ['rise', 0, .06, 0, d], ['hit', T.at('three'), .1]]),
    bx_label: S(bx_label, (T, d) => [amb(d), ['shimmer', T.at('this'), .1], ['hit', T.at('up'), .1]]),
    bx_toss: S(bx_toss, (T, d) => [amb(d), ['whoosh', .5, .1], ['thud', d - .3, .16]]),
    bx_journey: S(bx_journey, (T, d) => [amb(d, .07), ['whoosh', .1, .1], ['thud', T.at('wagon'), .2], ['whoosh', T.at('wagon') + .1, .1], ['thud', T.at('train'), .2], ['whoosh', T.at('train') + .1, .1], ['splash', T.at('steamboat'), .16], ['thud', T.at('steamboat'), .14]]),
    bx_upside: S(bx_upside, (T, d) => [amb(d, .06), ['creak', T.at('upside'), .14], ['thud', T.at('down') + .45, .26], hrt(d, .12)]),
    bx_hang: S(bx_hang, (T, d) => [amb(d, .05), hrt(d, .16), ['rise', 0, .06, 0, d]]),
    bx_still: S(bx_still, (T, d) => [amb(d, .04), hrt(d, .12)]),
    bx_voices: S(bx_voices, (T, d) => [amb(d, .05), hrt(d, .14), ['step', T.at('Every'), .12], ['step', T.at('Every') + .4, .12], ['step', T.at('voice'), .14], ['step', T.at('voice') + .4, .14], ['step', T.at('outside'), .16], ['step', T.at('outside') + .4, .16], ['hit', T.at('end'), .18]]),
    bx_cough: S(bx_cough, (T, d) => [amb(d, .04), hrt(d, .18), ['wood', T.at('sound'), .2], ['scratch', T.at('wrong'), .1, 0, .6]]),
    bx_office: S(bx_office, (T, d) => [amb(d, .08), ['birds', 0, .06, 0, d], ['creak', .6, .1], ['shimmer', T.at('Twenty-seven'), .1]]),
    bx_crowd: S(bx_crowd, (T, d) => [amb(d, .07), ['birds', 0, .04, 0, d], hrt(d, .08), ['clunk', T.at('crowbar'), .12]]),
    bx_pry: S(bx_pry, (T, d) => [amb(d, .07), ['creak', T.at('pried'), .22], ['crash', T.at('pried') + .55, .22], ['hit', T.at('pried') + .55, .14]]),
    bx_hush: S(bx_hush, (T, d) => [amb(d, .05), hrt(d, .1)]),
    bx_rise: S(bx_rise, (T, d) => [amb(d, .08), ['rise', T.at('rose') - .2, .1, 0, 1.2], ['shimmer', T.at('smiled'), .14], ['birds', 0, .05, 0, d]]),
    bx_sing: S(bx_sing, (T, d) => [amb(d, .09), ['shimmer', 0, .1], ['rise', 0, .08, 0, d], ['birds', 0, .05, 0, d]]),
    bx_final: S(bx_final, (T, d) => [amb(d, .1), ['rise', 0, .08, 0, d], ['shimmer', T.at('freedom'), .16], ['birds', 0, .05, 0, d]], { endCard: true })
  });
  SHOT_LIBRARY.bx_final.endCard = true;
}
