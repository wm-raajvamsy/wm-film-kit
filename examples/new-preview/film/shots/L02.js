// L02 · old preview: every project installs its OWN identical copy of the same libraries (~2.3 GB each),
// then everything is crushed into ONE big 6.8 MB bundle. Dark world.
(() => {
  const { W, H, sp, spHit, clamp, lerp, put, seg } = C;
  const { CX, CY, COL, drift, on, box, svg, fullSvg, cap, hold } = FX;
  const XS = [500, 960, 1420], CW = 390, CHT = 330, BASE = 770;
  // identical library pattern printed on every crate: same tiles, same order → visibly the same libraries
  const PAT = [COL.wm, COL.wmLight, COL.wmDeep, COL.wmMid, COL.wm, COL.wmLight, COL.wmMid, COL.wmDeep, COL.wm, COL.wmLight, COL.wmDeep, COL.wm,
               COL.wmMid, COL.wm, COL.wmLight, COL.wmDeep, COL.wm, COL.wmMid];
  const crateHTML = () => `<div class="mono" style="font-size:26px;color:#9fb8d6;letter-spacing:.04em">node_modules</div>
     <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:18px 0">${PAT.map(c => `<i style="height:26px;border-radius:7px;background:${c};opacity:.9"></i>`).join('')}</div>
     <div class="gb big" style="font-size:64px;color:#eef4fb">2.3 GB</div>`;
  L[2] = {
    build(r, S) {
      S.cam = C.reg(C.el('div', { class: 'layer' }, r));
      S.cam.style.transformOrigin = `${CX}px ${BASE - 150}px`;
      S.crates = XS.map(() => {
        const c = box(S.cam, '', `width:${CW}px;height:${CHT}px;border-radius:26px;padding:26px 30px;background:linear-gradient(170deg,#2b3f5a,#1b2a3e);border:2px solid rgba(120,170,230,.28);box-shadow:0 30px 60px -20px rgba(0,0,0,.75)`, crateHTML());
        c.gb = C.reg(c.querySelector('.gb'));
        return c;
      });
      S.tabs = XS.map((x, i) => box(S.cam, 'dk', `width:${CW}px;height:96px;padding:0 28px;display:flex;align-items:center;gap:16px;font-size:36px;font-weight:800`,
        `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8fc6f7" stroke-width="2"><path d="M3 7h6l2 2h10v10H3z"/></svg>Project ${'ABC'[i]}`));
      S.sv = fullSvg(S.cam);
      S.br = svg('path', { fill: 'none', stroke: '#8fc6f7', 'stroke-width': 4, 'stroke-linecap': 'round' }, S.sv);
      S.same = box(S.cam, '', 'font-size:40px;font-weight:800;color:#8fc6f7;width:900px;text-align:center', 'the same libraries · 3 copies');
      S.bundle = box(r, '', `width:680px;height:460px;border-radius:44px;background:linear-gradient(160deg,#3d5878,#1c2b40);border:3px solid rgba(143,198,247,.45);box-shadow:0 50px 100px -30px rgba(0,0,0,.85),0 0 80px rgba(23,148,239,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#eef4fb`,
        `<div style="font-size:40px;font-weight:700;color:#9fb8d6;letter-spacing:.2em">ONE BUNDLE</div><div class="big" style="font-size:180px">6.8 MB</div>`);
      S.c1 = cap(r, 'Every project, its own copy.', { y: 90, size: 96, color: '#eef4fb', accent: [3, 4] });
      S.c2 = cap(r, 'Packed into one big bundle.', { y: 90, size: 96, color: '#eef4fb', accent: [3, 4] });
    },
    run(t, S) {
      const a = S.a, d = drift(2, t, 3), press = a + 6.9;
      hold(t, S.c1, a + 0.2, press - 0.35);
      hold(t, S.c2, press + 0.15, null);
      // camera: slow push while crates land, pull back as they are crushed
      put(S.cam, { s: 1 + 0.04 * seg(t, a, press) });
      const squash = sp(t, press, 'heavy');
      S.crates.forEach((c, i) => {
        const land = spHit(t, a + 0.9 + i * 0.55, 'heavy');
        const dd = drift(10 + i, t, 3);
        const y = lerp(-420, BASE - CHT, land);
        const x = lerp(XS[i] - CW / 2, CX - CW / 2, squash);
        put(c, { o: on(land) * (squash > 0.97 ? 0 : 1), x: x + dd.dx, y: y + dd.dy + 120 * squash, sx: lerp(1, 0.55, squash), sy: lerp(1, 0.25, squash) * (1 + 0.04 * (1 - land)) });
        put(c.gb, { o: on(sp(t, a + 3.8 + i * 0.15, 'snappy')) });
      });
      S.tabs.forEach((e, i) => {
        const k = spHit(t, a + 0.3 + i * 0.12, 'snappy');
        put(e, { o: on(k), x: XS[i] - CW / 2 + d.dx, y: BASE + 24 + lerp(60, 0, k) + d.dy + 420 * sp(t, press - 0.2, 'default') });
      });
      // bracket over the three crates: "the same libraries · 3 copies"
      const bk = sp(t, a + 2.6, 'default') * (1 - sp(t, press - 0.4, 'snappy'));
      const by = BASE - CHT - 70, L0 = XS[0] - CW / 2, R0 = XS[2] + CW / 2;
      S.br.setAttribute('d', `M${L0},${by + 30} L${L0},${by} L${R0},${by} L${R0},${by + 30} M${CX},${by} L${CX},${by - 24}`);
      put(S.br, { o: on(bk), css: { strokeDasharray: '1600', strokeDashoffset: String((1600 * (1 - bk)).toFixed(0)) } });
      put(S.same, { o: on(bk - 0.3), x: CX - 450 + d.dx, y: by - 84 + d.dy });
      const b = spHit(t, press + 0.35, 'heavy');
      put(S.bundle, { o: on(b), x: CX - 340 + d.dx, y: 310 + d.dy + lerp(60, 0, b), s: lerp(0.4, 1, b) * (1 + 0.012 * Math.sin(t * 2.2)), r: lerp(-6, 0, b) });
    },
  };
})();
