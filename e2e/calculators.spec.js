import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("request", (req) => {
    if (!req.url().startsWith("http://127.0.0.1:8397/")) errors.push(req.url());
  });
  page.errors = errors;
});
test.afterEach(async ({ page }) => expect(page.errors).toEqual([]));
test("Nový nástup a platnost parametrů", async ({ page }) => {
  await page.goto("/");
  await page.fill("#new-start", "2026-01-01");
  await expect(page.locator("#law-status")).toHaveText(
    "Model 2026 · kontrola parametrů 25. 12. 2026",
  );
  await expect(page.locator(".result-hours strong")).toHaveText("160,00 h");
  await page.fill("#new-hours", "20");
  await expect(page.locator(".result-hours strong")).toHaveText("80,00 h");
  await page.fill("#year", "2027");
  await page.fill("#new-start", "2027-01-01");
  await expect(page.locator("#law-status")).toHaveText(
    "Model 2027 · kontrola parametrů 25. 12. 2026",
  );
  await expect(page.locator(".result-hours strong")).toHaveText("80,00 h");
  await page.fill("#year", "2028");
  await expect(page.locator("#result .warning")).toContainText("Neověřený rok");
});
test("Ukončení PP, hranice nároku a krok výměry", async ({ page }) => {
  await page.goto("/");
  await page.click("#tab-leave");
  await expect(page.locator("#form-leave h2")).toHaveText(
    "Nárok na dovolenou při ukončení prac. poměru",
  );
  await page.check("[name=leave-joined][value=yes]");
  await page.fill("#leave-start", "2026-01-05");
  await page.fill("#leave-end", "2026-01-30");
  await expect(page.locator(".result-hours strong")).toHaveText("0,00 h");
  await page.fill("#leave-end", "2026-02-01");
  await expect(page.locator(".result-hours strong")).toHaveText("13,00 h");
  await page.fill("#leave-weeks", "3.9");
  await expect(page.locator("#result [role=alert]")).toBeVisible();
  await expect(page.locator(".result-hours")).toHaveCount(0);
});
test("Nemoc, překryvy, neúplné datum a pracovní úraz", async ({ page }) => {
  await page.goto("/");
  await page.click("#tab-sick");
  const rows = page.locator(".sick-period-row");
  await expect(rows).toHaveCount(1);
  await expect(rows.locator(".remove-sick-period")).toBeHidden();
  await page.locator(".sick-from").first().fill("2026-01-01");
  await page.locator(".sick-to").first().fill("2026-12-31");
  await expect(page.locator(".result-hours strong")).toHaveText("0,00 h");
  await page.check("#sick-accident");
  await expect(page.locator(".result-hours strong")).toHaveText("160,00 h");
  await page.click("#sick-add");
  await expect(rows).toHaveCount(2);
  await page.locator(".sick-from").last().fill("2026-02-01");
  await expect(page.locator("[role=alert]")).toBeVisible();
  await page.locator(".sick-to").last().fill("2026-02-10");
  await expect(page.locator(".unique-row")).toBeVisible();
  await page.locator(".remove-sick-period").last().click();
  await expect(rows).toHaveCount(1);
  await expect(rows.locator(".sick-from")).toHaveValue("2026-01-01");
  await expect(page.locator(".unique-row")).toHaveCount(0);
  await page.focus("#sick-end");
  await page.keyboard.press("1");
  await expect(page.locator("#result")).toContainText("Doplňte platné datum");
  await expect(page.locator(".result-hours")).toHaveCount(0);
});
test("DPP, podmínky dnů a hodin", async ({ page }) => {
  await page.goto("/");
  await page.click("#tab-dpp");
  await page.fill("#dpp-start", "2026-01-01");
  await page.fill("#dpp-end", "2026-01-28");
  await page.fill("#dpp-hours", "79.5");
  await expect(page.locator(".result-hours strong")).toHaveText("0,00 h");
  await page.fill("#dpp-hours", "80");
  await expect(page.locator(".result-hours strong")).toHaveText("7,00 h");
  await page.fill("#dpp-hours", "80.1");
  await expect(page.locator(".result-hours strong")).toHaveText("7,00 h");
  await page.fill("#dpp-hours", "-1");
  await expect(page.locator("[role=alert]")).toBeVisible();
});
test("Obě metody odhadu, minimum a skutečný průměr", async ({ page }) => {
  await page.goto("/pravdepodobny-vydelek.html");
  await expect(page.locator(".result-number strong").first()).toHaveText(
    "229,99",
  );
  await page.check("[value=sample]");
  await page.fill("#gross", "10000");
  await page.fill("#hours", "100");
  await expect(page.locator(".result-number strong").first()).toHaveText(
    "134,40",
  );
  await page.fill("#month", "2027-01");
  await expect(page.locator("#floor")).toHaveValue("148.30");
  await page.fill("#days", "21");
  await expect(page.locator("#result")).toContainText(
    "Použijte skutečný průměr",
  );
});
async function deductions(page) {
  await page.goto("/exekuce-navrh.html");
  await page.check("[value=manual]");
  await page.fill("#date", "2026-03-15");
}
test("Exekuce, změna režimu a chybějící parametry", async ({ page }) => {
  await deductions(page);
  await expect(page.locator(".deduction-primary strong")).toHaveText(
    "5 299 Kč",
  );
  await page.check("#four");
  await page.click("#regime-dialog button");
  await expect(page.locator(".deduction-primary strong")).toHaveText(
    "10 598 Kč",
  );
  await page.fill("#date", "2027-01-01");
  await expect(page.locator(".deduction-primary strong")).toHaveText(
    "10 146 Kč",
  );
  await expect(page.locator(".parameter-list")).toContainText("8 620,32 Kč");
  await page.fill("#date", "2028-01-01");
  await expect(page.locator("#result")).toContainText("Chybí sada parametrů");
  await expect(page.locator(".deduction-primary")).toHaveCount(0);
});
test("Výživné, insolvence a soudní splátka", async ({ page }) => {
  await deductions(page);
  await page.check("[value=support]");
  await page.fill("#supportAmount", "5000.50");
  await expect(page.locator(".deduction-primary strong")).toHaveText(
    "5 000,5 Kč",
  );
  await page.check("[value=insolvency]");
  await expect(page.locator(".deduction-primary strong")).toHaveText(
    "10 598 Kč",
  );
  await page.fill("#court", "4000");
  await expect(page.locator(".deduction-secondary strong")).toHaveText(
    "26 000 Kč",
  );
  await page.fill("#court", "30001");
  await expect(page.locator("#result")).toContainText("mezi nulou");
});

test("Výplata 2027 – osoby, nadlimitní srážka, výživné a insolvence", async ({
  page,
}) => {
  await deductions(page);
  await page.fill("#date", "2027-01-15");
  const total = page.locator(".deduction-primary strong");
  await expect(total).toHaveText("5 073 Kč");
  await page.fill("#people", "1");
  await expect(total).toHaveText("3 842 Kč");
  await page.fill("#people", "0");
  await page.fill("#net", "50000");
  await expect(total).toHaveText("13 326,36 Kč");
  await page.check("[value=support]");
  await page.fill("#supportAmount", "5000.50");
  await expect(total).toHaveText("5 000,5 Kč");
  await page.check("[value=insolvency]");
  await expect(total).toHaveText("24 272,36 Kč");
});
test("Rok 2027 – nástup během čtvrtletí, úvazek a zaručený plat", async ({
  page,
}) => {
  await page.goto("/pravdepodobny-vydelek.html");
  await page.fill("#month", "2027-01");
  await page.fill("#start", "2026-12-12");
  await page.fill("#days", "20");
  await expect(page.locator("#result")).toContainText(
    "2026-12-12 – 2026-12-31",
  );
  await page.fill("#week", "20");
  await page.fill("#salary", "9000");
  const floor = page.locator("#floor");
  await expect(floor).not.toBeEditable();
  await expect(floor).toHaveValue("148.30");
  await page.selectOption("#group", "3");
  await expect(floor).toHaveValue("207.70");
  await expect(page.locator(".result-number strong").first()).toHaveText(
    "207,70",
  );
  await page.selectOption("#group", "1");
  await page.fill("#standard-week", "37.5");
  await expect(floor).toHaveValue("158.19");
  await page.fill("#week", "37.501");
  await expect(page.locator("#result")).toContainText("Úvazek nemůže");
  await page.fill("#week", "35.123");
  await expect(page.locator(".result-number strong").first()).toHaveText(
    "158,19",
  );
  await page.fill("#month", "2028-01");
  await expect(floor).toBeEditable();
  await expect(floor).toHaveValue("");
});
test("Dovolená 2027 – zaokrouhlení, nemoc a DPP", async ({ page }) => {
  await page.goto("/");
  await page.fill("#year", "2027");
  await page.fill("#new-start", "2027-01-01");
  await page.fill("#new-hours", "37.5");
  await page.fill("#new-weeks", "5");
  const hours = page.locator(".result-hours strong");
  await expect(hours).toHaveText("188,00 h");
  await page.click("#tab-sick");
  await page.locator(".sick-from").first().fill("2027-01-01");
  await page.locator(".sick-to").first().fill("2027-12-31");
  await expect(hours).toHaveText("0,00 h");
  await page.check("#sick-accident");
  await expect(hours).toHaveText("160,00 h");
  await page.click("#tab-dpp");
  await page.fill("#dpp-start", "2026-12-01");
  await page.fill("#dpp-end", "2027-01-27");
  await page.fill("#dpp-hours", "80.25");
  await expect(hours).toHaveText("0,00 h");
  await page.fill("#dpp-end", "2027-01-28");
  await expect(hours).toHaveText("7,00 h");
});
test("Starší formulář bez skupiny platu se jednou obnoví", async ({ page }) => {
  await page.route("**/pravdepodobny-vydelek.html", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(
      'id="group"',
      'id="old-group"',
    );
    await route.fulfill({ response, body });
  });
  await page.goto("/pravdepodobny-vydelek.html", { waitUntil: "commit" });
  await expect(page).toHaveURL(/v=2027-1/);
  await expect(page.locator("#group")).toBeVisible();
  await expect(page.locator(".result-number strong").first()).toHaveText(
    "229,99",
  );
});
