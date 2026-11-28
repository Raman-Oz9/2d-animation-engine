"""Sound design and final mix for the Short. Everything is synthesised here, so
there is nothing to license: sea, wind, rain, thunder, footsteps, a low score.

    python3 cutout/sound.py cutout/audio shots.json out/mix.wav
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, resample_poly, sosfilt

SR = 48000
audio_dir, shots_file, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
timing = json.loads((audio_dir / "timing.json").read_text())
info = json.loads(shots_file.read_text())
shots = {name: (a, b) for name, a, b in info["shots"]}
DUR = timing["duration"]
N = int(DUR * SR)
rng = np.random.default_rng(1900)
T = np.arange(N) / SR


def word(beat, text):
    b = next(b for b in timing["beats"] if b["id"] == beat)
    return next(w["s"] for w in b["words"] if w["w"].lower().strip(".,?!") == text.lower())


def filt(x, kind, freq, order=2):
    return sosfilt(butter(order, freq, kind, fs=SR, output="sos"), x)


def noise(n):
    return rng.standard_normal(n)


def norm(x, peak=1.0):
    return x / (np.max(np.abs(x)) + 1e-9) * peak


def place(buf, x, at, gain=1.0, pan=0.0):
    i = max(0, int(at * SR))
    j = min(N, i + len(x))
    if j <= i:
        return
    buf[i:j, 0] += x[: j - i] * gain * min(1, 1 - pan)
    buf[i:j, 1] += x[: j - i] * gain * min(1, 1 + pan)


def curve(points):
    t, v = zip(*points)
    return np.interp(T, t, v)


bed = np.zeros((N, 2))
sfx = np.zeros((N, 2))

# --- ambience: level follows the shot on screen ----------------------------
inside = ["shotBeds", "shotGone", "shotShock", "shotHooks", "shotThirdCoat"]
sea_level = {"shotSpyglass": .8, "shotStorm": 1.25, "shotArrival": .65, "shotClimb": .6, "shotAlone": .55,
             "shotDoor": .45, "shotRailings": .75, "shotRock": .7, "shotWave": 1.2, "shotRun": 1.0, "shotEnd": .6}
rain_level = {"shotGoesDark": .6, "shotSpyglass": .7, "shotStorm": 1.0, "shotClimb": .5, "shotAlone": .6,
              "shotDoor": .65, "shotWave": 1.0, "shotRun": 1.1, "shotEnd": .2}


def level(table, default, muffled):
    pts = []
    for name, (a, b) in shots.items():
        v = muffled if name in inside else table.get(name, default)
        pts += [(a + .06, v), (b - .06, v)]
    return curve(sorted(pts))


for ch in range(2):
    low = filt(noise(N), "lowpass", 420)
    mid = filt(noise(N), "bandpass", [350, 1700])
    swell = .55 + .45 * np.sin(2 * np.pi * T / 5.3 + ch * 1.1) ** 2
    sea = norm(low) * .8 * swell + norm(mid) * .28 * swell ** 3
    wind = norm(filt(noise(N), "bandpass", [240, 620])) * (.4 + .35 * np.sin(2 * np.pi * T / 7.1 + ch) + .2 * np.sin(2 * np.pi * T / 2.7))
    drops = norm(filt(noise(N), "highpass", 2800))
    sv = level(sea_level, .55, .16)
    bed[:, ch] = sea * sv * .17 + wind * sv * .07 + drops * level(rain_level, .0, .09) * .045

# --- score: a slow D minor drone that tightens toward the wave ---------------
score = np.zeros((N, 2))


def pad(notes, a, b, gain):
    n = int((b - a + 1.2) * SR)
    t = np.arange(n) / SR
    env = np.minimum(1, t / 1.1) * np.clip((b - a + 1.2 - t) / 1.2, 0, 1)
    for ch in range(2):
        x = np.zeros(n)
        for m in notes:
            f = 440 * 2 ** ((m - 69) / 12)
            for det in (-.17, .13):
                ph = 2 * np.pi * (f + det * (1 + ch * .4)) * t
                x += np.sin(ph) + .28 * np.sin(2 * ph) + .1 * np.sin(3 * ph)
        place_one = filt(x * env / (len(notes) * 2.2), "lowpass", 1500)
        i = int(a * SR)
        j = min(N, i + n)
        score[i:j, ch] += place_one[: j - i] * gain


climb, empty, coat = shots["shotArrival"][0], shots["shotDoor"][0], shots["shotHooks"][0]
landing, wave, run, end = (shots[k][0] for k in ("shotRailings", "shotWave", "shotRun", "shotEnd"))
pad([38, 45, 50, 53], 0.0, climb, .8)
pad([34, 41, 46, 50], climb, empty, .8)
pad([36, 43, 48, 51], empty, coat, .85)
pad([38, 45, 50, 57], coat, landing, .8)
pad([34, 41, 46, 53], landing, wave, .95)
pad([33, 40, 45, 49], wave, run, 1.2)
pad([38, 45, 50, 53], run, end, 1.15)
pad([38, 45, 50, 57, 62], end, DUR - .4, .9)


def bell(m, dur=2.4):
    t = np.arange(int(dur * SR)) / SR
    f = 440 * 2 ** ((m - 69) / 12)
    return sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.6 + k)) / k ** 1.3 for k in (1, 2.01, 3.98)) * np.minimum(1, t / .006)


for at, m in [(.25, 74), (shots["shotSpyglass"][0], 69), (climb, 70), (empty, 72), (coat, 69), (landing, 65), (end, 74), (end + 1.5, 69)]:
    place(score, bell(m), at, .22, rng.uniform(-.3, .3))


def pulse():
    t = np.arange(int(.5 * SR)) / SR
    return np.sin(2 * np.pi * np.cumsum(62 * np.exp(-t * 4) + 34) / SR) * np.exp(-t * 9)


for a, b, step in [(climb + 1.8, empty, .93), (wave, run - .5, .46), (run, end, .54)]:
    for at in np.arange(a, b, step):
        place(score, pulse(), at, .42)
score *= .15


# --- effects ---------------------------------------------------------------
def thunder(dur=2.8):
    t = np.arange(int(dur * SR)) / SR
    crack = filt(noise(len(t)), "bandpass", [500, 4200]) * np.exp(-t * 11)
    roll = filt(noise(len(t)), "lowpass", 190, 3) * np.exp(-t * 1.3) * (1 + .6 * np.sin(2 * np.pi * 6.5 * t))
    return norm(norm(crack) * .5 + norm(roll)) * np.minimum(1, t / .004)


def hit(freq=70, dur=1.3):
    t = np.arange(int(dur * SR)) / SR
    boom = np.sin(2 * np.pi * np.cumsum(freq * np.exp(-t * 3) + 28) / SR) * np.exp(-t * 3.4)
    return norm(boom + .3 * filt(noise(len(t)), "lowpass", 600) * np.exp(-t * 16))


def whoosh(dur=.55):
    t = np.arange(int(dur * SR)) / SR
    return norm(filt(noise(len(t)), "bandpass", [300, 2600])) * np.sin(np.pi * t / dur) ** 2.5


def step(wet=False):
    t = np.arange(int(.2 * SR)) / SR
    x = np.sin(2 * np.pi * 95 * t) * np.exp(-t * 38) + norm(filt(noise(len(t)), "bandpass", [500, 3500] if wet else [200, 1400])) * np.exp(-t * (22 if wet else 45)) * .6
    return norm(x)


def knock_creak():
    t = np.arange(int(.9 * SR)) / SR
    f = 190 + 90 * t + 25 * np.sin(2 * np.pi * 9 * t)
    saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    creak = filt(saw * (noise(len(t)) * .25 + 1), "bandpass", [380, 1900]) * np.sin(np.pi * np.clip(t / .9, 0, 1)) ** 2
    return norm(creak)


def crash():
    t = np.arange(int(2.2 * SR)) / SR
    x = norm(filt(noise(len(t)), "lowpass", 2400)) * np.minimum(1, t / .08) * np.exp(-t * 2.1)
    return norm(x + hit(55, 2.2) * .8)


def clunk():
    t = np.arange(int(.7 * SR)) / SR
    return norm(np.sin(2 * np.pi * np.cumsum(240 * np.exp(-t * 5) + 40) / SR) * np.exp(-t * 6) + filt(noise(len(t)), "bandpass", [900, 3000]) * np.exp(-t * 60))


dark = word("dark", "goes") + .22
place(sfx, clunk(), dark, .4)
place(sfx, thunder(), dark + .55, .42, .35)
place(sfx, thunder(), shots["shotStorm"][0] + .55, .34, -.3)
place(sfx, whoosh(), shots["shotArrival"][0] - .2, .2)
place(sfx, hit(), shots["shotArrival"][0] + .12, .34)
a, b = shots["shotClimb"]
for k in range(3, 30):
    at = a + (k + .5 - 4.2) / 2.15
    if a <= at < b:
        place(sfx, step(), at, .2, -.1)
place(sfx, knock_creak(), shots["shotDoor"][0] + .35, .15)
place(sfx, hit(60), word("empty", "gone"), .5)
for i in range(2):
    place(sfx, hit(110, .5), shots["shotHooks"][0] + .35 + i * .2, .2)
place(sfx, hit(), shots["shotRock"][0] + .6, .36)
place(sfx, crash(), shots["shotRailings"][0] + .9, .18, .4)
w0, w1 = shots["shotWave"]
place(sfx, thunder(), w0 + .45, .34, -.4)
rise = np.arange(int((w1 - w0 - .55) * SR)) / SR
place(sfx, norm(filt(noise(len(rise)), "lowpass", 750)) * (rise / rise[-1]) ** 2.4, w0, .34)
place(sfx, crash(), w1 - .6, .55)
r0, r1 = shots["shotRun"]
place(sfx, thunder(), r0 + .35, .36, .3)
place(sfx, thunder(), r1 - 1.15, .26, -.3)
for k in range(1, 20):
    at = r0 + k / (2 * 1.85) - .02
    if at < r1 - .1:
        place(sfx, step(True), at, .17)
place(sfx, hit(52, 2.0), word("end", "found") + .55, .45)

# --- mix: voice in front, everything else ducked under it --------------------
rate, voice = wavfile.read(audio_dir / "voice.wav")
voice = voice.astype(np.float64) / 32768
voice = resample_poly(voice, SR, rate)
voice = filt(voice, "highpass", 65)
voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
env = filt(np.abs(voice), "lowpass", 5, 1)
voice *= .13 / (np.sqrt(np.mean(voice[env > .01] ** 2)) + 1e-9)
voice = np.tanh(voice * 1.5) / 1.5
duck = 1 - .42 * np.clip(env / (np.percentile(env, 80) + 1e-9), 0, 1)
mix = (bed + score) * duck[:, None] + sfx * (.55 + .45 * duck[:, None]) + voice[:, None]
fade = np.clip((DUR - T) / .5, 0, 1) * np.clip(T / .12, 0, 1)
mix *= fade[:, None]
mix = np.tanh(mix * 1.55 * 1.05) / 1.05
out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (np.clip(mix, -1, 1) * 32767).astype(np.int16))
speech = env > .01
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
print(f"voice {rms(voice[speech]):.1f} dB, background under voice {rms(((bed + score + sfx) * 1)[speech] * duck[speech, None]):.1f} dB")
