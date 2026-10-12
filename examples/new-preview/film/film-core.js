// New Preview · v6 · shared core. Loads after tools/engine/{core,type}.js and data.js, before shots/*.js and wire.js.
// Exposes window.FX (helpers + shared props) and window.L (narration-shot builders, filled by shots/*.js),
// window.SH (sting / chapter-card builders). See ../SHOT-API.md for the contract every shot file follows.
(() => {
  const { W, H, sp, spHit, clamp, lerp, el, reg, put, hooks, noise1, mulberry32, seg, trkObj } = C;
  const CX = W / 2, CY = H / 2, NS = 'http://www.w3.org/2000/svg';
  C.fonts = ['600 40px "Material Symbols Rounded"', '800 100px Manrope', '700 40px Manrope', '600 40px Manrope', '500 40px Manrope'];
  const PH = window.PH, CH = window.CH;
  const NZ = Array.from({ length: 64 }, (_, i) => noise1(3000 + i));
  const drift = (i, t, a = 4) => ({ dx: NZ[i % 64](t * 0.35 + i) * a, dy: NZ[(i + 17) % 64](t * 0.3 + i * 2) * a });
  const on = v => (v > 0.001 ? 1 : 0);
  const box = (p, cls, style, html = '') => reg(el('div', { class: 'abs ' + cls, style }, p, html), { o: 0 });
  const svg = (tag, a, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const fullSvg = (p) => { const s = svg('svg', { width: W, height: H }, p); s.style.cssText = 'position:absolute;left:0;top:0;overflow:visible'; return s; };
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const LOGO = '../../../assets/brand/wm-logo.svg', MARK = '../../../assets/brand/wm-mark.svg';

  // words spring up and the line lifts out as one unit (no hard mask, no half words)
  function cap(root, text, o = {}) {
    const L = TYPE.line(root, text, { y: o.y ?? 800, size: o.size ?? 104, color: o.color, accent: o.accent });
    if (o.x == null) { L.el.style.left = '0px'; L.el.style.width = W + 'px'; L.el.style.textAlign = 'center'; } else L.el.style.left = o.x + 'px';
    return L;
  }
  function hold(t, L, t0, out, step = 0.12, preset = 'heavy') {
    const lift = out == null ? 0 : sp(t, out, 'default');
    L.words.forEach((w, i) => {
      const e = spHit(t, t0 + i * step, preset);
      put(w, { y: L.size * (0.32 * (1 - e) - 0.5 * lift), o: clamp(e * 1.6) * (1 - clamp(lift * 1.4)), hide: e < 0.001 || lift > 0.999 });
    });
  }

  // ───────────── worlds: dark (before) and light (after), wave lines + dot grid, wave wipe at the flip
  const FLIP = CH[1].at + 0.2;
  function world(parent, dark, seed) {
    const r = mulberry32(seed);
    el('div', { class: 'layer', style: `background:${dark ? 'radial-gradient(ellipse at 30% 20%, #13243c 0%, #0b1422 60%)' : 'radial-gradient(ellipse at 70% 10%, #ffffff 0%, #eef4fb 65%)'}` }, parent);
    const grid = reg(el('div', { class: 'abs', style: `width:${W + 80}px;height:${H + 80}px;background-image:radial-gradient(${dark ? 'rgba(120,170,230,.16)' : 'rgba(23,148,239,.16)'} 1.6px, transparent 1.8px);background-size:40px 40px` }, parent));
    const glow = reg(el('div', { class: 'abs', style: `width:1400px;height:1400px;border-radius:50%;background:radial-gradient(circle, ${dark ? 'rgba(23,148,239,.22)' : 'rgba(23,148,239,.10)'} 0%, rgba(0,0,0,0) 65%)` }, parent));
    const s = fullSvg(parent);
    const lines = Array.from({ length: 6 }, (_, k) => svg('path', { fill: 'none', stroke: dark ? `rgba(69,170,244,${0.10 + k * 0.03})` : `rgba(23,148,239,${0.07 + k * 0.025})`, 'stroke-width': 2 + k * 0.6 }, s));
    const ph = lines.map(() => r() * 6);
    el('div', { class: 'vignette', style: `background:radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, ${dark ? 'rgba(0,0,0,.5)' : 'rgba(40,70,110,.10)'} 100%)` }, parent);
    return { grid, glow, lines, ph };
  }
  function drawWorld(Wd, t) {
    put(Wd.grid, { x: -((t * 8) % 40), y: -((t * 5) % 40) });
    put(Wd.glow, { x: 300 + 260 * Math.sin(t * 0.13), y: -380 + 120 * Math.cos(t * 0.17) });
    Wd.lines.forEach((p, k) => {
      const base = H * (0.62 + k * 0.065), amp = 26 + k * 9, f = 0.0021 + k * 0.0003, sp2 = 0.5 + k * 0.08;
      let d = '';
      for (let x = -40; x <= W + 40; x += 48) d += (x < 0 ? 'M' : 'L') + x + ',' + (base + amp * Math.sin(x * f + t * sp2 + Wd.ph[k]) + 14 * Math.sin(x * f * 2.3 - t * 0.7)).toFixed(1);
      p.setAttribute('d', d);
    });
  }
  const darkL = el('div', { class: 'layer' }, C.stage), lightL = reg(el('div', { class: 'layer' }, C.stage), { clip: 'inset(0 100% 0 0)' });
  const darkW = world(darkL, true, 5), lightW = world(lightL, false, 9);
  const wipePath = (u) => {
    const fx = lerp(-260, W + 260, u); let d = `M -10 -10 L ${fx.toFixed(1)} -10 `;
    for (let y = 0; y <= H + 40; y += 40) d += `L ${(fx + 90 * Math.sin(y * 0.006 + u * 6)).toFixed(1)} ${y} `;
    return `path('${d} L -10 ${H + 20} Z')`;
  };
  hooks.before.push((t) => {
    drawWorld(darkW, t); drawWorld(lightW, t);
    const u = clamp((t - FLIP) / 1.1); const e = C.ease.inOut(u);
    put(lightL, { clip: u <= 0 ? 'inset(0 100% 0 0)' : u >= 1 ? 'none' : wipePath(e) });
  });
  const isDark = s => s < FLIP + 0.6;

  // ───────────── shared props
  function cursor(p) { const c = box(p, '', 'width:56px;height:56px;z-index:50', `<svg viewBox="0 0 24 24" width="56" height="56"><path d="M4 2l16 9-7 2-3 7z" fill="#0f1b2b" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`); c.dataset.qa = 'overlay'; return c; }
  // Recreated WaveMaker Studio header. h.pl = play button, h.ca = caret (dropdown) button.
  // To aim a cursor at them, measure in an after() hook with C.rectOf(h.ca) — never hard-code their position.
  function studioHeader(p, w = 1500) {
    const h = box(p, 'st', `width:${w}px;height:96px;border-radius:22px;background:var(--st-head);display:flex;align-items:center;padding:0 34px;gap:30px;box-shadow:0 40px 80px -30px rgba(0,0,0,.7);border:1px solid #3a3a3a`);
    h.innerHTML = `<img src="${MARK}" style="width:52px;height:52px"><div style="line-height:1.1"><div style="color:#fff;font-weight:700;font-size:26px">temp</div><div style="font-size:20px">master</div></div>
      <div style="display:flex;gap:10px;margin-left:30px;font-size:24px"><span style="background:#1f1f1f;color:#fff;padding:10px 18px;border-radius:10px">Canvas</span><span style="padding:10px 14px">Markup</span><span style="padding:10px 14px">Variables</span>
      <span style="border:2px solid #7d6cf0;color:#fff;padding:8px 16px;border-radius:10px">Studio</span><span style="padding:10px 14px">AI</span></div>
      <div style="margin-left:auto;display:flex;align-items:center;gap:30px">
        <div class="pg" style="display:flex;align-items:center;border:2px solid #6a6a6a;border-radius:999px;height:56px">
          <div class="pl" style="width:70px;height:52px;display:flex;align-items:center;justify-content:center;border-radius:999px 0 0 999px">${ic("play_arrow", 36, "#e6e6e6")}</div>
          <div style="width:2px;height:34px;background:#6a6a6a"></div>
          <div class="ca" style="width:52px;height:52px;display:flex;align-items:center;justify-content:center;border-radius:0 999px 999px 0">${ic("expand_more", 32, "#cfcfcf")}</div></div>
        ${ic("account_tree", 38, "#cfcfcf", 0)}
        ${ic("more_vert", 38, "#cfcfcf")}
        <div style="width:58px;height:58px;border-radius:50%;background:#7ba05b;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:24px">RR</div></div>`;
    h.pl = reg(h.querySelector('.pl')); h.ca = reg(h.querySelector('.ca'));
    return h;
  }
  // Studio's caret menu (exact Studio colours: #191919 menu, #e6e6e6 text)
  function rebuildMenu(p) {
    return box(p, '', 'width:340px;height:76px;border-radius:12px;background:var(--st-menu);color:#e6e6e6;display:flex;align-items:center;gap:16px;padding:0 24px;font-size:28px;box-shadow:0 20px 40px -10px rgba(0,0,0,.6)',
      ic('restart_alt', 36, '#e6e6e6') + 'Rebuild Preview');
  }
  function phone(p, scale = 1) {
    const f = box(p, '', `width:${420 * scale}px;height:${820 * scale}px;border-radius:${46 * scale}px;background:#fff;overflow:hidden;box-shadow:0 0 0 ${10 * scale}px #1b1b1f,0 50px 90px -30px rgba(0,0,0,.6)`);
    f.innerHTML = `<div style="height:${96 * scale}px;display:flex;align-items:center;gap:${26 * scale}px;padding:0 ${28 * scale}px;border-bottom:1px solid #eee">
        ${ic("menu", 34 * scale, "#333")}<span class="tt" style="font-weight:800;font-size:${28 * scale}px;color:#222">Main</span></div>
      <div class="bd" style="padding:${30 * scale}px ${28 * scale}px">
        <div style="height:${150 * scale}px;border-radius:${22 * scale}px;background:linear-gradient(135deg,#d9ecfd,#eef6ff)"></div>
        <div style="display:flex;gap:${18 * scale}px;margin-top:${22 * scale}px"><div style="flex:1;height:${110 * scale}px;border-radius:${18 * scale}px;background:#f1f4f8"></div><div style="flex:1;height:${110 * scale}px;border-radius:${18 * scale}px;background:#f1f4f8"></div></div>
        <div class="btn" style="margin-top:${34 * scale}px;height:${90 * scale}px;border-radius:${22 * scale}px;background:#1794EF;color:#fff;font-weight:800;font-size:${30 * scale}px;display:flex;align-items:center;justify-content:center">Book now</div>
        <div class="stub" data-qa="overlay" style="position:absolute;left:0;right:0;top:${96 * scale}px;bottom:${110 * scale}px;background:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:${20 * scale}px;color:#4b5b70;font-weight:700;font-size:${26 * scale}px">
          <svg class="sp" width="${60 * scale}" height="${60 * scale}" viewBox="0 0 46 46"><circle cx="23" cy="23" r="18" stroke="#e3ecf6" stroke-width="6" fill="none"/><path d="M23 5a18 18 0 0 1 18 18" stroke="#1794EF" stroke-width="6" fill="none" stroke-linecap="round"/></svg><span>Building this page…</span></div></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:${110 * scale}px;border-top:1px solid #eee;display:flex;justify-content:space-around;align-items:center;font-size:${20 * scale}px;color:#555">
        <span>Home</span><span>Analytics</span><span>Alerts</span><span>Settings</span></div>
      <div class="toast" data-qa="overlay" style="position:absolute;left:${24 * scale}px;right:${24 * scale}px;top:${18 * scale}px;height:${70 * scale}px;border-radius:${18 * scale}px;background:#0f1b2b;color:#fff;display:flex;align-items:center;gap:${14 * scale}px;padding:0 ${22 * scale}px;font-weight:700;font-size:${24 * scale}px">
        <span style="width:${30 * scale}px;height:${30 * scale}px;border-radius:50%;background:#14b37d;display:flex;align-items:center;justify-content:center">${ic("check", 22 * scale, "#fff")}</span>Preview ready</div>`;
    f.btn = reg(f.querySelector('.btn')); f.toast = reg(f.querySelector('.toast'), { o: 0 }); f.stub = reg(f.querySelector('.stub')); f.sp = reg(f.querySelector('.sp')); f.tt = reg(f.querySelector('.tt'));
    return f;
  }
  const chip = (p, text, bg, fgc = '#fff', fs = 34) => box(p, 'chip', `height:${fs * 2.2}px;font-size:${fs}px;background:${bg};color:${fgc}`, text);

  // ───────────── palette (semantic, keep consistent across shots)
  const COL = {
    wm: '#1794EF', wmDeep: '#097FD5', wmMid: '#2A73CA', wmLight: '#45AAF4',   // WaveMaker-owned (built-ins, platform)
    yours: '#14b37d',      // the developer's own code / their edit
    pkg: '#f0a020',        // packages the developer added
    old: '#8a9bb2',        // old preview / cold / before
    warn: '#ef4f5a',       // limit, cap, stuck
    ink: '#0f1b2b', ink2: '#4b5b70', snow: '#eef4fb', paper: '#ffffff',
  };

  // font icon (Material Symbols Rounded), coloured from COL by the caller
  const ic = (name, size = 36, color = 'currentColor', fill = 1) => `<span class="ic" style="font-size:${size}px;color:${color};font-variation-settings:'FILL' ${fill},'wght' 600,'GRAD' 0,'opsz' 40">${name}</span>`;

  window.FX = { ic, CX, CY, NS, PH, CH, FLIP, COL, LOGO, MARK, drift, on, box, svg, fullSvg, fmt, cap, hold, isDark,
    cursor, studioHeader, rebuildMenu, phone, chip };
  window.L = [];
  window.SH = {};

  // ───────────── sting (kept from v5)
  SH.sting = {
    build(r, S) {
      S.mark = box(r, '', 'width:200px;height:200px', `<img src="${MARK}" style="width:100%;height:100%;filter:brightness(0) invert(1)">`);
      S.word = box(r, '', 'width:720px;height:150px', `<img src="${LOGO}" style="width:100%;height:100%">`);
      S.np = box(r, 'big', `font-size:150px;color:#fff;width:${W}px;text-align:center`, 'NEW PREVIEW');
      S.sub = box(r, '', `font-size:40px;font-weight:700;color:#8fc6f7;width:${W}px;text-align:center;letter-spacing:.3em`, 'REACT NATIVE STUDIO');
    },
    run(t, S) {
      const m = spHit(t, 0.15, 'heavy'), w = sp(t, 1.0, 'default'), up = sp(t, 1.6, 'default'), n = spHit(t, 1.9, 'heavy'), s2 = sp(t, 2.4, 'default');
      const mk = sp(t, 0.6, 'default'), hand = t > 0.95;
      put(S.mark, { o: on(m) * (hand ? 0 : 1), x: lerp(CX - 100, CX - 360 - 28, mk), y: lerp(CY - 160, CY - 135 - 25, mk), s: lerp(.2, 1, m) * lerp(1, 0.75, mk), r: lerp(-120, 0, m) });
      put(S.word, { o: hand ? 1 : 0, x: CX - 360, y: CY - 135 - 200 * up, s: 1 - .45 * up, clip: `inset(-5% ${(80 * (1 - w)).toFixed(1)}% -5% 0)`, css: { filter: 'brightness(0) invert(1)' } });
      put(S.np, { o: on(n), y: CY - 40 + lerp(80, 0, n), s: lerp(1.3, 1, n), css: { letterSpacing: lerp(.2, -.04, n).toFixed(3) + 'em' } });
      put(S.sub, { o: on(s2), y: CY + 140, clip: `inset(-10% ${(50 * (1 - s2)).toFixed(1)}% -10% ${(50 * (1 - s2)).toFixed(1)}%)` });
    },
  };
  // default chapter card (v5); shots/chap.js may replace SH.chap
  SH.chap = {
    build(r, S) {
      const c = S.c, dark = isDark(S.s), col = dark ? '#eef4fb' : '#0f1b2b';
      S.num = box(r, 'big', `font-size:420px;color:transparent;-webkit-text-stroke:4px ${dark ? 'rgba(69,170,244,.75)' : 'rgba(23,148,239,.8)'}`, c.n);
      S.t = cap(r, c.title, { y: CY + 40, size: c.title.length > 18 ? 96 : 120, color: col });
      S.bar = box(r, '', 'width:520px;height:10px;border-radius:5px;background:linear-gradient(90deg,#097FD5,#45AAF4)');
    },
    run(t, S) {
      const n = spHit(t, S.s, 'heavy');
      put(S.num, { o: on(n), x: CX - 260 + lerp(-300, 0, n), y: CY - 380 });
      hold(t, S.t, S.s + 0.15, null, 0.1);
      const b = sp(t, S.s + 0.35, 'default');
      put(S.bar, { o: on(b), x: CX - 260, y: CY + 220, sx: Math.max(.001, b), css: { transformOrigin: '0 50%' } });
    },
  };
})();
