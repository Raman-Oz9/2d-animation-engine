// HOUNDS — a jointed side-view dog puppet (lean war-hound), drawn in the same stage as the human puppets.
// Local space: +x = the way the dog faces, +y up, metres. Mirrored on screen from where the camera stands.
'use strict';
const HOUND_COATS = [
  { base: [158, 112, 66], dark: [96, 64, 38], belly: [210, 178, 130] },
  { base: [82, 70, 62], dark: [44, 36, 32], belly: [150, 132, 112] },
  { base: [168, 158, 146], dark: [104, 94, 84], belly: [224, 214, 200] },
  { base: [128, 86, 52], dark: [50, 34, 24], belly: [196, 160, 112] },
  { base: [196, 168, 118], dark: [128, 98, 60], belly: [236, 214, 170] },
  { base: [58, 52, 52], dark: [28, 24, 26], belly: [120, 104, 96] },
];
function ik2(ax, ay, bx, by, l1, l2, dir) { // knee position for a two-bone leg in a plane; dir = +1 bends forward, -1 back
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1e-4; const dd = Math.min(d, l1 + l2 - 0.002);
  const x = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); const ux = dx / d, uy = dy / d;
  return [ax + ux * x - uy * h * dir, ay + uy * x + ux * h * dir, ax + ux * dd, ay + uy * dd];
}
function drawHound(H) {
  if (!(H.vis === undefined || H.vis > 0.01)) return;
  const root = proj(H.pos); if (!root) return;
  const k = H.k || 1, s = CAM.F / root[2] * k, coat = H.goat ? { base: [226, 214, 190], dark: [158, 142, 118], belly: [244, 236, 216] } : HOUND_COATS[(H.seed || 0) % HOUND_COATS.length];
  const ψ = Math.atan2(CAM.C[0] - H.pos[0], CAM.C[2] - H.pos[2]) - (H.phi || 0), sn = Math.sin(ψ), cs = Math.cos(ψ);
  const dir = -sn >= 0 ? 1 : -1, wsc = Math.max(0.42, Math.abs(sn)); // squash toward front/back views
  const lt = H.light === undefined ? 1 : H.light, tone = c => [c[0] * (0.56 + 0.44 * lt), c[1] * (0.58 + 0.42 * lt), c[2] * (0.66 + 0.34 * lt) + 12 * (1 - lt)];
  const lie = H.lie || 0, curl = H.curl || 0, hd = H.head === undefined ? 0.35 : H.head, mo = H.mouth || 0, thin = H.thin === undefined ? 0.8 : H.thin;
  const m = H.m || 0, ph = H.ph || 0, tt = H.t || 0, sd = (H.seed || 0) * 1.7, eyes = H.eyes === undefined ? 1 : H.eyes, snarl = H.snarl || 0, sit = H.sit || 0;
  const lw = Math.max(0.01, 2.2 / s), breathe = 1 + 0.018 * Math.sin(tt * (H.fast ? 3.6 : 1.7) + sd);
  ctx.save(); ctx.globalAlpha = H.vis === undefined ? 1 : H.vis; ctx.translate(root[0], root[1]); ctx.scale(s * dir * wsc, -s);
  // soft ground shadow
  ctx.save(); ctx.scale(1, 0.18); ctx.fillStyle = 'rgba(2,4,10,0.5)'; ctx.beginPath(); ctx.ellipse(0.05, 0, 0.5 + 0.1 * lie, 0.3, 0, 0, 7); ctx.fill(); ctx.restore();
  const fill = (c, ink = true) => { ctx.fillStyle = rgb(tone(c)); ctx.fill(); if (ink) { ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); } };
  const L = (a, b, w, c) => { ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = w + lw * 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = rgb(tone(c)); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  // body height and legs ------------------------------------------------------------
  const stand = (1 - lie) * (1 - sit);
  const bodyY = lerp(lerp(0.5, 0.32, sit), 0.205, lie), by = bodyY + 0.012 * Math.sin(tt * 1.7 + sd) * (1 - m);
  const sw = (p, a) => [Math.sin(p) * a * m, Math.max(0, Math.cos(p)) * 0.07 * m];
  const fW = [sw(ph, 0.16), sw(ph + Math.PI, 0.16)], hW = [sw(ph + Math.PI * 0.5, 0.16), sw(ph + Math.PI * 1.5, 0.16)];
  const legs = [];
  const mk = (sx, sy, tx, ty, l1, l2, dirK, far, hind) => { if (lie > 0.5) { if (hind) { legs.push({ s: [sx + 0.12, sy - 0.04], k: [sx + 0.18, 0.08], e: [tx + 0.1, 0.045], far, hind: 1 }); return; } legs.push({ s: [sx, sy - 0.04], k: [(sx + tx) / 2, (sy + ty) / 2 - 0.02], e: [tx, 0.045], far }); return; } const [kx, ky, ex, ey] = ik2(sx, sy, tx, ty, l1, l2, dirK); legs.push({ s: [sx, sy], k: [kx, ky], e: [ex, ey], far, hind }); };
  const fy = by - 0.05, hy = by - 0.02;
  const fx0 = lerp(0.2, 0.3, lie), hx0 = lerp(-0.26, -0.12, lie);
  const lieF = [[0.46, 0.05], [0.41, 0.05]], lieH = [[-0.02, 0.05], [-0.07, 0.05]];
  const sitH = [[-0.34, 0.04], [-0.28, 0.04]];
  for (let i = 0; i < 2; i++) {
    const fl = [lerp(fx0 + 0.04 + fW[i][0], lieF[i][0], lie), lerp(0.04 + fW[i][1], lieF[i][1], lie)];
    const hl = sit > 0.5 ? sitH[i] : [lerp(hx0 + hW[i][0] - 0.02, lieH[i][0], lie), lerp(0.04 + hW[i][1], lieH[i][1], lie)];
    mk(fx0 + i * 0.03, fy, fl[0], fl[1], 0.25, 0.25, -1, i === 1);
    mk(hx0 - i * 0.03, hy, hl[0], hl[1], 0.27, 0.27, 1, i === 1, 1);
  }
  const taper = (a, b, wa, wb, c) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; ctx.beginPath(); ctx.moveTo(a[0] + nx * wa / 2, a[1] + ny * wa / 2); ctx.lineTo(b[0] + nx * wb / 2, b[1] + ny * wb / 2); ctx.arc(b[0], b[1], wb / 2, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, true); ctx.lineTo(a[0] - nx * wa / 2, a[1] - ny * wa / 2); ctx.arc(a[0], a[1], wa / 2, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, true); ctx.closePath(); fill(c); };
  const drawLeg = (g, far) => { const c = far ? coat.dark : coat.base; if (g.hind) { taper(g.s, g.k, 0.15, 0.075, c); taper(g.k, g.e, 0.065, 0.045, c); } else { taper(g.s, g.k, 0.11, 0.07, c); taper(g.k, g.e, 0.06, 0.042, c); } ctx.fillStyle = rgb(tone(far ? coat.dark : coat.belly)); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(g.e[0] + 0.03, g.e[1] + 0.012, 0.06, 0.033, 0, 0, 7); ctx.fill(); ctx.stroke(); };
  if (!curl) legs.filter(g => g.far).forEach(g => drawLeg(g, true));
  // tail ------------------------------------------------------------------------------
  const wag = (H.wag || 0) * Math.sin(tt * 9 + sd) * 0.28, tailUp = lerp(0.14, -0.02, lie) + (H.tailUp || 0);
  ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 0.062 + lw * 2; ctx.beginPath(); ctx.moveTo(-0.37, by + 0.08); ctx.quadraticCurveTo(-0.52, by + 0.1 + tailUp + wag * 0.3, -0.64 + wag * 0.4, by + 0.02 + tailUp + wag); ctx.stroke();
  ctx.strokeStyle = rgb(tone(coat.base)); ctx.lineWidth = 0.062; ctx.beginPath(); ctx.moveTo(-0.37, by + 0.08); ctx.quadraticCurveTo(-0.52, by + 0.1 + tailUp + wag * 0.3, -0.64 + wag * 0.4, by + 0.02 + tailUp + wag); ctx.stroke();
  // neck (drawn first so the body's outline overlaps its base)
  const hx = lerp(lerp(0.56, 0.5, sit), 0.64, lie), hyy = by + lerp(0.1, 0.42, hd) * (1 - lie) + lerp(0, -0.08, lie) + 0.02 * Math.sin(tt * 1.7 + sd);
  const hang = lerp(-0.12, 0.55, hd) * (1 - lie * 0.7) + (H.tilt || 0);
  ctx.beginPath(); ctx.moveTo(0.18, by + 0.2); ctx.quadraticCurveTo(0.36, by + 0.22, hx - 0.03, hyy + 0.1); ctx.lineTo(hx + 0.05, hyy - 0.08); ctx.quadraticCurveTo(0.34, by - 0.05, 0.3, by - 0.14); ctx.closePath(); fill(coat.base);
  // body ------------------------------------------------------------------------------
  const bk = curl ? 1.28 : 1, bt = 0.16 * breathe;
  ctx.beginPath(); ctx.moveTo(0.24, by + 0.2 * bk); ctx.bezierCurveTo(0.1, by + 0.25 * bk + bt * 0.2, -0.16, by + 0.24 * bk, -0.3, by + 0.16 * bk);
  ctx.bezierCurveTo(-0.42, by + 0.1, -0.42, by - 0.08, -0.32, by - 0.14 * (sit ? 0.2 : 1)); ctx.bezierCurveTo(-0.2, by - 0.18 + 0.1 * thin, -0.02, by - 0.15 + 0.1 * thin, 0.1, by - 0.19);
  ctx.bezierCurveTo(0.24, by - 0.23, 0.34, by - 0.13, 0.34, by + 0.02); ctx.bezierCurveTo(0.34, by + 0.12, 0.3, by + 0.18, 0.24, by + 0.2 * bk); ctx.closePath(); fill(coat.base);
  ctx.save(); ctx.clip(); const bg = ctx.createLinearGradient(0, by + 0.25, 0, by - 0.22); bg.addColorStop(0, 'rgba(0,0,0,0.06)'); bg.addColorStop(0.55, 'rgba(0,0,0,0)'); bg.addColorStop(1, rgba3(tone(coat.belly), 0.7)); ctx.fillStyle = bg; ctx.fillRect(-1, by - 0.3, 2, 0.6);
  ctx.fillStyle = rgba3(tone(coat.dark), 0.55); ctx.beginPath(); ctx.ellipse(-0.04, by + 0.18, 0.28, 0.08, 0, 0, 7); ctx.fill();
  if (thin > 0.1) { ctx.strokeStyle = `rgba(30,20,12,${0.36 * thin})`; ctx.lineWidth = lw * 1.1; for (let q = 0; q < 6; q++) { const rx = 0.2 - q * 0.075; ctx.beginPath(); ctx.moveTo(rx, by + 0.16); ctx.quadraticCurveTo(rx - 0.05 * breathe, by - 0.02, rx - 0.09, by - 0.15 + 0.05 * thin); ctx.stroke(); } ctx.fillStyle = `rgba(30,20,12,${0.3 * thin})`; ctx.beginPath(); ctx.ellipse(-0.3, by + 0.04, 0.035, 0.05, 0, 0, 7); ctx.fill(); }
  ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke();
  ctx.save(); ctx.translate(hx, hyy); ctx.rotate(hang * (lie > 0.5 ? 0.0 : 1) - 0.16 * (1 - hd) * (1 - lie));
  const jaw = mo * 0.075; // head: skull, muzzle, jaw
  ctx.beginPath(); ctx.ellipse(0, 0, 0.115, 0.095, 0, 0, 7); fill(coat.base);
  ctx.beginPath(); ctx.moveTo(0.04, 0.05); ctx.quadraticCurveTo(0.14, 0.06, 0.27, 0.025); ctx.quadraticCurveTo(0.31, 0.0, 0.28, -0.02); ctx.lineTo(0.08, -0.04); ctx.closePath(); fill(mixc(coat.base, coat.belly, 0.15));
  ctx.beginPath(); ctx.moveTo(0.05, -0.04 - jaw * 0.2); ctx.lineTo(0.26, -0.03 - jaw); ctx.quadraticCurveTo(0.27, -0.065 - jaw, 0.2, -0.075 - jaw); ctx.lineTo(0.0, -0.085); ctx.closePath(); fill(coat.belly);
  if (mo > 0.15) { ctx.fillStyle = '#3a1418'; ctx.beginPath(); ctx.moveTo(0.07, -0.035); ctx.lineTo(0.26, -0.027 - jaw * 0.1); ctx.lineTo(0.25, -0.032 - jaw); ctx.lineTo(0.06, -0.05 - jaw * 0.2); ctx.closePath(); ctx.fill(); }
  if (snarl > 0.2) { ctx.fillStyle = '#f0ead8'; for (let q = 0; q < 3; q++) { const tx = 0.13 + q * 0.045; ctx.beginPath(); ctx.moveTo(tx, -0.035); ctx.lineTo(tx + 0.014, -0.035 - 0.028 * snarl); ctx.lineTo(tx + 0.028, -0.035); ctx.fill(); } }
  ctx.fillStyle = rgb(tone([22, 16, 16])); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.ellipse(0.285, 0.01, 0.026, 0.02, 0, 0, 7); ctx.fill(); ctx.stroke(); // nose
  ctx.beginPath(); ctx.moveTo(0.06, -0.035); ctx.lineTo(0.25, -0.03 - jaw * 0.1); ctx.stroke(); // mouth line
  // eye + brow
  const ex = 0.05, ey = 0.035; if (eyes > 0.3) { ctx.fillStyle = '#f2ead2'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.ellipse(ex, ey, 0.026, 0.02 * eyes, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = snarl > 0.3 ? '#a02020' : '#2a1608'; ctx.beginPath(); ctx.arc(ex + 0.006, ey, 0.013 * eyes, 0, 7); ctx.fill(); }
  else { ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.1; ctx.beginPath(); ctx.moveTo(ex - 0.028, ey); ctx.quadraticCurveTo(ex, ey - 0.014, ex + 0.028, ey + 0.002); ctx.stroke(); }
  ctx.strokeStyle = rgb(tone(coat.dark)); ctx.lineWidth = lw * 1.8; ctx.beginPath(); ctx.moveTo(ex - 0.03, ey + 0.03 + 0.01 * snarl); ctx.lineTo(ex + 0.035, ey + 0.026 - 0.016 * snarl); ctx.stroke();
  // drop ear
  if (H.goat) { const fl = 0.02 * Math.sin(tt * 3 + sd);
    ctx.beginPath(); ctx.moveTo(-0.02, 0.07); ctx.quadraticCurveTo(-0.12, 0.13 + fl, -0.17, 0.09 + fl); ctx.quadraticCurveTo(-0.1, 0.05, 0.0, 0.03); ctx.closePath(); fill(coat.dark);
    ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 0.034 + lw * 2; ctx.beginPath(); ctx.moveTo(0.0, 0.08); ctx.quadraticCurveTo(-0.04, 0.2, -0.17, 0.2); ctx.stroke(); ctx.strokeStyle = '#8a7c66'; ctx.lineWidth = 0.034; ctx.beginPath(); ctx.moveTo(0.0, 0.08); ctx.quadraticCurveTo(-0.04, 0.2, -0.17, 0.2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.19, -0.075 - jaw); ctx.quadraticCurveTo(0.2, -0.2, 0.15, -0.23); ctx.quadraticCurveTo(0.14, -0.15, 0.1, -0.08); ctx.closePath(); fill([236, 228, 206]);
  } else { const ef = 0.03 * Math.sin(tt * 2 + sd) + (H.earBack || 0) * 0.5; ctx.beginPath(); ctx.moveTo(-0.03, 0.07); ctx.quadraticCurveTo(-0.15 - ef, 0.06, -0.15 - ef, -0.08); ctx.quadraticCurveTo(-0.06, -0.06, 0.02, 0.0); ctx.closePath(); fill(coat.dark); }
  ctx.restore();
  // chest + near legs over the body --------------------------------------------------
  if (!curl) legs.filter(g => !g.far).forEach(g => drawLeg(g, false));
  // collar scar / old chain mark for the kennel hounds
  if (H.collar) { ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 0.035; ctx.beginPath(); ctx.moveTo(hx - 0.04, hyy - 0.07); ctx.lineTo(0.29, by + 0.12); ctx.stroke(); }
  ctx.restore();
}
function rgba3(c, a) { return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; }
