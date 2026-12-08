// VESNA: reveal + aftermath shots, registration.
'use strict';
function vvPine(g, x, base, h, col, snow) { const w = h * .42; line(g, [[x, base], [x, base - h * .16]], '#3a2a1c', Math.max(6, h * .05), 1, false); for (let i = 0; i < 4; i++) { const y0 = base - h * .12 - i * h * .21, ww = w * (1 - i * .2); cel(g, poly([[x - ww, y0], [x, y0 - h * .34], [x + ww, y0]]), { base: col[0], shade: col[1], light: [-.5, -.8], depth: 4, lw: 3 }); if (snow) fill(g, poly([[x - ww * .62, y0 - h * .1], [x, y0 - h * .34], [x + ww * .62, y0 - h * .1], [x + ww * .3, y0 - h * .05], [x, y0 - h * .13], [x - ww * .3, y0 - h * .05]]), '#f4f8ff', .95); } }
function vvSnowBg(c, cam, t, tone) { // pale winter dawn, hills, pines on three depths
  jhLayer(c, cam, .35, g => { g.fillStyle = vgrad(g, -400, BX_G, [[0, tone || '#9aa8c0'], [.6, '#d8d8e0'], [1, '#f0e6e0']]); g.fillRect(-2600, -1000, 6400, BX_G + 1000); glow(g, 300, 1100, 700, '255,226,190', .35); });
  jhLayer(c, cam, .55, g => { fill(g, smooth([[-1800, BX_G], [-1000, 1180], [-200, 1260], [600, 1130], [1500, 1240], [2600, BX_G]], false), '#dfe6f0'); for (let i = 0; i < 26; i++) vvPine(g, -1700 + i * 170 + hash(i) * 60, 1260 - (i % 3) * 40, 300 + hash(i + 3) * 160, ['#6a7e92', '#38485a'], 1); });
  jhLayer(c, cam, .8, g => { fill(g, smooth([[-1800, BX_G + 60], [-800, 1330], [400, 1380], [1400, 1310], [2600, BX_G + 60]], false), '#eef2f8'); for (let i = 0; i < 16; i++) vvPine(g, -1500 + i * 260 + hash(i + 8) * 80, 1390 - (i % 2) * 30, 420 + hash(i + 1) * 200, ['#3a5a4a', '#18302a'], 1); });
}
function vvSnowfall(c, t, a, n) { c.save(); for (let i = 0; i < (n || 70); i++) { const x = ((hash(i) * W + Math.sin(t * .8 + i) * 30 + t * 40) % W + W) % W, y = ((hash(i + 7) * H + t * (120 + hash(i + 2) * 160)) % H + H) % H; fill(c, circle(x, y, 2 + hash(i + 4) * 3), '#ffffff', a); } c.restore(); }
function vv_forest(c, t, d, T) { // the tail slams into a snowy forest
  const ti = .55, k = ease(seg(t, 0, ti)), sink = ease(seg(t, ti, ti + .6)), shake = t > ti && t < ti + .5 ? Math.sin(t * 90) * 14 * (1 - (t - ti) / .5) : 0;
  const cam = bxCam(t, [[0, 640, 600, .9], [ti, 660, 1150, 1.1], [d, 700, 1260, 1.5]]); cam.x += shake; cam.y += shake * .6;
  vvSnowBg(c, cam, t);
  jhLayer(c, cam, 1, g => { fill(g, box(-1800, BX_G, 4800, 700), '#f4f8ff'); fill(g, box(-1800, BX_G, 4800, 20), 'rgba(150,170,200,.5)'); for (let i = 0; i < 12; i++) fill(g, oval(-1200 + i * 330, BX_G + 80 + (i % 3) * 50, 200, 16), 'rgba(160,180,210,.4)');
    const ty = lerp(-300, 1360, k * k) + 20 * sink, rot = lerp(.9, -.32, ease(seg(t, 0, ti + .15))); g.save(); g.translate(700, ty); g.rotate(rot); g.scale(1.35, 1.35); vvJet(g, 240, 0, 1, 0, { only: 'tail' }); g.restore();
    if (t > ti) { const u = (t - ti); for (let i = 0; i < 40; i++) { const a = -Math.PI * (.1 + hash(i) * .8), sp = 160 + hash(i + 3) * 520, x = 700 + (hash(i + 8) - .5) * 220 + Math.cos(a) * sp * u * .8, y = 1440 + Math.sin(a) * sp * u + 300 * u * u; fill(g, circle(x, y, 10 + hash(i + 5) * 22 * (1 - Math.min(1, u / 1.4)), '#fff'), '#fff', Math.max(0, .9 - u * .6)); } }
    fill(g, oval(640, BX_G + 20, 330, 60), '#f8fbff'); fill(g, oval(790, BX_G + 40, 220, 50), '#eef4fc'); for (let i = 0; i < 4; i++) fill(g, circle(880 + i * 40, 1430 - Math.min(1, sink) * 40 - i * 36, 22 + i * 8), 'rgba(80,80,90,' + (.22 * sink) + ')'); });
  jhFore(c, cam, g => { for (const x of [-100, 1250]) vvPine(g, x, BX_G + 400, 900, ['#2a4a3a', '#10241c'], 1); });
  vvSnowfall(c, t, .8); shade(c, .06); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,255,255,${Math.max(0, 1 - Math.abs(t - ti) / .12) * .5})`; c.fillRect(0, 0, W, H); c.restore();
  chip(c, bxWin(t, ti + .1, d, .2), 'A SNOWY FOREST', '#cfe8ff', 330, 100);
}
function vv_honke(c, t, d, T) { // Bruno Honke trudges to the wreck, hears her, kneels, keeps her alive
  const th = T.at('screaming'), tb = T.at('Bruno'), u = ease(seg(t, .1, th - .1)), hx = lerp(80, 640, u), kneel = ease(seg(t, th + .2, th + .9));
  const cam = bxCam(t, [[0, 330, 1230, 1.15], [th - 1, 700, 1250, 1.2], [th, 880, 1270, 1.5], [d, 900, 1300, 1.6]]);
  vvSnowBg(c, cam, t, '#a8b4c8');
  jhMid(c, cam, g => { fill(g, box(-1800, BX_G, 4800, 700), '#f4f8ff'); for (let i = 0; i < 10; i++) fill(g, oval(-1000 + i * 380, BX_G + 70 + (i % 3) * 46, 190, 14), 'rgba(160,180,210,.4)');
    g.save(); g.translate(1330, BX_G + 30); g.rotate(-.1); g.scale(1.3, 1.3); vvJet(g, 240, -150, 1, 0, { only: 'tail' }); g.restore(); fill(g, oval(1100, BX_G + 30, 420, 60), '#f8fbff');
    // Vesna, lying in the wreck opening
    g.save(); g.translate(1230, BX_G - 8); g.rotate(-1.45); vvPer(g, 0, 0, .6, Object.assign(bxE('watch', t, 'sad', .8, { ph: 1 }), { handF: [40, -250], handB: [10, -260] }), 'vvV', 1); g.restore(); fill(g, box(820, BX_G - 10, 460, 40), 'rgba(255,255,255,.9)');
    const pose = Object.assign(bxE('march', t, t > th ? 'worry' : 'strain', .9, { wph: t * 1.5 * (u < 1 ? 1 : 0) }), t > th - .1 ? { handF: [lerp(40, 190, kneel), lerp(-440, -230, kneel)], handB: [130, -300], lean: .15 + .3 * kneel } : { handB: [60, -280] });
    vvPer(g, hx, BX_G + 30 + kneel * 18, .64, pose, 'vvH', 1);
    for (let i = 0; i < 5; i++) { const q = (t * .9 + i / 5) % 1; fill(g, circle(hx + 62 + q * 50, BX_G - 330 - q * 50 + kneel * 100, 10 + q * 22), '#fff', .5 * (1 - q)); } });
  vvSnowfall(c, t, .8); shade(c, .08);
  const dk = Math.max(0, Math.min(1, (d - t) / .3)); if (t > tb - .05) mgLower(c, Math.min(1, seg(t, tb - .05, tb + .55)) * dk, 'Bruno Honke', 'Villager · former army medic', 380);
}
function vvCast(g, x, y, w, h) { cel(g, box(x, y, w, h, 14), { base: '#f6f4ee', shade: '#b4b0a2', light: [-.5, -.8], depth: 5, lw: 5 }); for (let i = 0; i < 3; i++) line(g, [[x + 10, y + 16 + i * h / 3.4], [x + w - 10, y + 12 + i * h / 3.4]], 'rgba(120,110,90,.3)', 3, 1, false); }
function vvXray(g, x, y, crack) { cel(g, box(x - 200, y, 400, 480, 10), { base: '#e8f0f4', shade: '#8aa0aa', light: [-.5, -.8], depth: 8, lw: 7 }); fill(g, box(x - 176, y + 24, 352, 432), '#0a1c2a'); glow(g, x, y + 240, 220, '150,210,255', .3); g.save(); g.strokeStyle = 'rgba(210,240,255,.92)'; g.fillStyle = 'rgba(160,210,240,.16)'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(x - 110, y + 250); g.bezierCurveTo(x - 140, y + 90, x + 140, y + 90, x + 110, y + 250); g.bezierCurveTo(x + 112, y + 300, x + 80, y + 320, x + 64, y + 330); g.lineTo(x + 64, y + 400); g.lineTo(x - 64, y + 400); g.lineTo(x - 64, y + 330); g.bezierCurveTo(x - 80, y + 320, x - 112, y + 300, x - 110, y + 250); g.closePath(); g.fill(); g.stroke();
  fill(g, oval(x - 46, y + 250, 26, 30), '#0a1c2a'); fill(g, oval(x + 46, y + 250, 26, 30), '#0a1c2a'); g.stroke(); g.beginPath(); g.moveTo(x, y + 290); g.lineTo(x - 12, y + 318); g.lineTo(x + 12, y + 318); g.closePath(); g.stroke(); for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(x + i * 22, y + 352); g.lineTo(x + i * 22, y + 396); g.stroke(); } g.restore();
  if (crack > 0) { g.save(); g.strokeStyle = '#ff5a4a'; g.lineWidth = 8; g.shadowColor = '#ff5a4a'; g.shadowBlur = 18; g.beginPath(); const pts = [[x - 100, y + 170], [x - 50, y + 150], [x - 30, y + 190], [x + 10, y + 160], [x + 40, y + 200], [x + 100, y + 190]]; g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < Math.max(2, Math.ceil(pts.length * crack)); i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); g.restore(); } }
function vv_hosp(c, t, d, T) { // hospital: X-ray skull -> legs in casts -> still hands
  const tk = T.at('skull'), tb = T.at('Both'), tp = T.at('paralyzed'), cr = ease(seg(t, tk + .2, tk + .9)), cam = bxCam(t, [[0, 560, 1000, 1.0], [tk + .6, 520, 1060, 1.25], [tb - .5, 620, 1180, 1.4], [tb + .3, 780, 1250, 1.9], [tp - .3, 760, 1250, 1.9], [tp + .4, 620, 1230, 1.6], [d, 600, 1220, 1.4]]), bt = BX_G - 266;
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 400, BX_G, [[0, '#c8d6d8'], [1, '#8a9ca0']]); g.fillRect(-900, 300, 3000, BX_G - 300); g.fillStyle = vgrad(g, BX_G, BX_G + 500, [[0, '#6a7478'], [1, '#2a3236']]); g.fillRect(-900, BX_G, 3000, 600); line(g, [[-900, BX_G], [2100, BX_G]], 'rgba(0,0,0,.35)', 6, 1, false);
    cel(g, box(1060, 700, 300, 420, 8), { base: '#a0b8c0', shade: '#506870', light: [-.5, -.8], depth: 6, lw: 5 }); fill(g, box(1080, 720, 260, 380), '#2a3a50'); vvXray(g, 560, 480, cr);
    cel(g, box(380, bt, 940, 60, 14), { base: '#eef2f4', shade: '#98a4a8', light: [-.5, -.8], depth: 8, lw: 6 }); cel(g, box(360, bt - 190, 30, 190 + BX_G - bt, 4), { base: '#8a969c', shade: '#3a464c', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(1290, bt - 80, 30, 80 + BX_G - bt, 4), { base: '#8a969c', shade: '#3a464c', light: [-.5, -.8], depth: 4, lw: 4 }); for (const x of [440, 1230]) line(g, [[x, bt + 50], [x, BX_G]], '#6a767c', 12, 1, false);
    cel(g, box(380, bt - 40, 130, 44, 20), { base: '#f8f8f4', shade: '#c4ccd0', light: [-.5, -.8], depth: 4, lw: 4 }); // pillow
    g.save(); g.translate(880, bt - 30); g.rotate(-1.5708); vvPer(g, 0, 0, .6, Object.assign(bxE('watch', t, t > tp ? 'sad' : 'strain', .5, { ph: 1 }), { handF: [60, -250], handB: [30, -240] }), 'vvV', -1); g.restore();
    cel(g, box(520, bt - 84, 190, 86, 26), { base: '#f2f6f6', shade: '#b4c0c4', light: [-.5, -.8], depth: 6, lw: 5 }); line(g, [[550, bt - 40], [690, bt - 40]], 'rgba(120,140,150,.3)', 4, 1, false); // blanket over the torso
    const casts = ease(seg(t, tb - .1, tb + .5)); g.save(); g.globalAlpha = casts; vvCast(g, 706, bt - 66, 200, 66); vvCast(g, 706, bt - 56, 214, 52); g.restore();
    const bd = 1; fill(g, box(446, bt - 128, 88, 34), '#f4f6f6'); for (let i = 0; i < 3; i++) line(g, [[458 + i * 26, bt - 128], [466 + i * 26, bt - 94]], 'rgba(120,110,90,.3)', 3, 1, false); // bandage over the head
    cel(g, box(1440, 700, 38, 560, 4), { base: '#aab4ba', shade: '#5a666c', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, oval(1459, 640, 70, 100), { base: '#cfe6f0', shade: '#7aa0b2', light: [-.5, -.8], depth: 5, lw: 5 }); });
  shade(c, .08); const w = (nm, a, b, col) => chip(c, bxWin(t, a, b, .2), nm, col, 330, 104);
  w('SKULL FRACTURED', tk, tb - .1, '#ff9a80'); w('BOTH LEGS BROKEN', tb, tp - .1, '#ffd890'); w('PARALYZED', tp, d, '#ff9a80');
}
function vv_walk(c, t, d, T) { // ten months later: calendar flips, she walks again with a cane
  const tw = T.at('walked'), mo = Math.min(10, Math.floor(1 + 9 * ease(seg(t, .1, tw - .1)))), u = ease(seg(t, tw - .3, d - .1)), x = lerp(220, 840, u), cam = bxCam(t, [[0, 400, 1200, 1.2], [tw, 480, 1220, 1.4], [d, x, 1230, 1.5]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 400, BX_G, [[0, '#e4ecee'], [1, '#aab8bc']]); g.fillRect(-900, 300, 3000, BX_G - 300); for (let i = 0; i < 4; i++) { cel(g, box(-300 + i * 520, 560, 260, 440, 4), { base: '#dfe8ea', shade: '#8aa0a6', light: [-.5, -.8], depth: 5, lw: 5 }); fill(g, box(-284 + i * 520, 576, 228, 408), vgrad(g, 576, 984, [[0, '#9cc8ea'], [1, '#e8f2f6']])); } g.fillStyle = vgrad(g, BX_G, BX_G + 500, [[0, '#7a8a8a'], [1, '#2a3434']]); g.fillRect(-900, BX_G, 3000, 600); line(g, [[-900, BX_G], [2100, BX_G]], 'rgba(0,0,0,.3)', 6, 1, false);
    for (const [y, a] of [[BX_G - 330, 1]]) { line(g, [[120, y], [1000, y]], '#9aa6ac', 14, 1, false); line(g, [[120, y + 10], [1000, y + 10]], 'rgba(0,0,0,.2)', 4, 1, false); for (const px of [120, 560, 1000]) line(g, [[px, y], [px, BX_G]], '#8a969c', 14, 1, false); }
    cel(g, box(1060, 700, 150, 190, 8), { base: '#f6f2e6', shade: '#b4ae98', light: [-.5, -.8], depth: 6, lw: 5 }); fill(g, box(1060, 700, 150, 52), '#d8483a'); bxText(g, mo + '', 1135, 856, 110, '#2a2a2a'); bxText(g, 'MONTH', 1135, 738, 36, '#fff');
    const lim = Math.sin(t * 3.4) * .5 + .5, pose = Object.assign(bxE('march', t, u > .3 ? 'smile' : 'strain', .9, { wph: t * 1.15 }), { handF: [160 + 40 * lim, -300], handB: [90, -330], lean: .1 });
    vvPer(g, x, BX_G + 30, .6, pose, 'vvV', 1); line(g, [[x + .6 * (160 + 40 * lim), BX_G + 30 - 180], [x + .6 * (160 + 40 * lim) + 10, BX_G + 30]], '#7a5a32', 9, 1, false); });
  shade(c, .06); chip(c, bxWin(t, .05, tw - .1, .2), mo + (mo === 1 ? ' MONTH' : ' MONTHS'), '#ffd890', 330, 104); chip(c, bxWin(t, tw - .1, d, .2), 'WALKING AGAIN', '#9be07a', 330, 100);
}
function vv_record(c, t, d, T) { // the height she fell, against Everest; the camera pulls up and back to show it all
  const th = T.at('higher'), k = ease(seg(t, .2, d - .5)), sc = .18, g0 = BX_G, tophm = g0 - 10160 * sc, evy = g0 - 8849 * sc, cam = bxCam(t, [[0, 540, g0 - 260, 1.2], [d - .3, 540, g0 - 1050, .8], [d, 540, g0 - 1060, .8]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, tophm - 900, g0 + 200, [[0, '#0a1230'], [.5, '#3a4a88'], [1, '#e8b890']]); g.fillRect(-1600, tophm - 1200, 4200, g0 - tophm + 1600); for (let i = 0; i < 60; i++) fill(g, circle(-900 + hash(i) * 2800, tophm - 700 + hash(i + 9) * 800, 1.5 + hash(i + 2) * 2), '#fff', .7);
    for (let i = 0; i < 6; i++) { const cy = evy + 300 + i * 260 + hash(i) * 100; fill(g, oval(100 + hash(i + 3) * 900, cy, 240, 36), 'rgba(255,255,255,.35)'); }
    cel(g, poly([[-100, g0], [320, evy + 60], [380, evy], [440, evy + 30], [880, g0]]), { base: '#7a86a2', shade: '#3a4262', light: [-.5, -.8], depth: 14, lw: 7 }); fill(g, poly([[300, evy + 110], [380, evy], [455, evy + 36], [410, evy + 96], [360, evy + 66], [330, evy + 120]]), '#f4f8ff'); fill(g, box(-1600, g0, 4200, 500), '#2a3250');
    bxText(g, 'EVEREST', 490, evy + 70, 66, '#ffffff', 'left'); bxText(g, '8,849 m', 490, evy + 140, 84, '#cfe6ff', 'left'); line(g, [[440, evy], [480, evy + 6]], 'rgba(255,255,255,.6)', 3, 1, false); g.save(); g.setLineDash([22, 18]); line(g, [[1000, g0], [1000, tophm]], '#ffd890', 8, 1, false); g.restore(); line(g, [[800, tophm], [1040, tophm]], '#ffd890', 8, 1, false); bxText(g, '10,160 m', 1040, tophm + 130, 100, '#ffd890', 'right'); fill(g, circle(1000, lerp(tophm, g0, 1 - k), 18), '#fff');
    g.save(); g.translate(1000, tophm - 110); vvJet(g, 0, 0, .46, -.1, { parts: vvPieces(.5, 0) }); g.restore(); });
  shade(c, .06); chip(c, bxWin(t, th - .15, d, .2), 'HIGHEST FALL EVER SURVIVED', '#ffd890', 1290, 62); mgStamp(c, Math.min(1, seg(t, .2, .8)) * Math.max(0, Math.min(1, (d - t) / .3)), 0, 'World record', 'No parachute');
}
function vv_final(c, t, d, T) { // quiet portrait, end card
  const u = ease(seg(t, 0, d)), tf = T.at('saved');
  bxBack(c, t, 'lamp'); sbCU(c, t, { x: 540, y: lerp(900, 860, u), s: lerp(3.0, 2.7, u), mode: 'arms', outfit: 'vvV', face: 1, emo: 'smile', k: 1, po: { ph: 3 } }); fxRays(c, t, 800, -80, .3); shade(c, .06);
  c.save(); const q = ease(seg(t, tf - .3, tf + .6)); c.fillStyle = vgrad(c, 1100, 1920, [[0, 'rgba(10,10,14,0)'], [.5, `rgba(10,10,14,${.75 * q})`], [1, `rgba(10,10,14,${.75 * q})`]]); c.fillRect(0, 1100, W, 820); c.restore(); endCard(c, t, d, T);
}
{
  const amb = (d, g = .08) => ['wash', 0, g, 0, d], hrt = (d, g = .1) => ['heart', 0, g, 0, d], S = (draw, cues) => ({ draw, cues });
  Object.assign(SHOT_LIBRARY, {
    vv_sky: S(vv_sky, (T, d) => [amb(d, .08), ['whoosh', 0, .12], ['whoosh', d * .5, .1], ['rise', 0, .08, 0, d], ['hit', T.at('parachute'), .2]]),
    vv_plane: S(vv_plane, (T, d) => [amb(d, .07), ['shimmer', .1, .1]]),
    vv_name: S(vv_name, (T, d) => [amb(d, .08), ['rise', 0, .06, 0, d], ['hit', .6, .12]]),
    vv_roster: S(vv_roster, (T, d) => [amb(d, .06), ['clunk', T.at('mixed') + .3, .1], ['scratch', T.at('mixed') + .5, .08, 0, .6]]),
    vv_board: S(vv_board, (T, d) => [amb(d, .06), ['step', .3, .1], ['step', .75, .1], ['step', 1.2, .1], ['rise', 0, .06, 0, d]]),
    vv_cruise: S(vv_cruise, (T, d) => [amb(d, .08), ['wash', 0, .08, 0, d], ['rise', 0, .08, 0, d]]),
    vv_hold: S(vv_hold, (T, d) => [amb(d, .05), hrt(d, .22), ['crash', T.at('exploded'), .34], ['thunder', T.at('exploded'), .24]]),
    vv_break: S(vv_break, (T, d) => [['thunder', .1, .26], ['crash', .2, .22], ['whoosh', .6, .16], ['whoosh', 2.2, .12], ['rise', 0, .1, 0, d]]),
    vv_cart: S(vv_cart, (T, d) => [amb(d, .05), hrt(d, .26), ['creak', .3, .12], ['whoosh', 0, .1], ['clunk', T.at('cart'), .16]]),
    vv_fall: S(vv_fall, (T, d) => [['whoosh', 0, .2], ['whoosh', d * .4, .2], ['rise', 0, .12, 0, d], hrt(d, .24)]),
    vv_forest: S(vv_forest, (T, d) => [['whoosh', 0, .14], ['crash', .55, .34], ['thunder', .55, .2], ['thud', .75, .18], ['wash', 0, .06, 0, d]]),
    vv_honke: S(vv_honke, (T, d) => [amb(d, .07), ['step', .3, .08], ['step', .8, .08], ['step', 1.3, .08], ['step', 1.8, .08], ['step', 2.3, .08], hrt(d, .12), ['hit', T.at('Bruno'), .12]]),
    vv_hosp: S(vv_hosp, (T, d) => [amb(d, .06), hrt(d, .14), ['hit', T.at('skull') + .2, .2], ['clunk', T.at('Both') + .2, .14], ['hit', T.at('paralyzed'), .18]]),
    vv_walk: S(vv_walk, (T, d) => [amb(d, .07), ['step', T.at('walked') + .1, .1], ['step', T.at('walked') + .7, .1], ['shimmer', T.at('walked'), .12]]),
    vv_record: S(vv_record, (T, d) => [amb(d, .08), ['rise', 0, .1, 0, d], ['hit', T.at('higher'), .24], ['shimmer', T.at('higher'), .14]]),
    vv_final: S(vv_final, (T, d) => [amb(d, .1), ['rise', 0, .08, 0, d], ['shimmer', T.at('saved'), .16], ['birds', 0, .04, 0, d]])
  });
  SHOT_LIBRARY.vv_final.endCard = true;
}
