import { Gap } from '@/components/result';
import { money } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';
import { currencyField, DateLine, DocHeader, fromField, itemRows, Items, logoField, nextNumber, Parties, taxIdField, toField, totals } from '../sales';

export const tool: DocumentDef = {
  id: 'invoice',
  kind: 'document',
  noun: 'invoice',
  fields: [
    fromField,
    toField,
    { id: 'no', label: 'Invoice number', kind: 'text', initial: 'INV-001', required: true },
    currencyField,
    { id: 'date', label: 'Invoice date', kind: 'date', required: true },
    { id: 'due', label: 'Payment due', kind: 'date' },
    { id: 'bank', label: 'Bank', kind: 'text', example: 'Sample Bank', required: true },
    { id: 'account', label: 'Account number or IBAN', kind: 'text', example: '0000000000', required: true },
    { id: 'holder', label: 'Account name', kind: 'text', example: 'Juniper Studio', required: true, wide: true },
    { id: 'notes', label: 'Notes', kind: 'area', example: 'Please use the invoice number as your payment reference.' },
    { id: 'discount', label: 'Discount (%)', kind: 'percent', initial: '0', more: true },
    { id: 'tax', label: 'VAT or sales tax (%)', kind: 'percent', initial: '0', more: true },
    { id: 'paid', label: 'Deposit already paid', kind: 'money', initial: '0', more: true },
    { id: 'swift', label: 'SWIFT, routing or sort code (optional)', kind: 'text', example: '', more: true, hint: 'Clients abroad usually need this.' },
    { ...taxIdField, wide: true },
    { ...logoField, more: true },
  ],
  rows: itemRows,
  dates: { date: 0, due: 7 },
  check: (p): Record<string, string> => {
    if (p.s.date && p.s.due && p.s.due < p.s.date) return { due: 'This is before the invoice date.' };
    const { total } = totals(p);
    return p.n.paid > total && total > 0 ? { paid: 'This is more than the invoice total.' } : {};
  },
  docLabel: (v) => [v.no || 'No number', String(v.to || '').split('\n')[0]].filter(Boolean).join(' · '),
  keep: ['from', 'cur', 'tax', 'taxId', 'bank', 'account', 'holder', 'swift', 'notes', 'logo'],
  next: (all) => ({ no: nextNumber(all.map((v) => String(v.no)), 'INV-001') }),
  convert: {
    to: 'receipt', path: '/receipt-generator', label: 'Make a receipt',
    make: (p, form, saved) => ({
      values: {
        from: form.values.from, to: form.values.to, cur: form.values.cur, taxId: form.values.taxId, logo: form.values.logo,
        no: nextNumber(saved.map((v) => String(v.no)), 'R-001'), amount: String(totals(p).due), reason: `Invoice ${p.s.no}`,
      },
      rows: [],
    }),
  },
  headline: (p) => `Amount due ${money(p.cur, totals(p).due)}.`,
  Result: ({ p }) => {
    const { s } = p;
    return (
      <>
        <DocHeader title="Invoice" logo={s.logo}><p>{s.no || <Gap>Invoice number</Gap>}<DateLine label="Issued" date={s.date} /><DateLine label="Due" date={s.due} /></p></DocHeader>
        <Parties s={s} />
        <Items p={p} total="Amount due" />
        {(s.bank || s.account || s.holder || s.swift) && (
          <div className="mb-3 break-inside-avoid">
            <b>Pay to</b>
            {[['Bank', s.bank], ['Account name', s.holder], ['Account number or IBAN', s.account], ['SWIFT, routing or sort code', s.swift]].map(([k, v]) => v && <p key={k}>{k}: {v}</p>)}
          </div>
        )}
        {s.notes && <p className="whitespace-pre-line">{s.notes}</p>}
      </>
    );
  },
};
