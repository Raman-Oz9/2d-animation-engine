// DOODLE TEST film: Box Brown, marker-doodle characters on paper.
'use strict';
const DD_G = 1500;
function ddLabel(c, a, text, col = '#c0392b', y = 330, size = 76) {
  if (a <= 0) return; c.save(); c.translate(540, y); c.scale(lerp(1.2, 1, a), lerp(1.2, 1, a)); c.rotate(-.025); c.globalAlpha = a; c.font = `700 ${size}px "Comic Relief", cursive`; const w = c.measureText(text).width + 70, h = size + 46;
  ddInk(c, ddPath([[-w / 2, -h / 2, 1], [w / 2, -h / 2, 1], [w / 2, h / 2, 1], [-w / 2, h / 2, 1]], true, 4, 2), '#fffdf6', 8, 4); ddText(c, text, 0, size * .34, size, col, 0); c.restore();
}
function ddBackdrop(g, o = {}) {
  const pal = ['#f3c9b0', '#cfe3d4', '#f6e2a8', '#c9d6ee', '#e8c4d4']; g.save(); g.globalAlpha = o.alpha === undefined ? .8 : o.alpha;
  for (let i = -6; i < 9; i++) { const x = i * 340, w = 300, h = 440 + hash(i * 3) * 300, p = ddPath([[x, DD_G - h, 1], [x + w, DD_G - h, 1], [x + w, DD_G, 1], [x, DD_G, 1]], true, i * 5, 3); ddInk(g, p, pal[((i % 5) + 5) % 5], 7, 5);
    for (let r = 0; r < Math.floor(h / 230); r++) for (let k = 0; k < 2; k++) ddInk(g, ddPath([[x + 50 + k * 130, DD_G - h + 60 + r * 200, 1], [x + 120 + k * 130, DD_G - h + 60 + r * 200, 1], [x + 120 + k * 130, DD_G - h + 150 + r * 200, 1], [x + 50 + k * 130, DD_G - h + 150 + r * 200, 1]], true, r + k + i, 2), o.night ? '#f6d98a' : '#fffdf6', 5, 2);
    ddInk(g, smooth([[x + 110, DD_G, 1], [x + 110, DD_G - 120], [x + 150, DD_G - 160], [x + 190, DD_G - 120], [x + 190, DD_G, 1]]), '#8a6a4a', 5, 2); }
  g.restore();
}
function ddScene(c, cam, t, o = {}) { ddPaper(c, t); bxView(c, cam, g => { ddBackdrop(g, o); ddGround(g, DD_G); if (o.mid) o.mid(g); }); }
const ddE = (n, m, u) => ddEmo(n, m, u);
function ddMan(g, x, y, s, mode, t, emo, out, face, o = {}) { const P = ddPose(mode, t, Object.assign({ seed: x * .01 }, o)); P.E = emo; P.face = face; if (o.hands) P.hands = o.hands; if (o.look !== undefined) P.look = o.look; if (o.talk) P.talk = o.talk; return ddChar(g, x, y, s, P, DD_OUT[out]); }
function ddHammer(g, p, ang, s = 1) { g.save(); g.translate(p[0], p[1]); g.rotate(ang); g.scale(s, s); ddLine(g, [[0, 20], [0, -110]], 14, '#6a4a2a', 3); ddInk(g, ddPath([[-34, -130, 1], [34, -130, 1], [34, -96, 1], [-34, -96, 1]], true, 2, 1.5), '#9a9aa4', 7, 2); g.restore(); }
function ddCut(g, x, y, o = {}) { // cutaway crate seen from the side, bottom centre; returns centre
  const w = o.w || 360, h = o.h || 300; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  ddInk(g, ddPath([[-w / 2 - 22, -h - 22, 1], [w / 2 + 22, -h - 22, 1], [w / 2 + 22, 0, 1], [-w / 2 - 22, 0, 1]], true, 9, 2.4), '#e0b072', 11, 4);
  const inner = ddPath([[-w / 2, -h, 1], [w / 2, -h, 1], [w / 2, -22, 1], [-w / 2, -22, 1]], true, 3, 1.6); ddInk(g, inner, o.dark ? '#3a2616' : '#7a5230', 8, 0);
  g.save(); g.clip(inner); for (let k = 1; k < 4; k++) ddLine(g, [[-w / 2, -h + k * (h - 22) / 4], [w / 2, -h + k * (h - 22) / 4]], 4, 'rgba(26,26,30,.45)', k); g.restore();
  g.restore();
}
function ddHole(g, x, y, on) { fill(g, circle(x, y, 9), on ? '#fff3b0' : DD_INK); }
// ---- shots -----------------------------------------------------------------------------------------------------------------------
function dd_hook(c, t, d, T) {
  const tm = T.at('mailed'), tf = T.at('freedom'), u = ease(seg(t, 0, d)), cam = nsCamO(540, lerp(1230, 1170, u), lerp(1.15, 1.45, u));
  ddScene(c, cam, t, { mid: g => {
    const bu = easeOut(seg(t, tf - .2, tf + .5)); if (bu > 0) { g.save(); g.translate(540, 1170); g.rotate(t * .25); g.scale(bu, bu); for (let k = 0; k < 14; k++) { g.rotate(TAU / 14); ddInk(g, smooth([[160, -22, 1], [470, 0, 1], [160, 22, 1]]), k % 2 ? '#ffe08a' : '#ffc94a', 6, 0); } g.restore(); }
    const a = easeOut(seg(t, .15, .5)); if (a > 0) ddText(g, '1849', 300, 760 + (1 - a) * -60, 140, '#c0392b', -.08);
    const sd = ease(seg(t, tm - .1, tm + .35)); if (sd > 0) { g.save(); g.translate(790, lerp(300, 790, easeOut(sd))); g.rotate(.1); ddInk(g, ddPath([[-120, -150, 1], [120, -150, 1], [120, 150, 1], [-120, 150, 1]], true, 6, 2), '#fffdf6', 9, 4); for (let k = -5; k <= 5; k++) for (const yy of [-150, 150]) fill(g, circle(k * 22, yy, 8), '#f6f0e0'); ddInk(g, ddPath([[-92, -118, 1], [92, -118, 1], [92, 90, 1], [-92, 90, 1]], true, 8, 1.4), '#cfe3d4', 6, 0); ddMan(g, 0, 78, .3, 'idle', t, ddE('happy'), 'henry', 1); ddText(g, 'FREEDOM', 0, 134, 30, '#c0392b', 0); g.restore(); }
    ddMan(g, 540, DD_G, 1.0, 'idle', t, ddE('neutral', 'happy', ease(seg(t, tm, tf))), 'henry', 1, { hands: [[84, -128], [t > tf ? 120 : -84, t > tf ? -380 + Math.sin(t * 9) * 36 : -128]] });
  } });
}
function dd_climb(c, t, d, T) {
  const tb = T.at('box'), tf = T.at('feet'), th = tf + .55, walk = ease(seg(t, .05, tf + .1)), hx = lerp(260, 880, walk), hop = seg(t, th, th + .45), sink = ease(seg(t, th + .35, d - .1));
  const cam = bxCam(t, [[0, hx + 60, 1190, 1.1], [tb, 900, 1260, 1.45], [tf + .4, 800, 1220, 1.4], [d, 880, 1260, 1.4]]);
  ddScene(c, cam, t, { mid: g => {
    ddCrate(g, 900, DD_G, { label: false, seed: 2 }); ddInk(g, ddPath([[-126 + 900, DD_G - 206, 1], [126 + 900, DD_G - 206, 1], [110 + 900, DD_G - 232, 1], [-110 + 900, DD_G - 232, 1]], true, 5, 1.5), '#5a3a1c', 8, 0);
    const ds = bxWin(t, T.at('three') - .1, d, .3, .1); if (ds > 0) { g.save(); g.globalAlpha = ds; ddLine(g, [[774, DD_G - 286], [1026, DD_G - 286]], 8, '#c0392b', 3); for (const x of [774, 1026]) ddLine(g, [[x, DD_G - 306], [x, DD_G - 266]], 8, '#c0392b', 4); ddText(g, '3 FT', 900, DD_G - 316, 54, '#c0392b', 0); g.restore(); }
    const jump = Math.sin(hop * Math.PI) * 130 * (hop > 0 && hop < 1 ? 1 : 0), x2 = hx + (hop > 0 ? 0 : 0);
    g.save(); g.beginPath(); g.rect(-3000, -3000, 9000, 3000 + DD_G + 4); g.clip();
    const mode = t < tf + .3 ? 'walk' : 'cheer'; const P = ddPose(mode === 'walk' ? 'walk' : 'idle', t, { ph: t * 7 }); P.E = t < tf ? ddE('determined') : ddE('fear', 'determined', .3); P.face = 1; if (hop > 0) { P.hands = [[90, -260 - jump * .4], [-90, -260 - jump * .4]]; P.feet = [[24, -40], [-24, -40]]; }
    ddChar(g, hx, DD_G - jump + sink * 190, 1.0, P, DD_OUT.henry); g.restore();
    ddCrate(g, 900, DD_G, { label: false, seed: 2, h: 206 }); ddText(g, '', 900, DD_G, 1);
  } });
}
function dd_supplies(c, t, d, T) {
  const tw = T.at('water'), tb = T.at('biscuits'), tt = T.at('tool'), th = T.at('holes'), cam = bxCam(t, [[0, 540, 1290, 1.3], [tw + .1, 450, 1330, 1.7], [tb, 640, 1360, 1.7], [tt, 640, 1330, 1.7], [th + .2, 540, 1290, 1.35]]);
  ddScene(c, cam, t, { alpha: .35, mid: g => {
    ddCut(g, 540, DD_G, { dark: t < th - .2 });
    for (const hx of [-90, 0, 90]) ddHole(g, 540 + hx, DD_G - 306, t > th); const lt = ease(seg(t, th, th + .4)); if (lt > 0) for (const hx of [-90, 0, 90]) { g.save(); g.globalAlpha = .35 * lt; g.fillStyle = '#fff3b0'; g.beginPath(); g.moveTo(540 + hx - 8, DD_G - 300); g.lineTo(540 + hx + 8, DD_G - 300); g.lineTo(540 + hx + 90, DD_G - 30); g.lineTo(540 + hx + 30, DD_G - 30); g.fill(); g.restore(); }
    ddMan(g, 560, DD_G - 22, .5, 'curl', t, ddE('determined', 'fear', .4), 'henry', 1, { look: .5 });
    // items
    ddInk(g, smooth([[-26, -4], [-34, -50], [-14, -86], [14, -86], [34, -50], [26, -4]]), '#9ac8e8', 6, 2); fill(g, box(-8, -104, 16, 22), '#7a5a3a'); g.save();
    g.restore();
  } });
  // items drawn in a second pass so they sit on the floor of the crate
  bxView(c, cam, g => {
    g.save(); g.translate(430, DD_G - 22); ddInk(g, smooth([[-30, 0], [-40, -56], [-18, -96], [18, -96], [40, -56], [30, 0]]), '#9ac8e8', 6, 2); fill(g, box(-9, -116, 18, 24), '#7a5a3a'); ddText(g, 'H2O', 0, -36, 26, '#1a4a7a', 0); g.restore();
    for (let k = 0; k < 3; k++) { g.save(); g.translate(660 + k * 20, DD_G - 30 - k * 26); ddInk(g, ddBlob(0, 0, 34, 15, k, .05, 9), '#e8c88a', 6, 1); for (const q of [-10, 6]) fill(g, circle(q, 0, 2.6), DD_INK); g.restore(); }
    g.save(); g.translate(690, DD_G - 120); g.rotate(-.5); ddLine(g, [[0, 0], [90, 0]], 9, '#8a8a94', 2); ddLine(g, [[0, -22], [0, 22]], 12, '#6a4a2a', 3); g.restore();
    for (const [a, b, txt, col, x, y, ax, ay] of [[tw, tb, 'WATER', '#1a6aa8', 380, 1020, 420, 1360], [tb, tt, 'BISCUITS', '#a8742a', 700, 1020, 670, 1360], [tt, th + .3, 'DRILL', '#555', 700, 1060, 700, 1390]]) { const q = bxWin(t, a - .05, b - .05, .2, .15); if (q > 0) { g.save(); g.globalAlpha = q; ddText(g, txt, x, y, 52, col, -.04); ddArrow(g, x, y + 20, ax, ay, 30, col, 7); g.restore(); } }
  });
}
function dd_nail(c, t, d, T) {
  const S = [T.at('nailed'), T.at('lid'), T.at('shut')]; let up = 1, n = 0; for (const s of S) { const q = t - s; if (q >= 0) n++; if (q > -.3 && q < 0) up = Math.min(up, 1 - easeOut(1 + q / .3)); else if (q >= 0 && q < .25) up = Math.min(up, easeOut(q / .25)); }
  const sh = S.reduce((a, s) => a + Math.max(0, 1 - Math.abs(t - s) / .1) * 7, 0), cam = nsCamO(640 + Math.sin(t * 90) * sh * .6, 1260 + sh, lerp(1.0, 1.35, ease(seg(t, 0, d))));
  ddScene(c, cam, t, { mid: g => {
    ddCrate(g, 640, DD_G, { seed: 3 }); for (let k = 0; k < n * 3; k++) fill(g, circle(540 + k * 22, DD_G - 198, 5), '#555');
    const pa = ddMan(g, 430, DD_G, 1.0, 'hammer', t, ddE('determined', 'angry', ease(seg(t, S[0] - .3, S[0]))), 'friend', 1, { up }); ddHammer(g, pa.hF, 1.2 - up * .9, 1.0);
    ddMan(g, 850, DD_G, 1.0, 'idle', t, ddE('sad', 'cry', n >= 2 ? 1 : 0), 'smith', -1);
    for (const s of S) { const q = t - s; if (q > 0 && q < .35) { g.save(); g.globalAlpha = 1 - q / .35; ddBurst(g, 500, DD_G - 230, 70 + q * 220, '#ffd24a'); ddText(g, 'BANG', 500, DD_G - 220, 36, '#c0392b', -.1); g.restore(); } }
  } });
  ddLabel(c, bxWin(t, S[0] - .1, d), 'NAILED SHUT', '#c0392b', 300, 70);
}
function dd_shout(c, t, d, T) {
  const ts = T.at('shout'), tm = T.at('move'), cam = bxCam(t, [[0, 540, 1290, 1.4], [ts - .3, 580, 1240, 2.3], [tm, 570, 1260, 2.0], [d, 570, 1250, 2.3]]);
  ddScene(c, cam, t, { alpha: .2, mid: g => {
    ddCut(g, 540, DD_G, { dark: true }); const em = ddE('fear', 'strain', ease(seg(t, tm - .2, tm + .3)));
    const pp = ddMan(g, 560, DD_G - 22, .5, 'curl', t, em, 'henry', 1, { look: .3 }), mx = pp.head[0] + 22, my = pp.head[1] + 34;
    const q = bxWin(t, ts, tm - .1, .15, .1); if (q > 0) { g.save(); g.globalAlpha = q; for (const s of [-1, 1]) ddLine(g, [[mx - 22, my - 22 * s], [mx + 22, my + 22 * s]], 12, '#c0392b', 3); ddText(g, 'NO SHOUT', 540, DD_G - 330, 44, '#c0392b', -.04); g.restore(); }
    const m = bxWin(t, tm - .05, d, .2, .05); if (m > 0) { g.save(); g.globalAlpha = m; for (const [x, y, ax, ay] of [[330, DD_G - 150, 400, DD_G - 150], [750, DD_G - 150, 680, DD_G - 150], [540, DD_G - 330, 540, DD_G - 270]]) ddArrow(g, x, y, ax, ay, 0, '#c0392b', 8); ddText(g, 'NO MOVE', 540, DD_G - 330, 44, '#c0392b', -.04); g.restore(); }
  } });
}
function dd_voices(c, t, d, T) {
  const t1 = T.at('Every'), t2 = T.at('voice'), t3 = T.at('outside'), te = T.at('end'), cam = bxCam(t, [[0, 640, 1270, 1.0], [t2, 600, 1250, 1.05], [d, 640, 1250, 1.1]]);
  ddScene(c, cam, t, { night: true, mid: g => {
    ddCrate(g, 640, DD_G, { seed: 4 });
    const men = [[t1 - .4, t1 + 1.4, 'worker', 'neutral', 'HEY!'], [t2 - .3, t2 + 1.5, 'smith', 'surprise', 'WHAT\'S THAT?'], [t3 - .3, t3 + 1.6, 'mckim', 'angry', '...']];
    men.forEach(([a, b, out, e, say], i) => { const u = seg(t, a, b); if (u <= 0 || u >= 1) return; const x = lerp(-100, 1400, u); const pp = ddMan(g, x, DD_G + 10 + i * 8, .85 - i * .03, 'walk', t, ddE(e), out, 1, { ph: t * 6 + i }); if (u > .3 && u < .85) ddBubble(g, x + 40, DD_G - 600, 260, [say], 40, [-20, 60]); });
  } });
  // inset: Henry's scared face inside the dark crate
  c.save(); c.translate(850, 460); c.beginPath(); c.arc(0, 0, 200, 0, TAU); c.fillStyle = '#3a2616'; c.fill(); c.clip(); const P = ddPose('cower', t, {}); P.E = ddE('fear'); P.hands = [[30, -330], [-30, -330]]; c.save(); c.translate(0, 0); ddChar(c, 0, 400, .9, P, DD_OUT.henry); c.restore(); c.restore();
  c.save(); c.translate(850, 460); ddInk(c, ddBlob(0, 0, 200, 200, 3, .01, 24), null, 12, 0); c.restore();
  const h = Math.max(0, 1 - Math.abs(t - te) / .3); if (h > 0) { c.save(); c.globalAlpha = h * .5; ddBurst(c, 540, 700, 360, '#e0584a'); c.restore(); }
}
function dd_cough(c, t, d, T) {
  const tc = T.at('cough,'), tw = T.at('wrong'), tj = T.at('journey'), u = ease(seg(t, 0, d)); ddPaper(c, t); c.save(); c.fillStyle = 'rgba(58,38,22,.9)'; c.fillRect(0, 0, W, H); c.restore();
  const sad = ease(seg(t, tj, tj + .6)), em = ddE('fear', sad > 0 ? 'sad' : 'strain', sad > 0 ? sad : ease(seg(t, tc - .1, tc + .2)));
  const P = ddPose('cower', t, {}); P.E = em; P.hands = [[16, -360 - sad * 30], [-16, -370 - sad * 30]]; P.bob = 0; P.lean = 0; P.nod = sad * 20; P.hx = Math.sin(t * 50) * 1.5 * seg(t, tc, tc + .3) * (1 - sad); P.look = Math.sin(t * 2) * .6;
  const sc = lerp(2.3, 2.7, u); ddChar(c, 540, 900 + 440 * sc + 140, sc, P, DD_OUT.henry);
  for (const [tq, tx] of [[tc, 'MMF!'], [T.at('one') || tc + .4, 'MMF!']]) { const q = t - tq; if (q > 0 && q < .5) { c.save(); c.globalAlpha = 1 - q * 2; for (let k = 0; k < 3; k++) ddInk(c, ddBlob(700 + k * 50, 1010 - q * 140 - k * 26, 36, 30, k, .1, 9), '#fffdf6', 6, 0); ddText(c, tx, 800, 920 - q * 140, 58, '#c0392b', .08); c.restore(); } }
  const sw = ease(seg(t, tw, tw + 1.4)); if (sw > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const x0 = lerp(1100, 100, sw), gg = c.createLinearGradient(x0, 0, x0 - 400, 900); gg.addColorStop(0, 'rgba(255,230,160,.5)'); gg.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = gg; c.beginPath(); c.moveTo(x0 - 30, 0); c.lineTo(x0 + 30, 0); c.lineTo(x0 - 380, 1300); c.lineTo(x0 - 560, 1300); c.fill(); c.restore(); }
  ddLabel(c, bxWin(t, tc - .1, tj - .2), 'ONE COUGH...', '#c0392b', 300, 74);
}
function dd_rise(c, t, d, T) {
  const tr = T.at('rose'), ts = T.at('smiled'), th = T.at('how'), u = ease(seg(t, tr - .2, tr + .9)), cam = bxCam(t, [[0, 640, 1250, 1.0], [tr + .7, 640, 1150, 1.2], [d, 640, 1190, 1.1]]);
  ddScene(c, cam, t, { mid: g => {
    const lid = ease(seg(t, tr - .5, tr - .1)); ddInk(g, ddPath([[-126 + 640, DD_G - 206, 1], [126 + 640, DD_G - 206, 1], [110 + 640, DD_G - 232, 1], [-110 + 640, DD_G - 232, 1]], true, 5, 1.5), '#5a3a1c', 8, 0);
    if (lid > 0) { g.save(); g.translate(766, DD_G - 206); g.rotate(-lid * 1.7); ddInk(g, ddPath([[-252, -12, 1], [0, -12, 1], [0, 12, 1], [-252, 12, 1]], true, 6, 1.5), '#e0b072', 9, 3); g.restore(); }
    for (const [x, out, face, e, ph] of [[250, 'smith', 1, 'awe', 2], [1030, 'friend', -1, 'surprise', 6], [380, 'mckim', 1, 'shock', 0], [900, 'still', -1, 'shock', 4]]) ddMan(g, x, DD_G + (ph % 4) * 6, 1.0, 'idle', t, ddE(e), out, face, { seed: ph });
    g.save(); g.beginPath(); g.rect(-3000, -3000, 9000, 3000 + DD_G - 2); g.clip(); const P = ddPose('cheer', t, {}); P.E = ddE('shock', t > ts ? 'joy' : 'relief', t > ts ? ease(seg(t, ts, ts + .3)) : ease(seg(t, tr, ts))); if (t < tr + .8) { P.hands = [[lerp(100, 125, u), lerp(-300, -465, u)], [lerp(-100, -125, u), lerp(-300, -465, u)]]; } ddChar(g, 640, DD_G + (1 - u) * 330, 1.0, P, DD_OUT.henry); g.restore();
    ddCrate(g, 640, DD_G, { label: false, seed: 4 });
    const ba = bxWin(t, th - .1, d, .25, .01); if (ba > 0) { g.save(); g.globalAlpha = ba; ddBubble(g, 640, DD_G - 600, 520, ['HOW DO YOU DO,', 'GENTLEMEN?'], 46, [-40, 70]); g.restore(); }
  } });
}
function dd_sing(c, t, d, T) {
  const tb = T.at('Box'), tf = T.at('freedom'), u = ease(seg(t, 0, d)), cam = nsCamO(600, lerp(1130, 1150, u), lerp(1.3, .9, u));
  ddScene(c, cam, t, { mid: g => {
    g.save(); g.translate(600, 560); g.rotate(t * .2); for (let k = 0; k < 16; k++) { g.rotate(TAU / 16); ddInk(g, smooth([[210, -20, 1], [520, 0, 1], [210, 20, 1]]), k % 2 ? '#ffe08a' : '#ffc94a', 6, 0); } g.restore(); ddInk(g, ddBlob(600, 560, 190, 190, 2, .02, 18), '#ffd24a', 10, 4);
    ddCrate(g, 450, DD_G + 40, { label: false, seed: 5, s: .7 });
    for (const [x, out, face, e, ph] of [[1070, 'friend', -1, 'happy', 6], [150, 'worker', 1, 'joy', 8], [930, 'mckim', -1, 'cry', 0], [300, 'smith', 1, 'cry', 4], [770, 'still', -1, 'joy', 2]]) ddMan(g, x, DD_G + (ph % 4) * 6, 1.0, 'idle', t, ddE(e), out, face, { seed: ph, ph: t * 5 });
    const P = ddPose('cheer', t, {}); P.hands = [[130, -440 + Math.sin(t * 6) * 18], [-130, -440 + Math.cos(t * 6) * 18]]; P.E = ddE('joy'); P.talk = .5 + .5 * Math.sin(t * 9); ddChar(g, 600, DD_G, 1.0, P, DD_OUT.henry);
    for (let i = 0; i < 8; i++) { const q = (t * .45 + i / 8) % 1, nx = 600 + Math.sin(i * 2.3 + t) * 240, ny = DD_G - 560 - q * 520; g.save(); g.globalAlpha = Math.sin(q * Math.PI); ddInk(g, ddBlob(nx, ny, 17, 12, i, .08, 8), '#c0392b', 6, 0); ddLine(g, [[nx + 15, ny], [nx + 15, ny - 46]], 8, DD_INK, i); ddLine(g, [[nx + 15, ny - 46], [nx + 38, ny - 32]], 8, DD_INK, i + 3); g.restore(); }
  } });
  ddLabel(c, bxWin(t, tb - .5, tf - .2, .3, .2), 'HENRY "BOX" BROWN', '#1a1a1e', 330, 64);
  const q = ease(seg(t, tf - .3, tf + .6)); if (q > 0) { c.save(); c.fillStyle = `rgba(246,240,224,${.85 * q})`; c.fillRect(0, 1330, W, 590); c.restore(); }
  const a = easeOut(seg(t, tf, tf + .5)); if (a > 0) { c.save(); c.globalAlpha = a; ddText(c, T.p.line1, 540, 1530, 80, DD_INK, -.02); ddText(c, T.p.line2, 540, 1650, 104, '#c0392b', .015); c.restore(); }
}
{
  const amb = (d, g = .08) => ['wash', 0, g, 0, d], hrt = (d, g = .1) => ['heart', 0, g, 0, d], S = (draw, cues) => ({ draw, cues });
  Object.assign(SHOT_LIBRARY, {
    dd_hook: S(dd_hook, (T, d) => [amb(d), ['shimmer', T.at('mailed'), .12], ['hit', T.at('freedom'), .1]]),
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
