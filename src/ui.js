export const fmt = new Intl.NumberFormat("cs-CZ", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}).format;
export function node(tag, cls, ...children) {
  const element = document.createElement(tag);
  if (cls) element.className = cls;
  element.append(...children);
  return element;
}
export const note = (text) => node("p", "note", text);
export const warning = (text) => node("p", "warning", text);
export const heading = (text) => node("h3", "", text);
export const table = (rows) =>
  node(
    "table",
    "calc-table",
    node(
      "tbody",
      "",
      ...rows.map(([key, value]) =>
        node("tr", "", node("td", "", key), node("td", "", value)),
      ),
    ),
  );
export const stat = (value, label, cls = "") =>
  node(
    "div",
    "result-number " + cls,
    node("strong", "", value),
    node("span", "", label),
  );

// Chromium při částečném datu ponechá value prázdné a nemusí vyslat input.
export function watchPartialDates(update) {
  const invalid = new WeakSet();
  function sync({ target }) {
    if (!["date", "month"].includes(target.type)) return;
    const bad = target.validity.badInput;
    if (bad === invalid.has(target)) return;
    if (bad) invalid.add(target);
    else invalid.delete(target);
    update();
  }
  document.addEventListener("keyup", sync);
  document.addEventListener("focusout", sync);
  document.addEventListener("input", ({ target }) => {
    if (target.validity?.badInput) invalid.add(target);
    else invalid.delete(target);
  });
}
