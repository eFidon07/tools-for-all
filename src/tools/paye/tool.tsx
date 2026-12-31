import { Bars, Big, List } from '@/components/result';
import { paye, solveGross } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { naira, percent } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

const payeInput = ({ n, s, b }: Parsed) => ({
  period: s.period, gross: n.gross, rent: n.rent, pension: b.pension, nhf: b.nhf, bht: n.bht, basic: n.basic, insurance: n.insurance, homeLoan: n.homeLoan,
});

/** Works forwards from the salary, or backwards from the pay someone wants. */
export function result(p: Parsed) {
  const input = payeInput(p);
  if (p.s.goal !== 'net') return paye(input);
  const target = input.period === 'year' ? input.gross : input.gross * 12;
  return paye({ ...input, period: 'year', gross: solveGross(target, (gross) => paye({ ...input, period: 'year', gross }).net) ?? 0 });
}

const BAND_NAMES = ['First ₦800,000', 'Next ₦2.2m', 'Next ₦9m', 'Next ₦13m', 'Next ₦25m', 'Above ₦50m'];
const month = (yearly: number) => naira(yearly / 12);

export const tool: CalculatorDef = {
  id: 'paye',
  kind: 'calculator',
  currency: 'NGN',
  fields: [
    { id: 'goal', label: 'I want to know', kind: 'select', initial: 'gross', options: { gross: 'What I will take home', net: 'What salary to ask for' }, wide: true },
    { id: 'period', label: 'Amount is per', kind: 'select', initial: 'month', options: { month: 'Month', year: 'Year' } },
    { id: 'gross', label: 'Gross salary (₦)', kind: 'money', initial: '500,000', hint: 'You can type 500k or 1.2m.', adapt: (v) => (v.goal === 'net' ? { label: 'Take-home pay you want (₦)' } : {}) },
    { id: 'rent', label: 'Rent you pay per year (₦)', kind: 'money', initial: '1,200,000', hint: 'Leave at 0 if you do not pay rent.' },
    { id: 'homeLoan', label: 'Interest on a loan for your own home, per year (₦)', kind: 'money', more: true, initial: '0', hint: 'Interest only, and only for the home you live in.' },
    { id: 'pension', label: 'Deduct 8% pension', kind: 'check', initial: true },
    { id: 'nhf', label: 'Deduct 2.5% housing fund (NHF)', kind: 'check', more: true },
    { id: 'bht', label: 'Basic, housing and transport (% of gross)', kind: 'percent', more: true, initial: '80', hint: 'Pension is worked out on this part. It is on your payslip.' },
    { id: 'basic', label: 'Basic salary (% of gross)', kind: 'percent', more: true, initial: '40', hint: 'NHF is worked out on basic salary.' },
    { id: 'insurance', label: 'Health insurance and life assurance per year (₦)', kind: 'money', more: true, initial: '0' },
  ],
  check: (p): Record<string, string> => {
    if (p.n.basic > p.n.bht) return { basic: 'Basic is part of basic, housing and transport, so it cannot be the larger figure.' };
    if (result(p).net < 0) return { insurance: 'This is more than the salary can cover. Check that both figures are right.' };
    return {};
  },
  headline: (p) => (p.s.goal === 'net' ? `Ask for ${month(result(p).gross)} a month.` : `Take-home pay ${month(result(p).net)} a month.`),
  Result: ({ p }) => {
    const r = result(p);
    const exempt = 'No PAYE at or below the minimum wage.';
    return (
      <>
        {p.s.goal === 'net'
          ? <Big label="Ask for a monthly salary of" value={month(r.gross)} note={r.exempt ? exempt : `${naira(r.gross)} a year`} />
          : <Big label="Take-home pay each month" value={month(r.net)} note={r.exempt ? exempt : `${naira(r.net)} a year`} />}
        <List items={[
          ['Gross salary', month(r.gross)],
          ['PAYE tax', month(r.tax)],
          p.b.pension && ['Pension (8%)', month(r.pension)],
          p.b.nhf && ['Housing fund', month(r.nhf)],
          p.n.insurance > 0 && ['Insurance', month(p.n.insurance)],
          ['Take-home pay', month(r.net)],
          ['Tax as a share of gross', percent(r.gross ? (r.tax / r.gross) * 100 : 0)],
        ]} />
        {!r.exempt && r.taxable > 0 && (
          <>
            <h3 className="mb-2 font-semibold">Where the yearly tax comes from</h3>
            <Bars items={r.bands.map((b, i): [string, number, string] => [`${BAND_NAMES[i]} at ${b.rate}%`, b.tax, naira(b.tax)]).filter((_, i) => r.bands[i].part > 0)} />
          </>
        )}
        {!r.exempt && <p>Taxable income is {naira(r.taxable)} a year after {naira(r.relief)} rent relief{p.n.homeLoan > 0 ? ` and ${naira(p.n.homeLoan)} home loan interest` : ''}.</p>}
      </>
    );
  },
};
