// THE PIG THAT SAVED A CITY — who is where, when
'use strict';
const PI = Math.PI;
const talk = (t, a, b, amp = 0.5) => t > a && t < b ? amp * (0.5 + 0.5 * Math.sin(t * 9.3 + Math.sin(t * 3.7) * 2)) : 0;
const T = {
  starved: tw('starved'), nothing: tw('nothing'), pig0: tw('pig#0'), pig1: tw('pig#1'), emperor: tw('emperor'), run: tw('run'), carcassonne: tw('carcassonne'), enemy: tw('enemy#0'), charles: tw('charlemagne#0'), powerful: tw('powerful'),
  army: tw('army#0'), camped: tw('camped'), walls: tw('walls'), hunger: tw('hunger'), gates: tw('gates'), inside: tw('inside'), weak: tw('weak'), children: tw('children'), cried: tw('cried'), soldiers0: tw('soldiers#0'), swords: tw('swords'),
  lord: tw('lord'), dead: tw('dead'), wife: tw('wife'), lady: tw('lady#0'), climbed: tw('climbed'), tower0: tw('tower#0'), face: tw('face'), looked: tw('looked#0'), camp: tw('camp'), looked2: tw('looked#1'), pig2: tw('pig#2'), sack: tw('sack'),
  everyone: tw('everyone'), surrender: tw('surrender'), instead: tw('instead'), order: tw('order'), feed: tw('feed'), pig3: tw('pig#3'), grain: tw('grain'), fattened: tw('fattened'), round: tw('round'), heavy: tw('heavy'), then2: tw('then#1'),
  soldiers1: tw('soldiers#1'), drag: tw('drag'), highest: tw('highest'), tower1: tw('tower#1'), push: tw('push'), threw: tw('threw'), wall: tw('wall#0'), crashed: tw('crashed'), tent: tw('tent'), burst: tw('burst'), poured: tw('poured'), belly: tw('belly'),
  king1: tw('king#1'), stared: tw('stared'), waste: tw('waste'), food: tw('food'), years: tw('years#1'), hopeless: tw('hopeless'), ordered: tw('ordered'), leave: tw('leave'), marched: tw('marched'), rang: tw('rang'), shouted: tw('shouted'),
  rings: tw('rings'), name: tw('name'), maybe: tw('maybe'), forgotten: tw('forgotten'),
};
const SK = { a: [236, 196, 166], b: [222, 176, 142], c: [206, 156, 120], d: [180, 128, 96] };
const base = (pos, phi, o) => Object.assign({ vis: 1, pos, phi, m: 0, ph: 0, sit: 0, hy: 0, tilt: 0, expr: {}, k: 1, short: true, mod: true, kind: 'so' }, o || {});
const mkPal = (coat, coatD, skin, hair, trim) => ({ coat, coatD, trou: [78, 62, 50], skin, boot: [60, 42, 30], trim: trim || [236, 226, 200], hair, gold: [214, 176, 70] });
const charlemagne = (pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([46, 72, 150], [32, 50, 112], SK.a, [196, 192, 186], [244, 214, 120]), sex: 'm', garment: 'robe', hs: 'short', head: 'crown', beardM: true, k: 1.08, belt: [214, 176, 70] }, o || {}));
const lady = (pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([150, 30, 62], [108, 20, 46], SK.b, [60, 36, 26], [236, 226, 200]), sex: 'f', garment: 'gown', head: 'veil', veil: [236, 226, 206], circlet: true, hs: 'bald', k: 0.97, bodice: [214, 170, 70], trimC: [236, 214, 130] }, o || {}));
const SOLD = [[SK.a, [88, 58, 36], 'helm', 'spear'], [SK.b, [40, 30, 24], 'kettle', 'spear'], [SK.c, [120, 80, 40], 'helm', 'spear'], [SK.a, [60, 40, 28], 'helm', 'spear'], [SK.d, [30, 24, 22], 'kettle', 'spear'], [SK.b, [150, 110, 60], 'helm', 'spear'], [SK.c, [70, 50, 34], 'kettle', 'spear'], [SK.a, [100, 70, 40], 'helm', 'spear']];
const soldier = (i, pos, phi, o) => { const s = SOLD[i % SOLD.length]; return base(pos, phi, Object.assign({ pal: mkPal([150, 156, 168], [104, 110, 122], s[0], s[1]), sex: 'm', garment: 'mail', hs: 'short', head: s[2], prop: s[3], stubble: i % 2 === 0, sur: i % 3 === 0 ? [40, 70, 150] : [170, 40, 44], emb: [236, 230, 210], k: 1.0 + 0.02 * (i % 3) }, o || {})); };
const citizen = (i, pos, phi, o) => { const c = [[[120, 90, 60], SK.b, [70, 46, 30]], [[86, 100, 70], SK.c, [40, 30, 20]], [[140, 80, 70], SK.a, [150, 110, 60]], [[70, 90, 130], SK.d, [30, 24, 22]]][i % 4]; return base(pos, phi, Object.assign({ pal: mkPal(c[0], c[0].map(v => v * 0.7), c[1], c[2]), sex: 'm', garment: 'tunic', hs: ['short', 'fade', 'short', 'fade'][i % 4], stubble: i % 2 === 0, trimC: [200, 180, 120], k: 1.0 }, o || {})); };
const woman = (pos, phi, g, skin, hair, hs, head, o) => { const W = base(pos, phi, Object.assign({ pal: mkPal(g, g.map(v => v * 0.7), skin, hair), sex: 'f', garment: 'gown', hs, head, k: 0.95, bodice: g.map(v => v * 0.75), trimC: [226, 206, 140] }, o || {})); W.hR = [0.25, 0.75, 0.3]; W.hL = [-0.25, 0.75, 0.3]; return W; };
const kid = (x, z, ph, col, hair, sex, o) => { const K = base([x, 0, z], ph, Object.assign({ pal: mkPal(col, col.map(v => v * 0.7), SK.b, hair), sex: 'k', garment: 'tunic', hs: sex === 'f' ? 'braids' : 'short', k: 0.62, trimC: [200, 180, 130] }, o || {})); K.hR = [0.25, 0.7, 0.3]; K.hL = [-0.25, 0.7, 0.3]; K.expr = { sad: 0.55, worry: 0.3, look: [0, -0.08], tear: 0.35 }; K.hy = 0.2; return K; };

// ---------- the pig (shared by both scenes) ----------
const PEN = [-2.7, 0, -2.6];
const pigFat = t => ss(T.fattened - 0.1, T.heavy + 0.5, t);
const LAND = [-8.2, 0, 1.8], THROW0 = [-0.9, 7.1, -8.4], T_THROW = T.threw + 0.05, T_LAND = T.crashed - 0.2;
function pigState(t) {
  if (t < 48.0) return null;
  const fat = 1;
  if (t < T_THROW) { // dragged along the wall top
    const u = ss(T.drag - 0.2, T.push + 0.3, t); const x = lerp(5.4, -0.7, u); return { pos: [x, 6.6, -8.45], fat, dir: -1, rot: 0, bob: 1, squash: 0, burst: 0, drag: 1 };
  }
  if (t < T_LAND) { const u = (t - T_THROW) / (T_LAND - T_THROW); const y0 = THROW0[1], tf = T_LAND - T_THROW, vy = (0 - y0 + 4.9 * tf * tf) / tf, tau = t - T_THROW;
    return { pos: [lerp(THROW0[0], LAND[0], u), y0 + vy * tau - 4.9 * tau * tau, lerp(THROW0[2], LAND[2], u)], fat, dir: -1, rot: -(2 * PI * 1.0 + PI) * u, bob: 0, squash: 0, burst: 0 };
  }
  const k = t - T_LAND; const sq = 0.45 * Math.exp(-7 * k) * Math.abs(Math.cos(k * 9));
  return { pos: LAND.slice(), fat, dir: -1, rot: -(2 * PI + PI), bob: 0, squash: sq, burst: ss(T.burst - 0.1, T.burst + 0.5, t) };
}
function grainPts(t) { // wheat bursting from the belly
  const out = [], t0 = T.burst + 0.05; if (t < t0 || t > t0 + 9) return out;
  for (let k = 0; k < 90; k++) { const tau = t - (t0 + 0.012 * k + (k > 60 ? 0.9 : 0)); if (tau < 0) continue; const vx = (hsh(k) - 0.5) * 3.2, vy = 2.4 + hsh(k + 11) * 3.0, vz = (hsh(k + 5) - 0.5) * 1.6;
    let y = 0.7 + vy * tau - 4.9 * tau * tau; const lay = y <= 0.03; const tl = lay ? (vy + Math.sqrt(vy * vy + 2 * 9.8 * 0.7)) / 9.8 : tau; y = lay ? 0.03 + 0.03 * hsh(k) : y;
    out.push([LAND[0] + vx * tl * 0.55, y, LAND[2] + vz * tl * 0.6 + 0.2]); }
  return out;
}
const WHEAT = ss;

// ---------- Charlemagne's camp ----------
const packU = t => ss(T.ordered + 0.2, T.leave + 1.6, t);
function charlesF(t) {
  const S = charlemagne([-5.6, 0, 2.7], -0.28, { prop: null });
  const st = ss(T.stared - 0.1, T.stared + 0.4, t), th = ss(T.waste - 0.4, T.waste, t) * (1 - ss(T.hopeless - 0.3, T.hopeless, t));
  S.hR = [0.3, 0.8, 0.2]; S.hL = [-0.3, 0.8, 0.2];
  S.expr = { wide: 0.7 * st * (1 - ss(T.waste, T.waste + 0.5, t)), shock: 0.6 * st * (1 - ss(T.waste, T.waste + 0.5, t)), brow: 0.4 * th, worry: 0.5 * th, sad: 0.35 * ss(T.hopeless - 0.2, T.hopeless + 0.3, t), angry: 0.0, smile: 0, mopen: 0.0, look: [t > T.crashed ? 0.4 : -0.1, t > T.waste ? 0.35 : 0], smirk: 0 };
  if (t > T.food - 0.2 && t < T.hopeless) { S.hR = [0.4, 1.25, 0.2]; }   // scratching beard
  if (t > T.ordered && t < T.leave + 0.9) { S.hR = [0.7, 1.25, 0.25]; S.expr.mopen = talk(t, T.ordered, T.leave + 0.6, 0.8); S.expr.angry = 0.3; S.expr.sad = 0.15; }
  const wk = walk(t, [[0, -5.6, 2.7], [T.leave + 1.6, -5.6, 2.7], [T.marched + 6.5, -30, 3.2]], 'move');
  if (t > T.leave + 1.6) { S.pos = wk.pos; S.phi = -1.45; S.m = wk.m; S.ph = wk.ph; }
  S.hy = (t < T.crashed ? -0.15 : 0.1) + 0.04 * Math.sin(t); return S;
}
function campSoldiers(t) {
  const out = []; const spots = [[-3.6, 1.7, 0.5], [-2.0, 2.0, -0.4], [-4.3, 3.2, 0.4], [-0.8, 2.9, -0.5], [3.6, 2.4, -0.4], [5.4, 2.9, -0.6], [7.2, 2.2, -0.5], [1.4, 3.6, -0.3]];
  spots.forEach((p, i) => { const go = T.leave + 0.7 + 0.18 * i; const wk = walk(t, [[0, p[0], p[1]], [go, p[0], p[1]], [go + 7.5 + i * 0.3, p[0] - 30, p[1] + 0.2 * (i % 3)]], 'move');
    const S = soldier(i, wk.pos.slice(), t > go ? -1.45 : p[2], { m: wk.m, ph: wk.ph, prop: i % 3 === 0 ? 'spear' : 'spear' }); S.hR = [0.3, 1.0, 0.12]; S.hL = [-0.3, 0.8, 0.2];
    const st = ss(T.stared - 0.1, T.stared + 0.4, t) * (1 - ss(T.waste, T.waste + 0.6, t)); S.expr = { look: [0.3 * (p[2] > 0 ? 1 : -1), 0], shock: 0.5 * st * (t > T.crashed ? 1 : 0), wide: 0.3 * st, smile: 0, mopen: 0 }; S.hy = p[2] > 0 ? -0.3 : 0.3; S.vis = ss(0, 0.1, t); out.push(S); });
  return out;
}
function wallPeople(t) {
  const out = [];
  // two weary sentries before the plan
  if (t < T.drag - 0.8) for (const [x, ph, i] of [[-6.4, 0.2, 1], [6.6, -0.2, 3]]) { const S = soldier(i, [x, 6.6, -8.7], ph, { prop: 'spear', tilt: 0.1 }); S.expr = { sad: 0.5, worry: 0.3, look: [0, -0.05] }; S.hR = [0.3, 1.0, 0.12]; S.hL = [-0.3, 0.7, 0.2]; S.hy = 0.1; out.push(S); }
  // Lady Carcas on the wall
  const onWall = (t > T.tower0 + 0.2 && t < T.then2 - 0.4) || t > T.drag - 1.2;
  if (onWall) {
    let pos = [-2.6, 6.6, -8.6], phi = 0.1, m = 0, ph = 0;
    if (t < T.then2) { const wk = walk(t, [[T.tower0 + 0.2, 4.6, -8.6], [T.tower0 + 2.0, 0.4, -8.55]], 'move'); pos = wk.pos.slice(); pos[1] = 6.6; phi = wk.m ? -1.1 : 0.0; m = wk.m; ph = wk.ph; }
    else if (t > T.rang - 1.4) { const wk = walk(t, [[T.rang - 1.4, -2.6, -8.6], [T.rang - 0.2, 2.5, -8.6]], 'move'); pos = wk.pos.slice(); pos[1] = 6.6; phi = wk.m ? 1.1 : -0.35; m = wk.m; ph = wk.ph; }
    const S = lady(pos, phi, { m, ph }); const look = ss(T.looked - 0.1, T.looked + 0.4, t) * (1 - ss(T.then2 - 1, T.then2 - 0.5, t));
    const pull = t > T.rang && t < T.rings + 1.2 ? 0.5 + 0.5 * Math.sin((t - T.rang) * 6.3) : 0;
    S.hR = [0.3 + 0.1 * pull, 0.9 + 0.55 * pull, 0.2]; S.hL = [-0.3, 0.8, 0.2]; if (t > T.threw + 0.3 && t < T.crashed + 3) { S.hR = [0.55, 1.2, 0.3]; }
    S.expr = { look: [0, -0.2 * look], brow: 0.4 * look, worry: 0.3 * look, angry: 0.2 * ss(T.push - 0.4, T.push, t) * (1 - ss(T.crashed, T.crashed + 0.4, t)), smile: 0.6 * ss(T.leave + 0.5, T.rang, t), mopen: talk(t, T.shouted + 0.3, T.name, 0) + talk(t, T.drag - 1, T.drag + 0.2, 0.5), laugh: 0.7 * ss(T.shouted, T.rings, t) * (1 - ss(T.name + 0.6, T.name + 1.2, t)) };
    S.hy = 0.1 * Math.sin(t * 0.8); out.push(S);
  }
  // the pig-carriers
  if (t > T.drag - 1.4 && t < T.crashed + 6) { const ps = pigState(t); const px = ps && ps.drag ? ps.pos[0] : (ps ? -0.9 : 5.4); const th = ss(T.push - 0.5, T.push + 0.5, t);
    [[2, 1.5], [5, 2.9]].forEach(([i, dx], j) => { const S = soldier(i, [px + dx + (t > T_THROW ? 0.0 : 0), 6.6, -8.65], 0.0, { prop: null }); const gl = t < T_THROW ? 0.6 : 0.2; S.hR = [0.65 - th * 0.15 + 0.05 * Math.sin(t * 5 + j), 0.82, 0.32 + 0.2 * th]; S.hL = [0.3, 0.9, 0.3]; S.tilt = 0.22 * (1 - th) + 0.08;
      S.expr = { angry: 0.6 * (t < T_THROW ? 1 : 0), mopen: 0, worry: 0.2, smile: t > T.crashed ? 0.5 : 0, brow: 0.3, look: [-0.5, -0.2] }; S.hy = -0.2; out.push(S); }); }
  // townsfolk cheer once the bells ring
  if (t > T.rang - 0.5) { const v = ss(T.rang - 0.4, T.rang + 0.4, t); [[0.1, 0, [150, 120, 60]], [6.0, 1, [86, 100, 70]], [7.3, 3, [140, 80, 70]], [-1.6, 2, [70, 90, 130]]].forEach(([x, i, c], j) => { const W = j === 1 ? woman([x, 6.6, -8.7], 0.1, [196, 146, 62], SK.b, [150, 110, 60], 'bald', 'veil') : citizen(i, [x, 6.6, -8.7], 0.15 * (j - 1), {}); W.vis = v; const c1 = 0.5 + 0.5 * Math.sin(t * 6 + j * 1.7); W.hR = [0.4, 1.3 + 0.2 * c1, 0.15]; W.hL = [-0.4, 1.3 + 0.2 * (1 - c1), 0.15]; W.expr = { laugh: 0.7, smile: 0.5, look: [0, 0.2], mopen: 0.2 }; W.hy = 0; out.push(W); }); }
  return out;
}
function charsField(t) { const a = [charlesF(t)]; campSoldiers(t).forEach(s => a.push(s)); wallPeople(t).forEach(s => a.push(s)); return a; }

// ---------- inside the city ----------
function charsCourt(t) {
  const out = [];
  const L = (() => { let pos = [0.3, 0, -1.2], phi = -0.05, m = 0, ph = 0, vis = 1;
    if (t < T.lady - 0.4) vis = 0;
    else if (t < T.climbed + 0.2) { const wk = walk(t, [[T.lady - 0.4, 4.6, -1.6], [T.lady + 0.7, 2.2, -1.6], [T.climbed - 0.3, 5.8, -3.0], [T.climbed + 0.3, 6.6, -5.0]], 'move'); pos = wk.pos; phi = wk.phi; m = wk.m; ph = wk.ph; if (t < T.lady + 0.7) phi = -0.4; }
    else if (t < T.tower0 + 0.2) vis = 0;
    return lady(pos, phi, { m, ph, vis }); })();
  const dec = ss(T.instead, T.instead + 0.3, t);
  L.hR = [0.3, 0.8, 0.2]; L.hL = [-0.3, 0.8, 0.2];
  if (t > T.instead + 0.2 && t < T.grain) { L.hR = [0.6, 1.25, 0.25]; }
  if (t > T.grain - 0.2 && t < T.round) { L.hR = [-0.55, 0.95, 0.5]; }
  L.expr = { worry: 0.3 * (1 - dec), sad: 0.25 * (1 - dec), angry: 0.25 * dec, brow: 0.5 * dec, look: [0, -0.08], mopen: talk(t, T.instead + 0.3, T.order + 0.7, 0.8) + talk(t, T.feed - 0.1, T.grain + 0.8, 0.8) + talk(t, T.then2 + 0.1, T.drag + 0.1, 0.7), smile: 0.0 }; L.hy = 0.1 * Math.sin(t * 0.8); if (t > T.feed - 0.2) L.pos = [-0.4, 0, -1.2];
  out.push(L);
  const sent = soldier(0, [-5.4, 0, -1.8], 0.45, { prop: 'sword', tilt: 0.14 }); sent.hR = [0.3, 0.45, 0.2]; sent.hL = [-0.3, 0.6, 0.2]; sent.expr = { sad: 0.6, worry: 0.4, look: [0.4, -0.2], tear: 0 }; sent.hy = 0.3; out.push(sent);
  const old = citizen(2, [5.3, 0, -2.0], -0.5, { tilt: 0.12 }); old.hR = [0.3, 0.7, 0.2]; old.hL = [-0.3, 0.7, 0.2]; old.expr = { sad: 0.5, worry: 0.5, look: [-0.4, -0.1] }; old.hy = -0.3; out.push(old);
  const cr = 0.5 + 0.5 * Math.sin(t * 5);
  const k1 = kid(-4.0, -0.9, 0.35, [190, 90, 60], [96, 60, 30], 'f'); k1.expr.mopen = 0.35 * ss(T.children - 0.1, T.cried + 0.8, t) * cr; out.push(k1);
  const k2 = kid(2.9, -0.7, -0.3, [70, 110, 150], [50, 34, 24], 'm'); out.push(k2);
  const w1 = woman([4.0, 0, -1.5], -0.4, [120, 76, 140], SK.c, [40, 30, 28], 'braids', null); w1.expr = { sad: 0.5, worry: 0.5, look: [0, -0.1], mopen: 0 }; w1.hy = -0.2; out.push(w1);
  const w2 = woman([-6.2, 0, -2.4], 0.5, [176, 84, 52], SK.d, [30, 22, 20], 'bald', 'veil'); w2.expr = { sad: 0.5, worry: 0.4, look: [0, -0.1] }; w2.hy = 0.25; out.push(w2);
  // the soldier who pours the grain
  if (t > T.feed - 0.4 && t < T.then2 + 0.6) { const S = soldier(2, [-0.7, 0, -1.9], -0.1, { prop: null }); const pour = ss(T.grain - 0.4, T.grain + 0.4, t); S.hR = [0.3, 0.9 - 0.25 * pour, 0.5]; S.hL = [-0.3, 0.9 - 0.25 * pour, 0.5]; S.expr = { worry: 0.3, brow: 0.3, look: [-0.3, -0.3] }; S.hy = -0.1; S.tilt = 0.1 + 0.15 * pour; out.push(S); }
  return out;
}
function charsFor(sc, t) { return sc === 'field' ? charsField(t) : sc === 'court' ? charsCourt(t) : []; }
