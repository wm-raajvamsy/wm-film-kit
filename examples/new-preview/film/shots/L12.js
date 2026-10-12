// L12 · a module graph: your edit (green) at the centre, WaveMaker's prebuilt modules beyond a dashed boundary.
// The walk ripples out from the edit and STOPS at the boundary: 159 modules. Then, for comparison, a ghost walk
// floods the whole graph: 2,730 — what it would cost without the boundary.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg, mulberry32 } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold, fmt } = FX;
  const GX = 1240, GY = 570, RB = 190;                  // graph centre and boundary radius
  L[12] = {
    build(r, S) {
      const rr = mulberry32(12);
      S.pts = [];
      for (let i = 0; i < 2730; i++) {
        const inner = i < 159, ang = rr() * Math.PI * 2;
        const rad = inner ? Math.sqrt(rr()) * (RB - 20) : RB + 20 + Math.pow(rr(), 0.8) * 330;
        S.pts.push({ x: GX + Math.cos(ang) * rad * 1.35, y: GY + Math.sin(ang) * rad, inner, d: rad });
      }
      S.ctx = C.canvas(r);
      S.sv = fullSvg(r);
      S.ring = svg('ellipse', { cx: GX, cy: GY, rx: RB * 1.35, ry: RB, fill: 'none', stroke: COL.wmDeep, 'stroke-width': 5, 'stroke-dasharray': '14 12' }, S.sv);
      S.rLab = box(r, 'tag', `font-size:28px;background:${COL.wmDeep};color:#fff`, 'WaveMaker boundary');
      S.edit = box(r, '', `width:64px;height:64px;border-radius:50%;background:${COL.yours};border:5px solid #fff;box-shadow:0 0 0 6px rgba(20,179,125,.35);color:#fff;font-size:30px;display:flex;align-items:center;justify-content:center`, FX.ic('edit', 34, '#fff'));
      S.n = box(r, 'big', `font-size:190px;color:${COL.yours};width:640px`);
      S.nl = box(r, '', `font-size:40px;font-weight:800;color:${COL.ink2}`, 'modules walked');
      S.g = box(r, 'big', `font-size:90px;color:${COL.old};width:640px;text-decoration:line-through;text-decoration-thickness:6px`, '2,730');
      S.gl = box(r, '', `font-size:32px;font-weight:700;color:${COL.old}`, 'without the boundary');
      S.c = cap(r, 'Your edit stops at the boundary.', { y: 60, size: 88, accent: [3, 4, 5] });
    },
    run(t, S) {
      const a = S.a, b = S.beats[0] ?? a + 3.2, d = drift(12, t, 2);
      hold(t, S.c, a + 0.1, null);
      const walk = C.ease.out(seg(t, a + 0.4, a + 2.0));         // inner flood
      const ghost = C.ease.inOut(seg(t, b + 0.1, b + 1.2));      // full-graph comparison
      const wr = walk * RB, gr = ghost * 560;
      const ctx = S.ctx; ctx.clearRect(0, 0, W, H);
      let lit = 0;
      for (const p of S.pts) {
        const on1 = p.inner && p.d <= wr, on2 = !p.inner && p.d <= gr;
        if (on1) lit++;
        ctx.fillStyle = on1 ? COL.yours : on2 ? 'rgba(138,155,178,.55)' : p.inner ? 'rgba(23,148,239,.35)' : 'rgba(23,148,239,.18)';
        ctx.beginPath(); ctx.arc(p.x + d.dx, p.y + d.dy, on1 ? 5.5 : 3.6, 0, 6.283); ctx.fill();
      }
      const rp = 1 + 0.03 * Math.sin(t * 6) * (walk >= 1 ? 1 : 0);
      put(S.ring, { o: on(sp(t, S.s + 0.3)), css: { transform: `translate(${d.dx}px,${d.dy}px) scale(${rp.toFixed(3)})`, transformOrigin: `${GX}px ${GY}px`, strokeDashoffset: String((t * 30).toFixed(0)) } });
      put(S.rLab, { o: on(sp(t, a + 1.6)), x: GX - 140 + d.dx, y: GY + RB + 30 + d.dy });
      const ek = spHit(t, a + 0.2, 'heavy');
      put(S.edit, { o: on(ek), x: GX - 32 + d.dx, y: GY - 32 + d.dy, s: lerp(.3, 1, ek) * (1 + 0.08 * Math.sin(t * 5)) });
      put(S.n, { o: on(sp(t, a + 0.5)), x: 160, y: 300, text: fmt(Math.round(159 * walk)) });
      put(S.nl, { o: on(sp(t, a + 0.6)), x: 170, y: 520 });
      const gk = spHit(t, b + 0.3, 'snappy');
      put(S.g, { o: on(gk), x: 170, y: 640 + lerp(30, 0, gk), text: fmt(Math.round(lerp(159, 2730, ghost))) });
      put(S.gl, { o: on(gk), x: 175, y: 760 });
    },
  };
})();
