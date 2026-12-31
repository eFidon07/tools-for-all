import { Big, List } from '@/components/result';
import { margin } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { count, money, percent } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n, s }: Parsed) => margin({ mode: s.mode, cost: n.cost, price: n.price, target: n.target, fixed: n.fixed });

export const tool: CalculatorDef = {
  id: 'margin',
  kind: 'calculator',
  fields: [
    { id: 'mode', label: 'I want to find', kind: 'select', initial: 'price', options: { price: 'What price to charge', margin: 'My margin at a price' }, wide: true },
    { id: 'cost', label: 'Cost of one item ({cur})', kind: 'money', initial: '12' },
    { id: 'target', label: 'Margin you want (%)', kind: 'percent', initial: '40', max: 99, adapt: (v) => ({ hidden: v.mode !== 'price' }) },
    { id: 'price', label: 'Selling price ({cur})', kind: 'money', initial: '20', adapt: (v) => ({ hidden: v.mode === 'price' }) },
    { id: 'fixed', label: 'Fixed costs each month ({cur})', kind: 'money', initial: '1,500', hint: 'Rent, wages, software. Used for break-even.' },
  ],
  headline: (p) => (p.s.mode === 'price' ? `Charge ${money(p.cur, result(p).price)}.` : `Your margin is ${percent(result(p).margin)}.`),
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => money(p.cur, v);
    return (
      <>
        {p.s.mode === 'price' ? <Big label="Charge" value={m(r.price)} note="for each item, before sales tax" /> : <Big label="Your margin" value={percent(r.margin)} />}
        <List items={[
          ['Profit on each item', m(r.profit)],
          ['Margin (share of the price)', percent(r.margin)],
          ['Markup (share of the cost)', p.n.cost ? percent(r.markup) : 'No cost'],
          ['Items to sell a month to break even', r.breakEven === null ? 'Never at this price' : count(r.breakEven)],
        ]} />
      </>
    );
  },
};
