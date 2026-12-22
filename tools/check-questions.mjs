// Sanity checks for the question bank. Run: node tools/check-questions.mjs
// Fails (exit 1) on: duplicate ids, a choice list that is not 4 distinct strings, a bad answer index,
// a missing solution, an unknown subject or difficulty. Warns on a correct answer that is strictly the
// longest choice in a long text answer (a guessing cue).
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { console, Math, Date, Number, String, Array, Object, Set, Map, JSON, parseInt, parseFloat, isFinite, isNaN, RegExp, Error, Intl };
ctx.window = ctx.self = ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ["questions", "questions-web", "gen-engine", "generators"]) {
  vm.runInContext(fs.readFileSync(path.join(root, "data", f + ".js"), "utf8"), ctx, { filename: f });
}
const Q = ctx.QUESTIONS;
const errors = [], warns = [], ids = new Set();
const SUBJ = new Set(["MSTE", "HGE", "PSAD"]), DIFF = new Set(["easy", "medium", "hard", undefined]);
for (const q of Q) {
  const w = (m) => errors.push(`${q.id}: ${m}`);
  if (ids.has(q.id)) w("duplicate id"); ids.add(q.id);
  if (!SUBJ.has(q.subject)) w("unknown subject " + q.subject);
  if (!DIFF.has(q.difficulty)) w("bad difficulty " + q.difficulty);
  if (!q.q || !String(q.q).trim()) w("empty stem");
  if (!Array.isArray(q.choices) || q.choices.length !== 4) { w("needs exactly 4 choices"); continue; }
  if (new Set(q.choices.map((c) => String(c).trim())).size !== 4) w("duplicate choices: " + JSON.stringify(q.choices));
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) w("answer index out of range");
  if (!q.solution || !String(q.solution).trim()) w("no solution");
  if (q.choices.some((c) => /NaN|Infinity/.test(c))) w("bad number in choices: " + JSON.stringify(q.choices));
  const len = q.choices.map((c) => String(c).length), m = Math.max(...len), a = q.answer;
  if (len[a] === m && len.filter((x) => x === m).length === 1 && m > 40 && !q.generated) warns.push(`${q.id}: correct answer is the longest choice`);
}
console.log(`${Q.length} questions checked, ${errors.length} errors, ${warns.length} warnings`);
warns.slice(0, 30).forEach((x) => console.log("warn  " + x));
errors.slice(0, 50).forEach((x) => console.log("ERROR " + x));
process.exit(errors.length ? 1 : 0);
