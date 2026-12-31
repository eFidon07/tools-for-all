// Runs before every build: writes ads.txt when an AdSense ID is set, and warns about missing site details.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const cfg = JSON.parse(readFileSync(new URL('site.config.json', root), 'utf8'));
const ads = new URL('public/ads.txt', root);

if (cfg.adsenseClient && !/^ca-pub-\d+$/.test(cfg.adsenseClient)) {
  console.error('site.config.json: adsenseClient must look like ca-pub-1234567890');
  process.exit(1);
}
if (cfg.domain && !/^https:\/\/[^/]+\/?$/.test(cfg.domain)) {
  console.error('site.config.json: domain must look like https://example.com');
  process.exit(1);
}

if (cfg.adsenseClient) writeFileSync(ads, `google.com, ${cfg.adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);
else rmSync(ads, { force: true });

if (!cfg.domain) console.warn('WARNING: no domain in site.config.json. The sitemap will be empty unless the host provides an address.');
if (!cfg.email) console.warn('WARNING: no email in site.config.json. The contact page has no way to reach you.');
