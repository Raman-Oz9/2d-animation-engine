// CLAY STOP-MOTION MINIATURES: real 3D (three.js) sets and clay characters, lit like a handmade miniature, shot at 12 fps with tilt-shift.
// Registers shots as clay_<name>; film.js prefers them when ?style=clay. Units: metres, +z faces the camera.
'use strict';
const CL = { R: null, mats: {}, tex: {}, S: {} };
function clInit() {
  if (CL.R || !window.THREE) return !!CL.R; const w = Math.round(W * SCALE), h = Math.round(H * SCALE), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  CL.R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); CL.R.setSize(w, h, false); CL.R.shadowMap.enabled = true; CL.R.shadowMap.type = THREE.PCFSoftShadowMap;
  CL.R.toneMapping = THREE.ACESFilmicToneMapping; CL.R.toneMappingExposure = 1.05; CL.R.outputColorSpace = THREE.SRGBColorSpace; CL.cv = cv; return true;
}
function clNoise(key, size, oct, fib) {
  if (CL.tex[key]) return CL.tex[key]; const cv = document.createElement('canvas'); cv.width = cv.height = size; const g = cv.getContext('2d'), im = g.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { let v = 0, a = 1, s = 0; for (let o = 0; o < oct; o++) { const f = 4 << o; v += a * noise2(x / size * f, y / size * f, f); s += a; a *= .5; } v /= s; if (fib) v = v * .6 + hash(x * 7 + y * 131) * .4; const k = 120 + v * 135; const i = (y * size + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = k; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; return CL.tex[key] = t;
}
function noise2(x, y, per) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, h = (a, b) => hash(((a % per) + per) % per * 57 + ((b % per) + per) % per * 131 + per), u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v); }
function clM(col, o = {}) { const k = col + JSON.stringify(o); if (CL.mats[k]) return CL.mats[k]; const m = new THREE.MeshStandardMaterial({ color: col, roughness: o.rough === undefined ? .82 : o.rough, metalness: 0, bumpMap: o.nobump ? null : clNoise(o.fib ? 'fib' : 'clay', 256, 4, o.fib), bumpScale: o.fib ? 2.2 : 1.6, emissive: o.em || 0x000000, emissiveIntensity: o.emi || 1 }); if (o.rep && m.bumpMap) { } return CL.mats[k] = m; }
const clMesh = (geo, mat, p, par, sh = true) => { const m = new THREE.Mesh(geo, mat); if (p) m.position.set(...p); m.castShadow = sh; m.receiveShadow = true; par && par.add(m); return m; };
const clBox = (w, h, d, col, p, par, o) => clMesh(new THREE.BoxGeometry(w, h, d), clM(col, o), p, par);
const clSph = (r, col, p, par, sc, o) => { const m = clMesh(new THREE.SphereGeometry(r, 28, 20), clM(col, o), p, par); if (sc) m.scale.set(...sc); return m; };
const clCap = (r, l, col, p, par, o) => clMesh(new THREE.CapsuleGeometry(r, l, 6, 16), clM(col, o), p, par);
function clSky(stops) { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); stops.forEach(([u, col]) => gr.addColorStop(u, col)); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; return m; }
function clText(lines, o = {}) { const cv = document.createElement('canvas'); cv.width = o.w || 512; cv.height = o.h || 512; const g = cv.getContext('2d'); g.fillStyle = o.bg || '#f4e4a8'; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = o.fg || '#3a2a18'; g.textAlign = 'center'; g.font = (o.font || '700 44px Anton, Impact, sans-serif'); lines.forEach(([ln, y, col, f]) => { if (col) g.fillStyle = col; if (f) g.font = f; g.fillText(ln, cv.width / 2, y); }); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { t, cv, g }; }
// ---------- people ----------
function clPerson(o) {
  const G = new THREE.Group(), J = { G }, sk = o.skin || 0xf0bf98, SM = clM(sk, { rough: .7 }), cloth = clM(o.cloth || 0x6a5a8a, { fib: true, rough: .95 }), cloth2 = clM(o.cloth2 || o.cloth || 0x4a3a6a, { fib: true, rough: .95 }), dark = clM(0x1a120e, { rough: .5 });
  J.hips = new THREE.Group(); J.hips.position.y = .83; G.add(J.hips); clSph(.17, o.pants || o.cloth || 0x4a3a5a, [0, 0, 0], J.hips, [1, .75, .9], { fib: true });
  J.torso = new THREE.Group(); J.torso.position.y = .04; J.hips.add(J.torso); clMesh(new THREE.CapsuleGeometry(.165, .3, 8, 20), cloth, [0, .27, 0], J.torso).scale.set(1, 1, .82);
  if (o.woman) { clSph(.21, o.cloth2 || 0x6a5a8a, [0, .5, -.02], J.torso, [1.2, .55, .9], { fib: true }); } else { clBox(.07, .26, .02, 0xf0ead8, [0, .36, .135], J.torso); const tie = clBox(.04, .2, .02, o.tie || 0xa83a3a, [0, .32, .145], J.torso); }
  clMesh(new THREE.CylinderGeometry(.06, .07, .1, 14), SM, [0, .58, 0], J.torso, false);
  J.head = new THREE.Group(); J.head.position.set(0, .63, 0); J.torso.add(J.head);
  const hd = clSph(.19, sk, [0, .19, 0], J.head, [1, 1.1, 1.02], { rough: .7 });
  clSph(.038, sk - 0x101008, [0, .165, .19], J.head, [1, .9, 1], { rough: .7 }); [-1, 1].forEach(s => { clSph(.03, 0x120c0c, [s * .075, .225, .165], J.head, [1, 1.1, .6], { rough: .25, nobump: true }); clSph(.007, 0xffffff, [s * .075 + .008, .233, .187], J.head, null, { rough: .2, nobump: true }); clSph(.05, 0xe89a8a, [s * .12, .15, .14], J.head, [1, .7, .35], { rough: 1 }); clSph(.045, sk, [s * .19, .19, 0], J.head, [.5, 1, .8], { rough: .7 }); });
  J.brows = [-1, 1].map(s => { const b = clMesh(new THREE.CapsuleGeometry(.009, .06, 3, 8), clM(o.brow || 0x4a3a30, { nobump: true }), [s * .075, .27, .175], J.head); b.rotation.z = Math.PI / 2; b.userData.s = s; return b; });
  J.mouth = clMesh(new THREE.TorusGeometry(.04, .0075, 8, 20, Math.PI), clM(0x8a2a28, { nobump: true, rough: .5 }), [0, .105, .183], J.head, false); J.mouth.rotation.z = Math.PI;
  if (o.glasses) [-1, 1].forEach(s => { const r = clMesh(new THREE.TorusGeometry(.048, .005, 8, 24), clM(0x2a1a10, { nobump: true }), [s * .075, .225, .185], J.head, false); }), clBox(.04, .006, .006, 0x2a1a10, [0, .235, .19], J.head);
  if (o.hair === 'bun') { const h = clMesh(new THREE.SphereGeometry(.2, 28, 18, 0, TAU, 0, 1.75), clM(o.hairCol || 0xc8c8cc, { fib: true }), [0, .2, -.01], J.head); h.scale.set(1.02, 1.1, 1.04); clSph(.085, o.hairCol || 0xc8c8cc, [0, .39, -.12], J.head, null, { fib: true }); }
  if (o.hair === 'cap') { clMesh(new THREE.CylinderGeometry(.2, .21, .09, 28), clM(o.hat || 0x6a5a3a, { fib: true }), [0, .36, 0], J.head); clMesh(new THREE.SphereGeometry(.2, 24, 12, 0, TAU, 0, 1.2), clM(o.hat || 0x6a5a3a, { fib: true }), [0, .33, 0], J.head).scale.set(1, .5, 1.05); const pk = clBox(.22, .015, .14, o.hat || 0x6a5a3a, [0, .33, .22], J.head); pk.rotation.x = .25; clSph(.05, 0xb0a090, [-.18, .12, -.03], J.head, [.6, 1, .8], { fib: true }); clSph(.05, 0xb0a090, [.18, .12, -.03], J.head, [.6, 1, .8], { fib: true }); }
  const arm = s => { const A = new THREE.Group(); A.position.set(s * .205, .5, 0); J.torso.add(A); clCap(.055, .2, o.cloth || 0x6a5a8a, [0, -.15, 0], A, { fib: true }); const E = new THREE.Group(); E.position.y = -.29; A.add(E); clCap(.05, .2, o.cloth || 0x6a5a8a, [0, -.15, 0], E, { fib: true }); clSph(.062, sk, [0, -.33, 0], E, [1, 1.05, .8], { rough: .7 }); return [A, E]; };
  [J.aL, J.eL] = arm(-1); [J.aR, J.eR] = arm(1);
  const leg = s => { const L = new THREE.Group(); L.position.set(s * .09, -.02, 0); J.hips.add(L); clCap(.082, .28, o.pants || 0x3a3a4a, [0, -.19, 0], L, { fib: true }); const K = new THREE.Group(); K.position.y = -.38; L.add(K); clCap(.07, .28, o.pants || 0x3a3a4a, [0, -.19, 0], K, { fib: true }); clSph(.075, 0x2a1a12, [0, -.4, .05], K, [1, .62, 1.75], { rough: .55 }); return [L, K]; };
  [J.lL, J.kL] = leg(-1); [J.lR, J.kR] = leg(1);
  if (o.woman) { J.skirt = clMesh(new THREE.CylinderGeometry(.19, .4, .62, 28, 1, true), new THREE.MeshStandardMaterial({ color: o.cloth2 || 0x6a5a8a, roughness: .95, bumpMap: clNoise('fib', 256, 4, true), bumpScale: 2, side: THREE.DoubleSide }), [0, -.26, 0], J.hips); J.lap = new THREE.Group(); J.hips.add(J.lap); J.lap.visible = false; const lp = clBox(.34, .1, .62, o.cloth2 || 0x6a5a8a, [0, .0, .3], J.lap, { fib: true }); const dr = clBox(.34, .46, .08, o.cloth2 || 0x6a5a8a, [0, -.24, .62], J.lap, { fib: true }); }
  J.person = true; return J;
}
// pose: {sit, lean, head:[x,y,z], aL:[x,y,z], eL:x, aR, eR, mouth:-1..1, brow:-1..1, hips:[x,y,z], walk:phase}
function clPose(J, P, t) {
  const q = Math.floor(t * 12), jit = k => (hash(q * 13 + k * 7 + 3) - .5) * .025, br = Math.sin(t * 1.9) * .006;
  J.hips.position.set(P.hips ? P.hips[0] : 0, P.sit ? P.sit : .83 + br, P.hips ? P.hips[2] : 0); J.hips.rotation.y = P.turn || 0;
  J.torso.rotation.set((P.lean || 0) + jit(1), jit(2), jit(3)); J.head.rotation.set((P.head ? P.head[0] : 0) + jit(4), (P.head ? P.head[1] : 0) + jit(5), (P.head ? P.head[2] : 0) + jit(6));
  const A = (g, v, k) => g.rotation.set((v ? v[0] : 0) + jit(k), (v ? v[1] : 0) + jit(k + 1), (v ? v[2] : 0));
  A(J.aL, P.aL, 7); A(J.aR, P.aR, 9); J.eL.rotation.x = (P.eL || 0) + jit(11); J.eR.rotation.x = (P.eR || 0) + jit(12);
  if (P.sit) { [J.lL, J.lR].forEach(l => l.rotation.set(-Math.PI / 2 + .04, 0, 0)); [J.kL, J.kR].forEach(k => k.rotation.set(Math.PI / 2 - .04, 0, 0)); if (J.skirt) { J.skirt.visible = false; J.lap.visible = true; } }
  else { const w = P.walk === undefined ? null : P.walk; if (w === null) { [J.lL, J.lR, J.kL, J.kR].forEach(g => g.rotation.set(0, 0, 0)); } else { const s = Math.sin(w), c2 = Math.cos(w); J.lL.rotation.x = s * .5; J.lR.rotation.x = -s * .5; J.kL.rotation.x = Math.max(0, -c2) * .8; J.kR.rotation.x = Math.max(0, c2) * .8; J.aL.rotation.x += -s * .4; J.aR.rotation.x += s * .4; J.hips.position.y += Math.abs(Math.cos(w)) * .03; } if (J.skirt) { J.skirt.visible = true; J.lap.visible = false; } }
  const m = P.mouth === undefined ? .3 : P.mouth, b = P.brow || 0; J.mouth.rotation.z = m >= 0 ? Math.PI : 0; J.mouth.scale.set(.5 + Math.abs(m) * .7, .3 + Math.abs(m), 1); J.mouth.position.y = .105 + (m >= 0 ? 0 : -.01);
  J.brows.forEach(br2 => { br2.rotation.z = Math.PI / 2 + br2.userData.s * -b * .45; br2.position.y = .27 + Math.abs(b) * .012; });
}
// ---------- world pieces ----------
function clHouse(par, x, z, w, d, h, wall, roof, o = {}) {
  const G = new THREE.Group(); G.position.set(x, 0, z); par.add(G); clBox(w, h, d, wall, [0, h / 2, 0], G);
  const sh = new THREE.Shape(); sh.moveTo(-w / 2 - .25, 0); sh.lineTo(w / 2 + .25, 0); sh.lineTo(0, w * .34); sh.closePath(); const rg = new THREE.ExtrudeGeometry(sh, { depth: d + .5, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3 }); const rf = clMesh(rg, clM(roof, { fib: true }), [0, h, -d / 2 - .25], G);
  clBox(.32, .9, .32, 0x8a4a3a, [w * .28, h + w * .26, -d * .15], G); const win = (wx, wy) => { clBox(.62, .72, .06, 0xf4ecd6, [wx, wy, d / 2 + .01], G); const gl = clBox(.5, .6, .05, o.lit ? 0xffc060 : 0x7a9ab0, [wx, wy, d / 2 + .04], G, o.lit ? { em: 0xff9a30, emi: 1.4, nobump: true } : { rough: .3 }); clBox(.05, .6, .06, 0xf4ecd6, [wx, wy, d / 2 + .06], G); clBox(.5, .05, .06, 0xf4ecd6, [wx, wy, d / 2 + .06], G); };
  win(-w * .28, h * .56); if (!o.nowin2) win(w * .28, h * .56); clBox(.7, 1.3, .06, o.door || 0x6a3a2a, [0, .65, d / 2 + .02], G); return G;
}
const clTree = (par, x, z, s = 1, col = 0x3a7a3a) => { const G = new THREE.Group(); G.position.set(x, 0, z); G.scale.setScalar(s); par.add(G); clMesh(new THREE.CylinderGeometry(.12, .18, 1.2, 10), clM(0x6a4a2a), [0, .6, 0], G); [[0, 1.7, 0, .9], [.4, 1.3, .1, .6], [-.35, 1.4, -.1, .65]].forEach(([a, b, c2, r]) => clSph(r, col, [a, b, c2], G)); return G; };
function clGround(par, col, size = 120) { const m = clMesh(new THREE.PlaneGeometry(size, size), clM(col, { rough: 1 }), [0, 0, 0], par, false); m.rotation.x = -Math.PI / 2; m.material = m.material.clone(); m.material.bumpMap = clNoise('clay', 256, 4); m.material.bumpMap.repeat.set(40, 40); return m; }
function clHills(par, cols, z) { cols.forEach((c, i) => { for (let k = 0; k < 7; k++) { const m = clSph(1, c, [-60 + k * 22 + hash(k + i * 9) * 8, -3, z - i * 12], par, [20 + hash(k) * 8, 6 + hash(k + 4) * 5 + i * 2, 12], { rough: 1 }); m.castShadow = false; } }); }
function clCam(S, t, d, A, B, drift = .02) { const u = ease(clamp(t / d)), p = A.p.map((v, i) => lerp(v, B.p[i], u)), l = A.l.map((v, i) => lerp(v, B.l[i], u)); S.cam.position.set(p[0] + (noise(t * .5 + 1) - .5) * drift, p[1] + (noise(t * .43 + 9) - .5) * drift, p[2]); S.cam.lookAt(l[0], l[1], l[2]); S.cam.fov = lerp(A.f || 40, B.f || 40, u); S.cam.updateProjectionMatrix(); }
function clStage(name, build) { if (CL.S[name]) return CL.S[name]; const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / H, .1, 600); const S = { scene: sc, cam }; build(S, sc); return CL.S[name] = S; }
function clKey(sc, col, int, pos, ext = 12, tgt = [0, 0, 0]) { const l = new THREE.DirectionalLight(col, int); l.position.set(...pos); l.target.position.set(...tgt); sc.add(l.target); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); const c = l.shadow.camera; c.left = -ext; c.right = ext; c.top = ext; c.bottom = -ext; c.near = .5; c.far = 80; l.shadow.bias = -.0004; l.shadow.radius = 5; sc.add(l); return l; }
function clLamp(sc, col, int, pos, shadow = true) { const l = new THREE.PointLight(col, int, 0, 2); l.position.set(...pos); if (shadow) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.0008; l.shadow.radius = 6; } sc.add(l); return l; }
function clDraw(c, S, t) { clInit(); CL.R.render(S.scene, S.cam); c.drawImage(CL.cv, 0, 0, W, H); }
function clTilt(c) { // tilt-shift: soften the top and bottom bands like a macro lens
  if (!CL.tmp) { CL.tmp = document.createElement('canvas'); CL.tmp.width = c.canvas.width; CL.tmp.height = c.canvas.height; } const k = CL.tmp, g = k.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, k.width, k.height); g.filter = `blur(${Math.round(7 * SCALE)}px)`; g.drawImage(c.canvas, 0, 0); g.filter = 'none';
  g.globalCompositeOperation = 'destination-in'; const m = g.createLinearGradient(0, 0, 0, k.height); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(.24, 'rgba(0,0,0,0)'); m.addColorStop(.62, 'rgba(0,0,0,0)'); m.addColorStop(.95, 'rgba(0,0,0,1)'); g.fillStyle = m; g.fillRect(0, 0, k.width, k.height);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(k, 0, 0); c.restore();
}
// ---------- scenes ----------
function clFly(S, sc, n, col, area) { S.fl = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), new THREE.MeshBasicMaterial({ color: col })); sc.add(m); S.fl.push(m); } S.flArea = area; }
function clFlyUpd(S, t) { S.fl && S.fl.forEach((m, i) => { const a = S.flArea; m.position.set(a[0] + Math.sin(t * .4 + i * 2.1) * a[3] + hash(i) * a[3], a[1] + Math.sin(t * .7 + i) * .5 + hash(i + 3) * .8, a[2] + Math.cos(t * .33 + i * 1.7) * a[3]); m.material.color.setScalar(.6 + .4 * Math.sin(t * 3 + i)); m.material.color.multiply(new THREE.Color(1, .9, .4)); }); }
function clPorchStage() { return clStage('porch', (S, sc) => {
  sc.background = null; sc.add(clSky([[0, '#05071c'], [.5, '#1a1840'], [.75, '#4a2a5a'], [1, '#a05a60']])); sc.fog = new THREE.Fog(0x241a3c, 14, 60); sc.add(new THREE.HemisphereLight(0x5a6aa8, 0x2a2438, .9));
  clGround(sc, 0x2f5a3a); clHills(sc, [0x1c2a4a, 0x15203a], -40); const moon = new THREE.Mesh(new THREE.SphereGeometry(4, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff2cc, fog: false })); moon.position.set(-30, 26, -80); sc.add(moon);
  const st = []; for (let i = 0; i < 160; i++) st.push((hash(i) - .5) * 400, 20 + hash(i + 5) * 120, -140 - hash(i + 9) * 120); const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(st, 3)); sc.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xfff4d8, size: 1.6, fog: false }))); 
  clKey(sc, 0x8aa0ff, .9, [-8, 14, 8], 12, [1, 0, -2]);
  clHouse(sc, -3, -3, 5.6, 4, 2.7, 0xe8d8b0, 0x9a3a30, { lit: true }); clBox(4.2, .22, 3.2, 0x8a5a30, [2.2, .11, -2.2], sc); for (const [x, z] of [[4.1, -.7], [4.1, -3.6], [.3, -.7]]) clBox(.14, 2.4, .14, 0xe8d8b0, [x, 1.3, z], sc); const pr = clBox(4.5, .12, 3.5, 0x9a3a30, [2.2, 2.55, -2.2], sc); pr.rotation.x = .05;
  clLamp(sc, 0xffc070, 38, [.55, 2.1, -.9]); clSph(.13, 0xfff0b8, [.55, 2.1, -.9], sc, null, { em: 0xffd070, emi: 2, nobump: true }); clMesh(new THREE.CylinderGeometry(.01, .01, .45, 6), clM(0x2a1a10, { nobump: true }), [.55, 2.35, -.9], sc);
  clLamp(sc, 0xff9a40, 10, [-3, 1.5, -.2], false); S.chair = new THREE.Group(); S.chair.position.set(2, 0, -1.7); sc.add(S.chair); const ch = S.chair; clBox(.62, .06, .6, 0x7a4a28, [0, .45, 0], ch); const bk = clBox(.62, .8, .05, 0x7a4a28, [0, .9, -.28], ch); bk.rotation.x = -.12; [-1, 1].forEach(s => { clBox(.05, .5, .05, 0x7a4a28, [s * .3, .25, .25], ch); clBox(.05, .5, .05, 0x7a4a28, [s * .3, .25, -.25], ch); clBox(.05, .05, .6, 0x7a4a28, [s * .3, .62, 0], ch); const r = clMesh(new THREE.TorusGeometry(.7, .025, 6, 20, 1.2), clM(0x7a4a28), [s * .3, .72, 0], ch); r.rotation.set(0, Math.PI / 2, Math.PI + .9 - 0 ); r.rotation.z = Math.PI * 1.5 - .6; });
  S.ag = clPerson({ woman: true, cloth: 0x9a86b8, cloth2: 0x7a66a0, hair: 'bun', glasses: true, skin: 0xf0c8a4, pants: 0x4a3a5a }); S.ag.G.position.set(0, 0, .02); S.chair.add(S.ag.G); S.ag.G.scale.setScalar(.92);
  S.let = clBox(.2, .01, .28, 0xf6ead0, [0, .8, .55], sc, { nobump: true }); clFly(S, sc, 16, 0xffe080, [0, .9, 1, 4]);
}); }
function clay_porch(c, t, d, T) {
  const S = clPorchStage(), q = Math.floor(t * 12) / 12; clCam(S, q, d, { p: [-.6, 1.75, 8.6], l: [-.6, 1.2, -2], f: 42 }, { p: [2.7, 1.25, 3.3], l: [2.0, 1.0, -1.6], f: 38 });
  const ag = S.ag, rock = Math.sin(t * 1.5) * .03; S.chair.rotation.z = 0; S.chair.rotation.x = rock * .3; clPose(ag, { sit: .56, lean: .12 + rock, head: [.35, -.15, .02], aL: [-1.0, .2, .1], eL: -1.3, aR: [-.95, -.25, -.1], eR: -1.3, mouth: .5, brow: .2 }, t); S.let.position.set(.02, .98, .38); S.let.rotation.x = .8;
  clFlyUpd(S, t); clDraw(c, S, t);
}
function clLettersStage() { return clStage('letters', (S, sc) => {
  sc.add(clSky([[0, '#14143c'], [.5, '#7a3a62'], [.85, '#e8886a'], [1, '#ffc078']])); sc.fog = new THREE.Fog(0xb86a70, 14, 70); sc.add(new THREE.HemisphereLight(0xffc0a0, 0x3a2a48, .8)); clGround(sc, 0x3a5a38); clHills(sc, [0x5a3a68, 0x3a2a52], -50);
  const road = clMesh(new THREE.PlaneGeometry(2.4, 80), clM(0xa88458, { rough: 1 }), [0, .01, -20], sc, false); road.rotation.x = -Math.PI / 2; const moon = new THREE.Mesh(new THREE.SphereGeometry(12, 32, 20), new THREE.MeshBasicMaterial({ color: 0xfff0c8, fog: false })); moon.position.set(4, 9, -75); sc.add(moon);
  clKey(sc, 0xffb070, 2.4, [6, 7, -14], 10, [0, 0, 0]); clKey(sc, 0x8a8aff, .5, [-6, 8, 8], 10, [0, 0, 0]);
  clBox(.14, 1.3, .14, 0x6a4a2a, [0, .65, 0], sc); const mb = new THREE.Group(); mb.position.set(0, 1.45, 0); sc.add(mb); clBox(.34, .26, .62, 0x3a5aa8, [0, 0, 0], mb); const arc = clMesh(new THREE.CylinderGeometry(.17, .17, .62, 20, 1, false, 0, Math.PI), clM(0x3a5aa8), [0, .13, 0], mb); arc.rotation.set(Math.PI / 2, 0, Math.PI / 2); const fl = clBox(.04, .26, .06, 0xcc3a3a, [.2, .2, -.1], mb);
  [[-3, 5], [3.5, 3], [5, -4], [-5, -6], [7, 8]].forEach(([x, z], i) => clTree(sc, x, z, 1.4 + i * .1, 0x3a6a3a)); S.env = []; for (let i = 0; i < 24; i++) { const m = clBox(.22, .012, .15, 0xf6ead0, [0, 5, 0], sc, { nobump: true }); clSph(.02, 0xc83a3a, [0, .01, 0], m); S.env.push(m); }
}); }
function clay_letters(c, t, d, T) {
  const S = clLettersStage(), q = Math.floor(t * 12) / 12; clCam(S, q, d, { p: [.9, .55, 5.4], l: [0, 1.1, 0], f: 40 }, { p: [-.6, .85, 3.3], l: [0, .8, 0], f: 36 });
  S.env.forEach((m, i) => { const t0 = .1 + i * (d - .5) / 24, u = clamp((q - t0) / .4); if (q < t0) { m.visible = false; return; } m.visible = true; const e = u * u; m.position.set(lerp(-.3 + hash(i) * .6, (hash(i + 3) - .5) * 1.0, 1), lerp(4, .03 + (i % 6) * .014, e), lerp(.1, .4 + hash(i + 7) * .7, 1)); m.rotation.set(u < 1 ? (1 - u) * 2 : 0, (hash(i) - .5) * 3, 0); }); clDraw(c, S, t);
}
function clPhotoStage() { return clStage('photo', (S, sc) => {
  sc.background = new THREE.Color(0x1a0e0a); sc.fog = new THREE.Fog(0x1a0e0a, 6, 16); sc.add(new THREE.HemisphereLight(0x6a5a7a, 0x2a1a12, .55));
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), (() => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = '#7a4a3a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#86523f' : '#6e4234'; g.fillRect(i * 32, 0, 32, 256); } g.fillStyle = 'rgba(200,150,100,.12)'; for (let i = 0; i < 40; i++) g.fillRect(hash(i) * 256, hash(i + 3) * 256, 3, 3); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return new THREE.MeshStandardMaterial({ map: t, roughness: .95, bumpMap: clNoise('clay', 256, 4), bumpScale: 1 }); })()); wall.position.set(0, 2, -2); wall.receiveShadow = true; sc.add(wall);
  const fl = clMesh(new THREE.PlaneGeometry(14, 10), clM(0x4a2a18, { rough: .9 }), [0, 0, 2], sc, false); fl.rotation.x = -Math.PI / 2; clBox(2.4, .08, .8, 0x6a3a1e, [0, .95, -1.6], sc); clBox(.1, .95, .1, 0x5a2e16, [-1.1, .47, -1.35], sc); clBox(.1, .95, .1, 0x5a2e16, [1.1, .47, -1.35], sc);
  clKey(sc, 0xffd8a0, 1.2, [-5, 6, 4], 5, [0, 1.4, -1.8]); const fm = new THREE.Group(); fm.position.set(0, 1.62, -1.78); fm.rotation.x = -.1; sc.add(fm); clBox(.84, 1.08, .07, 0x3a1e0e, [0, 0, 0], fm); clBox(.7, .94, .05, 0xc8a060, [0, 0, .03], fm);
  const pc = document.createElement('canvas'); pc.width = 420; pc.height = 560; const g = pc.getContext('2d'); const gr = g.createRadialGradient(210, 260, 40, 210, 280, 340); gr.addColorStop(0, '#f2e2b8'); gr.addColorStop(1, '#a8885a'); g.fillStyle = gr; g.fillRect(0, 0, 420, 560); g.fillStyle = '#5a6a3a'; g.beginPath(); g.moveTo(40, 560); g.quadraticCurveTo(60, 400, 210, 390); g.quadraticCurveTo(360, 400, 380, 560); g.fill(); g.fillStyle = '#e8b890'; g.beginPath(); g.ellipse(210, 280, 78, 96, 0, 0, TAU); g.fill(); g.fillStyle = '#5a6a3a'; g.beginPath(); g.ellipse(210, 214, 88, 52, 0, Math.PI, TAU); g.fill(); g.fillRect(124, 206, 172, 30); g.beginPath(); g.moveTo(130, 224); g.lineTo(60, 240); g.lineTo(130, 236); g.fill(); g.fillStyle = '#2a1a10'; g.beginPath(); g.arc(180, 285, 7, 0, TAU); g.arc(240, 285, 7, 0, TAU); g.fill(); g.strokeStyle = '#7a3a30'; g.lineWidth = 6; g.beginPath(); g.arc(210, 322, 26, .2, Math.PI - .2); g.stroke(); g.fillStyle = 'rgba(210,120,100,.5)'; g.beginPath(); g.arc(160, 316, 16, 0, TAU); g.arc(260, 316, 16, 0, TAU); g.fill();
  const tx = new THREE.CanvasTexture(pc); tx.colorSpace = THREE.SRGBColorSpace; const pic = new THREE.Mesh(new THREE.PlaneGeometry(.62, .84), new THREE.MeshStandardMaterial({ map: tx, roughness: .9 })); pic.position.set(0, 0, .06); fm.add(pic);
  const rb = clBox(.07, .5, .02, 0x0a0a0a, [-.3, .3, .09], fm); rb.rotation.z = .65; clBox(.2, .06, .02, 0x0a0a0a, [-.36, .45, .09], fm);
  const cd = clMesh(new THREE.CylinderGeometry(.05, .055, .3, 16), clM(0xf4e8c8), [.82, 1.14, -1.55], sc); S.flame = clSph(.035, 0xffe080, [.82, 1.34, -1.55], sc, [.7, 1.8, .7], { em: 0xffb030, emi: 3, nobump: true }); S.cl = clLamp(sc, 0xffaa50, 7, [.82, 1.4, -1.45]); S.cl.shadow.mapSize.set(512, 512);
}); }
function clay_photo(c, t, d, T) {
  const S = clPhotoStage(), q = Math.floor(t * 12) / 12, td = T.at('dead'); clCam(S, q, d, { p: [0, 1.5, 2.6], l: [0, 1.5, -1.8], f: 38 }, { p: [.1, 1.58, .9], l: [.1, 1.55, -1.8], f: 36 }, .015);
  S.flame.scale.set(.7, 1.8 + Math.sin(q * 25) * .3, .7); S.cl.intensity = 6.5 + Math.sin(q * 31) * 1.2 + Math.sin(q * 17) * .8; clDraw(c, S, t);
  const cd = ease(seg(t, td - .1, td + .8)); c.save(); c.globalAlpha = .45 * cd; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore(); fxSlam(c, 'DEAD SINCE THE WAR', 540, 330, t - td, 76, '#ff9a8a');
}
function clVillageStage() { return clStage('village', (S, sc) => {
  sc.add(clSky([[0, '#4a4a98'], [.45, '#e8708c'], [.8, '#ffb888'], [1, '#ffd890']])); sc.fog = new THREE.Fog(0xf0a888, 20, 120); sc.add(new THREE.HemisphereLight(0xffc8b0, 0x6a5a68, .9)); clGround(sc, 0x5a8a48, 200); clHills(sc, [0x8a5a88, 0x6a4a78], -70);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(9, 28, 18), new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false })); sun.position.set(-26, 6, -110); sc.add(sun); clKey(sc, 0xffc080, 3.2, [-26, 8, -20], 30, [0, 0, -4]);
  const road = clMesh(new THREE.PlaneGeometry(3, 60), clM(0xb08c60, { rough: 1 }), [0, .01, 2], sc, false); road.rotation.x = -Math.PI / 2; const cols = [[0xe8d4a8, 0x9a3a30], [0xd8b88a, 0x5a4a6a], [0xf0e0c0, 0x8a5a30], [0xe0c8a0, 0x9a3a30], [0xd8c8b0, 0x6a5a40]];
  for (let i = 0; i < 9; i++) clHouse(sc, -20 + i * 5.2 + hash(i) * 1.2, -7 - hash(i + 3) * 3, 3.4 + hash(i + 1), 3, 2.2 + hash(i + 2) * .5, cols[i % 5][0], cols[i % 5][1], { lit: i % 2 == 0, nowin2: false });
  const ch = new THREE.Group(); ch.position.set(-30, 0, -9); sc.add(ch); clBox(3, 5, 3, 0xd8d0c0, [0, 2.5, 0], ch); const sp = clMesh(new THREE.ConeGeometry(1.8, 6, 4), clM(0x5a4a5a), [0, 8, 0], ch); sp.rotation.y = Math.PI / 4; clBox(.1, 1.2, .1, 0xc8b060, [0, 11.4, 0], ch); clBox(.6, .1, .1, 0xc8b060, [0, 11.2, 0], ch);
  for (let i = 0; i < 14; i++) clTree(sc, -26 + i * 4.4 + hash(i) * 2, -3 + hash(i + 7) * 4 - (i % 3) * 6, 1.1 + hash(i) * .6, i % 2 ? 0x3a7a3a : 0x5a8a3a); S.sm = []; for (let i = 0; i < 12; i++) { const m = clSph(.3, 0xe8dcd8, [0, 0, 0], sc, null, { rough: 1 }); m.castShadow = false; S.sm.push(m); }
  S.birds = []; for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.ConeGeometry(.12, .5, 3), new THREE.MeshBasicMaterial({ color: 0x2a1a30 })); b.rotation.z = Math.PI / 2; sc.add(b); S.birds.push(b); }
}); }
function clay_village(c, t, d, T) {
  const S = clVillageStage(), q = Math.floor(t * 12) / 12; clCam(S, q, d, { p: [8, 1.9, 9], l: [4, 2.2, -7], f: 42 }, { p: [-9, 1.7, 8], l: [-13, 2.4, -7], f: 40 });
  S.sm.forEach((m, i) => { const k = (q * .25 + i / 12) % 1, hx = -18 + (i % 4) * 9; m.position.set(hx + k * 2, 3.4 + k * 5, -8 - (i % 3)); m.scale.setScalar(.5 + k * 1.2); m.material.transparent = true; m.material.opacity = (1 - k) * .55; });
  S.birds.forEach((b, i) => { b.position.set(-30 + (q * 4 + i * 3) % 60, 9 + Math.sin(q * 3 + i) * .6 + i * .5, -30); b.rotation.y = 0; }); clDraw(c, S, t);
}
function clOfficeStage() { return clStage('office', (S, sc) => {
  sc.add(clSky([[0, '#3a3a88'], [.5, '#e8708c'], [.85, '#ffb888'], [1, '#ffd890']])); sc.fog = new THREE.Fog(0xf0a888, 25, 120); sc.add(new THREE.HemisphereLight(0xffc8b0, 0x6a5a68, .75)); clGround(sc, 0x5a8a48, 200); clHills(sc, [0x8a5a88], -70); clKey(sc, 0xffc080, 2.6, [-10, 6, 12], 12, [0, 1, 0]);
  const B = new THREE.Group(); sc.add(B); const W0 = 6.4, Hh = 3.4; clBox(W0, .9, .3, 0xd8b88a, [0, .45, .0], B); clBox(W0, .9, .3, 0xd8b88a, [0, 2.95, 0], B); clBox(2.2, 2.0, .3, 0xd8b88a, [-2.1, 1.9, 0], B); clBox(2.2, 2.0, .3, 0xd8b88a, [2.1, 1.9, 0], B);
  const sh = new THREE.Shape(); sh.moveTo(-W0 / 2 - .3, 0); sh.lineTo(W0 / 2 + .3, 0); sh.lineTo(0, 1.7); sh.closePath(); clMesh(new THREE.ExtrudeGeometry(sh, { depth: 4.4, bevelEnabled: true, bevelSize: .06, bevelThickness: .06 }), clM(0x9a3a30, { fib: true }), [0, 3.4, -4.1], B); clBox(.5, 1.3, .5, 0x8a4a3a, [1.8, 4.6, -1.6], B);
  clBox(W0, Hh, .2, 0xc8a878, [0, Hh / 2, -4.2], B); clBox(.2, Hh, 4.2, 0xc8a878, [-W0 / 2, Hh / 2, -2.1], B); clBox(.2, Hh, 4.2, 0xc8a878, [W0 / 2, Hh / 2, -2.1], B); const fl = clBox(W0, .1, 4.2, 0x6a4a2a, [0, .05, -2.1], B);
  const sg = clText([['POST OFFICE', 150, '#ffd890']], { w: 640, h: 200, bg: '#2a3a5a', font: '700 120px Anton, Impact' }); const sb = new THREE.Mesh(new THREE.BoxGeometry(3.6, .62, .1), [0, 1, 2, 3, 5, 4].map(i => i == 4 ? new THREE.MeshStandardMaterial({ map: sg.t, roughness: .8 }) : clM(0x2a3a5a))); sb.position.set(0, 3.3, .24); sb.castShadow = true; B.add(sb);
  clBox(6.2, .16, .8, 0x6a3a1e, [0, .98, -.5], B); clBox(6.2, .9, .6, 0x7a4a28, [0, .45, -.5], B); clBox(1.1, 2.4, .15, 0x6a3a2a, [3.8, 1.2, .1], B); clBox(1.3, 2.6, .12, 0x5a2a1a, [-4.4, 1.3, 0], B);
  clLamp(sc, 0xffb060, 18, [0, 2.6, -2], true); clLamp(sc, 0xffa040, 8, [0, 1.6, .8], false); S.hr = clPerson({ cloth: 0x3a4a6a, pants: 0x2a2a3a, hair: 'cap', hat: 0x6a5a3a, glasses: true, skin: 0xf0c8a2 }); S.hr.G.position.set(0, .08, -1.5); sc.add(S.hr.G);
  for (let i = 0; i < 6; i++) clBox(.5, .4, .3, 0xd8c8a0, [-2.4 + i * .5, 2.1 + (i % 2) * .5, -4.0], B);
  S.hr.G.scale.setScalar(1.0);
}); }
function clay_postoffice(c, t, d, T) {
  const S = clOfficeStage(), q = Math.floor(t * 12) / 12; clCam(S, q, d, { p: [-1.5, 1.7, 10], l: [0, 1.7, 0], f: 40 }, { p: [.2, 1.55, 4.2], l: [0, 1.5, -1.5], f: 36 });
  clPose(S.hr, { lean: .12 + Math.sin(q * 1.4) * .03, head: [.25 + Math.sin(q * 1.4) * .08, 0, 0], aL: [-.5, 0, 0], eL: -1.2, aR: [-.5, 0, 0], eR: -1.2, mouth: .1, brow: .1 }, t); S.hr.G.position.z = -1.5; clDraw(c, S, t);
}
function clTeleStage() { return clStage('tele', (S, sc) => {
  sc.background = new THREE.Color(0x1a0e08); sc.fog = new THREE.Fog(0x1a0e08, 4, 12); sc.add(new THREE.HemisphereLight(0x6a5a7a, 0x2a1a12, .5)); const wall = clBox(12, 6, .2, 0x5a3624, [0, 2, -1.2], sc); for (let i = 0; i < 12; i++) clBox(.06, 6, .04, 0x4a2c1c, [-5.5 + i, 2, -1.08], sc);
  clKey(sc, 0xffc880, 2.2, [2.5, 4, 3], 4, [0, 1.4, 0]); clLamp(sc, 0xff9a40, 9, [-1.4, 2.4, .8], false);
  S.hr = clPerson({ cloth: 0x3a4a6a, pants: 0x2a2a3a, hair: 'cap', hat: 0x6a5a3a, glasses: true, skin: 0xf0c8a2 }); sc.add(S.hr.G); S.tx = clText([], { w: 512, h: 640 }); S.pp = new THREE.Mesh(new THREE.PlaneGeometry(.5, .62), new THREE.MeshStandardMaterial({ map: S.tx.t, roughness: .9, emissive: 0xffe8a0, emissiveMap: S.tx.t, emissiveIntensity: .35, side: THREE.DoubleSide })); S.pp.castShadow = true; sc.add(S.pp);
}); }
function clay_telegram(c, t, d, T) {
  const S = clTeleStage(), q = Math.floor(t * 12) / 12; clCam(S, q, d, { p: [0, 1.5, 2.3], l: [0, 1.4, 0], f: 36 }, { p: [.05, 1.46, 1.55], l: [0, 1.38, 0], f: 34 }, .012);
  const g = S.tx.g; g.fillStyle = '#f4e4a8'; g.fillRect(0, 0, 512, 640); g.fillStyle = '#c83a3a'; g.fillRect(0, 0, 512, 80); g.fillStyle = '#fff0e0'; g.textAlign = 'center'; g.font = '700 46px Anton, Impact'; g.fillText('WAR OFFICE TELEGRAM', 256, 56); g.fillStyle = '#3a2a18'; g.font = '700 50px Anton, Impact';
  ['DEEPLY REGRET', 'TO INFORM YOU', 'THAT YOUR SON', 'THOMAS HALE'].forEach((ln, i) => { g.globalAlpha = ease(seg(q, .5 + i * .4, .9 + i * .4)); g.fillText(ln, 256, 190 + i * 100); }); g.globalAlpha = 1; S.tx.t.needsUpdate = true;
  const sd = ease(seg(q, .3, 2.4)); clPose(S.hr, { lean: .05, head: [.3 + sd * .1, 0, .06 * sd], aL: [-.95, 0, -.45], eL: -1.0, aR: [-.95, 0, .45], eR: -1.0, mouth: -.1 - .7 * sd, brow: .3 + .7 * sd, hips: [0, 0, 0] }, t); S.hr.G.position.set(0, 0, 0); S.pp.position.set(0, 1.24, .42); S.pp.rotation.set(-.25, 0, 0); clDraw(c, S, t);
}
['porch', 'letters', 'photo', 'village', 'postoffice', 'telegram'].forEach(n => { SHOT_LIBRARY['clay_lt_' + n] = { draw: { porch: clay_porch, letters: clay_letters, photo: clay_photo, village: clay_village, postoffice: clay_postoffice, telegram: clay_telegram }[n], cues: SHOT_LIBRARY['lt_' + n].cues }; });
