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


# room tone: low hum + faint street wash through the window, kitchen sizzle while Rosa cooks, neon buzz
room = lp(rng.normal(size=n), 260, 2) * 0.016
street = lp(hp(rng.normal(size=n), 400), 1800) * 0.006 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t))
sizz = hp(rng.normal(size=n), 3500) * 0.0045 * (1 - sm(19.6, 20.6)) * (0.6 + 0.4 * np.sin(2 * np.pi * 3.1 * t))
neon = np.sin(2 * np.pi * 100 * t) * 0.003 * (1 + 0.5 * np.sin(2 * np.pi * 0.4 * t))
out += (room + street + sizz + neon).astype(np.float32)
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


def tap(f=4200, d=0.12, g=0.3):
    x = np.arange(int(d * sr)) / sr; return (np.sin(2 * np.pi * f * x) + 0.5 * np.sin(2 * np.pi * f * 2.4 * x)) * np.exp(-x * 38) * g
def foot(at, g=0.2):
    m = int(0.12 * sr); put(thump(95, 0.12, g)[:m] + hp(rng.normal(size=m), 1200) * np.exp(-np.arange(m) / sr * 40) * 0.05, at)
def paper(d=1.2, g=0.4):
    x = np.arange(int(d * sr)) / sr; return hp(lp(rng.normal(size=len(x)), 5000), 1800) * np.sin(np.pi * x / d) ** 2 * 0.05 * g
def scrape(d=0.5, g=0.4):
    x = np.arange(int(d * sr)) / sr; return lp(rng.normal(size=len(x)), 700) * np.sin(np.pi * x / d) * 0.07 * g
# man walks in and sits, bowl set down
for k, st in enumerate(np.arange(2.35, 3.6, 0.42)): foot(st, 0.18)
put(scrape(0.5), 3.45); put(tap(1600, 0.25, 0.25), tw('soup') + 0.3); put(tap(2300, 0.3, 0.16), tw('soup') + 0.36)
# Rosa tastes (spoon clink), door swing, footsteps, sits
put(tap(3000, 0.3, 0.3), tw('tastes') + 0.1)
put(whoosh(0.8, 0.35), 21.0)
for st in np.arange(21.2, 22.2, 0.45): foot(st, 0.2)
for st in np.arange(22.3, 22.6, 0.3): foot(st, 0.18)
put(scrape(0.6), 22.75)
# photograph slides across the table
put(paper(1.5, 1.0), 26.0); put(tap(1800, 0.2, 0.15), 27.6)
# photo insert shimmer
put(click(2200, 0.9, 0.12), tw('a#3') + 0.0)
# spoon lifts, hands shake, one sip
for st in np.arange(44.6, 46.2, 0.13): put(tap(3400, 0.1, 0.07 + 0.04 * np.sin(st * 90)), st)
put(tap(2800, 0.35, 0.28), 46.35)
put(lp(rng.normal(size=int(0.35 * sr)), 900) * np.exp(-np.arange(int(0.35 * sr)) / sr * 9) * 0.05, tw('sip'))
# day passes: soft whoosh, then the new bowl
put(whoosh(1.4, 0.3), 52.6)
for st in np.arange(57.05, 58.05, 0.4): foot(st, 0.16)
put(tap(1500, 0.35, 0.28), 58.55); put(tap(2200, 0.3, 0.14), 58.6)
# warm swell at the end
swell = (np.sin(2 * np.pi * 174.6 * t) + np.sin(2 * np.pi * 220 * t) + np.sin(2 * np.pi * 261.6 * t) + np.sin(2 * np.pi * 329.6 * t)) * sm(tw('kindness') - 0.3, tw('kindness') + 1.5) * (1 - sm(dur - 2.0, dur)) * 0.011
out += lp(swell, 1400).astype(np.float32)
put(click(3400, 1.2, 0.18), tw('kindness'))

# narration: ducked bed under the voice
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
duck = 1 - 0.35 * lp(np.abs(v), 6, 1) / (np.max(lp(np.abs(v), 6, 1)) + 1e-6)
mix = out * duck * 0.9 + v * 1.0
mix *= env(0, 0.5) * (1 - env(dur - 1.0, dur))
mix = mix / (np.abs(mix).max() + 1e-6) * 0.89
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
print('mix', dur)
