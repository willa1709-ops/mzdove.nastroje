export { deductionParameters } from "./legislation/parameters.js";
export function calculateDeduction({
  parameters,
  net,
  dependents,
  mode = "ordinary",
  priority = false,
  four = false,
  pension = false,
  supportAmount = 0,
  admin = 0,
  insolvencySupport = 0,
  court = null,
}) {
  const validCents = (amount) => Number.isSafeInteger(amount) && amount >= 0;
  if (
    !validCents(net) ||
    !Number.isInteger(dependents) ||
    dependents < 0 ||
    dependents > 101
  ) {
    throw Error(
      "Zadejte nezápornou čistou mzdu a celý počet vyživovaných osob.",
    );
  }

  if (!parameters) throw Error("Chybí sada parametrů pro zvolený rok výplaty.");
  const par = parameters;
  // Vstupy v Kč převedeme na celé haléře před násobením podíly.
  const baseCents =
    Math.round(par.minimum * 100) +
    Math.round(par.housing * 100) +
    Math.round(par.energy * 100);
  const basic = (baseCents * par.num) / (100 * par.den);
  const dependent = (basic * par.dependentNum) / par.dependentDen;
  // Round the combined protected amount to whole crowns, then use cents.
  const protectedSum =
    Math.ceil(
      (baseCents *
        par.num *
        (par.dependentDen + dependents * par.dependentNum)) /
        (100 * par.den * par.dependentDen),
    ) * 100;
  const limit = Math.round((baseCents * par.limitNum) / par.limitDen);
  const rest = Math.max(0, net - protectedSum);
  const full = Math.max(0, rest - limit);
  const divisible = Math.min(rest, limit);
  const third = Math.floor(divisible / 300) * 100;
  const remainder = divisible - 3 * third;
  const exemption = pension && third < par.pensionThreshold * 100;
  const fourRule = four && !exemption;
  const two = mode !== "ordinary" || priority || fourRule;
  const maxDeduction = full + third * (two ? 2 : 1);

  let deduction = maxDeduction;
  if (mode === "support") {
    if (!validCents(supportAmount))
      throw Error("Zadejte běžné výživné v korunách a haléřích.");
    deduction = Math.min(maxDeduction, supportAmount);
  }
  if (mode === "insolvency") {
    if (!validCents(admin) || !validCents(insolvencySupport)) {
      throw Error("Zadejte odměnu správce a výživné v korunách a haléřích.");
    }
    if (court !== null) {
      if (!validCents(court) || court > net) {
        throw Error(
          "Soudem stanovená splátka musí být mezi nulou a čistou mzdou.",
        );
      }
      deduction = court;
    }
  }

  return {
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
    paid: net - deduction,
    uncoveredSupport: Math.max(0, supportAmount - deduction),
    forCreditors: Math.max(0, deduction - admin - insolvencySupport),
    uncoveredCosts: Math.max(0, admin + insolvencySupport - deduction),
  };
}
