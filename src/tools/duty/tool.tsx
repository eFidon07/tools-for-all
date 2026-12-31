import { Bars, Big, List } from '@/components/result';
import { duty } from '@/lib/calc';
import type { Parsed } from '@/lib/fields';
import { naira } from '@/lib/format';
import { CUSTOMS } from '@/lib/rates';
import type { CalculatorDef } from '@/lib/tool';

export const dutyInput = ({ n }: Parsed) => ({ fob: n.fob, freight: n.freight, insurance: n.insurance, fx: n.fx, duty: n.duty, levy: n.levy, surcharge: n.surcharge, fobLevy: n.fobLevy, ecowas: n.ecowas, vat: n.vat });

export const tool: CalculatorDef = {
  id: 'duty',
  kind: 'calculator',
  currency: 'NGN',
  fields: [
    { id: 'fob', label: 'Price of goods, FOB ($)', kind: 'money', initial: '2,000' },
    { id: 'freight', label: 'Freight ($)', kind: 'money', initial: '300' },
    { id: 'insurance', label: 'Insurance ($)', kind: 'money', initial: '30' },
    { id: 'fx', label: 'Customs exchange rate (₦ per $)', kind: 'money', initial: '1,500', hint: 'Sample figure. Enter the Customs rate for today.' },
    { id: 'duty', label: 'Import duty (%)', kind: 'percent', initial: '20', hint: 'Depends on the HS code of your goods.' },
    { id: 'levy', label: 'Extra levy on goods (%)', kind: 'percent', more: true, initial: '0', hint: 'Some goods, such as vehicles, carry one.' },
    { id: 'surcharge', label: 'Surcharge (% of duty)', kind: 'percent', more: true, initial: String(CUSTOMS.surcharge) },
    { id: 'fobLevy', label: 'Inspection or FOB levy (% of FOB)', kind: 'percent', more: true, initial: String(CUSTOMS.fobLevy), hint: 'Use 4 if your agent says the 4% FOB levy applies.' },
    { id: 'ecowas', label: 'ECOWAS levy (% of CIF)', kind: 'percent', more: true, initial: String(CUSTOMS.ecowas) },
    { id: 'vat', label: 'VAT (%)', kind: 'percent', more: true, initial: String(CUSTOMS.vat) },
  ],
  headline: (p) => `Estimated charges ${naira(duty(dutyInput(p)).total)}.`,
  Result: ({ p }) => {
    const r = duty(dutyInput(p));
    const bars: [string, number, string][] = [
      ['Import duty', r.duty, naira(r.duty)],
      ['Extra levy', r.levy, naira(r.levy)],
      ['VAT', r.vat, naira(r.vat)],
      ['Surcharge', r.surcharge, naira(r.surcharge)],
      ['Inspection or FOB levy', r.fobLevy, naira(r.fobLevy)],
      ['ECOWAS levy', r.ecowas, naira(r.ecowas)],
    ];
    return (
      <>
        <Big label="Estimated charges" value={naira(r.total)} note={`Landed cost ${naira(r.landed)}`} />
        <Bars items={bars.filter(([name, v]) => v > 0 || name !== 'Extra levy')} />
        <List items={[['CIF value', naira(r.cif)]]} />
      </>
    );
  },
};
