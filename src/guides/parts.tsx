import Link from 'next/link';
import type { ReactNode } from 'react';
import { contents } from '@/tools';
import type { Content } from '@/tools/types';

export interface Guide {
  slug: string;
  title: string;
  /** One line for lists and link previews. */
  short: string;
  /** For search engines. At most 160 characters. */
  description: string;
  /** yyyy-mm-dd. Change `updated` when the advice changes, not for typing mistakes. */
  published: string;
  updated?: string;
  /** Tools this guide leads to. Their pages link back to it. */
  tools: Content['id'][];
  Body: () => ReactNode;
}

/** A link to a tool inside a sentence. */
export const Tool = ({ id, children }: { id: Content['id']; children: ReactNode }) => <Link href={`/${contents.find((c) => c.id === id)!.slug}`}>{children}</Link>;

export const Figures = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="my-6 max-w-[66ch] overflow-x-auto">
    <table className="w-full border-collapse text-[15px] tabular-nums">
      <thead><tr>{head.map((h) => <th key={h} scope="col" className="border-b border-edge py-2 pr-3 text-right font-semibold first:text-left last:pr-0">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k} className="border-b border-line py-2 pr-3 text-right first:text-left last:pr-0">{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);
