// Random-number question templates. Each template picks realistic inputs, computes the answer and
// common-mistake distractors in code, and writes the worked solution with the actual numbers.
// Every page load makes a fresh set (PER_TEMPLATE items per template) and adds them to QUESTIONS.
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
  const T = [];
  const add = (id, subject, area, topic, syl, make, level) => T.push({ id, subject, area, topic, syl, make, level });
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

  // ================= Batch 2: more structural, hydro and geotech (mostly Medium/Hard) =================
  const PSAD = "PSAD", HGE = "HGE", MS = "Mechanics & Strength", SD = "Structural Design", HY = "Hydraulics", GT = "Geotechnical";
  add("propped", PSAD, MS, "Indeterminate Beams", "PSAD 3.8", () => {
    const w = rnd(10, 40), L = rnd(4, 10, 0.5), R = 3 * w * L / 8, Mpos = 9 * w * L * L / 128, Mneg = w * L * L / 8;
    return { q: `A propped cantilever (fixed at A, simply supported at B) spans ${L} m with ${w} kN/m. Find the maximum positive moment.`,
      ...num(Mpos, [Mneg, w * L * L / 8 * 0.5, w * L * L / 24], 2, "kN·m"),
      solution: `R_B = 3wL/8 = ${f(R)} kN. Zero shear at x = 3L/8 = ${f(3 * L / 8)} m from B. M+ = R_B²/(2w) = 9wL²/128 = ${f(Mpos)} kN·m. (Fixed-end moment = wL²/8 = ${f(Mneg)} kN·m)` };
  }, "hard");
  add("fempt", PSAD, SD, "Indeterminate Beams", "PSAD 3.8", () => {
    const L = rnd(4, 12), a = rnd(1, L - 1), b = L - a, P = rnd(20, 200, 10), MA = P * a * b * b / (L * L), MB = P * a * a * b / (L * L);
    return { q: `A fixed-ended beam ${L} m long carries ${P} kN at ${a} m from the left end. Find the fixed-end moment at the left end.`,
      ...num(MA, [MB, P * L / 8, P * a * b / L], 2, "kN·m"), solution: `M_A = Pab²/L² = ${P}(${a})(${b})²/${L}² = ${f(MA)} kN·m (M_B = Pa²b/L² = ${f(MB)} kN·m)` };
  }, "medium");
  add("threemom", PSAD, SD, "Structural Analysis – Continuous Beams", "PSAD 4.4", () => {
    const w = rnd(10, 40), L1 = rnd(4, 10), L2 = rnd(4, 10), M = w * (L1 ** 3 + L2 ** 3) / (8 * (L1 + L2));
    return { q: `A two-span continuous beam (spans ${L1} m and ${L2} m, simply supported at the ends) carries ${w} kN/m on both spans. Find the moment at the middle support.`,
      ...num(M, [w * Math.max(L1, L2) ** 2 / 8, w * (L1 * L1 + L2 * L2) / 16, w * ((L1 + L2) / 2) ** 2 / 12], 2, "kN·m"),
      solution: `Three-moment equation: 2M_B(L₁ + L₂) = −wL₁³/4 − wL₂³/4 → |M_B| = w(L₁³ + L₂³)/[8(L₁ + L₂)] = ${w}(${L1 ** 3} + ${L2 ** 3})/(8 × ${L1 + L2}) = ${f(M)} kN·m (hogging)` };
  }, "hard");
  add("overhang", PSAD, MS, "Statics – Beam Reactions", "PSAD 1.4.1", () => {
    const L = rnd(4, 10), c = rnd(1, 3), P = rnd(10, 80, 5), w = rnd(5, 30), RB = (w * L * L / 2 + P * (L + c)) / L, RA = w * L + P - RB;
    return { q: `A beam rests on supports A and B, ${L} m apart, with a ${c} m overhang past B. It carries ${w} kN/m between the supports and ${P} kN at the overhang tip. Find the reaction at B.`,
      ...num(RB, [RA, (w * L * L / 2 + P * L) / L, w * L / 2 + P], 2, "kN"),
      solution: `ΣM_A = 0: R_B(${L}) = ${w}(${L})(${L / 2}) + ${P}(${L + c}) → R_B = ${f(RB)} kN; R_A = ${f(RA)} kN` };
  }, "medium");
  add("trusssec", PSAD, MS, "Statics – Trusses", "PSAD 1.3.2", () => {
    const n = pickOne([4, 6, 8]), p = rnd(2, 5, 0.5), h = rnd(2, 5, 0.5), P = rnd(10, 60, 5), k = rnd(1, n / 2), R = P * (n - 1) / 2;
    const M = R * k * p - P * p * (k * (k - 1) / 2), F = M / h;
    return { q: `A parallel-chord truss has ${n} panels of ${p} m, depth ${h} m, and ${P} kN at every interior bottom joint. Find the chord force whose moment center is the joint ${k} panel${k > 1 ? "s" : ""} from the left support.`,
      ...num(F, [R * k * p / h, M / p, (M + P * p) / h], 2, "kN"),
      solution: `R = ${n - 1}(${P})/2 = ${f(R)} kN. M at x = ${f(k * p)} m: ${f(R)}(${f(k * p)}) ${k > 1 ? `− ${P}(${p})(${k * (k - 1) / 2})` : ""} = ${f(M)} kN·m. F = M/h = ${f(F)} kN (compression in top chord / tension in bottom chord)` };
  }, "hard");
  add("eccentric", PSAD, MS, "Strength – Combined Stresses", "PSAD 3.6.3", () => {
    const b = rnd(200, 500, 50), d = rnd(300, 700, 50), P = rnd(200, 2000, 50), e = rnd(20, 150, 10), A = b * d, S = b * d * d / 6;
    const smax = P * 1000 / A + P * 1000 * e / S, smin = P * 1000 / A - P * 1000 * e / S;
    return { q: `A short ${b} × ${d} mm column carries ${P} kN applied ${e} mm off-center along the ${d} mm direction. Find the maximum compressive stress.`,
      ...num(smax, [P * 1000 / A, smin, P * 1000 * e / S], 2, "MPa"),
      solution: `σ = P/A ± Pe/S = ${f(P * 1000 / A)} ± ${f(P * 1000 * e / S)}. Max = ${f(smax)} MPa, min = ${f(smin)} MPa${smin < 0 ? " (tension: e is outside the kern, d/6 = " + f(d / 6, 1) + " mm)" : ""}` };
  }, "medium");
  add("mohr", PSAD, MS, "Strength – Principal Stresses", "PSAD 3.6.4", () => {
    const sx = rnd(-100, 150, 10), sy = rnd(-100, 100, 10), t = rnd(10, 80, 5), c = (sx + sy) / 2, R = Math.hypot((sx - sy) / 2, t);
    return pickOne([true, false])
      ? { q: `At a point, σx = ${sx} MPa, σy = ${sy} MPa and τxy = ${t} MPa. Find the maximum in-plane shear stress.`, ...num(R, [t, (sx - sy) / 2 || t * 1.3, c + R], 2, "MPa"), solution: `τ_max = √[((σx − σy)/2)² + τ²] = √(${f((sx - sy) / 2)}² + ${t}²) = ${f(R)} MPa` }
      : { q: `At a point, σx = ${sx} MPa, σy = ${sy} MPa and τxy = ${t} MPa. Find the maximum principal stress.`, ...num(c + R, [c - R, R, Math.max(sx, sy) + t], 2, "MPa"), solution: `σ₁ = (σx + σy)/2 + √[((σx − σy)/2)² + τ²] = ${f(c)} + ${f(R)} = ${f(c + R)} MPa` };
  }, "hard");
  add("parallelbar", PSAD, MS, "Strength – Indeterminate Axial", "PSAD 3.3", () => {
    const P = rnd(100, 600, 10), As = rnd(500, 2000, 100), Ac = rnd(20000, 90000, 5000), n = pickOne([8, 9, 10]), Fs = P * As * n / (As * n + Ac), Fc = P - Fs;
    return { q: `A short column has ${As} mm² of steel and ${Ac.toLocaleString()} mm² of concrete acting together (n = Es/Ec = ${n}). It carries ${P} kN. How much load does the steel take?`,
      ...num(Fs, [Fc, P * As / (As + Ac), P / 2], 2, "kN"),
      solution: `Equal strains: Fs/Fc = nAs/Ac. Fs = P·nAs/(nAs + Ac) = ${P}(${n * As})/(${n * As} + ${Ac}) = ${f(Fs)} kN; concrete ${f(Fc)} kN` };
  }, "hard");
  add("wallrod", PSAD, MS, "Strength – Indeterminate Axial", "PSAD 3.3", () => {
    const L = rnd(1, 4, 0.25), a = rnd(0.25, L - 0.25, 0.25), P = rnd(20, 200, 10), RL = P * (L - a) / L;
    return { q: `A uniform bar ${L} m long is fixed between two rigid walls. A ${P} kN axial load acts at ${a} m from the left wall. Find the left wall reaction.`,
      ...num(RL, [P * a / L, P / 2, P], 2, "kN"), solution: `Compatibility (no net change in length): R_L·a = R_R·(L − a) and R_L + R_R = P → R_L = P(L − a)/L = ${f(RL)} kN` };
  }, "medium");
  add("spring", PSAD, MS, "Strength – Helical Springs", "PSAD 3.5", () => {
    const P = rnd(100, 2000, 50), R = rnd(20, 80, 5), d = rnd(6, 20), n = rnd(6, 20), G = 80000, delta = 64 * P * R ** 3 * n / (G * d ** 4);
    return { q: `A helical spring with mean radius ${R} mm, wire diameter ${d} mm and ${n} active coils (G = 80 GPa) carries ${P} N. Find the deflection.`,
      ...num(delta, [delta / 2, delta * 2, 8 * P * R ** 3 * n / (G * d ** 4)], 2, "mm"), solution: `δ = 64PR³n/(Gd⁴) = 64(${P})(${R})³(${n})/(80,000 × ${d}⁴) = ${f(delta)} mm` };
  }, "medium");
  add("weld", PSAD, SD, "Steel – Welded Connections", "PSAD 3.16.2", () => {
    const t = pickOne([6, 8, 10, 12]), L = rnd(100, 400, 25), Fu = pickOne([415, 485]), P = 0.707 * t * L * 0.3 * Fu / 1000;
    return { q: `A ${t} mm fillet weld has a total length of ${L} mm. Allowable shear on the throat is 0.30Fu with Fu = ${Fu} MPa. Find its capacity.`,
      ...num(P, [P / 0.707, t * L * 0.4 * Fu / 1000, P * 2], 1, "kN"), solution: `Throat = 0.707(${t}) = ${f(0.707 * t, 3)} mm. P = 0.707tL(0.3Fu) = ${f(0.707 * t, 3)}(${L})(${f(0.3 * Fu, 1)}) = ${f(P, 1)} kN` };
  }, "easy");
  add("tension", PSAD, SD, "Steel – Tension Members", "PSAD 6.2", () => {
    const b = rnd(150, 300, 10), t = rnd(10, 25), nh = rnd(1, 3), dh = pickOne([20, 22, 24, 26]), Fy = pickOne([248, 345]), Fu = Fy === 248 ? 400 : 450, U = pickOne([0.85, 0.9, 1.0]);
    const Ag = b * t, An = (b - nh * dh) * t, Ty = 0.6 * Fy * Ag / 1000, Tf = 0.5 * Fu * U * An / 1000, T = Math.min(Ty, Tf);
    return { q: `A ${b} × ${t} mm plate has ${nh} hole${nh > 1 ? "s" : ""} of ${dh} mm across a section. Fy = ${Fy}, Fu = ${Fu} MPa, U = ${U}. Find the ASD allowable tensile load.`,
      ...num(T, [Math.max(Ty, Tf), 0.6 * Fy * An / 1000, 0.5 * Fu * An / 1000 + 1], 1, "kN"),
      solution: `Ag = ${Ag}, An = (${b} − ${nh * dh})(${t}) = ${An} mm². Yield: 0.6FyAg = ${f(Ty, 1)} kN. Fracture: 0.5FuUAn = ${f(Tf, 1)} kN. Allowable = ${f(T, 1)} kN` };
  }, "medium");
  add("fa", PSAD, SD, "Steel – Compression Members", "PSAD 6.4", () => {
    const Fy = pickOne([248, 345]), E = 200000, KLr = rnd(30, 180, 5), Cc = Math.sqrt(2 * Math.PI ** 2 * E / Fy);
    let Fa, how;
    if (KLr <= Cc) { const FS = 5 / 3 + 3 / 8 * KLr / Cc - KLr ** 3 / (8 * Cc ** 3); Fa = (1 - KLr ** 2 / (2 * Cc ** 2)) * Fy / FS; how = `KL/r ≤ Cc: FS = 5/3 + 3(KL/r)/(8Cc) − (KL/r)³/(8Cc³) = ${f(FS, 3)}; Fa = [1 − (KL/r)²/(2Cc²)]Fy/FS`; }
    else { Fa = 12 * Math.PI ** 2 * E / (23 * KLr ** 2); how = `KL/r > Cc: Fa = 12π²E/[23(KL/r)²]`; }
    return { q: `Using NSCP/AISC ASD, find the allowable compressive stress Fa for KL/r = ${KLr} and Fy = ${Fy} MPa.`,
      ...num(Fa, [0.6 * Fy, Math.PI ** 2 * E / KLr ** 2, Fa * 5 / 3], 1, "MPa"), solution: `Cc = √(2π²E/Fy) = ${f(Cc, 1)}. ${how} = ${f(Fa, 1)} MPa` };
  }, "hard");
  add("rcAs", PSAD, SD, "Reinforced Concrete – Flexure", "PSAD 7.2", () => {
    const b = rnd(250, 400, 50), d = rnd(400, 650, 25), fc = pickOne([21, 28, 35]), fy = pickOne([275, 415]), Mu = rnd(80, 350, 10);
    const Rn = Mu * 1e6 / (0.9 * b * d * d), m = fy / (0.85 * fc), disc = 1 - 2 * m * Rn / fy;
    if (disc <= 0.1) return null;
    const rho = (1 - Math.sqrt(disc)) / m, As = Math.max(rho, 1.4 / fy) * b * d;
    return { q: `A ${b} mm wide beam with d = ${d} mm must resist Mu = ${Mu} kN·m (assume tension-controlled, φ = 0.90). f'c = ${fc} MPa, fy = ${fy} MPa. Find the required steel area.`,
      ...num(As, [Mu * 1e6 / (0.9 * fy * d), Mu * 1e6 / (0.9 * fy * 0.9 * d) * 1.15, rho * b * d * 1.25], 0, "mm²"),
      solution: `Rn = Mu/(φbd²) = ${f(Rn, 3)} MPa. m = fy/(0.85f'c) = ${f(m, 2)}. ρ = (1/m)[1 − √(1 − 2mRn/fy)] = ${f(rho, 5)}${rho < 1.4 / fy ? ` < ρmin = ${f(1.4 / fy, 5)}, use ρmin` : ""}. As = ρbd = ${f(As, 0)} mm²` };
  }, "hard");
  add("stirrup", PSAD, SD, "Reinforced Concrete – Stirrups", "PSAD 7.3", () => {
    const b = rnd(250, 400, 50), d = rnd(400, 650, 25), fc = pickOne([21, 28]), fyt = pickOne([275, 415]), db = pickOne([10, 12]), Vc = 0.17 * Math.sqrt(fc) * b * d / 1000;
    const Vu = Math.round((0.75 * Vc + rnd(40, 250, 10)) / 5) * 5, Vs = Vu / 0.75 - Vc, Av = 2 * Math.PI * db * db / 4, s = Av * fyt * d / (Vs * 1000);
    return { q: `A ${b} × ${d} mm (d) beam has Vu = ${Vu} kN. f'c = ${fc} MPa, fyt = ${fyt} MPa, ${db} mm two-legged stirrups, φ = 0.75. Find the required spacing (before code maximums).`,
      ...num(s, [Av * fyt * d / (Vu * 1000), s * 2, Av * fyt * d / ((Vu - Vc) * 1000)], 0, "mm"),
      solution: `Vc = 0.17√f'c bd = ${f(Vc, 1)} kN. Vs = Vu/φ − Vc = ${f(Vu / 0.75, 1)} − ${f(Vc, 1)} = ${f(Vs, 1)} kN. s = Av fyt d/Vs = ${f(Av, 1)}(${fyt})(${d})/${f(Vs * 1000, 0)} = ${f(s, 0)} mm` };
  }, "hard");
  add("punch", PSAD, SD, "Reinforced Concrete – Footings", "PSAD 7.8", () => {
    const B = rnd(1.8, 3.6, 0.1), c = rnd(0.3, 0.6, 0.05), d = rnd(0.3, 0.6, 0.025), Pu = rnd(800, 3000, 50), fc = pickOne([21, 28]), qu = Pu / (B * B);
    const Vu = qu * (B * B - (c + d) ** 2), b0 = 4 * (c + d) * 1000, phiVc = 0.75 * 0.33 * Math.sqrt(fc) * b0 * d * 1000 / 1000;
    return { q: `A ${f(B, 1)} m square footing supports a ${f(c * 1000, 0)} mm square column with Pu = ${Pu} kN. Effective depth d = ${f(d * 1000, 0)} mm. Find the punching shear Vu.`,
      ...num(Vu, [qu * (B * B - c * c), qu * (B * B - (c + 2 * d) ** 2), Pu], 1, "kN"),
      solution: `qu = Pu/B² = ${f(qu, 1)} kPa. Critical section at d/2: side c + d = ${f(c + d, 3)} m. Vu = qu[B² − (c + d)²] = ${f(Vu, 1)} kN. (φVc = 0.75(0.33√f'c)b₀d = ${f(phiVc, 1)} kN with b₀ = ${f(b0, 0)} mm)` };
  }, "hard");
  add("seismic", PSAD, SD, "Loads – Seismic Base Shear", "PSAD 4.1.2", () => {
    const W = rnd(5000, 40000, 500), Ca = pickOne([0.36, 0.40, 0.44]), Cv = pickOne([0.54, 0.56, 0.64, 0.84]), I = pickOne([1.0, 1.25]), R = pickOne([8.5, 7.0, 5.5]), T = rnd(0.3, 1.5, 0.05);
    const V1 = Cv * I * W / (R * T), Vmax = 2.5 * Ca * I * W / R, Vmin = 0.11 * Ca * I * W, V = Math.min(Math.max(V1, Vmin), Vmax);
    return { q: `NSCP 2015 static procedure: W = ${W.toLocaleString()} kN, Ca = ${Ca}, Cv = ${Cv}, I = ${I}, R = ${R}, T = ${f(T)} s. Find the design base shear.`,
      ...num(V, [V1 === V ? Vmax : V1, Vmin === V ? Vmax * 0.8 : Vmin, Cv * W / (R * T)], 1, "kN"),
      solution: `V = CvIW/(RT) = ${f(V1, 1)}; max 2.5CaIW/R = ${f(Vmax, 1)}; min 0.11CaIW = ${f(Vmin, 1)}. Use V = ${f(V, 1)} kN` };
  }, "hard");
  add("prestress", PSAD, SD, "Prestressed Concrete", "PSAD 7.10", () => {
    const b = rnd(250, 400, 50), h = rnd(500, 900, 50), P = rnd(500, 2500, 100), e = rnd(50, Math.floor(h / 3 / 10) * 10, 10), M = rnd(50, 400, 10), A = b * h, S = b * h * h / 6;
    const top = -P * 1000 / A + P * 1000 * e / S - M * 1e6 / S, bot = -P * 1000 / A - P * 1000 * e / S + M * 1e6 / S, which = pickOne(["top", "bottom"]);
    const ans = which === "top" ? top : bot;
    return { q: `A ${b} × ${h} mm prestressed beam has P = ${P} kN at ${e} mm below the centroid and a service moment of ${M} kN·m. Find the ${which} fiber stress (+ tension, − compression).`,
      ...num(ans, [which === "top" ? bot : top, -P * 1000 / A, ans + 2 * P * 1000 * e / S * (which === "top" ? -1 : 1)], 2, "MPa"),
      solution: `P/A = ${f(P * 1000 / A)}, Pe/S = ${f(P * 1000 * e / S)}, M/S = ${f(M * 1e6 / S)} MPa. Top = −P/A + Pe/S − M/S = ${f(top)}; bottom = −P/A − Pe/S + M/S = ${f(bot)} MPa` };
  }, "hard");
  add("timbercol", PSAD, SD, "Timber – Columns", "PSAD 5.4", () => {
    const d = pickOne([100, 150, 200, 250]), L = rnd(2, 5, 0.25), E = rnd(6000, 12000, 500), Fc = rnd(7, 12, 0.5), r = L * 1000 / d, Fp = Math.min(0.3 * E / (r * r), Fc), P = Fp * d * d / 1000;
    return { q: `A ${d} mm square timber column is ${L} m long (Le = L). E = ${E.toLocaleString()} MPa, Fc = ${Fc} MPa. Using F'c = 0.3E/(Le/d)² ≤ Fc, find the allowable load.`,
      ...num(P, [Fc * d * d / 1000 === P ? 0.3 * E / (r * r) * d * d / 1000 + 5 : Fc * d * d / 1000, P / 2, 0.3 * E / r * d * d / 1000 / 10], 1, "kN"),
      solution: `Le/d = ${f(r, 2)}. 0.3E/(Le/d)² = ${f(0.3 * E / (r * r), 3)} MPa; F'c = ${f(Fp, 3)} MPa. P = F'c·d² = ${f(P, 1)} kN` };
  }, "medium");
  add("atwood", PSAD, MS, "Dynamics – Newton's Second Law", "PSAD 2.2.1", () => {
    const m1 = rnd(5, 40), m2 = rnd(1, m1 - 1), a = (m1 - m2) * 9.81 / (m1 + m2), T = 2 * m1 * m2 * 9.81 / (m1 + m2);
    return pickOne([true, false])
      ? { q: `Masses of ${m1} kg and ${m2} kg hang over a light frictionless pulley. Find their acceleration.`, ...num(a, [(m1 - m2) * 9.81 / m1, 9.81, (m1 + m2) * 9.81 / (m1 - m2) / 10], 3, "m/s²"), solution: `a = (m₁ − m₂)g/(m₁ + m₂) = ${m1 - m2}(9.81)/${m1 + m2} = ${f(a, 3)} m/s²` }
      : { q: `Masses of ${m1} kg and ${m2} kg hang over a light frictionless pulley. Find the cable tension.`, ...num(T, [m1 * 9.81, m2 * 9.81, (m1 + m2) * 9.81 / 2], 2, "N"), solution: `T = 2m₁m₂g/(m₁ + m₂) = 2(${m1})(${m2})(9.81)/${m1 + m2} = ${f(T)} N` };
  }, "medium");
  add("Isection", PSAD, MS, "Statics – Moment of Inertia", "PSAD 1.5.3", () => {
    const bf = rnd(150, 300, 10), tf = rnd(10, 25), tw = rnd(8, 15), hw = rnd(200, 500, 10), H = hw + 2 * tf;
    const I = (bf * H ** 3 - (bf - tw) * hw ** 3) / 12;
    return { q: `A symmetric I-section has flanges ${bf} × ${tf} mm and a web ${tw} mm thick with clear height ${hw} mm. Find I about the strong axis (× 10⁶ mm⁴).`,
      ...num(I / 1e6, [bf * H ** 3 / 12 / 1e6, (2 * bf * tf ** 3 / 12 + tw * hw ** 3 / 12) / 1e6, (bf * H ** 3 - bf * hw ** 3) / 12 / 1e6], 2),
      solution: `I = [b_f H³ − (b_f − t_w)h_w³]/12 with H = ${H} mm = [${bf}(${H})³ − ${bf - tw}(${hw})³]/12 = ${f(I / 1e6)} × 10⁶ mm⁴` };
  }, "hard");
  add("holecentroid", PSAD, MS, "Statics – Centroids", "PSAD 1.5.2", () => {
    const B = rnd(200, 400, 20), Hh = rnd(200, 500, 20), D = rnd(40, Math.min(B, Hh) / 2, 10), yc = rnd(D, Hh - D, 10), A1 = B * Hh, A2 = Math.PI * D * D / 4, y = (A1 * Hh / 2 - A2 * yc) / (A1 - A2);
    return { q: `A ${B} × ${Hh} mm rectangular plate has a ${D} mm circular hole centered ${yc} mm above the base. Find the centroid height of the remaining area.`,
      ...num(y, [Hh / 2, (A1 * Hh / 2 + A2 * yc) / (A1 + A2), (A1 * Hh / 2 - A2 * yc) / A1], 2, "mm"),
      solution: `ȳ = (A₁y₁ − A₂y₂)/(A₁ − A₂) = (${A1}(${Hh / 2}) − ${f(A2, 1)}(${yc}))/(${A1} − ${f(A2, 1)}) = ${f(y)} mm` };
  }, "medium");
  // ---------------- HGE batch 2 ----------------
  add("venturi", HGE, HY, "Fluid Flow – Venturi Meter", "Hyd 1.3", () => {
    const D1 = rnd(150, 400, 25), D2 = rnd(75, D1 - 50, 25), hm = rnd(50, 400, 10), sm = 13.6, A2 = Math.PI * (D2 / 1000) ** 2 / 4, r = (D2 / D1) ** 4, dh = hm / 1000 * (sm - 1), C = pickOne([0.96, 0.98, 1.0]);
    const Q = C * A2 * Math.sqrt(2 * 9.81 * dh / (1 - r)) * 1000;
    return { q: `A ${D1} × ${D2} mm venturi meter carries water. A mercury manometer reads ${hm} mm. With C = ${C}, find the discharge.`,
      ...num(Q, [C * A2 * Math.sqrt(2 * 9.81 * hm / 1000 * sm / (1 - r)) * 1000, C * A2 * Math.sqrt(2 * 9.81 * dh) * 1000, Q / C * 1.05], 1, "L/s"),
      solution: `Δh = h(s_m − 1) = ${f(hm / 1000, 3)}(12.6) = ${f(dh, 3)} m of water. Q = CA₂√[2gΔh/(1 − (D₂/D₁)⁴)] = ${f(Q, 1)} L/s` };
  }, "hard");
  add("pumpsys", HGE, HY, "Pumps – System Head", "Hyd 3.6", () => {
    const D = rnd(0.15, 0.4, 0.05), Q = Math.round(rnd(1, 2.8, 0.1) * Math.PI * D * D / 4 * 1000) / 1000, z = rnd(10, 60), L = rnd(200, 1500, 50), fr = rnd(0.018, 0.03, 0.002), eta = rnd(0.65, 0.85, 0.05);
    const V = Q / (Math.PI * D * D / 4), hf = fr * L * V * V / (2 * 9.81 * D), H = z + hf, P = 9.81 * Q * H / eta;
    return { q: `A pump lifts ${f(Q * 1000, 0)} L/s through a ${f(D * 1000, 0)} mm pipe, ${L} m long (f = ${f(fr, 3)}), against a static lift of ${z} m. Efficiency is ${f(eta * 100, 0)}%. Find the power input (ignore minor losses).`,
      ...num(P, [9.81 * Q * z / eta, 9.81 * Q * H, 9.81 * Q * (z + hf / 2) / eta], 2, "kW"),
      solution: `V = ${f(V, 3)} m/s. h_f = fLV²/(2gD) = ${f(hf, 3)} m. TDH = ${z} + ${f(hf, 3)} = ${f(H, 3)} m. P = γQH/η = ${f(P)} kW` };
  }, "hard");
  add("parpipes", HGE, HY, "Pipe Flow – Pipes in Parallel", "Hyd 3.5", () => {
    const Qt = rnd(50, 400, 10), D1 = rnd(150, 400, 50), D2 = rnd(150, 400, 50), L1 = rnd(300, 1500, 100), L2 = rnd(300, 1500, 100);
    const k = Math.sqrt((D1 / D2) ** 5 * L2 / L1), Q1 = Qt * k / (1 + k);
    return { q: `${Qt} L/s splits between two parallel pipes with the same f: pipe 1 is ${D1} mm × ${L1} m, pipe 2 is ${D2} mm × ${L2} m. Find the flow in pipe 1.`,
      ...num(Q1, [Qt - Q1, Qt * D1 / (D1 + D2), Qt * (D1 / D2) ** 2 / (1 + (D1 / D2) ** 2)], 1, "L/s"),
      solution: `Equal head loss: Q ∝ √(D⁵/L). Q₁/Q₂ = √[(D₁/D₂)⁵(L₂/L₁)] = ${f(k, 4)}. Q₁ = ${Qt}(${f(k, 4)})/(1 + ${f(k, 4)}) = ${f(Q1, 1)} L/s` };
  }, "hard");
  add("resflow", HGE, HY, "Pipe Flow – Reservoirs", "Hyd 3.5", () => {
    const H = rnd(10, 80), L = rnd(300, 3000, 100), D = rnd(0.15, 0.6, 0.05), fr = rnd(0.015, 0.03, 0.001), Q = Math.sqrt(H * D ** 5 / (0.0826 * fr * L));
    return { q: `Two reservoirs ${H} m apart in elevation are joined by ${L} m of ${f(D * 1000, 0)} mm pipe (f = ${f(fr, 3)}). Neglecting minor losses, find Q.`,
      ...num(Q * 1000, [Math.sqrt(H * D ** 4 / (0.0826 * fr * L)) * 1000 * 2, Q * 1000 * Math.SQRT2, Q * 1000 / 1.5], 1, "L/s"),
      solution: `H = 0.0826fLQ²/D⁵ → Q = √[HD⁵/(0.0826fL)] = √[${H}(${f(D, 2)})⁵/(0.0826 × ${f(fr, 3)} × ${L})] = ${f(Q * 1000, 1)} L/s` };
  }, "hard");
  add("jumploss", HGE, HY, "Open Channels – Hydraulic Jump", "Hyd 1.8", () => {
    const y1 = rnd(0.2, 0.8, 0.05), Fr = rnd(2.5, 7, 0.1), V1 = Fr * Math.sqrt(9.81 * y1), y2 = y1 / 2 * (Math.sqrt(1 + 8 * Fr * Fr) - 1), dE = (y2 - y1) ** 3 / (4 * y1 * y2);
    return pickOne([true, false])
      ? { q: `Water flows ${f(y1, 2)} m deep at ${f(V1, 2)} m/s in a wide rectangular channel and forms a hydraulic jump. Find the depth after the jump.`, ...num(y2, [y1 * Fr, y1 / 2 * (Math.sqrt(1 + 8 * Fr) - 1), y2 * 1.25], 3, "m"), solution: `Fr₁ = V/√(gy) = ${f(Fr, 2)}. y₂ = (y₁/2)[√(1 + 8Fr₁²) − 1] = ${f(y2, 3)} m` }
      : { q: `Water flows ${f(y1, 2)} m deep at ${f(V1, 2)} m/s in a wide rectangular channel and forms a hydraulic jump. Find the head lost in the jump.`, ...num(dE, [(y2 - y1) ** 3 / (y1 * y2), y2 - y1, (y2 - y1) ** 2 / (4 * y1)], 3, "m"), solution: `y₂ = ${f(y2, 3)} m. ΔE = (y₂ − y₁)³/(4y₁y₂) = ${f(dE, 3)} m` };
  }, "hard");
  add("draintank", HGE, HY, "Orifices – Unsteady Flow", "Hyd 3.3", () => {
    const D = rnd(1, 6, 0.5), d = rnd(50, 150, 10), h1 = rnd(3, 8, 0.5), h2 = rnd(0, h1 - 1, 0.5), Cd = 0.6, At = Math.PI * D * D / 4, a = Math.PI * (d / 1000) ** 2 / 4;
    const t = 2 * At * (Math.sqrt(h1) - Math.sqrt(h2)) / (Cd * a * Math.sqrt(2 * 9.81));
    return { q: `A ${f(D, 1)} m diameter vertical tank drains through a ${d} mm orifice (Cd = 0.6) at its bottom. How long does the level take to fall from ${f(h1, 1)} m to ${f(h2, 1)} m?`,
      ...num(t / 60, [At * (h1 - h2) / (Cd * a * Math.sqrt(2 * 9.81 * h1)) / 60, t / 60 / 2, 2 * At * Math.sqrt(h1 - h2) / (Cd * a * Math.sqrt(2 * 9.81)) / 60 + 0.1], 2, "min"),
      solution: `t = 2A_t(√h₁ − √h₂)/(Cd a√(2g)) = 2(${f(At, 3)})(${f(Math.sqrt(h1), 3)} − ${f(Math.sqrt(h2), 3)})/(0.6 × ${f(a, 5)} × 4.429) = ${f(t, 0)} s = ${f(t / 60)} min` };
  }, "hard");
  add("incgate", HGE, HY, "Fluid Statics – Plane Surfaces", "Hyd 1.2", () => {
    const b = rnd(1, 3, 0.5), L = rnd(1.5, 4, 0.5), th = pickOne([30, 45, 60]), top = rnd(0.5, 3, 0.5), s = Math.sin(rad(th));
    const ybar = top / s + L / 2, hbar = ybar * s, A = b * L, F = 9.81 * hbar * A, yp = ybar + (b * L ** 3 / 12) / (ybar * A);
    return { q: `A rectangular gate ${b} m wide and ${L} m long lies in a plane inclined ${th}° to the horizontal. Its top edge is ${top} m below the water surface. Find the force and the distance of the center of pressure from the surface, measured along the incline.`,
      ...(() => { const ans = `${f(F)} kN at ${f(yp, 3)} m`; return text(ans, [`${f(F)} kN at ${f(ybar, 3)} m`, `${f(9.81 * (top + L / 2) * A)} kN at ${f(yp, 3)} m`, `${f(F / s)} kN at ${f(yp * s, 3)} m`]); })(),
      solution: `Along the incline, ȳ = ${top}/sin ${th}° + ${L}/2 = ${f(ybar, 3)} m; h̄ = ȳ sin θ = ${f(hbar, 3)} m. F = γh̄A = ${f(F)} kN. y_p = ȳ + I/(ȳA) = ${f(yp, 3)} m` };
  }, "hard");
  add("quarter", HGE, HY, "Fluid Statics – Curved Surfaces", "Hyd 1.2", () => {
    const R = rnd(1, 4, 0.5), w = rnd(1, 5, 0.5), FH = 9.81 * R / 2 * R * w, FV = 9.81 * Math.PI * R * R / 4 * w, F = Math.hypot(FH, FV);
    return { q: `A quarter-circle gate of radius ${R} m and width ${w} m holds water level with its top. Find the resultant hydrostatic force.`,
      ...num(F, [FH + FV, FV, FH], 2, "kN"), solution: `F_H = γ(R/2)(Rw) = ${f(FH)} kN. F_V = γ(πR²/4)w = ${f(FV)} kN. F = √(F_H² + F_V²) = ${f(F)} kN at ${f(deg(Math.atan(FV / FH)))}° to the horizontal` };
  }, "medium");
  add("rotate", HGE, HY, "Relative Equilibrium – Rotation", "Hyd 1.2", () => {
    const r = rnd(0.3, 1, 0.05), H = rnd(1, 2.5, 0.1), h0 = rnd(0.4, H - 0.3, 0.05), wmax = Math.sqrt(4 * 9.81 * (H - h0)) / r, N = wmax * 60 / (2 * Math.PI);
    return { q: `An open cylinder ${f(2 * r, 2)} m in diameter and ${f(H, 1)} m high holds water ${f(h0, 2)} m deep. At what speed (rpm) about its axis will water just reach the rim?`,
      ...num(N, [Math.sqrt(2 * 9.81 * (H - h0)) / r * 60 / (2 * Math.PI), N * 2, wmax], 1, "rpm"),
      solution: `Rise at the wall = half the paraboloid height: ω²r²/(2g) = 2(H − h₀) = ${f(2 * (H - h0), 3)} m → ω = ${f(wmax, 3)} rad/s = ${f(N, 1)} rpm` };
  }, "hard");
  add("gm", HGE, HY, "Buoyancy – Stability", "Hyd 1.2", () => {
    const B = rnd(4, 12), L = rnd(10, 40), D = rnd(1, 3, 0.25), KG = rnd(1, 4, 0.25), BM = B * B / (12 * D), GM = D / 2 + BM - KG;
    return { q: `A box barge ${B} m wide and ${L} m long floats at ${f(D, 2)} m draft. Its center of gravity is ${f(KG, 2)} m above the keel. Find the metacentric height.`,
      ...num(GM, [BM - KG, D + BM - KG, D / 2 + B * B / (12 * L) - KG], 3, "m"), solution: `BM = I/V = (LB³/12)/(LBD) = B²/(12D) = ${f(BM, 3)} m. KB = D/2 = ${f(D / 2, 3)}. GM = KB + BM − KG = ${f(GM, 3)} m (${GM > 0 ? "stable" : "unstable"})` };
  }, "hard");
  add("well", HGE, HY, "Groundwater – Unconfined Aquifer", "Hyd 2.3", () => {
    const k = rnd(10, 80, 5), h1 = rnd(10, 25), h2 = h1 + rnd(1, 8), r1 = rnd(0.15, 0.5, 0.05), r2 = rnd(30, 300, 10), Q = Math.PI * k * (h2 * h2 - h1 * h1) / Math.log(r2 / r1);
    return { q: `A ${f(2 * r1, 2)} m diameter well fully penetrates an unconfined aquifer (k = ${k} m/day). Water depth is ${h1} m at the well and ${h2} m at ${r2} m away. Find Q.`,
      ...num(Q, [Math.PI * k * (h2 - h1) ** 2 / Math.log(r2 / r1), 2 * Math.PI * k * (h2 - h1) * h1 / Math.log(r2 / r1) * 1.1, Math.PI * k * (h2 * h2 - h1 * h1) / Math.log10(r2 / r1)], 1, "m³/day"),
      solution: `Q = πk(h₂² − h₁²)/ln(r₂/r₁) = π(${k})(${h2 * h2} − ${h1 * h1})/ln(${r2}/${f(r1, 2)}) = ${f(Q, 1)} m³/day` };
  }, "medium");
  add("weircont", HGE, HY, "Weirs", "Hyd 3.3", () => {
    const L = rnd(1, 5, 0.25), H = rnd(0.15, 0.6, 0.05), n = pickOne([0, 1, 2]), Le = L - 0.1 * n * H, Q = 1.84 * Le * H ** 1.5;
    return { q: `A sharp-crested rectangular weir ${L} m long with ${n} end contraction${n === 1 ? "" : "s"} runs under a ${f(H, 2)} m head. Find Q (Francis).`,
      ...num(Q, [1.84 * L * H ** 1.5 === Q ? Q * 1.1 : 1.84 * L * H ** 1.5, 1.84 * Le * H ** 2.5, 1.84 * Le * H], 4, "m³/s"),
      solution: `L' = L − 0.1nH = ${L} − 0.1(${n})(${f(H, 2)}) = ${f(Le, 3)} m. Q = 1.84L'H^1.5 = ${f(Q, 4)} m³/s` };
  }, "medium");
  add("hammer", HGE, HY, "Water Hammer", "Hyd 3.5", () => {
    const L = rnd(300, 3000, 100), V = rnd(1, 3, 0.1), c = rnd(900, 1400, 50), tc = rnd(0.5, 6, 0.5), Tc = 2 * L / c, dp = tc <= Tc ? 1000 * c * V / 1000 : 1000 * c * V / 1000 * Tc / tc;
    return { q: `Water at ${f(V, 1)} m/s flows in a ${L} m pipe (wave speed ${c} m/s). A valve closes in ${tc} s. Find the pressure rise.`,
      ...num(dp, [1000 * c * V / 1000 === dp ? dp / 2 : 1000 * c * V / 1000, 2 * L * 1000 * V / tc / 1000 * 2, dp * 9.81 / 10], 1, "kPa"),
      solution: `Critical time 2L/c = ${f(Tc, 3)} s. ${tc <= Tc ? `Closure is rapid: Δp = ρcV = ${f(dp, 1)} kPa` : `Slow closure: Δp ≈ ρcV(2L/c)/t_c = 2ρLV/t_c = ${f(dp, 1)} kPa`}` };
  }, "medium");
  add("cvtime", HGE, GT, "Consolidation – Time Rate", "Geo 8.5.2", () => {
    const H = rnd(2, 12, 0.5), drain = pickOne([1, 2]), cv = rnd(0.5, 6, 0.5), [U, Tv] = pickOne([[50, 0.197], [60, 0.287], [70, 0.403], [90, 0.848]]), Hd = H / drain, t = Tv * Hd * Hd / cv;
    return { q: `A ${H} m clay layer drains ${drain === 2 ? "at top and bottom" : "at the top only"}; cv = ${cv} m²/yr. How long until ${U}% consolidation (Tv = ${Tv})?`,
      ...num(t, [Tv * H * H / cv === t ? t / 4 : Tv * H * H / cv, Tv * Hd / cv, t * U / 50 + 0.01], 2, "yr"), solution: `H_dr = ${f(Hd, 2)} m. t = TvH_dr²/cv = ${Tv}(${f(Hd, 2)})²/${cv} = ${f(t)} yr` };
  }, "medium");
  add("sqfoot", HGE, GT, "Bearing Capacity – Terzaghi", "Geo 8.4.2", () => {
    const [phi, Nc, Nq, Ng] = pickOne([[25, 25.13, 12.72, 8.34], [30, 37.16, 22.46, 19.13], [35, 57.75, 41.44, 45.41]]), B = rnd(1.5, 3, 0.25), Df = rnd(1, 2.5, 0.25), g = rnd(17, 19, 0.5), c = pickOne([0, 10, 15, 25]), FS = 3;
    const qu = 1.3 * c * Nc + g * Df * Nq + 0.4 * g * B * Ng, P = qu / FS * B * B;
    return { q: `A ${B} m square footing is ${Df} m deep in soil with c = ${c} kPa, φ = ${phi}°, γ = ${g} kN/m³ (Nc = ${Nc}, Nq = ${Nq}, Nγ = ${Ng}). With FS = 3 on q_ult, find the allowable column load.`,
      ...num(P, [qu * B * B, (c * Nc + g * Df * Nq + 0.5 * g * B * Ng) / FS * B * B, qu / FS * B], 0, "kN"),
      solution: `q_u = 1.3cNc + γDfNq + 0.4γBNγ = ${f(1.3 * c * Nc)} + ${f(g * Df * Nq)} + ${f(0.4 * g * B * Ng)} = ${f(qu, 1)} kPa. q_a = ${f(qu / FS, 1)} kPa. P = q_a·B² = ${f(P, 0)} kN` };
  }, "hard");
  add("activewt", HGE, GT, "Lateral Earth Pressure", "Geo 8.7", () => {
    const H = rnd(4, 9, 0.5), dw = rnd(1, H - 1, 0.5), phi = rnd(28, 36, 2), g = rnd(16, 18, 0.5), gs = rnd(19, 21, 0.5), q = pickOne([0, 10, 20]), Ka = (1 - Math.sin(rad(phi))) / (1 + Math.sin(rad(phi)));
    const hw = H - dw, gp = gs - 9.81, P1 = Ka * q * H, P2 = 0.5 * Ka * g * dw * dw, P3 = Ka * g * dw * hw, P4 = 0.5 * Ka * gp * hw * hw, Pw = 0.5 * 9.81 * hw * hw, Pt = P1 + P2 + P3 + P4 + Pw;
    return { q: `A ${H} m smooth wall retains sand (φ = ${phi}°, γ = ${g} above the water table, γ_sat = ${gs} kN/m³ below)${q ? ` with a ${q} kPa surcharge` : ""}. The water table is ${dw} m below the top. Find the total active thrust including water, per meter.`,
      ...num(Pt, [Pt - Pw, 0.5 * Ka * gs * H * H + Ka * q * H, P1 + P2 + P3 + 0.5 * Ka * gs * hw * hw], 1, "kN/m"),
      solution: `Ka = ${f(Ka, 4)}. Surcharge ${f(P1)}; dry zone ${f(P2)}; dry soil weight on wet zone ${f(P3)}; submerged soil ${f(P4)}; water ½γw h_w² = ${f(Pw)}. Total = ${f(Pt, 1)} kN/m` };
  }, "hard");
  add("slopec", HGE, GT, "Slope Stability", "Geo 8.8", () => {
    const c = rnd(5, 25), phi = rnd(20, 35), beta = rnd(15, 35), g = rnd(17, 20, 0.5), z = rnd(2, 8, 0.5), b = rad(beta);
    const FS = c / (g * z * Math.cos(b) ** 2 * Math.tan(b)) + Math.tan(rad(phi)) / Math.tan(b);
    return { q: `An infinite slope inclined ${beta}° has c = ${c} kPa, φ = ${phi}°, γ = ${g} kN/m³, no seepage. Find the factor of safety for a slip plane ${z} m deep.`,
      ...num(FS, [Math.tan(rad(phi)) / Math.tan(b), c / (g * z * Math.sin(b) * Math.cos(b)), FS + 0.35], 3),
      solution: `FS = c/(γz cos²β tan β) + tan φ/tan β = ${f(c / (g * z * Math.cos(b) ** 2 * Math.tan(b)), 3)} + ${f(Math.tan(rad(phi)) / Math.tan(b), 3)} = ${f(FS, 3)}` };
  }, "medium");
  add("phase2", HGE, GT, "Soil Properties – Phase Relations", "Geo 8.1", () => {
    const G = rnd(2.6, 2.75, 0.01), w = rnd(10, 30) / 100, g = rnd(17, 21, 0.1), gd = g / (1 + w), e = G * 9.81 / gd - 1, S = w * G / e;
    return pickOne([true, false])
      ? { q: `A soil has moist unit weight ${f(g, 1)} kN/m³, water content ${f(w * 100, 0)}% and Gs = ${f(G)}. Find the void ratio.`, ...num(e, [G * 9.81 / g - 1, e / (1 + e), w * G], 3), solution: `γd = γ/(1 + w) = ${f(gd, 3)} kN/m³. e = Gsγw/γd − 1 = ${f(e, 3)}` }
      : { q: `A soil has moist unit weight ${f(g, 1)} kN/m³, water content ${f(w * 100, 0)}% and Gs = ${f(G)}. Find the degree of saturation.`, ...num(Math.min(S, 1) * 100, [w * G * 100, S / (1 + S) * 100 + 3, (G * 9.81 / g - 1) * 100], 1, "%"), solution: `e = Gsγw(1 + w)/γ − 1 = ${f(e, 3)}. S = wGs/e = ${f(S * 100, 1)}%` };
  }, "hard");
  add("compact", HGE, GT, "Compaction", "Geo 8.6.1", () => {
    const g = rnd(17, 21, 0.1), w = rnd(8, 20) / 100, gmax = rnd(17, 20, 0.1), gd = g / (1 + w), RC = gd / gmax * 100;
    return { q: `A field density test gives moist unit weight ${f(g, 1)} kN/m³ at ${f(w * 100, 0)}% moisture. Proctor maximum dry unit weight is ${f(gmax, 1)} kN/m³. Find the relative compaction.`,
      ...num(RC, [g / gmax * 100, gmax / gd * 100, RC * (1 + w) - 2], 1, "%"), solution: `γd = ${f(g, 1)}/(1 + ${w}) = ${f(gd, 3)} kN/m³. RC = γd/γd,max = ${f(RC, 1)}%` };
  }, "medium");
  add("boussoff", HGE, GT, "Stress Distribution", "Geo 8.5", () => {
    const Q = rnd(100, 2000, 50), z = rnd(1, 8, 0.5), r = rnd(0.5, 6, 0.5), s = 3 * Q / (2 * Math.PI * z * z) * Math.pow(1 / (1 + (r / z) ** 2), 2.5);
    return { q: `A ${Q} kN point load acts at the surface. Using Boussinesq, find the vertical stress ${z} m deep and ${r} m horizontally from the load.`,
      ...num(s, [3 * Q / (2 * Math.PI * z * z), Q / (Math.PI * z * z) * Math.pow(1 / (1 + 2 * (r / z) ** 2), 1.5), s * 2], 3, "kPa"),
      solution: `σz = [3Q/(2πz²)][1/(1 + (r/z)²)]^(5/2) = ${f(3 * Q / (2 * Math.PI * z * z), 3)} × ${f(Math.pow(1 / (1 + (r / z) ** 2), 2.5), 4)} = ${f(s, 3)} kPa` };
  }, "medium");
  add("pilegroup", HGE, GT, "Pile Foundations", "Geo 8.4.2", () => {
    const m = rnd(2, 4), n = rnd(2, 5), D = pickOne([0.3, 0.35, 0.4, 0.45]), s = rnd(2.5, 4, 0.5) * D, th = deg(Math.atan(D / s)), E = 1 - th * ((n - 1) * m + (m - 1) * n) / (90 * m * n), Qs = rnd(300, 900, 50);
    return { q: `A ${m} × ${n} group of ${f(D * 1000, 0)} mm piles is spaced ${f(s, 3)} m center to center. Each pile alone carries ${Qs} kN. Using Converse-Labarre, find the group capacity.`,
      ...num(E * m * n * Qs, [m * n * Qs, E * Qs, (1 - th * (m + n) / (90 * m * n)) * m * n * Qs], 0, "kN"),
      solution: `θ = tan⁻¹(D/s) = ${f(th, 3)}°. E = 1 − θ[(n − 1)m + (m − 1)n]/(90mn) = ${f(E, 4)}. Q_g = E × ${m * n} × ${Qs} = ${f(E * m * n * Qs, 0)} kN` };
  }, "hard");
  add("damOT", HGE, HY, "Dams – Gravity Dam", "Hyd 3.2", () => {
    const Hd = rnd(6, 15), T = rnd(1, 3, 0.5), B = rnd(Hd * 0.6, Hd * 0.9, 0.5), H = rnd(Hd - 3, Hd - 1), gc = 23.5;
    const W1 = gc * T * Hd, W2 = gc * (B - T) * Hd / 2, x1 = T / 2, x2 = T + (B - T) / 3, P = 9.81 * H * H / 2, U = 9.81 * H * B / 2;
    const MR = W1 * (B - x1) + W2 * (B - x2), MO = P * H / 3 + U * 2 * B / 3, FS = MR / MO;
    return { q: `A concrete gravity dam (γc = 23.5 kN/m³) is ${Hd} m high, ${T} m wide at the crest and ${B} m at the base, with a vertical upstream face. Water is ${H} m deep; uplift varies from full head at the heel to zero at the toe. Find the factor of safety against overturning about the toe.`,
      ...num(FS, [MR / (P * H / 3), (W1 * x1 + W2 * x2) / MO, FS * 1.3], 2),
      solution: `Weights: ${f(W1, 1)} kN at ${f(B - x1, 3)} m and ${f(W2, 1)} kN at ${f(B - x2, 3)} m from the toe → M_R = ${f(MR, 1)}. Water P = ${f(P, 1)} kN at ${f(H / 3, 3)} m; uplift U = ${f(U, 1)} kN at ${f(2 * B / 3, 3)} m → M_O = ${f(MO, 1)}. FS = ${f(FS)}` };
  }, "hard");
  // ---------------- MSTE batch 2 ----------------
  add("deferred", "MSTE", "Engineering Economy", "Engineering Economy – Deferred Annuity", "Math 7.2", () => {
    const A = rnd(5000, 50000, 1000), i = rnd(5, 12) / 100, n = rnd(4, 12), k = rnd(2, 6), P = A * PA(i, n) * Math.pow(1 + i, -(k - 1));
    return { q: `${n} annual payments of ₱${f(A, 0)} start at the end of year ${k}. At ${f(i * 100, 0)}%, find their present worth today.`,
      ...num(P, [A * PA(i, n), A * PA(i, n) * Math.pow(1 + i, -k), A * n * Math.pow(1 + i, -(k - 1))], 2),
      solution: `Value one period before the first payment (end of year ${k - 1}): A(P/A,i,${n}) = ${f(A * PA(i, n))}. Bring back ${k - 1} years: × (1 + i)^−${k - 1} = ₱${f(P)}`, unitPrefix: "₱" };
  }, "hard");
  add("bond", "MSTE", "Engineering Economy", "Engineering Economy – Bonds", "Math 7.2", () => {
    const F = pickOne([1000, 5000, 10000, 100000]), r = rnd(4, 12) / 100, i = rnd(4, 14) / 100, n = rnd(5, 20), P = F * r * PA(i, n) + F * Math.pow(1 + i, -n);
    return { q: `A ₱${f(F, 0)} bond pays ${f(r * 100, 0)}% annual interest and matures in ${n} years. What price gives the buyer a yield of ${f(i * 100, 0)}%?`,
      ...num(P, [F, F * r * PA(i, n), F * r * n + F * Math.pow(1 + i, -n)], 2),
      solution: `P = Fr(P/A,i,n) + F(P/F,i,n) = ${f(F * r, 0)}(${f(PA(i, n), 4)}) + ${f(F, 0)}(${f(Math.pow(1 + i, -n), 4)}) = ₱${f(P)}`, unitPrefix: "₱" };
  }, "hard");
  add("capcost", "MSTE", "Engineering Economy", "Engineering Economy – Capitalized Cost", "Math 7.3", () => {
    const C = rnd(500000, 5000000, 100000), M = rnd(10000, 200000, 5000), R = rnd(100000, 1000000, 50000), n = rnd(5, 25, 5), i = rnd(5, 12) / 100;
    const CC = C + M / i + R / (Math.pow(1 + i, n) - 1);
    return { q: `A structure costs ₱${f(C, 0)}, needs ₱${f(M, 0)} a year for maintenance, and ₱${f(R, 0)} for major repairs every ${n} years, forever. At ${f(i * 100, 0)}%, find its capitalized cost.`,
      ...num(CC, [C + M / i, C + (M + R / n) / i, C + M / i + R / i], 2),
      solution: `CC = C + M/i + R/[(1 + i)ⁿ − 1] = ${f(C, 0)} + ${f(M / i)} + ${f(R / (Math.pow(1 + i, n) - 1))} = ₱${f(CC)}`, unitPrefix: "₱" };
  }, "hard");
  add("coordarea", "MSTE", "Surveying", "Surveying – Area by Coordinates", "Surv 3.2.2", () => {
    const p = [[0, 0], [rnd(60, 150), rnd(-20, 20)], [rnd(80, 180), rnd(60, 150)], [rnd(-20, 40), rnd(60, 140)]];
    let s2 = 0; for (let i = 0; i < 4; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % 4]; s2 += x1 * y2 - x2 * y1; }
    const A = Math.abs(s2) / 2;
    return { q: `Find the area of the lot with corners (${p.map((q) => q.join(", ")).join("), (")}) in meters.`,
      ...num(A, [Math.abs(s2), A * 0.9, A + 250], 1, "m²"), solution: `Shoelace: 2A = |Σ(xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)| = ${f(Math.abs(s2), 0)} → A = ${f(A, 1)} m²` };
  }, "medium");
  add("latdep", "MSTE", "Surveying", "Surveying – Traverse", "Surv 3.1", () => {
    const L = rnd(50, 400, 0.5), bd = rnd(5, 85), ns = pickOne(["N", "S"]), ew = pickOne(["E", "W"]), lat = L * Math.cos(rad(bd)) * (ns === "N" ? 1 : -1), dep = L * Math.sin(rad(bd)) * (ew === "E" ? 1 : -1);
    const ask = pickOne(["lat", "dep"]); const ans = ask === "lat" ? lat : dep, other = ask === "lat" ? dep : lat;
    return { q: `A course is ${f(L, 1)} m long with bearing ${ns} ${bd}° ${ew}. Find its ${ask === "lat" ? "latitude" : "departure"}.`,
      ...num(ans, [other, -ans, ask === "lat" ? L * Math.sin(rad(bd)) : L * Math.cos(rad(bd))], 2, "m"),
      solution: `Latitude = L cos β = ${f(lat)} m (${ns === "N" ? "+" : "−"}), departure = L sin β = ${f(dep)} m (${ew === "E" ? "+" : "−"})` };
  }, "easy");
  add("compound", "MSTE", "Surveying", "Surveying – Compound Curves", "Surv 4.2.1.2", () => {
    const R1 = rnd(150, 400, 10), R2 = rnd(100, 300, 10), I1 = rnd(10, 40), I2 = rnd(10, 40), t1 = R1 * Math.tan(rad(I1 / 2)), t2 = R2 * Math.tan(rad(I2 / 2)), L = R1 * rad(I1) + R2 * rad(I2);
    return pickOne([true, false])
      ? { q: `A compound curve has R₁ = ${R1} m (I₁ = ${I1}°) and R₂ = ${R2} m (I₂ = ${I2}°). Find the common tangent length.`, ...num(t1 + t2, [R1 * Math.tan(rad(I1)) + R2 * Math.tan(rad(I2)), t1 * 2, (R1 + R2) * Math.tan(rad((I1 + I2) / 2))], 2, "m"), solution: `t₁ = R₁ tan(I₁/2) = ${f(t1)}, t₂ = R₂ tan(I₂/2) = ${f(t2)}. Common tangent = ${f(t1 + t2)} m` }
      : { q: `A compound curve has R₁ = ${R1} m (I₁ = ${I1}°) and R₂ = ${R2} m (I₂ = ${I2}°). Find its total length.`, ...num(L, [(R1 + R2) / 2 * rad(I1 + I2), 2 * (t1 + t2), L * 1.1], 2, "m"), solution: `L = πR₁I₁/180 + πR₂I₂/180 = ${f(R1 * rad(I1))} + ${f(R2 * rad(I2))} = ${f(L)} m` };
  }, "medium");
  add("hdcurve", "MSTE", "Surveying", "Surveying – Curvature & Refraction", "Surv 2.2", () => {
    const K = rnd(0.5, 8, 0.5), h = 0.0675 * K * K;
    return { q: `Find the combined curvature and refraction correction for a sight of ${f(K, 1)} km.`, ...num(h, [0.0785 * K * K, 0.0112 * K * K, 0.0675 * K], 4, "m"), solution: `h_cr = 0.0675K² = 0.0675(${f(K, 1)})² = ${f(h, 4)} m (curvature alone 0.0785K²)` };
  }, "easy");
  add("runway", "MSTE", "Transportation", "Transportation – Airport Runway", "PSAD 9.2", () => {
    const L0 = rnd(1200, 2400, 100), el = rnd(0, 900, 50), Tr = rnd(25, 35), L1 = L0 * (1 + 0.07 * el / 300), Ts = 15 - 0.0065 * el, L2 = L1 * (1 + (Tr - Ts) / 100);
    return { q: `Basic runway length is ${L0} m. The airport is at ${el} m elevation with a reference temperature of ${Tr}°C. Apply ICAO elevation and temperature corrections.`,
      ...num(L2, [L1, L0 * (1 + 0.07 * el / 300 + (Tr - 15) / 100), L1 * (1 + (Tr - 15) / 100)], 1, "m"),
      solution: `Elevation: ${L0}(1 + 0.07 × ${el}/300) = ${f(L1, 1)} m. Standard temp = 15 − 0.0065(${el}) = ${f(Ts, 2)}°C. Temperature: × (1 + ${f(Tr - Ts, 2)}/100) = ${f(L2, 1)} m` };
  }, "hard");
  add("signal", "MSTE", "Transportation", "Transportation – Signal Timing", "PSAD 9.1.4", () => {
    const Lt = rnd(8, 16), Y = rnd(0.4, 0.8, 0.05), C = (1.5 * Lt + 5) / (1 - Y);
    return { q: `By Webster's method, find the optimum cycle length for lost time ${Lt} s per cycle and Σ(critical flow ratios) = ${f(Y, 2)}.`, ...num(C, [(Lt + 5) / (1 - Y), (1.5 * Lt + 5) / Y, 1.5 * Lt / (1 - Y)], 1, "s"), solution: `C₀ = (1.5L + 5)/(1 − Y) = (${f(1.5 * Lt, 1)} + 5)/${f(1 - Y, 2)} = ${f(C, 1)} s` };
  }, "easy");
  add("accrate", "MSTE", "Transportation", "Transportation – Accident Rates", "PSAD 9.1.4", () => {
    const A = rnd(10, 200), AADT = rnd(2000, 40000, 500), L = rnd(2, 30), yr = rnd(1, 3), R = A * 1e8 / (AADT * 365 * L * yr);
    return { q: `A ${L} km highway with AADT ${AADT.toLocaleString()} had ${A} accidents in ${yr} year${yr > 1 ? "s" : ""}. Find the accident rate per 100 million vehicle-km.`,
      ...num(R, [A * 1e6 / (AADT * 365 * L * yr), R * yr === R ? R * 2 : R * yr, A * 1e8 / (AADT * 365 * yr)], 2), solution: `R = A × 10⁸/(AADT × 365 × L × years) = ${A} × 10⁸/(${AADT} × 365 × ${L} × ${yr}) = ${f(R)}` };
  }, "easy");
  add("pertprob", "MSTE", "Construction Mgmt", "Construction – PERT/CPM", "PSAD 10.4", () => {
    const Te = rnd(20, 60), v = rnd(2, 16), T = Te + rnd(-3, 6), z = (T - Te) / Math.sqrt(v);
    const Phi = (x) => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x >= 0 ? 1 - p : p; };
    const P = Phi(z) * 100;
    return { q: `The critical path's expected time is ${Te} days with variance ${v} days². What is the probability of finishing within ${T} days?`,
      ...num(P, [Phi((T - Te) / v) * 100, Phi(-z) * 100, Phi(z) * 50 + 25], 2, "%"), solution: `z = (T − Te)/σ = (${T} − ${Te})/√${v} = ${f(z, 3)}. P = Φ(z) = ${f(P)}%` };
  }, "hard");
  add("dozer", "MSTE", "Construction Mgmt", "Construction – Equipment", "PSAD 10.7", () => {
    const cap = rnd(1, 5, 0.5), cyc = rnd(20, 60, 5), fill = rnd(0.7, 0.95, 0.05), eff = pickOne([45, 50, 55]), swell = pickOne([0.15, 0.2, 0.25, 0.3]), Ql = 3600 / cyc * cap * fill * eff / 60, Qb = Ql / (1 + swell);
    return { q: `A loader has a ${f(cap, 1)} m³ bucket, a ${cyc} s cycle, fill factor ${f(fill)} and works ${eff} min per hour. The soil swells ${f(swell * 100, 0)}%. Find its output in bank m³ per hour.`,
      ...num(Qb, [Ql, Ql * (1 + swell), 3600 / cyc * cap * fill / (1 + swell)], 1, "m³/h"),
      solution: `Loose output = (3600/${cyc})(${cap})(${f(fill)})(${eff}/60) = ${f(Ql, 1)} LCM/h. Bank = ${f(Ql, 1)}/(1 + ${swell}) = ${f(Qb, 1)} BCM/h` };
  }, "medium");
  add("rebar", "MSTE", "Construction Mgmt", "Construction – Estimates", "PSAD 10.5", () => {
    const d = pickOne([10, 12, 16, 20, 25, 28]), n = rnd(10, 200, 5), L = rnd(3, 12, 0.5), w = d * d / 162, W = w * n * L;
    return { q: `Estimate the weight of ${n} pieces of ${d} mm bars, each ${f(L, 1)} m long.`, ...num(W, [d * d / 100 * n * L, w * n, Math.PI * d * d / 4 * 7.85e-3 * n * L * 1.1], 1, "kg"),
      solution: `Unit weight ≈ d²/162 = ${f(w, 3)} kg/m. W = ${f(w, 3)} × ${n} × ${f(L, 1)} = ${f(W, 1)} kg` };
  }, "easy");
  add("lawsines", "MSTE", "Mathematics", "Trigonometry – Solution of Triangles", "Math 2.3", () => {
    const A = rnd(25, 70), B = rnd(25, 150 - A), a = rnd(5, 50), b = a * Math.sin(rad(B)) / Math.sin(rad(A)), C = 180 - A - B, area = 0.5 * a * b * Math.sin(rad(C));
    return { q: `In triangle ABC, A = ${A}°, B = ${B}° and a = ${a} cm. Find the area.`, ...num(area, [0.5 * a * b, 0.5 * a * b * Math.sin(rad(A)), area * 2], 2, "cm²"),
      solution: `b = a sin B/sin A = ${f(b, 3)} cm. C = ${C}°. Area = ½ab sin C = ${f(area)} cm²` };
  }, "medium");
  add("relrate", "MSTE", "Mathematics", "Differential Calculus – Related Rates", "Math 4.1.3", () => {
    const L = rnd(5, 15), x = rnd(1, L - 1), v = rnd(0.2, 2, 0.1), y = Math.sqrt(L * L - x * x), dy = x * v / y;
    return { q: `A ${L} m ladder leans on a wall. Its foot slides away at ${f(v, 1)} m/s. How fast does the top slide down when the foot is ${x} m from the wall?`,
      ...num(dy, [y * v / x, v, x * v / L], 3, "m/s"), solution: `y = √(${L}² − ${x}²) = ${f(y, 3)} m. dy/dt = −(x/y)(dx/dt) = −(${x}/${f(y, 3)})(${f(v, 1)}) → ${f(dy, 3)} m/s downward` };
  }, "medium");
  add("volrev", "MSTE", "Mathematics", "Integral Calculus – Volumes", "Math 4.2.3", () => {
    const k = rnd(1, 4), a = rnd(1, 5), V = Math.PI * k * k * a ** 3 / 3;
    return { q: `The region under y = ${k === 1 ? "" : k}x from x = 0 to x = ${a} is revolved about the x-axis. Find the volume.`, ...num(V, [Math.PI * k * a * a / 2, V * 3, 2 * Math.PI * k * a ** 3 / 3], 3),
      solution: `Disk method: V = π∫₀^${a} (${k}x)² dx = π(${k * k})(${a})³/3 = ${f(V, 3)} (a cone of radius ${k * a} and height ${a})` };
  }, "medium");
  add("geomprob", "MSTE", "Mathematics", "Probability", "Math 6.6", () => {
    const r = rnd(2, 6), g = rnd(2, 6), b = rnd(1, 5), n = r + g + b, P = r / n * (r - 1) / (n - 1);
    return { q: `A box has ${r} red, ${g} green and ${b} blue balls. Two are drawn without replacement. What is the probability both are red?`,
      ...num(P, [(r / n) ** 2, r / n, r * (r - 1) / (n * n)], 4), solution: `P = (${r}/${n})(${r - 1}/${n - 1}) = ${f(P, 4)}` };
  }, "medium");

  // Fix templates that return a peso amount: prefix the choices.
  function build(t) {
    let g = null;
    for (let tries = 0; !g && tries < 20; tries++) g = t.make();
    if (g.unitPrefix) { g.choices = g.choices.map((c) => g.unitPrefix + c); delete g.unitPrefix; }
    return g;
  }
  // Difficulty per template: easy = one formula, medium = two or three steps, hard = several steps or code checks.
  const LEVEL = {
    easy: "cmpd eff ap gp ptline ncr tempcorr sag stadia earth greenshields sms pert chb cement contin orifice critical rational gsat hoop thermal axial bolts",
    hard: "height box cool vcurve bearing rcbeam column consol",
  };
  T.forEach((t) => { t.difficulty = t.level || (LEVEL.easy.split(" ").includes(t.id) ? "easy" : LEVEL.hard.split(" ").includes(t.id) ? "hard" : "medium"); });
  window.GENERATORS = T;
  window.makeGeneratedQuestion = (t, k) => ({ id: `gen-${t.id}-${k}`, subject: t.subject, area: t.area, topic: t.topic, syl: t.syl, srcType: SRC, difficulty: t.difficulty, generated: true, ...build(t) });
  if (window.QUESTIONS) {
    T.forEach((t) => { for (let k = 1; k <= PER_TEMPLATE; k++) { try { window.QUESTIONS.push(window.makeGeneratedQuestion(t, k)); } catch (e) { console.warn("generator failed", t.id, e); } } });
  }
})();
