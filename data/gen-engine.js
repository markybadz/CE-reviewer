// Engine for the random-number question templates in generators.js: shared helpers, the template list,
// and flush(), which turns each new template into PER_TEMPLATE fresh questions and adds them to QUESTIONS.
// Templates are registered with GEN.add(id, subject, area, topic, syl, make, level).
(function () {
  const PER_TEMPLATE = 8;
  const SRC = "Random practice (new numbers each session)";
  const rnd = (a, b, step = 1) => { const n = Math.round((b - a) / step); return +(a + step * Math.floor(Math.random() * (n + 1))).toFixed(6); };
  const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const f = (x, d = 2) => Number(x).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const unit = (u) => (!u ? "" : ["%", "°", "″"].includes(u) ? u : " " + u);
  const rad = (deg) => (deg * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Numeric choices: correct answer plus distractors from likely mistakes; pads with scaled values if any collide.
  function num(ans, wrongs, d = 2, u = "") {
    const fm = (v) => f(v, d) + unit(u);
    const A = fm(ans), seen = new Set([A]), out = [];
    for (const w of wrongs) { if (!isFinite(w) || w === 0 && ans !== 0 && out.length > 1) continue; const s = fm(w); if (!seen.has(s)) { seen.add(s); out.push(s); } if (out.length === 3) break; }
    const fac = [0.8, 1.25, 1.5, 0.6, 1.75, 2, 0.5, 1.1, 0.9, 3];
    for (let k = 0; out.length < 3 && k < 50; k++) { const s = fm(ans * fac[k % fac.length] + Math.floor(k / fac.length)); if (!seen.has(s)) { seen.add(s); out.push(s); } }
    return text(A, out);
  }
  function text(A, wrongs) { const ch = shuffle([A, ...wrongs.slice(0, 3)]); return { choices: ch, answer: ch.indexOf(A) }; }
  const PA = (i, n) => (1 - Math.pow(1 + i, -n)) / i;
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const PSAD = "PSAD", HGE = "HGE", MS = "Mechanics & Strength", SD = "Structural Design", HY = "Hydraulics", GT = "Geotechnical";
  // ---- Figures: small inline SVG drawings (no image files, work offline, follow the light/dark theme) ----
  // fig.beam({ L, supports: [{x, type: "pin"|"roller"|"fixed"}], point: [{x, P, label}], udl: [{x1, x2, w, label}], spans: [..], over: [x...] })
  // Positions are in metres. Returns an <svg> string that app.js shows above the choices.
  const fig = (() => {
    const W = 360, X0 = 30, X1 = 330, Y = 96, INK = "currentColor", RED = "#c0392b";
    const t = (x, y, s, o = "") => `<text x="${x.toFixed(1)}" y="${y}" font-size="11" text-anchor="middle" fill="${INK}" ${o}>${s}</text>`;
    const wrap = (h, body) => `<svg class="figsvg" viewBox="0 0 ${W} ${h}" role="img" aria-label="Diagram for this question" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
    const arrow = (x, y1, y2, c = RED) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${c}" stroke-width="2"/><polygon points="${x},${y2} ${x - 4},${y2 - 8} ${x + 4},${y2 - 8}" fill="${c}"/>`;
    const dim = (xa, xb, y, s) => `<line x1="${xa}" y1="${y}" x2="${xb}" y2="${y}" stroke="${INK}" stroke-width="1"/><line x1="${xa}" y1="${y - 4}" x2="${xa}" y2="${y + 4}" stroke="${INK}"/><line x1="${xb}" y1="${y - 4}" x2="${xb}" y2="${y + 4}" stroke="${INK}"/>` + t((xa + xb) / 2, y - 4, s);
    const support = (x, type) => type === "fixed"
      ? `<line x1="${x}" y1="${Y - 22}" x2="${x}" y2="${Y + 22}" stroke="${INK}" stroke-width="3"/>` + [-18, -8, 2, 12].map((d) => `<line x1="${x}" y1="${Y + d + 6}" x2="${x + (x < 100 ? -8 : 8)}" y2="${Y + d + 12}" stroke="${INK}"/>`).join("")
      : type === "roller"
        ? `<polygon points="${x},${Y + 2} ${x - 9},${Y + 16} ${x + 9},${Y + 16}" fill="none" stroke="${INK}" stroke-width="1.5"/><circle cx="${x - 5}" cy="${Y + 19}" r="3" fill="none" stroke="${INK}"/><circle cx="${x + 5}" cy="${Y + 19}" r="3" fill="none" stroke="${INK}"/><line x1="${x - 13}" y1="${Y + 23}" x2="${x + 13}" y2="${Y + 23}" stroke="${INK}"/>`
        : `<polygon points="${x},${Y + 2} ${x - 9},${Y + 17} ${x + 9},${Y + 17}" fill="none" stroke="${INK}" stroke-width="1.5"/><line x1="${x - 13}" y1="${Y + 17}" x2="${x + 13}" y2="${Y + 17}" stroke="${INK}"/>${[-10, -4, 2, 8].map((d) => `<line x1="${x + d}" y1="${Y + 17}" x2="${x + d - 4}" y2="${Y + 22}" stroke="${INK}"/>`).join("")}`;
    const beam = ({ L, supports = [], point = [], udl = [], marks = [], over = 0 }) => {
      const tot = L + over, sx = (X1 - X0) / tot, px = (m) => X0 + m * sx;
      let s = `<line x1="${px(0)}" y1="${Y}" x2="${px(tot)}" y2="${Y}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
      for (const u of udl) {
        const a = px(u.x1), b = px(u.x2), n = Math.max(3, Math.round((b - a) / 18));
        s += `<line x1="${a}" y1="${Y - 30}" x2="${b}" y2="${Y - 30}" stroke="${RED}" stroke-width="1.5"/>`;
        for (let i = 0; i <= n; i++) s += arrow(a + (b - a) * i / n, Y - 30, Y - 5);
        s += t((a + b) / 2, Y - 36, u.label, `fill="${RED}"`);
      }
      const top = udl.length ? 76 : 50;
      for (const p of point) s += arrow(px(p.x), Y - top, Y - 4) + t(px(p.x), Y - top - 4, p.label, `fill="${RED}"`);
      for (const q of supports) s += support(px(q.x), q.type);
      supports.forEach((q, i) => { s += t(px(q.x), Y + 40, q.name || "ABCD"[i]); });
      let y = Y + 56;
      for (const m of marks) { s += dim(px(m.a), px(m.b), y, m.label); y += 16; }
      return wrap(y + 4, s);
    };
    // Parallel-chord truss: n panels of width p, depth h, equal loads P on the interior bottom joints, pin at left and roller at right.
    const truss = ({ n, p, h, P }) => {
      const Wt = 270, sx = Math.min(Wt / (n * p), 40), x0 = (W - n * p * sx) / 2, hh = Math.min(h * sx, 70), yb = 100, yt = yb - hh;
      let s = "";
      for (let i = 0; i <= n; i++) {
        const x = x0 + i * p * sx;
        s += `<line x1="${x}" y1="${yt}" x2="${x}" y2="${yb}" stroke="${INK}" stroke-width="1.5"/>`;
        if (i < n) { s += `<line x1="${x}" y1="${i % 2 ? yt : yb}" x2="${x + p * sx}" y2="${i % 2 ? yb : yt}" stroke="${INK}" stroke-width="1.5"/>`; }
        if (i > 0 && i < n) s += arrow(x, yb + 4, yb + 40) + t(x, yb + 52, P + " kN", `fill="${RED}"`);
      }
      s += `<line x1="${x0}" y1="${yt}" x2="${x0 + n * p * sx}" y2="${yt}" stroke="${INK}" stroke-width="3"/><line x1="${x0}" y1="${yb}" x2="${x0 + n * p * sx}" y2="${yb}" stroke="${INK}" stroke-width="3"/>`;
      const sup = (x, type) => (type === "roller" ? `<polygon points="${x},${yb} ${x - 8},${yb + 12} ${x + 8},${yb + 12}" fill="none" stroke="${INK}" stroke-width="1.5"/><circle cx="${x}" cy="${yb + 15}" r="3" fill="none" stroke="${INK}"/>` : `<polygon points="${x},${yb} ${x - 8},${yb + 13} ${x + 8},${yb + 13}" fill="none" stroke="${INK}" stroke-width="1.5"/>`);
      s += sup(x0, "pin") + sup(x0 + n * p * sx, "roller");
      s += t(x0 - 12, yb + 10, "A") + t(x0 + n * p * sx + 12, yb + 10, "B");
      s += dim(x0, x0 + p * sx, yb + 72, p + " m") + `<text x="${x0 + n * p * sx + 6}" y="${(yt + yb) / 2 + 4}" font-size="11" fill="${INK}">${h} m</text>`;
      return wrap(yb + 84, s);
    };
    return { beam, truss };
  })();
  const T = [];
  let built = 0;
  const add = (id, subject, area, topic, syl, make, level) => T.push({ id, subject, area, topic, syl, make, level });
  // Fix templates that return a peso amount: prefix the choices.
  function build(t) {
    let g = null;
    for (let tries = 0; !g && tries < 20; tries++) g = t.make();
    if (g.unitPrefix) { g.choices = g.choices.map((c) => g.unitPrefix + c); delete g.unitPrefix; }
    return g;
  }
  const makeGeneratedQuestion = (t, k) => ({ id: `gen-${t.id}-${k}`, subject: t.subject, area: t.area, topic: t.topic, syl: t.syl, srcType: SRC, difficulty: t.difficulty, generated: true, ...build(t) });
  // Build questions for every template added since the last flush.
  function flush(levels) {
    for (; built < T.length; built++) {
      const t = T[built];
      t.difficulty = t.level || (levels && levels.easy.split(" ").includes(t.id) ? "easy" : levels && levels.hard.split(" ").includes(t.id) ? "hard" : "medium");
      if (!window.QUESTIONS) continue;
      for (let k = 1; k <= PER_TEMPLATE; k++) { try { window.QUESTIONS.push(makeGeneratedQuestion(t, k)); } catch (e) { console.warn("generator failed", t.id, e); } }
    }
  }
  window.GENERATORS = T;
  window.makeGeneratedQuestion = makeGeneratedQuestion;
  window.GEN = { add, flush, h: { rnd, pickOne, f, unit, rad, deg, shuffle, num, text, PA, fact, PSAD, HGE, MS, SD, HY, GT, fig } };
})();
