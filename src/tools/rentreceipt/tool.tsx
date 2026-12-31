import { Gap, List } from '@/components/result';
import { longDate, money } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';
import { METHODS } from '../receipt/tool';
import { currencyField, DateLine, DocHeader, nextNumber } from '../sales';

export const tool: DocumentDef = {
  id: 'rentreceipt',
  kind: 'document',
  noun: 'rent receipt',
  fields: [
    { id: 'landlord', label: 'Landlord or agent', kind: 'text', example: 'Maria Costa', required: true },
    { id: 'tenant', label: 'Tenant', kind: 'text', example: 'Sam Lee', required: true },
    { id: 'address', label: 'Address of the property', kind: 'area', example: 'Flat 4, 18 Garden Street', required: true },
    { id: 'from', label: 'Rent from', kind: 'date', example: '2026-06-01', required: true },
    { id: 'until', label: 'Rent until', kind: 'date', example: '2026-06-30', required: true },
    { id: 'amount', label: 'Rent paid', kind: 'money', example: '1,200', required: true },
    currencyField,
    { id: 'date', label: 'Date paid', kind: 'date', example: '2026-06-30', required: true },
    { id: 'method', label: 'Paid by', kind: 'select', initial: 'transfer', options: METHODS },
    { id: 'no', label: 'Receipt number', kind: 'text', initial: 'RENT-001' },
    { id: 'balance', label: 'Rent still owed', kind: 'money', initial: '0' },
    { id: 'taxId', label: 'Landlord’s tax number (optional)', kind: 'text', example: '', more: true, hint: 'Some countries ask for it when a tenant claims rent on tax.', wide: true },
  ],
  dates: { date: 0 },
  check: (p): Record<string, string> => (p.s.from && p.s.until && p.s.until < p.s.from ? { until: 'This is before the start date.' } : {}),
  docLabel: (v) => [v.tenant || 'No tenant yet', longDate(String(v.from))].filter(Boolean).join(' · '),
  keep: ['landlord', 'tenant', 'address', 'amount', 'cur', 'method', 'taxId'],
  next: (all) => ({ no: nextNumber(all.map((v) => String(v.no)), 'RENT-001') }),
  headline: (p) => `Rent receipt for ${money(p.cur, p.n.amount)}.`,
  Result: ({ p: { s, n, cur } }) => (
    <>
      <DocHeader title="Rent receipt" logo=""><p>{s.no}<DateLine label="Paid on" date={s.date} /></p></DocHeader>
      <p className="mb-4">
        Received from {s.tenant || <Gap>tenant</Gap>} the sum of <b data-testid="answer">{money(cur, n.amount)} {cur}</b> as rent for {s.address.trim().replace(/\s*\n\s*/g, ', ') || <Gap>address</Gap>}.
      </p>
      <List items={[
        ['Period', s.from && s.until ? `${longDate(s.from)} to ${longDate(s.until)}` : <Gap key="p">Dates the rent covers</Gap>],
        ['Paid by', METHODS[s.method as keyof typeof METHODS]],
        n.balance > 0 ? ['Still owed', money(cur, n.balance)] : ['Still owed', 'Nothing'],
        s.taxId && ['Landlord’s tax number', s.taxId],
      ]} />
      <p className="mt-13 w-1/2 border-t pt-1.5 text-sm">{s.landlord || <Gap>Landlord or agent</Gap>}<br />Landlord or agent, signature</p>
    </>
  ),
};
