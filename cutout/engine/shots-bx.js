// THE BOX (Henry "Box" Brown, 1849). 2.5D cutout. Characters stay dead centre; the camera glides to every thing the narrator names.
// SCALE BOOK (subject plane, ground line BX_G): 1 m = 294 px. People s=.62 (1.75 m = 515 px).
// Crate: 0.94 m long x 0.62 m wide x 0.76 m tall -> 276 x 182 x 224 px side view. Air holes 3 cm. Lid planks 2 cm.
// Doors 2.1 m = 618 px; windows 1.1 x 1.6 m; brick course 7.5 cm = 22 px; wagon bed 1.1 m high = 320 px, wheels 1.2 m = 350 px.
// Water bladder 0.35 m = 100 px; biscuit 8 cm = 24 px; gimlet 18 cm = 52 px.
'use strict';
const BX_G = 1500;
Object.assign(OUTFITS, { // 1849: trousers, waistcoats, frock coats, top hats
  bxHenry: Object.assign({}, OUTFITS.pxB, { style: 'shirt', coat: ['#e6dfca', '#a89f84'], legs: ['#4a403a', '#241e1a'], boot: ['#2a2018', '#120c08'], cap: ['#5a4a38', '#2c2218'], hair: ['#14100c', '#060404'], skin: ['#9a6642', '#64402a'], beard: null, scarf: null }),
  bxSmith: Object.assign({}, OUTFITS.pxA, { style: 'peacoat', coat: ['#2a2a32', '#121216'], legs: ['#2a2a30', '#121216'], boot: ['#1a1410', '#0a0806'], cap: null, tophat: true, hair: ['#5a4430', '#2a2016'], skin: ['#e6bc98', '#b27e5e'], beard: 'short', scarf: ['#7a2a2a', '#3a1010'] }),
  bxFriend: Object.assign({}, OUTFITS.pxB, { style: 'shirt', coat: ['#7a5a3a', '#44301c'], legs: ['#3a3430', '#1c1814'], boot: ['#2a2018', '#120c08'], cap: ['#3a3028', '#1c1610'], hair: ['#14100c', '#060404'], skin: ['#8a5a3a', '#58361e'], beard: 'moustache', scarf: null }),
  bxWorker: Object.assign({}, OUTFITS.pxC, { style: 'shirt', coat: ['#9a8a6a', '#5a4e38'], legs: ['#5a4a3a', '#2a221a'], boot: ['#2a2018', '#120c08'], cap: ['#6a5a40', '#34281a'], hair: ['#4a3a2a', '#20180e'], skin: ['#d8a882', '#a06e50'], beard: 'short', scarf: null }),
  bxWorker2: Object.assign({}, OUTFITS.pxD, { style: 'shirt', coat: ['#6a7a8a', '#38444e'], legs: ['#3a3a40', '#1c1c20'], boot: ['#1a1410', '#0a0806'], cap: ['#3a3a40', '#1c1c20'], hair: ['#1a1410', '#0a0806'], skin: ['#c8946a', '#8a5a3c'], beard: null, scarf: null }),
  bxMcKim: Object.assign({}, OUTFITS.pxA, { style: 'peacoat', coat: ['#3a3a48', '#1c1c26'], legs: ['#2a2a34', '#14141a'], boot: ['#1a1410', '#0a0806'], cap: null, tophat: true, hair: ['#8a8a8a', '#4a4a4a'], skin: ['#e6bc98', '#b27e5e'], beard: 'full', scarf: ['#d8d0c0', '#8a8272'] }),
  bxStill: Object.assign({}, OUTFITS.pxB, { style: 'peacoat', coat: ['#2a2e3a', '#12141c'], legs: ['#22242c', '#101216'], boot: ['#1a1410', '#0a0806'], cap: null, tophat: true, hair: ['#14100c', '#060404'], skin: ['#8e5c3a', '#5c3820'], beard: 'moustache', scarf: ['#c8c0b0', '#7a7466'] })
});
const BX_BR = ['#a8553f', '#6e3426'];
// brick facade: courses, shaded mortar, arched windows with sills, cornice
function bxFacade(g, x, y, w, h, o = {}) {
  const base = o.base || BX_BR; cel(g, box(x, y, w, h, 3), { base: base[0], shade: base[1], light: [-.5, -.8], depth: 10, lw: 6 });
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  for (let r = 0; r * 22 < h; r++) { const yy = y + r * 22; line(g, [[x, yy], [x + w, yy]], 'rgba(40,16,10,.30)', 2, 1, false); for (let k = (r % 2 ? 22 : 0); k < w; k += 44) { line(g, [[x + k, yy], [x + k, yy + 22]], 'rgba(40,16,10,.22)', 2, 1, false); if (hash(r * 31 + k + (o.seed || 0)) > .86) fill(g, box(x + k + 2, yy + 2, 40, 18), 'rgba(255,200,150,.09)'); } }
  g.restore();
  const rows = o.rows || Math.floor(h / 360), cols = o.cols || Math.floor(w / 220), lit = o.lit || (() => false);
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const wx = x + (k + .5) * (w / cols) - 55, wy = y + 70 + r * (h - 160) / Math.max(1, rows), ww = 110, wh = 170, L = lit(r, k);
    fill(g, smooth([[wx - 14, wy + wh + 14, 1], [wx - 14, wy - 4], [wx + ww / 2, wy - 36], [wx + ww + 14, wy - 4], [wx + ww + 14, wy + wh + 14, 1]]), '#c9c0ac'); // stone lintel arch
    cel(g, smooth([[wx, wy + wh, 1], [wx, wy + 10], [wx + ww / 2, wy - 20], [wx + ww, wy + 10], [wx + ww, wy + wh, 1]]), { base: L ? '#ffd98a' : '#1c2434', shade: L ? '#c8903a' : '#0a0e18', light: [-.5, -.8], depth: 4, lw: 4 });
    line(g, [[wx + ww / 2, wy - 16], [wx + ww / 2, wy + wh]], '#14100c', 5, 1, false); line(g, [[wx, wy + wh * .5], [wx + ww, wy + wh * .5]], '#14100c', 5, 1, false); fill(g, box(wx - 20, wy + wh + 4, ww + 40, 16), '#d4cbb6');
    if (L) glow(g, wx + ww / 2, wy + wh / 2, 200, '255,210,130', .4);
  }
  cel(g, box(x - 14, y - 38, w + 28, 40, 3), { base: '#d4cbb6', shade: '#8a8272', light: [-.5, -.8], depth: 6, lw: 4 });
  for (let k = 0; k < w; k += 64) fill(g, box(x + k, y + 2, 38, 14), '#b8af9a');
}
function bxDoor(g, x, base, w = 190, h = 330, o = {}) { cel(g, box(x - w / 2 - 20, base - h - 40, w + 40, h + 40, 3), { base: '#c9c0ac', shade: '#7a7464', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, smooth([[x - w / 2, base, 1], [x - w / 2, base - h + 50], [x, base - h - 10], [x + w / 2, base - h + 50], [x + w / 2, base, 1]]), { base: o.col || '#3a2a1e', shade: '#14100c', light: [-.5, -.8], depth: 6, lw: 5 }); line(g, [[x, base - h - 4], [x, base]], '#0a0806', 5, 1, false); fill(g, circle(x - 16, base - 150, 8), '#d0a040'); fill(g, circle(x + 16, base - 150, 8), '#d0a040'); fill(g, box(x - w / 2 - 20, base - 20, w + 40, 20), '#a8a08c'); }
function bxCobbles(g, y, t, col = ['#6a5e56', '#2e2622']) {
  g.fillStyle = vgrad(g, y, y + 700, [[0, col[0]], [1, col[1]]]); g.fillRect(-2600, y, 7000, 900); fill(g, box(-2600, y - 6, 7000, 10), '#2a2018');
  for (let r = 0; r < 12; r++) for (let k = -30; k < 40; k++) { const w = 70 + r * 8, xx = k * w + (r % 2) * 36, yy = y + 12 + r * r * 3.6 + r * 10; fill(g, oval(xx, yy, w * .42, 6 + r * 1.3), 'rgba(0,0,0,.18)'); if (hash(r * 7 + k) > .8) fill(g, oval(xx, yy - 2, w * .3, 3 + r * .6), 'rgba(255,230,190,.12)'); }
}
function bxGasLamp(g, x, base, lit = 1, t = 0) { cel(g, box(x - 8, base - 560, 16, 560, 3), { base: '#2a2c34', shade: '#0e0e12', light: [-.5, -.8], depth: 3, lw: 4 }); cel(g, box(x - 24, base - 40, 48, 40, 3), { base: '#2a2c34', shade: '#0e0e12', light: [-.5, -.8], depth: 3, lw: 4 }); cel(g, poly([[x - 28, base - 640], [x + 28, base - 640], [x + 40, base - 560], [x - 40, base - 560]]), { base: lit ? '#ffe2a0' : '#3a3c44', shade: '#c89040', light: [-.5, -.8], depth: 3, lw: 4 }); line(g, [[x - 34, base - 646], [x, base - 676], [x + 34, base - 646]], '#14100c', 6, 1, false); if (lit) { const f = .92 + .08 * Math.sin(t * 9 + x); glow(g, x, base - 600, 380 * f, '255,210,130', .5); } }
// the crate. x,y = bottom centre. open: lid angle (0 shut). label shows the stencil
function bxCrate(g, x, y, o = {}) {
  const W = 276, Hh = 224, rot = o.rot || 0, s = o.s || 1; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(rot); g.translate(0, o.cy === undefined ? 0 : o.cy);
  const wood = ['#b88a52', '#6a4a24']; cel(g, box(-W / 2, -Hh, W, Hh, 4), { base: wood[0], shade: wood[1], light: [-.5, -.8], depth: 10, lw: 6 });
  g.save(); g.beginPath(); g.rect(-W / 2, -Hh, W, Hh); g.clip(); for (let k = 1; k < 5; k++) line(g, [[-W / 2, -Hh + k * Hh / 5], [W / 2, -Hh + k * Hh / 5]], 'rgba(40,22,8,.55)', 3, 1, false); for (let k = 0; k < 40; k++) { const gx = -W / 2 + hash(k) * W, gy = -Hh + hash(k + 9) * Hh; line(g, [[gx, gy], [gx + 30 + hash(k + 3) * 60, gy + 2]], 'rgba(60,34,12,.28)', 1.6, 1, false); } g.restore();
  for (const bx of [-W / 2 + 14, W / 2 - 14]) { fill(g, box(bx - 9, -Hh, 18, Hh), '#2a2a30'); for (const by of [-Hh + 14, -14]) fill(g, circle(bx, by, 3.4), '#9a9aa4'); }
  fill(g, box(-W / 2, -Hh, W, 12), '#2a2a30'); fill(g, box(-W / 2, -12, W, 12), '#2a2a30');
  if (o.label !== false) { cel(g, box(-84, -170, 168, 112, 3), { base: '#e8dcc0', shade: '#a89c80', light: [-.5, -.8], depth: 3, lw: 3 }); g.save(); g.fillStyle = '#2a1a10'; g.textAlign = 'center'; g.font = '24px Anton'; g.fillText('THIS SIDE', 0, -132); g.fillText('UP', 0, -104); g.font = '15px Anton'; g.fillText('WITH CARE', 0, -78); g.restore(); line(g, [[0, -156], [0, -148]], '#2a1a10', 0, 1, false); }
  for (const hx of [-80, 0, 80]) fill(g, circle(hx, -Hh + 36, 3.5), '#0a0604');
  if (o.nails) for (let k = 0; k < o.nails; k++) { fill(g, circle(-W / 2 + 34 + k * 40, -Hh + 6, 3.2), '#c8c8d0'); }
  g.restore();
}
// Henry folded inside the crate, drawn in the same cel style; mood: calm | strain | terror | relief. size fits the 224 px interior
function bxFolded(g, x, y, o = {}) {
  const m = o.mood || 'calm', rot = o.rot || 0, t = o.t || 0, br = Math.sin(t * 2.2) * 2, red = m === 'strain' || m === 'terror' ? o.flush || 0 : 0;
  g.save(); g.translate(x, y); g.rotate(rot); const sk = ['#9a6642', '#64402a'], sh = '#e6dfca', pants = ['#4a403a', '#241e1a'];
  cel(g, smooth([[-96, 0], [-100, -50], [-72, -96], [-30, -108], [20, -92], [60, -52], [74, 0]]), { base: pants[0], shade: pants[1], light: [-.5, -.8], depth: 8, lw: 5 }); // folded legs
  cel(g, smooth([[-100, -4], [-110, -66], [-84, -140], [-34, -150], [-10, -98], [-40, -50]]), { base: sh, shade: '#a89f84', light: [-.5, -.8], depth: 8, lw: 5 }); // back and chest
  cel(g, smooth([[-66, -128], [-26, -166], [24, -160], [42, -118], [4, -92], [-44, -96]]), { base: sk[0], shade: sk[1], light: [-.5, -.8], depth: 7, lw: 5 }); // head
  if (red > 0) fill(g, smooth([[-66, -128], [-26, -166], [24, -160], [42, -118], [4, -92], [-44, -96]]), 'rgba(200,40,30,' + (.45 * red) + ')');
  fill(g, smooth([[-66, -134], [-30, -170], [22, -166], [40, -140], [8, -150], [-40, -144]]), '#14100c');
  const ex = [-4, 22], ey = -126, big = m === 'terror' ? 9 : m === 'strain' ? 7 : 5; for (const e of ex) { fill(g, oval(e, ey, big + 3, big + 2), '#f4eee0'); fill(g, circle(e + 1, ey, big * .55), '#14100c'); if (m === 'terror' || m === 'strain') line(g, [[e - 10, ey - big - 8], [e + 8, ey - big - 4]], '#14100c', 3, 1, false); }
  if (m === 'calm') line(g, [[2, -102], [20, -104]], '#2a1410', 3, 1, false); else if (m === 'relief') { g.strokeStyle = '#2a1410'; g.lineWidth = 3; g.beginPath(); g.arc(10, -108, 11, .2, 2.9); g.stroke(); } else fill(g, oval(10, -104, 8, 5 + Math.abs(br)), '#2a1410');
  cel(g, smooth([[-30, -60 + br], [20, -92 + br], [62, -70], [44, -40], [-10, -34]]), { base: sk[0], shade: sk[1], light: [-.5, -.8], depth: 5, lw: 4 }); // arms hugging knees
  cel(g, oval(70, -22, 26, 12), { base: '#2a2018', shade: '#120c08', light: [-.5, -.8], depth: 3, lw: 3 });
  g.restore();
}
// cutaway of the crate interior with wooden walls, light through air holes, supplies
function bxInside(g, x, y, o = {}) {
  const W = 276, Hh = 224, rot = o.rot || 0, s = o.s || 1; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(rot); g.translate(0, -Hh / 2);
  cel(g, box(-W / 2 - 16, -Hh / 2 - 16, W + 32, Hh + 32, 6), { base: '#a87a44', shade: '#5a3c1c', light: [-.5, -.8], depth: 12, lw: 7 });
  g.save(); g.beginPath(); g.rect(-W / 2, -Hh / 2, W, Hh); g.clip(); g.fillStyle = vgrad(g, -Hh / 2, Hh / 2, [[0, o.dark ? '#0c0806' : '#3a2412'], [1, o.dark ? '#050302' : '#1a0e06']]); g.fillRect(-W / 2, -Hh / 2, W, Hh);
  for (let k = 1; k < 5; k++) line(g, [[-W / 2, -Hh / 2 + k * Hh / 5], [W / 2, -Hh / 2 + k * Hh / 5]], 'rgba(0,0,0,.5)', 3, 1, false);
  if (!o.dark) for (const hx of [-80, 0, 80]) { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(hx, -Hh / 2, hx + 60, Hh / 2); gr.addColorStop(0, 'rgba(255,230,170,.55)'); gr.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(hx - 3, -Hh / 2); g.lineTo(hx + 3, -Hh / 2); g.lineTo(hx + 70, Hh / 2); g.lineTo(hx + 30, Hh / 2); g.fill(); g.restore(); }
  if (o.items) { cel(g, smooth([[-W / 2 + 14, Hh / 2 - 4, 1], [-W / 2 + 6, Hh / 2 - 50], [-W / 2 + 30, Hh / 2 - 84], [-W / 2 + 70, Hh / 2 - 60], [-W / 2 + 74, Hh / 2 - 4, 1]]), { base: '#b89a6a', shade: '#6a5030', light: [-.5, -.8], depth: 6, lw: 4 }); fill(g, box(-W / 2 + 28, Hh / 2 - 94, 20, 14), '#6a4a28'); for (let k = 0; k < 3; k++) cel(g, oval(W / 2 - 50 + k * 16, Hh / 2 - 12 - k * 2, 14, 8), { base: '#d8b878', shade: '#8a6a38', light: [-.5, -.8], depth: 3, lw: 3 }); line(g, [[W / 2 - 30, Hh / 2 - 40], [W / 2 - 80, Hh / 2 - 26]], '#8a8a94', 5, 1, false); fill(g, box(W / 2 - 34, Hh / 2 - 44, 16, 10), '#6a4a28'); }
  g.restore(); g.restore();
  if (!o.noFolded) bxFolded(g, x, y, Object.assign({}, o, { rot }));
}

function bx_emotest(c, t, d, T) {
  c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); const names = ['angry', 'sad', 'shock', 'joy', 'fear', 'determined', 'cry', 'relief'];
  names.forEach((n, i) => { const cx = 270 + (i % 2) * 540, cy = 240 + Math.floor(i / 2) * 470; c.save(); c.beginPath(); c.rect(cx - 270, cy - 235, 540, 470); c.clip(); sbCU(c, t + i, { x: cx, y: cy, s: 1.7, mode: 'arms', outfit: i % 2 ? 'bxHenry' : 'bxStill', face: 1, emo: n, po: { ph: i } }); c.restore(); c.fillStyle = '#2a1a10'; c.font = '30px Anton'; c.fillText(n.toUpperCase(), cx - 250, cy + 220); });
}
SHOT_LIBRARY.bx_emotest = { draw: bx_emotest, cues: () => [] };
