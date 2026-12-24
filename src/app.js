import { watchPartialDates } from "./ui.js";
import { displayLeave } from "./dovolena/view.js?v=2027-1";
import { warning, node } from "./ui.js";
import {
  calculateRegular,
  calculateSicknessPeriods,
  calculateDpp,
} from "./dovolena/calculations.js?v=2027-1";
import { LEGISLATION } from "./legislation/parameters.js?v=2027-2";
const $ = (id) => document.getElementById(id),
  v = (id) => $(id).value,
  n = (id) => Number(v(id));
let mode = "new";
function syncYear() {
  let y = n("year"),
    verified = LEGISLATION[y];
  $("law-status").textContent = verified
    ? "Model " +
      y +
      " · kontrola parametrů " +
      new Date(verified.verifiedOn + "T00:00:00Z").toLocaleDateString("cs-CZ", {
        timeZone: "UTC",
      })
    : "Rok bez úplného legislativního ověření";
  if (
    document.querySelector('input[name="leave-joined"]:checked').value === "no"
  )
    $("leave-start").value = y + "-01-01";
}
function joined() {
  let no =
    document.querySelector('input[name="leave-joined"]:checked').value === "no";
  $("leave-start").disabled = no;
  $("leave-start").value = no ? n("year") + "-01-01" : "";
  render();
}
function calculate() {
  let year = n("year");
  if (!Number.isInteger(year) || year < 2024 || year > 2100)
    throw Error("Neplatný rok.");
  if (mode === "new") {
    if (!v("new-start")) return null;
    return calculateRegular({
      year,
      start: v("new-start"),
      end: year + "-12-31",
      weeklyHours: n("new-hours"),
      leaveWeeks: n("new-weeks"),
    });
  }
  if (mode === "leave") {
    if (!v("leave-start") || !v("leave-end")) return null;
    return calculateRegular({
      year,
      start: v("leave-start"),
      end: v("leave-end"),
      weeklyHours: n("leave-hours"),
      leaveWeeks: n("leave-weeks"),
    });
  }
  if (mode === "sick") {
    const entries = [...document.querySelectorAll(".sick-period-row")].map(
      (r, i) => ({
        label: i + 1,
        from: r.querySelector(".sick-from").value,
        to: r.querySelector(".sick-to").value,
      }),
    );
    const incomplete = entries.find(
      (r) => (r.from && !r.to) || (!r.from && r.to),
    );
    if (incomplete)
      throw Error("U období " + incomplete.label + " doplňte datum od i do.");
    const sicknessPeriods = entries.filter((r) => r.from && r.to);
    if (!sicknessPeriods.length) return null;
    return calculateSicknessPeriods({
      year,
      start: v("sick-start"),
      end: v("sick-end"),
      sicknessPeriods,
      weeklyHours: n("sick-hours"),
      leaveWeeks: n("sick-weeks"),
      workAccident: $("sick-accident").checked,
    });
  }
  if (!v("dpp-start") || !v("dpp-end") || v("dpp-hours") === "") return null;
  return calculateDpp({
    year,
    start: v("dpp-start"),
    end: v("dpp-end"),
    creditedHours: n("dpp-hours"),
    leaveWeeks: n("dpp-weeks"),
  });
}
function render() {
  syncYear();
  const out = $("result");
  try {
    const invalid = $("form-" + mode).querySelector("input:invalid");
    if (invalid)
      throw Error(
        invalid.type === "date"
          ? "Doplňte platné datum."
          : "Zkontrolujte rozsah vstupů. Úvazek je nejvýše 40 h týdně a výměra 4 až 20 týdnů.",
      );
    const result = calculate();
    if (!result) {
      out.replaceChildren(
        node(
          "div",
          "empty-state",
          node("h2", "", "Výsledek výpočtu"),
          node("p", "", "Vyplňte vstupní údaje."),
        ),
      );
      return;
    }
    displayLeave(out, result, mode, n("year"));
  } catch (e) {
    const error = warning(e.message);
    error.setAttribute("role", "alert");
    out.replaceChildren(error);
  }
}
const sickList = $("sick-period-list");
function renumberSickRows(start = 0) {
  for (let i = start; i < sickList.children.length; i++) {
    const row = sickList.children[i];
    row.querySelector(".period-number").textContent = i + 1;
    row
      .querySelector(".sick-from")
      .setAttribute("aria-label", "Období " + (i + 1) + " nemoc od");
    row
      .querySelector(".sick-to")
      .setAttribute("aria-label", "Období " + (i + 1) + " nemoc do");
    row.querySelector(".remove-sick-period").hidden = i === 0;
  }
}
function addSickRow() {
  const row = document.createElement("div");
  row.className = "sick-period-row";
  row.append($("sick-template").content.cloneNode(true));
  sickList.append(row);
  renumberSickRows(sickList.children.length - 1);
}
addSickRow();
$("sick-add").addEventListener("click", () => {
  addSickRow();
  sickList.lastElementChild.querySelector(".sick-from").focus();
});
sickList.addEventListener("input", render);
sickList.addEventListener("click", (event) => {
  if (!event.target.closest(".remove-sick-period")) return;
  if (sickList.children.length > 1) {
    event.target.closest(".sick-period-row").remove();
    renumberSickRows();
    render();
  }
});
const tabs = [...document.querySelectorAll(".tab")];
function activateTab(tab) {
  mode = tab.dataset.mode;
  tabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
    $(item.getAttribute("aria-controls")).hidden = !active;
  });
  render();
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const next = tabs[destinations[event.key]];
    next.focus();
    activateTab(next);
  });
});
document
  .querySelectorAll("input")
  .forEach(
    (input) =>
      !input.closest("#sick-period-list") &&
      input.addEventListener(
        input.name === "leave-joined" ? "change" : "input",
        input.name === "leave-joined" ? joined : render,
      ),
  );
joined();
watchPartialDates(render);
