// PAINTED CINEMATIC ('sk'): luminous painted skies with lit clouds, god rays, bloom, lens flare, bokeh dust, rim-lit figures, haze depth.
// Modern "emotional anime-cinematic" look used by the biggest narrated story channels, built procedurally for the 2.5D pipeline.
'use strict';
const SK = { cl: {}, tmp: null, tmp2: null };
const skN = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), h = (a, b) => hash(a * 127 + b * 311 + 17); return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v); };
const skF = (x, y, o = 5) => { let v = 0, a = .5, s = 1; for (let i = 0; i < o; i++) { v += a * skN(x * s, y * s); s *= 2.03; a *= .5; } return v; };
function skClouds(key, w, h, seed, lit, shade, cover = .5, stretch = 2.2) { // painted cumulus lit from the lower-right; returns canvas
  if (SK.cl[key]) return SK.cl[key]; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), im = g.createImageData(w, h), hx = i => parseInt(i.slice(1), 16), L = [hx(lit) >> 16 & 255, hx(lit) >> 8 & 255, hx(lit) & 255], S = [hx(shade) >> 16 & 255, hx(shade) >> 8 & 255, hx(shade) & 255];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / w * 5 + seed, v = y / h * 5 / stretch * 2 + seed, wx = skF(u + 3, v + 1, 3) * .9, wy = skF(u + 7, v + 5, 3) * .9, f = skF(u + wx, v + wy, 6), f2 = skF(u + wx + .06, v + wy - .05, 6); const a = smoothstep(1 - cover - .08, 1 - cover + .16, f) * smoothstep(0, .12, y / h) * smoothstep(0, .12, 1 - y / h) * smoothstep(0, .08, x / w) * smoothstep(0, .08, 1 - x / w); const li = clamp(.55 + (f2 - f) * 9); const i = (y * w + x) * 4; im.data[i] = lerp(S[0], L[0], li); im.data[i + 1] = lerp(S[1], L[1], li); im.data[i + 2] = lerp(S[2], L[2], li); im.data[i + 3] = a * 255; }
  g.putImageData(im, 0, 0); const o = document.createElement('canvas'); o.width = w; o.height = h; const og = o.getContext('2d'); og.filter = 'blur(1.6px)'; og.drawImage(cv, 0, 0); return SK.cl[key] = o;
}
function smoothstep(a, b, x) { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }
function skSky(g, stops, glowX, glowY, glowCol, t) { g.fillStyle = vgrad(g, -700, 1700, stops); g.fillRect(-2600, -1400, 6400, 3600); glow(g, glowX, glowY, 1000, glowCol, .38); glow(g, glowX, glowY, 380, glowCol, .4); }
function skCloudLayer(g, key, x, y, w, h, alpha, lit, shade, seed, cover, drift) { const cv = skClouds(key, 640, 256, seed, lit, shade, cover); g.save(); g.globalAlpha = alpha; g.drawImage(cv, x + drift, y, w, h); g.restore(); }
function skHaze(g, y, h, rgba) { g.fillStyle = vgrad(g, y - h, y + h * .2, [[0, rgba.replace(/[\d.]+\)$/, '0)')], [.75, rgba], [1, rgba.replace(/[\d.]+\)$/, '0)')]]); g.fillRect(-2600, y - h, 6400, h * 1.2); }
function skRidge(g, y, amp, col, seed, haze) { const pts = [[-2600, 2600]]; for (let x = -2600; x <= 3600; x += 50) pts.push([x, y - amp * (skF(x * .0016 + seed, seed, 4) * 1.6)]); pts.push([3600, 2600]); const p = poly(pts); g.fillStyle = vgrad(g, y - amp * 1.4, y + 120, [[0, col[0]], [1, col[1]]]); g.fill(p); if (haze) skHaze(g, y + 20, amp * 1.2, haze); }
function skRays(g, x, y, t, n, col, a) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const ang = -Math.PI * .5 + (i / n - .5) * 2.6 + Math.sin(t * .3 + i) * .02, w = .03 + hash(i) * .05, L = 3000; const gr = g.createLinearGradient(x, y, x + Math.cos(ang) * L, y + Math.sin(ang) * L); gr.addColorStop(0, `rgba(${col},${a * (.5 + hash(i + 2))})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang - w) * L, y + Math.sin(ang - w) * L); g.lineTo(x + Math.cos(ang + w) * L, y + Math.sin(ang + w) * L); g.fill(); } g.restore(); }
function skBokeh(g, t, n, area, col, rmin, rmax, a) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const r = rmin + hash(i + 4) * (rmax - rmin), x = area[0] + (hash(i) * area[2] + Math.sin(t * .3 + i * 1.7) * 40 + t * 12 * (1 + hash(i + 8))) % area[2], y = area[1] + hash(i + 2) * area[3] + Math.sin(t * .5 + i) * 30 - (t * 8 * hash(i + 5)) % 80; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${col},${a * (.5 + .5 * Math.sin(t * 1.5 + i))})`); gr.addColorStop(.7, `rgba(${col},${a * .5})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } g.restore(); }
function skGrass(g, t, y, n, col, hmax, x0, x1) { g.save(); g.fillStyle = col; for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / n + hash(i) * 20, h = hmax * (.4 + hash(i + 1) * .6), sw = Math.sin(t * 1.6 + i * .7 + x * .004) * h * .12; g.beginPath(); g.moveTo(x - 9, y); g.quadraticCurveTo(x + sw * .4, y - h * .6, x + sw, y - h); g.quadraticCurveTo(x + sw * .5 + 4, y - h * .5, x + 9, y); g.fill(); } g.restore(); }
// rim-lit silhouette: draws fn() twice-in-tmp, tints body with gradient, adds a light-edge on the side facing the light
function skFig(g, fn, body, rimCol, lx, ly, rimW = 7, blur = 2) {
  const cv = g.canvas, M = g.getTransform(); if (!SK.tmp || SK.tmp.width !== cv.width || SK.tmp.height !== cv.height) { SK.tmp = document.createElement('canvas'); SK.tmp2 = document.createElement('canvas'); SK.tmp.width = SK.tmp2.width = cv.width; SK.tmp.height = SK.tmp2.height = cv.height; }
  const a = SK.tmp.getContext('2d'), b = SK.tmp2.getContext('2d'); a.setTransform(1, 0, 0, 1, 0, 0); a.clearRect(0, 0, cv.width, cv.height); a.setTransform(M); a.globalAlpha = 1; fn(a); a.setTransform(1, 0, 0, 1, 0, 0);
  b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, cv.width, cv.height); b.drawImage(SK.tmp, 0, 0); b.globalCompositeOperation = 'destination-out'; const k = rimW * Math.hypot(M.a, M.b); b.drawImage(SK.tmp, -lx * k, -ly * k); b.globalCompositeOperation = 'source-in'; b.fillStyle = rimCol; b.fillRect(0, 0, cv.width, cv.height); b.globalCompositeOperation = 'source-over';
  a.globalCompositeOperation = 'source-in'; a.fillStyle = body; a.setTransform(1, 0, 0, 1, 0, 0); a.fillRect(0, 0, cv.width, cv.height); a.globalCompositeOperation = 'source-over';
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(SK.tmp, 0, 0); g.filter = `blur(${blur}px)`; g.globalCompositeOperation = 'lighter'; g.drawImage(SK.tmp2, 0, 0); g.filter = 'none'; g.globalAlpha = .9; g.drawImage(SK.tmp2, 0, 0); g.restore();
}
const skFigLayer = (g, fn, a, b, rim, lx, ly) => { const p = vgrad(g, 0, 1, [[0, a], [1, b]]); skFig(g, fn, a, rim, lx, ly); };
function skGradeFx(c, t, o = {}) { // bloom + split-tone + vignette + fine grain
  const cv = c.canvas; if (!SK.bl) { SK.bl = document.createElement('canvas'); SK.bl.width = cv.width >> 2; SK.bl.height = cv.height >> 2; } const b = SK.bl.getContext('2d');
  b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.filter = 'brightness(1.15) contrast(1.35) blur(10px)'; b.drawImage(cv, 0, 0, SK.bl.width, SK.bl.height); b.filter = 'none';
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = o.bloom === undefined ? .3 : o.bloom; c.drawImage(SK.bl, 0, 0, cv.width, cv.height); c.restore();
  c.save(); c.setTransform(SCALE, 0, 0, SCALE, 0, 0); c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .7; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.top || '#2a5a9a'); g.addColorStop(.6, '#ffffff'); g.addColorStop(1, o.bot || '#ff9a4a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const v = c.createRadialGradient(540, 940, 520, 540, 960, 1350); v.addColorStop(0, 'rgba(5,0,15,0)'); v.addColorStop(1, 'rgba(5,0,15,.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  const q = Math.floor(t * 24); c.globalAlpha = .5; for (let i = 0; i < 70; i++) { c.fillStyle = hash(i + q * 3) > .5 ? 'rgba(255,250,235,.10)' : 'rgba(0,0,10,.10)'; c.fillRect(hash(i * 7 + q * 13) * W, hash(i * 3 + q * 31) * H, 2, 2); } c.restore();
}
// ---------------- shots ----------------
function sk_porch(c, t, d, T) {
  const cam = bxCam(t, [[0, 600, 1180, .84], [d, 840, 1310, 1.52]]); const SUN = [900, 1330];
  cuView(c, cam, (L, g) => {
    L(.15, g => { skSky(g, [[0, '#070b2a'], [.4, '#1c2c78'], [.62, '#6a4a9a'], [.8, '#e8805a'], [1, '#ffc27a']], SUN[0], SUN[1], '255,150,80', t); skCloudLayer(g, 'c1', -700 + t * 6, 500, 2600, 640, .9, '#ffb07a', '#2a2a70', 3, .55, 0); skCloudLayer(g, 'c2', -400 + t * 10, 880, 2200, 420, .85, '#ffd09a', '#5a3a88', 9, .5, 0); for (let i = 0; i < 70; i++) fill(g, pkC(-1200 + hash(i) * 3300, -300 + hash(i + 7) * 800, 1.6 + hash(i + 2) * 2.4), `rgba(255,245,225,${.35 + .5 * Math.abs(Math.sin(t * 1.4 + i))})`); });
    L(.5, g => skRidge(g, 1300, 180, ['#3a3a8a', '#7a4a8a'], 2, 'rgba(255,150,100,.35)')); L(.75, g => skRidge(g, 1420, 120, ['#1a2058', '#3a2868'], 6, 'rgba(255,130,90,.25)'));
    L(1, g => { g.fillStyle = vgrad(g, 1470, 1950, [[0, '#14173f'], [1, '#05061a']]); g.fillRect(-2600, 1480, 6400, 900); skRays(g, SUN[0], SUN[1], t, 9, '255,170,100', .06);
      g.save(); g.fillStyle = '#080b22'; cnCottageSk(g, t); g.restore();
      const rock = Math.sin(t * 1.5) * .02; skFig(g, a => { a.save(); a.translate(920, 1500); a.rotate(rock); a.translate(-920, -1500); cnWoman(a, 900, 1500, .62, { sit: true, hand: [120, -470], hand2: [60, -420], head: .4 + Math.sin(t * .8) * .1 }); a.restore(); }, '#0c1030', '#ffb070', 1, -.3, 6, 2);
      glow(g, 1040, 1235, 90, '255,200,120', .55); fill(g, box(985, 1210, 76, 54), 'rgba(255,225,160,.95)'); });
    L(1.25, g => { skBokeh(g, t, 16, [-400, 1100, 2200, 700], '255,190,110', 8, 26, .5); skGrass(g, t, 1720, 70, '#04040f', 340, -500, 1700); });
  });
  skGradeFx(c, t); chip(c, bxWin(t, .3, d, .25, .25), '40 YEARS', '#ffd890', 330, 110);
}
function cnCottageSk(g, t) { const K = '#080b22';
  fill(g, poly([[-60, 1510], [-60, 1150], [740, 1150], [740, 1510]]), K); fill(g, poly([[-110, 1160], [330, 900], [790, 1160]]), K); fill(g, box(470, 800, 70, 220), K); fill(g, poly([[700, 1190], [1200, 1190], [1200, 1230], [700, 1230]]), K); [760, 1120].forEach(px => fill(g, box(px - 12, 1190, 24, 320), K)); fill(g, box(700, 1500, 520, 36), K);
  [[40, 1240], [500, 1240]].forEach(([wx, wy]) => { glow(g, wx + 90, wy + 90, 360, '255,170,70', .55); const gr = g.createLinearGradient(0, wy, 0, wy + 190); gr.addColorStop(0, '#ffd890'); gr.addColorStop(1, '#ff9a3a'); g.fillStyle = gr; g.fillRect(wx, wy, 180, 190); g.strokeStyle = K; g.lineWidth = 10; g.beginPath(); g.moveTo(wx + 90, wy); g.lineTo(wx + 90, wy + 190); g.moveTo(wx, wy + 95); g.lineTo(wx + 180, wy + 95); g.stroke(); });
  fill(g, box(280, 1290, 150, 220), K); glow(g, 910, 1260, 420, '255,190,90', .6 + .05 * Math.sin(t * 7)); fill(g, pkC(910, 1262, 16), '#fff0b8'); }
function sk_letters(c, t, d, T) {
  const n = Math.floor(ease(seg(t, .1, d - .2)) * 24), cam = bxCam(t, [[0, 540, 1000, 1], [d, 540, 1050, 1.14]]), SUN = [540, 800];
  cuView(c, cam, (L, g) => {
    L(.15, g => { skSky(g, [[0, '#1a1a5a'], [.35, '#6a3a8a'], [.6, '#e8587a'], [.8, '#ff9a5a'], [1, '#ffd08a']], SUN[0], SUN[1], '255,190,120', t); glow(g, SUN[0], SUN[1], 300, '255,240,200', .8); fill(g, pkC(SUN[0], SUN[1], 130), '#fff4d0'); skCloudLayer(g, 'c3', -600 + t * 8, 350, 2400, 700, .95, '#ffc890', '#4a2a78', 5, .6, 0); skCloudLayer(g, 'c4', -300 + t * 14, 900, 2000, 400, .9, '#ffe0b0', '#8a4a8a', 12, .5, 0); });
    L(.55, g => skRidge(g, 1290, 150, ['#5a2a6a', '#8a3a6a'], 8, 'rgba(255,150,110,.3)'));
    L(1, g => { g.fillStyle = vgrad(g, 1380, 1920, [[0, '#2a1238'], [1, '#08040f']]); g.fillRect(-2600, 1390, 6400, 900); skRays(g, SUN[0], SUN[1], t, 12, '255,200,140', .05); g.fillStyle = '#12081e'; g.fillRect(522, 1000, 36, 490); g.beginPath(); g.moveTo(410, 1010); g.quadraticCurveTo(410, 880, 540, 870); g.quadraticCurveTo(700, 880, 700, 1010); g.closePath(); g.fill(); fill(g, box(680, 890, 12, 70), '#e8384a');
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,170,110,.8)'; g.lineWidth = 5; g.beginPath(); g.moveTo(410, 1010); g.quadraticCurveTo(410, 880, 540, 870); g.quadraticCurveTo(700, 880, 700, 1010); g.stroke(); g.restore(); });
    L(1.1, g => { for (let i = 0; i < n; i++) { const t0 = .1 + i * (d - .5) / 24, u = clamp((t - t0) / .55); if (t < t0) continue; const x = 540 + (hash(i + 3) - .5) * 460 + Math.sin(t * 2 + i) * 30 * (1 - u), y = lerp(-250, 1450 - (i % 8) * 12 - Math.floor(i / 8) * 20, easeOut(u)); g.save(); g.translate(x, y); g.rotate((hash(i) - .5) * 1.3 + (1 - u) * Math.sin(t * 4 + i)); glow(g, 0, 0, 90, '255,210,150', .5); const gr = g.createLinearGradient(-40, -28, 40, 28); gr.addColorStop(0, '#fff6dc'); gr.addColorStop(1, '#ffc88a'); g.fillStyle = gr; g.fillRect(-40, -28, 80, 56); g.strokeStyle = 'rgba(180,110,70,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-40, -28); g.lineTo(0, 2); g.lineTo(40, -28); g.stroke(); fill(g, pkC(0, 2, 6), '#d8384a'); g.restore(); } });
    L(1.3, g => { skBokeh(g, t, 14, [-400, 900, 2000, 900], '255,200,140', 10, 34, .45); skGrass(g, t, 1740, 60, '#03020a', 300, -500, 1700); });
  });
  skGradeFx(c, t, { top: '#4a3a9a', bot: '#ff7a5a' }); chip(c, bxWin(t, .15, d, .25, .25), 'EVERY MONTH', '#ffe0a0', 330, 108);
}
function sk_photo(c, t, d, T) {
  const td = T.at('dead'), cd = ease(seg(t, td - .1, td + .8)), cam = bxCam(t, [[0, 540, 960, 1], [d, 540, 980, 1.18]]);
  cuView(c, cam, (L, g) => {
    L(.4, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#1a0c10'], [1, '#080406']]); g.fillRect(-400, -300, 2000, 2600); skBokeh(g, t, 22, [-200, 300, 1500, 1400], '255,170,80', 30, 90, .22); });
    L(1, g => { glow(g, 900, 1250, 520, '255,170,80', .5 + .08 * Math.sin(t * 9)); g.save(); g.translate(500, 920); g.rotate(-.05); g.fillStyle = '#2a1a10'; g.fillRect(-300, -380, 600, 760); const pg = g.createLinearGradient(-270, -350, 270, 350); pg.addColorStop(0, '#d8b888'); pg.addColorStop(1, '#8a6a42'); g.fillStyle = pg; g.fillRect(-270, -350, 540, 700);
      g.save(); g.beginPath(); g.rect(-240, -320, 480, 640); g.clip(); const bg = g.createRadialGradient(0, -80, 40, 0, -40, 420); bg.addColorStop(0, '#f0dcae'); bg.addColorStop(1, '#8a6a42'); g.fillStyle = bg; g.fillRect(-240, -320, 480, 640);
      const sk = g.createRadialGradient(-20, -70, 10, 0, -40, 130); sk.addColorStop(0, '#f2c8a0'); sk.addColorStop(1, '#c08a62'); g.fillStyle = sk; g.beginPath(); g.ellipse(0, -30, 100, 124, 0, 0, TAU); g.fill();
      g.fillStyle = '#4a5a30'; g.beginPath(); g.moveTo(-250, 330); g.quadraticCurveTo(-200, 130, 0, 110); g.quadraticCurveTo(200, 130, 250, 330); g.fill(); g.beginPath(); g.moveTo(-110, -70); g.quadraticCurveTo(-100, -190, 0, -200); g.quadraticCurveTo(100, -190, 110, -70); g.quadraticCurveTo(0, -110, -110, -70); g.fill(); g.fillRect(-114, -86, 228, 26); g.beginPath(); g.moveTo(-100, -72); g.lineTo(-170, -50); g.lineTo(-100, -56); g.fill();
      g.fillStyle = '#2a1810'; g.beginPath(); g.ellipse(-38, -20, 9, 12, 0, 0, TAU); g.ellipse(38, -20, 9, 12, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-35, -24, 3, 0, TAU); g.arc(41, -24, 3, 0, TAU); g.fill(); g.strokeStyle = '#8a3a30'; g.lineWidth = 5; g.beginPath(); g.arc(0, 28, 28, .25, Math.PI - .25); g.stroke(); g.fillStyle = 'rgba(210,110,90,.4)'; g.beginPath(); g.arc(-62, 18, 20, 0, TAU); g.arc(62, 18, 20, 0, TAU); g.fill();
      g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(120,80,40,.5)'; for (let i = 0; i < 40; i++) g.fillRect(-240 + hash(i) * 480, -320 + hash(i + 5) * 640, 2 + hash(i) * 8, 1.5); g.restore();
      g.fillStyle = '#0a0808'; g.save(); g.translate(-300, -380); g.beginPath(); g.moveTo(0, 0); g.lineTo(150, 0); g.lineTo(0, 150); g.fill(); g.restore(); g.restore();
      glow(g, 910, 1250, 110, '255,200,120', .8); const cg = g.createLinearGradient(0, 1300, 0, 1520); cg.addColorStop(0, '#fff2d0'); cg.addColorStop(1, '#c8a878'); g.fillStyle = cg; g.fillRect(878, 1310, 64, 210); g.fillStyle = '#ffd070'; g.beginPath(); g.ellipse(910, 1282, 13, 34 + 4 * Math.sin(t * 9), 0, 0, TAU); g.fill(); glow(g, 910, 1282, 48, '255,240,200', 1); skRays(g, 910, 1282, t, 7, '255,190,110', .04); });
    L(1.35, g => { skBokeh(g, t, 12, [-300, 700, 1700, 1000], '255,190,110', 20, 70, .3); });
  });
  c.save(); c.globalAlpha = .5 * cd; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore(); skGradeFx(c, t, { top: '#5a3a3a', bot: '#ffa050', bloom: .6 }); fxSlam(c, 'DEAD SINCE THE WAR', 540, 330, t - td, 76, '#ff9a8a');
}
function sk_village(c, t, d, T) {
  const cam = bxCam(t, [[0, 1250, 1120, .86], [d, 380, 1160, 1.0]]), SUN = [560, 1150];
  cuView(c, cam, (L, g) => {
    L(.15, g => { skSky(g, [[0, '#4a5aa8'], [.4, '#c8709a'], [.7, '#ffa878'], [1, '#ffe0a0']], SUN[0], SUN[1], '255,200,130', t); glow(g, SUN[0], SUN[1], 240, '255,245,215', .8); fill(g, pkC(SUN[0], SUN[1], 105), '#fff6dc'); skCloudLayer(g, 'c5', -800 + t * 7, 300, 2800, 700, .95, '#ffd8a8', '#7a5a9a', 21, .5, 0); skCloudLayer(g, 'c6', -500 + t * 12, 800, 2200, 380, .85, '#fff0d0', '#b87aa0', 31, .45, 0); skRays(g, SUN[0], SUN[1], t, 14, '255,215,150', .07); });
    L(.4, g => skRidge(g, 1280, 200, ['#a0609a', '#d88a98'], 11, 'rgba(255,190,140,.45)')); L(.62, g => skRidge(g, 1380, 150, ['#6a4a8a', '#a05a8a'], 4, 'rgba(255,170,120,.4)')); L(.8, g => skRidge(g, 1470, 110, ['#3a2a68', '#5a3a78'], 14, 'rgba(255,150,110,.3)'));
    L(1, g => { g.fillStyle = vgrad(g, 1500, 1950, [[0, '#2a1a48'], [1, '#0a0618']]); g.fillRect(-2600, 1510, 6400, 800);
      for (let i = 0; i < 8; i++) { const hx = -760 + i * 430 + hash(i) * 70, hw = 240 + hash(i + 2) * 90, hh = 170 + hash(i + 5) * 80; g.fillStyle = '#1a1038'; g.fillRect(hx, 1560 - hh, hw, hh); g.beginPath(); g.moveTo(hx - 22, 1560 - hh); g.lineTo(hx + hw / 2, 1560 - hh - hw * .42); g.lineTo(hx + hw + 22, 1560 - hh); g.fill(); g.fillRect(hx + hw * .66, 1560 - hh - 110, 32, 100); [.18, .6].forEach((k, j) => { glow(g, hx + hw * k + 24, 1560 - hh * .7 + 28, 90, '255,190,90', .6); g.fillStyle = (i + j) % 3 ? '#ffc060' : '#2a1a48'; g.fillRect(hx + hw * k, 1560 - hh * .7, 48, 56); }); for (let k = 0; k < 4; k++) fill(g, pkC(hx + hw * .66 + 16 + Math.sin(t * 1.1 + k + i) * 14 + k * 20, 1560 - hh - 150 - k * 70, 24 + k * 12), `rgba(255,220,200,${.28 - k * .05})`); }
      g.fillStyle = '#1a1038'; g.beginPath(); g.moveTo(1060, 1560); g.lineTo(1060, 1130); g.lineTo(1100, 1130); g.lineTo(1100, 880); g.lineTo(1120, 740); g.lineTo(1140, 880); g.lineTo(1140, 1130); g.lineTo(1180, 1130); g.lineTo(1180, 1560); g.fill(); g.fillStyle = 'rgba(255,170,110,.35)'; g.fillRect(1060, 1130, 6, 430); skHaze(g, 1560, 160, 'rgba(255,160,120,.28)'); });
    L(1.15, g => { for (let i = 0; i < 9; i++) { const x = 100 + (t * 90 + i * 110) % 1100 + hash(i) * 120, y = 560 + hash(i) * 260 + Math.sin(t * 5 + i) * 12, wf = Math.sin(t * 11 + i) * 9; g.strokeStyle = '#1a1030'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 24, y - wf); g.quadraticCurveTo(x - 10, y - 10, x, y); g.quadraticCurveTo(x + 10, y - 10, x + 24, y - wf); g.stroke(); } skBokeh(g, t, 14, [-300, 800, 1900, 800], '255,215,150', 6, 22, .45); skGrass(g, t, 1740, 56, '#05030c', 260, -400, 1500); });
  });
  skGradeFx(c, t, { top: '#4a5aa8', bot: '#ff8a5a' });
}
function sk_postoffice(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1090, .9], [d, 600, 1240, 1.5]]), SUN = [-200, 1250];
  cuView(c, cam, (L, g) => {
    L(.2, g => { skSky(g, [[0, '#4a5aa8'], [.45, '#d8709a'], [.75, '#ffa878'], [1, '#ffe0a0']], 200, 1280, '255,200,130', t); skCloudLayer(g, 'c7', -700 + t * 9, 260, 2600, 640, .95, '#ffd8a8', '#7a5a9a', 41, .5, 0); skRays(g, -100, 1300, t, 10, '255,215,150', .07); });
    L(.55, g => skRidge(g, 1350, 160, ['#8a509a', '#c87898'], 2, 'rgba(255,190,140,.4)'));
    L(1, g => { g.fillStyle = vgrad(g, 1540, 1950, [[0, '#2a1a48'], [1, '#0a0618']]); g.fillRect(-2600, 1556, 6400, 800);
      g.fillStyle = '#1c1238'; g.fillRect(130, 1020, 820, 540); g.beginPath(); g.moveTo(80, 1030); g.lineTo(540, 810); g.lineTo(1000, 1030); g.fill(); g.fillRect(440, 740, 70, 160); g.fillStyle = 'rgba(255,170,110,.4)'; g.fillRect(130, 1020, 7, 540);
      g.fillStyle = '#10081f'; g.fillRect(250, 1100, 580, 130); bxText(g, 'POST OFFICE', 540, 1198, 100, '#ffd890'); glow(g, 540, 1160, 380, '255,190,100', .25);
      glow(g, 465, 1440, 560, '255,170,70', .6); const wg = g.createLinearGradient(0, 1300, 0, 1570); wg.addColorStop(0, '#ffe0a0'); wg.addColorStop(1, '#ff9a3a'); g.fillStyle = wg; g.fillRect(240, 1300, 450, 270);
      skFig(g, a => { a.save(); a.beginPath(); a.rect(240, 1300, 450, 270); a.clip(); cnMan(a, 465, 1625, .26, { bow: .5 + Math.sin(t * 1.4) * .1, hands: [[-80, -330], [90, -320]] }); a.restore(); }, '#2a1608', '#ffe0a0', 0, -1, 4, 1.5);
      g.fillStyle = '#4a2a1a'; g.fillRect(240, 1500, 450, 70); g.strokeStyle = '#10081f'; g.lineWidth = 14; g.strokeRect(240, 1300, 450, 270); g.beginPath(); g.moveTo(465, 1300); g.lineTo(465, 1570); g.stroke(); g.fillStyle = '#10081f'; g.fillRect(750, 1320, 150, 240); skHaze(g, 1560, 120, 'rgba(255,170,120,.25)'); });
    L(1.25, g => { skBokeh(g, t, 12, [-300, 900, 1900, 800], '255,215,150', 8, 28, .4); skGrass(g, t, 1760, 50, '#05030c', 280, -400, 1500); });
  });
  skGradeFx(c, t, { top: '#4a5aa8', bot: '#ff8a5a' });
}
function sk_telegram(c, t, d, T) {
  const cam = bxCam(t, [[0, 540, 1000, 1], [d, 540, 950, 1.16]]), sd = ease(seg(t, .3, 2.4));
  cuView(c, cam, (L, g) => {
    L(.4, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#2a1a22'], [1, '#0a0608']]); g.fillRect(-400, -300, 2000, 2600); glow(g, 940, 380, 700, '255,190,120', .55); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,200,140,.12)'; g.beginPath(); g.moveTo(780, 150); g.lineTo(1100, 150); g.lineTo(420, 1500); g.lineTo(120, 1500); g.fill(); g.restore(); });
    L(1, g => { skFig(g, a => cnMan(a, 540, 1330, 1.0, { bow: .5 + sd * .4, hands: [[-150, -420], [150, -420]] }), '#1a0e0e', '#ffd0a0', 1, -.4, 8, 3);
      g.save(); g.translate(540, 1080); g.rotate(-.03 + Math.sin(t * 3) * .004); glow(g, 0, 0, 760, '255,225,160', .55); const pg = g.createLinearGradient(-270, -330, 270, 330); pg.addColorStop(0, '#fff2c8'); pg.addColorStop(1, '#e8c888'); g.fillStyle = pg; g.fillRect(-270, -330, 540, 660); g.fillStyle = '#c83a3a'; g.fillRect(-270, -330, 540, 84); bxText(g, 'WAR OFFICE TELEGRAM', 0, -268, 46, '#fff0e0');
      ['DEEPLY REGRET', 'TO INFORM YOU', 'THAT YOUR SON', 'THOMAS HALE'].forEach((ln, i) => { g.globalAlpha = ease(seg(t, .5 + i * .4, .9 + i * .4)); bxText(g, ln, 0, -140 + i * 100, 52, '#3a2418'); }); g.globalAlpha = 1; g.restore();
      [-1, 1].forEach(s => skFig(g, a => { a.beginPath(); a.arc(540 + s * 285, 800, 38, 0, TAU); a.fillStyle = '#000'; a.fill(); a.beginPath(); a.moveTo(540 + s * 470, 1250); a.lineTo(540 + s * 300, 810); a.lineWidth = 74; a.lineCap = 'round'; a.strokeStyle = '#000'; a.stroke(); }, '#1a0e0e', '#ffd0a0', -s, -.4, 6, 2)); });
    L(1.3, g => skBokeh(g, t, 16, [-300, 500, 1700, 1200], '255,200,140', 14, 60, .28));
  });
  skGradeFx(c, t, { top: '#5a3a3a', bot: '#ff9a50', bloom: .6 });
}
['porch', 'letters', 'photo', 'village', 'postoffice', 'telegram'].forEach(n => { SHOT_LIBRARY['sk_lt_' + n] = { draw: { porch: sk_porch, letters: sk_letters, photo: sk_photo, village: sk_village, postoffice: sk_postoffice, telegram: sk_telegram }[n], cues: SHOT_LIBRARY['lt_' + n].cues }; });
