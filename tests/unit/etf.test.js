const assert = require('assert');
const test = require('node:test');
const Calculators = require('../../src/calculators');

test('calculateETFFuture returns zeros for zero monthlyInvestment or zero years', () => {
  const a = Calculators.calculateETFFuture(0, 10, 7);
  assert.deepStrictEqual(a, { futureValue: 0, totalInvested: 0, returns: 0 });
  const b = Calculators.calculateETFFuture(100, 0, 7);
  assert.deepStrictEqual(b, { futureValue: 0, totalInvested: 0, returns: 0 });
});

test('calculateETFFuture handles zero expected return (no growth)', () => {
  const monthly = 100;
  const years = 5;
  const res = Calculators.calculateETFFuture(monthly, years, 0);
  const months = years * 12;
  const totalInvested = monthly * months;
  assert.strictEqual(res.totalInvested, totalInvested);
  assert.strictEqual(Math.round(res.futureValue), Math.round(totalInvested));
  assert.strictEqual(Math.round(res.returns), 0);
});

test('calculateETFFuture reasonable case returns futureValue > totalInvested', () => {
  const res = Calculators.calculateETFFuture(200, 10, 7);
  assert.ok(res.futureValue > res.totalInvested);
  assert.strictEqual(res.totalInvested, 200 * 10 * 12);
});
