import { expect, test, type Page } from '@playwright/test';

const answer = (page: Page) => page.getByTestId('answer');
async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState('networkidle');
}

test('reads 500k and 1.2m the way people mean them', async ({ page }) => {
  await open(page, '/paye-calculator');
  const gross = page.getByLabel('Gross salary (₦)');
  await gross.fill('500k');
  await expect(answer(page)).toHaveText('₦404,860');
  await gross.blur();
  await expect(gross).toHaveValue('500,000');
  await gross.fill('-5');
  await expect(page.getByText('This cannot be below 0.')).toBeVisible();
  await expect(gross).toHaveAttribute('aria-invalid', 'true');
  await expect(answer(page)).toHaveCount(0);
});

test('an impossible CGPA gets a message, not a first class', async ({ page }) => {
  await open(page, '/cgpa-calculator');
  await page.getByLabel('CGPA before this semester').fill('9');
  await expect(page.getByText('This cannot be more than 5 on a 5-point scale.')).toBeVisible();
  await expect(page.locator('#result')).not.toContainText('First class');
});

test('the loan schedule opens on the first click after an edit, and stays open', async ({ page }) => {
  await open(page, '/loan-calculator');
  await page.getByLabel('Loan amount (₦)').fill('2000000');
  await page.getByText('Month by month').click();
  const table = page.locator('#result table');
  await expect(table).toBeVisible();
  await page.getByLabel('Interest rate (%)').fill('5');
  await expect(table).toBeVisible();
  await expect(page.locator('#result')).toContainText('True yearly cost, fees included');
});

test('homepage figures carry over to the full calculator and back', async ({ page }) => {
  await open(page, '/');
  await page.getByLabel('Monthly gross (₦)').fill('900k');
  await page.getByRole('link', { name: 'Open the full calculator' }).click();
  await expect(page.getByLabel('Gross salary (₦)')).toHaveValue(/900/);
  await page.getByLabel('Salary is per').selectOption('year');
  await page.getByLabel('Gross salary (₦)').fill('12m');
  await open(page, '/');
  await expect(page.getByLabel('Monthly gross (₦)')).toHaveValue('1,000,000');
  await page.getByRole('button', { name: 'Reset to example' }).click();
  await expect(page.getByLabel('Monthly gross (₦)')).toHaveValue('500,000');
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
});

test('figures are remembered, and reset can be undone', async ({ page }) => {
  await open(page, '/rent-calculator');
  await page.getByLabel('Yearly rent (₦)').fill('3,000,000');
  await page.reload();
  await expect(page.getByLabel('Yearly rent (₦)')).toHaveValue('3,000,000');
  await page.getByRole('button', { name: 'Reset to example' }).click();
  await expect(page.getByLabel('Yearly rent (₦)')).toHaveValue('1,500,000');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByLabel('Yearly rent (₦)')).toHaveValue('3,000,000');
});

test('screen readers hear only the main figure, after a pause', async ({ page }) => {
  await open(page, '/rent-calculator');
  const status = page.getByRole('status');
  await expect(status).toBeEmpty();
  await page.getByLabel('Yearly rent (₦)').fill('1000000');
  await expect(status).toHaveText('Total to move in ₦1,550,000.');
});

test('every calculator prints its answer without the form or menus', async ({ page }) => {
  for (const path of ['paye', 'rent', 'loan', 'import-duty', 'freelance-rate', 'cgpa', 'jamb-aggregate']) {
    await open(page, `/${path}-calculator`);
    await page.emulateMedia({ media: 'print' });
    await expect(answer(page), path).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 }), path).toBeVisible();
    await expect(page.locator('form'), path).toBeHidden();
    await expect(page.locator('header'), path).toBeHidden();
    await page.emulateMedia({ media: 'screen' });
  }
});

test('an invoice starts as a marked sample and never mixes sample details with yours', async ({ page }) => {
  await open(page, '/invoice-generator');
  const paper = page.locator('#result');
  const print = page.getByRole('button', { name: 'Print or save as PDF' });
  await expect(paper).toContainText('SAMPLE');
  await expect(paper).toContainText('Ade Studio');
  await expect(print).toBeDisabled();
  await page.getByLabel('From').fill('Bola Designs');
  await expect(paper).not.toContainText('SAMPLE');
  await expect(paper).not.toContainText(/Ade Studio|Northwind|Sample Bank/);
  await expect(page.getByTestId('missing')).toContainText('bill to');
  await page.getByLabel('Bill to').fill('Acme');
  await page.getByLabel('Description').fill('Logo');
  await page.getByLabel('Price').fill('250');
  await page.getByLabel('Bank', { exact: true }).fill('My Bank');
  await page.getByLabel('Account number').fill('0123456789');
  await page.getByLabel('Account name').fill('Bola');
  await expect(page.getByTestId('missing')).toHaveCount(0);
  await expect(answer(page)).toHaveText('$250.00');
  await expect(paper).toContainText('Account number: 0123456789');
  await expect(print).toBeEnabled();
});

test('several invoices are kept, and new ones carry over what stays the same', async ({ page }) => {
  await open(page, '/invoice-generator');
  await page.getByLabel('From').fill('Bola Designs');
  await page.getByLabel('Bill to').fill('Acme');
  await page.getByRole('button', { name: 'New invoice' }).click();
  await expect(page.getByLabel('Invoice number')).toHaveValue('INV-002');
  await expect(page.getByLabel('From')).toHaveValue('Bola Designs');
  await expect(page.getByLabel('Bill to')).toHaveValue('');
  await page.reload();
  const saved = page.getByLabel('Your saved invoices');
  await expect(saved.locator('option')).toHaveCount(2);
  await saved.selectOption({ label: 'INV-001 · Acme' });
  await expect(page.getByLabel('Bill to')).toHaveValue('Acme');
  await page.getByRole('button', { name: 'Delete this invoice' }).click();
  await expect(page.getByLabel('Invoice number')).toHaveValue('INV-002');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByLabel('Bill to')).toHaveValue('Acme');
});

test('rows can be added and removed', async ({ page }) => {
  await open(page, '/cgpa-calculator');
  await page.getByRole('button', { name: 'Add course' }).click();
  await expect(page.getByTestId('row')).toHaveCount(6);
  await expect(page.locator('#row5-course')).toBeFocused();
  await page.getByRole('button', { name: 'Remove course 1' }).click();
  await expect(page.locator('#row0-course')).toHaveValue('PHY 101');
});

test('contract and CV print only what was typed', async ({ page }) => {
  await open(page, '/freelance-contract-generator');
  await page.getByLabel('Client', { exact: true }).fill('<b>Acme</b>');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('#result')).toContainText('<b>Acme</b>');
  await expect(page.getByText('[freelancer name]')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await open(page, '/cv-builder');
  await page.getByLabel('Full name').fill('Tola Ade');
  await expect(page.locator('#result')).not.toContainText('Amaka');
});

test('everything saved can be deleted from the privacy page', async ({ page }) => {
  await open(page, '/rent-calculator');
  await page.getByLabel('Yearly rent (₦)').fill('1');
  await open(page, '/privacy');
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await page.getByRole('button', { name: 'Yes, delete it all' }).click();
  await expect(page.getByRole('status')).toContainText('Done');
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
});

test('rarely used boxes stay tucked away until needed', async ({ page }) => {
  await open(page, '/paye-calculator');
  const basic = page.getByLabel('Basic salary (% of gross)');
  await expect(basic).toBeHidden();
  await page.getByText('More options').click();
  await basic.fill('90');
  await expect(page.getByText('Basic is part of basic, housing and transport')).toBeVisible();
  await basic.fill('50');
  await expect(basic).toBeVisible();
  await page.reload();
  await expect(basic).toHaveValue('50');
  await expect(basic).toBeVisible();
});
