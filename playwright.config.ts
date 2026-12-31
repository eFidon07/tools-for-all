import { defineConfig } from '@playwright/test';

// Builds the site with a stand-in address, so canonical links, the sitemap and link previews are tested too.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: { baseURL: 'http://localhost:4173' },
  webServer: {
    command: 'npm run build && npx serve out -L -l 4173',
    url: 'http://localhost:4173',
    env: { VERCEL_PROJECT_PRODUCTION_URL: 'example.com' },
    timeout: 120_000,
  },
});
