import Link from 'next/link';
import { GuideLinks } from '@/components/GuideLinks';
import { h2, lead } from '@/components/PageHeader';
import { ToolLink, ToolLinks } from '@/components/ToolLinks';
import { ToolSearch } from '@/components/ToolSearch';
import { guides } from '@/guides';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';
import { contents, groups } from '@/tools';

export const metadata = pageMetadata({
  title: `${site.name}: Free Calculators and Document Makers`,
  description: 'Free tools for take-home pay, loans, savings, invoices, contracts, grades and CVs, in your own currency. No sign-up, and they work offline.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <section className="band pt-12 pb-8 md:pt-20">
        <h1 className="text-[clamp(36px,5.4vw,58px)] font-bold tracking-[-.03em]">Do the sums.<br /> Sort the paperwork.</h1>
        <p className={lead}>{contents.length} free tools for money, work and study, in your own currency. No sign-up, and what you type stays on your device.</p>
      </section>
      <ToolSearch entries={contents.map((c) => ({ id: c.id, words: `${c.name} ${c.short} ${c.words ?? ''}`.toLowerCase(), link: <ToolLink tool={c} /> }))}>
        {groups.map((g) => (
          <section key={g.id} id={g.id} className="band grid scroll-mt-4 gap-x-14 gap-y-6 border-t border-line py-12 md:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] md:py-16">
            <div><h2 className={h2}>{g.name}</h2><p className="mt-2 max-w-[34ch] text-soft">{g.text}</p></div>
            <ToolLinks tools={contents.filter((c) => c.group === g.id)} />
          </section>
        ))}
        <section className="band grid gap-x-14 gap-y-6 border-t border-line py-12 md:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] md:py-16">
          <div>
            <h2 className={h2}>Guides</h2>
            <p className="mt-2 max-w-[34ch] text-soft">The thinking behind the sums, in plain words.</p>
            <Link href="/guides" className="mt-3 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">All {guides.length} guides</Link>
          </div>
          <GuideLinks guides={guides.slice(0, 6)} />
        </section>
      </ToolSearch>
    </>
  );
}
