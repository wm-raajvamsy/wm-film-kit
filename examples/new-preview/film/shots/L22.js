// L22 · a segmented mode switch over a live page map. Each sentence moves the switch:
// ALL PAGES (default, ON, one build of every page) → PAGE BY PAGE (only the pages you work on light up) →
// PINNED + PAGE BY PAGE (a pinned set always built, the rest on demand) → CLASSIC (the old single-bundle builder).
// The wm_rn_config.json line for the selected mode types in underneath.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const MODES = [
    { n: 'All pages', tag: 'ON BY DEFAULT', code: '<span style="color:#8a9bb2">no setting needed</span>' },
    { n: 'Page by page', code: '<span style="color:#097FD5">"preview"</span>: { <span style="color:#097FD5">"allPages"</span>: <span style="color:#c23a44">false</span> }' },
    { n: 'Pinned + page by page', code: '<span style="color:#097FD5">"preview"</span>: { <span style="color:#097FD5">"allPages"</span>: <span style="color:#c23a44">false</span>, <span style="color:#097FD5">"pages"</span>: [<span style="color:#0e8a5f">"Main"</span>] }' },
    { n: 'Classic builder', code: '<span style="color:#097FD5">"profile"</span>: <span style="color:#0e8a5f">"legacy-web-preview"</span>' },
  ];
  const SEGW = 400, SEGX = CX - (SEGW * 4) / 2, SEGY = 190;
  const GC = 16, GR = 4, CS = 54, CG = 14, GX = CX - (GC * (CS + CG) - CG) / 2, GY = 420;
  const WORK = new Set([0, 1, 21, 38]), PIN = new Set([5, 50]);
  L[22] = {
    build(r, S) {
      S.track = box(r, '', `width:${SEGW * 4}px;height:96px;border-radius:48px;background:#e2ebf5`);
      S.pill = box(r, '', `width:${SEGW - 12}px;height:84px;border-radius:42px;background:#fff;box-shadow:0 10px 30px -10px rgba(15,27,43,.35)`); S.pill.dataset.qa = 'decor';
      S.labs = MODES.map(m => box(r, '', `width:${SEGW}px;height:96px;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800;color:${COL.ink2}`, m.n));
      S.def = box(r, 'tag', `font-size:26px;background:${COL.yours};color:#fff`, 'ON BY DEFAULT');
      S.cells = Array.from({ length: GC * GR }, () => box(r, '', `width:${CS}px;height:${CS}px;border-radius:14px`));
      S.pins = [...PIN].map(() => box(r, '', `width:46px;height:46px;border-radius:50%;background:#fff;box-shadow:0 6px 14px -4px rgba(15,27,43,.35);display:flex;align-items:center;justify-content:center;z-index:20`, FX.ic('push_pin', 30, COL.pkg)));
      S.classic = box(r, '', `width:${GC * (CS + CG) - CG}px;height:${GR * (CS + CG) - CG}px;border-radius:30px;background:linear-gradient(160deg,#9aa9bd,#6f7f95);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px`,
        `<span style="font-size:44px;font-weight:800">classic builder</span><span style="font-size:30px;opacity:.9">one bundle, the way it used to work</span>`);
      S.code = MODES.map(m => box(r, 'card2', `height:110px;padding:0 44px;display:flex;align-items:center;gap:30px;white-space:nowrap`,
        `<span class="mono" style="font-size:28px;color:${COL.ink2}">wm_rn_config.json</span><span class="mono" style="font-size:32px">${m.code}</span>`));
      S.cap = box(r, '', `font-size:34px;font-weight:700;color:${COL.ink2};width:${W}px;text-align:center`);
      S.c = cap(r, 'On by default. Your choice.', { y: 40, size: 92, accent: [3, 4] });
    },
    run(t, S) {
      const a = S.a, bs = [a + 0.2].concat(S.beats.length >= 3 ? S.beats : [a + 4.1, a + 6.5, a + 11.1]), d = drift(22, t, 2);
      hold(t, S.c, a + 0.1, null);
      let mode = 0; bs.forEach((b, i) => { if (t >= b) mode = i; });
      const tk = spHit(t, S.s + 0.2, 'heavy');
      put(S.track, { o: on(tk), x: SEGX + d.dx, y: SEGY + d.dy });
      const px = C.trk(t, bs.map((b, i) => [b, SEGX + 6 + i * SEGW, 'default']));
      put(S.pill, { o: on(tk), x: px + d.dx, y: SEGY + 6 + d.dy });
      S.labs.forEach((e, i) => put(e, { o: on(tk), x: SEGX + i * SEGW + d.dx, y: SEGY + d.dy, css: { color: i === mode ? COL.ink : COL.ink2 } }));
      put(S.def, { o: on(spHit(t, a + 0.8, 'snappy')), x: SEGX + 60 + d.dx, y: SEGY - 52 + d.dy, r: -4 });
      // page map for the current mode
      const mk = spHit(t, bs[mode] + 0.15, 'snappy');
      for (let i = 0; i < GC * GR; i++) {
        const c = i % GC, rr = Math.floor(i / GC), x = GX + c * (CS + CG) + d.dx, y = GY + rr * (CS + CG) + d.dy;
        const show = spHit(t, a + 0.3 + (c + rr) * 0.015, 'snappy');
        let bg = COL.wm, bd = 'none', s = 1;
        if (mode === 1) { bg = WORK.has(i) ? COL.yours : 'transparent'; bd = WORK.has(i) ? 'none' : '2px dashed rgba(23,148,239,.4)'; s = WORK.has(i) ? 1 + 0.06 * Math.sin(t * 4 + i) : 1; }
        if (mode === 2) { bg = PIN.has(i) ? COL.pkg : WORK.has(i) ? COL.yours : 'transparent'; bd = PIN.has(i) || WORK.has(i) ? 'none' : '2px dashed rgba(23,148,239,.4)'; }
        put(S.cells[i], { o: on(show) * (mode === 3 ? 0 : 1), x, y, s: lerp(0.4, s, show) * (mode > 0 ? lerp(0.85, 1, mk) : 1), css: { background: bg, border: bd } });
      }
      [...PIN].forEach((i, k) => { const c = i % GC, rr = Math.floor(i / GC); put(S.pins[k], { o: mode === 2 ? on(mk) : 0, x: GX + c * (CS + CG) + CS - 22 + d.dx, y: GY + rr * (CS + CG) - 24 + d.dy, s: lerp(1.6, 1, mk) }); });
      put(S.classic, { o: mode === 3 ? on(mk) : 0, x: GX + d.dx, y: GY + d.dy, s: lerp(0.9, 1, mk) });
      const caps = ['every page, one build', 'home, login and the pages you work on are built', 'a pinned set always built — the rest on demand', 'switch back to the classic builder anytime'];
      put(S.cap, { o: on(mk), y: GY + GR * (CS + CG) + 20 + d.dy, text: caps[mode] });
      S.code.forEach((e, i) => { const k = i === mode ? spHit(t, bs[i] + 0.35, 'snappy') : 0; if (!S.cw) S.cw = []; S.cw[i] = S.cw[i] || e.offsetWidth || 900;
        put(e, { o: on(k), x: CX - S.cw[i] / 2 + d.dx, y: 820 + d.dy + lerp(40, 0, k) }); });
    },
  };
})();
