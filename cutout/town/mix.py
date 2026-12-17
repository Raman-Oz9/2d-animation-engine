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
# --- score: Am - F - C - G, soft modern pulse
CH = [[57,60,64],[53,57,60],[60,64,67],[55,59,62]]
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def note(m, d, g):
    x = np.arange(int(d * sr)) / sr; f = hz(m)
    s = (np.sin(2*np.pi*f*x) + .3*np.sin(4*np.pi*f*x)) * np.exp(-x * 2.2) * (1 - np.exp(-x * 200))
    return s * g
D = dur
Y = tw('yes'); C4 = tw('crack#3'); SW = tw('saw'); EN = tw('used')
swell = 0.7 - 0.3 * sm(Y - 1, Y) * (1 - sm(C4, C4 + 0.3)) + 0.5 * sm(SW, SW + 4) - 0.2 * sm(D - 5, D - 1)
pad = np.zeros(n); step = 4.0
for k in range(int(dur / step) + 1):
    ch = CH[k % 4]; a = k * step
    w = np.sin(np.pi * np.clip((t - a + 0.8) / (step + 1.6), 0, 1)) ** 2
    for m in ch:
        for dt in (0, 0.07):
            pad += w * np.sin(2*np.pi*hz(m-12)*(1+dt*0.004)*t) * 0.022
    pad += w * np.sin(2*np.pi*hz(ch[0]-24)*t) * 0.035
pad = lp(pad, 1400) * (0.85 + 0.15 * np.sin(2*np.pi*0.1*t)) * swell
out += pad.astype(np.float32)
beat = 0.5
for k in range(int(dur / step) + 1):
    ch = CH[k % 4]; a = k * step
    if Y - 0.5 < a < C4 + 0.2: continue
    soft = a > SW
    seq = [ch[0]+12, ch[2]+12, ch[1]+12, ch[2]+12, ch[0]+12, ch[2]+12, ch[1]+12, ch[2]+12]
    for i, m in enumerate(seq):
        put(note(m, 1.2, 0.07 * (0.7 + 0.3*(i % 2 == 0)) * (1.3 if soft else 1.0)), a + i * beat)
    put(note(ch[0]-12, 3.0, 0.12), a)
# soft pulse (low thump every beat during the opening/middle)
for a in np.arange(0.5, Y - 1, 1.0):
    m = int(.3*sr); x = np.arange(m)/sr
    put(np.sin(2*np.pi*(55+40*np.exp(-x*30))*x)*np.exp(-x*14)*0.06, a)
# --- town ambience: distant crowd murmur and evening air
mur = lp(rng.normal(size=n), 900) * (0.6 + 0.4*np.sin(2*np.pi*0.23*t + 1)**2)
out += (mur * 0.010 * (0.6 + 0.8*sm(tw('election'), tw('election')+2))).astype(np.float32)
def crack(at, g=0.6, length=0.9):
    m = int(length*sr); x = np.arange(m)/sr
    s = hp(rng.normal(size=m), 2500) * np.exp(-x*35) * 0.9
    for d, a in ((0.03, .6), (0.07, .5), (0.12, .35), (0.2, .25)):
        k = int(d*sr); s[k:k+int(.03*sr)] += hp(rng.normal(size=int(.03*sr)), 4000) * a * np.exp(-np.arange(int(.03*sr))/sr*120)
    s += np.sin(2*np.pi*3200*x) * np.exp(-x*40) * 0.2
    put(s, at, g * 0.5)
def shatter(at, g=1.0):
    m = int(1.8*sr); x = np.arange(m)/sr
    s = hp(rng.normal(size=m), 2000) * np.exp(-x*5) * 0.7
    for i in range(30):
        k = int(rng.uniform(0, 1.2)*sr); l = int(.02*sr)
        s[k:k+l] += np.sin(2*np.pi*rng.uniform(3000, 6500)*np.arange(l)/sr) * np.exp(-np.arange(l)/sr*150) * 0.5
    put(s, at, g * 0.5)
def buzz(at, g=0.3):
    m = int(.35*sr); x = np.arange(m)/sr
    put(np.sign(np.sin(2*np.pi*170*x)) * np.sin(np.pi*x/.35) * g*.15, at)
def whoosh(at, d=0.5, g=0.3):
    x = np.arange(int(d*sr))/sr; put(lp(rng.normal(size=len(x)), 700)*np.sin(np.pi*x/d)*g*.1, at)
def chime(at, g=0.3):
    x = np.arange(int(3.5*sr))/sr
    put(sum(np.sin(2*np.pi*f*x)*a for f, a in ((659,1),(1318,.5),(1976,.25)))*np.exp(-x*1.1)*g*.3, at)
def gasp(at, g=0.3):
    x = np.arange(int(.6*sr))/sr; put(lp(rng.normal(size=len(x)), 2200)*np.sin(np.pi*x/.6)**2*g*.15, at)
def thud(at, g=0.5):
    m = int(.5*sr); x = np.arange(m)/sr
    put(np.sin(2*np.pi*60*x)*np.exp(-x*10)*g*.5, at)
whoosh(tw('lie') - 0.2, .4, .25)
buzz(tw('showed') - 0.3)
crack(tw('crack'), 0.9); shatter(tw('shattered') - 0.05, 0.9)
crack(tw('crack#1'), 0.7); crack(tw('crack#2'), 0.7)
buzz(tw('whispered') + 0.2, 0.2)
thud(tw('yes') + 0.2, 0.7)
crack(tw('crack#3'), 1.1); shatter(tw('crack#3') + 0.05, 0.5)
for a in (tw('saw'), tw('lifted')): gasp(a, 0.5)
for i, a in enumerate(np.arange(tw('one#1') - 0.2, tw('cracks#1') + 0.3, 0.45)): crack(a, 0.25, 0.5)
chime(tw('used') - 0.2, 0.8)
# --- mix: narrator clearly on top, bed quieter than the clockmaker
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
env_v = lp(np.abs(v), 5, 1); env_v /= (env_v.max() + 1e-6)
duck = 1 - 0.55 * np.clip(env_v * 2.2, 0, 1)
peak = np.abs(v).max() + 1e-6
mix = out * duck * 0.7 + v / peak * 0.9
mix = np.tanh(mix * 1.1) * 0.95
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
