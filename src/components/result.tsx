import type { ReactNode } from 'react';

export const Big = ({ label, value, note }: { label: string; value: string; note?: string }) => (
  <p className="mb-4">
    <span className="block">{label}</span>
    <strong data-testid="answer" className="block text-[clamp(33px,5vw,50px)] leading-[1.1] font-extrabold tabular-nums wrap-anywhere">{value}</strong>
    {note && <span className="block">{note}</span>}
  </p>
);

export type Pair = [label: ReactNode, value: ReactNode] | false | 0 | null | undefined | '';

export const List = ({ items }: { items: Pair[] }) => (
  <dl className="mb-4">
    {items.map((x, i) => x && (
      <div key={i} className="flex justify-between gap-4 border-t border-current/30 py-2">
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
          {size > 0 && <span aria-hidden className="block h-2 min-w-0.5 bg-royal" style={{ width: `${(size / max) * 100}%` }} />}
        </li>
      ))}
    </ul>
  );
};

export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <table className="my-2 w-full border-collapse text-sm tabular-nums">
    <thead>
      <tr>{head.map((h) => <th key={h} scope="col" className="border-b border-current/25 px-1 py-2 text-right first:text-left">{h}</th>)}</tr>
    </thead>
    <tbody>
      {rows.map((r, i) => (
        <tr key={i} className="break-inside-avoid">{r.map((c, j) => <td key={j} className="border-b border-current/25 px-1 py-2 text-right first:text-left">{c}</td>)}</tr>
      ))}
    </tbody>
  </table>
);

/** A gap in a document, shown on screen until it is filled in. Never printed. */
export const Gap = ({ children }: { children: ReactNode }) => <span className="text-[#6b6654] italic print:hidden">[{children}]</span>;

export const Multiline = ({ text, gap }: { text: string; gap: string }) => (text.trim() ? <span className="whitespace-pre-line">{text.trim()}</span> : <Gap>{gap}</Gap>);
