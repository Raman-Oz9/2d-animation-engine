// 3D layer: real three.js models rendered offscreen (transparent) and composited into the 2D film. 1 unit = 1 metre.
'use strict';
const V3 = { ok: false, R: null, scenes: {} };
function v3Init() {
  if (V3.R || !window.THREE) return !!V3.R;
  try {
    const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
    V3.R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    V3.R.setSize(1080, 1920, false); V3.R.setClearColor(0x000000, 0); V3.cv = cv; V3.ok = true;
  } catch (e) { V3.R = null; V3.ok = false; }
  return V3.ok;
}
function v3Toon(THREE_, col, map) { const gm = document.createElement('canvas'); gm.width = 5; gm.height = 1; const g = gm.getContext('2d'); ['#4a4a52', '#85858f', '#bdbdc6', '#e6e6ee', '#ffffff'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i, 0, 1, 1); }); const tx = new THREE.CanvasTexture(gm); tx.minFilter = tx.magFilter = THREE.NearestFilter; V3.grad = V3.grad || tx; return new THREE.MeshToonMaterial({ color: col, gradientMap: V3.grad, map: map || null }); }
function v3Ink(w) { const m = new THREE.MeshBasicMaterial({ color: 0x12141a, side: THREE.BackSide }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * ' + w.toFixed(3) + ';'); }; return m; }
function v3Spline(pts, n) { const c = new THREE.SplineCurve(pts.map(p => new THREE.Vector2(p[0], p[1]))); return c.getPoints(n); }
function v3Fuselage() { // r(y) profile, y=0 tail ... 36 nose; lathe, rotated so the nose points to +x
  const prof = v3Spline([[.05, 0], [.3, .5], [.55, 2.2], [.95, 5], [1.35, 8], [1.64, 11], [1.7, 14], [1.7, 28], [1.66, 29.6], [1.56, 31], [1.36, 32.5], [1.06, 33.9], [.68, 35], [.3, 35.7], [.0, 36]], 90);
  const geo = new THREE.LatheGeometry(prof, 96); geo.rotateZ(-Math.PI / 2); geo.translate(-18, 0, 0); geo.computeVertexNormals(); return geo;
}
function v3Livery(accent, belly) { // texture: u around (0:+z side, .25 belly, .5 -z side, .75 top), v along (0 tail .. 1 nose)
  const W = 2048, H = 4096, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), Y = v => (1 - v) * H, U = u => u * W;
  g.fillStyle = '#f4f6fa'; g.fillRect(0, 0, W, H);
  const grd = g.createLinearGradient(U(.12), 0, U(.38), 0); grd.addColorStop(0, 'rgba(150,160,180,0)'); grd.addColorStop(.25, 'rgba(150,160,180,.85)'); grd.addColorStop(.75, 'rgba(150,160,180,.85)'); grd.addColorStop(1, 'rgba(150,160,180,0)'); g.fillStyle = grd; g.fillRect(U(.1), 0, U(.3), H);
  for (const [a, b, col] of [[0, .047, (accent || '#2a5fc0')], [.453, .5, (accent || '#2a5fc0')], [.052, .06, '#9ad0ff'], [.44, .448, '#9ad0ff']]) { g.fillStyle = col; g.fillRect(U(a), 0, U(b - a), H); }
  const win = (u, v) => { g.fillStyle = '#16203a'; g.beginPath(); g.ellipse(U(u), Y(v), 26, 54, 0, 0, 6.2832); g.fill(); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(U(u) - 8, Y(v) - 10, 6, 18, 0, 0, 6.2832); g.fill(); g.strokeStyle = '#aab2c2'; g.lineWidth = 6; g.beginPath(); g.ellipse(U(u), Y(v), 26, 54, 0, 0, 6.2832); g.stroke(); };
  for (let i = 0; i < 36; i++) { const v = (7 + i * .56) / 36; win(.9573, v); win(.5427, v); }
  g.fillStyle = '#16203a'; for (const u of [.94, .56]) { g.beginPath(); g.moveTo(U(u - .012), Y(.935)); g.lineTo(U(u + .012), Y(.935)); g.lineTo(U(u + .014), Y(.968)); g.lineTo(U(u - .012), Y(.975)); g.closePath(); g.fill(); }
  g.strokeStyle = 'rgba(70,80,100,.8)'; g.lineWidth = 6; for (const u of [.9573, .5427]) for (const [v0, v1] of [[29.2, 30.8], [8, 9.4]]) { g.strokeRect(U(u) - 70, Y(v1 / 36), 140, (v1 - v0) / 36 * H); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function v3Sweep(pts, depth) { const sh = new THREE.Shape(); sh.moveTo(...pts[0]); for (const p of pts.slice(1)) sh.lineTo(...p); sh.closePath(); return new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: depth * .18, bevelSize: depth * .18, bevelSegments: 2 }); }
function v3Plane3D() {
  const G = new THREE.Group(), body = new THREE.Group(); G.add(body), body.userData = {};
  const add = (geo, mat, hull, pos, rot, par) => { const m = new THREE.Mesh(geo, mat); pos && m.position.set(...pos); rot && m.rotation.set(...rot); (par || body).add(m); if (hull) { const o = new THREE.Mesh(geo, hull); o.position.copy(m.position); o.rotation.copy(m.rotation); o.scale.copy(m.scale); (par || body).add(o); } return m; };
  const WH = v3Toon(THREE, 0xffffff), ink = v3Ink(.035), inkS = v3Ink(.02);
  add(v3Fuselage(), v3Toon(THREE, 0xffffff, v3Livery()), ink);
  // wings (low, swept): right wing built, left mirrored
  const wingGeo = v3Sweep([[4, 0], [-2.05, 13.6], [-3.95, 13.6], [-2, 0]], .5); wingGeo.rotateX(-Math.PI / 2);
  for (const s of [1, -1]) { const w = new THREE.Group(); const m = add(wingGeo, v3Toon(THREE, 0xdfe3ea), null, [0, 0, 0], null, w); const h = new THREE.Mesh(wingGeo, ink); h.scale.set(1.012, 1.9, 1.012); w.add(h); w.position.set(-1.2, -1.0, 0); if (s > 0) w.scale.z = -1; w.rotation.x = s * .05; body.add(w);
    add(new THREE.BoxGeometry(2.4, .06, 4.2), v3Toon(THREE, 0xb9c0cc), null, [-3.3, -.64, 5.4 * s], null); // flap track fairing strip
    add(new THREE.CylinderGeometry(.55, .55, 1.8, 12), v3Toon(THREE, 0xdfe3ea), inkS, [-1.4, -.9, 1.5 * s], [Math.PI / 2, 0, Math.PI / 2]); }
  // rear engines + pylons
  const ep = v3Spline([[.3, 0], [.5, .4], [.68, 1.5], [.78, 3], [.8, 3.8], [.76, 4.15], [.62, 4.3]], 40), eng = new THREE.LatheGeometry(ep, 40); eng.rotateZ(-Math.PI / 2); eng.translate(-2.15, 0, 0);
  for (const s of [1, -1]) { add(eng, v3Toon(THREE, 0xeef0f4), ink, [-8.5, .8, 2.55 * s]); add(new THREE.CylinderGeometry(.62, .62, .06, 28), new THREE.MeshBasicMaterial({ color: 0x1a1d26 }), null, [-6.37, .8, 2.55 * s], [0, 0, Math.PI / 2]); add(new THREE.ConeGeometry(.3, 1.1, 20), v3Toon(THREE, 0x8a909c), null, [-11.0, .8, 2.55 * s], [0, 0, Math.PI / 2]);
    const py = v3Sweep([[1.8, 0], [-1.9, 0], [-2.3, .7], [1.0, .7]], .18); py.rotateX(-Math.PI / 2); const pm = add(py, v3Toon(THREE, 0xdfe3ea), null, [-8.5, .6, 1.95 * s]); pm.scale.z = 1.0; pm.rotation.x = 0; pm.position.y = .45; }
  // T-tail
  const fin = v3Sweep([[-10.2, .5], [-17.5, .3], [-17.9, 6.4], [-14.7, 6.4]], .36); fin.translate(0, 0, -.18); add(fin, v3Toon(THREE, 0x2a5fc0), ink);
  add(new THREE.BoxGeometry(2.4, .5, .42), v3Toon(THREE, 0xffffff), null, [-15.9, 4.3, 0]);
  const st = v3Sweep([[-14.4, 0], [-17.6, 4.7], [-18.4, 4.7], [-17.4, 0]], .24); st.rotateX(-Math.PI / 2); for (const s of [1, -1]) { const m = add(st, v3Toon(THREE, 0xe4e8ee), null, [0, 6.35, 0]); if (s > 0) m.scale.z = -1; const o = new THREE.Mesh(st, ink); o.position.copy(m.position); o.scale.set(1.01, 1.9, 1.01 * s); body.add(o); }
  // landing gear (hidden unless used)
  const gear = new THREE.Group(); gear.visible = false; G.add(gear); G.userData.gear = gear;
  const gm = v3Toon(THREE, 0x9aa2ae), tm = v3Toon(THREE, 0x2a2a30), leg = (x, z, h) => { add(new THREE.CylinderGeometry(.09, .09, h, 10), gm, null, [x, -1.0 - h / 2 + .2, z], null, gear); for (const dz of [-.3, .3]) add(new THREE.CylinderGeometry(.42, .42, .3, 22), tm, inkS, [x, -1.0 - h + .2, z + dz], [Math.PI / 2, 0, 0], gear); };
  leg(11.5, 0, 1.9); leg(-1.2, 2.5, 2.3); leg(-1.2, -2.5, 2.3);
  G.userData.body = body; return G;
}
function v3Stage(name, build) { if (V3.scenes[name]) return V3.scenes[name]; const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x8a96b8, 1.5)); const dl = new THREE.DirectionalLight(0xfff0e0, 2.6); dl.position.set(-30, 45, 35); sc.add(dl); const rim = new THREE.DirectionalLight(0xffb888, 1.2); rim.position.set(30, 10, -30); sc.add(rim); const o = build(sc); V3.scenes[name] = { sc, o, cam: new THREE.PerspectiveCamera(30, 1080 / 1920, .5, 600) }; return V3.scenes[name]; }
// o: {az, el, dist, fov, look:[x,y,z], bank, pitch, gear (0..1), x, y, s}  az 0 = from the nose side +z; angles in radians
function v3Plane(c, o) {
  if (!v3Init()) return false;
  const big = o.type === 767, S = v3Stage(big ? 'plane767' : 'plane', sc => { const p = big ? v3Plane767() : v3Plane3D(); sc.add(p); return p; }), p = S.o, cam = S.cam;
  p.rotation.set(o.bank || 0, o.yaw || 0, o.pitch || 0); p.userData.gear.visible = (o.gear || 0) > .02; p.userData.gear.scale.y = Math.max(.01, o.gear || 0); p.userData.gear.position.y = (1 - (o.gear || 0)) * (p.userData.gearDrop || 1.0);
  const az = o.az || 0, el = o.el || 0, d = o.dist || 80; cam.fov = o.fov || 30; cam.updateProjectionMatrix();
  const L = o.look || [0, 0, 0]; cam.position.set(L[0] + Math.sin(az) * Math.cos(el) * d, L[1] + Math.sin(el) * d, L[2] + Math.cos(az) * Math.cos(el) * d); cam.lookAt(L[0], L[1], L[2]);
  V3.R.render(S.sc, cam); const s = o.s || 1; c.save(); c.translate(540 + (o.x || 0), 960 + (o.y || 0)); c.scale(s, s); c.drawImage(V3.cv, -540, -960, 1080, 1920); c.restore(); return true;
}

function v3Leaf() { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.clearRect(0, 0, 256, 256); g.fillStyle = '#ffffff'; g.beginPath(); const P = [[0, -100], [18, -60], [48, -70], [38, -22], [84, -34], [64, 8], [92, 22], [30, 50], [34, 74], [6, 66], [6, 112], [-6, 112], [-6, 66], [-34, 74], [-30, 50], [-92, 22], [-64, 8], [-84, -34], [-38, -22], [-48, -70], [-18, -60]]; P.forEach((p, i) => i ? g.lineTo(128 + p[0], 128 + p[1]) : g.moveTo(128 + p[0], 128 + p[1])); g.closePath(); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function v3Plane767() { // twin-aisle Boeing 767-200: 48.5 m, wing engines, conventional tail, red cheatline and tail
  const G = new THREE.Group(), body = new THREE.Group(); G.add(body);
  const add = (geo, mat, hull, pos, rot, par) => { const m = new THREE.Mesh(geo, mat); pos && m.position.set(...pos); rot && m.rotation.set(...rot); (par || body).add(m); if (hull) { const o = new THREE.Mesh(geo, hull); o.position.copy(m.position); o.rotation.copy(m.rotation); o.scale.copy(m.scale); (par || body).add(o); } return m; };
  const ink = v3Ink(.04), inkS = v3Ink(.025), RED = 0xc8202a;
  const fg = v3Fuselage(); fg.scale(1.347, 1.46, 1.46); add(fg, v3Toon(THREE, 0xffffff, v3Livery('#c8202a')), v3Ink(.05));
  const wingGeo = v3Sweep([[6, 0], [-6.5, 22], [-9.5, 22], [-3.5, 0]], .55); wingGeo.rotateX(-Math.PI / 2);
  for (const s of [1, -1]) { const w = new THREE.Group(); add(wingGeo, v3Toon(THREE, 0xdfe3ea), null, [0, 0, 0], null, w); const h = new THREE.Mesh(wingGeo, ink); h.scale.set(1.012, 1.9, 1.012); w.add(h); w.position.set(3, -1.9, 0); if (s > 0) w.scale.z = -1; w.rotation.x = s * .07; body.add(w);
    const ez = 9.5 * s; add(new THREE.BoxGeometry(2.8, 1.3, .28), v3Toon(THREE, 0xdfe3ea), null, [.9, -2.3, ez]); // pylon
    const ep = v3Spline([[.3, 0], [.5, .4], [.68, 1.5], [.78, 3], [.8, 3.8], [.76, 4.15], [.62, 4.3]], 40), eng = new THREE.LatheGeometry(ep, 40); eng.rotateZ(-Math.PI / 2); eng.translate(-2.15, 0, 0); eng.scale(1.4, 1.55, 1.55);
    add(eng, v3Toon(THREE, 0xeef0f4), ink, [.3, -3.3, ez]); add(new THREE.CylinderGeometry(1.2, 1.2, .06, 28), new THREE.MeshBasicMaterial({ color: 0x1a1d26 }), null, [3.2, -3.3, ez], [0, 0, Math.PI / 2]); add(new THREE.ConeGeometry(.45, 1.7, 20), v3Toon(THREE, 0x8a909c), null, [-3.3, -3.3, ez], [0, 0, Math.PI / 2]); }
  const fin = v3Sweep([[-14, 2.2], [-23, 2.0], [-24.6, 13.5], [-19.8, 13.5]], .45); fin.translate(0, 0, -.22); add(fin, v3Toon(THREE, RED), ink);
  const leaf = new THREE.MeshBasicMaterial({ map: v3Leaf(), transparent: true }); for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), leaf); m.position.set(-21.3, 9.0, .26 * s); if (s < 0) m.rotation.y = Math.PI; body.add(m); }
  const st = v3Sweep([[-18.5, 0], [-25.4, 8.2], [-27.6, 8.2], [-23.2, 0]], .3); st.rotateX(-Math.PI / 2); for (const s of [1, -1]) { const m = add(st, v3Toon(THREE, 0xe4e8ee), null, [0, .5, 0]); if (s > 0) m.scale.z = -1; const o = new THREE.Mesh(st, ink); o.position.copy(m.position); o.scale.set(1.01, 1.9, 1.01 * s); body.add(o); }
  const gear = new THREE.Group(); gear.visible = false; G.add(gear); G.userData.gear = gear;
  const gm = v3Toon(THREE, 0x9aa2ae), tm = v3Toon(THREE, 0x2a2a30), leg = (x, z, h, ws) => { add(new THREE.CylinderGeometry(.12, .12, h, 10), gm, null, [x, -2.2 - h / 2, z], null, gear); for (const dz of ws) for (const dx of (z === 0 ? [0] : [-.8, .8])) add(new THREE.CylinderGeometry(.62, .62, .38, 22), tm, inkS, [x + dx, -2.2 - h, z + dz], [Math.PI / 2, 0, 0], gear); };
  leg(17.5, 0, 1.9, [-.28, .28]); leg(-1.5, 5.2, 1.7, [-.3, .3]); leg(-1.5, -5.2, 1.7, [-.3, .3]);
  G.userData.body = body; G.userData.gearDrop = 2.2; return G;
}
