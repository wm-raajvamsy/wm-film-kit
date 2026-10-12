// L16 · three inputs feed a fingerprint; the fingerprint becomes a key; the key opens its cache locker (hit).
// Then one input changes: the fingerprint redraws, a NEW key; the old locker no longer matches and is evicted,
// a fresh locker is built for the new key.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const INS = ['package-lock', 'module set', 'builder version'];
  const IX = 150, IY = 360, FPX = 720, FPY = 390, LX = 1340, LY = 400;
  const fpSVG = (seed) => {
    let p = ''; for (let k = 0; k < 7; k++) { const r0 = 18 + k * 13, a0 = (seed * 37 + k * 53) % 360, a1 = a0 + 220 + (seed * 11 + k * 29) % 100;
      const x0 = 120 + r0 * Math.cos(a0 * Math.PI / 180), y0 = 120 + r0 * Math.sin(a0 * Math.PI / 180), x1 = 120 + r0 * Math.cos(a1 * Math.PI / 180), y1 = 120 + r0 * Math.sin(a1 * Math.PI / 180);
      p += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r0},${r0} 0 1 1 ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${COL.wmDeep}" stroke-width="7" stroke-linecap="round"/>`; }
    return `<svg width="240" height="240" viewBox="0 0 240 240">${p}</svg>`;
  };
  const locker = (key, hue) => `<div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:34px;font-weight:800">cache</span><span class="mono" style="font-size:30px;font-weight:700;color:${hue}">${key}</span></div>
      <div style="margin-top:22px;display:grid;grid-template-columns:repeat(5,1fr);gap:10px">${Array.from({ length: 10 }, () => `<i style="height:40px;border-radius:10px;background:${hue};opacity:.85"></i>`).join('')}</div>`;
  L[16] = {
    build(r, S) {
      S.ins = INS.map(n => box(r, 'card2', 'width:400px;height:110px;padding:0 32px;display:flex;align-items:center;font-size:36px;font-weight:800', n));
      S.chg = box(r, 'tag', `font-size:28px;background:${COL.pkg};color:#fff`, 'changed');
      S.sv = fullSvg(r);
      S.wires = INS.map(() => svg('path', { fill: 'none', stroke: COL.wm, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': '10 12' }, S.sv));
      S.fpA = box(r, '', 'width:240px;height:240px', fpSVG(3)); S.fpB = box(r, '', 'width:240px;height:240px', fpSVG(8));
      S.keyA = box(r, '', `height:84px;padding:0 28px;border-radius:42px;background:${COL.wm};color:#fff;display:flex;align-items:center;gap:14px;font-size:34px;font-weight:800;white-space:nowrap`, FX.ic('key', 40, '#fff') + '<span class="mono">#a3f9c1</span>');
      S.keyB = box(r, '', `height:84px;padding:0 28px;border-radius:42px;background:${COL.yours};color:#fff;display:flex;align-items:center;gap:14px;font-size:34px;font-weight:800;white-space:nowrap`, FX.ic('key', 40, '#fff') + '<span class="mono">#5e02bd</span>');
      S.lockA = box(r, 'card2', 'width:440px;height:230px;padding:30px 34px', locker('#a3f9c1', COL.wm));
      S.lockB = box(r, 'card2', 'width:440px;height:230px;padding:30px 34px', locker('#5e02bd', COL.yours));
      S.hit = box(r, 'tag', `font-size:30px;background:${COL.wm};color:#fff`, 'cache hit ' + FX.ic('check', 30, '#fff'));
      S.ev = box(r, 'tag', `font-size:30px;background:${COL.old};color:#fff`, 'no match · evicted');
      S.nb = box(r, 'tag', `font-size:30px;background:${COL.yours};color:#fff`, 'rebuilt for the new key');
      S.c1 = cap(r, 'Every cache has a fingerprint.', { y: 60, size: 88, accent: [3] });
      S.c2 = cap(r, 'Input changes. Key changes.', { y: 60, size: 88, accent: [2, 3] });
    },
    run(t, S) {
      const a = S.a, b = S.beats[0] ?? a + 3.2, d = drift(16, t, 2);
      hold(t, S.c1, a + 0.1, b - 0.3); hold(t, S.c2, b + 0.2, null);
      INS.forEach((_, i) => {
        const k = spHit(t, S.s + 0.2 + i * 0.12, 'snappy'), y = IY + i * 160 + d.dy;
        put(S.ins[i], { o: on(k), x: IX + d.dx + lerp(-100, 0, k), y, css: i === 1 && t > b ? { background: '#fff4dc', boxShadow: `0 0 0 5px ${COL.pkg}` } : {} });
        const w = sp(t, a + 0.3 + i * 0.1);
        S.wires[i].setAttribute('d', `M${IX + 400 + d.dx},${y + 55} C${IX + 520},${y + 55} ${FPX - 100},${FPY + 120 + d.dy} ${FPX + d.dx},${FPY + 120 + d.dy}`);
        put(S.wires[i], { o: on(w), css: { strokeDashoffset: String((-t * 70).toFixed(0)), stroke: i === 1 && t > b ? COL.pkg : COL.wm } });
      });
      const ck = spHit(t, b + 0.05, 'snappy');
      put(S.chg, { o: on(ck), x: IX + 260 + d.dx, y: IY + 160 - 30 + d.dy, s: lerp(1.5, 1, ck), r: -6 });
      const sw = sp(t, b + 0.4, 'default');
      const fa = spHit(t, a + 0.7, 'heavy');
      put(S.fpA, { o: on(fa) * (sw > 0.5 ? 0 : 1), x: FPX + d.dx, y: FPY + d.dy, r: (t - a) * 20 + 180 * sw, s: lerp(.4, 1, fa) * (1 - 0.6 * sw) });
      put(S.fpB, { o: sw > 0.5 ? 1 : 0, x: FPX + d.dx, y: FPY + d.dy, r: (t - b) * 20 - 180 * (1 - sw), s: lerp(0.4, 1, sw) });
      // key A travels to locker A and it opens (hit); after the change key B arrives, locker A shakes and is evicted
      const kA = sp(t, a + 1.4, 'default'), kB = sp(t, b + 0.9, 'default');
      put(S.keyA, { o: on(kA) * (sw > 0.3 ? 0 : 1), x: lerp(FPX + 20, LX - 300, kA) + d.dx, y: lerp(FPY + 260, LY - 10, kA) + d.dy });
      put(S.keyB, { o: on(kB), x: lerp(FPX + 20, LX - 300, kB) + d.dx, y: lerp(FPY + 260, LY - 10, kB) + d.dy });
      const la = spHit(t, a + 0.9, 'heavy'), ev = sp(t, b + 1.9, 'heavy');
      const shake = t > b + 1.3 && t < b + 1.9 ? Math.sin(t * 60) * 10 : 0;
      put(S.lockA, { o: on(la) * (ev > 0.98 ? 0 : 1), x: LX + d.dx + shake, y: LY - 80 + d.dy + 700 * ev, r: 12 * ev });
      put(S.hit, { o: on(spHit(t, a + 2.1, 'snappy')) * (t < b ? 1 : 0), x: LX + 30 + d.dx, y: LY + 170 + d.dy });
      put(S.ev, { o: on(spHit(t, b + 1.35, 'snappy')) * (ev > 0.5 ? 0 : 1), x: LX + 30 + d.dx, y: LY + 170 + d.dy });
      const lb = spHit(t, b + 2.2, 'heavy');
      put(S.lockB, { o: on(lb), x: LX + d.dx, y: LY - 80 + d.dy + lerp(-300, 0, lb) });
      put(S.nb, { o: on(spHit(t, b + 2.6, 'snappy')), x: LX + 30 + d.dx, y: LY + 170 + d.dy });
    },
  };
})();
