import type { Metadata } from 'next';
import { site } from './site';

/** Data for search engines, safe to place inside a script tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Title, description, canonical address and link preview for one page. path starts with /. */
export function pageMetadata(o: { title: string; description: string; path: string; image?: string }): Metadata {
  const image = site.url ? [{ url: `/og/${o.image ?? 'home'}.png`, width: 1200, height: 630, alt: o.title }] : undefined;
  const title = o.path === '/' ? o.title : `${o.title} | ${site.name}`;
  return {
    title,
    description: o.description,
    alternates: site.url ? { canonical: o.path } : undefined,
    openGraph: { title: o.title, description: o.description, siteName: site.name, type: 'website', url: site.url ? o.path : undefined, images: image },
    twitter: { card: 'summary_large_image', title: o.title, description: o.description, images: image },
  };
}
