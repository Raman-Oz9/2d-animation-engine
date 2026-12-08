// VESNA: escalation + fall shots.
'use strict';
const vvPieces = (k, t) => { const gr = t * t * 60; return { nose: [k * 560, -k * 150 + gr * .4, -k * .55], mid: [k * 60, k * 90 + gr, k * .5 + t * .15], tail: [-k * 420, k * 380 + gr * 1.2, k * 1.0 + t * .4] }; };
function vv_cruise(c, t, d, T) { // DC-9 at cruise, a clock counts the minutes after takeoff
  const cam = bxCam(t, [[0, 330, 1000, 1.0], [d, 760, 1000, 1.05]]), m = Math.round(46 * ease(seg(t, .1, d - .15)));
  vvSky(c, cam, t, { top: '#0c1638', mid: '#4a5090', bot: '#f0a070', cs: 160, cy: 1250 });
  jhLayer(c, cam, 1, g => { vvJet(g, 560, 900 + Math.sin(t * 1.7) * 8, 1.0, -.02 + Math.sin(t * 1.3) * .012, {}); for (const oy of [-6, 26]) { const gr = g.createLinearGradient(220, 0, -1400, 0); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(-1400, 880 + oy, 1620, 6); } });
  vvClouds(c, cam, t, 420, .28, 1000, 6); shade(c, .06);
  chip(c, bxWin(t, .1, d, .2), m + ' MIN AFTER TAKEOFF', '#ffd890', 330, 78);
}
function vv_hold(c, t, d, T) { // luggage hold; the suitcase; the blast
  const te = T.at('exploded'), k = ease(seg(t, 0, te)), fl = Math.max(0, 1 - Math.abs(t - te - .1) / .22), cam = bxCam(t, [[0, 540, 1150, 1.0], [te - .1, 640, 1160, 1.9], [d, 660, 1170, 1.8]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 500, 1700, [[0, '#1c1c24'], [1, '#08080c']]); g.fillRect(-900, 400, 3000, 1500); for (let i = 0; i < 9; i++) line(g, [[-600 + i * 260, 500], [-600 + i * 260, 1500]], 'rgba(120,130,150,.25)', 8, 1, false); fill(g, box(-900, 1500, 3000, 400), '#101016');
    const bag = (x, y, w, h, col, sh) => { cel(g, box(x - w / 2, y - h, w, h, 14), { base: col, shade: sh, light: [-.5, -.8], depth: 8, lw: 6 }); line(g, [[x - w * .15, y - h], [x - w * .15, y - h - 24], [x + w * .15, y - h - 24], [x + w * .15, y - h]], sh, 8, 1, false); line(g, [[x - w / 2 + 14, y - h * .5], [x + w / 2 - 14, y - h * .5]], 'rgba(0,0,0,.3)', 4, 1, false); };
    bag(300, 1500, 300, 200, '#7a3a2a', '#3a160c'); bag(640, 1500, 340, 230, '#2a4a6a', '#10243a'); bag(980, 1500, 280, 190, '#5a4a2a', '#2a200a'); bag(470, 1300, 260, 170, '#4a2a5a', '#20103a'); bag(830, 1300, 300, 180, '#8a6a3a', '#3a2a10'); bag(1130, 1330, 220, 150, '#3a5a3a', '#162a16');
    cel(g, box(660 - 130 + 10, 1500 - 290, 260, 70, 12), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 8, lw: 6 }); // the suitcase on top
    const pu = .5 + .5 * Math.sin(t * 14); g.save(); g.strokeStyle = `rgba(255,90,70,${.35 + .45 * pu})`; g.lineWidth = 8; g.beginPath(); g.roundRect(500, 1196, 300, 120, 20); g.stroke(); g.restore();
    glow(g, 660, 1250, 260 + 40 * pu, '255,70,50', .18 * k + .12 * pu); });
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,236,200,${fl * .95})`; c.fillRect(0, 0, W, H); c.restore(); shade(c, .1);
  if (t > te + .05) { c.save(); c.globalAlpha = Math.min(1, (t - te) * 2) * .5; c.fillStyle = vgrad(c, 400, 1900, [[0, 'rgba(255,170,60,0)'], [1, 'rgba(255,90,30,.6)']]); c.fillRect(0, 0, W, H); c.restore(); }
  chip(c, bxWin(t, .05, te - .05, .2), 'LUGGAGE HOLD', '#ffd890', 330, 104);
}
function vv_break(c, t, d, T) { // the airliner breaks into three; the camera glides down to the tail
  const tb = T.at('But'), k = ease(seg(t, .15, 3.4)), P = vvPieces(k, t), tx = 320 + P.tail[0], ty = 900 + P.tail[1];
  const ct = ease(seg(t, 1.6, tb + .3)), cam = bxCam(t, [[0, 560, 900, 1.05], [1.2, 520, 960, .95], [tb - .5, 420, 1400, 1.05], [tb + .4, tx, ty, 1.5], [d, tx, ty + 140, 1.6]]);
  vvSky(c, cam, t, { top: '#0c1228', mid: '#3a3a78', bot: '#d07860', cs: 0, cy: 1500 });
  jhLayer(c, cam, 1, g => { // debris and smoke trails
    for (const [nm, ox, oy] of [['nose', 480, 0], ['mid', 0, 0], ['tail', -240, 0]]) { const px = 560 + ox + P[nm][0], py = 900 + P[nm][1]; for (let i = 0; i < 14; i++) { const u = i / 14; fill(g, circle(px - (nm === 'nose' ? -1 : 1) * u * 60 + Math.sin(i + t * 3) * 10, py - u * 220 * k, 20 + u * 60 * k), 'rgba(40,36,44,' + .32 * (1 - u) * Math.min(1, k * 2) + ')'); } }
    vvJet(g, 560, 900, 1.0, 0, { parts: P }); const fb = Math.max(0, 1 - t / 1.4); vvFire(g, 560, 900, 480, t, fb * 1.2);
    for (let i = 0; i < 18; i++) { const a = hash(i) * 6.28, r = 60 + (hash(i + 5) * 480) * k, x = 560 + Math.cos(a) * r, y = 900 + Math.sin(a) * r * .8 + t * t * 60 * (.5 + hash(i + 2)); g.save(); g.translate(x, y); g.rotate(t * (2 + hash(i) * 4)); fill(g, poly([[-14, -8], [16, -4], [8, 12], [-12, 8]]), i % 3 ? '#d8dce4' : '#2a5fc0'); g.restore(); } });
  vvClouds(c, cam, t, 160, .22, 1500, 5); shade(c, .06);
  const m = Math.round(33000 - 0 * t); c.save(); c.globalAlpha = Math.min(1, t * 3) * Math.max(0, Math.min(1, (T.at('lost') - t) / .25 + .0)); c.restore();
  chip(c, bxWin(t, .1, T.at('lost') - .1, .15, .2), '33,000 FEET', '#ff9a80', 330, 120);
}
function vvCabin(g, t, o = {}) { // tail-section cross-section: curved shell, seats, windows with streaking sky, floor
  const sky = (x, y, w, h) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = vgrad(g, y, y + h, [[0, '#20306a'], [1, '#e8a080']]); g.fillRect(x, y, w, h); for (let i = 0; i < 6; i++) { const u = (((t * 2.4 + i * .17) % 1) + 1) % 1; fill(g, oval(x + w * (1.2 - u * 1.6), y + h * (.2 + hash(i) * .6), 70, 10), 'rgba(255,255,255,.55)'); } g.restore(); };
  g.fillStyle = '#1a1c28'; g.fillRect(-900, 300, 3000, 1500);
  cel(g, box(-300, 560, 1700, 880, 40), { base: '#dfe3ea', shade: '#8a92a2', light: [-.5, -.8], depth: 10, lw: 8 }); fill(g, box(-260, 600, 1620, 800), '#b8bcc8');
  for (let i = 0; i < 6; i++) { const x = -120 + i * 280; cel(g, box(x, 660, 130, 190, 50), { base: '#e8ecf2', shade: '#8a92a2', light: [-.5, -.8], depth: 5, lw: 5 }); sky(x + 14, 676, 102, 158); }
  g.fillStyle = vgrad(g, 1260, 1440, [[0, '#4a4e60'], [1, '#2a2c3a']]); g.fillRect(-260, 1260, 1620, 180); line(g, [[-260, 1260], [1360, 1260]], '#1a1c28', 6, 1, false);
  for (let i = 0; i < 4; i++) { const x = 40 + i * 340; cel(g, box(x, 900, 240, 360, 24), { base: '#2a5fc0', shade: '#12306a', light: [-.5, -.8], depth: 8, lw: 6 }); cel(g, box(x + 20, 860, 70, 140, 20), { base: '#2a5fc0', shade: '#12306a', light: [-.5, -.8], depth: 5, lw: 5 }); fill(g, box(x + 10, 1010, 220, 18), 'rgba(255,255,255,.2)'); }
}
function vv_cart(c, t, d, T) { // pinned inside the tail by a food cart
  const tc = T.at('cart'), spin = Math.sin(t * 1.5) * .12 + .22, cam = bxCam(t, [[0, 520, 1180, 1.0, spin * .8], [tc - .1, 520, 1180, 1.3, spin], [tc + .6, 460, 1260, 1.9, spin * .7], [d, 440, 1290, 2.1, spin * .5]]);
  bxView(c, cam, g => { vvCabin(g, t);
    const pose = Object.assign(sbP('sit', t, { ph: 1 }).pose, { lean: .45 });
    vvPer(g, 440, 1330, .6, Object.assign(emo(pose, t > tc + 1 ? 'strain' : 'fear', t, .9), { handF: [150, -470], handB: [190, -420] }), 'vvV', 1);
    // the food cart: wedged across her legs and waist
    g.save(); g.translate(560, 1180); g.rotate(-.09); cel(g, box(-110, -70, 300, 270, 8), vvSteel); fill(g, box(-96, -52, 272, 28), '#98a4ac'); fill(g, box(-96, -12, 272, 28), '#98a4ac'); for (let i = 0; i < 3; i++) { cel(g, box(-88 + i * 90, -50 + (i % 2) * 40, 74, 22, 4), { base: '#f2eee2', shade: '#aaa48a', light: [-.5, -.8], depth: 3, lw: 3 }); } line(g, [[-110, 56], [190, 56]], '#6a757c', 4, 1, false); for (let i = 0; i < 4; i++) line(g, [[-90 + i * 90, 66], [-90 + i * 90, 190]], '#8a959c', 3, 1, false); cel(g, oval(-60, 214, 26, 26), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, oval(150, 214, 26, 26), { base: '#2a2a30', shade: '#0a0a0e', light: [-.5, -.8], depth: 4, lw: 4 }); line(g, [[190, -70], [250, -150]], '#6a757c', 10, 1, false); g.restore(); });
  shade(c, .14); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = vgrad(c, 0, 1920, [[0, 'rgba(255,255,255,1)'], [1, 'rgba(140,130,150,1)']]); c.fillRect(0, 0, W, H); c.restore();
  chip(c, bxWin(t, tc - .1, d, .2), 'PINNED BY A FOOD CART', '#ffd890', 330, 70);
}
function vv_fall(c, t, d, T) { // the tail section plunges ten kilometres
  const u = ease(seg(t, 0, d)), camY = lerp(300, 3300, u), cam = { x: 540, y: camY, z: 1, alive: true }, m = Math.round(10160 * (1 - u));
  jhLayer(c, cam, .3, g => { g.fillStyle = vgrad(g, 0, 3200, [[0, '#0c1230'], [.35, '#3a4a88'], [.75, '#c8a0a0'], [1, '#f6e8e0']]); g.fillRect(-2600, -400, 6400, 4600); });
  for (const [p, a, n, bl] of [[.6, .35, 8, 0], [1.0, .45, 7, 0], [1.4, .55, 6, 8]]) jhLayer(c, cam, p, g => { g.save(); if (bl) g.filter = 'blur(' + bl + 'px)'; for (let i = 0; i < n * 5; i++) { const cy = i * 300 / p * 1.0 + hash(i + p * 9) * 200, cx = -500 + hash(i * 2 + p) * 2100; fill(g, oval(cx, cy, 300 * p, 50 * p), 'rgba(255,255,255,' + a + ')'); fill(g, oval(cx + 140, cy - 30, 200 * p, 40 * p), 'rgba(255,255,255,' + a + ')'); } g.restore(); });
  c.save(); c.translate(540 + Math.sin(t * 2.2) * 30, 960); c.rotate(.5 + t * .5 + Math.sin(t * 3) * .1); c.scale(1.9, 1.9); vvJet(c, 240, 0, 1, 0, { only: 'tail' }); c.restore();
  c.save(); for (let i = 0; i < 26; i++) { const x = hash(i) * W, uu = ((t * 3.2 + hash(i + 4)) % 1), y = H - uu * (H + 400) + 200; line(c, [[x, y], [x, y - 140 - hash(i + 2) * 200]], 'rgba(255,255,255,.35)', 3, 1, false); } c.restore();
  jhFore(c, cam, g => { for (let i = 0; i < 6; i++) fill(g, oval(-100 + hash(i) * 1300, camY + 1600 - ((t * 1500 + i * 500) % 2600), 260, 40), 'rgba(255,255,255,.3)'); });
  shade(c, .06); c.save(); c.textAlign = 'center'; c.font = '150px Anton'; c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 20; c.fillText(m.toLocaleString('en-US'), 540, 360); c.font = '54px Anton'; c.fillStyle = '#ffd890'; c.fillText('METRES', 540, 430); c.restore();
}
