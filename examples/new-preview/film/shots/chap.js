// Chapter cards (v6): a blue chapter tile flips in with its number, the title slams in beside it word by word,
// a row of five ownership-coloured module tiles snaps in under the title as the film's signature, a wave line draws.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold, isDark } = FX;
  const SIG = [COL.wm, COL.wmLight, COL.pkg, COL.yours, COL.ink];
  SH.chap = {
    build(r, S) {
      const dark = isDark(S.s), ink = dark ? COL.snow : COL.ink, title = S.c.title;
      S.size = Math.round(Math.min(124, 1160 / (0.6 * title.length)));
      S.tw = 0.6 * S.size * title.length; S.x0 = Math.round((W - (300 + 60 + S.tw)) / 2); S.tx = S.x0 + 360;
      S.tile = box(r, '', `width:300px;height:300px;border-radius:56px;background:linear-gradient(145deg,${COL.wmLight},${COL.wmDeep});box-shadow:0 40px 80px -30px rgba(9,127,213,.65);display:flex;align-items:center;justify-content:center;color:#fff`,
        `<span class="big" style="font-size:150px;letter-spacing:-.05em">${S.c.n}</span>`);
      S.kick = box(r, '', `font-size:34px;font-weight:800;letter-spacing:.32em;color:${dark ? '#8fc6f7' : COL.wmDeep}`, `CHAPTER ${S.c.n}`);
      S.t = cap(r, title, { x: S.tx, y: CY - S.size * 0.62, size: S.size, color: ink });
      S.sig = SIG.map(c => box(r, '', `width:56px;height:56px;border-radius:16px;background:${c}`));
      const s = fullSvg(r);
      S.wave = svg('path', { fill: 'none', stroke: COL.wm, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.9 }, s);
    },
    run(t, S) {
      const t0 = S.s, d = drift(40 + (+S.c.n), t, 3);
      const k = spHit(t, t0 + 0.05, 'heavy');
      put(S.tile, { o: on(k), x: S.x0 + d.dx + lerp(-220, 0, k), y: CY - 150 + d.dy, r: lerp(-24, 0, k) + 2 * Math.sin(t * 2), s: lerp(.6, 1, k) });
      const kk = sp(t, t0 + 0.2, 'default');
      put(S.kick, { o: on(kk), x: S.tx + 4, y: CY - S.size * 0.62 - 64, clip: `inset(-20% ${(100 * (1 - kk)).toFixed(1)}% -20% 0)` });
      hold(t, S.t, t0 + 0.22, null, 0.09);
      S.sig.forEach((e, i) => {
        const q = spHit(t, t0 + 0.55 + i * 0.07, 'snappy');
        put(e, { o: on(q), x: S.tx + 4 + i * 72, y: CY + S.size * 0.62 + 30 + lerp(40, 0, q) + 4 * Math.sin(t * 3 + i), s: lerp(.3, 1, q) });
      });
      const w = seg(t, t0 + 0.3, t0 + 1.1);
      let dd = '';
      for (let x = S.tx; x <= S.tx + S.tw * C.ease.out(w); x += 20) dd += (x === S.tx ? 'M' : 'L') + x + ',' + (CY + S.size * 0.62 + 130 + 10 * Math.sin(x * 0.02 - t * 4)).toFixed(1);
      S.wave.setAttribute('d', dd || 'M600,0');
      put(S.wave, { o: w > 0.01 ? 1 : 0 });
    },
  };
})();
