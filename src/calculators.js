// Pure calculator functions for budget-planner-belgie
// Designed to work in both browser (attach to window.Calculators)
// and Node (module.exports) so unit tests can require it.

function calculateBudgetSplit(monthlyIncome) {
  const income = Number(monthlyIncome) || 0;
  if (income <= 0) return { essentials: 0, personal: 0, savings: 0 };
  const essentials = Math.round(income * 0.5);
  const personal = Math.round(income * 0.3);
  const savings = Math.round(income * 0.2);
  return { essentials, personal, savings };
}

function calculateEmergencyFund(expenses, months, buildMonths = 6) {
  const e = Number(expenses) || 0;
  const m = Number(months) || 0;
  if (e <= 0 || m <= 0) return { total: 0, monthly: 0 };
  const total = Math.round(e * m);
  const monthly = Math.ceil(total / buildMonths);
  return { total, monthly };
}

function calculateETFFuture(monthlyInvestment, years, expectedReturn = 7) {
  const monthly = Number(monthlyInvestment) || 0;
  const y = Number(years) || 0;
  let r = Number(expectedReturn);
  if (Number.isNaN(r)) r = 7;
  if (monthly <= 0 || y <= 0) return { futureValue: 0, totalInvested: 0, returns: 0 };
  const monthlyRate = r / 100 / 12;
  const months = y * 12;
  let futureValue;
  if (monthlyRate === 0) {
    // No growth: future value equals contributions
    futureValue = monthly * months;
  } else {
    futureValue = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  }
  const totalInvested = monthly * months;
  const returns = futureValue - totalInvested;
  return { futureValue, totalInvested, returns };
}

// PMT formula to compute monthly payment to reach target when starting from currentSavings
function calculateSavingsMonthly(targetAmount, timeframeYears, currentSavings = 0, interestRate = 1) {
  const target = Number(targetAmount) || 0;
  const years = Number(timeframeYears) || 0;
  const current = Number(currentSavings) || 0;
  const rate = Number(interestRate) || 0;
  if (target <= 0 || years <= 0) return { monthlyPayment: 0, totalInterest: 0 };
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const futureOfCurrent = current * Math.pow(1 + monthlyRate, months);
  const amountNeeded = target - futureOfCurrent;
  if (amountNeeded <= 0) return { monthlyPayment: 0, totalInterest: 0 };
  // If monthlyRate is 0, avoid division by zero
  let monthlyPayment;
  if (monthlyRate === 0) {
    monthlyPayment = amountNeeded / months;
  } else {
    monthlyPayment = (amountNeeded * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1);
  }
  const totalPayment = monthlyPayment * months + current;
  // Total interest earned (or effectively the gap covered by returns):
  // target - (current + contributions) but not negative
  const rawInterest = target - current - (monthlyPayment * months);
  const totalInterest = Math.max(0, Math.round(rawInterest));
  return { monthlyPayment, totalInterest };
}

function calculateYearsToTarget(currentSavings, monthlySavings, target, returnRate = 4) {
  const current = Number(currentSavings) || 0;
  const monthly = Number(monthlySavings) || 0;
  const t = Number(target) || 0;
  const r = Number(returnRate) || 4;
  if (monthly <= 0 && current >= t) return 0;
  const monthlyRate = r / 100 / 12;
  let balance = current;
  let months = 0;
  while (balance < t && months < 1200) {
    balance = balance * (1 + monthlyRate) + monthly;
    months++;
  }
  return months / 12;
}

function calculateFIRE(currentAge, monthlyExpenses, currentSavings = 0, monthlySavings = 0, expectedReturn = 4) {
  const age = Number(currentAge) || 0;
  const monthly = Number(monthlyExpenses) || 0;
  const current = Number(currentSavings) || 0;
  const monthlySave = Number(monthlySavings) || 0;
  const r = Number(expectedReturn) || 0;

  const requiredNestEgg = monthly * 12 * 25; // 4% rule

  // Use existing helper to compute years (it already caps at 100 years)
  const yearsToFI = calculateYearsToTarget(current, monthlySave, requiredNestEgg, r);

  const achievableAge = age + yearsToFI;

  return { requiredNestEgg, yearsToFI, achievableAge };
}

function calculateDebtSummary(amounts = [], payments = [], extraPayment = 0) {
  // Normalize inputs: filter and coerce numbers
  const cleanAmounts = (amounts || []).map(a => {
    const n = Number(a) || 0;
    return n > 0 ? n : 0;
  });
  const cleanPayments = (payments || []).map(p => {
    const n = Number(p) || 0;
    return n > 0 ? n : 0;
  });
  const extra = Number(extraPayment) || 0;

  const totalDebt = cleanAmounts.reduce((s, v) => s + v, 0);
  const monthlyPayment = cleanPayments.reduce((s, v) => s + v, 0) + (extra > 0 ? extra : 0);

  if (monthlyPayment <= 0) {
    return { totalDebt, monthlyPayment: 0, monthsToPayoff: null };
  }

  const monthsToPayoff = totalDebt > 0 ? Math.ceil(totalDebt / monthlyPayment) : 0;
  return { totalDebt, monthlyPayment, monthsToPayoff };
}

const Calculators = {
  calculateBudgetSplit,
  calculateEmergencyFund,
  calculateETFFuture,
  calculateSavingsMonthly,
  calculateYearsToTarget,
  calculateDebtSummary
  , calculateFIRE
};

// Export for Node (unit tests) and attach to window for browser usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Calculators;
}

if (typeof window !== 'undefined') {
  window.Calculators = Calculators;
}
