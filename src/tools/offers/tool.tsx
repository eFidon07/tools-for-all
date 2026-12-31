import { Bars, Big, List, Note, Table } from '@/components/result';
import { offer } from '@/lib/calc';
import type { Field, Parsed } from '@/lib/fields';
import { count, money, whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

const LINES: [id: string, label: string, kind: Field['kind'], a: string, b: string, extra?: Partial<Field>][] = [
  ['pay', 'yearly salary ({cur})', 'money', '48,000', '54,000'],
  ['bonus', 'yearly bonus ({cur})', 'money', '2,000', '0'],
  ['benefits', 'benefits, value a year ({cur})', 'money', '3,000', '1,000', { hint: 'Health cover, pension from the employer, meals.' }],
  ['travel', 'travel cost a month ({cur})', 'money', '40', '220'],
  ['hours', 'working hours a week', 'number', '38', '42', { min: 1, max: 100 }],
  ['travelHours', 'travel hours a week', 'number', '1', '7', { max: 60 }],
  ['daysOff', 'paid days off a year', 'number', '25', '20', { max: 200 }],
];
const side = (n: Parsed['n'], s: 'a' | 'b') => ({ pay: n[`pay_${s}`], bonus: n[`bonus_${s}`], benefits: n[`benefits_${s}`], hours: n[`hours_${s}`], daysOff: n[`daysOff_${s}`], travel: n[`travel_${s}`], travelHours: n[`travelHours_${s}`] });
export const result = ({ n }: Parsed) => ({ a: offer(side(n, 'a'), n.tax), b: offer(side(n, 'b'), n.tax) });
const verdict = (p: Parsed) => {
  const { a, b } = result(p);
  const gap = Math.abs(a.hourly - b.hourly);
  return { winner: gap < 0.005 ? 'Both are equal' : `Offer ${a.hourly > b.hourly ? 'A' : 'B'}`, gap };
};

export const tool: CalculatorDef = {
  id: 'offers',
  kind: 'calculator',
  fields: [
    { id: 'tax', label: 'Tax on your pay (%)', kind: 'percent', initial: '25', max: 90, wide: true, hint: 'A rough share is fine. The take-home pay calculator can work it out.' },
    ...LINES.flatMap(([id, label, kind, a, b, extra]) => [{ id: `${id}_a`, label: `A: ${label}`, kind, initial: a, ...extra }, { id: `${id}_b`, label: `B: ${label}`, kind, initial: b, ...extra }]),
  ],
  headline: (p) => `${verdict(p).winner}${verdict(p).gap >= 0.005 ? ' pays more for each hour of your time' : ''}.`,
  Result: ({ p }) => {
    const { a, b } = result(p);
    const v = verdict(p);
    const m = (x: number) => whole(p.cur, x);
    return (
      <>
        <Big label="Better pay for your time" value={v.winner} note={v.gap >= 0.005 ? `by ${money(p.cur, v.gap)} an hour` : undefined} />
        <Bars items={[['Offer A, each hour', Math.max(0, a.hourly), money(p.cur, a.hourly)], ['Offer B, each hour', Math.max(0, b.hourly), money(p.cur, b.hourly)]]} />
        <Table head={['In a year', 'A', 'B']} rows={[
          ['Pay after tax', m(a.cash), m(b.cash)],
          ['With benefits, less travel', m(a.value), m(b.value)],
          ['Hours working and travelling', count(a.hours), count(b.hours)],
        ]} />
        <List items={[['Difference over a year', m(Math.abs(a.value - b.value))]]} />
        <Note>Money is one part of it. Think about the work, the people, how secure the job is and where it leads.</Note>
      </>
    );
  },
};
