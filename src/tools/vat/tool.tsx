import { Big, List } from '@/components/result';
import { salesTax } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { money } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n, s }: Parsed) => salesTax({ amount: n.amount, rate: n.rate, mode: s.mode });

export const tool: CalculatorDef = {
  id: 'vat',
  kind: 'calculator',
  fields: [
    { id: 'mode', label: 'I want to', kind: 'select', initial: 'add', options: { add: 'Add tax to a price', remove: 'Take tax out of a price' }, wide: true },
    { id: 'amount', label: 'Price before tax ({cur})', kind: 'money', initial: '100', adapt: (v) => (v.mode === 'remove' ? { label: 'Price with tax ({cur})' } : {}) },
    { id: 'rate', label: 'Tax rate (%)', kind: 'percent', initial: '20', hint: 'VAT, GST or sales tax where you are.' },
  ],
  headline: (p) => (p.s.mode === 'remove' ? `Price before tax ${money(p.cur, result(p).net)}.` : `Price with tax ${money(p.cur, result(p).gross)}.`),
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => money(p.cur, v);
    return (
      <>
        {p.s.mode === 'remove' ? <Big label="Price before tax" value={m(r.net)} /> : <Big label="Price with tax" value={m(r.gross)} />}
        <List items={[['Before tax', m(r.net)], ['Tax', m(r.tax)], ['With tax', m(r.gross)]]} />
      </>
    );
  },
};
