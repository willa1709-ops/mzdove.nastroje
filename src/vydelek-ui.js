import { watchPartialDates } from "./ui.js";
import { estimateEarnings, referenceQuarter } from "./pravdepodobny-vydelek.js";
import {
  minimumWageForMonth,
  MONTH_FACTOR,
  ACTUAL_DAYS,
} from "./legislation/parameters.js";
const el = (id) => document.getElementById(id);
const n = (id) => (el(id).validity.valid ? el(id).valueAsNumber : NaN);
import { fmt, node, note, warning, heading, stat } from "./ui.js";
let floorYear;
function calculate() {
  const month = el("month").value;
  const year = month.slice(0, 4);
  if (year && year !== floorYear) {
    const minimum = minimumWageForMonth(month);
    el("floor").value = minimum ? minimum.hourly.toFixed(2) : "";
    el("floor-reference").textContent = minimum
      ? "Minimální mzda pro rok " +
        year +
        ": " +
        minimum.monthly.toLocaleString("cs-CZ") +
        " Kč měsíčně / " +
        fmt(minimum.hourly) +
        " Kč/h."
      : "Pro tento rok zadejte použitelnou hodinovou hranici ručně.";
    floorYear = year;
  }
  const mode = document.querySelector("[name=mode]:checked").value;
  el("monthly").hidden = mode !== "monthly";
  el("sample").hidden = mode !== "sample";
  const out = el("result");
  try {
    const quarter = referenceQuarter(
      el("month").value,
      el("start").value,
      n("days"),
    );
    const period = quarter.from + " – " + quarter.to;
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
      floor = n("floor");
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
          fmt(week) +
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
    out.textContent = error.message;
  }
}
document.addEventListener("input", calculate);
calculate();
watchPartialDates(calculate);
