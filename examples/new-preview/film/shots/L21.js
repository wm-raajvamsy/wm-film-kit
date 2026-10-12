// L21 · one big clock. A grey wedge sweeps 21 minutes (measured clean preview of one large app); on the beat the
// wedge collapses to a green 1–2 minute sliver (page mode, expected).
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const KX = 1260, KY = 560, R = 330;
  const wedge = (a0, a1) => { const p = (a) => [KX + R * Math.sin(a), KY - R * Math.cos(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${KX},${KY} L${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`; };
  L[21] = {
    build(r, S) {
      S.face = box(r, '', `width:${2 * R + 40}px;height:${2 * R + 40}px;border-radius:50%;background:#fff;box-shadow:0 40px 80px -30px rgba(15,27,43,.35)`);
      S.sv = fullSvg(r);
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; svg('line', { x1: KX + (R - 10) * Math.sin(a), y1: KY - (R - 10) * Math.cos(a), x2: KX + (R - 40) * Math.sin(a), y2: KY - (R - 40) * Math.cos(a), stroke: '#c3d3e5', 'stroke-width': 6, 'stroke-linecap': 'round' }, S.sv); }
      S.wOld = svg('path', { fill: 'rgba(138,155,178,.55)' }, S.sv);
      S.wNew = svg('path', { fill: COL.yours }, S.sv);
      S.hand = svg('line', { stroke: COL.ink, 'stroke-width': 10, 'stroke-linecap': 'round' }, S.sv);
      S.hub = svg('circle', { cx: KX, cy: KY, r: 16, fill: COL.ink }, S.sv);
      S.n1 = box(r, 'big', `font-size:170px;color:${COL.old}`, '21 min');
      S.t1 = box(r, 'tag', `font-size:28px;background:rgba(138,155,178,.18);color:${COL.ink2}`, 'one large app · all pages · measured');
      S.n2 = box(r, 'big', `font-size:170px;color:${COL.yours}`, '1–2 min');
      S.t2 = box(r, 'tag', `font-size:28px;background:rgba(240,160,32,.16);color:#a86f08`, 'page mode · expected');
      S.c = cap(r, 'Big apps, in minutes.', { y: 40, size: 88, accent: [3] });
    },
    run(t, S) {
      const a = S.a, b = S.beats[0] ?? a + 3.4, d = drift(21, t, 2);
      hold(t, S.c, a + 0.1, null);
      const fk = spHit(t, S.s + 0.2, 'heavy');
      put(S.face, { o: on(fk), x: KX - R - 20 + d.dx, y: KY - R - 20 + d.dy, s: lerp(.8, 1, fk) });
      const sweep = C.ease.inOut(seg(t, a + 0.4, a + 2.4)) * (21 / 60) * Math.PI * 2;
      const shrink = sp(t, b + 0.2, 'heavy');
      const oldA = sweep * (1 - shrink * 0.999);
      S.wOld.setAttribute('d', oldA > 0.001 ? wedge(0, oldA) : 'M0,0'); put(S.wOld, { o: oldA > 0.001 ? 1 : 0, css: { transform: `translate(${d.dx}px,${d.dy}px)` } });
      const newA = spHit(t, b + 0.6, 'heavy') * (1.5 / 60) * Math.PI * 2;
      S.wNew.setAttribute('d', newA > 0.001 ? wedge(0, newA) : 'M0,0'); put(S.wNew, { o: newA > 0.001 ? 1 : 0, css: { transform: `translate(${d.dx}px,${d.dy}px)` } });
      const ha = t < b ? sweep : lerp(sweep, newA, shrink);
      S.hand.setAttribute('x1', KX + d.dx); S.hand.setAttribute('y1', KY + d.dy);
      S.hand.setAttribute('x2', (KX + d.dx + (R - 70) * Math.sin(ha)).toFixed(1)); S.hand.setAttribute('y2', (KY + d.dy - (R - 70) * Math.cos(ha)).toFixed(1));
      put(S.hand, { o: on(fk) }); put(S.hub, { o: on(fk), css: { transform: `translate(${d.dx}px,${d.dy}px)` } });
      const k1 = sp(t, a + 0.6), out1 = sp(t, b + 0.3, 'default');
      put(S.n1, { o: on(k1) * (out1 > 0.98 ? 0 : 1), x: 160 + d.dx, y: 330 + d.dy - 220 * out1, clip: `inset(${(100 * out1).toFixed(1)}% -5% -20% -5%)` });
      put(S.t1, { o: on(sp(t, a + 1.0)) * (out1 > 0.98 ? 0 : 1), x: 170 + d.dx - 700 * out1, y: 530 + d.dy });
      const k2 = spHit(t, b + 0.5, 'heavy');
      put(S.n2, { o: on(k2), x: 160 + d.dx, y: 330 + d.dy + 220 * (1 - k2), clip: `inset(-20% -5% ${(100 * (1 - k2)).toFixed(1)}% -5%)` });
      put(S.t2, { o: on(spHit(t, b + 0.9, 'snappy')), x: 170 + d.dx, y: 530 + d.dy });
    },
  };
})();
