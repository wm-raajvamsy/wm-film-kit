// L19 · a big app's pages as a grid, all lit. The developer flips the "page mode" switch (opt-in): the grid dims
// to light stubs and only the working set stays lit — home, login, the pages being edited and opened.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg, mulberry32 } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const COLS = 30, ROWS = 14, CS = 26, CG = 8, GX = 180, GY = 330;
  const KEEP = [[2, 'home'], [126, 'login'], [167, 'editing'], [283, 'opened'], [380, 'editing']];
  L[19] = {
    build(r, S) {
      S.ctx = C.canvas(r);
      S.sw = box(r, '', `width:150px;height:80px;border-radius:40px;background:#c9d6e4;position:absolute`, `<div class="knob" style="position:absolute;left:8px;top:8px;width:64px;height:64px;border-radius:50%;background:#fff;box-shadow:0 6px 14px rgba(15,27,43,.25)"></div>`);
      S.knob = C.reg(S.sw.querySelector('.knob'));
      S.swL = box(r, '', `font-size:44px;font-weight:800;color:${COL.ink};white-space:nowrap`, 'page mode');
      S.opt = box(r, 'mono', `font-size:28px;color:${COL.ink2};white-space:pre;line-height:1.5`, '"preview": {\n  "allPages": false\n}');
      S.optT = box(r, 'tag', `font-size:26px;background:rgba(23,148,239,.12);color:${COL.wmDeep}`, 'opt-in');
      S.tags = KEEP.map(([, n]) => box(r, 'tag', `font-size:26px;background:${COL.yours};color:#fff`, n));
      S.all = box(r, '', `font-size:30px;font-weight:700;color:${COL.ink2};white-space:nowrap`, 'every page of a large app');
      S.c = cap(r, 'Only the pages you’re working on.', { y: 50, size: 86, accent: [2, 3] });
    },
    run(t, S) {
      const a = S.a, d = drift(19, t, 2), flip = a + 1.8;
      hold(t, S.c, a + 0.1, null);
      const fl = sp(t, flip, 'snappy'), dim = C.ease.inOut(seg(t, flip + 0.1, flip + 1.1));
      const ctx = S.ctx; ctx.clearRect(0, 0, W, H);
      const keepSet = new Set(KEEP.map(k => k[0]));
      for (let i = 0; i < COLS * ROWS; i++) {
        const c = i % COLS, rr = Math.floor(i / COLS), x = GX + c * (CS + CG) + d.dx, y = GY + rr * (CS + CG) + d.dy;
        const show = seg(t, S.s + 0.1 + (c + rr) * 0.012, S.s + 0.4 + (c + rr) * 0.012);
        if (show <= 0) continue;
        const keep = keepSet.has(i), wave = clamp(dim * 1.4 - (c + rr) * 0.012);
        ctx.fillStyle = keep && dim > 0.2 ? COL.yours : `rgba(23,148,239,${(0.85 * (1 - 0.8 * wave)).toFixed(3)})`;
        const s = keep && dim > 0.2 ? 1.35 + 0.08 * Math.sin(t * 5 + i) : 1;
        ctx.beginPath(); ctx.roundRect(x + CS * (1 - s) / 2, y + CS * (1 - s) / 2, CS * s, CS * s, 6); ctx.fill();
        if (!keep && wave > 0.5) { ctx.strokeStyle = 'rgba(23,148,239,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(x, y, CS, CS, 6); ctx.stroke(); }
      }
      KEEP.forEach(([i], k) => {
        const c = i % COLS, rr = Math.floor(i / COLS), q = spHit(t, flip + 1.0 + k * 0.12, 'snappy');
        put(S.tags[k], { o: on(q), x: GX + c * (CS + CG) - 30 + d.dx, y: GY + rr * (CS + CG) - 52 + d.dy, s: lerp(.5, 1, q) });
      });
      put(S.all, { o: on(sp(t, a + 0.3)) * (dim > 0.5 ? 0 : 1), x: GX + d.dx, y: GY + ROWS * (CS + CG) + 20 + d.dy });
      // the switch (right column)
      const SX = 1360, SY = 400;
      put(S.sw, { o: on(sp(t, a + 0.6)), x: SX + d.dx, y: SY + d.dy, css: { background: fl > 0.5 ? COL.yours : '#c9d6e4' } });
      put(S.knob, { x: 70 * fl });
      put(S.swL, { o: on(sp(t, a + 0.6)), x: SX - 10 + d.dx, y: SY - 80 + d.dy });
      put(S.optT, { o: on(sp(t, a + 0.9)), x: SX + 180 + d.dx, y: SY + 18 + d.dy });
      const ok = spHit(t, flip + 0.2, 'snappy');
      put(S.opt, { o: on(ok), x: SX + d.dx, y: SY + 120 + d.dy + lerp(20, 0, ok) });
    },
  };
})();
