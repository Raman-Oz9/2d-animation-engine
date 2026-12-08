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

// --- ported from HyperFrames: lens-flare, godrays, rack-focus, dolly-zoom, breathing vignette ---
function fxFlare(c, x, y, a) { // anamorphic streak + ghosts along the line through frame centre
  if (a <= .01) return; c.save(); c.globalCompositeOperation = 'screen';
  let g = c.createRadialGradient(x, y, 0, x, y, 260); g.addColorStop(0, `rgba(255,240,210,${.8 * a})`); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(x - 260, y - 260, 520, 520);
  g = c.createLinearGradient(x - 700, y, x + 700, y); g.addColorStop(0, 'rgba(120,170,255,0)'); g.addColorStop(.5, `rgba(190,215,255,${.55 * a})`); g.addColorStop(1, 'rgba(120,170,255,0)'); c.fillStyle = g; c.fillRect(x - 700, y - 5, 1400, 10);
  const cx = W / 2, cy = H / 2; for (let i = 1; i <= 4; i++) { const k = 1 - i * .45, gx = cx + (x - cx) * k, gy = cy + (y - cy) * k, r = 26 + i * 18; const gg = c.createRadialGradient(gx, gy, 0, gx, gy, r); gg.addColorStop(0, `rgba(${i % 2 ? '255,170,90' : '120,200,255'},${.28 * a})`); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(gx - r, gy - r, r * 2, r * 2); }
  c.restore();
}
function fxRays(c, t, x, y, a, hue) { // slow rotating god-ray fan from a light source
  if (a <= .01) return; c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 9; i++) { const ang = Math.PI / 2 + (i - 4) * .17 + Math.sin(t * .35 + i * 1.7) * .05, wd = .04 + .03 * hash(i * 3.3), L = 2600; c.globalAlpha = a * (.5 + .5 * Math.sin(t * .8 + i * 2.1)) * .5; const g = c.createLinearGradient(x, y, x + Math.cos(ang) * L, y + Math.sin(ang) * L); g.addColorStop(0, hue || 'rgba(255,225,170,.5)'); g.addColorStop(1, 'rgba(255,225,170,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(ang - wd) * L, y + Math.sin(ang - wd) * L); c.lineTo(x + Math.cos(ang + wd) * L, y + Math.sin(ang + wd) * L); c.closePath(); c.fill(); } c.restore();
}
function fxRack(c, a, cx, cy, rad) { // rack-focus: blur everything outside a soft focus circle
  if (a <= .02) return; const w = FXC.width, h = FXC.height, s = fxSheet(2), m = fxSheet(3), gs = s.getContext('2d'), gm = m.getContext('2d');
  gs.setTransform(1, 0, 0, 1, 0, 0); gs.globalCompositeOperation = 'copy'; gs.filter = `blur(${Math.round(12 * a * SCALE)}px)`; gs.drawImage(FXC, 0, 0); gs.filter = 'none';
  gm.setTransform(SCALE, 0, 0, SCALE, 0, 0); gm.globalCompositeOperation = 'copy'; gm.clearRect(0, 0, W, H); const g = gm.createRadialGradient(cx, cy, rad * .55, cx, cy, rad * 1.25); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); gm.fillStyle = g; gm.fillRect(0, 0, W, H);
  gs.globalCompositeOperation = 'destination-in'; gs.setTransform(1, 0, 0, 1, 0, 0); gs.drawImage(m, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = Math.min(1, a); c.drawImage(s, 0, 0); c.restore();
}
function fxDolly(c, a) { // dolly-zoom feel: centre pushes in while the edges stretch outward
  if (Math.abs(a) < .003) return; const w = FXC.width, h = FXC.height, s = fxSheet(2), gs = s.getContext('2d'); gs.setTransform(1, 0, 0, 1, 0, 0); gs.globalCompositeOperation = 'copy'; gs.drawImage(FXC, 0, 0);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .3; const k = 1 + a, sw = w * k, sh = h * k; c.drawImage(s, (w - sw) / 2, (h - sh) / 2, sw, sh); c.restore();
}
function fxVig(c, a) { c.save(); const g = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
// kinetic title slam: word drops in scaled up, lands with a bounce + shake; u = seconds since trigger
function fxSlam(c, text, x, y, u, size, col) {
  if (u < 0 || u > 2.4) return; const k = u < .12 ? lerp(2.6, 1, u / .12) : 1 + .06 * Math.exp(-(u - .12) * 9) * Math.cos((u - .12) * 30), al = Math.min(1, u / .06) * (u > 2 ? 1 - (u - 2) / .4 : 1), sh = u < .3 ? (1 - u / .3) * 8 : 0;
  c.save(); c.translate(x + (hash(u * 90) - .5) * sh, y + (hash(u * 70) - .5) * sh); c.scale(k, k); c.globalAlpha = al; c.font = `900 ${size}px Impact, 'Arial Black', sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = size * .12; c.strokeStyle = '#000'; c.lineJoin = 'round'; c.strokeText(text, 0, 0); c.fillStyle = col || '#fff'; c.fillText(text, 0, 0); c.restore();
}
function fxPost(c, t, shot, next, story) {
  FXC = c.canvas;
  const F = (story && story.fx) || {}; if (F.off) return; const local = t - shot.start;
  const cutIn = shot.index > 0 ? Math.max(0, 1 - local / .3) : 0, enter = shot.enter;
  // flash-through-white on impact cuts
  if (enter === 'flash' && local < .34) { c.save(); c.fillStyle = `rgba(255,248,235,${.95 * Math.pow(1 - local / .34, 2)})`; c.fillRect(0, 0, W, H); c.restore(); }
  if (next && next.enter === 'flash') { const u = seg(t, next.start - .08, next.start); if (u > 0) { c.save(); c.fillStyle = `rgba(255,248,235,${.55 * u})`; c.fillRect(0, 0, W, H); c.restore(); } }
  // per-shot / story cinematic extras: shot.fx or story.fx.{rack,dolly,flare,rays,vig}
  const X = Object.assign({}, F, (shot.p && shot.p.fxo) || {}); const sd = Math.max(.01, (shot.end - shot.start));
  if (X.rack) { const r = X.rack, u = seg(local, r.at || 0, (r.at || 0) + (r.dur || .8)); fxRack(c, (r.out ? 1 - u : u) * (r.k || 1), r.x || W / 2, r.y || H / 2, r.r || 520); }
  if (X.dolly) fxDolly(c, X.dolly * Math.sin(Math.PI * local / sd));
  if (X.rays) fxRays(c, t, X.rays.x || W * .8, X.rays.y || -80, X.rays.a || .35, X.rays.hue);
  if (X.flare) { const f = X.flare, p = f.sweep ? lerp(f.x0 || -200, f.x1 || W + 200, local / sd) : (f.x || W * .75); fxFlare(c, p, f.y || H * .22, (f.a || .6) * Math.sin(Math.PI * local / sd)); }
  if (X.vig) fxVig(c, X.vig * (.85 + .15 * Math.sin(t * 1.3)));
  // chromatic split on every cut, on strikes, and a faint one on the tension beats
  let ab = cutIn * 9 * (F.aberr === undefined ? 1 : F.aberr); for (const [at, gain] of (shot.hits || [])) { const u = local - at; if (u >= 0 && u < .25) ab += gain * 26 * Math.exp(-u * 14) * (F.aberr === undefined ? 1 : F.aberr); }
  fxChroma(c, ab);
  // radial punch on strikes
  for (const [at, gain] of (shot.hits || [])) { const u = local - at; if (u >= 0 && u < .2) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .22 * gain * (1 - u / .2); const k = 1 + .05 * (u / .2); c.drawImage(FXC, (FXC.width - FXC.width * k) / 2, (FXC.height - FXC.height * k) / 2, FXC.width * k, FXC.height * k); c.restore(); } }
  c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  // warm leak sweeps in on each new shot, plus a slow ambient one
  fxLeak(c, t, (F.leak === undefined ? .22 : F.leak) * (.35 + .65 * cutIn) * (shot.leak === undefined ? 1 : shot.leak), F.leakHue);
  fxDust(c, t, F.dust === undefined ? .16 : F.dust);
  if (typeof mgGrain === "function") mgGrain(c, t);
}
