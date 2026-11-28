# AFTERLIGHT: cutout puppet Short, handoff notes

Branch `claude/afterlight-cutout-v2`, built on top of `chatgpt/free-cutout-puppet-engine`.
The earlier PixiJS proof (`index.html`, `app.js`) is left as it was. The new film does not use it.

## Pipeline
| step | file |
|---|---|
| script (beats) | `story/flannan.json` |
| narration + word timings (GitHub Actions, Kokoro) | `tts.py` -> `audio/` |
| puppet rig (IK legs/arms, seamless limbs, expressions) | `engine/puppet.js` |
| environments | `engine/world.js` |
| directed shot list, camera keys | `engine/shots.js` |
| captions, grade, timeline | `engine/film.js` |
| synthesised ambience, score, SFX, mix | `sound.py` |
| 1080x1920 30 fps render (headless Chromium + ffmpeg) | `render.mjs` |

    node cutout/render.mjs info out/shots.json
    python3 cutout/sound.py cutout/audio out/shots.json out/mix.wav
    node cutout/render.mjs film out/short.mp4 out/mix.wav
    node cutout/render.mjs stills out/frames 1.6 14.4 22.1   # inspect before shipping

GitHub: Actions -> "AFTERLIGHT render Short"; the MP4 is the `afterlight-short` artifact.

## Rules
- Shots start on narration words (`SHOTS` table), so a new voice take re-times itself.
- Inspect stills of every shot before calling a render finished.
- Facts: Archtor saw no light 15 Dec 1900; relief arrived 26 Dec; Superintendent Muirhead
  concluded a large sea swept the men away and that McArthur went out in shirt sleeves.
  Do not add the later invented logbook entries or the overturned-chair story.
  The wave and running shots are dramatisations of a theory.

## Not done yet
- The shot list and art are authored for this one story. A different script needs new
  shots and sets; the rig, camera, captions, sound kit and renderer are reusable.
- No YouTube upload step. No lip-sync (narrator-led film).
