import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { contents } from '../src/tools';

// A fixed place, so the guessed currency is the same on every computer.
test.use({ timezoneId: 'America/New_York' });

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
  await open(page, '/gpa-calculator');
  await page.getByLabel('GPA before this term').fill('9');
  await expect(page.getByText('This cannot be more than 4 on this scale.')).toBeVisible();
  await expect(page.locator('#result')).not.toContainText('First class');
});

test('the loan schedule opens on the first click after an edit, and stays open', async ({ page }) => {
  await open(page, '/loan-calculator');
  await page.getByLabel('Loan amount ($)').fill('2000000');
  await page.getByText('Month by month').click();
  const table = page.locator('#result table');
  await expect(table).toBeVisible();
  await page.getByLabel('Interest rate (%)').fill('5');
  await expect(table).toBeVisible();
  await expect(page.locator('#result')).toContainText('True yearly cost, fees included');
});

test('figures are remembered, and reset can be undone', async ({ page }) => {
  await open(page, '/rent-calculator');
  await page.getByLabel('Rent per month ($)').fill('3,000');
  await page.reload();
  await expect(page.getByLabel('Rent per month ($)')).toHaveValue('3,000');
  await page.getByRole('button', { name: 'Reset to example' }).click();
  await expect(page.getByLabel('Rent per month ($)')).toHaveValue('1,200');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByLabel('Rent per month ($)')).toHaveValue('3,000');
});

test('screen readers hear only the main figure, after a pause', async ({ page }) => {
  await open(page, '/rent-calculator');
  const status = page.getByRole('status');
  await expect(status).toBeEmpty();
  await page.getByLabel('Rent per month ($)').fill('1000');
  await expect(status).toHaveText('Total to move in $2,600.');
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
  await page.getByLabel('Account number or IBAN').fill('0123456789');
  await page.getByLabel('Account name').fill('Bola');
  await expect(page.getByTestId('missing')).toHaveCount(0);
  await expect(answer(page)).toHaveText('$250.00');
  await expect(paper).toContainText('Account number or IBAN: 0123456789');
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
  await open(page, '/gpa-calculator');
  await page.getByRole('button', { name: 'Add course' }).click();
  await expect(page.getByTestId('row')).toHaveCount(6);
  await expect(page.locator('#row5-course')).toBeFocused();
  await page.getByRole('button', { name: 'Remove course 1' }).click();
  await expect(page.locator('#row0-course')).toHaveValue('Physics');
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
  await expect(page.locator('#result')).not.toContainText('Amara');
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

test('every calculator prints its answer without the form or menus', async ({ page }) => {
  for (const c of contents.filter((x) => !x.document)) {
    await page.goto(`/${c.slug}`);
    await page.emulateMedia({ media: 'print' });
    await expect(answer(page), c.id).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 }), c.id).toBeVisible();
    await expect(page.locator('form'), c.id).toBeHidden();
    await expect(page.locator('header'), c.id).toBeHidden();
    await page.emulateMedia({ media: 'screen' });
  }
});

test.describe('currency', () => {
  test('changes every sign and the samples, but never what someone typed', async ({ page }) => {
    await open(page, '/loan-calculator');
    await page.getByLabel('Currency').selectOption('KES');
    await expect(page.getByLabel(/Loan amount/)).toHaveValue('1,000,000');
    await expect(answer(page)).toContainText('KES');
    await page.getByLabel(/Loan amount/).fill('777');
    await page.getByLabel('Currency').selectOption('GBP');
    await expect(page.getByLabel('Loan amount (£)')).toHaveValue('777');
    await open(page, '/invoice-generator');
    await expect(page.getByLabel('Currency', { exact: true }).last()).toHaveValue('GBP');
    await expect(answer(page)).toContainText('£');
    await open(page, '/paye-calculator');
    await expect(answer(page)).toContainText('₦');
  });
  test.describe('abroad', () => {
    test.use({ timezoneId: 'Africa/Lagos' });
    test('starts from where the visitor is', async ({ page }) => {
      await open(page, '/vat-calculator');
      await expect(page.getByLabel('Price before tax (₦)')).toHaveValue('100,000');
      expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
    });
  });
});

test('take-home pay works forwards and backwards', async ({ page }) => {
  await open(page, '/take-home-pay-calculator');
  await expect(answer(page)).toHaveText('$3,042');
  await page.getByLabel('I want to know').selectOption('net');
  await page.getByLabel('Take-home pay you want ($)').fill('36500');
  await expect(answer(page)).toHaveText('$50,000');
});

test('a shared link shows the figures and leaves your own alone', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page, '/vat-calculator');
  await page.getByLabel(/Price before tax/).fill('250');
  await page.getByRole('button', { name: 'Copy link' }).click();
  await expect(page.getByRole('button', { name: 'Link copied' })).toBeVisible();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  await page.getByLabel(/Price before tax/).fill('10');
  await page.getByLabel('Currency').selectOption('EUR');
  await page.goto('/about');
  await open(page, link);
  await expect(page.getByLabel('Price before tax ($)')).toHaveValue('250');
  await page.getByLabel('Price before tax ($)').fill('300');
  await page.getByRole('button', { name: 'Use my own figures' }).click();
  await expect(page.getByLabel('Price before tax (€)')).toHaveValue('10');
});

test('a quote turns into an invoice, then a receipt', async ({ page }) => {
  await open(page, '/quote-generator');
  await page.getByLabel('From', { exact: true }).fill('Bola Designs');
  await page.getByLabel('Quote for').fill('Acme');
  await page.getByLabel('Description').fill('Logo');
  await page.getByLabel('Price', { exact: true }).fill('250');
  await page.getByRole('button', { name: 'Turn into an invoice' }).click();
  await expect(page).toHaveURL(/invoice-generator/);
  await expect(page.getByLabel('Bill to')).toHaveValue('Acme');
  await expect(answer(page)).toHaveText('$250.00');
  await page.getByRole('button', { name: 'Make a receipt' }).click();
  await expect(page).toHaveURL(/receipt-generator/);
  await expect(answer(page)).toContainText('$250.00');
  await expect(page.getByLabel('For', { exact: true })).toHaveValue('Invoice INV-001');
  await expect(page.getByLabel('Date paid')).not.toHaveValue('');
});

test('a logo is added, kept and removed', async ({ page }) => {
  await open(page, '/invoice-generator');
  await page.getByText('More options').click();
  await page.getByLabel('Your logo').setInputFiles({ name: 'x.png', mimeType: 'image/png', buffer: Buffer.from('nope') });
  await expect(page.getByText('could not be opened as a picture')).toBeVisible();
  const icon = await page.request.get('/icons/512.png');
  await page.getByLabel('Your logo').setInputFiles({ name: 'logo.png', mimeType: 'image/png', buffer: await icon.body() });
  const logo = page.locator('#result img');
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(400);
  await page.reload();
  await expect(logo).toBeVisible();
  await page.getByRole('button', { name: 'Remove logo' }).click();
  await expect(logo).toHaveCount(0);
});

test('saved work can be backed up, deleted and restored', async ({ page }) => {
  await open(page, '/loan-calculator');
  await page.getByLabel(/Loan amount/).fill('777');
  await open(page, '/your-data');
  const waiting = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download a backup' }).click();
  const file = readFileSync(await (await waiting).path());
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await page.getByRole('button', { name: 'Yes, delete it all' }).click();
  await expect(page.getByRole('status')).toContainText('Done');
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
  await page.getByLabel('Backup file').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: file });
  await page.getByRole('button', { name: 'Replace what is saved' }).click();
  await expect(page.getByRole('status')).toContainText('1 tool is back');
  await open(page, '/loan-calculator');
  await expect(page.getByLabel(/Loan amount/)).toHaveValue('777');
});

test('the homepage search finds tools by other names', async ({ page }) => {
  await open(page, '/');
  await page.getByLabel('Find a tool').fill('resume');
  await expect(page.getByTestId('found').getByRole('link')).toHaveCount(2);
  await page.getByLabel('Find a tool').fill('zzz');
  await expect(page.getByText('Nothing matches')).toBeVisible();
  await page.getByLabel('Find a tool').fill('susu');
  await page.getByRole('link', { name: 'Group savings planner' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Group savings planner');
});

test.describe('without a connection', () => {
  test.use({ serviceWorkers: 'allow' });
  test('tools never opened before still load and work', async ({ page, context }) => {
    await page.goto('/');
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await context.setOffline(true);
    await page.goto('/split-nothing').catch(() => {});
    await page.goto('/bill-split-calculator');
    await page.getByLabel('Bill ($)').fill('200');
    await expect(answer(page)).toHaveText('$55.00');
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('About');
  });
});
