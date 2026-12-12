// MOTION DESIGN layer: animated titles, lower thirds, location stamps, counters. Replaces the old flat chip().
'use strict';
const mgEO = x => 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2); // easeOutBack
function chip(c, a, text, color, y = 330, size = 104) { // kinetic caption card: slides up with overshoot, accent bar wipes in, corner ticks, light sweep
  if (a <= 0) return; const k = Math.min(1, a * 1.25), ob = mgEO(Math.min(1, a * 1.15));
  c.save(); c.textAlign = 'center'; c.font = `${size}px Anton`; const w = c.measureText(text).width + 100, h = size * 1.34;
  c.translate(540, y + (1 - ob) * 70); c.rotate((1 - ob) * -.025); c.scale(.82 + .18 * ob, .82 + .18 * ob); c.globalAlpha = Math.min(1, a * 1.6);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 28; c.shadowOffsetY = 10;
  c.fillStyle = 'rgba(10,8,12,.88)'; c.beginPath(); c.roundRect(-w / 2, -size * .98, w, h, 14); c.fill(); c.shadowColor = 'transparent';
  c.save(); c.beginPath(); c.roundRect(-w / 2, -size * .98, w, h, 14); c.clip();
  c.fillStyle = color; c.fillRect(-w / 2, size * .36 - 12, w * Math.min(1, k * 1.4), 12); // accent bar wipes in
  const sw = (-w / 2 - 200) + (w + 400) * ((performance.now() / 1000 * .5) % 1); const g = c.createLinearGradient(sw - 90, 0, sw + 90, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-w / 2, -size, w, h + 20); c.restore();
  c.strokeStyle = color; c.lineWidth = 5; const L = 26 * k; for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const px = sx * w / 2, py = sy < 0 ? -size * .98 : -size * .98 + h; c.beginPath(); c.moveTo(px - sx * L + sx * 0, py); c.lineTo(px, py); c.lineTo(px, py - sy * -L); c.stroke(); }
  c.fillStyle = '#f6efe0'; c.fillText(text, 0, 0); c.restore();
}
function mgStamp(c, a, t, big, small) { // top-left location / date stamp: line draws, text types on
  if (a <= 0) return; const k = Math.min(1, a * 1.3); c.save(); c.globalAlpha = Math.min(1, a * 1.5); c.translate(60 - (1 - mgEO(Math.min(1, a * 1.2))) * 80, 40);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 18; c.fillStyle = '#ffd890'; c.fillRect(0, 0, 8, 120 * k); c.font = '700 30px Anton, sans-serif'; c.textAlign = 'left'; c.fillStyle = 'rgba(255,255,255,.85)';
  const n = Math.floor(small.length * Math.min(1, a * 1.6)); c.fillText(small.slice(0, n).toUpperCase() + (n < small.length ? '|' : ''), 26, 34); c.font = '86px Anton, sans-serif'; c.fillStyle = '#fff'; const m = Math.floor(big.length * Math.min(1, a * 1.4)); c.fillText(big.slice(0, m).toUpperCase(), 24, 112); c.restore();
}
function mgLower(c, a, name, sub, y = 1500) { // bottom lower-third (name + role) with wipe
  if (a <= 0) return; const e = mgEO(Math.min(1, a * 1.2)); c.save(); c.globalAlpha = Math.min(1, a * 1.5); c.font = '78px Anton, sans-serif'; const w = Math.max(c.measureText(name).width, 520) + 90; c.translate(60 - (1 - e) * 600, y);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 24; c.fillStyle = 'rgba(10,8,12,.9)'; c.fillRect(0, -86, w, 168); c.shadowColor = 'transparent'; c.fillStyle = '#76c442'; c.fillRect(0, -86, 12, 168 * Math.min(1, a * 1.5)); c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText(name.toUpperCase(), 36, 0); c.font = '34px Anton, sans-serif'; c.fillStyle = '#b8f080'; c.fillText(sub.toUpperCase(), 38, 56); c.restore();
}
let MGN = null; function mgGrain(c, t, a = .07) { // film grain
  if (!MGN) { MGN = document.createElement('canvas'); MGN.width = MGN.height = 256; const g = MGN.getContext('2d'), im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'overlay'; c.globalAlpha = a; const ox = Math.floor(hash(Math.floor(t * 24)) * 256), oy = Math.floor(hash(Math.floor(t * 24) + 9) * 256), cw = c.canvas.width, ch = c.canvas.height; for (let x = -ox; x < cw; x += 256) for (let y = -oy; y < ch; y += 256) c.drawImage(MGN, x, y); c.restore();
}
