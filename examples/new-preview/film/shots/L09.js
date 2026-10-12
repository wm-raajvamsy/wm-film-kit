// L09 · five layers, read as heartbeat tracks over a run of edits: a playhead sweeps eight edits; each layer
// pulses only when it actually changes — vendor stays flat, extras once (a package added), user rarely,
// modified + boot on every edit. The layer order matches L10's tower (vendor at the bottom).
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const LAY = [ // top → bottom on screen
    { n: 'boot', d: 'wiring', c: COL.ink, ev: [0, 1, 2, 3, 4, 5, 6, 7], f: 'every edit' },
    { n: 'modified', d: 'this edit', c: COL.yours, ev: [0, 1, 2, 3, 4, 5, 6, 7], f: 'every edit' },
    { n: 'user', d: 'your pages', c: '#0e8a5f', ev: [5], f: 'now and then' },
    { n: 'extras', d: 'your packages', c: COL.pkg, ev: [3], f: 'when you add one' },
    { n: 'vendor', d: 'WaveMaker built-ins', c: COL.wm, ev: [], f: 'on a WaveMaker update' },
  ];
  const X0 = 560, X1 = 1380, Y0 = 400, ROW = 118, N = 8;
  const ex = i => X0 + (i + 0.5) * (X1 - X0) / N;
  L[9] = {
    build(r, S) {
      S.labels = LAY.map(l => box(r, '', `width:330px;height:92px;border-radius:20px;background:${l.c};color:#fff;padding:0 26px;display:flex;flex-direction:column;justify-content:center`,
        `<b style="font-size:38px;font-weight:800">${l.n}</b><span style="font-size:24px;opacity:.88">${l.d}</span>`));
      S.freq = LAY.map(l => box(r, '', `font-size:30px;font-weight:700;color:${l.ev.length ? COL.ink : COL.ink2};white-space:nowrap`, l.f));
      S.sv = fullSvg(r);
      S.tracks = LAY.map(l => svg('path', { fill: 'none', stroke: l.c, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, S.sv));
      S.dots = LAY.map(l => l.ev.map(() => svg('circle', { r: 14, fill: l.c }, S.sv)));
      S.edits = Array.from({ length: N }, (_, i) => box(r, '', `width:62px;height:62px;border-radius:50%;background:#fff;border:3px solid ${COL.yours};color:${COL.yours};font-size:26px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 20px -10px rgba(15,27,43,.3)`, FX.ic('edit', 32, COL.yours)));
      S.eLab = box(r, '', `font-size:28px;font-weight:700;color:${COL.ink2};white-space:nowrap`, 'your edits →');
      S.head = box(r, '', `width:4px;height:${LAY.length * ROW + 40}px;border-radius:2px;background:${COL.yours}`);
      S.c = cap(r, 'Cut by how often it changes.', { y: 40, size: 88, accent: [3, 4, 5] });
    },
    run(t, S) {
      const a = S.a, d = drift(9, t, 2);
      hold(t, S.c, a + 0.05, null);
      const ph = C.ease.inOut(seg(t, a + 0.5, a + 3.6));          // playhead progress across the eight edits
      const hx = lerp(X0, X1, ph);
      LAY.forEach((l, k) => {
        const y = Y0 + k * ROW, ki = spHit(t, S.s + 0.15 + k * 0.08, 'snappy');
        put(S.labels[k], { o: on(ki), x: 170 + d.dx + lerp(-80, 0, ki), y: y - 46 + d.dy });
        put(S.freq[k], { o: on(seg(t, a + 3.4 + k * 0.05, a + 3.5 + k * 0.05)), x: X1 + 40 + d.dx, y: y - 20 + d.dy });
        let p = `M${X0},${y + d.dy}`;
        for (let x = X0; x <= hx; x += 8) {
          let yy = 0;
          for (const e of l.ev) { const dx = x - ex(e); yy += -46 * Math.exp(-(dx * dx) / 220); }
          p += ` L${x},${(y + d.dy + yy).toFixed(1)}`;
        }
        S.tracks[k].setAttribute('d', p); put(S.tracks[k], { o: ph > 0.005 ? 1 : 0 });
        l.ev.forEach((e, j) => {
          const hit = hx >= ex(e) ? spHit(t, a + 0.5 + 3.1 * (e + 0.5) / N, 'snappy') : 0;
          S.dots[k][j].setAttribute('cx', ex(e)); S.dots[k][j].setAttribute('cy', y + d.dy - 46);
          put(S.dots[k][j], { o: on(hit), css: { transform: `scale(${(hit * (1 + 0.15 * Math.sin(t * 6 + e))).toFixed(3)})`, transformOrigin: `${ex(e)}px ${y + d.dy - 46}px`, transformBox: 'view-box' } });
        });
      });
      S.edits.forEach((e, i) => {
        const k = spHit(t, a + 0.5 + 3.1 * (i + 0.5) / N - 0.1, 'snappy');
        put(e, { o: on(k), x: ex(i) - 31 + d.dx, y: Y0 - 140 + d.dy + lerp(-30, 0, k), s: lerp(.4, 1, k) });
      });
      put(S.eLab, { o: on(sp(t, a + 0.3)), x: X0 - 210 + d.dx, y: Y0 - 138 + d.dy });
      put(S.head, { o: ph > 0.005 && ph < 0.995 ? 1 : 0, x: hx - 2, y: Y0 - 70 + d.dy });
    },
  };
})();
