// L20 · in the open preview, tap the Settings tab: the page is a light stub, so "Building this page…" spins for a
// moment, then the real page appears — built when you got there.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, cap, hold, phone, cursor } = FX;
  const FX0 = 1180, FY0 = 120, SC = 1.1;
  L[20] = {
    build(r, S) {
      S.ph = phone(r, SC);
      S.cur = cursor(r);
      S.tap = box(r, '', `width:120px;height:120px;border-radius:50%;border:5px solid ${COL.wm}`); S.tap.dataset.qa = 'overlay';
      S.done = box(r, 'tag', `font-size:32px;background:${COL.yours};color:#fff`, 'built on demand ' + FX.ic('check', 32, '#fff'));
      S.c1 = cap(r, 'Built when', { x: 150, y: 360, size: 128 });
      S.c2 = cap(r, 'you get there.', { x: 150, y: 520, size: 128, accent: [2] });
    },
    run(t, S) {
      const a = S.a, d = drift(20, t, 3), tapT = a + 0.6, readyT = tapT + 1.2;
      hold(t, S.c1, a + 0.05, null); hold(t, S.c2, a + 0.4, null);
      put(S.ph, { o: 1, x: FX0 + d.dx, y: FY0 + d.dy });
      const tabX = FX0 + 420 * SC * 0.875 + d.dx, tabY = FY0 + 820 * SC - 55 * SC + d.dy;      // "Settings" tab centre
      const c = C.trkObj(t, [[S.s, { x: FX0 + 200, y: FY0 + 600 }], [tapT - 0.35, { x: tabX - 8, y: tabY - 8 }]]);
      const press = spHit(t, tapT, 'snappy') - sp(t, tapT + 0.2);
      put(S.cur, { o: t < readyT ? 1 : 0, x: c.x, y: c.y, s: 1 - 0.18 * clamp(press) });
      const rp = clamp((t - tapT) / 0.6);
      put(S.tap, { o: t > tapT && rp < 1 ? 1 : 0, x: tabX - 60, y: tabY - 60, s: 0.3 + 1.2 * rp });
      const building = t > tapT + 0.05 && t < readyT;
      put(S.ph.stub, { css: { display: building ? 'flex' : 'none' } });
      put(S.ph.sp, { r: t * 360 });
      put(S.ph.tt, { text: t > tapT ? 'Settings' : 'Main' });
      put(S.ph.btn, { text: t > tapT ? 'Save settings' : 'Book now', css: { background: t > readyT ? COL.yours : COL.wm } });
      const dk = spHit(t, readyT + 0.1, 'snappy');
      put(S.done, { o: on(dk), x: 150 + d.dx, y: 720 + d.dy + lerp(30, 0, dk) });
    },
  };
})();
