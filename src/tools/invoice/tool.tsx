import { Gap, List, Multiline, Table } from '@/components/result';
import { invoice } from '@/lib/calc';
import type { Parsed, Values } from '@/lib/fields';
import { longDate, money } from '@/lib/format';
import type { DocumentDef } from '@/lib/tool';

const invoiceInput = ({ n, rows }: Parsed) => ({ rows: rows.map((r) => ({ qty: r.n.qty, price: r.n.price })), discount: n.discount, tax: n.tax, paid: n.paid });

/** One more than the highest number in use, keeping the style: INV-009 is followed by INV-010. */
export function nextNumber(used: string[]) {
  let best = { value: 0, text: 'INV-001' };
  for (const text of used) {
    const digits = text.match(/(\d+)\D*$/)?.[1];
    if (digits && Number(digits) >= best.value) {
      const next = String(Number(digits) + 1).padStart(digits.length, '0');
      best = { value: Number(digits), text: text.replace(/\d+(?=\D*$)/, next) };
    }
  }
  return best.text;
}

export const tool: DocumentDef = {
  id: 'invoice',
  kind: 'document',
  noun: 'invoice',
  fields: [
    { id: 'from', label: 'From', kind: 'area', example: 'Ade Studio\nLagos, Nigeria', required: true },
    { id: 'to', label: 'Bill to', kind: 'area', example: 'Northwind Bakery\nLeeds, UK', required: true },
    { id: 'no', label: 'Invoice number', kind: 'text', initial: 'INV-001', required: true },
    { id: 'cur', label: 'Currency', kind: 'select', initial: '$', options: { '$': 'US dollar', '£': 'Pound', '€': 'Euro', '₦': 'Naira' } },
    { id: 'date', label: 'Invoice date', kind: 'date', required: true },
    { id: 'due', label: 'Payment due', kind: 'date' },
    { id: 'discount', label: 'Discount (%)', kind: 'percent', more: true, initial: '0' },
    { id: 'tax', label: 'VAT or tax (%)', kind: 'percent', more: true, initial: '0' },
    { id: 'paid', label: 'Deposit already paid', kind: 'money', more: true, initial: '0' },
    { id: 'taxId', label: 'Your tax ID (optional)', kind: 'text', more: true, example: '' },
    { id: 'bank', label: 'Bank', kind: 'text', example: 'Sample Bank', required: true },
    { id: 'account', label: 'Account number', kind: 'text', example: '0000000000', required: true },
    { id: 'holder', label: 'Account name', kind: 'text', example: 'Ade Studio', required: true },
    { id: 'swift', label: 'SWIFT or sort code (optional)', kind: 'text', more: true, example: '', hint: 'Clients abroad usually need this.' },
    { id: 'notes', label: 'Notes', kind: 'area', example: 'Please use the invoice number as your payment reference.' },
  ],
  rows: {
    label: 'Items', add: 'Add item', noun: 'item',
    fields: [
      { id: 'desc', label: 'Description', kind: 'text', required: true },
      { id: 'qty', label: 'Qty', kind: 'number', initial: '1', max: 1e6 },
      { id: 'price', label: 'Price', kind: 'money', required: true },
    ],
    example: [{ desc: 'Website design', qty: '1', price: '900' }, { desc: 'Product photos', qty: '12', price: '25' }],
  },
  dates: { date: 0, due: 7 },
  check: (p): Record<string, string> => {
    if (p.s.date && p.s.due && p.s.due < p.s.date) return { due: 'This is before the invoice date.' };
    const total = invoice(invoiceInput(p)).total;
    return p.n.paid > total && total > 0 ? { paid: 'This is more than the invoice total.' } : {};
  },
  docLabel: (v) => [v.no || 'No number', String(v.to || '').split('\n')[0]].filter(Boolean).join(' · '),
  keep: ['from', 'cur', 'tax', 'taxId', 'bank', 'account', 'holder', 'swift', 'notes'],
  next: (all: Values[]) => ({ no: nextNumber(all.map((v) => String(v.no))) }),
  headline: (p) => `Amount due ${money(p.s.cur, invoice(invoiceInput(p)).due)}.`,
  Result: ({ p }) => {
    const r = invoice(invoiceInput(p));
    const { s, n } = p;
    const m = (v: number) => money(s.cur, v);
    return (
      <>
        <h2 className="mb-3 text-3xl font-bold">Invoice</h2>
        <p className="mb-3">
          {s.no || <Gap>Invoice number</Gap>}
          {s.date && <><br />Issued {longDate(s.date)}</>}
          {s.due && <><br />Due {longDate(s.due)}</>}
        </p>
        <div className="mb-3 grid grid-cols-2 gap-5">
          <p><b>From</b><br /><Multiline text={s.from} gap="Your name and address" />{s.taxId && <><br />Tax ID: {s.taxId}</>}</p>
          <p><b>Bill to</b><br /><Multiline text={s.to} gap="Client name and address" /></p>
        </div>
        <Table head={['Item', 'Qty', 'Price', 'Total']} rows={p.rows.map((x, i) => [x.s.desc || <Gap key="g">Description</Gap>, x.n.qty, m(x.n.price), m(r.items[i])])} />
        <List items={[
          ['Subtotal', m(r.subtotal)],
          r.discount > 0 && [`Discount (${n.discount}%)`, m(-r.discount)],
          r.tax > 0 && [`Tax (${n.tax}%)`, m(r.tax)],
          n.paid > 0 && ['Already paid', m(-n.paid)],
          [<b key="l">Amount due</b>, <b key="v" data-testid="answer">{m(r.due)}</b>],
        ]} />
        {(s.bank || s.account || s.holder || s.swift) && (
          <div className="mb-3 break-inside-avoid">
            <b>Pay to</b>
            {[['Bank', s.bank], ['Account name', s.holder], ['Account number', s.account], ['SWIFT or sort code', s.swift]].map(([k, v]) => v && <p key={k}>{k}: {v}</p>)}
          </div>
        )}
        {s.notes && <p className="whitespace-pre-line">{s.notes}</p>}
      </>
    );
  },
};
