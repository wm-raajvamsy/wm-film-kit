# wm-film-kit

Code-driven motion films for WaveMaker: ads, explainers and launch films built as HTML, rendered frame-exact,
voiced with Gemini TTS and mixed speech-first, with an automated QA gate so reviewers judge taste, not defects.

The reference film is **New Preview** (`examples/new-preview`, 3:32): an approved WaveMaker explainer-ad that took
9 versions to get right. Every lesson from those versions is written into `docs/PLAYBOOK.md`, and the checks that
would have caught them are in `tools/`.

## Start here

1. Read **[docs/PLAYBOOK.md](docs/PLAYBOOK.md)**: the 8-stage flow with approval gates and the measurable guardrails
   (icons, overflow, spacing, content behind content, continuity, voice, mix, facts) plus the QA gate.
2. Set up and check the toolchain:
   ```bash
   npm install
   python3 -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt
   brew install ffmpeg rubberband        # macOS; Google Chrome must be installed
   cp .env.example .env                  # add GEMINI_API_KEY
   bash tools/doctor.sh
   ```
3. Look at the example: `node tools/record.mjs examples/new-preview --at 10,60,120` writes stills to
   `examples/new-preview/stills-16x9/`, and `node tools/qa-probe.mjs examples/new-preview` should report 0 defects.

## Make a new film

```bash
cp -r examples/new-preview films/<name>      # then replace the shots, lines.json, film.json voice/vo, FACTS.md
```

| Stage (gate) | Do | Tools |
|---|---|---|
| 0 Intake (G0) | BRIEF.md: format, length, depth, audience, brand | `docs/HOWTO.md` → INTAKE |
| 1 Script + facts (G1) | one explaining VO sentence per shot; FACTS.md with a source per claim | |
| 2 Style lock (G2) | STYLE.md tokens; one board still per chapter | `assets/` |
| 3 Voice + music lock (G3) | one-take TTS → split → even out pace → retime picture | `tts_take.py`, `align.py`, `pace.py`, `retime.py`, `vendor/.../music.py` |
| 4 Build | one file per shot in `film/shots/`; approved shots frozen in `kept.js` | `shot.sh`, `examples/new-preview/SHOT-API.md` |
| 5 QA gate | layout probe, full-film sheets, phone, facts, voice, mix | `qa-probe.mjs`, `sheets.sh`, `mix_speech.py` |
| 6 Deliver (G4) | render + encode master and chat copy | `record.mjs`, `docs/HOWTO.md` → ENCODE |

### Audio pipeline

```bash
python tools/tts_take.py films/<name> films/<name>/audio/vo-takeA.wav    # make 2 takes, keep the steadier
python tools/align.py films/<name> --src takeA --verify                    # split into lines + transcribe
python tools/pace.py films/<name> films/<name>/audio/vo-takeA.wav --prefix h
python tools/retime.py films/<name> snapshot                               # once, before the first retime
python tools/retime.py films/<name> apply vo-h.json h
(cd films/<name> && python ../../tools/vendor/motion-reel-kit/music.py)    # timeline.json → audio/music.wav
ffmpeg -y -i films/<name>/audio/music.wav -c:a pcm_s16le films/<name>/audio/music-kit.wav
python tools/sound.py films/<name>                                         # vo / music / sfx stems
python tools/mix_speech.py films/<name>                                    # speech-first mix → audio/mix.wav
```

### Render

```bash
nohup node tools/record.mjs films/<name> --fresh --workers 6 > films/<name>/render.log 2>&1 &
ffmpeg -framerate 60 -i films/<name>/frames-16x9/f%05d.png -i films/<name>/audio/mix.wav \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4
```

## Layout

```
docs/       PLAYBOOK (rules + QA gate), HOWTO (stage notes), LESSONS (case studies),
            GENERATIVE-LANE (Google Flow notes), RETRO-new-preview (why it took 9 versions)
tools/      engine/ + lib/ (motion engine, springs), record.mjs, qa-probe.mjs, shot.sh, sheets.sh,
            tts_take.py, align.py, pace.py, retime.py, sound.py, mix_speech.py, doctor.sh, vendor/
assets/     fonts (Manrope, Material Symbols Rounded), brand (WaveMaker logo + mark)
examples/   new-preview: the approved film's source (shots, timing, script, facts, design brief)
films/      your films (render output is git-ignored)
```

The example ships without audio and frames (git-ignored, regenerable). Rendering it needs the voice and
music regenerated with the audio pipeline above.

See [THIRD_PARTY.md](THIRD_PARTY.md) for licences: confirm the motion-reel-kit terms before publishing outside WaveMaker.
