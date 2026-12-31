import { Big, Details, List } from '@/components/result';
import { savings } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { duration, whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n }: Parsed) => savings({ start: n.start, monthly: n.monthly, rate: n.rate, years: n.years, goal: n.goal });

export const tool: CalculatorDef = {
  id: 'savings',
  kind: 'calculator',
  fields: [
    { id: 'start', label: 'Saved so far ({cur})', kind: 'money', initial: '1,000' },
    { id: 'monthly', label: 'Added each month ({cur})', kind: 'money', initial: '200' },
    { id: 'rate', label: 'Interest rate per year (%)', kind: 'percent', initial: '5' },
    { id: 'years', label: 'Years', kind: 'number', initial: '5', min: 0.25, max: 60 },
    { id: 'goal', label: 'Your goal ({cur})', kind: 'money', initial: '15,000', hint: 'Leave at 0 if you do not have one.', wide: true },
  ],
  headline: (p) => `You will have ${whole(p.cur, result(p).balance)}.`,
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => whole(p.cur, v);
    return (
      <>
        <Big label="You will have" value={m(r.balance)} note={`after ${duration(Math.round(p.n.years * 12))}`} />
        <List items={[
          ['Paid in by you', m(r.paidIn)],
          ['Interest earned', m(r.interest)],
          p.n.goal > 0 && ['Time to reach your goal', r.toGoal === null ? 'Over 100 years' : r.toGoal === 0 ? 'Already there' : duration(r.toGoal)],
          p.n.goal > 0 && ['Monthly amount to reach it on time', m(r.needed)],
        ]} />
        <Details title="Year by year" head={['Year', 'Paid in', 'Interest', 'Balance']} rows={r.years.map((y) => [y.year, m(y.paidIn), m(y.interest), m(y.balance)])} />
      </>
    );
  },
};
