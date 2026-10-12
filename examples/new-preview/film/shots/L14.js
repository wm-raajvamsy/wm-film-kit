// L14 · Studio properties panel (left), build track (middle), phone preview (right). The cursor picks the green
// swatch; the build bar fills (~2 s); on "the patch lands" a small patch flies into the open phone in 0.3 s — the
// button turns green with no reload. Then the comparison: full restart 2.1 s, old preview ~23 s per edit.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold, cursor, phone, chip } = FX;
  const PX = 150, PY = 250, FX0 = 1340, FY0 = 190;
  L[14] = {
    build(r, S) {
      S.panel = box(r, 'st', 'width:520px;height:560px;border-radius:26px;background:var(--st-head);padding:34px 38px;border:1px solid #3a3a3a;box-shadow:0 40px 80px -30px rgba(0,0,0,.5)',
        `<div style="color:#fff;font-size:30px;margin-bottom:28px">wm-button: button1</div><div style="font-size:26px;margin-bottom:16px">Background</div>
         <div style="display:flex;gap:20px"><div style="width:100px;height:84px;border-radius:18px;background:#1794EF"></div><div class="sw" style="width:100px;height:84px;border-radius:18px;background:${COL.yours}"></div><div style="width:100px;height:84px;border-radius:18px;background:#f0a020"></div></div>
         <div style="font-size:26px;margin:40px 0 16px">Caption</div><div style="height:70px;border-radius:12px;background:#1f1f1f;color:#fff;font-size:28px;display:flex;align-items:center;padding:0 20px">Book now</div>`);
      S.sw = C.reg(S.panel.querySelector('.sw'));
      S.ph = phone(r, 1);
      S.track = box(r, '', 'width:520px;height:46px;border-radius:23px;background:#e2ebf5;overflow:hidden');
      S.track.dataset.qa = 'decor';
      S.fill = C.reg(C.el('div', { style: `height:100%;width:0;border-radius:23px;background:linear-gradient(90deg,${COL.wm},${COL.wmLight})` }, S.track));
      S.bl = box(r, '', `font-size:36px;font-weight:800;color:${COL.ink};white-space:nowrap`, 'build');
      S.bt = box(r, 'big', `font-size:64px;color:${COL.wmDeep};white-space:nowrap`);
      S.patch = chip(r, 'patch', COL.yours, '#fff', 32);
      S.ring = box(r, '', `width:260px;height:260px;border-radius:50%;border:6px solid ${COL.yours}`); S.ring.dataset.qa = 'overlay';
      S.pl = box(r, 'tag', `font-size:34px;background:${COL.yours};color:#fff`, '0.3 s · no reload');
      S.cmp = [['full restart', '2.1 s'], ['old preview, per edit', '≈ 23 s']].map(([k, v]) => box(r, '', `font-size:32px;font-weight:700;color:${COL.ink2};white-space:nowrap;display:flex;gap:18px;align-items:baseline`,
        `<span>${k}</span><span style="font-size:44px;font-weight:800;color:${COL.old};text-decoration:line-through;text-decoration-thickness:4px">${v}</span>`));
      S.cur = cursor(r);
      S.c = cap(r, 'Patched live. No reload.', { y: 30, size: 88, accent: [0, 1] });
    },
    run(t, S) {
      const a = S.a, b = S.beats[0] ?? a + 3.3, d = drift(14, t, 2);
      S.pick = a + 0.7; const bs = S.pick + 0.3, be = bs + 2.0;
      put(S.panel, { o: on(sp(t, S.s + 0.2)), x: PX + d.dx, y: PY + d.dy });
      put(S.ph, { o: on(sp(t, S.s + 0.3)), x: FX0 + d.dx, y: FY0 + d.dy });
      const tk = sp(t, bs - 0.2, 'snappy');
      put(S.track, { o: on(tk), x: 760 + d.dx, y: 470 + d.dy }); put(S.bl, { o: on(tk), x: 760 + d.dx, y: 400 + d.dy });
      const prog = seg(t, bs, be);
      put(S.fill, { css: { width: (prog * 100).toFixed(1) + '%' } });
      put(S.bt, { o: on(tk), x: 1060 + d.dx, y: 380 + d.dy, text: prog >= 1 ? '≈ 2 s' : (prog * 2).toFixed(1) + ' s' });
      // the patch: lands in 0.3 s on the beat
      const pu = clamp((t - b) / 0.3), py = FY0 + 520;
      put(S.patch, { o: pu > 0 && pu < 1 ? 1 : 0, x: lerp(1060, FX0 + 120, pu) + d.dx, y: lerp(470, py, pu) - 160 * Math.sin(Math.PI * pu) + d.dy, s: lerp(1, 0.7, pu) });
      const landed = t >= b + 0.3;
      put(S.ph.btn, { css: { background: landed ? COL.yours : COL.wm, transform: `scale(${(1 + 0.06 * (spHit(t, b + 0.3, 'snappy') - sp(t, b + 0.55))).toFixed(4)})` } });
      const rp = clamp((t - b - 0.3) / 0.8);
      put(S.ring, { o: landed && rp < 1 ? 1 : 0, x: FX0 + 80 + d.dx, y: py - 80 + d.dy, s: 0.4 + 1.8 * rp });
      const pk = spHit(t, b + 0.45, 'snappy');
      put(S.pl, { o: on(pk), x: 760 + d.dx, y: 590 + d.dy + lerp(30, 0, pk) });
      S.cmp.forEach((e, i) => { const k = spHit(t, b + 1.6 + i * 0.35, 'snappy'); put(e, { o: on(k), x: 760 + d.dx + lerp(60, 0, k), y: 690 + i * 70 + d.dy }); });
      hold(t, S.c, b + 0.6, null);
      put(S.sw, { s: 1 + 0.12 * (spHit(t, S.pick, 'snappy') - sp(t, S.pick + 0.2)), css: { boxShadow: t > S.pick ? '0 0 0 6px rgba(20,179,125,.5)' : 'none' } });
      put(S.cur, { o: t < bs + 0.6 ? 1 : 0 });
    },
    after(t, S) {
      const root = C.rectOf(S.root), sw = C.rectOf(S.sw);
      const tx = sw.cx - root.x, ty = sw.cy - root.y;
      const p = C.trkObj(t, [[S.a - 0.2, { x: 900, y: 760 }], [S.a + 0.3, { x: tx - 6, y: ty - 6 }]]);
      put(S.cur, { x: p.x, y: p.y, s: 1 - 0.18 * clamp(spHit(t, S.pick, 'snappy') - sp(t, S.pick + 0.2)) });
    },
  };
})();
