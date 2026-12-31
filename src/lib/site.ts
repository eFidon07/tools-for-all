import cfg from '../../site.config.json';

// The configured domain wins. Otherwise use the production address that Vercel or Netlify provides at build time.
const hosted = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.NETLIFY && process.env.URL
    ? process.env.URL
    : '';

export const site = {
  name: cfg.name as string,
  email: cfg.email as string,
  adsenseClient: cfg.adsenseClient as string,
  /** No trailing slash. Empty when the address is not known yet. */
  url: (cfg.domain || hosted).replace(/\/$/, ''),
};
