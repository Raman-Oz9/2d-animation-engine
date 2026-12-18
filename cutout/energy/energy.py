"""am_michael energetic-narrator samples: speed up, pitch up, compress and boost loudness."""
import subprocess
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro import KPipeline
TEXT = ("1944! A tiny secret army of artists, actors and radio men had ONE job: pretend to be an entire army! "
        "Rubber tanks! Giant speakers! Fake radio chatter! And the Germans? They bought it! Every. Single. Time! "
        "Thirty thousand soldiers, fooled by eleven hundred men and a speaker. This is the craziest true story of the war!")
OUT = Path("cutout/audio/energy"); OUT.mkdir(parents=True, exist_ok=True)
pipe = KPipeline(lang_code="a")
VARS = {"A_mild": (1.08, 1.5), "B_hyped": (1.15, 2.5), "C_max": (1.22, 3.5)}
for name, (spd, semi) in VARS.items():
    wav = np.concatenate([r.audio.numpy() for r in pipe(TEXT, voice="am_michael", speed=spd)])
    raw = OUT / f"{name}.wav"; sf.write(raw, wav, 24000)
    r = 2 ** (semi / 12)
    af = (f"asetrate=24000*{r:.4f},aresample=24000,atempo={1/r:.4f},"
          "equalizer=f=3000:t=q:w=1:g=3,acompressor=threshold=-24dB:ratio=5:attack=5:release=80:makeup=6,"
          "loudnorm=I=-14:TP=-1:LRA=5")
    subprocess.run(["ffmpeg","-v","error","-y","-i",str(raw),"-af",af,"-b:a","128k",str(OUT/f"michael_energy_{name}.mp3")],check=True)
    raw.unlink()
