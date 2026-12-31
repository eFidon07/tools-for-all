import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ToolLinks } from '@/components/ToolLinks';
import { ToolRunner } from '@/components/ToolRunner';
import { h1, h2, lead, PageHeader } from '@/components/PageHeader';
import { longDate } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';
import { contents, findTool, groups } from '@/tools';

export const dynamicParams = false;
export const generateStaticParams = () => contents.map((c) => ({ slug: c.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const c = findTool((await params).slug);
  return c ? pageMetadata({ title: c.title, description: c.description, path: `/${c.slug}`, image: c.slug }) : {};
}

const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

export default async function ToolPage({ params }: Props) {
  const c = findTool((await params).slug);
  if (!c) notFound();
  const group = groups.find((g) => g.id === c.group)!;
  const more = contents.filter((x) => x.group === c.group && x !== c);
  const isDocument = ['invoice', 'contract', 'cv'].includes(c.id);
  const ld = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: c.name, description: c.description,
    ...(site.url && { url: `${site.url}/${c.slug}` }),
    applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'NGN' },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <PageHeader className={isDocument ? 'print:hidden' : 'print:px-0 print:pt-0 print:pb-4'}>
        <p className="mb-3 text-sm print:hidden"><Link href={`/#${group.id}`} className="font-medium text-accent hover:underline">{group.name}</Link></p>
        <h1 className={h1}>{c.name}</h1>
        <p className={`${lead} print:hidden`}>{c.short}</p>
      </PageHeader>
      <section aria-label={c.name} className="band grid grid-cols-1 items-start gap-x-14 gap-y-8 pt-8 pb-16 md:grid-cols-2 md:pb-20 print:block print:p-0">
        <ToolRunner id={c.id} />
      </section>
      <section className="band grid gap-x-14 gap-y-10 border-t border-line py-14 md:grid-cols-2 md:py-20 print:hidden [&_h2]:mb-5 [&_h3]:mt-6 [&_h3]:mb-1.5 [&_h3]:font-semibold [&_p]:mb-4 [&_p]:text-soft">
        <div>
          <h2 className={h2}>How it works</h2>
          {c.how.map((x) => <p key={x}>{x}</p>)}
          {c.example && <><h3>Worked example</h3><p>{c.example}</p></>}
          {c.rates && (
            <div data-testid="rates" className="mt-8 rounded-xl bg-tint px-5 pt-4 pb-5 text-sm">
              <p><b>Rates last checked: {longDate(c.rates.checked)}.</b> {c.rates.note}</p>
              <ul className="list-disc pl-5">
                {c.rates.sources.map((s) => <li key={s.url}><a href={s.url} className="text-accent underline">{s.label}</a></li>)}
              </ul>
            </div>
          )}
        </div>
        <div>
          <h2 className={h2}>Common questions</h2>
          {c.faq.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </div>
      </section>
      <section className="band border-t border-line py-14 md:py-16 print:hidden [&_h2]:mb-5">
        <h2 className={h2}>You may also need</h2>
        <ToolLinks tools={more} />
      </section>
    </>
  );
}
