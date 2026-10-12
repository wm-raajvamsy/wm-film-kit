// L17 · browser (left) asks the preview server (right) for five chunks. Three already sit in the browser cache:
// their requests come back "304 · not modified" and nothing moves. Only modified + boot actually travel across.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const CH5 = [['vendor', COL.wm, 0], ['extras', COL.pkg, 0], ['user', '#0e8a5f', 0], ['modified', COL.yours, 1], ['boot', COL.ink, 1]];
  const BX = 150, BY = 230, SX = 1330, SY = 230, ROW = 118;
  L[17] = {
    build(r, S) {
      S.br = box(r, '', `width:560px;height:720px;border-radius:30px;background:#fff;box-shadow:0 40px 80px -30px rgba(15,27,43,.35);overflow:hidden`,
        `<div style="height:70px;background:#eef1f5;display:flex;align-items:center;gap:12px;padding:0 24px"><i style="width:16px;height:16px;border-radius:50%;background:#ef4f5a"></i><i style="width:16px;height:16px;border-radius:50%;background:#f0a020"></i><i style="width:16px;height:16px;border-radius:50%;background:#14b37d"></i><span style="margin-left:14px;font-size:26px;font-weight:700;color:#4b5b70">your browser</span></div>`);
      S.sv0 = box(r, '', `width:440px;height:720px;border-radius:30px;background:${COL.ink};color:#fff;padding:26px 30px`, `<div style="font-size:30px;font-weight:800">preview server</div>`);
      S.have = CH5.map(([n, c, chg]) => box(r, '', `width:470px;height:92px;border-radius:20px;background:${c};color:#fff;font-size:34px;font-weight:800;display:flex;align-items:center;padding:0 26px;justify-content:space-between`, `<span>${n}.js</span><span class="stat" style="font-size:24px;font-weight:800;color:#0f1b2b;display:inline-flex;align-items:center;gap:6px;padding:4px 14px 4px 12px;border-radius:999px;background:rgba(255,255,255,.94);box-shadow:0 4px 10px -4px rgba(15,27,43,.25);line-height:1"></span>`));
      S.have.forEach(e => e.st = C.reg(e.querySelector('.stat')));
      S.src = CH5.map(([n, c]) => box(r, '', `width:380px;height:92px;border-radius:20px;background:${c};color:#fff;font-size:34px;font-weight:800;display:flex;align-items:center;padding:0 26px;opacity:.95`, `${n}.js`));
      S.fly = CH5.map(([n, c]) => box(r, '', `width:470px;height:92px;border-radius:20px;background:${c};color:#fff;font-size:34px;font-weight:800;display:flex;align-items:center;padding:0 26px;box-shadow:0 20px 40px -10px rgba(15,27,43,.4)`, `${n}.js`)); S.fly.forEach(e => { e.dataset.qa = 'overlay'; });
      S.r304 = CH5.map(() => box(r, 'tag', `font-size:30px;background:#e9eef4;color:${COL.ink2}`, '304 · not modified'));
      S.c = cap(r, 'Only what changed travels.', { y: 50, size: 92, accent: [1, 2] });
    },
    run(t, S) {
      const a = S.a, d = drift(17, t, 2);
      hold(t, S.c, a + 0.1, null);
      put(S.br, { o: on(sp(t, S.s + 0.2)), x: BX + d.dx, y: BY + d.dy });
      put(S.sv0, { o: on(sp(t, S.s + 0.3)), x: SX + d.dx, y: SY + d.dy });
      CH5.forEach(([n, c, chg], i) => {
        const y = BY + 100 + i * ROW + d.dy, sy = SY + 90 + i * ROW + d.dy;
        put(S.src[i], { o: on(sp(t, S.s + 0.35 + i * 0.05)), x: SX + 30 + d.dx, y: sy });
        if (!chg) {
          put(S.have[i], { o: on(sp(t, S.s + 0.3 + i * 0.05)), x: BX + 45 + d.dx, y });
          const q = spHit(t, a + 0.5 + i * 0.25, 'snappy');
          put(S.have[i].st, { html: q > 0.5 ? FX.ic('check_circle', 26, COL.yours) + 'cached' : '' });
          put(S.r304[i], { o: on(q) * (t < a + 3.4 ? 1 : 0), x: CX - 150 + d.dx, y: y + 20 - 10 * (1 - q) });
          put(S.fly[i], { o: 0 });
        } else {
          const u = C.ease.inOut(clamp((t - (a + 1.4 + (i - 3) * 0.4)) / 0.9));
          put(S.fly[i], { o: u > 0 ? 1 : 0, x: lerp(SX + 30, BX + 45, u) + d.dx, y: lerp(sy, y, u) - 110 * Math.sin(Math.PI * u), s: 1 + 0.06 * Math.sin(Math.PI * u) });
          put(S.have[i], { o: u >= 1 ? 1 : 0, x: BX + 45 + d.dx, y });
          put(S.have[i].st, { html: u >= 1 ? FX.ic('download', 26, COL.wm) + 'downloaded' : '' });
          put(S.r304[i], { o: 0 });
        }
      });
    },
  };
})();
