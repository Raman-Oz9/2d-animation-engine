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
# --- bed: very quiet dark drone (open fifths, no melody), wind, camp air; a slow soft war-drum only during the siege and the standoff
def hz(m): return 440 * 2 ** ((m - 69) / 12)
T = lambda w: tw(w)
def seg(a, b, fade=0.8): return sm(a, a + fade) * (1 - sm(b - fade, b))
pad = np.zeros(n)
for m, g in ((26, 0.06), (33, 0.045), (38, 0.03), (45, 0.018)):
    for dt in (-0.5, 0.0, 0.45):
        pad += g * np.sin(2*np.pi*(hz(m)+dt)*t + dt) * (0.8 + 0.2*np.sin(2*np.pi*(0.04+0.01*(m%3))*t))
warm = np.zeros(n)
for m in (50, 57, 62, 66):
    warm += np.sin(2*np.pi*hz(m)*t) * 0.014 + np.sin(2*np.pi*hz(m)*1.004*t) * 0.009
hope = sm(70.0, 74.0)
pad = lp(pad, 220) * (1 - 0.5 * hope); warm = lp(warm, 700) * hope
out += (pad + warm).astype(np.float32) * 0.9
wind = lp(rng.normal(size=n), 420) * (0.55 + 0.45 * np.sin(2*np.pi*0.11*t + 1)**2)
out += (wind * 0.045).astype(np.float32)
# ---- sfx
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
def bell(at, g=0.5):
    x = np.arange(int(4.0*sr))/sr; put(sum(np.sin(2*np.pi*f*x)*np.exp(-x*d)*a for f, d, a in ((392, 1.1, 1.0), (784, 1.6, 0.5), (1175, 2.2, 0.3), (1590, 3.0, 0.2)))*g*0.12, at)
def grain(at, d=2.2, g=0.3):
    for k in range(int(d*40)): x = np.arange(int(0.03*sr))/sr; put(hp(rng.normal(size=len(x)), 3000)*np.exp(-x*160)*g*0.05, at + rng.uniform(0, d)*(0.4+0.6*rng.random()))
def oink(at, g=0.35):
    x = np.arange(int(0.45*sr))/sr; f = 190 - 70*x/0.45; put(lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*x/0.45), 1100)*g*0.08, at)
def step(a, b, g=0.08, per=0.55):
    for x in np.arange(a, b, per): thud(x, g, 90)
def rustle(at, d=0.8, g=0.3):
    x = np.arange(int(d*sr))/sr; put(hp(rng.normal(size=len(x)), 1800) * np.sin(np.pi*x/d)**2 * (0.5 + 0.5*rng.random(len(x))) * g * 0.05, at)
def dig(at, g=0.3):
    x = np.arange(int(0.5*sr))/sr; put(lp(rng.normal(size=len(x)), 700) * np.exp(-x*14) * g * 0.22 + hp(rng.normal(size=len(x)), 2500) * np.exp(-x*40) * g * 0.05, at)
step(0.4, 4.4, 0.07); creak(3.9, 1.5, 0.25); clank(4.6, 0.3)
step(6.0, 10.2, 0.07); step(13.9, 16.0, 0.07); rustle(16.5, 0.9, 0.2)
creak(21.2, 0.9, 0.2); rustle(23.0, 0.9, 0.3); clank(24.1, 0.4); rustle(26.0, 1.4, 0.2); step(26.2, 28.8, 0.05, 0.45)
rustle(33.5, 3.0, 0.15); clank(37.6, 0.5); clank(38.2, 0.3)
for a in np.arange(39.6, 44.6, 0.9): dig(a, 0.3 + 0.1*rng.random())
clank(41.0, 0.2); clank(42.6, 0.2)
thud(47.55, 1.0, 55); thud(47.65, 0.5, 90); step(47.7, 49.0, 0.12, 0.5)
for a in (49.8, 50.6, 51.4): thud(a, 0.6, 70)
creak(56.5, 1.4, 0.3); step(57.0, 59.7, 0.07, 0.65); rustle(62.4, 0.6, 0.3); step(62.8, 64.2, 0.07, 0.4)
rustle(64.6, 0.8, 0.15); dig(70.3, 0.3); dig(70.9, 0.3); clank(71.3, 0.3); clank(71.55, 0.25); clank(72.5, 0.3); clank(72.7, 0.25)
# ---- mix: narrator clearly on top, bed very quiet
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
env_v = lp(np.abs(v), 5, 1); env_v /= (env_v.max() + 1e-6)
duck = 1 - 0.5 * np.clip(env_v * 2.2, 0, 1)
peak = np.abs(v).max() + 1e-6
mix = out * duck * 0.5 + v / peak * 0.92
mix = np.tanh(mix * 1.05) * 0.95
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
