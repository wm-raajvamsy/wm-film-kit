# Shot API (New Preview film)

Root: the repo root (= ROOT). Film: `ROOT/examples/new-preview`. Canvas 1920×1080, 60 fps.
Each film is a pure function of time: `window.seek(t)` paints frame t. No timers, no CSS transitions/animations,
no `Math.random` (use `C.mulberry32(seed)`), no `Date`. Everything is driven from `run(t, S)`.

## Your file
Write ONLY `examples/new-preview/film/shots/<ID>.js` (e.g. `L12.js`). Do not edit film-core.js, wire.js, data.js, index.html,
kept.js or any other shot file. If you need a helper, define it inside your file.

```js
(() => {
  const { W, H, sp, spHit, clamp, lerp, el, reg, put, seg, trkObj, mulberry32, ease, rectOf } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, fmt, cap, hold, cursor, studioHeader, rebuildMenu, phone, chip, MARK, LOGO } = FX;
  L[12] = {
    build(r, S) { /* create DOM once under root r; store refs on S */ },
    run(t, S)   { /* every frame: compute props from t and put() them */ },
    // after(t, S) { optional: runs after layout each frame; use C.rectOf(el) to measure, then put() }
    // noPush: true   // optional: opt out of the default push-in-from-right / push-out-left scene transition
  };
})();
```

### Timing fields on S (all absolute film seconds)
- `S.s` scene start (= voice start − 0.3). The scene root pushes in from the right during ~[S.s−0.35, S.s+0.4].
- `S.a` voice line starts. `S.len` voice length. `S.beats` = times where each later sentence of the line starts.
- `S.end` = S.a + len + hold. `S.e` = next scene's start; the root pushes out to the left from ~S.e−0.35.
- `S.text` the narration line (what the viewer hears). `S.idx` the line index.
Sync key moments to `S.a` and `S.beats[k]`. Everything important must be readable between ~S.a+0.5 and S.e−0.4.

### Engine (window.C)
- `el(tag, attrs, parent, html)` create element. `reg(e, base)` register an animated element (base props, e.g. `{o:0}`).
- `put(e, props)` per-frame override: `x, y` (px translate), `s, sx, sy` (scale), `r` (deg), `o` (opacity; use only
  for on/off visibility via `on()` — never fade exits), `hide`, `clip` (CSS clip-path), `filter`, `css:{...}`, `text`, `html`.
  Positions: elements made with `box()` have class `abs` (position:absolute; left:0; top:0) — `x,y` is their top-left.
- `sp(t, t0, preset)` spring 0→1 released at t0 (presets 'snappy' 0.22s, 'default' 0.4s, 'heavy' 0.5s).
  `spHit(t, t0, preset)` same but lands ON t0 (use for hits synced to sound/voice). `seg(t, t0, t1)` linear 0→1.
  `trkObj(t, [[t0,{x,y}],[t1,{x,y},'heavy'],...])` multi-target spring track (cursor paths, camera).
- `C.rectOf(el)` live rect in stage px (call only inside `after()`).
- `C.canvas(parent)` → 2D context for particle/dot fields (clear and redraw each frame).
- `C.ease.inOut/out/expoOut` easing helpers.

### Helpers (window.FX)
- `box(parent, cls, style, html)` → registered div, hidden by default (`{o:0}`); show it with `put(e,{o:1})` or `o: on(k)`.
- `cap(root, text, {x?, y, size, color?, accent:[word indices]})` big display line (centred when x omitted);
  `hold(t, line, t0, out?, step?)` springs its words in from t0 (one word per `step` s) and lifts it out at `out`.
- `drift(i, t, amp)` → `{dx,dy}` seeded ambient float — add to positions so held things breathe.
- `on(v)` → 1 if v>0.001 else 0 (visibility toggle). `fmt(n)` thousands separator.
- `svg(tag, attrs, parent)`, `fullSvg(parent)` (1920×1080 overlay svg).
- `cursor(parent)` arrow cursor (56px, tip at its top-left +4px). `studioHeader(parent, width)` recreated WaveMaker
  Studio header (`h.pl` play button, `h.ca` caret). `rebuildMenu(parent)` Studio's "Rebuild Preview" menu.
  `phone(parent, scale)` app preview phone (`f.btn` button, `f.toast` "Preview ready" toast, `f.stub` "Building this page…",
  `f.sp` spinner, `f.tt` title). `chip(parent, text, bg, fg, fontSize)`.
- `COL` palette: `wm` #1794EF / `wmDeep` / `wmMid` / `wmLight` (WaveMaker-owned), `yours` #14b37d (your code / your edit),
  `pkg` #f0a020 (packages you added), `old` #8a9bb2 (old preview / cold), `warn` #ef4f5a (limit / stuck), `ink`, `ink2`, `snow`, `paper`.
- Fonts: Manrope 500/600/700/800 (default). Monospace: `class="mono"` (Menlo). CSS classes available: `big`
  (800 weight, tight), `card2` (white card + shadow), `dk` (dark card), `chip`, `tag` (small caps pill), `lay` (layer block).

### Render + look (do this every iteration)
```
cd <repo root>
bash tools/shot.sh examples/new-preview <ID> <round> <t1,t2,...>   # e.g. ... L12 r1 101.0,102.5,104.0
```
Renders only your shot (plus kept shots) at those absolute times into `examples/new-preview/review/<ID>/<round>/`, and writes
`sheet.jpg` (all stills tiled, in time order). Then LOOK: Read `sheet.jpg` and the individual PNGs (full 1920×1080)
to check details. Page/JS errors fail the render and are printed — fix them first.

### Reserved names on S
S is the scene object: never assign S.run, S.build, S.after, S.root, S.name, S.from, S.to, S.pre, S.post, S.cut, S.s, S.e, S.a, S.c, S.len, S.end, S.beats, S.text, S.idx.
