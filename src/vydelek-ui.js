import { watchPartialDates } from "./ui.js";
import {
  estimateEarnings,
  referenceQuarter,
} from "./pravdepodobny-vydelek.js?v=2027-1";
import {
  hourlyFloor,
  MONTH_FACTOR,
  ACTUAL_DAYS,
} from "./legislation/parameters.js?v=2027-1";
const el = (id) => document.getElementById(id);
const n = (id) => (el(id).validity.valid ? el(id).valueAsNumber : NaN);
import { fmt, node, note, warning, heading, stat } from "./ui.js";
let previousYear;
function calculate() {
  const month = el("month").value,
    year = month.slice(0, 4);
  const input = el("floor"),
    out = el("result");
  if (year !== previousYear) {
    input.value = "";
    previousYear = year;
  }
  const mode = document.querySelector("[name=mode]:checked").value;
  el("monthly").hidden = mode !== "monthly";
  el("sample").hidden = mode !== "sample";
  try {
    const standard = n("standard-week");
    const group = Number(el("group").value);
    const known = hourlyFloor(month, standard, group);
    input.readOnly = known !== undefined;
    if (input.readOnly) input.value = known.toFixed(2);
    el("floor-reference").textContent =
      known === undefined
        ? "Rok bez sazeb. Ověřte a zadejte použitelnou hodinovou hranici ručně."
        : (group === 1 ? "Minimální mzda" : "Zaručený plat, skupina " + group) +
          " pro rok " +
          year +
          " při " +
          fmt(standard) +
          " h týdně.";

    const quarter = referenceQuarter(
      el("month").value,
      el("start").value,
      n("days"),
    );
    const period = quarter.from
      ? quarter.from + " – " + quarter.to
      : "zaměstnání vzniklo až po předchozím čtvrtletí.";
    if (quarter.useActual) {
      out.replaceChildren(
        node("h2", "", "Použijte skutečný průměr"),
        note("Rozhodné období: " + period),
        warning(
          "Nejméně " +
            ACTUAL_DAYS +
            " odpracovaných dnů. Zpravidla se použije skutečný výdělek podle § 353 ZP.",
        ),
      );
      return;
    }
    const week = n("week"),
      floor = known ?? n("floor");
    if (week > standard)
      throw Error(
        "Úvazek nemůže přesáhnout stanovenou týdenní pracovní dobu. Zkontrolujte obě hodnoty.",
      );
    const { wage, hours, raw, rate, monthly } = estimateEarnings({
      mode,
      week,
      floor,
      salary: n("salary"),
      bonus: n("bonus"),
      extra: n("extra"),
      gross: n("gross"),
      hours: n("hours"),
    });
    out.replaceChildren(
      node("h2", "", "Výsledek výpočtu"),
      note("Rozhodné období: " + period),
      node(
        "div",
        "results-grid",
        stat(fmt(rate), "Pravděpodobný výdělek (Kč/h)"),
        stat(fmt(monthly), "Hrubý měsíční průměr (Kč)"),
      ),
      heading("Postup"),
      node(
        "div",
        "equation",
        fmt(wage) + " Kč / " + fmt(hours) + " h = " + fmt(raw) + " Kč/h",
      ),
      note(
        "Měsíční přepočet: hodinový výdělek × " +
          week.toLocaleString("cs-CZ", { maximumFractionDigits: 3 }) +
          " × " +
          MONTH_FACTOR.toLocaleString("cs-CZ") +
          ". Výpočet používá nezaokrouhlené mezivýsledky.",
      ),
    );
    if (raw < floor)
      out.append(
        warning("Výdělek zvýšen na zadanou zákonnou hranici podle § 357 ZP."),
      );
    out.append(
      note(
        "Zaměstnavatel musí posoudit reprezentativnost odhadu. U proměnlivého úvazku použijte pro měsíční přepočet odpovídající průměrnou týdenní dobu podle § 356.",
      ),
    );
  } catch (error) {
    if (!el("standard-week").validity.valid || !el("standard-week").value) {
      input.value = "";
      el("floor-reference").textContent = "";
    }
    out.textContent = error.message;
  }
}
// Při nasazení může být HTML v cache starší než modul. Obnovit nejvýše jednou.
if (!el("standard-week") || !el("group")) {
  const current = new URL(window.location.href);
  if (current.searchParams.get("v") !== "2027-1") {
    current.searchParams.set("v", "2027-1");
    window.location.replace(current.href);
  } else {
    el("result").textContent =
      "Formulář se nepodařilo aktualizovat. Obnovte prosím stránku.";
  }
} else {
  document.addEventListener("input", calculate);
  calculate();
  watchPartialDates(calculate);
}
