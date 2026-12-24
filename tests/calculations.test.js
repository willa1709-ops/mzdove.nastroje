import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateRegular,
  calculateSickness,
  calculateSicknessPeriods,
  calculateDpp,
  weekdays,
} from "../src/dovolena/calculations.js";
test("Celý rok: 52 týdenních dob, 160 h", () => {
  let r = calculateRegular({ start: "2026-01-01", end: "2026-12-31" });
  assert.equal(r.fullMultiples, 52);
  assert.equal(r.hours, 160);
});
test("Poměrný nárok od nástupu", () => {
  let r = calculateRegular({ start: "2026-07-01", end: "2026-12-31" });
  assert(r.hours > 0 && r.hours < 160);
});
test("Krátký pracovní poměr nevytváří nárok", () =>
  assert.equal(
    calculateRegular({ start: "2026-10-01", end: "2026-10-12" }).hours,
    0,
  ));
test("Dlouhodobá nemoc sníží nárok", () => {
  let r = calculateSickness({
    sicknessFrom: "2026-03-01",
    sicknessTo: "2026-11-30",
  });
  assert(r.differenceHours > 0);
});
test("Omezení uznané nemoci na 20 násobků TPD", () => {
  let r = calculateSickness({
    sicknessFrom: "2026-04-01",
    sicknessTo: "2026-12-31",
  });
  assert(r.recognizedMultiples <= 20);
});
test("Pracovní úraz: nemoc bez stropu", () => {
  let r = calculateSickness({
    sicknessFrom: "2026-01-01",
    sicknessTo: "2026-12-31",
    workAccident: true,
  });
  assert.equal(r.hours, 160);
});
test("Volitelný nástup a konec u nemoci", () => {
  let r = calculateSickness({
    sicknessFrom: "2026-08-01",
    sicknessTo: "2026-08-31",
  });
  assert.equal(r.period.start, "2026-01-01");
});
test("DPP 215 h = 16 h", () => {
  let r = calculateDpp({
    start: "2026-01-01",
    end: "2026-12-31",
    creditedHours: 215,
  });
  assert.equal(r.hours, 16);
});
test("DPP pod 28 dny = 0", () => {
  let r = calculateDpp({
    start: "2026-01-01",
    end: "2026-01-20",
    creditedHours: 100,
  });
  assert.equal(r.hours, 0);
});
test("DPP pod 80 h = 0", () => {
  let r = calculateDpp({
    start: "2026-01-01",
    end: "2026-02-28",
    creditedHours: 79,
  });
  assert.equal(r.hours, 0);
});
test("Obrácené datum je chyba", () =>
  assert.throws(() =>
    calculateRegular({ start: "2026-10-05", end: "2026-09-01" }),
  ));
test("Pracovní dny", () =>
  assert.equal(weekdays("2026-10-05", "2026-10-09"), 5));

test("Tři nemoci – dny a týdny po jednotlivých zadáních", () => {
  const r = calculateSicknessPeriods({
    sicknessPeriods: [
      { from: "2026-01-05", to: "2026-01-09" },
      { from: "2026-02-02", to: "2026-02-06" },
      { from: "2026-03-07", to: "2026-03-09" },
    ],
  });
  assert.deepEqual(
    r.periodDetails.map((p) => [p.calendarDays, p.workingDays, p.weeks]),
    [
      [5, 5, 1],
      [5, 5, 1],
      [3, 1, 0.2],
    ],
  );
  assert.equal(r.summedCalendarDays, 13);
  assert.equal(r.summedWorkingDays, 11);
  assert.equal(r.uniqueCalendarDays, 13);
  assert.equal(r.uniqueWeeks, 2.2);
});
test("Překryv období se nesčítá dvakrát", () => {
  const r = calculateSicknessPeriods({
    sicknessPeriods: [
      { from: "2026-01-05", to: "2026-01-09" },
      { from: "2026-01-07", to: "2026-01-12" },
      { from: "2026-05-01", to: "2026-05-03" },
    ],
  });
  assert.equal(r.overlaps, true);
  assert.equal(r.summedCalendarDays, 14);
  assert.equal(r.uniqueCalendarDays, 11);
  assert.equal(r.summedWorkingDays, 10);
  assert.equal(r.uniqueWorkingDays, 7);
  assert.equal(r.absentDays, 7);
});
test("Čtyři nebo více období nemoci", () => {
  const r = calculateSicknessPeriods({
    sicknessPeriods: [
      { from: "2026-07-01", to: "2026-07-03" },
      { from: "2026-10-05", to: "2026-10-07" },
      { from: "2026-11-02", to: "2026-11-06" },
      { from: "2026-12-14", to: "2026-12-18" },
    ],
  });
  assert.equal(r.periodDetails.length, 4);
  assert.equal(r.uniqueWorkingDays, 16);
  assert.equal(r.uniqueWeeks, 3.2);
});
test("Nemoc přes hranici roku se krátí na vybraný rok", () => {
  const r = calculateSicknessPeriods({
    sicknessPeriods: [{ from: "2025-12-22", to: "2026-01-09" }],
  });
  assert.equal(r.periodDetails[0].calendarDays, 9);
  assert.equal(r.periodDetails[0].workingDays, 7);
  assert.equal(r.periodDetails[0].clipped, true);
});
test("Prázdné nebo neúplné období není platné", () => {
  assert.throws(() => calculateSicknessPeriods({ sicknessPeriods: [] }));
  assert.throws(() =>
    calculateSicknessPeriods({
      sicknessPeriods: [{ from: "2026-01-01", to: "" }],
    }),
  );
});

test("Stejný model pro nástup a konec PP, přesný půlroční příklad", () => {
  const r = calculateRegular({ start: "2026-07-01", end: "2026-12-31" });
  assert.equal(r.plannedWeekdays, 132);
  assert.equal(r.fullMultiples, 26);
  assert.equal(r.hours, 80);
  const exit = calculateRegular({ start: "2026-01-01", end: "2026-06-30" });
  assert.equal(exit.plannedWeekdays, 129);
  assert.equal(exit.fullMultiples, 25);
  assert.equal(exit.hours, 77);
});

test("Nemoc: 12 týdnů mimo nemoc splní podmínku i při desetinném úvazku", () => {
  const r = calculateSickness({
    sicknessFrom: "2026-03-26",
    sicknessTo: "2026-12-31",
    weeklyHours: 19.1,
  });
  assert.equal(r.totalDays - r.absentDays, 60);
  assert.equal(r.outsideCondition, true);
  assert.equal(r.fullMultiples, 32);
});

test("DPP: přesné minimum 28 dnů a 80 hodin, další celý násobek až při 100 hodinách", () => {
  const input = { start: "2026-01-01", end: "2026-01-28" };
  assert.equal(calculateDpp({ ...input, creditedHours: 80 }).hours, 7);
  assert.equal(calculateDpp({ ...input, creditedHours: 79.99 }).hours, 0);
  assert.equal(
    calculateDpp({ ...input, end: "2026-01-27", creditedHours: 80 }).hours,
    0,
  );
  assert.equal(
    calculateDpp({ ...input, creditedHours: 99.999999999 }).fullMultiples,
    4,
  );
  assert.equal(calculateDpp({ ...input, creditedHours: 100 }).hours, 8);
  assert.throws(() => calculateDpp({ ...input, creditedHours: 1e308 }));
});

test("PP a nemoc vyžadují při 20 směnách také 28 dnů trvání", () => {
  for (const [end, expected] of [
    ["2026-01-30", 0],
    ["2026-01-31", 0],
    ["2026-02-01", 13],
  ]) {
    const period = { start: "2026-01-05", end };
    assert.equal(calculateRegular(period).hours, expected);
    const sick = calculateSickness({
      ...period,
      sicknessFrom: period.start,
      sicknessTo: end,
      workAccident: true,
    });
    assert.equal(sick.hours, expected);
    assert.equal(sick.baseline.hours, expected);
  }
});
test("Výměra a pracovní doba dodržují meze formuláře", () => {
  const period = { start: "2026-01-01", end: "2026-12-31" };
  assert.throws(() => calculateRegular({ ...period, leaveWeeks: 3.99 }));
  assert.throws(() => calculateRegular({ ...period, weeklyHours: 0.01 }));
  assert.equal(calculateRegular({ ...period, leaveWeeks: 4.5 }).hours, 180);
});
test("Počítání celých týdnů souhlasí s denním součtem včetně přestupného roku", () => {
  for (let i = 0; i < 7; i++) {
    const start = Date.UTC(2024, 0, i + 1);
    let count = 0;
    for (let d = 0; d < 366; d++) {
      const date = new Date(start + d * 86400000);
      if (date.getUTCDay() % 6) count++;
      assert.equal(
        weekdays(
          new Date(start).toISOString().slice(0, 10),
          date.toISOString().slice(0, 10),
        ),
        count,
      );
    }
  }
});
test("Dovolená 2027 – výměry, zaokrouhlení, nemoc a DPP", () => {
  const period = { year: 2027, start: "2027-01-01", end: "2027-12-31" };
  for (const [leaveWeeks, hours] of [
    [4, 160],
    [4.2, 168],
    [5, 200],
    [8, 320],
  ])
    assert.equal(calculateRegular({ ...period, leaveWeeks }).hours, hours);
  assert.throws(() => calculateRegular({ ...period, weeklyHours: 41 }));
  assert.equal(
    calculateRegular({ ...period, weeklyHours: 37.5, leaveWeeks: 5 }).hours,
    188,
  );
  const sick = {
    ...period,
    sicknessFrom: "2027-04-01",
    sicknessTo: period.end,
  };
  assert.equal(calculateSickness(sick).recognizedMultiples, 20);
  assert.equal(calculateSickness({ ...sick, workAccident: true }).hours, 160);
  assert.equal(calculateDpp({ ...period, creditedHours: 79.99 }).hours, 0);
  assert.equal(calculateDpp({ ...period, creditedHours: 80.25 }).hours, 7);
});
