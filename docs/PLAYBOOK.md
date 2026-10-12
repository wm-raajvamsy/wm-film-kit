# WaveMaker Film Playbook

How to make a WaveMaker ad / explainer / launch film with this kit, without repeating the mistakes that took the New Preview film 9 versions. Read sections 00-06 before starting; they are the rules a reviewer checks against.

**Brand:** use only `assets/brand/wm-logo.svg` + `wm-mark.svg`, palette `#1794EF` (wm), `#097FD5` (deep), `#45AAF4` (light), Manrope, Material Symbols Rounded icons. Never another product's assets, colours or music.

**Approvals:** the flow stops at gates G0-G4 for the film's owner/reviewer to sign off (brief, script+facts, look, voice, final film).

## 00 At a glance

```text
FLOW (G = stop for the reviewer's OK):
INTAKE -> SCRIPT+FACTS -> STYLE LOCK -> VOICE+MUSIC LOCK -> BUILD -> QA GATE -> DELIVER
 [G0 brief] [G1 script]  [G2 look]    [G3 voice]        (shots)  (must pass) [G4 film]
CHANGE REQUEST: map each note to a shot/element, change only that, re-run QA GATE, deliver.

NEVER AGAIN (each cost a version):
1 Format, length and depth confirmed at intake, never guessed (New Preview v2, v3).
2 Every claim has a source line from the PRIMARY source; number pairs match their percentage; defaults stated with their exact condition (NP v4, v5; 09-reel -81% mixed two runs).
3 Icons only from the icon font in palette colours; never emoji or hand-drawn; animated SVG parts stay inside their viewBox (NP v6; 09-reel lock).
4 No text outside its card, no clipped text, no held half-cut word (NP v7, 09-reel v1).
5 No content behind content: only declared overlays; the cursor hits the real target (NP v1, v5).
6 Spacing grid; labels never touch; every label owns an empty zone and arrives with what it explains (09-reel v2, v5).
7 Approved = frozen: shots, voice, music, palette, brand (NP v1, v4).
8 Only this product's brand; nothing carried over from the last film (NP v1).
9 Voice = ONE take, measured pace, last word checked; never mix takes or models (NP v6-v8; 09-reel v3 per-line calls drifted).
10 Voice clearly above the music in the 1-4 kHz band in every section (NP v8).
11 Everything moves; no fade-only exits; no blank or dead frames; long holds get ambient motion (09-reel v1, v3).
12 Pace has a number: about 2.4-2.7 words/s including pauses (NP v4, v5).
13 VO explains, never reads the screen; every shot voiced (09-reel v2).
14 Generated frames (lane:generative) are visually reviewed before use; Flow edits BRANCH from beat keyframes, never long chains (invisible-biryani).
15 Long renders: record.mjs --workers 6 (separate Chrome processes, resumable) launched with nohup and watched with Monitor; session-background jobs die with the session (09-reel v5).
```

## 01 FLOW: generic film pipeline, 8 stages with gates and exit checks (any concept).

```text
0 INTAKE. Ask, never guess. Output BRIEF.md: format (ad / explainer / doc page), length range, depth, audience, platforms + aspect ratios, tone, CTA, voice yes/no, music yes/no, brand assets of THIS product, must-say / must-not-say. G0: the reviewer confirms the brief. Exit: every field filled or marked "not needed". How-to: INTAKE memory (stage:0-intake).
1 SCRIPT + FACTS. Beat sheet: one explaining VO sentence per shot (never reads the screen); on-screen copy at most 7 words per frame; FACTS.md maps every claim to a source. Runtime estimate = words / 2.5 per s + 0.7 s holds + 2.2 s chapter cards. G1: the reviewer approves script + facts. Exit: every on-screen number is in FACTS.md.
2 STYLE LOCK. STYLE.md: palette tokens with meaning, type scale per format, 8 px spacing grid and margins, icon set and sizes, one card/chip/pill style, motion presets, background world, real logo files. Render one board still per chapter. G2: the reviewer approves the look. Exit: shots use only tokens and the real logo.
3 VOICE + MUSIC LOCK (audio is authoritative). One-take TTS, 2 takes, pick one, measure pace per line, check the last word; music from music.py sections; the timeline comes from the voice. G3: the reviewer hears the voice before the build. Exit: per-line pace within +/-10% of target; transcript = script.
4 BUILD. HTML engine (lane:html): one file per shot, shared helpers, approved shots frozen in kept.js, built to the voice timeline. Self-check every shot: shot.sh contact sheet + qa-probe --query shots=ID.
5 QA GATE. Run 06 QA GATE end to end; fix and re-run until it is clean. Never skipped, even for a one-line change.
6 DELIVER. record.mjs --fresh (6 workers; nohup for long renders), encode H.264 CRF 16-18 + a small copy for chat. Reply with what changed and what could not be verified. G4: the reviewer reviews the film.
7 CHANGE REQUEST. Number each note and map it to a shot/element; change only those; frozen items change only when named; if a note reverses an earlier change, restore the approved original instead of inventing a third option. Re-run QA GATE, log the round in review/log.md, deliver.
WHY: a stage redone late costs a full render and a review cycle. New Preview took 9 versions: 2 lost to an unclear brief, 2 to facts, 1 to pace, 3 to voice/mix, and several to layout defects the reviewer found himself.
```

## 02 VISUAL GUARDRAILS: icons, text fit, spacing, occlusion, readability, motion (measurable rules + the check for each).

```text
ICONS: icon font only (Material Symbols Rounded, local woff2, class .ic with text-transform:none and letter-spacing:0; helper FX.ic(name, size, color)). Colours from palette tokens; one style (rounded, FILL 1, weight 600); size 0.9-1.2x the adjacent cap height. Never emoji, never hand-drawn icons (only the logo and the cursor are SVG). An animated SVG part (logo, cursor, a lock shackle) must stay inside its viewBox over its WHOLE motion range: size the viewBox to the extreme pose (09-reel v4: the lifted shackle was clipped). CHECK: qa-probe "emoji" = 0; still at the extreme pose.
TEXT FIT: chips and pills size to their content (nowrap + padding), never a fixed width for variable text; reserve width for the longest state (e.g. "21 min" and "1-2 min"). CHECK: qa-probe spills / clipped / offscreen = 0 (3% safe margin).
EMPTY CHIPS: an element whose text arrives later must hide while empty: .x:empty{display:none!important} (inline styles beat a plain :empty). CHECK: qa-probe "empty" = 0.
SPACING: 8 px grid; gap between separate text blocks >= 0.5x the smaller font size; card padding >= 0.6x its font size; labels never touch; every label owns an empty zone. A caption, source or note line enters WITH the thing it explains, never seconds before it (09-reel v5: "average of 3 runs" floated alone for 2 s before the -81%). CHECK: qa-probe "overlap" = 0 + the 3 s still sheet.
OCCLUSION / Z-ORDER: nothing sits on top of text unless it is a declared overlay: data-qa="overlay" (cursor, stamp, toast, loading veil, flying chip, tap ring). Decorative empty shapes (bars, ceilings, sliding selectors) get data-qa="decor". Fixed layers: background 0, content 10, overlays 40, cursor 50. Click targets come from the real element (C.rectOf), never hand-typed coordinates. Decorative ripples/pulses are centred on their element's real centre or left out (09-reel v4 lock rings were off-centre and were removed). CHECK: qa-probe "occluded" = 0.
CSS ISOLATION: prefix shot-local classes with the shot id (e.g. l10-stat). Never reuse a global class name: index.html's .st turned status labels black in NP v7. CHECK: grep shot class names against index.html.
READABILITY: load-bearing text >= 28 px at 1080p 16:9 (>= 56 px at 9:16); set dressing >= 20 px; at most 7 readable words per frame besides UI dressing; a whole line is readable for >= 1.5 s before it exits. CHECK: qa-probe --min-font 20 + a 360 px phone sheet.
COMPOSITION: one focal subject filling the frame; vary the shot scale; no blank frames (a scene's first element never starts from opacity 0); 9:16 re-blocked per shot, never cropped or stacked; a clip/iris circle reaches the FARTHEST corner from its centre.
MOTION: every element moves (spring enter, drift or breathe while held, spring exit or morph); no fade-only exits; closed-form springs; seeded noise only.
RUN: node tools/qa-probe.mjs film/<name> --step 0.25 [--fmt 9x16]. It exits 1 on any defect held >= 0.5 s.
```

## 03 CONTINUITY + CONSISTENCY GUARDRAILS: locks, brand, same-thing-looks-the-same, shot-to-shot continuity.

```text
LOCKS: whatever the reviewer approves is written into STYLE.md / kept.js and frozen: shots with their timing constants, voice (name + exact voice JSON + model), music (generator, seed, sections), palette, type scale, icon set, logo files, chapter-card template. A frozen item changes only when the reviewer names it. When a note reverses an earlier change, restore the approved original (NP: the voice and music were swapped in v1/v4 and had to come back).
BRAND: only this product's assets, e.g. the WaveMaker logo files for WaveMaker films. Nothing carried over from the previous film (NP v1 shipped the MemoryLayer icon and music). CHECK: grep the film for other products' names and asset paths.
SAME THING LOOKS THE SAME: one meaning per colour for the whole film (e.g. blue = platform built-ins, green = your code, amber = your packages, grey = old way, red = limit); one component per role (one chip, one card, one pill style); every chapter card from one template; the same metric shown the same way everywhere.
SHOT-TO-SHOT CONTINUITY:
- Persistent elements outlive scenes; content changes inside them, they are not recreated.
- Transitions are push, morph or wipe, never a cut to blank.
- Scenes tile [0, total] with no gaps.
- The first meaningful element is visible on frame 1 of a scene; the last frame is fully composed.
- Nothing pops in and vanishes within 1 s (NP v1 at 32 s).
- Holds of 2+ s get ambient motion (drift, pulse), not new content.
TIME: audio is authoritative. When the voice changes, retime the whole timeline from the base with tools/retime.py (shots, chapter cards, SFX, music sections; music sections are in BEATS). Beats re-sync to the new take's pauses.
AUDIO: one take, one model, one voice for the whole narration; the same speech loudness for every line; the music generator and seed stay fixed.
CHECKS: view the 3 s stills IN ORDER as a strip to spot jumps and style breaks; put all chapter cards side by side; diff STYLE.md tokens against the shot code (no raw hex or px outside tokens); run qa-probe.
```

## 04 VOICE + PACE + MIX GUARDRAILS (measurable). How-to: VOICEOVER AUTOMATION, TTS gotchas, SCORE+SFX+MIX.

```text
CONTENT: VO explains, it never reads the screen; one natural sentence per shot; every shot is voiced; a claim gets its own full sentence, never rushed.
TTS: the whole narration in ONE call with one voice JSON (gemini-3.1-flash-tts-preview, voice Orus unless the reviewer picks another). Never mix calls, takes or models: per-line calls gave "tone changed 10 times" (NP v7). Make 2 takes; Gemini 2.5-flash picks the warmer and steadier one. Check quota first (free tier 10 TTS requests per day); a second key in .env if the quota runs out (never print keys). Never claim a voice's gender or tone without listening.
PACE: target 2.4-2.7 words/s including pauses per line (about 140 wpm speech); [PAUSE=1.2s] between sentences; 0.7 s hold after each line; 2.2 s chapter cards. A long take accelerates (+40-50% by the end), so measure every line (tools/align.py). Even out with rubberband -F --fine --formant, k <= 1.12; put any remaining slow-down into natural pauses.
INTEGRITY: transcribe every line (Gemini 2.5-flash). It must match the script and the LAST WORD must be complete (a source take cut "yours"). Same speech RMS on every line.
MUSIC: motion-reel-kit music.py sectioned groove; never droning synth pads (the reviewer: sounded bad). Lock it once approved.
MIX (tools/mix_speech.py): speech-first multiband sidechain on music+SFX while the voice speaks: 250 Hz-5 kHz -18 dB, above 5 kHz -10 dB, below 250 Hz -4 dB. Lower the bed further where the music gets brighter (NP: x0.55 after the midpoint, x0.6 under the end line). +3 dB voice presence at 2-5 kHz. loudnorm -14 LUFS, true peak -1.5.
CHECKS (all before delivery):
- Voice-to-bed ratio in the 1-4 kHz band >= 25 dB in every 15 s window. Broadband numbers lie: +12 dB broadband still buried the voice after 2:00 (NP v8).
- Per-line pace table within +/-10%.
- Gemini "strict mix engineer + VO director" review of the whole mix: balance >= 9/10 in each half, consistent tone, no unclear words.
- Integrated loudness -14 +/-0.5 LUFS.
```

## 05 BRIEF + STORY + FACTS GUARDRAILS. How-to: INTAKE, STORY CRAFT, FILM PATTERN 3-act, REFERENCE VIDEO ANALYSIS.

```text
BRIEF: format (ad / explainer / doc page), length range and depth are asked and written down, never inferred from context: guessing cost NP v2 (explainer when an ad was wanted) and v3 (too short when a detailed ad was wanted). Ask everything in one batch; for an idea-only brief, propose 2-3 scored angles.
STORY: show the product within 5-10 s. Shape: ordinary -> rupture -> cost (with a number) -> turn -> proof -> rest -> sign. Explainers: one idea per chapter with a chapter card. Show behaviour, not machinery; never film a capability the product does not have; ads stay punchy (big type, bold motion, short lines) even when long.
FACTS (FACTS.md, built at stage 1 and re-checked before delivery):
- One row per claim: exact on-screen/VO wording | source (commit, file:line, log, measurement + date) | measured or estimated.
- Primary sources over summaries (09-reel: the README mixed two runs; the POSTMORTEM had the real N=3 numbers).
- Number pairs are internally consistent (the visual ratio matches the percentage).
- Defaults carry their exact condition ("on by default" = all pages together; page-by-page is opt-in).
- Estimates are labelled "expected"; measured numbers say what was measured.
- Features that depend on uncommitted work are flagged to the reviewer, not presented as shipped.
- When the reviewer removes a claim, remove it from VO, screen and FACTS.md.
COPY: at most 7 readable words per frame; headlines as the subject (centred, built word by word); the end card restates the one promise.
```

## 06 QA GATE: pre-delivery checklist + commands. Run in order before EVERY cut is shown; all must pass.

```text
1 LAYOUT PROBE: node tools/qa-probe.mjs film/<name> --step 0.25, and with --fmt 9x16 when there is a vertical cut. Zero held defects (occluded, overlap, spills, clipped, empty, emoji, tiny, offscreen). Intended overlays/decor must carry data-qa, never be silenced in the probe.
2 FULL-FILM STILLS: record.mjs --at every 3 s -> 3x3 sheets (ffmpeg tile); look at EVERY sheet: icons, chips, spacing, alignment, dark or odd chips, dead frames, cursor targets, style breaks; then view the stills in order for continuity.
3 PHONE: one 360 px-wide sheet; load-bearing text must read.
4 FACTS: every on-screen number and VO claim matches FACTS.md.
5 VOICE: per-line words/s table within +/-10%; transcript vs script; last word present; one take, one model.
6 MIX: 1-4 kHz voice-to-bed ratio table per 15 s (>= 25 dB); Gemini listening review of the full mix (balance >= 9/10 per half, tone consistent, no unclear words).
7 SYNC: SFX hits within +/-45 ms of their visual onset (review.py where available).
8 FILE: ffprobe duration, fps and 1080p; ebur128 integrated -14 +/-0.5 LUFS; small chat copy made.
9 REPORT: say what changed, what passed, and what could not be verified (e.g. a feature that depends on uncommitted code).
If any step fails, fix it and re-run from step 1. The reviewer should only judge taste, never find defects.
Validated 2026-10-10: the probe flags the 10 emoji icons and the "heap cap" overflow in NP v6, finds 0 issues in the approved v9 after the fixes, and found a real empty-pill bug in v9 that the eye-review had missed.
```
