"""Lamp-Lighter sound: warm minor piano+strings score, night ambience, word-synced SFX; narrator louder than bed."""
import json, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
timing = json.load(open(sys.argv[1])); sr, voice = wavfile.read(sys.argv[2])
voice = voice.astype(np.float32)
if voice.ndim > 1: voice = voice.mean(1)
if np.abs(voice).max() > 2: voice /= 32768.0
dur = timing['duration'] + 0.4; n = int(dur * sr); t = np.arange(n) / sr
rng = np.random.default_rng(4)
words = [(w['w'].lower().strip('.,?!'), w['s']) for b in timing['beats'] for w in b['words']]
def tw(word):
    k = 0
    if '#' in word: word, k = word.split('#'); k = int(k)
    c = 0
    for w, s in words:
        if w == word:
            if c == k: return s
            c += 1
    raise KeyError(word)
def lp(x, f, o=2): b, a = butter(o, f / (sr / 2), 'low'); return lfilter(b, a, x)
def hp(x, f, o=2): b, a = butter(o, f / (sr / 2), 'high'); return lfilter(b, a, x)
def env(a, b): return np.clip((t - a) / (b - a), 0, 1)
def sm(a, b): u = env(a, b); return u * u * (3 - 2 * u)
def sq(a, b, f=0.5): return sm(a, a + f) * (1 - sm(b, b + f))
out = np.zeros(n, np.float32)
def put(sig, at, g=1.0):
    i = int(at * sr); j = min(n, i + len(sig))
    if i < n and j > i: out[i:j] += sig[:j - i] * g
# --- score: Am - F - C - G progression, 4 s per chord, piano arpeggio + string pad
CH = [[57,60,64],[53,57,60],[48,55,64],[55,59,62]]
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def note(m, d, g):
    x = np.arange(int(d * sr)) / sr; f = hz(m)
    s = (np.sin(2*np.pi*f*x) + .4*np.sin(4*np.pi*f*x) + .15*np.sin(6*np.pi*f*x)) * np.exp(-x * 1.6) * (1 - np.exp(-x * 250))
    return s * g
swell = 0.7 + 0.3 * sm(44, 52) + 0.3 * sm(66, 74) - 0.4 * sm(56, 60) * (1 - sm(64, 66))
pad = np.zeros(n)
step = 4.0
for k in range(int((dur) / step) + 1):
    ch = CH[k % 4]; a = k * step
    w = np.sin(np.pi * np.clip((t - a + 0.8) / (step + 1.6), 0, 1)) ** 2
    for m in ch:
        for dt in (0, 0.07):
            pad += w * np.sin(2*np.pi*hz(m-12)*(1+dt*0.004)*t) * 0.022
    root = ch[0] - 12
    bass = w * np.sin(2*np.pi*hz(root-12)*t) * 0.04
    pad += bass
pad = lp(pad, 1500) * (0.85 + 0.15 * np.sin(2*np.pi*0.1*t)) * swell
out += pad.astype(np.float32)
beat = 0.5
for k in range(int(dur / step) + 1):
    ch = CH[k % 4]; a = k * step
    seq = [ch[0]+12, ch[1]+12, ch[2]+12, ch[1]+12, ch[2]+12, ch[1]+12, ch[0]+12, ch[2]+12] if 44 < a < 76 else [ch[0], ch[1]+12, ch[2]+12, ch[1]+12, ch[2]+12, ch[1]+12, ch[0]+12, ch[1]+12]
    for i, m in enumerate(seq):
        put(note(m, 1.8, 0.10 * (0.7 + 0.3*(i % 2 == 0)) * (1.2 if 44 < a < 76 else 0.9)), a + i * beat)
    put(note(ch[0]-12, 3.5, 0.16), a)
# --- ambience
wind = hp(lp(rng.normal(size=n), 900), 120) * 0.02 * (0.6 + 0.4*np.sin(2*np.pi*0.12*t)) * (0.5 + 0.8*sq(28, 56) + 0.4*sm(0, 3))
out += wind.astype(np.float32)
hiss = hp(rng.normal(size=n), 3500) * 0.004 * (sq(9.9, 16) + sq(17.9, 45) + sq(60.3, 78))
out += hiss.astype(np.float32)
def foot(at, g=0.14):
    m = int(0.12*sr); x = np.arange(m)/sr
    put(np.sin(2*np.pi*90*x)*np.exp(-x*30)*g + hp(rng.normal(size=m), 1200)*np.exp(-x*40)*0.04, at)
def clink(at, g=0.25):
    x = np.arange(int(0.4*sr))/sr; f = 2000+900*rng.random()
    put((np.sin(2*np.pi*f*x)+.6*np.sin(2*np.pi*f*2.76*x))*np.exp(-x*12)*g*.5, at)
def whoosh(at, d=0.5, g=0.3):
    x = np.arange(int(d*sr))/sr; put(lp(rng.normal(size=len(x)), 700)*np.sin(np.pi*x/d)*g*.1, at)
def bell(at, g=0.25):
    x = np.arange(int(3*sr))/sr
    put(sum(np.sin(2*np.pi*f*x)*a for f, a in ((392,1),(784,.5),(1046,.3)))*np.exp(-x*1.4)*g*.3, at)
def murmur(a, b, g=0.5):
    m = int((b-a)*sr); x = np.arange(m)/sr
    put(lp(rng.normal(size=m), 650)*(0.5+0.5*np.sin(2*np.pi*3.3*x+1))*np.sin(np.pi*x/(b-a))*g*.05, a)
def cart(a, b, g=0.5):
    m = int((b-a)*sr); x = np.arange(m)/sr
    put(lp(rng.normal(size=m), 300)*(0.5+0.5*np.sin(2*np.pi*6*x))*np.sin(np.pi*x/(b-a))*g*.06, a)
for a in np.arange(3.2, 5.5, 0.55): foot(a, .08)
for s in np.arange(16.1, 18.2, 0.5): clink(s, .18)       # ladder
put(hp(rng.normal(size=int(.5*sr)), 2000)*np.exp(-np.arange(int(.5*sr))/sr*7)*0.05, 17.8)  # match scratch
put(lp(rng.normal(size=int(.6*sr)), 600)*np.exp(-np.arange(int(.6*sr))/sr*5)*0.1, 17.95)   # ignition
for a in np.arange(7.9, 10.5, 0.6): foot(a, .1)
foot(22.9); foot(23.3); put(lp(rng.normal(size=int(.2*sr)), 400)*0.06, 24.0)  # door
cart(34.7, 38); murmur(36.4, 39.5, .8)
for a in np.arange(41.6, 44.5, 0.45): foot(a, .12)
murmur(42.6, 46, 1.0)
for a in np.arange(46.1, 47.0, 0.5): foot(a, .1)
for s in (47.2, 47.5, 47.8): whoosh(s, .3, .25)
bell(54.3, .8)
for a in np.arange(62.0, 63.6, .5): foot(a, .09)
put(lp(rng.normal(size=int(.15*sr)), 800)*0.08, 63.3)
murmur(68, 72, .6)
for a in np.arange(69.2, 77.5, 0.55): foot(a, .07)
# --- mix: narrator clearly on top
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
env_v = lp(np.abs(v), 5, 1); env_v /= (env_v.max() + 1e-6)
duck = 1 - 0.45 * np.clip(env_v * 2.2, 0, 1)
peak = np.abs(v).max() + 1e-6
mix = out * duck * 1.25 + v / peak * 0.9
mix = np.tanh(mix * 1.1) * 0.95
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
