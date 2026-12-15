"""Gravedigger sound: narration + soft ambient pad + engine/road/brake/door/coin/slam/phone effects keyed to narration words.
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

def dig(at, g=0.3):
    m = int(0.35 * sr); x = np.arange(m) / sr
    put(lp(rng.normal(size=m), 900) * np.exp(-x * 14) * g * 0.35 + thump(60, 0.35, g * 0.5)[:m], at)
def scrape(at, d=0.5, g=0.2):
    x = np.arange(int(d * sr)) / sr; put(hp(lp(rng.normal(size=len(x)), 4500), 1500) * np.sin(np.pi * x / d) * 0.05 * g * 4, at)
def bell(at, g=0.3):
    x = np.arange(int(3.0 * sr)) / sr; put((np.sin(2 * np.pi * 196 * x) + 0.5 * np.sin(2 * np.pi * 392 * x * 1.003) + 0.3 * np.sin(2 * np.pi * 588 * x)) * np.exp(-x * 1.3) * g * 0.3, at)
def murmur(a, b, g=0.02):
    m = int((b - a) * sr); x = np.arange(m) / sr; v = lp(rng.normal(size=m), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 3.1 * x + 1)) * np.sin(np.pi * x / (b - a)); put(v * g, a)
wind = hp(lp(rng.normal(size=n), 1400), 150) * 0.012 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t))
rain = hp(rng.normal(size=n), 2500) * 0.006
out += (wind * (0.5 + sq(4.1, 9) * 0.8 + sq(25.8, 42) + sq(56.6, 63.6) + 0.4 * sq(75, 86)) + rain * (sq(6, 8.5) + 1.4 * sq(56.6, 63.6))).astype(np.float32)
tone = lp(rng.normal(size=n), 180) * 0.02 * (sq(42, 56.6) + sq(63.6, 75.5)); out += tone.astype(np.float32)
# --- funerals: bell, murmur, spade
bell(0.2, 0.35); bell(4.2, 0.3); bell(6.2, 0.3)
murmur(0.4, 4.0, 0.03); murmur(4.2, 6.0, 0.03); murmur(6.2, 8.3, 0.03)
for a in (8.6, 9.3): dig(a, 0.2)
# --- hut, goat, walk
for a in (11.0, 12.0): put(thump(500, 0.08, 0.05), a)
for st in np.arange(13.1, 14.6, 0.5): foot(st, 0.12)
for st in np.arange(14.7, 16.0, 0.4): foot(st, 0.12)
for a in np.arange(16.7, 18.3, 1.2): dig(a, 0.3); dig(a + 0.7, 0.15)
clink(19.5, 0.25); clink(19.7, 0.2); clink(19.9, 0.2)
for st in np.arange(22.1, 25.4, 0.55): foot(st, 0.11)
murmur(22.8, 25.8, 0.04)
# --- the Baron's funeral
bell(25.9, 0.4); bell(28.3, 0.3); murmur(26.0, 30, 0.03)
clink(31.7, 0.35); clink(33.65, 0.3); clink(31.9, 0.15)
foot(30.2, 0.12); foot(30.7, 0.12)
murmur(41.0, 42, 0.05)
# --- the hut: door, steps, whispers
creak(43.9, 1.3, 0.5)
for st in np.arange(44.3, 47.6, 0.5): foot(st, 0.09)
murmur(46.0, 53.0, 0.03)
# --- the plague: rain, spade, soft toll
for a in np.arange(56.7, 58.6, 1.2): dig(a, 0.3)
for a in np.arange(59.4, 61.0, 1.2): dig(a, 0.3)
bell(58.3, 0.25); bell(60.6, 0.25)
# --- carving names
for a in np.arange(63.7, 68.6, 0.55): scrape(a, 0.35, 0.8)
# --- the son in the hut, then everyone comes
foot(69.2, 0.1); foot(70.0, 0.1); foot(71.8, 0.1); foot(72.6, 0.1)
boom(72.04, 0.12)
for st in np.arange(75.4, 78.0, 0.38): foot(st, 0.09)
murmur(75.4, 78.5, 0.06)
for a in np.arange(78.1, 84.0, 1.2): dig(a, 0.28)
chordf = [196.0, 246.9, 293.7, 392.0, 493.9]
swell = sum(np.sin(2 * np.pi * f * t) for f in chordf) * sm(75.5, 80) * (1 - sm(dur - 2.5, dur)) * 0.013
out += lp(swell, 1600).astype(np.float32)

# narration: ducked bed under the voice
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
duck = 1 - 0.35 * lp(np.abs(v), 6, 1) / (np.max(lp(np.abs(v), 6, 1)) + 1e-6)
mix = out * duck * 0.9 + v * 1.0
mix *= env(0, 0.5) * (1 - env(dur - 1.0, dur))
mix = mix / (np.abs(mix).max() + 1e-6) * 0.89
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
print('mix', dur)
