// Random-number question templates. Each template picks realistic inputs, computes the answer and
// common-mistake distractors in code, and writes the worked solution with the actual numbers.
// Every page load makes a fresh set (PER_TEMPLATE items per template) and adds them to QUESTIONS.
(function () {
  const PER_TEMPLATE = 4;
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
  const T = [];
  const add = (id, subject, area, topic, syl, make) => T.push({ id, subject, area, topic, syl, make });
  const PA = (i, n) => (1 - Math.pow(1 + i, -n)) / i;

  // ---------------- MSTE: Mathematics & Economy ----------------
  add("cmpd", "MSTE", "Engineering Economy", "Engineering Economy – Compound Interest", "Math 7.2", () => {
    const P = rnd(5000, 100000, 1000), r = rnd(4, 12, 0.5), n = rnd(3, 15), F = P * Math.pow(1 + r / 100, n);
    return { q: `₱${f(P, 0)} is deposited at ${r}% compounded annually. How much is in the account after ${n} years?`,
      ...num(F, [P * (1 + r / 100 * n), P * Math.pow(1 + r / 100, n - 1), P * Math.exp(r / 100 * n)], 2, ""), solution: `F = P(1 + i)ⁿ = ${f(P, 0)}(1 + ${r / 100})^${n} = ₱${f(F)}` , unitPrefix: "₱" };
  });
  add("eff", "MSTE", "Engineering Economy", "Engineering Economy – Effective Rate", "Math 7.2", () => {
    const r = rnd(6, 18, 1), m = pickOne([2, 4, 12]), e = (Math.pow(1 + r / 100 / m, m) - 1) * 100, nm = { 2: "semiannually", 4: "quarterly", 12: "monthly" }[m];
    return { q: `What is the effective annual rate of ${r}% compounded ${nm}?`, ...num(e, [r, (Math.exp(r / 100) - 1) * 100, r * (1 + 1 / m)], 3, "%"),
      solution: `i_eff = (1 + ${r}%/${m})^${m} − 1 = ${f(e, 3)}%` };
  });
  add("annuity", "MSTE", "Engineering Economy", "Engineering Economy – Annuity", "Math 7.2", () => {
    const A = rnd(2000, 50000, 500), i = rnd(4, 12, 1) / 100, n = rnd(5, 20), P = A * PA(i, n);
    return { q: `Find the present worth of ₱${f(A, 0)} paid at the end of each year for ${n} years at ${f(i * 100, 0)}% interest.`,
      ...num(P, [A * n, P * (1 + i), A * PA(i, n - 1)], 2), solution: `P = A[1 − (1 + i)⁻ⁿ]/i = ${f(A, 0)} × ${f(PA(i, n), 4)} = ₱${f(P)}`, unitPrefix: "₱" };
  });
  add("sl", "MSTE", "Engineering Economy", "Engineering Economy – Depreciation", "Math 7.1", () => {
    const C = rnd(100000, 2000000, 50000), S = Math.round(C * rnd(5, 20) / 100 / 1000) * 1000, n = rnd(5, 15), k = rnd(2, n - 1), BV = C - (C - S) / n * k;
    return { q: `Equipment costs ₱${f(C, 0)}, lasts ${n} years and has a salvage value of ₱${f(S, 0)}. Using straight-line depreciation, what is its book value after ${k} years?`,
      ...num(BV, [C - C / n * k, (C - S) / n * k, C - (C - S) / n * (k + 1)], 2), solution: `d = (C − S)/n = ${f((C - S) / n)}. BV = C − kd = ${f(C, 0)} − ${k}(${f((C - S) / n)}) = ₱${f(BV)}`, unitPrefix: "₱" };
  });
  add("syd", "MSTE", "Engineering Economy", "Engineering Economy – Depreciation", "Math 7.1", () => {
    const C = rnd(100000, 1000000, 10000), S = Math.round(C * 0.1 / 1000) * 1000, n = rnd(4, 10), k = rnd(1, n), sy = n * (n + 1) / 2, D = (C - S) * (n - k + 1) / sy;
    return { q: `An asset costs ₱${f(C, 0)} with ₱${f(S, 0)} salvage after ${n} years. Using sum-of-years'-digits, find the depreciation in year ${k}.`,
      ...num(D, [(C - S) * k / sy, (C - S) / n, C * (n - k + 1) / sy], 2), solution: `SYD = n(n + 1)/2 = ${sy}. D_${k} = (C − S)(n − k + 1)/SYD = ${f(C - S, 0)} × ${n - k + 1}/${sy} = ₱${f(D)}`, unitPrefix: "₱" };
  });
  add("ap", "MSTE", "Mathematics", "Algebra – Arithmetic Progression", "Math 1.11", () => {
    const a = rnd(1, 20), d = rnd(2, 9), n = rnd(10, 40), S = n / 2 * (2 * a + (n - 1) * d);
    return { q: `Find the sum of the first ${n} terms of the arithmetic progression ${a}, ${a + d}, ${a + 2 * d}, …`,
      ...num(S, [n / 2 * (2 * a + n * d), n * (a + (n - 1) * d), n / 2 * (a + (n - 1) * d)], 0), solution: `S = (n/2)[2a + (n − 1)d] = (${n}/2)[2(${a}) + ${n - 1}(${d})] = ${f(S, 0)}` };
  });
  add("gp", "MSTE", "Mathematics", "Algebra – Geometric Progression", "Math 1.11", () => {
    const a = rnd(1, 6), r = rnd(2, 4), n = rnd(5, 9), an = a * Math.pow(r, n - 1);
    return { q: `The first term of a geometric progression is ${a} and the common ratio is ${r}. What is the ${n}th term?`,
      ...num(an, [a * Math.pow(r, n), a * Math.pow(r, n - 2), a * r * (n - 1)], 0), solution: `aₙ = a·rⁿ⁻¹ = ${a}(${r})^${n - 1} = ${f(an, 0)}` };
  });
  add("cosine", "MSTE", "Mathematics", "Trigonometry – Solution of Triangles", "Math 2.3", () => {
    const a = rnd(5, 30), b = rnd(5, 30), C = rnd(30, 140, 5), c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad(C)));
    return { q: `Two sides of a triangle are ${a} m and ${b} m with an included angle of ${C}°. Find the third side.`,
      ...num(c, [Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(rad(C))), Math.sqrt(a * a + b * b), Math.abs(a - b) + c / 3], 2, "m"),
      solution: `c² = a² + b² − 2ab cos C = ${a}² + ${b}² − 2(${a})(${b})cos ${C}° = ${f(c * c)} → c = ${f(c)} m` };
  });
  add("height", "MSTE", "Mathematics", "Trigonometry – Heights & Distances", "Math 2.3", () => {
    const A1 = rnd(20, 35), A2 = rnd(A1 + 10, 60), d = rnd(30, 150, 10), h = d / (1 / Math.tan(rad(A1)) - 1 / Math.tan(rad(A2)));
    return { q: `The angle of elevation of a tower top is ${A1}°. After walking ${d} m toward it on level ground, the angle is ${A2}°. How tall is the tower?`,
      ...num(h, [d * Math.tan(rad(A2 - A1)), d * Math.tan(rad(A1)), d / (Math.tan(rad(A2)) - Math.tan(rad(A1)))], 2, "m"),
      solution: `h(cot ${A1}° − cot ${A2}°) = ${d} → h = ${d}/(${f(1 / Math.tan(rad(A1)), 4)} − ${f(1 / Math.tan(rad(A2)), 4)}) = ${f(h)} m` };
  });
  add("ptline", "MSTE", "Mathematics", "Analytic Geometry – Lines", "Math 3.4", () => {
    const [A, B] = pickOne([[3, 4], [5, 12], [8, 6], [12, 5], [6, 8]]), C = rnd(-30, 30), x = rnd(-8, 8), y = rnd(-8, 8), Lr = Math.hypot(A, B), d = Math.abs(A * x + B * y + C) / Lr;
    return { q: `Find the distance from the point (${x}, ${y}) to the line ${A}x + ${B}y ${C < 0 ? "−" : "+"} ${Math.abs(C)} = 0.`,
      ...num(d, [Math.abs(A * x + B * y + C), Math.abs(A * x + B * y - C) / Lr, Math.abs(A * x + B * y + C) / (A + B)], 2),
      solution: `d = |Ax₀ + By₀ + C|/√(A² + B²) = |${A * x + B * y + C}|/${Lr} = ${f(d)}` };
  });
  add("circle", "MSTE", "Mathematics", "Analytic Geometry – Circles", "Math 3.5", () => {
    const h = rnd(-6, 6), k = rnd(-6, 6), r = rnd(2, 9), D = -2 * h, E = -2 * k, F = h * h + k * k - r * r;
    const s = (v, t) => (v === 0 ? "" : ` ${v < 0 ? "−" : "+"} ${Math.abs(v)}${t}`);
    return { q: `Find the radius of the circle x² + y²${s(D, "x")}${s(E, "y")}${s(F, "")} = 0.`,
      ...num(r, [r * r, Math.sqrt(Math.abs(F)), Math.sqrt(h * h + k * k + Math.abs(F))], 2),
      solution: `Center (−D/2, −E/2) = (${h}, ${k}). r = √(h² + k² − F) = √(${h * h} + ${k * k} − (${F})) = ${f(r)}` };
  });
  add("roots", "MSTE", "Mathematics", "Algebra – Roots of Equations", "Math 1.8", () => {
    const a = rnd(1, 5), r1 = rnd(-6, 6), r2 = rnd(-6, 6), b = -a * (r1 + r2), c = a * r1 * r2, s = r1 * r1 + r2 * r2;
    return { q: `If r and s are the roots of ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = 0, find r² + s².`,
      ...num(s, [(r1 + r2) ** 2, s + 2 * r1 * r2 * 2, (r1 + r2) ** 2 + 2 * r1 * r2], 0),
      solution: `r + s = −b/a = ${r1 + r2}, rs = c/a = ${r1 * r2}. r² + s² = (r + s)² − 2rs = ${(r1 + r2) ** 2} − ${2 * r1 * r2} = ${s}` };
  });
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  add("ncr", "MSTE", "Mathematics", "Combinations", "Math 6.6", () => {
    const n = rnd(6, 14), r = rnd(2, 5), C = fact(n) / (fact(r) * fact(n - r));
    return { q: `In how many ways can a committee of ${r} be chosen from ${n} people?`, ...num(C, [C * fact(r), n * r, fact(n) / fact(n - r + 1)], 0),
      solution: `C(${n},${r}) = ${n}!/(${r}!·${n - r}!) = ${f(C, 0)}. (Order doesn't matter; arrangements would be P(${n},${r}) = ${f(C * fact(r), 0)})` };
  });
  add("binom", "MSTE", "Mathematics", "Probability – Binomial", "Math 6.6", () => {
    const n = rnd(4, 10), k = rnd(1, n - 1), p = rnd(0.1, 0.6, 0.05), C = fact(n) / (fact(k) * fact(n - k)), P = C * Math.pow(p, k) * Math.pow(1 - p, n - k);
    return { q: `Each item has a ${f(p * 100, 0)}% chance of being defective. In a sample of ${n}, what is the probability that exactly ${k} are defective?`,
      ...num(P, [Math.pow(p, k) * Math.pow(1 - p, n - k), C * Math.pow(p, k), k / n], 4),
      solution: `P = C(${n},${k}) p^${k}(1 − p)^${n - k} = ${C}(${p})^${k}(${f(1 - p, 2)})^${n - k} = ${f(P, 4)}` };
  });
  add("box", "MSTE", "Mathematics", "Differential Calculus – Maxima & Minima", "Math 4.1.3", () => {
    const a = rnd(12, 60, 6), x = a / 6, V = x * (a - 2 * x) ** 2;
    return { q: `Equal squares are cut from the corners of a ${a} cm × ${a} cm sheet to make an open box. Find the maximum volume.`,
      ...num(V, [(a / 4) * (a / 2) ** 2, (a / 3) * (a / 3) ** 2, (a / 8) * (0.75 * a) ** 2], 0, "cm³"),
      solution: `V = x(${a} − 2x)². dV/dx = (${a} − 2x)(${a} − 6x) = 0 → x = ${a}/6 = ${f(x, 1)} cm. V = ${f(x, 1)}(${f(a - 2 * x, 1)})² = ${f(V, 0)} cm³` };
  });
  add("integral", "MSTE", "Mathematics", "Integral Calculus", "Math 4.2.3", () => {
    const c = rnd(1, 6), n = rnd(1, 4), a = rnd(0, 2), b = rnd(a + 1, a + 4), I = c * (b ** (n + 1) - a ** (n + 1)) / (n + 1);
    return { q: `Find the area under y = ${c}x${n > 1 ? "^" + n : ""} from x = ${a} to x = ${b}.`,
      ...num(I, [c * (b ** n - a ** n), c * (b ** (n + 1) - a ** (n + 1)) / n, c * b ** (n + 1) / (n + 1) + a], 3),
      solution: `A = ∫ ${c}x^${n} dx = ${c}x^${n + 1}/${n + 1} from ${a} to ${b} = ${c}(${b ** (n + 1)} − ${a ** (n + 1)})/${n + 1} = ${f(I, 3)}` };
  });
  add("cool", "MSTE", "Mathematics", "Differential Equations – Applications", "Math 5.1.6", () => {
    const Ta = rnd(20, 30), T0 = rnd(80, 100, 5), t1 = rnd(5, 20, 5), T1 = rnd(Ta + 25, T0 - 10, 5), T2 = rnd(Ta + 5, T1 - 10, 5);
    const k = Math.log((T0 - Ta) / (T1 - Ta)) / t1, t2 = Math.log((T0 - Ta) / (T2 - Ta)) / k;
    return { q: `A body at ${T0}°C is placed in a room at ${Ta}°C and cools to ${T1}°C in ${t1} min. When will it reach ${T2}°C? (Newton's law of cooling)`,
      ...num(t2, [t1 * (T0 - T2) / (T0 - T1), t2 - t1, Math.log(T0 / T2) / (Math.log(T0 / T1) / t1)], 2, "min"),
      solution: `T − ${Ta} = ${T0 - Ta}e^(−kt). k = ln(${T0 - Ta}/${T1 - Ta})/${t1} = ${f(k, 5)}. t = ln(${T0 - Ta}/${T2 - Ta})/k = ${f(t2)} min` };
  });
  add("growth", "MSTE", "Mathematics", "Algebra – Exponential Growth", "Math 1.10", () => {
    const d = rnd(10, 40), m = pickOne([3, 4, 5, 10]), t = d * Math.log(m) / Math.log(2);
    return { q: `A population grows exponentially and doubles every ${d} years. How long does it take to become ${m} times as large?`,
      ...num(t, [d * m / 2, d * (m - 1), d * Math.log10(m)], 2, "years"), solution: `t = d·ln(${m})/ln 2 = ${d}(${f(Math.log(m), 4)})/0.6931 = ${f(t)} years` };
  });
  // ---------------- MSTE: Surveying ----------------
  add("tempcorr", "MSTE", "Surveying", "Surveying – Taping Corrections", "Surv 2.1.2", () => {
    const L = rnd(200, 1200, 10), Ts = 20, T = rnd(25, 42), c = 11.6e-6 * (T - Ts) * L;
    return { q: `A steel tape standardized at ${Ts}°C is used at ${T}°C to measure a line recorded as ${f(L, 3)} m. α = 11.6 × 10⁻⁶/°C. Find the true length.`,
      ...num(L + c, [L - c, L + c * 2, L + 11.6e-6 * T * L], 3, "m"), solution: `C = αL(T − Ts) = 11.6×10⁻⁶(${L})(${T - Ts}) = ${f(c, 4)} m (tape expanded, so add). True = ${f(L + c, 3)} m` };
  });
  add("sag", "MSTE", "Surveying", "Surveying – Taping Corrections", "Surv 2.1.2", () => {
    const w = rnd(0.2, 0.8, 0.05), L = pickOne([20, 30, 50]), P = rnd(50, 150, 10), c = w * w * L ** 3 / (24 * P * P);
    return { q: `A ${L} m tape weighing ${f(w, 2)} N/m is supported only at its ends under a ${P} N pull. Find the sag correction.`,
      ...num(c, [w * w * L ** 3 / (8 * P * P), w * L ** 3 / (24 * P * P), w * w * L ** 2 / (24 * P * P)], 4, "m"), solution: `C_s = w²L³/(24P²) = (${w})²(${L})³/(24 × ${P}²) = ${f(c, 4)} m (subtract)` };
  });
  add("level", "MSTE", "Surveying", "Surveying – Leveling", "Surv 2.2", () => {
    const E = rnd(50, 200, 0.001), n = rnd(2, 4), bs = [], fs = [];
    for (let i = 0; i < n; i++) { bs.push(rnd(0.5, 3.5, 0.005)); fs.push(rnd(0.5, 3.5, 0.005)); }
    const sb = bs.reduce((a, b) => a + b), sf = fs.reduce((a, b) => a + b), E2 = E + sb - sf;
    const steps = bs.map((b, i) => `BS ${f(b, 3)}, FS ${f(fs[i], 3)}`).join("; ");
    return { q: `Starting at BM-A (elevation ${f(E, 3)} m), a level run gives in order: ${steps}. Find the elevation of the last point.`,
      ...num(E2, [E - sb + sf, E + sb + sf - 2 * fs[n - 1], E + sb - sf + bs[0] - fs[0]], 3, "m"), solution: `Elev = ${f(E, 3)} + ΣBS − ΣFS = ${f(E, 3)} + ${f(sb, 3)} − ${f(sf, 3)} = ${f(E2, 3)} m` };
  });
  add("curve", "MSTE", "Surveying", "Surveying – Simple Curves", "Surv 4.2.1.1", () => {
    const R = rnd(100, 600, 10), I = rnd(15, 80), Tn = R * Math.tan(rad(I / 2)), Lc = R * rad(I);
    const ask = pickOne(["T", "Lc"]);
    return ask === "T"
      ? { q: `A simple curve has radius ${R} m and intersection angle ${I}°. Find the tangent distance.`, ...num(Tn, [Lc, R * Math.tan(rad(I)), R * Math.sin(rad(I / 2))], 2, "m"), solution: `T = R tan(I/2) = ${R} tan ${I / 2}° = ${f(Tn)} m` }
      : { q: `A simple curve has radius ${R} m and intersection angle ${I}°. Find the length of curve.`, ...num(Lc, [Tn, 2 * Tn, 2 * R * Math.sin(rad(I / 2))], 2, "m"), solution: `Lc = πRI/180 = π(${R})(${I})/180 = ${f(Lc)} m` };
  });
  add("stadia", "MSTE", "Surveying", "Surveying – Stadia", "Surv 2.4.1", () => {
    const s = rnd(0.5, 3, 0.01), a = rnd(2, 15, 0.5), H = 100 * s * Math.cos(rad(a)) ** 2;
    return { q: `A stadia intercept of ${f(s, 2)} m is read with K = 100, C = 0 at a vertical angle of ${a}°. Find the horizontal distance.`,
      ...num(H, [100 * s, 100 * s * Math.cos(rad(a)), 50 * s * Math.sin(rad(2 * a))], 2, "m"), solution: `H = Ks cos²θ = 100(${f(s, 2)})cos²${a}° = ${f(H)} m` };
  });
  add("vcurve", "MSTE", "Surveying", "Surveying – Vertical Curves", "Surv 4.2.2", () => {
    const g1 = rnd(2, 6, 0.5), g2 = -rnd(1, 5, 0.5), L = rnd(100, 400, 20), E = rnd(50, 200, 0.01), x = g1 * L / (g1 - g2), y = E + g1 / 100 * x - (g1 - g2) / 100 * x * x / (2 * L);
    return { q: `A symmetrical vertical curve ${L} m long joins a +${g1}% grade to a ${g2}% grade. The PC is at elevation ${f(E)} m. Find the elevation of the summit.`,
      ...num(y, [E + g1 / 100 * x, E + g1 / 100 * L / 2 - (g1 - g2) / 100 * L / 8, E + g1 / 100 * x / 2], 2, "m"),
      solution: `x = g₁L/(g₁ − g₂) = ${g1}(${L})/${g1 - g2} = ${f(x)} m. y = ${f(E)} + ${g1 / 100}x − (${f((g1 - g2) / 100, 3)})x²/(2 × ${L}) = ${f(y)} m` };
  });
  add("earth", "MSTE", "Surveying", "Surveying – Earthwork", "Surv 4.2.3.1", () => {
    const A1 = rnd(10, 60), A2 = rnd(10, 60), L = pickOne([10, 20, 25, 30]), V = L * (A1 + A2) / 2;
    return { q: `Two cross sections ${L} m apart have areas of ${A1} m² and ${A2} m². Find the volume by the end-area method.`,
      ...num(V, [L * (A1 + A2), L * Math.sqrt(A1 * A2), L * (A1 + A2) / 3], 2, "m³"), solution: `V = L(A₁ + A₂)/2 = ${L}(${A1} + ${A2})/2 = ${f(V)} m³` };
  });
  add("closure", "MSTE", "Surveying", "Surveying – Traverse", "Surv 3.1", () => {
    const eL = rnd(-0.6, 0.6, 0.01), eD = rnd(-0.6, 0.6, 0.01) || 0.12, P = rnd(500, 3000, 50), e = Math.hypot(eL, eD), R = P / e;
    return { q: `A closed traverse of perimeter ${P} m has latitude error ${f(eL)} m and departure error ${f(eD)} m. Find the relative error of closure (1 in ?).`,
      ...num(R, [P / (Math.abs(eL) + Math.abs(eD)), P / Math.max(Math.abs(eL), Math.abs(eD)), P * e], 0), solution: `LEC = √(${f(eL)}² + ${f(eD)}²) = ${f(e, 3)} m. REC = 1/(P/LEC) = 1/${f(R, 0)}` };
  });
  add("simpson", "MSTE", "Surveying", "Surveying – Irregular Boundaries", "Surv 3.2.4", () => {
    const d = pickOne([5, 10, 15, 20]), h = [0, 0, 0, 0, 0].map(() => rnd(2, 15, 0.5)), A = d / 3 * (h[0] + h[4] + 4 * (h[1] + h[3]) + 2 * h[2]), At = d * ((h[0] + h[4]) / 2 + h[1] + h[2] + h[3]);
    return { q: `Offsets at ${d} m intervals are ${h.join(", ")} m. Find the area by Simpson's one-third rule.`,
      ...num(A, [At, d / 3 * (h[0] + h[4] + 2 * (h[1] + h[3]) + 4 * h[2]), d * h.reduce((a, b) => a + b)], 2, "m²"),
      solution: `A = (d/3)[h₁ + h₅ + 4(h₂ + h₄) + 2h₃] = (${d}/3)[${h[0]} + ${h[4]} + 4(${h[1] + h[3]}) + 2(${h[2]})] = ${f(A)} m² (trapezoidal would give ${f(At)} m²)` };
  });
  // ---------------- MSTE: Transportation & Construction ----------------
  add("ssd", "MSTE", "Transportation", "Transportation – Sight Distance", "PSAD 9.1.3", () => {
    const V = rnd(40, 120, 10), t = rnd(1.5, 3, 0.5), fr = rnd(0.28, 0.4, 0.01), G = pickOne([0, 0, 2, 3, -3, -4]), d = 0.278 * V * t + V * V / (254 * (fr + G / 100));
    return { q: `Find the stopping sight distance for ${V} kph, reaction time ${t} s, f = ${fr}${G ? ` on a ${G > 0 ? "+" : ""}${G}% grade` : " on level road"}.`,
      ...num(d, [0.278 * V * t + V * V / (254 * fr) + (G ? 0 : 10), V * V / (254 * (fr + G / 100)), 0.278 * V * t + V * V / (254 * (fr - G / 100)) + (G ? 0 : 15)], 2, "m"),
      solution: `SSD = 0.278Vt + V²/[254(f ± G)] = 0.278(${V})(${t}) + ${V * V}/[254(${fr}${G ? (G > 0 ? " + " : " − ") + Math.abs(G / 100) : ""})] = ${f(0.278 * V * t)} + ${f(V * V / (254 * (fr + G / 100)))} = ${f(d)} m` };
  });
  add("greenshields", "MSTE", "Transportation", "Transportation – Traffic Flow", "PSAD 9.1.4", () => {
    const vf = rnd(50, 110, 5), kj = rnd(80, 160, 5), q = vf * kj / 4;
    return { q: `Using Greenshields' model, free-flow speed is ${vf} kph and jam density is ${kj} veh/km. Find the capacity.`,
      ...num(q, [vf * kj, vf * kj / 2, vf * kj / 8], 0, "veh/h"), solution: `q_max = v_f k_j/4 = ${vf}(${kj})/4 = ${f(q, 0)} veh/h, at k = ${kj / 2} veh/km and v = ${vf / 2} kph` };
  });
  add("sms", "MSTE", "Transportation", "Transportation – Spot Speed", "PSAD 9.1.4", () => {
    const v = [rnd(30, 50), rnd(45, 65), rnd(60, 90)], s = 3 / v.reduce((a, b) => a + 1 / b, 0), t = (v[0] + v[1] + v[2]) / 3;
    return { q: `Three vehicles cross a short section at ${v.join(", ")} kph. Find the space mean speed.`, ...num(s, [t, Math.sqrt((v[0] ** 2 + v[1] ** 2 + v[2] ** 2) / 3), (v[0] + v[2]) / 2 + 1], 2, "kph"),
      solution: `Space mean speed = harmonic mean = 3/(1/${v[0]} + 1/${v[1]} + 1/${v[2]}) = ${f(s)} kph (time mean speed = ${f(t)} kph)` };
  });
  add("super", "MSTE", "Surveying", "Surveying – Superelevation", "Surv 4.2.1.3", () => {
    const V = rnd(50, 100, 10), R = rnd(150, 500, 10), fr = rnd(0.1, 0.16, 0.01), e = V * V / (127 * R) - fr;
    return { q: `A curve of radius ${R} m is designed for ${V} kph with side friction factor ${fr}. What superelevation is required?`,
      ...num(e, [V * V / (127 * R), V * V / (127 * R) + fr, V * V / (9.81 * R) - fr], 4), solution: `e + f = V²/(127R) = ${V * V}/(127 × ${R}) = ${f(V * V / (127 * R), 4)} → e = ${f(e, 4)}${e < 0 ? " (negative: friction alone is enough)" : ""}` };
  });
  add("pert", "MSTE", "Construction Mgmt", "Construction – PERT/CPM", "PSAD 10.4", () => {
    const a = rnd(2, 6), mm = rnd(a + 1, a + 6), b = rnd(mm + 2, mm + 12), te = (a + 4 * mm + b) / 6;
    return { q: `An activity has optimistic ${a} days, most likely ${mm} days and pessimistic ${b} days. Find the PERT expected time.`,
      ...num(te, [(a + mm + b) / 3, mm, (a + 2 * mm + b) / 4], 2, "days"), solution: `te = (a + 4m + b)/6 = (${a} + ${4 * mm} + ${b})/6 = ${f(te)} days; σ = (b − a)/6 = ${f((b - a) / 6)} days` };
  });
  add("chb", "MSTE", "Construction Mgmt", "Construction – Estimates", "PSAD 10.5", () => {
    const L = rnd(3, 15, 0.5), H = rnd(2.4, 3.6, 0.1), n = Math.ceil(L * H * 12.5);
    return { q: `About how many 10 × 20 × 40 cm hollow blocks are needed for a ${f(L, 1)} m × ${f(H, 1)} m wall (12.5 blocks/m²)?`,
      ...num(n, [Math.ceil(L * H * 10), Math.ceil(L * H * 25), Math.ceil(L * H * 12.5 * 1.25)], 0, "pcs"), solution: `Area = ${f(L * H)} m². Blocks = ${f(L * H)} × 12.5 = ${n} pcs (rounded up)` };
  });
  add("cement", "MSTE", "Construction Mgmt", "Construction – Estimates", "PSAD 10.5", () => {
    const L = rnd(3, 12, 0.5), W = rnd(2, 8, 0.5), t = pickOne([0.1, 0.125, 0.15]), [cls, k] = pickOne([["AA (1:1.5:3)", 12], ["A (1:2:4)", 9], ["B (1:2.5:5)", 7.5], ["C (1:3:6)", 6]]), V = L * W * t;
    return { q: `How many 40-kg bags of cement are needed for a ${f(L, 1)} × ${f(W, 1)} × ${t} m slab using Class ${cls} concrete (${k} bags/m³)?`,
      ...num(V * k, [V * 9 === V * k ? V * 12 : V * 9, V * k * 1.5, L * W * k], 1, "bags"), solution: `V = ${f(V, 3)} m³. Cement = ${f(V, 3)} × ${k} = ${f(V * k, 1)} bags` };
  });
  // ---------------- HGE ----------------
  add("plane", "HGE", "Hydraulics", "Fluid Statics – Plane Surfaces", "Hyd 1.2", () => {
    const b = rnd(1, 4, 0.5), h = rnd(1, 4, 0.5), top = rnd(0, 3, 0.5), yb = top + h / 2, A = b * h, F = 9.81 * yb * A, yp = yb + (b * h ** 3 / 12) / (yb * A);
    return { q: `A vertical rectangular gate ${b} m wide and ${h} m high has its top edge ${top} m below the water surface. Find the hydrostatic force.`,
      ...num(F, [9.81 * (top + h) * A, 9.81 * top * A || F * 0.5, 9.81 * yp * A], 2, "kN"), solution: `F = γȳA = 9.81(${f(yb)})(${f(A)}) = ${f(F)} kN, acting ${f(yp, 3)} m below the surface` };
  });
  add("contin", "HGE", "Hydraulics", "Fluid Flow – Continuity", "Hyd 1.3", () => {
    const D1 = rnd(150, 600, 50), D2 = rnd(75, D1 - 50, 25), V1 = rnd(0.5, 3, 0.1), V2 = V1 * (D1 / D2) ** 2;
    return { q: `Water at ${f(V1, 1)} m/s in a ${D1} mm pipe enters a ${D2} mm pipe. Find the new velocity.`, ...num(V2, [V1 * D1 / D2, V1 * (D2 / D1) ** 2, V1 * (D1 / D2) ** 3], 2, "m/s"),
      solution: `V₂ = V₁(D₁/D₂)² = ${f(V1, 1)}(${D1}/${D2})² = ${f(V2)} m/s` };
  });
  add("darcy", "HGE", "Hydraulics", "Pipe Flow – Darcy-Weisbach", "Hyd 1.7", () => {
    const L = rnd(100, 2000, 50), D = rnd(0.1, 0.6, 0.05), V = rnd(0.8, 3, 0.1), fr = rnd(0.015, 0.03, 0.001), h = fr * L * V * V / (2 * 9.81 * D);
    return { q: `Find the head loss in ${L} m of ${f(D * 1000, 0)} mm pipe carrying water at ${f(V, 1)} m/s with f = ${f(fr, 3)}.`,
      ...num(h, [fr * L * V * V / (9.81 * D), fr * L * V / (2 * 9.81 * D), fr * L * V * V / (2 * 9.81 * D * D) / 10], 3, "m"), solution: `h_f = fLV²/(2gD) = ${f(fr, 3)}(${L})(${f(V, 1)})²/(19.62 × ${f(D)}) = ${f(h, 3)} m` };
  });
  add("orifice", "HGE", "Hydraulics", "Orifices", "Hyd 3.3", () => {
    const d = rnd(25, 150, 5), H = rnd(1, 9, 0.5), Cd = rnd(0.58, 0.65, 0.01), a = Math.PI * (d / 1000) ** 2 / 4, Q = Cd * a * Math.sqrt(2 * 9.81 * H) * 1000;
    return { q: `A ${d} mm orifice (Cd = ${f(Cd)}) discharges under a constant head of ${f(H, 1)} m. Find Q.`,
      ...num(Q, [Q / Cd, Cd * a * Math.sqrt(9.81 * H) * 1000, Cd * a * 2 * 9.81 * H * 1000 / 10], 2, "L/s"), solution: `Q = Cd·a·√(2gH) = ${f(Cd)}(${f(a, 6)})(${f(Math.sqrt(2 * 9.81 * H), 3)}) = ${f(Q)} L/s` };
  });
  add("manning", "HGE", "Hydraulics", "Open Channels – Manning", "Hyd 1.8", () => {
    const b = rnd(1, 6, 0.5), y = rnd(0.5, 2.5, 0.1), n = pickOne([0.012, 0.013, 0.015, 0.02, 0.025]), S = pickOne([0.0005, 0.001, 0.0015, 0.002]), A = b * y, P = b + 2 * y, R = A / P, Q = A / n * R ** (2 / 3) * Math.sqrt(S);
    return { q: `A rectangular channel ${f(b, 1)} m wide flows ${f(y, 1)} m deep on slope ${S} with n = ${n}. Find the discharge.`,
      ...num(Q, [Q / A, A / n * y ** (2 / 3) * Math.sqrt(S), A / n * R ** (2 / 3) * S], 3, "m³/s"), solution: `A = ${f(A)} m², P = ${f(P)} m, R = ${f(R, 4)} m. Q = (A/n)R^(2/3)S^(1/2) = ${f(Q, 3)} m³/s` };
  });
  add("critical", "HGE", "Hydraulics", "Open Channels – Critical Depth", "Hyd 1.8", () => {
    const Q = rnd(2, 30, 0.5), b = rnd(2, 8, 0.5), q = Q / b, yc = Math.cbrt(q * q / 9.81);
    return { q: `A rectangular channel ${f(b, 1)} m wide carries ${f(Q, 1)} m³/s. Find the critical depth.`, ...num(yc, [Math.cbrt(Q * Q / 9.81), Math.sqrt(q * q / 9.81), 1.5 * yc], 3, "m"),
      solution: `q = Q/b = ${f(q, 3)} m²/s. yc = (q²/g)^(1/3) = ${f(yc, 3)} m; E_min = 1.5yc = ${f(1.5 * yc, 3)} m` };
  });
  add("barge", "HGE", "Hydraulics", "Buoyancy", "Hyd 1.2", () => {
    const B = rnd(3, 10), L = rnd(8, 30), W = rnd(200, 3000, 50), s = pickOne([1.0, 1.03]), d = W / (9.81 * s * B * L);
    return { q: `A rectangular barge ${B} m wide and ${L} m long weighs ${f(W, 0)} kN in total. Find its draft in ${s === 1 ? "fresh water" : "seawater (s = 1.03)"}.`,
      ...num(d, [W / (9.81 * B * L) * (s === 1 ? 1.03 : 1 / 1.03), W / (B * L), W / (9.81 * s * B * L * 2)], 3, "m"), solution: `Weight = buoyancy: d = W/(γ_w s B L) = ${f(W, 0)}/(9.81 × ${s} × ${B} × ${L}) = ${f(d, 3)} m` };
  });
  add("rational", "HGE", "Hydraulics", "Hydrology – Rational Method", "Hyd 4.3.1", () => {
    const C = rnd(0.3, 0.9, 0.05), i = rnd(20, 150, 5), A = rnd(5, 200, 5), Q = C * i * A / 360;
    return { q: `A ${A} ha catchment with C = ${f(C)} receives a design intensity of ${i} mm/h. Find the peak runoff.`, ...num(Q, [C * i * A / 36, i * A / 360, C * i * A / 3600], 3, "m³/s"),
      solution: `Q = CiA/360 = ${f(C)}(${i})(${A})/360 = ${f(Q, 3)} m³/s` };
  });
  add("gsat", "HGE", "Geotechnical", "Soil Properties – Phase Relations", "Geo 8.1", () => {
    const G = rnd(2.6, 2.75, 0.01), e = rnd(0.4, 1.2, 0.05), g = (G + e) * 9.81 / (1 + e), gd = G * 9.81 / (1 + e);
    return { q: `A saturated soil has Gs = ${f(G)} and e = ${f(e)}. Find the saturated unit weight.`, ...num(g, [gd, g - 9.81, (G + e) * 9.81 / e], 2, "kN/m³"),
      solution: `γ_sat = (Gs + e)γw/(1 + e) = (${f(G + e)})(9.81)/${f(1 + e)} = ${f(g)} kN/m³ (dry = ${f(gd)})` };
  });
  add("rankine", "HGE", "Geotechnical", "Lateral Earth Pressure", "Geo 8.7", () => {
    const phi = rnd(25, 40), g = rnd(16, 20, 0.5), H = rnd(3, 9, 0.5), Ka = (1 - Math.sin(rad(phi))) / (1 + Math.sin(rad(phi))), P = 0.5 * Ka * g * H * H;
    return { q: `A smooth vertical wall ${H} m high retains dry sand (φ = ${phi}°, γ = ${g} kN/m³). Find the Rankine active thrust per meter.`,
      ...num(P, [Ka * g * H * H, 0.5 * g * H * H / Ka, 0.5 * Math.cos(rad(phi)) * g * H * H], 2, "kN/m"), solution: `Ka = (1 − sin ${phi}°)/(1 + sin ${phi}°) = ${f(Ka, 4)}. Pa = ½Kaγ H² = ${f(P)} kN/m at H/3` };
  });
  add("consol", "HGE", "Geotechnical", "Consolidation – Settlement", "Geo 8.5.2", () => {
    const H = rnd(2, 10, 0.5), Cc = rnd(0.15, 0.6, 0.01), e0 = rnd(0.6, 1.4, 0.05), s0 = rnd(50, 200, 5), ds = rnd(20, 150, 5), S = Cc * H / (1 + e0) * Math.log10((s0 + ds) / s0) * 1000;
    return { q: `A normally consolidated clay layer ${H} m thick has Cc = ${f(Cc)}, e₀ = ${f(e0)} and σ₀' = ${s0} kPa at mid-depth. A load adds ${ds} kPa. Find the settlement.`,
      ...num(S, [S * Math.LN10, Cc * H / e0 * Math.log10((s0 + ds) / s0) * 1000, Cc * H / (1 + e0) * Math.log10(ds / s0 + 2) * 1000], 0, "mm"),
      solution: `S = [CcH/(1 + e₀)] log[(σ₀' + Δσ)/σ₀'] = [${f(Cc)}(${H})/${f(1 + e0)}] log(${s0 + ds}/${s0}) = ${f(S, 0)} mm` };
  });
  add("effstress", "HGE", "Geotechnical", "Effective Stress", "Geo 8.3.3", () => {
    const d1 = rnd(1, 4, 0.5), d2 = rnd(2, 8, 0.5), g1 = rnd(15, 18, 0.5), g2 = rnd(18, 21, 0.5), s = d1 * g1 + d2 * g2, u = d2 * 9.81;
    return { q: `Soil above the water table (${d1} m, γ = ${g1} kN/m³) overlies saturated soil (${d2} m, γ_sat = ${g2} kN/m³). The water table is at ${d1} m depth. Find the effective stress at ${f(d1 + d2, 1)} m.`,
      ...num(s - u, [s, (d1 + d2) * 9.81, (d1 + d2) * g2 - (d1 + d2) * 9.81], 2, "kPa"), solution: `σ = ${d1}(${g1}) + ${d2}(${g2}) = ${f(s)}. u = ${d2}(9.81) = ${f(u)}. σ' = ${f(s - u)} kPa` };
  });
  add("triax", "HGE", "Geotechnical", "Shear Strength – Triaxial", "Geo 8.4.1", () => {
    const s3 = rnd(50, 300, 10), dev = rnd(80, 600, 10), s1 = s3 + dev, phi = deg(Math.asin(dev / (s1 + s3)));
    return { q: `A drained triaxial test on clean sand (c = 0) at σ₃ = ${s3} kPa fails at a deviator stress of ${dev} kPa. Find φ.`, ...num(phi, [deg(Math.asin(dev / (dev + s3))), deg(Math.atan(dev / s1)), deg(Math.asin(s3 / s1))], 2, "°"),
      solution: `σ₁ = ${s1} kPa. sin φ = (σ₁ − σ₃)/(σ₁ + σ₃) = ${dev}/${s1 + s3} → φ = ${f(phi)}°` };
  });
  add("fhead", "HGE", "Geotechnical", "Permeability – Falling Head", "Geo 8.3.1", () => {
    const a = rnd(0.3, 1.5, 0.1), L = rnd(10, 30), A = rnd(20, 80, 5), h1 = rnd(60, 120, 5), h2 = rnd(20, h1 - 20, 5), t = rnd(120, 1800, 30), k = a * L / (A * t) * Math.log(h1 / h2);
    return { q: `Falling head test: standpipe area ${f(a, 1)} cm², sample length ${L} cm, sample area ${A} cm². Head falls from ${h1} to ${h2} cm in ${t} s. Find k (×10⁻⁴ cm/s).`,
      ...num(k * 1e4, [a * L / (A * t) * Math.log10(h1 / h2) * 1e4, a * L / (A * t) * (h1 - h2) / h2 * 1e4, A * L / (a * t) * Math.log(h1 / h2)], 3),
      solution: `k = (aL/At) ln(h₁/h₂) = (${f(a, 1)} × ${L})/(${A} × ${t}) × ln(${h1}/${h2}) = ${f(k * 1e4, 3)} × 10⁻⁴ cm/s` };
  });
  add("bearing", "HGE", "Geotechnical", "Bearing Capacity – Terzaghi", "Geo 8.4.2", () => {
    const [phi, Nc, Nq, Ng] = pickOne([[25, 25.13, 12.72, 8.34], [30, 37.16, 22.46, 19.13], [35, 57.75, 41.44, 45.41]]), B = rnd(1, 3, 0.25), Df = rnd(0.5, 2, 0.25), g = rnd(16, 19, 0.5), c = pickOne([0, 10, 20]);
    const q = c * Nc + g * Df * Nq + 0.5 * g * B * Ng;
    return { q: `A strip footing ${B} m wide is ${Df} m deep in soil with c = ${c} kPa, φ = ${phi}°, γ = ${g} kN/m³ (Nc = ${Nc}, Nq = ${Nq}, Nγ = ${Ng}). Find q_ult.`,
      ...num(q, [1.3 * c * Nc + g * Df * Nq + 0.4 * g * B * Ng, c * Nc + g * Df * Nq + g * B * Ng, c * Nc + g * Nq + 0.5 * g * B * Ng], 1, "kPa"),
      solution: `q_u = cNc + γDfNq + 0.5γBNγ = ${f(c * Nc)} + ${f(g * Df * Nq)} + ${f(0.5 * g * B * Ng)} = ${f(q, 1)} kPa` };
  });
  // ---------------- PSAD ----------------
  add("axial", "PSAD", "Mechanics & Strength", "Strength – Axial Deformation", "PSAD 3.3", () => {
    const P = rnd(10, 200, 5), L = rnd(0.5, 5, 0.25), d = rnd(10, 40, 2), E = pickOne([70, 105, 200]), A = Math.PI * d * d / 4, dl = P * 1000 * L * 1000 / (A * E * 1000);
    return { q: `A ${d} mm diameter rod ${L} m long (E = ${E} GPa) carries ${P} kN axial tension. Find the elongation.`, ...num(dl, [dl * 4 / Math.PI, dl / 1000 * 1000 * 2, P * 1000 * L * 1000 / (d * d * E * 1000)], 3, "mm"),
      solution: `A = π(${d})²/4 = ${f(A, 1)} mm². δ = PL/(AE) = ${P * 1000}(${L * 1000})/(${f(A, 1)} × ${E * 1000}) = ${f(dl, 3)} mm` };
  });
  add("beamstress", "PSAD", "Mechanics & Strength", "Strength – Flexural Stress", "PSAD 3.6.1", () => {
    const b = rnd(150, 400, 50), h = rnd(300, 800, 50), L = rnd(3, 10, 0.5), w = rnd(5, 40), M = w * L * L / 8, fb = M * 1e6 * 6 / (b * h * h);
    return { q: `A ${b} × ${h} mm rectangular beam spans ${L} m simply supported with ${w} kN/m (including weight). Find the maximum bending stress.`,
      ...num(fb, [fb * 2 / 3 * 1.5 * 2 / 3 * 1.5 / 1, w * L * L / 12 * 1e6 * 6 / (b * h * h), fb * 2, w * L * L / 8 * 1e6 * 12 / (b * h ** 3) * h], 2, "MPa"),
      solution: `M = wL²/8 = ${w}(${L})²/8 = ${f(M)} kN·m. S = bh²/6 = ${f(b * h * h / 6, 0)} mm³. f_b = M/S = ${f(fb)} MPa` };
  });
  add("deflect", "PSAD", "Mechanics & Strength", "Deflection – Simple Beam", "PSAD 3.7", () => {
    const w = rnd(5, 40), L = rnd(4, 10, 0.5), I = rnd(100, 800, 10), E = 200, d = 5 * w * (L * 1000) ** 4 / (384 * E * 1000 * I * 1e6);
    return { q: `A simply supported steel beam (E = 200 GPa, I = ${I} × 10⁶ mm⁴) spans ${L} m with ${w} kN/m. Find the midspan deflection.`,
      ...num(d, [d / 5, d * 384 / (5 * 48) * 2 / 3, d * 8 / 5 * 384 / 384], 2, "mm"), solution: `δ = 5wL⁴/(384EI) = 5(${w})(${L * 1000})⁴/(384 × 200,000 × ${I}×10⁶) = ${f(d)} mm` };
  });
  add("torsion", "PSAD", "Mechanics & Strength", "Strength – Torsion", "PSAD 3.5", () => {
    const Pw = rnd(5, 200, 5), N = rnd(300, 3000, 50), d = rnd(25, 120, 5), T = Pw * 1000 / (2 * Math.PI * N / 60), tau = 16 * T * 1000 / (Math.PI * d ** 3);
    return { q: `A ${d} mm solid shaft transmits ${Pw} kW at ${N} rpm. Find the maximum shear stress.`, ...num(tau, [tau / 2, 32 * T * 1000 / (Math.PI * d ** 3), 16 * T * 1000 / (Math.PI * d ** 3) * 2 * Math.PI], 2, "MPa"),
      solution: `T = P/(2πN/60) = ${f(T, 1)} N·m. τ = 16T/(πd³) = 16(${f(T * 1000, 0)})/(π × ${d}³) = ${f(tau)} MPa` };
  });
  add("euler", "PSAD", "Mechanics & Strength", "Columns – Euler Buckling", "PSAD 3.15", () => {
    const [K, end] = pickOne([[1, "pinned at both ends"], [0.5, "fixed at both ends"], [0.7, "fixed at one end and pinned at the other"], [2, "fixed at the base and free at the top"]]);
    const L = rnd(2, 8, 0.5), I = rnd(2, 40, 1), E = 200, P = Math.PI ** 2 * E * 1000 * I * 1e6 / (K * L * 1000) ** 2 / 1000;
    return { q: `A steel column (E = 200 GPa, I = ${I} × 10⁶ mm⁴) is ${L} m long and ${end}. Find the Euler critical load.`,
      ...num(P, [Math.PI ** 2 * E * 1000 * I * 1e6 / (L * 1000) ** 2 / 1000, P * K, P / 4], 1, "kN"), solution: `K = ${K}. P_cr = π²EI/(KL)² = π²(200,000)(${I}×10⁶)/(${K} × ${L * 1000})² = ${f(P, 1)} kN` };
  });
  add("hoop", "PSAD", "Mechanics & Strength", "Strength – Pressure Vessels", "PSAD 3.4", () => {
    const p = rnd(0.5, 4, 0.1), D = rnd(500, 3000, 100), t = rnd(6, 25), s = p * D / (2 * t);
    return { q: `A cylindrical tank ${D} mm in diameter with ${t} mm walls holds ${f(p, 1)} MPa internal pressure. Find the hoop stress.`, ...num(s, [s / 2, s * 2, p * D / t / 4 * 3], 2, "MPa"),
      solution: `σ_t = pD/(2t) = ${f(p, 1)}(${D})/(2 × ${t}) = ${f(s)} MPa (longitudinal = ${f(s / 2)} MPa)` };
  });
  add("thermal", "PSAD", "Mechanics & Strength", "Strength – Thermal Stress", "PSAD 3.3", () => {
    const [mat, E, a] = pickOne([["steel", 200, 11.7], ["aluminum", 70, 23], ["bronze", 100, 19]]), dT = rnd(10, 80, 5), s = E * 1000 * a * 1e-6 * dT;
    return { q: `A ${mat} bar (E = ${E} GPa, α = ${a} × 10⁻⁶/°C) is held between rigid walls and heated ${dT}°C. Find the stress.`, ...num(s, [s / 2, s * 2, E * a * dT / 100], 2, "MPa"),
      solution: `σ = EαΔT = ${E * 1000}(${a}×10⁻⁶)(${dT}) = ${f(s)} MPa (compression)` };
  });
  add("rcbeam", "PSAD", "Structural Design", "Reinforced Concrete – Flexure", "PSAD 7.2", () => {
    const b = rnd(250, 400, 50), d = rnd(400, 650, 25), fc = pickOne([21, 28, 35]), fy = pickOne([275, 415]), db = pickOne([16, 20, 25]), n = rnd(2, 4);
    const As = n * Math.PI * db * db / 4, a = As * fy / (0.85 * fc * b), b1 = fc <= 28 ? 0.85 : 0.85 - 0.05 * (fc - 28) / 7, c = a / b1, et = 0.003 * (d - c) / c;
    const phi = et >= 0.005 ? 0.9 : et <= 0.002 ? 0.65 : 0.65 + 0.25 * (et - 0.002) / 0.003, Mn = As * fy * (d - a / 2) / 1e6;
    return { q: `A ${b} mm wide beam with d = ${d} mm has ${n}–${db} mm bars. f'c = ${fc} MPa, fy = ${fy} MPa. Find φMn.`,
      ...num(phi * Mn, [Mn, phi * As * fy * d / 1e6, phi * As * fy * (d - a) / 1e6], 1, "kN·m"),
      solution: `As = ${f(As, 1)} mm². a = Asfy/(0.85f'c b) = ${f(a, 1)} mm. c = a/β₁ = ${f(c, 1)} mm, εt = ${f(et, 4)} → φ = ${f(phi, 3)}. Mn = Asfy(d − a/2) = ${f(Mn, 1)} kN·m. φMn = ${f(phi * Mn, 1)} kN·m` };
  });
  add("vc", "PSAD", "Structural Design", "Reinforced Concrete – Shear", "PSAD 7.3", () => {
    const b = rnd(200, 450, 50), d = rnd(300, 700, 25), fc = pickOne([21, 24, 28, 35]), Vc = 0.17 * Math.sqrt(fc) * b * d / 1000;
    return { q: `Find the nominal concrete shear strength Vc for bw = ${b} mm, d = ${d} mm, f'c = ${fc} MPa (normal weight).`, ...num(Vc, [0.75 * Vc, 0.083 * Math.sqrt(fc) * b * d / 1000, 0.17 * fc * b * d / 1000 / 5], 1, "kN"),
      solution: `Vc = 0.17λ√f'c bw d = 0.17(1)(${f(Math.sqrt(fc), 3)})(${b})(${d}) = ${f(Vc, 1)} kN; φVc = ${f(0.75 * Vc, 1)} kN` };
  });
  add("column", "PSAD", "Structural Design", "Reinforced Concrete – Columns", "PSAD 7.6.1", () => {
    const s = rnd(300, 600, 50), n = pickOne([4, 6, 8, 10, 12]), db = pickOne([16, 20, 25, 28]), fc = pickOne([21, 28, 35]), fy = 415, Ast = n * Math.PI * db * db / 4, Ag = s * s;
    const P = 0.8 * 0.65 * (0.85 * fc * (Ag - Ast) + fy * Ast) / 1000;
    return { q: `A tied column ${s} × ${s} mm has ${n}–${db} mm bars. f'c = ${fc} MPa, fy = 415 MPa. Find φPn(max).`, ...num(P, [P / 0.8, P / 0.65, 0.8 * 0.65 * (0.85 * fc * Ag + fy * Ast) / 1000 * 1.05], 1, "kN"),
      solution: `Ast = ${f(Ast, 0)} mm². φPn = 0.80(0.65)[0.85(${fc})(${f(Ag - Ast, 0)}) + 415(${f(Ast, 0)})] = ${f(P, 1)} kN` };
  });
  add("proj", "PSAD", "Mechanics & Strength", "Dynamics – Projectile", "PSAD 2.1.2", () => {
    const v = rnd(10, 50), th = rnd(15, 75, 5), R = v * v * Math.sin(rad(2 * th)) / 9.81, H = (v * Math.sin(rad(th))) ** 2 / (2 * 9.81);
    return pickOne([true, false])
      ? { q: `A projectile is fired at ${v} m/s, ${th}° above level ground. Find its horizontal range.`, ...num(R, [v * v / 9.81, v * v * Math.sin(rad(th)) / 9.81, R / 2], 2, "m"), solution: `R = v² sin 2θ/g = ${v * v} sin ${2 * th}°/9.81 = ${f(R)} m` }
      : { q: `A projectile is fired at ${v} m/s, ${th}° above level ground. Find its maximum height.`, ...num(H, [v * v / (2 * 9.81), H * 2, (v * Math.cos(rad(th))) ** 2 / (2 * 9.81)], 2, "m"), solution: `H = (v sin θ)²/(2g) = (${f(v * Math.sin(rad(th)), 3)})²/19.62 = ${f(H)} m` };
  });
  add("bolts", "PSAD", "Structural Design", "Steel – Bolted Connections", "PSAD 3.16.1", () => {
    const n = rnd(2, 8), d = pickOne([16, 20, 22, 24]), Fv = pickOne([68, 100, 117, 150]), sh = pickOne([1, 2]), P = n * sh * Math.PI * d * d / 4 * Fv / 1000;
    return { q: `A connection has ${n} bolts of ${d} mm in ${sh === 1 ? "single" : "double"} shear. Allowable shear stress is ${Fv} MPa. Find the capacity.`,
      ...num(P, [sh === 1 ? P * 2 : P / 2, n * d * d * Fv / 1000 * sh, P * 4 / Math.PI], 1, "kN"), solution: `P = n × shear planes × (πd²/4) × Fv = ${n}(${sh})(${f(Math.PI * d * d / 4, 1)})(${Fv}) = ${f(P, 1)} kN` };
  });
  add("reaction", "PSAD", "Mechanics & Strength", "Statics – Beam Reactions", "PSAD 1.4.1", () => {
    const L = rnd(4, 12), P = rnd(10, 100, 5), a = rnd(1, L - 1), w = rnd(0, 20, 2), RL = (P * (L - a) + w * L * L / 2) / L;
    return { q: `A ${L} m simply supported beam carries ${w ? `${w} kN/m over its full span and ` : ""}a ${P} kN point load ${a} m from the left support. Find the left reaction.`,
      ...num(RL, [(P * a + w * L * L / 2) / L, P / 2 + w * L / 2, P * (L - a) / L + w * L], 2, "kN"),
      solution: `ΣM_right = 0: R_L(${L}) = ${P}(${L - a})${w ? ` + ${w}(${L})(${L / 2})` : ""} → R_L = ${f(RL)} kN` };
  });

  // Fix templates that return a peso amount: prefix the choices.
  function build(t) {
    const g = t.make();
    if (g.unitPrefix) { g.choices = g.choices.map((c) => g.unitPrefix + c); delete g.unitPrefix; }
    return g;
  }
  // Difficulty per template: easy = one formula, medium = two or three steps, hard = several steps or code checks.
  const LEVEL = {
    easy: "cmpd eff ap gp ptline ncr tempcorr sag stadia earth greenshields sms pert chb cement contin orifice critical rational gsat hoop thermal axial bolts",
    hard: "height box cool vcurve bearing rcbeam column consol",
  };
  T.forEach((t) => { t.difficulty = LEVEL.easy.split(" ").includes(t.id) ? "easy" : LEVEL.hard.split(" ").includes(t.id) ? "hard" : "medium"; });
  window.GENERATORS = T;
  window.makeGeneratedQuestion = (t, k) => ({ id: `gen-${t.id}-${k}`, subject: t.subject, area: t.area, topic: t.topic, syl: t.syl, srcType: SRC, difficulty: t.difficulty, generated: true, ...build(t) });
  if (window.QUESTIONS) {
    T.forEach((t) => { for (let k = 1; k <= PER_TEMPLATE; k++) { try { window.QUESTIONS.push(window.makeGeneratedQuestion(t, k)); } catch (e) { console.warn("generator failed", t.id, e); } } });
  }
})();
