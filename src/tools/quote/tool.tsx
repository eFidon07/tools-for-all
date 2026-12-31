import { Gap } from '@/components/result';
import { money } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';
import { carry, currencyField, DateLine, DocHeader, fromField, itemRows, Items, logoField, nextNumber, Parties, taxIdField, toField, totals } from '../sales';

export const tool: DocumentDef = {
  id: 'quote',
  kind: 'document',
  noun: 'quote',
  fields: [
    fromField,
    { ...toField, label: 'Quote for' },
    { id: 'no', label: 'Quote number', kind: 'text', initial: 'Q-001', required: true },
    currencyField,
    { id: 'date', label: 'Date', kind: 'date', required: true },
    { id: 'until', label: 'Price holds until', kind: 'date' },
    { id: 'notes', label: 'What is included, and terms', kind: 'area', example: 'Includes two rounds of changes. Half is due before work starts.' },
    { id: 'discount', label: 'Discount (%)', kind: 'percent', initial: '0', more: true },
    { id: 'tax', label: 'VAT or sales tax (%)', kind: 'percent', initial: '0', more: true },
    taxIdField,
    { ...logoField, more: true },
  ],
  rows: itemRows,
  dates: { date: 0, until: 30 },
  check: (p): Record<string, string> => (p.s.date && p.s.until && p.s.until < p.s.date ? { until: 'This is before the quote date.' } : {}),
  docLabel: (v) => [v.no || 'No number', String(v.to || '').split('\n')[0]].filter(Boolean).join(' · '),
  keep: ['from', 'cur', 'tax', 'taxId', 'notes', 'logo'],
  next: (all) => ({ no: nextNumber(all.map((v) => String(v.no)), 'Q-001') }),
  convert: {
    to: 'invoice', path: '/invoice-generator', label: 'Turn into an invoice',
    make: (p, form, saved) => {
      // Bank details come from the last invoice, so they are typed once.
      const last = saved[saved.length - 1] ?? {};
      return carry(form, ['from', 'to', 'cur', 'discount', 'tax', 'taxId', 'logo'], {
        no: nextNumber(saved.map((v) => String(v.no)), 'INV-001'), notes: `For quote ${p.s.no}.`,
        ...Object.fromEntries(['bank', 'account', 'holder', 'swift'].filter((id) => last[id]).map((id) => [id, last[id]])),
      });
    },
  },
  headline: (p) => `Quote total ${money(p.cur, totals(p).total)}.`,
  Result: ({ p }) => (
    <>
      <DocHeader title="Quote" logo={p.s.logo}><p>{p.s.no || <Gap>Quote number</Gap>}<DateLine label="Dated" date={p.s.date} /><DateLine label="Valid until" date={p.s.until} /></p></DocHeader>
      <Parties s={p.s} to="Quote for" />
      <Items p={p} total="Total" />
      {p.s.notes && <p className="whitespace-pre-line">{p.s.notes}</p>}
    </>
  ),
};
