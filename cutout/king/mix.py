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



def sq(a, b, f=0.3): return sm(a, a + f) * (1 - sm(b, b + f))
def thump(f=70, d=0.18, g=0.4):
    x = np.arange(int(d * sr)) / sr; return np.sin(2 * np.pi * f * x) * np.exp(-x * 24) * g
def foot(at, g=0.2):
    m = int(0.12 * sr); put(thump(95, 0.12, g)[:m] + hp(rng.normal(size=m), 1200) * np.exp(-np.arange(m) / sr * 40) * 0.05, at)
def clink(at, g=0.3):
    x = np.arange(int(0.35 * sr)) / sr; f = 2200 + 900 * rng.random(); put((np.sin(2 * np.pi * f * x) + 0.6 * np.sin(2 * np.pi * f * 2.76 * x)) * np.exp(-x * 14) * g * 0.5, at)
def growl(at, d=1.2, g=0.3):
    x = np.arange(int(d * sr)) / sr; m = lp(rng.normal(size=len(x)), 420) * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * x)); put(m * np.sin(np.pi * x / d) * g * 0.35, at)
def howl(at, d=2.2, f0=330, g=0.25):
    x = np.arange(int(d * sr)) / sr; f = f0 * (1 + 0.35 * np.sin(np.pi * np.clip(x / d, 0, 1) * 0.9)) * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * x)); ph = 2 * np.pi * np.cumsum(f) / sr
    s = (np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * np.sin(np.pi * x / d) ** 1.5; put(lp(s, 2500) * g * 0.35, at)
def whimper(at, g=0.2):
    d = 0.5; x = np.arange(int(d * sr)) / sr; f = 900 - 350 * x / d; ph = 2 * np.pi * np.cumsum(f) / sr; put(np.sin(ph) * np.sin(np.pi * x / d) * g * 0.25, at)
def creak(at, d=1.1, g=0.3):
    x = np.arange(int(d * sr)) / sr; f = 180 + 140 * np.sin(2 * np.pi * 3 * x) * (x / d) + 60 * x; ph = 2 * np.pi * np.cumsum(f) / sr; s = np.sign(np.sin(ph)) * 0.4 + np.sin(ph); put(lp(s, 1800) * np.sin(np.pi * x / d) ** 0.6 * g * 0.25, at)
def clang(at, g=0.4):
    x = np.arange(int(1.6 * sr)) / sr; put((np.sin(2 * np.pi * 420 * x) + 0.7 * np.sin(2 * np.pi * 1130 * x) + 0.5 * np.sin(2 * np.pi * 1870 * x)) * np.exp(-x * 3.2) * g * 0.35, at)
def boom(at, g=0.5):
    x = np.arange(int(1.4 * sr)) / sr; put(np.sin(2 * np.pi * 48 * x) * np.exp(-x * 3) * g + lp(rng.normal(size=len(x)), 200) * np.exp(-x * 6) * g * 0.3, at)
def paper(d=1.2, g=0.4):
    x = np.arange(int(d * sr)) / sr; return hp(lp(rng.normal(size=len(x)), 5000), 1800) * np.sin(np.pi * x / d) ** 2 * 0.05 * g

# stone-hall room tone + wind, torch crackle (kennel / hall), distant drip
wind = hp(lp(rng.normal(size=n), 1200), 200) * 0.01 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t))
crackle = np.zeros(n)
for _ in range(int(dur * 9)):
    i = int(rng.random() * (n - 800)); crackle[i:i + 400] += rng.normal(size=400) * np.exp(-np.arange(400) / 70) * 0.04
crackle = hp(crackle, 900) * 0.45
out += (wind + crackle * (0.4 + 0.6 * sq(3.4, 9) + 0.5 * sq(8.4, 25))).astype(np.float32)
tone = lp(rng.normal(size=n), 160) * 0.025; out += tone.astype(np.float32)

# --- hook: kennel growls, torch, king's steps
for a in np.arange(3.5, 8.4, 0.6): growl(a, 0.9, 0.22)
for a in (4.6, 6.2): howl(a, 1.6, 300, 0.12)
for st in np.arange(5.8, 7.2, 0.42): foot(st, 0.12)
boom(0.1, 0.45)
# --- hall: footsteps and guards, laugh sting, map
for st in np.arange(15.4, 17.2, 0.45): foot(st, 0.12)
for st in np.arange(15.5, 17.5, 0.5): foot(st, 0.1)
put(paper(1.0, 1.0), 17.95)
for k, a in enumerate(np.arange(19.4, 20.4, 0.19)):
    x = np.arange(int(0.16 * sr)) / sr; put(lp(rng.normal(size=len(x)), 900) * np.sin(np.pi * x / 0.16) * 0.05 * (1 + 0.3 * k % 2), a)
for st in np.arange(20.5, 21.3, 0.25): foot(st, 0.2)
# --- kennel: chaining, gate
for a in np.arange(21.3, 22.9, 0.4): foot(a, 0.16)
clang(tw('chained#0') + 0.9, 0.4); clink(22.4, 0.35); clink(22.55, 0.3); clink(22.7, 0.3)
boom(23.5, 0.35) if False else None
# --- castle night, hounds frantic, then quiet
for a in (27.8, 28.9, 29.6): howl(a, 2.0, 280 + 40 * (a % 3), 0.26)
for a in (27.5, 28.2, 29.3): howl(a, 1.7, 360, 0.18)
for a in np.arange(27.4, 30.6, 0.5): growl(a, 0.7, 0.2)
whimper(31.4); whimper(32.2, 0.15); whimper(33.0, 0.12)
for st in np.arange(31.7, 32.7, 0.4): foot(st, 0.11)
# --- army returns
for st in np.arange(33.7, 37.8, 0.5): foot(st, 0.1)
x = np.arange(int(4.6 * sr)) / sr; put(hp(lp(rng.normal(size=len(x)), 800), 150) * 0.012 * np.sin(np.pi * x / 4.6), 33.65)
boom(36.6, 0.35)
# --- the tenth morning
creak(tw('opened'), 1.2, 0.5); clang(tw('gate') + 0.5, 0.3)
for st in np.arange(41.3, 43.3, 0.45): foot(st, 0.16)
for a in (44.0, 45.5, 47.0): put(lp(rng.normal(size=int(0.9 * sr)), 300) * np.sin(np.pi * np.arange(int(0.9 * sr)) / (0.9 * sr)) * 0.03, a)   # slow breathing
for a in (46.5, 48.0): whimper(a, 0.1)
# --- flashback: plate, tail thumps, a warm bed
for st in np.arange(50.3, 52.6, 0.55): foot(st, 0.1)
for a in np.arange(52.7, 54.3, 0.28): put(thump(120, 0.12, 0.13), a)
clink(51.0, 0.2)
# --- release: footsteps to Maren, key and chains
for st in np.arange(56.0, 58.8, 0.4): foot(st, 0.15)
clink(tw('chains#0') + 0.3, 0.45); clink(tw('chains#0') + 0.45, 0.4); clink(tw('chains#0') + 0.8, 0.45)
clang(tw('himself') + 0.2, 0.3)
for k in range(6): put(thump(70, 0.1, 0.1), 59.0 + 0.6 * k) if False else None
for a in np.arange(60.0, 61.6, 0.18): put(thump(110, 0.1, 0.11), a)
for st in np.arange(60.8, 62.4, 0.4): foot(st, 0.12)
# warm swell at the end
chordf = [196.0, 246.9, 293.7, 392.0, 493.9]
swell = sum(np.sin(2 * np.pi * f * t) for f in chordf) * sm(tw('A#1') - 0.3 if False else 61.5, 65.5) * (1 - sm(dur - 2.5, dur)) * 0.012
out += lp(swell, 1600).astype(np.float32)
clink(0, 0)  # keep import path warm

# narration: ducked bed under the voice
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
duck = 1 - 0.35 * lp(np.abs(v), 6, 1) / (np.max(lp(np.abs(v), 6, 1)) + 1e-6)
mix = out * duck * 0.9 + v * 1.0
mix *= env(0, 0.5) * (1 - env(dur - 1.0, dur))
mix = mix / (np.abs(mix).max() + 1e-6) * 0.89
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
print('mix', dur)
