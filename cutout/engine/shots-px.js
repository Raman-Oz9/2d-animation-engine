// Pendle Cross: every clock in a town ticks in step. Warm clock-filled parlours, a cutaway of the terrace with its shared oak beam,
// a Huygens sketch, and a dusk street. SCALE BOOK (2D): 1 m = 294 px at person s=.62 (Hp 515 = 1.75 m); room 2.6 m = 765 px; door 1.2 Hp;
// grandfather clock 2.0 m = 590 px; cutaway (1 m = 118 px): house 5 m = 600 px, room 307 px, person s=.25, grandfather k=.4.
'use strict';
{
  const SK = [['#e6b896', '#b8795e'], ['#dca888', '#a86c52'], ['#eac2a0', '#bc806a']];
  const mk = o => Object.assign({ legs: ['#2a2a34', '#14141c'], boot: ['#14100c', '#080604'], cap: null, hair: ['#2a2018', '#120c08'], scarf: null, style: 'peacoat', tie: null, skin: SK[0], eye: '#2a1a10', beard: null }, o);
  Object.assign(OUTFITS, {
    pxMaker: mk({ coat: ['#4a4438', '#26221a'], bare: true, skin: SK[0], hair: ['#8a8a90', '#4a4a50'], beard: 'short', scarf: ['#3a5a4a', '#1c2e26'] }),
    pxA: mk({ coat: ['#5a3a3a', '#2c1a1a'], cap: ['#3a2a2a', '#1a1010'], skin: SK[1], hair: ['#3a2a20', '#1a120c'], beard: 'moustache' }),
    pxB: mk({ coat: ['#3a4a5a', '#1c2630'], bare: true, skin: SK[2], hair: ['#a8502a', '#5a2a14'] }),
    pxC: mk({ coat: ['#6a5a3a', '#342c18'], cap: ['#4a3a24', '#221a0e'], skin: SK[0], hair: ['#6a6a70', '#3a3a40'], beard: 'short' }),
    pxD: mk({ coat: ['#3a5a4a', '#1c2e26'], bare: true, skin: SK[1], hair: ['#1a1410', '#0a0806'] })
  });
}
const PX_PEOPLE = ['pxA', 'pxB', 'pxC', 'pxD', 'mhMan', 'mhMan2'];
const PX_WOOD = ['#6a3e22', '#2e1810'], PX_BRASS = ['#d8b050', '#8a6a1c'];
const pxAng = (t, ph, amp) => .13 * amp * Math.sin(TAU * t * .9 + ph);
const pxLook = { light: [-.5, -.8], depth: 6, lw: 5 };
function pxDial(c, x, y, r, t, tm) {
  cel(c, circle(x, y, r + 6), { base: PX_BRASS[0], shade: PX_BRASS[1], light: [-.5, -.8], depth: 4, lw: 4 }); fill(c, circle(x, y, r), '#f2ead4'); fill(c, circle(x, y, r), '#c8bc98', .0);
  for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(c, [[x + Math.sin(a) * r * .82, y - Math.cos(a) * r * .82], [x + Math.sin(a) * r * .94, y - Math.cos(a) * r * .94]], '#2a1a10', k % 3 ? 2 : 4, 1, false); }
  const ma = tm * TAU, ha = ma / 12; line(c, [[x, y], [x + Math.sin(ha) * r * .5, y - Math.cos(ha) * r * .5]], '#14100c', Math.max(3, r * .09), 1, false); line(c, [[x, y], [x + Math.sin(ma) * r * .78, y - Math.cos(ma) * r * .78]], '#14100c', Math.max(2, r * .06), 1, false); fill(c, circle(x, y, r * .08), '#14100c');
}
function pxBob(c, x, y, r) { cel(c, circle(x, y, r), { base: PX_BRASS[0], shade: PX_BRASS[1], light: [-.5, -.8], depth: 4, lw: 3 }); fill(c, circle(x - r * .3, y - r * .3, r * .28), '#fff6c8', .7); }
function pxGrand(c, x, base, t, ph, amp, o = {}) {
  const k = o.k || 1, a = pxAng(t, ph, amp); c.save(); c.translate(x, base); c.scale(k, k);
  cel(c, box(-82, -112, 164, 112, 4), { base: PX_WOOD[0], shade: PX_WOOD[1], ...pxLook }); line(c, [[-82, -96], [82, -96]], PX_WOOD[1], 5, .8, false); cel(c, box(-70, -300, 140, 190, 3), { base: PX_WOOD[0], shade: PX_WOOD[1], ...pxLook });
  cel(c, box(-66, -420, 132, 128, 3), { base: PX_WOOD[0], shade: PX_WOOD[1], ...pxLook, depth: 8 });
  fill(c, box(-46, -404, 92, 100), '#120a06'); c.save(); c.beginPath(); c.rect(-46, -404, 92, 100); c.clip(); const px = Math.sin(a) * 118, py = -404 + Math.cos(a) * 118 + 4; line(c, [[0, -404], [px, py]], PX_BRASS[0], 4, 1, false); pxBob(c, px, py, 17); c.restore();
  line(c, [[-40, -404], [-8, -312]], '#fff', 5, .08, false); cel(c, box(-46, -404, 92, 100), { base: 'rgba(0,0,0,0)', shade: '#000', ...pxLook, depth: 0, lw: 5 });
  cel(c, smooth([[-76, -420], [-76, -500], [-60, -560], [0, -590], [60, -560], [76, -500], [76, -420]]), { base: PX_WOOD[0], shade: PX_WOOD[1], ...pxLook, depth: 10 });
  pxDial(c, 0, -495, 46, t, o.tm || .37); fill(c, circle(0, -606, 9), PX_BRASS[0]); line(c, [[-76, -420], [76, -420]], PX_WOOD[1], 6, .8, false);
  c.restore();
}
function pxRound(c, x, y, r, t, ph, amp, o = {}) {
  const a = pxAng(t, ph, amp) * 1.2, L = r * 2.3;
  cel(c, smooth([[x - r * .42, y + r * .5], [x + r * .42, y + r * .5], [x + r * .5, y + L + r * .6], [x, y + L + r * .8], [x - r * .5, y + L + r * .6]]), { base: PX_WOOD[0], shade: PX_WOOD[1], light: [-.5, -.8], depth: 5, lw: 4 });
  fill(c, box(x - r * .32, y + r * .6, r * .64, L), '#120a06'); c.save(); c.beginPath(); c.rect(x - r * .32, y + r * .6, r * .64, L); c.clip(); const bx = x + Math.sin(a) * L * .8, by = y + r * .6 + Math.cos(a) * L * .8; line(c, [[x, y + r * .6], [bx, by]], PX_BRASS[0], 3, 1, false); pxBob(c, bx, by, r * .22); c.restore();
  pxDial(c, x, y, r, t, o.tm || .6);
}
function pxCuckoo(c, x, y, s, t, ph, amp) {
  const a = pxAng(t, ph, amp) * 1.3, tk = Math.max(0, Math.sin(TAU * t * .9 + ph)); c.save(); c.translate(x, y); c.scale(s, s);
  line(c, [[-14, 120], [-14, 250 + 40]], '#3a3a42', 3, 1, false); cel(c, smooth([[-22, 250], [-6, 250], [-8, 290], [-20, 290]]), { base: '#6a5a3a', shade: '#2a2418', light: [-.5, -.8], depth: 4, lw: 3 });
  line(c, [[16, 120], [16, 300]], '#3a3a42', 3, 1, false); cel(c, circle(16, 300, 12), { base: '#6a5a3a', shade: '#2a2418', light: [-.5, -.8], depth: 4, lw: 3 });
  c.save(); c.translate(0, 112); c.rotate(a); line(c, [[0, 0], [0, 110]], PX_BRASS[0], 3, 1, false); cel(c, smooth([[0, 100], [18, 120], [0, 146], [-18, 120]]), { base: '#7a5a2a', shade: '#3a2810', light: [-.5, -.8], depth: 4, lw: 3 }); c.restore();
  cel(c, box(-62, 14, 124, 100, 4), { base: PX_WOOD[0], shade: PX_WOOD[1], ...pxLook, depth: 8 }); cel(c, poly([[-84, 22], [0, -60], [84, 22]]), { base: '#7a4a28', shade: '#34200e', ...pxLook, depth: 8 });
  for (let k = 0; k < 5; k++) line(c, [[-70 + k * 28, 20 - k * 6], [-58 + k * 28, 24 - k * 6]], '#3a2210', 3, .7, false);
  cel(c, box(-14, -14, 28, 30, 3), { base: '#14100c', shade: '#000', light: [-.5, -.8], depth: 2, lw: 3 }); if (tk > .6) cel(c, smooth([[-8, 12], [-8, -2], [0, -8], [12, -2], [8, 12]]), { base: '#e8c040', shade: '#8a6a1c', light: [-.5, -.8], depth: 2, lw: 2 });
  pxDial(c, 0, 64, 30, t, .8); c.restore();
}
function pxMantel(c, x, base, t, ph, amp, o = {}) {
  const a = pxAng(t, ph, amp) * 1.5; c.save(); c.translate(x, base);
  cel(c, smooth([[-52, 0], [52, 0], [52, -90], [40, -140], [0, -158], [-40, -140], [-52, -90]]), { base: '#2a1c14', shade: '#100a06', ...pxLook, depth: 8 });
  pxDial(c, 0, -104, 32, t, o.tm || .1); fill(c, box(-26, -66, 52, 50), '#0a0604'); c.save(); c.beginPath(); c.rect(-26, -66, 52, 50); c.clip(); const bx = Math.sin(a) * 26, by = -66 + Math.cos(a) * 26; line(c, [[0, -66], [bx, by]], PX_BRASS[0], 2.4, 1, false); pxBob(c, bx, by, 8); c.restore();
  cel(c, box(-58, -8, 116, 14, 3), { base: '#3a2616', shade: '#16100a', light: [-.5, -.8], depth: 3, lw: 3 }); c.restore();
}
// the furnished parlour. floor at y=1500, ceiling 735 (2.6 m). o.lamp: warm light, o.night: dark window
function pxRoom(c, t, o = {}) {
  const x0 = -500, x1 = 1900, fl = 1500, ce = 735;
  mmWall(c, x0, x1, -300, 2300, '#2a1a14', '#120a08');
  cel(c, box(x0, ce, x1 - x0, fl - ce, 0), { base: '#6a4a3e', shade: '#3a2620', light: [-.5, -.8], depth: 0, lw: 0 });
  for (let x = x0; x < x1; x += 70) { fill(c, box(x, ce, 34, fl - ce), '#7a5646', .55); for (let y = ce + 40; y < fl - 300; y += 90) for (let k = 0; k < 2; k++) fill(c, circle(x + 17 + k * 35, y + (x / 70 % 2) * 40 + k * 20, 6), '#a8806a', .35); }
  cel(c, box(x0, 1230, x1 - x0, 270, 0), { base: '#4a2c1c', shade: '#26160e', light: [-.5, -.8], depth: 6, lw: 0 });
  for (let x = x0; x < x1; x += 190) { cel(c, box(x + 14, 1260, 162, 210, 3), { base: '#5a3822', shade: '#2a180e', light: [-.5, -.8], depth: 5, lw: 4 }); line(c, [[x + 30, 1276], [x + 160, 1276]], 'rgba(255,220,170,.12)', 3, 1, false); }
  cel(c, box(x0, 1214, x1 - x0, 24, 3), { base: '#6a4426', shade: '#2e1c0e', light: [-.5, -.8], depth: 5, lw: 4 }); cel(c, box(x0, 1488, x1 - x0, 24, 2), { base: '#3a2210', shade: '#1a0e06', light: [-.5, -.8], depth: 4, lw: 3 });
  cel(c, box(x0, 790, x1 - x0, 20, 2), { base: '#5a3a22', shade: '#2a180e', light: [-.5, -.8], depth: 4, lw: 3 });
  // exposed oak ceiling beam (the one thing every house on the street shares)
  cel(c, box(x0, ce - 10, x1 - x0, 84, 0), { base: '#7a4a24', shade: '#34200e', light: [-.5, -.8], depth: 10, lw: 0 }); for (let i = 0; i < 18; i++) line(c, [[x0 + hash(i) * 2400, ce + 4 + hash(i + 2) * 70], [x0 + hash(i) * 2400 + 160 + hash(i + 5) * 200, ce + 8 + hash(i + 3) * 66]], 'rgba(30,14,6,.45)', 3, 1, false);
  fill(c, box(x0, ce + 74, x1 - x0, 40), 'rgba(0,0,0,.35)');
  // floor: planks with sheen and a rug
  c.fillStyle = vgrad(c, fl, 2200, [[0, '#4a2c18'], [1, '#1e1008']]); c.fillRect(x0, fl, x1 - x0, 700);
  for (let y = fl + 36, i = 0; y < 2200; y += 36 + i * 10, i++) line(c, [[x0, y], [x1, y]], 'rgba(0,0,0,.4)', 3, 1, false); for (let x = x0; x < x1; x += 170) for (let y = fl + 18, i = 0; y < 2100; y += 36 + i * 10, i++) line(c, [[x + hash(x + i) * 120, y], [x + hash(x + i) * 120, y + 30 + i * 8]], 'rgba(0,0,0,.28)', 2, 1, false);
  cel(c, box(120, 1640, 900, 250, 12), { base: '#7a2a2a', shade: '#3a1010', light: [-.5, -.8], depth: 6, lw: 5 }); for (let k = 0; k < 6; k++) line(c, [[150 + k * 150, 1660], [150 + k * 150, 1870]], '#c8a050', 4, .55, false); cel(c, box(150, 1664, 840, 200, 6), { base: 'rgba(0,0,0,0)', shade: '#c8a050', light: [-.5, -.8], depth: 0, lw: 5 });
  // window with curtains
  const wx = 1420; cel(c, box(wx - 190, 880, 380, 470, 4), { base: o.night ? '#0e1630' : '#2a3a5a', shade: '#060a18', light: [-.5, -.8], depth: 8, lw: 9 }); for (let i = 0; i < 24; i++) fill(c, circle(wx - 180 + hash(i) * 360, 890 + hash(i + 4) * 200, 1.4), '#fff', .7); line(c, [[wx, 880], [wx, 1350]], '#14100c', 8, 1, false); line(c, [[wx - 190, 1110], [wx + 190, 1110]], '#14100c', 8, 1, false); cel(c, box(wx - 210, 1350, 420, 22, 3), { base: '#c8c0aa', shade: '#8a8268', light: [-.5, -.8], depth: 3, lw: 4 });
  for (const sd of [-1, 1]) cel(c, smooth([[wx + sd * 190, 840], [wx + sd * 100, 850], [wx + sd * 80, 1100], [wx + sd * 110, 1380], [wx + sd * 210, 1380]]), { base: '#7a2a3a', shade: '#3a1018', light: [-.5, -.8], depth: 10, lw: 5 });
  line(c, [[wx - 230, 836], [wx + 230, 836]], '#2a1a0e', 10, 1, false);
  // fireplace
  const fx = 1000; cel(c, box(fx - 200, 1130, 400, 370, 4), { base: '#7a6a5a', shade: '#3a3028', light: [-.5, -.8], depth: 12, lw: 7 }); fill(c, box(fx - 130, 1230, 260, 270), '#0a0604'); cel(c, box(fx - 220, 1100, 440, 34, 4), { base: '#5a3a22', shade: '#2a180e', light: [-.5, -.8], depth: 5, lw: 4 });
  for (let k = 0; k < 6; k++) fill(c, oval(fx - 60 + k * 24 + Math.sin(t * 7 + k) * 6, 1480 - k % 3 * 22, 14, 36 + Math.sin(t * 9 + k * 2) * 10), k % 2 ? '#ff9a30' : '#ffd060', .9); glow(c, fx, 1400, 520, '255,150,60', .5 + .08 * Math.sin(t * 8));
  // pictures
  for (const [px, py, pw, ph, col] of [[720, 880, 110, 140, '#3a5a4a'], [560, 1010, 80, 100, '#5a4a6a'], [250, 860, 120, 150, '#6a5a3a']]) { cel(c, box(px - pw / 2 - 10, py - 10, pw + 20, ph + 20, 3), { base: '#6a4a22', shade: '#2a1a0a', light: [-.5, -.8], depth: 4, lw: 4 }); fill(c, box(px - pw / 2, py, pw, ph), col); fill(c, oval(px, py + ph * .7, pw * .4, ph * .2), 'rgba(0,0,0,.25)'); }
  glow(c, 560, 900, 700, '255,196,120', o.lamp == null ? .26 : o.lamp);
}
const pxPh = (i, sync) => (1 - sync) * hash(i * 7 + 3) * TAU;
const PX_CLOCKS = [{ k: 'grand', x: 100 }, { k: 'round', x: 340, y: 960, r: 52 }, { k: 'round', x: 540, y: 1040, r: 44 }, { k: 'cuckoo', x: 730, y: 890 }, { k: 'mantel', x: 1000, y: 1100 }, { k: 'grand', x: 1660 }, { k: 'round', x: 1180, y: 960, r: 40 }];
function pxClocks(c, t, sync, amps, tm) {
  PX_CLOCKS.forEach((q, i) => { const ph = pxPh(i, sync), am = amps ? amps[i] : 1; if (q.k === 'grand') pxGrand(c, q.x, 1500, t, ph, am, { tm: (tm || .37) + i * .05 }); else if (q.k === 'round') pxRound(c, q.x, q.y, q.r, t, ph, am, { tm: (tm || .6) + i * .07 }); else if (q.k === 'cuckoo') pxCuckoo(c, q.x, q.y, 1, t, ph, am); else pxMantel(c, q.x, q.y, t, ph, am, { tm: (tm || .1) }); });
}
function pxHand(c, x, y, ang, s = 1) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); line(c, [[-400, 40], [-40, 10]], '#4a4438', 70, 1, false); line(c, [[-200, 20], [-40, 10]], '#26221a', 8, .5, false);
  cel(c, smooth([[-50, -20], [20, -34], [60, -10], [64, 24], [30, 44], [-40, 44]]), { base: '#e0b090', shade: '#a8745a', light: [-.5, -.8], depth: 6, lw: 5 }); for (let f = 0; f < 4; f++) line(c, [[20 + f * 10, -26 + f * 18], [58 + f * 4, -14 + f * 20]], '#a8745a', 8, 1, false); c.restore();
}
function pxNightSky(c, hz) { c.fillStyle = vgrad(c, -400, 1560, [[0, '#0a1028'], [1, '#3a2a4a']]); c.fillRect(-1500, -400, 7000, 2000); for (let i = 0; i < 90; i++) fill(c, circle(-1000 + hash(i) * 5000, -300 + hash(i + 4) * 900, .8 + hash(i + 8) * 1.6), '#fff', .3 + .6 * hash(i + 2)); fill(c, circle(2600, 40, 80), '#f0f0e0', .95); glow(c, 2600, 40, 520, '200,210,255', .3); }
// cutaway of the terrace: six houses, party walls, one oak beam running through all of them
function pxSection(c, t, o = {}) {
  const n = 6, HW = 600, base = 1500, rh = 307, top1 = base - rh, top2 = top1 - rh, sync = o.sync == null ? 1 : o.sync, wp = ['#5a6a4a', '#6a4a5a', '#4a5a6a', '#6a5a3a', '#5a4a6a', '#4a6a5a'];
  pxNightSky(c); fill(c, box(-1500, base + 60, 7000, 900), '#1a1410'); for (let i = 0; i < 60; i++) fill(c, oval(-1400 + i * 120, base + 90 + hash(i) * 60, 50 + hash(i + 2) * 40, 9), '#2a2218', .8);
  for (let i = 0; i < n; i++) {
    const x0 = i * HW, ph = pxPh(i, sync);
    cel(c, box(x0, base, HW, 60, 2), { base: '#5a5448', shade: '#2a2820', light: [-.5, -.8], depth: 4, lw: 3 });
    cel(c, poly([[x0 - 22, top2], [x0 + HW / 2, top2 - 215], [x0 + HW + 22, top2]]), { base: '#3a4250', shade: '#181c24', light: [-.5, -.8], depth: 8, lw: 6 }); for (let k = 1; k < 7; k++) { const u = k / 7; line(c, [[x0 - 22 + (HW / 2 + 22) * u, top2 - 215 * u], [x0 + HW + 22 - (HW / 2 + 22) * u, top2 - 215 * u]], 'rgba(0,0,0,.3)', 3, 1, false); }
    cel(c, box(x0 + 420, top2 - 200, 54, 120, 2), { base: '#8a4a3a', shade: '#4e281e', light: [-.5, -.8], depth: 5, lw: 4 }); fill(c, box(x0 + 414, top2 - 212, 66, 16), '#3a3a42'); if (o.smoke !== false) for (let k = 0; k < 4; k++) fill(c, circle(x0 + 447 + Math.sin(t + k + i) * 10 + k * 8, top2 - 240 - k * 34 - (t * 20 % 30), 14 + k * 5), '#c8ccd8', .16 - k * .03);
    for (const [ty, col, up] of [[top2, wp[(i + 2) % 6], 1], [top1, wp[i], 0]]) {
      cel(c, box(x0, ty, HW, rh, 0), { base: col, shade: '#10100c', light: [-.5, -.8], depth: 0, lw: 0 }); for (let x = x0; x < x0 + HW; x += 30) fill(c, box(x, ty, 14, rh), 'rgba(255,255,255,.07)'); fill(c, box(x0, ty + rh - 60, HW, 60), 'rgba(40,20,10,.55)'); line(c, [[x0, ty + rh - 60], [x0 + HW, ty + rh - 60]], '#2a180e', 5, 1, false);
      const wx = x0 + HW * (up ? .7 : .74); cel(c, box(wx - 52, ty + 60, 104, 134, 3), { base: '#14204a', shade: '#060a18', light: [-.5, -.8], depth: 4, lw: 5 }); line(c, [[wx, ty + 60], [wx, ty + 194]], '#14100c', 4, 1, false); line(c, [[wx - 52, ty + 127], [wx + 52, ty + 127]], '#14100c', 4, 1, false); if (hash(i + up * 9) > .3) glow(c, wx, ty + 127, 130, '255,196,120', .35);
      glow(c, x0 + HW * .35, ty + 120, 260, '255,190,110', .38);
    }
    cel(c, box(x0, top1 - 22, HW, 22, 0), { base: '#4a3018', shade: '#1e1208', light: [-.5, -.8], depth: 4, lw: 3 }); cel(c, box(x0 + 60, top2 + rh - 118, 150, 60, 4), { base: '#c8c0b0', shade: '#7a7468', light: [-.5, -.8], depth: 5, lw: 4 }); cel(c, box(x0 + 60, top2 + rh - 58, 150, 58, 3), { base: '#6a4a22', shade: '#2a1a0a', light: [-.5, -.8], depth: 4, lw: 4 });
    pxGrand(c, x0 + 130, base, t, ph, 1, { k: .4, tm: .1 + i * .12 }); cel(c, box(x0 + 330, base - 62, 100, 12, 2), { base: '#6a4a22', shade: '#2a1a0a', light: [-.5, -.8], depth: 3, lw: 3 }); for (const lx of [x0 + 340, x0 + 420]) line(c, [[lx, base - 50], [lx, base]], '#2a1a0a', 5, 1, false); cel(c, box(x0 + 320, base - 46, 120, 8, 2), { base: '#6a4a22', shade: '#2a1a0a', light: [-.5, -.8], depth: 3, lw: 3 });
    fpuppet(c, x0 + 270, base - 4, .25, fpStandPose(t, { ph: i }), PX_PEOPLE[i % 6], MD_LOOK, false);
    glow(c, x0 + 380, base - 80, 160, '255,200,120', .32);
    pxRound(c, x0 + 400, top2 + 70, 22, t, ph, 1, { tm: .3 + i * .1 });
  }
  for (let i = 0; i <= n; i++) { const x = i * HW; cel(c, box(x - 14, top2 - 40, 28, rh * 2 + 120, 0), { base: '#8a4a3a', shade: '#4e281e', light: [-.5, -.8], depth: 5, lw: 4 }); for (let y = top2 - 36; y < base + 60; y += 26) line(c, [[x - 14, y], [x + 14, y]], 'rgba(20,8,4,.5)', 2, 1, false); }
  // the beam: one oak timber through every house, with ripples travelling along it when the clocks tick
  const y1 = top1 + 2, th = 34, gl = o.beam == null ? 0 : o.beam, pul = o.pulses || [], N = 80, topE = [], botE = [];
  const rip = x => { let a = 0; for (const q of pul) { const d = Math.abs(x - q.x), age = t - q.ts; if (age < 0 || age > 2.2) continue; const front = age * 760, w = Math.exp(-Math.pow((d - front) / 90, 2)) * (1 - age / 2.2); a += w * 7 * Math.sin(d * .07); } return a; };
  for (let k = 0; k <= N; k++) { const x = -30 + k * (n * HW + 60) / N, r = rip(x); topE.push([x, y1 + r]); botE.push([x, y1 + th + r]); }
  const bp = new Path2D(); bp.moveTo(topE[0][0], topE[0][1]); topE.forEach(q => bp.lineTo(q[0], q[1])); for (let k = botE.length - 1; k >= 0; k--) bp.lineTo(botE[k][0], botE[k][1]); bp.closePath();
  cel(c, bp, { base: '#8a5a2e', shade: '#3a200e', light: [-.5, -.8], depth: 10, lw: 5 }); for (let i = 0; i < 60; i++) { const x = -20 + hash(i) * n * HW; line(c, [[x, y1 + 8 + hash(i + 2) * 18 + rip(x)], [x + 60 + hash(i + 4) * 90, y1 + 10 + hash(i + 3) * 16 + rip(x + 80)]], 'rgba(30,14,6,.5)', 2.5, 1, false); }
  if (gl > 0) { for (let k = 0; k < 24; k++) glow(c, -30 + k * (n * HW + 60) / 24, y1 + th / 2, 90, '255,200,100', .5 * gl); c.save(); c.globalAlpha = .5 * gl; c.fill(bp); c.fillStyle = '#ffd890'; c.fill(bp); c.restore(); }
  for (const q of pul) { const age = t - q.ts; if (age < 0 || age > 2.2) continue; for (const sd of [-1, 1]) { const px = q.x + sd * age * 760; glow(c, px, y1 + th / 2, 110, '255,230,160', .7 * (1 - age / 2.2) * Math.max(gl, .5)); } }
  if (o.hands) for (let i = 1; i < n; i++) { const a = clamp(o.hands * (n + 1) - i), x = i * HW, y = base - 150; if (a <= 0) continue; c.save(); c.globalAlpha = a; glow(c, x, y, 150, '255,210,120', .8);
    for (const sd of [-1, 1]) { line(c, [[x + sd * 90, y + 10], [x + sd * 8, y]], PX_WOOD[0], 34, 1, false); cel(c, oval(x + sd * 8, y, 30, 22), { base: '#e0b090', shade: '#a8745a', light: [-.5, -.8], depth: 5, lw: 4 }); }
    for (let f = 0; f < 4; f++) line(c, [[x - 14 + f * 9, y - 12], [x - 10 + f * 9, y + 14]], '#a8745a', 4, 1, false); c.restore(); }
}
const PX_DOOR = ['#1f4a3a', '#2e6a52'];
const pxWalker = (W3, t, x, z0, ph, who, sp = 190) => W3.s(x, z0 - t * sp, 'front', { outfit: who, wph: -t * 1.0 + ph });
function pxStreet(c, t, d, T, cam, o, folk) { const W3 = mhBegin(c, t, cam, Object.assign({ doorCol: PX_DOOR }, o)); (folk || (() => { }))(W3); mdEnd(W3); return W3; }
// ---- hook ------------------------------------------------------------------------------------------------------------------------------
function pxTown(c, t, d, T) {
  const cam = p3cam(t, mmKeys(T, d, [3500, 4, 0, 760, 3800, 0], [[d - .05, [2600, 3, 0, 700, 3800, 0], d * .95]]));
  pxStreet(c, t, d, T, cam, { sky: 'dusk', glow: 0, lit: .6, fog: .12 }, W3 => { pxWalker(W3, t, -200, 1900, 0, 'pxA'); pxWalker(W3, t, 220, 2500, .4, 'pxB'); pxWalker(W3, t, -60, 3100, .8, 'pxC'); });
  chip(c, easeOut(seg(t, T.at('Pendle') - .2, T.at('Pendle') + .2)) * (1 - seg(t, d - .35, d - .05)), 'PENDLE CROSS', '#ffc060', 330, 92);
}
function pxParlour(c, t, d, T) {
  const cam = mmCam(t, T, d, [540, 1190, 1.0, 0], [['ticks', [380, 1130, 1.25, 0], 1.0], ['same', [660, 1100, 1.45, 0], .9]]);
  layer(c, cam, 1, () => { pxRoom(c, t, { lamp: .3 }); pxClocks(c, t, 1); });
  shade(c, .2);
}
function pxRow(c, t, d, T) {
  const cam = mmCam(t, T, d, [500, 1180, 1.0, 0], [['homes', [1500, 1180, 1.0, 0], 2.0], ['beat', [2350, 1200, 1.2, 0], .8]]), pul = []; for (let k = 0; k < 8; k++) pul.push({ x: 300 + (k % 6) * 600, ts: k * 1.11 });
  layer(c, cam, 1, () => pxSection(c, t, { sync: 1, pulses: [] }));
  chip(c, easeOut(seg(t, T.at('Hundreds') - .1, T.at('Hundreds') + .3)) * (1 - seg(t, d - .5, d - .1)), 'HUNDREDS OF CLOCKS', '#ffc060', 330, 70);
  shade(c, .15);
}
// ---- setup -----------------------------------------------------------------------------------------------------------------------------
function pxArrive(c, t, d, T) {
  const zS = lerp(3300, 1500, ease(t / d)), cam = p3cam(t, mmKeys(T, d, [850, 3, 0, 150, 3300, 0], [[d - .05, [800, 3, 0, 150, 1500, 0], d * .95]]));
  pxStreet(c, t, d, T, cam, { sky: 'dusk', glow: 0, lit: .6, fog: .1 }, W3 => { W3.s(0, zS, 'front', { outfit: 'pxMaker', wph: -t * 1.1 }); W3.prop(46, zS, g => { cel(g, box(-10, -330, 100, 130, 10), { base: '#6a4a2a', shade: '#32200e', light: [-.5, -.8], depth: 5, lw: 5 }); line(g, [[-6, -330], [36, -440], [74, -330]], '#2a1a0e', 7, 1, false); line(g, [[-6, -250], [94, -250]], '#2a1a0e', 5, .8, false); }, .29); });
  chip(c, easeOut(seg(t, T.at('clockmaker') - .1, T.at('clockmaker') + .3)) * (1 - seg(t, d - .4, d - .05)), 'THE CLOCKMAKER', '#ffc060', 330, 80);
}
function pxStop(c, t, d, T) {
  const sts = ['stops', 'every', 'pendulum', 'hand'].map(w => T.at(w)), cam = mmCam(t, T, d, [440, 1180, 1.15, 0], [['pendulum', [700, 1150, 1.3, 0], 1.0]]);
  const amps = PX_CLOCKS.map((q, i) => 1 - ease(seg(t, sts[Math.min(3, i % 4)] + (i > 3 ? .5 : 0) + i * .12, sts[Math.min(3, i % 4)] + (i > 3 ? .5 : 0) + i * .12 + .35)));
  layer(c, cam, 1, () => { pxRoom(c, t, { lamp: .3 }); pxClocks(c, t, 1, amps); fpuppet(c, 640, 1600, .62, Object.assign(fpStandPose(t, { ph: 2 }), { handR: [92, -470] }), 'pxMaker', MD_LOOK, false);
    [1, 2, 3].forEach(i => { const q = PX_CLOCKS[i], st = sts[i] + i * .12, a = ease(seg(t, st - .25, st)) * (1 - ease(seg(t, st + .5, st + .9))); if (a > 0) { c.save(); c.globalAlpha = a; pxHand(c, q.x - 100 + (1 - a) * -80, (q.k === 'cuckoo' ? q.y + 220 : q.y + q.r * 3), -.15, .8); c.restore(); } }); });
  shade(c, .2);
}
function pxRestart(c, t, d, T) {
  const cam = mmCam(t, T, d, [600, 1150, 1.1, 0], [[d - .05, [300, 1130, 1.3, 0], d * .8]]), st = PX_CLOCKS.map((q, i) => lerp(T.at('restarts'), d - .6, i / 6));
  const amps = PX_CLOCKS.map((q, i) => ease(seg(t, st[i], st[i] + .25)));
  layer(c, cam, 1, () => { pxRoom(c, t, { lamp: .3 }); pxClocks(c, t, 0, amps); fpuppet(c, 700, 1600, .62, Object.assign(fpStandPose(t, { ph: 2 }), { handL: [-92, -440] }), 'pxMaker', MD_LOOK, false); });
  chip(c, easeOut(seg(t, T.at('minutes') - .1, T.at('minutes') + .3)), 'MINUTES APART', '#ffc060', 330, 80);
  shade(c, .2);
}
// ---- escalation ------------------------------------------------------------------------------------------------------------------------
function pxMidnight(c, t, d, T) {
  const cam = p3cam(t, mmKeys(T, d, [2400, 4, 0, 700, 2600, 0], [[d - .05, [1700, 4, 0, 560, 2200, 0], d * .95]]));
  pxStreet(c, t, d, T, cam, { sky: 'night', glow: 0, lit: .8, fog: .16 });
  chip(c, easeOut(seg(t, T.at('midnight') - .1, T.at('midnight') + .3)) * (1 - seg(t, d - .3, d - .05)), 'MIDNIGHT', '#a8c0ff', 330, 100);
}
function pxStare(c, t, d, T) {
  const cam = mmCam(t, T, d, [540, 1060, 1.0, 0], [[d - .05, [540, 960, 1.25, 0], d * .9]]);
  layer(c, cam, 1, () => { pxRoom(c, t, { lamp: .3, night: true }); pxClocks(c, t, 1); fpuppet(c, 540, 1600, .85, Object.assign(fpStandPose(t, { ph: 3 }), { head: Object.assign({}, idle(t, 3), { brow: .5, lx: Math.sin(t * 1.4) * .5 }) }), 'pxMaker', MD_LOOK, false); });
  shade(c, .3);
}
function pxDrift(c, t, d, T) {
  const sync = ease(seg(t, T.at('pendulums') - .3, T.at('closer') + .8)), cam = mmCam(t, T, d, [520, 1130, 1.1, 0], [['pendulums', [700, 1120, 1.3, 0], 1.2], ['closer', [380, 1100, 1.5, 0], 1.0]]);
  layer(c, cam, 1, () => { pxRoom(c, t, { lamp: .24, night: true }); pxClocks(c, t, sync * .85); });
  shade(c, .3);
}
function pxTogether(c, t, d, T) {
  const cam = mmCam(t, T, d, [420, 1100, 1.5, 0], [['swing', [620, 1160, 1.2, 0], 1.0], [d - .05, [540, 1170, .9, 0], d * .5]]), fl = Math.max(0, Math.sin(TAU * t * .9)) ** 8;
  layer(c, cam, 1, () => { pxRoom(c, t, { lamp: .3, night: true }); pxClocks(c, t, 1); for (const q of PX_CLOCKS) glow(c, q.x, (q.y || 1000) + 60, 200, '255,210,120', .35 * fl); });
  shade(c, .25);
}
// ---- tense -----------------------------------------------------------------------------------------------------------------------------
function pxFloorBG(c, t, rip) {
  mmWall(c, -400, 1500, -300, 2300, '#1a0e08', '#0a0604');
  for (let y = 0, i = 0; y < 2200; y += 120, i++) { cel(c, box(-300, y, 1800, 116, 2), { base: i % 2 ? '#6a4426' : '#7a5230', shade: '#2e1c0e', light: [-.5, -.8], depth: 5, lw: 4 }); for (let x = -300 + (i % 3) * 300; x < 1500; x += 700) { fill(c, circle(x, y + 58, 6), '#2a2a32'); } line(c, [[-300, y + 30], [1500, y + 40]], 'rgba(0,0,0,.18)', 3, 1, false); }
}
function pxRip(c, t, d, T) {
  const r1 = T.at('rips'), k = ease(seg(t, r1, r1 + .5)), cam = mmCam(t, T, d, [540, 900, 1.0, 0], [['floorboards', [540, 1000, 1.3, 0], 1.0], ['nothing', [540, 1300, 1.2, 0], 1.0]]);
  layer(c, cam, 1, () => { pxFloorBG(c, t); fill(c, box(160, 700, 760, 1200), '#0a0604', .96 * k); for (let i = 0; i < 3; i++) { const fy = lerp(780 + i * 120, -600 - i * 200, k * k), fr = k * (i - 1) * .5; c.save(); c.translate(540 + (i - 1) * 40, fy); c.rotate(fr); cel(c, box(-380, -58, 760, 116, 2), { base: '#7a5230', shade: '#2e1c0e', light: [-.5, -.8], depth: 5, lw: 4 }); c.restore(); }
    for (let i = 0; i < 40; i++) fill(c, circle(160 + hash(i) * 760, 700 + hash(i + 3) * 1100 - ((t * 30 + i * 20) % 100), 2 + hash(i + 5) * 3), '#c8b898', .5 * k); pxHand(c, 1000 - 260 * (1 - Math.min(1, k * 1.4)), 1500 - 300 * k, -.5, 1.2); line(c, [[1000, 1500], [1180, 1380]], '#5a5a66', 18, k > .05 ? 1 : 0, false); });
  shade(c, .3);
}
function pxNothing(c, t, d, T) {
  const cam = mmCam(t, T, d, [540, 1000, 1.0, 0], []);
  layer(c, cam, 1, () => { mmWall(c, -400, 1500, -300, 2300, '#0e0806', '#050302'); fill(c, box(100, 600, 880, 1200), '#150c08'); for (let i = 0; i < 70; i++) fill(c, oval(120 + hash(i) * 840, 700 + hash(i + 2) * 1000, 20 + hash(i + 4) * 30, 6), '#2e2218', .7);
    const items = [['wires', 320, 'wire'], ['magnets', 540, 'magnet'], ['machine', 780, 'gear']];
    items.forEach(([w, y, kind], i) => { const a = easeOut(seg(t, T.at(w) - .15, T.at(w) + .3)), xo = 540; if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(xo, 560 + i * 420);
      if (kind === 'wire') { for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(-140 + k * 70, 0, 38, Math.PI, 0); c.arc(-105 + k * 70, 0, 38, Math.PI, 0, true); c.strokeStyle = k % 2 ? '#d8884a' : '#b8682a'; c.lineWidth = 12; c.stroke(); } }
      else if (kind === 'magnet') { c.beginPath(); c.arc(0, 0, 90, Math.PI, 0); c.strokeStyle = '#c42a2a'; c.lineWidth = 56; c.stroke(); c.beginPath(); c.arc(0, 0, 90, Math.PI, Math.PI * 1.25); c.strokeStyle = '#d8d8e0'; c.lineWidth = 56; c.stroke(); c.beginPath(); c.arc(0, 0, 90, Math.PI * 1.75, Math.PI * 2); c.stroke(); line(c, [[-90, 20], [-90, 70]], '#d8d8e0', 56, 1, false); line(c, [[90, 20], [90, 70]], '#d8d8e0', 56, 1, false); }
      else { for (const [gx, gy, gr] of [[-70, 0, 70], [70, -36, 50]]) { cel(c, circle(gx, gy, gr), { base: '#8a8a96', shade: '#3a3a44', light: [-.5, -.8], depth: 5, lw: 5 }); for (let k = 0; k < 10; k++) { const aa = k * TAU / 10 + t * (gx < 0 ? .6 : -.9); fill(c, circle(gx + Math.cos(aa) * (gr + 8), gy + Math.sin(aa) * (gr + 8), 10), '#8a8a96'); } fill(c, circle(gx, gy, gr * .3), '#14141a'); } }
      const x = ease(seg(t, T.at(w) + .15, T.at(w) + .45)); if (x > 0) { line(c, [[-180, -110], [-180 + 360 * x, 110 * (x * 2 - 1) + 0]], '#ff3a30', 22, 1, false); line(c, [[180, -110], [180 - 360 * x, 110 * (x * 2 - 1)]], '#ff3a30', 22, 1, false); } c.restore(); });
    c.fillStyle = '#ffffff'; c.font = '900 64px Anton'; c.textAlign = 'center'; [['wires', 'NO WIRES'], ['magnets', 'NO MAGNETS'], ['machine', 'NO MACHINE']].forEach(([w, s2], i) => { const a = easeOut(seg(t, T.at(w) - .1, T.at(w) + .3)); if (a > 0) { c.save(); c.globalAlpha = a; c.fillText(s2, 540, 400 + i * 420); c.restore(); } }); });
  shade(c, .3);
}
function pxOak(c, t, d, T) {
  const cam = mmCam(t, T, d, [540, 900, 1.0, 0], [['beam', [540, 1100, 1.25, 0], 1.0]]), g = ease(seg(t, T.at('beam') - .2, T.at('oak') + .3));
  layer(c, cam, 1, () => { mmWall(c, -400, 1500, -300, 2300, '#0e0806', '#050302'); fill(c, box(100, 400, 880, 1700), '#150c08');
    cel(c, box(-300, 1000, 1800, 240, 6), { base: '#8a5a2e', shade: '#3a200e', light: [-.5, -.8], depth: 16, lw: 8 }); for (let i = 0; i < 30; i++) line(c, [[-300 + hash(i) * 1800, 1020 + hash(i + 2) * 200], [-200 + hash(i) * 1800 + 200, 1030 + hash(i + 3) * 190]], 'rgba(30,14,6,.5)', 4, 1, false);
    for (const x of [100, 980]) cel(c, box(x - 20, 880, 40, 480, 3), { base: '#5a5a66', shade: '#22222a', light: [-.5, -.8], depth: 6, lw: 5 }); glow(c, 540, 1120, 520 * g + 10, '255,200,110', .7 * g); fill(c, box(-300, 1000, 1800, 240), '#ffd890', .22 * g); });
  shade(c, .3);
}
// ---- reveal ----------------------------------------------------------------------------------------------------------------------------
function pxBeam(c, t, d, T) {
  const g = ease(seg(t, T.at('beam') - .2, T.at('beam') + .6)), cam = mmCam(t, T, d, [500, 1180, .95, 0], [['runs', [1500, 1180, .95, 0], 1.6], ['street', [2800, 1180, .95, 0], 1.0]]);
  layer(c, cam, 1, () => pxSection(c, t, { sync: 1, beam: g }));
  chip(c, easeOut(seg(t, T.at('beam') - .1, T.at('beam') + .3)) * (1 - seg(t, d - .4, d - .05)), 'ONE OAK BEAM', '#ffc060', 330, 80);
  shade(c, .12);
}
function pxShiver(c, t, d, T) {
  const ticks = []; for (let k = 0; k < 4; k++) ticks.push({ x: 2 * 600 + 130, ts: T.at('tick') + k * 1.11 - .1 });
  const cam = mmCam(t, T, d, [1340, 1240, 1.2, 0], [['shiver', [1560, 1210, 1.3, 0], .8], ['along', [2500, 1210, 1.1, 0], 1.3]]);
  layer(c, cam, 1, () => pxSection(c, t, { sync: 1, beam: .8, pulses: ticks }));
  chip(c, easeOut(seg(t, T.at('shiver') - .1, T.at('shiver') + .3)) * (1 - seg(t, d - .4, d - .05)), 'EACH TICK SHIVERS THE WOOD', '#ffd890', 330, 56);
  shade(c, .12);
}
function pxHuygens(c, t, d, T) {
  const f = T.at('fall'), sy = ease(seg(t, f - .2, f + 1.0)), cam = mmCam(t, T, d, [540, 1000, 1.0, 0], [['found', [540, 1020, 1.12, 0], 1.5]]);
  c.fillStyle = vgrad(c, 0, 1920, [[0, '#d8c8a0'], [1, '#b8a47c']]); c.fillRect(0, 0, W, H);
  layer(c, cam, 1, () => { for (let i = 0; i < 90; i++) fill(c, circle(hash(i) * 1500 - 200, hash(i + 3) * 2200 - 100, 40 + hash(i + 2) * 120), '#a8946c', .06);
    for (let y = 300; y < 1800; y += 60) line(c, [[-200, y], [1300, y]], 'rgba(90,60,30,.08)', 2, 1, false);
    for (const x of [200, 880]) { cel(c, box(x - 50, 1100, 100, 24, 3), { base: '#6a4426', shade: '#32200e', light: [-.5, -.8], depth: 4, lw: 4 }); cel(c, box(x - 14, 1100, 28, 420, 3), { base: '#5a3a22', shade: '#2a1a0e', light: [-.5, -.8], depth: 4, lw: 4 }); cel(c, box(x - 60, 1500, 120, 20, 3), { base: '#5a3a22', shade: '#2a1a0e', light: [-.5, -.8], depth: 3, lw: 3 }); }
    cel(c, box(120, 1060, 840, 44, 6), { base: '#8a5a2e', shade: '#3a200e', light: [-.5, -.8], depth: 10, lw: 6 });
    pxGrand(c, 300, 1064, t, 2.4 * (1 - sy), 1, { k: .78, tm: .2 }); pxGrand(c, 780, 1064, t, 0, 1, { k: .78, tm: .55 });
    const ri = easeOut(seg(t, T.at('Huygens') - .1, T.at('Huygens') + .3)); if (ri > 0) { c.save(); c.globalAlpha = ri; c.fillStyle = '#3a2410'; c.font = '700 70px Courier New, monospace'; c.textAlign = 'center'; c.fillText('HUYGENS, 1665', 540, 420); c.font = '700 40px Courier New, monospace'; c.fillText('two clocks, one beam', 540, 490); c.restore(); }
    const st = ease(seg(t, T.at('step') - .1, T.at('step') + .3)); if (st > 0) { c.save(); c.globalAlpha = st; c.fillStyle = '#8a1c14'; c.font = '900 84px Anton'; c.textAlign = 'center'; c.fillText('IN STEP', 540, 1750); c.restore(); } });
  shade(c, .1);
}
// ---- end -------------------------------------------------------------------------------------------------------------------------------
function pxHaunt(c, t, d, T) {
  const cam = p3cam(t, mmKeys(T, d, [2600, 4, 0, 640, 2400, 0], [[d - .05, [1900, 3, 0, 520, 3300, 0], d * .95]]));
  pxStreet(c, t, d, T, cam, { sky: 'night', glow: 0, lit: .9, fog: .2 });
  const g = ease(seg(t, T.at('haunted') - .2, T.at('haunted') + .5)); c.save(); c.globalAlpha = g * .35; c.fillStyle = '#6a7ab0'; c.fillRect(0, 0, W, H); c.restore();
}
function pxHold(c, t, d, T) {
  const h = ease(seg(t, T.at('holding') - .2, T.at('wall') + .1)), cam = mmCam(t, T, d, [800, 1220, 1.0, 0], [['holding', [1200, 1260, 1.1, 0], 1.2], ['wall', [2400, 1260, 1.05, 0], 1.4]]);
  layer(c, cam, 1, () => pxSection(c, t, { sync: 1, beam: .5, hands: h }));
  shade(c, .12);
}
function pxEnd(c, t, d, T) {
  const cam = mmCam(t, T, d, [1100, 1100, 1.0, 0], [[d - .05, [1800, 1050, .5, 0], d * .8]]), pul = []; for (let k = 0; k < 4; k++) for (let i = 0; i < 6; i++) pul.push({ x: i * 600 + 300, ts: k * 1.11 });
  layer(c, cam, 1, () => pxSection(c, t, { sync: 1, beam: .9, hands: 1, pulses: pul }));
  c.fillStyle = vgrad(c, 1200, 1920, [[0, 'rgba(8,6,14,0)'], [.45, 'rgba(8,6,14,.8)'], [1, 'rgba(8,6,14,.7)']]); c.fillRect(0, 1200, W, 720);
  endCard(c, t, d, T);
}
{
  const tick = (d, g = .04) => { const a = []; for (let k = 0; k < d * .9; k++) a.push(['wood', .3 + k * 1.11, g, 0]); return a; };
  const amb = (d, g = .08) => ['wash', 0, g, 0, d];
  Object.assign(SHOT_LIBRARY, {
    pxTown: { draw: pxTown, cues: (T, d) => [amb(d), ['rise', 0, .05, 0, d]] },
    pxParlour: { draw: pxParlour, cues: (T, d) => [amb(d, .06), ['crackle', 0, .1, 0, d], ...tick(d, .08)] },
    pxRow: { draw: pxRow, cues: (T, d) => [amb(d), ...tick(d, .06)] },
    pxArrive: { draw: pxArrive, cues: (T, d) => [amb(d), ['step', .2, .12], ['step', .7, .12], ['step', 1.2, .12], ['step', 1.7, .12], ['step', 2.2, .12], ['step', 2.7, .12]] },
    pxStop: { draw: pxStop, cues: (T, d) => [amb(d, .06), ['crackle', 0, .1, 0, d], ...tick(Math.min(d, 1.4), .08), ['clunk', T.at('stops') + .2, .12], ['clunk', T.at('every') + .2, .12], ['clunk', T.at('pendulum') + .3, .12], ['clunk', T.at('hand') + .3, .14]] },
    pxRestart: { draw: pxRestart, cues: (T, d) => [amb(d, .06), ['crackle', 0, .1, 0, d], ['wood', T.at('restarts') + .1, .1], ['wood', T.at('one') + .1, .1], ['wood', T.at('time') + .1, .1]] },
    pxMidnight: { draw: pxMidnight, cues: (T, d) => [amb(d), ['clunk', .2, .2], ['clunk', .8, .2]] },
    pxStare: { draw: pxStare, cues: (T, d) => [amb(d, .06), ['crackle', 0, .08, 0, d], ...tick(d, .08), ['heart', 0, .06, 0, d]] },
    pxDrift: { draw: pxDrift, cues: (T, d) => [amb(d, .06), ...tick(d, .1), ['rise', .2, .08, 0, d - .3]] },
    pxTogether: { draw: pxTogether, cues: (T, d) => [amb(d, .06), ...tick(d, .16), ['shimmer', .1, .14], ['hit', .1, .12]] },
    pxRip: { draw: pxRip, cues: (T, d) => [amb(d, .06), ['crash', T.at('rips'), .14], ['wood', T.at('floorboards'), .16], ['whoosh', T.at('rips'), .1]] },
    pxNothing: { draw: pxNothing, cues: (T, d) => [amb(d, .06), ['clunk', T.at('wires') + .3, .14], ['clunk', T.at('magnets') + .3, .14], ['clunk', T.at('machine') + .3, .14]] },
    pxOak: { draw: pxOak, cues: (T, d) => [amb(d, .06), ['shimmer', T.at('beam'), .16], ['rise', 0, .1, 0, d], ['heart', 0, .08, 0, d]] },
    pxBeam: { draw: pxBeam, cues: (T, d) => [amb(d), ...tick(d, .06), ['shimmer', T.at('beam'), .12]] },
    pxShiver: { draw: pxShiver, cues: (T, d) => [amb(d), ['wood', T.at('tick'), .14], ['shimmer', T.at('shiver'), .16], ['rise', T.at('along') - .5, .08, 0, 1.2]] },
    pxHuygens: { draw: pxHuygens, cues: (T, d) => [amb(d, .06), ...tick(d, .1), ['shimmer', T.at('fall'), .14], ['hit', T.at('step'), .16]] },
    pxHaunt: { draw: pxHaunt, cues: (T, d) => [amb(d), ['rise', 0, .06, 0, d], ['birds', 0, .06, 0, d]] },
    pxHold: { draw: pxHold, cues: (T, d) => [amb(d), ...tick(d, .06), ['shimmer', T.at('holding'), .14], ['shimmer', T.at('hands'), .14]] },
    pxEnd: { draw: pxEnd, endCard: true, cues: (T, d) => [amb(d), ...tick(d, .06), ['hit', T.at('clock'), .22], ['shimmer', T.at('whole'), .1]] }
  });
}
