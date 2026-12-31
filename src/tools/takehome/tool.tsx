import { Big, List, Note } from '@/components/result';
import { solveGross, takeHome } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { percent, whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';
import { BandBars, bandErrors, bandRows, bandsOf } from '../bands';

export function result(p: Parsed) {
  const { n, s, b } = p;
  const rules = { pension: n.pension, pensionTaxed: b.pensionTaxed, social: n.social, socialCap: n.socialCap, allowance: n.allowance, credit: n.credit, bands: bandsOf(p) };
  const yearly = s.period === 'year' ? n.amount : n.amount * 12;
  const gross = s.goal === 'net' ? solveGross(yearly, (g) => takeHome(g, rules).net) : yearly;
  return gross === null ? null : takeHome(gross, rules);
}

export const tool: CalculatorDef = {
  id: 'takehome',
  kind: 'calculator',
  fields: [
    { id: 'goal', label: 'I want to know', kind: 'select', initial: 'gross', options: { gross: 'What I will take home', net: 'What salary to ask for' }, wide: true },
    { id: 'period', label: 'Amounts are per', kind: 'select', initial: 'year', options: { month: 'Month', year: 'Year' } },
    { id: 'amount', label: 'Salary before tax ({cur})', kind: 'money', initial: '50,000', adapt: (v) => (v.goal === 'net' ? { label: 'Take-home pay you want ({cur})' } : {}) },
    { id: 'pension', label: 'Pension you pay (% of salary)', kind: 'percent', initial: '5' },
    { id: 'social', label: 'Social security or insurance (%)', kind: 'percent', initial: '6', hint: 'National insurance, health fund and similar.' },
    { id: 'pensionTaxed', label: 'My pension is paid after tax', kind: 'check', more: true },
    { id: 'socialCap', label: 'Social security stops at a yearly salary of ({cur})', kind: 'money', initial: '0', more: true, hint: 'Leave at 0 if there is no limit.' },
    { id: 'allowance', label: 'Tax-free allowance for a year ({cur})', kind: 'money', initial: '0', more: true, hint: 'Only if it is not already your first band.' },
    { id: 'credit', label: 'Tax credit or rebate for a year ({cur})', kind: 'money', initial: '0', more: true, hint: 'Taken off the tax itself.' },
  ],
  rows: bandRows,
  check: (p) => {
    const errors = bandErrors(p);
    if (Object.keys(errors).length) return errors;
    if (p.n.pension + p.n.social >= 100) return { social: 'Pension and social security cannot take the whole salary.' };
    const r = result(p);
    if (!r) return { amount: 'No salary leaves this much at these rates. Check the bands.' };
    return r.net < 0 ? { social: 'These rates take more than the whole salary.' } : {};
  },
  headline: (p) => {
    const r = result(p)!;
    return p.s.goal === 'net' ? `Ask for ${whole(p.cur, r.gross)} a year.` : `Take-home pay ${whole(p.cur, r.net / 12)} a month.`;
  },
  Result: ({ p }) => {
    const r = result(p)!;
    const m = (v: number) => whole(p.cur, v / 12);
    return (
      <>
        {p.s.goal === 'net'
          ? <Big label="Ask for a yearly salary of" value={whole(p.cur, r.gross)} note={`${m(r.gross)} a month before tax`} />
          : <Big label="Take-home pay each month" value={m(r.net)} note={`${whole(p.cur, r.net)} a year`} />}
        <List items={[
          ['Salary each month', m(r.gross)],
          ['Income tax', m(r.tax)],
          r.pension > 0 && ['Pension', m(r.pension)],
          r.social > 0 && ['Social security', m(r.social)],
          ['Take-home pay each month', m(r.net)],
          ['Share you keep', percent(r.gross ? (r.net / r.gross) * 100 : 0)],
        ]} />
        {r.taxable > 0 && <><h3 className="mb-2 font-semibold">Where the yearly tax comes from</h3><BandBars cur={p.cur} parts={r.parts} /></>}
        <Note>Taxable income is {whole(p.cur, r.taxable)} a year.</Note>
      </>
    );
  },
};
