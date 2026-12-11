export const LEGISLATION={2026:{verifiedOn:"2026-10-08",vacationDenominator:52,sicknessOutsideMinimumMultiples:12,sicknessCreditMaxWeeklyMultiples:20,dppFictionalWeeklyHours:20,dppMinimumCalendarDays:28,dppMinimumHours:80,sources:["https://e-sbirka.gov.cz/sb/2006/262","https://ppropo.mpsv.cz/X46Dobyposuzovanejakovykonprace"]}};
export function paramsFor(year){return LEGISLATION[year]||{...LEGISLATION[2026],verifiedOn:null};}

// Sazby pro stanovenou týdenní pracovní dobu 40 hodin, externě doloženo 11. 12. 2026.
// MPSV: https://mpsv.gov.cz/minimalni-mzda
// Sazby 2027: https://e-sbirka.gov.cz/sb/2026/171
const MINIMUM_WAGE_40_HOURS = {
  2026: { monthly: 22_400, hourly: 134.40 },
  2027: { monthly: 24_900, hourly: 148.30 }
};

export function minimumWageForMonth(month) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return undefined;
  return MINIMUM_WAGE_40_HOURS[month.slice(0, 4)];
}
