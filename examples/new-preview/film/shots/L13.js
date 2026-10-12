// L13 · code generation as a conveyor of four stations; a page token rides through. On "from thirty seconds,
// to ten" the pretty-print station is lifted out (skipped for preview builds), the belt closes up, and the
// odometer rolls 30 s → 10 s.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const ST = [['read pages', 'description'], ['generate code', 'settings'], ['pretty-print', 'format_align_left'], ['write files', 'save']];
  const SW = 300, GAP = 70, Y = 360;
  const xs = (n) => { const tot = n * SW + (n - 1) * GAP; return Array.from({ length: n }, (_, i) => CX - tot / 2 + i * (SW + GAP)); };
  L[13] = {
    build(r, S) {
      S.belt = box(r, '', `width:1500px;height:24px;border-radius:12px;background:repeating-linear-gradient(90deg,#d6e2ef 0 30px,#c3d3e5 30px 60px)`);
      S.st = ST.map(([n, ic], i) => box(r, '', `width:${SW}px;height:220px;border-radius:32px;background:${i === 2 ? '#fff4dc' : '#fff'};border:3px solid ${i === 2 ? COL.pkg : '#d6e2ef'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;box-shadow:0 30px 60px -30px rgba(15,27,43,.3)`,
        `${FX.ic(ic, 76, i === 2 ? COL.pkg : COL.wm)}<span style="font-size:34px;font-weight:800;color:${COL.ink}">${n}</span>`));
      S.skip = box(r, 'tag', `font-size:30px;background:${COL.pkg};color:#fff`, 'skipped for preview');
      S.tok = box(r, '', `width:64px;height:78px;z-index:5;border-radius:14px;background:${COL.yours};box-shadow:0 14px 30px -10px rgba(20,179,125,.6)`);
      S.num = box(r, 'big', `font-size:220px;color:${COL.ink};width:${W}px;text-align:center`);
      S.lab = box(r, '', `font-size:36px;font-weight:800;color:${COL.ink2};width:${W}px;text-align:center`, 'code generation');
      S.c = cap(r, 'Code generation, faster.', { y: 60, size: 92, accent: [2] });
    },
    run(t, S) {
      const a = S.a, b = S.beats[0] ?? a + 2.0, d = drift(13, t, 2);
      hold(t, S.c, a + 0.1, null);
      const lift = sp(t, b + 0.2, 'heavy'), close = sp(t, b + 0.6, 'default');
      const x4 = xs(4), x3 = xs(3);
      put(S.belt, { o: on(sp(t, S.s + 0.2)), x: CX - 750 + d.dx, y: Y + 232 + d.dy, css: { backgroundPosition: `${(t * 120 % 60).toFixed(0)}px 0` } });
      ST.forEach((_, i) => {
        const k = spHit(t, S.s + 0.2 + i * 0.1, 'snappy');
        const xi = i === 2 ? x4[2] : lerp(x4[i], x3[i < 2 ? i : 2], close);
        put(S.st[i], { o: on(k) * (i === 2 && lift > 0.98 ? 0 : 1), x: xi + d.dx, y: Y - 50 + d.dy + lerp(60, 0, k) - (i === 2 ? 700 * lift : 0), r: i === 2 ? -12 * lift : 0 });
      });
      const sk = spHit(t, b + 0.15, 'snappy') * (1 - sp(t, b + 1.4, 'snappy'));
      put(S.skip, { o: on(sk - 0.02), x: x4[2] + 20 + d.dx, y: Y - 60 + d.dy - 700 * lift });
      // token rides the belt, looping; after the close-up it rides the shorter belt faster
      const u = ((t - a) % 1.6) / 1.6, xa = close > 0.5 ? x3[0] : x4[0], xb = close > 0.5 ? x3[2] + SW : x4[3] + SW;
      put(S.tok, { o: t > a ? 1 : 0, x: lerp(xa, xb - 64, u) + d.dx, y: Y + 154 + d.dy - 12 * Math.abs(Math.sin(u * Math.PI * 6)) });
      const roll = C.ease.inOut(seg(t, b + 0.4, b + 1.6));
      put(S.num, { o: on(sp(t, a + 0.4)), y: 660 + d.dy, text: Math.round(lerp(30, 10, roll)) + ' s', css: { color: roll > 0.99 ? COL.yours : COL.ink } });
      put(S.lab, { o: on(sp(t, a + 0.5)), y: 900 + d.dy });
    },
  };
})();
