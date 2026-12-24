import test from "node:test";
import assert from "node:assert/strict";
import { calculateDeduction, deductionParameters } from "../src/srazky.js";

// Figures below independently derived using the parameter sets already in the app.
const run = (options = {}) =>
  calculateDeduction({
    parameters: deductionParameters("2026-01-01"),
    net: 3_000_000,
    dependents: 0,
    ...options,
  });

test("Leden 2026: 30 000 Kč, jedna a dvě třetiny", () => {
  const ordinary = run();
  assert.equal(ordinary.basic, 14_101.5);
  assert.equal(ordinary.protectedSum, 1_410_200);
  assert.equal(ordinary.limit, 3_152_100);
  assert.equal(ordinary.rest, 1_589_800);
  assert.equal(ordinary.third, 529_900);
  assert.equal(ordinary.remainder, 100);
  assert.equal(ordinary.deduction, 529_900);
  assert.equal(ordinary.paid, 2_470_100);
  assert.equal(run({ priority: true }).deduction, 1_059_800);
});

test("Vyživované osoby se přičtou před zaokrouhlením", () => {
  // 14 101,50 × (1 + 2/4) = 21 152,25, tedy 21 153 Kč.
  const result = run({ dependents: 2 });
  assert.equal(result.dependent, 3_525.375);
  assert.equal(result.protectedSum, 2_115_300);
  assert.equal(result.deduction, 294_900);
});

test("Hranice nezabavitelnosti a plné zabavitelnosti po haléřích", () => {
  assert.equal(run({ net: 0 }).deduction, 0);
  assert.equal(run({ net: 1_410_199 }).deduction, 0);
  assert.equal(run({ net: 1_410_200 }).deduction, 0);
  assert.equal(run({ net: 1_410_499 }).deduction, 0);
  assert.equal(run({ net: 1_410_500 }).deduction, 100);
  assert.equal(run({ net: 4_562_299 }).full, 0);
  assert.equal(run({ net: 4_562_300 }).deduction, 1_050_700);
  assert.equal(run({ net: 4_562_301 }).deduction, 1_050_701);
});

test("Čtyři exekuce a důchodová hranice při třetině 1 088 / 1 089 Kč", () => {
  assert.equal(
    run({ net: 1_736_899, four: true, pension: true }).deduction,
    108_800,
  );
  assert.equal(
    run({ net: 1_736_899, four: true, pension: false }).deduction,
    217_600,
  );
  assert.equal(
    run({ net: 1_736_900, four: true, pension: true }).deduction,
    217_800,
  );
  assert.equal(
    run({ net: 1_736_899, four: true, pension: true, priority: true })
      .deduction,
    217_600,
  );
});

test("Výživné je omezeno zadanou povinností a dostupnou srážkou", () => {
  assert.equal(
    run({ mode: "support", supportAmount: 350_099 }).deduction,
    350_099,
  );
  const uncovered = run({ mode: "support", supportAmount: 1_200_000 });
  assert.equal(uncovered.deduction, 1_059_800);
  assert.equal(uncovered.uncoveredSupport, 140_200);
});

test("Insolvence: standard, zadaná splátka, nulová splátka a nekryté náklady", () => {
  const options = {
    mode: "insolvency",
    admin: 108_900,
    insolvencySupport: 350_000,
  };
  assert.equal(run(options).forCreditors, 600_900);
  assert.equal(run({ ...options, court: 500_000 }).forCreditors, 41_100);
  const zero = run({ ...options, court: 0 });
  assert.equal(zero.paid, 3_000_000);
  assert.equal(zero.uncoveredCosts, 458_900);
  assert.throws(() => run({ ...options, court: 3_000_001 }));
  assert.throws(() => run({ ...options, court: NaN }));
});

test("Rok 2025 se od roku 2026 liší a rok 2028 postrádá parametry", () => {
  const result = run({ parameters: deductionParameters("2025-12-31") });
  assert.equal(result.protectedSum, 1_302_700);
  assert.equal(result.limit, 2_931_000);
  assert.equal(result.deduction, 565_700);
  assert.equal(deductionParameters("2028-01-01"), undefined);
});

test("Záporné, neúplné a necelé haléře jsou neplatné", () => {
  assert.throws(() => run({ net: -1 }));
  assert.throws(() => run({ net: 10.1 }));
  assert.throws(() => run({ dependents: 0.5 }));
  assert.throws(() => run({ mode: "support", supportAmount: NaN }));
});

test("Externě doložené složky nezabavitelné částky pro výplaty v roce 2026", () => {
  const parameters = deductionParameters("2026-12-31");
  assert.deepEqual(
    [parameters.minimum, parameters.housing, parameters.energy],
    [4_860, 9_430, 2_300],
  );
  assert.equal(parameters.num / parameters.den, 0.85);
  assert.equal(parameters.dependentNum / parameters.dependentDen, 1 / 4);
  const result = run({ parameters, dependents: 1 });
  assert.equal(result.limit, 3_152_100);
  assert.equal(result.protectedSum, 1_762_700);
});

test("2027 – podíly se sčítají před zaokrouhlením na koruny", () => {
  const parameters = deductionParameters("2027-01-01");
  const r = run({ parameters });
  assert.equal(r.basic, 14778.288);
  assert.equal(r.dependent, 3694.572);
  assert.equal(r.protectedSum, 1477900);
  assert.equal(r.limit, 3284064);
  assert.equal(run({ parameters, dependents: 1 }).protectedSum, 1847300);
  assert.equal(run({ parameters, dependents: 2 }).protectedSum, 2216800);
  assert.equal(run({ parameters, net: 1477900 }).deduction, 0);
  assert.equal(run({ parameters, priority: true }).deduction, 1014600);
  assert.equal(run({ parameters, four: true }).deduction, 1014600);
  assert.equal(
    run({ parameters, mode: "support", supportAmount: 500050 }).deduction,
    500050,
  );
});
test("2027 – nad hranicí se srazí i jediný haléř", () => {
  const parameters = deductionParameters("2027-12-31");
  for (const delta of [-1, 0, 1]) {
    const net = 4761964 + delta;
    const r = run({ parameters, net });
    assert.equal(r.third, 1094600);
    assert.equal(r.full, Math.max(0, delta));
    assert.equal(r.deduction, 1094600 + Math.max(0, delta));
    assert.equal(r.paid + r.deduction, net);
  }
  assert.equal(run({ parameters, net: 5000000 }).deduction, 1332636);
});
