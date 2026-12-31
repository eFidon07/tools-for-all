import { Bars, Big, List } from '@/components/result';
import { rent } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

const PER_YEAR: Record<string, number> = { week: 52, month: 12, year: 1 };
export const result = ({ n, s }: Parsed) => rent({ rent: n.rent, upfront: n.upfront, perYear: PER_YEAR[s.period], agency: n.agency, legal: n.legal, deposit: n.deposit, moving: n.moving, service: n.service, saved: n.saved, months: n.months });
const unit = (v: Record<string, unknown>) => String(v.period);

export const tool: CalculatorDef = {
  id: 'rent',
  kind: 'calculator',
  fields: [
    { id: 'period', label: 'Rent is quoted per', kind: 'select', initial: 'month', options: { week: 'Week', month: 'Month', year: 'Year' } },
    { id: 'rent', label: 'Rent ({cur})', kind: 'money', initial: '1,200', adapt: (v) => ({ label: `Rent per ${unit(v)} ({cur})` }) },
    { id: 'upfront', label: 'Rent paid upfront', kind: 'number', initial: '1', min: 0, max: 120, adapt: (v) => ({ label: `Rent paid upfront (${unit(v)}s)` }) },
    { id: 'deposit', label: 'Deposit ({cur})', kind: 'money', initial: '1,200' },
    { id: 'agency', label: 'Agency fee (% of a year’s rent)', kind: 'percent', initial: '0' },
    { id: 'moving', label: 'Moving and other costs ({cur})', kind: 'money', initial: '400' },
    { id: 'saved', label: 'Already saved ({cur})', kind: 'money', initial: '800' },
    { id: 'months', label: 'Months until you move', kind: 'number', initial: '4', min: 1, max: 120, whole: true },
    { id: 'legal', label: 'Legal or agreement fee (% of a year’s rent)', kind: 'percent', initial: '0', more: true },
    { id: 'service', label: 'Service charge for a year ({cur})', kind: 'money', initial: '0', more: true, hint: 'Counted in full when you move in.' },
  ],
  headline: (p) => `Total to move in ${whole(p.cur, result(p).total)}.`,
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => whole(p.cur, v);
    const bars: [string, number][] = [['Rent upfront', r.base], ['Deposit', p.n.deposit], ['Agency', r.agency], ['Legal', r.legal], ['Service charge', p.n.service], ['Moving and other', p.n.moving]];
    return (
      <>
        <Big label="Total to move in" value={m(r.total)} note={r.need ? `Save ${m(r.monthly)} a month to get there` : 'You have enough saved'} />
        <Bars items={bars.filter(([, v]) => v > 0).map(([name, v]) => [name, v, m(v)])} />
        <List items={[['Still to save', m(r.need)], ['Rent and service for a year', m(r.year)]]} />
      </>
    );
  },
};
