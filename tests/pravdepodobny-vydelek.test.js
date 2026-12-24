import test from "node:test";
import assert from "node:assert/strict";
import {
  minimumWageForMonth,
  hourlyFloor,
} from "../src/legislation/parameters.js";
import {
  estimateEarnings,
  referenceQuarter,
} from "../src/pravdepodobny-vydelek.js";

test("Rozhodné čtvrtletí přes přelom roku a hranice 20/21 dnů", () => {
  const expected = { from: "2026-12-11", to: "2026-12-31" };
  assert.deepEqual(referenceQuarter("2027-01", "2026-12-11", 20), {
    ...expected,
    useActual: false,
  });
  assert.deepEqual(referenceQuarter("2027-03", "2026-12-11", 21), {
    ...expected,
    useActual: true,
  });
  assert.throws(() => referenceQuarter("2027-03", "2026-12-11", 22));
});

test("Nástup mimo rozhodné čtvrtletí, chybná data a přestupný rok", () => {
  assert.equal(referenceQuarter("2026-10", "2026-10-12", 0).useActual, false);
  assert.throws(() => referenceQuarter("2026-10", "2026-10-12", 1));
  assert.throws(() => referenceQuarter("2026-10", "2026-11-01", 0));
  assert.throws(() => referenceQuarter("2026-02", "2026-02-29", 0));
  assert.throws(() => referenceQuarter("2026-13", "2026-01-01", 0));
  assert.equal(referenceQuarter("2028-04", "2028-02-29", 20).to, "2028-03-31");
});

test("Reprezentativní období a minimum pro zadaný scénář", () => {
  const input = {
    mode: "sample",
    week: 40,
    floor: 134.4,
    gross: 24_000,
    hours: 120,
  };
  const result = estimateEarnings(input);
  assert.equal(result.rate, 200);
  assert.equal(result.monthly.toFixed(2), "34784.00");
  const atFloor = estimateEarnings({ ...input, gross: 12_000 });
  assert.equal(atFloor.raw, 100);
  assert.equal(atFloor.rate, 134.4);
  assert.equal(atFloor.monthly.toFixed(2), "23374.85");
});

test("Měsíční metoda zahrne obvyklé odměny a hodiny navíc", () => {
  const result = estimateEarnings({
    mode: "monthly",
    week: 40,
    floor: 134.4,
    salary: 40_000,
    bonus: 2_000,
    extra: 6.08,
  });
  assert.equal(result.hours.toFixed(2), "180.00");
  assert.equal(result.rate.toFixed(2), "233.33");
  assert.equal(result.monthly.toFixed(2), "40581.33");
});

test("Neplatné vstupy, nezadaná hranice a přetečení", () => {
  const input = {
    mode: "sample",
    week: 40,
    floor: 134.4,
    gross: 24_000,
    hours: 120,
  };
  for (const invalid of [
    { floor: NaN },
    { week: 0 },
    { hours: 0 },
    { gross: -1 },
    { gross: 1e308, hours: 0.01 },
  ]) {
    assert.throws(() => estimateEarnings({ ...input, ...invalid }));
  }
});

test("Minimální mzda při 40h stanovené době podle roku použití výdělku", () => {
  const december = minimumWageForMonth("2026-12");
  const january = minimumWageForMonth("2027-01");
  assert.deepEqual(december, { monthly: 22_400, hourly: 134.4 });
  assert.deepEqual(january, { monthly: 24_900, hourly: 148.3 });
  assert.equal(minimumWageForMonth("2027-12"), january);
  assert.equal(minimumWageForMonth("2028-01"), undefined);
  assert.equal(minimumWageForMonth("2027-13"), undefined);

  const input = { mode: "sample", week: 40, gross: 12_000, hours: 120 };
  const last = estimateEarnings({ ...input, floor: december.hourly });
  const next = estimateEarnings({ ...input, floor: january.hourly });
  assert.equal(last.rate, 134.4);
  assert.equal(last.monthly.toFixed(2), "23374.85");
  assert.equal(next.rate, 148.3);
  assert.equal(next.monthly.toFixed(2), "25792.34");
});

test("Sazby 2027 pro mzdu a skupiny platu, § 79 a kratší úvazek", () => {
  for (const [i, rate] of [148.3, 178, 207.7, 237.3].entries()) {
    assert.equal(hourlyFloor("2027-01", 40, i + 1), rate);
    assert.equal(hourlyFloor("2027-12", 40, i + 1), rate);
  }
  assert.equal(hourlyFloor("2027-01", 37.5).toFixed(2), "158.19");
  assert.equal(hourlyFloor("2027-01", 38.75).toFixed(2), "153.08");
  assert.equal(hourlyFloor("2028-01", 40), undefined);
  assert.throws(() => hourlyFloor("2027-01", 0));
  assert.throws(() => hourlyFloor("2027-01", 40, 5));
  const part = estimateEarnings({
    mode: "sample",
    week: 20,
    floor: hourlyFloor("2027-01", 40),
    gross: 10000,
    hours: 100,
  });
  assert.equal(part.rate, 148.3);
  assert.equal(part.monthly.toFixed(2), "12896.17");
});
test("Rozhodné období od nástupu a přesný den přechodu na skutečný průměr", () => {
  assert.deepEqual(referenceQuarter("2027-04", "2027-03-11", 21), {
    from: "2027-03-11",
    to: "2027-03-31",
    useActual: true,
  });
  assert.throws(() => referenceQuarter("2027-04", "2027-03-12", 21));
});
