import { Gap, List, Multiline, Table } from '@/components/result';
import { invoice } from '@/lib/calc';
import { CURRENCIES } from '@/lib/currencies';
import type { Field, FormState, Parsed } from '@/lib/fields';
import { longDate, money } from '@/lib/format';
import type { RowsDef } from '@/lib/tool';

// Parts shared by the quote, invoice, receipt and payslip.

export const logoField: Field = { id: 'logo', label: 'Your logo (optional)', kind: 'image', hint: 'It stays on your device.' };
export const currencyField: Field = { id: 'cur', label: 'Currency', kind: 'select', initial: 'USD', options: CURRENCIES };
export const fromField: Field = { id: 'from', label: 'From', kind: 'area', example: 'Juniper Studio\n12 Hill Road, Toronto', required: true };
export const toField: Field = { id: 'to', label: 'Bill to', kind: 'area', example: 'Northwind Bakery\nLeeds, UK', required: true };
export const taxIdField: Field = { id: 'taxId', label: 'Your tax or VAT number (optional)', kind: 'text', example: '', more: true };

export const itemRows: RowsDef = {
  label: 'Items', add: 'Add item', noun: 'item',
  columns: 'grid-cols-2 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)_minmax(0,1.4fr)_auto]',
  fields: [
    { id: 'desc', label: 'Description', kind: 'text', required: true },
    { id: 'qty', label: 'Qty', kind: 'number', initial: '1', max: 1e6 },
    { id: 'price', label: 'Price', kind: 'money', required: true },
  ],
  example: [{ desc: 'Website design', qty: '1', price: '900' }, { desc: 'Product photos', qty: '12', price: '25' }],
};

export const totals = ({ n, rows, cur }: Parsed) => invoice({ rows: rows.map((r) => ({ qty: r.n.qty, price: r.n.price })), discount: n.discount, tax: n.tax, paid: n.paid ?? 0, cur });

/** One more than the highest number in use, keeping the style: INV-009 is followed by INV-010. */
export function nextNumber(used: string[], first: string) {
  let best = { value: 0, text: first };
  for (const text of used) {
    const digits = text.match(/(\d+)\D*$/)?.[1];
    if (digits && Number(digits) >= best.value) {
      const next = String(Number(digits) + 1).padStart(digits.length, '0');
      best = { value: Number(digits), text: text.replace(/\d+(?=\D*$)/, next) };
    }
  }
  return best.text;
}

/** Copies the listed answers and all items from one document to another. */
export const carry = (form: FormState, ids: string[], values: FormState['values']): FormState => ({
  values: { ...Object.fromEntries(ids.map((id) => [id, form.values[id] ?? ''])), ...values },
  rows: form.rows,
});

export const DocHeader = ({ title, logo, children }: { title: string; logo: string; children: React.ReactNode }) => (
  <div className="mb-4 flex items-start justify-between gap-5">
    <div><h2 className="mb-2 text-3xl font-bold">{title}</h2>{children}</div>
    {/* eslint-disable-next-line @next/next/no-img-element -- a picture held in the page, not a file to optimise */}
    {logo && <img src={logo} alt="" className="max-h-20 max-w-36" />}
  </div>
);
export const DateLine = ({ label, date }: { label: string; date: string }) => longDate(date) && <><br />{label} {longDate(date)}</>;

export const Parties = ({ s, to = 'Bill to' }: { s: Parsed['s']; to?: string }) => (
  <div className="mb-3 grid grid-cols-2 gap-5">
    <p><b>From</b><br /><Multiline text={s.from} gap="Your name and address" />{s.taxId && <><br />Tax number: {s.taxId}</>}</p>
    <p><b>{to}</b><br /><Multiline text={s.to} gap="Client name and address" /></p>
  </div>
);

export function Items({ p, total }: { p: Parsed; total: string }) {
  const r = totals(p);
  const m = (v: number) => money(p.cur, v);
  return (
    <>
      <Table head={['Item', 'Qty', 'Price', 'Total']} rows={p.rows.map((x, i) => [x.s.desc || <Gap key="g">Description</Gap>, x.n.qty, m(x.n.price), m(r.items[i])])} />
      <List items={[
        ['Subtotal', m(r.subtotal)],
        r.discount > 0 && [`Discount (${p.n.discount}%)`, m(-r.discount)],
        r.tax > 0 && [`Tax (${p.n.tax}%)`, m(r.tax)],
        p.n.paid > 0 && ['Already paid', m(-p.n.paid)],
        [<b key="l">{total}</b>, <b key="v" data-testid="answer">{m(r.due)}</b>],
      ]} />
      <p className="mb-3 text-sm">Currency: {CURRENCIES[p.cur]}</p>
    </>
  );
}
