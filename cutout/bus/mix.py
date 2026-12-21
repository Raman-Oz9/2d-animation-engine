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
# --- bed: very quiet dark ambient (open fifths, no melody), room tone, warm lift at sunrise
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def seg(a, b, fade=0.8): return sm(a, a + fade) * (1 - sm(b - fade, b))
pad = np.zeros(n)
for m, g in ((33, 0.06), (40, 0.045), (45, 0.03), (52, 0.018)):
    for dt in (-0.5, 0.0, 0.45):
        pad += g * np.sin(2*np.pi*(hz(m)+dt)*t + dt) * (0.8 + 0.2*np.sin(2*np.pi*(0.04+0.01*(m%3))*t))
warm = np.zeros(n)
for m in (50, 57, 62, 66):
    warm += np.sin(2*np.pi*hz(m)*t) * 0.014 + np.sin(2*np.pi*hz(m)*1.004*t) * 0.009
hope = sm(70.0, 74.0)
pad = lp(pad, 260) * (1 - 0.5 * hope); warm = lp(warm, 700) * hope
out += (pad + warm).astype(np.float32) * 0.9
room = lp(rng.normal(size=n), 300) * 0.02; out += room.astype(np.float32)
def thud(at, g=0.6, f=62):
    x = np.arange(int(0.6*sr))/sr; put((np.sin(2*np.pi*f*x)*np.exp(-x*9) + lp(rng.normal(size=len(x)), 500)*np.exp(-x*22)*0.4) * g * 0.35, at)
def click(at, g=0.3):
    x = np.arange(int(0.04*sr))/sr; put(hp(rng.normal(size=len(x)), 2500)*np.exp(-x*140)*g*0.08, at)
def typing(a, b, g=0.3):
    x = a
    while x < b: click(x, g*(0.6+0.4*rng.random())); x += rng.uniform(0.07, 0.2)
def ring(a, b, g=0.35):
    x = a
    while x < b:
        for k in (0, 0.22):
            d = np.arange(int(0.16*sr))/sr; put((np.sin(2*np.pi*880*d)+0.6*np.sin(2*np.pi*1320*d))*np.sin(np.pi*d/0.16)*g*0.07, x+k)
        x += 1.0
def beep(at, g=0.3, f=1200, d=0.12):
    x = np.arange(int(d*sr))/sr; put(np.sin(2*np.pi*f*x)*np.sin(np.pi*x/d)*g*0.06, at)
def siren(a, b, g=0.3):
    x = np.arange(int((b-a)*sr))/sr; f = 700 + 300*np.sin(2*np.pi*0.55*x); ph = 2*np.pi*np.cumsum(f)/sr
    e = np.minimum(1, x/1.0) * np.minimum(1, (b-a-x)/1.2)
    put(lp(np.sign(np.sin(ph))*0.5 + np.sin(ph), 1800) * e * g * 0.06, a)
def door(at, g=0.5):
    x = np.arange(int(0.5*sr))/sr; put(lp(rng.normal(size=len(x)), 400)*np.exp(-x*12)*g*0.3 + np.sin(2*np.pi*120*x)*np.exp(-x*14)*g*0.2, at)
def whoosh(at, d=0.7, g=0.3):
    x = np.arange(int(d*sr))/sr; put(lp(rng.normal(size=len(x)), 1500)*np.sin(np.pi*x/d)**2*g*0.12, at)
def car(a, b, g=0.3):
    x = np.arange(int((b-a)*sr))/sr; put(lp(rng.normal(size=len(x)), 500) * np.sin(np.pi*x/(b-a))**1.5 * g * 0.15, a)
def paper(at, d=0.5, g=0.3):
    x = np.arange(int(d*sr))/sr; put(hp(rng.normal(size=len(x)), 2000) * np.exp(-x*6) * g * 0.07, at)
def bird(at, g=0.2):
    for k in range(3):
        x = np.arange(int(0.12*sr))/sr; put(np.sin(2*np.pi*(3200+600*k)*x)*np.sin(np.pi*x/0.12)*g*0.04, at + k*0.16)
def rumble(a, b, g=0.25):
    x = np.arange(int((b-a)*sr))/sr; put(lp(rng.normal(size=len(x)), 140) * g * 0.22 * (0.8+0.2*np.sin(2*np.pi*11*x)) * np.minimum(1, x/0.8) * np.minimum(1, (b-a-x)/0.8), a)
def hiss(at, d=0.7, g=0.3):
    x = np.arange(int(d*sr))/sr; put(hp(rng.normal(size=len(x)), 3000)*np.exp(-x*4)*g*0.08, at)
def mbeep(at, g=0.25):
    beep(at, g, 1000, 0.09)
rumble(0, 19, 0.5); rumble(23.6, 29.5, 0.45); rumble(29.5, 56.3, 0.4); rumble(88, 92, 0.3)
hiss(21.5, 0.9, 0.5); hiss(23.3, 0.9, 0.5); beep(5.2, 0.3, 1400, 0.1); beep(5.5, 0.3, 1400, 0.1)
hiss(56.0, 1.2, 0.6); whoosh(10.9, 0.5, 0.2); whoosh(19.0, 0.6, 0.2); whoosh(64.7, 0.8, 0.25)
for a in (57.8, 58.1): bird(a, 0.0)
thud(53.6, 0.5, 55); thud(54.1, 0.4, 55); thud(54.9, 0.5, 52)
x0 = 64.8
while x0 < 88: beep(x0, 0.22, 1050, 0.08); x0 += 0.85
whoosh(8.5, 0.6, 0.2); whoosh(36.2, 0.5, 0.15); whoosh(40.5, 0.5, 0.15); whoosh(77.1, 0.5, 0.15); whoosh(79.8, 0.5, 0.15)
for a in (88.5, 89.7, 90.6): bird(a, 0.25)
# ---- mix: narrator clearly on top, bed very quiet
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
env_v = lp(np.abs(v), 5, 1); env_v /= (env_v.max() + 1e-6)
duck = 1 - 0.5 * np.clip(env_v * 2.2, 0, 1)
peak = np.abs(v).max() + 1e-6
mix = out * duck * 0.5 + v / peak * 0.92
mix = np.tanh(mix * 1.05) * 0.95
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
