import { Big, Details, List } from '@/components/result';
import { loan } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { percent, whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const loanInput = ({ n, s }: Parsed) => ({ amount: n.amount, rate: n.rate, per: s.per, months: n.months, method: s.method, fee: n.fee });

export const yearly = (v: number | null) => (v === null ? 'Not available' : v > 100_000 ? 'Over 100,000%' : percent(v));

export const tool: CalculatorDef = {
  id: 'loan',
  kind: 'calculator',
  fields: [
    { id: 'amount', label: 'Loan amount ({cur})', kind: 'money', initial: '10,000' },
    { id: 'rate', label: 'Interest rate (%)', kind: 'percent', initial: '12', max: 1000 },
    { id: 'per', label: 'Rate is per', kind: 'select', initial: 'year', options: { month: 'Month', year: 'Year' } },
    { id: 'months', label: 'Repayment months', kind: 'number', initial: '12', min: 1, max: 480, whole: true },
    { id: 'method', label: 'Interest type', kind: 'select', initial: 'reducing', options: { reducing: 'Reducing balance', flat: 'Flat rate' }, hint: 'Ask the lender. Flat costs more at the same rate.' },
    { id: 'fee', label: 'Upfront fees (% of loan)', kind: 'percent', initial: '1', max: 90 },
  ],
  headline: (p) => `Monthly repayment ${whole(p.cur, loan(loanInput(p)).pay)}.`,
  Result: ({ p }) => {
    const r = loan(loanInput(p));
    const m = (v: number) => whole(p.cur, v);
    return (
      <>
        <Big label="Monthly repayment" value={m(r.pay)} note={`${m(r.total)} repaid in total`} />
        <List items={[
          ['Interest', m(r.interest)],
          ['Upfront fees', m(r.fees)],
          ['Full cost of borrowing', m(r.interest + r.fees)],
          ['True yearly cost, fees included', yearly(r.yearlyCost)],
          ['Same rate, reducing balance', m(r.reducing) + ' a month'],
          ['Same rate, flat', m(r.flat) + ' a month'],
        ]} />
        <Details title="Month by month" head={['Month', 'Interest', 'Principal', 'Still owed']} rows={r.schedule.map((x) => [x.month, m(x.interest), m(x.principal), m(x.balance)])} />
      </>
    );
  },
};
