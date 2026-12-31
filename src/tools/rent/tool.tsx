import { Bars, Big, List } from '@/components/result';
import { rent } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { naira } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const rentInput = ({ n }: Parsed) => ({ rent: n.rent, years: n.years, agency: n.agency, legal: n.legal, caution: n.caution, service: n.service, saved: n.saved, months: n.months });

export const tool: CalculatorDef = {
  id: 'rent',
  kind: 'calculator',
  fields: [
    { id: 'rent', label: 'Yearly rent (₦)', kind: 'money', initial: '1,500,000' },
    { id: 'years', label: 'Years paid upfront', kind: 'number', initial: '1', min: 0.25, max: 10 },
    { id: 'agency', label: 'Agency fee (% of rent)', kind: 'percent', initial: '10' },
    { id: 'legal', label: 'Legal or agreement fee (% of rent)', kind: 'percent', initial: '10' },
    { id: 'caution', label: 'Caution deposit (₦)', kind: 'money', initial: '200,000' },
    { id: 'service', label: 'Service charge per year (₦)', kind: 'money', initial: '150,000' },
    { id: 'saved', label: 'Already saved (₦)', kind: 'money', initial: '300,000' },
    { id: 'months', label: 'Months until you move', kind: 'number', initial: '8', min: 1, max: 120, whole: true },
  ],
  headline: (p) => `Total to move in ${naira(rent(rentInput(p)).total)}.`,
  Result: ({ p }) => {
    const r = rent(rentInput(p));
    return (
      <>
        <Big label="Total to move in" value={naira(r.total)} note={r.need ? `Save ${naira(r.monthly)} a month to get there` : 'You have enough saved'} />
        <Bars items={[
          ['Rent', r.base, naira(r.base)],
          ['Agency', r.agency, naira(r.agency)],
          ['Legal', r.legal, naira(r.legal)],
          ['Caution deposit', p.n.caution, naira(p.n.caution)],
          ['Service charge', p.n.service, naira(p.n.service)],
        ]} />
        <List items={[['Still to save', naira(r.need)], ['Cost to renew each year', naira(r.renewal)]]} />
      </>
    );
  },
};
