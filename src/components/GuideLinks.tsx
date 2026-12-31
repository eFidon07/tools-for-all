import Link from 'next/link';
import type { Guide } from '@/guides/parts';

export const GuideLinks = ({ guides }: { guides: Guide[] }) => (
  <ul className="-mx-3 grid gap-x-4 gap-y-1 sm:grid-cols-2">
    {guides.map((g) => (
      <li key={g.slug}>
        <Link href={`/guides/${g.slug}`} className="block h-full rounded-xl p-3 transition-colors hover:bg-tint">
          <b className="block font-semibold">{g.title}</b>
          <span className="text-[15px] leading-snug text-soft">{g.short}</span>
        </Link>
      </li>
    ))}
  </ul>
);
