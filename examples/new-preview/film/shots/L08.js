// L08 · the app's dependency list is checked against the shared install: every line found → "npm install · skipped".
// Then the developer adds one package of their own (amber): only that is missing, so npm runs just for it.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const DEPS = ['react', 'react-native', 'expo', '@react-navigation/native', 'WaveMaker runtime', 'WaveMaker widgets'];
  const LX = 170, LY = 230, RX = 1150, RY = 230, ROW = 78;
  L[8] = {
    build(r, S) {
      S.list = box(r, 'card2', `width:700px;height:${150 + DEPS.length * ROW + ROW}px;padding:34px 40px`,
        `<div class="mono" style="font-size:30px;color:${COL.ink2}">package.json · dependencies</div>`);
      S.rows = DEPS.map(n => box(r, 'mono', `font-size:34px;color:${COL.ink};width:620px;display:flex;align-items:center;gap:18px`,
        `<span class="ck" style="width:44px;height:44px;border-radius:12px;border:3px solid #c9d6e4;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:28px"></span>${n}`));
      S.rows.forEach(e => e.ck = C.reg(e.querySelector('.ck')));
      S.add = box(r, 'mono', `font-size:34px;color:${COL.pkg};width:620px;display:flex;align-items:center;gap:18px;font-weight:700`,
        `<span style="width:44px;height:44px;border-radius:12px;border:3px dashed ${COL.pkg};display:inline-flex"></span>+ your-package`);
      S.shelf = box(r, '', `width:600px;height:${150 + DEPS.length * ROW}px;border-radius:36px;padding:34px 40px;color:#fff;background:linear-gradient(160deg,${COL.wmLight},${COL.wmDeep});box-shadow:0 40px 80px -30px rgba(9,127,213,.55)`,
        `<div style="display:flex;align-items:center;gap:16px;font-size:36px;font-weight:800"><img src="${FX.MARK}" style="width:56px;height:56px;filter:brightness(0) invert(1)">shared install</div>`);
      S.slots = DEPS.map(() => box(r, '', 'width:520px;height:56px;border-radius:14px;background:rgba(255,255,255,.22)'));
      S.sv = fullSvg(r);
      S.beams = DEPS.map(() => svg('path', { fill: 'none', stroke: COL.yours, 'stroke-width': 5, 'stroke-linecap': 'round' }, S.sv));
      S.stamp = box(r, '', `font-size:64px;font-weight:900;letter-spacing:.04em;color:${COL.yours};border:8px solid ${COL.yours};border-radius:22px;padding:14px 34px;background:rgba(255,255,255,.92);white-space:nowrap`, 'npm install · SKIPPED'); S.stamp.dataset.qa = 'overlay';
      S.npmBox = box(r, '', `width:600px;height:150px;border-radius:30px;background:#fff;border:4px solid ${COL.pkg};padding:24px 30px;box-shadow:0 30px 60px -30px rgba(240,160,32,.6)`,
        `<div class="mono" style="font-size:32px;color:${COL.ink};font-weight:700">npm install your-package</div><div data-qa="decor" style="margin-top:20px;height:22px;border-radius:11px;background:#fbe7c4;overflow:hidden"><div class="pr" style="height:100%;width:0;background:${COL.pkg};border-radius:11px"></div></div>`);
      S.pr = C.reg(S.npmBox.querySelector('.pr'));
      S.pkg = box(r, '', `width:300px;height:64px;border-radius:16px;background:${COL.pkg};color:#fff;font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center`, 'your-package');
      S.c1 = cap(r, 'Already there? Skip it.', { y: 60, size: 92, accent: [2, 3] });
      S.c2 = cap(r, 'Install only what’s missing.', { y: 60, size: 92, accent: [2, 3, 4] });
    },
    run(t, S) {
      const a = S.a, b = S.beats[0] ?? a + 5.1, d = drift(8, t, 3);
      hold(t, S.c1, a + 0.3, b - 0.3); hold(t, S.c2, b + 0.2, null);
      const li = spHit(t, S.s + 0.2, 'heavy'), sh = spHit(t, S.s + 0.45, 'heavy');
      put(S.list, { o: on(li), x: LX + d.dx, y: LY + d.dy + lerp(60, 0, li) });
      put(S.shelf, { o: on(sh), x: RX + d.dx, y: RY + d.dy + lerp(60, 0, sh) });
      DEPS.forEach((_, i) => {
        const ry = LY + 110 + i * ROW + d.dy, sy = RY + 120 + i * ROW + d.dy;
        put(S.rows[i], { o: on(li), x: LX + 40 + d.dx, y: ry });
        put(S.slots[i], { o: on(sh), x: RX + 40 + d.dx, y: sy });
        const m = a + 0.6 + i * 0.42, hit = spHit(t, m + 0.25, 'snappy');
        const bm = seg(t, m, m + 0.3) * (1 - seg(t, m + 0.55, m + 0.8));
        const x0 = LX + 660 + d.dx, x1 = RX + 40 + d.dx;
        S.beams[i].setAttribute('d', `M${x0},${ry + 22} C${x0 + 120},${ry + 22} ${x1 - 120},${sy + 28} ${x0 + (x1 - x0) * bm},${lerp(ry + 22, sy + 28, bm)}`);
        put(S.beams[i], { o: bm > 0.02 ? 1 : 0 });
        put(S.rows[i].ck, { s: 1 + 0.2 * (hit - sp(t, m + 0.45)), css: { background: hit > 0.5 ? COL.yours : 'transparent', borderColor: hit > 0.5 ? COL.yours : '#c9d6e4' }, html: hit > 0.5 ? FX.ic('check', 34, '#fff') : '' });
        put(S.slots[i], { css: { background: hit > 0.5 && t < m + 0.9 ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.22)' } });
      });
      const stp = spHit(t, a + 3.4, 'heavy'), stOut = sp(t, b - 0.25, 'default');
      put(S.stamp, { o: on(stp) * (stOut > 0.98 ? 0 : 1), x: CX - 400 + d.dx, y: 470 + d.dy + 700 * stOut, s: lerp(2.2, 1, stp), r: -8 });
      const ad = spHit(t, b + 0.1, 'snappy');
      put(S.add, { o: on(ad), x: LX + 40 + d.dx + lerp(-80, 0, ad), y: LY + 110 + DEPS.length * ROW + d.dy });
      const rn = spHit(t, b + 0.7, 'heavy'), prog = seg(t, b + 1.0, b + 2.1), rnOut = sp(t, b + 2.3, 'default');
      put(S.npmBox, { o: on(rn) * (rnOut > 0.98 ? 0 : 1), x: RX + d.dx, y: RY + 150 + DEPS.length * ROW + 30 + d.dy + lerp(60, 0, rn), sy: Math.max(.001, 1 - rnOut) });
      put(S.pr, { css: { width: (prog * 100).toFixed(1) + '%' } });
      const pk = spHit(t, b + 2.35, 'heavy');
      put(S.pkg, { o: on(pk), x: RX + 150 + d.dx, y: RY + 150 + DEPS.length * ROW + 50 + d.dy + lerp(-120, 0, pk) });
    },
  };
})();
