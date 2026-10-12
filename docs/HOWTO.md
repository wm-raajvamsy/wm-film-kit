# How-to notes

Stage how-tos from the playbook memory (engine, voice, mix, design, story, render). Paths refer to this repo.

## INTAKE (Stage 0, how/when/why). Before any script, find out what the user already has and gather the rest by ASKING (don't guess). Output: BRIEF.md, confirmed at gate G0 (see 01 FLOW).

```text
Three entry paths:
A) USER HAS A SCRIPT/STORYBOARD: take it as the source of truth; ask only for what is missing (format, length, platforms, brand assets, VO yes/no); then check every product claim in it against the repo or the user.
B) USER GIVES DETAILS/PLAN: fill the checklist below from what they said, ask for the gaps in one batch, then write the script.
C) USER GIVES ONLY AN IDEA (+ optional repo access): ask for repo access or a product description. If a repo is given, read README/docs/landing copy/package metadata/UI components to extract real features, commands, numbers and brand tokens (colours, fonts, logo). Then PROPOSE 2-3 script options (a different angle each), scored, with a recommendation; the user picks before Stage 1.
CHECKLIST:
- FORMAT (ad / explainer / doc page) and DEPTH: never inferred from context. New Preview lost v2 and v3 to this.
- Product one-liner; audience (developer vs non-technical).
- Goal (intro/launch, explainer, use-case demo, promo) and the ONE job-to-be-done this cut sells.
- Key features that ACTUALLY ship (+ proof: repo path, doc, metric); stakes/problem it solves.
- Competitors and how they present themselves.
- Call to action (install command, URL).
- Length range; platforms + aspect ratios (16:9, 9:16 cutdown); tone.
- Voiceover yes/no, voice/accent, language; music yes/no.
- Brand assets of THIS product (logo SVG, colours, fonts) or permission to derive them from the repo.
- Must-say / must-not-say; deadline.
WHY: past films failed on content, not rendering. One read as 'theory' to a real audience; one filed the product under the wrong category because the product appeared at 24 s; a reviewer's suggested beat would have filmed a capability the product doesn't have.
Score angles on: works as a 5 s muted hook, legible to a non-expert, differentiated from competitors' demos (e.g. showing a failure being caught when everyone else shows success), and honest (each claim has a shipping basis).
```

## STORY CRAFT (why/how) for intro films that read as film, not slides: shape = ORDINARY (0-4s) -> RUPTURE (something wrong, discovered in-frame) -> COST (why it matters, with a number) -> TURN (one command/action) -> PROOF (same thing, now different) -> REST (one still, quiet beat; restraint) -> SIGN (mark + call to action). Caption follows the image by ~0.6s, never leads. Show the product by ~5-10s, not 24s (else viewers file it under the problem, not the product). Show behaviour, never name machinery. Never film a capability the product does not actually have. Camera: settle (1.02->1.0), push (->1.18 at subject), pan (translate + scale), rack (blur 6px + opacity .45 on the far subject), lift; cut every 1.5-3s, never the same move twice; a visible cursor sells 'real software'. ARCHITECTURE LESSON: a persistent window (one element that outlives scenes, content changes inside it) is what makes cuts read as time passing; recreating the window per scene is a slide deck with a picture of a window.

## FILM PATTERN '3-act hybrid product film' (~30s; learned from a pro AI-agent launch film): ACT 1 WHAT IT IS (~40%): abstract world; logo card + integration chips (collapse -> orbit -> stack under the logo = 'connects to these'), then ONE sentence that builds a word per beat ('-> Analyzes -> Decides -> Executes -> Learns') during one continuous camera push-in. ACT 2 PROOF IN A REAL MOMENT (~40%): a human problem -> the product acts inside a real-looking UI (the agent is a cursor carrying a small logo badge) -> the UI MORPHS into the better outcome -> extreme push-in on the one phrase that carries the value ('No charge.') -> human reaction -> a still rest beat. ACT 3 BRAND (~20%): type-only end card (wordmark tracking tightens in, tagline built around the name, often wordplay), then the URL on a brand colour field. CRAFT RULES: things BECOME other things (morph, don't replace); build the sentence, not caption slides; two colour worlds (dark for the abstract idea, light neutral for the real product) bridged by ONE accent; neo-grotesk light+bold mix; shots 0.6-3s, rest beat ~2.5s+. SVG LIMITS: live-action people can't be made in SVG (use the real product UI as the protagonist, a flat illustration, or later AI-generated clips); iridescent 3D ribbons on black = banding risk (flat-shaded strokes + grain, no large blurs).

## DESIGN SYSTEM DEFAULTS (how; updated 2026-10-10; supersedes the old 1600x900 SVG numbers). Starting values for STYLE.md; the measurable limits live in 02 VISUAL GUARDRAILS.

```text
CANVAS: 1920x1080 (16:9) and 1080x1920 (9:16), 60 fps. Each format is blocked separately.
TYPE SCALE at 1080p 16:9 (Manrope 500-800 or the product's font, embedded as local woff2): display 150-190, headline 86-128, title 56-68, body 34-44, label 26-30, set dressing >= 20; load-bearing >= 28. On 9:16 nothing load-bearing below 56. Every size is a token.
LAYOUT: 8 px grid; title-safe margin 5% (the probe enforces 3%); load-bearing content in the central 80%; captions are the subject (centred, built word by word), not a lower third.
GROUND: prefer a light ground with a designed world layer (soft glows, slow slabs or waves, seeded grain, vignette); dark grounds band (see banding fix).
COLOUR: one semantic meaning per colour for the whole film (e.g. ok green / unsure amber / bad red, or ownership colours); never decoration only. Palette as tokens on one object (e.g. COL).
ICONS: icon font only (Material Symbols Rounded, local woff2), palette colours.
FONTS: embed every face (file:// cannot reach Google Fonts) and await document.fonts.load for each face, including the icon font, before frame 0.
MOTION (updated 2026-10-07, supersedes cubic-bezier eases): closed-form springs (pure function of time, motion-reel-kit engine/lib/motion.js) for anything that enters, exits or retargets:
- snappy (0.22 s, damping 0.8): UI and leading edges
- default (0.4 s, damping 0.86): cards and camera
- heavy (0.5 s, damping 1): big type and logo
- playful (0.5 s, damping 0.45): mascots only
Multi-target values use track() (one spring per change, never a restart). A pure opacity fade is never an enter or exit. Seeded noise only (mulberry32), never Math.random.
Every load-bearing statement is burned in; the film must work muted.
```

## QUALITY BAR: why our earlier SVG films read as slop/slides next to a pro launch film (side-by-side contact sheets compared 2026-09-19), and the rule for each. (1) EMPTY FRAME: a small card/window in the top-left 40% with the rest blank -> every frame is a full-bleed composition with ONE big focal subject, centred or deliberately cropped. (2) TOO MUCH SMALL TEXT: UI mockups carried the story at body size -> max ~5-7 readable words per frame; UI is set dressing, and the one phrase that matters gets pushed into until it fills the frame. (3) SAME LAYOUT REPEATED (window, then caption band, then next window) -> vary shot scale every cut (wide / medium / macro) and never repeat a layout twice in a row. (4) CAPTIONS AS A LOWER THIRD -> the text IS the subject: a centred sentence that builds word by word. (5) POP/FADE MOTION -> continuous morphs (A becomes B), camera push-ins and flights, collapse/orbit/stack choreography; something moves in every frame. (6) NO ATMOSPHERE: a flat grey/white ground -> a world layer with depth (texture, soft 3D shapes, footage) plus two colour worlds bridged by one accent. (7) NO HUMAN/STAKES -> a person or a concrete moment carries the emotion; the product is a character (e.g. an agent cursor with a logo badge). (8) 25fps with small moves -> 30/60fps for smooth camera moves. (9) The dark launch film: near-black, tiny type, abstract node graphs -> unreadable muted on a phone. A geometric checker cannot catch any of this: judge the contact sheet against the reference before rendering.

## HTML FILM ENGINE (adopted 2026-10-07, used on experiments/09-reel): tools/engine/core.js + type.js from motion-reel-kit; a film = <film>/film/{index.html, data.js (window.TL, window.BEATS incl. optional beats[] grid), film.js (C.scene build/run, C.put, C.spHit, C.trkObj, TYPE)}. tools/record.mjs auto-detects film/index.html, serves the repo over local http, ?fmt=16x9|9x16, waits READY, drives window.seek; frames -> frames-<fmt>/. RENDERING (2026-10-09, measured): grain overlay + big glows → ~2 fps per Chrome. PARALLEL MUST BE SEPARATE CHROME PROCESSES: 6 pages in one browser = still 2.2 fps (shared compositor); 6 launched browsers = 120 frames 58 s → 12 s (4.8×). record.mjs --workers N (default 6) launches one Chrome per worker, RESUMES by default (only missing frames; --fresh redoes; .part.png + rename = no half frames). ROOT CAUSE of renders 'dying': run_in_background jobs are killed when the Claude session ends — launch long renders with `nohup script > log 2>&1 &` and watch with Monitor. Patterns: TYPE.rise stagger:0 = whole-line exit; snappy spHit for SFX hits; persistent mark via trkObj; loop = replay scene 1 at t−DUR in a circle iris reaching the farthest corner; 9:16 mono commands break manually (white-space:pre).

## VOICEOVER AUTOMATION (how; updated 2026-10-10 after the New Preview film v1→v9).

```text
API:
- Google Gemini TTS via the google-genai SDK; key from env GEMINI_API_KEY, never hardcoded. Keep a second key ready in .env (TTS free tier is 10 requests/day).
- Model gemini-3.1-flash-tts-preview (free tier 10 requests/day — check quota first); fallback gemini-2.5-flash-preview-tts sounds flatter, so never mix the two in one film.
- Voice Orus, set via PrebuiltVoiceConfig.
- Prompt = "Read the following transcript based on the audio profile and director's note" + "# Audio Profile" + "# Director's note" (Style/Pace/Accent/Scene) + "## Sample Context" + "## Direction for this line" + "## Transcript", with [warm]-style tags and [PAUSE=1.2s] between sentences.
- Response is raw PCM (24 kHz, 16-bit, mono); wrap it in a 44-byte WAV header.

PROCESS (supersedes the old "per-shot preferred" note):
1. Generate the WHOLE narration in ONE call. Separate calls give a different tone each time.
2. Add to the direction: "EXACTLY the same unhurried pace from first to last sentence, ~140 wpm, never speed up; final third as slow and warm as the opening".
3. Generate 2 takes; have Gemini 2.5-flash compare them as a VO director and pick.
4. Split into lines with tools/align.py (silencedetect + DP) and measure words/s per line.
5. Slow lines that are >3% over target with `rubberband -t k -F --fine --formant`, k ≤ 1.12; normalize speech RMS per line.
6. Transcribe every line and check the last word is complete.
7. Retime the picture to the voice (tools/tools/retime.py).
8. Mix speech-first (tools/tools/mix_speech.py).

Scripts: tools/tts_take.py, tools/align.py, tools/pace.py, tools/retime.py, tools/mix_speech.py.
```

## ERROR+FIX Gemini TTS / Google generative-media gotchas.

```text
(1) Ellipses '.....' are NOT pauses (a 62s-target script rendered 45s).
(2) temperature/top_p/top_k are ignored for TTS; control delivery via Audio Profile, Director's Note and inline [mood] tags.
(3) gemini-2.5-pro-preview-tts has zero free-tier quota; gemini-2.5-flash-preview-tts works but sounds flatter than 3.1, so never mix the two models in one film.
(4) gemini-3.1-flash-tts-preview (working 2026-09/10) over-honours [PAUSE=0.3s] and renders ~1.3 s gaps. Do not fight pacing inside the prompt; split the take at its silences (silencedetect noise=-35dB:d=0.12) and place each phrase at its own timecode (film.json mix.vo, 15 ms fades). UPDATE 2026-10-10: one explicit direction ("EXACTLY the same unhurried pace from first to last sentence, ~140 wpm, never speed up") cut a long take's drift from +40-50% to about +22%. Still measure every line and even it out (04 VOICE GUARDRAILS).
(5) Free tier: ~3 requests/min (space calls >= 21 s) and 10 TTS requests/day on 3.1. On a 429 read the error: 'PerDay' = daily cap (stop, or switch to a second key in .env), otherwise sleep the retryDelay.
(6) Lyria music models (lyria-3-clip-preview, lyria-3.5, lyria-3-pro-preview) are listed for free keys but have a free-tier quota of 0, so they need a billed project; use motion-reel-kit music.py instead.
(7) See what a key can use with client.models.list() (TTS, gemini-*-image, imagen/veo/lyria names).
(8) Keep the google-genai Client in a variable: genai.Client().models.generate_content(...) inline can fail with 'Cannot send a request, as the client has been closed.'
(9) Find real sentence boundaries in a long VO with silencedetect=noise=-22dB:d=0.5. When a scene shrinks below its choreography, scale its delays proportionally instead of truncating.
(10) A take can end with its last word clipped (the New Preview take cut "yours"): transcribe every line. The fix was splicing the same phrase from elsewhere in the same take.
```

## SCORE + SFX + MIX (how; updated 2026-10-11). Limits and checks live in 04 VOICE+MIX GUARDRAILS.

```text
MUSIC SOURCE ORDER:
1) motion-reel-kit scripts/music.py: a sectioned groove driven by timeline.json (chords, seed, sections such as dark/build/intro/full/outro, accents). Section times are in BEATS. It needs soundfile and writes FLOAT wav, so convert to pcm_s16le before mixing. This is the default; the reviewer approved it.
2) A licensed or Lyria track (needs a billed Google project).
Synthesized pad + sub-pulse beds were rejected ("sounded bad"); never use them as music.
SFX (tools/sound.py synth, licence-free), tied to visual events: thump on open; glassy pluck per chip or word; band-passed noise whoosh for moves; sine-chirp riser ending EXACTLY on a hard cut; sub-drop hit + click ON the cut; bell chime on the logo. Hits release 2 frames before their sound. Never broadband noise in a bed.
MIX: tools/sound.py builds the vo/sfx stems (its own broadband duck is NOT enough: 09-reel measured only 18-22 dB voice/bed in 1-4 kHz). Final mix = ~/personal/video/tools/tools/mix_speech.py experiments/<film> [--music audio/music-kit.wav] (ported 2026-10-11 from new-preview-visual tools/tools/mix_speech.py): speech-first multiband sidechain (mid -18, high -10, low -4 dB while the voice speaks), +3 dB voice presence 2-5 kHz, two-pass loudnorm I=-14 TP=-1.5, writes audio/mix.wav and prints the 1-4 kHz ratio per 15 s (09-reel: 27-32 dB, passes the >= 25 dB gate).
DELIVERY LOUDNESS: YouTube -14 LUFS, LinkedIn -13, Instagram/TikTok -10..-12, all -1 dBTP. ebur128 writes to STDERR.
The agent can measure loudness, masking and sync, and can ask Gemini for a listening review; the human still judges taste.
```

## ENCODE (how; updated 2026-10-10).

```text
MASTER: ffmpeg -framerate <film fps, e.g. 60> -i frames-16x9/f%05d.png -i audio/mix.wav -c:v libx264 -preset slow -crf 16-18 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4
CHAT COPY: -vf scale=1280:-2 -crf 26 -c:a aac -b:a 128k (about 20-25 MB for 3.5 min).
AUDIO-ONLY FIX: remux the new mix without re-rendering: -i film.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest.
Rules:
- Encode landscape at its native capture size (rescaling softens text).
- 9:16 vertical: RE-BLOCK every shot and render at 1080x1920 (record.mjs --fmt 9x16). Never crop the centre or squash the 16:9: 09-reel v1 showed cropping/stacking fails, which supersedes the old centre-crop advice. Vertical cutdowns may be silent (-an); most mobile plays are muted.
- Optional safety net: deband=range=16:1thr=0.03:2thr=0.03:3thr=0.03:blur=0.
- H.264, not HEVC (LinkedIn may reject HEVC).
- Exactly ONE lossy generation: never re-compress the export (e.g. through a messaging app) before uploading.
```

## ERROR+FIX banding/ripples in rendered video: dark backgrounds with radial gradients and box-shadow glows banded badly. Root causes: (a) Playwright recordVideo 1Mbit/s VP8 intermediate = double compression; (b) smooth low-luma gradients + blur glows; (c) extra recompression after export. Things that did NOT fix it: grain overlay opacity tweaks alone, gradfun (a playback-only dither that does not survive re-encoding). FIX that worked (~17x better plateau metric): deterministic PNG capture, flat solid backgrounds (no gradients), remove ALL box-shadow glows/blurs and use border-color pulse animations instead, one CRF encode, deband only as a light safety net. RULE: fix the source design, not the encoder. A subtle feTurbulence grain overlay is fine as texture (0.05 opacity on light ground; dark grounds needed ~0.6 to act as dither).

## DETERMINISTIC RENDER (how). NOTE 2026-10-10: the HTML engine (record.mjs drives window.seek; see HTML FILM ENGINE) is the default lane. The capture principles below apply to both lanes; the SVG file format is legacy.

```text
PREFERRED FILM FORMAT (proven 2026-09-19, 8.5s MemoryLayer proof shot): one self-contained SVG whose <script> builds elements with createElementNS and draws EVERYTHING from a single pure render(t) function (tween helpers: prog/lerp/easing; shots toggled by display). No CSS keyframes, so seeking is exact by construction; window.__seek = render, window.__TOTAL, window.__ready = a promise that awaits document.fonts.load for each weight then lays out text (measure with getComputedTextLength only after fonts load). The same file live-previews in a browser via a rAF loop that is disabled under prefers-reduced-motion.
CAPTURE: Playwright + Chrome (channel:'chrome'), viewport = film size, emulateMedia({reducedMotion:'reduce'}), await __ready, fail on any pageerror/console error, then for each frame i: __seek(i/fps) + screenshot PNG. 60fps 1920x1080 = 510 frames in ~114s. Use --at t1,t2 stills first for review (seconds). Older CSS-keyframe films: __seek pins every document.getAnimations() currentTime to (t - scene data-start)*1000.
WHY: Playwright recordVideo is ~1Mbit/s VP8 and ignores resolution; real-time screenshots hit ~3.3fps at 4K. Tool: tools/record.mjs.
```

## VERIFYING A FILM (how/why): reloading the same file:// URL is unreliable in browser tools -> append a dummy ?v=N query or open a new tab. Poking audio.currentTime directly bypasses the page's own render loop and leaves stale scene state -> seek via __seek(t) or the page's real controls. Check structural claims in the DOM, not in comments (a film claimed 'one persistent window' but had 7 per-scene windows; one grep would have caught it). The agent cannot watch motion: still frames + the geometric checker passed a slide deck, so the human must judge motion on the rendered MP4 before sign-off. Send the MP4 for on-monitor review before posting.

## ERROR+FIX film 01 review round 0→1 (2026-10-07). (1) review.py sync false-negatives: on a constantly moving background (ribbons, video) '50% of local motion peak' fires before the hit, and quiet plucks under VO are invisible in the mix → FIX in tools/review.py: visual onset = 50% of rise above the median baseline of the 0.5 s before the window; audio measured per cue on its own stem (audio/sfx.wav for sfx, audio/vo.wav for VO) that sound.py already writes. Result 4/9 → 7/9 hits within 45 ms, mean 87 → 26 ms. (2) Blank end-card entry (cream field, mark fading in) → mark fully present on the cut's first frame on a heavy spring + letters start at 35 % opacity (riseLead). (3) Loop seam 183 → 0.8: SEAMLESS LOOP TECHNIQUE = extend total by ~0.5 s; in the outro, show shot A on top clipped by a circle iris whose radius springs 0→1150, and render it at time t − TOTAL so the final frame equals frame 0 exactly (shot A must be well-defined for negative t). Springs: hits release 2 frames (LEAD = 2/60 s) before their sound so they read on the beat.

## LANE CHOICE (updated 2026-10-10).

```text
- Product/UI explainers and ads: the HTML engine (lane:html) with a carefully recreated product UI is the default. It works when 02 VISUAL GUARDRAILS and qa-probe are applied (New Preview v9 approved with a recreated Studio header, menus, panels and a phone).
- Generated frames or video (lane:generative): when the story needs people, rooms or live action.
ORIGINAL RULE (user correction 2026-09-19): hand-built SVG product UI read as bad/fake (overlapping content, sidebar spilling off the frame, duplicated info), and patching it shot by shot went in circles. Prefer generated frames over SVG UI and static stills when free image generation is available for human/environment shots.
PROCESS:
(1) Generate a CHARACTER DESIGN SHEET first (same person: front, 3/4, profile, key expressions, outfit) and an ENVIRONMENT SHEET (the set in each lighting state, e.g. night/morning).
(2) Generate every shot by ATTACHING those sheets as reference images to the prompt, so identity, wardrobe and set stay consistent.
(3) For motion, generate SEVERAL KEYFRAMES per action (e.g. 4-8 frames: hand rises, head turns, smile grows) and play them as a sequence with short crossfades or motion interpolation, instead of one still with a Ken Burns push. Or use image-to-video.
(4) Keep code-drawn graphics for what they do well: type, logo lockup, overlays, UI.
Why: static stills + SVG UI looked like a slideshow; human-like movement needs many consistent frames.
```

## WHAT SVG CAN AND CAN'T DO for pro-looking films (why/when): SVG + CSS + deterministic capture covers the 2D motion-design layer well: UI chips, logo cards, kinetic type, building sentences, agent cursors, UI morphs, push-ins, typographic end cards, colour fields. It CANNOT make photoreal or 3D material: live-action people, iridescent 3D ribbons, lit rooms. Those need raster/video assets (stock, Blender renders, or AI image/video generation). ARCHITECTURE to support both: render the SVG as a transparent foreground (Playwright screenshot omitBackground:true, SVG with no background) and composite it over a background video/image layer in ffmpeg (overlay), OR place a <video> in the page and seek it deterministically per frame (set currentTime, await 'seeked' before screenshot). This compositing layer is the extension point for AI image/video APIs. An SVG-only film tops out at 'polished motion-design explainer' (Linear/Stripe-style), not 'live-action ad'; say so up front.

## STYLE LOCK MemoryLayer films (the reviewer, 2026-10-11) — SCOPE MATTERS. (a) The main MemoryLayer brand ad (09-reel): the reviewer prefers the 09-reel v4/v5 look and story and rejected a new concept for it ('Tell it once' storyboard) → for that film, polish inside the look (cream/night worlds, teal mark born from chat bubbles, terminal, agents tree, cost bars, lock, wordmark, loop iris). (b) A DIFFERENT ad (e.g. 12-ide-setup, 'how setup integrates into your IDE'): the reviewer rejected reusing the 09-reel look ("This is a different ad video, I don't like this, redesign all visual and new creative script, be really creative") → each new ad gets its own fresh visual world and a creative concept/metaphor; never clone the previous film's look onto a new topic. RULE: ask/decide per film — same film = keep the approved look; new topic = new look + new concept.
