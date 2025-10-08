const assert = require('assert');
const test = require('node:test');
const Calculators = require('../../src/calculators');

test('program data is present and contains 7 phases', () => {
  const pd = require('../../src/programData');
  const data = pd.getProgramData();
  assert.ok(data);
  assert.ok(Array.isArray(data.phases));
  assert.strictEqual(data.phases.length, 7);
  assert.ok(data.resources && typeof data.resources === 'object');
});

test('calculateBudgetSplit returns correct 50/30/20 split', () => {
  const res = Calculators.calculateBudgetSplit(3000);
  assert.strictEqual(res.essentials, 1500);
  assert.strictEqual(res.personal, 900);
  assert.strictEqual(res.savings, 600);
});

test('calculateBudgetSplit handles zero/negative gracefully', () => {
  const res = Calculators.calculateBudgetSplit(0);
  assert.deepStrictEqual(res, { essentials: 0, personal: 0, savings: 0 });
});

test('calculateEmergencyFund computes totals and monthly plan', () => {
  const res = Calculators.calculateEmergencyFund(1200, 6);
  assert.strictEqual(res.total, 7200);
  assert.strictEqual(res.monthly, Math.ceil(7200 / 6));
});

test('calculateETFFuture returns expected types and non-zero for valid input', () => {
  const res = Calculators.calculateETFFuture(100, 10, 7);
  assert.ok(res.futureValue > 0);
  assert.strictEqual(res.totalInvested, 100 * 10 * 12);
});

test('calculateSavingsMonthly handles zero timeframe and zero target', () => {
  const res = Calculators.calculateSavingsMonthly(0, 0, 0, 0);
  assert.strictEqual(res.monthlyPayment, 0);
  assert.strictEqual(res.totalInterest, 0);
});

test('calculateSavingsMonthly reasonable case', () => {
  const { monthlyPayment } = Calculators.calculateSavingsMonthly(12000, 1, 0, 1);
  // monthly payment should be a positive number
  assert.ok(monthlyPayment > 0);
});

test('calculateYearsToTarget handles immediate target reached', () => {
  const years = Calculators.calculateYearsToTarget(10000, 0, 5000, 4);
  assert.strictEqual(years, 0);
});

test('negative inputs return zeros for budget and emergency', () => {
  const budget = Calculators.calculateBudgetSplit(-1000);
  assert.deepStrictEqual(budget, { essentials: 0, personal: 0, savings: 0 });
  const emergency = Calculators.calculateEmergencyFund(-500, -3);
  assert.deepStrictEqual(emergency, { total: 0, monthly: 0 });
});

test('calculateYearsToTarget reasonable scenario', () => {
  // Start with 10k, save 500/month, target 100k, expect a positive but finite number of years
  const years = Calculators.calculateYearsToTarget(10000, 500, 100000, 4);
  assert.ok(years > 0 && years < 50);
});

