import { Gap, List, Multiline } from '@/components/result';
import { money } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';
import { currencyField, DateLine, DocHeader, fromField, logoField, nextNumber, taxIdField } from '../sales';

export const METHODS = { transfer: 'Bank transfer', cash: 'Cash', card: 'Card', mobile: 'Mobile money or digital wallet', cheque: 'Cheque', other: 'Other' };

export const tool: DocumentDef = {
  id: 'receipt',
  kind: 'document',
  noun: 'receipt',
  fields: [
    fromField,
    { id: 'to', label: 'Received from', kind: 'area', example: 'Northwind Bakery', required: true },
    { id: 'no', label: 'Receipt number', kind: 'text', initial: 'R-001', required: true },
    { id: 'date', label: 'Date paid', kind: 'date', required: true },
    { id: 'amount', label: 'Amount paid', kind: 'money', example: '1,200', required: true },
    currencyField,
    { id: 'method', label: 'Paid by', kind: 'select', initial: 'transfer', options: METHODS },
    { id: 'reason', label: 'For', kind: 'text', example: 'Invoice INV-001', required: true },
    { id: 'balance', label: 'Still owed', kind: 'money', initial: '0', more: true },
    taxIdField,
    { ...logoField, more: true },
  ],
  dates: { date: 0 },
  docLabel: (v) => [v.no || 'No number', String(v.to || '').split('\n')[0]].filter(Boolean).join(' · '),
  keep: ['from', 'cur', 'method', 'taxId', 'logo'],
  next: (all) => ({ no: nextNumber(all.map((v) => String(v.no)), 'R-001') }),
  headline: (p) => `Receipt for ${money(p.cur, p.n.amount)}.`,
  Result: ({ p: { s, n, cur } }) => (
    <>
      <DocHeader title="Receipt" logo={s.logo}><p>{s.no || <Gap>Receipt number</Gap>}<DateLine label="Paid on" date={s.date} /></p></DocHeader>
      <p className="mb-3"><Multiline text={s.from} gap="Your name and address" />{s.taxId && <><br />Tax number: {s.taxId}</>}</p>
      <List items={[
        ['Received from', <Multiline key="t" text={s.to} gap="Who paid" />],
        ['For', s.reason || <Gap key="r">What it was for</Gap>],
        ['Paid by', METHODS[s.method as keyof typeof METHODS]],
        [<b key="l">Amount paid</b>, <b key="v" data-testid="answer">{money(cur, n.amount)} {cur}</b>],
        n.balance > 0 && ['Still owed', money(cur, n.balance)],
      ]} />
      <p className="mt-13 w-1/2 border-t pt-1.5 text-sm">Signature</p>
    </>
  ),
};
