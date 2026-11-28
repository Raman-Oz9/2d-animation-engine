// Timeline, captions and final grade. Every frame is a pure function of time.
'use strict';
const Film = (() => {
  let timing, shots, canvas, c, grains = [], caps = [];
  const clean = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  function wordTime(beatId, spec) {
    const beat = timing.beats.find(b => b.id === beatId);
    if (!beat) throw new Error('unknown beat ' + beatId);
    const [head, add] = spec.split('+'), [word, nth] = head.split('#');
    const hits = beat.words.filter(w => clean(w.w) === clean(word));
    const hit = hits[(+nth || 1) - 1];
    if (!hit) throw new Error(`word "${spec}" not found in beat ${beatId}`);
    return hit.s + (+add || 0);
  }
  function buildShots() {
    shots = SHOTS.map(([beatId, word, draw], i) => {
      const beat = timing.beats.find(b => b.id === beatId);
      let start = word ? wordTime(beatId, word) - .12 : beat.start - .12;
      if (i === 0) start = 0;
      return { beatId, draw, start };
    });
    shots.forEach((s, i) => { s.end = i + 1 < shots.length ? shots[i + 1].start : timing.duration; });
    for (const s of shots) if (!(s.end - s.start > .35)) throw new Error('shot too short at ' + s.start);
  }
  function buildCaptions() {
    caps = [];
    for (const beat of timing.beats) {
      let group = [];
      const flush = () => { if (group.length) caps.push({ words: group, s: group[0].s - .04, e: group[group.length - 1].e + .3 }); group = []; };
      for (const w of beat.words) {
        const chars = group.reduce((n, q) => n + q.w.length + 1, 0);
        if (group.length >= 3 || chars + w.w.length > 17) flush();
        group.push(w);
        if (/[.,?!]$/.test(w.w)) flush();
      }
      flush();
    }
    caps.forEach((g, i) => { if (caps[i + 1]) g.e = Math.min(g.e, caps[i + 1].s); });
  }
  function captions(t) {
    const g = caps.find(q => t >= q.s && t < q.e);
    // the "11 DAYS LATER" title already says these words
    if (g && shots.some(s => s.draw === shotArrival && t >= s.start && t < s.end)) return;
    // the closing question takes over from the captions
    const endShot = shots[shots.length - 1];
    if (!g || (t >= endShot.start && t > wordTime('end', 'found') + .55)) return;
    const pop = easeOut(seg(t, g.s, g.s + .13)), words = g.words.map(w => w.w.replace(/[.,]$/, '').toUpperCase());
    c.save(); c.font = '104px Anton'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
    const space = 28; let size = words.reduce((n, w) => n + c.measureText(w).width, 0) + space * (words.length - 1);
    const fit = Math.min(1, 940 / size);
    c.translate(540, 1560); c.scale(fit * lerp(.86, 1, pop), fit * lerp(.86, 1, pop));
    let x = -size / 2;
    words.forEach((w, i) => {
      const active = t >= g.words[i].s - .03 && (i === words.length - 1 || t < g.words[i + 1].s - .03);
      c.lineWidth = 22; c.strokeStyle = 'rgba(4,6,12,.96)'; c.strokeText(w, x, 0);
      c.fillStyle = active ? '#ffc04d' : '#ffffff'; c.fillText(w, x, 0);
      x += c.measureText(w).width + space;
    });
    c.restore();
  }
  function makeGrain() {
    for (let k = 0; k < 4; k++) {
      const cv = new OffscreenCanvas(540, 960), g = cv.getContext('2d'), img = g.createImageData(540, 960);
      for (let i = 0; i < img.data.length; i += 4) { const v = 128 + (hash(i / 4 + k * 99991) - .5) * 150; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
      g.putImageData(img, 0, 0); grains.push(cv);
    }
  }
  function grade(frame) {
    c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .05; c.drawImage(grains[(frame >> 1) % 4], 0, 0, W, H); c.restore();
    const v = c.createRadialGradient(540, 920, 520, 540, 960, 1260); v.addColorStop(0, 'rgba(2,4,10,0)'); v.addColorStop(1, 'rgba(2,4,10,.62)');
    c.fillStyle = v; c.fillRect(0, 0, W, H);
  }
  async function init(data, target) {
    timing = data; canvas = target; canvas.width = W; canvas.height = H; c = canvas.getContext('2d');
    await Promise.all([document.fonts.load('100px Anton'), document.fonts.load('700 40px Crimson')]);
    if (!document.fonts.check('100px Anton')) throw new Error('caption font failed to load');
    buildShots(); buildCaptions(); makeGrain();
    return { duration: timing.duration, shots: shots.map(s => [s.draw.name, +s.start.toFixed(2), +s.end.toFixed(2)]) };
  }
  function render(t, fps = 30) {
    const shot = shots.find(s => t >= s.start && t < s.end) || shots[shots.length - 1];
    const local = t - shot.start, T = { w: (beat, word) => wordTime(beat, word) - shot.start };
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    c.save(); shot.draw(c, local, shot.end - shot.start, T); c.restore();
    grade(Math.round(t * fps));
    // the wave's white-out dissolves into the next shot
    if (shot.draw === shotRun) { c.fillStyle = `rgba(232,247,246,${1 - easeOut(seg(local, 0, .3))})`; c.fillRect(0, 0, W, H); }
    captions(t);
    if (t < .25) { c.fillStyle = `rgba(0,0,0,${1 - t / .25})`; c.fillRect(0, 0, W, H); }
  }
  return { init, render };
})();
