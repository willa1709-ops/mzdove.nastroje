import { fmt, node, warning, note, table, heading, stat } from "../ui.js";
import { paramsFor, LEGISLATION } from "../legislation/parameters.js?v=2027-1";
function sicknessRows(r) {
  function row(label, work, days, weeks, cls = "") {
    return node(
      "tr",
      cls,
      node(cls ? "th" : "td", "", label),
      node("td", "day-cell", fmt(work)),
      node("td", "day-cell", fmt(days)),
      node("td", "week-cell", fmt(weeks)),
    );
  }
  const body = node(
    "tbody",
    "",
    ...r.periodDetails.map((p) =>
      row(
        p.label + ". " + p.from + " – " + p.to,
        p.workingDays,
        p.calendarDays,
        p.weeks,
      ),
    ),
    row(
      "Součet období",
      r.summedWorkingDays,
      r.summedCalendarDays,
      r.summedWeeks,
      "sum-row",
    ),
  );
  if (r.overlaps)
    body.append(
      row(
        "Pro výpočet bez překryvů",
        r.uniqueWorkingDays,
        r.uniqueCalendarDays,
        r.uniqueWeeks,
        "unique-row",
      ),
    );
  return node(
    "div",
    "sickness-table-scroll",
    node(
      "table",
      "sickness-table",
      node(
        "thead",
        "",
        node(
          "tr",
          "",
          ...[
            "Období",
            "Pracovní dny",
            "Kalendářní dny",
            "Týdny (přepočet)",
          ].map((t) => node("th", "", t)),
        ),
      ),
      body,
    ),
  );
}
export function displayLeave(out, r, mode, year) {
  const cfg = paramsFor(year),
    day = r.weeklyHours / 5,
    content = document.createDocumentFragment();
  if (!LEGISLATION[year])
    content.append(
      warning(
        "Neověřený rok " + year + ". Výsledek používá model z roku 2026.",
      ),
    );
  if (mode === "sick") {
    const total = (v, label) =>
      node(
        "div",
        "sickness-day-stat",
        node("strong", "", fmt(v)),
        node("span", "", label),
      );
    content.append(
      node("p", "eyebrow", "NEMOC – PŘEHLED DNŮ"),
      node(
        "div",
        "sickness-day-overview",
        total(r.uniqueWorkingDays, "pracovních dnů"),
        total(r.uniqueCalendarDays, "kalendářních dnů"),
      ),
      node(
        "p",
        "sickness-weeks-secondary",
        "Přepočet na týdny bez překryvů (pracovní dny / 5) = " +
          fmt(r.uniqueWeeks),
      ),
    );
  }
  const fraction = fmt(r.fullMultiples) + " / " + r.denominator + " × ";
  content.append(
    node("p", "eyebrow", "NÁROK NA DOVOLENOU"),
    node(
      "div",
      "results-grid results-days-first",
      stat(fmt(r.hours / day), "modelových dnů dovolené", "result-days"),
      stat(
        fmt(r.hours) + " h",
        "hodin dovolené (rozhodující nárok)",
        "result-hours",
      ),
    ),
    node(
      "p",
      "results-weeks",
      "Přepočet na týdny dovolené: " + fmt(r.leaveWeeks),
    ),
    note(
      "Model počítá s pěti stejnými směnami po " +
        fmt(day) +
        " h. " +
        (mode === "dpp"
          ? "U DPP jde pouze o fiktivní ekvivalent."
          : "Skutečné směny, překážky a změny úvazku mohou výsledek změnit."),
    ),
  );
  if (!r.eligibleDays)
    content.append(
      warning(
        "Doba trvání v roce je kratší než " +
          (mode === "dpp" ? cfg.dppMinimumCalendarDays : cfg.minimumDays) +
          " dnů. Model nezohledňuje samostatně zadané navazující vztahy.",
      ),
    );
  else if (!r.qualifies)
    content.append(
      warning("Nedostatek započitatelných hodin pro vznik nároku."),
    );
  content.append(
    heading("Postup výpočtu"),
    table([
      ["Trvání v roce", r.contractDays + " dnů"],
      [
        "Celé započtené týdenní doby",
        fmt(r.fullMultiples) + " z " + r.denominator,
      ],
      ["Týdenní pracovní doba", fmt(r.weeklyHours) + " h"],
      ["Výměra dovolené", fmt(r.annualLeaveWeeks) + " týdny"],
    ]),
    heading("Nárok v týdnech"),
    node(
      "div",
      "equation",
      r.qualifies
        ? fraction +
            fmt(r.annualLeaveWeeks) +
            " = " +
            fmt(r.leaveWeeks) +
            " týdne"
        : "Nárok = 0,00 týdne",
    ),
    heading("Nárok v hodinách"),
    node(
      "div",
      "equation",
      r.qualifies
        ? fraction +
            fmt(r.weeklyHours) +
            " × " +
            fmt(r.annualLeaveWeeks) +
            " = " +
            fmt(r.rawHours) +
            " h → " +
            fmt(r.hours) +
            " h"
        : "Nárok = 0,00 h",
    ),
  );
  if (mode === "sick") {
    content.append(
      heading("Rozpis nemoci podle období"),
      sicknessRows(r),
      note(
        "Kalendářní dny zahrnují obě data. Pracovní dny jsou pondělí až pátek včetně svátků.",
      ),
    );
    if (r.periodDetails.some((p) => p.clipped))
      content.append(
        warning("Období mimo zaměstnání nebo vybraný rok se nezapočítávají."),
      );
    if (r.overlaps)
      content.append(
        warning(
          "Část období se překrývá. Do výpočtu vstupují pouze dny bez duplicit.",
        ),
      );
    const weeks = (x) => fmt(x) + " týdenních dob";
    content.append(
      heading("Výpočet nároku podle § 216"),
      table([
        ["Mimo nemoc", weeks(r.outsideMultiples)],
        ["Nemoc celkem", weeks(r.absentMultiples)],
        ["Uznaná nemoc", weeks(r.recognizedMultiples)],
        ["Neuznaná nemoc", weeks(r.notRecognizedMultiples)],
        [
          cfg.sicknessOutsideMinimumMultiples + " týdenních dob mimo nemoc",
          r.workAccident
            ? "Nevyžaduje se"
            : r.outsideCondition
              ? "Splněno"
              : "Nesplněno",
        ],
        [
          "Nárok bez nemoci",
          fmt(r.baseline.leaveWeeks) +
            " týdne / " +
            fmt(r.baseline.hours) +
            " h",
        ],
      ]),
      node(
        "p",
        "summary",
        "Snížení nároku: " +
          fmt(r.differenceHours / day) +
          " modelových dnů / " +
          fmt(r.differenceHours) +
          " h (" +
          fmt(r.differenceWeeks) +
          " týdne)",
      ),
    );
  }
  if (mode === "dpp")
    content.append(
      heading("Podmínky DPP"),
      table([
        [
          cfg.dppMinimumCalendarDays + " dnů",
          r.eligibleDays ? "Splněno" : "Nesplněno",
        ],
        [
          cfg.dppMinimumHours + " hodin",
          r.eligibleHours ? "Splněno" : "Nesplněno",
        ],
      ]),
    );
  out.replaceChildren(content);
}
