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
# --- bed: very quiet low drone (no melody), night wind, crickets, distant generator
def hz(m): return 440 * 2 ** ((m - 69) / 12)
T = lambda w: tw(w)
def seg(a, b, fade=0.8): return sm(a, a + fade) * (1 - sm(b - fade, b))
pad = np.zeros(n)
for m, g in ((28, 0.06), (35, 0.04), (40, 0.025)):
    for dt in (-0.5, 0.0, 0.45):
        pad += g * np.sin(2*np.pi*(hz(m)+dt)*t + dt) * (0.8 + 0.2*np.sin(2*np.pi*(0.05+0.01*(m%3))*t))
out += lp(pad, 200).astype(np.float32) * 0.9
wind = lp(rng.normal(size=n), 380) * (0.55 + 0.45 * np.sin(2*np.pi*0.09*t + 1)**2)
out += (wind * 0.045).astype(np.float32)
chirp = hp(rng.normal(size=n), 4200) * (np.sin(2*np.pi*5.3*t) > 0.55) * (0.6 + 0.4*np.sin(2*np.pi*0.2*t)**2)
out += (lp(chirp, 6500) * 0.004).astype(np.float32)
gen = lp(np.sign(np.sin(2*np.pi*38*t)) * 0.5 + rng.normal(size=n) * 0.2, 160) * seg(T('thirty'), T('carried') + 4, 2.0)
out += (gen * 0.02).astype(np.float32)
def thud(at, g=0.6, f=62):
    x = np.arange(int(0.6*sr))/sr; put((np.sin(2*np.pi*f*x)*np.exp(-x*9) + lp(rng.normal(size=len(x)), 500)*np.exp(-x*22)*0.4) * g * 0.35, at)
def whoosh(at, d=0.7, g=0.3):
    x = np.arange(int(d*sr))/sr; put(lp(rng.normal(size=len(x)), 1500)*np.sin(np.pi*x/d)**2*g*0.12, at)
def creak(at, d=1.6, g=0.4):
    x = np.arange(int(d*sr))/sr; f = 120 + 90*np.sin(np.pi*x/d)**2
    put(lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)) * np.sin(np.pi*x/d), 900) * g * 0.07, at)
def clank(at, g=0.4):
    x = np.arange(int(0.5*sr))/sr; put(sum(np.sin(2*np.pi*f*x)*np.exp(-x*(14+f/400)) for f in (1650, 2430, 3310)) * g * 0.05, at)
def horn(at, d=3.2, g=0.3, f=73.4):
    x = np.arange(int(d*sr))/sr; e = np.sin(np.pi*np.clip(x/d, 0, 1))**1.5
    put(lp(np.sign(np.sin(2*np.pi*f*x))*0.6 + np.sin(2*np.pi*f*2*x)*0.3, 420) * e * g * 0.09, at)
def crackle(a, b, g=0.3):
    m = seg(a, b, 0.6); c = (rng.random(n) > 0.9992).astype(np.float32); c = lp(c * rng.normal(size=n), 3000); out[:] += (c * m * g * 0.5).astype(np.float32)
def coin(at, g=0.25):
    x = np.arange(int(0.8*sr))/sr; put((np.sin(2*np.pi*2300*x)+0.5*np.sin(2*np.pi*3450*x))*np.exp(-x*9)*g*0.05, at)
def laugh(at, d=2.0, g=0.3):
    x = np.arange(int(d*sr))/sr; mod = (np.sin(2*np.pi*5.5*x) > 0).astype(float); put(lp(np.sign(np.sin(2*np.pi*140*x)) * mod * np.sin(np.pi*x/d), 1400) * g * 0.05, at)
def hiss(at, d=2.4, g=0.3):
    x = np.arange(int(d*sr))/sr; put(hp(lp(rng.normal(size=len(x)), 5000), 1800) * np.sin(np.pi*x/d)**0.6 * g * 0.06, at)
def boots(a, b, g=0.2):
    for k in np.arange(a, b, 0.52): thud(k, g * 0.5, 95)
def morse(a, k=6, g=0.3):
    for i in range(k):
        x = np.arange(int(0.05*sr))/sr; put(np.sin(2*np.pi*1500*x) * np.exp(-x*40) * g * 0.05, a + i * rng.choice([0.14, 0.22, 0.31]) * (i + 1) * 0.6)
def gun(at, g=0.4):
    x = np.arange(int(0.5*sr))/sr; put(lp(rng.normal(size=len(x)), 1800) * np.exp(-x*16) * g * 0.35, at)
def boom(at, g=0.8):
    x = np.arange(int(1.6*sr))/sr; put((np.sin(2*np.pi*(48 - 14*np.minimum(x, 1))*x) * np.exp(-x*3) + lp(rng.normal(size=len(x)), 700) * np.exp(-x*5) * 0.6) * g * 0.4, at)
def engine(a, b, g=0.25, f=48):
    m = seg(a, b, 1.0); out[:] += (lp(np.sign(np.sin(2*np.pi*f*t*(1+0.02*np.sin(2*np.pi*0.7*t)))), 260) * m * g * 0.05).astype(np.float32)
whoosh(T('germans') - 0.4, 1.0, 0.2)
for a in (T('real'), T('crew'), T('built')): hiss(a - 0.2, 2.8, 0.4)
engine(T('truck') - 0.5, T('truck') + 3, 0.5)
thud(T('sherman'), 0.2, 70)
for a in np.arange(T('noise'), T('noise') + 7, 0.9): gun(a + rng.uniform(0, 0.4), 0.18)
for a in np.arange(T('gunfire'), T('gunfire') + 1.8, 0.13): gun(a + rng.uniform(0, 0.08), 0.22)
engine(T('engines'), T('boots') + 3, 0.4, 55)
boots(T('boots'), T('boots') + 3.2, 0.3)
morse(T('tapped'), 9, 0.7)
engine(T('danger') - 0.3, T('shell') + 1, 0.35, 60)
boom(T('end') - 0.3, 0.9)
engine(T('march'), T('march') + 5, 0.3, 50)
whoosh(T('planes') - 0.2, 2.5, 0.25)
for a in np.arange(T('crossed'), T('crossed') + 6, 0.8): thud(a, 0.06, 60)
# ---- mix: narrator clearly on top, bed very quiet
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
env_v = lp(np.abs(v), 5, 1); env_v /= (env_v.max() + 1e-6)
duck = 1 - 0.5 * np.clip(env_v * 2.2, 0, 1)
peak = np.abs(v).max() + 1e-6
mix = out * duck * 0.5 + v / peak * 0.92
mix = np.tanh(mix * 1.05) * 0.95
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
