# AFTERLIGHT: cutout puppet Shorts, handoff notes

Branch `claude/afterlight-cutout-v2`, built on top of `chatgpt/free-cutout-puppet-engine`.
The earlier PixiJS proof (`index.html`, `app.js`) is left as it was. These films do not use it.

## Pipeline
| step | file |
|---|---|
| script drafts from a short request (Groq) | `write.py` -> `samples/` |
| one story: script, pacing, ambient chords, YouTube text, shot list | `story/<id>.json` |
| narration (Liam) + word timings (GitHub Actions, Kokoro) | `tts.py` -> `audio/<id>/` |
| puppet rig (IK legs/arms, seamless limbs, expressions) | `engine/puppet.js` |
| environments | `engine/world.js` |
| shot library, lighthouse set | `engine/shots.js` |
| shot library, ship set | `engine/shots-sea.js` |
| shot library, valley set (parables: villagers, crops, caravan, flood) | `engine/shots-valley.js` |
| timeline, transitions, captions, grade | `engine/film.js` |
| soft ambient pad, sea/wind/rain, effects, mix (every film trimmed to -14.2 LUFS) | `sound.py` |
| 1080x1920 30 fps render (headless Chromium + ffmpeg) | `render.mjs` |

    id=flannan
    STORY=$id node cutout/render.mjs info out/shots.json
    python3 cutout/sound.py cutout/story/$id.json cutout/audio/$id out/shots.json out/mix.wav
    STORY=$id node cutout/render.mjs film out/$id.mp4 out/mix.wav
    STORY=$id node cutout/render.mjs stills out/frames 1.6 14.4 22.1   # inspect before shipping

## A new story
Script shape, sentence style and delivery: `STORY_STYLE.md`.
A first draft can be written automatically: add a request file (`requests/README.md`) and the
script writer (`write.py`, Groq, secret `GROQ_API_KEY`) saves and narrates a draft in
`samples/`. To film a draft, move it to `story/<id>.json` and add its ambient chords,
YouTube text and shot list.
1. Copy a story file. Write `beats`; `[0.3]` inside text adds a pause of that many seconds.
2. Push. The narration workflow records any story whose script, voice or pace changed.
3. List shots as `[beat, word or null, shot, {params}?, "dissolve" or "dip"?]`.
   A word spec is `word`, `word#2`, or `word+0.4`. Every shot name must exist in `SHOT_LIBRARY`.
   A subject with no suitable shot needs a new one drawn: add it to a `shots-*.js` file with
   its `sea`, `rain` and `cues` so the sound follows. The renderer stops on unknown names.
4. Render stills of every shot and look at them.

## YouTube upload
Actions -> "AFTERLIGHT render Short" -> Run workflow (the button appears once this workflow is
on `main`). `publish` is off by default and every push renders without publishing.
With `publish` on and one story id, the job creates a release: title = YouTube title,
notes = description, asset = the MP4. A Zap does the upload:
GitHub "New Release" (this repo) -> YouTube "Upload Video"
(Title = release name, Description = release body, Video = the asset download URL,
Privacy = private until a first upload has been checked, Made for kids = no).
The Zap is created by the account owner; it is not part of this repository.
Never publish a test render.

## Rules
- Shots start on narration words, so a new voice take re-times itself.
- Facts, Flannan Isles: the Archtor saw no light on 15 Dec 1900; relief arrived 26 Dec;
  Superintendent Muirhead concluded a large sea swept the men away and that McArthur went out
  in shirt sleeves. No invented logbook entries, no overturned chair. Wave and run = theory.
- Facts, Mary Celeste: left New York 7 Nov 1872 for Genoa; 10 aboard; found 4/5 Dec near the
  Azores by the Dei Gratia; 1,701 barrels of alcohol (9 found empty); about 3.5 ft of water;
  one pump apart; the only boat gone; last log 25 Nov near Santa Maria. No Conan Doyle
  inventions, no invented log text. The portraits are generic period silhouettes, not
  likenesses. The people leaving in the boat = theory.

## Valley set
`story/seed.json` (One Bag of Seed) is an invented parable. Each family keeps one colour:
first = rust, second = blue, third = gold. Valley outfits set `skin`, which also turns the
rig to a true three-quarter view (near arm behind the chest); older outfits draw as before.

## Limits
- Narrator-led films: no lip-sync.
- Art exists for three sets (lighthouse, ship, valley). Automation covers narration, timing, sound, render and upload;
  a new subject still needs its scenes drawn and checked.
