// THE TERMINAL: reveal + ending shots, registration.
'use strict';
function ma_clap(c, t, d, T) { // a famous film heard about him: the clapperboard snaps
  const snap = ease(seg(t, .9, 1.05)), cam = bxCam(t, [[0, 540, 960, .95], [d, 540, 960, 1.25]]);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 200, 1900, [[0, '#06060c'], [1, '#16141e']]); g.fillRect(-900, 100, 3000, 2000); glow(g, 540, 760, 720, '255,230,180', .35); for (let i = 0; i < 3; i++) { const a = -.5 + i * .5; g.save(); g.translate(540, -200); g.rotate(a); const gr = g.createLinearGradient(0, 0, 0, 1700); gr.addColorStop(0, 'rgba(255,240,200,.16)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, 0); g.lineTo(220, 1700); g.lineTo(-220, 1700); g.closePath(); g.fill(); g.restore(); }
    g.save(); g.translate(540, 900); g.rotate(-.06); cel(g, box(-300, -160, 600, 420, 14), { base: '#1c1c22', shade: '#08080c', light: [-.5, -.8], depth: 10, lw: 8 }); for (let r = 0; r < 4; r++) line(g, [[-300, -60 + r * 78], [300, -60 + r * 78]], '#f4f4ee', 4, 1, false); bxText(g, 'SCENE 1', -250, -100, 38, '#f4f4ee', 'left'); bxText(g, 'TAKE 1', -250, 20, 38, '#f4f4ee', 'left'); bxText(g, 'THE TERMINAL', -250, 140, 46, '#ffd890', 'left');
    g.save(); g.translate(-300, -160); g.rotate(-.55 * (1 - snap)); cel(g, box(0, -80, 600, 80, 8), { base: '#1c1c22', shade: '#08080c', light: [-.5, -.8], depth: 6, lw: 7 }); for (let i = 0; i < 7; i++) fill(g, poly([[i * 90, -80], [i * 90 + 46, -80], [i * 90 + 8, 0], [i * 90 - 38, 0]]), '#f4f4ee'); g.restore(); g.restore(); });
  shade(c, .08); if (t > .9 && t < 1.1) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,255,255,${(1 - Math.abs(t - 1) / .1) * .5})`; c.fillRect(0, 0, W, H); c.restore(); }
}
function ma_cinema(c, t, d, T) { // Hollywood made The Terminal, loosely inspired by his story
  const tt = T.at('Terminal'), tl = T.at('loosely'), cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 960, 1.3]]);
  bxView(c, cam, g => { g.fillStyle = '#0a0810'; g.fillRect(-900, 100, 3000, 2000); cel(g, box(140, 420, 800, 520, 6), { base: '#e8e4d8', shade: '#8a8678', light: [-.5, -.8], depth: 6, lw: 8 }); fill(g, box(160, 440, 760, 480), vgrad(g, 440, 920, [[0, '#4a5a7a'], [1, '#c8a888']])); for (let i = -3; i <= 3; i++) line(g, [[540, 460], [540 + i * 120, 920]], 'rgba(0,0,0,.2)', 4, 1, false); fill(g, box(160, 780, 760, 140), 'rgba(90,94,106,.9)'); cel(g, box(380, 770, 120, 40, 8), { base: '#c8281e', shade: '#6a0e0a', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, oval(440, 740, 22, 34), '#1c1c22'); fill(g, circle(440, 690, 20), '#1c1c22'); // a man on a red bench, on the screen
    const fl = .7 + .3 * Math.sin(t * 30); g.save(); g.globalAlpha = .18 * fl; const gr = g.createLinearGradient(540, 1500, 540, 440); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = gr; g.beginPath(); g.moveTo(480, 1500); g.lineTo(600, 1500); g.lineTo(960, 440); g.lineTo(120, 440); g.closePath(); g.fill(); g.restore();
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 130 + i * 160 + (r % 2) * 70, y = 1250 + r * 190; fill(g, oval(x, y + 60, 62, 78), '#04030a'); fill(g, circle(x, y - 22, 40), '#04030a'); } });
  shade(c, .06); fxSlam(c, 'THE TERMINAL', 540, 330, t - tt, 104, '#ffd890'); chip(c, maWin(t, tl, d), 'LOOSELY INSPIRED', '#cfe8ff', 330, 100);
}
function ma_hosp(c, t, d, T) { // in two thousand six he was taken to hospital
  const tb = T.at('But'), cam = bxCam(t, [[0, 540, 1160, 1.2], [d, 600, 1140, 1.6]]), sir = Math.max(0, 1 - t / 1.4);
  bxView(c, cam, g => { g.fillStyle = vgrad(g, 300, BX_G, [[0, '#dfe8ea'], [1, '#aabcc0']]); g.fillRect(-900, 300, 3000, BX_G - 300); fill(g, box(-900, BX_G, 3000, 600), '#6a7a80'); cel(g, box(1000, 640, 340, 440, 8), { base: '#a0b8c0', shade: '#506870', light: [-.5, -.8], depth: 6, lw: 6 }); fill(g, box(1020, 660, 300, 400), sir > 0 ? (Math.floor(t * 8) % 2 ? '#d83a2a' : '#2a5ac8') : '#2a3a50'); fill(g, box(1020, 660, 300, 400), sir > 0 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,0)');
    cel(g, box(260, BX_G - 280, 780, 70, 14), { base: '#eef2f4', shade: '#98a4a8', light: [-.5, -.8], depth: 8, lw: 6 }); cel(g, box(240, BX_G - 560, 30, 560, 4), { base: '#8a969c', shade: '#3a464c', light: [-.5, -.8], depth: 4, lw: 4 }); for (const x of [320, 980]) line(g, [[x, BX_G - 210], [x, BX_G]], '#6a767c', 12, 1, false);
    maPer(g, 700, BX_G - 280, .6, Object.assign(sbP('sit', t, { ph: 5 }).pose, { lean: -.05 }, emo(sbP('sit', t, { ph: 5 }).pose, 'sad', t, .8), { handF: [90, -300], handB: [60, -290] }), 'maM', 1); cel(g, box(560, BX_G - 330, 480, 72, 26), { base: '#f2f6f6', shade: '#b4c0c4', light: [-.5, -.8], depth: 6, lw: 5 });
    cel(g, box(1060, 520, 8, 400, 2), { base: '#aab4ba', shade: '#5a666c', light: [-.5, -.8], depth: 3, lw: 3 }); cel(g, oval(1064, 500, 40, 56), { base: '#cfe6f0', shade: '#7aa0b2', light: [-.5, -.8], depth: 4, lw: 4 }); });
  shade(c, .08); chip(c, maWin(t, tb, d), '2006 · HOSPITAL', '#ffd890', 330, 96);
}
function ma_free(c, t, d, T) { // years later he is free to go anywhere
  const u = ease(seg(t, .2, d - .2)), x = lerp(360, 1300, u), cam = bxCam(t, [[0, 540, 1180, 1.2], [d, 900, 1160, 1.3]]);
  maHall(c, cam, t, g => { const dx = 760; fill(g, box(dx - 380, 520, 760, BX_G - 520), vgrad(g, 520, BX_G, [[0, '#9ad0ff'], [.6, '#e8f0ff'], [1, '#c8d8e8']])); glow(g, dx, 800, 520, '255,248,220', .6); for (let i = 0; i < 6; i++) fill(g, oval(dx - 300 + i * 120 + ((t * 20) % 40), 640 + hash(i) * 120, 80, 18), 'rgba(255,255,255,.7)');
    cel(g, box(dx - 400, 500, 20, BX_G - 500, 3), { base: '#6a707c', shade: '#2a303c', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(dx + 380, 500, 20, BX_G - 500, 3), { base: '#6a707c', shade: '#2a303c', light: [-.5, -.8], depth: 4, lw: 4 }); cel(g, box(dx - 400, 480, 800, 30, 3), { base: '#6a707c', shade: '#2a303c', light: [-.5, -.8], depth: 4, lw: 4 }); fill(g, box(dx - 380, BX_G, 760, 20), '#c8c8d0');
    maPer(g, x, BX_G + 30, .6, Object.assign(bxE('march', t, 'joy', .8, { wph: t * 1.5 }), { handF: [80, -270], handB: [60, -250] }), 'maM', 1); cel(g, box(x + 56, BX_G + 30 - 130, 100, 130, 12), { base: '#3a5a8a', shade: '#16284a', light: [-.5, -.8], depth: 6, lw: 5 }); }, { board: false, crowdNear: 2 });
  shade(c, .05); chip(c, maWin(t, .3, d), 'FREE TO GO ANYWHERE', '#9be07a', 330, 74);
}
function ma_back(c, t, d, T) { // and he came back
  const u = ease(seg(t, .1, d * .7)), x = lerp(1400, 560, u), sit = t > d * .75, cam = bxCam(t, [[0, 900, 1170, 1.2], [d, 560, 1200, 1.5]]);
  maHall(c, cam, t, g => { maBoxes(g, 160, BX_G); maBench(g, 540, BX_G); maCart(g, 800, BX_G); if (sit) maMeh(g, t, 540, BX_G, 'relief'); else maPer(g, x, BX_G + 30, .6, Object.assign(bxE('march', t, 'smile', .8, { wph: t * 1.5 }), { handF: [80, -270], handB: [40, -260] }), 'maM', -1); });
  shade(c, .06); chip(c, maWin(t, .3, d), 'HE CAME BACK', '#ffd890', 330, 110);
}
function ma_end(c, t, d, T) { // November 2022: the empty bench, Terminal 2F; slow pull away
  const cam = bxCam(t, [[0, 540, 1200, 1.7], [d, 540, 760, .85]]);
  maHall(c, cam, t, g => { maBoxes(g, 160, BX_G); maBench(g, 540, BX_G); maCart(g, 800, BX_G); cel(g, box(1020, 360, 360, 120, 10), { base: '#1c2230', shade: '#080a12', light: [-.5, -.8], depth: 6, lw: 6 }); bxText(g, 'TERMINAL 2F', 1200, 440, 56, '#ffd890'); glow(g, 540, BX_G - 160, 360, '255,200,140', .35); }, { night: 1, board: false, crowdNear: 1, crowdFar: 2 });
  shade(c, .08); const dk = Math.max(0, Math.min(1, (d - t) / .3)); mgStamp(c, Math.min(1, seg(t, .2, .8)) * dk, 0, 'Terminal 2F', 'November 2022');
}
function ma_final(c, t, d, T) { // quiet portrait, end card
  const u = ease(seg(t, 0, d)), tf = T.at('home'); bxBack(c, t, 'lamp'); sbCU(c, t, { x: 540, y: lerp(900, 860, u), s: lerp(3.0, 2.7, u), mode: 'arms', outfit: 'maM', face: 1, emo: 'neutral', k: 1, po: { ph: 3 } }); fxRays(c, t, 800, -80, .3); shade(c, .06);
  c.save(); const q = ease(seg(t, tf - .3, tf + .6)); c.fillStyle = vgrad(c, 1100, 1920, [[0, 'rgba(10,10,14,0)'], [.5, `rgba(10,10,14,${.75 * q})`], [1, `rgba(10,10,14,${.75 * q})`]]); c.fillRect(0, 1100, W, 820); c.restore(); endCard(c, t, d, T);
}
Object.assign(SHOT_LIBRARY, {
  ma_clap: { draw: ma_clap, cues: (T, d) => [['wash', 0, .06, 0, d], ['whoosh', .6, .12], ['clunk', .95, .3]] },
  ma_cinema: { draw: ma_cinema, cues: (T, d) => [['wash', 0, .06, 0, d], ['rise', 0, .1, 0, d], ['hit', T.at('Terminal'), .24]] },
  ma_hosp: { draw: ma_hosp, cues: (T, d) => [['wash', 0, .05, 0, d], ['heart', 0, .16, 0, d], ['hit', T.at('But'), .14]] },
  ma_free: { draw: ma_free, cues: (T, d) => [['wash', 0, .08, 0, d], ['birds', 0, .05, 0, d], ['step', .6, .1], ['step', 1.1, .1], ['shimmer', .3, .12]] },
  ma_back: { draw: ma_back, cues: (T, d) => [['wash', 0, .08, 0, d], ['step', .4, .1], ['step', .9, .1], ['clunk', d * .75, .12]] },
  ma_end: { draw: ma_end, cues: (T, d) => [['wash', 0, .1, 0, d], ['rise', 0, .1, 0, d], ['shimmer', .3, .1]] },
  ma_final: { draw: ma_final, cues: (T, d) => [['wash', 0, .1, 0, d], ['rise', 0, .08, 0, d], ['shimmer', T.at('home'), .16], ['birds', 0, .04, 0, d]] }
});
SHOT_LIBRARY.ma_final.endCard = true;
