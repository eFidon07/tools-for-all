import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { guides } from '@/guides';
import { contents } from '@/tools';

const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

it('guides have their own address, title and description', () => {
  const taken = contents.map((c) => c.slug);
  for (const key of ['slug', 'title', 'description'] as const) expect(new Set(guides.map((g) => g[key])).size).toBe(guides.length);
  for (const g of guides) {
    expect(taken).not.toContain(g.slug);
    expect(g.description.length, g.slug).toBeLessThanOrEqual(160);
  }
});

it('every guide is a full read, with sound figures and links to its tools', () => {
  for (const g of guides) {
    const html = renderToStaticMarkup(createElement(g.Body));
    const words = text(html).split(' ').length;
    expect(words, g.slug).toBeGreaterThan(600);
    expect(html, g.slug).not.toMatch(/NaN|Infinity|undefined|\bnull\b/);
    expect(html, g.slug).not.toMatch(/nigeria|naira/i);
    for (const id of g.tools) expect(html, `${g.slug} ${id}`).toContain(`href="/${contents.find((c) => c.id === id)!.slug}"`);
  }
});
