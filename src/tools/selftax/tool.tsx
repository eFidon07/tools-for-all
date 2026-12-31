import { Big, List, Note } from '@/components/result';
import { selfEmployed } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { percent, whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';
import { BandBars, bandErrors, bandRows, bandsOf } from '../bands';

export const result = (p: Parsed) => selfEmployed({ income: p.n.income, costs: p.n.costs, allowance: p.n.allowance, social: p.n.social, paid: p.n.paid, bands: bandsOf(p) });

export const tool: CalculatorDef = {
  id: 'selftax',
  kind: 'calculator',
  fields: [
    { id: 'income', label: 'Income from clients this year ({cur})', kind: 'money', initial: '40,000' },
    { id: 'costs', label: 'Business costs this year ({cur})', kind: 'money', initial: '6,000', hint: 'Only costs your tax office lets you claim.' },
    { id: 'social', label: 'Social security (% of profit)', kind: 'percent', initial: '9' },
    { id: 'paid', label: 'Tax already paid this year ({cur})', kind: 'money', initial: '0', hint: 'Include tax clients took off your payments.' },
    { id: 'allowance', label: 'Tax-free allowance for a year ({cur})', kind: 'money', initial: '0', more: true, hint: 'Only if it is not already your first band.' },
  ],
  rows: bandRows,
  check: bandErrors,
  headline: (p) => `Set aside ${percent(result(p).share)} of every payment for tax.`,
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => whole(p.cur, v);
    return (
      <>
        <Big label="Set aside from every payment" value={percent(r.share)} note={`${m(r.owed)} for the year`} />
        <List items={[
          ['Profit', m(r.profit)],
          ['Income tax', m(r.tax)],
          ['Social security', m(r.social)],
          p.n.paid > 0 && ['Still to pay', m(r.left)],
          ['Set aside each month', m(r.owed / 12)],
          ['Yours to keep', m(r.keep)],
        ]} />
        {r.tax > 0 && <BandBars cur={p.cur} parts={r.parts} />}
        {r.profit < 0 && <Note>Your costs are higher than your income, so there is no profit to tax.</Note>}
      </>
    );
  },
};
