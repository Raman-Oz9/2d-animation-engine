"""Storyteller narration: Kokoro-82M (Apache-2.0) on a CPU runner.

Each sentence is synthesised whole, so intonation stays natural. Pauses are then
opened at punctuation and at "[seconds]" markers by inserting silence at the
quietest point between two words. Writes <out>/voice.wav and <out>/timing.json.
An unchanged script keeps its take: delete <out>/source.sha to record it again.

    python cutout/tts.py cutout/story/flannan.json cutout/audio/flannan
"""
import hashlib
import json
import re
import sys
from pathlib import Path

import numpy as np

SR = 24000
LEAD, TAIL = 0.5, 2.2
MARK = re.compile(r"\[([0-9.]+)\]")


def fade(x, n=int(SR * 0.012)):
    n = min(n, len(x) // 2)
    x = x.copy()
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    return x


def sentences(text):
    """Split into (clean sentence, {word index: extra pause}, pause before)."""
    out, before = [], 0.0
    for raw in re.split(r"(?<=[.?!])\s+", text.strip()):
        words, marks = [], {}
        for token in raw.split():
            m = MARK.fullmatch(token)
            if not m:
                words.append(token)
            elif words:
                marks[len(words) - 1] = float(m.group(1))
            else:
                before += float(m.group(1))
        if words:
            out.append((" ".join(words), marks, before))
            before = 0.0
        else:
            before += sum(marks.values())
    return out


def synth(pipe, text, voice, speed):
    """Audio plus word timings (seconds from the start of this sentence)."""
    chunks, words, offset = [], [], 0.0
    for result in pipe(text, voice=voice, speed=speed):
        wav = result.audio.detach().cpu().numpy().astype(np.float32)
        for tok in result.tokens or []:
            t = tok.text.strip()
            if not t:
                continue
            glue = t.startswith("'") or t.startswith("’") or t.lower() == "n't" or t == "-"
            plain = any(c.isalnum() for c in t)
            if not plain or tok.start_ts is None or tok.end_ts is None or glue or (words and words[-1]["w"].endswith("-")):
                if words:
                    words[-1]["w"] += t
                    if tok.end_ts is not None and plain:
                        words[-1]["e"] = offset + tok.end_ts
                continue
            words.append({"w": t, "s": offset + tok.start_ts, "e": offset + tok.end_ts})
        chunks.append(wav)
        offset += len(wav) / SR
    audio = np.concatenate(chunks)
    loud = np.nonzero(np.abs(audio) > 0.008)[0]
    a, b = max(0, loud[0] - int(SR * .03)), min(len(audio), loud[-1] + int(SR * .12))
    for w in words:
        w["s"] -= a / SR
        w["e"] -= a / SR
    return fade(audio[a:b]), words


def open_pauses(audio, words, pauses):
    """Insert silence after chosen words, cutting where the signal is quietest."""
    cuts = []
    for i, length in sorted(pauses.items()):
        if i >= len(words) - 1 or length <= 0:
            continue
        lo = int(max(0, words[i]["e"] - .06) * SR)
        hi = int(min(len(audio) / SR, words[i + 1]["s"] + .06) * SR)
        if hi - lo < 240:
            hi = min(len(audio), lo + 480)
        power = np.convolve(audio[lo:hi] ** 2, np.ones(240) / 240, "same")
        cuts.append((lo + int(np.argmin(power)), i, length))
    parts, last = [], 0
    for at, _, length in cuts:
        parts += [fade(audio[last:at]), np.zeros(int(SR * length), np.float32)]
        last = at
    parts.append(fade(audio[last:]))
    for _, i, length in cuts:
        for j in range(i + 1, len(words)):
            words[j]["s"] += length
            words[j]["e"] += length
    return np.concatenate(parts), words


def main(story_file, out_dir):
    story = json.loads(Path(story_file).read_text())
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    voice, pace = story["voice"], story["pace"]
    spoken = json.dumps([voice, pace, story["beats"]], sort_keys=True, ensure_ascii=False)
    key = hashlib.sha256(spoken.encode()).hexdigest()
    stamp = out / "source.sha"
    if (out / "voice.wav").exists() and stamp.exists() and stamp.read_text().strip() == key:
        print(f"{story['id']}: narration unchanged, keeping the current take")
        return
    import soundfile as sf
    from kokoro import KPipeline

    pipe = KPipeline(lang_code="b" if voice.startswith("b") else "a")
    audio, clock, beats = [np.zeros(int(SR * LEAD), np.float32)], LEAD, []

    def silence(seconds):
        nonlocal clock
        n = int(SR * seconds)
        audio.append(np.zeros(n, np.float32))
        clock += n / SR

    for b, beat in enumerate(story["beats"]):
        if b:
            silence(pace["beat"])
        words, start = [], clock
        for k, (text, marks, before) in enumerate(sentences(beat["text"])):
            if k:
                silence(pace["sentence"])
            silence(before)
            wav, local = synth(pipe, text, voice, beat.get("speed", pace["speed"]))
            pauses = {i: pace["comma"] for i, w in enumerate(local) if w["w"].endswith((",", ";", ":"))}
            for i, extra in marks.items():
                # marker indices count script words; match them to spoken words
                target = text.split()[i].strip(".,?!;:").lower()
                found = [j for j, w in enumerate(local) if w["w"].strip(".,?!;:").lower() == target]
                if found:
                    j = min(found, key=lambda q: abs(q - i))
                    pauses[j] = pauses.get(j, 0) + extra
                else:
                    print(f"warning: pause marker after '{target}' not matched")
            wav, local = open_pauses(wav, local, pauses)
            words += [{"w": w["w"], "s": round(clock + w["s"], 3), "e": round(clock + w["e"], 3)} for w in local]
            audio.append(wav)
            clock += len(wav) / SR
        if not words:
            raise SystemExit(f"no word timings for beat {beat['id']}")
        beats.append({"id": beat["id"], "start": round(start, 3), "end": round(clock, 3), "words": words})
    silence(TAIL)
    sf.write(out / "voice.wav", np.concatenate(audio), SR, subtype="PCM_16")
    (out / "timing.json").write_text(json.dumps({"duration": round(clock, 3), "beats": beats}, indent=1))
    stamp.write_text(key + "\n")
    print(f"{story['id']}: narration {clock:.1f}s")


if __name__ == "__main__":
    main(*sys.argv[1:3])
