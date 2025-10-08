const test = require('node:test');
const assert = require('assert');

// Tests for debt calculation pure function (TDD)
test('calculateDebtSummary: single debt with monthly payment', () => {
  const Calculators = require('../../src/calculators');
  const res = Calculators.calculateDebtSummary([2000], [50], 0);
  assert.strictEqual(res.totalDebt, 2000);
  assert.strictEqual(res.monthlyPayment, 50);
  assert.strictEqual(res.monthsToPayoff, Math.ceil(2000 / 50));
});

test('calculateDebtSummary: multiple debts and extra payment', () => {
  const Calculators = require('../../src/calculators');
  const res = Calculators.calculateDebtSummary([1000, 500], [25, 25], 50);
  // total = 1500, monthly payments = 25+25+50 = 100
  assert.strictEqual(res.totalDebt, 1500);
  assert.strictEqual(res.monthlyPayment, 100);
  assert.strictEqual(res.monthsToPayoff, Math.ceil(1500 / 100));
});

test('calculateDebtSummary: zero monthly payments returns monthsToPayoff null', () => {
  const Calculators = require('../../src/calculators');
  const res = Calculators.calculateDebtSummary([5000], [0], 0);
  assert.strictEqual(res.totalDebt, 5000);
  assert.strictEqual(res.monthlyPayment, 0);
  assert.strictEqual(res.monthsToPayoff, null);
});

test('calculateDebtSummary: negative or missing values treated as zero', () => {
  const Calculators = require('../../src/calculators');
  const res = Calculators.calculateDebtSummary([-100, 'foo'], [null, -5], 10);
  // negative amounts treated as 0, so total 0; monthlyPayment = 0+0+10 = 10
  assert.strictEqual(res.totalDebt, 0);
  assert.strictEqual(res.monthlyPayment, 10);
  assert.strictEqual(res.monthsToPayoff, 0);
});
