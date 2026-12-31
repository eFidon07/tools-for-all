import { Big, List } from '@/components/result';
import { rate } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { money } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const rateInput = ({ n }: Parsed) => ({ income: n.income, costs: n.costs, tax: n.tax, hours: n.hours, days: n.days, billable: n.billable, off: n.off });

export const tool: CalculatorDef = {
  id: 'rate',
  kind: 'calculator',
  fields: [
    { id: 'cur', label: 'Currency', kind: 'select', initial: '$', options: { '$': 'US dollar', '£': 'Pound', '€': 'Euro', '₦': 'Naira' } },
    { id: 'income', label: 'Take-home pay you want per year', kind: 'money', initial: '30,000' },
    { id: 'costs', label: 'Business costs per year', kind: 'money', initial: '3,000', hint: 'Laptop, internet, power, software, platform fees.' },
    { id: 'tax', label: 'Tax to set aside (%)', kind: 'percent', initial: '18', max: 90, hint: 'Charged on your profit, after business costs.' },
    { id: 'hours', label: 'Working hours per week', kind: 'number', initial: '40', min: 1, max: 168 },
    { id: 'days', label: 'Working days per week', kind: 'number', initial: '5', min: 1, max: 7 },
    { id: 'billable', label: 'Hours clients pay for (%)', kind: 'percent', initial: '60', min: 1, hint: 'The rest goes on pitching, admin and learning.' },
    { id: 'off', label: 'Weeks off per year', kind: 'number', initial: '5', max: 51 },
  ],
  check: (p): Record<string, string> => (p.n.hours / p.n.days > 24 ? { hours: 'That is more than 24 hours a day.' } : {}),
  headline: (p) => `Charge at least ${money(p.s.cur, rate(rateInput(p)).hourly)} an hour.`,
  Result: ({ p }) => {
    const r = rate(rateInput(p));
    const c = p.s.cur;
    return (
      <>
        <Big label="Charge at least" value={`${money(c, r.hourly)} an hour`} note={`${money(c, r.daily)} for a full day of client work`} />
        <List items={[
          ['Bill each year', money(c, r.need)],
          ['Bill each month', money(c, r.monthly)],
          ['Tax to set aside each year', money(c, r.tax)],
          ['Working weeks', r.weeks],
          ['Billable hours a year', Math.round(r.hours).toLocaleString('en-US')],
        ]} />
      </>
    );
  },
};
