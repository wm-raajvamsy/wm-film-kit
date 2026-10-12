// L10 · the five layers as a tower (vendor foundation at the bottom). An edit drops in from above: the top two
// blocks (modified, boot) are knocked out and rebuilt, the bottom three stay locked as cached.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, cap, hold } = FX;
  const LAY = [ // bottom → top
    { n: 'vendor', d: 'WaveMaker built-ins', c: COL.wm, w: 900 },
    { n: 'extras', d: 'your packages', c: COL.pkg, w: 780 },
    { n: 'user', d: 'your pages', c: '#0e8a5f', w: 680 },
    { n: 'modified', d: 'this edit', c: COL.yours, w: 560 },
    { n: 'boot', d: 'wiring', c: COL.ink, w: 460 },
  ];
  const BASE = 990, BH = 112, GAP = 12, TX = 760;
  L[10] = {
    build(r, S) {
      S.b = LAY.map(l => box(r, '', `width:${l.w}px;height:${BH}px;border-radius:24px;background:${l.c};color:#fff;padding:0 34px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 20px 40px -20px rgba(15,27,43,.4)`,
        `<span><b style="font-size:40px;font-weight:800">${l.n}</b><span style="font-size:26px;opacity:.88;margin-left:16px">${l.d}</span></span><span class="stat" style="font-size:24px;font-weight:800;color:#0f1b2b;display:inline-flex;align-items:center;gap:6px;padding:4px 14px 4px 12px;border-radius:999px;background:rgba(255,255,255,.94);box-shadow:0 4px 10px -4px rgba(15,27,43,.25);line-height:1"></span>`));
      S.b.forEach(e => e.st = C.reg(e.querySelector('.stat')));
      S.edit = box(r, '', `width:110px;height:110px;border-radius:50%;background:#fff;border:5px solid ${COL.yours};color:${COL.yours};font-size:54px;display:flex;align-items:center;justify-content:center;box-shadow:0 20px 40px -10px rgba(20,179,125,.5)`, FX.ic('edit', 60, COL.yours));
      S.ring = box(r, '', `width:300px;height:300px;border-radius:50%;border:6px solid ${COL.yours}`); S.ring.dataset.qa = 'overlay';
      S.c = cap(r, 'Only the top two rebuild.', { x: 150, y: 120, size: 92, accent: [2, 3] });
    },
    run(t, S) {
      const a = S.a, d = drift(10, t, 2), hitT = a + 1.0;
      hold(t, S.c, a + 0.1, null);
      const ed = spHit(t, hitT, 'heavy');
      const topY = BASE - 5 * (BH + GAP);
      put(S.edit, { o: on(sp(t, a + 0.2, 'snappy')) * (t < hitT + 0.15 ? 1 : 0), x: CX - 55 + 280, y: lerp(-140, topY - 40, ed) });
      const rp = clamp((t - hitT) / 0.7);
      put(S.ring, { o: t > hitT && rp < 1 ? 1 : 0, x: CX + 280 - 150, y: topY - 100, s: 0.3 + 1.6 * rp });
      LAY.forEach((l, i) => {
        const y0 = BASE - (i + 1) * (BH + GAP) + d.dy, x0 = CX - l.w / 2 + 280 + d.dx;
        const ki = spHit(t, S.s + 0.15 + i * 0.1, 'heavy');
        if (i >= 3) {
          // knocked out to the right, then dropped back in rebuilt
          const out = sp(t, hitT + (i - 3) * 0.06, 'snappy'), back = spHit(t, hitT + 0.9 + (i - 3) * 0.2, 'heavy');
          const dropping = back > 0.001;
          put(S.b[i], { o: on(ki) * (out > 0.97 && !dropping ? 0 : 1), x: dropping ? x0 : x0 + 760 * out, y: dropping ? y0 - 240 * (1 - back) : y0 + lerp(-400, 0, ki), r: dropping ? 0 : 18 * out,
            css: { boxShadow: back > 0.5 ? `0 0 0 ${(6 * (1 - seg(t, hitT + 1.4, hitT + 2.4))).toFixed(1)}px rgba(20,179,125,.5),0 20px 40px -20px rgba(15,27,43,.4)` : '0 20px 40px -20px rgba(15,27,43,.4)' } });
          put(S.b[i].st, { html: back > 0.5 ? FX.ic('check_circle', 28, COL.yours) + 'rebuilt' : '' });
        } else {
          const lk = spHit(t, hitT + 0.4 + i * 0.1, 'snappy');
          put(S.b[i], { o: on(ki), x: x0, y: y0 + lerp(-400, 0, ki) + (t > hitT ? 6 * Math.exp(-(t - hitT) * 6) * Math.sin((t - hitT) * 40) : 0) });
          put(S.b[i].st, { html: lk > 0.5 ? FX.ic('lock', 26, COL.wm) + 'cached' : '' });
        }
      });
    },
  };
})();
