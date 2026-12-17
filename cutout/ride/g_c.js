// THE 2:07 AM RIDE REQUEST — shot list, scenes, smooth camera.
'use strict';
const A = 'Anton, Impact, sans-serif', UIF = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const SH = [];
(function () {
  const S = (a, f, e, o = {}) => SH.push({ a, f, e: e || f, tr: o.tr, dis: o.dis, dur: o.dur, sc: o.sc, ui: o.ui, z: o.z, fast: o.fast, door: o.door, lamp: o.lamp });
  // camera = [targetX, targetY, targetZ, yaw, distance, height, focal]
  const U = (a, ui, z) => S(a, [0, 0, 0, 0, 1, 0, 1], null, { sc: 'ui', ui, z });
  const CAB = (a, f, e) => S(a, f, e, { sc: 'cab' });
  const HO = (a, f, e, o) => S(a, f, e, Object.assign({ sc: 'house' }, o || {}));
  const RD = (a, f, e, o) => S(a, f, e, Object.assign({ sc: 'road' }, o || {}));
  const TV = [0.45, 1.12, 0.08], MV = [-0.45, 1.12, -0.95];   // Tunde's and Mama's faces
  U(0.0, 'lock', [1.0, 1.05]);
  U(T.address - 0.35, 'req', [1.0, 1.06]);
  RD(T.nights - 0.45, [-6, 1.5, 0, 6, 9, 2.4, 1500], [2, 1.2, 0, -8, 7, 1.9, 1700]);
  CAB(T.toyota - 0.6, [0, 1.0, -0.2, 22, 6.0, 2.4, 1500], [0.2, 1.0, -0.2, 6, 4.6, 2.2, 1600]);
  U(T.dash - 0.4, 'buzz', [1.0, 1.06]);
  HO(T.mother - 0.4, [0, 1.4, -3.0, 0, 10, 1.7, 1500], [-2.4, 2.7, -6.4, 0, 5.8, 2.0, 1800]);
  U(T.forgot - 0.4, 'notes', [1.0, 1.06]);
  CAB(T.even - 0.3, [TV[0], 1.14, TV[2], -10, 2.6, 1.9, 2300], [TV[0], 1.14, TV[2], -4, 2.1, 1.85, 2500]);
  U(T.cancelled - 0.3, 'req2', [1.0, 1.04]);
  U(T.doorbell - 0.4, 'door', [1.04, 1.0]);
  U(T.accepted - 0.2, 'accept', [1.0, 1.05]);
  RD(T.faster - 0.5, [-5, 1.0, 0, 20, 6, 1.3, 1500], [3, 1.1, 0, -10, 5, 1.3, 1500], { fast: 1 });
  HO(T.curb - 0.7, [-0.4, 1.4, -1.5, 8, 7.0, 1.7, 1500], [-0.6, 1.2, -1.7, 3, 5.4, 1.6, 1700], { lamp: 1 });
  HO(T.slippers - 0.5, [-1.0, 0.35, -1.85, 0, 3.4, 0.9, 1900], [-1.0, 0.5, -1.85, 0, 3.2, 1.0, 1900]);
  HO(T.cardigan - 0.5, [-1.0, 0.8, -1.85, 0, 3.6, 1.2, 1900], [-1.0, 1.0, -1.85, 0, 3.4, 1.3, 1900]);
  HO(T.handbag - 0.5, [-1.0, 0.85, -1.85, 0, 2.6, 1.2, 2200], [-1.0, 0.95, -1.85, 0, 2.4, 1.2, 2200]);
  HO(T.handbag + 0.6, [0.6, 1.0, -1.7, -6, 6.5, 1.5, 1500], [1.2, 1.0, -1.5, -4, 6.0, 1.5, 1500], { lamp: 1 });
  CAB(T.queen - 0.2, [-0.2, 1.1, -0.5, 12, 6.4, 2.2, 1500], [MV[0], 1.1, MV[2], 6, 4.0, 2.1, 1800]);
  CAB(T.evening - 0.15, [MV[0], 1.2, MV[2], 6, 3.6, 2.2, 2300], [MV[0], 1.2, MV[2], 2, 3.0, 2.15, 2500]);
  CAB(T.worries - 0.5, [MV[0], 1.2, MV[2], -6, 3.0, 2.15, 2500], [MV[0], 1.22, MV[2], -2, 2.6, 2.1, 2600]);
  CAB(T.know - 0.3, [TV[0], 1.14, TV[2], 8, 2.8, 1.9, 2400], [TV[0], 1.14, TV[2], 3, 2.3, 1.85, 2600]);
  CAB(T.maam - 0.35, [TV[0], 1.14, TV[2], -8, 2.4, 1.9, 2500], [TV[0], 1.14, TV[2], -2, 2.0, 1.85, 2600]);
  RD(T.longway - 0.8, [-6, 2.2, 0, 10, 12, 3.4, 1400], [8, 1.6, 0, -6, 9, 2.4, 1500]);
  CAB(T.sleeping - 0.9, [0.0, 1.1, -0.3, 28, 6.4, 2.6, 1500], [0.0, 1.1, -0.3, -4, 5.2, 2.2, 1500]);
  CAB(T.drives - 0.35, [MV[0], 1.14, MV[2], 4, 3.2, 2.15, 2400], [MV[0], 1.14, MV[2], 0, 2.8, 2.1, 2600]);
  CAB(T.thinks - 0.4, [MV[0], 1.14, MV[2], -8, 3.0, 2.15, 2500], [MV[0], 1.16, MV[2], -2, 2.6, 2.1, 2700]);
  CAB(T.sunrise - 0.5, [0.0, 1.1, -0.4, -18, 5.0, 2.4, 1700], [-0.2, 1.1, -0.5, -10, 4.2, 2.3, 1900]);
  CAB(T.father - 1.2, [TV[0], 1.14, TV[2], 6, 2.8, 1.9, 2400], [TV[0], 1.14, TV[2], 2, 2.1, 1.85, 2700]);
  CAB(T.tight - 0.35, [0.3, 0.95, 0.5, -10, 2.4, 1.7, 2400], [0.4, 0.98, 0.5, -4, 1.9, 1.6, 2500]);
  CAB(T.boy - 0.4, [MV[0], 1.14, MV[2], 6, 3.0, 2.15, 2500], [MV[0], 1.14, MV[2], 2, 2.6, 2.1, 2700]);
  CAB(T.tip - 0.6, [MV[0], 1.14, MV[2], -4, 2.6, 2.1, 2700], [MV[0], 1.14, MV[2], 0, 2.3, 2.05, 2800]);
  CAB(T.laughed - 0.3, [TV[0], 1.14, TV[2], -6, 2.6, 1.9, 2500], [TV[0], 1.14, TV[2], 0, 1.9, 1.85, 2800]);
  HO(T.three - 0.3, [1.2, 1.1, -1.4, 10, 7.0, 1.6, 1500], [0.2, 1.2, -3.0, 2, 6.0, 1.6, 1500], { tr: 'door' });
  HO(T.stranger - 1.5, [0.0, 1.15, -3.0, 0, 5.0, 1.5, 1800], [0.0, 1.2, -3.0, 0, 3.4, 1.5, 2300]);
  U(T.morning - 0.35, 'review', [1.0, 1.06]);
  U(T.five - 0.2, 'review', [1.05, 1.0]);
  HO(T.known - 0.5, [0.0, 1.1, -5.75, 0, 7.5, 1.5, 1500], [0.0, 1.2, -5.75, 0, 3.0, 1.5, 2300], { door: 1, lamp: 2 });
  SH.forEach((s, i) => { s.b = i + 1 < SH.length ? SH[i + 1].a : DUR; });
})();
const angd = (a, b) => ((b - a + 540) % 360) - 180;
function shotIndex(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a - 1e-6) i++; return i; }
const ease = u => u * u * u * (u * (6 * u - 15) + 10);                       // smootherstep: no start or stop jolt
function shotState(i, t) { const s = SH[i], u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), k = ease(u); return s.f.map((v, j) => j === 3 ? v + angd(v, s.e[3]) * k : lerp(v, s.e[j], k)); }
let FORCE = null;
function sceneOf(i) { return SH[i].sc || 'house'; }
function camRaw(i, t) {
  const s = SH[i], st = shotState(i, Math.min(Math.max(t, s.a), s.b));
  if (s.tr === 'door') { const m = mamaDoor(t); if (m.vis > 0) { st[0] = lerp(st[0], m.pos[0], 0.6); st[2] = lerp(st[2], m.pos[2], 0.35); } }
  return st;
}
// camera = the shot path, low-pass filtered over +-0.3 s inside the shot: no kinks, no lag
function directCamera(t) {
  const i = FORCE === null ? shotIndex(t) : FORCE; const s = SH[i]; const N = 9, R = 0.3; const acc = [0, 0, 0, 0, 0, 0, 0]; let yawRef = camRaw(i, t)[3];
  for (let q = 0; q < N; q++) { const tt = clamp(t + (q / (N - 1) * 2 - 1) * R, s.a, s.b); const st = camRaw(i, tt); acc[0] += st[0]; acc[1] += st[1]; acc[2] += st[2]; acc[3] += angd(yawRef, st[3]); acc[4] += st[4]; acc[5] += st[5]; acc[6] += st[6]; }
  const st = acc.map(v => v / N); st[3] += yawRef; if (window.DBG && window.DBG.cam) window.DBG.cam.forEach((v, j) => { st[j] = v; });
  setCamFrom(st[0], st[1], st[2], st[3], st[4], st[5], st[6], 0, t);
  return i;
}
function inkText(txt, x, y, size, fill = '#fff', stroke = '#05060f', align = 'center', alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px ${A}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, size * 0.09); ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore();
}
function drawCounters(t) {}
function puppetFor(kind, S, t, extra) { const P = Object.assign({ k: 1, t, light: lightAt(S.pos), hy: 0, tilt: 0 }, S, extra || {}); P.expr = Object.assign({}, S.expr || {});
  for (const hk of ['hR', 'hL']) if (P[hk] && !P.hands) { const h = P[hk].slice(); const inTorso = h[1] > 0.5 && h[1] < 1.32; if (inTorso && h[2] < 0.42 && !P.prop) { h[2] = 0.42; } if (inTorso && Math.abs(h[0]) < 0.27) h[0] = Math.sign(h[0] || (hk === 'hR' ? 1 : -1)) * 0.27; P[hk] = h; }
  return P; }
function layered(items) { items.sort((a, b) => b.d - a.d); items.forEach(i => i.f()); }
function sceneKindAt(t) { return sceneOf(FORCE === null ? shotIndex(t) : FORCE); }
function charItem(S, t) { return { d: distTo([S.pos[0], 0.9, S.pos[2]]) - 0.1, f: () => { if (S.sit < 0.5) contactShadow(S.pos[0], S.pos[1], S.pos[2], 0.5, 0.4, 0.4 * S.vis); drawPuppet(puppetFor(S.kind, S, t)); } }; }
function sceneHouse(t) {
  const s = SH[FORCE === null ? shotIndex(t) : FORCE]; ST.grade = s.lamp === 2 ? 'dawn' : 'night';
  const o = { doorOpen: t > T.wide, car: null, extra: [] };
  if (t > T.handbag + 0.5 && t < T.three) o.car = { x: carX(t), z: CAR.z, t };
  if (t >= T.three) o.car = { x: CAR.stopX, z: CAR.z, t: 0 };
  if (t > T.known - 1) o.doorOpen = true;
  charsFor('house', t).forEach(S => { if (S && S.vis > 0.01) o.extra.push(charItem(S, t)); });
  houseScene(t, o);
}
function sceneCab(t) { ST.grade = 'night'; const extra = charsFor('cab', t).filter(S => S.vis > 0.01).map(S => charItem(S, t)); cabinScene(t, { extra }); }
function sceneRoad(t) { ST.grade = 'night'; const s = SH[FORCE === null ? shotIndex(t) : FORCE]; roadEnv(t * (s.fast ? 1.8 : 1), 'x', 9, { after: [{ d: distTo([0, 0.6, 0]), f: () => carExterior(0, 0, 0, t, true) }] }); }
// ---------- phone screens (2-D) ----------
const tfit = (s, x, y, maxW, size, font, fill, align = 'left') => { ctx.save(); ctx.font = `${size}px ${font}`; const w = ctx.measureText(s).width; if (w > maxW) ctx.font = `${size * maxW / w}px ${font}`; ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
const rr = (x, y, w, h, r, fill, stroke) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); } };
function phoneFrame(draw, shk) {
  const pw = 800, ph = 1560, cx = W / 2, cy = H / 2;
  ctx.save(); ctx.translate(cx + (shk ? (hsh(shk * 7) - 0.5) * 14 : 0), cy + (shk ? (hsh(shk * 5) - 0.5) * 14 : 0)); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 70; ctx.shadowOffsetY = 30; rr(-pw / 2 - 20, -ph / 2 - 20, pw + 40, ph + 40, 100, '#07080c', '#2a2d3a'); ctx.shadowColor = 'transparent';
  ctx.save(); ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 80); ctx.clip(); ctx.translate(-pw / 2, -ph / 2); draw(pw, ph); ctx.restore();
  rr(-90, -ph / 2 + 18, 180, 40, 20, '#05060a'); ctx.restore();
}
function typeIn(str, t0, t1, t) { const n = Math.floor(str.length * clamp((t - t0) / (t1 - t0), 0, 1)); return str.slice(0, n); }
function uiScreen(t, mode) {
  const g = ctx.createRadialGradient(W / 2, H * 0.4, 100, W / 2, H * 0.45, H * 0.85); g.addColorStop(0, '#1a2038'); g.addColorStop(1, '#05070f'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const shk = mode === 'lock' && t > T.request - 0.05 && t < T.request + 0.5 || mode === 'buzz' && (t * 6 % 1) < 0.35 ? Math.floor(t * 40) : 0;
  phoneFrame((w, h) => {
    if (mode === 'lock') {
      const wg = ctx.createLinearGradient(0, 0, 0, h); wg.addColorStop(0, '#1b2a55'); wg.addColorStop(1, '#0a0f24'); ctx.fillStyle = wg; ctx.fillRect(0, 0, w, h);
      tfit('2:07', w / 2, 330, 560, 330, A, 'rgba(255,255,255,0.95)', 'center'); tfit('THURSDAY · AM', w / 2, 500, 500, 54, UIF, 'rgba(200,210,240,0.8)', 'center');
      const sl = ss(T.request - 0.1, T.request + 0.25, t); if (sl > 0) { const y = lerp(-220, 700, sl); rr(50, y, w - 100, 210, 40, 'rgba(240,244,255,0.95)'); rr(80, y + 36, 70, 70, 18, '#18c46a'); tfit('RIDESHARE · now', 180, y + 56, 440, 36, UIF, '#4a5270'); tfit('New ride request', 180, y + 110, 520, 56, UIF, '#0b1020'); tfit('Pickup in 3 min', 180, y + 170, 420, 38, UIF, '#4a5270'); }
    } else if (mode === 'req' || mode === 'req2' || mode === 'accept') {
      ctx.fillStyle = '#10182c'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = 'rgba(120,160,255,0.18)'; ctx.lineWidth = 8; for (let q = 0; q < 9; q++) { ctx.beginPath(); ctx.moveTo(-20, q * 190); ctx.lineTo(w + 20, q * 190 - 120 + (q % 3) * 40); ctx.stroke(); } for (let q = 0; q < 6; q++) { ctx.beginPath(); ctx.moveTo(q * 170, -20); ctx.lineTo(q * 170 + 130, h); ctx.stroke(); }
      ctx.fillStyle = '#ff4d5a'; ctx.beginPath(); ctx.arc(w * 0.62, h * 0.3, 26, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,77,90,0.45)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(w * 0.62, h * 0.3, 40 + 18 * Math.sin(t * 4), 0, 7); ctx.stroke();
      const pull = mode === 'accept' ? 1 : ss(T.request - 0.3, T.request + 0.2, t) * 0 + 1, y0 = h - 800;
      rr(0, y0, w, 800, 60, '#f4f6fc'); tfit('NEW REQUEST', 70, y0 + 70, 420, 44, UIF, '#18a45a'); tfit('2 min away', w - 70, y0 + 70, 300, 40, UIF, '#5a6280', 'right');
      const hp = ss(T.address, T.address + 0.2, t) * (1 - ss(T.house + 0.2, T.house + 0.5, t)) * (mode === 'req' ? 1 : 0);
      rr(40, y0 + 120, w - 80, 150, 30, hp > 0 ? 'rgba(255,214,90,' + (0.35 + 0.3 * hp) + ')' : '#e8ecf6'); tfit('PICKUP', 80, y0 + 158, 220, 32, UIF, '#6a7290'); tfit('14 Palm Close', 80, y0 + 220, 440, 60, UIF, '#0b1020');
      const home = mode === 'req' ? ss(T.house, T.house + 0.25, t) : 1; if (home > 0) { ctx.save(); ctx.translate(w - 170, y0 + 195); ctx.scale(0.8 + 0.2 * home, 0.8 + 0.2 * home); rr(-100, -34, 200, 68, 34, '#ff4d5a'); tfit('YOUR HOME', 0, 0, 170, 32, UIF, '#fff', 'center'); ctx.restore(); }
      const pm = mode === 'req' ? ss(T.mama - 0.1, T.mama + 0.2, t) : 0.0; rr(40, y0 + 290, w - 80, 150, 30, pm > 0 ? 'rgba(255,214,90,' + (0.2 + 0.4 * pm) + ')' : '#e8ecf6'); ctx.fillStyle = '#c98bb0'; ctx.beginPath(); ctx.arc(120, y0 + 365, 44, 0, 7); ctx.fill(); tfit('M', 120, y0 + 368, 50, 54, UIF, '#fff', 'center'); tfit('PASSENGER', 190, y0 + 328, 260, 30, UIF, '#6a7290'); tfit('Mama', 190, y0 + 390, 300, 60, UIF, '#0b1020'); tfit('★ 5.00', w - 70, y0 + 365, 200, 44, UIF, '#e0a020', 'right');
      const acc = mode === 'accept' ? ss(T.accepted, T.accepted + 0.2, t) : 0; const dec = mode === 'req2' ? ss(T.cancelled, T.cancelled + 0.3, t) : 0;
      rr(40, y0 + 480, 250, 130, 40, '#dfe3ee'); tfit('DECLINE', 165, y0 + 545, 210, 40, UIF, dec > 0 ? '#e0304a' : '#4a5270', 'center'); rr(310, y0 + 480, w - 350, 130, 40, acc > 0 ? '#11b862' : '#18c46a'); tfit(acc > 0.5 ? 'ACCEPTED' : 'ACCEPT', 310 + (w - 350) / 2, y0 + 545, w - 400, 50, UIF, '#fff', 'center');
      if (mode === 'accept') { const fa = ss(T.faster - 0.3, T.faster, t); if (fa > 0) { ctx.fillStyle = 'rgba(10,16,32,' + fa * 0.9 + ')'; ctx.fillRect(0, 0, w, h); tfit('3 min · 0.8 km', w / 2, h / 2 - 20, 640, 90, A, '#fff', 'center'); tfit('Heading to pickup', w / 2, h / 2 + 70, 600, 44, UIF, '#8fb4ff', 'center'); } }
      if (mode !== 'accept') { const fx = mode === 'req2' ? lerp(w * 0.4, w * 0.2, dec) : w * 0.6, fy = y0 + 540; ctx.save(); ctx.globalAlpha = mode === 'req2' ? 0.9 : 0; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(fx, fy, 38, 0, 7); ctx.fill(); ctx.restore(); }
    } else if (mode === 'buzz') {
      const wg = ctx.createLinearGradient(0, 0, 0, h); wg.addColorStop(0, '#12182c'); wg.addColorStop(1, '#070a14'); ctx.fillStyle = wg; ctx.fillRect(0, 0, w, h);
      const items = [['Order #214 ready', 'Pickup 2 min', '#ff9a2a'], ['Surge pricing active', 'x1.4 near you', '#ff4d5a'], ['New ride request', 'Palm Close', '#18c46a'], ['Rider rated you 5.0', 'Thanks for the ride', '#5aa0ff'], ['Missed call', 'Mama', '#c98bb0'], ['New ride request', '4 min away', '#18c46a']];
      items.forEach((it, q) => { const st = T.dash + q * 0.45, v = ss(st, st + 0.2, t); if (v <= 0) return; const y = 120 + q * 235 + (1 - v) * -60; ctx.save(); ctx.globalAlpha = v; rr(40, y, w - 80, 205, 36, 'rgba(240,244,255,0.96)'); rr(70, y + 36, 66, 66, 16, it[2]); tfit(it[0], 165, y + 66, w - 250, 50, UIF, '#0b1020'); tfit(it[1], 165, y + 140, w - 250, 38, UIF, '#4a5270'); ctx.restore(); });
    } else if (mode === 'notes') {
      ctx.fillStyle = '#f7efc4'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = 'rgba(120,100,40,0.25)'; ctx.lineWidth = 3; for (let q = 0; q < 24; q++) { ctx.beginPath(); ctx.moveTo(0, 220 + q * 62); ctx.lineTo(w, 220 + q * 62); ctx.stroke(); }
      tfit('Mama — read me', 60, 120, w - 120, 78, A, '#5a4410');
      const L = [['1. Your name is Amina.', T.forgot, 0], ['2. Your son is Tunde.', T.names, 1], ['3. Lock the door at night.', T.faces, 0], ['4. Kettle OFF after tea.', T.faces + 0.9, 0]];
      L.forEach(([s0, ts, glitch], q) => { const y = 290 + q * 124; const txt = typeIn(s0, ts, ts + 1.2, t); let a = 1; if (glitch && t > T.even - 0.6) a = 1 - ss(T.even - 0.6, T.even + 0.2, t); ctx.save(); ctx.globalAlpha = a; tfit(txt, 60, y, w - 120, 58, "'Comic Sans MS', 'Segoe Print', cursive, " + UIF, '#2a2208'); if (glitch && t > T.even - 0.6) { ctx.strokeStyle = '#e0304a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(60 + (w - 120) * ss(T.even - 0.6, T.even, t), y); ctx.stroke(); } ctx.restore(); });
      tfit('typed by Tunde', w - 60, h - 90, 400, 40, UIF, 'rgba(90,70,20,0.7)', 'right');
    } else if (mode === 'door') {
      ctx.fillStyle = '#0b1a12'; ctx.fillRect(0, 0, w, h); const gg = ctx.createRadialGradient(w / 2, h * 0.5, 80, w / 2, h * 0.5, h * 0.7); gg.addColorStop(0, '#1c3a2a'); gg.addColorStop(1, '#050b08'); ctx.fillStyle = gg; ctx.fillRect(0, 0, w, h);
      const open = ss(T.wide - 0.6, T.wide + 0.3, t); ctx.fillStyle = '#0a120d'; ctx.fillRect(w * 0.22, h * 0.26, w * 0.56, h * 0.5); ctx.fillStyle = `rgba(255,214,140,${0.25 + 0.65 * open})`; ctx.fillRect(w * 0.26, h * 0.3, w * 0.48 * (0.15 + 0.85 * open), h * 0.44);
      ctx.fillStyle = 'rgba(8,14,10,0.9)'; ctx.beginPath(); ctx.moveTo(w * 0.74, h * 0.3); ctx.lineTo(w * (0.74 - 0.3 * open), h * 0.32); ctx.lineTo(w * (0.74 - 0.3 * open), h * 0.72); ctx.lineTo(w * 0.74, h * 0.74); ctx.fill();
      ctx.fillStyle = '#2a3a30'; ctx.fillRect(w * 0.18, h * 0.76, w * 0.64, 40); ctx.fillStyle = 'rgba(120,255,170,0.06)'; for (let q = 0; q < 120; q++) { ctx.fillRect(hsh(q + Math.floor(t * 20)) * w, hsh(q * 3 + Math.floor(t * 20)) * h, 6, 3); }
      ctx.fillStyle = '#ff3b4a'; if (Math.floor(t * 2) % 2 === 0) { ctx.beginPath(); ctx.arc(70, 110, 14, 0, 7); ctx.fill(); } tfit('REC · FRONT DOOR', 100, 110, 520, 40, UIF, '#d8ffe8'); tfit('02:07:41 AM', w - 60, 110, 300, 40, UIF, '#d8ffe8', 'right');
      if (open > 0.3) { rr(40, h - 250, w - 80, 120, 24, 'rgba(255,59,74,0.92)'); tfit('MOTION · FRONT DOOR OPEN', w / 2, h - 190, w - 150, 48, UIF, '#fff', 'center'); }
    } else if (mode === 'review') {
      ctx.fillStyle = '#f4f6fc'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#18c46a'; ctx.fillRect(0, 0, w, 300); tfit('Trip complete', w / 2, 170, w - 100, 100, A, '#fff', 'center');
      const nb = ss(T.review, T.review + 0.3, t); ctx.save(); ctx.globalAlpha = nb; rr(w - 270, 20, 230, 64, 32, '#ff4d5a'); tfit('1 NEW REVIEW', w - 155, 52, 200, 30, UIF, '#fff', 'center'); ctx.restore();
      ctx.fillStyle = '#c98bb0'; ctx.beginPath(); ctx.arc(w / 2, 450, 90, 0, 7); ctx.fill(); tfit('M', w / 2, 456, 100, 110, UIF, '#fff', 'center'); tfit('Mama', w / 2, 590, 500, 80, UIF, '#0b1020', 'center');
      for (let q = 0; q < 5; q++) { const v = ss(T.five + q * 0.16, T.five + q * 0.16 + 0.18, t); ctx.save(); ctx.translate(w / 2 + (q - 2) * 130, 730); ctx.scale(0.5 + 0.5 * v, 0.5 + 0.5 * v); tfit('★', 0, 0, 120, 120, UIF, v > 0.1 ? '#f5b50a' : '#d5d9e6', 'center'); ctx.restore(); }
      rr(50, 840, w - 100, 520, 36, '#ffffff', '#d5d9e6'); const full = 'Thank you for bringing me home, Tunde.'; const part = typeIn(full, T.typed, T.tundeEnd + 0.35, t); ctx.save(); ctx.font = `56px ${UIF}`; const words = part.split(' '); let line = '', y = 930; ctx.fillStyle = '#0b1020'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; for (const wd of words) { const tst = line ? line + ' ' + wd : wd; if (ctx.measureText(tst).width > w - 190 && line) { ctx.fillText(line, 85, y); y += 82; line = wd; } else line = tst; } ctx.fillText(line + (Math.floor(t * 2.5) % 2 === 0 && t < T.tundeEnd + 0.6 ? '|' : ''), 85, y); ctx.restore();
      tfit('— typed with one finger', w - 80, 1300, 500, 38, UIF, '#8a92ac', 'right');
    }
  }, shk);
}
function sceneUI(t) {
  const s = SH[FORCE === null ? shotIndex(t) : FORCE]; ST.grade = 'phonebg'; const u = clamp((t - s.a) / Math.max(0.01, s.b - s.a), 0, 1), z = lerp(s.z[0], s.z[1], ease(u));
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); uiScreen(t, s.ui); ctx.restore();
}
function renderScene(t) {
  ST.t = t; ST.flick = 1; ST.lamp = 1; const sc = sceneKindAt(t); const i = FORCE === null ? shotIndex(t) : FORCE;
  if (sc === 'ui') return sceneUI(t);
  directCamera(t);
  if (sc === 'cab') return sceneCab(t);
  if (sc === 'road') return sceneRoad(t);
  sceneHouse(t);
}
const CHUNKS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(i); const raw = (window.TIMING.beats.flatMap(b => b.words)[i].w); if (cur.length >= 4 || /[.,?!]$/.test(raw) || (cur.length >= 3 && i + 1 < WORDS.length && WORDS[i + 1].s - w.e > 0.25)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const RAW = window.TIMING ? window.TIMING.beats.flatMap(b => b.words.map(w => w.w)) : [];
function drawCaption(t) {
  let ch = null; for (let i = 0; i < CHUNKS.length; i++) { const c = CHUNKS[i], s0 = WORDS[c[0]].s, nx = CHUNKS[i + 1] ? WORDS[CHUNKS[i + 1][0]].s : s0 + 2; if (t >= s0 - 0.04 && t < Math.min(nx, WORDS[c[c.length - 1]].e + 0.35)) { ch = c; break; } }
  if (!ch) return; const words = ch.map(i => RAW[i].replace(/[.,]$/, '')); ctx.save(); ctx.font = `92px ${A}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const gap = 28; let wd = words.map(x => ctx.measureText(x.toUpperCase()).width), tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); if (tot > 960) { const f = 960 / tot; ctx.font = `${92 * f}px ${A}`; wd = words.map(x => ctx.measureText(x.toUpperCase()).width); tot = wd.reduce((a, b) => a + b, 0) + gap * (words.length - 1); }
  let x = (W - tot) / 2; const y = 1500;
  ch.forEach((wi, k) => { const act = t >= WORDS[wi].s - 0.03; ctx.textAlign = 'left'; ctx.lineWidth = 12; ctx.strokeStyle = '#05060f'; ctx.strokeText(words[k].toUpperCase(), x, y); ctx.fillStyle = act ? '#ffd84a' : '#fff'; ctx.fillText(words[k].toUpperCase(), x, y); x += wd[k] + gap; });
  ctx.restore();
}
const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{ const g = grain.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hsh(i) * 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); }
const bloomC = document.createElement('canvas'); bloomC.width = 216; bloomC.height = 384; const bctx = bloomC.getContext('2d');
const GR = { night: ['rgba(60,80,170,0.22)', 'rgba(0,0,10,0.05)', 'rgba(255,170,100,0.16)'], dawn: ['rgba(255,170,110,0.34)', 'rgba(255,200,150,0.08)', 'rgba(255,150,90,0.3)'], dusk: ['rgba(255,150,110,0.3)', 'rgba(120,90,140,0.08)', 'rgba(255,170,110,0.26)'], phonebg: ['rgba(40,60,120,0.2)', 'rgba(0,0,0,0)', 'rgba(20,30,80,0.2)'], shop: ['rgba(255,170,90,0.28)', 'rgba(60,50,40,0.04)', 'rgba(255,140,70,0.26)'], macro: ['rgba(255,190,110,0.22)', 'rgba(50,40,30,0.04)', 'rgba(255,150,80,0.22)'], rain: ['rgba(110,130,170,0.34)', 'rgba(70,80,100,0.06)', 'rgba(230,170,110,0.18)'], sun: ['rgba(255,220,160,0.3)', 'rgba(255,240,200,0.06)', 'rgba(255,180,100,0.3)'], sepia: ['rgba(190,140,80,0.5)', 'rgba(150,110,70,0.2)', 'rgba(160,110,60,0.42)'], room: ['rgba(230,200,150,0.22)', 'rgba(60,60,60,0.04)', 'rgba(255,160,90,0.18)'], dawn: ['rgba(255,170,100,0.42)', 'rgba(255,190,130,0.1)', 'rgba(255,130,70,0.3)'], dark: ['rgba(30,50,110,0.6)', 'rgba(20,30,70,0.2)', 'rgba(30,40,90,0.4)'] };
function post(t, fr) {
  bctx.clearRect(0, 0, 216, 384); bctx.drawImage(cv, 0, 0, 216, 384); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.28; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bloomC, 0, 0, W, H); ctx.restore();
  const gs = GR[ST.grade] || GR.shop; ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, gs[0]); gr.addColorStop(0.5, gs[1]); gr.addColorStop(1, gs[2]); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  { const dk = { dusk: 0.12 }[ST.grade] || 0; if (dk) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(' + (255 - dk * 255 * 0.8 | 0) + ',' + (255 - dk * 255 * 0.9 | 0) + ',' + (255 - dk * 255 * 0.7 | 0) + ')'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  if (false) { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(176,128,72,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 0.045; ctx.globalCompositeOperation = 'overlay'; const ox = (fr * 53) % 256, oy = (fr * 97) % 256; ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(ox, oy, W, H); ctx.restore();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.26, W / 2, H / 2, H * 0.74); vg.addColorStop(0, 'rgba(6,4,2,0)'); vg.addColorStop(1, 'rgba(6,4,2,0.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const fade = Math.min(sstep(0, 0.5, t), 1 - sstep(DUR - 1.2, DUR - 0.1, t)); ctx.fillStyle = `rgba(6,4,3,${1 - fade})`; ctx.fillRect(0, 0, W, H);
}
const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tctx = tmpC.getContext('2d');
window.renderFrame = fr => {
  const FPS = window.FPS || 30, t = fr / FPS, fr30 = Math.floor(fr * 30 / FPS), i = shotIndex(t), s = SH[i], D = s.dur || (i > 0 ? 0.34 : 0), u = (t - s.a) / (D || 1);
  ctx.clearRect(0, 0, W, H);
  if (i > 0 && s.dis !== false && u >= 0 && u < 1) {
    FORCE = i - 1; const te = s.a - 0.01 + (t - s.a) * 0.35; renderScene(te); drawCounters(te); const g0 = ST.grade; tctx.clearRect(0, 0, W, H); tctx.drawImage(cv, 0, 0); FORCE = null;
    ctx.clearRect(0, 0, W, H); renderScene(t); if (!window.NOCAP) drawCounters(t); const e = u * u * (3 - 2 * u); ctx.save(); ctx.globalAlpha = 1 - e; ctx.drawImage(tmpC, 0, 0); ctx.restore();
  } else { renderScene(t); if (!window.NOCAP) drawCounters(t); }
  post(t, fr30); if (!window.NOCAP) drawCaption(t);
};
window.getJpeg = () => cv.toDataURL('image/jpeg', 0.92);
window.R9_DURATION = DUR;
