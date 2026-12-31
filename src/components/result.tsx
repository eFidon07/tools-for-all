import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export const Big = ({ label, value, note }: { label: string; value: string; note?: string }) => (
  <p className="mb-5">
    <span className="block text-[15px] text-soft">{label}</span>
    <strong data-testid="answer" className="block my-1 text-[clamp(32px,4.4vw,44px)] leading-[1.15] font-bold tracking-[-.025em] tabular-nums wrap-anywhere">{value}</strong>
    {note && <span className="block text-[15px] text-soft">{note}</span>}
  </p>
);

export type Pair = [label: ReactNode, value: ReactNode] | false | 0 | null | undefined | '';

export const List = ({ items }: { items: Pair[] }) => (
  <dl className="mb-4">
    {items.map((x, i) => x && (
      <div key={i} className="flex justify-between gap-4 border-t border-current/12 py-2.5 text-[15px]">
        <dt>{x[0]}</dt>
        <dd className="text-right font-semibold tabular-nums">{x[1]}</dd>
      </div>
    ))}
  </dl>
);

export const Bars = ({ items }: { items: [label: string, size: number, value: string][] }) => {
  const max = Math.max(...items.map((x) => x[1]), 1e-9);
  return (
    <ul className="mb-4">
      {items.map(([label, size, value]) => (
        <li key={label} className="py-1.5 text-[15px]">
          <span className="flex justify-between gap-3"><span>{label}</span><span className="tabular-nums">{value}</span></span>
          {size > 0 && <span aria-hidden className="block mt-1 h-1.5 min-w-1.5 rounded-full bg-accent" style={{ width: `${(size / max) * 100}%` }} />}
        </li>
      ))}
    </ul>
  );
};

export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <table className="my-2 w-full border-collapse text-sm tabular-nums">
    <thead>
      <tr>{head.map((h) => <th key={h} scope="col" className="border-b border-current/12 px-1 py-2 text-right first:text-left">{h}</th>)}</tr>
    </thead>
    <tbody>
      {rows.map((r, i) => (
        <tr key={i} className="break-inside-avoid">{r.map((c, j) => <td key={j} className="border-b border-current/12 px-1 py-2 text-right first:text-left">{c}</td>)}</tr>
      ))}
    </tbody>
  </table>
);

/** A gap in a document, shown on screen until it is filled in. Never printed. */
export const Gap = ({ children }: { children: ReactNode }) => <span className="text-[#5f6b65] italic print:hidden">[{children}]</span>;

export const Multiline = ({ text, gap }: { text: string; gap: string }) => (text.trim() ? <span className="whitespace-pre-line">{text.trim()}</span> : <Gap>{gap}</Gap>);

/** A long table, closed until asked for. */
export const Details = ({ title, head, rows }: { title: string; head: string[]; rows: ReactNode[][] }) => (
  <details>
    <summary className="flex min-h-11 cursor-pointer items-center gap-1 text-[15px] font-semibold text-accent">
      {title}<ChevronDown aria-hidden size={18} className="transition-transform in-open:rotate-180" />
    </summary>
    <div className="max-h-95 overflow-auto print:max-h-none"><Table head={head} rows={rows} /></div>
  </details>
);
export const Note = ({ children }: { children: ReactNode }) => <p className="mb-4 text-[15px] text-soft">{children}</p>;
