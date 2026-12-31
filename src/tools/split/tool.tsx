import { Big, List } from '@/components/result';
import { splitBill } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { decimals, money } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = (p: Parsed) => splitBill({ bill: p.n.bill, tip: p.n.tip, people: p.n.people, decimals: p.s.round === 'whole' ? 0 : decimals(p.cur) });

export const tool: CalculatorDef = {
  id: 'split',
  kind: 'calculator',
  fields: [
    { id: 'bill', label: 'Bill ({cur})', kind: 'money', initial: '84' },
    { id: 'tip', label: 'Tip (%)', kind: 'percent', initial: '10' },
    { id: 'people', label: 'People', kind: 'number', initial: '4', min: 1, max: 1000, whole: true },
    { id: 'round', label: 'Round each share up to', kind: 'select', initial: 'exact', options: { exact: 'The smallest coin', whole: 'A whole amount' } },
  ],
  headline: (p) => `Each person pays ${money(p.cur, result(p).each)}.`,
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => money(p.cur, v);
    return (
      <>
        <Big label="Each person pays" value={m(r.each)} />
        <List items={[['Bill', m(p.n.bill)], ['Tip', m(r.tip)], ['Total', m(r.total)], r.extra >= 0.001 && ['Left over from rounding', m(r.extra)]]} />
      </>
    );
  },
};
