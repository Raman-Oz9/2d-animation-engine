"""Town sound: modern soft lo-fi pad + pulse, crowd murmur, glass cracks synced to words; narrator clearly on top."""
import json, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
timing = json.load(open(sys.argv[1])); sr, voice = wavfile.read(sys.argv[2])
voice = voice.astype(np.float32)
if voice.ndim > 1: voice = voice.mean(1)
if np.abs(voice).max() > 2: voice /= 32768.0
dur = timing['duration'] + 0.4; n = int(dur * sr); t = np.arange(n) / sr
rng = np.random.default_rng(7)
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
# --- bed: very quiet dark-warm drone, car rumble, night air. No melody.
def hz(m): return 440 * 2 ** ((m - 69) / 12)
T = lambda w: tw(w)
tight, tipend, thank = T('tightened'), T('eyes'), T('thank')
pad = np.zeros(n)
for m, g in ((33, 0.05), (40, 0.035), (45, 0.03), (52, 0.02)):
    for dt in (-0.6, 0.0, 0.5):
        pad += g * np.sin(2*np.pi*(hz(m)+dt)*t + dt) * (0.8 + 0.2*np.sin(2*np.pi*(0.05+0.01*m%0.1)*t))
warm = np.zeros(n)
for m in (57, 61, 64, 69):
    warm += np.sin(2*np.pi*hz(m)*t) * 0.012 + np.sin(2*np.pi*hz(m)*1.003*t) * 0.008
warmenv = sm(T('known') - 2.0, T('known') + 2.0) * 0.9 + sm(tight, tipend) * 0.25 * (1 - sm(tipend, tipend + 1.5))
pad = lp(pad, 260) * (0.55 + 0.45 * sm(T('nights') - 1, T('nights') + 3)) * (1 - 0.5 * sm(T('known') - 2, T('known') + 2))
warm = lp(warm, 900) * warmenv
out += (pad + warm).astype(np.float32) * 0.9
# car rumble + road hiss while moving (up to the arrival at the house, and during the drive)
def seg(a, b, fade=0.8):
    return sm(a, a + fade) * (1 - sm(b - fade, b))
mov = np.maximum(seg(T('nights') - 0.5, T('doorbell') - 0.4), np.maximum(seg(T('faster') - 0.6, T('curb') - 0.6), seg(T('climbed') + 1.0, T('three') - 0.2)))
rum = lp(rng.normal(size=n), 110) * (0.8 + 0.2*np.sin(2*np.pi*9*t))
hiss = lp(hp(rng.normal(size=n), 800), 3500) * 0.18
out += ((rum * 0.11 + hiss * 0.05) * mov).astype(np.float32)
# night air at the house (crickets-ish shimmer) and the dawn bird at the very end
air = hp(rng.normal(size=n), 4500) * (0.5 + 0.5*np.sin(2*np.pi*7*t)**2)
houseenv = np.maximum(seg(T('curb') - 0.6, T('climbed') + 1.0), seg(T('three') - 0.2, T('morning') - 0.2))
out += (lp(air, 7000) * 0.012 * houseenv).astype(np.float32)
# ---- sfx
def ping(at, f=1320, g=0.25):
    x = np.arange(int(1.2*sr))/sr; put((np.sin(2*np.pi*f*x) + 0.4*np.sin(2*np.pi*f*2*x)) * np.exp(-x*5) * g * 0.25, at)
def buzz(at, g=0.4, d=0.28):
    x = np.arange(int(d*sr))/sr; put(np.sign(np.sin(2*np.pi*165*x)) * np.sin(np.pi*x/d) * g * 0.08, at)
def tap(at, g=0.4):
    x = np.arange(int(0.12*sr))/sr; put(np.sin(2*np.pi*900*x) * np.exp(-x*60) * g * 0.2, at)
def thud(at, g=0.6):
    x = np.arange(int(0.45*sr))/sr; put((np.sin(2*np.pi*70*x)*np.exp(-x*12) + lp(rng.normal(size=len(x)), 900)*np.exp(-x*25)*0.5) * g * 0.35, at)
def creak(at, d=1.2, g=0.4):
    x = np.arange(int(d*sr))/sr; f = 180 + 120*np.sin(np.pi*x/d)**2
    put(lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)) * np.sin(np.pi*x/d), 1200) * g * 0.07, at)
def whoosh(at, d=0.7, g=0.3):
    x = np.arange(int(d*sr))/sr; put(lp(rng.normal(size=len(x)), 1500)*np.sin(np.pi*x/d)**2*g*0.12, at)
def beep(at, g=0.3):
    x = np.arange(int(0.2*sr))/sr; put(np.sin(2*np.pi*880*x)*np.sin(np.pi*x/0.2)*g*0.1, at)
ping(T('request') - 0.05); buzz(T('request') - 0.05)
for q in range(6): buzz(T('buzzing') + q * 0.7, 0.35, 0.22)
for a in (T('buzzing') + 0.2, T('buzzing') + 1.1, T('buzzing') + 2.0): ping(a, 1100, 0.12)
for k in range(5): beep(T('doorbell') + 0.4 + k * 1.0, 0.25)
creak(T('wide') - 0.5)
tap(T('accepted') + 0.0); ping(T('accepted') + 0.1, 1760, 0.2)
whoosh(T('faster'), 1.4, 0.5)
thud(T('climbed') + 0.9); whoosh(T('climbed') + 0.6, 0.5, 0.2)
thud(T('three') - 0.05)
for a in np.arange(T('typed'), T('tunde#3') + 0.3, 0.16): tap(a + rng.uniform(0, 0.05), 0.25)
ping(T('review') + 0.0, 1560, 0.3)
for q in range(5): ping(T('five') + q * 0.16, 1000 + q * 150, 0.12)
for a in (T('sleeping') + 1.0, T('drives') - 2.5, T('boy') - 3.5): whoosh(a, 0.9, 0.25)
# ---- mix: narrator clearly on top, bed very quiet
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
env_v = lp(np.abs(v), 5, 1); env_v /= (env_v.max() + 1e-6)
duck = 1 - 0.5 * np.clip(env_v * 2.2, 0, 1)
peak = np.abs(v).max() + 1e-6
mix = out * duck * 0.5 + v / peak * 0.92
mix = np.tanh(mix * 1.05) * 0.95
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
