// L18 · callback to the L03 tank, now guarded. Builds from different projects sit inside the tank below the
// memory-budget line (each one wears a "heap cap" ceiling); a fourth waits at the admission gate. A stuck build
// spins red — the watchdog flags it and lifts it out; the freed room lets the gate open and project D builds.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const TX = 700, TY = 250, TW = 760, TH = 640, BUD = 0.86;
  const B = [ // inside the tank, bottom-aligned columns
    { n: 'project A', c: COL.wm, h: 0.42, x: 30 }, { n: 'project B', c: COL.yours, h: 0.5, x: 210 }, { n: 'stuck', c: COL.warn, h: 0.62, x: 390, stuck: 1 }, { n: 'project D', c: COL.pkg, h: 0.46, x: 390, wait: 1 }, { n: 'project C', c: '#0e8a5f', h: 0.36, x: 570 },
  ];
  L[18] = {
    build(r, S) {
      S.tank = box(r, '', `width:${TW}px;height:${TH}px;border-radius:44px;border:4px solid #c3d3e5;background:rgba(255,255,255,.55)`);
      S.bud = box(r, '', `width:${TW + 60}px;height:6px;border-radius:3px;background:repeating-linear-gradient(90deg,${COL.warn} 0 24px,transparent 24px 38px)`);
      S.budL = box(r, 'tag', `font-size:28px;background:${COL.warn};color:#fff`, 'memory budget');
      S.cols = B.map(b => box(r, '', `width:160px;border-radius:20px 20px 12px 12px;background:${b.c};color:#fff;font-size:26px;font-weight:800;display:flex;align-items:flex-end;justify-content:center;padding-bottom:16px;text-align:center`, b.n));
      S.caps = B.map(() => box(r, '', `width:176px;height:8px;border-radius:4px;background:${COL.ink}`)); S.caps.forEach(e => { e.dataset.qa = 'decor'; });
      S.spin = box(r, '', `width:64px;height:64px`, `<svg viewBox="0 0 46 46" width="64" height="64"><circle cx="23" cy="23" r="17" stroke="rgba(255,255,255,.35)" stroke-width="6" fill="none"/><path d="M23 6a17 17 0 0 1 17 17" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`);
      S.gate = box(r, '', `width:26px;height:260px;border-radius:13px;background:${COL.ink}`);
      S.gateL = box(r, 'card2', 'width:340px;height:110px;padding:18px 26px', `<div style="font-size:32px;font-weight:800">admission gate</div><div style="font-size:24px;color:${COL.ink2}">waits for headroom</div>`);
      S.capL = box(r, 'card2', 'width:340px;height:110px;padding:18px 26px', `<div style="font-size:32px;font-weight:800">heap cap</div><div style="font-size:24px;color:${COL.ink2}">each build has a ceiling</div>`);
      S.dog = box(r, 'card2', 'width:340px;height:110px;padding:18px 26px', `<div style="font-size:32px;font-weight:800">${FX.ic("visibility", 34, COL.wm)} watchdog</div><div style="font-size:24px;color:${COL.ink2}">stops stuck builds</div>`);
      S.c1 = cap(r, 'Every build, inside its budget.', { y: 50, size: 86, accent: [3, 4] });
      S.c2 = cap(r, 'Stuck builds, cleared.', { y: 50, size: 86, accent: [1] });
    },
    run(t, S) {
      const a = S.a, b = S.beats[0] ?? a + 2.9, d = drift(18, t, 2);
      hold(t, S.c1, a + 0.1, b + 0.9); hold(t, S.c2, b + 1.4, null);
      const tk = spHit(t, S.s + 0.2, 'heavy');
      put(S.tank, { o: on(tk), x: TX + d.dx, y: TY + d.dy });
      const by = TY + TH * (1 - BUD) + d.dy;
      put(S.bud, { o: on(sp(t, a + 0.3)), x: TX - 30 + d.dx, y: by });
      put(S.budL, { o: on(sp(t, a + 0.5)), x: TX + TW - 230 + d.dx, y: by - 62 });
      const pull = sp(t, b + 0.5, 'heavy'), gateOpen = sp(t, b + 1.3, 'default'), enter = spHit(t, b + 1.6, 'heavy');
      B.forEach((bb, i) => {
        const hgt = bb.h * TH, grow = spHit(t, a + 0.4 + i * 0.2, 'heavy');
        let x = TX + bb.x + d.dx, y = TY + TH - 16 - hgt * grow + d.dy, o = on(grow), r = 0;
        if (bb.stuck) { y -= 900 * pull; r = 14 * pull; o *= pull > 0.98 ? 0 : 1; }
        if (bb.wait) { x = lerp(TX - 420, TX + bb.x, enter) + d.dx; y = TY + TH - 16 - hgt + d.dy; o = on(sp(t, a + 0.6)); }
        put(S.cols[i], { o, x, y, r, css: { height: (bb.wait ? hgt : hgt * grow).toFixed(1) + 'px', boxShadow: bb.stuck && t > b - 0.2 ? `0 0 0 ${(4 + 3 * Math.sin(t * 10)).toFixed(1)}px rgba(239,79,90,.45)` : 'none' } });
        const capY = TY + TH - 16 - Math.min(BUD - 0.12, bb.h + 0.06) * TH + d.dy;
        put(S.caps[i], { o: on(sp(t, a + 1.4 + i * 0.1)) * (bb.stuck ? (pull > 0.1 ? 0 : 1) : 1) * (bb.wait ? on(enter - 0.95) : 1), x: x - 8, y: bb.wait ? capY : capY - (bb.stuck ? 900 * pull : 0) });
      });
      put(S.spin, { o: on(sp(t, a + 1.0)) * (pull > 0.98 ? 0 : 1), x: TX + B[2].x + 48 + d.dx, y: TY + TH - 16 - B[2].h * TH + 60 + d.dy - 900 * pull, r: t * 400 });
      put(S.gate, { o: on(tk), x: TX - 40 + d.dx, y: TY + TH - 270 + d.dy - 280 * gateOpen });
      put(S.gateL, { o: on(sp(t, a + 0.8)), x: 150 + d.dx, y: TY + 40 + d.dy });
      put(S.capL, { o: on(sp(t, a + 1.6)), x: TX + TW + 50 + d.dx, y: TY + 160 + d.dy });
      const dg = spHit(t, b - 0.1, 'snappy');
      put(S.dog, { o: on(dg), x: TX + TW + 50 + d.dx, y: TY + 320 + d.dy, s: 1 + 0.05 * Math.max(0, Math.sin((t - b) * 8)) * (t < b + 1 ? 1 : 0) });
    },
  };
})();
