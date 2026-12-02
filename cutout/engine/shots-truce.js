// The Christmas Truce of 1914. Directed in a small 3D camera: overhead shots that curve down to
// eye level, and soldiers who walk straight toward the lens. Close-ups only where the story needs a face.
'use strict';
Object.assign(CAST, {
  tommyA: { skin: ['#e8b896', '#bb7c60', '#7e4a38'], hair: ['#5a3a22', '#241408'], style: 'crop', cap: ['#767048', '#3d3a22'], moustache: 'trim', iris: ['#4a6a8a', '#142030'], jaw: .2, coat: ['#767048', '#3d3a22'], stubble: true, phase: .3 },
  tommyB: { skin: ['#f0c4a4', '#c88468', '#8a5242'], hair: ['#a8502a', '#5a2a14'], style: 'crop', cap: ['#767048', '#3d3a22'], iris: ['#5a7a5a', '#142014'], jaw: -.2, coat: ['#767048', '#3d3a22'], phase: 1.1 },
  fritzA: { skin: ['#ecc4a0', '#c28a68', '#8a5642'], hair: ['#c8a868', '#7a6030'], style: 'crop', pickel: true, moustache: 'walrus', iris: ['#5a86a8', '#162634'], jaw: .45, coat: ['#626c76', '#2c333b'], stubble: true, wrinkles: true, phase: .7 },
  fritzB: { skin: ['#f2cdb0', '#cc9272', '#8e5a46'], hair: ['#7a5a34', '#34240e'], style: 'crop', pickel: true, iris: ['#6a8a6a', '#162216'], jaw: -.1, coat: ['#626c76', '#2c333b'], phase: 1.8 },
  general: { skin: ['#ecc4a2', '#c48a70', '#8a5444'], hair: ['#bcbcc0', '#6a6a72'], style: 'crop', cap: ['#4a5a3a', '#222c1a'], brow: '#9a9aa0', moustache: 'walrus', iris: ['#5a4a38', '#1c1208'], jaw: .3, coat: ['#4a5a3a', '#222c1a'], wrinkles: true, phase: 1.4 }
});
const TR_UNI = {
  brit: { coat: ['#767048', '#3d3a22'], trouser: ['#6a6440', '#38341e'], who: ['tommyA', 'tommyB'], cap: '#767048', pickel: false },
  ger: { coat: ['#626c76', '#2c333b'], trouser: ['#58626c', '#282e36'], who: ['fritzA', 'fritzB'], cap: '#33343c', pickel: true },
  gen: { coat: ['#4a5a3a', '#222c1a'], trouser: ['#3a4a30', '#1c2616'], who: ['general', 'general'], cap: '#4a5a3a', pickel: false }
};
const TR_LOOK = { key: '255,196,130', rim: '120,160,255', side: -1 };
const TR_SNOW = '#c4cfe2', TR_MUD = '#3a2a22', TR_BAG = ['#8a7c60', '#6a5e46', '#4a4030'];

// ---- a front-facing soldier: feet at the origin, about 390 units tall --------------------
function trFigure(c, t, a, near) {
  const u = TR_UNI[a.uni || 'brit'], ph = a.ph || 0, walk = a.walk === undefined ? 1 : a.walk;
  const sw = Math.sin(ph) * walk, L = { light: [-.7, -.7] }, back = !!a.back, bob = -Math.abs(Math.sin(ph)) * 7 * walk;
  const dig = a.dig ? Math.sin(t * 4 + ph) : 0;
  fill(c, oval(0, 4, 96, 20), '#000000', .3);
  c.save(); c.translate(0, bob);
  for (const side of [-1, 1]) {
    const m = side < 0 ? sw : -sw, lift = Math.max(0, m), fx = side * 30, fy = -lift * 34;
    cel(c, smooth([[side * 4, -190, 1], [side * 52, -190, 1], [fx + side * 20, fy - 28], [fx - side * 20, fy - 28]]), { base: u.trouser[0], shade: u.trouser[1], ...L, depth: 12, lw: 4 });
    cel(c, oval(fx, fy - 10, 34 * (1 + lift * .25), 20 * (1 + lift * .25)), { base: '#2a1c14', shade: '#0c0806', ...L, depth: 8, lw: 3 });
  }
  // arms behind or in front of the coat as they swing
  const arm = (side, hx, hy) => {
    line(c, [[side * 62, -286], [hx, hy]], '#0a0d14', 36, 1, false); line(c, [[side * 62, -286], [hx, hy]], u.coat[0], 27, 1, false);
    fill(c, circle(hx, hy + 6, 17), back ? u.coat[1] : '#d8a080');
  };
  const hy0 = a.dig ? -170 - dig * 40 : -152;
  arm(-1, -92 - (a.dig ? -34 : 0) + sw * 4, hy0 - sw * 22 * (a.dig ? 0 : 1)); arm(1, 92 + (a.dig ? -34 : 0) + sw * 4, hy0 + sw * 22 * (a.dig ? 0 : 1));
  cel(c, smooth([[-62, -304, 1], [62, -304, 1], [86, -104], [-86, -104]]), { base: u.coat[0], shade: u.coat[1], ...L, depth: 16, lw: 5 });
  fill(c, box(-74, -200, 148, 14, 3), '#4a3018');
  if (!back) { for (let i = 0; i < 5; i++) fill(c, circle(0, -280 + i * 24, 4.5), '#d8b050'); fill(c, circle(0, -193, 9), '#d8b050'); }
  if (a.dig) { line(c, [[96, -160 - dig * 40], [140, -40 + dig * 70]], '#5a3c20', 10, 1, false); fill(c, poly([[118, -40 + dig * 70], [170, -40 + dig * 70], [160, 10 + dig * 70], [124, 10 + dig * 70]]), '#8a8a92'); }
  if (a.carry === 'lantern') { line(c, [[104, -178], [124, -150]], '#2a1c10', 6, 1, false); cel(c, box(104, -150, 44, 60, 6), { base: '#ffd070', shade: '#c08020', ...L, depth: 6, lw: 3 }); glow(c, 126, -120, 130, '255,170,70', .55 * flicker(t + (a.ph || 0))); }
  // head
  if (near && !back) {
    faceCU(c, t, 0, -326, .15, a.who || u.who[0], { noBody: true, mouth: a.mouth || 0, smile: a.smile || 0, open: a.open, tilt: a.tilt || 0, brow: a.brow || 0 }, TR_LOOK);
  } else if (back) {
    fill(c, oval(0, -334, 40, 46), CAST[a.who || u.who[0]].hair[0]); fill(c, oval(0, -312, 34, 12), '#d8a080'); fill(c, smooth([[-44, -346], [-40, -394], [0, -404], [40, -394], [44, -346], [0, -356]]), a.uni === 'ger' ? '#33343c' : u.cap);
    if (u.pickel) { fill(c, poly([[-5, -398], [5, -398], [0, -440]]), '#e0b84a'); }
  } else {
    fill(c, oval(0, -318, 44, 52), '#e8b896'); fill(c, smooth([[-48, -326], [-44, -386], [0, -396], [44, -386], [48, -326], [0, -344]]), u.cap);
    if (u.pickel) fill(c, poly([[-6, -392], [6, -392], [0, -440]]), '#e0b84a');
  }
  c.restore();
}
function trGlyph(c, a, k) { // the same soldier from straight above: shoulders, head, cap
  const u = TR_UNI[a.uni || 'brit'], r = a.r || 0;
  c.save(); c.rotate(r);
  fill(c, oval(3, 4, 104, 54), '#000000', .25);
  cel(c, oval(0, 0, 96, 46), { base: u.coat[0], shade: u.coat[1], light: [-.6, -.7], depth: 12, lw: 5 });
  cel(c, circle(0, -4, 46), { base: u.pickel ? '#33343c' : u.cap, shade: u.pickel ? '#121318' : u.coat[1], light: [-.6, -.7], depth: 10, lw: 5 });
  if (u.pickel) fill(c, circle(0, -4, 9), '#e0b84a');
  c.restore();
}

// ---- the world ---------------------------------------------------------------------------------
// o: { trees: 0..1 candles lit, flares, snow, actors:[...], extra:(items)=>{}, mood }
function trWorld(c, t, cam, o = {}) {
  const hz = p3horizon(cam), night = o.night !== false;
  // sky
  c.fillStyle = vgrad(c, Math.min(hz - 900, 0), Math.max(hz, 300), [[0, '#070c20'], [.7, '#1a2a56'], [1, '#4a5a86']]); c.fillRect(0, 0, W, H);
  if (hz > -200) { for (let i = 0; i < 70; i++) { const x = hash(i) * W, y = hz * hash(i + 3), a = .3 + hash(i + 9) * .6; if (y > 0) fill(c, circle(x, y, 1.5 + hash(i + 5) * 2), '#ffffff', a * (y < hz - 50 ? 1 : .3)); } if (hz > 80 && hz < 1900) { fill(c, circle(820, Math.max(60, hz - 520), 46), '#f4f0dc', .95); glow(c, 820, Math.max(60, hz - 520), 280, '200,220,255', .35); } }
  // ground
  c.fillStyle = vgrad(c, hz, hz + 1250, [[0, '#26345a'], [.35, '#4a5a86'], [1, '#7e8eb2']]); c.fillRect(0, Math.max(0, hz), W, H);
  const gp = (pts, col, al = 1) => p3poly(c, cam, pts.map(([x, z]) => [x, 0, z]), col, al);
  for (let i = 0; i < 160; i++) { const x = (hash(i) - .5) * 5200, z = -1500 + hash(i + 7) * 4700, w = 60 + hash(i + 2) * 160, l = 30 + hash(i + 4) * 90; gp([[x - w, z], [x + w, z], [x + w * .8, z + l], [x - w * .8, z + l]], i % 3 ? '#1e2c4c' : '#4a3c38', .4); }
  gp([[-4000, -420], [4000, -420], [4000, -20], [-4000, -20]], TR_MUD); gp([[-2600, -420], [2600, -420], [2600, -380], [-2600, -380]], '#1a1210');
  gp([[-4000, 1560], [4000, 1560], [4000, 1900], [-4000, 1900]], TR_MUD); gp([[-2600, 1860], [2600, 1860], [2600, 1900], [-2600, 1900]], '#1a1210');
  for (let k = 0; k < 11; k++) { const x = -1500 + k * 300 + hash(k) * 80; gp([[x, -330], [x + 50, -330], [x + 50, -30], [x, -30]], '#6a5030', .8); }
  for (const [x, z, r] of [[-500, 620, 150], [420, 900, 190], [-120, 1150, 130], [700, 560, 120]]) { gp(Array.from({ length: 14 }, (_, i) => [x + Math.cos(i / 14 * TAU) * r, z + Math.sin(i / 14 * TAU) * r * .7]), '#2a2430', .8); }
  // standing things, sorted far to near
  const items = [];
  const bb = (X, Z, H) => { const f = p3(cam, X, 0, Z), h = p3(cam, X, H, Z); return { f, h, k: f.k, sy: (f.y - h.y) / H }; };
  const add = (X, Z, fn) => items.push({ zc: p3(cam, X, 0, Z).zc, fn });
  for (const [z0, z1] of [[-20, 60], [1500, 1580]]) add(0, z0, () => p3box(c, cam, -2600, 2600, z0, z1, 84, ['#9a8c6a', '#6e6248', '#4e4430']));
  for (let k = 0; k < 14; k++) { const x = -1950 + k * 300; add(x, 80, () => { for (const z of [80, 1480]) { const b = bb(x, z, 130); if (b.k > 0) { c.save(); c.translate(b.f.x, b.f.y); c.scale(b.k, Math.max(.2, b.sy)); line(c, [[0, 0], [0, -130]], '#2a2018', 8, 1, false); line(c, [[-50, -120], [90, -80], [-50, -50], [90, -10]], '#8a8a92', 4, .8, false); c.restore(); } } }); }
  for (const [x, z] of [[-300, 640], [260, 760], [-60, 1000], [560, 1100], [-640, 900]]) add(x, z, () => { const b = bb(x, z, 120); c.save(); c.translate(b.f.x, b.f.y); c.scale(b.k, Math.max(.2, b.sy)); line(c, [[0, 0], [0, -120]], '#4a3418', 12, 1, false); line(c, [[-40, -90], [40, -90]], '#4a3418', 12, 1, false); c.restore(); });
  // candle trees along the German parapet
  const lit = o.trees === undefined ? 0 : o.trees;
  if (o.treeRow) for (let k = 0; k < (o.treeN || 9); k++) { const x = (k - ((o.treeN || 9) - 1) / 2) * (o.treeGap || 200) + (o.treeX || 0), z = o.treeZ === undefined ? 1530 : o.treeZ; add(x, z, () => trTree(c, t, bb(x, z, 190), lit, k)); }
  for (const a of (o.actors || [])) { if (a.vis === false) continue; add(a.X, a.Z, () => trActor(c, t, cam, a, bb(a.X, a.Z, 390))); }
  items.sort((p, q) => q.zc - p.zc);
  for (const it of items) if (it.zc > P3.NEAR) it.fn();
  if (o.after) o.after(c, cam);
  if (o.flares) for (const [i, x, z] of o.flares) { const u = ((t * .5 + hash(i)) % 1), p = p3(cam, x, 700 + u * 400, z); if (p.zc > 0) { glow(c, p.x, p.y, 420, '255,240,200', .55 * (1 - u)); fill(c, circle(p.x, p.y, 8), '#fffbe8', 1 - u); } }
}
function trTree(c, t, b, lit, k) {
  if (b.k <= 0) return;
  c.save(); c.translate(b.f.x, b.f.y); c.scale(b.k, Math.max(.25, b.sy));
  fill(c, oval(0, 2, 60, 12), '#000', .3); line(c, [[0, 0], [0, -30]], '#4a3418', 12, 1, false);
  for (let i = 0; i < 4; i++) cel(c, poly([[-80 + i * 14, -30 - i * 40], [80 - i * 14, -30 - i * 40], [0, -100 - i * 40]]), { base: '#1e4a34', shade: '#0c2418', light: [-.7, -.7], depth: 10, lw: 4 });
  fill(c, poly([[-82, -30], [-60, -44], [-40, -30]]), '#e8f0f8', .8);
  const f = clamp((lit - k * .07) * 4);
  for (let i = 0; i < 6; i++) { const x = -52 + (i % 3) * 52 + (i > 2 ? 26 : 0) - 26, y = -60 - Math.floor(i / 3) * 60; if (f > 0) { fill(c, box(x - 4, y - 14, 8, 14, 2), '#f8f0d8'); fill(c, oval(x, y - 22, 5, 9), '#ffc850', f); glow(c, x, y - 22, 80, '255,180,70', .8 * f * flicker(t * 1.3 + i + k)); } }
  c.restore();
}
function trActor(c, t, cam, a, b) {
  if (b.k <= 0) return;
  const g = p3top(cam);
  const px = b.f.x, py = b.f.y, near = b.k * 390 > 150;
  if (g < .98) { c.save(); c.globalAlpha *= 1 - g; c.translate(px, py); c.scale(b.k, Math.max(.16, b.sy)); trFigure(c, t, a, near); c.restore(); }
  if (g > .02) { c.save(); c.globalAlpha *= g; c.translate(b.h.x, b.h.y); c.scale(b.k, b.k); trGlyph(c, a, b.k); c.restore(); }
}

const trSnowOverlay = (c, t, n = 60, a = .7) => rnSnow(c, t, n, a);
// a file of soldiers on the march: positions as a function of time
function trFile(n, uni, f) { return Array.from({ length: n }, (_, i) => Object.assign({ uni, ph: i * 1.3 + hash(i) * 3, who: TR_UNI[uni].who[i % 2] }, f(i))); }

// ---- shots --------------------------------------------------------------------------------------
// 1. from straight overhead, the camera curves down to eye level behind the line
function trCrane(c, t, d, T) {
  const cam = p3cam(t, [[0, 3000, 87, 640, 0, 0], [d * .86, 1000, 7, 160, 205, 0], [d, 900, 6, 160, 210, 0]]);
  const actors = trFile(11, 'brit', i => { const z = 800 - ((t * 120 + i * 190) % 2000) + 600; return { X: Math.sin(i * 2.1) * 130, Z: z, ph: t * 5 + i * 1.3, uni: 'brit', walk: 1, r: Math.PI }; }).filter(a => a.Z > -300 && a.Z < 1300);
  trWorld(c, t, cam, { actors });
  rnSnow(c, t, 50, .6);
  shade(c, .3);
  chip(c, roPop(t, .2), 'WESTERN FRONT · 1914', '#ffc04d', 300, 84);
}
function trFaceCold(c, t, d, T) {
  efBokeh(c, t, '#0a1230', '#1c2c52', '120,160,255', 7, 18);
  const u = t / d;
  faceCU(c, t, 540 + Math.sin(t * 22) * 2, 1010, lerp(1.5, 1.7, u), 'tommyA', { open: .8, mouth: .1 + .1 * Math.max(0, Math.sin(t * 2.6)), worry: .5, brow: -.1, tilt: Math.sin(t * 17) * .006, blush: .5 }, TR_LOOK);
  for (let i = 0; i < 6; i++) { const q = ((t * .5 + i / 6) % 1); fill(c, circle(560 + Math.sin(q * 5 + i) * 30, 1160 - q * 320, 16 + q * 60), '#e8f0ff', .35 * (1 - q)); }
  rnSnow(c, t, 70, .8, 1.3);
  shade(c, .34);
}
function trWire(c, t, d, T) {
  const cam = p3cam(t, [[0, 900, 5, 700, 150, -80], [d, 700, 4, 950, 150, 80]]);
  const far = [-900, -560, -240, 80, 420, 760, 1100].map((x, i) => ({ X: x, Z: 1640, uni: 'ger', walk: 0, ph: i, who: TR_UNI.ger.who[i % 2] }));
  trWorld(c, t, cam, { flares: [[1, -200, 1300], [2, 400, 1500], [3, 100, 1000]], actors: far, after: (c, cam) => { for (let i = 0; i < 7; i++) { const b = (t * 3.1 + i * .43) % 1; if (b < .12) { const p = p3(cam, -900 + i * 300, 110, 1500); glow(c, p.x, p.y, 220 * p.k * 4, '255,220,140', 1 - b * 8); } } } });
  rnSnow(c, t, 60, .7);
  shade(c, .34);
}
function trTrees(c, t, d, T) {
  const cam = p3cam(t, [[0, 1500, 5, 1500, 185, 0], [d, 800, 4, 1500, 175, 40]]);
  const gers = [-640, -380, -150, 120, 360, 600].map((x, i) => ({ X: x, Z: 1640, uni: 'ger', walk: 0, ph: i, who: TR_UNI.ger.who[i % 2], smile: .2 }));
  trWorld(c, t, cam, { trees: seg(t, .2, d * .85) * 1.4, treeRow: true, treeN: 7, treeGap: 240, actors: gers });
  rnSnow(c, t, 60, .7);
  shade(c, .3);
  chip(c, roPop(t, .2), 'CANDLES ON LITTLE TREES', '#ffc04d', 300, 76);
}
function trSingFace(c, t, d, T) {
  efBokeh(c, t, '#1a1208', '#3a2610', '255,176,80', 11, 30);
  const m = Math.max(0, Math.sin(t * 7)) * .35 + .3;
  faceCU(c, t, 540, 1020, lerp(1.5, 1.66, t / d), 'fritzA', { open: .9, mouth: m, brow: .2, worry: .3, ly: -.2, lx: .15 }, { key: '255,176,80', rim: '255,200,120', side: -1 });
  glow(c, 540, 700, 700, '255,170,70', .16);
  rnSnow(c, t, 40, .6);
  shade(c, .3);
  chip(c, roPop(t, .12), 'SILENT NIGHT · IN GERMAN', '#ffc04d', 300, 74);
}
function trChoir(c, t, d, T) {
  const cam = p3cam(t, [[0, 1100, 6, -100, 190, -420], [d, 1100, 6, -100, 190, 420]]);
  const row = [-640, -420, -200, 20, 240, 460, 680].map((x, i) => ({ X: x, Z: -190 + (i % 2) * 70, uni: 'brit', walk: 0, ph: i * 1.7, who: TR_UNI.brit.who[i % 2], mouth: Math.max(0, Math.sin(t * 6 + i)) * .5 + .15, open: .9, tilt: Math.sin(t * 2 + i) * .03, carry: i % 3 === 1 ? 'lantern' : null }));
  trWorld(c, t, cam, { actors: row, trees: 1, treeRow: true, treeN: 5, treeGap: 360, treeZ: 1540 });
  rnSnow(c, t, 60, .7);
  shade(c, .3);
  chip(c, roPop(t, .2), 'THE BRITISH ANSWER', '#ffc04d', 300, 84);
}
function trSign(c, t, d, T) {
  const cam = p3cam(t, [[0, 1200, 4, 1500, 190, 0], [d, 700, 3, 1500, 215, 0]]);
  const rise = easeOut(seg(t, .3, d * .55));
  trWorld(c, t, cam, { trees: 1, treeRow: true, treeN: 5, treeGap: 360, treeX: 40, after: (c, cam) => {
    const z = 1530, h = lerp(70, 250, rise), p = p3(cam, 0, h, z), q = p3(cam, 0, 0, z);
    const k = p.k, w = 260 * k, hh = 150 * k;
    c.save(); c.translate(p.x, p.y);
    line(c, [[0, 0], [0, 150 * k * 1.7]], '#4a3418', 14 * k, 1, false);
    cel(c, box(-w / 2, -hh / 2, w, hh, 6 * k), { base: '#e8dcb8', shade: '#b8a878', light: [-.7, -.7], depth: 10 * k, lw: 4 * k });
    c.fillStyle = '#2a1c10'; c.textAlign = 'center'; c.font = `700 ${34 * k}px Impact, sans-serif`; c.fillText("YOU NO FIGHT", 0, -6 * k); c.fillText("WE NO FIGHT", 0, 38 * k);
    c.restore();
    for (const x of [-70, 70]) { const hp = p3(cam, x, h - 95, z - 20); fill(c, circle(hp.x, hp.y, 20 * hp.k), '#d8a080'); }
  }, actors: [{ X: 0, Z: 1640, uni: 'ger', walk: 0, ph: 0, who: 'fritzB', smile: .3 }] });
  rnSnow(c, t, 60, .7);
  shade(c, .3);
}
function trSignCU(c, t, d, T) {
  efBokeh(c, t, '#0a1230', '#1c2c52', '255,180,100', 4, 20);
  const s = lerp(1.0, 1.12, t / d), p = roPop(t, .05);
  c.save(); c.translate(540, 920); c.rotate(-.03 + Math.sin(t * 1.5) * .008); c.scale(s * (.9 + .1 * p), s * (.9 + .1 * p));
  cel(c, box(-420, -300, 840, 600, 18), { base: '#e8dcb8', shade: '#b8a878', light: [-.7, -.7], depth: 26, lw: 10, drop: 14 });
  c.strokeStyle = '#8a7848'; c.lineWidth = 6; c.strokeRect(-380, -260, 760, 520);
  c.fillStyle = '#2a1c10'; c.textAlign = 'center'; c.font = '700 118px Impact, sans-serif'; c.fillText('YOU NO FIGHT', 0, -20); c.fillText('WE NO FIGHT', 0, 120);
  c.restore();
  handCU(c, 190, 1480, -.2, 1.0, 'grip', { sleeve: ['#626c76', '#2c333b'], t });
  handCU(c, 890, 1500, .2, 1.0, 'grip', { sleeve: ['#626c76', '#2c333b'], t, mirror: true });
  rnSnow(c, t, 50, .8);
  shade(c, .3);
}
// 5. overhead to eye level again, as the two lines walk out toward each other
function trCrane2(c, t, d, T) {
  const cam = p3cam(t, [[0, 3700, 87, 780, 0, 0], [d * .8, 1250, 11, 560, 200, 0], [d, 1180, 8, 580, 205, 0]]);
  const gers = trFile(16, 'ger', i => { const s = i * .22, u = Math.max(0, t - s), z = Math.max(780, 1600 - u * 190); return { X: Math.sin(i * 2.3) * 520, Z: z, ph: t * 5 + i, vis: t > s, walk: z > 780 ? 1 : 0 }; });
  const brits = trFile(16, 'brit', i => { const s = i * .22 + .1, u = Math.max(0, t - s), z = Math.min(640, 40 + u * 190); return { X: Math.sin(i * 1.7 + 1) * 520, Z: z, ph: t * 5 + i, vis: t > s, walk: z < 640 ? 1 : 0, back: true, r: Math.PI }; });
  trWorld(c, t, cam, { actors: gers.concat(brits), trees: 1, treeRow: true, treeN: 9, treeGap: 280 });
  rnSnow(c, t, 50, .6);
  shade(c, .3);
  chip(c, roPop(t, .2), 'THEY CLIMB OUT', '#ffc04d', 300, 84);
}
function trMeetWide(c, t, d, T) {
  const cam = p3cam(t, [[0, 1100, 7, 560, 205, 0], [d, 900, 6, 600, 200, 30]]);
  const gers = [[-130, 760], [150, 740], [-420, 840], [420, 820], [10, 900]].map(([x, z], i) => ({ X: x, Z: z - Math.min(60, t * 30), uni: 'ger', ph: t * 4 + i, walk: t < 1 ? 1 : .15, who: TR_UNI.ger.who[i % 2], smile: .7 }));
  const brits = [[-200, 600], [100, 620], [-440, 560], [380, 570]].map(([x, z], i) => ({ X: x, Z: z + Math.min(60, t * 30), uni: 'brit', back: true, ph: t * 4 + i * 2, walk: t < 1 ? 1 : .15 }));
  trWorld(c, t, cam, { actors: gers.concat(brits) });
  rnSnow(c, t, 50, .6);
  shade(c, .3);
}
function trHands(c, t, d, T) {
  efBokeh(c, t, '#10182c', '#2a3452', '255,190,110', 8, 24);
  const u = ease(seg(t, 0, .45)), sh = Math.sin(t * 10) * 14 * (1 - ease(seg(t, d * .65, d))), yy = 900 + sh;
  const sk = ['#e8b896', '#bb7c60'], L = { light: [-.7, -.6] };
  // two forearms close in from the corners
  for (const side of [-1, 1]) {
    const cx = 540 + side * lerp(560, 130, u), col = side < 0 ? ['#767048', '#3d3a22'] : ['#626c76', '#2c333b'];
    c.save(); c.translate(cx, yy + 60); c.rotate(side * -.3);
    cel(c, smooth([[-130, 700, 1], [130, 700, 1], [110, 0], [-110, 0]]), { base: col[0], shade: col[1], ...L, depth: 22, lw: 7 });
    cel(c, box(-122, -40, 244, 80, 14), { base: '#f1ece0', shade: '#b8b2a2', ...L, depth: 8, lw: 5 });
    c.restore();
  }
  // the clasp: the German hand over the British
  c.save(); c.translate(540, 0);
  cel(c, smooth([[-210, yy - 70, 1], [20, yy - 120], [210, yy - 60, 1], [230, yy + 90], [30, yy + 130], [-200, yy + 80]]), { base: sk[0], shade: sk[1], ...L, depth: 26, lw: 8 });
  for (let i = 0; i < 4; i++) cel(c, box(40 + i * 8, yy - 100 + i * 52, 250 - i * 14, 50, 25), { base: sk[0], shade: sk[1], ...L, depth: 8, lw: 6 });
  cel(c, box(-210, yy - 150, 330, 62, 31), { base: sk[0], shade: sk[1], ...L, depth: 10, lw: 7 });
  c.restore();
  rnSnow(c, t, 50, .8);
  shade(c, .3);
  chip(c, roPop(t, .15), 'ENEMIES SHAKE HANDS', '#ffc04d', 300, 82);
}
function trTrade(c, t, d, T) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#3a2a1a'], [1, '#1a1008']]); c.fillRect(0, 0, W, H);
  glow(c, 540, 900, 900, '255,170,70', .2);
  cel(c, box(60, 760, 960, 700, 20), { base: '#7a5a34', shade: '#3a2814', light: [-.6, -.7], depth: 30, lw: 8 });
  for (let i = 1; i < 5; i++) line(c, [[60, 760 + i * 140], [1020, 760 + i * 140]], '#3a2814', 5, .5, false);
  const items = [['cig', 'cigarettes', 220, 1060, -1], ['choc', 'chocolate', 540, 1160, 1], ['photo', 'photos', 860, 1020, -1]];
  for (const [k, w, x, y, dir] of items) {
    const at = T.at(w), u = easeOut(seg(t, at - .1, at + .35)); if (u <= 0) continue;
    c.save(); c.translate(x + dir * (1 - u) * 600, y - (1 - u) * 50); c.rotate(dir * (1 - u) * .5 + (k === 'cig' ? -.1 : k === 'choc' ? .08 : .06));
    if (k === 'cig') { cel(c, box(-120, -80, 240, 160, 10), { base: '#e8e0cc', shade: '#a89c80', light: [-.6, -.7], depth: 14, lw: 6 }); fill(c, box(-120, -20, 240, 50, 0), '#b02a2a'); c.fillStyle = '#2a1c10'; c.font = '700 40px Impact'; c.textAlign = 'center'; c.fillText('CIGARETTES', 0, 20); }
    if (k === 'choc') { cel(c, box(-130, -90, 260, 180, 10), { base: '#5a2a14', shade: '#2a1208', light: [-.6, -.7], depth: 14, lw: 6 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) line(c, [[-130 + (i + 1) * 65, -90], [-130 + (i + 1) * 65, 90]], '#2a1208', 4, .8, false); line(c, [[-130, 0], [130, 0]], '#2a1208', 4, .8, false); fill(c, box(-130, -90, 90, 180, 10), '#c8a84a', .9); }
    if (k === 'photo') { cel(c, box(-120, -150, 240, 300, 6), { base: '#f2ead8', shade: '#c8bca0', light: [-.6, -.7], depth: 10, lw: 5 }); fill(c, box(-96, -126, 192, 190, 2), '#8a98b8'); fill(c, poly([[-96, 20], [96, 20], [96, 64], [-96, 64]]), '#dfe8f0'); cel(c, box(-50, -50, 100, 70, 2), { base: '#8a5a3a', shade: '#4a2a18', light: [-.6, -.7], depth: 8, lw: 3 }); fill(c, poly([[-62, -50], [0, -96], [62, -50]]), '#5a3a2a'); fill(c, box(-10, -30, 20, 50, 0), '#ffd070'); fill(c, circle(-76, 40, 12), '#d8a080'); fill(c, circle(76, 40, 12), '#d8a080'); }
    c.restore();
  }
  rnSnow(c, t, 30, .5);
  shade(c, .3);
  chip(c, roPop(t, .15), 'GIFTS FROM HOME', '#ffc04d', 300, 88);
}
// 7. pull up and away: both sides burying the dead, side by side
function trBury(c, t, d, T) {
  const cam = p3cam(t, [[0, 1150, 10, 700, 200, 0], [d, 3200, 72, 760, 0, 0]]);
  const ac = [];
  for (let i = 0; i < 12; i++) ac.push({ X: -560 + i * 100, Z: 700 + (i % 3) * 70, uni: i % 2 ? 'ger' : 'brit', ph: t * 4 + i, dig: true, walk: 0, who: TR_UNI[i % 2 ? 'ger' : 'brit'].who[i % 2], back: i % 4 === 0 });
  trWorld(c, t, cam, { actors: ac, after: (c, cam) => { for (let i = 0; i < 12; i++) { const x = -560 + i * 100 + 50, z = 840 + (i % 2) * 70; p3poly(c, cam, [[x - 28, 0, z], [x + 28, 0, z], [x + 28, 0, z + 120], [x - 28, 0, z + 120]], '#1a1210', .8); const p = p3(cam, x, 60, z + 20), q = p3(cam, x, 150, z + 20); line(c, [[p.x, p.y], [q.x, q.y]], '#e8e0cc', 10 * p.k, 1, false); line(c, [[p.x - 34 * p.k, lerp(p.y, q.y, .6)], [p.x + 34 * p.k, lerp(p.y, q.y, .6)]], '#e8e0cc', 10 * p.k, 1, false); } } });
  rnSnow(c, t, 40, .6);
  shade(c, .28);
}
function trGame(c, t, d, T) {
  const cam = p3cam(t, [[0, 2300, 80, 760, 0, 0], [d, 1000, 22, 700, 110, 0]]);
  const ac = []; for (let i = 0; i < 10; i++) { const a = t * 1.5 + i * .9; ac.push({ X: Math.cos(a) * 280 + (i % 2 ? 160 : -160), Z: 760 + Math.sin(a * 1.3) * 200, uni: i % 2 ? 'ger' : 'brit', ph: t * 7 + i, walk: 1, who: TR_UNI[i % 2 ? 'ger' : 'brit'].who[i % 2], mouth: .5, smile: .8, r: a }); }
  trWorld(c, t, cam, { actors: ac, after: (c, cam) => { const u = (t / d), bz = lerp(1000, 520, u), p = p3(cam, Math.sin(t * 2) * 90, 40 + Math.abs(Math.sin(t * 6)) * 60, bz), r = 40 * p.k; if (p.zc > 0) { fill(c, circle(p.x, p.y + r * .5, r * .9), '#000', .25); cel(c, circle(p.x, p.y, r), { base: '#f4f0e4', shade: '#b8b4a4', light: [-.7, -.7], depth: r * .3, lw: 3 }); } } });
  rnSnow(c, t, 40, .6);
  shade(c, .3);
  chip(c, roPop(t, .12), 'SOME SAY... FOOTBALL', '#ffc04d', 300, 80);
}
function trGeneral(c, t, d, T) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#2a1810'], [1, '#0c0806']]); c.fillRect(0, 0, W, H);
  cel(c, box(120, 260, 840, 600, 6), { base: '#cbb78a', shade: '#8a7a52', light: [-.6, -.7], depth: 16, lw: 8 });
  for (let i = 0; i < 6; i++) line(c, [[160 + i * 140, 300 + (i % 3) * 20], [220 + i * 130, 780 - (i % 2) * 40]], '#8a3a2a', 5, .6);
  line(c, [[180, 640], [540, 520], [900, 600]], '#2a4a7a', 6, .7); glow(c, 540, 700, 900, '255,170,70', .2);
  faceCU(c, t, 540, 1180, lerp(1.2, 1.34, t / d), 'general', { open: .9, frown: .6, squint: .25, brow: -.3, ly: .3 }, { key: '255,170,70', rim: '120,150,220', side: -1 });
  cel(c, box(-40, 1520, 1160, 480, 0), { base: '#4a2c16', shade: '#1e1008', light: [-.6, -.7], depth: 30, lw: 8 });
  chip(c, roPop(t, .12), 'THEN THE GENERALS HEAR', '#ff6a4c', 300, 80);
  shade(c, .3);
}
function trOrderCU(c, t, d, T) {
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#3a2412'], [1, '#150c06']]); c.fillRect(0, 0, W, H);
  const p = roPop(t, .05), s = lerp(1.0, 1.1, t / d);
  c.save(); c.translate(540, 940); c.rotate(-.02); c.scale(s * (.92 + .08 * p), s * (.92 + .08 * p));
  cel(c, box(-420, -520, 840, 1040, 8), { base: '#efe6cc', shade: '#c4b48c', light: [-.6, -.7], depth: 24, lw: 8, drop: 16 });
  c.fillStyle = '#2a2016'; c.textAlign = 'center'; c.font = '700 64px Courier New, monospace';
  ['ORDER OF THE DAY', '', 'NO CONTACT', 'WITH THE ENEMY.', '', 'THIS MUST NOT', 'HAPPEN AGAIN.'].forEach((l, i) => c.fillText(l, 0, -380 + i * 96));
  const st = easeOut(seg(t, d * .5, d * .5 + .25)); if (st > 0) { c.save(); c.translate(40, 330); c.rotate(-.18); c.scale((2 - st) * .85, (2 - st) * .85); c.globalAlpha = st; c.strokeStyle = '#b02a2a'; c.lineWidth = 12; c.strokeRect(-220, -70, 440, 140); c.fillStyle = '#b02a2a'; c.font = '700 110px Impact'; c.fillText('FORBIDDEN', 0, 38); c.restore(); }
  c.restore();
  glow(c, 540, 300, 900, '255,170,70', .16);
  shade(c, .3);
}
function trWar(c, t, d, T) {
  const cam = p3cam(t, [[0, 1700, 80, 760, 0, 0], [d, 3800, 88, 760, 0, 0]]);
  const ac = []; for (let i = 0; i < 18; i++) { const dirn = i % 2 ? 1 : -1; ac.push({ X: -700 + i * 80, Z: i % 2 ? 1620 : -130, uni: i % 2 ? 'ger' : 'brit', walk: 0, r: 0 }); }
  trWorld(c, t, cam, { actors: ac, after: (c, cam) => { for (let i = 0; i < 9; i++) { const f = (t * 2.2 + hash(i) * 5) % 1.4, x = (hash(i + 3) - .5) * 1800, z = 200 + hash(i + 8) * 1200, p = p3(cam, x, 0, z); if (f < .5) { glow(c, p.x, p.y, 280 * p.k * 6 * (f + .2), '255,170,70', 1 - f * 2); fill(c, circle(p.x, p.y, 30 * p.k * 6 * f), '#fff2c0', 1 - f * 2); } } for (let i = 0; i < 14; i++) { const b = (t * 6 + i * .37) % 1, z = i % 2 ? 1540 : 20, x = -700 + i * 100, p = p3(cam, x, 60, z); if (b < .15) glow(c, p.x, p.y, 120, '255,220,140', 1 - b * 6); } } });
  rnSnow(c, t, 40, .5);
  shade(c, .4);
  const yr = Math.min(1918, 1914 + Math.floor(seg(t, d * .25, d * .9) * 4.99));
  chip(c, roPop(t, .12), String(yr), '#ff6a4c', 300, 150);
}
function trLastOver(c, t, d, T) {
  const cam = p3cam(t, [[0, 850, 5, 900, 165, 0], [d, 3300, 78, 900, 0, 0]]);
  trWorld(c, t, cam, { trees: 1, treeRow: true, treeN: 9, treeGap: 260, treeZ: 900, actors: [] , after: (c, cam) => { for (let k = 0; k < 6; k++) { const x = -700 + k * 280, z = 640 + (k % 2) * 380; const b = p3(cam, x, 0, z), h = p3(cam, x, 190, z); trTree(c, t, { f: b, h, k: b.k, sy: (b.y - h.y) / 190 }, 1, k + 3); } } });
  rnSnow(c, t, 50, .6);
  shade(c, .26);
}
function trFinale(c, t, d, T) {
  const cam = p3cam(t + 6, [[0, 3300, 78, 900, 0, 0], [20, 3300, 78, 900, 0, 0]]);
  trWorld(c, t, cam, { trees: 1, treeRow: true, treeN: 9, treeGap: 260, treeZ: 900, actors: [] });
  rnSnow(c, t, 50, .6);
  shade(c, .36);
  c.fillStyle = vgrad(c, 1180, 1920, [[0, 'rgba(4,6,14,0)'], [.35, 'rgba(4,6,14,.82)'], [1, 'rgba(4,6,14,.7)']]); c.fillRect(0, 1180, W, 740);
  endCard(c, t, d, T);
}

Object.assign(SHOT_LIBRARY, {
  trCrane: { draw: trCrane, cues: (T, d) => [['wash', 0, .06, 0, d], ['rise', 0, .06, 0, d], ['step', d * .72, .08], ['step', d * .82, .08], ['step', d * .92, .08]] },
  trFaceCold: { draw: trFaceCold, cues: (T, d) => [['wash', 0, .08, 0, d], ['heart', .3, .1, 0, 1.4]] },
  trWire: { draw: trWire, cues: (T, d) => [['wash', 0, .07, 0, d], ['hit', .5, .12], ['hit', 1.2, .09]] },
  trTrees: { draw: trTrees, cues: (T, d) => [['shimmer', .3, .1], ['shimmer', .9, .1], ['shimmer', 1.5, .1], ['rise', 0, .06, 0, d]] },
  trSingFace: { draw: trSingFace, cues: (T, d) => [['rise', 0, .07, 0, d], ['shimmer', .2, .08]] },
  trChoir: { draw: trChoir, cues: (T, d) => [['rise', 0, .07, 0, d], ['shimmer', .6, .08]] },
  trSign: { draw: trSign, cues: (T, d) => [['wood', .4, .1], ['rise', 0, .05, 0, d]] },
  trSignCU: { draw: trSignCU, cues: (T, d) => [['thud', .05, .16], ['heart', .3, .1, 0, 1.4]] },
  trCrane2: { draw: trCrane2, cues: (T, d) => [['wash', 0, .05, 0, d], ['step', .6, .07], ['step', 1.2, .08], ['step', 1.8, .09], ['step', 2.4, .09], ['rise', 0, .06, 0, d]] },
  trMeetWide: { draw: trMeetWide, cues: (T, d) => [['step', .1, .08], ['step', .5, .08], ['shimmer', 1.2, .08]] },
  trHands: { draw: trHands, cues: (T, d) => [['thud', .4, .14], ['shimmer', .5, .1]] },
  trTrade: { draw: trTrade, cues: (T, d) => [['wood', T.at('cigarettes'), .1], ['wood', T.at('chocolate'), .1], ['shimmer', T.at('photos'), .1]] },
  trBury: { draw: trBury, cues: (T, d) => [['thud', .2, .1], ['thud', .7, .1], ['thud', 1.2, .1], ['rise', 0, .06, 0, d]] },
  trGame: { draw: trGame, cues: (T, d) => [['thud', .3, .1], ['thud', 1.0, .1], ['whoosh', 1.4, .1]] },
  trGeneral: { draw: trGeneral, cues: (T, d) => [['rise', 0, .06, 0, d], ['heart', .3, .1, 0, 1.2]] },
  trOrderCU: { draw: trOrderCU, cues: (T, d) => [['thud', d * .5 + .1, .3], ['scratch', 0, .06, 0, .4]] },
  trWar: { draw: trWar, cues: (T, d) => [['crash', .2, .16], ['hit', .6, .2], ['hit', 1.1, .2], ['crash', 1.6, .16], ['hit', 2.2, .2], ['wash', 0, .07, 0, d]] },
  trLastOver: { draw: trLastOver, cues: (T, d) => [['wash', 0, .06, 0, d], ['shimmer', .3, .1], ['rise', 0, .07, 0, d]] },
  trFinale: { draw: trFinale, endCard: true, cues: T => [['hit', T.at(T.p.after), .22], ['shimmer', .5, .1]] }
});
