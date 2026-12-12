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

# bus engine rumble + road: present whenever the bus is moving (scene times from the film)
bs = [(0, 3.0), (4.5, 7.0), (7.0, 12.9), (17.2, 19.9), (22.4, tw('pulls') + 2.1)]
moving = np.zeros(n)
for a, b in bs: moving += sm(a, a + 0.6) * (1 - sm(b - 0.6, b))
moving = np.clip(moving, 0, 1)
idle = np.clip(1 - moving, 0, 1) * ((t < tw('pulls') + 2.4) | (t > 9999))
eng = lp(rng.normal(size=n), 160, 3) * 0.9
eng *= (0.6 + 0.4 * np.sin(2 * np.pi * (24 + 8 * moving) * t))
out += (eng * (0.05 * moving + 0.018 * idle)).astype(np.float32)
road = lp(hp(rng.normal(size=n), 300), 2200) * 0.012 * moving
out += road.astype(np.float32)
wind = lp(rng.normal(size=n), 500) * 0.012 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.17 * t))
out += wind.astype(np.float32)

def thump(f=70, d=0.18, g=0.4):
    x = np.arange(int(d * sr)) / sr; return np.sin(2 * np.pi * f * x) * np.exp(-x * 24) * g
def click(f=2600, d=0.25, g=0.35):
    x = np.arange(int(d * sr)) / sr; return (np.sin(2 * np.pi * f * x) + 0.6 * np.sin(2 * np.pi * f * 1.51 * x)) * np.exp(-x * 22) * g
def hiss(d=0.9, g=0.25):
    x = np.arange(int(d * sr)) / sr; return hp(rng.normal(size=len(x)), 2500) * np.exp(-x * 3.2) * g * 0.2
def whoosh(d, g=0.3):
    x = np.arange(int(d * sr)) / sr; return lp(rng.normal(size=len(x)), 900) * np.sin(np.pi * x / d) ** 2 * g * 0.6
def brake(d=2.0):
    x = np.arange(int(d * sr)) / sr; return hp(lp(rng.normal(size=len(x)), 5000), 1500) * (1 - x / d) * 0.12 * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * x))

# hook: bus arrives, doors, boarding steps, bus pulls away
put(whoosh(3.0, 0.5), 0.2); put(brake(1.3), 2.0); put(hiss(), 3.0); put(hiss(0.6, 0.18), 4.3); put(whoosh(2.4, 0.5), 4.5)
for st in (3.5, 3.85): put(thump(90, 0.14, 0.32), st)
# setup night: approach, brake, door hiss, steps, coin clink, seat, depart, depot
put(whoosh(4.0, 0.35), 8.0); put(brake(1.6), 11.4); put(hiss(), 12.9)
for st in (tw('steps') + 0.1, tw('steps') + 0.5, tw('steps') + 0.9): put(thump(90, 0.14, 0.3), st)
put(click(2700, 0.4, 0.55), tw('change') + 0.05); put(click(3100, 0.3, 0.3), tw('change') + 0.18); put(click(2400, 0.3, 0.25), tw('change') + 0.3)
put(thump(55, 0.25, 0.25), tw('sits') + 0.5); put(whoosh(2.6, 0.4), 17.2); put(brake(1.3), 18.6); put(hiss(), 19.9)
for st in (20.3, 20.65, 21.0, 21.35): put(thump(85, 0.14, 0.24), st)
# time-lapse passes
for a, b, rate in [(22.4, 23.4, 3.5), (27.3, 30.1, 11)]:
    k = 0
    while a + k / rate < b: put(whoosh(0.28, 0.4 if rate < 5 else 0.22), a + k / rate - 0.05); k += 1
# coin close-up shimmer, mirror glint, memory beats
put(click(3300, 0.9, 0.35), tw('quarter') + 0.1); put(click(2900, 0.8, 0.22), tw('same'))
put(click(2500, 0.5, 0.4), tw('luck') + 0.05); put(click(3200, 0.6, 0.25), tw('luck') + 0.15)
put(hp(rng.normal(size=int(1.2 * sr)), 400) * np.exp(-np.arange(int(1.2 * sr)) / sr * 1.8) * 0.05, tw('shouting'))
sl = tw('door') - 0.25
put(thump(48, 0.7, 0.9) + lp(rng.normal(size=int(0.7 * sr)), 700) * np.exp(-np.arange(int(0.7 * sr)) / sr * 7) * 0.5, sl)
ph = np.arange(int(1.4 * sr)) / sr
for k in range(3): put(np.sin(2 * np.pi * 880 * ph) * (np.sin(2 * np.pi * 7 * ph) > 0) * np.exp(-ph * 0.4) * 0.05, tw('daughter') + 0.2 + k * 0.0)  # phone buzz
# brake to a stop, hands, seat creak, the answer, final rise
put(brake(2.2), tw('pulls') + 0.1); put(hiss(0.7, 0.15), tw('pulls') + 2.1)
put(whoosh(4.0, 0.3), tw('sometimes'))
heart = np.zeros(n)
for bt in np.arange(tw('his'), tw('is', 2), 0.8): put(thump(52, 0.2, 0.2 * (1 if int((bt * 10)) % 2 else 0.7)), bt)
# warm swell when she answers
swell = (np.sin(2 * np.pi * 220 * t) + np.sin(2 * np.pi * 277.2 * t) + np.sin(2 * np.pi * 329.6 * t)) * sm(tw('answers'), tw('dad') + 0.5) * (1 - sm(tw('sometimes') + 2, dur)) * 0.012
out += lp(swell, 1200).astype(np.float32)

# narration: ducked bed under the voice
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
duck = 1 - 0.35 * lp(np.abs(v), 6, 1) / (np.max(lp(np.abs(v), 6, 1)) + 1e-6)
mix = out * duck * 0.9 + v * 1.0
mix *= env(0, 0.5) * (1 - env(dur - 1.0, dur))
mix = mix / (np.abs(mix).max() + 1e-6) * 0.89
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
print('mix', dur)
