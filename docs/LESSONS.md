# Lessons (case studies)

What went wrong on earlier films and the rule each mistake produced. The full New Preview retrospective is in RETRO-new-preview.md.

## LESSONS New Preview film v1→v9 (WaveMaker, 2026-10-10; Raaj approved v9: "this is good"). Full write-up: docs/RETRO-new-preview.md.

```text
WHY 9 VERSIONS:
- About 2 versions went to an unclear brief: page vs explainer vs ad, and length.
- About 2 went to facts and wording: wrong values, an ambiguous "on by default".
- 1 went to pace: 2× too fast, then too slow.
- About 3 went to voice and mix: drift, mixed takes, buried voice.
- Picture design was right by v6.

REPEATED MISTAKES → RULES:
1. Guessed format/length instead of asking → confirm format (ad / explainer / page), length and depth at intake; get the script + shotlist approved before building.
2. Numbers from memory summaries → every claim maps to a commit/log/measurement; defaults are stated with their exact condition; estimates are labelled.
3. Changed approved things (voice, music) and had to restore them → freeze whatever Raaj approves. Never claim a voice's gender or tone without listening.
4. Brand bleed (previous film's icon and music) → use only this product's assets.
5. Voice:
   - A single long TTS take accelerates (+40–50% words/s by the end).
   - Separate calls per line give a different tone each time (v7: "tone changed 10 times").
   - FIX: one take with explicit pace direction (same pace start to finish, ~140 wpm, never speed up); make 2 takes and pick one; measure words/s per line; even out with rubberband --fine --formant ≤1.12×; transcribe every line and check the LAST word (one take truncated "yours").
6. Mix judged broadband (+12 dB) while the music masked the 1–4 kHz speech band after 2:00 → multiband sidechain during speech (mid −18, high −10, low −4 dB), lower bed in the second half and the outro, +3 dB presence; require ≥25 dB in the speech band per 15 s window; run a Gemini "strict mix engineer" listening review per half before delivery.
7. Raaj found overflow, black chips, wrong cursor target and emoji icons himself → before delivery run the overflow probe (tools/probe.mjs) + full-film stills every 3 s; use font icons only (Material Symbols, palette colours); unique CSS class names (a global .st collided); aim the cursor at real elements (C.rectOf).
8. Pace had no number → target ~2.4–2.7 words/s including pauses, measured before render.
9. TTS free-tier quota (3.1 = 10 requests/day) ran out mid-fix → check the quota (and have a second key) before voice work.

CONSISTENCY TOOLS:
- Modular shots, with approved ones frozen in kept.js.
- Audio is authoritative; tools/retime.py warps shots/chapters/SFX/music (music sections are in beats).
- Shared FX helpers and palette.
- Fact table.
```

## LESSONS 09-reel v1→v3 (Raaj: 'really good, nice improvement', 2026-10-08). MISTAKE → FIX that worked:

```text
1 Words exiting before the line finished / half-cut words in held frames → per-word spring entry WITHOUT a hard mask (short rise + opacity), whole line lifts out together, every line fully readable ≥1.5 s.
2 Loop frame half-built → frame 0 is a complete composition; the last 2 beats replay scene 1 at t−DUR inside a springing circle iris (radius to the FARTHEST corner).
3 Too fast (15 s, 7 shots) → each shot as long as its voice line; author in story beats and map them to seconds via data.js BEATS.beats (piecewise-linear), no animation rewrite.
4 VO read the screen / missing on shots / rushed claim → one warm explaining sentence per shot, every shot voiced, claims get a full sentence.
5 VO TONE DRIFT: 7 separate TTS calls came back in 3 different tones (good start, slower and downward from ~0:18) → generate the WHOLE narration in ONE TTS call with one direction, then split into lines at the long silences (silencedetect) and place each phrase.
6 9:16 was 16:9 stacked in the top half → re-block every shot for the full height; type ≥56 px; iris must cover all corners.
7 Messy connectors → tree: one spine from the mark, a branch to each chip's inner edge, chips alternate sides on their own rows.
8 Fade exits (grey ghost cards) → exits are slides/wipes/morphs; visibility toggled, never faded.
9 Flat placeholder-bar background → big soft glows + giant slow slabs + seeded grain + vignette (costs render speed: ~2 fps; render in background).
10 Droning pad+sub score → motion-reel-kit music.py sectioned groove, low under VO.
11 Overlapping labels (proof header on $0.37) → give every label its own empty zone; check spacing on 2 fps sheets.
12 Icons clipped when animated (lock shackle lifted above its SVG viewBox) → viewBox must include the full motion range of every part.
13 Long VO holds read as static (gaps up to ~10 s) → add ambient motion inside holds (pulses along connectors, ripples, breathing), not new content.
PROCESS: audit BOTH formats at 2-3 fps before showing; log each round in review/log.md.
```

## FAILURE AUDIT 09-reel v1 (Raaj review 2026-10-07, frames checked at 3 fps both formats). Mistakes NOT to repeat:

```text
1 TEXT NEVER FULLY ON SCREEN: words rise one per beat and the line starts exiting before the last word lands (hook 'Your agent forgot.', trust 'Stays on your machine.') → a frame where the WHOLE line reads must hold >= 1.5 s before any word exits; sequential word exit is forbidden; first and last frame must show the complete headline.
2 LOOP: last frame showed only 'Your' + one bubble mid-build → loop frame = a fully composed, fully readable state, identical at t=0 and t=END.
3 TOO FAST: 15 s with 7 shots, each 1.5-3 s with 3-4 changes → pace for reading: every text beat holds >= 1.5 s readable, ~2.5-4 s per shot; slow tempo (~80-90 BPM) rather than cramming.
4 VO TOO SPARSE: 3 short lines left the proof/privacy shots silent → VO must cover every claim shot (cost, privacy/local), not just open/close.
5 9:16 NOT RE-BLOCKED: mobile was the 16:9 layout stacked into the top 45 % → bottom half empty in hook, turn, command, agents, trust, sign. Each 9:16 shot must fill the frame vertically (subject centred around 45-55 % height, elements sized for 1080 width).
6 PHONE-SIZE TYPE: bubble copy 46 px, terminal 40 px, chip 38 px, bar labels/footnote 34 px all read at 6-9 pt on a 360 px phone → on 9:16 nothing load-bearing under ~56 px; set-dressing copy can be small only if it is not meant to be read.
7 THREADS/CONNECTORS: agent threads started below the mark, crossed each other and ran through chips (Windsurf line through Claude Code) → connectors run from the chip edge to the mark edge, never cross chips or each other; lay chips out on a radial/arc so lines fan cleanly.
8 FADE EXITS: terminal card, chips, proof all left by opacity → dark card turned into a grey washed box, chips shrank into a scatter of thread fragments → exits must be motion (slide/scale off-frame, morph into the next element, mask wipe), never a translucent ghost.
9 MORPH MUSH: bubble→mark morph faded the stack into dark smeared blobs at 2.0 s → morph keeps full opacity and crisp edges; text leaves before the shape changes.
10 BACKGROUND: flat cream/navy with faint grey capsules read like loading-skeleton placeholders, not depth → background needs a real designed world layer (large soft shapes or perspective strata with clear depth/parallax, subtle grain, vignette) for both formats; ambient shapes must not look like UI bars.
11 EMPTY HOLDS: the turn (mark alone, 2 s) and sign (small lockup, 60 % empty) are under-composed → the focal subject fills the frame (big type, big mark).
HOW TO APPLY: run review.py and LOOK at a 3 fps sheet of BOTH formats (ffmpeg fps=3,tile) before showing anything; check each item above explicitly.
```

## RULE (Raaj feedback 2026-10-07, 09-reel v2): VOICEOVER EXPLAINS, IT DOES NOT READ THE SCREEN. The VO is a continuous, unhurried narration with one natural sentence per shot that adds meaning (why it matters, what it does for you) instead of repeating on-screen words. EVERY shot gets VO (v2 'Meet MemoryLayer' had none). Never compress a claim into a rushed line: v2's 'Answers in one call. Eighty-one percent cheaper.' was too fast and did not convey the cost point → give each claim its own full sentence and enough time; retime shots to the VO length (audio is authoritative). Also: the synthesized pad + sub-pulse score sounded bad — music must be a real, pleasant bed (melodic, warm, low in the mix under VO), never droning pads with thumps. And spacing: labels/headers must never touch or overlap (v2 proof header collided with the $0.37 value), and no line may show half-cut words as a held frame.

## RULE (Raaj feedback 2026-10-07): no static components or plain HTML boxes in films — EVERY on-screen item must be in motion (spring enter, continuous drift/parallax/breathing while held, spring exit or morph into the next thing). If SVG is hard, build the film as HTML with a motion engine like motion-reel-kit (window.seek(t) pure function, closed-form springs from tools/lib/motion.js, 2D transforms only, seeded noise). Take tools/engine (vendored from motion-reel-kit) as the reference. Why: static elements read as slides, not film.

## FACT-CHECK MemoryLayer cost claim (2026-10-08, Raaj asked 'is it really -81%'): the MemoryLayer README shows '$0.37 fs → $0.05 memory_answer (−81%)', but that mixes two runs. node/poc/POSTMORTEM.md: single run overall $0.372 → $0.052 = −86% (line ~693); the N=3 AVERAGED headline is $0.258 → $0.049 = −81% (line ~828, 'High' confidence). Film 09-reel now shows the consistent N=3 pair: $0.26 → $0.05, −81%, labelled 'Opus benchmark · average of 3 runs'. RULE: every number pair on screen must be internally consistent (the visual ratio must match the percentage); check claims against the primary source (POSTMORTEM), not the README summary. The README table itself is still inconsistent (not edited — separate repo).
