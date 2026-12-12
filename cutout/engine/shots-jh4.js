// JENSEN v4: a real flight to Tokyo (constant-size jet, landing gear, speed parallax) and boss reveals that glide to centre him.
'use strict';
function jhGear(g, x, y, s, bank, k) { // landing gear lowering under the belly (drawn behind the fuselage)
  if (k <= .02) return; g.save(); g.translate(x, y); g.rotate(bank); g.scale(s, s);
  for (const [gx, len] of [[170, 52], [10, 72], [-22, 72]]) { const L = len * k; cel(g, box(gx - 5, 30, 10, L, 3), { base: '#b8bcc6', shade: '#6a6e7a', light: [-.5, -.8], depth: 3, lw: 3 }); if (k > .5) for (const dx of (gx === 170 ? [0] : [-9, 9])) { cel(g, circle(gx + dx * .1, 30 + L + 14, 17), { base: '#22242a', shade: '#08080c', light: [-.5, -.8], depth: 3, lw: 3 }); fill(g, circle(gx, 30 + L + 14, 7), '#9a9eaa'); } }
  g.restore(); }
function jhJet2(g, x, y, s, bank, t, gear) { jhGear(g, x, y, s, bank, gear); jhJet(g, x, y, s, bank, t); }
function jh_japan4(c, t, d, T) {
  const u = t / d, e2 = ease(u), cam = bxCam(t, [[0, 540, 940, 1.0], [d, 560, 980, 1.1]]);
  const py = 800 + 70 * e2 + Math.sin(t * 2.2) * 9, bank = lerp(-.03, .05, e2) + Math.sin(t * 1.6) * .008, gear = ease(seg(t, d * .55, d * .85));
  const scroll = (sp, w) => ((((-t * sp) % w) + w) % w);
  jhLayer(c, cam, .5, g => { g.fillStyle = vgrad(g, -900, 1500, [[0, '#121a46'], [.42, '#b5586c'], [.8, '#ffc07a'], [1, '#ffe0a8']]); g.fillRect(-1600, -1400, 4200, 3000); glow(g, 640 - 120 * u, 1240, 900, '255,214,150', .6); const fx2 = lerp(1500, 360, e2); jhFuji(g, fx2, 1420, 1.15); });
  jhLayer(c, cam, .8, g => { for (let i = 0; i < 9; i++) { const cx = ((i * 430 + scroll(150, 3870)) % 3870) - 600, cy = 560 + hash(i) * 520; fill(g, oval(cx, cy, 240, 40), 'rgba(255,236,230,.4)'); fill(g, oval(cx + 100, cy - 22, 150, 34), 'rgba(255,236,230,.4)'); }
    g.fillStyle = vgrad(g, 1380, 1900, [[0, '#2a3a6a'], [1, '#0c1226']]); g.fillRect(-1600, 1380, 4200, 700); for (let i = 0; i < 30; i++) { const sx = ((i * 140 + scroll(220, 4200)) % 4200) - 600; fill(g, box(sx, 1400 + (i % 6) * 60, 60, 3), 'rgba(255,220,170,.35)'); }
    const sx0 = lerp(1900, 300, e2); for (let i = 0; i < 40; i++) { const x = sx0 + i * 46, h = 80 + hash(i * 1.7) * 280; fill(g, box(x, 1400 - h, 42, h), i % 2 ? '#1c2444' : '#161c38'); for (let r = 0; r < h / 28; r++) if (hash(i * 7 + r) > .45) fill(g, box(x + 8 + (r % 3) * 12, 1400 - h + 10 + r * 28, 6, 9), '#ffd890', .85); } jhTower(g, sx0 + 760, 1400, 1.05); });
  jhMid(c, cam, g => { jhJet2(g, 520, py, 1.45, bank, t, gear); });
  jhLayer(c, cam, 1.5, g => { g.save(); g.filter = 'blur(5px)'; for (let i = 0; i < 6; i++) { const cx = ((i * 900 + scroll(900, 5400)) % 5400) - 1200, cy = 300 + hash(i + 2) * 1300; fill(g, oval(cx, cy, 380, 50), 'rgba(255,240,235,.32)'); } g.restore(); for (let i = 0; i < 9; i++) { const cx = ((i * 560 + scroll(1500, 5040)) % 5040) - 900, cy = 200 + hash(i * 3) * 1500; line(g, [[cx, cy], [cx + 260, cy]], 'rgba(255,255,255,.35)', 3, 1, false); } });
  shade(c, .05); chip(c, bxWin(t, .1, d), 'FLEW TO JAPAN', '#ffd890', 330, 104);
}
function jhMeet4(c, cam, t, boss, ask, extra) {
  const base = BX_G + 20, bs = .72;
  jhFar(c, cam, g => { jhWall(g, '#6a6256', '#2e2a22'); for (let i = 0; i < 8; i++) cel(g, box(-1000 + i * 340, 540, 300, 680, 3), { base: '#6e6454', shade: '#3a342a', light: [-.5, -.8], depth: 4, lw: 3 }); cel(g, box(260, 600, 600, 440, 6), { base: '#4a3a28', shade: '#1c140c', light: [-.5, -.8], depth: 8, lw: 6 }); fill(g, box(276, 616, 568, 408), '#aed2f0'); fill(g, box(276, 616, 568, 120), 'rgba(255,255,255,.25)'); for (let i = 0; i < 27; i++) { const x = 276 + i * 21, h = 60 + hash(i * 2.2) * 170; fill(g, box(x, 1024 - h, 19, h), i % 2 ? '#6a7a9a' : '#5a6a8a'); } fill(g, box(560, 700, 6, 330), '#e0452a'); line(g, [[570, 1024], [570, 700]], '#e0452a', 5, 1, false); line(g, [[276, 820], [844, 820]], '#4a3a28', 8, 1, false); cel(g, box(1010, 620, 200, 280, 4), { base: '#d8d0b8', shade: '#8a8268', light: [-.5, -.8], depth: 4, lw: 4 }); bxText(g, 'SEGA', 1110, 780, 70, '#1a3a8a'); });
  jhMid(c, cam, g => { jhFloor(g, '#3a2a1c', '#120c08', 220); jhSkirt(g);
    jhChairBack(g, 880, base); jhPer(g, 880, base - 34, bs, Object.assign(emo(sbP('sit', t, { ph: 4 }).pose, boss.e, t, .9), { handF: boss.hf, handB: [40, -240] }), 'jhBoss', -1);
    jhConfTable(g, 450, 1210, base); for (const [dx] of [[600], [655], [1060]]) cel(g, box(dx, base - 296, 70, 16, 2), { base: '#f4f0e2', shade: '#c0b99c', light: [-.5, -.8], depth: 2, lw: 2 }); jhCup(g, 1130, base - 280);
    extra && extra(g, base);
    jhPer(g, 250, base, .62, Object.assign(bxE('watch', t, ask.e, 1, { ph: 1 }), { handF: ask.hf, handB: ask.hb || [60, -300], lean: .04 }), 'jhMan', 1); });
  jhFore(c, cam, g => { cel(g, oval(-120, 1520, 110, 260), { base: '#2a4a2a', shade: '#0a1a0a', light: [-.5, -.8], depth: 6, lw: 5 }); });
}
function jh_truth4(c, t, d, T) { // 'boss' -> camera glides over and centres the boss; back to Jensen for 'then he asked'
  const tb = T.at('boss'), tt = T.at('truth'), tn = T.at('Then'), ta = T.at('anyway'), ask = bxWin(t, ta - .2, d, .3, .1);
  const cam = bxCam(t, [[0, 420, 1200, 1.3], [tb + .15, 700, 1195, 1.45], [tb + .7, 880, 1170, 1.75], [tn - .2, 880, 1170, 1.8], [tn + .5, 520, 1190, 1.5], [ta - .1, 330, 1190, 1.85], [d, 360, 1180, 1.7]]);
  jhMeet4(c, cam, t, { e: t > tt ? 'worry' : 'neutral', hf: [-60, -250] }, { e: t > ta ? 'determined' : 'strain', hf: [150 + 50 * ask, -430 - 50 * ask] }, (g, b) => { cel(g, box(560, b - 306, 62, 28, 3), { base: '#2a7a3a', shade: '#0e3a18', light: [-.5, -.8], depth: 3, lw: 3 }); for (let i = 0; i < 5; i++) fill(g, box(568 + i * 10, b - 301, 5, 6), '#d8c060'); });
  shade(c, .1); chip(c, bxWin(t, tb, tn - .2), "SEGA'S BOSS", '#ffd890', 330, 120); chip(c, bxWin(t, tn - .1, d), 'PAY ME ANYWAY', '#ffd890', 330, 100);
}
function jh_check4(c, t, d, T) {
  const tb = T.at('boss'), ti = T.at('invested'), tm = T.at('million'), ts = T.at('survive'), k = ease(seg(t, ti, tm + .4)), cx = lerp(990, 540, k), base = BX_G + 20;
  const cam = bxCam(t, [[0, 460, 1190, 1.3], [tb - .1, 700, 1190, 1.45], [tb + .5, 880, 1170, 1.8], [ti + .3, 800, 1180, 1.6], [tm, 640, 1190, 1.5], [ts - .4, 400, 1190, 1.65], [d, 370, 1180, 1.85]]);
  jhMeet4(c, cam, t, { e: t > ti ? 'smile' : 'neutral', hf: [-130 - 40 * k, -300] }, { e: t > ts ? 'relief' : (t > tm + .1 ? 'surprise' : 'worry'), hf: [t > tm ? 190 : 100, t > tm ? -340 : -300] }, (g, b) => { g.save(); g.translate(cx, b - 322); g.rotate(-.04); cel(g, box(-112, -46, 224, 92, 6), { base: '#f6f2e0', shade: '#c4bd9a', light: [-.5, -.8], depth: 4, lw: 4 }); line(g, [[-92, -14], [92, -14]], '#9a946e', 2, 1, false); line(g, [[-92, 26], [20, 26]], '#2a2a2a', 3, 1, false); bxText(g, '$5,000,000', 0, 8, 34, '#2a5a2a'); g.restore(); });
  shade(c, .08); const v = Math.round(5000000 * ease(seg(t, ti, tm + .1))); chip(c, bxWin(t, tb - .1, ti - .1), "SEGA'S BOSS", '#ffd890', 330, 120); chip(c, bxWin(t, ti - .1, d), '$' + v.toLocaleString('en-US'), '#9be07a', 330, 130);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,248,235,${.35 * Math.max(0, 1 - Math.abs(t - ts) / .25)})`; c.fillRect(0, 0, W, H); c.restore();
}
{ for (const [nm, fn] of [['jh_japan', jh_japan4], ['jh_truth', jh_truth4], ['jh_check', jh_check4]]) SHOT_LIBRARY[nm].draw = fn;
  SHOT_LIBRARY.jh_japan.cues = (T, d) => [['wash', 0, .07, 0, d], ['rise', 0, .1, 0, d], ['whoosh', .1, .14, 0], ['whoosh', d * .6, .1, 0]]; }
