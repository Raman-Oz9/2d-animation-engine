// LETTERS FROM A DEAD SON: environments, props, outfits, shots part 1. Scale book 1 m = 294 px, puppet s=.6, floor line FL=1500.
'use strict';
const ltFL = 1500, ltS = .6, ltBase = Object.assign({}, OUTFITS.pxD);
const ltSkin = ['#efc5a2', '#b98862'];
Object.assign(OUTFITS, {
  ltA1: Object.assign({}, ltBase, { style: 'shirt', coat: ['#6f8f5e', '#2c4a24'], legs: ['#5a4a6a', '#2a2036'], boot: ['#2a1a10', '#100804'], cap: null, hair: ['#6a4a2a', '#2a1a0c'], skin: ltSkin, glasses: false, beard: null, woman: true, long: true }),
  ltA2: Object.assign({}, ltBase, { style: 'shirt', coat: ['#8a6a8a', '#40284a'], legs: ['#4a4a5a', '#20202c'], boot: ['#2a1a10', '#100804'], cap: null, hair: ['#a8a0a0', '#605a5a'], skin: ltSkin, glasses: false, beard: null, woman: true, long: true }),
  ltA3: Object.assign({}, ltBase, { style: 'shirt', coat: ['#9a86a8', '#4a3a5a'], legs: ['#4a4a5a', '#20202c'], boot: ['#2a1a10', '#100804'], cap: null, hair: ['#f0f0f4', '#b0b0bc'], skin: ['#e8c4a8', '#b08a6c'], glasses: true, beard: null, woman: true, long: true }),
  ltH1: Object.assign({}, ltBase, { style: 'suit', coat: ['#4a4a56', '#1a1a22'], shirtCol: '#f4f0e6', tie: ['#6a2a2a', '#2a1010'], legs: ['#2a2a34', '#101018'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#6a5a4a', '#2a2018'], skin: ltSkin, glasses: false, beard: 'moustache', woman: false }),
  ltH2: Object.assign({}, ltBase, { style: 'suit', coat: ['#4a4a56', '#1a1a22'], shirtCol: '#f4f0e6', tie: ['#6a2a2a', '#2a1010'], legs: ['#2a2a34', '#101018'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#9a9a9e', '#5a5a60'], skin: ltSkin, glasses: true, beard: 'moustache', woman: false }),
  ltH3: Object.assign({}, ltBase, { style: 'suit', coat: ['#3a3a44', '#14141a'], shirtCol: '#f4f0e6', tie: ['#6a2a2a', '#2a1010'], legs: ['#2a2a34', '#101018'], boot: ['#1a1410', '#0a0806'], cap: null, hair: ['#f0f0f4', '#b0b0bc'], skin: ['#e8c4a8', '#b08a6c'], glasses: true, beard: 'moustache', woman: false }),
  ltSol: Object.assign({}, ltBase, { style: 'shirt', coat: ['#7a7a52', '#3a3a22'], legs: ['#6a6a48', '#30301e'], boot: ['#1a1410', '#0a0806'], cap: ['#5a5a3a', '#2a2a18'], hair: ['#4a3a2a', '#1a1208'], skin: ltSkin, glasses: false, beard: null, woman: false }),
  ltTh: Object.assign({}, ltBase, { style: 'shirt', coat: ['#7a7a52', '#3a3a22'], legs: ['#6a6a48', '#30301e'], boot: ['#1a1410', '#0a0806'], cap: ['#5a5a3a', '#2a2a18'], hair: ['#4a3a2a', '#1a1208'], skin: ltSkin, glasses: false, beard: null, woman: false }),
  ltM: Object.assign({}, ltBase, { style: 'shirt', coat: ['#8a7a5a', '#3a3020'], legs: ['#3a3a44', '#16161c'], boot: ['#1a1410', '#0a0806'], cap: ['#6a5a3a', '#2a2010'], hair: ['#6a5a4a', '#2a2018'], skin: ltSkin, glasses: false, beard: null, woman: false }),
  ltW: Object.assign({}, ltBase, { style: 'shirt', coat: ['#c8a05a', '#6a4a14'], legs: ['#5a3a3a', '#281414'], boot: ['#2a1a10', '#100804'], cap: null, hair: ['#2a1a12', '#0e0806'], skin: ltSkin, glasses: false, beard: null, woman: true, long: true })
});
const ltWin = (t, a, b) => bxWin(t, a, b, .25);
const ltInk = '#2a2a6a', ltPaperC = ['#f4ecd6', '#cdbf9a'];
// ---------- environments ----------
function ltSky(g, m, t, o = {}) {
  const P = { day: ['#4a8ad0', '#a8d4f0', '#f4efd8'], dusk: ['#2a2a5a', '#a85a6a', '#f4a870'], night: ['#040612', '#0c1432', '#1c2850'], dawn: ['#3a5a9a', '#e8a8a0', '#ffe0b0'], snow: ['#8a98a8', '#b8c4d0', '#dce2e8'], grey: ['#6a7480', '#9aa4ae', '#c8ced4'], autumn: ['#7a7ab0', '#e8b890', '#f8e0b0'] }[m];
  g.fillStyle = vgrad(g, -900, 1250, [[0, P[0]], [.55, P[1]], [1, P[2]]]); g.fillRect(-2400, -1000, 6400, 2400);
  if (m === 'night') { for (let i = 0; i < 70; i++) fill(g, circle(-1800 + hash(i) * 4800, -600 + hash(i + 9) * 1300, 1.5 + hash(i + 3) * 2.4), `rgba(255,250,230,${.35 + .5 * Math.abs(Math.sin(t * 1.4 + i))})`); glow(g, 1800, 120, 280, '200,215,255', .35); fill(g, circle(1800, 120, 62), '#f2f4ee'); fill(g, circle(1824, 108, 54), P[1]); }
  if (m === 'day' || m === 'dawn' || m === 'autumn') for (let i = 0; i < 8; i++) fill(g, oval(-1800 + ((i * 560 + t * 8) % 5000), 100 + hash(i) * 600, 260, 36), 'rgba(255,255,255,.5)');
  const hc = { night: ['#060a18', '#0a1022'], dusk: ['#3a2a4a', '#2a2038'], dawn: ['#7a6a7a', '#5a5068'], day: ['#7aa070', '#5a8a58'], snow: ['#b4bcc8', '#9aa4b0'], grey: ['#7a8490', '#626c78'], autumn: ['#9a7a5a', '#7a5a3a'] }[m];
  fill(g, smooth([[-2400, 1420], [-1600, 1180], [-900, 1260], [-200, 1120], [700, 1240], [1500, 1140], [2400, 1250], [3200, 1180], [3600, 1420]], true, 1 / 6), hc[0]);
  fill(g, smooth([[-2400, 1480], [-1400, 1330], [-500, 1400], [500, 1300], [1400, 1380], [2400, 1310], [3600, 1480]], true, 1 / 6), hc[1]);
  for (let i = 0; i < 18; i++) { const x = -2200 + i * 330 + hash(i) * 120, h = 130 + hash(i + 4) * 120; fill(g, poly([[x - 56, 1420], [x, 1420 - h], [x + 56, 1420]]), m === 'snow' ? '#c8d0d8' : hc[1]); }
}
function ltGround(g, m, FL = ltFL) { const c = { night: ['#0e1a14', '#06100a'], dusk: ['#3a4a3a', '#1a2a1a'], dawn: ['#5a7a5a', '#3a5a3a'], day: ['#5a9a48', '#3a7a30'], snow: ['#e8eef4', '#b8c4d0'], grey: ['#6a8a62', '#4a6a44'], autumn: ['#9a7a3a', '#6a4a1a'] }[m]; g.fillStyle = vgrad(g, FL - 20, FL + 400, [[0, c[0]], [1, c[1]]]); g.fillRect(-2400, FL - 20, 6400, 520); fill(g, poly([[-2400, FL + 60], [3600, FL + 60], [3600, FL + 150], [-2400, FL + 150]]), m === 'snow' ? '#c8d0d8' : 'rgba(120,100,70,.55)'); }
function ltCottage(g, x, t, o = {}) { // house wall x..x+1500, porch deck at FL-40, porch light at x+1060. o.lit: window light 0..1, o.light: porch light on, o.mode
  const FL = ltFL, st = { light: [-.5, -.8], depth: 8, lw: 6 }, night = o.mode === 'night' || o.mode === 'dusk', lit = o.lit == null ? (night ? 1 : .2) : o.lit;
  cel(g, box(x, FL - 760, 1500, 760, 4), Object.assign({ base: o.wall || '#d8c8a4', shade: '#7a6a4a' }, st)); for (let i = 0; i < 16; i++) line(g, [[x, FL - 740 + i * 46], [x + 1500, FL - 740 + i * 46]], 'rgba(60,40,20,.14)', 3, 1, false);
  cel(g, poly([[x - 90, FL - 750], [x + 750, FL - 1080], [x + 1590, FL - 750]]), Object.assign({ base: o.roof || '#5a4a52', shade: '#241a24' }, st)); for (let i = 1; i < 6; i++) line(g, [[x - 90 + i * 90, FL - 750 - i * 55], [x + 1590 - i * 90, FL - 750 - i * 55]], 'rgba(0,0,0,.2)', 3, 1, false);
  cel(g, box(x + 1180, FL - 1090, 120, 280, 4), Object.assign({ base: '#9a5a44', shade: '#4a2418' }, st));
  for (const [wx, ww] of [[x + 170, 270], [x + 520, 270], [x + 1160, 270]]) { const wy = FL - 600; cel(g, box(wx - 14, wy - 14, ww + 28, 360, 6), Object.assign({ base: '#f2ece0', shade: '#a89c84' }, st)); fill(g, box(wx, wy, ww, 332), lit > .05 ? `rgb(${Math.round(40 + 190 * lit)},${Math.round(36 + 150 * lit)},${Math.round(30 + 60 * lit)})` : '#16202a'); if (lit > .1) glow(g, wx + ww / 2, wy + 170, 300, '255,200,120', .33 * lit); line(g, [[wx + ww / 2, wy], [wx + ww / 2, wy + 332]], '#f2ece0', 10, 1, false); line(g, [[wx, wy + 166], [wx + ww, wy + 166]], '#f2ece0', 10, 1, false); }
  cel(g, box(x + 800, FL - 620, 240, 580, 6), Object.assign({ base: o.door || '#3a5a7a', shade: '#16283a' }, st)); fill(g, box(x + 836, FL - 560, 168, 170), lit > .05 ? `rgba(255,214,140,${.5 + .4 * lit})` : '#102030'); fill(g, circle(x + 1004, FL - 330, 12), '#d8b040');
  // porch: deck, posts, lean-to roof
  cel(g, box(x + 700, FL - 40, 900, 40, 2), Object.assign({ base: '#9a7a52', shade: '#4a341c' }, st)); cel(g, poly([[x + 660, FL - 720], [x + 1640, FL - 700], [x + 1640, FL - 760], [x + 660, FL - 780]]), Object.assign({ base: '#5a4a52', shade: '#241a24' }, st)); for (const px of [x + 720, x + 1570]) cel(g, box(px - 16, FL - 720, 32, 680, 4), Object.assign({ base: '#ece4d0', shade: '#a89c84' }, st));
  line(g, [[x + 740, FL - 190], [x + 1550, FL - 190]], '#ece4d0', 12, 1, false); for (let i = 0; i < 14; i++) line(g, [[x + 760 + i * 60, FL - 190], [x + 760 + i * 60, FL - 40]], '#ece4d0', 8, 1, false);
  // porch light
  line(g, [[x + 1060, FL - 718], [x + 1060, FL - 670]], '#2a2a30', 6, 1, false); cel(g, box(x + 1034, FL - 672, 52, 66, 10), Object.assign({ base: '#2a2a30', shade: '#0a0a0e' }, st)); const on = o.light !== false; fill(g, box(x + 1042, FL - 664, 36, 50), on ? `rgba(255,${200 + 30 * Math.sin(t * 9) | 0},120,.98)` : '#3a3a40'); if (on) { glow(g, x + 1060, FL - 640, 420 + 18 * Math.sin(t * 7), '255,205,130', .55); fill(g, poly([[x + 1060, FL - 610], [x + 880, FL - 40], [x + 1240, FL - 40]]), 'rgba(255,214,150,.13)'); }
  if (on && night) for (let i = 0; i < 5; i++) { const a = t * (1.4 + i * .3) + i * 1.7; fill(g, circle(x + 1060 + Math.cos(a) * (50 + i * 14), FL - 640 + Math.sin(a * 1.3) * (40 + i * 8), 3.2), 'rgba(255,240,200,.85)'); }
  // yard: path, fence, bush
  fill(g, poly([[x + 880, FL - 20], [x + 1140, FL - 20], [x + 1300, FL + 120], [x + 760, FL + 120]]), 'rgba(150,130,100,.5)');
  for (let i = 0; i < 12; i++) { const fx = x - 220 + i * 66; cel(g, poly([[fx, FL + 8], [fx, FL - 150], [fx + 22, FL - 178], [fx + 44, FL - 150], [fx + 44, FL + 8]]), { base: '#ece4d0', shade: '#7a7060', light: [-.5, -.8], depth: 4, lw: 4 }); }
  cel(g, smooth([[x + 300, FL], [x + 280, FL - 80], [x + 380, FL - 130], [x + 480, FL - 70], [x + 470, FL]], true, 1 / 6), { base: '#4a7a42', shade: '#1c3a1a', light: [-.5, -.8], depth: 6, lw: 5 });
}
function ltPostOutside(g, x, t, o = {}) { // village post office front
  const FL = ltFL, st = { light: [-.5, -.8], depth: 8, lw: 6 };
  cel(g, box(x, FL - 700, 900, 700, 4), Object.assign({ base: '#9a4a3a', shade: '#4a1c14' }, st)); for (let r = 0; r < 14; r++) for (let k = 0; k < 15; k++) if ((r + k) % 2) fill(g, box(x + k * 60, FL - 696 + r * 50, 60, 50), 'rgba(0,0,0,.07)');
  cel(g, box(x - 40, FL - 720, 980, 60, 4), Object.assign({ base: '#3a3a44', shade: '#14141a' }, st)); cel(g, poly([[x - 60, FL - 710], [x + 450, FL - 900], [x + 960, FL - 710]]), Object.assign({ base: '#4a4a56', shade: '#1a1a22' }, st));
  cel(g, box(x + 120, FL - 640, 660, 120, 8), Object.assign({ base: '#1c2a3a', shade: '#080e16' }, st)); g.save(); g.font = '84px Anton'; g.textAlign = 'center'; g.fillStyle = '#ffd890'; g.fillText('POST OFFICE', x + 450, FL - 548); g.restore();
  for (const wx of [x + 90, x + 590]) { cel(g, box(wx, FL - 460, 220, 300, 6), Object.assign({ base: '#f2ece0', shade: '#a89c84' }, st)); fill(g, box(wx + 14, FL - 446, 192, 272), o.lit ? '#f0c878' : '#6a8aa8'); if (o.lit) glow(g, wx + 110, FL - 310, 260, '255,200,120', .35); line(g, [[wx + 110, FL - 446], [wx + 110, FL - 174]], '#f2ece0', 8, 1, false); }
  cel(g, box(x + 350, FL - 590 + 130, 200, 460, 6), Object.assign({ base: '#2a4a3a', shade: '#0e1e16' }, st)); fill(g, box(x + 380, FL - 440, 140, 150), o.lit ? '#f0c878' : '#6a8aa8');
  cel(g, box(x + 860, FL - 360, 60, 330, 4), Object.assign({ base: '#c8202a', shade: '#6a1016' }, st)); fill(g, box(x + 876, FL - 330, 28, 20), '#1a1a1a'); // pillar box
  cel(g, box(x + 330, FL - 8, 240, 16, 2), Object.assign({ base: '#8a8478', shade: '#3a3830' }, st));
}
function ltPostIn(g, t, o = {}) { // post office interior; call before puppets. Returns nothing. counter drawn by ltCounter after them.
  const FL = ltFL; g.fillStyle = vgrad(g, 200, FL, [[0, '#7a5a3a'], [1, '#5a3e24']]); g.fillRect(-900, 200, 3000, FL - 200); for (let i = 0; i < 26; i++) line(g, [[-900 + i * 120, 200], [-900 + i * 120, FL]], 'rgba(0,0,0,.18)', 4, 1, false);
  g.fillStyle = vgrad(g, FL, FL + 500, [[0, '#4a3420'], [1, '#2a1c10']]); g.fillRect(-900, FL, 3000, 600); for (let i = 0; i < 20; i++) line(g, [[-900 + i * 160, FL], [-1300 + i * 240, FL + 500]], 'rgba(0,0,0,.25)', 4, 1, false);
  fill(g, box(-900, FL - 300, 3000, 20), '#3a2a18');
  // pigeonholes with letters
  cel(g, box(-60, FL - 880, 620, 580, 6), { base: '#4a3220', shade: '#1c1208', light: [-.5, -.8], depth: 8, lw: 6 }); for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) { const cx = -40 + k * 100, cy = FL - 860 + r * 112; fill(g, box(cx, cy, 90, 100), '#1a1008'); if (hash(r * 7 + k) > .35) { fill(g, box(cx + 8, cy + 54, 74, 40), '#f4ecd6'); fill(g, box(cx + 14, cy + 60, 52, 6), 'rgba(0,0,0,.25)'); } if (o.target && r === o.target[0] && k === o.target[1]) { fill(g, box(cx + 6, cy + 44, 78, 50), '#f4ecd6'); glow(g, cx + 45, cy + 70, 70, '255,220,150', .5 + .2 * Math.sin(t * 4)); } }
  // clock + lamp
  cel(g, circle(900, FL - 840, 80), { base: '#f4ecd6', shade: '#cdbf9a', light: [-.5, -.8], depth: 6, lw: 8 }); line(g, [[900, FL - 840], [900, FL - 896]], '#2a1a10', 6, 1, false); line(g, [[900, FL - 840], [936, FL - 820]], '#2a1a10', 8, 1, false);
  line(g, [[600, 200], [600, FL - 1060]], '#2a2a30', 5, 1, false); cel(g, poly([[540, FL - 1060], [660, FL - 1060], [700, FL - 990], [500, FL - 990]]), { base: '#2a4a3a', shade: '#0e1e16', light: [-.5, -.8], depth: 5, lw: 5 }); glow(g, 600, FL - 940, 560, '255,205,130', o.dim ? .3 : .5); fill(g, poly([[540, FL - 990], [660, FL - 990], [900, FL - 40], [300, FL - 40]]), 'rgba(255,214,150,.07)');
}
function ltCounter(g, x0, w, o = {}) { const FL = ltFL; cel(g, box(x0, FL - 310, w, 310, 4), { base: '#6a4a2c', shade: '#241608', light: [-.5, -.8], depth: 8, lw: 7 }); for (let i = 0; i < w / 90; i++) cel(g, box(x0 + 14 + i * 90, FL - 280, 72, 250, 6), { base: '#7a5a38', shade: '#3a2410', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(x0 - 20, FL - 336, w + 40, 30, 4), { base: '#8a6a44', shade: '#3a2410', light: [-.5, -.8], depth: 5, lw: 5 }); }
function ltScale(g, x, y, t, tip = 0) { g.save(); g.translate(x, y); cel(g, box(-60, -16, 120, 16, 4), { base: '#c8a040', shade: '#6a4a10', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(-10, -150, 20, 140, 4), { base: '#c8a040', shade: '#6a4a10', light: [-.5, -.8], depth: 4, lw: 4 }); g.save(); g.translate(0, -150); g.rotate(tip); line(g, [[-130, 0], [130, 0]], '#c8a040', 8, 1, false); for (const sx of [-130, 130]) { line(g, [[sx, 0], [sx - 36, 60]], '#8a6a20', 3, 1, false); line(g, [[sx, 0], [sx + 36, 60]], '#8a6a20', 3, 1, false); cel(g, smooth([[sx - 50, 60], [sx + 50, 60], [sx + 30, 76], [sx - 30, 76]], true, 1 / 6), { base: '#c8a040', shade: '#6a4a10', light: [-.5, -.8], depth: 4, lw: 4 }); } g.restore(); g.restore(); }
function ltKitchen(g, t, o = {}) { // kitchen: wallpaper wall, window, sideboard with drawer; o.drawer 0..1 open; o.night
  const FL = ltFL; g.fillStyle = vgrad(g, 200, FL, [[0, o.night ? '#6a5a4a' : '#d8c49a'], [1, o.night ? '#4a3c30' : '#b8a074']]); g.fillRect(-900, 200, 3000, FL - 200); for (let i = 0; i < 40; i++) for (let r = 0; r < 12; r++) fill(g, circle(-880 + i * 80 + (r % 2) * 40, 260 + r * 100, 5), 'rgba(120,70,60,.22)');
  g.fillStyle = vgrad(g, FL, FL + 500, [[0, '#7a5a3a'], [1, '#3a2a18']]); g.fillRect(-900, FL, 3000, 600); for (let i = 0; i < 18; i++) line(g, [[-900 + i * 170, FL], [-1200 + i * 240, FL + 500]], 'rgba(0,0,0,.22)', 4, 1, false); fill(g, box(-900, FL - 130, 3000, 130), o.night ? '#3a2e24' : '#8a6a46');
  cel(g, box(80, FL - 920, 330, 440, 8), { base: '#f2ece0', shade: '#a89c84', light: [-.5, -.8], depth: 8, lw: 7 }); fill(g, box(104, FL - 896, 282, 392), o.night ? '#16223a' : '#a8d4f0'); line(g, [[245, FL - 896], [245, FL - 504]], '#f2ece0', 10, 1, false); line(g, [[104, FL - 700], [386, FL - 700]], '#f2ece0', 10, 1, false); if (!o.night) glow(g, 245, FL - 700, 340, '255,244,200', .35);
  // sideboard with the drawer
  cel(g, box(560, FL - 560, 640, 560, 6), { base: '#8a5a34', shade: '#3a2010', light: [-.5, -.8], depth: 10, lw: 7 }); cel(g, box(540, FL - 590, 680, 40, 6), { base: '#a87848', shade: '#4a2e14', light: [-.5, -.8], depth: 6, lw: 6 });
  const dr = o.drawer || 0; cel(g, box(600, FL - 520, 560, 160, 8), { base: '#9a6a3c', shade: '#4a2e14', light: [-.5, -.8], depth: 6, lw: 6 }); fill(g, circle(880, FL - 440, 14), '#d8b040'); if (dr > 0) { fill(g, box(612, FL - 520, 536, 160 * dr * 0 + 24), '#1a1008'); }
  cel(g, box(600, FL - 340, 270, 300, 8), { base: '#9a6a3c', shade: '#4a2e14', light: [-.5, -.8], depth: 6, lw: 6 }); cel(g, box(890, FL - 340, 270, 300, 8), { base: '#9a6a3c', shade: '#4a2e14', light: [-.5, -.8], depth: 6, lw: 6 });
  // table with cloth + chair
  cel(g, box(1500, FL - 220, 500, 30, 6), { base: '#f4ecd6', shade: '#cdbf9a', light: [-.5, -.8], depth: 5, lw: 5 }); cel(g, poly([[1520, FL - 190], [1980, FL - 190], [1990, FL - 110], [1510, FL - 110]]), { base: '#e8dcc0', shade: '#b8a880', light: [-.5, -.8], depth: 5, lw: 5 }); for (const lx of [1540, 1940]) line(g, [[lx, FL - 190], [lx, FL]], '#6a4a2c', 14, 1, false);
  // kettle + clock
  cel(g, smooth([[700, FL - 590], [790, FL - 590], [800, FL - 680], [750, FL - 720], [690, FL - 680]], true, 1 / 6), { base: '#c8ccd4', shade: '#6a707c', light: [-.5, -.8], depth: 5, lw: 5 }); cel(g, circle(1000, FL - 780, 60), { base: '#f4ecd6', shade: '#cdbf9a', light: [-.5, -.8], depth: 5, lw: 6 }); line(g, [[1000, FL - 780], [1000, FL - 826]], '#2a1a10', 5, 1, false); line(g, [[1000, FL - 780], [1030, FL - 764]], '#2a1a10', 6, 1, false);
  if (o.night) { fill(g, box(-900, 200, 3000, FL - 200), 'rgba(10,14,30,.3)'); } glow(g, 1000, 520, 700, '255,214,150', o.night ? .34 : .18);
}
function ltPaper(g, x, y, w, h, rot, o = {}) { // a sheet of paper with real text lines
  g.save(); g.translate(x, y); g.rotate(rot || 0); fill(g, box(-w / 2 + 8, -h / 2 + 12, w, h), 'rgba(0,0,0,.28)'); cel(g, box(-w / 2, -h / 2, w, h, 4), { base: o.col || ltPaperC[0], shade: ltPaperC[1], light: [-.5, -.8], depth: 6, lw: 5 });
  if (o.worn) { for (let i = 0; i < 5; i++) line(g, [[-w / 2 + 20, -h / 2 + (i + 1) * h / 6], [w / 2 - 20, -h / 2 + (i + 1) * h / 6 + (i % 2 ? 6 : -6)]], 'rgba(90,70,40,.18)', 3, 1, false); line(g, [[0, -h / 2], [0, h / 2]], 'rgba(90,70,40,.22)', 3, 1, false); }
  g.fillStyle = o.ink || ltInk; g.textAlign = o.al || 'left'; const fs = o.fs || 34; g.font = (o.italic === false ? '' : 'italic ') + '700 ' + fs + 'px Crimson'; const lines = o.lines || [], n = o.n == null ? lines.length : o.n;
  for (let i = 0; i < lines.length; i++) { const ln = lines[i], a = Math.min(1, Math.max(0, n - i)); if (a <= 0) continue; const s = ln.slice(0, Math.max(1, Math.round(ln.length * a))); g.fillText(s, (o.al === 'center' ? 0 : -w / 2 + 34), -h / 2 + 60 + i * (fs + 12)); }
  g.restore();
}
function ltEnvelope(g, x, y, s, rot, o = {}) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); fill(g, box(-176, -108, 360, 230, 6), 'rgba(0,0,0,.28)'); cel(g, box(-180, -114, 360, 228, 6), { base: o.col || '#f2e8d0', shade: '#cdbf9a', light: [-.5, -.8], depth: 6, lw: 6 }); line(g, [[-180, -114], [0, 20], [180, -114]], 'rgba(120,100,60,.45)', 4, 1, false);
  if (o.stamp !== false) { cel(g, box(110, -96, 56, 68, 2), { base: '#c8202a', shade: '#6a1016', light: [-.5, -.8], depth: 3, lw: 3 }); fill(g, circle(138, -62, 14), '#f4ecd6'); c2(g, 90, -36); }
  g.fillStyle = ltInk; g.font = 'italic 700 34px Crimson'; g.textAlign = 'center'; (o.lines || ['Mrs. Agnes Hale', 'Rose Cottage']).forEach((l, i) => g.fillText(l, -10, 30 + i * 40)); g.restore(); function c2(g, x, y) { g.save(); g.strokeStyle = 'rgba(40,30,20,.5)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 30, 0, 6.28); g.stroke(); g.restore(); } }
function ltFlower(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); line(g, [[0, 70], [-6, -10]], '#5a7a3a', 6, 1, false); fill(g, oval(-26, 40, 22, 9), '#6a8a4a'); fill(g, oval(22, 28, 22, 9), '#6a8a4a'); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; cel(g, oval(-6 + Math.cos(a) * 28, -22 + Math.sin(a) * 28, 22, 13), { base: '#c8408a', shade: '#6a1a4a', light: [-.5, -.8], depth: 3, lw: 3 }); } fill(g, circle(-6, -22, 14), '#f0c040'); g.restore(); }
// ---------- shots ----------
function lt_porch(c, t, d, T) { // hook: night, the porch light, Agnes with a letter
  const cam = bxCam(t, [[0, 600, 1130, .9], [d, 1330, 1250, 1.45]]);
  bxView(c, cam, g => { ltSky(g, 'night', t); ltGround(g, 'night'); ltCottage(g, 0, t, { mode: 'night', light: true });
    glSit(g, t, 1330, ltFL - 40, ltS, 'ltA3', 1, { h: 200, back: 360, d: 210, arm: true, col: ['#7a5a38', '#2a1a0c'], emo: 'smile', k: .8, ph: 2, hf: [120, -320], hb: [104, -306] }); ltEnvelope(g, 1330 + 76, ltFL - 40 - 190, .16, -.35, { lines: [] }); });
  shade(c, .08); mgStamp(c, ltWin(t, .1, d), t, 'ROSE COTTAGE', 'ENGLAND'); chip(c, ltWin(t, .25, d), '40 YEARS', '#ffd890', 330, 110);
}
function lt_letters(c, t, d, T) { // 'letter': a pile of letters grows month by month
  const tm = T.at('month'), n = Math.floor(ease(seg(t, .1, d - .2)) * 24), cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 1000, 1.08]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#2a2018'], [1, '#14100c']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 700, 700, '255,200,120', .35); cel(g, box(-200, 1240, 1500, 700, 10), { base: '#7a5a38', shade: '#3a2410', light: [-.5, -.8], depth: 10, lw: 7 });
    for (let i = 0; i < n; i++) { const ang = (hash(i) - .5) * .8, x = 540 + (hash(i + 3) - .5) * 460, y = 1240 - 16 - (i * 17) % 260 - Math.floor(i / 8) * 8; const drop = ease(seg(t, .1 + i * (d - .5) / 24, .1 + i * (d - .5) / 24 + .35)); ltEnvelope(g, x, lerp(-200, y, drop) + 150, .5, ang * (1 - 0 * drop), { stamp: true, lines: [] }); } });
  shade(c, .06); chip(c, ltWin(t, .15, d), 'EVERY MONTH', '#ffd890', 330, 108); const k = Math.min(40, Math.round(n * 40 / 24)); bxText(c, 'LETTER ' + k, 540, 420, 64, 'rgba(255,230,190,.9)');
}
function lt_photo(c, t, d, T) { // 'Her son had been dead since the war': the portrait with a black ribbon
  const cam = bxCam(t, [[0, 540, 960, 1.0], [d, 540, 980, 1.14]]), td = T.at('dead'), cd = ease(seg(t, td - .1, td + .8));
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#3a2a1c'], [1, '#1c120a']]); g.fillRect(-300, -200, 1900, 2400); fill(g, box(-300, 1380, 1900, 600), '#2a1a0e'); cel(g, box(80, 1320, 920, 80, 6), { base: '#6a4a2a', shade: '#2a1a0c', light: [-.5, -.8], depth: 8, lw: 6 });
    cel(g, box(300, 520, 480, 640, 10), { base: '#3a2810', shade: '#140c04', light: [-.5, -.8], depth: 12, lw: 8 }); g.save(); g.beginPath(); g.rect(340, 560, 400, 560); g.clip(); g.fillStyle = vgrad(g, 560, 1120, [[0, '#cdb48a'], [1, '#8a7048']]); g.fillRect(340, 560, 400, 560); bxPer(g, 540, 1719, 1.3, bxE('watch', t, 'smile', .5, { ph: 3, wph: 0 }), 'ltTh', 1); g.fillStyle = 'rgba(120,90,40,.35)'; g.fillRect(340, 560, 400, 560); g.restore(); fxVig(c, 0);
    line(g, [[300, 520], [300, 760]], '#0a0a0a', 30, 1, false); fill(g, poly([[300, 520], [388, 520], [300, 610]]), '#0a0a0a'); // mourning ribbon
    cel(g, box(840, 1120, 70, 200, 4), { base: '#f4ecd6', shade: '#cdbf9a', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, ellipse2(875, 1100, 14, 30 + 3 * Math.sin(t * 9)), '#ffd070'); glow(g, 875, 1100, 190, '255,200,110', .5); });
  c.save(); c.globalAlpha = .55 * cd; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore(); shade(c, .08);
  fxSlam(c, 'DEAD SINCE THE WAR', 540, 330, t - td, 76, '#ff9a8a');
  function ellipse2(x, y, rx, ry) { return oval(x, y, rx, ry); }
}
function lt_village(c, t, d, T) { // 1945, a village at dawn
  const cam = bxCam(t, [[0, 1100, 1100, .85], [d, 400, 1130, 1.0]]);
  bxView(c, cam, g => { ltSky(g, 'dawn', t); glow(g, 300, 1250, 700, '255,214,160', .45); ltGround(g, 'dawn'); for (let i = 0; i < 6; i++) { const hx = -700 + i * 520; cel(g, box(hx, ltFL - 400, 340, 400, 4), { base: ['#d8c8a4', '#c8b894', '#e0d0b0'][i % 3], shade: '#6a5a3a', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, poly([[hx - 30, ltFL - 395], [hx + 170, ltFL - 560], [hx + 370, ltFL - 395]]), { base: '#6a4a52', shade: '#2a1a24', light: [-.5, -.8], depth: 5, lw: 5 }); fill(g, box(hx + 40, ltFL - 300, 80, 110), '#f0c878'); fill(g, box(hx + 210, ltFL - 300, 80, 110), '#f0c878'); for (let k = 0; k < 3; k++) fill(g, circle(hx + 250 + Math.sin(t + k) * 10, ltFL - 640 - k * 60 - ((t * 20) % 60), 20 + k * 8), 'rgba(220,220,230,.3)'); }
    ltPostOutside(g, 640, t, { lit: true }); cel(g, box(-1200, ltFL - 900, 70, 900, 4), { base: '#cdbf9a', shade: '#6a5a3a', light: [-.5, -.8], depth: 6, lw: 5 }); cel(g, poly([[-1215, ltFL - 900], [-1165, ltFL - 1200], [-1115, ltFL - 900]]), { base: '#4a4a56', shade: '#1a1a22', light: [-.5, -.8], depth: 5, lw: 5 });
    for (let i = 0; i < 4; i++) { const bx = -400 + ((t * 70 + i * 520) % 2400); fill(g, poly([[bx, 560 + i * 30], [bx + 28, 548 + i * 30 + Math.sin(t * 10 + i) * 8], [bx + 56, 560 + i * 30]]), '#2a2a34'); } });
  shade(c, .06); mgStamp(c, ltWin(t, .1, d), t, '1945', 'END OF THE WAR'); 
}
function lt_postoffice(c, t, d, T) { // Harold at his counter
  const th = T.at('Harold'), cam = bxCam(t, [[0, 1000, 1250, 1.5], [d, 1080, 1250, 1.9]]);
  bxView(c, cam, g => { ltPostIn(g, t); glPer(g, 1060, ltFL, ltS, bxE('watch', t, 'neutral', .7, { ph: 1, wph: t * .8 }), 'ltH1', 1); ltCounter(g, 640, 900); ltScale(g, 1250, ltFL - 336, t, 0); cel(g, box(760, ltFL - 600, 18, 260, 2), { base: '#c8a040', shade: '#6a4a10', light: [-.5, -.8], depth: 3, lw: 3 }); for (let i = 0; i < 6; i++) line(g, [[800 + i * 60, ltFL - 600], [800 + i * 60, ltFL - 340]], '#c8a040', 6, 1, false); line(g, [[700, ltFL - 600], [1500, ltFL - 600]], '#c8a040', 8, 1, false); });
  shade(c, .06); mgLower(c, ltWin(t, th - .1, d), 'HAROLD', 'VILLAGE POSTMASTER', 380);
}
function lt_telegram(c, t, d, T) { // a telegram: the news that Thomas will never come home
  const tn = T.at('never'), a = ease(seg(t, .1, .8)), cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 1000, 1.2]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#2a2018'], [1, '#14100c']]); g.fillRect(-300, -200, 1900, 2400); glow(g, 540, 900, 760, '255,200,120', .3);
    g.save(); g.translate(0, lerp(300, 0, a)); g.globalAlpha = a; cel(g, box(150, 560, 780, 560, 4), { base: '#e8d890', shade: '#a89850', light: [-.5, -.8], depth: 10, lw: 7 }); fill(g, box(150, 560, 780, 70), '#c8202a'); g.font = '48px Anton'; g.fillStyle = '#f4ecd6'; g.textAlign = 'center'; g.fillText('WAR OFFICE TELEGRAM', 540, 612);
    g.fillStyle = '#2a2018'; g.font = '700 40px Crimson'; ['DEEPLY REGRET TO INFORM YOU', 'THAT YOUR SON', 'THOMAS HALE', 'WILL NOT RETURN HOME'].forEach((l, i) => { if (t > .8 + i * .55) { g.save(); g.globalAlpha = Math.min(1, (t - .8 - i * .55) * 4); g.fillText(l, 540, 720 + i * 80); g.restore(); } });
    g.restore();
    });
  shade(c, .08); chip(c, ltWin(t, tn - .1, d), 'NEVER COME HOME', '#ff9a8a', 330, 100);
}
function lt_drawer(c, t, d, T) { // 'He could not deliver it': he hides the telegram in the drawer
  const tx = T.at('deliver'), cam = bxCam(t, [[0, 900, 1220, 1.1], [d, 780, 1230, 1.35]]), op = ease(seg(t, .1, .5)) * (1 - ease(seg(t, tx - .1, tx + .4)));
  bxView(c, cam, g => { ltPostIn(g, t, { dim: true }); cel(g, box(600, ltFL - 500, 600, 500, 6), { base: '#6a4a2c', shade: '#241608', light: [-.5, -.8], depth: 10, lw: 7 });
    const slide = ease(seg(t, .1, .55)) * (1 - ease(seg(t, tx, tx + .5)) * 1);
    cel(g, box(640, ltFL - 440, 520, 150, 8), { base: '#7a5a38', shade: '#3a2410', light: [-.5, -.8], depth: 6, lw: 6 }); fill(g, circle(900, ltFL - 360, 14), '#d8b040');
    glPer(g, 620, ltFL, ltS, bxE('watch', t, 'sad', .9, { ph: 2, wph: 0 }), 'ltH1', 1); cel(g, box(720, ltFL - 585, 360, 6, 2), { base: '#2a1a0c', shade: '#000', depth: 2, lw: 2 });
    const k = ease(seg(t, tx, tx + .6)); ltPaper(g, lerp(800, 860, k), lerp(ltFL - 600, ltFL - 400, k), 140, 100, -.12 * (1 - k), { col: '#e8d890', lines: [] }); });
  shade(c, .1); chip(c, ltWin(t, tx - .2, d), 'HE COULD NOT', '#ffd890', 330, 100);
}
function lt_write(c, t, d, T) { // he writes the letter himself, by lamp
  const tw = T.at('wrote'), tc = T.at('Cheerful'), n = Math.min(5, (t - .4) * 1.6), cam = bxCam(t, [[0, 700, 1230, 1.3], [d, 680, 1250, 1.6]]);
  bxView(c, cam, g => { ltPostIn(g, t, { dim: true }); const DT = ltFL - 230; cel(g, box(600, DT, 560, 30, 5), { base: '#8a6a44', shade: '#3a2410', light: [-.5, -.8], depth: 6, lw: 6 }); for (const lx of [630, 1130]) line(g, [[lx, DT + 30], [lx, ltFL]], '#5a3e24', 16, 1, false); cel(g, box(1000, DT - 130, 14, 130, 3), { base: '#c8a040', shade: '#6a4a10', light: [-.5, -.8], depth: 3, lw: 3 }); cel(g, poly([[950, DT - 130], [1064, DT - 130], [1090, DT - 190], [924, DT - 190]]), { base: '#2a4a3a', shade: '#0e1e16', light: [-.5, -.8], depth: 4, lw: 4 }); glow(g, 1008, DT - 150, 420, '255,205,130', .5);
    glSit(g, t, 400, ltFL, ltS, 'ltH1', 1, { h: 215, back: 360, d: 210, col: ['#7a5a38', '#2a1a0c'], emo: 'sad', ph: 1, k: .8, hf: [200 + Math.sin(t * 6) * 6, -392], hb: [180, -380], lean: .14 });
    ltPaper(g, 810, DT - 4, 300, 20, 0, { lines: [] }); ltPaper(g, 800, DT - 250, 420, 250, -.03, { col: '#e6d8b4', worn: true, lines: ['Dear Mum,', 'All is well here. The food', 'is better than you would think.', 'Keep the porch light on.'], n: n, fs: 30 }); line(g, [[700, DT - 14], [720, DT - 40]], '#1a1a1a', 4, 1, false); });
  shade(c, .08); chip(c, ltWin(t, tw, d), 'HE WROTE IT HIMSELF', '#ffd890', 330, 80);
}
Object.assign(SHOT_LIBRARY, {
  lt_porch: { draw: lt_porch, cues: (T, d) => [['wash', 0, .1, 0, d], ['birds', 0, .04, 0, d], ['shimmer', .5, .1]] },
  lt_letters: { draw: lt_letters, cues: (T, d) => [['wash', 0, .06, 0, d], ['step', .3, .1], ['step', .9, .1], ['step', 1.3, .1]] },
  lt_photo: { draw: lt_photo, cues: (T, d) => [['wash', 0, .08, 0, d], ['hit', T.at('dead'), .2], ['heart', T.at('dead'), .12, 0, d - T.at('dead')]] },
  lt_village: { draw: lt_village, cues: (T, d) => [['wash', 0, .08, 0, d], ['birds', 0, .1, 0, d]] },
  lt_postoffice: { draw: lt_postoffice, cues: (T, d) => [['wash', 0, .06, 0, d], ['clunk', .3, .08]] },
  lt_telegram: { draw: lt_telegram, cues: (T, d) => [['wash', 0, .06, 0, d], ['scratch', .8, .08, 0, 1.2], ['hit', T.at('never'), .2]] },
  lt_drawer: { draw: lt_drawer, cues: (T, d) => [['wash', 0, .06, 0, d], ['clunk', T.at('deliver') + .3, .2]] },
  lt_write: { draw: lt_write, cues: (T, d) => [['wash', 0, .06, 0, d], ['scratch', .4, .1, 0, d - .5]] }
});
