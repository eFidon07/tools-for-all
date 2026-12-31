import { expect, test } from '@playwright/test';
import { contents } from '../src/tools';
import cfg from '../site.config.json';

const base = (cfg.domain || 'https://example.com').replace(/\/$/, '');
const paths = ['/', ...contents.map((c) => `/${c.slug}`), '/about', '/your-data', '/contact', '/privacy', '/terms'];

for (const path of paths) {
  test(`${path} loads cleanly, fits a small phone and describes itself`, async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    const outside: string[] = [];
    page.on('request', (r) => !/^(http:\/\/localhost|data:|blob:)/.test(r.url()) && outside.push(r.url()));
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(`^${base}${path === '/' ? '/?' : path}$`));
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(image!.startsWith(`${base}/og/`)).toBe(true);
    const preview = await page.request.get(image!.replace(base, ''));
    expect(preview.headers()['content-type']).toBe('image/png');
    const html = await page.content();
    expect(html).not.toMatch(/claude:search|Before launch|bright yellow/);
    if (!cfg.adsenseClient) expect(outside).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test('sitemap lists every page without .html, and robots.txt points to it', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])).toEqual(paths.map((p) => base + p));
  expect(await (await request.get('/robots.txt')).text()).toContain(`${base}/sitemap.xml`);
});

test('unknown addresses get the 404 page', async ({ page }) => {
  const response = await page.goto('/nothing-here');
  expect(response!.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('We could not find that page');
});

test('tax and customs pages show when rates were checked', async ({ page }) => {
  for (const c of contents.filter((x) => x.rates)) {
    await page.goto(`/${c.slug}`);
    await expect(page.getByTestId('rates')).toContainText('Rates last checked');
  }
});
