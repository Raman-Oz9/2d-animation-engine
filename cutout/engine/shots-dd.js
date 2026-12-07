// DOODLE CHARACTERS in the normal cutout 2.5D world: same world, props, lighting and camera as the cutout films; only the people are doodles.
'use strict';
const ddE = (n, m, u) => ddEmo(n, m, u);
function ddMan(g, x, y, s, mode, t, emo, out, face, o = {}) { const P = ddPose(mode, t, Object.assign({ seed: x * .01 }, o)); P.E = emo; P.face = face; if (o.hands) P.hands = o.hands; if (o.look !== undefined) P.look = o.look; if (o.talk) P.talk = o.talk; return ddChar(g, x, y, s, P, DD_OUT[out]); }
function dd_hook(c, t, d, T) {
  const tm = T.at('mailed'), tf = T.at('freedom'), u = ease(seg(t, 0, d)), cam = nsCamO(600, lerp(1250, 1160, u), lerp(1.2, 1.55, u));
  bxWorld(c, cam, t, { mode: 'dusk', lampX: [180, 1000], mid: g => {
    fill(g, oval(820, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxCrate(g, 820, BX_G);
    ddMan(g, 520, BX_G, 1.0, 'idle', t, ddE('neutral', 'determined', ease(seg(t, tm, tf))), 'henry', 1, { hands: [[84, -128], [-84, -128]] });
  } }); shade(c, .06);
  chip(c, bxWin(t, T.at('1849') - .1, T.at('man') - .1), '1849', '#ffd890', 330, 150); chip(c, bxWin(t, tm - .1, d), 'MAILED HIMSELF', '#ffd890', 330, 96);
}
function dd_climb(c, t, d, T) {
  const tb = T.at('box'), tf = T.at('feet'), th = tf + .55, walk = ease(seg(t, .05, tf + .1)), hx = lerp(400, 800, walk), hop = seg(t, th, th + .45), sink = ease(seg(t, th + .35, d - .1));
  const cam = bxCam(t, [[0, hx + 40, 1190, 1.25], [tb, 860, 1280, 1.5], [tf + .2, 820, 1230, 1.45], [d, 850, 1250, 1.4]]);
  bxWorld(c, cam, t, { mode: 'dusk', lampX: [-100, 1200], mid: g => {
    fill(g, oval(860, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxOpenBack(g, 860, BX_G, { lid: 1.9 });
    const jump = Math.sin(hop * Math.PI) * 120 * (hop > 0 && hop < 1 ? 1 : 0), P = ddPose(t < tf + .3 ? 'walk' : 'idle', t, { ph: t * 7 }); P.E = ddE('determined', 'fear', ease(seg(t, tf, d))); P.face = 1; if (hop > 0) { P.hands = [[90, -260], [-90, -260]]; P.feet = [[24, -40], [-24, -40]]; }
    g.save(); g.beginPath(); g.rect(-3000, -3000, 9000, 3000 + BX_G - 4); g.clip(); ddChar(g, lerp(hx, 860, hop), BX_G - jump + sink * 190, 1.0, P, DD_OUT.henry); g.restore();
    bxCrate(g, 860, BX_G, { label: false });
    const a = bxWin(t, T.at('three') - .1, d, .3, .1); if (a > 0) { g.save(); g.globalAlpha = a; line(g, [[722, BX_G - 276], [998, BX_G - 276]], '#ffd890', 5, 1, false); line(g, [[722, BX_G - 290], [722, BX_G - 262]], '#ffd890', 5, 1, false); line(g, [[998, BX_G - 290], [998, BX_G - 262]], '#ffd890', 5, 1, false); bxText(g, '3 FT', 860, BX_G - 296, 56, '#ffd890'); g.restore(); }
  } }); shade(c, .06);
}
function dd_supplies(c, t, d, T) {
  const tw = T.at('water'), tb = T.at('biscuits'), tt = T.at('tool'), th = T.at('holes');
  const cam = bxCam(t, [[0, 540, 1390, 2.3], [tw + .1, 500, 1410, 2.6], [tb, 580, 1420, 2.6], [tt, 590, 1400, 2.7], [th + .2, 540, 1390, 2.4]]);
  const item = (g, x, y, r, a) => { if (a > 0) glow(g, x, y, r, '255,230,160', .5 * a); };
  bxWorld(c, cam, t, { mode: 'night', mid: g => { fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxInside(g, 540, BX_G, { items: true, noFolded: true, dark: t < th - .2, t });
    ddMan(g, 560, BX_G - 14, .4, 'curl', t, ddE('determined', 'fear', .4), 'henry', 1, { look: .5 });
    item(g, 480, 1450, 90, bxWin(t, tw, tb, .2, .2)); item(g, 600, 1488, 70, bxWin(t, tb, tt, .2, .2)); item(g, 620, 1450, 70, bxWin(t, tt, th, .2, .2)); } });
  shade(c, .08); chip(c, bxWin(t, tw - .1, tb - .1), 'WATER', '#a8e4ff', 330, 120); chip(c, bxWin(t, tb - .1, tt - .1), 'A FEW BISCUITS', '#ffd890', 330, 96); chip(c, bxWin(t, tt - .1, d), 'TO DRILL AIR HOLES', '#ffd890', 330, 84);
}
function dd_nail(c, t, d, T) {
  const S = [T.at('nailed'), T.at('lid'), T.at('shut')]; let up = 1, n = 0; for (const s of S) { const q = t - s; if (q >= 0) n++; if (q > -.34 && q < 0) up = Math.min(up, 1 - easeOut(1 + q / .34)); else if (q >= 0 && q < .28) up = Math.min(up, easeOut(q / .28)); }
  const sh = S.reduce((a, s) => a + Math.max(0, 1 - Math.abs(t - s) / .12) * 6, 0), u = ease(seg(t, 0, d)), cam = nsCamO(640 + Math.sin(t * 90) * sh * .5, lerp(1230, 1300, u) + sh, lerp(1.2, 1.75, u));
  bxWorld(c, cam, t, { mode: 'night', lampX: [120, 1180], mid: g => {
    fill(g, oval(640, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxCrate(g, 640, BX_G, { nails: n * 2 }); glow(g, 840, BX_G - 330, 420, '255,210,130', .35);
    const pa = ddMan(g, 450, BX_G, 1.0, 'hammer', t, ddE('determined', 'angry', ease(seg(t, S[0] - .3, S[0]))), 'friend', 1, { up }); bxHammer(g, pa.hF[0], pa.hF[1], 1.6 - up * 1.1);
    ddMan(g, 850, BX_G, 1.0, 'idle', t, ddE('sad', 'cry', n >= 2 ? 1 : 0), 'smith', -1);
  } }); shade(c, .1); chip(c, bxWin(t, S[0] - .1, d), 'NAILED SHUT', '#ff9070', 330, 120);
}
function dd_shout(c, t, d, T) {
  const ts = T.at('shout'), tm = T.at('move'), cam = bxCam(t, [[0, 540, 1390, 2.4], [ts, 560, 1385, 3.3], [tm, 550, 1425, 3.0], [d, 545, 1400, 3.2]]);
  bxWorld(c, cam, t, { mode: 'night', mid: g => { fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxInside(g, 540, BX_G, { items: true, noFolded: true, dark: true, t });
    const pp = ddMan(g, 560, BX_G - 14, .4, 'curl', t, ddE('fear', 'strain', ease(seg(t, tm - .2, tm + .3))), 'henry', 1, { look: .3 }), mx = pp.head[0] + 18, my = pp.head[1] + 28, q = bxWin(t, ts, tm - .1, .15, .1);
    if (q > 0) { g.save(); g.globalAlpha = q; for (const s of [-1, 1]) line(g, [[mx - 18, my - 18 * s], [mx + 18, my + 18 * s]], '#e0584a', 9, 1, false); g.restore(); }
    for (const hx of [-80, 0, 80]) { g.save(); g.globalCompositeOperation = 'lighter'; const gg = g.createLinearGradient(540 + hx, BX_G - 224, 540 + hx + 40, BX_G); gg.addColorStop(0, 'rgba(255,220,150,.25)'); gg.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gg; g.beginPath(); g.moveTo(540 + hx - 2, BX_G - 224); g.lineTo(540 + hx + 2, BX_G - 224); g.lineTo(540 + hx + 50, BX_G); g.lineTo(540 + hx + 20, BX_G); g.fill(); g.restore(); } } });
  shade(c, .16); chip(c, bxWin(t, ts - .1, tm - .1), 'NO SOUND', '#ffd890', 330, 130); chip(c, bxWin(t, tm - .1, d), 'NO MOVEMENT', '#ffd890', 330, 110);
}
function dd_voices(c, t, d, T) {
  const t1 = T.at('Every'), t2 = T.at('voice'), t3 = T.at('outside'), te = T.at('end'), cam = bxCam(t, [[0, 640, 1260, 1.15], [t2, 600, 1250, 1.2], [d, 640, 1250, 1.3]]);
  bxWorld(c, cam, t, { mode: 'night', lampX: [200, 1000], mid: g => {
    fill(g, oval(640, BX_G + 6, 190, 16), 'rgba(0,0,0,.4)'); bxCrate(g, 640, BX_G); glow(g, 640, BX_G - 160, 380, '255,200,120', .12);
    [[t1 - .4, t1 + 1.4, 'worker', 'neutral'], [t2 - .3, t2 + 1.5, 'smith', 'surprise'], [t3 - .3, t3 + 1.6, 'mckim', 'angry']].forEach(([a, b, out, e], i) => { const u = seg(t, a, b); if (u <= 0 || u >= 1) return; ddMan(g, lerp(-300, 1500, u), BX_G + 10 + i * 12, .9 - i * .03, 'walk', t, ddE(e), out, 1, { ph: t * 6 + i }); });
  } }); shade(c, .16);
  c.save(); c.translate(860, 470); c.beginPath(); c.arc(0, 0, 190, 0, TAU); c.fillStyle = '#1a0e06'; c.fill(); c.clip(); const P = ddPose('cower', t, {}); P.E = ddE('fear'); P.hands = [[30, -330], [-30, -330]]; ddChar(c, 0, 390, .9, P, DD_OUT.henry); c.restore();
  c.save(); c.translate(860, 470); c.strokeStyle = '#e8dcc0'; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 190, 0, TAU); c.stroke(); c.restore();
  const h = Math.max(0, 1 - Math.abs(t - te) / .25); if (h > 0) { c.save(); c.globalCompositeOperation = 'lighter'; fill(c, box(0, 0, W, H), `rgba(160,10,10,${.18 * h})`); c.restore(); }
}
function dd_cough(c, t, d, T) {
  const tc = T.at('cough,'), tw = T.at('wrong'), tj = T.at('journey'), u = ease(seg(t, 0, d)); bxBack(c, t, 'dark');
  const sad = ease(seg(t, tj, tj + .6)), em = ddE('fear', sad > 0 ? 'sad' : 'strain', sad > 0 ? sad : ease(seg(t, tc - .1, tc + .2)));
  const P = ddPose('cower', t, {}); P.E = em; P.hands = [[16, -360 - sad * 30], [-16, -370 - sad * 30]]; P.bob = 0; P.lean = 0; P.nod = sad * 20; P.hx = Math.sin(t * 50) * 1.5 * seg(t, tc, tc + .3) * (1 - sad); P.look = Math.sin(t * 2) * .6;
  const sc = lerp(2.3, 2.7, u); ddChar(c, 540, 900 + 440 * sc + 140, sc, P, DD_OUT.henry);
  const sw = ease(seg(t, tw, tw + 1.4)); if (sw > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const x0 = lerp(1100, 100, sw), gg = c.createLinearGradient(x0, 0, x0 - 400, 900); gg.addColorStop(0, 'rgba(255,230,160,.5)'); gg.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = gg; c.beginPath(); c.moveTo(x0 - 30, 0); c.lineTo(x0 + 30, 0); c.lineTo(x0 - 380, 1300); c.lineTo(x0 - 560, 1300); c.fill(); c.restore(); }
  shade(c, .18); chip(c, bxWin(t, tc - .1, tj - .2, .2, .05), 'ONE COUGH', '#ff9070', 330, 130);
}
function dd_rise(c, t, d, T) {
  const tr = T.at('rose'), ts = T.at('smiled'), th = T.at('how'), u = ease(seg(t, tr - .15, tr + 1.0)), cam = bxCam(t, [[0, 540, 1290, 1.2], [tr + .8, 540, 1100, 1.35], [d, 540, 1140, 1.25]]);
  bxWorld(c, cam, t, { mode: 'dawn', mid: g => {
    fill(g, oval(540, BX_G + 6, 190, 16), 'rgba(0,0,0,.35)'); bxOpenBack(g, 540, BX_G, { lid: 1.9 });
    for (const [x, out, face, ph, sc] of [[40, 'smith', 1, 4, .9], [1040, 'friend', -1, 6, .9], [230, 'mckim', 1, 0, 1], [850, 'still', -1, 2, 1]]) ddMan(g, x, BX_G + (ph % 4) * 6, sc, 'idle', t, ddE(t < tr ? 'fear' : 'shock', t < tr ? 'fear' : 'awe', .5 * ease(seg(t, tr + .5, tr + 1.2))), out, face, { seed: ph });
    g.save(); g.beginPath(); g.rect(-3000, -3000, 9000, 3000 + BX_G - 2); g.clip(); const P = ddPose('cheer', t, {}); P.E = ddE('relief', 'joy', ease(seg(t, ts - .1, ts + .3))); P.hands = [[lerp(100, 125, u), lerp(-300, -465, u)], [lerp(-100, -125, u), lerp(-300, -465, u)]]; ddChar(g, 540, BX_G + (1 - u) * 330, 1.0, P, DD_OUT.henry); g.restore();
    bxCrate(g, 540, BX_G, { label: false });
    const ba = bxWin(t, th - .1, d, .25, .01); if (ba > 0) { g.save(); g.globalAlpha = ba; bxBubble(g, 600, BX_G - 600, 440, ['HOW DO YOU DO,', 'GENTLEMEN?'], 40); g.restore(); }
  } }); shade(c, .06);
}
function dd_sing(c, t, d, T) {
  const tb = T.at('Box') - .3, tf = T.at('freedom'), u = ease(seg(t, 0, d)), cam = nsCamO(560, lerp(1120, 1000, u), lerp(1.5, .85, u)), ar = ease(seg(t, .2, .9));
  bxWorld(c, cam, t, { mode: 'dawn', lampX: [-200, 1500], mid: g => {
    fill(g, oval(560, BX_G + 6, 100, 12), 'rgba(0,0,0,.35)'); bxOpenBack(g, 200, BX_G, { lid: 1.9 }); bxCrate(g, 200, BX_G, { label: false });
    for (const [x, out, face, e, ph, sc] of [[1200, 'friend', -1, 'happy', 6, .9], [-90, 'worker', 1, 'joy', 8, .9], [900, 'mckim', -1, 'cry', 0, 1], [300, 'smith', 1, 'cry', 4, 1], [1060, 'still', -1, 'joy', 2, .95]]) ddMan(g, x, BX_G + (ph % 4) * 8, sc, 'idle', t, ddE(e), out, face, { seed: ph });
    const P = ddPose('cheer', t, {}); P.hands = [[lerp(90, 130, ar), -440 + Math.sin(t * 6) * 18], [-lerp(90, 130, ar), -440 + Math.cos(t * 6) * 18]]; P.E = ddE('joy'); P.talk = .5 + .5 * Math.sin(t * 9); ddChar(g, 560, BX_G, 1.0, P, DD_OUT.henry);
    for (let i = 0; i < 7; i++) { const q = (t * .45 + i / 7) % 1, nx = 580 + Math.sin(i * 2.3 + t) * 160, ny = BX_G - 600 - q * 420; g.save(); g.globalAlpha = Math.sin(q * Math.PI) * .9; fill(g, oval(nx, ny, 14, 10), '#fff2c0'); line(g, [[nx + 12, ny], [nx + 12, ny - 38]], '#fff2c0', 4, 1, false); line(g, [[nx + 12, ny - 38], [nx + 30, ny - 28]], '#fff2c0', 4, 1, false); g.restore(); }
    glow(g, 560, BX_G - 700, 600, '255,220,160', .22 * ar);
  } }); shade(c, .05);
  chip(c, bxWin(t, tb - .1, tf - .2, .3, .2), 'HENRY "BOX" BROWN', '#ffd890', 330, 96);
  const q = ease(seg(t, tf - .3, tf + .6)); c.save(); c.fillStyle = vgrad(c, 1100, 1920, [[0, 'rgba(20,10,10,0)'], [.5, `rgba(20,10,10,${.75 * q})`], [1, `rgba(20,10,10,${.75 * q})`]]); c.fillRect(0, 1100, W, 820); c.restore(); endCard(c, t, d, T);
}
{
  const amb = (d, g = .08) => ['wash', 0, g, 0, d], hrt = (d, g = .1) => ['heart', 0, g, 0, d], S = (draw, cues) => ({ draw, cues });
  Object.assign(SHOT_LIBRARY, {
    dd_hook: S(dd_hook, (T, d) => [amb(d, .09), ['rise', 0, .06, 0, d], ['hit', T.at('mailed'), .12]]),
    dd_climb: S(dd_climb, (T, d) => [amb(d), ['step', .3, .1], ['step', .7, .1], ['step', 1.1, .1], ['thud', T.at('feet') + 1.0, .14]]),
    dd_supplies: S(dd_supplies, (T, d) => [amb(d, .06), ['pour', T.at('water'), .08, 0, .5], ['wood', T.at('biscuits'), .08], ['scratch', T.at('drill'), .1, 0, .6], ['shimmer', T.at('holes') + .1, .1]]),
    dd_nail: S(dd_nail, (T, d) => [amb(d, .07), ['wood', T.at('nailed'), .3], ['wood', T.at('lid'), .3], ['thud', T.at('shut'), .34], ['hit', T.at('shut'), .16]]),
    dd_shout: S(dd_shout, (T, d) => [amb(d, .04), hrt(d, .12)]),
    dd_voices: S(dd_voices, (T, d) => [amb(d, .05), hrt(d, .14), ['step', T.at('Every'), .12], ['step', T.at('Every') + .4, .12], ['step', T.at('voice'), .14], ['step', T.at('voice') + .4, .14], ['step', T.at('outside'), .16], ['hit', T.at('end'), .18]]),
    dd_cough: S(dd_cough, (T, d) => [amb(d, .04), hrt(d, .18), ['wood', T.at('wrong'), .2]]),
    dd_rise: S(dd_rise, (T, d) => [amb(d, .08), ['crash', T.at('rose') - .4, .18], ['rise', T.at('rose') - .2, .1, 0, 1.2], ['shimmer', T.at('smiled'), .14]]),
    dd_sing: S(dd_sing, (T, d) => [amb(d, .1), ['rise', 0, .08, 0, d], ['shimmer', T.at('freedom'), .16], ['birds', 0, .05, 0, d]])
  }); SHOT_LIBRARY.dd_sing.endCard = true;
}
