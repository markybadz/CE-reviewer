// Question bank for the CE Board Exam Reviewer.
// Each question: id, subject, topic, q (stem), choices (4 strings), answer (index of correct choice), solution.
// Subjects follow the PRC CE licensure exam:
//   MSTE = Mathematics, Surveying & Transportation Engineering
//   HGE  = Hydraulics & Geotechnical Engineering
//   PSAD = Structural Design & Construction (Principles of Structural Analysis & Design)
window.SUBJECTS = {
  MSTE: "Mathematics, Surveying & Transportation Engineering",
  HGE: "Hydraulics & Geotechnical Engineering",
  PSAD: "Structural Design & Construction",
};

window.QUESTIONS = [
  // ---------- MSTE ----------
  {
    id: "mste-001", subject: "MSTE", topic: "Engineering Economy",
    q: "₱10,000 is invested at 8% simple interest for 3 years. What is the amount at the end of 3 years?",
    choices: ["₱12,400", "₱12,597", "₱12,000", "₱12,800"], answer: 0,
    solution: "F = P(1 + in) = 10,000(1 + 0.08 × 3) = ₱12,400",
  },
  {
    id: "mste-002", subject: "MSTE", topic: "Engineering Economy",
    q: "₱20,000 is deposited at 6% compounded annually. How much is in the account after 5 years?",
    choices: ["₱26,000", "₱26,764.51", "₱26,977.00", "₱25,249.54"], answer: 1,
    solution: "F = P(1 + i)^n = 20,000(1.06)^5 = ₱26,764.51",
  },
  {
    id: "mste-003", subject: "MSTE", topic: "Plane Geometry",
    q: "Find the area of a triangle whose sides are 5 m, 12 m and 13 m.",
    choices: ["60 m²", "32.5 m²", "30 m²", "65 m²"], answer: 2,
    solution: "5² + 12² = 13², so it is a right triangle. A = ½(5)(12) = 30 m²",
  },
  {
    id: "mste-004", subject: "MSTE", topic: "Differential Calculus",
    q: "What is the slope of the curve y = x³ at x = 2?",
    choices: ["8", "6", "4", "12"], answer: 3,
    solution: "dy/dx = 3x² = 3(2)² = 12",
  },
  {
    id: "mste-005", subject: "MSTE", topic: "Integral Calculus",
    q: "Evaluate ∫₀¹ 3x² dx.",
    choices: ["1", "3", "1/3", "3/2"], answer: 0,
    solution: "∫3x² dx = x³; from 0 to 1 gives 1 − 0 = 1",
  },
  {
    id: "mste-006", subject: "MSTE", topic: "Probability",
    q: "Two fair dice are rolled. What is the probability that the sum is 7?",
    choices: ["1/12", "1/6", "7/36", "5/36"], answer: 1,
    solution: "Favorable pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 of 36 → 6/36 = 1/6",
  },
  {
    id: "mste-007", subject: "MSTE", topic: "Permutations",
    q: "How many arrangements of 3 objects can be made from 5 different objects?",
    choices: ["10", "15", "60", "125"], answer: 2,
    solution: "₅P₃ = 5!/(5 − 3)! = 120/2 = 60",
  },
  {
    id: "mste-008", subject: "MSTE", topic: "Surveying – Taping",
    q: "A 30 m tape is 0.02 m too long. A distance measured with it is recorded as 450.00 m. What is the true distance?",
    choices: ["449.70 m", "450.02 m", "450.30 m", "450.60 m"], answer: 2,
    solution: "Each tape length is 30.02 m. True = 450 × (30.02/30) = 450.30 m",
  },
  {
    id: "mste-009", subject: "MSTE", topic: "Surveying – Leveling",
    q: "What is the combined correction for curvature and refraction over a sight distance of 2 km? (h = 0.0675K², K in km)",
    choices: ["0.135 m", "0.270 m", "0.0675 m", "0.540 m"], answer: 1,
    solution: "h = 0.0675(2)² = 0.270 m",
  },
  {
    id: "mste-010", subject: "MSTE", topic: "Surveying – Curves",
    q: "A simple curve has a radius of 200 m and an intersection angle of 40°. Find the tangent distance.",
    choices: ["72.79 m", "68.40 m", "139.63 m", "145.59 m"], answer: 0,
    solution: "T = R tan(I/2) = 200 tan 20° = 72.79 m",
  },
  {
    id: "mste-011", subject: "MSTE", topic: "Transportation – Sight Distance",
    q: "A car travels at 60 kph. With a perception-reaction time of 2.5 s, how far does it travel before the brakes are applied?",
    choices: ["150.00 m", "24.00 m", "41.67 m", "16.67 m"], answer: 2,
    solution: "v = 60/3.6 = 16.67 m/s; d = vt = 16.67 × 2.5 = 41.67 m",
  },
  {
    id: "mste-012", subject: "MSTE", topic: "Transportation – Grades",
    q: "A road rises 5 m over a horizontal distance of 200 m. What is its grade?",
    choices: ["0.25%", "2.5%", "4%", "5%"], answer: 1,
    solution: "Grade = rise/run × 100 = 5/200 × 100 = 2.5%",
  },

  // ---------- HGE ----------
  {
    id: "hge-001", subject: "HGE", topic: "Fluid Statics",
    q: "What is the gage pressure at a depth of 10 m in fresh water?",
    choices: ["9.81 kPa", "98.1 kPa", "981 kPa", "10 kPa"], answer: 1,
    solution: "p = γh = 9.81 kN/m³ × 10 m = 98.1 kPa",
  },
  {
    id: "hge-002", subject: "HGE", topic: "Fluid Statics",
    q: "Convert a water pressure of 200 kPa to pressure head.",
    choices: ["20.39 m", "19.62 m", "2.04 m", "200 m"], answer: 0,
    solution: "h = p/γ = 200/9.81 = 20.39 m of water",
  },
  {
    id: "hge-003", subject: "HGE", topic: "Buoyancy",
    q: "A 0.5 m³ block is fully submerged in fresh water. What is the buoyant force?",
    choices: ["0.5 kN", "9.81 kN", "4.905 kN", "2.45 kN"], answer: 2,
    solution: "B = γV = 9.81 × 0.5 = 4.905 kN",
  },
  {
    id: "hge-004", subject: "HGE", topic: "Fluid Flow",
    q: "Water flows at 2 m/s in a 300 mm diameter pipe. What is the discharge?",
    choices: ["0.141 m³/s", "0.565 m³/s", "0.071 m³/s", "0.600 m³/s"], answer: 0,
    solution: "Q = AV = (π/4)(0.3)² × 2 = 0.1414 m³/s",
  },
  {
    id: "hge-005", subject: "HGE", topic: "Orifices",
    q: "Ignoring losses, what is the jet velocity from an orifice under a 5 m head?",
    choices: ["7.00 m/s", "9.90 m/s", "49.05 m/s", "22.15 m/s"], answer: 1,
    solution: "v = √(2gh) = √(2 × 9.81 × 5) = 9.90 m/s",
  },
  {
    id: "hge-006", subject: "HGE", topic: "Soil Properties",
    q: "A soil has a void ratio of 0.60. What is its porosity?",
    choices: ["0.375", "0.600", "0.400", "1.500"], answer: 0,
    solution: "n = e/(1 + e) = 0.60/1.60 = 0.375",
  },
  {
    id: "hge-007", subject: "HGE", topic: "Soil Properties",
    q: "A soil has Gs = 2.65 and e = 0.65. Find its dry unit weight.",
    choices: ["16.98 kN/m³", "15.76 kN/m³", "26.00 kN/m³", "14.25 kN/m³"], answer: 1,
    solution: "γd = Gs·γw/(1 + e) = 2.65 × 9.81/1.65 = 15.76 kN/m³",
  },
  {
    id: "hge-008", subject: "HGE", topic: "Atterberg Limits",
    q: "A clay has a liquid limit of 45% and a plastic limit of 25%. What is its plasticity index?",
    choices: ["70", "1.8", "25", "20"], answer: 3,
    solution: "PI = LL − PL = 45 − 25 = 20",
  },
  {
    id: "hge-009", subject: "HGE", topic: "Lateral Earth Pressure",
    q: "Using Rankine's theory, find the active earth pressure coefficient for a cohesionless soil with φ = 30°.",
    choices: ["3.000", "0.500", "0.333", "0.577"], answer: 2,
    solution: "Ka = (1 − sin φ)/(1 + sin φ) = (1 − 0.5)/(1 + 0.5) = 1/3",
  },
  {
    id: "hge-010", subject: "HGE", topic: "Permeability",
    q: "A soil has k = 2 × 10⁻⁴ m/s under a hydraulic gradient of 0.5. What is the discharge velocity (Darcy)?",
    choices: ["4 × 10⁻⁴ m/s", "1 × 10⁻⁴ m/s", "2.5 × 10⁻³ m/s", "2 × 10⁻⁴ m/s"], answer: 1,
    solution: "v = ki = (2 × 10⁻⁴)(0.5) = 1 × 10⁻⁴ m/s",
  },

  // ---------- PSAD ----------
  {
    id: "psad-001", subject: "PSAD", topic: "Beams",
    q: "A simply supported beam spans 6 m and carries a uniform load of 10 kN/m. Find the maximum moment.",
    choices: ["30 kN·m", "60 kN·m", "45 kN·m", "90 kN·m"], answer: 2,
    solution: "M = wL²/8 = 10(6)²/8 = 45 kN·m",
  },
  {
    id: "psad-002", subject: "PSAD", topic: "Beams",
    q: "A simply supported beam spans 8 m with a 40 kN point load at midspan. Find the maximum moment.",
    choices: ["80 kN·m", "160 kN·m", "40 kN·m", "320 kN·m"], answer: 0,
    solution: "M = PL/4 = 40(8)/4 = 80 kN·m",
  },
  {
    id: "psad-003", subject: "PSAD", topic: "Beams",
    q: "A simply supported beam spans 5 m with a uniform load of 12 kN/m. Find the shear at the support.",
    choices: ["60 kN", "30 kN", "15 kN", "37.5 kN"], answer: 1,
    solution: "V = wL/2 = 12(5)/2 = 30 kN",
  },
  {
    id: "psad-004", subject: "PSAD", topic: "Beams",
    q: "A 3 m cantilever carries a 20 kN load at its free end. Find the moment at the fixed support.",
    choices: ["60 kN·m", "30 kN·m", "20 kN·m", "90 kN·m"], answer: 0,
    solution: "M = PL = 20 × 3 = 60 kN·m",
  },
  {
    id: "psad-005", subject: "PSAD", topic: "Beams",
    q: "What is the maximum deflection of a simply supported beam under a uniform load w over span L?",
    choices: ["wL⁴/8EI", "wL⁴/384EI", "5wL⁴/384EI", "wL³/48EI"], answer: 2,
    solution: "δmax = 5wL⁴/384EI at midspan",
  },
  {
    id: "psad-006", subject: "PSAD", topic: "Strength of Materials",
    q: "A 100 kN axial load acts on a bar with a cross-sectional area of 2,000 mm². What is the normal stress?",
    choices: ["20 MPa", "200 MPa", "5 MPa", "50 MPa"], answer: 3,
    solution: "σ = P/A = 100,000 N / 2,000 mm² = 50 MPa",
  },
  {
    id: "psad-007", subject: "PSAD", topic: "Strength of Materials",
    q: "Find the elastic section modulus of a 200 mm × 400 mm rectangular beam bending about its strong axis.",
    choices: ["1.067 × 10⁹ mm³", "5.333 × 10⁶ mm³", "2.667 × 10⁶ mm³", "10.667 × 10⁶ mm³"], answer: 1,
    solution: "S = bh²/6 = 200(400)²/6 = 5.333 × 10⁶ mm³",
  },
  {
    id: "psad-008", subject: "PSAD", topic: "Columns",
    q: "What is the theoretical effective length factor K for a column fixed at both ends?",
    choices: ["0.5", "0.7", "1.0", "2.0"], answer: 0,
    solution: "Fixed–fixed: K = 0.5 (pinned–pinned 1.0, fixed–pinned 0.7, fixed–free 2.0)",
  },
  {
    id: "psad-009", subject: "PSAD", topic: "Reinforced Concrete",
    q: "Per NSCP/ACI, what is the modulus of elasticity of normal-weight concrete with f'c = 25 MPa?",
    choices: ["25,000 MPa", "21,500 MPa", "23,500 MPa", "200,000 MPa"], answer: 2,
    solution: "Ec = 4700√f'c = 4700√25 = 23,500 MPa",
  },
  {
    id: "psad-010", subject: "PSAD", topic: "Reinforced Concrete",
    q: "Per NSCP/ACI, what is β₁ for concrete with f'c ≤ 28 MPa?",
    choices: ["0.65", "0.75", "0.80", "0.85"], answer: 3,
    solution: "β₁ = 0.85 for 17 ≤ f'c ≤ 28 MPa, reduced by 0.05 per 7 MPa above 28, min 0.65",
  },

  // ---------- Past board: CE Board May 2019 (Mathematics & Surveying) ----------
  {
    id: "may19-01", subject: "MSTE", topic: "Algebra – Exponential Growth", source: "CE Board May 2019",
    q: "A germ population has a growth curve Ae^(0.4t). At what value of t does its original value double?",
    choices: ["1.733", "2.500", "0.693", "1.386"], answer: 0,
    solution: "2A = Ae^(0.4t) → 0.4t = ln 2 → t = 0.6931/0.4 = 1.733",
  },
  {
    id: "may19-03", subject: "MSTE", topic: "Algebra – Quadratics", source: "CE Board May 2019",
    q: "A pebble is thrown upward from the top of a 1,100 ft waterfall at 20 ft/s. Its height after t seconds is h = −16t² + 20t + 1100. How long until it hits the ground?",
    choices: ["8.29 s", "8.94 s", "9.56 s", "7.70 s"], answer: 1,
    solution: "Set h = 0: 16t² − 20t − 1100 = 0 → t = [20 + √(400 + 70,400)]/32 = (20 + 266.08)/32 = 8.94 s",
  },
  {
    id: "may19-05", subject: "MSTE", topic: "Dynamics – Circular Motion", source: "CE Board May 2019",
    q: "A 2 kg body tied to a cord is whirled in a horizontal circle of radius 1.5 m at 3 rev/s. Neglecting gravity, find its acceleration toward the center.",
    choices: ["28.27 m/s²", "266.48 m/s²", "532.96 m/s²", "1,065.92 m/s²"], answer: 2,
    solution: "ω = 3 × 2π = 18.85 rad/s; a = ω²r = (18.85)²(1.5) = 532.96 m/s²",
  },
  {
    id: "may19-06", subject: "MSTE", topic: "Integral Calculus – Differential Equations", source: "CE Board May 2019",
    q: "Find the curve through (3, 2) whose slope at every point (x, y) is 5x² − x.",
    choices: ["y = (5/3)x³ − x²/2 − 38.5", "y = (5/3)x³ − x²/2 + 2", "y = 5x³ − x² − 124", "y = (5/3)x³ + x²/2 − 47.5"], answer: 0,
    solution: "y = ∫(5x² − x)dx = (5/3)x³ − x²/2 + C. At (3, 2): 45 − 4.5 + C = 2 → C = −38.5",
  },
  {
    id: "may19-07", subject: "MSTE", topic: "Transportation – Traffic Control", source: "CE Board May 2019",
    q: "A device on a fixed (permanent) or portable (temporary) support that conveys a specific message by words or symbols to regulate, warn or guide traffic is called:",
    choices: ["Roadwork signs", "Overhead signs", "Traffic signs", "Special instruction signs"], answer: 2,
    solution: "This is the general definition of a traffic sign.",
  },
  {
    id: "may19-09", subject: "MSTE", topic: "Analytic Geometry – Polar Coordinates", source: "CE Board May 2019",
    q: "Find a polar equation with the same graph as the circle x² + y² = 4y.",
    choices: ["r = 4 cos θ", "r = 4 sin θ", "r = 2 sin θ", "r² = 4 sin θ"], answer: 1,
    solution: "x² + y² = r² and y = r sin θ, so r² = 4r sin θ → r = 4 sin θ",
  },
  {
    id: "may19-10", subject: "MSTE", topic: "Algebra – Motion Problems", source: "CE Board May 2019",
    q: "Two trains leave at the same time going in opposite directions. One is 15 mph faster than the other. After 6 hours they are 630 miles apart. Find their speeds.",
    choices: ["40 and 55 mph", "45 and 60 mph", "50 and 65 mph", "52.5 and 67.5 mph"], answer: 1,
    solution: "6(v + v + 15) = 630 → 2v + 15 = 105 → v = 45 mph; the other is 60 mph",
  },
  {
    id: "may19-11", subject: "PSAD", topic: "Construction – Concrete", source: "CE Board May 2019",
    q: "What is the process of proportioning cement, water, aggregates and additives prior to mixing concrete called?",
    choices: ["Paving", "Mixing", "Batching", "Curing"], answer: 2,
    solution: "Batching is measuring and proportioning the ingredients before mixing.",
  },
  {
    id: "may19-15", subject: "MSTE", topic: "Solid Geometry – Polyhedrons", source: "CE Board May 2019",
    q: "A dodecahedron has 12 regular pentagonal faces. How many edges does it have?",
    choices: ["20", "24", "60", "30"], answer: 3,
    solution: "Each face has 5 edges and each edge is shared by 2 faces: E = 12 × 5/2 = 30",
  },
  {
    id: "may19-16", subject: "MSTE", topic: "Algebra – Word Problems", source: "CE Board May 2019",
    q: "A rectangle has a perimeter of 68 m and its length is 14 m more than its width. Find its dimensions.",
    choices: ["10 m × 24 m", "12 m × 22 m", "13 m × 21 m", "17 m × 17 m"], answer: 0,
    solution: "2(w + w + 14) = 68 → 2w + 14 = 34 → w = 10 m, L = 24 m",
  },
  {
    id: "may19-17", subject: "MSTE", topic: "Permutations", source: "CE Board May 2019",
    q: "How many different ways can six people be arranged around a round table?",
    choices: ["720", "360", "120", "60"], answer: 2,
    solution: "Circular permutation: (n − 1)! = 5! = 120",
  },
  {
    id: "may19-18", subject: "HGE", topic: "Coastal – Waves", source: "CE Board May 2019",
    q: "A wave system directly generated and affected by local winds is called:",
    choices: ["Wind seiching", "Wind swell", "Wind wakes", "Wind sea"], answer: 3,
    solution: "Wind sea is generated by local winds; swell is wind-generated waves that have travelled away from where they formed.",
  },
  {
    id: "may19-22", subject: "MSTE", topic: "Trigonometry – Heights & Distances", source: "CE Board May 2019",
    q: "From point A on the ground the angle of elevation of the top of a building is 24.2°. From point B, 44.5 ft closer, it is 38.1°. Find the height of the building.",
    choices: ["38.12 ft", "46.85 ft", "52.30 ft", "41.67 ft"], answer: 1,
    solution: "h = d/(cot A − cot B) = 44.5/(2.2249 − 1.2754) = 46.85 ft",
  },
  {
    id: "may19-28", subject: "MSTE", topic: "Trigonometry – Cofunctions", source: "CE Board May 2019",
    q: "Given sin 34° = 0.5592, find an acute angle θ such that cos θ = 0.5592.",
    choices: ["34°", "146°", "56°", "66°"], answer: 2,
    solution: "sin θ = cos(90° − θ), so cos θ = sin 34° → θ = 90° − 34° = 56°",
  },
  {
    id: "may19-29", subject: "MSTE", topic: "Algebra – Systems of Equations", source: "CE Board May 2019",
    q: "Solve for x (positive): xy = 12, yz = 20, zx = 15.",
    choices: ["3", "4", "5", "6"], answer: 0,
    solution: "(xyz)² = 12 × 20 × 15 = 3600 → xyz = 60; x = xyz/yz = 60/20 = 3",
  },
  {
    id: "may19-30", subject: "MSTE", topic: "Trigonometry – Heights & Distances", source: "CE Board May 2019",
    q: "From the top of a lighthouse 120 m above the sea, the angle of depression of a boat is 15°. How far is the boat from the lighthouse?",
    choices: ["32.15 m", "124.23 m", "463.64 m", "447.85 m"], answer: 3,
    solution: "d = 120/tan 15° = 120/0.26795 = 447.85 m",
  },
  {
    id: "may19-34", subject: "MSTE", topic: "Algebra – Radicals", source: "CE Board May 2019",
    q: "A manufacturer produces y windows per week using x hours of labor, where y = 1.75√x. How many labor hours are needed to produce 28 windows per week?",
    choices: ["16", "49", "256", "196"], answer: 2,
    solution: "28 = 1.75√x → √x = 16 → x = 256 hours",
  },
  {
    id: "may19-38", subject: "MSTE", topic: "Algebra – Word Problems", source: "CE Board May 2019",
    q: "A rectangular soccer field is twice as long as it is wide, with a perimeter of 300 yards. Find its dimensions.",
    choices: ["50 × 100 yd", "60 × 90 yd", "75 × 150 yd", "40 × 110 yd"], answer: 0,
    solution: "2(w + 2w) = 300 → 6w = 300 → w = 50 yd, L = 100 yd",
  },
  {
    id: "may19-42", subject: "HGE", topic: "Coastal – Waves", source: "CE Board May 2019",
    q: "A wave generated in deep water changes in height and length as it reaches shoaling water, but its period will:",
    choices: ["Remain constant", "Increase", "Decrease", "None of the above"], answer: 0,
    solution: "Wave period is conserved during shoaling; celerity and wavelength decrease while height changes.",
  },
];
