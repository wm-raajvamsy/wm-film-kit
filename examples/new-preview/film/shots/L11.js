// L11 · three movements. (1) Library code runs through the transform machine ONCE into a shared cache; a second
// project takes its copy straight from the cache. (2) Two stopwatches race on the same project: cold 97 s vs warm
// 12.7 s. (3) Peak memory as stacks of 100 MiB tiles: 2,244 MiB vs 1,258 MiB — almost half.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold, fmt } = FX;
  const libTile = (p) => box(p, '', `width:64px;height:64px;border-radius:16px;background:${COL.wm};box-shadow:0 10px 20px -10px rgba(9,127,213,.6)`);
  L[11] = {
    build(r, S) {
      // movement 1
      S.g1 = C.reg(C.el('div', { class: 'layer' }, r));
      S.p1 = box(S.g1, 'card2', 'width:300px;height:150px;padding:28px 30px', `<div style="font-size:36px;font-weight:800">Project 1</div><div style="font-size:26px;color:${COL.ink2};margin-top:6px">first build</div>`);
      S.p2 = box(S.g1, 'card2', 'width:300px;height:150px;padding:28px 30px', `<div style="font-size:36px;font-weight:800">Project 2</div><div style="font-size:26px;color:${COL.yours};margin-top:6px;font-weight:700">reuses the cache</div>`);
      S.mach = box(S.g1, '', `width:300px;height:300px;border-radius:44px;background:${COL.ink};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;box-shadow:0 30px 60px -30px rgba(15,27,43,.6)`,
        `<svg class="gear" width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#45AAF4" stroke-width="1.8"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg><span style="font-size:34px;font-weight:800">transform</span>`);
      S.gear = C.reg(S.mach.querySelector('.gear'));
      S.cache = box(S.g1, '', `width:380px;height:300px;border-radius:40px;padding:30px 34px;color:#fff;background:linear-gradient(150deg,${COL.wmLight},${COL.wmDeep});box-shadow:0 40px 80px -30px rgba(9,127,213,.6)`,
        `<div style="font-size:36px;font-weight:800">shared cache</div><div style="font-size:26px;opacity:.9">library code, transformed</div>`);
      S.tiles = Array.from({ length: 6 }, () => libTile(S.g1));
      S.reuse = Array.from({ length: 3 }, () => libTile(S.g1));
      S.c1 = cap(S.g1, 'Transformed once. Shared.', { y: 760, size: 92, accent: [2] });
      // movement 2
      S.g2 = C.reg(C.el('div', { class: 'layer' }, r));
      S.w = [['cold build', COL.old, 97], ['warm, shared cache', COL.wm, 12.7]].map(([lab, c, v]) => ({
        dial: box(S.g2, '', `width:420px;height:420px;border-radius:50%;border:14px solid ${c};background:#fff;box-shadow:0 30px 60px -30px rgba(15,27,43,.35)`),
        hand: box(S.g2, '', `width:12px;height:170px;border-radius:6px;background:${c};transform-origin:50% 100%`),
        num: box(S.g2, 'big', `font-size:150px;color:${c};width:600px;text-align:center`),
        lab: box(S.g2, '', `font-size:38px;font-weight:800;color:${COL.ink2};width:600px;text-align:center`, lab), v, c }));
      S.same = box(S.g2, 'tag', `font-size:30px;background:rgba(15,27,43,.08);color:${COL.ink2}`, 'same project · measured');
      // movement 3
      S.g3 = C.reg(C.el('div', { class: 'layer' }, r));
      S.cold = Array.from({ length: 22 }, () => box(S.g3, '', `width:150px;height:30px;border-radius:8px;background:${COL.old}`));
      S.warm = Array.from({ length: 13 }, (_, i) => box(S.g3, '', `width:150px;height:30px;border-radius:8px;background:${COL.wm};${i === 12 ? 'width:90px' : ''}`));
      S.m1 = box(S.g3, '', `font-size:40px;font-weight:800;color:${COL.ink2};white-space:nowrap`, '2,244 MiB');
      S.m2 = box(S.g3, '', `font-size:40px;font-weight:800;color:${COL.wmDeep};white-space:nowrap`, '1,258 MiB');
      S.l1 = box(S.g3, '', `font-size:30px;font-weight:700;color:${COL.ink2}`, 'cold · peak memory');
      S.l2 = box(S.g3, '', `font-size:30px;font-weight:700;color:${COL.wmDeep}`, 'warm · peak memory');
      S.c3 = cap(S.g3, 'Almost half', { x: 820, y: 330, size: 130, accent: [1] });
      S.c3b = cap(S.g3, 'the memory.', { x: 820, y: 480, size: 130 });
      S.unit = box(S.g3, '', `font-size:28px;color:${COL.ink2}`, 'each tile ≈ 100 MiB');
    },
    run(t, S) {
      const a = S.a, b1 = S.beats[0] ?? a + 3.4, b2 = S.beats[1] ?? a + 8.7, d = drift(11, t, 3);
      // group swaps: each movement slides up and out as the next rises in
      const o1 = sp(t, b1 - 0.25, 'default'), i2 = spHit(t, b1, 'heavy'), o2 = sp(t, b2 - 0.25, 'default'), i3 = spHit(t, b2, 'heavy');
      put(S.g1, { y: -H * o1, hide: o1 > 0.99 }); put(S.g2, { y: H * (1 - i2) - H * o2, hide: i2 < 0.001 || o2 > 0.99 }); put(S.g3, { y: H * (1 - i3), hide: i3 < 0.001 });
      // movement 1
      hold(t, S.c1, a + 0.4, null);
      const MX = CX - 150, MY = 300, CXX = 1380, CYY = 300;
      put(S.p1, { o: on(sp(t, S.s + 0.2)), x: 180 + d.dx, y: 260 + d.dy });
      put(S.p2, { o: on(sp(t, a + 2.0)), x: 180 + d.dx, y: 520 + d.dy + lerp(60, 0, sp(t, a + 2.0)) });
      put(S.mach, { o: on(sp(t, S.s + 0.3)), x: MX + d.dx, y: MY + d.dy });
      put(S.gear, { r: t * 140 * (t < a + 2.0 ? 1 : 0.2) });
      put(S.cache, { o: on(sp(t, S.s + 0.4)), x: CXX + d.dx, y: CYY + d.dy });
      S.tiles.forEach((e, i) => {
        const u = clamp((t - (a + 0.1 + i * 0.25)) / 1.3);
        const x = u < 0.5 ? lerp(330, MX + 118, u * 2) : lerp(MX + 118, CXX + 34 + (i % 3) * 110, (u - 0.5) * 2);
        const y = u < 0.5 ? lerp(310, MY + 118, u * 2) : lerp(MY + 118, CYY + 140 + Math.floor(i / 3) * 76, (u - 0.5) * 2);
        const inside = u > 0.42 && u < 0.58;
        put(e, { o: u > 0 && !inside ? 1 : 0, x: x + d.dx, y: y + d.dy, s: u >= 1 ? 0.9 : 1, css: { background: u > 0.5 ? COL.wmDeep : COL.wm } });
      });
      S.reuse.forEach((e, i) => {
        const u = C.ease.inOut(clamp((t - (a + 2.3 + i * 0.15)) / 0.8));
        put(e, { o: u > 0 ? 1 : 0, x: lerp(CXX + 34 + i * 110, 500 + i * 40, u) + d.dx, y: lerp(CYY + 140, 560, u) + d.dy + -120 * Math.sin(Math.PI * u), s: 0.8 });
      });
      // movement 2: both clocks start together; warm stops at 12.7, cold runs to 97
      const t0 = b1 + 0.6, span = 3.4, el = clamp((t - t0) / span) * 97;
      S.w.forEach((w, i) => {
        const x = i === 0 ? 300 : 1200, val = Math.min(w.v, el), done = el >= w.v;
        const ki = spHit(t, b1 + 0.1 + i * 0.12, 'heavy');
        put(w.dial, { o: on(ki), x: x + d.dx, y: 210 + d.dy, s: lerp(.6, 1, ki) * (done ? 1 + 0.03 * Math.sin(t * 5) : 1) });
        put(w.hand, { o: on(ki), x: x + 204 + d.dx, y: 210 + 40 + d.dy, r: (val / 60) * 360 * 4 });
        put(w.num, { o: on(ki), x: x - 90 + d.dx, y: 680 + d.dy, text: (w.v < 20 ? val.toFixed(1) : Math.round(val)) + ' s', s: done && i === 1 ? 1 + 0.06 * Math.exp(-(t - (t0 + span * 12.7 / 97)) * 4) : 1 });
        put(w.lab, { o: on(ki), x: x - 90 + d.dx, y: 860 + d.dy });
      });
      put(S.same, { o: on(sp(t, b1 + 0.8)), x: CX - 190, y: 110 });
      // movement 3: memory stacks
      hold(t, S.c3, b2 + 0.35, null); hold(t, S.c3b, b2 + 0.6, null);
      const SX1 = 260, SX2 = 500, BY = 950;
      S.cold.forEach((e, i) => { const k = spHit(t, b2 + 0.15 + i * 0.035, 'snappy'); put(e, { o: on(k), x: SX1 + d.dx, y: BY - (i + 1) * 34 + d.dy - lerp(200, 0, k) }); });
      S.warm.forEach((e, i) => { const k = spHit(t, b2 + 0.15 + i * 0.035, 'snappy'); put(e, { o: on(k), x: SX2 + d.dx, y: BY - (i + 1) * 34 + d.dy - lerp(200, 0, k) }); });
      put(S.m1, { o: on(sp(t, b2 + 1.0)), x: SX1 - 10 + d.dx, y: BY - 22 * 34 - 70 + d.dy });
      put(S.m2, { o: on(sp(t, b2 + 1.0)), x: SX2 - 10 + d.dx, y: BY - 13 * 34 - 70 + d.dy });
      put(S.l1, { o: on(sp(t, b2 + 0.6)), x: SX1 - 30 + d.dx, y: BY + 20 + d.dy, css: { width: '220px' } });
      put(S.l2, { o: on(sp(t, b2 + 0.6)), x: SX2 - 10 + d.dx, y: BY + 20 + d.dy, css: { width: '220px' } });
      put(S.unit, { o: on(sp(t, b2 + 1.2)), x: 826, y: 680 });
    },
  };
})();
