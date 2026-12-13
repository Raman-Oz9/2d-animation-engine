// TABLE NINE — narration timing, kinematics, puppets
'use strict';
const WORDS = []; (window.TIMING ? window.TIMING.beats : []).forEach(b => b.words.forEach(w => WORDS.push({ n: w.w.toLowerCase().replace(/[^a-z0-9'-]/g, ''), s: w.s, e: w.e })));
function tw(spec, off = 0) { const [w, k] = spec.split('#'); const n = w.toLowerCase().replace(/[^a-z0-9'-]/g, ''); let c = +(k || 0); for (const x of WORDS) if (x.n === n) { if (c === 0) return x.s + off; c--; } console.error('word not found', spec); return 0 + off; }
const DUR = window.TIMING ? window.TIMING.duration + 0.4 : 70.7;
