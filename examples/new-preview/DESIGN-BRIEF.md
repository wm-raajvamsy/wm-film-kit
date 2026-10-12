# New Preview film v6 — design brief

## What this film is
A ~3:16, 16:9, ad-style explainer for the **new web preview in WaveMaker's React Native Studio** (WaveMaker is a
low-code platform; this is an internal/customer-facing launch film). Audience: managers, developers, architects.
Tone: a launch ad that also teaches — confident, cinematic, clear. Calm warm narrator (already recorded, fixed).
The director (Raaj) liked v5's overall presentation (Studio UI recreations, real WaveMaker logo, dark→light wave world,
chapter structure, push transitions) but flagged most shots as needing a **complete visual redesign**: they read
like slides / dashboards, some visuals didn't make sense ("built once, reused · changes every edit"), and the cursor
clicked the wrong icon. He gave full creative control: **be creative**. Raaj prefers graphical, visual explanations
over text — the picture must explain the idea on its own, and it must be animated.

## Art direction (keep consistent across every shot)
- **One visual language.** The app is made of *modules* (small rounded tiles / dots). Colour = ownership:
  WaveMaker-owned = blue (`COL.wm` family), **yours** = green `COL.yours`, packages you added = amber `COL.pkg`,
  old/cold/before = grey `COL.old`, limits/stuck = red `COL.warn`. Use these meanings everywhere, never decoratively.
- **Worlds.** Before the flip (t < 40.2 s) the background is the dark navy world (use light text `#eef4fb`);
  after it the light world (ink text `#0f1b2b`). Background is drawn for you — do not paint a full-frame background.
- **Ad energy, not a deck.** Big type that IS the subject (one bold phrase per shot, 90–200 px), physical metaphors,
  camera moves (push-in / pull-out / pan by animating a container), things that *become* other things (morphs),
  objects with weight (springs, overshoot, stacking, collisions). Avoid: tables, bullet lists, bar charts that
  look like a dashboard, rows of identical cards, small captions doing the explaining.
- **Studio is the hero set.** When the line is about something the developer does in Studio, show recreated Studio UI
  (`studioHeader`, `rebuildMenu`, `phone`, a properties panel) — it makes the film feel like it is about WaveMaker.
- **Composition.** Full-bleed, one focal subject, generous margins (≥ 120 px from frame edges for load-bearing
  content). Every label owns its own empty zone — nothing overlaps, nothing is clipped, nothing sits behind
  something else. Vary shot scale between neighbours (wide → close → medium).

## Craft rules (from the director's past reviews — violations get the shot rejected)
1. Every text line is fully readable for ≥ 1.5 s; lines enter word-by-word and leave as one unit (use `cap` + `hold`).
2. Exits are motion (slide, scale, wipe, morph, push), never an opacity fade. Use `o: on(x)` only to switch visibility.
3. Something moves in every frame; held elements breathe (`drift`), connectors pulse, counters tick.
4. Type sizes: headline 90–200 px; anything the viewer must read ≥ 34 px; set-dressing (fake UI text) may be smaller.
5. No overlaps, no clipping (SVG viewBox must contain the full motion range), no element popping in/out within < 0.5 s.
6. Visual beats land on the voice: use `S.a` and `S.beats[k]`. Don't show a number before the narrator says it.
7. Facts: only the verified facts below. No invented numbers, versions, package names or features.
8. Determinism: pure function of t; no Math.random/Date/timers/CSS animations/transitions.

## Verified facts (use only these; numbers exactly as given)
- A small app's bundle has ~2,723 modules; only 26 are the developer's own code (measured).
- OLD preview: every project installed its own node_modules (~2.3 GB each) and bundled everything into ONE 6.8 MB
  bundle; installs pushed the container's memory to its 2.5 GB cap (pinned, not killed). Old incremental edit ≈ 23 s,
  old clean preview ≈ 2 min.
- One preview container: 2.5 GB memory, serves up to 10 developers.
- NEW: WaveMaker's built-in packages (identical for every app) are installed ONCE per container (per WaveMaker
  version); the first build pays; later projects link to that shared install. A full "Rebuild Preview" (Studio's
  caret menu ▾ → Rebuild Preview = always clean) deletes the project's generated app but keeps the shared install.
  When WaveMaker updates, a fresh shared copy is installed and the old one is pruned automatically.
- npm install is SKIPPED when the shared install already satisfies every dependency; it runs only when the app needs
  more (e.g. a package the developer added).
- The bundle is cut into 5 layers: vendor (WaveMaker built-ins) · extras (packages you added) · user (your pages) ·
  modified (this edit) · boot (wiring). Vendor is cached & shared across projects, rebuilt rarely (when the WaveMaker
  version — or which built-ins the app uses — changes); extras only when your added packages change; user is a cached
  baseline of your pages, refreshed occasionally; an edit rebuilds only modified + boot.
- Library code is transformed once and shared (a transform cache). Same project: cold build 97 s → warm 12.7 s,
  peak memory 2,244 MiB → 1,258 MiB ("almost half").
- An edit build walks ~159 modules instead of ~2,730 (stops at the WaveMaker boundary).
- Code generation: 30 s → 10 s (pretty-printing is skipped for preview builds).
- A small edit: build ≈ 2 s; the patch is applied to the already-open preview in ≈ 0.3 s (312 ms) without reloading
  the page, vs ≈ 2.1 s for a full restart of the app. The preview shows "Preview ready" (or failed) when done.
- Each cache entry is keyed by a fingerprint of its inputs (package-lock hash + reachable module set + builder
  version). Change an input → new key → that cache is rebuilt; stale entries are evicted.
- The browser only downloads changed chunks; unchanged ones return 304 Not Modified.
- Guards: a memory-aware admission gate (waits for headroom), a heap cap on the bundler sized to the container,
  a CPU-aware watchdog that stops stuck builds; other projects keep building alongside.
- Page mode (opt-in, `"preview": {"allPages": false}`): preview builds only pages you're working on (home, login,
  shared partials, pages you edit or open); others are light stubs built when you open them ("Building this page…").
- One large app (3,381 files): clean preview took 21 min (measured); with page mode 1–2 min is EXPECTED (estimate —
  label it as expected/estimate on screen).
- Default: new preview ON, builds ALL pages together. Opt-ins: page by page (`"allPages": false`), pinned set +
  page by page (`"allPages": false, "pages": ["Main"]`). Back to classic: `"profile": "legacy-web-preview"`.
  All in `wm_rn_config.json`.

## Timeline (absolute seconds; narration is fixed)
CH = chapter card slots (2.2 s each): 01 THE WAIT 4.20 · 03 CUT INTO LAYERS 76.76 · 04 SEE IT LIVE 112.69 ·
05 BUILT FOR A SHARED BOX 127.78 · 06 BIG APPS 151.18 · 07 YOURS 171.38. (02 is carried by kept shot L04.)

## Shot briefs (concept starters — improve them; the idea must be clear without the voice, and visual-first)
- **chap** (all chapter cards, `SH.chap = {...}` in shots/chap.js; S.c = {n, title}; 2.2 s each; card 01 on dark world,
  the rest on light). Redesign as a punchy ad title card that feels like part of the same film (e.g. the chapter number
  built from module tiles that assemble, title slams in, a wave line sweeps). Must read in < 1 s and exit by motion.
- **L02** 17.15 + 10.1 s — "In the old preview, every project installed its own copy of the same libraries, over two
  gigabytes each, and packed them into one big bundle." Idea: three projects each receive an IDENTICAL heavy crate
  of libraries (same label "node_modules · 2.3 GB" — clones, stamped "same"), stacking into a wasteful tower; then
  everything is crushed/packed into one huge 6.8 MB bundle brick. Dark world.
- **L03** 28.16 + 9.7 s — "All of it runs in one shared container. Two and a half gigabytes, for up to ten developers.
  And those installs pushed memory right to the limit." Idea: a glass tank = the container; memory = rising liquid;
  ten developer avatars around it; each install pours in; level hits the red 2.5 GB line and stays pinned there
  ("memory pinned at the cap"). Dark world.
- **L07** 59.06 + 8.1 s (beat ~61.85) — "Even a full Rebuild Preview keeps it. And when WaveMaker updates, a fresh copy is
  installed, and the old one is cleaned up." Studio header: the cursor goes to the CARET (▾) next to the play button —
  measure `h.ca` with `C.rectOf` in `after()` and aim exactly at its centre — opens `rebuildMenu`, clicks
  "Rebuild Preview". The project's generated app is swept away and rebuilt while the shared "WaveMaker built-ins"
  install stays (locked/glowing). Then version update: a fresh install arrives, the old one is cleaned up.
- **L08** 68.05 + 7.8 s (beat ~73.2) — "If the shared install already has everything your app needs, npm is skipped. It only
  runs when your app needs more." Idea: the app's dependency list is checked off against the shared install; every
  item found → a big "npm install · skipped" stamp; then one project adds a package (amber) → only that is installed.
- **L09** 78.96 + 4.2 s — "The app itself is cut into layers, by how often they change." The 5 layers must make sense:
  show change FREQUENCY visually (e.g. a timeline of edits where each layer lights up only when it changes —
  vendor: only on WaveMaker update; extras: when you add a package; user: occasionally; modified + boot: every edit).
  Do NOT use the v5 "built once, reused / changes every edit" arrows.
- **L10** 84.03 + 4.1 s — "When you edit a page, only the last two layers are rebuilt." An edit lands; only
  modified + boot rebuild (animated); the other three stay cached (locked/still).
- **L11** 89.02 + 10.8 s (beats ~92.4, 97.7) — "Library code is transformed once, and shared. On the same project, that
  took a cold build from ninety-seven seconds to under thirteen, with almost half the memory." Show the transform
  happening once into a shared cache, then a dramatic before/after: 97 s → 12.7 s, 2,244 → 1,258 MiB. No dashboard bars.
- **L12** 100.71 + 5.6 s (beat ~103.9) — "And an edit walks about a hundred and sixty modules, instead of twenty-seven
  hundred." A module graph; a walker crawls it; with the boundary, the walk stops at WaveMaker's edge: ~159 lit vs ~2,730.
- **L13** 107.18 + 4.6 s (beat ~109.2) — "Code generation got faster too. From thirty seconds, to ten." Codegen pipeline,
  the pretty-print step is skipped; 30 s → 10 s.
- **L14** 114.89 + 8.2 s (beat ~118.2) — "Change a button, and the build takes about two seconds. The patch lands in the open
  preview in a third of a second, without reloading the page." Studio properties panel + phone preview; change the
  button colour; build ≈ 2 s; patch 0.3 s lands in the open phone, no reload (vs restart 2.1 s; old preview ≈ 23 s per edit).
- **L15** 124.03 + 2.9 s — "And the preview tells you when it's ready." The phone's "Preview ready" toast.
- **L16** 129.98 + 7.7 s (beat ~133.2) — "Every cache is keyed by a fingerprint of its inputs. When an input changes, the key
  changes, and that cache is rebuilt." Fingerprint/key metaphor; inputs: package-lock, module set, builder version.
- **L17** 138.57 + 4.0 s — "And your browser only downloads the pieces that actually changed." Browser fetches chunks;
  unchanged return 304 (stay), only the changed chunk travels.
- **L18** 143.51 + 6.8 s (beat ~146.4) — "Guards keep each build inside its memory budget, stop builds that get stuck, and let
  other projects keep building." Admission gate, heap cap, watchdog; multiple projects building.
- **L19** 153.38 + 5.7 s — "For very large apps, you can switch on page mode, and preview builds only the pages you're
  working on." Page mode is opt-in (show the switch). Many pages, only the working set lights.
- **L20** 159.97 + 3.1 s — "Open another page, and it's built when you get there." Phone: navigate to a stub page →
  "Building this page…" → page appears.
- **L21** 163.99 + 6.5 s (beat ~167.4) — "A clean preview of one large app took twenty-one minutes. With page mode, we expect
  one to two." 21 min (measured) → 1–2 min (expected — label it).
- **L22** 173.58 + 14.2 s (beats ~177.7, 180.0, 184.7) — "The new preview is on by default, and it builds all your pages
  together. One setting switches to page by page. Or keep a set of pages always built, and let the rest follow page by
  page. And one line takes you back to the classic builder." Show the 4 modes (default all pages ON · page by page ·
  pinned + page by page · classic), each appearing on its sentence, visually (a mode switch), with the
  `wm_rn_config.json` snippet for each opt-in.
- **L23** 188.67 + 3.0 s + 4.5 s hold (beat ~190.0) — "The new preview. Build only what's yours." End card: WaveMaker logo
  (`LOGO`), "New Preview", tagline "Build only what's yours.", and a short strip of the real proof points.
  Must end on a complete, held composition.
