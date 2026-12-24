const DAY_MS = 86400000;
import { MONTH_FACTOR, ACTUAL_DAYS } from "./legislation/parameters.js";

function parseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000"))
    return null;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value
    ? date
    : null;
}

function utcDate(year, month, day) {
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  return date;
}

export function referenceQuarter(month, start, days) {
  const firstOfMonth = parseDate(month + "-01");
  const employmentStart = parseDate(start);
  if (
    !firstOfMonth ||
    !employmentStart ||
    !Number.isInteger(days) ||
    days < 0
  ) {
    throw Error(
      "Zkontrolujte mzdové období, datum nástupu a počet odpracovaných dnů.",
    );
  }

  const year = firstOfMonth.getUTCFullYear();
  const monthIndex = firstOfMonth.getUTCMonth();
  const quarterStartMonth = Math.floor(monthIndex / 3) * 3;
  const from = utcDate(year, quarterStartMonth - 3, 1);
  const to = utcDate(year, quarterStartMonth, 0);
  const monthEnd = utcDate(year, monthIndex + 1, 0);
  const availableDays = Math.max(
    0,
    (to - Math.max(from, employmentStart)) / DAY_MS + 1,
  );
  if (employmentStart > monthEnd || days > availableDays) {
    throw Error(
      "Datum nástupu a počet dnů v rozhodném období nejsou v souladu.",
    );
  }

  return {
    // § 354 odst. 3. Před vznikem zaměstnání není rozhodné období.
    from:
      employmentStart > to
        ? null
        : new Date(Math.max(from, employmentStart)).toISOString().slice(0, 10),
    to: employmentStart > to ? null : to.toISOString().slice(0, 10),
    useActual: days >= ACTUAL_DAYS,
  };
}

export function estimateEarnings({
  mode,
  week,
  floor,
  salary,
  bonus,
  extra,
  gross,
  hours,
}) {
  if (
    !Number.isFinite(week) ||
    week <= 0 ||
    week > 40 ||
    !Number.isFinite(floor) ||
    floor <= 0
  ) {
    throw Error(
      "Zadejte týdenní úvazek a použitelnou zákonnou hodinovou hranici.",
    );
  }

  const monthlyHours = week * MONTH_FACTOR;
  let wage = gross;
  if (mode === "monthly") {
    if (
      [salary, bonus, extra].some(
        (value) => !Number.isFinite(value) || value < 0,
      )
    ) {
      throw Error("Zkontrolujte sjednanou mzdu, odměny a hodiny navíc.");
    }
    wage = salary + bonus;
    hours = monthlyHours + extra;
  }
  if (
    !Number.isFinite(wage) ||
    wage <= 0 ||
    !Number.isFinite(hours) ||
    hours <= 0
  ) {
    throw Error("Zadejte kladnou hrubou mzdu a odpovídající hodiny.");
  }

  const raw = wage / hours;
  const rate = Math.max(raw, floor);
  const monthly = rate * monthlyHours;
  if (!Number.isFinite(raw) || !Number.isFinite(monthly)) {
    throw Error("Zadané hodnoty jsou mimo rozsah výpočtu.");
  }
  return { wage, hours, raw, rate, monthly };
}
