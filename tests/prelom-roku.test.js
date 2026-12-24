import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateDpp,
  calculateSickness,
} from "../src/dovolena/calculations.js";
import {
  estimateEarnings,
  referenceQuarter,
} from "../src/pravdepodobny-vydelek.js";
import { calculateDeduction, deductionParameters } from "../src/srazky.js";

test("Nemoc na přelomu roku: každý rok má vlastní interval a vlastní podmínku 12 násobků", () => {
  const sickness = { sicknessFrom: "2026-12-21", sicknessTo: "2027-01-10" };

  const december = calculateSickness({ ...sickness, year: 2026 });
  assert.equal(december.uniqueCalendarDays, 11);
  assert.equal(december.uniqueWorkingDays, 9);
  assert.equal(december.hours, 160);

  const april2 = calculateSickness({
    ...sickness,
    year: 2027,
    end: "2027-04-02",
  });
  assert.equal(april2.uniqueCalendarDays, 10);
  assert.equal(april2.uniqueWorkingDays, 6);
  assert.equal(april2.outsideMultiples, 12);
  assert.equal(april2.recognizedHours, 48);
  assert.equal(april2.hours, 40);

  const april1 = calculateSickness({
    ...sickness,
    year: 2027,
    end: "2027-04-01",
  });
  assert.equal(april1.outsideCondition, false);
  assert.equal(april1.recognizedHours, 0);
  assert.equal(april1.hours, 34);
});

test("DPP přes přelom roku: při délce 28 dní v každém roce se hodiny nesčítají přes hranici roku", () => {
  const agreement = { start: "2026-12-04", end: "2027-01-28" };
  const december = calculateDpp({
    ...agreement,
    year: 2026,
    creditedHours: 79.99,
  });
  const january = calculateDpp({ ...agreement, year: 2027, creditedHours: 80 });
  assert.equal(december.contractDays, 28);
  assert.equal(january.contractDays, 28);
  assert.equal(december.hours, 0);
  assert.equal(january.hours, 7);
});

test("Krátká přesahující DPP: zdokumentované chování modelu při dělení dnů mezi roky", () => {
  // Trvání i hodiny se posuzují odděleně za každý kalendářní rok.
  const agreement = {
    start: "2026-12-14",
    end: "2027-01-17",
    creditedHours: 80,
  };
  const december = calculateDpp({ ...agreement, year: 2026 });
  const january = calculateDpp({ ...agreement, year: 2027 });
  assert.deepEqual([december.contractDays, january.contractDays], [18, 17]);
  assert.deepEqual([december.hours, january.hours], [0, 0]);
});

test("Lednové použití výdělku: čtvrtletí Q4 2026, hranice 20/21 dnů a nový nástup", () => {
  const quarter = { from: "2026-10-01", to: "2026-12-31" };
  assert.deepEqual(referenceQuarter("2027-01", "2026-10-01", 20), {
    ...quarter,
    useActual: false,
  });
  assert.deepEqual(referenceQuarter("2027-01", "2026-10-01", 21), {
    ...quarter,
    useActual: true,
  });
  assert.deepEqual(referenceQuarter("2027-01", "2027-01-04", 0), {
    from: null,
    to: null,
    useActual: false,
  });
  assert.throws(() => referenceQuarter("2027-01", "2027-01-04", 1));

  // 150 Kč/h je pouze testovací vstup pro ověření měsíčního přepočtu.
  const earnings = estimateEarnings({
    mode: "sample",
    week: 40,
    floor: 150,
    gross: 14_400,
    hours: 96,
  });
  assert.equal(earnings.rate, 150);
  assert.equal(earnings.monthly.toFixed(2), "26088.00");
});

test("Hraniční dny srážek: sada 2026 končí 31. prosince a leden má vlastní parametry", () => {
  const december = deductionParameters("2026-12-31");
  assert.equal(
    calculateDeduction({ parameters: december, net: 3_000_000, dependents: 0 })
      .deduction,
    529_900,
  );
  assert.equal(deductionParameters("2027-01-01").housing, 8620.32);
  assert.equal(deductionParameters("2027-01-15").minimum, 5500);
});

test("Prosincová mzda vyplacená v lednu: rozhoduje rok výplaty ve všech režimech", () => {
  const net = 3_000_000;
  const decemberPayDate = "2026-12-31";
  const december = deductionParameters(decemberPayDate);
  assert.equal(
    calculateDeduction({ net, dependents: 0, parameters: december }).deduction,
    529_900,
  );
  assert.equal(
    calculateDeduction({
      net,
      dependents: 0,
      parameters: december,
      priority: true,
    }).deduction,
    1_059_800,
  );

  for (const payDate of ["2027-01-01", "2027-01-15", "2027-12-31"]) {
    const parameters = deductionParameters(payDate);
    for (const [mode, expected] of [
      ["ordinary", 507300],
      ["support", 1014600],
      ["insolvency", 1014600],
    ]) {
      const result = calculateDeduction({
        net,
        dependents: 0,
        parameters,
        mode,
        supportAmount: mode === "support" ? 1200000 : 0,
      });
      assert.equal(result.deduction, expected);
      assert.equal(result.paid, net - expected);
    }
  }
});
test("Bez parametrů roku 2028 se nesmí použít předchozí rok", () => {
  const parameters = deductionParameters("2028-01-01");
  assert.equal(parameters, undefined);
  for (const mode of ["ordinary", "support", "insolvency"]) {
    assert.throws(
      () =>
        calculateDeduction({ net: 3000000, dependents: 0, parameters, mode }),
      /Chybí sada parametrů/,
    );
  }
});
