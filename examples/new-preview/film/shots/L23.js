// L23 · end card. The five ownership tiles assemble into a row, the WaveMaker logo lands above, "New Preview"
// slams in, the tagline wipes open and the measured proof points settle underneath. Holds complete to the end.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold, LOGO } = FX;
  const SIG = [COL.wm, COL.wmLight, COL.pkg, COL.yours, COL.ink];
  const PROOF = ['~2 s edit builds', '0.3 s live patch', '97 s → 12.7 s warm builds', '159 modules per edit'];
  L[23] = {
    build(r, S) {
      S.logo = box(r, '', 'width:600px;height:122px', `<img src="${LOGO}" style="width:100%;height:100%">`);
      S.np = box(r, 'big', `font-size:190px;color:${COL.ink};width:${W}px;text-align:center`, 'New Preview');
      S.tg = box(r, '', `font-size:66px;font-weight:800;color:${COL.wm};width:${W}px;text-align:center`, 'Build only what’s yours.');
      S.sig = SIG.map(c => box(r, '', `width:64px;height:64px;border-radius:18px;background:${c}`));
      S.proof = PROOF.map(p => box(r, '', `height:70px;padding:0 28px;border-radius:35px;background:#fff;box-shadow:0 14px 30px -14px rgba(15,27,43,.3);display:flex;align-items:center;font-size:30px;font-weight:700;color:${COL.ink};white-space:nowrap`, p));
    },
    run(t, S) {
      const a = S.a, d = drift(23, t, 2);
      const l = spHit(t, a - 0.1, 'heavy'), n = spHit(t, a + 0.25, 'heavy'), g = sp(t, (S.beats[0] ?? a + 1.36) + 0.1, 'default');
      put(S.logo, { o: on(l), x: CX - 300 + d.dx, y: 140 + lerp(-60, 0, l) + d.dy, s: lerp(.7, 1, l) });
      put(S.np, { o: on(n), y: 320 + lerp(70, 0, n) + d.dy, s: 1 + 0.02 * seg(t, a, S.e), css: { letterSpacing: lerp(.08, -.04, n).toFixed(3) + 'em' } });
      put(S.tg, { o: on(g), y: 560 + d.dy, clip: `inset(-10% ${(50 * (1 - g)).toFixed(1)}% -10% ${(50 * (1 - g)).toFixed(1)}%)` });
      SIG.forEach((_, i) => { const q = spHit(t, a + 0.1 + i * 0.07, 'snappy'); put(S.sig[i], { o: on(q), x: CX - 5 * 40 + i * 80 + 8 + d.dx, y: 690 + lerp(-50, 0, q) + d.dy + 4 * Math.sin(t * 2.5 + i), s: lerp(.3, 1, q) }); });
      if (!S.pw) S.pw = S.proof.map(e => e.offsetWidth || 320);
      const tot = S.pw.reduce((s, w) => s + w, 0) + 24 * 3; let x = CX - tot / 2;
      S.proof.forEach((e, i) => { const q = spHit(t, a + 1.8 + i * 0.15, 'snappy'); put(e, { o: on(q), x: x + d.dx, y: 830 + lerp(40, 0, q) + d.dy }); x += S.pw[i] + 24; });
    },
  };
})();
