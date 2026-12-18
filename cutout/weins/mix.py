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
dawn = sm(T('dawn') - 1.0, T('dawn') + 2.5)
warm = np.zeros(n)
for m in (50, 57, 62):
    warm += np.sin(2*np.pi*hz(m)*t) * 0.014 + np.sin(2*np.pi*hz(m)*1.004*t) * 0.009
pad = lp(pad, 220) * (1 - 0.4 * dawn); warm = lp(warm, 700) * dawn * (1 - sm(T('wives') + 0.5, T('wives') + 2.5) * 0.3)
out += (pad + warm).astype(np.float32) * 0.9
wind = lp(rng.normal(size=n), 420) * (0.55 + 0.45 * np.sin(2*np.pi*0.11*t + 1)**2)
out += (wind * 0.05).astype(np.float32)
air = hp(rng.normal(size=n), 4800) * (0.5 + 0.5*np.sin(2*np.pi*6*t)**2); birds = seg(T('dawn') - 0.5, n / sr)
out += (lp(air, 7000) * 0.006 * birds).astype(np.float32)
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
horn(0.2, 3.4, 0.35)
for a in (T('catapults'), T('catapults') + 0.0): whoosh(a - 0.1, 0.9, 0.4)
thud(T('walls') + 0.1, 0.9, 55); thud(T('walls') + 0.2, 0.4, 90)
for a in np.arange(T('siege'), T('empty'), 1.3): thud(a, 0.12, 52)
crackle(T('tent'), T('fall') + 1.0, 0.5)
for a in (T('gold'), T('gold') + 0.15, T('gold') + 0.32, T('jewels') + 0.1, T('jewels') + 0.3, T('silver') + 0.1, T('silver') + 0.3): coin(a)
creak(T('opened') - 0.1, 1.7, 0.6); thud(T('opened') + 1.4, 0.5, 48); horn(T('dawn'), 3.6, 0.3, 65.4)
for k, a in enumerate(np.arange(T('instead'), T('instead') + 6.0, 0.62)): thud(a, 0.07, 80)
for k in range(8): clank(T('drew') + k * 0.16 + rng.uniform(0, 0.05), 0.5)
thud(T('roared') + 0.2, 0.3, 70); whoosh(T('every') + 0.1, 1.0, 0.2)
laugh(T('laugh'), 2.2, 0.35)
thud(T('word') + 0.6, 0.5, 46)
# ---- mix: narrator clearly on top, bed very quiet
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
env_v = lp(np.abs(v), 5, 1); env_v /= (env_v.max() + 1e-6)
duck = 1 - 0.5 * np.clip(env_v * 2.2, 0, 1)
peak = np.abs(v).max() + 1e-6
mix = out * duck * 0.5 + v / peak * 0.92
mix = np.tanh(mix * 1.05) * 0.95
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
