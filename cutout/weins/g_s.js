// THE WOMEN OF WEINSBERG — who is where, when
'use strict';
const PI = Math.PI;
const talk = (t, a, b, amp = 0.5) => t > a && t < b ? amp * (0.5 + 0.5 * Math.sin(t * 9.3 + Math.sin(t * 3.7) * 2)) : 0;
const T = {
  eleven: tw('eleven'), conrad: tw('conrad#0'), swore: tw('swore'), hang: tw('hang'), inside: tw('inside#0'), weins: tw('weinsberg#0'), women: tw('women#0'), treasured: tw('treasured'), most: tw('most'),
  siege: tw('siege'), catapults: tw('catapults'), walls: tw('walls'), food: tw('food'), inside2: tw('inside#1'), gisela: tw('gisela#0'), baby: tw('baby'), husband: tw('husband#0'), hans: tw('hans#0'), knight: tw('knight#0'), wall: tw('wall#0'), empty: tw('empty'), cracked: tw('cracked'),
  herald: tw('herald'), gate: tw('gate#0'), king: tw('king#1'), mercy: tw('mercy'), shouted: tw('shouted'), women2: tw('women#1'), carrying: tw('carrying#0'), dearest: tw('dearest'), nothing: tw('nothing'),
  tent: tw('tent'), smiled: tw('smiled'), gold: tw('gold'), jewels: tw('jewels#0'), silver: tw('silver'), cups: tw('cups'), letthem: tw('let'), fall: tw('fall'),
  but: tw('but#1'), run: tw('run'), jewels2: tw('jewels#1'), looked: tw('looked'), whispered: tw('whispered'), hold: tw('hold#1'), me: tw('me'),
  dawn: tw('dawn'), opened: tw('opened'), soldiers: tw('soldiers'), waited: tw('waited'), chests: tw('chests'), instead: tw('instead'), line: tw('line'), bent: tw('bent'), husbands: tw('husbands'), carrying2: tw('carrying#1'), backs: tw('backs'),
  roared: tw('roared'), stop: tw('stop'), trick: tw('trick'), own: tw('own#1'), drew: tw('drew'), swords: tw('swords'), every: tw('every#0'), eye: tw('eye'), turned: tw('turned'), theking: tw('king#2'),
  silence: tw('silence'), crush: tw('crush'), break: tw('break'), instead2: tw('instead#1'), laugh: tw('laugh'), word: tw("king's#1"), change: tw('change'),
  spared: tw('spared'), burned: tw('burned'), hill: tw('hill#0'), wives: tw('wives'),
};
const SK = { a: [236, 196, 166], b: [222, 176, 142], c: [206, 156, 120], d: [180, 128, 96] };
const base = (pos, phi, o) => Object.assign({ vis: 1, pos, phi, m: 0, ph: 0, sit: 0, hy: 0, tilt: 0, expr: {}, k: 1, short: true, mod: true, kind: 'so' }, o || {});
const mkPal = (coat, coatD, skin, hair, trim) => ({ coat, coatD, trou: [78, 62, 50], skin, boot: [60, 42, 30], trim: trim || [236, 226, 200], hair, gold: [214, 176, 70] });
const conrad = (pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([150, 28, 40], [108, 18, 30], SK.a, [92, 60, 38], [244, 238, 226]), sex: 'm', garment: 'robe', hs: 'short', head: 'crown', beardM: true, k: 1.04, belt: [214, 176, 70] }, o || {}));
const gisela = (pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([62, 104, 156], [42, 72, 112], SK.b, [96, 58, 34], [236, 226, 200]), sex: 'f', garment: 'gown', hs: 'long', head: 'veil', circlet: true, hs: 'bald', k: 0.95, bodice: [150, 50, 60], trimC: [236, 214, 130] }, o || {}));
const hans = (pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([150, 156, 168], [104, 110, 122], SK.c, [60, 40, 28]), sex: 'm', garment: 'mail', hs: 'short', head: 'coif', stubble: true, sur: [150, 40, 44], emb: [240, 220, 120], shield: { c: [150, 36, 40], cracked: true }, k: 1.02 }, o || {}));
const herald = (pos, phi, o) => base(pos, phi, Object.assign({ pal: mkPal([226, 174, 54], [160, 40, 46], SK.b, [70, 46, 30]), sex: 'm', garment: 'tunic', hs: 'fade', head: 'cap', hoodC: [150, 36, 40], trimC: [150, 36, 40], stache: true }, o || {}));
const SOLD = [[SK.a, [88, 58, 36], 'helm', 'spear'], [SK.b, [40, 30, 24], 'kettle', 'spear'], [SK.c, [120, 80, 40], 'helm', 'spear'], [SK.a, [60, 40, 28], 'helm', 'spear'], [SK.d, [30, 24, 22], 'kettle', 'spear'], [SK.b, [150, 110, 60], 'helm', 'spear'], [SK.c, [70, 50, 34], 'kettle', 'spear'], [SK.a, [100, 70, 40], 'helm', 'spear']];
const soldier = (i, pos, phi, o) => { const s = SOLD[i % SOLD.length]; return base(pos, phi, Object.assign({ pal: mkPal([150, 156, 168], [104, 110, 122], s[0], s[1]), sex: 'm', garment: 'mail', hs: 'short', head: s[2], prop: s[3], stubble: i % 2 === 0, sur: i % 3 === 0 ? [40, 70, 150] : [170, 40, 44], emb: [236, 230, 210], k: 1.0 + 0.02 * (i % 3) }, o || {})); };
const WOM = [
  { g: [70, 124, 84], d: [48, 90, 60], skin: SK.a, hair: [120, 70, 36], head: 'veil', hs: 'bald', ca: { coat: [120, 80, 56], skin: SK.b, hair: [60, 40, 30], trou: [70, 66, 90] }, tx: -3.2, ts: 0 },
  { g: [120, 76, 140], d: [84, 50, 104], skin: SK.c, hair: [40, 30, 28], head: null, hs: 'braids', ca: { coat: [86, 100, 70], skin: SK.c, hair: [40, 30, 20], trou: [90, 70, 56] }, tx: -1.5, ts: 1.0 },
  { g: [196, 146, 62], d: [150, 104, 40], skin: SK.b, hair: [150, 110, 60], head: 'veil', hs: 'bald', ca: { coat: [150, 60, 50], skin: SK.a, hair: [150, 120, 70], trou: [64, 64, 70] }, tx: 0.2, ts: 2.0 },
  { g: [176, 84, 52], d: [128, 56, 34], skin: SK.d, hair: [30, 22, 20], head: 'veil', veil: [220, 190, 120], hs: 'bald', ca: { coat: [60, 90, 130], skin: SK.d, hair: [30, 24, 22], trou: [80, 60, 50] }, tx: 1.9, ts: 3.0 },
  { g: [54, 124, 124], d: [36, 90, 90], skin: SK.a, hair: [90, 60, 40], head: null, hs: 'ponytail', ca: { coat: [140, 110, 60], skin: SK.b, hair: [100, 70, 40], trou: [70, 70, 76] }, tx: 3.5, ts: 4.0 },
];
const WSTART = tw('opened') + 1.6, WWALK = 9.5;
const womanC = (i, t) => {
  const w = WOM[i], a = WSTART + w.ts * 0.85, b = a + WWALK, x0 = (i - 2) * 0.35;
  const wk = walk(t, [[0, x0, -9.4], [a, x0, -9.4], [b, w.tx, 3.2]], 'move');
  const done = t > b, ph = wk.m;
  const S = base(wk.pos, wk.phi, { m: wk.m, ph: wk.ph, pal: mkPal(w.g, w.d, w.skin, w.hair), sex: 'f', garment: 'gown', hs: w.hs, head: w.head, veil: w.veil, k: 0.95, bodice: w.d, trimC: [236, 214, 130], bend: t < tw('spared') - 0.2 ? 0.1 : 0, vis: ss(a - 0.2, a, t) });
  if (t < T.spared - 0.1) S.carry = Object.assign({}, w.ca); S.hR = [0.3, 0.8, 0.2]; S.hL = [-0.3, 0.8, 0.2];
  S.expr = { worry: 0.1, smile: 0.1 + 0.5 * ss(T.spared - 0.3, T.spared + 0.5, t), sad: 0, look: [0, -0.05] }; S.hy = 0.05 * Math.sin(t * 0.8 + i); S.endX = w.tx;
  return S;
};
const husbandC = (i, t) => { const w = WOM[i]; const S = base([w.tx + 0.95, 0, 3.0 + 0.0 * i], 0.15, { pal: mkPal(w.ca.coat, w.ca.coat.map(v => v * 0.7), w.ca.skin, w.ca.hair), sex: 'm', garment: 'tunic', hs: 'short', stubble: i % 2 === 0, trimC: [200, 180, 120], vis: ss(T.spared - 0.1, T.spared + 0.2, t), k: 1.0 });
  S.expr = { smile: 0.8, tear: i === 1 ? 0.3 : 0, look: [-0.5, 0] }; S.hR = [0.3, 0.8, 0.2]; S.hL = [-0.3, 0.8, 0.2]; S.hy = -0.3; return S; };
const knightPos = [-3.0, 0, -2.6];
function soldiersF(t) {
  const xs = [-7.5, -5.6, -3.8, -2.3, 2.4, 3.9, 5.7, 7.6], out = [];
  xs.forEach((x, i) => { const sw = t > T.drew + 0.2 * (i % 4); const S = soldier(i, [x, 0, -3.4 + 0.25 * (i % 2)], x < 0 ? 0.65 : -0.65, { prop: sw ? 'swordUp' : SOLD[i % SOLD.length][3] });
    const dn = t > T.theking - 3 ? 1 : 0; S.expr = { look: [x < 0 ? 0.6 : -0.6, 0], worry: 0, angry: sw ? 0.6 : 0, smile: 0, shock: ss(T.instead, T.instead + 0.4, t) * (1 - ss(T.roared - 0.5, T.roared, t)) * 0.6, mopen: sw ? talk(t, T.stop, T.trick + 0.8, 0.3) : 0 };
    if (S.prop === 'spear') { S.hR = [0.3, 1.0, 0.12]; S.hL = [-0.3, 0.8, 0.2]; } else { S.hR = [0.3, 1.1 + 0.15 * Math.sin(t * 3 + i), 0.2]; S.hL = [-0.3, 0.8, 0.2]; }
    S.hy = (x < 0 ? -0.3 : 0.3); S.shield = i % 2 ? { c: [60, 80, 140], e: [236, 230, 200] } : null;
    if (i === 3) { S.head = 'helm'; S.plume = [200, 40, 48]; S.pos = knightPos.slice(); S.phi = 0.35; S.hy = -0.1; S.expr = { angry: ss(T.roared - 0.2, T.roared + 0.3, t) * 0.95, mopen: talk(t, T.roared, T.trick + 1.0, 0.85), look: [0.2, 0], brow: 0.5 }; S.prop = 'swordUp'; S.hR = [0.3, t > T.stop ? 1.2 : 0.85, 0.2]; S.shield = null; }
    out.push(S); });
  return out;
}
const CONR = t => t < T.theking - 6 ? [-4, 0, -2.3] : [4.3, 0, -1.8];
function conradF(t) {
  const late = t > 40;
  const S = conrad(CONR(t), late ? -0.35 : 0.4, { prop: null });
  const hangs = ss(T.swore - 0.3, T.swore, t) * (1 - ss(T.most + 0.3, T.most + 0.9, t));
  S.hR = [0.3 + 0.3 * hangs, 0.9 + 0.5 * hangs, 0.25]; S.hL = [-0.3, 0.75, 0.2];
  S.expr = { angry: 0.7 * hangs + (late ? 0.6 * ss(T.stop, T.stop + 0.5, t) * (1 - ss(T.silence + 0.8, T.silence + 1.4, t)) : 0), mopen: talk(t, T.eleven + 0.8, T.most + 0.3, 0.7) + talk(t, T.word, T.change + 0.5, 0.7), laugh: ss(T.laugh - 0.1, T.laugh + 0.3, t) * (1 - ss(T.word + 0.1, T.word + 0.5, t)), smirk: ss(T.word + 0.1, T.word + 0.6, t) * 0.5, brow: 0.3 * ss(T.crush - 0.5, T.crush, t) * (1 - ss(T.laugh - 0.2, T.laugh, t)), look: [0, 0] };
  if (t > T.word && t < T.change + 0.9) S.hR = [0.6, 1.3, 0.2];
  S.hy = -0.25 * (1 - late) + (late ? 0.3 : 0) + 0.04 * Math.sin(t); return S;
}
T.verdictWord = T.word;
function heraldF(t) {
  const wk = walk(t, [[0, -3.5, -3.0], [T.herald - 0.2, -3.5, -3.0], [T.gate + 0.7, 0.4, -5.0]], 'move');
  const S = herald(wk.pos, wk.m > 0 ? wk.phi : 0.55, { m: wk.m, ph: wk.ph, vis: ss(T.herald - 0.5, T.herald - 0.2, t) * (1 - ss(T.nothing + 1.2, T.nothing + 1.6, t)) });
  const sh = ss(T.king - 0.2, T.king, t); S.hR = [0.3 + 0.35 * sh, 0.9 + 0.5 * sh, 0.2]; S.hL = [-0.3, 0.8, 0.2];
  S.expr = { mopen: talk(t, T.king, T.shouted + 0.6, 0.8) + talk(t, T.women2, T.nothing + 0.5, 0.8), look: [0, 0.1], brow: 0.3 }; return S;
}
function charsField(t) { const a = [conradF(t), heraldF(t)]; soldiersF(t).forEach(s => a.push(s)); if (t > WSTART - 1) { for (let i = 0; i < 5; i++) a.push(womanC(i, t)); for (let i = 0; i < 5; i++) a.push(husbandC(i, t)); } return a; }
// ---------- courtyard ----------
function charsCourt(t) {
  const out = [];
  const G = gisela([-1.0, 0, -1.6], 0.15, { prop: 'baby', vis: 1 }); G.hR = [0.25, 0.85, 0.3]; G.hL = [-0.25, 0.85, 0.3];
  G.expr = { sad: 0.45 * (1 - ss(T.but, T.but + 0.4, t)) , worry: 0.5 * (1 - ss(T.but, T.but + 0.4, t)), smile: 0.0, brow: 0.2 * ss(T.run, T.run + 0.4, t), mopen: talk(t, T.whispered, T.me + 0.5, 0.35), look: [0.15, 0.1], angry: 0.0 }; G.hy = 0.15 + 0.05 * Math.sin(t); if (t > T.but) { G.expr.worry = 0; G.expr.sad = 0.1; G.expr.smirk = 0.0; G.expr.angry = 0.45 * ss(T.run, T.run + 0.4, t); } out.push(G);
  const H = hans(t < T.whispered - 0.2 ? [1.5, 3.1, -6.6] : [0.3, 0, -1.6], t < T.whispered - 0.2 ? 0.1 : -0.15, {}); H.hR = [0.3, 0.8, 0.2]; H.hL = [-0.35, 0.85, 0.22]; H.expr = { sad: 0.5, worry: 0.4, mopen: talk(t, T.hold + 1.2, T.me + 0.4, 0), look: [0, 0], tear: 0 }; H.hy = t < T.whispered - 0.2 ? -0.3 : 0.4 ; H.vis = 1; out.push(H);
  const kid = (x, z, ph, col, hair, sex, o) => { const K = base([x, 0, z], ph, Object.assign({ pal: mkPal(col, col.map(v => v * 0.7), SK.b, hair), sex: 'k', garment: 'tunic', hs: sex === 'f' ? 'braids' : 'short', k: 0.62, prop: 'plate', trimC: [200, 180, 130] }, o || {})); K.hR = [0.25, 0.7, 0.3]; K.hL = [-0.25, 0.7, 0.3]; K.expr = { sad: 0.7, worry: 0.3, look: [0, 0.2], tear: 0.4 }; K.hy = 0.2; return K; };
  out.push(kid(-3.4, -1.4, 0.4, [190, 90, 60], [96, 60, 30], 'f')); out.push(kid(-2.6, -0.8, 0.2, [70, 110, 150], [50, 34, 24], 'm'));
  const wm = (x, z, g, skin, hair, hs, head, ph) => { const W = base([x, 0, z], ph, { pal: mkPal(g, g.map(v => v * 0.7), skin, hair), sex: 'f', garment: 'gown', hs, head, k: 0.95, bodice: g.map(v => v * 0.75), trimC: [226, 206, 140] }); W.hR = [0.25, 0.75, 0.3]; W.hL = [-0.25, 0.75, 0.3]; W.expr = { sad: 0.4, worry: 0.45, look: [0, 0.1], mopen: 0, brow: 0.1 }; W.hy = -0.2; return W; };
  out.push(wm(2.2, -1.9, [120, 76, 140], SK.c, [40, 30, 28], 'braids', null, -0.3)); out.push(wm(3.2, -1.3, [196, 146, 62], SK.b, [150, 110, 60], 'bald', 'veil', -0.5)); out.push(wm(-5.0, -2.3, [176, 84, 52], SK.d, [30, 22, 20], 'bald', 'veil', 0.5));
  return out;
}
T.woman2Pad = T.dearest + 3;
// ---------- the red tent ----------
function conradTent(t) {
  const S = conrad([0, 0, -4.0], 0, { sit: 1 }); const sm = ss(T.smiled - 0.2, T.smiled + 0.3, t);
  S.hR = [0.3, 0.82, 0.95]; S.hL = [-0.3, 0.82, 0.95];
  S.expr = { smile: 0.2 + 0.6 * sm, smirk: 0.5 * ss(T.letthem, T.letthem + 0.3, t), mopen: talk(t, T.letthem, T.fall + 0.9, 0.5), look: [t > T.gold ? 0 : 0.3, 0.3 * ss(T.gold, T.gold + 0.5, t)] , brow: 0.3 * ss(T.gold, T.gold + 0.5, t), wide: 0.4 * ss(T.gold, T.gold + 0.3, t) * (1 - ss(T.letthem, T.letthem + 0.3, t)) }; S.hy = 0.05 * Math.sin(t * 0.7) + (t > T.gold && t < T.letthem ? 0 : 0); return S;
}
function charsFor(sc, t) { return sc === 'field' ? charsField(t) : sc === 'court' ? charsCourt(t) : sc === 'tent' ? [conradTent(t)] : []; }
