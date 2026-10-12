// L07 · Studio ▾ → Rebuild Preview: the project's generated app is wiped and rebuilt clean, the shared WaveMaker
// built-ins vault is untouched. Then a WaveMaker update: a fresh vault slides in, the old one is cleaned out.
// The cursor is aimed with live measurements (C.rectOf) at the caret and the menu item — never hard-coded.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg, trk } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold, cursor, studioHeader, rebuildMenu } = FX;
  const HX = 210, HY = 80, PX = 200, PY = 330, VX = 1080, VY = 300;
  const tiles = n => Array.from({ length: n }, (_, i) => `<i class="tl" style="display:block;height:44px;border-radius:12px;background:${i % 3 === 2 ? '#0e8a5f' : COL.yours}"></i>`).join('');
  const vaultHTML = (sub) => `<div style="display:flex;align-items:center;gap:20px"><img src="${FX.MARK}" style="width:70px;height:70px;filter:brightness(0) invert(1)">
      <div><div style="font-size:44px;font-weight:800">WaveMaker built-ins</div><div class="vs" style="font-size:30px;opacity:.92;margin-top:4px">${sub}</div></div></div>
      <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:10px;margin-top:34px">${Array.from({ length: 24 }, (_, i) => `<i style="height:34px;border-radius:9px;background:rgba(255,255,255,${0.25 + (i * 7 % 5) * 0.08})"></i>`).join('')}</div>`;
  L[7] = {
    build(r, S) {
      S.h = studioHeader(r, 1500);
      S.menu = rebuildMenu(r);
      S.proj = box(r, 'card2', 'width:600px;height:380px;padding:34px 38px',
        `<div style="display:flex;align-items:center;gap:16px;font-size:40px;font-weight:800"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="${COL.ink}" stroke-width="2"><path d="M3 7h6l2 2h10v10H3z"/></svg>your project</div>
         <div class="mono" style="font-size:26px;color:${COL.ink2};margin-top:6px">generated app</div>
         <div class="grid" style="display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-top:30px">${tiles(18)}</div>`);
      S.ptiles = [...S.proj.querySelectorAll('.tl')].map(e => C.reg(e));
      S.ptag = box(r, 'tag', `font-size:30px;background:${COL.yours};color:#fff`, 'rebuilt clean');
      S.vault = box(r, '', `width:660px;height:420px;border-radius:40px;padding:40px 44px;color:#fff;background:linear-gradient(150deg,${COL.wmLight},${COL.wmDeep});box-shadow:0 40px 80px -30px rgba(9,127,213,.6)`, vaultHTML('shared · installed once'));
      S.lock = box(r, 'tag', `font-size:30px;background:#fff;color:${COL.wmDeep}`, FX.ic('lock', 30, COL.wmDeep) + ' kept');
      S.fresh = box(r, '', `width:660px;height:420px;border-radius:40px;padding:40px 44px;color:#fff;background:linear-gradient(150deg,#3fc495,#0e8a5f);box-shadow:0 40px 80px -30px rgba(14,138,95,.55)`, vaultHTML('fresh copy · new version'));
      S.old = box(r, 'tag', `font-size:30px;background:${COL.old};color:#fff`, 'old version · cleaned up');
      S.sv = fullSvg(r);
      S.link = svg('path', { fill: 'none', stroke: COL.wm, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '16 14' }, S.sv);
      S.cur = cursor(r);
      S.c1 = cap(r, 'Rebuild Preview keeps it.', { y: 870, size: 92, accent: [2] });
      S.c2 = cap(r, 'Fresh copy in. Old one out.', { y: 870, size: 92, accent: [0, 1] });
    },
    run(t, S) {
      const a = S.a, b = S.beats[0] ?? a + 2.8, d = drift(7, t, 3);
      put(S.h, { o: 1, x: HX + d.dx, y: HY + d.dy });
      S.click1 = a + 0.85; S.click2 = a + 1.55; S.wipe = a + 1.75;
      hold(t, S.c1, a + 1.9, b + 0.1); hold(t, S.c2, b + 0.6, null);
      // project card: tiles blow away on the clean rebuild, then drop back in fresh
      put(S.proj, { o: on(sp(t, S.s + 0.2)), x: PX + d.dx, y: PY + d.dy });
      S.ptiles.forEach((e, i) => {
        const out = sp(t, S.wipe + (i % 6) * 0.03, 'snappy'), back = spHit(t, S.wipe + 0.55 + i * 0.03, 'snappy');
        const gone = out > 0.5 && back < 0.02;
        put(e, { o: gone ? 0 : 1, y: back > 0 ? lerp(-40, 0, back) : -60 * out, s: back > 0 ? back : 1 - out * 0.6, r: back > 0 ? 0 : 40 * out });
      });
      const pt = spHit(t, S.wipe + 1.25, 'snappy') * (1 - sp(t, b + 0.4, 'snappy'));
      put(S.ptag, { o: on(pt - 0.02), x: PX + 34 + d.dx, y: PY + 400 + d.dy + lerp(20, 0, pt) });
      // vault: steady + "kept" while the project is rebuilt; slides out on the update
      const outv = sp(t, b + 1.6, 'heavy');
      put(S.vault, { o: on(sp(t, S.s + 0.25)) * (outv > 0.98 ? 0 : 1), x: VX + d.dx - 40 * outv, y: VY + d.dy + 760 * outv, r: -10 * outv, s: 1 + 0.025 * Math.sin(t * 3) * (1 - outv) });
      const lk = spHit(t, S.wipe + 0.2, 'snappy') * (1 - sp(t, b, 'snappy'));
      put(S.lock, { o: on(lk - 0.02), x: VX + 470 + d.dx, y: VY - 28 + d.dy, s: 1 + 0.06 * Math.sin(t * 7) });
      const ot = spHit(t, b + 0.9, 'snappy') * (1 - sp(t, b + 2.4, 'snappy'));
      put(S.old, { o: on(ot - 0.02), x: VX + 140 + d.dx, y: VY + 440 + d.dy - 40 * (1 - ot) });
      const fr = spHit(t, b + 1.55, 'heavy');
      put(S.fresh, { o: on(fr), x: lerp(W + 80, VX, fr) + d.dx, y: VY + d.dy, r: lerp(8, 0, fr) });
      // link from the project to whichever vault is current
      const ly = PY + 190 + d.dy, lx0 = PX + 600 + d.dx, lx1 = VX + d.dx;
      S.link.setAttribute('d', `M${lx0},${ly} C${lx0 + 120},${ly} ${lx1 - 120},${VY + 210 + d.dy} ${lx1},${VY + 210 + d.dy}`);
      const lnk = sp(t, S.s + 0.6) * (1 - (outv > 0.3 && fr < 0.9 ? 1 : 0));
      put(S.link, { o: on(lnk), css: { strokeDashoffset: String((-t * 60).toFixed(0)) } });
      put(S.cur, { o: t < S.wipe + 0.6 ? 1 : 0 });
    },
    after(t, S) {
      // live-measure the caret and the menu so the cursor lands exactly on them
      const root = C.rectOf(S.root), ca = C.rectOf(S.h.ca);
      const cx = ca.cx - root.x, cy = ca.cy - root.y;
      const mo = spHit(t, S.click1 + 0.05, 'snappy') * (1 - sp(t, S.click2 + 0.1, 'snappy'));
      put(S.menu, { o: on(mo - 0.02), x: cx - 300, y: cy + 46, s: lerp(0.92, 1, mo), css: { transformOrigin: '90% 0' } });
      const mx = cx - 300 + 170, my = cy + 46 + 38;
      const p = C.trkObj(t, [[S.a - 0.2, { x: 1500, y: 640 }], [S.a + 0.25, { x: cx - 6, y: cy - 6 }], [S.click1 + 0.3, { x: mx - 6, y: my - 6 }]]);
      const press = spHit(t, S.click1, 'snappy') - sp(t, S.click1 + 0.18) + spHit(t, S.click2, 'snappy') - sp(t, S.click2 + 0.18);
      put(S.cur, { x: p.x, y: p.y, s: 1 - 0.18 * clamp(press) });
      put(S.h.ca, { css: { background: t > S.click1 && t < S.click2 + 0.2 ? 'rgba(23,148,239,.4)' : 'transparent' } });
    },
  };
})();
