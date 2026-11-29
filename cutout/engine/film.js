// Timeline, captions and final grade. Every frame is a pure function of time.
'use strict';
const Film = (() => {
  let story, timing, shots, canvas, c, back, grains = [], caps = [];
  const clean = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  // "word", "word#2" or "word+0.5": the moment a narrated word starts
  function wordTime(beatId, spec) {
    const beat = timing.beats.find(b => b.id === beatId);
    if (!beat) throw new Error('unknown beat ' + beatId);
    const m = spec.match(/^(.*?)([+-][0-9.]+)?$/), [word, nth] = m[1].split('#');
    const hit = beat.words.filter(w => clean(w.w) === clean(word))[(+nth || 1) - 1];
    if (!hit) throw new Error(`word "${spec}" not found in beat ${beatId}`);
    return hit.s + (+m[2] || 0);
  }
  const context = shot => ({ p: shot.p, at: spec => wordTime(shot.beatId, spec) - shot.start });
  function buildShots() {
    shots = story.shots.map(([beatId, word, name, ...rest], i) => {
      const def = SHOT_LIBRARY[name];
      if (!def) throw new Error('unknown shot ' + name);
      const beat = timing.beats.find(b => b.id === beatId);
      const start = i === 0 ? 0 : (word ? wordTime(beatId, word) : beat.start) - .12;
      return { beatId, name, def, start, p: rest.find(q => typeof q === 'object') || {}, enter: rest.find(q => typeof q === 'string') || 'cut' };
    });
    shots.forEach((s, i) => { s.end = i + 1 < shots.length ? shots[i + 1].start : timing.duration; });
    for (const s of shots) if (!(s.end - s.start > .35)) throw new Error(`shot ${s.name} too short at ${s.start}`);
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
  function captions(t, shot) {
    const g = caps.find(q => t >= q.s && t < q.e);
    // big on-screen titles take over from the captions
    if (!g || shot.def.noCaptions || (shot.def.endCard && t > shot.start + context(shot).at(shot.p.after))) return;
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
  async function init(storyData, timingData, target) {
    story = storyData; timing = timingData; canvas = target; canvas.width = W; canvas.height = H; c = canvas.getContext('2d');
    back = new OffscreenCanvas(W, H);
    await Promise.all([document.fonts.load('100px Anton'), document.fonts.load('700 40px Crimson')]);
    if (!document.fonts.check('100px Anton')) throw new Error('caption font failed to load');
    buildShots(); buildCaptions(); makeGrain();
    return {
      duration: timing.duration,
      shots: shots.map(s => ({
        name: s.name, start: +s.start.toFixed(3), end: +s.end.toFixed(3), sea: s.def.sea || 0, rain: s.def.rain || 0,
        cues: (s.def.cues ? s.def.cues(context(s), s.end - s.start) : []).map(([n, at, gain, pan, len]) => [n, +(s.start + at).toFixed(3), gain, pan || 0, len || 0])
      }))
    };
  }
  function paint(g, shot, local) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.save(); shot.def.draw(g, local, shot.end - shot.start, context(shot)); g.restore();
  }
  function render(t, fps = 30) {
    FILM_T = t;
    let i = shots.findIndex(s => t >= s.start && t < s.end); if (i < 0) i = shots.length - 1;
    const shot = shots[i], next = shots[i + 1], local = t - shot.start;
    paint(c, shot, local);
    if (shot.enter === 'dissolve' && local < .35 && i > 0) {
      const prev = shots[i - 1];
      paint(back.getContext('2d'), prev, t - prev.start);
      c.save(); c.globalAlpha = 1 - ease(local / .35); c.drawImage(back, 0, 0); c.restore();
    }
    grade(Math.round(t * fps));
    const dark = a => { if (a > 0) { c.fillStyle = `rgba(2,3,8,${a})`; c.fillRect(0, 0, W, H); } };
    if (shot.enter === 'dip') dark(1 - ease(local / .28));
    if (next && next.enter === 'dip') dark(ease(seg(t, next.start - .18, next.start)));
    // the wave's white-out dissolves into the next shot
    if (shot.name === 'run') { c.fillStyle = `rgba(232,247,246,${1 - easeOut(seg(local, 0, .45))})`; c.fillRect(0, 0, W, H); }
    captions(t, shot);
  }
  return { init, render };
})();
