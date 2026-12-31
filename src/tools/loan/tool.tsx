import { ChevronDown } from 'lucide-react';
import { Big, List, Table } from '@/components/result';
import { loan } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { naira, percent } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const loanInput = ({ n, s }: Parsed) => ({ amount: n.amount, rate: n.rate, per: s.per, months: n.months, method: s.method, fee: n.fee });

export const yearly = (v: number | null) => (v === null ? 'Not available' : v > 100_000 ? 'Over 100,000%' : percent(v));

export const tool: CalculatorDef = {
  id: 'loan',
  kind: 'calculator',
  fields: [
    { id: 'amount', label: 'Loan amount (₦)', kind: 'money', initial: '1,000,000' },
    { id: 'rate', label: 'Interest rate (%)', kind: 'percent', initial: '4', max: 1000 },
    { id: 'per', label: 'Rate is per', kind: 'select', initial: 'month', options: { month: 'Month', year: 'Year' } },
    { id: 'months', label: 'Repayment months', kind: 'number', initial: '12', min: 1, max: 360, whole: true },
    { id: 'method', label: 'Interest type', kind: 'select', initial: 'reducing', options: { reducing: 'Reducing balance', flat: 'Flat rate' }, hint: 'Ask the lender. Flat costs more at the same rate.' },
    { id: 'fee', label: 'Upfront fees (% of loan)', kind: 'percent', initial: '1', max: 90 },
  ],
  headline: (p) => `Monthly repayment ${naira(loan(loanInput(p)).pay)}.`,
  Result: ({ p }) => {
    const r = loan(loanInput(p));
    return (
      <>
        <Big label="Monthly repayment" value={naira(r.pay)} note={`${naira(r.total)} repaid in total`} />
        <List items={[
          ['Interest', naira(r.interest)],
          ['Upfront fees', naira(r.fees)],
          ['Full cost of borrowing', naira(r.interest + r.fees)],
          ['True yearly cost, fees included', yearly(r.yearlyCost)],
          ['Same rate, reducing balance', naira(r.reducing) + ' a month'],
          ['Same rate, flat', naira(r.flat) + ' a month'],
        ]} />
        <details>
          <summary className="flex min-h-11 cursor-pointer items-center gap-1 text-[15px] font-semibold text-accent">Month by month<ChevronDown aria-hidden size={18} className="transition-transform in-open:rotate-180" /></summary>
          <div className="max-h-95 overflow-auto print:max-h-none">
            <Table head={['Month', 'Interest', 'Principal', 'Still owed']} rows={r.schedule.map((x) => [x.month, naira(x.interest), naira(x.principal), naira(x.balance)])} />
          </div>
        </details>
      </>
    );
  },
};
