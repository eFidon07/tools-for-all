import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ToolLinks } from '@/components/ToolLinks';
import { ToolRunner } from '@/components/ToolRunner';
import { h1, h2, Yellow } from '@/components/Yellow';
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
      <Yellow className={isDocument ? 'print:hidden' : 'print:border-0 print:bg-transparent print:px-0 print:py-4'}>
        <p className="mb-3 text-[15px] print:hidden"><Link href={`/#${group.id}`} className="underline">{group.name}</Link></p>
        <h1 className={h1}>{c.name}</h1>
        <p className="text-[19px] print:hidden">{c.short}</p>
      </Yellow>
      <section aria-label={c.name} className="band grid grid-cols-1 items-start gap-x-11 gap-y-7 py-[clamp(34px,5vw,68px)] md:grid-cols-2 print:block print:p-0">
        <ToolRunner id={c.id} />
      </section>
      <section className="band grid gap-x-14 gap-y-7 border-t border-line py-[clamp(34px,5vw,68px)] md:grid-cols-2 print:hidden [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_p]:mb-4">
        <div>
          <h2 className={h2}>How it works</h2>
          {c.how.map((x) => <p key={x}>{x}</p>)}
          {c.example && <><h3>Worked example</h3><p>{c.example}</p></>}
          {c.rates && (
            <div data-testid="rates" className="mt-6 border-l-4 border-taxi pl-4 text-[15px]">
              <p><b>Rates last checked: {longDate(c.rates.checked)}.</b> {c.rates.note}</p>
              <ul className="list-disc pl-5">
                {c.rates.sources.map((s) => <li key={s.url}><a href={s.url} className="text-link underline">{s.label}</a></li>)}
              </ul>
            </div>
          )}
        </div>
        <div>
          <h2 className={h2}>Common questions</h2>
          {c.faq.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </div>
      </section>
      <section className="band on-blue grid gap-x-14 gap-y-4 bg-royal py-[clamp(34px,5vw,68px)] text-white md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] print:hidden">
        <h2 className={h2}>Next, try these</h2>
        <ToolLinks tools={more} />
      </section>
    </>
  );
}
