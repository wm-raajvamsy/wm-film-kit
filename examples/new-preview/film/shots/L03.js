// L03 · one shared container = a glass tank; memory = the liquid. Ten developers around it.
// Their installs pour in and the level hits the red 2.5 GB line and stays pinned there. Dark world.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const TX = 600, TY = 250, TW = 720, TH = 640, CAPF = 0.93;          // tank geometry; cap line at 93% of height
  const AV = Array.from({ length: 10 }, (_, i) => ({ x: i < 5 ? 330 : 1500, y: 290 + (i % 5) * 128 }));
  const person = '<svg viewBox="0 0 24 24" width="100%" height="100%" style="padding:20px;box-sizing:border-box" fill="#9fd0ff"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>';
  L[3] = {
    build(r, S) {
      S.tank = box(r, '', `width:${TW}px;height:${TH}px;border-radius:48px;border:4px solid rgba(160,200,240,.45);background:rgba(20,35,56,.45);overflow:hidden;box-shadow:inset 0 0 60px rgba(23,148,239,.12)`);
      S.liq = C.reg(C.el('div', { style: `position:absolute;left:0;bottom:0;width:100%;height:0;background:linear-gradient(0deg,#1d6fd0 0%,#1794EF 45%,#f0a020 80%,#ef4f5a 96%);background-size:100% ${TH}px;background-position:bottom` }, S.tank));
      S.sv = fullSvg(r);
      S.surf = svg('path', { fill: 'rgba(255,255,255,.35)' }, S.sv);
      S.capLine = box(r, '', `width:${TW + 80}px;height:6px;border-radius:3px;background:repeating-linear-gradient(90deg,${COL.warn} 0 26px,transparent 26px 40px)`);
      S.capLab = box(r, 'tag', `font-size:30px;background:${COL.warn};color:#fff`, '2.5 GB · cap');
      S.title = box(r, 'mono', 'font-size:30px;color:#9fb8d6', 'preview container');
      S.marks = ['1 GB', '2 GB'].map(m => box(r, 'mono', 'font-size:26px;color:rgba(200,225,250,.7)', `— ${m}`));
      S.av = AV.map(() => box(r, '', `width:104px;height:104px;border-radius:50%;background:rgba(23,148,239,.18);border:3px solid rgba(111,175,255,.6)`, person));
      S.pipes = AV.map(() => svg('path', { fill: 'none', stroke: '#45AAF4', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '14 18' }, S.sv));
      S.pin = box(r, 'tag', `font-size:34px;background:${COL.pkg};color:#fff`, 'memory pinned at the cap');
      S.c1 = cap(r, 'One shared container.', { y: 70, size: 92, color: '#eef4fb', accent: [1] });
      S.c2 = cap(r, 'Pushed to the limit.', { y: 70, size: 92, color: '#eef4fb', accent: [3] });
    },
    run(t, S) {
      const a = S.a, b1 = S.beats[0] ?? a + 3.2, b2 = S.beats[1] ?? a + 6.5, d = drift(3, t, 3);
      hold(t, S.c1, a + 0.15, b2 - 0.3); hold(t, S.c2, b2 + 0.2, null);
      const tk = spHit(t, a, 'heavy');
      put(S.tank, { o: on(tk), x: TX + d.dx, y: TY + d.dy + lerp(80, 0, tk), s: lerp(.9, 1, tk) });
      put(S.title, { o: on(tk), x: TX + 34 + d.dx, y: TY - 46 + d.dy });
      // level: idle ~15%, climbs with the installs after b2, pins at the cap with a nervous wobble
      const rise = C.ease.inOut(seg(t, b2 + 0.4, b2 + 2.6));
      const lvl = lerp(0.15, CAPF + 0.005, rise) + (rise >= 1 ? 0.006 * Math.sin(t * 11) : 0.01 * Math.sin(t * 2));
      put(S.liq, { css: { height: (TH * lvl).toFixed(1) + 'px',  filter: rise >= 1 ? `brightness(${(1.1 + 0.15 * Math.sin(t * 9)).toFixed(2)})` : 'none' } });
      const sy = TY + d.dy + TH * (1 - lvl);
      let p = `M${TX + d.dx + 6},${sy}`;
      for (let x = 0; x <= TW - 12; x += 24) p += ` L${(TX + d.dx + 6 + x).toFixed(1)},${(sy + 7 * Math.sin(x * 0.03 + t * 5)).toFixed(1)}`;
      p += ` L${TX + d.dx + TW - 6},${sy + 16} L${TX + d.dx + 6},${sy + 16} Z`;
      S.surf.setAttribute('d', p); put(S.surf, { o: on(tk) });
      const capY = TY + d.dy + TH * (1 - CAPF);
      const ck = sp(t, b1 + 0.2, 'default');
      put(S.capLine, { o: on(ck), x: TX - 40 + d.dx, y: capY - 3, sx: Math.max(.001, ck), css: { transformOrigin: '0 50%' } });
      put(S.capLab, { o: on(ck - 0.3), x: TX + TW - 220 + d.dx, y: capY - 66 });
      [0.37, 0.74].forEach((f, i) => put(S.marks[i], { o: on(tk), x: TX + 24 + d.dx, y: TY + d.dy + TH * (1 - f) - 16 }));
      AV.forEach((v, i) => {
        const k = spHit(t, b1 + 0.15 + i * 0.12, 'snappy'), dd = drift(30 + i, t, 3);
        put(S.av[i], { o: on(k), x: v.x - 52 + dd.dx, y: v.y - 52 + dd.dy, s: lerp(.3, 1, k) });
        const pk = sp(t, b2 + 0.1 + (i % 5) * 0.1, 'default');
        const sx0 = v.x + (i < 5 ? 56 : -56) + dd.dx, ex = i < 5 ? TX + 10 : TX + TW - 10;
        S.pipes[i].setAttribute('d', `M${sx0},${v.y + dd.dy} C${(sx0 + ex) / 2},${v.y - 60} ${ex},${TY - 40} ${ex + (i < 5 ? 60 : -60)},${TY + 30}`);
        put(S.pipes[i], { o: on(pk) * (rise < 1 ? 1 : on(Math.sin(t * 6 + i))), css: { strokeDashoffset: String((-t * 120).toFixed(0)) } });
      });
      const pn = spHit(t, b2 + 2.7, 'snappy');
      put(S.pin, { o: on(pn), x: CX - 230 + d.dx, y: TY + TH + 40 + lerp(30, 0, pn) + d.dy, s: 1 + 0.03 * Math.sin(t * 6) * pn });
    },
  };
})();
