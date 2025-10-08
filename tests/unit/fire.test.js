const assert = require('assert');
const test = require('node:test');
const Calculators = require('../../src/calculators');

test('calculateFIRE returns required nest egg and years to FI and achievable age (reasonable case)', () => {
  const currentAge = 30;
  const monthlyExpenses = 2000; // => yearly 24000 -> nest egg 600k
  const currentSavings = 10000;
  const monthlySavings = 500;
  const expectedReturn = 4;

  const res = Calculators.calculateFIRE(currentAge, monthlyExpenses, currentSavings, monthlySavings, expectedReturn);
  assert.ok(res, 'result should be returned');
  assert.strictEqual(res.requiredNestEgg, monthlyExpenses * 12 * 25);
  // yearsToFI should match the years computed by calculateYearsToTarget
  const expectedYears = Calculators.calculateYearsToTarget(currentSavings, monthlySavings, res.requiredNestEgg, expectedReturn);
  assert.strictEqual(res.yearsToFI, expectedYears);
  assert.ok(Math.abs(res.achievableAge - (currentAge + expectedYears)) < 1e-9);
});

test('calculateFIRE handles immediate target reached (zero years)', () => {
  const currentAge = 45;
  const monthlyExpenses = 1000; // yearly 12k -> nest egg 300k
  const currentSavings = 500000; // already above
  const monthlySavings = 0;
  const expectedReturn = 0;

  const res = Calculators.calculateFIRE(currentAge, monthlyExpenses, currentSavings, monthlySavings, expectedReturn);
  assert.strictEqual(res.requiredNestEgg, monthlyExpenses * 12 * 25);
  assert.strictEqual(res.yearsToFI, 0);
  assert.strictEqual(res.achievableAge, currentAge);
});
