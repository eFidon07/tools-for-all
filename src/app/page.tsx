import Link from 'next/link';
import { HomePaye } from '@/components/HomePaye';
import { ToolLinks } from '@/components/ToolLinks';
import { h2, Yellow } from '@/components/Yellow';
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
      <Yellow className="grid items-center gap-x-14 gap-y-7 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="text-[19px]">
          <h1 className="mb-4 text-[clamp(34px,5.2vw,52px)] font-extrabold tracking-[-.015em]">What will you really take home?</h1>
          <p className="mb-4">Type your salary and rent to see your pay after tax and pension under the new tax law.</p>
          <Link href="/paye-calculator" className="font-semibold underline">Open the full calculator</Link>
        </div>
        <HomePaye />
      </Yellow>
      {groups.map((g) => (
        <section key={g.id} id={g.id} className={`band grid gap-x-14 gap-y-4 py-[clamp(34px,5vw,68px)] md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] ${g.id === 'work' ? 'on-blue bg-royal text-white' : ''}`}>
          <div><h2 className={h2}>{g.name}</h2><p>{g.text}</p></div>
          <ToolLinks tools={contents.filter((c) => c.group === g.id)} />
        </section>
      ))}
    </>
  );
}
