// Wires sting, chapter cards and narration shots into scenes. Each runs [s, e) with push transitions
// (enter from the right, leave to the left) unless the builder sets noPush: true and handles its own entry/exit.
// S fields given to every shot: s (scene start = voice start − 0.3), e (next scene start), a (voice start),
// len (voice length), end (slot end incl. hold), beats (absolute times where each later sentence starts), text, idx.
(() => {
  const { W, sp, spHit, put, scene } = C;
  const { PH, CH } = FX;
  const EV = [{ k: 'sting', s: 0 }];
  CH.forEach((c, j) => { if (j !== 1) EV.push({ k: 'chap', s: c.at, c }); });
  PH.forEach((p, i) => EV.push({ k: 'line', s: p.at - 0.3, i }));
  EV.sort((a, b) => a.s - b.s);
  EV.forEach((ev, n) => { ev.e = n + 1 < EV.length ? EV[n + 1].s : C.DUR; });
  const blank = { build() {}, run() {} };
  EV.forEach((ev, n) => {
    const def = ev.k === 'line' ? (L[ev.i] || blank) : (SH[ev.k] || blank);
    const first = n === 0, last = n === EV.length - 1, own = !!def.noPush;
    scene({
      name: ev.k + (ev.i ?? ''), from: ev.s, to: ev.e, pre: first || own ? 0 : 0.45, post: last || own ? 0 : 0.55,
      build(root, S) {
        S.s = ev.s; S.e = ev.e; S.c = ev.c; S.idx = ev.i;
        if (ev.k === 'line') { const p = PH[ev.i]; S.a = p.at; S.len = p.len; S.end = p.end; S.text = p.text; S.beats = (p.beats || []).map(b => p.at + b); }
        def.build(root, S);
      },
      run(t, b, S) {
        if (!own) {
          const enter = first ? 1 : spHit(t, S.s - 0.35, 'default'), leave = last ? 0 : sp(t, S.e - 0.35, 'default');
          put(S.root, { x: W * (1 - enter) - W * leave, css: { zIndex: String(n) } });
        } else put(S.root, { css: { zIndex: String(n) } });
        def.run(t, S);
      },
      after: def.after ? (t, b, S) => def.after(t, S) : undefined,
    });
  });
  C.start();
})();
