import { watchPartialDates } from "./ui.js";
import { calculateDeduction, deductionParameters } from "./srazky.js";
const el = (id) => document.getElementById(id);
import { node, note, warning as alertText, heading, table } from "./ui.js";
const number = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 3 })
  .format;
const fmt = (x) => number(x) + " Kč";
const day = (s) => s.split("-").reverse().join(".");
const today = () => {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
};
const modeOf = (name) =>
  document.querySelector('[name="' + name + '"]:checked').value;
const cents = (id) => {
  const x = el(id).valueAsNumber;
  return el(id).validity.valid && Number.isFinite(x) && x <= 1e9
    ? Math.round(x * 100)
    : NaN;
};
let previousRegime = null;
function calc(event) {
  const mode = modeOf("mode"),
    automatic = modeOf("dateMode") === "today";
  if (automatic) el("date").value = today();
  el("date").disabled = automatic;
  for (const id of ["ordinary", "support", "insolvency"])
    el(id).hidden = mode !== id;
  el("priority-choice").hidden = mode !== "ordinary";
  el("effective-regime").textContent = "";
  const date = el("date").value,
    net = cents("net"),
    p = el("people").valueAsNumber,
    out = el("result");
  const par = deductionParameters(date);
  if (!par) {
    previousRegime = null;
    const dialog = el("regime-dialog");
    if (dialog.open) dialog.close();
    const message = date.startsWith("2027-")
      ? "Výpočet bude dostupný po oficiálním vyhlášení a ověření parametrů pro rok 2027."
      : "Pro zvolený rok výplaty není k dispozici sada parametrů. Výpočet se neprovádí.";
    out.replaceChildren(
      node("h2", "", "Chybí sada parametrů"),
      alertText(message),
    );
    return;
  }
  if (
    !Number.isSafeInteger(net) ||
    !Number.isSafeInteger(p) ||
    p < 0 ||
    p > 100
  ) {
    out.textContent =
      "Zadejte nezápornou čistou mzdu a celý počet osob (0–100).";
    return;
  }
  const count = p + Number(el("partner").checked);
  const priority = modeOf("priorityKind") === "yes";
  const amount = mode === "support" ? cents("supportAmount") : 0;
  const admin = mode === "insolvency" ? cents("admin") : 0;
  const support = mode === "insolvency" ? cents("insSupport") : 0;
  const courtInput = el("court");
  const override =
    mode === "insolvency" &&
    (courtInput.validity.badInput || courtInput.value !== "");
  let result;
  try {
    result = calculateDeduction({
      parameters: par,
      net,
      dependents: count,
      mode,
      priority,
      four: el("four").checked,
      pension: el("pension").checked,
      supportAmount: amount,
      admin,
      insolvencySupport: support,
      court: override ? cents("court") : null,
    });
  } catch (error) {
    out.textContent = error.message;
    return;
  }
  const {
    basic,
    dependent,
    protectedSum,
    limit,
    rest,
    full,
    third,
    remainder,
    exemption,
    fourRule,
    two,
    maxDeduction,
    deduction,
    paid,
    uncoveredSupport,
    forCreditors,
    uncoveredCosts,
  } = result;
  const regime = two ? "2/3" : "1/3";
  if (mode === "ordinary") {
    const reason = priority
      ? "Přednostní pohledávka"
      : fourRule
        ? "Pravidlo čtyř souběžných exekucí"
        : el("four").checked && exemption
          ? "Důchodová výjimka"
          : "Nepřednostní pohledávka";
    el("effective-regime").textContent =
      "Použitý režim: " + regime + " · " + reason;
    if (
      previousRegime &&
      previousRegime.mode === "ordinary" &&
      previousRegime.priority === priority &&
      previousRegime.regime !== regime &&
      event
    ) {
      const dialog = el("regime-dialog");
      el("regime-message").textContent =
        "Režim srážky se změnil z " +
        previousRegime.regime +
        " na " +
        regime +
        ". Důvod: " +
        reason +
        ". Druh pohledávky zůstává " +
        (priority ? "přednostní" : "nepřednostní") +
        ".";
      if (!dialog.open) dialog.showModal();
    }
  }
  previousRegime = { mode, priority, regime };
  let details = [],
    title = "Maximální srážka",
    warning = "";
  if (mode === "support") {
    title = "Srážka běžného výživného";
    details = [
      ["Předepsané běžné výživné", fmt(amount / 100)],
      ["Nekrytá část běžného výživného", fmt(uncoveredSupport / 100)],
    ];
    warning =
      "Platí pouze pro samostatné vymáhané běžné výživné; bez paušálu plátce a bez dalších pohledávek.";
  }
  if (mode === "insolvency") {
    title = override
      ? "Splátka dle zadaného rozhodnutí"
      : "Standardní insolvenční splátka";
    details = [
      ["Standardní splátka", fmt(maxDeduction / 100)],
      ["Náklady správce (zadané)", fmt(admin / 100)],
      ["Výživné (zadané)", fmt(support / 100)],
      ["Orientačně pro ostatní věřitele", fmt(forCreditors / 100)],
      ["Nekrytá část zadaných nákladů a výživného", fmt(uncoveredCosts / 100)],
    ];
    warning =
      "Celá vypočtená splátka je srážkou ze mzdy. Rozpis nákladů správce a výživného je pouze orientační; skutečné rozdělení provádí správce podle rozhodnutí soudu.";
  }
  const f = (x) => fmt(x / 100);
  const label = override
    ? "dle rozhodnutí soudu"
    : regime + (full > 0 ? " + plně zabavitelná část" : "");
  out.replaceChildren(
    node("h2", "", title),
    note(
      "Výpočet k " +
        day(date) +
        " · parametry " +
        day(par.from) +
        " – " +
        day(par.to),
    ),
    node(
      "div",
      "deduction-result",
      node(
        "div",
        "deduction-primary",
        node("small", "", "Celková srážka · " + label),
        node("strong", "", f(deduction)),
      ),
      node(
        "div",
        "deduction-secondary",
        "Příjem k výplatě" + (mode === "ordinary" ? " nejméně" : "") + ": ",
        node("strong", "", f(paid)),
      ),
    ),
    heading("Kontrolní rozpis"),
    table([
      ["Nezabavitelná částka celkem", f(protectedSum)],
      ["Zbytek čisté mzdy", f(rest)],
      ["Hranice plné zabavitelnosti", f(limit)],
      ["Plně zabavitelná část", f(full)],
      ["Jedna třetina", f(third)],
      ["Zbytek po dělení třemi", f(remainder)],
      [
        "Maximální zákonný rozsah (" + (two ? "2 třetiny" : "1 třetina") + ")",
        f(maxDeduction),
      ],
      ...details,
    ]),
  );
  if (warning) out.append(alertText(warning));
  if (mode === "ordinary" && exemption && el("four").checked)
    out.append(
      note(
        "Uplatněna důchodová výjimka pro čtyři exekuce. Přednostní pohledávky mají vlastní režim.",
      ),
    );
  out.append(
    heading("Použité parametry"),
    node(
      "div",
      "parameter-list",
      "Platnost: " + day(par.from) + " – " + day(par.to),
      node("br"),
      "Životní minimum: " +
        fmt(par.minimum) +
        " · " +
        (par.energy ? "Normativní nájemné" : "Normativní náklady") +
        ": " +
        fmt(par.housing) +
        (par.energy ? " · Energie: " + fmt(par.energy) : ""),
      node("br"),
      "Nezabavitelná částka na povinného: " +
        fmt(basic) +
        " (" +
        par.num +
        "/" +
        par.den +
        " základu)",
      node("br"),
      "Na vyživovanou osobu: " +
        fmt(dependent) +
        " (" +
        par.dependentNum +
        "/" +
        par.dependentDen +
        ") · osob: " +
        count,
      node("br"),
      "Hranice: " +
        number(par.limitNum / par.limitDen) +
        " × základ = " +
        f(limit),
      node("br"),
      "Důchodová výjimka: " + fmt(par.pensionThreshold) + " · " + par.source,
    ),
  );
}
document.addEventListener("input", calc);
calc();
watchPartialDates(calc);
