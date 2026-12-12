// motion-design overlays wrapped around existing Jensen shots (loaded after all shot files)
'use strict';
(function () {
  const add = (nm, fn) => { const s = SHOT_LIBRARY[nm]; if (!s) return; const o = s.draw; s.draw = function (c, t, d, T) { o.call(this, c, t, d, T); fn(c, t, d, T); }; };
  const A = (t, t0, dur, d) => Math.max(0, Math.min(1, (t - t0) / dur)) * Math.max(0, Math.min(1, (d - t) / .35)); // fade-in over dur, fade-out last .35s
  add('jh_kid', (c, t, d) => mgStamp(c, A(t, .25, .6, d), 0, 'Kentucky', 'Age nine · USA'));
  add('jh_name', (c, t, d, T) => { const s = T.at('Huang') + .5; if (t > s) mgLower(c, A(t, s, .6, d), 'Jensen Huang', 'Co-founder & CEO · Nvidia', 1560); });
  add('jh_japan', (c, t, d) => mgStamp(c, A(t, .2, .6, d), 0, 'Tokyo', 'Japan'));
  add('jh_city', (c, t, d) => mgStamp(c, A(t, .2, .6, d), 0, 'Silicon Valley', 'California · USA'));
})();
