// CINEMA FX: post layer over the finished frame. Ported in spirit from HyperFrames' catalog
// (light-leak, flash-through-white, chromatic-aberration, camera-shake/punch, film dust), written natively for Canvas2D.
'use strict';
const fxTmp = []; let FXC = null;
function fxSheet(i) { if (!fxTmp[i]) fxTmp[i] = new OffscreenCanvas(FXC.width, FXC.height); const s = fxTmp[i]; if (s.width !== FXC.width) { s.width = FXC.width; s.height = FXC.height; } return s; }
// red/cyan split copy of the current frame, strength in px
function fxChroma(c, px) {
  if (px < .5) return; const w = FXC.width, h = FXC.height, a = fxSheet(0), b = fxSheet(1), ga = a.getContext('2d'), gb = b.getContext('2d');
  ga.setTransform(1, 0, 0, 1, 0, 0); ga.globalCompositeOperation = 'copy'; ga.drawImage(FXC, 0, 0); ga.globalCompositeOperation = 'multiply'; ga.fillStyle = '#ff0000'; ga.fillRect(0, 0, w, h);
  gb.setTransform(1, 0, 0, 1, 0, 0); gb.globalCompositeOperation = 'copy'; gb.drawImage(FXC, 0, 0); gb.globalCompositeOperation = 'multiply'; gb.fillStyle = '#00ffff'; gb.fillRect(0, 0, w, h);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'screen'; c.globalAlpha = 1; c.fillStyle = 'rgba(0,0,0,.0)';
  // darken base so the screened channels do not double-expose
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#7a7a7a'; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .62; c.drawImage(a, px * SCALE, 0); c.drawImage(b, -px * SCALE, 0); c.restore();
}
function fxLeak(c, t, a, hue) {
  if (a <= .01) return; const sw = (t * .35) % 1; c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = a;
  const g = c.createLinearGradient(lerp(-600, W + 600, sw) - 500, 0, lerp(-600, W + 600, sw) + 500, H * .6); g.addColorStop(0, 'rgba(255,120,40,0)'); g.addColorStop(.35, hue || 'rgba(255,150,60,.55)'); g.addColorStop(.55, 'rgba(255,60,90,.35)'); g.addColorStop(1, 'rgba(255,60,90,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
function fxDust(c, t, a) {
  if (a <= .01) return; const q = Math.floor(t * 12); c.save(); c.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { const h = hash(q * 7.1 + i); c.globalAlpha = a * (.25 + .6 * hash(q + i * 3)); c.beginPath(); c.arc(hash(q * 3 + i) * W, hash(q * 5 + i * 2) * H, .8 + h * 2.2, 0, TAU); c.fill(); }
  if (hash(q * 1.7) > .86) { c.globalAlpha = a * .5; c.fillRect(hash(q * 2.3) * W, 0, 1.6, H); } c.restore();
}
function fxPost(c, t, shot, next, story) {
  FXC = c.canvas;
  const F = (story && story.fx) || {}; if (F.off) return; const local = t - shot.start;
  const cutIn = shot.index > 0 ? Math.max(0, 1 - local / .3) : 0, enter = shot.enter;
  // flash-through-white on impact cuts
  if (enter === 'flash' && local < .34) { c.save(); c.fillStyle = `rgba(255,248,235,${.95 * Math.pow(1 - local / .34, 2)})`; c.fillRect(0, 0, W, H); c.restore(); }
  if (next && next.enter === 'flash') { const u = seg(t, next.start - .08, next.start); if (u > 0) { c.save(); c.fillStyle = `rgba(255,248,235,${.55 * u})`; c.fillRect(0, 0, W, H); c.restore(); } }
  // chromatic split on every cut, on strikes, and a faint one on the tension beats
  let ab = cutIn * 9 * (F.aberr === undefined ? 1 : F.aberr); for (const [at, gain] of (shot.hits || [])) { const u = local - at; if (u >= 0 && u < .25) ab += gain * 26 * Math.exp(-u * 14) * (F.aberr === undefined ? 1 : F.aberr); }
  fxChroma(c, ab);
  // radial punch on strikes
  for (const [at, gain] of (shot.hits || [])) { const u = local - at; if (u >= 0 && u < .2) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .22 * gain * (1 - u / .2); const k = 1 + .05 * (u / .2); c.drawImage(FXC, (FXC.width - FXC.width * k) / 2, (FXC.height - FXC.height * k) / 2, FXC.width * k, FXC.height * k); c.restore(); } }
  c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  // warm leak sweeps in on each new shot, plus a slow ambient one
  fxLeak(c, t, (F.leak === undefined ? .22 : F.leak) * (.35 + .65 * cutIn) * (shot.leak === undefined ? 1 : shot.leak), F.leakHue);
  fxDust(c, t, F.dust === undefined ? .16 : F.dust);
}
