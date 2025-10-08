const { test, expect } = require('@playwright/test');

test.describe('Calculator smoke tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/');
  });

  test('Budget calculator shows results', async ({ page }) => {
    // Open tools
    await page.click('button[data-page="tools"]');
    // Open the budget tool card using data-tool to avoid fragile text matching
    await page.click('.tool-card[data-tool="budget-calculator-modal"]');
    // Wait for modal to be visible
    await expect(page.locator('#budget-calculator-modal')).toBeVisible();
    // Fill input and click calculate
    await page.fill('#monthly-income', '3000');
    await page.click('#calculate-budget');
    // Expect results visible and values updated
    await expect(page.locator('#budget-results')).toBeVisible();
    await expect(page.locator('#budget-essentials')).toContainText('€1.500');
    await expect(page.locator('#budget-personal')).toContainText('€900');
    await expect(page.locator('#budget-savings')).toContainText('€600');
  });

  test('ETF calculator shows results', async ({ page }) => {
    await page.click('button[data-page="tools"]');
    await page.click('.tool-card[data-tool="etf-portfolio-modal"]');
    await expect(page.locator('#etf-portfolio-modal')).toBeVisible();
    await page.fill('#etf-monthly-amount', '100');
    await page.fill('#etf-years', '10');
    await page.click('#calculate-etf');
    await expect(page.locator('#etf-results')).toBeVisible();
  });

  test('Emergency fund calculator shows results', async ({ page }) => {
    await page.click('button[data-page="tools"]');
    await page.click('.tool-card[data-tool="emergency-fund-modal"]');
    await expect(page.locator('#emergency-fund-modal')).toBeVisible();
    await page.fill('#monthly-expenses', '1200');
    await page.click('#calculate-emergency');
    await expect(page.locator('#emergency-fund-results')).toBeVisible();
  });

  test('Debt calculator shows results', async ({ page }) => {
    await page.click('button[data-page="tools"]');
    await page.click('.tool-card[data-tool="debt-calculator-modal"]');
    await expect(page.locator('#debt-calculator-modal')).toBeVisible();
    // Fill a sample debt item
    await page.fill('.debt-amount', '2000');
    await page.fill('.debt-rate', '5');
    await page.fill('.debt-payment', '50');
    await page.click('#calculate-debt');
    await expect(page.locator('#debt-results')).toBeVisible();
  });

  test('FIRE calculator shows results', async ({ page }) => {
    await page.click('button[data-page="tools"]');
    await page.click('.tool-card[data-tool="fire-calculator-modal"]');
    await expect(page.locator('#fire-calculator-modal')).toBeVisible();
    await page.fill('#fire-current-age', '30');
    await page.fill('#fire-target-age', '60');
    await page.fill('#fire-monthly-expenses', '2000');
    await page.fill('#fire-current-savings', '10000');
    await page.fill('#fire-monthly-savings', '500');
    await page.click('#calculate-fire');
    await expect(page.locator('#fire-results')).toBeVisible();
  });

  test('Savings goal calculator shows results', async ({ page }) => {
    await page.click('button[data-page="tools"]');
    await page.click('.tool-card[data-tool="savings-goal-modal"]');
    await expect(page.locator('#savings-goal-modal')).toBeVisible();
    await page.fill('#savings-target-amount', '12000');
    await page.fill('#savings-timeframe', '2');
    await page.fill('#savings-current-amount', '2000');
    await page.fill('#savings-interest-rate', '1');
    await page.click('#calculate-savings');
    await expect(page.locator('#savings-results')).toBeVisible();
  });

  test('App compare modal opens and can be closed', async ({ page }) => {
    await page.click('button[data-page="tools"]');
    await page.click('.tool-card[data-tool="app-compare-modal"]');
    await expect(page.locator('#app-compare-modal')).toBeVisible();
    // Click the close button
    await page.click('#app-compare-modal .close-btn');
    await expect(page.locator('#app-compare-modal')).toBeHidden();
    // Now open another modal to ensure the UI is usable
    await page.click('.tool-card[data-tool="budget-calculator-modal"]');
    await expect(page.locator('#budget-calculator-modal')).toBeVisible();
    // Close the budget modal via its close button
    await page.click('#budget-calculator-modal .close-btn');
    await expect(page.locator('#budget-calculator-modal')).toBeHidden();
  });
});
