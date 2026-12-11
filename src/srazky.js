const PARAMETERS = [
  {from:'2025-01-01',to:'2025-12-31',minimum:4860,housing:14680,energy:0,num:2,den:3,limitNum:15,limitDen:10,dependentNum:1,dependentDen:4,pensionThreshold:1089,source:'NV 441/2024 Sb.'},
  {from:'2026-01-01',to:'2026-12-31',minimum:4860,housing:9430,energy:2300,num:85,den:100,limitNum:19,limitDen:10,dependentNum:1,dependentDen:4,pensionThreshold:1089,source:'NV 548/2025 Sb.'}
];

// § 4 NV č. 595/2006 Sb., znění od 1. 1. 2026: rozhoduje rok výplaty mzdy.
export function deductionParameters(payDate) {
  return PARAMETERS.findLast(parameter => payDate >= parameter.from && payDate <= parameter.to);
}

export function calculateDeduction({
  parameters, net, dependents, mode = 'ordinary', priority = false, four = false,
  pension = false, supportAmount = 0, admin = 0, insolvencySupport = 0, court = null
}) {
  const validCents = amount => Number.isSafeInteger(amount) && amount >= 0;
  if (!validCents(net) || !Number.isInteger(dependents) || dependents < 0 || dependents > 101) {
    throw Error('Zadejte nezápornou čistou mzdu a celý počet vyživovaných osob.');
  }

  if (!parameters) throw Error('Chybí sada parametrů pro zvolený rok výplaty.');
  const par = parameters;
  const base = par.minimum + par.housing + par.energy;
  const basic = base * par.num / par.den;
  const dependent = basic * par.dependentNum / par.dependentDen;
  // Round the combined protected amount to whole crowns, then use cents.
  const protectedSum = Math.ceil(
    base * par.num * (par.dependentDen + dependents * par.dependentNum) / (par.den * par.dependentDen)
  ) * 100;
  const limit = Math.round(base * par.limitNum / par.limitDen * 100);
  const rest = Math.max(0, net - protectedSum);
  const full = Math.max(0, rest - limit);
  const divisible = Math.min(rest, limit);
  const third = Math.floor(divisible / 300) * 100;
  const remainder = divisible - 3 * third;
  const exemption = pension && third < par.pensionThreshold * 100;
  const fourRule = four && !exemption;
  const two = mode !== 'ordinary' || priority || fourRule;
  const maxDeduction = full + third * (two ? 2 : 1);

  let deduction = maxDeduction;
  if (mode === 'support') {
    if (!validCents(supportAmount)) throw Error('Zadejte běžné výživné v korunách a haléřích.');
    deduction = Math.min(maxDeduction, supportAmount);
  }
  if (mode === 'insolvency') {
    if (!validCents(admin) || !validCents(insolvencySupport)) {
      throw Error('Zadejte odměnu správce a výživné v korunách a haléřích.');
    }
    if (court !== null) {
      if (!validCents(court) || court > net) {
        throw Error('Soudem stanovená splátka musí být mezi nulou a čistou mzdou.');
      }
      deduction = court;
    }
  }

  return {
    basic, dependent, protectedSum, limit, rest, full, third, remainder, exemption,
    fourRule, two, maxDeduction, deduction, paid: net - deduction,
    uncoveredSupport: Math.max(0, supportAmount - deduction),
    forCreditors: Math.max(0, deduction - admin - insolvencySupport),
    uncoveredCosts: Math.max(0, admin + insolvencySupport - deduction)
  };
}
