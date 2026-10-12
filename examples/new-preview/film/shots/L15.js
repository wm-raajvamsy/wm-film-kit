// L15 · the open preview builds (a ring fills on the phone), then the in-app "Preview ready" message drops in.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold, phone } = FX;
  const FX0 = 1180, FY0 = 120, SC = 1.1;
  L[15] = {
    build(r, S) {
      S.ph = phone(r, SC);
      S.ov = box(r, '', `width:${420 * SC}px;height:${(820 - 206) * SC}px;background:rgba(255,255,255,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;color:${COL.ink2};font-size:34px;font-weight:700`,
        `<svg width="140" height="140" viewBox="0 0 46 46"><circle cx="23" cy="23" r="18" stroke="#e3ecf6" stroke-width="5" fill="none"/><circle class="arc" cx="23" cy="23" r="18" stroke="${COL.wm}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="113.1" stroke-dashoffset="113.1" transform="rotate(-90 23 23)"/></svg><span>Building preview…</span>`);
      S.arc = S.ov.querySelector('.arc'); S.ov.dataset.qa = 'overlay';
      S.ping = box(r, '', `width:200px;height:200px;border-radius:50%;border:6px solid ${COL.yours}`); S.ping.dataset.qa = 'overlay';
      S.c1 = cap(r, 'It tells you', { x: 150, y: 360, size: 120 });
      S.c2 = cap(r, 'when it’s ready.', { x: 150, y: 510, size: 120, accent: [2] });
    },
    run(t, S) {
      const a = S.a, d = drift(15, t, 3), ready = a + 1.25;
      hold(t, S.c1, a + 0.1, null); hold(t, S.c2, a + 0.45, null);
      put(S.ph, { o: 1, x: FX0 + d.dx, y: FY0 + d.dy });
      const prog = C.ease.inOut(seg(t, S.s, ready));
      S.arc.setAttribute('stroke-dashoffset', (113.1 * (1 - prog)).toFixed(1));
      put(S.ov, { o: t < ready + 0.15 ? 1 : 0, x: FX0 + d.dx, y: FY0 + 106 * SC + d.dy, clip: t > ready ? `inset(0 0 ${(100 * sp(t, ready, 'snappy')).toFixed(1)}% 0)` : 'none' });
      const k = spHit(t, ready + 0.1, 'heavy');
      put(S.ph.toast, { o: on(k), y: lerp(-120, 0, k), s: 1 + 0.05 * Math.exp(-(t - ready) * 3) * (k > 0 ? 1 : 0) });
      const rp = clamp((t - ready - 0.1) / 0.9);
      put(S.ping, { o: t > ready + 0.1 && rp < 1 ? 1 : 0, x: FX0 + 60 + d.dx, y: FY0 - 50 + d.dy, s: 0.3 + 1.6 * rp });
    },
  };
})();
