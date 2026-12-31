import { Bars, Big, List } from '@/components/result';
import { landed } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { money, whole } from '@/lib/format';
import type { CalculatorDef } from '@/lib/tool';

export const result = ({ n }: Parsed) => landed({ goods: n.goods, freight: n.freight, insurance: n.insurance, fx: n.fx, duty: n.duty, other: n.other, tax: n.tax, fees: n.fees, units: n.units });

export const tool: CalculatorDef = {
  id: 'landed',
  kind: 'calculator',
  fields: [
    { id: 'goods', label: 'Goods, in the seller’s currency', kind: 'number', initial: '2,000', max: 1e12 },
    { id: 'freight', label: 'Shipping, in the seller’s currency', kind: 'number', initial: '300', max: 1e12 },
    { id: 'insurance', label: 'Insurance, in the seller’s currency', kind: 'number', initial: '30', max: 1e12 },
    { id: 'fx', label: 'One unit of that currency costs you ({cur})', kind: 'money', initial: '1', hint: 'Use 1 if the seller charges in your currency.' },
    { id: 'duty', label: 'Import duty (%)', kind: 'percent', initial: '10', max: 1000, hint: 'Set by the customs code of the goods.' },
    { id: 'tax', label: 'VAT, GST or import tax (%)', kind: 'percent', initial: '20' },
    { id: 'fees', label: 'Clearance and delivery ({cur})', kind: 'money', initial: '150' },
    { id: 'units', label: 'Number of items', kind: 'number', initial: '100', min: 1, max: 1e9, whole: true },
    { id: 'other', label: 'Other levies (% of value)', kind: 'percent', initial: '0', more: true },
  ],
  headline: (p) => `Landed cost ${whole(p.cur, result(p).total)}, or ${money(p.cur, result(p).each)} an item.`,
  Result: ({ p }) => {
    const r = result(p);
    const m = (v: number) => whole(p.cur, v);
    const bars: [string, number][] = [['Goods, shipping and insurance', r.value], ['Import duty', r.duty], ['Other levies', r.other], ['VAT, GST or import tax', r.tax], ['Clearance and delivery', p.n.fees]];
    return (
      <>
        <Big label="Landed cost" value={m(r.total)} note={`${money(p.cur, r.each)} an item`} />
        <Bars items={bars.filter(([, v]) => v > 0).map(([name, v]) => [name, v, m(v)])} />
        <List items={[['Added to the price by importing', m(r.charges)]]} />
      </>
    );
  },
};
