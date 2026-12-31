import { Bars } from '@/components/result';
import type { Band } from '@/lib/calc';
import { rowKey, type Errors, type Parsed } from '@/lib/fields';
import { percent, whole } from '@/lib/format';
import type { RowsDef } from '@/lib/tool';

/** Tax bands typed in by the visitor, shared by the take-home pay and freelance tax tools. */
export const bandRows: RowsDef = {
  label: 'Income tax bands for a year', add: 'Add band', noun: 'band',
  hint: 'These are examples. Copy the bands from your tax office, lowest first. Leave the last “up to” blank for income with no limit.',
  columns: 'grid-cols-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]',
  fields: [
    { id: 'upTo', label: 'Taxable income up to ({cur})', kind: 'money', example: 'No limit' },
    { id: 'rate', label: 'Rate (%)', kind: 'percent' },
  ],
  example: [{ upTo: '10,000', rate: '0' }, { upTo: '45,000', rate: '20' }, { upTo: '', rate: '40' }],
};
export const bandsOf = (p: Parsed): Band[] => p.rows.map((r) => ({ upTo: r.n.upTo, rate: r.n.rate }));

export function bandErrors(p: Parsed): Errors {
  let last = 0;
  for (const [i, r] of p.rows.entries()) {
    const end = i === p.rows.length - 1;
    if (end && r.n.upTo) return { [rowKey(i, 'upTo')]: 'Leave this blank on the last band, or income above it goes untaxed.' };
    if (!end && r.n.upTo <= last) return { [rowKey(i, 'upTo')]: last ? 'This must be more than the band before it.' : 'Enter where this band ends.' };
    last = r.n.upTo;
  }
  return {};
}
export const BandBars = ({ cur, parts }: { cur: string; parts: { from: number; upTo: number; rate: number; part: number; tax: number }[] }) => (
  <Bars items={parts.filter((b) => b.part > 0).map((b) => [`${b.upTo ? `${whole(cur, b.from)} to ${whole(cur, b.upTo)}` : `Above ${whole(cur, b.from)}`} at ${percent(b.rate, b.rate % 1 ? 1 : 0)}`, b.tax, whole(cur, b.tax)])} />
);
