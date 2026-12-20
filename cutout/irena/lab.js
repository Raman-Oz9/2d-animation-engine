const LABC = [
 () => irena([0,0,0],0,{}),
 () => guard(1,[0,0,0],0,{}),
 () => gestapo([0,0,0],0,{}),
 () => wom([0,0,0],0,[150,96,100],SK.b,[30,24,22],'long'),
 () => civ([0,0,0],0,[84,98,120],SK.d,[40,30,24],{hs:'fade',stubble:true}),
 () => kid([0,0,0],0,[110,84,70],[60,40,28],true),
 () => kid([0,0,0],0,[90,94,110],[120,84,44],false),
 () => oldIrena([0,0,0],0,{}),
];
const EXPR = { neutral: {}, smile: { smile: 0.8 }, talk: { mopen: 0.5 }, sad: { sad: 0.7, worry: 0.3 }, shock: { shock: 0.8, wide: 0.7, mopen: 0.4 }, angry: { angry: 0.7 } };
window.labShot = (i, yaw, ex, zoom) => {
  const S = LABC[i](); S.expr = Object.assign({ look: [0, 0] }, EXPR[ex] || {}); S.light = 1;
  ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#7a6a58'; ctx.fillRect(0, 0, W, H);
  let hy = 1.62 * (S.k || 1) + 0.02, F = 2600 * (zoom || 1);
  if (zoom < 0) { hy = 0.88 * (S.k || 1); F = 1250 * -zoom; S.m = 1; S.ph = ex === 'walk' ? 0.8 : 0; if (ex !== 'walk') S.m = 0; if (ex === 'hold') { S.hR = [0.25, 0.7, 0.4]; S.hL = [-0.25, 0.7, 0.4]; } }
  setCamFrom(0, hy, 0, yaw, 3.0, hy, F);
  drawPuppet(puppetFor(S.kind, S, 0));
};
