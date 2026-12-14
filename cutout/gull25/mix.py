"""Route 9 sound: narration + soft ambient pad + engine/road/brake/door/coin/slam/phone effects keyed to narration words.
usage: python3 mix.py <timing.json> <voice.wav> <story.json> <out.wav>"""
import json, sys, wave
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

timing = json.load(open(sys.argv[1]))
story = json.load(open(sys.argv[3]))
sr, voice = wavfile.read(sys.argv[2])
voice = voice.astype(np.float32)
if voice.ndim > 1: voice = voice.mean(1)
if voice.max() > 2: voice /= 32768.0
dur = timing['duration'] + 0.4
n = int(dur * sr); t = np.arange(n) / sr
rng = np.random.default_rng(9)

words = [(w['w'].lower().strip('.,?!'), w['s']) for b in timing['beats'] for w in b['words']]
def tw(word, k=0):
    if '#' in word: word, k = word.split('#'); k = int(k)
    c = 0
    for w, s in words:
        if w == word:
            if c == k: return s
            c += 1
    raise KeyError(word)

def lp(x, f, o=2): b, a = butter(o, f / (sr / 2), 'low'); return lfilter(b, a, x)
def hp(x, f, o=2): b, a = butter(o, f / (sr / 2), 'high'); return lfilter(b, a, x)
def env(a, b, x=t): return np.clip((x - a) / (b - a), 0, 1)
def sm(a, b, x=t): u = env(a, b, x); return u * u * (3 - 2 * u)

out = np.zeros(n, np.float32)
def put(sig, at, gain=1.0):
    i = int(at * sr); j = min(n, i + len(sig))
    if i < n and j > i: out[i:j] += sig[:j - i] * gain

# soft ambient pad from the story chords (midi)
chords = story['ambient']['chords']
pad = np.zeros(n)
seg = dur / (len(chords) * 3)
for k in range(int(dur / seg) + 1):
    ch = chords[k % len(chords)]
    a, b = k * seg, (k + 1) * seg
    w = np.sin(np.pi * np.clip((t - a) / (b - a), 0, 1)) ** 2 * ((t >= a) & (t < b))
    for m in ch:
        f = 440 * 2 ** ((m - 69) / 12)
        pad += w * (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2 * t + 1)) * 0.02
pad = lp(pad, 1400) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * t))
out += pad.astype(np.float32)


# sea + wind + room tone, lamp hum (follows the lamp state), gallery wind louder outdoors
sea = lp(rng.normal(size=n), 500, 2) * 0.022 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.09 * t + 1))
wind = hp(lp(rng.normal(size=n), 1400), 250) * 0.008 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.17 * t)) * (0.5 + 0.5 * sm(19.0, 20.5))
def sq(a, b, f=0.3): return sm(a, a + f) * (1 - sm(b, b + f))
lamp = 1 - (sq(2.6, 7.0) + sq(21.4, 26.0, 0.5) + sq(51.7, 53.5, 0.4) + sq(60.3, 61.4) + sm(64.0, 64.5)); lamp = np.clip(lamp, 0, 1)
hum = (np.sin(2 * np.pi * 60 * t) + 0.5 * np.sin(2 * np.pi * 120 * t)) * 0.0045 * lamp * sm(8, 9)
stove = hp(rng.normal(size=n), 2500) * 0.003 * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t)) * (1 - sm(14.0, 15.0)) * sm(9.5, 10.5)
out += (sea + wind + hum + stove).astype(np.float32)
def thump(f=70, d=0.18, g=0.4):
    x = np.arange(int(d * sr)) / sr; return np.sin(2 * np.pi * f * x) * np.exp(-x * 24) * g
def click(f=2600, d=0.25, g=0.35):
    x = np.arange(int(d * sr)) / sr; return (np.sin(2 * np.pi * f * x) + 0.6 * np.sin(2 * np.pi * f * 1.51 * x)) * np.exp(-x * 22) * g
def whoosh(d, g=0.3):
    x = np.arange(int(d * sr)) / sr; return lp(rng.normal(size=len(x)), 900) * np.sin(np.pi * x / d) ** 2 * g * 0.6
def tap(f=4200, d=0.12, g=0.3):
    x = np.arange(int(d * sr)) / sr; return (np.sin(2 * np.pi * f * x) + 0.5 * np.sin(2 * np.pi * f * 2.4 * x)) * np.exp(-x * 38) * g
def foot(at, g=0.2):
    m = int(0.12 * sr); put(thump(95, 0.12, g)[:m] + hp(rng.normal(size=m), 1200) * np.exp(-np.arange(m) / sr * 40) * 0.05, at)
def stair(at, g=0.22):
    m = int(0.16 * sr); put(thump(150, 0.16, g)[:m] + hp(rng.normal(size=m), 800) * np.exp(-np.arange(m) / sr * 30) * 0.06, at)
def paper(d=1.2, g=0.4):
    x = np.arange(int(d * sr)) / sr; return hp(lp(rng.normal(size=len(x)), 5000), 1800) * np.sin(np.pi * x / d) ** 2 * 0.05 * g
def scrape(d=0.5, g=0.4):
    x = np.arange(int(d * sr)) / sr; return lp(rng.normal(size=len(x)), 700) * np.sin(np.pi * x / d) * 0.07 * g
def clunk(g=0.5):
    x = np.arange(int(0.5 * sr)) / sr; return (np.sin(2 * np.pi * 55 * x) * np.exp(-x * 9) + 0.4 * np.sin(2 * np.pi * 310 * x) * np.exp(-x * 20)) * g
# Wren walks in, sits; tea poured and cups clink
for st in np.arange(10.6, 12.7, 0.42): foot(st, 0.17)
put(scrape(0.5), 12.6)
put(tap(1900, 0.3, 0.2), 13.2); put(tap(2500, 0.25, 0.14), 13.9); put(tap(1700, 0.3, 0.2), 14.6)
# the board's stamp
put(thump(60, 0.3, 0.7), tw('negligence'))
put(paper(0.8, 0.6), 7.4)
# Elias stands, climbs the spiral stairs
put(scrape(0.5), 17.3)
for k, st in enumerate(np.arange(18.5, 19.6, 0.1)): stair(st, 0.12 + 0.01 * k)
# the lever, the lamp dies
put(clunk(0.7), 20.95); put(whoosh(1.2, 0.3), 21.0)
# a pocket watch counts the dark
for k, st in enumerate(np.arange(22.2, 25.6, 0.22)): put(tap(3600, 0.08, 0.12), st)
put(clunk(0.6), 25.8)
for st in np.arange(27.0, 28.4, 0.4): foot(st, 0.15)
# paper-cut scenes whoosh
for a_ in (37.9, 44.0, 49.4): put(whoosh(1.0, 0.25), a_)
# the lever again, the report torn
put(clunk(0.5), 51.3)
put(paper(0.7, 1.4), tw('tore')); put(paper(0.5, 1.0), tw('tore') + 0.35)
# warm swell at the end
swell = (np.sin(2 * np.pi * 174.6 * t) + np.sin(2 * np.pi * 220 * t) + np.sin(2 * np.pi * 261.6 * t) + np.sin(2 * np.pi * 329.6 * t)) * sm(tw('sometimes') - 0.3, tw('sometimes') + 2.5) * (1 - sm(dur - 2.0, dur)) * 0.012
out += lp(swell, 1400).astype(np.float32)
put(click(3400, 1.2, 0.18), tw('shine'))

# narration: ducked bed under the voice
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
duck = 1 - 0.35 * lp(np.abs(v), 6, 1) / (np.max(lp(np.abs(v), 6, 1)) + 1e-6)
mix = out * duck * 0.9 + v * 1.0
mix *= env(0, 0.5) * (1 - env(dur - 1.0, dur))
mix = mix / (np.abs(mix).max() + 1e-6) * 0.89
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
print('mix', dur)
