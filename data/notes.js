// Topic notes and formula summaries, written for this app and grouped by board subject and area.
// Also EXAM_INFO: facts about the PRC CE licensure exam, with sources and the date they were checked.
window.EXAM_INFO = {
  checked: "December 7, 2026",
  facts: [
    ["Subjects and weights", "Structural Analysis & Design (PSAD) 35%; Applied Mathematics, Surveying, Transportation & Highway Engineering, and Construction Management & Methods (AMSTHC, shown in this app as MSTE) 35%; Hydraulics & Geotechnical Engineering (HGE) 30%. Topics follow the Board's Tables of Specifications (Board Res. No. 01, s. 2022)."],
    ["Passing rule", "A general weighted average of at least 70%, with no subject rating below 50%."],
    ["Exam days (since March 2026)", "Day 1: PSAD, 8:00 AM–2:00 PM. Day 2: AMSTHC, 8:00 AM–1:00 PM, then HGE, 2:00–6:00 PM (Board Res. No. 01, s. 2026)."],
    ["2027 schedule", "CELE on March 1–2, 2027 and September 25–26, 2027 (PRC Res. No. 2270, s. 2026). Apply online through PRC LERIS. Reported filing window for March 2027: Nov 27, 2026 – Jan 25, 2027. Confirm on prc.gov.ph before filing."],
    ["Calculators", "Only Board-approved non-programmable calculators. Board Res. No. 05, s. 2024 removed the Casio fx-570ES Plus from the allowed list; check the current list in your Notice of Admission."],
    ["First-timer documents", "PSA birth certificate (and PSA marriage certificate if applicable), Transcript of Records with photo and the remark \"For Board Examination Purposes\", valid NBI clearance, and the exam fee, among others. Check LERIS for the current list."],
  ],
  rates: [
    ["Sep 2026", 6337, 17062], ["Mar 2026", 6438, 18370], ["Nov 2025", 4268, 14043], ["Apr 2025", 4940, 16913],
    ["Nov–Dec 2024", 6835, 18436], ["Apr 2024", 6680, 17010],
  ],
  sources: [
    ["PRC exam programs and schedules", "https://www.prc.gov.ph"],
    ["CELE structure, 2026 subject order, calculators (summary of Board resolutions)", "https://open-exam-prep.com/study-guides/ph-prc-civil-engineering/exam-overview-ethics/cele-structure-format"],
    ["2027 exam dates (PRC Res. 2270)", "https://www.thesummitexpress.com/2026/11/prc-releases-2027-board-exam-schedule.html"],
    ["Recent results and passing rates", "https://wiseph.net/civil-engineers-board-exam-results/"],
  ],
};

window.NOTES = [
  // ===================== MSTE =====================
  { subject: "MSTE", area: "Mathematics", topic: "Algebra", points: [
    "Remainder theorem: f(x) ÷ (x − r) leaves remainder f(r). Factor theorem: f(r) = 0 means (x − r) is a factor.",
    "For ax² + bx + c = 0: sum of roots −b/a, product c/a. Discriminant b² − 4ac decides real/equal/complex roots.",
    "Work, mixture, age, digit, clock and motion problems: write one equation per fact, then solve the system.",
    "Clock: the minute hand gains 5.5° per minute on the hour hand.",
  ], formulas: [
    "AP: aₙ = a₁ + (n − 1)d;  Sₙ = (n/2)(a₁ + aₙ)", "GP: aₙ = a₁rⁿ⁻¹;  Sₙ = a₁(1 − rⁿ)/(1 − r);  S∞ = a₁/(1 − r), |r| < 1",
    "HP: reciprocals form an AP", "Binomial (r+1)th term: C(n,r) aⁿ⁻ʳ bʳ", "log_b(xy) = log_b x + log_b y;  log_b x = ln x/ln b",
  ]},
  { subject: "MSTE", area: "Mathematics", topic: "Trigonometry", points: [
    "Use the law of sines for AAS/ASA and the ambiguous SSA case; law of cosines for SAS and SSS.",
    "Angles of elevation/depression are measured from the horizontal.",
    "Spherical triangles: the angles sum to more than 180°; the excess E gives the area.",
  ], formulas: [
    "a/sin A = b/sin B = c/sin C", "c² = a² + b² − 2ab cos C", "Area = ½ab sin C = √[s(s−a)(s−b)(s−c)]",
    "sin 2x = 2 sin x cos x;  cos 2x = 1 − 2sin²x = 2cos²x − 1", "sinh x = (eˣ − e⁻ˣ)/2;  cosh x = (eˣ + e⁻ˣ)/2;  cosh² − sinh² = 1",
    "Spherical area = πR²E/180°", "1 rev = 360° = 2π rad = 400 grad = 6400 mils",
  ]},
  { subject: "MSTE", area: "Mathematics", topic: "Analytic Geometry", points: [
    "Conic type from Ax² + Bxy + Cy² + …: B² − 4AC < 0 ellipse (circle if A = C, B = 0), = 0 parabola, > 0 hyperbola.",
    "Rotation by θ with cot 2θ = (A − C)/B removes the xy term.",
  ], formulas: [
    "Distance point to line: |Ax₀ + By₀ + C|/√(A² + B²)", "Angle between lines: tan θ = |(m₂ − m₁)/(1 + m₁m₂)|",
    "Circle: (x − h)² + (y − k)² = r²", "Parabola y² = 4ax: focus (a, 0), latus rectum 4a",
    "Ellipse: c² = a² − b², e = c/a < 1;  Hyperbola: c² = a² + b², e = c/a > 1, asymptotes y = ±(b/a)x",
    "Polar: x = r cos θ, y = r sin θ, r² = x² + y²",
  ]},
  { subject: "MSTE", area: "Mathematics", topic: "Calculus", points: [
    "Maxima/minima: set f′(x) = 0; f″ < 0 is a maximum, f″ > 0 a minimum.",
    "Related rates: write the relation, differentiate with respect to time, then substitute the instant's values.",
    "L'Hôpital's rule for 0/0 or ∞/∞ limits: differentiate top and bottom separately.",
  ], formulas: [
    "Radius of curvature R = [1 + (y′)²]^(3/2)/|y″|", "Area = ∫(y_top − y_bottom)dx",
    "Disk: V = π∫y²dx;  Shell: V = 2π∫x·y dx", "Arc length s = ∫√(1 + (y′)²)dx", "Centroid x̄ = ∫x dA / A",
    "∫u dv = uv − ∫v du", "Work by spring = ½kx²",
  ]},
  { subject: "MSTE", area: "Mathematics", topic: "Differential Equations", points: [
    "Separable: put all y terms with dy and x terms with dx, then integrate.",
    "Exact: M dx + N dy = 0 is exact when ∂M/∂y = ∂N/∂x.",
    "Linear y′ + P(x)y = Q(x): integrating factor e^(∫P dx).",
    "Constant-coefficient 2nd order: real distinct roots → C₁e^(r₁x) + C₂e^(r₂x); repeated → (C₁ + C₂x)e^(rx); complex a ± bi → e^(ax)(C₁cos bx + C₂sin bx).",
  ], formulas: [
    "Growth/decay: N = N₀e^(kt);  doubling time = ln 2/k", "Newton's cooling: T − Tₛ = (T₀ − Tₛ)e^(−kt)",
  ]},
  { subject: "MSTE", area: "Mathematics", topic: "Probability & Statistics", points: [
    "Use permutations when order matters, combinations when it doesn't.",
    "Circular arrangements of n: (n − 1)!. Arrangements with repeated items: n!/(n₁!n₂!…).",
    "Sample standard deviation divides by n − 1; population by n.",
  ], formulas: [
    "P(n,r) = n!/(n − r)!;  C(n,r) = n!/[r!(n − r)!]", "Binomial: P(x) = C(n,x)pˣ(1 − p)ⁿ⁻ˣ", "Poisson: P(x) = λˣe^(−λ)/x!",
    "Normal: z = (x − μ)/σ", "P(A or B) = P(A) + P(B) − P(A and B)", "Bayes: P(A|B) = P(B|A)P(A)/P(B)",
  ]},
  { subject: "MSTE", area: "Mathematics", topic: "Vectors, Matrices & Complex Numbers", points: [
    "Dot product gives angle and projection; cross product gives area and a normal vector.",
    "det of a product = product of dets; swapping two rows changes the sign.",
  ], formulas: [
    "A·B = |A||B|cos θ;  comp_B A = A·B/|B|", "|A × B| = area of parallelogram", "2×2 inverse: (1/det)[d −b; −c a]",
    "Cramer: x = Dₓ/D", "De Moivre: (r∠θ)ⁿ = rⁿ∠nθ", "∇·F = ∂P/∂x + ∂Q/∂y + ∂R/∂z",
  ]},
  { subject: "MSTE", area: "Engineering Economy", topic: "Engineering Economy", points: [
    "Draw a cash flow diagram first. Annuity formulas assume end-of-period payments unless stated (annuity due = × (1 + i)).",
    "Compare alternatives over the same study period: present worth, annual worth, future worth, IRR or B/C.",
    "Capitalized cost = first cost + present worth of perpetual costs.",
  ], formulas: [
    "Simple: F = P(1 + in);  Compound: F = P(1 + i)ⁿ;  Continuous: F = Pe^(rn)", "Effective: i_eff = (1 + r/m)ᵐ − 1",
    "P = A[1 − (1 + i)⁻ⁿ]/i;  F = A[(1 + i)ⁿ − 1]/i;  Perpetuity P = A/i", "Gradient: P = (G/i)[(P/A,i,n) − n(1 + i)⁻ⁿ]",
    "SL: d = (C − S)/n;  SYD: dₖ = (C − S)(n − k + 1)/[n(n + 1)/2]", "Declining balance: k = 1 − (S/C)^(1/n), BVₘ = C(1 − k)ᵐ",
    "Sinking fund: d = (C − S)i/[(1 + i)ⁿ − 1]", "Bond: P = Zr(P/A,i,n) + C(P/F,i,n)", "Break-even units = fixed cost/(price − variable cost)",
    "Real rate: (i − f)/(1 + f);  Discount rate d = i/(1 + i)",
  ]},
  { subject: "MSTE", area: "Surveying", topic: "Measurements & Leveling", points: [
    "Tape too long → measured distance too short → add the correction (and vice versa when laying out).",
    "Temperature above standard lengthens a steel tape; sag always shortens the reading (subtract).",
    "Reciprocal leveling cancels curvature, refraction and line-of-sight error: average the two differences.",
    "Weights of measurements are inversely proportional to the square of their probable errors.",
  ], formulas: [
    "Temperature: C = αL(T − Ts), α(steel) ≈ 11.6 × 10⁻⁶/°C", "Pull: C = (P − Ps)L/(AE)", "Sag: C = w²L³/(24P²)",
    "Slope: H = √(s² − h²) ≈ s − h²/(2s)", "Elevation = BM + ΣBS − ΣFS", "Curvature & refraction: h = 0.0675K² m (K in km)",
    "Stadia: H = Ks cos²θ + C cos θ;  V = ½Ks sin 2θ + C sin θ", "Probable error of a sum: √(ΣE²)",
  ]},
  { subject: "MSTE", area: "Surveying", topic: "Traverse & Areas", points: [
    "Latitude = L cos(bearing), departure = L sin(bearing). North/East positive.",
    "Compass (Bowditch) rule: corrections proportional to course length. Transit rule: proportional to |lat| or |dep|.",
    "Magnetic declination: east declination → true bearing = magnetic + declination for NE lines.",
  ], formulas: [
    "LEC = √(ΣL² + ΣD²);  REC = LEC/perimeter", "DMD₁ = Dep₁;  DMDₙ = DMDₙ₋₁ + Depₙ₋₁ + Depₙ;  2A = Σ(DMD × Lat)",
    "Coordinates: 2A = |Σ(xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)|", "Trapezoidal: A = d[(h₁ + hₙ)/2 + Σh]", "Simpson's ⅓ (odd number of offsets): A = (d/3)[h₁ + hₙ + 4Σh_even + 2Σh_odd]",
  ]},
  { subject: "MSTE", area: "Surveying", topic: "Route Surveying & Earthwork", points: [
    "Simple curve parts: PC, PI, PT, tangent T, external E, middle ordinate M, long chord C.",
    "Compound curve: common tangent = t₁ + t₂. Reverse curve: two curves bending opposite ways.",
    "Spiral eases curvature from 0 to 1/R; superelevation is run out over the spiral.",
    "Vertical curve: the parabola's offsets from the tangent vary with the square of distance.",
  ], formulas: [
    "T = R tan(I/2);  Lc = πRI/180;  E = R[sec(I/2) − 1];  M = R[1 − cos(I/2)];  C = 2R sin(I/2)",
    "Arc basis (20 m): D = 1145.916/R", "Superelevation: e + f = v²/(127R) (v in kph)", "Spiral angle θs = Ls/(2R) rad",
    "Vertical curve high/low point from PC: x = g₁L/(g₁ − g₂);  y = y_PC + g₁x − (g₁ − g₂)x²/(2L)",
    "End area: V = L(A₁ + A₂)/2;  Prismoidal: V = (L/6)(A₁ + 4Am + A₂)", "Borrow pit: V = (A/4)(Σh₁ + 2Σh₂ + 3Σh₃ + 4Σh₄)",
  ]},
  { subject: "MSTE", area: "Surveying", topic: "Astronomy, Triangulation & Hydrographic", points: [
    "The altitude of the celestial pole equals the observer's latitude.",
    "15° of longitude = 1 hour of time; Philippine Standard Time is based on 120° E.",
    "Resection (three-point problem) locates the instrument from three known points.",
    "Soundings are reduced to chart datum (mean lower low water) for nautical charts.",
  ], formulas: ["Spherical excess e″ = (A/R²) × 206,265", "PZS triangle: sides co-latitude, co-declination, co-altitude"] },
  { subject: "MSTE", area: "Transportation", topic: "Highway & Traffic Engineering", points: [
    "Space mean speed (harmonic mean) is used with density; time mean speed is the arithmetic mean of spot speeds.",
    "Greenshields: speed falls linearly with density; capacity occurs at half the jam density.",
    "Downgrades lengthen braking distance: use f − G.",
  ], formulas: [
    "q = kv;  headway h = 3600/q;  spacing = 1000/k", "Greenshields: v = v_f(1 − k/k_j);  q_max = v_f k_j/4",
    "SSD = 0.278Vt + V²/[254(f ± G)]", "PHF = V/(4V₁₅)", "Webster: C₀ = (1.5L + 5)/(1 − Y)",
    "Accident rate per 100 MVK = A × 10⁸/(AADT × 365 × L)", "Rigid pavement (corner): t = √(3W/f)",
    "ICAO runway: +7% per 300 m elevation, +1% per °C above standard temp (15 − 0.0065h), +20% per 1% effective gradient",
  ]},
  { subject: "MSTE", area: "Construction Mgmt", topic: "Construction Management & Estimating", points: [
    "Critical path = longest path; its activities have zero total float.",
    "Contracts: lump sum (contractor carries quantity risk), unit price, cost-plus (owner carries cost risk).",
    "Bid security binds the bidder; performance security covers the contract; retention and warranty cover defects.",
    "Liquidated damages are a pre-agreed amount per day of delay.",
  ], formulas: [
    "PERT: te = (a + 4m + b)/6;  σ = (b − a)/6;  z = (T − ΣTe)/√Σσ²", "Total float = LS − ES = LF − EF",
    "Cement per m³ (40 kg bags): AA 12, A 9, B 7.5, C 6", "CHB 10×20×40: 12.5 pcs per m²", "Rebar mass ≈ d²/162 kg/m (d in mm)",
    "Production = (60/cycle min) × capacity × fill factor × efficiency", "Bank volume = loose volume/(1 + swell)",
  ]},
  // ===================== HGE =====================
  { subject: "HGE", area: "Hydraulics", topic: "Fluid Properties & Statics", points: [
    "Pressure at a point acts equally in all directions and increases linearly with depth.",
    "Center of pressure is always below the centroid of a submerged plane (except a horizontal one).",
    "Curved surfaces: horizontal force = force on the vertical projection; vertical force = weight of fluid above (real or imaginary).",
    "A floating body is stable when the metacenter is above the center of gravity (GM > 0).",
  ], formulas: [
    "γ = ρg;  s = γ/γ_water;  ν = μ/ρ", "τ = μ(dV/dy)", "Capillary rise h = 4σcos θ/(γd)", "Ev = −Δp/(ΔV/V)",
    "p = γh;  manometer: sum pressure changes along the tube", "F = γȳA;  y_p = ȳ + I_g/(ȳA)",
    "Buoyancy = γ × displaced volume", "Metacentric: BM = I/V_d;  GM = BM − BG",
    "Linear accel: tan θ = a/g;  vertical: p = γh(1 ± a/g)", "Rotation: paraboloid height h = ω²r²/(2g)",
  ]},
  { subject: "HGE", area: "Hydraulics", topic: "Fluid Flow & Pipes", points: [
    "Energy equation between two points: z + p/γ + V²/2g + pump head = same + losses + turbine head.",
    "Re < 2,000 laminar; > 4,000 turbulent (pipes).",
    "Series pipes: same Q, losses add. Parallel pipes: same head loss, flows add.",
  ], formulas: [
    "Q = AV;  A₁V₁ = A₂V₂", "Re = VD/ν", "Darcy: h_f = fLV²/(2gD) = 0.0826fLQ²/D⁵;  laminar f = 64/Re",
    "Hazen-Williams: Q = 0.2785CD^2.63S^0.54", "Manning (pipe full): h_f = 10.29n²LQ²/D^(16/3)",
    "Power = γQH;  efficiency = output/input", "Water hammer (instant closure): Δp = ρcV", "Jet on fixed plate: F = ρQV",
    "Affinity: Q ∝ N, H ∝ N², P ∝ N³", "Froude models: V_r = L_r^½, Q_r = L_r^(5/2)",
  ]},
  { subject: "HGE", area: "Hydraulics", topic: "Orifices, Weirs & Open Channels", points: [
    "Cd = Cc × Cv. Unsteady draining: time depends on √h, not h.",
    "Best hydraulic section minimizes wetted perimeter: rectangle b = 2d; trapezoid is half a hexagon; triangle has 90° vertex.",
    "Fr < 1 subcritical, Fr > 1 supercritical. A hydraulic jump turns supercritical flow subcritical.",
  ], formulas: [
    "Orifice: Q = Cd A√(2gh)", "Draining: t = 2A_t(√h₁ − √h₂)/(Cd a√(2g))", "Rectangular weir (Francis): Q = 1.84(L − 0.1nH)H^1.5",
    "90° V-notch: Q = 1.4H^2.5", "Manning: V = (1/n)R^(2/3)S^(1/2)", "Chezy: V = C√(RS)",
    "Critical depth (rectangular): yc = (q²/g)^(1/3);  E_min = 1.5yc", "E = y + V²/2g;  Fr = V/√(gD)",
    "Jump: y₂ = (y₁/2)[√(1 + 8Fr₁²) − 1]", "Jet rise: h sin²θ (Cv = 1)",
  ]},
  { subject: "HGE", area: "Hydraulics", topic: "Hydrology, Dams & Irrigation", points: [
    "Average rainfall: arithmetic mean, Thiessen polygons (area-weighted), isohyets.",
    "φ-index = constant loss rate that leaves the observed runoff.",
    "Gravity dams: check overturning (ΣM_R/ΣM_O), sliding (μΣV/ΣH) and base pressure (keep the resultant in the middle third).",
  ], formulas: [
    "Rational method: Q = CiA/360 (i mm/h, A ha, Q m³/s)", "Risk of at least one T-yr event in n yr: 1 − (1 − 1/T)ⁿ",
    "Storage: ΔS = (I − O)Δt", "Unconfined well: Q = πk(h₂² − h₁²)/ln(r₂/r₁)", "Confined well: Q = 2πkb(h₂ − h₁)/ln(r₂/r₁)",
    "Transmissivity T = kb", "Delta Δ = 8.64B/D (m; B days, D ha/cumec)", "Irrigation depth d = (γd/γw)D(FC − m)",
    "Base pressure: q = (R_y/B)(1 ± 6e/B)",
  ]},
  { subject: "HGE", area: "Hydraulics", topic: "Water Supply & Wastewater", points: [
    "Treatment train: screening → coagulation/flocculation → sedimentation → filtration → disinfection.",
    "Slow sand filters rely on the schmutzdecke and are scraped; rapid sand filters need coagulation and are backwashed.",
    "Chlorine dose = demand + residual.",
  ], formulas: [
    "Geometric growth P = P₀(1 + r)ⁿ;  arithmetic P = P₀ + kn", "Detention time t = V/Q;  overflow rate = Q/A_surface",
    "Stokes: v_s = g(s − 1)d²/(18ν)", "Mass rate (kg/day) = mg/L × MLD", "BOD₅ = (D₁ − D₂)/P;  BOD_t = L₀(1 − e^(−kt))",
    "F/M = QS₀/(VX)", "Hydraulic retention θ = V/Q;  sludge age θc = VX/(QwXr)",
  ]},
  { subject: "HGE", area: "Geotechnical", topic: "Soil Properties & Classification", points: [
    "USCS: coarse if more than 50% retained on No. 200; well graded sand needs Cu ≥ 6 and 1 ≤ Cc ≤ 3 (gravel Cu ≥ 4).",
    "AASHTO: lower group index = better subgrade.",
    "SPT N: loose 4–10, medium dense 10–30, dense 30–50.",
  ], formulas: [
    "Se = wGs;  n = e/(1 + e);  e = n/(1 − n)", "γ = (Gs + Se)γw/(1 + e);  γd = γ/(1 + w)",
    "Dr = (e_max − e)/(e_max − e_min)", "PI = LL − PL;  LI = (w − PL)/PI", "Cu = D₆₀/D₁₀;  Cc = D₃₀²/(D₁₀D₆₀)",
    "GI = (F − 35)[0.2 + 0.005(LL − 40)] + 0.01(F − 15)(PI − 10)", "Relative compaction = γd field/γd max",
  ]},
  { subject: "HGE", area: "Geotechnical", topic: "Permeability, Seepage & Effective Stress", points: [
    "Effective stress σ′ = σ − u controls strength and settlement.",
    "Water standing above the ground adds equally to σ and u, so it doesn't change σ′ in the soil.",
    "Upward seepage reduces σ′; quick condition when i reaches i_c.",
  ], formulas: [
    "Darcy: q = kiA", "Constant head: k = QL/(Aht);  falling head: k = (aL/At)ln(h₁/h₂)",
    "Layers: k_h = Σkh/H;  k_v = H/Σ(h/k)", "Flow net: q = kH(N_f/N_d)", "i_c = (Gs − 1)/(1 + e) = γ′/γw",
    "σ′ = σ − u;  γ′ = γ_sat − γw",
  ]},
  { subject: "HGE", area: "Geotechnical", topic: "Consolidation, Stresses & Strength", points: [
    "Normally consolidated clay: use Cc. Overconsolidated: use Cs up to the preconsolidation pressure.",
    "Drainage path H_dr = half the layer if drained top and bottom.",
    "Failure plane makes 45° + φ/2 with the major principal plane.",
  ], formulas: [
    "S = [CcH/(1 + e₀)]log[(σ₀′ + Δσ)/σ₀′]", "Cc ≈ 0.009(LL − 10)", "t = T_vH_dr²/c_v (T_v = 0.197 at U = 50%, 0.848 at 90%)",
    "Boussinesq (below load): σz = 3Q/(2πz²);  general: [3Q/(2πz²)][1/(1 + (r/z)²)]^(5/2)",
    "Westergaard: σz = [Q/(πz²)][1/(1 + 2(r/z)²)]^(3/2)", "2:1 method: Δσ = P/[(B + z)(L + z)]",
    "τ = c + σ tan φ;  c = 0: sin φ = (σ₁ − σ₃)/(σ₁ + σ₃)", "σ₁ = σ₃tan²(45 + φ/2) + 2c tan(45 + φ/2)", "c_u = q_u/2",
  ]},
  { subject: "HGE", area: "Geotechnical", topic: "Bearing Capacity, Earth Pressure & Slopes", points: [
    "Terzaghi factors depend only on φ; use the shape factors for square and circular footings.",
    "Rankine assumes a smooth wall; active thrust from a triangle acts at H/3.",
    "Pile skin friction in clay uses the α method; end bearing qNq or 9c_u.",
  ], formulas: [
    "Strip: q_u = cNc + qNq + ½γBNγ", "Square: q_u = 1.3cNc + qNq + 0.4γBNγ;  circle: 1.3cNc + qNq + 0.3γBNγ",
    "FS = q_u/q_allow;  q_net = q_u − γDf", "Ka = (1 − sin φ)/(1 + sin φ);  Kp = 1/Ka;  K₀ ≈ 1 − sin φ",
    "Pa = ½Kaγ H² (+ KaqH for surcharge)", "Infinite slope (dry sand): FS = tan φ/tan β", "Pile: Q_s = αc_u(perimeter)L",
  ]},
  // ===================== PSAD =====================
  { subject: "PSAD", area: "Mechanics & Strength", topic: "Statics", points: [
    "Equilibrium: ΣFx = 0, ΣFy = 0, ΣM = 0. A two-force member carries force along its axis.",
    "Method of sections: pick a moment center where two unknown members meet.",
    "Zero-force members: at an unloaded joint with two non-collinear members, both are zero.",
    "Friction: impending motion when F = μN; angle of repose tan θ = μ.",
  ], formulas: [
    "Belt friction: T₂/T₁ = e^(μβ)", "Parabolic cable: H = wL²/(8d);  T_max = √(H² + (wL/2)²)",
    "Centroid ȳ = ΣAy/ΣA", "Parallel axis: I = I_c + Ad²", "Rectangle: I_c = bh³/12, I_base = bh³/3;  triangle: bh³/36;  circle: πd⁴/64",
    "Truss stability: m + r = 2j (determinate)",
  ]},
  { subject: "PSAD", area: "Mechanics & Strength", topic: "Dynamics", points: [
    "Plastic collision: bodies move together; momentum conserved, energy lost.",
    "Rolling without slipping: a = g sin θ/(1 + k²/r²).",
  ], formulas: [
    "v = v₀ + at;  s = v₀t + ½at²;  v² = v₀² + 2as", "Projectile: R = v²sin 2θ/g;  H = (v sin θ)²/(2g)",
    "F = ma;  W = Fd;  KE = ½mv²;  PE = mgh", "Impulse = FΔt = Δ(mv)", "e = (v₂′ − v₁′)/(v₁ − v₂);  bounce e = √(h₂/h₁)",
    "Banking: tan θ = v²/(gR)", "Rotation: KE = ½Iω²;  solid disk I = ½mr²;  T = Iα",
  ]},
  { subject: "PSAD", area: "Mechanics & Strength", topic: "Strength of Materials", points: [
    "Statically indeterminate axial problems: use equilibrium plus compatibility of deformations.",
    "Thermal stress appears only when expansion is restrained.",
    "Max shear in a rectangular beam is 1.5 times the average, at the neutral axis.",
  ], formulas: [
    "σ = P/A;  δ = PL/(AE);  δ_T = αLΔT;  σ_T = EαΔT", "Thin cylinder: σ_t = pD/(2t), σ_L = pD/(4t);  sphere: pD/(4t)",
    "Torsion: τ = Tc/J = 16T/(πd³);  θ = TL/(JG);  P = 2πNT/60", "Flexure: f = Mc/I = M/S;  rectangle S = bh²/6",
    "Shear: τ = VQ/(Ib)", "Principal: σ₁,₂ = (σx + σy)/2 ± √[((σx − σy)/2)² + τ²]",
    "Impact: σ = (W/A)[1 + √(1 + 2h/δ_st)]", "Euler: P_cr = π²EI/(KL)²; K = 1 pinned, 0.5 fixed, 0.7 fixed-pinned, 2 cantilever",
  ]},
  { subject: "PSAD", area: "Mechanics & Strength", topic: "Beam Deflections & Indeterminate Beams", points: [
    "Methods: double integration, area-moment, conjugate beam, superposition.",
    "Propped cantilever with UDL: prop reaction 3wL/8, fixed-end moment wL²/8.",
  ], formulas: [
    "Simple, UDL: δ = 5wL⁴/(384EI), M = wL²/8", "Simple, center load: δ = PL³/(48EI), M = PL/4",
    "Cantilever, end load: δ = PL³/(3EI);  UDL: wL⁴/(8EI)", "Fixed-fixed UDL: FEM = wL²/12, δ = wL⁴/(384EI)",
    "Fixed-fixed center load: FEM = PL/8",
  ]},
  { subject: "PSAD", area: "Structural Design", topic: "Structural Analysis", points: [
    "Degree of indeterminacy (beams/frames): unknown reactions − 3 (plus internal releases).",
    "Influence lines show the effect of a unit moving load; max moment under a load train occurs with midspan halfway between the resultant and the nearest heavy load.",
    "Moment distribution: DF = k/Σk; carry-over ½ to fixed far ends.",
    "Portal method: interior columns take twice the shear of exterior columns.",
  ], formulas: [
    "Stiffness: 4EI/L (far end fixed), 3EI/L (far end pinned)", "Castigliano: Δ = ∂U/∂P", "Virtual work: Δ = Σ(nNL/AE) or ∫mM/EI dx",
  ]},
  { subject: "PSAD", area: "Structural Design", topic: "Loads (NSCP 2015)", points: [
    "Static seismic base shear needs Cv, Ca, I, R, T and W; check the maximum and minimum limits.",
    "F_t = 0.07TV (≤ 0.25V) at the top only when T > 0.7 s.",
    "Wind velocity pressure uses basic wind speed V in m/s.",
  ], formulas: [
    "V = CvIW/(RT);  max 2.5CaIW/R;  min 0.11CaIW", "Fx = (V − F_t)w_xh_x/Σw_ih_i",
    "q_z = 0.613K_zK_ztK_dV² (N/m²)", "LRFD: 1.4D;  1.2D + 1.6L + 0.5Lr;  1.2D + 1.0E + L",
  ]},
  { subject: "PSAD", area: "Structural Design", topic: "Steel Design", points: [
    "Tension: check gross yielding, net fracture and block shear.",
    "Compression: slenderness KL/r; Cc = √(2π²E/Fy) separates inelastic and elastic buckling (ASD).",
    "Compact braced beams: Fb = 0.66Fy (ASD).",
  ], formulas: [
    "ASD tension: 0.60FyAg and 0.50FuAe", "Net width: w − Σd + Σs²/(4g)", "Ae = UAn",
    "Block shear: Rn = min(0.6FuAnv, 0.6FyAgv) + UbsFuAnt", "Fillet weld: strength = 0.707tL × allowable", "Bolt shear: n × planes × (πd²/4) × Fv",
    "Shape factor = Z/S (rectangle 1.5)", "Plastic collapse, fixed beam center load: P = 8Mp/L",
  ]},
  { subject: "PSAD", area: "Structural Design", topic: "Reinforced & Prestressed Concrete", points: [
    "Tension-controlled when εt ≥ 0.005 (φ = 0.90); compression-controlled when εt ≤ 0.002 (φ = 0.65 tied, 0.75 spiral).",
    "Punching shear section at d/2 from the column face; one-way shear at d.",
    "One-way slab minimum thickness: simply supported L/20, one end continuous L/24, both L/28, cantilever L/10.",
  ], formulas: [
    "β₁ = 0.85 for f'c ≤ 28 MPa; minus 0.05 per 7 MPa above (min 0.65)", "a = Asfy/(0.85f'cb);  Mn = Asfy(d − a/2)",
    "ρb = 0.85β₁f'c/fy × 600/(600 + fy);  ρmin = max(1.4/fy, √f'c/(4fy))", "Vc = 0.17λ√f'c bwd;  s = Avfytd/Vs",
    "Tied: φPn(max) = 0.80(0.65)[0.85f'c(Ag − Ast) + fyAst];  spiral uses 0.85 and 0.75",
    "Ec = 4700√f'c;  fr = 0.62√f'c;  Mcr = frIg/yt", "Prestress fiber stress: f = −P/A ∓ Pe/S ± M/S",
  ]},
  { subject: "PSAD", area: "Structural Design", topic: "Timber Design", points: [
    "Timber is strongest parallel to the grain; bearing across the grain is much weaker.",
    "Check bending, shear and deflection for beams; slenderness for columns (Le/d ≤ 50).",
  ], formulas: ["f_b = 6M/(bd²)", "f_v = 3V/(2bd)", "Column: F′c = 0.3E/(Le/d)² (not over Fc)"] },
];
