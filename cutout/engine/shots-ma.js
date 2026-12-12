// THE TERMINAL (Mehran Nasseri). Scale book 1 m = 294 px: Mehran .60 (1.75 m), staff .62, police .64. Bench seat 0.45 m.
'use strict';
Object.assign(OUTFITS, {
  maM: Object.assign({}, OUTFITS.pxD, { style: 'suit', coat: ['#3a4254', '#171c28'], shirtCol: '#e8e2d2', tie: null, legs: ['#2e3038', '#16171c'], boot: ['#2a2018', '#100a06'], cap: null, hair: ['#8a8a8e', '#52525a'], skin: ['#d2a47c', '#9c7050'], glasses: false, beard: 'moustache', scarf: ['#8a8a92', '#50505a'], woman: false }),
  maS: Object.assign({}, OUTFITS.pxD, { style: 'shirt', coat: ['#e89a2a', '#8f5a0e'], legs: ['#2e3440', '#161a22'], boot: ['#1c1a18', '#0a0908'], cap: null, hair: ['#3a2a1e', '#18100a'], skin: ['#e4b894', '#a8805c'], glasses: false, beard: null, scarf: null }),
  maP: Object.assign({}, OUTFITS.pxD, { style: 'suit', coat: ['#243a6a', '#0e1830'], shirtCol: '#c8d4e8', tie: ['#10182c', '#080c18'], legs: ['#1e2c52', '#0c1630'], boot: ['#141010', '#080606'], cap: ['#243a6a', '#0e1830'], hair: ['#3a2a1e', '#18100a'], skin: ['#e4b894', '#a8805c'], glasses: false, beard: null, scarf: null }),
  maT: Object.assign({}, OUTFITS.pxD, { style: 'shirt', coat: ['#4a4a52', '#22222a'], legs: ['#26262e', '#121218'], boot: ['#1a1a1a', '#08080a'], cap: ['#4a4a52', '#22222a'], hair: ['#2a1e16', '#120c08'], skin: ['#dcb08c', '#a07a58'], glasses: false, beard: null, scarf: null }),
  maW: Object.assign({}, OUTFITS.pxD, { style: 'peacoat', coat: ['#7a4a52', '#3e222a'], legs: ['#34343c', '#1a1a20'], boot: ['#241a1a', '#100a0a'], cap: null, hair: ['#5a3a26', '#2a1a10'], skin: ['#f0c8a8', '#b88e6c'], glasses: false, beard: null, scarf: ['#d8d0b8', '#8a8470'] })
});
const maPer = (g, x, y, s, pose, out, face) => { fill(g, oval(x, y + 6, 70 * s / .62, 10), 'rgba(0,0,0,.32)'); bxPer(g, x, y, s, pose, out, face); };
const maTime = t => ({ day: 1, dusk: 0 });
// ---- the concrete atrium (a round brutalist hall with glass tubes) ----
function maArch(g, t, o = {}) {
  const night = o.night || 0, top = night ? '#0a0e1c' : '#33353f', mid = night ? '#161c30' : '#585a66', bot = night ? '#262c3e' : '#8e909a';
  g.fillStyle = vgrad(g, -700, BX_G, [[0, top], [.5, mid], [1, bot]]); g.fillRect(-2800, -1400, 7000, BX_G + 1400);
  for (let i = -16; i <= 16; i++) line(g, [[540, 120], [540 + i * 300, BX_G]], night ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.14)', 6, 1, false);
  for (let k = 1; k < 7; k++) { const y = 120 + k * k * 30; line(g, [[-2800, y], [3900, y]], night ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.12)', 4, 1, false); }
  fill(g, oval(540, 140, 420, 140), night ? '#1a2644' : '#dfe4ee'); glow(g, 540, 160, night ? 520 : 760, night ? '120,150,255' : '255,250,235', night ? .35 : .55);
  // glass tubes: translucent bands with moving escalator riders
  for (const [x0, y0, x1, y1] of [[-300, 900, 1500, 420], [1500, 1000, -400, 560]]) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * 60, ny = dx / L * 60; g.save(); g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); g.fillStyle = night ? 'rgba(120,160,220,.13)' : 'rgba(190,220,235,.22)'; g.fill(); g.strokeStyle = night ? 'rgba(160,180,210,.5)' : 'rgba(40,46,56,.7)'; g.lineWidth = 6; g.stroke(); g.restore();
    for (let i = 0; i < 18; i++) { const u = i / 18, px = x0 + dx * u, py = y0 + dy * u; line(g, [[px + nx, py + ny], [px - nx, py - ny]], 'rgba(40,46,56,.35)', 3, 1, false); }
    for (let i = 0; i < 6; i++) { const u = (((t * .06 + i / 6 + hash(i + x0) * .05) % 1) + 1) % 1, px = x0 + dx * u, py = y0 + dy * u; fill(g, oval(px, py - 14, 9, 24), 'rgba(24,28,40,.7)'); fill(g, circle(px, py - 46, 8), 'rgba(24,28,40,.7)'); } }
  for (let i = 0; i < 9; i++) { const x = -1200 + i * 520; fill(g, box(x, 420, 70, BX_G - 420), night ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.18)'); }
}
function maFloor(g, night) { g.fillStyle = vgrad(g, BX_G, BX_G + 520, [[0, night ? '#2c3040' : '#9a9ca6'], [1, night ? '#0c0e18' : '#4a4c58']]); g.fillRect(-2800, BX_G, 7000, 700); line(g, [[-2800, BX_G], [4200, BX_G]], 'rgba(0,0,0,.35)', 6, 1, false); for (let i = 0; i < 26; i++) line(g, [[-2800 + i * 280, BX_G], [-2800 + i * 280 - (i - 10) * 40, BX_G + 520]], 'rgba(0,0,0,.12)', 3, 1, false); for (const y of [BX_G + 110, BX_G + 260, BX_G + 420]) line(g, [[-2800, y], [4200, y]], 'rgba(0,0,0,.1)', 3, 1, false); }
function maBench(g, x, base, o = {}) { // the famous red plastic bench: moulded seats on a steel frame (o.n = number of seats)
  const n = o.n || 3, half = n * 62 + 4;
  for (const lx of [-half + 20, half - 20]) { line(g, [[x + lx, base - 142], [x + lx - 14, base]], '#6a707c', 12, 1, false); line(g, [[x + lx, base - 142], [x + lx + 14, base]], '#6a707c', 12, 1, false); }
  line(g, [[x - half, base - 110], [x + half, base - 110]], '#6a707c', 10, 1, false);
  for (let k = 0; k < n; k++) { const i = k - (n - 1) / 2; cel(g, box(x + i * 124 - 56, base - 160, 112, 30, 12), { base: '#c8281e', shade: '#6a0e0a', light: [-.5, -.8], depth: 5, lw: 4 }); cel(g, box(x + i * 124 - 56, base - 290, 112, 120, 14), { base: '#d4301f', shade: '#740e0a', light: [-.5, -.8], depth: 6, lw: 4 }); fill(g, box(x + i * 124 - 40, base - 276, 80, 14), 'rgba(255,255,255,.22)'); }
}
function maBoxes(g, x, base) { // cardboard boxes of magazines and newspapers
  const bx = (px, py, w, h, c, s) => { cel(g, box(px, py - h, w, h, 4), { base: c, shade: s, light: [-.5, -.8], depth: 4, lw: 4 }); line(g, [[px + w / 2, py - h], [px + w / 2, py]], 'rgba(0,0,0,.25)', 4, 1, false); fill(g, box(px + 8, py - h + 8, w - 16, 10), 'rgba(255,255,255,.2)'); };
  bx(x, base, 150, 110, '#b58a56', '#6a4a26'); bx(x + 160, base, 120, 80, '#c49a64', '#74542c'); bx(x + 20, base - 110, 120, 80, '#a87c48', '#5e3e1e');
  for (let i = 0; i < 4; i++) cel(g, box(x + 14 + i * 4, base - 196 - i * 6, 112, 8, 2), { base: ['#e8e4d8', '#f0ead8', '#d8d4c8', '#e4e0d0'][i], shade: '#9a9684', light: [-.5, -.8], depth: 2, lw: 3 });
}
function maCart(g, x, base) { // luggage trolley with two bags
  cel(g, box(x, base - 220, 190, 10, 3), { base: '#aab0ba', shade: '#5a606c', light: [-.5, -.8], depth: 3, lw: 3 }); line(g, [[x + 6, base - 220], [x - 28, base - 380]], '#8a909c', 8, 1, false); line(g, [[x - 28, base - 380], [x - 60, base - 380]], '#8a909c', 8, 1, false); line(g, [[x + 6, base - 220], [x + 6, base - 34]], '#8a909c', 7, 1, false); line(g, [[x + 184, base - 220], [x + 184, base - 34]], '#8a909c', 7, 1, false); for (const wx of [x + 6, x + 184]) cel(g, oval(wx, base - 22, 22, 22), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 4 });
  cel(g, box(x + 16, base - 332, 112, 112, 12), { base: '#3a5a8a', shade: '#16284a', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, box(x + 106, base - 296, 70, 76, 10), { base: '#8a4a32', shade: '#46220f', light: [-.5, -.8], depth: 5, lw: 5 }); line(g, [[x + 44, base - 332], [x + 44, base - 354], [x + 100, base - 354], [x + 100, base - 332]], '#1a2a4a', 6, 1, false);
}
function maBoard(g, x, y, t, rows = 6) { // flip-board departures (fictional entries)
  const cities = ['LISBON', 'ROME', 'MADRID', 'BERLIN', 'LONDON', 'VIENNA', 'ATHENS', 'DUBLIN', 'OSLO', 'PRAGUE'];
  cel(g, box(x - 300, y, 600, 100 + rows * 76, 10), { base: '#1c2230', shade: '#080a12', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(x - 300, y, 600, 74), '#2a3448'); bxText(g, 'DEPARTURES', x - 270, y + 54, 44, '#ffd890', 'left');
  line(g, [[x - 160, y - 400], [x - 160, y]], '#3a4254', 10, 1, false); line(g, [[x + 160, y - 400], [x + 160, y]], '#3a4254', 10, 1, false);
  for (let r = 0; r < rows; r++) { const k = Math.floor(t * .7 + r * 1.7), fl = ((t * .7 + r * 1.7) % 1) < .12; bxText(g, fl ? '▒▒▒▒▒▒' : cities[(k * 3 + r * 7) % cities.length], x - 270, y + 130 + r * 76, 46, fl ? '#7a6a3a' : '#ffc84a', 'left'); bxText(g, 'AF ' + (100 + ((k * 37 + r * 53) % 900)), x + 270, y + 130 + r * 76, 40, '#c8d4e8', 'right'); }
}
function maSil(g, x, base, s, col, face, sw, t, bag) { // a passer-by silhouette (flat, no features)
  const st = Math.sin(t * 6 + sw) * 9 * s; g.save(); g.translate(x, base); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); g.roundRect(-30, -330, 60, 190, 26); g.fill(); g.beginPath(); g.arc(0, -366, 28, 0, 6.2832); g.fill(); g.fillRect(-14 + st * 2, -150, 18, 150); g.fillRect(-4 - st * 2, -150, 18, 150); if (bag) { g.fillRect(face * 34, -150, 60, 80); g.fillRect(face * 54, -190, 4, 44); }
  g.restore();
}
function maCrowd(g, t, base, n, speed, s, col, dir, seed) { for (let i = 0; i < n; i++) { const w = 3600, x = ((((hash(i + seed) * w + t * speed * dir) % w) + w) % w) - 800; maSil(g, x, base + (hash(i + seed + 5) - .5) * 40, s * (.9 + hash(i + seed + 3) * .25), col, dir, i * 2, t, hash(i + seed + 9) > .5); } }
function maHall(c, cam, t, fn, o = {}) {
  const nt = o.night || 0;
  jhLayer(c, cam, .5, g => { maArch(g, t, o); });
  jhLayer(c, cam, .8, g => { maCrowd(g, t, BX_G - 30, o.crowdFar === undefined ? 9 : o.crowdFar, 38, .5, nt ? 'rgba(10,14,26,.8)' : 'rgba(40,44,56,.55)', 1, 11); });
  jhMid(c, cam, g => { maFloor(g, nt); if (o.board !== false) maBoard(g, o.boardX || 1060, 640, t); fn(g); });
  if (o.crowdNear !== false) jhFore(c, cam, g => { maCrowd(g, t, BX_G + 330, o.crowdNear || 4, 170, 1.25, nt ? 'rgba(6,8,16,.88)' : 'rgba(30,34,46,.82)', -1, 31); });
  if (nt) { c.save(); c.fillStyle = 'rgba(6,10,30,.2)'; c.fillRect(0, 0, W, H); c.restore(); }
}
const maSit = (t, ph, e, hf) => Object.assign(emo(sbP('sit', t, { ph }).pose, e, t, .9), hf ? { handF: hf } : {});
function maMeh(g, t, x, base, e, o = {}) { // Mehran seated ON the bench: hips on the cushion (top = base - 160), feet on the floor
  const fl = base + 8; glSit(g, t, x, fl, .6, 'maM', o.face === undefined ? 1 : o.face, { noSeat: true, h: (fl - (base - 160)) / .6, emo: e, ph: 3, k: .9, hf: o.hf, lean: o.lean == null ? .08 : o.lean });
}
// ---------- hook ----------
function ma_hall(c, t, d, T) { // eighteen years: wide atrium, camera glides down to the man on the bench
  const te = T.at('eighteen'), cam = bxCam(t, [[0, 640, 560, .8], [d * .55, 560, 980, 1.0], [d, 540, 1190, 1.5]]), yrs = Math.round(18 * ease(seg(t, te, te + 1.6)));
  maHall(c, cam, t, g => { maBox(g); maBench(g, 540, BX_G); maMeh(g, t, 540, BX_G, 'neutral'); maBoxes(g, 220, BX_G); maCart(g, 800, BX_G); });
  shade(c, .06); chip(c, bxWin(t, te, d, .2), yrs + ' YEARS', '#ffd890', 330, 130); mgStamp(c, Math.min(1, seg(t, .3, 1.0)) * Math.max(0, Math.min(1, (d - t) / .3)), 0, 'Paris', 'Charles de Gaulle');
}
function maBox() { }
function ma_pass(c, t, d, T) { // not a worker, not a traveller: they pass, he stays
  const tw = T.at('worker'), tt = T.at('traveller'), cam = bxCam(t, [[0, 560, 1190, 1.45], [d, 540, 1200, 1.7]]);
  const wx = lerp(-300, 1500, ease(seg(t, tw - .3, tw + 2.0))), tx = lerp(1500, -300, ease(seg(t, tt - .3, tt + 2.0)));
  maHall(c, cam, t, g => { maBench(g, 540, BX_G); maMeh(g, t, 540, BX_G, 'neutral', { hf: [120, -360] }); maBoxes(g, 220, BX_G); maCart(g, 800, BX_G);
    if (t > tw - .4 && t < tw + 2.2) maPer(g, wx, BX_G + 60, .62, Object.assign(bxE('march', t, 'neutral', .8, { wph: t * 1.7 }), { handB: [60, -280] }), 'maS', 1);
    if (t > tt - .4 && t < tt + 2.2) { maPer(g, tx, BX_G + 60, .62, Object.assign(bxE('march', t, 'smile', .8, { wph: t * 1.7 }), { handF: [90, -330] }), 'maW', -1); cel(g, box(tx - 150, BX_G + 60 - 150, 90, 130, 12), { base: '#3a5a8a', shade: '#16284a', light: [-.5, -.8], depth: 6, lw: 5 }); } });
  shade(c, .06); chip(c, bxWin(t, tw, tt - .1, .2), 'NOT A WORKER', '#ffd890', 330, 110); chip(c, bxWin(t, tt, d, .2), 'NOT A TRAVELLER', '#ffd890', 330, 100);
}
function ma_door(c, t, d, T) { // he could not leave: hand on the glass of the exit
  const u = ease(seg(t, 0, d)), cam = bxCam(t, [[0, 540, 1160, 1.2], [d, 560, 1060, 2.0]]);
  maHall(c, cam, t, g => { const dx = 640; fill(g, box(dx - 380, 520, 760, BX_G - 520), vgrad(g, 520, BX_G, [[0, '#f0b080'], [.6, '#c08a8a'], [1, '#3a4258']])); for (let i = 0; i < 8; i++) fill(g, box(dx - 360 + i * 90, BX_G - 240 - hash(i) * 200, 70, 240 + hash(i) * 200), 'rgba(40,46,70,.8)'); // Paris dusk outside
    cel(g, box(dx - 400, 500, 20, BX_G - 500, 3), { base: '#6a707c', shade: '#2a303c', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(dx + 380, 500, 20, BX_G - 500, 3), { base: '#6a707c', shade: '#2a303c', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(dx - 400, 480, 800, 30, 3), { base: '#6a707c', shade: '#2a303c', light: [-.5, -.8], depth: 4, lw: 4 }); line(g, [[dx, 510], [dx, BX_G]], '#6a707c', 10, 1, false);
    g.save(); g.fillStyle = 'rgba(190,220,240,.12)'; g.fillRect(dx - 380, 510, 760, BX_G - 510); g.restore(); fill(g, box(dx + 40, 760, 220, 80, 8), '#c8281e'); bxText(g, 'NO ENTRY', dx + 150, 818, 44, '#fff');
    maPer(g, 380, BX_G + 30, .6, Object.assign(bxE('watch', t, u > .5 ? 'sad' : 'worry', 1, { ph: 1 }), { handF: [170, -470], lean: .08 }), 'maM', 1); }, { board: false, crowdNear: 2 });
  shade(c, .06); chip(c, bxWin(t, .15, d, .2), 'COULD NOT LEAVE', '#ff9a80', 330, 100);
}
