// ROUTE 9 — director (word-timed camera), inserts (coin, memories, counters, captions) and the frame renderer.
'use strict';
const A = 'Anton, Impact, sans-serif';
let LILY_HOOD = 1;
// ---------- camera director ----------
const CUTS = [7.7, 22.38, 23.4, 27.3, 30.15, 37.65, 47.95];
// wp: [t, rel, tx, ty, tz, yaw, r, h, f]
const SEQ = (() => {
  const w = tw, DURX = DUR;
  const s0 = [[0, 0, -2.5, 1.0, -2, 205, 22, 9, 1400], [w('woman', -0.1), 0, -3.6, 1.3, 0.8, 195, 5.2, 1.7, 1500], [w('raincoat'), 0, -3.6, 1.15, 0.8, 200, 3.4, 1.35, 1600], [w('boards'), 0, -3.0, 1.3, 0.2, 250, 8.5, 2.0, 1250], [4.3, 0, -2.4, 1.5, 2.5, 245, 11, 2.4, 1300], [w('rained', -0.3), 0, -3.6, 0.05, 5, 260, 5, 0.45, 1500], [w('weeks', -0.1), 0, -3.6, 7.5, 5, 250, 5.5, 0.5, 1500], [w('why'), 0, -1.7, 1.8, 60, 180, 24, 3.0, 1450], [7.7, 0, -1.7, 1.8, 100, 180, 30, 3.5, 1450]];
  const s1 = [[7.7, 1, 0.8, 1.45, 4.0, -35, 1.6, 1.75, 1500], [w('route', -0.2), 1, 0.5, 1.5, 5.0, -30, 1.0, 1.7, 1500], [w('nine.'), 1, 0, 2.9, 5.5, 15, 3.6, 3.0, 1500], [w('her'), 0, -3.9, 2.0, 0, -25, 6, 1.8, 1450], [w('bent'), 0, -4.3, 2.7, 0, -25, 4.2, 2.2, 1500], [w('nowhere.', -0.4), 0, -2, 1.0, 0, 20, 16, 8, 1400], [w('she#1', -0.1), 0, -3.4, 1.1, 0.4, 90, 2.6, 1.5, 1500],
    [w('drops'), 1, -0.75, 1.15, 4.55, 130, 1.1, 1.3, 1500], [w('change'), 1, -0.75, 1.15, 4.55, 130, 0.7, 1.4, 1700], [w('box,'), 1, -0.2, 1.1, 3.7, 60, 2.6, 1.4, 1500], [w('sits', -0.2), 1, 0.8, 1.0, 2.9, -30, 2.3, 1.45, 1500], [w('behind'), 1, 0.8, 1.05, 2.85, -30, 1.9, 1.4, 1500], [w('never'), 1, 0.8, 1.25, 2.85, -20, 1.15, 1.35, 1700], [w('never', 0.9), 1, 0.8, 1.25, 2.85, -20, 1.0, 1.35, 1700],
    [w('at#1', 0.2), 1, -0.3, 1.5, 0, -80, 10, 3.0, 1450], [w('she#2'), 0, -2.4, 1.1, 42.5, 220, 11, 1.9, 1100], [w('steps#1'), 0, -4.2, 1.1, 46, 225, 8, 1.7, 1250], [w('vanishes'), 0, -7.5, 1.0, 50.5, 235, 9, 1.9, 1400], [22.38, 0, -9, 1.0, 53, 240, 9.5, 2.0, 1400]];
  const s2 = [[22.38, 0, -2, 0, 0, 180, 14, 30, 1400], [23.4, 0, -2, 0, 0, 165, 14, 30, 1400]];
  const s3 = [[23.4, 1, 0.5, 2.5, 5.3, 190, 2.2, 1.9, 1500], [w('tries', 0.2), 1, 0.5, 2.62, 5.3, 190, 1.8, 1.9, 1500], [w('mirror.'), 1, 0.5, 2.64, 5.3, 192, 1.25, 1.95, 1650], [w('hood'), 1, 0.8, 1.3, 2.9, -25, 1.4, 1.45, 1500], [w('up.', 0.4), 1, 0.8, 1.28, 2.85, -25, 1.0, 1.4, 1700], [27.3, 1, 0.8, 1.28, 2.85, -25, 0.95, 1.4, 1700]];
  const s4 = [[27.3, 0, -2, 0, 0, 180, 14, 30, 1400], [30.15, 0, -2, 0, 0, 200, 14, 30, 1400]];
  const s5 = [[30.15, 1, -0.75, 1.3, 4.55, 130, 1.5, 1.7, 1500], [w('coins'), 1, -0.74, 1.24, 4.55, 125, 0.75, 1.55, 1650], [34.5, 1, -0.74, 1.24, 4.55, 125, 0.65, 1.5, 1700], [37.6, 1, 0.8, 1.55, 4.0, -25, 1.5, 1.75, 1500]];
  const s6 = [[37.65, 1, 0.8, 1.62, 4.0, -25, 1.5, 1.75, 1500], [w('coin.'), 1, 0.8, 1.62, 4.0, -25, 1.0, 1.7, 1700], [47.95, 1, 0.8, 1.62, 4.0, -25, 0.95, 1.7, 1700]];
  const s7 = [[47.95, 1, -0.3, 1.6, 3.0, -85, 7, 2.0, 1450], [w('over.'), 1, -0.3, 1.5, 3.2, -80, 6, 1.9, 1450], [w('his'), 1, 0.8, 1.12, 4.42, -20, 1.0, 1.55, 1600], [w('shake.', 0.3), 1, 0.8, 1.12, 4.42, -20, 0.85, 1.5, 1700], [w('does#1', -0.1), 1, 0.7, 1.5, 4.0, 215, 1.9, 1.75, 1450], [w('turn'), 1, 0.7, 1.5, 4.0, 215, 1.7, 1.75, 1500], [w('is#2'), 1, 0.5, 2.6, 5.3, 190, 1.7, 1.9, 1500], [w('lily?'), 1, 0.5, 2.64, 5.3, 192, 1.25, 1.95, 1650],
    [w('small#1', -0.1), 1, 0.8, 1.3, 2.85, -20, 1.5, 1.5, 1500], [w('answers.'), 1, 0.8, 1.3, 2.85, -20, 1.2, 1.5, 1700], [w('you'), 1, 0.8, 1.3, 2.85, -20, 1.0, 1.45, 1700], [w('dad', 0.3), 1, 0.8, 1.3, 2.85, -20, 0.85, 1.45, 1800], [w('had', -0.1), 1, 0.8, 1.3, 3.4, -33, 2.1, 1.75, 1500], [w('eleven'), 1, 0.8, 1.55, 4.0, -30, 1.4, 1.75, 1600], [w('eight#1', -0.2), 1, 0.8, 1.3, 2.85, -22, 1.25, 1.5, 1650], [w('first.'), 1, 0.8, 1.3, 2.85, -22, 1.1, 1.5, 1700],
    [w('sometimes'), 1, 0.8, 1.5, 3.4, -30, 3, 1.9, 1500], [w('distance'), 1, 0.8, 1.5, 3.4, 0, 5, 3.5, 1450], [w('people'), 1, 0.8, 1.5, 3.4, 40, 12, 6, 1400], [w('sentence'), 1, 0, 1.5, 3.4, 70, 20, 10, 1400], [DURX, 1, 0, 1.5, 3.4, 95, 26, 14, 1400]];
  const seqs = [s0, s1, s2, s3, s4, s5, s6, s7];
  seqs.forEach(q => { for (let i = 1; i < q.length; i++) if (q[i][0] <= q[i - 1][0]) q[i][0] = q[i - 1][0] + 0.05; });
  return seqs;
})();
function hermite(keys, t) {
  const n = keys.length; if (t <= keys[0][0]) return keys[0][1]; if (t >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0; while (keys[i + 1][0] < t) i++;
  const [t0, v0] = keys[i], [t1, v1] = keys[i + 1];
  const tan = k => (k === 0 || k === n - 1) ? 0 : 0.8 * (keys[k + 1][1] - keys[k - 1][1]) / (keys[k + 1][0] - keys[k - 1][0]);
  const h = t1 - t0, u = (t - t0) / h, m0 = tan(i) * h, m1 = tan(i + 1) * h;
  return (2 * u ** 3 - 3 * u ** 2 + 1) * v0 + (u ** 3 - 2 * u ** 2 + u) * m0 + (-2 * u ** 3 + 3 * u ** 2) * v1 + (u ** 3 - u ** 2) * m1;
}
function directCamera(t) {
  let q = SEQ[0]; for (let i = 0; i < SEQ.length; i++) if (t >= SEQ[i][0][0] - 1e-6) q = SEQ[i];
  const get = c => hermite(q.map(w => [w[0], w[c]]), t);
  const rel = clamp(get(1), 0, 1), tx = get(2) + rel * ST.bx, ty = get(3), tz = get(4) + rel * ST.bz;
  const shake = (t > 47.95 && t < 50.4) ? 0.02 : 0.006;
  setCamFrom(tx, ty, tz, get(5), get(6), get(7), get(8), shake, t);
}

// ---------- inserts ----------
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}
function drawCoin(cx, cy, R, rot, nick) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  const g = ctx.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.1, 0, 0, R); g.addColorStop(0, '#f1f1ea'); g.addColorStop(0.55, '#b9bcc2'); g.addColorStop(1, '#7c818c');
  ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = R * 0.03; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = R * 0.05; ctx.strokeStyle = 'rgba(70,74,84,0.8)'; ctx.beginPath(); ctx.arc(0, 0, R * 0.9, 0, 7); ctx.stroke();
  for (let i = 0; i < 40; i++) { const a = i / 40 * 6.2832; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 0.96, Math.sin(a) * R * 0.96); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R); ctx.lineWidth = R * 0.012; ctx.strokeStyle = 'rgba(40,44,54,0.7)'; ctx.stroke(); }
  ctx.fillStyle = '#4c515c'; ctx.font = `${R * 0.42}px ${A}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1998', 0, R * 0.05);
  ctx.font = `${R * 0.15}px ${A}`; ctx.fillText('QUARTER DOLLAR', 0, R * 0.56); ctx.fillText('★  ★  ★', 0, -R * 0.55);
  if (nick) { ctx.save(); ctx.rotate(-0.7); ctx.fillStyle = '#2a2d36'; ctx.beginPath(); ctx.arc(R * 0.99, 0, R * 0.045, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function drawCoinInsert(t) {
  const a0 = tw('quarter') - 0.15, a1 = tw('knows') - 0.2; if (t < a0 || t > a1) return;
  const fi = sstep(a0, a0 + 0.3, t), fo = 1 - sstep(a1 - 0.25, a1, t);
  ctx.save(); ctx.globalAlpha = fi * fo; ctx.fillStyle = 'rgba(4,6,14,0.72)'; ctx.fillRect(0, 0, W, H);
  const tS = tw('same') - 0.1;
  if (t < tS) {
    const u = (t - a0) / (tS - a0), rot = -0.25 + 0.5 * u, R = 330 + 40 * u;
    const g = ctx.createRadialGradient(W / 2, 900, 50, W / 2, 900, 700); g.addColorStop(0, 'rgba(255,225,160,0.35)'); g.addColorStop(1, 'rgba(255,225,160,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1200);
    drawCoin(W / 2, 900, R, rot, true);
    const n = tw('nineteen') - 0.1; if (t > n) inkText('1998', W / 2, 1380, 190, '#ffe9a8', '#05060f', 'center', sstep(n, n + 0.3, t));
  } else {
    const u = (t - tS) / (a1 - tS);
    for (let i = 0; i < 3; i++) { const k = sstep(i * 0.18, i * 0.18 + 0.25, u); const x = W / 2 + (i - 1) * 300, y = 880 + Math.abs(i - 1) * 40 + (1 - k) * 200; ctx.save(); ctx.globalAlpha *= k; drawCoin(x, y, 150, (i - 1) * 0.3, true); ctx.restore();
      ctx.save(); ctx.globalAlpha *= k * sstep(0.45, 0.65, u); ctx.strokeStyle = '#ff5a4a'; ctx.lineWidth = 7; const ang = (i - 1) * 0.3 - 0.7; ctx.beginPath(); ctx.arc(x + Math.cos(ang) * 148, y + Math.sin(ang) * 148, 30, 0, 7); ctx.stroke(); ctx.restore(); }
    inkText('SAME COIN', W / 2, 1230, 110, '#fff', '#05060f', 'center', sstep(0.6, 0.8, u));
  }
  ctx.restore();
}

// memory vignettes ------------------------------------------------
const hand = (x, y, ang, s, skin, sleeve, pinch) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.fillStyle = rgb(sleeve); ctx.beginPath(); ctx.roundRect(-70, -420, 140, 360, 40); ctx.fill(); ctx.stroke(); ctx.fillStyle = rgb(skin); ctx.beginPath(); ctx.ellipse(0, 10, 88, 100, 0, 0, 7); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { const fx = -54 + i * 36, fl = 110 - Math.abs(i - 1.5) * 12; ctx.beginPath(); ctx.roundRect(fx - 17, 40, 34, fl + (pinch ? 0 : 20), 17); ctx.fill(); ctx.stroke(); } ctx.restore(); };
function vigBG(c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function drawVig(i, t, a0, a1) {
  const u = clamp((t - a0) / (a1 - a0), 0, 1), sk = Math.sin(t * 60) * 0;
  ctx.save();
  if (i === 0) { // school bus, big hand gives the coin to a small hand
    vigBG('#f6c978', '#c97a4a');
    ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.arc(820, 380, 150, 0, 7); ctx.fill();
    ctx.fillStyle = '#6c4a38'; ctx.fillRect(0, 1210, W, 710);
    ctx.fillStyle = '#f2b820'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(60, 640, 960, 520, 50); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c98f10'; ctx.fillRect(60, 960, 960, 36);
    for (let k = 0; k < 6; k++) { ctx.fillStyle = '#2a3446'; ctx.beginPath(); ctx.roundRect(110 + k * 150, 700, 120, 150, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#12161f'; ctx.beginPath(); ctx.arc(170 + k * 150, 770, 34, 0, 7); ctx.fill(); }
    inkText('SCHOOL BUS', 700, 1040, 82, '#1a1a1a', 'rgba(0,0,0,0)');
    ctx.fillStyle = '#14161c'; for (const wx of [250, 800]) { ctx.beginPath(); ctx.arc(wx, 1160, 90, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8b8f99'; ctx.beginPath(); ctx.arc(wx, 1160, 38, 0, 7); ctx.fill(); ctx.fillStyle = '#14161c'; }
    const lk = tw('luck.'), tc = clamp((t - (lk - 0.9)) / 0.9, 0, 1), ee = tc * tc * (3 - 2 * tc);
    const bigY = lerp(1000, 1180, ee), smallY = 1480 - 40 * ee;
    hand(300, bigY - 140, -0.28, 1.5, [168, 114, 82], [44, 66, 108], true);
    hand(740, smallY + 20, 0.28 + Math.PI, 1.2, [196, 140, 104], [244, 196, 40], false);
    const cxp = lerp(430, 700, ee), cyp = lerp(1090, 1250, ee) - Math.sin(ee * Math.PI) * 30; drawCoin(cxp, cyp, 46, 0.2 + ee * 2, false);
    if (t > lk) { const k = (t - lk); ctx.globalCompositeOperation = 'lighter'; for (let s = 0; s < 10; s++) { const an = s / 10 * 6.2832, d = 90 + k * 340; ctx.strokeStyle = `rgba(255,236,170,${clamp(1 - k * 1.6, 0, 1)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(700 + Math.cos(an) * d * 0.5, 1250 + Math.sin(an) * d * 0.5); ctx.lineTo(700 + Math.cos(an) * d, 1250 + Math.sin(an) * d); ctx.stroke(); } ctx.globalCompositeOperation = 'source-over'; }
  } else if (i === 1) { // shouting
    vigBG('#3a1c1c', '#140a10'); ctx.translate(Math.sin(t * 70) * 6, Math.cos(t * 83) * 5);
    ctx.fillStyle = '#ffb45a'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(120, 320, 840, 1200, 30); ctx.fill(); ctx.stroke();
    const sg = ctx.createRadialGradient(540, 920, 40, 540, 920, 560); sg.addColorStop(0, 'rgba(255,240,190,0.9)'); sg.addColorStop(1, 'rgba(255,170,70,0)'); ctx.fillStyle = sg; ctx.fillRect(120, 320, 840, 1200);
    const fig = (x, big, flip) => { ctx.save(); ctx.translate(x, 1500); ctx.scale(flip, 1); ctx.fillStyle = '#1a0f14'; ctx.strokeStyle = INK; ctx.lineWidth = 8; const s = big ? 1.15 : 0.85; ctx.beginPath(); ctx.moveTo(-170 * s, 0); ctx.lineTo(-120 * s, -620 * s); ctx.quadraticCurveTo(0, -700 * s, 120 * s, -620 * s); ctx.lineTo(170 * s, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -760 * s, 105 * s, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffd89a'; ctx.beginPath(); ctx.ellipse(30 * s, -740 * s, 34 * s, 28 * s + 10 * Math.abs(Math.sin(t * 20)), 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#1a0f14'; ctx.lineWidth = 34 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(110 * s, -560 * s); ctx.lineTo(300 * s, -760 * s - 40 * Math.sin(t * 25)); ctx.stroke(); ctx.restore(); };
    fig(380, true, 1); fig(700, false, -1);
    ctx.fillStyle = '#fff4d0'; ctx.strokeStyle = INK; ctx.lineWidth = 8; for (const [bx, by, r, rot] of [[250, 520, 80, 0.3], [830, 560, 70, -0.4], [540, 430, 60, 0.1]]) { ctx.save(); ctx.translate(bx, by); ctx.rotate(rot + Math.sin(t * 30) * 0.06); ctx.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.2832, rr = k % 2 ? r * 0.55 : r * 1.25; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  } else if (i === 2) { // slammed door
    const hit = tw('door.') - 0.25, ang = u < 0 ? 0 : clamp((t - (hit - 0.45)) / 0.45, 0, 1);
    vigBG('#2a1a22', '#0c070c'); const shake = t > hit ? Math.max(0, 1 - (t - hit) * 4) * 22 : 0; ctx.translate(Math.sin(t * 90) * shake, Math.cos(t * 77) * shake);
    ctx.fillStyle = '#f0c870'; ctx.fillRect(250, 360, 580, 1240);
    const dw = 580 * Math.max(0.12, Math.cos((1 - ang * ang) * 1.25)); ctx.fillStyle = '#6b3f2a'; ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(250, 340); ctx.lineTo(250 + dw, 340 + (1 - ang) * 40); ctx.lineTo(250 + dw, 1620 - (1 - ang) * 40); ctx.lineTo(250, 1620); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 7; ctx.strokeRect(250 + dw * 0.12, 470, dw * 0.76, 400); ctx.strokeRect(250 + dw * 0.12, 960, dw * 0.76, 520);
    ctx.fillStyle = '#d9b44a'; ctx.beginPath(); ctx.arc(250 + dw * 0.86, 1000, 24, 0, 7); ctx.fill(); ctx.stroke();
    if (t > hit) { const k = t - hit; ctx.fillStyle = `rgba(255,255,255,${clamp(0.9 - k * 5, 0, 1)})`; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = `rgba(255,236,190,${clamp(1 - k * 2.2, 0, 1)})`; ctx.lineWidth = 10; for (let s = 0; s < 16; s++) { const an = s / 16 * 6.2832, d = 150 + k * 700; ctx.beginPath(); ctx.moveTo(840 + Math.cos(an) * d * 0.45, 980 + Math.sin(an) * d * 0.45); ctx.lineTo(840 + Math.cos(an) * d, 980 + Math.sin(an) * d); ctx.stroke(); } }
  } else { // phone, unanswered
    vigBG('#1a2236', '#080b14'); ctx.fillStyle = '#5a3c2a'; ctx.fillRect(0, 1260, W, 660);
    ctx.fillStyle = '#d8d0c0'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(720, 1160, 190, 170, 20); ctx.fill(); ctx.stroke();
    const buzz = Math.sin(t * 55) * 5 * (u < 0.8 ? 1 : 0); ctx.save(); ctx.translate(buzz, 0);
    ctx.fillStyle = '#10131b'; ctx.beginPath(); ctx.roundRect(300, 560, 480, 820, 60); ctx.fill(); ctx.stroke();
    const on = u < 0.82 ? 1 : 0.15; const sg = ctx.createLinearGradient(0, 600, 0, 1340); sg.addColorStop(0, `rgba(60,110,190,${on})`); sg.addColorStop(1, `rgba(20,40,90,${on})`); ctx.fillStyle = sg; ctx.beginPath(); ctx.roundRect(325, 590, 430, 760, 40); ctx.fill();
    ctx.fillStyle = `rgba(255,255,255,${on})`; ctx.beginPath(); ctx.arc(540, 800, 90, 0, 7); ctx.fill(); ctx.fillStyle = `rgba(40,70,130,${on})`; ctx.beginPath(); ctx.arc(540, 780, 34, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(540, 870, 62, 40, 0, Math.PI, 0); ctx.fill();
    inkText('LILY', 540, 1000, 96, `rgba(255,255,255,${on})`, `rgba(5,6,15,${on})`); inkText(u < 0.82 ? 'CALLING...' : 'MISSED CALL', 540, 1100, 46, u < 0.82 ? '#9fd2ff' : '#ff8a80', 'rgba(5,6,15,0.8)');
    ctx.fillStyle = `rgba(230,60,60,${on})`; ctx.beginPath(); ctx.arc(540, 1230, 54, 0, 7); ctx.fill(); ctx.restore();
    if (u < 0.82) for (let k = 0; k < 3; k++) { const rr = 460 + ((t * 1.4 + k / 3) % 1) * 380; ctx.strokeStyle = `rgba(150,200,255,${0.5 * (1 - ((t * 1.4 + k / 3) % 1))})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 970, rr, 0, 7); ctx.stroke(); }
  }
  ctx.restore();
}
const VIGS = () => [[tw('years') - 0.12, tw('then#1') - 0.05], [tw('then#1') - 0.05, tw('slammed') - 0.1], [tw('slammed') - 0.1, tw('daughter') - 0.1], [tw('daughter') - 0.1, tw('marcus#2') - 0.08]];
function drawVignettes(t) {
  const v = VIGS(); for (let i = 0; i < 4; i++) { const [a, b] = v[i]; if (t < a - 0.01 || t > b + 0.01) continue;
    const fi = i === 0 ? sstep(a, a + 0.35, t) : 1, fo = i === 3 ? 1 - sstep(b - 0.25, b, t) : 1;
    ctx.save(); ctx.globalAlpha = fi * fo; drawVig(i, t, a, b);
    // memory grade: warm film frame
    ctx.fillStyle = 'rgba(255,200,120,0.08)'; ctx.fillRect(0, 0, W, H); const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,4,2,0.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
// counters, captions and the end card ---------------------------
function drawCounters(t) {
  if (t >= 22.4 && t < 23.4) { const n = 1 + Math.floor(((t - 22.4) / 1.0) * 9); inkText('RIDE  ' + String(n).padStart(3, '0'), W / 2, 260, 120, '#ffe9a8'); }
  const a = tw('eight'), b = tw('hundred') - 0.3;
  if (t >= a - 0.1 && t < b) inkText('8 MONTHS', W / 2, 260, 150, '#ffe9a8', '#05060f', 'center', sstep(a - 0.1, a + 0.2, t) * (1 - sstep(b - 0.3, b, t)));
  const c0 = tw('two#1', -0.05), c1 = tw('rides.') + 0.5;
  if (t >= c0 && t < c1 + 0.3) { const u = clamp((t - c0) / (c1 - c0), 0, 1), n = Math.max(1, Math.round(240 * (u * u * (3 - 2 * u)))); inkText(String(n), W / 2, 250, 260, '#ffe9a8', '#05060f', 'center', sstep(c0, c0 + 0.2, t) * (1 - sstep(c1, c1 + 0.3, t))); inkText('RIDES', W / 2, 400, 90, '#fff', '#05060f', 'center', sstep(c0 + 0.3, c0 + 0.6, t) * (1 - sstep(c1, c1 + 0.3, t))); }
  const e0 = tw('eleven') - 0.1, e1 = tw('hoping') + 0.0;
  if (t >= e0 && t < e1 + 0.4) inkText('11 YEARS', W / 2, 260, 150, '#ffe9a8', '#05060f', 'center', sstep(e0, e0 + 0.25, t) * (1 - sstep(e1, e1 + 0.4, t)));
  const f0 = tw('eight#1') - 0.1, f1 = tw('hoping#1');
  if (t >= f0 && t < f1 + 0.4) inkText('8 MONTHS', W / 2, 260, 150, '#ffe9a8', '#05060f', 'center', sstep(f0, f0 + 0.25, t) * (1 - sstep(f1, f1 + 0.4, t)));
  const g0 = tw('sentence') - 0.3;
  if (t >= g0) { const fo = 1 - sstep(DUR - 0.9, DUR - 0.2, t); inkText('ONE SENTENCE.', W / 2, 880, 138, '#fff', '#05060f', 'center', sstep(g0, g0 + 0.4, t) * fo); const h0 = tw('nobody') - 0.1; inkText('NOBODY WANTS', W / 2, 1040, 96, '#ffe9a8', '#05060f', 'center', sstep(h0, h0 + 0.4, t) * fo); inkText('TO SAY FIRST.', W / 2, 1150, 96, '#ffe9a8', '#05060f', 'center', sstep(h0 + 0.2, h0 + 0.6, t) * fo); }
}
const CHUNKS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(i); const raw = (window.TIMING.beats.flatMap(b => b.words)[i].w); if (cur.length >= 4 || /[.,?!]$/.test(raw) || (cur.length >= 3 && i + 1 < WORDS.length && WORDS[i + 1].s - w.e > 0.25)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const RAW = window.TIMING ? window.TIMING.beats.flatMap(b => b.words.map(w => w.w)) : [];
function drawCaption(t) {
  if (t > 39.0 && t < 47.9) return;
  let ch = null; for (let i = 0; i < CHUNKS.length; i++) { const c = CHUNKS[i], s0 = WORDS[c[0]].s, nx = CHUNKS[i + 1] ? WORDS[CHUNKS[i + 1][0]].s : s0 + 2; if (t >= s0 - 0.04 && t < Math.min(nx, WORDS[c[c.length - 1]].e + 0.35)) { ch = c; break; } }
  if (!ch) return; const words = ch.map(i => RAW[i].replace(/[.,]$/, '')); ctx.save(); ctx.font = `92px ${A}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const gap = 28; let wd = words.map(x => ctx.measureText(x.toUpperCase()).width), tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); if (tot > 960) { const f = 960 / tot; ctx.font = `${92 * f}px ${A}`; wd = words.map(x => ctx.measureText(x.toUpperCase()).width); tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); } let x = W / 2 - tot / 2; const y = 1560;
  ch.forEach((wi, k) => { const act = t >= WORDS[wi].s - 0.03; ctx.textAlign = 'left'; ctx.lineWidth = 12; ctx.strokeStyle = '#05060f'; ctx.strokeText(words[k].toUpperCase(), x, y); ctx.fillStyle = act ? '#ffd84a' : '#fff'; ctx.fillText(words[k].toUpperCase(), x, y); x += wd[k] + gap; });
  ctx.restore();
}
function drawMirrorReflection(s) {
  if (!s || s.length < 3) return; const xs = s.map(p => p[0]), ys = s.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0, h = y1 - y0; if (w < 14) return;
  ctx.save(); ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]); s.forEach(p => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#2a4256'); g.addColorStop(1, '#101c28'); ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  ctx.fillStyle = '#35607a'; ctx.fillRect(x0 + w * 0.05, y0 + h * 0.15, w * 0.9, h * 0.85); // seat back reflected
  if (LILY_HOOD > 0.3) { const cx = x0 + w * 0.5, ln = Math.max(1.5, w * 0.008); ctx.fillStyle = '#f4c428'; ctx.strokeStyle = INK; ctx.lineWidth = ln;
    ctx.beginPath(); ctx.moveTo(cx - w * 0.3, y1 + 2); ctx.quadraticCurveTo(cx - w * 0.26, y0 + h * 0.72, cx - w * 0.1, y0 + h * 0.68); ctx.lineTo(cx + w * 0.1, y0 + h * 0.68); ctx.quadraticCurveTo(cx + w * 0.26, y0 + h * 0.72, cx + w * 0.3, y1 + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, y0 + h * 0.42, w * 0.11, h * 0.3, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1a1424'; ctx.beginPath(); ctx.ellipse(cx, y0 + h * 0.46, w * 0.065, h * 0.18, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,245,200,0.7)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(cx + sd * w * 0.025, y0 + h * 0.43, Math.max(1, w * 0.007), 0, 7); ctx.fill(); } }
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = w * 0.03; ctx.beginPath(); ctx.moveTo(x0 + w * 0.1, y1); ctx.lineTo(x0 + w * 0.5, y0); ctx.stroke(); ctx.restore();
}

// ---------- scene assembly ----------
function renderScene(t) {
  const bs = busState(t); ST.t = t; ST.bz = bs.z; ST.brake = bs.brake;
  ST.flick = 1 + (hsh(Math.floor(t * 12)) > 0.96 ? -0.25 : 0) + 0.03 * Math.sin(t * 9);
  const inTL = TL.find(([a, b]) => t >= a && t < b);
  ST.moon = inTL ? ((t - inTL[0]) * 1.0 + 0.1) % 1 : 0.5;
  ST.headlights = 1; ST.interiorOn = 1; ST.mirrorQuad = null;
  directCamera(t);
  const hy = drawSky(t); drawGround(t, hy);
  const items = []; drawScenery(t, items); drawStopSign(items); drawDepot(items);
  const L = lilyState(t); LILY_HOOD = L.hood;
  const lilyInside = insideBus(L.pos) && L.pos[1] > 0.3;
  const mt = t, mp = bpt(...DRIVER);
  const hyaw = (() => { let h = 0; h += -0.55 * sstep(tw('steps'), tw('steps') + 0.4, mt) * (1 - sstep(tw('drops'), tw('drops') + 0.5, mt)); h += -0.3 * sstep(23.6, 24.1, mt) * (1 - sstep(26.6, 27.2, mt)); return h; })();
  const knows = sstep(tw('knows') + 0.1, tw('knows') + 0.4, mt), daughter = sstep(tw('daughter'), tw('daughter') + 0.6, mt), shakeW = sstep(tw('hands') - 0.1, tw('hands') + 0.25, mt) * (1 - sstep(tw('is#2') - 0.3, tw('is#2'), mt));
  const lookDown = sstep(30.4, 30.8, mt) * (1 - sstep(33.0, 33.4, mt));
  const marcus = { kind: 'marcus', pos: mp, phi: 0, k: 1.12, sit: 1, hands: 'wheel', hy: hyaw, tilt: 0.18 * lookDown + (-0.04) * daughter, t, vis: 1, light: 1, shake: shakeW, m: 0, ph: 0,
    expr: { wide: knows * (1 - daughter), sad: daughter * 0.8, tear: sstep(tw('shake.') + 0.2, tw('shake.') + 0.9, mt) * 0.9, look: [0, -0.03 * lookDown], closed: 0 } };
  const lilyExpr = { sad: sstep(tw('dad'), tw('dad') + 0.3, t) * (1 - sstep(tw('sometimes'), tw('sometimes') + 0.5, t)) * 0.8, tear: sstep(tw('dad') + 0.2, tw('dad') + 0.8, t) * 0.9, smile: sstep(tw('sometimes'), tw('sometimes') + 0.8, t) * 0.7, look: [0, 0] };
  const lily = { kind: 'lily', pos: L.pos, phi: L.phi, k: 0.94, sit: L.sit, hands: 'free', m: L.m, ph: L.ph, hood: L.hood, vis: L.vis, t, light: lilyInside ? 1 : 0.4, drop: L.drop || 0, expr: lilyExpr, hy: 0 };
  if (!lilyInside && L.vis > 0) items.push({ d: distTo(L.pos) - 0.3, f: () => drawPuppet(lily) });
  const dBus = distTo([ST.bx, 1.6, ST.bz]) - 2.5;
  items.push({ d: dBus, f: () => {
    drawBusInner();
    const inner = []; busInterior(inner);
    inner.push({ d: distTo(mp) - 0.5, f: () => drawPuppet(marcus) });
    if (lilyInside && L.vis > 0) inner.push({ d: distTo(L.pos) - 0.5, f: () => drawPuppet(lily) });
    // coin clink flash at the fare box
    const tc = tw('change'); if (t > tc - 0.05 && t < tc + 0.5) { const k = 1 - (t - tc) / 0.5; inner.push({ d: 0, f: () => { drawGlow(bpt(-0.75, 1.25, 4.55), 0.6 + 0.4 * k, [255, 225, 140], 0.9 * k); } }); }
    inner.sort((a, b) => b.d - a.d); inner.forEach(it => it.f());
    drawBusOuter();
  } });
  items.sort((a, b) => b.d - a.d); items.forEach(it => it.f());
  if (ST.mirrorQuad) { /* reflection drawn by mirror item */ }
  // dust kicked up when the bus brakes / light motes
  ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const x = CAM.tx + (hsh(i) - 0.5) * 16, y = ((hsh(i + 9) * 6 + t * 0.12 * (0.4 + hsh(i + 3))) % 6), z = CAM.tz + (hsh(i + 5) - 0.5) * 16, sp = proj([x, y, z]); if (!sp) continue; ctx.fillStyle = `rgba(190,210,255,${0.12 + 0.1 * Math.sin(t * 2 + i)})`; ctx.beginPath(); ctx.arc(sp[0], sp[1], clamp(0.03 * CAM.F / sp[2], 0.7, 4), 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over';
}
// patch the mirror item to draw its reflection
const _fillPoly = fillPoly; window.fillPoly = function (pts, col, ink, lw) { const s = _fillPoly(pts, col, ink, lw); if (col === '#1b2c3c' && s) drawMirrorReflection(s); return s; };

const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{ const g = grain.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hsh(i) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
function post(t, fr) {
  ctx.save(); ctx.globalAlpha = 0.055; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.72); vg.addColorStop(0, 'rgba(2,4,14,0)'); vg.addColorStop(1, 'rgba(2,4,14,0.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(20,40,90,0.06)'; ctx.fillRect(0, 0, W, H);
  let dip = 0; for (const c of CUTS) dip = Math.max(dip, 1 - Math.min(1, Math.abs(t - c) / 0.12)); if (t > 48.0) dip = Math.max(dip, 0);
  const fade = Math.min(sstep(0, 0.7, t), 1 - sstep(DUR - 0.8, DUR, t)); ctx.fillStyle = `rgba(2,3,10,${Math.max(1 - fade, dip)})`; ctx.fillRect(0, 0, W, H);
}
window.renderFrame = fr => { const t = fr / 30; ctx.clearRect(0, 0, W, H); renderScene(t); drawCoinInsert(t); drawVignettes(t); drawCounters(t); post(t, fr); drawCaption(t); };
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
