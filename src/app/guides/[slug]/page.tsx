import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideLinks } from '@/components/GuideLinks';
import { h1, h2, lead, PageHeader } from '@/components/PageHeader';
import { ToolLinks } from '@/components/ToolLinks';
import { findGuide, guides } from '@/guides';
import { longDate } from '@/lib/format';
import { jsonLd, pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';
import { contents } from '@/tools';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const g = findGuide((await params).slug);
  return g ? pageMetadata({ title: g.title, description: g.description, path: `/guides/${g.slug}`, image: g.slug }) : {};
}

export default async function GuidePage({ params }: Props) {
  const g = findGuide((await params).slug);
  if (!g) notFound();
  const publisher = { '@type': 'Organization', name: site.name, ...(site.url && { url: site.url }) };
  const ld = {
    '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, datePublished: g.published, dateModified: g.updated ?? g.published,
    author: publisher, publisher, ...(site.url && { url: `${site.url}/guides/${g.slug}`, image: `${site.url}/og/${g.slug}.png` }),
  };
  const at = guides.indexOf(g);
  const next = [1, 2, 3, 4].map((k) => guides[(at + k) % guides.length]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <article>
        <PageHeader>
          <p className="mb-3 text-sm print:hidden"><Link href="/guides" className="font-medium text-accent hover:underline">Guides</Link></p>
          <h1 className={`${h1} max-w-[24ch]`}>{g.title}</h1>
          <p className={lead}>{g.short}</p>
          <p className="mt-3 text-sm text-soft">{g.updated ? 'Updated' : 'Published'} <time dateTime={g.updated ?? g.published}>{longDate(g.updated ?? g.published)}</time></p>
        </PageHeader>
        <div className="band pt-6 pb-16 text-[17px] leading-relaxed [&_a]:text-accent [&_a]:underline [&_blockquote]:mb-5 [&_blockquote]:max-w-[64ch] [&_blockquote]:rounded-xl [&_blockquote]:bg-tint [&_blockquote]:px-5 [&_blockquote]:py-4 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-[22px] [&_h2]:font-bold [&_li]:mb-2 [&_ol]:mb-5 [&_ol]:max-w-[64ch] [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_p]:max-w-[66ch] [&_ul]:mb-5 [&_ul]:max-w-[64ch] [&_ul]:list-disc [&_ul]:pl-6">
          <g.Body />
        </div>
      </article>
      <section className="band border-t border-line py-14 print:hidden [&_h2]:mb-5">
        <h2 className={h2}>Tools for this</h2>
        <ToolLinks tools={contents.filter((c) => g.tools.includes(c.id))} />
      </section>
      <section className="band border-t border-line py-14 print:hidden [&_h2]:mb-5">
        <h2 className={h2}>More guides</h2>
        <GuideLinks guides={next} />
      </section>
    </>
  );
}
