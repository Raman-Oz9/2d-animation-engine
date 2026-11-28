"""Narration for a story file: Kokoro-82M (Apache-2.0) on a CPU runner.

Writes <out>/voice.wav and <out>/timing.json (beat and word timestamps in seconds),
which the renderer uses to cut shots and sync captions.
"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
LEAD, GAP = 0.35, 0.38

story = json.loads(Path(sys.argv[1]).read_text())
out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
voice = story["voice"]
pipe = KPipeline(lang_code="b" if voice.startswith("b") else "a")

audio = [np.zeros(int(SR * LEAD), np.float32)]
clock = LEAD
beats = []
for beat in story["beats"]:
    words, start = [], clock
    for result in pipe(beat["text"], voice=voice, speed=story.get("speed", 1.0)):
        wav = result.audio.detach().cpu().numpy().astype(np.float32)
        for tok in result.tokens or []:
            text = tok.text.strip()
            if not text:
                continue
            if not any(c.isalnum() for c in text):
                if words:
                    words[-1]["w"] += text
                continue
            if tok.start_ts is None or tok.end_ts is None:
                if words:
                    words[-1]["w"] += text
                continue
            glue = text.startswith("'") or text.startswith("’") or text.lower() == "n't"
            if glue and words:
                words[-1]["w"] += text
                words[-1]["e"] = round(clock + tok.end_ts, 3)
                continue
            words.append({"w": text, "s": round(clock + tok.start_ts, 3), "e": round(clock + tok.end_ts, 3)})
        audio.append(wav)
        clock += len(wav) / SR
    if not words:
        raise SystemExit(f"no word timings for beat {beat['id']}")
    beats.append({"id": beat["id"], "start": round(start, 3), "end": round(clock, 3), "words": words})
    audio.append(np.zeros(int(SR * GAP), np.float32))
    clock += GAP

tail = 1.6
audio.append(np.zeros(int(SR * tail), np.float32))
clock += tail
sf.write(out / "voice.wav", np.concatenate(audio), SR, subtype="PCM_16")
(out / "timing.json").write_text(json.dumps({"duration": round(clock, 3), "beats": beats}, indent=1))
print(f"narration {clock:.1f}s")
