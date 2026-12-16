"""Clockmaker sound: warm nostalgic piano+strings, ticking clocks, rain, word-synced SFX; narrator louder than bed."""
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
# --- score: Dm - Bb - F - C
CH = [[62,65,69],[58,62,65],[53,57,60],[60,64,67]]
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def note(m, d, g):
    x = np.arange(int(d * sr)) / sr; f = hz(m)
    s = (np.sin(2*np.pi*f*x) + .4*np.sin(4*np.pi*f*x) + .15*np.sin(6*np.pi*f*x)) * np.exp(-x * 1.5) * (1 - np.exp(-x * 250))
    return s * g
D = dur
F0, F1 = tw('remembered'), tw('wall')
ST = tw('stopped#2')
swell = 0.75 + 0.3 * sm(F0, F0 + 4) - 0.55 * sm(F1 - 1, F1) * (1 - sm(ST - 0.2, ST)) + 0.35 * sm(ST + 1, ST + 6) - 0.25 * sm(D - 6, D - 1)
pad = np.zeros(n); step = 4.0
for k in range(int(dur / step) + 1):
    ch = CH[k % 4]; a = k * step
    w = np.sin(np.pi * np.clip((t - a + 0.8) / (step + 1.6), 0, 1)) ** 2
    for m in ch:
        for dt in (0, 0.07):
            pad += w * np.sin(2*np.pi*hz(m-12)*(1+dt*0.004)*t) * 0.024
    pad += w * np.sin(2*np.pi*hz(ch[0]-24)*t) * 0.04
pad = lp(pad, 1500) * (0.85 + 0.15 * np.sin(2*np.pi*0.1*t)) * swell
out += pad.astype(np.float32)
beat = 0.5
for k in range(int(dur / step) + 1):
    ch = CH[k % 4]; a = k * step
    hi = F0 < a < F1 or a > ST
    seq = [ch[0]+12, ch[1]+12, ch[2]+12, ch[1]+12, ch[2]+12, ch[1]+12, ch[0]+12, ch[2]+12] if hi else [ch[0], ch[1]+12, ch[2]+12, ch[1]+12, ch[2]+12, ch[1]+12, ch[0]+12, ch[1]+12]
    if F1 - 2 < a < ST: continue   # hold the music while the watch approaches 3:17
    for i, m in enumerate(seq):
        put(note(m, 1.8, 0.10 * (0.7 + 0.3*(i % 2 == 0)) * (1.2 if hi else 0.9)), a + i * beat)
    put(note(ch[0]-12, 3.5, 0.16), a)
# --- ticking clocks (shop = whole film except rain/hospital parts) and rain
def tick(at, g, hi=1800):
    m = int(0.05*sr); x = np.arange(m)/sr
    put(np.sin(2*np.pi*hi*x)*np.exp(-x*160)*g + hp(rng.normal(size=m), 3000)*np.exp(-x*220)*g*.4, at)
sec = 0
for at in np.arange(3.0, D - 1, 1.0):
    quiet = F1 - 1.5 < at < ST            # silence before the stop
    if quiet: continue
    tick(at, 0.045 if at < 20 else 0.07, 1500 if int(at) % 2 else 1900)
rain = hp(lp(rng.normal(size=n), 6000), 800) * 0.012 * (sq(0, 19, 1.5) + 0.25 + 0.6*sq(D-11, D, 1.5))
out += rain.astype(np.float32)
def foot(at, g=0.12):
    m = int(0.12*sr); x = np.arange(m)/sr
    put(np.sin(2*np.pi*90*x)*np.exp(-x*30)*g + hp(rng.normal(size=m), 1200)*np.exp(-x*40)*0.04, at)
def bell(at, g=0.25):
    x = np.arange(int(2.5*sr))/sr
    put(sum(np.sin(2*np.pi*f*x)*a for f, a in ((2093,1),(3136,.5),(4186,.25)))*np.exp(-x*3.2)*g*.25, at)
def whoosh(at, d=0.5, g=0.3):
    x = np.arange(int(d*sr))/sr; put(lp(rng.normal(size=len(x)), 700)*np.sin(np.pi*x/d)*g*.1, at)
def click(at, g=0.3):
    m = int(.04*sr); x = np.arange(m)/sr
    put((np.sin(2*np.pi*900*x)+hp(rng.normal(size=m),2500))*np.exp(-x*120)*g*.3, at)
def chime(at, g=0.3):
    x = np.arange(int(3.5*sr))/sr
    put(sum(np.sin(2*np.pi*f*x)*a for f, a in ((587,1),(1175,.5),(1760,.25)))*np.exp(-x*1.1)*g*.3, at)
def clunk(at, g=0.4):
    m = int(.5*sr); x = np.arange(m)/sr
    put(np.sin(2*np.pi*70*x)*np.exp(-x*12)*g*.5 + lp(rng.normal(size=m),500)*np.exp(-x*20)*g*.15, at)
bell(tw('walked'), .9)                              # shop door bell
for a in np.arange(tw('owner')-1.2, tw('owner')+0.4, 0.5): foot(a, .06)
whoosh(tw('inside') - 0.2, .35, .25)
click(tw('opened')+0.4, .6); click(tw('opened')+0.7, .4)   # case opens
chime(tw('remembered') + 0.1, .5)                 # into the memory
for a in np.arange(tw('built')+0.2, tw('brake')+1.2, 0.18): click(a, .25)   # tiny gears
clunk(tw('brake') + 0.3, .8)
chime(ST - 0.1, 1.0); clunk(ST, 1.0)               # the watch stops
for a in (tw('desks'), tw('kitchens'), tw('hospital')): clunk(a + 0.1, .3)
click(tw('closed#1') - 0.2, .6)
clunk(tw('turned') + 0.6, .6)                       # sign flip
chime(tw('give#1') + 0.2, .6)
# --- mix: narrator clearly on top
v = np.zeros(n, np.float32); v[:min(n, len(voice))] = voice[:n]
env_v = lp(np.abs(v), 5, 1); env_v /= (env_v.max() + 1e-6)
duck = 1 - 0.55 * np.clip(env_v * 2.2, 0, 1)
peak = np.abs(v).max() + 1e-6
mix = out * duck * 0.85 + v / peak * 0.9
mix = np.tanh(mix * 1.1) * 0.95
wavfile.write(sys.argv[4], sr, (mix * 32767).astype(np.int16))
