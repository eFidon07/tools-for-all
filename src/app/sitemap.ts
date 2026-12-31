import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { guides } from '@/guides';
import { contents } from '@/tools';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return ['', ...contents.map((c) => `/${c.slug}`), '/guides', ...guides.map((g) => `/guides/${g.slug}`), '/about', '/your-data', '/contact', '/privacy', '/terms'].map((path) => ({ url: site.url + (path || '/') }));
}
