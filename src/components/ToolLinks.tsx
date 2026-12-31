import Link from 'next/link';
import type { Content } from '@/tools/types';

export const ToolLinks = ({ tools }: { tools: Content[] }) => (
  <ul>
    {tools.map((t) => (
      <li key={t.id} className="border-t-2 border-current">
        <Link href={`/${t.slug}`} className="group block py-3.5">
          <b className="block text-[21px] leading-tight group-hover:underline">{t.name}</b>
          {t.short}
        </Link>
      </li>
    ))}
  </ul>
);
