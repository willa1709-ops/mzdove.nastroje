const leaveRules = {
  vacationDenominator: 52,
  minimumWeeks: 4,
  minimumDays: 28,
  sicknessOutsideMinimumMultiples: 12,
  sicknessCreditMaxWeeklyMultiples: 20,
  dppFictionalWeeklyHours: 20,
  dppMinimumCalendarDays: 28,
  dppMinimumHours: 80,
  sources: [
    "https://e-sbirka.gov.cz/sb/2006/262",
    "https://ppropo.mpsv.cz/X46Dobyposuzovanejakovykonprace",
  ],
};
export const LEGISLATION = {
  2026: { ...leaveRules, verifiedOn: "2026-10-08" },
  2027: {
    ...leaveRules,
    verifiedOn: "2026-12-24",
    sources: [
      ...leaveRules.sources,
      "https://www.podnikatel.cz/zakony/zakon-c-262-2006-sb-zakonik-prace/zneni-20270101/f3054745/",
    ],
  },
};
export function paramsFor(year) {
  return LEGISLATION[year] || { ...LEGISLATION[2026], verifiedOn: null };
}

// Sazby pro stanovenou týdenní pracovní dobu 40 hodin, externě doloženo 11. 12. 2026.
// MPSV: https://mpsv.gov.cz/minimalni-mzda
// Sazby 2027: https://e-sbirka.gov.cz/sb/2026/171
const MINIMUM_WAGE_40_HOURS = {
  2026: { monthly: 22_400, hourly: 134.4 },
  2027: { monthly: 24_900, hourly: 148.3 },
};

export function minimumWageForMonth(month) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return undefined;
  return MINIMUM_WAGE_40_HOURS[month.slice(0, 4)];
}

// Další skupiny zaručeného platu podle sdělení 356/2025 a 171/2026 Sb.
const guaranteedPay = {
  2026: [161.3, 188.2, 215.1],
  2027: [178, 207.7, 237.3],
};
export function hourlyFloor(month, standardWeek, group = 1) {
  if (
    !Number.isFinite(standardWeek) ||
    standardWeek <= 0 ||
    standardWeek > 40 ||
    !Number.isInteger(group) ||
    group < 1 ||
    group > 4
  )
    throw Error("Zkontrolujte stanovenou týdenní dobu a skupinu prací.");
  const minimum = minimumWageForMonth(month);
  if (!minimum) return undefined;
  const base =
    group === 1 ? minimum.hourly : guaranteedPay[month.slice(0, 4)][group - 2];
  // § 111 odst. 5 a § 112 ZP. Individuální kratší úvazek sazbu nemění.
  return (base * 40) / standardWeek;
}
export const MONTH_FACTOR = 4.348;
export const ACTUAL_DAYS = 21;
const PARAMETERS = [
  {
    from: "2025-01-01",
    to: "2025-12-31",
    minimum: 4860,
    housing: 14680,
    energy: 0,
    num: 2,
    den: 3,
    limitNum: 15,
    limitDen: 10,
    dependentNum: 1,
    dependentDen: 4,
    pensionThreshold: 1089,
    source: "NV 441/2024 Sb.",
  },
  {
    from: "2026-01-01",
    to: "2026-12-31",
    minimum: 4860,
    housing: 9430,
    energy: 2300,
    num: 85,
    den: 100,
    limitNum: 19,
    limitDen: 10,
    dependentNum: 1,
    dependentDen: 4,
    pensionThreshold: 1089,
    source: "NV 548/2025 Sb.",
  },
  {
    from: "2027-01-01",
    to: "2027-12-31",
    minimum: 5500,
    // Průměr podle § 1 odst. 2 písm. a), zveřejněný MSp podle § 4 odst. 2.
    housing: 8620.32,
    energy: 2300,
    num: 90,
    den: 100,
    limitNum: 2,
    limitDen: 1,
    dependentNum: 1,
    dependentDen: 4,
    pensionThreshold: 1089,
    source: "NV 297/2026 Sb. · sdělení MPSV 284/2026 Sb. · průměr MSp",
  },
];

// § 4 NV č. 595/2006 Sb., znění od 1. 1. 2026: rozhoduje rok výplaty mzdy.
export function deductionParameters(payDate) {
  return PARAMETERS.findLast(
    (parameter) => payDate >= parameter.from && payDate <= parameter.to,
  );
}
