import Link from 'next/link';
import { HomePaye } from '@/components/HomePaye';
import { ToolLinks } from '@/components/ToolLinks';
import { h2, lead } from '@/components/PageHeader';
import { primary } from '@/components/ui';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';
import { contents, groups } from '@/tools';

export const metadata = pageMetadata({
  title: `${site.name}: Free Calculators for Nigeria (PAYE, Rent, CGPA, Invoice)`,
  description: 'Free calculators and generators for Nigerian salaries, rent, loans and import duty, freelance work, school results and CVs. No sign-up.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <section className="band grid items-center gap-x-16 gap-y-10 py-12 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-[clamp(36px,5vw,54px)] font-bold tracking-[-.035em]">What will you really take home?</h1>
          <p className={`${lead} mb-7`}>Type your salary and rent to see your pay after tax and pension under the new tax law.</p>
          <Link href="/paye-calculator" className={primary}>Open the full calculator</Link>
        </div>
        <HomePaye />
      </section>
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="band grid scroll-mt-4 gap-x-14 gap-y-6 border-t border-line py-12 md:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] md:py-16">
          <div><h2 className={h2}>{g.name}</h2><p className="mt-2 max-w-[34ch] text-soft">{g.text}</p></div>
          <ToolLinks tools={contents.filter((c) => c.group === g.id)} />
        </section>
      ))}
    </>
  );
}
