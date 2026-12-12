// 3D-layer shots (three.js). Fallback to 2D if WebGL is unavailable.
'use strict';
function vv_cruise3(c, t, d, T) { // the DC-9 in flight: the camera orbits it in true 3D
  const u = ease(seg(t, 0, d)), m = Math.round(46 * ease(seg(t, .1, d - .15))), cam = bxCam(t, [[0, 540, 1000, 1.0], [d, 540, 1000, 1.0]]);
  vvSky(c, cam, t, { top: '#0c1638', mid: '#4a5090', bot: '#f0a070', cs: 400, cy: 1300 });
  vvClouds(c, cam, t, 900, .3, 1500, 7);
  const ok = v3Plane(c, { az: lerp(-1.15, .85, u), el: lerp(.1, .04, u), dist: lerp(108, 96, u), fov: 36, look: [0, .5, 0], bank: Math.sin(t * 1.3) * .035 + .02, pitch: .02 + Math.sin(t * .9) * .01, x: 0, y: 40 });
  if (!ok) vvJet(c, 560, 900, 1.0, 0, {});
  vvClouds(c, cam, t, 1400, .22, 2300, 12); shade(c, .05);
  chip(c, bxWin(t, .1, d, .2), m + ' MIN AFTER TAKEOFF', '#ffd890', 330, 78);
}
SHOT_LIBRARY.vv_cruise3 = { draw: vv_cruise3, cues: (T, d) => [['wash', 0, .08, 0, d], ['rise', 0, .08, 0, d]] };
