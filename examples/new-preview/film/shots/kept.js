// Kept shots from v5 (approved): 0 one click · 1 2,723 modules / 26 yours · 4 build only what's yours · 5 WaveMaker ships vs yours · 6 install once, link everywhere.
// Their in-shot timings were authored for v4 line lengths; S.k stretches them to the v6 voice line (KEEP_K).
(() => {
  const { W, H, sp, spHit, clamp, lerp, el, reg, put, seg, trkObj, mulberry32 } = C;
  const { CX, CY, drift, on, box, svg, fullSvg, fmt, cap, hold, cursor, studioHeader, phone, chip, MARK, LOGO } = FX;
  const KEEP_K = {"0": 1.83, "1": 1.32, "4": 1.0, "5": 1.16, "6": 2.2};
  // 0 · You hit preview
  L[0] = {
    build(r, S) { S.h = studioHeader(r); S.cur = cursor(r); S.c = cap(r, 'One click.', { y: 700, size: 150, color: '#eef4fb' }); S.ring = box(r, '', 'width:120px;height:120px;border-radius:50%;border:5px solid #45AAF4'); S.ring.dataset.qa = 'overlay'; },
    run(t, S) {
      S.k = KEEP_K[S.idx]; const a = S.s + 0.3, d = drift(1, t);
      put(S.h, { o: 1, x: 210 + d.dx, y: 300 + d.dy, s: 1.06 + .04 * seg(t, a, S.e) });
      const c = trkObj(t, [[a - S.k * 0.3, { x: 900, y: 640 }], [a, { x: 1385, y: 340 }]]);
      const click = spHit(t, a + S.k * 0.5, 'snappy') - sp(t, a + S.k * 0.7, 'default');
      put(S.cur, { o: 1, x: c.x + d.dx, y: c.y + d.dy, s: 1 - .18 * click });
      put(S.h.pl, { css: { background: t > a + S.k * 0.5 ? 'rgba(23,148,239,.35)' : 'transparent' } });
      const rp = clamp((t - a - S.k * 0.5) / 0.7);
      put(S.ring, { o: t > a + S.k * 0.5 && rp < 1 ? 1 - rp : 0, x: 1385 - 60 + 16, y: 344 - 60 + 4, s: .3 + 1.6 * rp });
      hold(t, S.c, a + S.k * 0.1, null);
    },
  };
  // 1 · 2,723 modules, only 26 yours  (dot field on canvas)
  L[1] = {
    build(r, S) {
      S.ctx = C.canvas(r); S.cols = 78; S.rows = 35; S.N = 2723;
      const rr = mulberry32(42); S.mine = new Set(); while (S.mine.size < 26) S.mine.add(Math.floor(rr() * S.N));
      S.num = box(r, 'big', 'font-size:210px;color:#eef4fb;width:900px', '0');
      S.lab = box(r, '', 'font-size:44px;font-weight:700;color:#8fc6f7', 'modules in a small app');
      S.c = cap(r, 'Only 26 are yours.', { y: 860, size: 120, color: '#eef4fb', accent: [1] });
      S.c.words[1].style.color = '#14b37d';
    },
    run(t, S) {
      S.k = KEEP_K[S.idx]; const a = S.s + 0.3, cnt = C.ease.out(seg(t, a, a + S.k * 2.4)), split = seg(t, a + S.k * 3.4, a + S.k * 3.9);
      const n = Math.floor(cnt * S.N), x0 = 140, y0 = 330, g = 15.2;
      const ctx = S.ctx; ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < n; i++) {
        const cx = x0 + (i % S.cols) * g, cy = y0 + Math.floor(i / S.cols) * g, mine = S.mine.has(i);
        ctx.fillStyle = mine && split > 0 ? `rgba(20,179,125,${0.4 + 0.6 * split})` : split > 0 ? `rgba(120,150,190,${0.55 - 0.35 * split})` : 'rgba(69,170,244,.85)';
        ctx.beginPath(); ctx.arc(cx, cy, mine && split > 0 ? 3.4 + 3 * split : 3.4, 0, 6.283); ctx.fill();
      }
      put(S.num, { o: on(sp(t, a, 'snappy')), x: 1340, y: 300, text: fmt(n) });
      put(S.lab, { o: on(sp(t, a + .2, 'default')), x: 1350, y: 520 });
      hold(t, S.c, a + S.k * 3.5, null);
    },
  };
  // 4 · build only what's yours (rides the wave wipe)
  L[4] = {
    build(r, S) { S.n = box(r, 'big', 'font-size:200px;color:transparent;-webkit-text-stroke:3px rgba(23,148,239,.8)', '02'); S.c1 = cap(r, 'Build only', { y: CY - 210, size: 200 }); S.c2 = cap(r, 'what’s yours.', { y: CY + 10, size: 200, accent: [1] }); S.c2.words[1].style.color = '#1794EF'; },
    run(t, S) { S.k = KEEP_K[S.idx]; const a = S.s + 0.3, k = spHit(t, a + S.k * 0.6, 'heavy'); put(S.n, { o: on(k), x: CX - 110, y: 70 + lerp(-60, 0, k) }); hold(t, S.c1, a + S.k * 0.9, null, 0.15); hold(t, S.c2, a + S.k * 1.3, null, 0.2); },
  };
  // 5 · WaveMaker stack vs your slice
  L[5] = {
    build(r, S) {
      S.wm = Array.from({ length: 6 }, (_, i) => box(r, '', `width:640px;height:84px;border-radius:18px;background:${['#097FD5', '#1794EF', '#2A73CA', '#45AAF4', '#1794EF', '#097FD5'][i]};color:#fff;font-size:30px;font-weight:700;display:flex;align-items:center;padding:0 28px`, ['React Native', 'Expo', 'WaveMaker runtime', 'Widgets', 'Navigation', 'Icons & fonts'][i]));
      S.wl = box(r, '', 'font-size:44px;font-weight:800;color:#0f1b2b;width:640px;text-align:center', 'WaveMaker ships');
      S.mine = box(r, '', 'width:520px;height:120px;border-radius:22px;background:#14b37d;color:#fff;font-size:40px;font-weight:700;display:flex;align-items:center;padding:0 28px', 'your pages & logic');
      S.ml = box(r, '', 'font-size:44px;font-weight:800;color:#0f1b2b;width:520px;text-align:center', 'Yours');
      S.c = cap(r, 'Same for every app.', { y: 880, size: 96 });
    },
    run(t, S) {
      S.k = KEEP_K[S.idx]; const a = S.s + 0.3, d = drift(5, t);
      S.wm.forEach((e, i) => { const k = spHit(t, a + i * S.k * 0.1, 'snappy'); put(e, { o: on(k), x: 220 + d.dx, y: 260 + i * 98 + lerp(-60, 0, k) + d.dy }); });
      put(S.wl, { o: on(sp(t, a + .1)), x: 220 + d.dx, y: 180 + d.dy });
      const m = spHit(t, a + S.k * 0.9, 'heavy'); put(S.mine, { o: on(m), x: 1180 + d.dx, y: 260 + 98 * 2.5 + d.dy, s: lerp(.6, 1, m) * (1 + .03 * Math.sin(t * 3)) });
      put(S.ml, { o: on(sp(t, a + S.k * 1.0)), x: 1180 + d.dx, y: 180 + d.dy });
      hold(t, S.c, a + S.k * 1.3, null);
    },
  };
  // 6 · install once per machine, every project links
  L[6] = {
    build(r, S) {
      S.mach = box(r, '', 'width:1560px;height:600px;border-radius:40px;border:3px dashed rgba(23,148,239,.35)', '<div style="position:absolute;left:36px;top:24px;font-size:30px;font-weight:700;color:#4b5b70">this container</div>');
      S.vb = box(r, '', 'width:760px;height:150px;border-radius:26px;background:linear-gradient(90deg,#097FD5,#1794EF);color:#fff;display:flex;align-items:center;gap:24px;padding:0 36px;overflow:hidden',
        `<img src="${MARK}" style="width:70px;height:70px;filter:brightness(0) invert(1)"><div><div style="font-size:42px;font-weight:800">WaveMaker built-ins</div><div class="vs" style="font-size:28px;opacity:.9">installing · first build only</div></div><div class="pr" style="position:absolute;left:0;bottom:0;height:8px;width:0;background:#fff"></div>`);
      S.vs = reg(S.vb.querySelector('.vs')); S.pr = reg(S.vb.querySelector('.pr'));
      S.s2 = fullSvg(r); S.ln = [0, 1, 2, 3].map(() => reg(svg('path', { fill: 'none', stroke: '#1794EF', 'stroke-width': 6, 'stroke-linecap': 'round' }, S.s2)));
      S.pj = [0, 1, 2, 3].map(i => box(r, 'card2', 'width:300px;height:130px;padding:26px 30px', `<div style="font-size:38px;font-weight:800">Project ${i + 1}</div><div style="font-size:26px;color:#14b37d;font-weight:700;margin-top:6px">${FX.ic("link", 28, "#14b37d")} linked</div>`));
      S.c = cap(r, 'Install once. Link everywhere.', { y: 70, size: 92, accent: [2, 3] });
    },
    run(t, S) {
      S.k = KEEP_K[S.idx]; const a = S.s + 0.3, d = drift(6, t);
      hold(t, S.c, a, null);
      put(S.mach, { o: on(sp(t, a)), x: 180 + d.dx, y: 250 + d.dy });
      const vb = spHit(t, a + S.k * 0.2, 'heavy'), prog = seg(t, a + S.k * 0.4, a + S.k * 1.5);
      put(S.vb, { o: on(vb), x: CX - 380 + d.dx, y: 300 + lerp(-200, 0, vb) + d.dy });
      put(S.pr, { css: { width: (prog * 100).toFixed(1) + '%' } });
      put(S.vs, { text: prog < 1 ? 'installing · first build only' : 'installed once · shared by every project' });
      const xs = [260, 640, 1020, 1400];
      S.pj.forEach((p, i) => {
        const e = spHit(t, a + S.k * 1.7 + i * S.k * 0.25, 'snappy'); put(p, { o: on(e), x: xs[i] + d.dx, y: 660 + lerp(80, 0, e) + d.dy });
        const k = sp(t, a + S.k * 1.85 + i * S.k * 0.25, 'default'), x1 = CX + d.dx, y1 = 450 + d.dy, x2 = xs[i] + 150 + d.dx, y2 = 660 + d.dy;
        S.ln[i].setAttribute('d', `M${x1},${y1} C${x1},${y1 + 120} ${x2},${y2 - 120} ${x2},${y2}`);
        put(S.ln[i], { o: on(k), css: { strokeDasharray: '600', strokeDashoffset: (600 * (1 - k)).toFixed(1) } });
      });
    },
  };
})();
