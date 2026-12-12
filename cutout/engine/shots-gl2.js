// GIMLI GLIDER: shots part 2 (the slip, the landing, the ending).
'use strict';
function gl_controls(c, t, d, T) { // 'Pearson crossed the controls': yoke one way, rudder the other
  const tc = T.at('crossed'), k = ease(seg(t, tc - .2, tc + .7)), cam = bxCam(t, [[0, 540, 960, 1.0], [d, 540, 980, 1.12]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 0, 1920, [[0, '#141a28'], [1, '#080b14']]); g.fillRect(-400, -200, 1900, 2400);
    // yoke
    g.save(); g.translate(540, 780); g.rotate(lerp(0, .75, k)); fill(g, box(-18, 0, 36, 380), '#6a7282'); cel(g, box(-230, -120, 460, 240, 80), { base: '#2a3242', shade: '#0e121c', light: [-.5, -.8], depth: 10, lw: 7 }); fill(g, box(-170, -66, 340, 132, 50), '#0a0d16'); cel(g, box(-60, -30, 120, 60, 20), { base: '#c8d0dc', shade: '#6a7282', light: [-.5, -.8], depth: 4, lw: 4 }); g.restore();
    bxText(g, 'AILERONS', 540, 520, 48, '#bfe4ff'); g.save(); g.globalAlpha = k; line(g, [[700, 560], [800, 640]], '#8ad0ff', 10, 1, false); fill(g, poly([[820, 660], [770, 650], [800, 610]]), '#8ad0ff'); g.restore();
    // pedals
    for (const [x, push] of [[330, 0], [750, 1]]) { g.save(); g.translate(x, 1330); fill(g, box(-10, 0, 20, 160), '#6a7282'); g.translate(0, -push * k * 60); cel(g, box(-110, -110, 220, 120, 14), { base: push ? '#c8202a' : '#2a3242', shade: push ? '#6a1016' : '#0e121c', light: [-.5, -.8], depth: 10, lw: 7 }); g.restore(); }
    bxText(g, 'RUDDER', 750, 1190, 48, '#ffb0a0'); g.save(); g.globalAlpha = k; line(g, [[560, 1250], [450, 1250]], '#ff8a7a', 10, 1, false); fill(g, poly([[430, 1250], [480, 1226], [480, 1274]]), '#ff8a7a'); g.restore(); });
  chip(c, glWin(t, tc - .1, d), 'CROSSED CONTROLS', '#ffd890', 330, 84); shade(c, .06);
}
function gl_slip(c, t, d, T) { // 'dropped': the 767 slips sideways, nose off its path
  const u = ease(seg(t, 0, d)), ts = T.at('slip'), cam = bxCam(t, [[0, 540, 1000, 1]]), bank = -.3 * ease(seg(t, 0, .6));
  c.save(); c.translate(540, 960); c.rotate(-bank * .6); c.translate(-540, -960); vvSky(c, cam, t, Object.assign({ cs: 60, cy: 1200 }, glDusk, { bot: '#f8c890' }));
  const hy = lerp(1500, 1180, u); fill(c, box(-300, hy, W + 600, 1920 - hy + 400), '#4a7a3a'); fill(c, box(-300, hy, W + 600, 10), '#c8d8a8'); fill(c, poly([[470, hy], [610, hy], [900 + 300 * u, 2200], [180 - 300 * u, 2200]]), '#3a3a42'); c.restore();
  const ok = v3Plane(c, { type: 767, az: lerp(2.3, 2.9, u), el: lerp(.2, .1, u), dist: lerp(130, 100, u), fov: 34, look: [0, 0, 0], bank: bank, yaw: .32, pitch: -.12, gear: 1, x: 0, y: lerp(-80, 120, u) });
  if (!ok) vvJet(c, 560, 900, 1.0, bank, {});
  fxSlam(c, 'SIDESLIP', 540, 330, t - ts, 124, '#ffd890'); shade(c, .06);
}
function glSparks(g, x, y, t, n, dir) { for (let i = 0; i < n; i++) { const a = hash(i) * 6.28, sp = 120 + hash(i + 3) * 420, life = (t * 2.4 + hash(i + 7)) % 1; fill(g, circle(x + dir * life * sp * Math.abs(Math.cos(a)) + Math.sin(i) * 10, y - Math.abs(Math.sin(a)) * life * sp * .6 + life * life * 260, 5 * (1 - life) + 1), `rgba(255,${170 + hash(i) * 80 | 0},60,${1 - life})`); } }
function glDust(g, x, y, t, a, w) { for (let i = 0; i < 18; i++) { const u = (i / 18 + t * .5) % 1; fill(g, circle(x + (hash(i) - .5) * w + u * 160, y - u * 150 * (.5 + hash(i + 2)), 40 + u * 90), `rgba(200,180,140,${.28 * a * (1 - u)})`); } }
function gl_land(c, t, d, T) { // 'nose': the nose gear folds, the jet scrapes along the runway toward the crowd
  const tc = T.at('collapsed'), u = ease(seg(t, 0, d)), cam = bxCam(t, [[0, 380, 1220, 1.08], [d, 380, 1220, 1.08]]), hit = ease(seg(t, tc - .2, tc + .3));
  bxView(c, cam, g => { glAirSide(g, t); });
  const px = lerp(150, 0, ease(seg(t, tc, d))), ok = v3Plane(c, { type: 767, az: 3.0, el: .0, dist: 150, fov: 34, look: [0, 0, 0], pitch: lerp(.0, -.065, hit), gear: 1, x: px + 140, y: 142 + 10 * hit });
  if (!ok) vvJet(c, 560, 900, 1.0, 0, {});
  bxView(c, cam, g => { const nx = 160 + px; if (hit > .5) { glSparks(g, nx, 1478, t, 26, -1); glDust(g, nx + 60, 1478, t, hit, 260); }
    glCar(g, -330, 1490, '#d8202a', 1.1); glCamper(g, -640, 1480, '#e8e0d0', 1.1);
    [[-30, 'glM', 'fear'], [40, 'glW', 'shock'], [110, 'glK', 'surprise'], [-110, 'glG', 'worry']].forEach(([x, o, e], i) => glPer(g, x + 0, 1530 + (i % 2) * 14, o === 'glK' ? .36 : .62, bxE('watch', t, hit > .3 ? e : 'worry', .9, { ph: i, wph: t * 1.3 + i }), o, -1)); });
  chip(c, glWin(t, tc - .1, d), 'NOSE GEAR COLLAPSED', '#ff8a7a', 330, 86); shade(c, .05);
}
function gl_stop(c, t, d, T) { // 'short': it stops, the crowd is right there
  const cam = bxCam(t, [[0, 380, 1220, 1.08], [d, 380, 1220, 1.08]]); bxView(c, cam, g => { glAirSide(g, t); });
  const ok = v3Plane(c, { type: 767, az: 3.0, el: .0, dist: 150, fov: 34, look: [0, 0, 0], pitch: -.065, gear: 1, x: 140, y: 152 }); if (!ok) vvJet(c, 560, 900, 1.0, 0, {});
  bxView(c, cam, g => { glDust(g, 80, 1478, t + 3, .6, 260); glCar(g, -330, 1490, '#d8202a', 1.1); glCamper(g, -640, 1480, '#e8e0d0', 1.1);
    [[-30, 'glM'], [40, 'glW'], [110, 'glK'], [-110, 'glG']].forEach(([x, o], i) => glPer(g, x + 0, 1530 + (i % 2) * 14, o === 'glK' ? .36 : .62, bxE('watch', t, 'awe', .9, { ph: i, wph: t * 1.1 + i }), o, -1)); });
  chip(c, glWin(t, .1, d), 'SHORT OF THE CROWD', '#ffd890', 330, 86); shade(c, .04);
}
function gl_safe(c, t, d, T) { // 'All': passengers walk away on the grass, jet nose-down behind them
  const tn = T.at('sixty-nine'), cam = bxCam(t, [[0, 700, 1200, 1.0], [d, 360, 1210, 1.0]]), n = Math.round(69 * ease(seg(t, .05, .8)));
  bxView(c, cam, g => { glAirSide(g, t); });
  const ok = v3Plane(c, { type: 767, az: 2.9, el: .0, dist: 170, fov: 34, look: [0, 0, 0], pitch: -.065, gear: 1, x: 60, y: 130 }); if (!ok) vvJet(c, 560, 900, 1.0, 0, {});
  bxView(c, cam, g => { const O = ['glM', 'glW', 'glG', 'glX', 'glK', 'glT', 'glW', 'glM', 'glK'], Em = ['joy', 'smile', 'joy', 'smile', 'joy', 'neutral', 'joy', 'smile', 'joy'];
    for (let i = 0; i < 9; i++) { const x = ((i * 210 + t * 70) % 1900) - 300; glPer(g, x, 1530 + (i % 3) * 16, O[i] === 'glK' ? .36 : .62, bxE('march', t, Em[i], .9, { ph: i, wph: t * 2 + i }), O[i], 1); } });
  chip(c, glWin(t, .1, d), n + ' OF 69 ALIVE', '#9affc0', 330, 100); shade(c, .04);
}
function gl_years(c, t, d, T) { // 'repaired': back in service, the years tick by
  const u = ease(seg(t, .1, d - .25)), cam = bxCam(t, [[0, 540, 1000, 1]]), yr = Math.round(lerp(1983, 2008, u));
  vvSky(c, cam, t, { top: '#2a4a8a', mid: '#d89a98', bot: '#ffd8a0', cs: 160, cy: 1350, sun: 1500, stars: 0 }); vvClouds(c, cam, t, 500, .3, 1500, 6);
  const ok = v3Plane(c, { type: 767, az: lerp(-.9, -.2, u), el: .05, dist: lerp(215, 195, u), fov: 34, look: [0, 0, 0], bank: Math.sin(t) * .02, pitch: .03, x: 0, y: 60 }); if (!ok) vvJet(c, 560, 900, 1.0, 0, {});
  c.save(); c.textAlign = 'center'; c.font = '240px Anton'; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 24; c.fillStyle = '#f4ede0'; c.fillText(String(yr), 540, 520); c.restore();
  chip(c, glWin(t, .2, d), 'REPAIRED · BACK IN SERVICE', '#9affc0', 700, 60); shade(c, .04);
}
function gl_final(c, t, d, T) { // the 767 flies off into the sunset, end card
  const u = ease(seg(t, 0, d)), cam = bxCam(t, [[0, 540, 1000, 1]]);
  vvSky(c, cam, t, Object.assign({ cs: 90, cy: 1350 }, glDusk, { top: '#1a2050', bot: '#ffb070' })); vvClouds(c, cam, t, 400, .3, 1500, 6);
  const ok = v3Plane(c, { type: 767, az: lerp(-.3, -1.2, u), el: .05, dist: lerp(210, 270, u), fov: 34, look: [0, 0, 0], bank: .02, pitch: .04, x: lerp(0, 30, u), y: lerp(-160, -320, u) }); if (!ok) vvJet(c, 560, 700, .7, 0, {});
  const tf = T.at('years'); c.save(); const q = ease(seg(t, tf - .3, tf + .6)); c.fillStyle = vgrad(c, 1100, 1920, [[0, 'rgba(10,10,14,0)'], [.5, `rgba(10,10,14,${.75 * q})`], [1, `rgba(10,10,14,${.75 * q})`]]); c.fillRect(0, 1100, W, 820); c.restore(); endCard(c, t, d, T);
}
Object.assign(SHOT_LIBRARY, {
  gl_controls: { draw: gl_controls, cues: (T, d) => [['wash', 0, .06, 0, d], ['heart', 0, .14, 0, d], ['clunk', T.at('crossed') + .1, .14]] },
  gl_slip: { draw: gl_slip, cues: (T, d) => [['wash', 0, .1, 0, d], ['whoosh', .1, .16], ['rise', 0, .1, 0, d]] },
  gl_land: { draw: gl_land, cues: (T, d) => [['wash', 0, .08, 0, d], ['crash', T.at('collapsed'), .24], ['scratch', T.at('collapsed') + .1, .14, 0, d - T.at('collapsed') - .1]] },
  gl_stop: { draw: gl_stop, cues: (T, d) => [['wash', 0, .08, 0, d], ['thud', .1, .14], ['shimmer', .5, .12]] },
  gl_safe: { draw: gl_safe, cues: (T, d) => [['wash', 0, .08, 0, d], ['birds', 0, .06, 0, d], ['shimmer', .3, .14], ['step', .5, .08], ['step', 1.0, .08]] },
  gl_years: { draw: gl_years, cues: (T, d) => [['wash', 0, .08, 0, d], ['rise', 0, .1, 0, d], ['shimmer', .4, .12]] },
  gl_final: { draw: gl_final, cues: (T, d) => [['wash', 0, .1, 0, d], ['rise', 0, .1, 0, d], ['shimmer', T.at('years'), .16], ['birds', 0, .04, 0, d]] }
});
SHOT_LIBRARY.gl_final.endCard = true;
